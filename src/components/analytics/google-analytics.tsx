"use client";

import Link from "next/link";
import Script from "next/script";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { olculurMu, temizAdres, temizYonlendiren } from "@/lib/analitik";
import { izinOku, izinYaz, useIzin } from "./izin";

declare global {
  interface Window {
    dataLayer?: unknown[];
  }
}

// Yalnızca tarayıcıda, sayfa ömrü boyunca bir kez kurulan durum.
let baslatildi = false;
let sonAdres: string | null = null;

// gtag dizi değil `arguments` nesnesi bekliyor; dizi itilirse yok sayıyor.
const gtag: (...degerler: unknown[]) => void = function () {
  // eslint-disable-next-line prefer-rest-params
  window.dataLayer!.push(arguments);
};

function sayfaGoruntule(kimlik: string) {
  const adres = temizAdres(location.href);
  if (adres === sonAdres) return;

  window.dataLayer ??= [];
  const bilgi = {
    page_location: adres,
    page_referrer: sonAdres ?? temizYonlendiren(document.referrer, location.origin),
  };
  if (!baslatildi) {
    // Ziyaretçi yalnızca ölçüme izin verdi. Reklam izinleri kapatılmazsa Google
    // _gcl_au reklam çerezini de bırakıyor.
    gtag("consent", "default", {
      analytics_storage: "granted",
      ad_storage: "denied",
      ad_user_data: "denied",
      ad_personalization: "denied",
    });
  }
  // "set" sonraki otomatik olaylara da (kaydırma, etkileşim) temiz adresi verir.
  gtag("set", bilgi);

  if (!baslatildi) {
    baslatildi = true;
    /*
     * Giriş yapan kullanıcı panele sayfa yenilenmeden geçiyor; betik bellekte
     * kalıyor. gtag her gönderimden önce bu bayrağa bakıyor, değer o anki
     * adresten hesaplandığı için panelden ve izin geri alınınca hiçbir şey
     * gitmiyor.
     */
    Object.defineProperty(window, `ga-disable-${kimlik}`, {
      configurable: true,
      get: () => !olculurMu(location.pathname) || izinOku() !== "kabul",
    });
    gtag("js", new Date());
    // İlk görüntülemeyi config kendisi gönderiyor (send_page_view: false bunu
    // durdurmuyor); ayrıca page_view yollamak ilk sayfayı iki kez sayardı.
    gtag("config", kimlik, {
      ...bilgi,
      // Gizlilik politikası: veriler reklam amacıyla paylaşılmaz.
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
    });
  } else {
    /*
     * GA4 yönetiminde "tarayıcı geçmişi olaylarına dayalı sayfa değişiklikleri"
     * KAPALI olmalı: açıkken her geçiş iki kez sayılıyor ve önceki adres
     * temizlenmeden gidiyor.
     */
    gtag("event", "page_view", { ...bilgi, send_to: kimlik });
  }

  sonAdres = adres;
}

/**
 * GA4'ün önerilen "sign_up" etkinliği. Yalnızca kaydın yapıldığı bildirilir;
 * formdaki hiçbir bilgi gönderilmez. Ölçüm başlamadıysa (izin yok) sessizce geçer.
 */
export function kayitBildir() {
  if (baslatildi) gtag("event", "sign_up", { method: "eposta" });
}

/** Herkese açık sayfalarda, ziyaretçi izin verdiyse GA4 ölçümü; vermediyse izin bandı. */
export function GoogleAnalytics({ kimlik }: { kimlik: string }) {
  const yol = usePathname();
  const izin = useIzin();
  const olculur = olculurMu(yol);
  const etkin = olculur && izin === "kabul";

  useEffect(() => {
    if (etkin) sayfaGoruntule(kimlik);
  }, [etkin, yol, kimlik]);

  if (etkin) {
    return <Script src={`https://www.googletagmanager.com/gtag/js?id=${kimlik}`} />;
  }
  return olculur && izin === null ? <IzinBandi /> : null;
}

const DUGME =
  "inline-flex h-10 flex-1 items-center justify-center rounded-full border border-mk-ink px-5 text-sm font-semibold text-mk-ink transition-colors hover:bg-mk-tint focus-visible:ring-3 focus-visible:ring-mk-ink/25 focus-visible:outline-none";

function IzinBandi() {
  return (
    <section
      aria-label="Çerez izni"
      // Telefonda sağ alttaki WhatsApp düğmesinin üstünde durur.
      className="fixed inset-x-4 bottom-22 z-50 rounded-2xl border border-mk-line bg-white p-5 shadow-[0_20px_50px_-20px_rgba(11,18,32,0.35)] sm:right-auto sm:bottom-6 sm:left-6 sm:w-96"
    >
      <p className="text-sm leading-relaxed text-mk-body">
        Siteyi geliştirmek için ziyaretleri Google Analytics ile ölçmek istiyoruz. İzin
        vermezseniz ölçüm çerezi kullanılmaz.{" "}
        <Link href="/gizlilik" className="font-medium text-mk-ink underline underline-offset-4">
          Ayrıntılar
        </Link>
      </p>
      {/* İki seçenek bilerek aynı görünümde: izin özgürce verilmeli. */}
      <div className="mt-4 flex gap-3">
        <button type="button" className={DUGME} onClick={() => izinYaz("ret")}>
          Reddet
        </button>
        <button type="button" className={DUGME} onClick={() => izinYaz("kabul")}>
          Kabul et
        </button>
      </div>
    </section>
  );
}
