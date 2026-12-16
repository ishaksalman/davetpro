import Link from "next/link";
import { ContractSample } from "@/components/marketing/contract-sample";
import { MetinBolumu } from "@/components/marketing/metin-bolumu";
import { FIYAT_TEKLIFI } from "@/lib/belge-ornekleri";
import { sayfaMetadata } from "@/lib/seo";

/*
 * "organizasyon fiyat teklifi örneği", "düğün organizasyon fiyat teklifi
 * örneği", "fiyat teklifi örneği word/pdf" aramaları için. Bölümler ürünün
 * kendi teklif çıktısıyla aynı (components/contracts/quote-document.tsx);
 * blog yazısı (/blog/organizasyon-fiyat-teklifi) "neler olmalı"yı anlatıyor,
 * bu sayfa doldurulacak belgeyi veriyor.
 */
export const metadata = sayfaMetadata({
  baslik: "Organizasyon Fiyat Teklifi Örneği (Word İndir) · Düğün Teklif Formu",
  aciklama:
    "Düğün, nişan, kına ve kurumsal organizasyon için fiyat teklifi örneği: teklif no, geçerlilik süresi, paket ve ek hizmet dökümü, indirim, ödeme koşulları. Word olarak indirin.",
  yol: "/organizasyon-fiyat-teklifi-ornegi",
  paylasimBasligi: "Organizasyon fiyat teklifi örneği · DavetPro",
});

export default function Page() {
  return (
    <ContractSample
      belgeModeli={FIYAT_TEKLIFI}
      ustBaslik="Belge örneği"
      baslik="Organizasyon fiyat teklifi örneği"
      giris="Düğün salonları ve organizasyon firmaları için doldurulmaya hazır fiyat teklifi. Numarası, geçerlilik tarihi, kalem kalem dökümü ve ödeme koşuluyla; WhatsApp'tan atılan tek bir rakamdan farklı olarak karşılaştırılabilir ve takip edilebilir."
      yol="/organizasyon-fiyat-teklifi-ornegi"
      yolAdi="Organizasyon fiyat teklifi örneği"
      kopru={{
        baslik: "Teklifi yazın, takibini program yapsın",
        metin:
          "DavetPro'da teklif talebe bağlı, numaralı ve geçerlilik süreli çıkar; paket ve ek hizmetler tek tıkla eklenir. Talep yeni, teklif verildi, opsiyonlu aşamalarında izlenir; kazanılan teklif tek tıkla rezervasyona döner.",
      }}
      ekIcerik={
        <>
          <MetinBolumu baslik="Organizasyon fiyat teklifi nasıl hazırlanır?">
            <ol>
              <li>
                <strong>Talebin bilgilerini netleştirin:</strong> organizasyon türü,
                tarih, saat aralığı, tahmini kişi sayısı ve mekân. Kişi sayısı
                değişebiliyorsa teklife kesinleşme tarihini yazın.
              </li>
              <li>
                <strong>Paketi seçin, ek hizmetleri ayrı satıra yazın.</strong>{" "}
                Menü, süsleme, DJ, ses-ışık, gelin arabası… Pakete dahil olanla
                ayrıca ücretlenen karışırsa müşteri iki teklifi karşılaştıramaz.
              </li>
              <li>
                <strong>İndirimi gizlemeyin, satır olarak gösterin.</strong> Liste
                fiyatı ile indirimli fiyat ayrı görünürse pazarlıkta zemin
                kaybetmezsiniz.
              </li>
              <li>
                <strong>Geçerlilik süresi verin.</strong> Süresiz teklif, yoğun
                sezonda aynı tarihe iki söz vermenin en kısa yoludur.
              </li>
              <li>
                <strong>Ödeme koşulunu yazın:</strong> kesin rezervasyon için kapora
                oranı ve kalan tutarın son ödeme tarihi.
              </li>
              <li>
                <strong>Gönderdikten sonra takip edin.</strong> Teklifin kaçıncı gün
                arandığı, kazanmayla kaybetme arasındaki farkı çoğu zaman belirler.
              </li>
            </ol>
          </MetinBolumu>

          <MetinBolumu baslik="Teklif mi, sözleşme mi?" tinted>
            <p>
              Fiyat teklifi bağlayıcı bir rezervasyon değildir; müşteriye ne
              alacağını ve ne ödeyeceğini gösterir. Tarih ancak kapora alınıp{" "}
              <Link href="/dugun-salonu-sozlesme-ornegi">organizasyon sözleşmesi</Link>{" "}
              imzalandığında kesinleşir. Teklifin altına bunu yazmak, &ldquo;teklif
              vermiştiniz, tarih bizimdi&rdquo; tartışmasını önler. Kapora alındığında
              vermek için{" "}
              <Link href="/kapora-makbuzu-ornegi">kapora makbuzu örneğini</Link>{" "}
              kullanabilirsiniz.
            </p>
            <h3>Hangi işler için kullanılır?</h3>
            <p>
              Düğün salonu teklifi, düğün organizasyon teklifi, nişan ve kına
              organizasyonu teklifi, sünnet ve kurumsal davet teklifi. Fotoğrafçılar
              aynı yapıyı çekim paketi ve albüm kalemleriyle kullanabilir.
            </p>
          </MetinBolumu>
        </>
      }
      ipuclari={[
        {
          baslik: "Tek rakam teklif değildir",
          metin:
            "\"Kişi başı 900 lira\" mesajı, müşterinin neyi karşılaştırdığını bilmeden rakibe gitmesine yol açar. Döküm, fiyatı savunmanın yoludur.",
        },
        {
          baslik: "Kişi sayısı kuralı",
          metin:
            "Kişi başı fiyatlıyorsanız kesin sayının ne zaman bildirileceğini ve fazla gelen davetlinin nasıl ücretleneceğini yazın.",
        },
        {
          baslik: "Numara verin",
          metin:
            "Müşteri iki hafta sonra \"geçen gönderdiğiniz teklif\" dediğinde hangisi olduğunu numaradan bulursunuz. Revizyon yaptıysanız yeni numara verin.",
        },
        {
          baslik: "Dahil olmayanları yazın",
          metin:
            "Fotoğraf-video, nikâh memuru, ses sistemi gibi pakete dahil olmayan kalemleri notlara yazmak, organizasyon günü sürprizini önler.",
        },
      ]}
      sorular={[
        {
          soru: "Organizasyon fiyat teklifi örneğini Word olarak indirebilir miyim?",
          cevap:
            "Evet. \"Word olarak indir\" düğmesi düzenlenebilir .docx dosyasını indirir; doldurulacak alanlar sarı ile işaretlidir. PDF için \"Yazdır / PDF\" düğmesini kullanın. Üyelik gerekmez.",
        },
        {
          soru: "Fiyat teklifinde neler olmalı?",
          cevap:
            "Teklif numarası, tarih ve geçerlilik süresi; müşteri bilgisi; organizasyon türü, tarihi, saati, kişi sayısı ve mekânı; paket ve ek hizmetlerin kalem kalem dökümü; indirim; toplam tutar; kapora ve kalan ödeme koşulu; pakete dahil olmayanlar.",
        },
        {
          soru: "Teklifin geçerlilik süresi ne kadar olmalı?",
          cevap:
            "Sabit bir kural yok; yoğun sezonda kısa (bir hafta gibi), sakin dönemde daha uzun tutulabilir. Önemli olan süreyi yazmak ve süre dolduğunda tarihi başka müşteriye verebileceğinizi belirtmek.",
        },
        {
          soru: "Teklif verdikten sonra müşteri dönmezse ne yapmalı?",
          cevap:
            "Teklifi gönderdiğiniz gün bir arama tarihi belirleyin. Dönüş gelmezse geçerlilik bitmeden bir kez arayın. Kaybedilen tekliflerin nedenini (fiyat, tarih, rakip) not etmek, sonraki sezonun fiyatlamasına veri olur.",
        },
      ]}
      ilgili={[
        { href: "/blog/organizasyon-fiyat-teklifi", ad: "Organizasyon fiyat teklifinde neler olmalı?" },
        { href: "/kapora-makbuzu-ornegi", ad: "Kapora makbuzu örneği (Word)" },
        { href: "/dugun-salonu-sozlesme-ornegi", ad: "Düğün salonu sözleşmesi örneği (Word)" },
        { href: "/organizasyon-programi", ad: "Organizasyon programı" },
      ]}
    />
  );
}
