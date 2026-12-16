/**
 * Markanın dışarıdaki kimliği: kurucu, resmî profiller, mağaza bağlantısı.
 *
 * NEDEN TEK YER: arama motorları ve yapay zekâ asistanları markayı "aynı
 * isim, aynı profiller, aynı kişi" tutarlılığıyla tanıyor (varlık/entity).
 * Hakkımızda sayfası, yazar kutusu, kuruluş verisi (sameAs) ve altbilgi bu
 * dosyadan beslenir; biri güncellenip diğeri eski kalırsa sinyal bölünür.
 *
 * KURAL: burada yalnızca DOĞRULANMIŞ bilgi durur. Şehir, kuruluş yılı,
 * müşteri sayısı gibi alanlar bilerek yok — kullanıcı vermedi, uydurulmaz.
 */

export const KURUCU = {
  ad: "Ishak Salman",
  unvan: "DavetPro kurucusu",
  /** Yazar kutusundaki kısa tanıtım. Ürün brifindeki iddialarla sınırlı. */
  tanitim:
    "DavetPro'yu düğün salonları, organizasyon firmaları ve fotoğrafçıların defter, Excel ve WhatsApp arasında dağılan rezervasyon, kapora ve sözleşme işini tek yerde toplamak için geliştiriyor. Rehberdeki yazılar ürünün iş kurallarına (çakışma engeli, değiştirilemez tahsilat, organizasyon bazlı kâr) ve sahadaki gündelik işleyişe dayanıyor.",
} as const;

/** iOS uygulaması (App Store'da yayında; hesap açma web'de). */
export const APP_STORE = {
  id: "6838093570",
  url: "https://apps.apple.com/tr/app/id6838093570",
  ad: "DavetPro Düğün Salonu Programı",
} as const;

export const INSTAGRAM_URL = "https://www.instagram.com/davet_pro/";

/** Kuruluş verisindeki sameAs: markanın resmî dış profilleri. */
export const RESMI_PROFILLER = [INSTAGRAM_URL, APP_STORE.url] as const;
