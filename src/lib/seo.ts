import type { Metadata } from "next";
import { env } from "@/lib/env";
import { CONTACT_EMAIL, CONTACT_WHATSAPP } from "@/lib/contact";
import { BILLING_TERMS, PLAN_FEATURES, TRIAL_DAYS } from "@/lib/subscription";
import { APP_STORE, KURUCU, RESMI_PROFILLER } from "@/lib/marka";

/**
 * Tanıtım sayfalarının arama motoru ve paylaşım bilgileri tek yerde.
 *
 * NEDEN YARDIMCI: Next metadata nesnelerini SIĞ birleştiriyor. Bir sayfa
 * `openGraph: { title }` verdiğinde kökteki `openGraph` (görsel, site adı,
 * dil) tamamen siliniyordu; /fiyatlar ve blog yazıları WhatsApp'ta görselsiz
 * paylaşılıyor, Twitter başlığı da anasayfanınki kalıyordu. Her sayfa bu
 * yardımcıdan geçince eksik alan kalmıyor.
 */

export const SITE_NAME = "DavetPro";

/** Kök paylaşım görseli (app/opengraph-image.tsx). */
const VARSAYILAN_GORSEL = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: "DavetPro · Düğün salonu, organizasyon ve fotoğrafçı programı",
};

type SayfaBilgisi = {
  /** <title> — şablon " · DavetPro" ekler. `mutlakBaslik` verilirse o kullanılır. */
  baslik: string;
  /** Şablonsuz tam başlık (anasayfa gibi). */
  mutlakBaslik?: string;
  aciklama: string;
  /** "/" ile başlayan yol. */
  yol: string;
  /** Paylaşım kartı başlığı; verilmezse başlıktan türetilir. */
  paylasimBasligi?: string;
  tur?: "website" | "article";
  yayin?: string;
  guncelleme?: string;
  /** Sayfaya özel paylaşım görseli (ör. blog yazısının kendi görseli). */
  gorsel?: { url: string; width: number; height: number; alt: string };
};

export function sayfaMetadata(s: SayfaBilgisi): Metadata {
  const paylasim = s.paylasimBasligi ?? s.mutlakBaslik ?? `${s.baslik} · ${SITE_NAME}`;
  const gorsel = s.gorsel ?? VARSAYILAN_GORSEL;
  return {
    title: s.mutlakBaslik ? { absolute: s.mutlakBaslik } : s.baslik,
    description: s.aciklama,
    alternates: { canonical: s.yol },
    openGraph: {
      type: s.tur ?? "website",
      locale: "tr_TR",
      siteName: SITE_NAME,
      url: s.yol,
      title: paylasim,
      description: s.aciklama,
      images: [gorsel],
      ...(s.tur === "article"
        ? { publishedTime: s.yayin, modifiedTime: s.guncelleme ?? s.yayin }
        : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: paylasim,
      description: s.aciklama,
      images: [gorsel.url],
    },
  };
}

/* ------------------------------------------------------------------------- */
/* Yapısal veri (schema.org JSON-LD)                                          */
/* ------------------------------------------------------------------------- */

export const mutlak = (yol: string) => `${env.appUrl}${yol === "/" ? "" : yol}`;

const ORG_ID = () => `${env.appUrl}/#organization`;
const SITE_ID = () => `${env.appUrl}/#website`;
const UYGULAMA_ID = () => `${env.appUrl}/#software`;
const MOBIL_ID = () => `${env.appUrl}/#ios-app`;
const KURUCU_ID = () => `${env.appUrl}/hakkimizda#kurucu`;

/**
 * Kurucu — yazıların yazarı. Hakkımızda sayfasındaki görünen bilgiyle aynı;
 * yazı verisinde Organization yerine gerçek kişi göstermek, "kim yazdı"
 * sorusuna cevap veriyor (Google'ın içerik kalitesi rehberindeki "Who").
 */
export const kurucuVerisi = () => ({
  "@type": "Person",
  "@id": KURUCU_ID(),
  name: KURUCU.ad,
  jobTitle: KURUCU.unvan,
  url: mutlak("/hakkimizda"),
  worksFor: { "@type": "Organization", "@id": ORG_ID(), name: SITE_NAME },
});

/**
 * Yayıncı her blokta AÇIK yazılıyor: veriler ayrı <script> bloklarında ve
 * Google bloklar arası @id başvurusunu her zaman çözmüyor.
 */
const yayinci = () => ({
  "@type": "Organization",
  "@id": ORG_ID(),
  name: SITE_NAME,
  url: mutlak("/"),
  logo: { "@type": "ImageObject", url: mutlak("/icon-512.png"), width: 512, height: 512 },
});

/** Kuruluş + web sitesi: arama sonucundaki marka adı ve logo için. */
export function kurulusVerisi() {
  return [
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      "@id": ORG_ID(),
      name: SITE_NAME,
      url: mutlak("/"),
      logo: { "@type": "ImageObject", url: mutlak("/icon-512.png"), width: 512, height: 512 },
      description:
        "DavetPro, düğün salonları, davet mekânları, organizasyon firmaları ve fotoğrafçılar için Türkçe rezervasyon, kapora, sözleşme ve kârlılık takip programıdır.",
      email: CONTACT_EMAIL,
      telephone: `+90${CONTACT_WHATSAPP.replace(/\D/g, "").replace(/^0/, "")}`,
      sameAs: [...RESMI_PROFILLER],
      founder: kurucuVerisi(),
      knowsAbout: [
        "Düğün salonu programı",
        "Düğün salonu rezervasyon takibi",
        "Kapora ve tahsilat takibi",
        "Düğün salonu sözleşmesi",
        "Organizasyon programı",
        "Fotoğrafçı takip programı",
      ],
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "customer support",
        telephone: `+90${CONTACT_WHATSAPP.replace(/\D/g, "").replace(/^0/, "")}`,
        email: CONTACT_EMAIL,
        areaServed: "TR",
        availableLanguage: "Turkish",
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      "@id": SITE_ID(),
      name: SITE_NAME,
      url: mutlak("/"),
      inLanguage: "tr-TR",
      publisher: yayinci(),
    },
  ];
}

/**
 * Yazılım ürünü + fiyat teklifleri. Fiyatlar BILLING_TERMS'ten geliyor; elle
 * yazılsaydı fiyat değişince arama sonucundaki rakam eski kalırdı.
 */
export function yazilimVerisi() {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "@id": UYGULAMA_ID(),
    name: SITE_NAME,
    url: mutlak("/"),
    applicationCategory: "BusinessApplication",
    applicationSubCategory: "Düğün salonu ve organizasyon yönetim programı",
    operatingSystem: "Web (tarayıcı), iOS",
    inLanguage: "tr-TR",
    description:
      "Düğün salonları, organizasyon firmaları ve fotoğrafçılar için rezervasyon takvimi, kapora ve tahsilat takibi, teklif ve sözleşme, gelir-gider ve kârlılık raporları.",
    featureList: PLAN_FEATURES.join(", "),
    sameAs: [APP_STORE.url],
    publisher: yayinci(),
    offers: BILLING_TERMS.map((t) => ({
      "@type": "Offer",
      name: `${t.label} abonelik`,
      price: t.price.toFixed(2),
      priceCurrency: "TRY",
      url: mutlak("/fiyatlar"),
      availability: "https://schema.org/InStock",
      description: `${t.months} aylık kullanım; ${TRIAL_DAYS} gün ücretsiz deneme.`,
    })),
  };
}

/**
 * iOS uygulaması. Uygulama App Store'da "DavetPro Düğün Salonu Programı"
 * adıyla yayında; hesap web'de açılıyor, uygulama mevcut hesapla giriş için.
 */
export function mobilUygulamaVerisi() {
  return {
    "@context": "https://schema.org",
    "@type": "MobileApplication",
    "@id": MOBIL_ID(),
    name: APP_STORE.ad,
    operatingSystem: "iOS",
    applicationCategory: "BusinessApplication",
    inLanguage: "tr-TR",
    installUrl: APP_STORE.url,
    url: APP_STORE.url,
    isPartOf: { "@id": UYGULAMA_ID() },
    publisher: yayinci(),
    offers: { "@type": "Offer", price: "0", priceCurrency: "TRY" },
  };
}

export type Soru = { soru: string; cevap: string };

/** Sık sorulanlar — yalnızca sayfada GÖRÜNEN sorular için kullanılmalı. */
export function sssVerisi(sorular: Soru[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: sorular.map((s) => ({
      "@type": "Question",
      name: s.soru,
      acceptedAnswer: { "@type": "Answer", text: s.cevap },
    })),
  };
}

/** Sayfa yolu: arama sonucunda adres yerine "DavetPro › Rehber › …" görünür. */
export function yolVerisi(adimlar: { ad: string; yol: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: adimlar.map((a, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: a.ad,
      item: mutlak(a.yol),
    })),
  };
}

/** Rehber listesi: sayfadaki yazılar, görünen sırayla. */
export function rehberVerisi(
  aciklama: string,
  yazilar: { slug: string; baslik: string }[],
) {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": mutlak("/blog"),
    url: mutlak("/blog"),
    name: "DavetPro Rehber",
    description: aciklama,
    inLanguage: "tr-TR",
    isPartOf: { "@type": "WebSite", "@id": SITE_ID(), name: SITE_NAME, url: mutlak("/") },
    publisher: yayinci(),
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: yazilar.length,
      itemListElement: yazilar.map((y, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: y.baslik,
        url: mutlak(`/blog/${y.slug}`),
      })),
    },
  };
}

/** Yasal metinler gibi özel türü olmayan düz sayfalar. */
export function sayfaVerisi(s: { ad: string; aciklama: string; yol: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": mutlak(s.yol),
    url: mutlak(s.yol),
    name: s.ad,
    description: s.aciklama,
    inLanguage: "tr-TR",
    isPartOf: { "@type": "WebSite", "@id": SITE_ID(), name: SITE_NAME, url: mutlak("/") },
    publisher: yayinci(),
  };
}

export function yaziVerisi(y: {
  baslik: string;
  ozet: string;
  slug: string;
  tarih: string;
  guncellendi?: string;
  kisaca?: string[];
}) {
  const adres = mutlak(`/blog/${y.slug}`);
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: y.baslik,
    description: y.ozet,
    datePublished: y.tarih,
    dateModified: y.guncellendi ?? y.tarih,
    inLanguage: "tr-TR",
    mainEntityOfPage: { "@type": "WebPage", "@id": adres },
    url: adres,
    image: `${adres}/opengraph-image`,
    author: kurucuVerisi(),
    publisher: yayinci(),
    ...(y.kisaca?.length ? { abstract: y.kisaca.join(" ") } : {}),
  };
}
