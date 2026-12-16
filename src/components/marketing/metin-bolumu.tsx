import type { ReactNode } from "react";

/**
 * Tanıtım sayfalarında düz metin bölümü: başlık + okunabilir genişlikte
 * paragraflar. "Nasıl yapılır", "kimler için" gibi bölümler kartlara
 * bölünmeden, tek başına anlaşılan cümlelerle yazılıyor — arama motorları
 * ve yapay zekâ özetleri bu tür blokları doğrudan alıntılayabiliyor.
 *
 * İçerideki <p>, <ul>, <ol>, <h3>, <table> öğeleri `mk-prose` ile biçimleniyor.
 */
export function MetinBolumu({
  id,
  baslik,
  children,
  tinted = false,
}: {
  id?: string;
  baslik: string;
  children: ReactNode;
  tinted?: boolean;
}) {
  return (
    <section
      id={id}
      className={`scroll-mt-20 py-16 lg:py-20 ${tinted ? "bg-mk-soft" : "bg-white"}`}
    >
      <div className="mx-auto max-w-[46rem] px-5 sm:px-6">
        <h2 className="mk-title text-[clamp(1.5rem,2.6vw,2rem)] text-mk-ink">{baslik}</h2>
        <div className="mk-prose mt-5">{children}</div>
      </div>
    </section>
  );
}
