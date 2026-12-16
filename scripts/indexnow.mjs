/**
 * IndexNow: Bing ve Yandex'e "bu adresler değişti" bildirimi.
 *
 * NEDEN: ChatGPT'nin web araması Bing dizinini kullanıyor; Türkiye'de Yandex
 * de pay sahibi. İkisi de sitemap'i seyrek okuyor. IndexNow ile değişen
 * sayfa dakikalar içinde taranıyor. Google IndexNow'u desteklemiyor — onun
 * için Search Console'dan dizin isteği gerekiyor.
 *
 * Anahtar public/<anahtar>.txt dosyasında; arama motoru dosyayı canlıdan
 * okuyup siteyi doğruluyor. Bu yüzden komut DEPLOY'DAN SONRA çalışmalı.
 *
 *   npm run indexnow                 → sitemap'teki tüm adresler
 *   npm run indexnow -- /blog/x /y   → yalnızca verilen yollar
 */
const HOST = "www.davetpro.com";
const KOK = `https://${HOST}`;
const ANAHTAR = "43748624d77de6cdaa5c68d584357c6d";

async function sitemapAdresleri() {
  const yanit = await fetch(`${KOK}/sitemap.xml`);
  if (!yanit.ok) throw new Error(`sitemap okunamadı: ${yanit.status}`);
  const xml = await yanit.text();
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
}

const verilen = process.argv.slice(2);
const adresler = verilen.length
  ? verilen.map((y) => (y.startsWith("http") ? y : `${KOK}${y.startsWith("/") ? y : `/${y}`}`))
  : await sitemapAdresleri();

const yanit = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({
    host: HOST,
    key: ANAHTAR,
    keyLocation: `${KOK}/${ANAHTAR}.txt`,
    urlList: adresler,
  }),
});

// 200 ve 202 başarı; 202 "anahtar henüz doğrulanmadı, sıraya alındı" demek.
console.log(`IndexNow: ${yanit.status} ${yanit.statusText} — ${adresler.length} adres`);
if (yanit.status >= 300) {
  console.error(await yanit.text());
  process.exit(1);
}
