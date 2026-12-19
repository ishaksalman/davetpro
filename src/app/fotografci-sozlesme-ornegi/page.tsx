import Link from "next/link";
import { ContractSample } from "@/components/marketing/contract-sample";
import { MetinBolumu } from "@/components/marketing/metin-bolumu";
import { sayfaMetadata } from "@/lib/seo";
import { FOTOGRAF_ETIKETLERI, SOZLESME_SABLONU } from "@/lib/sozlesme-ornegi";

export const metadata = sayfaMetadata({
  baslik: "Fotoğrafçı Sözleşmesi Örneği (Word İndir) · Telif ve Teslim Maddeli",
  aciklama:
    "Düğün fotoğrafçısı ve video için hazır sözleşme örneği (fotoğrafçı müşteri sözleşmesi): teslim süresi, kapora, telif ve kullanım hakkı, portfolyo izni. Ücretsiz Word ve PDF.",
  yol: "/fotografci-sozlesme-ornegi",
  paylasimBasligi: "Fotoğrafçı sözleşmesi örneği · DavetPro",
});

export default function Page() {
  return (
    <ContractSample
      sablon={SOZLESME_SABLONU.fotografci}
      etiketler={FOTOGRAF_ETIKETLERI}
      ustBaslik="Sözleşme örneği"
      baslik="Fotoğrafçı sözleşmesi örneği"
      giris="Düğün, nişan ve dış çekim için 17 maddelik fotoğraf ve video hizmet sözleşmesi. Teslim süresi, telif ve kullanım hakları, portfolyo izni ve ham dosya saklama maddeleri dahil."
      yol="/fotografci-sozlesme-ornegi"
      yolAdi="Fotoğrafçı sözleşmesi örneği"
      ekIcerik={
        <>
          <MetinBolumu baslik="Fotoğrafçı sözleşmesi nasıl yapılır?">
            <p>
              Fotoğrafçı müşteri sözleşmesi (fotoğrafçılık hizmet sözleşmesi) iki
              şeyi netleştirmek için yapılır: <strong>ne teslim edilecek, ne
              zaman</strong> ve <strong>fotoğrafları kim, nasıl kullanabilir</strong>.
              Sorunların çoğu bu ikisinin yazılmamasından çıkar.
            </p>
            <ol>
              <li>
                <strong>Çekimi tarif edin:</strong> tür (düğün, nişan, dış çekim,
                stüdyo), tarih, saat aralığı, yer ve buluşma saati.
              </li>
              <li>
                <strong>Paketi kalem kalem yazın:</strong> kaç saat çekim, kaç
                düzenlenmiş kare, video kurgusu, albüm ölçüsü ve sayfa sayısı.
              </li>
              <li>
                <strong>Teslim süresini rakamla yazın.</strong> Dijital teslim için gün
                sayısı; albüm için baskı sürecinin hangi adımdan sonra başladığı
                (ör. müşteri seçimi bildirdikten sonra).
              </li>
              <li>
                <strong>Telif ve kullanım hakkını ayırın.</strong> Eser sahipliği
                fotoğrafçıda kalır; müşterinin kişisel kullanımı serbest, ticari
                kullanım yazılı izne bağlıdır. Portfolyo izni ayrıca işaretlenir.
              </li>
              <li>
                <strong>Ödeme, iptal ve ham dosya saklama sürelerini yazın.</strong>
              </li>
            </ol>
            <p>
              Telif maddesinin ayrıntısı için{" "}
              <Link href="/blog/fotografci-sozlesmesi-telif">fotoğrafçı sözleşmesinde telif</Link>{" "}
              yazısına, teslim sürecinin takibi için{" "}
              <Link href="/blog/fotografci-teslim-takibi">albüm teslim takibi</Link>{" "}
              yazısına bakın.
            </p>
            <p>
              Her çekimde aynı alanları yeniden doldurmak istemiyorsanız{" "}
              <Link href="/fotografci-programi">fotoğrafçı programı</Link> sözleşmeyi
              çekim kaydından dolu hazırlar, albüm teslimini de aynı yerde takip eder.
            </p>
          </MetinBolumu>
        </>
      }
      ipuclari={[
        {
          baslik: "Teslim süresi rakamla",
          metin:
            "\"En kısa sürede\" yazmayın. Dijital teslim için gün sayısını, albüm için baskı sürecinin ne zaman başladığını (ör. müşteri seçimi bildirdikten sonra) açıkça yazın.",
        },
        {
          baslik: "Telif ile kullanım hakkı ayrı",
          metin:
            "Eser sahipliği fotoğrafçıda kalır; müşteriye verilen kişisel kullanım hakkıdır. Ticari kullanım ve sosyal medyada etiketleme gibi konuları ayrıca belirtin.",
        },
        {
          baslik: "Portfolyo izni ayrıca işaretlensin",
          metin:
            "Fotoğrafları kendi sayfanızda kullanmak istiyorsanız müşterinin onayını sözleşmede ayrı bir işaretle alın. Onay yoksa kullanmayın.",
        },
        {
          baslik: "Ham dosya ve saklama süresi",
          metin:
            "Ham dosyaların verilip verilmeyeceğini ve teslimden sonra kaç ay saklanacağını yazın. Süre sonunda silindiği bilgisi, yıllar sonra gelen \"dosyalar sizde var mı\" sorusunun cevabıdır.",
        },
        {
          baslik: "Kalan ödeme ve teslim",
          metin:
            "Kalan ödeme tamamlanmadan nihai teslimin yapılmayabileceği maddesi örnekte var. Kalan tutarın tarihini de yazın.",
        },
        {
          baslik: "Ekip ve mücbir sebep",
          metin:
            "Hastalık gibi durumlarda yerinize ekip görevlendirme seçeneğini önceden yazmak, son dakika krizini sözleşmeye uygun bir çözüme çevirir.",
        },
      ]}
      sorular={[
        {
          soru: "Fotoğrafçı sözleşmesini Word olarak indirebilir miyim?",
          cevap:
            "Evet. \"Word olarak indir\" düğmesi düzenlenebilir .docx dosyasını indirir; doldurulacak alanlar sarı ile işaretlidir. PDF için \"Yazdır / PDF\" düğmesini kullanın. Üyelik gerekmez.",
        },
        {
          soru: "Fotoğrafçı sözleşmesinde hangi maddeler olmalı?",
          cevap:
            "Taraflar, çekim tarihi ve saatleri, paket ve ek hizmetler, toplam bedel, kapora ve kalan ödeme, teslim süresi ve biçimi, telif ve kullanım hakları, iptal ve tarih değişikliği, mücbir sebepler, ham dosya saklama ve yetkili merci.",
        },
        {
          soru: "Düğün fotoğraflarının telif hakkı kime ait?",
          cevap:
            "Eser sahipliği kural olarak fotoğrafı çekene aittir; müşteriye sözleşmeyle kullanım hakkı verilir. Örnekteki madde müşteriye kişisel kullanım hakkı tanır, ticari kullanımı yazılı izne bağlar.",
        },
        {
          soru: "Fotoğrafçı ham dosyaları vermek zorunda mı?",
          cevap:
            "Sözleşmede yazılı değilse genellikle hayır. Ham dosya verilecekse bu, pakete dahil hizmetlerde ya da ek hizmet olarak açıkça belirtilmelidir.",
        },
        {
          soru: "Sözleşmeyi her çekimde yeniden mi dolduracağım?",
          cevap:
            "DavetPro'da hayır: çekimi girdiğinizde bu metin müşteri, tarih, paket, ek hizmetler, kapora ve kalan ödeme bilgileriyle dolu hazırlanır. Yazdırabilir ya da müşteriye bağlantıyla gönderebilirsiniz.",
        },
      ]}
      ilgili={[
        { href: "/blog/fotografci-sozlesmesi-telif", ad: "Fotoğrafçı sözleşmesinde telif ve kullanım hakkı" },
        { href: "/fotografci-programi", ad: "Fotoğrafçı programı: çekim ve teslim takibi" },
        { href: "/dugun-salonu-sozlesme-ornegi", ad: "Düğün salonu sözleşmesi örneği" },
        { href: "/blog/kapora-ne-kadar-alinmali", ad: "Kapora nasıl yazılır? Makbuz örneği" },
      ]}
    />
  );
}
