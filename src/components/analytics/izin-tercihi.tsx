"use client";

import { izinYaz, useIzin } from "./izin";

/** Gizlilik sayfasında iznin sonradan değiştirilmesi: geri almak vermek kadar kolay olmalı. */
export function IzinTercihi() {
  const izin = useIzin();
  if (izin === undefined) return null;
  const acik = izin === "kabul";

  return (
    <p>
      Ziyaret ölçümü şu anda sizin için <strong>{acik ? "açık" : "kapalı"}</strong>.{" "}
      <button
        type="button"
        onClick={() => izinYaz(acik ? "ret" : "kabul")}
        className="font-medium text-mk-ink underline underline-offset-4"
      >
        {acik ? "İzni geri al" : "İzin ver"}
      </button>
    </p>
  );
}
