/**
 * Push bildirim metinleri (src/lib/notifications.ts).
 * Seçim kuralları supabase/tests/notifications.test.mjs içinde.
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import { buildNotification, eventPhrase, type NotificationCandidate } from "../src/lib/notifications.ts";

const c = (kind: NotificationCandidate["kind"], payload: Record<string, unknown>): NotificationCandidate =>
  ({ user_id: "u", kind, dedup_key: "k", payload });
const item = (id: string, start: string, end: string, type: string, customer = "Ayşe Kaya") =>
  ({ id, start, end, type, customer, date: "2030-01-07" });

test("tek işli gün: istenen cümle", () => {
  const m = buildNotification(c("program_bugun", { bt: "salon", items: [item("r1", "19:00", "23:00", "nisan")] }), "2030-01-07");
  assert.equal(m.body, "Günaydın, bugün 19:00–23:00 arası nişan organizasyonu var (Ayşe Kaya).");
  assert.equal(m.url, "/rezervasyon/r1");
});

test("çok işli gün: sayı ve saatler, takvime gider", () => {
  const m = buildNotification(c("program_yarin", {
    bt: "salon", items: [item("a", "14:00", "18:00", "kina"), item("b", "19:00", "23:00", "dugun")],
  }), "2030-01-07");
  assert.equal(m.body, "Yarın 2 organizasyon var: 14:00 kına, 19:00 düğün.");
  assert.equal(m.url, "/takvim");
});

test("fotoğrafçıda çekim, tür adını tekrarlamaz", () => {
  assert.equal(eventPhrase("portre", "fotografci"), "portre çekimi");
  assert.equal(eventPhrase("dis_cekim", "fotografci"), "dış çekim");
  assert.equal(eventPhrase("diger", "salon"), "organizasyon");
});

test("vade ve gecikme metinlerinde tutar ₺ biçiminde", () => {
  const y = buildNotification(c("vade_yaklasiyor", { bt: "salon", id: "r", customer: "Ahmet Yılmaz", amount: 15000, due: "2030-01-10", days: 3 }), "2030-01-07");
  assert.equal(y.title, "Ödeme 3 gün sonra");
  assert.match(y.body, /^Ahmet Yılmaz · ₺15\.000 kalan ödeme, vade 10 Ocak Perşembe\.$/);
  const g = buildNotification(c("vade_gecti", { bt: "salon", id: "r", customer: "Ayşe", amount: "8000.00", days: -7 }), "2030-01-07");
  assert.equal(g.body, "Ayşe · ₺8.000 ödeme 7 gündür gecikmede.");
});

test("haftalık özet: finans göremeyene tutar yazılmaz", () => {
  const o = buildNotification(c("haftalik_ozet", { bt: "salon", count: 4, expected: 45000 }), "2030-01-07");
  assert.equal(o.body, "Bu hafta 4 organizasyon var. ₺45.000 tahsilat bekleniyor.");
  const s = buildNotification(c("haftalik_ozet", { bt: "salon", count: 4, expected: null }), "2030-01-07");
  assert.equal(s.body, "Bu hafta 4 organizasyon var.");
});

test("opsiyon: bugün / yarın ayrımı", () => {
  const p = { bt: "salon", id: "l", customer: "Ayşe", date: "2030-03-01" };
  assert.match(buildNotification(c("opsiyon_doluyor", { ...p, expires: "2030-01-07T20:00" }), "2030-01-07").body, /bugün 20:00 itibarıyla/);
  assert.match(buildNotification(c("opsiyon_doluyor", { ...p, expires: "2030-01-08T09:00" }), "2030-01-07").body, /yarın 09:00 itibarıyla/);
});

test("talep bildirimleri talep ekranını açar", () => {
  const m = buildNotification(c("yeni_talep", { bt: "salon", id: "l1", customer: "Ayşe", type: "dugun", date: "2030-06-15" }), "2030-01-07");
  assert.equal(m.url, "/talepler/l1");
  assert.equal(m.body, "Ayşe · düğün, 15 Haziran Cumartesi için.");
});

test("her tür boş olmayan başlık ve metin üretir", () => {
  const base = { bt: "fotografci", id: "x", customer: "C", type: "portre", date: "2030-01-10", due: "2030-01-10", amount: 1, days: 0, count: 1, expected: 1, expires: "2030-01-07T10:00", items: [item("x", "10:00", "11:00", "portre")] };
  for (const kind of ["program_bugun", "program_yarin", "hafta_kaldi", "haftalik_ozet", "vade_yaklasiyor", "vade_bugun", "vade_gecti", "bakiye_acik", "yeni_talep", "talep_yanitsiz", "opsiyon_doluyor", "sozlesme_yok", "teslim_yarin", "teslim_gecti", "teslim_bekliyor"] as const) {
    const m = buildNotification(c(kind, base), "2030-01-07");
    assert.ok(m.title.length > 0 && m.body.length > 0 && m.url.startsWith("/"), kind);
  }
});
