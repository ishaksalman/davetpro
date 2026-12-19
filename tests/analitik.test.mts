/** GA4'e hangi sayfalar ve adresin nesi gidiyor? Kimlik ve anahtarlar sızmamalı. */
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { olculurMu, olcumKimligi, temizAdres, temizYonlendiren } from "../src/lib/analitik.ts";
import { KORUNAN_YOLLAR } from "../src/lib/routes.ts";

const K = "https://davetpro.com";

test("sitemap'teki her tanıtım sayfası ölçülüyor", () => {
  const kaynak = fs.readFileSync(
    path.join(import.meta.dirname, "..", "src", "app", "sitemap.ts"),
    "utf8",
  );
  const yollar = [...kaynak.matchAll(/yol: "(\/[^"]+)"/g)].map((m) => m[1]);
  assert.ok(yollar.length > 5);
  assert.deepEqual(yollar.filter((y) => !olculurMu(y)), []);
  assert.ok(olculurMu("/"));
  assert.ok(olculurMu("/blog/bir-yazi"));
});

test("uygulama ve gizli anahtarlı sayfalar ölçülmüyor", () => {
  for (const y of [...KORUNAN_YOLLAR, "/s/abc", "/sifre-yenile", "/auth/callback", "/blogx"]) {
    assert.equal(olculurMu(y), false, y);
    assert.equal(olculurMu(`${y}/123`), false, y);
  }
});

test("adresten yalnızca kampanya parametreleri kalıyor", () => {
  assert.equal(temizAdres(`${K}/giris?devam=/musteriler/123#a=b`), `${K}/giris`);
  assert.equal(
    temizAdres(`${K}/?utm_source=instagram&eposta=a@b.c`),
    `${K}/?utm_source=instagram`,
  );
});

test("yönlendiren adres kendi gizli sayfalarımızı açık etmiyor", () => {
  assert.equal(temizYonlendiren("", K), "");
  assert.equal(temizYonlendiren("https://www.google.com/", K), "https://www.google.com/");
  assert.equal(temizYonlendiren(`${K}/s/gizli`, K), `${K}/`);
  assert.equal(temizYonlendiren(`${K}/giris?devam=/x`, K), `${K}/giris`);
});

test("bozuk veya eksik kimlik ölçümü kapatıyor", () => {
  assert.equal(olcumKimligi(undefined), null);
  assert.equal(olcumKimligi(""), null);
  assert.equal(olcumKimligi("UA-123-1"), null);
  assert.equal(olcumKimligi(" G-ABC123 "), "G-ABC123");
});
