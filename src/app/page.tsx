import { Audiences } from "@/components/marketing/audiences";
import { Bento } from "@/components/marketing/bento";
import { CtaBand } from "@/components/marketing/cta-band";
import { Faq } from "@/components/marketing/faq";
import { FeatureCards } from "@/components/marketing/feature-cards";
import { FeatureSections } from "@/components/marketing/feature-sections";
import { Hero } from "@/components/marketing/hero";
import { MetinBolumu } from "@/components/marketing/metin-bolumu";
import Link from "next/link";
import { Pricing } from "@/components/marketing/pricing";
import { SiteFooter } from "@/components/marketing/site-footer";
import { WhatsAppFloat } from "@/components/marketing/whatsapp-float";
import { SiteHeader } from "@/components/marketing/site-header";
import { JsonLd } from "@/components/seo/json-ld";
import { formatMoney } from "@/lib/format";
import { kurulusVerisi, mobilUygulamaVerisi, sayfaMetadata, yazilimVerisi, type Soru } from "@/lib/seo";
import { ENTRY_TERM, TRIAL_DAYS } from "@/lib/subscription";

/*
 * Oturum kontrolü sayfada DEĞİL proxy'de (lib/supabase/session.ts). Sayfa
 * çerez okumayınca derlemede statik üretiliyor ve CDN'den sunuluyor; önceden
 * her ziyarette sunucuda yeniden çiziliyordu (ilk bayt ~1-2 sn).
 */
export const metadata = sayfaMetadata({
  baslik: "Düğün Salonu Programı",
  mutlakBaslik: "Düğün Salonu Programı · Rezervasyon ve Kapora Takibi | DavetPro",
  aciklama:
    "Düğün salonları, organizasyon firmaları ve fotoğrafçılar için rezervasyon takvimi, kapora ve tahsilat takibi, sözleşme ve kârlılık raporu. 30 gün ücretsiz.",
  yol: "/",
});

/** Sayfada görünen sorular — FAQPage verisi de bunlardan üretiliyor. */
const SORULAR: Soru[] = [
  {
    soru: "Düğün salonu programı ne işe yarar?",
    cevap:
      "Rezervasyon defterinin, kapora makbuzlarının ve gelir-gider Excel'inin yerini alır. Hangi tarihin dolu olduğu, kimden ne kadar kapora alındığı, kalan ödemenin ne zaman geleceği ve her organizasyonun ne kazandırdığı tek ekranda görünür.",
  },
  {
    soru: "Hangi işletmeler kullanabilir?",
    cevap:
      "Düğün salonları, davet salonları, kır düğünü mekânları, kına ve nişan organizasyonu yapan firmalar, kurumsal etkinlik ve organizasyon firmaları ile düğün fotoğrafçıları ve stüdyolar. Kayıt olurken işletme tipini seçiyorsunuz; takvim, gider kalemleri ve sözleşme metni buna göre geliyor.",
  },
  {
    soru: "Aynı salona aynı saatte iki rezervasyon girilebilir mi?",
    cevap:
      "Hayır. Çakışma veritabanı düzeyinde engellenir: aynı salona çakışan saatte kayıt açılmaz, arka arkaya organizasyonlar arasında da en az 1 saat boşluk aranır. Birden çok salonunuz varsa hepsi aynı takvimde ayrı ayrı izlenir.",
  },
  {
    soru: "Kapora ve kalan ödeme nasıl takip ediliyor?",
    cevap:
      "Kaporayı ve kalan ödeme tarihini girersiniz; her tahsilatta kalan tutar kendiliğinden güncellenir. Vadesi yaklaşan ödemeler panelde listelenir. Girilen tahsilat silinemez, iptal edilirse gerekçesiyle iz bırakır.",
  },
  {
    soru: "Opsiyonlu tarih (tarih tutma) takibi yapılabiliyor mu?",
    cevap:
      "Evet. Müşteri karar verene kadar tarihi süreli opsiyonla tutabilirsiniz; süresi yaklaşan opsiyonlar uyarı olarak görünür. Talepler yeni, teklif verildi ve opsiyonlu aşamalarında izlenir, kazanılan talep tek tıkla rezervasyona döner.",
  },
  {
    soru: "Gelir-gider ve tahsilat takibi yapıyor mu?",
    cevap:
      "Evet. Tahsilatlar (nakit, havale/EFT, kredi kartı) ve giderler kategoriyle kaydedilir; her organizasyonun geliri ve gideri ayrı görünür. Aylık gelir-gider, salon performansı ve yoğun gün raporları hazır gelir. Genel bir ön muhasebe programı değildir: e-fatura ve stok takibi yoktur.",
  },
  {
    soru: "Sözleşme ve teklif çıkarabiliyor muyum?",
    cevap:
      "Evet. Rezervasyon bilgileriyle dolu sözleşme ve fiyat teklifi tek tıkla yazdırılır ya da PDF olarak kaydedilir. Sözleşmeyi müşteriye WhatsApp'tan bağlantı olarak da gönderebilirsiniz; müşteri giriş yapmadan açıp okur.",
  },
  {
    soru: "Personelim tutarları görmeden takvimi kullanabilir mi?",
    cevap:
      "Evet. Fiyat ve tahsilat bilgisi rezervasyondan ayrı tutulur. Finans yetkisi verilmeyen kullanıcı takvimi, müşteriyi ve organizasyon ayrıntısını görür, tutarları görmez.",
  },
  {
    soru: "Telefondan kullanılabiliyor mu, kurulum gerekiyor mu?",
    cevap:
      "Kurulum yok; tarayıcıdan açılıyor. Telefon, tablet ve bilgisayarda aynı hesapla çalışır. Kayıt birkaç dakika sürer, salonlarınızı ve paketlerinizi tanımlayıp ilk rezervasyonu hemen girebilirsiniz.",
  },
  {
    soru: "iPhone veya Android uygulaması var mı?",
    cevap:
      "iPhone için App Store'da \"DavetPro Düğün Salonu Programı\" uygulaması var; hesabınızla giriş yapıp takvim ve rezervasyonlara bakabilirsiniz. Hesap web sitesinden açılır. Android'de şimdilik telefonun tarayıcısından kullanılıyor; ayrı kurulum gerekmiyor.",
  },
  {
    soru: "Ücretsiz düğün salonu programı var mı?",
    cevap: `DavetPro'yu ${TRIAL_DAYS} gün ücretsiz, tüm özellikleriyle kullanabilirsiniz; kart bilgisi istenmez ve deneme bitince kendiliğinden ücret alınmaz. Süresiz ücretsiz bir sürüm yok. Ücretsiz seçenek arayanlar genellikle Excel şablonu kullanıyor; Excel'in nerede yetmediğini rehberimizde anlattık.`,
  },
  {
    soru: "Fiyatı ne kadar, deneme süresi var mı?",
    cevap: `${TRIAL_DAYS} gün ücretsiz deneyebilirsiniz; kart bilgisi istenmez. Sonrasında tek paket var: ${ENTRY_TERM.label} ${formatMoney(ENTRY_TERM.price)}. Salon ve kullanıcı sayısına göre fiyat değişmez.`,
  },
];

export default function LandingPage() {
  return (
    // mk-scope: tanıtım sayfası sabit açık paletle çalışır, koyu tema tercihi
    // burada uygulanmaz (bkz. globals.css → "Tanıtım sayfası").
    <div className="mk-scope min-h-svh">
      <JsonLd data={[...kurulusVerisi(), yazilimVerisi(), mobilUygulamaVerisi()]} />
      <SiteHeader />
      <main>
        <Hero />
        <FeatureCards />
        <FeatureSections />
        <Audiences />
        <Bento />
        <MetinBolumu id="nedir" baslik="Düğün salonu takip programı nedir?">
          <p>
            Düğün salonu takip programı (rezervasyon programı ya da salon yönetim
            sistemi olarak da aranır), bir salonun tarihlerini, müşterilerini,
            kaporalarını ve gelir-giderini tek yerde tutan yazılımdır. Amaç üç
            soruya anında cevap vermektir: <strong>Bu tarih boş mu?</strong>{" "}
            <strong>Kimden ne kadar alacağım var?</strong>{" "}
            <strong>Bu organizasyon bana ne kazandırdı?</strong>
          </p>
          <p>
            DavetPro bunu düğün salonları, davet mekânları ve{" "}
            <Link href="/organizasyon-programi">organizasyon firmaları</Link> için
            yapar; <Link href="/fotografci-programi">fotoğrafçılar</Link> için ayrıca
            çekim ve albüm teslim takibi vardır. Tarayıcıdan çalışır, kurulum
            istemez.
          </p>
          <h3>Defter, Excel ve DavetPro</h3>
          <div className="overflow-x-auto">
          <table className="min-w-[32rem]">
            <thead>
              <tr>
                <th></th>
                <th>Defter</th>
                <th>Excel</th>
                <th>DavetPro</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Aynı güne çift rezervasyon</td>
                <td>Dikkate kalır</td>
                <td>Dikkate kalır</td>
                <td>Kayıt açılmaz</td>
              </tr>
              <tr>
                <td>Kalan ödeme</td>
                <td>Elle hesap</td>
                <td>Formülle, bozulabilir</td>
                <td>Her tahsilatta güncellenir</td>
              </tr>
              <tr>
                <td>Silinen ödeme kaydı</td>
                <td>Sayfa koparılır</td>
                <td>Satır silinir</td>
                <td>Silinemez, iptal iz bırakır</td>
              </tr>
              <tr>
                <td>Sözleşme</td>
                <td>Elle yazılır</td>
                <td>Ayrı belge</td>
                <td>Bilgilerle dolu çıkar</td>
              </tr>
              <tr>
                <td>Organizasyon başına kâr</td>
                <td>Yok</td>
                <td>Ayrı tablo gerekir</td>
                <td>Kendiliğinden</td>
              </tr>
              <tr>
                <td>Personel tutarları görür mü</td>
                <td>Evet</td>
                <td>Evet</td>
                <td>Yetki verilmezse hayır</td>
              </tr>
            </tbody>
          </table>
          </div>
          <p>
            Excel&apos;in nerede yetip nerede tıkandığını{" "}
            <Link href="/blog/excel-ile-dugun-salonu-takibi">Excel ile düğün salonu takibi</Link>{" "}
            yazısında, program seçerken sorulacak soruları{" "}
            <Link href="/blog/dugun-salonu-programi-secimi">düğün salonu programı nasıl seçilir</Link>{" "}
            yazısında anlattık.
          </p>
        </MetinBolumu>
        <Pricing />
        <Faq
          sorular={SORULAR}
          aciklama="Düğün salonu programı hakkında en çok sorulanlar."
          tinted
        />
        <CtaBand />
      </main>
      <SiteFooter />
      <WhatsAppFloat />
    </div>
  );
}
