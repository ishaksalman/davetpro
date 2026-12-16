import { docxYaniti, sozlesmeDocx } from "@/lib/docx";
import { FOTOGRAF_ETIKETLERI, SOZLESME_SABLONU } from "@/lib/sozlesme-ornegi";

export const dynamic = "force-static";

/** /fotografci-sozlesme-ornegi/word — düzenlenebilir Word dosyası. */
export function GET() {
  return docxYaniti(sozlesmeDocx(SOZLESME_SABLONU.fotografci, FOTOGRAF_ETIKETLERI), "fotografci-sozlesmesi-ornegi.docx");
}
