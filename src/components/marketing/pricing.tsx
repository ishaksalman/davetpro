import Link from "next/link";
import { Check } from "lucide-react";
import { PillLink } from "@/components/marketing/site-header";
import { Reveal } from "@/components/marketing/reveal";
import { cn } from "@/lib/utils";
import { formatMoney } from "@/lib/format";
import {
  ENTRY_TERM,
  FREE_MONTHS_YEARLY,
  MONTHLY_PRICE,
  PLAN_FEATURES,
  TRIAL_DAYS,
  YEARLY_TERM,
} from "@/lib/subscription";

/**
 * Fiyatlar @/lib/subscription'dan geliyor; uygulama içindeki abonelik sayfası
 * da aynı kaynağı kullanıyor. İki yerde ayrı yazıldığı için bir süre farklı
 * rakamlar görünüyordu.
 *
 * Kademe yok, tek paket, tüm özellikler açık. Gerekçesi subscription.ts'te.
 */
const PLANS = [
  {
    name: "DavetPro",
    // Giriş bedeli en kısa dönem; uzun dönem avantajı notta duruyor.
    price: formatMoney(ENTRY_TERM.price),
    period: `/ ${ENTRY_TERM.label}`,
    note: `Ayda ${formatMoney(MONTHLY_PRICE)}. ${YEARLY_TERM.label} ödeyin ${formatMoney(YEARLY_TERM.price)}, ${FREE_MONTHS_YEARLY} ay ücretsiz.`,
    featured: true,
    features: PLAN_FEATURES,
    cta: "Ücretsiz deneyin",
  },
  {
    name: "Kurumsal",
    price: "Teklif",
    period: null,
    note: "Firmanıza özel ihtiyaçlar için konuşalım.",
    features: [
      "DavetPro'daki her şey",
      "Firmanıza özel ekran ve alan talepleri",
      "Mevcut sisteminizden veri aktarımı",
      "Entegrasyon ve özel geliştirme",
      "Kurulum ve öncelikli destek",
    ],
    cta: "Bize ulaşın",
    href: "mailto:merhaba@davetpro.com",
  },
];

export function Pricing() {
  return (
    <section id="fiyatlar" className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-[1180px] px-5 sm:px-6">
        <Reveal className="mx-auto max-w-[38rem] text-center">
          <h2>
            <span className="block text-[0.8125rem] font-semibold tracking-[0.14em] text-mk-muted uppercase">
              Düğün salonu programı fiyatları
            </span>
            <span className="mk-title mt-4 block text-[clamp(1.9rem,3.6vw,2.75rem)] text-mk-ink">
              Tek paket, her şey dahil.
            </span>
          </h2>
          <p className="mt-5 text-[1.0625rem] leading-relaxed text-mk-body">
            Kademe yok, ek modül yok. Salon ve kullanıcı sınırı olmadan tüm
            özellikler her abonelikte açık. {TRIAL_DAYS} gün ücretsiz deneyin,
            kart istemiyoruz; istediğiniz zaman iptal edebilirsiniz.
          </p>
          <p className="mt-4 text-[0.9375rem]">
            <Link
              href="/fiyatlar"
              className="font-medium text-mk-ink underline underline-offset-4 hover:no-underline"
            >
              Ödeme, deneme ve iptal hakkında her şey
            </Link>
          </p>
        </Reveal>

        <div className="mx-auto mt-14 grid max-w-3xl items-start gap-4 sm:grid-cols-2">
          {PLANS.map((plan, i) => (
            <Reveal key={plan.name} delay={i * 90}>
              <div
                className={cn(
                  "flex h-full flex-col rounded-[24px] p-8",
                  plan.featured
                    ? "bg-mk-ink text-white shadow-[0_30px_70px_-30px_rgba(11,18,32,0.55)]"
                    : "border border-mk-line bg-white",
                )}
              >
                <div className="flex items-center justify-between gap-3">
                  <h3
                    className={cn(
                      "text-[1.0625rem] font-semibold tracking-tight",
                      plan.featured ? "text-white" : "text-mk-ink",
                    )}
                  >
                    {plan.name}
                  </h3>
                  {/* Rozet yok: tek paket varken "en çok seçilen" demek
                      seçenek olduğunu ima eder. */}
                </div>

                <p
                  className={cn(
                    "mt-5 text-[2.25rem] leading-none font-semibold tracking-tight",
                    plan.featured ? "text-white" : "text-mk-ink",
                  )}
                >
                  <span className="tabular">{plan.price}</span>
                  {/* Dönem eki plandan geliyor; sabit "/ ay" yazılıydı ve
                      fiyat yıllığa çevrildiğinde yanlış kalıyordu. */}
                  {plan.period && (
                    <span
                      className={cn(
                        "text-[0.875rem] font-normal",
                        plan.featured ? "text-white/60" : "text-mk-muted",
                      )}
                    >
                      {" "}
                      {plan.period}
                    </span>
                  )}
                </p>

                <p
                  className={cn(
                    "mt-3 text-[0.875rem] leading-relaxed",
                    plan.featured ? "text-white/65" : "text-mk-muted",
                  )}
                >
                  {plan.note}
                </p>

                <ul className="mt-7 flex flex-1 flex-col gap-3">
                  {plan.features.map((f) => (
                    <li
                      key={f}
                      className={cn(
                        "flex gap-2.5 text-[0.9375rem] leading-relaxed",
                        plan.featured ? "text-white/85" : "text-mk-body",
                      )}
                    >
                      <Check
                        className={cn(
                          "mt-1 size-3.5 shrink-0",
                          plan.featured ? "text-[#16e0b4]" : "text-mk-ink",
                        )}
                        strokeWidth={3}
                      />
                      {f}
                    </li>
                  ))}
                </ul>

                <div className="mt-8">
                  <PillLink
                    href={plan.href ?? "/kayit"}
                    className={cn("w-full justify-between", !plan.featured && "sm:w-auto")}
                  >
                    {plan.cta}
                  </PillLink>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
