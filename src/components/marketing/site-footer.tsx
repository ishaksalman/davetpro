import Link from "next/link";
import { Mail, Phone } from "lucide-react";
import { Logo } from "@/components/brand/logo";
import { CONTACT_EMAIL, CONTACT_WHATSAPP } from "@/lib/contact";
import { APP_STORE, INSTAGRAM_URL } from "@/lib/marka";

/*
 * Altbilgi her tanıtım sayfasında var; buradaki bağlantılar sitenin iç
 * bağlantı iskeleti. Önceden "Kullanım" sütunundaki dört bağlantının dördü
 * de aynı çapaya gidiyordu, fotoğrafçı ve rehber sayfalarına hiç bağlantı
 * yoktu.
 */
const COLUMNS: { title: string; links: { label: string; href: string; external?: boolean }[] }[] = [
  {
    title: "Ürün",
    links: [
      { label: "Düğün salonu programı", href: "/" },
      { label: "Organizasyon programı", href: "/organizasyon-programi" },
      { label: "Fotoğrafçı programı", href: "/fotografci-programi" },
      { label: "Fiyatlar", href: "/fiyatlar" },
      { label: "iPhone uygulaması", href: APP_STORE.url, external: true },
    ],
  },
  {
    title: "Ücretsiz şablonlar",
    links: [
      { label: "Düğün salonu sözleşmesi örneği", href: "/dugun-salonu-sozlesme-ornegi" },
      { label: "Fotoğrafçı sözleşmesi örneği", href: "/fotografci-sozlesme-ornegi" },
      { label: "Kapora makbuzu örneği", href: "/kapora-makbuzu-ornegi" },
      { label: "Organizasyon fiyat teklifi örneği", href: "/organizasyon-fiyat-teklifi-ornegi" },
    ],
  },
  {
    title: "Rehber",
    links: [
      { label: "Düğün salonu programı seçimi", href: "/blog/dugun-salonu-programi-secimi" },
      { label: "Düğün salonu açmak", href: "/blog/dugun-salonu-acmak" },
      { label: "Düğün salonu iptali ve kapora iadesi", href: "/blog/dugun-salonu-iptali-kapora-iadesi" },
      { label: "Kârlılık hesabı", href: "/blog/dugun-salonu-karlilik-hesabi" },
      { label: "Tüm rehberler", href: "/blog" },
    ],
  },
  {
    title: "DavetPro",
    links: [
      { label: "Hakkımızda", href: "/hakkimizda" },
      { label: "Instagram", href: INSTAGRAM_URL, external: true },
      { label: "Giriş yap", href: "/giris" },
      { label: "Kayıt ol", href: "/kayit" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-mk-line bg-mk-soft">
      <div className="mx-auto max-w-[1180px] px-5 sm:px-6">
        <div className="grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-[1.3fr_repeat(4,minmax(0,1fr))] lg:gap-8">
          {/* Marka + iletişim */}
          <div className="max-w-[22rem]">
            <Logo className="text-mk-ink" />
            <p className="mt-5 text-[0.9375rem] leading-relaxed text-mk-body">
              Düğün salonları, organizasyon firmaları ve fotoğrafçılar için
              rezervasyon, kapora, sözleşme ve kârlılık yönetimi.
            </p>

            <div className="mt-6 flex flex-col gap-2.5">
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="inline-flex items-center gap-2.5 text-[0.875rem] text-mk-body transition-colors hover:text-mk-ink"
              >
                <Mail className="size-4 text-mk-muted" />
                {CONTACT_EMAIL}
              </a>
              <a
                href={`tel:+9${CONTACT_WHATSAPP.replace(/\D/g, "")}`}
                className="inline-flex items-center gap-2.5 text-[0.875rem] text-mk-body transition-colors hover:text-mk-ink"
              >
                <Phone className="size-4 text-mk-muted" />
                {CONTACT_WHATSAPP}
              </a>
            </div>
          </div>

          {/* Bağlantı sütunları */}
          {COLUMNS.map((col) => (
            <div key={col.title}>
              <p className="text-[0.8125rem] font-semibold tracking-wide text-mk-ink">
                {col.title}
              </p>
              <ul className="mt-4 flex flex-col gap-3">
                {col.links.map((link) => (
                  <li key={link.label}>
                    {link.external ? (
                      <a
                        href={link.href}
                        rel="noopener"
                        className="text-[0.875rem] text-mk-body transition-colors hover:text-mk-ink"
                      >
                        {link.label}
                      </a>
                    ) : (
                      <Link
                        href={link.href}
                        className="text-[0.875rem] text-mk-body transition-colors hover:text-mk-ink"
                      >
                        {link.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-mk-line py-7">
          <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
            <p className="text-[0.8125rem] text-mk-muted">
              © {new Date().getFullYear()} DavetPro. Tüm hakları saklıdır.
            </p>
            <nav aria-label="Yasal" className="flex gap-5 text-[0.8125rem] text-mk-muted">
              <Link href="/gizlilik" className="transition-colors hover:text-mk-ink">Gizlilik Politikası</Link>
              <Link href="/kullanim-kosullari" className="transition-colors hover:text-mk-ink">Kullanım Koşulları</Link>
            </nav>
          </div>
        </div>
      </div>
    </footer>
  );
}
