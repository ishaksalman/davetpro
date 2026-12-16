import { docxYaniti, sozlesmeDocx } from "@/lib/docx";
import { SOZLESME_SABLONU } from "@/lib/sozlesme-ornegi";

export const dynamic = "force-static";

/** /dugun-salonu-sozlesme-ornegi/word — düzenlenebilir Word dosyası. */
export function GET() {
  return docxYaniti(sozlesmeDocx(SOZLESME_SABLONU.salon), "dugun-salonu-sozlesmesi-ornegi.docx");
}
