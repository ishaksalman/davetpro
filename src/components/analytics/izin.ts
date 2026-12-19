"use client";

import { useSyncExternalStore } from "react";

export type Izin = "kabul" | "ret";

const ANAHTAR = "davetpro-olcum-izni";
const dinleyiciler = new Set<() => void>();
// Depolama kapalıysa (gizli mod) tercih en azından sayfa açıkken geçerli kalsın.
let bellek: Izin | null = null;

export function izinOku(): Izin | null {
  try {
    const deger = localStorage.getItem(ANAHTAR);
    return deger === "kabul" || deger === "ret" ? deger : bellek;
  } catch {
    return bellek;
  }
}

export function izinYaz(izin: Izin) {
  bellek = izin;
  try {
    localStorage.setItem(ANAHTAR, izin);
  } catch {
    // Yazılamadıysa bellekteki değer geçerli.
  }
  if (izin === "ret") cerezleriSil();
  dinleyiciler.forEach((d) => d());
}

/** İzin geri alınınca GA'nın bıraktığı çerezler de gitsin. */
function cerezleriSil() {
  const parcalar = location.hostname.split(".");
  // GA çerezi en üst alan adına yazıyor; hangisi olduğunu bilmeden hepsi deneniyor.
  const alanlar = parcalar.map((_, i) => `; domain=.${parcalar.slice(i).join(".")}`);
  for (const cerez of document.cookie.split("; ")) {
    const ad = cerez.split("=")[0];
    if (ad !== "_ga" && !ad.startsWith("_ga_")) continue;
    for (const alan of ["", ...alanlar]) {
      document.cookie = `${ad}=; path=/; max-age=0${alan}`;
    }
  }
}

function abone(dinleyici: () => void) {
  dinleyiciler.add(dinleyici);
  window.addEventListener("storage", dinleyici);
  return () => {
    dinleyiciler.delete(dinleyici);
    window.removeEventListener("storage", dinleyici);
  };
}

/** `undefined`: sunucuda ve ilk çizimde henüz bilinmiyor; bant o an gösterilmez. */
export function useIzin(): Izin | null | undefined {
  return useSyncExternalStore<Izin | null | undefined>(abone, izinOku, () => undefined);
}
