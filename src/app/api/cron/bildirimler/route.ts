import { NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { buildNotification, type NotificationCandidate } from "@/lib/notifications";
import { todayISO } from "@/lib/time";

/**
 * Push bildirimlerini gönderir. Birkaç dakikada bir çağrılır (Supabase
 * pg_cron; kurulum: supabase/setup/bildirim-zamanlayici.sql).
 *
 * Kime ne gideceğine notification_candidates(now) karar veriyor; sabah/akşam
 * saatleri ve tekilleştirme orada. Bu rota:
 *   1. adayları alır,
 *   2. notification_log'a yazarak "sahiplenir" (aynı anda iki çağrı aynı
 *      bildirimi iki kez göndermesin; çakışan satır sessizce atlanır),
 *   3. Expo push servisine yollar,
 *   4. hiçbir cihaza ulaşamayan bildirimin kaydını siler (sonraki turda
 *      yeniden denenir), artık geçersiz token'ları temizler.
 *
 * Gerekli ortam değişkenleri: CRON_SECRET, SUPABASE_SERVICE_ROLE_KEY.
 * İsteğe bağlı: EXPO_ACCESS_TOKEN (Expo'da "enhanced push security" açıksa).
 */

export const maxDuration = 60;

const EXPO_URL = "https://exp.host/--/api/v2/push/send";
const CHUNK = 100;
/** Kayıtlar en uzun bir haftalık kurallar için gerekli; 60 gün bol bol yeter. */
const LOG_RETENTION_DAYS = 60;

type Ticket = { status: "ok"; id: string } | { status: "error"; message?: string; details?: { error?: string } };
type Outgoing = { userId: string; key: string; token: string };

const json = (body: unknown, status = 200) => NextResponse.json(body, { status });

export async function GET(request: Request) {
  const secret = process.env.CRON_SECRET;
  if (!secret || request.headers.get("authorization") !== `Bearer ${secret}`) {
    return json({ ok: false }, 401);
  }

  const admin = createAdminClient();
  const now = new Date();

  const { data: rows, error } = await admin.rpc("notification_candidates", { p_now: now.toISOString() });
  if (error) return json({ ok: false, error: error.message }, 500);
  const candidates = (rows ?? []) as NotificationCandidate[];
  if (candidates.length === 0) return json({ ok: true, sent: 0 });

  // 2) Sahiplen. ignoreDuplicates + select yalnızca gerçekten eklenen satırları döndürür.
  const { data: claimedRows, error: claimError } = await admin
    .from("notification_log")
    .upsert(
      candidates.map((c) => ({ user_id: c.user_id, dedup_key: c.dedup_key, kind: c.kind })),
      { onConflict: "user_id,dedup_key", ignoreDuplicates: true },
    )
    .select("user_id, dedup_key");
  if (claimError) return json({ ok: false, error: claimError.message }, 500);
  const claimed = new Set((claimedRows ?? []).map((r) => `${r.user_id}|${r.dedup_key}`));
  const mine = candidates.filter((c) => claimed.has(`${c.user_id}|${c.dedup_key}`));
  if (mine.length === 0) return json({ ok: true, sent: 0 });

  const userIds = [...new Set(mine.map((c) => c.user_id))];
  const { data: devices, error: devError } = await admin
    .from("push_devices")
    .select("user_id, token")
    .in("user_id", userIds);
  if (devError) {
    await unclaim(admin, mine.map((c) => ({ userId: c.user_id, key: c.dedup_key })));
    return json({ ok: false, error: devError.message }, 500);
  }
  const tokensOf = new Map<string, string[]>();
  for (const d of devices ?? []) {
    tokensOf.set(d.user_id, [...(tokensOf.get(d.user_id) ?? []), d.token]);
  }

  // 3) Mesajlar
  const today = todayISO(now);
  const outgoing: Outgoing[] = [];
  const messages: object[] = [];
  for (const c of mine) {
    const m = buildNotification(c, today);
    for (const token of tokensOf.get(c.user_id) ?? []) {
      outgoing.push({ userId: c.user_id, key: c.dedup_key, token });
      messages.push({
        to: token,
        title: m.title,
        body: m.body,
        data: { url: m.url, kind: c.kind },
        sound: "default",
        channelId: "default",
        priority: "high",
      });
    }
  }

  const headers: Record<string, string> = { "Content-Type": "application/json", Accept: "application/json" };
  if (process.env.EXPO_ACCESS_TOKEN) headers.Authorization = `Bearer ${process.env.EXPO_ACCESS_TOKEN}`;

  const delivered = new Set<string>();
  const deadTokens = new Set<string>();
  const failures: string[] = [];
  for (let i = 0; i < messages.length; i += CHUNK) {
    const batch = messages.slice(i, i + CHUNK);
    try {
      const res = await fetch(EXPO_URL, { method: "POST", headers, body: JSON.stringify(batch) });
      if (!res.ok) { failures.push(`http ${res.status}`); continue; }
      const tickets = ((await res.json()) as { data?: Ticket[] }).data ?? [];
      tickets.forEach((t, j) => {
        const o = outgoing[i + j];
        if (!o) return;
        if (t.status === "ok") delivered.add(`${o.userId}|${o.key}`);
        else if (t.details?.error === "DeviceNotRegistered") deadTokens.add(o.token);
        else failures.push(t.details?.error ?? t.message ?? "bilinmeyen");
      });
    } catch (e) {
      failures.push(e instanceof Error ? e.message : "fetch");
    }
  }

  // 4) Hiçbir cihaza ulaşmayanı geri bırak; ölü token'ları sil; eski kayıtları temizle.
  const notDelivered = mine
    .filter((c) => !delivered.has(`${c.user_id}|${c.dedup_key}`))
    .map((c) => ({ userId: c.user_id, key: c.dedup_key }));
  await unclaim(admin, notDelivered);
  if (deadTokens.size > 0) await admin.from("push_devices").delete().in("token", [...deadTokens]);
  await admin
    .from("notification_log")
    .delete()
    .lt("sent_at", new Date(now.getTime() - LOG_RETENTION_DAYS * 86_400_000).toISOString());

  if (failures.length > 0) console.error("[cron/bildirimler] gönderilemeyen:", failures.slice(0, 10));
  return json({
    ok: failures.length === 0,
    candidates: candidates.length,
    sent: delivered.size,
    retry: notDelivered.length,
    removedDevices: deadTokens.size,
  });
}

async function unclaim(
  admin: ReturnType<typeof createAdminClient>,
  items: { userId: string; key: string }[],
) {
  for (const it of items) {
    await admin.from("notification_log").delete().eq("user_id", it.userId).eq("dedup_key", it.key);
  }
}
