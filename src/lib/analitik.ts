/**
 * Google Analytics 4: hangi sayfa ölçülür, adresin nesi gönderilir.
 *
 * NEDEN AÇIK LİSTE: uygulama içi adreslerde müşteri kayıt kimlikleri,
 * /s/<token> ve /sifre-yenile adreslerinde ise belgeyi/hesabı açan gizli
 * anahtarlar var; bunlar Google'a gitmemeli. Listeye eklenmesi unutulan yeni
 * bir sayfa ölçülmemiş olur, sızdırılmış değil.
 * tests/analitik.test.mts tanıtım sayfalarının eksik kalmadığını denetliyor.
 */
export const OLCULEN_YOLLAR = [
  "/fiyatlar",
  "/organizasyon-programi",
  "/fotografci-programi",
  "/dugun-salonu-sozlesme-ornegi",
  "/fotografci-sozlesme-ornegi",
  "/kapora-makbuzu-ornegi",
  "/organizasyon-fiyat-teklifi-ornegi",
  "/hakkimizda",
  "/blog",
  "/gizlilik",
  "/kullanim-kosullari",
  "/giris",
  "/kayit",
] as const;

/** Trafik kaynağını belirleyen, kişisel veri taşımayan parametreler. */
const KORUNAN_PARAMETRELER = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_term",
  "utm_content",
  "gclid",
];

export function olculurMu(yol: string): boolean {
  return yol === "/" || OLCULEN_YOLLAR.some((o) => yol === o || yol.startsWith(`${o}/`));
}

/** Sorgu ve çapayı atar: /giris?devam=/musteriler/<kimlik> olduğu gibi gitmesin. */
export function temizAdres(adres: string): string {
  const url = new URL(adres);
  const kalan = new URLSearchParams();
  for (const ad of KORUNAN_PARAMETRELER) {
    const deger = url.searchParams.get(ad);
    if (deger) kalan.set(ad, deger);
  }
  const sorgu = kalan.toString();
  return `${url.origin}${url.pathname}${sorgu ? `?${sorgu}` : ""}`;
}

/**
 * Yönlendiren adres. Kendi sitemizin ölçülmeyen bir sayfasından geliniyorsa
 * yalnızca kök adres verilir; boş bırakılsa gtag document.referrer'a dönerdi.
 */
export function temizYonlendiren(yonlendiren: string, koken: string): string {
  if (!yonlendiren) return "";
  const url = new URL(yonlendiren);
  if (url.origin !== koken) return yonlendiren;
  return olculurMu(url.pathname) ? temizAdres(yonlendiren) : `${koken}/`;
}

/** Ölçüm kimliği tanımsız veya bozuksa null: ne betik yüklenir ne izin sorulur. */
export function olcumKimligi(deger: string | undefined): string | null {
  const kimlik = deger?.trim();
  return kimlik && /^G-[A-Z0-9]+$/.test(kimlik) ? kimlik : null;
}
