import { belgeDocx, docxYaniti } from "@/lib/docx";
import { FIYAT_TEKLIFI } from "@/lib/belge-ornekleri";

export const dynamic = "force-static";

/** /organizasyon-fiyat-teklifi-ornegi/word — düzenlenebilir Word dosyası. */
export function GET() {
  return docxYaniti(belgeDocx(FIYAT_TEKLIFI), "organizasyon-fiyat-teklifi-ornegi.docx");
}
