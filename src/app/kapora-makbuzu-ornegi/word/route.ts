import { belgeDocx, docxYaniti } from "@/lib/docx";
import { KAPORA_MAKBUZU } from "@/lib/belge-ornekleri";

export const dynamic = "force-static";

/** /kapora-makbuzu-ornegi/word — düzenlenebilir Word dosyası. */
export function GET() {
  return docxYaniti(belgeDocx(KAPORA_MAKBUZU), "kapora-makbuzu-ornegi.docx");
}
