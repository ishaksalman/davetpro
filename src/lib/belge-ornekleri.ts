/**
 * Sözleşme dışındaki indirilebilir belge örnekleri (kapora makbuzu, fiyat
 * teklifi). Aynı model hem sayfada gösteriliyor hem Word dosyasına
 * dönüşüyor (lib/docx.ts → belgeDocx); iki ayrı metin tutulsaydı biri
 * güncellenip diğeri eski kalırdı.
 *
 * Köşeli parantezli değerler ([Müşteri adı]) doldurulacak alanlardır:
 * sayfada mavi, Word'de sarı işaretli görünür.
 *
 * Teklif örneğinin bölümleri ürünün kendi teklif çıktısıyla aynı sırada
 * (components/contracts/quote-document.tsx): "DavetPro bunu sizin için
 * dolduruyor" sözü ancak böyle doğru kalıyor.
 */

export type Blok =
  | { tur: "bolum"; baslik: string }
  | { tur: "satirlar"; satirlar: [string, string][] }
  | { tur: "tablo"; basliklar: string[]; satirlar: string[][]; vurguSon?: number }
  | { tur: "metin"; metin: string }
  | { tur: "imza"; taraflar: string[] };

export type Belge = { baslik: string; bloklar: Blok[] };

/** "[Alan]" parçalarını ayırır: sayfada ve Word'de vurgulamak için. */
export function alanlaraAyir(metin: string): { metin: string; alan: boolean }[] {
  return metin
    .split(/(\[[^\]]+\])/)
    .filter(Boolean)
    .map((p) => ({ metin: p, alan: /^\[[^\]]+\]$/.test(p) }));
}

export const KAPORA_MAKBUZU: Belge = {
  baslik: "KAPORA MAKBUZU",
  bloklar: [
    {
      tur: "satirlar",
      satirlar: [
        ["Makbuz No", "[KP-2026-001]"],
        ["Tarih", "[gg.aa.yyyy]"],
      ],
    },
    { tur: "bolum", baslik: "Ödeyen" },
    {
      tur: "satirlar",
      satirlar: [
        ["Ad Soyad", "[Müşteri adı soyadı]"],
        ["T.C. Kimlik No", "[T.C. kimlik no]"],
        ["Telefon", "[Telefon]"],
      ],
    },
    { tur: "bolum", baslik: "Ödeme" },
    {
      tur: "satirlar",
      satirlar: [
        ["Tutar (rakamla)", "[₺30.000]"],
        ["Tutar (yazıyla)", "[Otuz bin Türk lirası]"],
        ["Ödeme şekli", "[Nakit / Havale-EFT / Kredi kartı]"],
      ],
    },
    { tur: "bolum", baslik: "Neye karşılık" },
    {
      tur: "satirlar",
      satirlar: [
        ["Organizasyon türü", "[Düğün / Nişan / Kına / Sünnet]"],
        ["Organizasyon tarihi ve saati", "[gg.aa.yyyy, 19:00–23:00]"],
        ["Salon / mekân", "[Salon adı]"],
        ["Sözleşme No", "[S-2026-001]"],
      ],
    },
    { tur: "bolum", baslik: "Bakiye" },
    {
      tur: "satirlar",
      satirlar: [
        ["Toplam sözleşme bedeli", "[₺120.000]"],
        ["Bu ödeme dahil ödenen", "[₺30.000]"],
        ["Kalan tutar", "[₺90.000]"],
        ["Kalan ödemenin son tarihi", "[gg.aa.yyyy]"],
      ],
    },
    {
      tur: "metin",
      metin:
        "Yukarıda yazılı tutar, belirtilen organizasyon için kapora olarak tahsil edilmiştir ve toplam bedelden düşülür. İptal hâlinde kaporanın iadesi [S-2026-001] numaralı sözleşmenin [8.] maddesindeki koşullara tabidir.",
    },
    { tur: "imza", taraflar: ["TESLİM ALAN (İŞLETME)", "ÖDEYEN"] },
  ],
};

export const FIYAT_TEKLIFI: Belge = {
  baslik: "TEKLİF",
  bloklar: [
    {
      tur: "satirlar",
      satirlar: [
        ["Teklif No", "[T-2026-001]"],
        ["Tarih", "[gg.aa.yyyy]"],
        ["Geçerlilik", "[gg.aa.yyyy tarihine kadar]"],
      ],
    },
    { tur: "bolum", baslik: "Müşteri" },
    {
      tur: "satirlar",
      satirlar: [
        ["Ad Soyad", "[Müşteri adı soyadı]"],
        ["Telefon", "[Telefon]"],
      ],
    },
    { tur: "bolum", baslik: "Organizasyon" },
    {
      tur: "satirlar",
      satirlar: [
        ["Tür", "[Düğün / Nişan / Kına / Kurumsal]"],
        ["Tarih", "[gg.aa.yyyy]"],
        ["Saat", "[19:00–23:00]"],
        ["Kişi sayısı", "[300]"],
        ["Mekân", "[Salon adı veya dış mekân adresi]"],
      ],
    },
    { tur: "bolum", baslik: "Teklif detayı" },
    {
      tur: "tablo",
      basliklar: ["Kalem", "Açıklama", "Tutar"],
      satirlar: [
        ["Paket", "[Paket adı: menü, pasta, içecek, salon süsleme]", "[₺90.000]"],
        ["Ek hizmet", "[DJ ve ses-ışık]", "[₺12.000]"],
        ["Ek hizmet", "[Gelin arabası süsleme]", "[₺3.000]"],
        ["Paket / hizmet bedeli", "", "[₺105.000]"],
        ["İndirim", "[Hafta içi indirimi]", "[−₺5.000]"],
        ["TOPLAM", "", "[₺100.000]"],
      ],
      vurguSon: 1,
    },
    { tur: "bolum", baslik: "Ödeme koşulları" },
    {
      tur: "metin",
      metin:
        "Kesin rezervasyon için sözleşme imzasında [toplam bedelin %25'i] kapora alınır. Kalan tutar organizasyon tarihinden en geç [7 gün] önce ödenir. Tarih, kapora alınana kadar başka müşteriye verilebilir.",
    },
    { tur: "bolum", baslik: "Notlar" },
    {
      tur: "metin",
      metin:
        "[Pakete dahil olmayanlar: fotoğraf ve video, nikâh memuru ücreti. Kişi sayısı organizasyondan 10 gün önce kesinleştirilir; fazla gelen her kişi için kişi başı fiyat uygulanır.]",
    },
    {
      tur: "metin",
      metin: "Bu teklif bilgilendirme amaçlıdır; kesin rezervasyon sözleşme ile kurulur.",
    },
  ],
};
