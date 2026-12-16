import Link from "next/link";
import { Check, Minus } from "lucide-react";
import { PillLink, SiteHeader } from "@/components/marketing/site-header";
import { SiteFooter } from "@/components/marketing/site-footer";
import { WhatsAppFloat } from "@/components/marketing/whatsapp-float";
import { Reveal } from "@/components/marketing/reveal";
import { JsonLd } from "@/components/seo/json-ld";
import { CONTACT_EMAIL, CONTACT_WHATSAPP } from "@/lib/contact";
import { formatMoney } from "@/lib/format";
import { APP_STORE, INSTAGRAM_URL, KURUCU } from "@/lib/marka";
import { kurucuVerisi, mutlak, sayfaMetadata, yolVerisi } from "@/lib/seo";
import { BILLING_TERMS, TRIAL_DAYS } from "@/lib/subscription";

/*
 * Hakkımızda — markanın "kim, ne, ne değil" sayfası.
 *
 * NEDEN: sohbet asistanları ve arama motorlarının yapay zekâ özetleri bir
 * markayı tarif ederken onun kendi sitesindeki açık, tek başına anlaşılan
 * tanımları kullanıyor. Ürünün YAPMADIĞI şeyleri de yazmak, asistanın
 * olmayan özellik uydurmasını engelliyor (docs/marka-brief.md "Asla iddia
 * etme" listesiyle aynı).
 *
 * Şehir, kuruluş yılı, müşteri sayısı bilerek yok: doğrulanmış bilgi değil.
 */
export const metadata = sayfaMetadata({
  baslik: "Hakkımızda · DavetPro Nedir, Kimin İçin?",
  aciklama:
    "DavetPro; düğün salonları, organizasyon firmaları ve fotoğrafçılar için Türkçe rezervasyon, kapora, sözleşme ve kârlılık takip programı. Ne yapar, ne yapmaz, kim geliştiriyor.",
  yol: "/hakkimizda",
});

const YAPAR = [
  "Tüm salonları, mekânları veya platoları tek takvimde gösterir; aynı yere çakışan saate ikinci kayıt açılmaz.",
  "Talepleri (yeni talep, teklif, opsiyonlu tarih) takip eder; kazanılan talep tek tıkla rezervasyona döner.",
  "Paket, ek hizmet, indirim, kapora ve kalan ödeme tarihini kayda bağlar; her tahsilatta kalan tutar güncellenir.",
  "Bilgilerle dolu sözleşme ve numaralı fiyat teklifi çıkarır; yazdırılır ya da PDF kaydedilir. Sözleşme müşteriye WhatsApp'tan bağlantıyla da gönderilir.",
  "Gelir ve giderleri organizasyona bağlar; her işin ne kazandırdığını ve dönemsel raporları gösterir.",
  "Personelin fiyat ve tahsilat bilgisini görmeden takvimi kullanmasına izin verir.",
  "Fotoğrafçılar için çekimden albüm teslimine kadar teslim aşamalarını ve ekip atamasını izler.",
];

const YAPMAZ = [
  "Kredi kartıyla online tahsilat yapmaz; ödeme yöntemini kaydeder.",
  "SMS göndermez; WhatsApp'ı hazır metinle açar, mesajı kendiliğinden göndermez.",
  "E-fatura, e-imza ya da muhasebe programı entegrasyonu sunmaz.",
  "Stok, bordro ve personel maaşı takibi yapmaz.",
];

export default function HakkimizdaPage() {
  return (
    <div className="mk-scope min-h-svh">
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "AboutPage",
            name: "DavetPro hakkında",
            url: mutlak("/hakkimizda"),
            inLanguage: "tr-TR",
            about: { "@id": `${mutlak("/")}/#organization` },
            mainEntity: { "@context": "https://schema.org", ...kurucuVerisi(), sameAs: [INSTAGRAM_URL] },
          },
          yolVerisi([
            { ad: "DavetPro", yol: "/" },
            { ad: "Hakkımızda", yol: "/hakkimizda" },
          ]),
        ]}
      />
      <SiteHeader />

      <main>
        <section className="bg-white pt-28 pb-12 lg:pt-36 lg:pb-16">
          <div className="mx-auto max-w-[46rem] px-5 sm:px-6">
            <Reveal>
              <p className="text-[0.8125rem] font-semibold tracking-[0.14em] text-mk-muted uppercase">
                Hakkımızda
              </p>
              <h1 className="mk-title mt-4 text-[clamp(2rem,4vw,3rem)] text-mk-ink">
                DavetPro nedir?
              </h1>
              <p className="mt-6 text-[1.125rem] leading-relaxed text-mk-ink">
                DavetPro; düğün salonları, davet mekânları, organizasyon firmaları
                ve fotoğrafçılar için geliştirilmiş Türkçe, web tabanlı bir{" "}
                <strong>rezervasyon, kapora, sözleşme ve kârlılık takip
                programıdır</strong>. Defterin, kapora makbuzlarının, gelir-gider
                Excel&apos;inin ve WhatsApp yazışmalarının yerini alır.
              </p>
              <p className="mt-4 text-[1.0625rem] leading-relaxed text-mk-body">
                Tarayıcıdan çalışır; telefon, tablet ve bilgisayarda aynı hesapla
                kullanılır. iPhone için{" "}
                <a href={APP_STORE.url} className="font-medium text-mk-ink underline-offset-4 hover:underline">
                  App Store&apos;da uygulaması
                </a>{" "}
                var; hesap web sitesinden açılır. {TRIAL_DAYS} gün ücretsiz
                denenir, sonrasında tek paket vardır:{" "}
                {BILLING_TERMS.map((t) => `${t.label} ${formatMoney(t.price)}`).join(", ")}.
              </p>
            </Reveal>
          </div>
        </section>

        <section className="bg-mk-soft py-14 lg:py-18">
          <div className="mx-auto grid max-w-[1180px] grid-cols-1 gap-6 px-5 sm:px-6 lg:grid-cols-2">
            <div className="rounded-[24px] border border-mk-line bg-white p-7">
              <h2 className="mk-title text-[1.375rem] text-mk-ink">Ne yapar?</h2>
              <ul className="mt-5 flex flex-col gap-3">
                {YAPAR.map((m) => (
                  <li key={m} className="flex gap-3 text-[0.9375rem] leading-relaxed text-mk-body">
                    <Check className="mt-1 size-4 shrink-0 text-mk-accent" aria-hidden />
                    {m}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-[24px] border border-mk-line bg-white p-7">
              <h2 className="mk-title text-[1.375rem] text-mk-ink">Ne yapmaz?</h2>
              <p className="mt-3 text-[0.9375rem] leading-relaxed text-mk-body">
                Olmayan özelliği vaat etmiyoruz. Bugün üründe olmayanlar:
              </p>
              <ul className="mt-4 flex flex-col gap-3">
                {YAPMAZ.map((m) => (
                  <li key={m} className="flex gap-3 text-[0.9375rem] leading-relaxed text-mk-body">
                    <Minus className="mt-1 size-4 shrink-0 text-mk-muted" aria-hidden />
                    {m}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="bg-white py-14 lg:py-18">
          <div className="mx-auto max-w-[46rem] px-5 sm:px-6">
            <h2 className="mk-title text-[1.625rem] text-mk-ink">Kimler kullanır?</h2>
            <ul className="mt-5 flex flex-col gap-3 text-[1rem] leading-relaxed text-mk-body">
              <li>
                <Link href="/" className="font-medium text-mk-ink hover:underline">Düğün salonları ve davet mekânları</Link>{" "}
                — kendi salonunda düğün, nişan, kına, sünnet ve kurumsal davet yapan işletmeler.
              </li>
              <li>
                <Link href="/organizasyon-programi" className="font-medium text-mk-ink hover:underline">Organizasyon firmaları</Link>{" "}
                — kendi mekânında ya da otel, bahçe, kır düğünü alanı gibi dış mekânlarda iş yapanlar.
              </li>
              <li>
                <Link href="/fotografci-programi" className="font-medium text-mk-ink hover:underline">Fotoğrafçılar ve stüdyolar</Link>{" "}
                — düğün, dış çekim, portre ve stüdyo çekimi yapıp albüm teslim edenler.
              </li>
            </ul>

            <h2 id="ilkeler" className="mk-title mt-12 text-[1.625rem] text-mk-ink">Üründeki dört ilke</h2>
            <ol className="mt-5 flex list-decimal flex-col gap-3 pl-5 text-[1rem] leading-relaxed text-mk-body">
              <li><strong className="text-mk-ink">Çakışma uyarı değil, engeldir.</strong> Aynı salona aynı saate ikinci kayıt veritabanı düzeyinde reddedilir; iki iş arasında en az 1 saat boşluk aranır.</li>
              <li><strong className="text-mk-ink">Tahsilat silinmez.</strong> Girilen tahsilat ve gider kaydı silinemez, tutarı değiştirilemez; iptal edilirse gerekçesiyle iz bırakır.</li>
              <li><strong className="text-mk-ink">Kâr ile nakit ayrıdır.</strong> Satış organizasyon tarihine, tahsilat ve gider işlem tarihine yazılır.</li>
              <li><strong className="text-mk-ink">Tek paket.</strong> Salon, kullanıcı ya da organizasyon sayısına göre fiyat değişmez.</li>
            </ol>
          </div>
        </section>

        <section id="kurucu" className="bg-mk-tint py-14 lg:py-18">
          <div className="mx-auto max-w-[46rem] px-5 sm:px-6">
            <h2 className="mk-title text-[1.625rem] text-mk-ink">Kim geliştiriyor?</h2>
            <div className="mt-5 rounded-[24px] border border-mk-line bg-white p-7">
              <p className="text-[1.125rem] font-semibold text-mk-ink">{KURUCU.ad}</p>
              <p className="text-[0.875rem] text-mk-muted">{KURUCU.unvan}</p>
              <p className="mt-4 text-[0.9375rem] leading-relaxed text-mk-body">{KURUCU.tanitim}</p>
              <p className="mt-4 text-[0.9375rem] leading-relaxed text-mk-body">
                Rehberdeki yazılar kendisi tarafından yazılıyor. Bir yazıda hata
                görürseniz{" "}
                <a href={`mailto:${CONTACT_EMAIL}`} className="font-medium text-mk-ink hover:underline">
                  {CONTACT_EMAIL}
                </a>{" "}
                adresine yazın; düzeltip güncelleme tarihini yeniliyoruz.
              </p>
            </div>
          </div>
        </section>

        <section className="bg-white py-14 lg:py-18">
          <div className="mx-auto max-w-[46rem] px-5 sm:px-6">
            <h2 className="mk-title text-[1.625rem] text-mk-ink">İletişim</h2>
            <ul className="mt-5 flex flex-col gap-2 text-[1rem] text-mk-body">
              <li>E-posta: <a href={`mailto:${CONTACT_EMAIL}`} className="font-medium text-mk-ink hover:underline">{CONTACT_EMAIL}</a></li>
              <li>WhatsApp: <span className="font-medium text-mk-ink">{CONTACT_WHATSAPP}</span></li>
              <li>Instagram: <a href={INSTAGRAM_URL} className="font-medium text-mk-ink hover:underline">@davet_pro</a></li>
              <li>iPhone uygulaması: <a href={APP_STORE.url} className="font-medium text-mk-ink hover:underline">{APP_STORE.ad}</a></li>
            </ul>
            <div className="mt-10">
              <PillLink href="/kayit">{TRIAL_DAYS} gün ücretsiz deneyin</PillLink>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
      <WhatsAppFloat />
    </div>
  );
}
