import { format, parseISO } from "date-fns";
import { tr } from "date-fns/locale";
import type { BusinessType, OrganizationType } from "@/lib/database.types";
import { ORGANIZATION_TYPE_LABELS } from "./constants.ts";
import { formatMoney } from "./format.ts";
import { buyukHarf, vertical } from "./vertical.ts";

/**
 * Push bildirim metinleri.
 *
 * Kime ve ne zaman gideceğine veritabanı karar veriyor
 * (notification_candidates, 0050). Burada yalnızca o satırdan başlık, metin
 * ve uygulamada açılacak ekran üretiliyor. Mobil uygulama `url`'yi
 * expo-router ile açıyor; yollar mobile/src/app altındaki ekranlarla aynı.
 */

export type NotificationKind =
  | "program_bugun"
  | "program_yarin"
  | "hafta_kaldi"
  | "haftalik_ozet"
  | "vade_yaklasiyor"
  | "vade_bugun"
  | "vade_gecti"
  | "bakiye_acik"
  | "yeni_talep"
  | "talep_yanitsiz"
  | "opsiyon_doluyor"
  | "sozlesme_yok"
  | "teslim_yarin"
  | "teslim_gecti"
  | "teslim_bekliyor";

export type NotificationCandidate = {
  user_id: string;
  kind: NotificationKind;
  dedup_key: string;
  payload: Record<string, unknown>;
};

export type NotificationMessage = { title: string; body: string; url: string };

type Item = { id: string; customer: string; type: OrganizationType; date: string; start: string; end: string };

/** Programda en fazla bu kadar iş sayılır; fazlası "…" olur. */
const MAX_ITEMS = 4;

const gun = (iso: string) => format(parseISO(iso), "d MMMM EEEE", { locale: tr });
const tur = (t: OrganizationType) => ORGANIZATION_TYPE_LABELS[t].toLocaleLowerCase("tr-TR");

/**
 * "nişan organizasyonu", "portre çekimi", "dış çekim".
 * Tür adı zaten "çekim" içeriyorsa ("Dış Çekim", "Ürün Çekimi") tekrar edilmez.
 */
export function eventPhrase(type: OrganizationType, bt: BusinessType): string {
  const v = vertical(bt);
  if (type === "diger") return v.event.singular;
  const label = tur(type);
  if (bt === "fotografci") return label.includes("çekim") ? label : `${label} çekimi`;
  return `${label} organizasyonu`;
}

function program(when: "Bugün" | "Yarın", items: Item[], bt: BusinessType): { body: string; url: string } {
  const v = vertical(bt);
  if (items.length === 1) {
    const i = items[0];
    const giris = when === "Bugün" ? "Günaydın, bugün" : "Yarın";
    return {
      body: `${giris} ${i.start}–${i.end} arası ${eventPhrase(i.type, bt)} var (${i.customer}).`,
      url: `/rezervasyon/${i.id}`,
    };
  }
  const list = items.slice(0, MAX_ITEMS).map((i) => `${i.start} ${tur(i.type)}`).join(", ");
  const more = items.length > MAX_ITEMS ? ", …" : "";
  const giris = when === "Bugün" ? "Günaydın, bugün" : "Yarın";
  return { body: `${giris} ${items.length} ${v.event.singular} var: ${list}${more}.`, url: "/takvim" };
}

function str(p: Record<string, unknown>, k: string): string {
  const v = p[k];
  return v == null ? "" : String(v);
}

export function buildNotification(c: NotificationCandidate, todayISO: string): NotificationMessage {
  const p = c.payload;
  const bt = (str(p, "bt") || "salon") as BusinessType;
  const v = vertical(bt);
  const id = str(p, "id");
  const customer = str(p, "customer");
  const type = (str(p, "type") || "diger") as OrganizationType;
  const amount = formatMoney(p.amount as number | string | undefined);

  switch (c.kind) {
    case "program_bugun": {
      const r = program("Bugün", p.items as Item[], bt);
      return { title: "Bugünün programı", ...r };
    }
    case "program_yarin": {
      const r = program("Yarın", p.items as Item[], bt);
      return { title: "Yarının programı", ...r };
    }
    case "hafta_kaldi":
      return {
        title: `${buyukHarf(eventPhrase(type, bt))} için 7 gün kaldı`,
        body: `${customer} · ${gun(str(p, "date"))}. Son hazırlıkları kontrol edin.`,
        url: `/rezervasyon/${id}`,
      };
    case "haftalik_ozet": {
      const count = Number(p.count ?? 0);
      const parts: string[] = [];
      if (count > 0) parts.push(`Bu hafta ${count} ${v.event.singular} var.`);
      if (p.expected != null && Number(p.expected) > 0) {
        parts.push(`${formatMoney(p.expected as number | string)} tahsilat bekleniyor.`);
      }
      return { title: "Haftanın özeti", body: parts.join(" "), url: "/takvim" };
    }
    case "vade_yaklasiyor": {
      const days = Number(p.days);
      return {
        title: `Ödeme ${days} gün sonra`,
        body: `${customer} · ${amount} kalan ödeme, vade ${gun(str(p, "due"))}.`,
        url: `/rezervasyon/${id}`,
      };
    }
    case "vade_bugun":
      return {
        title: "Bugün ödeme günü",
        body: `${customer} · ${amount} kalan ödemenin vadesi bugün.`,
        url: `/rezervasyon/${id}`,
      };
    case "vade_gecti":
      return {
        title: "Gecikmiş ödeme",
        body: `${customer} · ${amount} ödeme ${Math.abs(Number(p.days))} gündür gecikmede.`,
        url: `/rezervasyon/${id}`,
      };
    case "bakiye_acik":
      return {
        title: "Bakiye kapanmadı",
        body: `${customer} · ${eventPhrase(type, bt)} 3 gün sonra (${gun(str(p, "date"))}), ${amount} kalan bakiye henüz alınmadı.`,
        url: `/rezervasyon/${id}`,
      };
    case "yeni_talep": {
      const date = str(p, "date");
      return {
        title: "Yeni talep",
        body: date ? `${customer} · ${tur(type)}, ${gun(date)} için.` : `${customer} · ${tur(type)} talebi.`,
        url: `/talepler/${id}`,
      };
    }
    case "talep_yanitsiz":
      return {
        title: "Yanıt bekleyen talep",
        body: `Dün gelen talebe henüz dönülmedi: ${customer}, ${tur(type)}.`,
        url: `/talepler/${id}`,
      };
    case "opsiyon_doluyor": {
      const [expDate, expTime] = str(p, "expires").split("T");
      const ne = expDate === todayISO ? "bugün" : "yarın";
      return {
        title: "Opsiyon doluyor",
        body: `${customer} · ${gun(str(p, "date"))} opsiyonunun süresi ${ne} ${expTime} itibarıyla doluyor.`,
        url: `/talepler/${id}`,
      };
    }
    case "sozlesme_yok":
      return {
        title: "Sözleşme hazırlanmadı",
        body: `${customer} · ${eventPhrase(type, bt)} (${gun(str(p, "date"))}) 3 gündür sözleşmesiz.`,
        url: `/rezervasyon/${id}`,
      };
    case "teslim_yarin":
      return {
        title: "Teslim günü yarın",
        body: `${customer} · ${eventPhrase(type, bt)} teslimi yarın.`,
        url: `/rezervasyon/${id}`,
      };
    case "teslim_gecti":
      return {
        title: "Teslim gecikti",
        body: `${customer} · ${eventPhrase(type, bt)} için söz verilen teslim tarihi dün geçti.`,
        url: `/rezervasyon/${id}`,
      };
    case "teslim_bekliyor":
      return {
        title: "Teslim bekliyor",
        body: `${customer} · ${eventPhrase(type, bt)} 7 gün önce yapıldı, henüz teslim edilmedi.`,
        url: `/rezervasyon/${id}`,
      };
  }
}
