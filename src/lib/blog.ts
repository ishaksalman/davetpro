import type { ComponentType } from "react";

/**
 * Blog yazıları.
 *
 * NEDEN AÇIK KAYIT (dosya taraması değil): `fs` ile içerik klasörünü taramak
 * yerelde çalışıp Vercel'de boş dönebiliyor — dosyalar içe aktarılmadıkları
 * için çıktı izine girmiyorlar. Statik içe aktarma her ortamda aynı davranır
 * ve tip denetiminden geçer.
 *
 * Kaydı güncellemeyi unutma ihtimaline karşı tests/blog.test.mts klasördeki
 * her .mdx dosyasının burada olup olmadığına bakıyor.
 */
export type Yazi = {
  slug: string;
  baslik: string;
  ozet: string;
  /** ISO tarih. Yayın sırası ve <time> için. */
  tarih: string;
  /** Sonradan güncellendiyse. */
  guncellendi?: string;
  /**
   * Yazının başında "Kısaca" kutusunda görünen 3–5 cevap cümlesi.
   *
   * NEDEN: arama sonucundaki yapay zekâ özetleri ve sohbet asistanları
   * sayfanın ilk kısmından, tek başına anlaşılan net cümleleri alıp kaynak
   * gösteriyor. Her madde soruyu doğrudan cevaplamalı, bağlam istememeli.
   */
  kisaca?: string[];
  /** Hangi kitleye yazıldı — liste sayfasında rozet, iç bağlantıda yön. */
  kitle: "salon" | "fotografci" | "ikisi";
  /** Yayında değilse listede ve sitemap'te görünmez. */
  taslak?: boolean;
};

type Kayit = Yazi & { icerik: () => Promise<{ default: ComponentType }> };

const YAZILAR: Kayit[] = [
  {
    slug: "ayni-gune-iki-dugun-cakisma",
    baslik: "Düğün salonunda çift rezervasyon: aynı güne iki düğün nasıl önlenir?",
    ozet:
      "Çift rezervasyon defterle de takvimle de olabiliyor. Sorunun neden insan dikkatiyle çözülemediğini ve yazılımın nerede devreye girmesi gerektiğini anlatıyoruz.",
    tarih: "2026-09-29",
    kitle: "salon",
    kisaca: [
      "Çift rezervasyon defterde de takvim uygulamasında da olur; sebep dikkatsizlik değil, iki kişinin aynı anda tarih verebilmesidir.",
      "Kalıcı çözüm, çakışan kaydın uyarıyla değil kayıt anında reddedilmesidir.",
      "Arka arkaya iki organizasyon arasında temizlik ve kurulum için boşluk (ör. en az 1 saat) bırakılmalıdır.",
      "Opsiyonlu tarihler süreyle tutulmalı; süresi dolan opsiyon tarihi serbest bırakmalıdır.",
    ],
    icerik: () => import("@/content/blog/ayni-gune-iki-dugun-cakisma.mdx"),
  },
  {
    slug: "dugun-salonu-sozlesmesi",
    baslik: "Düğün salonu sözleşmesinde olması gereken 10 madde (kapora ve iptal dahil)",
    ozet:
      "Taraflardan mücbir sebebe on başlık, \"kapora iade edilmez\" maddesinin neden yetmediği, kademeli iptal tablosu ve sık yapılan beş hata. Kontrol listesiyle.",
    tarih: "2026-09-30",
    guncellendi: "2026-11-14",
    kitle: "salon",
    kisaca: [
      "Düğün salonu sözleşmesinde en az taraflar, tarih ve saat aralığı, kapsam, bedel ve ödeme planı, kapora, iptal, tarih değişikliği, mücbir sebep, salon kuralları ve imza maddeleri bulunmalıdır.",
      "\"Kapora iade edilmez\" cümlesi tek başına yetmez; kimin iptal ettiğine ve tarihe kalan süreye göre kademeli yazılmalıdır.",
      "Kalan ödemenin son tarihi yazılmazsa tahsilat organizasyon gecesine kalır.",
      "Hazır metin için düğün salonu sözleşmesi örneği Word olarak indirilebilir.",
    ],
    icerik: () => import("@/content/blog/dugun-salonu-sozlesmesi.mdx"),
  },
  {
    slug: "kapora-ne-kadar-alinmali",
    baslik: "Kapora ne kadar alınmalı? Oran, iade maddesi ve kalan ödeme",
    ozet:
      "Düğün ve organizasyonda yaygın kapora oranı, tarihe kalan süreye göre ayarlama, sözleşmedeki iade maddesi ve kalan ödemenin tarihi. Makbuz örneği ayrı sayfada.",
    tarih: "2026-10-01",
    guncellendi: "2026-12-23",
    kitle: "salon",
    kisaca: [
      "Düğün ve organizasyon işlerinde yaygın kapora oranı toplam bedelin yaklaşık %20–30'udur.",
      "Tarihe kalan süre kısaldıkça oran artırılabilir: bir yıl sonrası için %20, üç ay sonrası için %40 makul bir yaklaşımdır.",
      "Kaporanın tutarından çok iade koşulu belirleyicidir; müşteri iptali, işletme iptali ve tarih değişikliği ayrı ayrı yazılmalıdır.",
      "Kapora bir tahsilattır; diğer ödemelerle aynı yerde kaydedilmeli ve kalan tutarı düşürmelidir.",
    ],
    icerik: () => import("@/content/blog/kapora-ne-kadar-alinmali.mdx"),
  },
  {
    slug: "fotografci-sozlesmesi-telif",
    baslik: "Fotoğrafçı sözleşmesinde telif ve kullanım hakkı",
    ozet:
      "Eser sahipliği ile kullanım hakkı aynı şey değil. Müşteri ne yapabilir, fotoğrafçı portfolyosunda kullanabilir mi, ham dosya verilecek mi — hepsi sözleşmede netleşmeli.",
    tarih: "2026-10-02",
    kitle: "fotografci",
    kisaca: [
      "Fotoğrafın eser sahipliği fotoğrafçıda kalır; müşteriye verilen, belirli kullanım haklarıdır.",
      "Sözleşmede müşterinin kişisel ve ticari kullanımı, fotoğrafçının portfolyo kullanımı ve ham dosya verilip verilmeyeceği ayrı ayrı yazılmalıdır.",
      "Teslim kapsamı (kare sayısı, albüm, video) ve teslim süresi de sözleşmede rakamla yer almalıdır.",
    ],
    icerik: () => import("@/content/blog/fotografci-sozlesmesi-telif.mdx"),
  },
  {
    slug: "organizasyon-fiyat-teklifi",
    baslik: "Organizasyon fiyat teklifinde neler olmalı?",
    ozet:
      "WhatsApp'tan atılan rakam teklif değildir. Numara, geçerlilik süresi, kapsam dökümü ve gönderdikten sonraki takip — teklifi kazandıran yedi başlık.",
    tarih: "2026-10-03",
    kitle: "salon",
    kisaca: [
      "Bir organizasyon fiyat teklifinde numara, tarih, geçerlilik süresi, organizasyon bilgileri, paket kapsamı, ayrı satırda ek hizmetler, tutar dökümü ve ödeme koşulu bulunmalıdır.",
      "WhatsApp'tan atılan tek bir rakam teklif değildir; müşteri neyi karşılaştırdığını bilemez.",
      "Teklif gönderildikten sonra bir arama tarihi belirlemek, kazanma oranını belirleyen en basit adımdır.",
      "Teklif tarihi tutmaz; tarih kapora ve sözleşmeyle kesinleşir.",
    ],
    icerik: () => import("@/content/blog/organizasyon-fiyat-teklifi.mdx"),
  },
  {
    slug: "dugun-salonu-karlilik-hesabi",
    baslik: "Düğün salonunda kârlılık nasıl hesaplanır?",
    ozet:
      "Ciro, tahsilat ve kâr üç ayrı rakamdır. Satışın organizasyon tarihine, paranın işlem tarihine yazılması gerektiğini ve en büyük işin neden en kârlı olmadığını anlatıyoruz.",
    tarih: "2026-10-06",
    kitle: "salon",
    kisaca: [
      "Ciro, tahsilat ve kâr üç ayrı rakamdır: satılan iş, kasaya giren para ve giderlerden sonra kalan.",
      "Satış organizasyon tarihine, tahsilat ve gider işlem tarihine yazılır; ikisi karıştırılırsa aylık kâr yanlış görünür.",
      "Her organizasyonun geliri ve doğrudan giderleri ayrı hesaplanmalı; genel giderler ayrıca dağıtılmalıdır.",
      "En büyük iş her zaman en kârlı iş değildir; indirim ve gider birlikte okunmalıdır.",
    ],
    icerik: () => import("@/content/blog/dugun-salonu-karlilik-hesabi.mdx"),
  },
  {
    slug: "excel-ile-dugun-salonu-takibi",
    baslik: "Excel ile düğün salonu takibi nerede tıkanır?",
    ozet:
      "Excel kötü bir araç değil ve çoğu işletmede yeterli. Ama altı belirli noktada tıkanıyor. Hangisi sizde varsa sorun sizde değil, aracın sınırında.",
    tarih: "2026-10-08",
    guncellendi: "2026-12-20",
    kitle: "ikisi",
    kisaca: [
      "Excel tek kişinin tuttuğu, az organizasyonlu bir salon için çoğu zaman yeterlidir.",
      "İki kişinin aynı anda çalışması, silinen satır, bozulan formül ve kimin neyi değiştirdiğinin bilinmemesi Excel'in tıkandığı yerlerdir.",
      "Sözleşme ve teklif Excel'de hâlâ elle hazırlanır; organizasyon başına kâr ayrı tablo gerektirir.",
    ],
    icerik: () => import("@/content/blog/excel-ile-dugun-salonu-takibi.mdx"),
  },
  {
    slug: "dugun-salonu-programi-secimi",
    baslik: "Düğün salonu programı nasıl seçilir? Sorulacak 10 soru",
    ozet:
      "Masaüstü, Excel ve bulut programların karşılaştırması; çakışma engeli, silinemeyen tahsilat, opsiyonlu tarih ve organizasyon bazlı kâr. Demo kontrol listesi ve bir haftalık geçiş planıyla.",
    tarih: "2026-11-01",
    guncellendi: "2026-11-07",
    kitle: "salon",
    kisaca: [
      "Düğün salonu programı seçerken ilk bakılacak şey, aynı saate ikinci rezervasyonun uyarıyla mı yoksa kesin engelle mi durdurulduğudur.",
      "Kapora ve kalan ödeme ayrı izlenmeli, girilen tahsilat silinememeli, personel fiyatları görmeden çalışabilmelidir.",
      "Sözleşme ve teklif programdan çıkmalı; organizasyon başına kâr hesaplanabilmelidir.",
      "Ücretsiz takvim ve tablo araçları çakışmayı engellemez, tahsilatı silinemez tutmaz; salon programlarının çoğunda ise ücretsiz deneme süresi vardır.",
    ],
    icerik: () => import("@/content/blog/dugun-salonu-programi-secimi.mdx"),
  },
  {
    slug: "dugun-salonu-fiyati-nasil-belirlenir",
    baslik: "Düğün salonu fiyatı nasıl belirlenir?",
    ozet:
      "Maliyet tabanı, kişi başı ve paket fiyat, yoğun ve düşük tarih farkı, indirim sınırı. Fiyatı geçen sezonun biraz üstü diye değil, hesapla kurmanın yolu.",
    tarih: "2026-11-01",
    kitle: "salon",
    kisaca: [
      "Düğün salonu fiyatı maliyet tabanından kurulur: kişi başı değişken maliyet, organizasyon başı sabit maliyet ve genel gider payı.",
      "Türkiye'de kişi başı fiyat ve paket fiyat yaygındır; çoğu salon ikisini birlikte kullanır.",
      "Kişi başı fiyatta kesin kişi sayısının ne zaman bildirileceği ve fazla gelen davetlinin ücreti sözleşmede yazmalıdır.",
      "Yoğun tarihler (yaz cumartesileri) ile hafta içi ve kış tarihleri aynı fiyattan satılmamalıdır.",
    ],
    icerik: () => import("@/content/blog/dugun-salonu-fiyati-nasil-belirlenir.mdx"),
  },
  {
    slug: "fotografci-teslim-takibi",
    baslik: "Fotoğrafçılar için teslim takibi: albüm neden gecikir?",
    ozet:
      "Gecikme çekimde değil, çekimden sonra başlar. Seçim, düzenleme ve baskı aşamaları, hedef tarih, teslim bağlantısı ve kalan ödeme için kısa bir kontrol listesi.",
    tarih: "2026-11-01",
    kitle: "fotografci",
    kisaca: [
      "Albüm teslimi çoğunlukla çekimden sonra gecikir: seçim, düzenleme ve baskı aşamalarında.",
      "Teslim süresi sözleşmeye rakamla yazılmalı ve sürenin hangi adımdan sonra başladığı belirtilmelidir.",
      "Her işe hedef teslim tarihi verilmeli; teslim bağlantısı kayıtta saklanmalıdır.",
      "Kalan ödeme teslimden önce tamamlanmalıdır.",
    ],
    icerik: () => import("@/content/blog/fotografci-teslim-takibi.mdx"),
  },
  {
    slug: "dugun-salonu-iptali-kapora-iadesi",
    baslik: "Düğün salonu iptali: kapora iade edilir mi?",
    ozet:
      "Düğün salonu iptal edilince kaporaya ne olur? Bağlanma ve cayma parası farkı, \"iade edilmez\" maddesinin sınırı, kademeli iptal tablosu, ihtarname ve tüketici hakem heyeti.",
    tarih: "2026-12-12",
    kitle: "salon",
    kisaca: [
      "Düğün salonu iptalinde kaporanın ne olacağını önce sözleşmedeki iptal maddesi belirler.",
      "Açıkça cayma parası olarak kararlaştırılmadıysa kapora kanunen bağlanma parası sayılır (TBK m.177) ve tek başına cayma hakkı vermez.",
      "Tüketiciye matbu sözleşmeyle dayatılan, her durumda geçerli \"kapora iade edilmez\" maddesi haksız şart sayılabilir (6502 sayılı Kanun m.5).",
      "En savunulabilir yol, kesintiyi organizasyon tarihine kalan süreye bağlayan kademeli bir iptal maddesidir.",
      "İşletme iptal ederse kaporanın iadesi neredeyse her zaman gerekir.",
    ],
    icerik: () => import("@/content/blog/dugun-salonu-iptali-kapora-iadesi.mdx"),
  },
  {
    slug: "dugun-salonu-acmak",
    baslik: "Düğün salonu açmak: ruhsat, gerekli belgeler ve maliyet kalemleri",
    ozet:
      "Düğün salonu açmak için gerekenler: ruhsat şartları ve ruhsatı kimin verdiği, gerekli belgeler, kır düğünü mekânları için notlar, ne kadara mal olacağının hesabı ve ne zaman kâra geçileceği.",
    tarih: "2026-12-12",
    kitle: "salon",
    kisaca: [
      "Düğün salonu açmanın ilk adımı, ruhsat alabilecek bir bina bulmaktır: yapı kullanma izin belgesi ve imar durumu bu kullanıma uygun olmalıdır.",
      "İşyeri açma ve çalışma ruhsatı, ilçe belediyesinin ruhsat birimine başvurularak alınır; güncel belge listesi belediyeye göre değişir.",
      "Yemek hazırlanıyorsa İl Tarım ve Orman Müdürlüğü'ne gıda işletmesi kaydı, personel için SGK işyeri tescili gerekir.",
      "Maliyet üç parçada hesaplanır: açılış yatırımı, her organizasyonun maliyeti ve organizasyon olsun olmasın ödenen genel gider.",
      "Başa baş noktası: aylık genel gider ÷ (organizasyon başı fiyat − organizasyon başı değişken maliyet).",
    ],
    icerik: () => import("@/content/blog/dugun-salonu-acmak.mdx"),
  },
  {
    slug: "dugun-salonu-gider-kalemleri",
    baslik: "Düğün salonu gider kalemleri: maliyet nasıl hesaplanır?",
    ozet:
      "Düğün salonu maliyetini oluşturan gider kalemleri üç grupta: kişi başı değişken, organizasyon başı sabit ve genel gider. Hangisi nereye yazılır, hangi tarihe yazılır?",
    tarih: "2026-12-12",
    kitle: "salon",
    kisaca: [
      "Düğün salonu giderleri üç gruptur: kişi başı değişken (yemek, servis), organizasyon başı sabit (süsleme, DJ, ek personel) ve genel gider (kira, maaş, reklam).",
      "İlk iki grup organizasyona, genel gider aya yazılır.",
      "Bir organizasyonun maliyeti = kişi başı gider × davetli sayısı + organizasyon başı sabit gider + genel gider payı.",
      "Gider, nakit akışı için ödeme tarihine, kârlılık için organizasyon tarihine göre okunur.",
    ],
    icerik: () => import("@/content/blog/dugun-salonu-gider-kalemleri.mdx"),
  },
  {
    slug: "dugun-salonu-reklami-musteri-bulma",
    baslik: "Düğün salonu reklamı nasıl yapılır? Müşteri bulmanın 5 yolu",
    ozet:
      "Düğün salonuna müşteri bulmak için Google İşletme Profili, Instagram, web sitesi, düğün siteleri ve referans. Slogan nasıl yazılır, hangi kanalın rezervasyon getirdiği nasıl ölçülür?",
    tarih: "2026-12-12",
    kitle: "salon",
    kisaca: [
      "Çift düğün salonunu Google'da arar, Instagram'da eler, WhatsApp'tan fiyat sorar ve yerinde görür; reklam bu adımların her birinde görünür olmalıdır.",
      "En verimli ücretsiz kanallar eksiksiz bir Google İşletme Profili, düzenli güncellenen Instagram ve memnun müşteriden yorumdur.",
      "Her talepte \"Bizi nereden duydunuz?\" sorusu kaydedilmeli; bütçe rezervasyon getiren kanala kaydırılmalıdır.",
      "Rezervasyonu reklam değil, fiyat sorusuna aynı gün verilen kapsamlı cevap ve teklif sonrası takip kazandırır.",
    ],
    icerik: () => import("@/content/blog/dugun-salonu-reklami-musteri-bulma.mdx"),
  },
  {
    slug: "dugun-fotografcisi-fiyat-listesi",
    baslik: "Düğün fotoğrafçısı fiyat listesi nasıl hazırlanır? (2026)",
    ozet:
      "Düğün fotoğrafçısı fiyat listesinde olması gerekenler: paketler, kapsam, teslim süresi, ek hizmetler, ödeme koşulu. Fiyatı belirleyen kalemler ve listeyi gönderme biçimi.",
    tarih: "2026-12-12",
    kitle: "fotografci",
    kisaca: [
      "Düğün fotoğrafçısı fiyat listesinde en fazla üç dört paket, her paketin kapsamı, teslim biçimi ve süresi, ayrı satırda ek hizmetler, ödeme koşulu ve geçerlilik tarihi bulunmalıdır.",
      "Paket adları kapsamı anlatmalıdır: \"Gold\" değil \"Dış çekim + salon\".",
      "Fiyatın altında çekim sonrası seçim ve düzenleme emeği de hesaplanmalıdır; en çok unutulan kalem budur.",
      "Ham dosya, drone, klip gibi ek hizmetler pakete gömülmeden ayrı fiyatlandırılmalıdır.",
    ],
    icerik: () => import("@/content/blog/dugun-fotografcisi-fiyat-listesi.mdx"),
  },
];

/** Yayındakiler, yeniden eskiye. */
export function yayindakiYazilar(): Yazi[] {
  return YAZILAR.filter((y) => !y.taslak).sort((a, b) =>
    b.tarih.localeCompare(a.tarih),
  );
}

export function yaziBul(slug: string): Kayit | undefined {
  return YAZILAR.find((y) => y.slug === slug && !y.taslak);
}

/** Test ve sitemap için: taslaklar dahil tüm kayıtlı slug'lar. */
export function tumSluglar(): string[] {
  return YAZILAR.map((y) => y.slug);
}

export const KITLE_ETIKET: Record<Yazi["kitle"], string> = {
  salon: "Düğün salonu",
  fotografci: "Fotoğrafçı",
  ikisi: "Genel",
};

/**
 * Yazı sonundaki ürün bağlantısı — kitlenin kendi sayfasına. Fotoğrafçı
 * yazısını okuyan kişiyi salon anasayfasına göndermek onu kaybettiriyordu.
 */
export const KITLE_URUN: Record<
  Yazi["kitle"],
  { baslik: string; metin: string; href: string; bag: string }
> = {
  salon: {
    baslik: "Rezervasyon, kapora ve sözleşme tek panelde",
    metin: "DavetPro düğün salonları ve organizasyon firmaları için.",
    href: "/",
    bag: "Düğün salonu programını inceleyin",
  },
  fotografci: {
    baslik: "Çekimden albüm teslimine tek panelde",
    metin: "DavetPro fotoğrafçılar ve stüdyolar için.",
    href: "/fotografci-programi",
    bag: "Fotoğrafçı programını inceleyin",
  },
  ikisi: {
    baslik: "Defteri ve Excel'i bırakın",
    metin: "DavetPro salonlar, organizasyon firmaları ve fotoğrafçılar için.",
    href: "/",
    bag: "DavetPro'yu inceleyin",
  },
};

/**
 * Yazı sonundaki "ilgili yazılar": önce aynı kitle, sonra genel yazılar,
 * en son diğerleri. Yazılar arası bağlantı, yeni yazının dizine girmesini
 * ve eskilerin güç kazanmasını hızlandırıyor.
 */
export function ilgiliYazilar(slug: string, adet: number): Yazi[] {
  const yazi = YAZILAR.find((y) => y.slug === slug);
  if (!yazi) return [];
  const puan = (y: Yazi) =>
    y.kitle === yazi.kitle ? 0 : y.kitle === "ikisi" || yazi.kitle === "ikisi" ? 1 : 2;
  return yayindakiYazilar()
    .filter((y) => y.slug !== slug)
    .sort((a, b) => puan(a) - puan(b))
    .slice(0, adet);
}
