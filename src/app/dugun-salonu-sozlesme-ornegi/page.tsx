import Link from "next/link";
import { ContractSample } from "@/components/marketing/contract-sample";
import { MetinBolumu } from "@/components/marketing/metin-bolumu";
import { sayfaMetadata } from "@/lib/seo";
import { SOZLESME_SABLONU } from "@/lib/sozlesme-ornegi";

export const metadata = sayfaMetadata({
  baslik: "Düğün Salonu Sözleşmesi Örneği (Word ve PDF İndir)",
  aciklama:
    "Hazır düğün salonu sözleşmesi örneği (kiralama ve organizasyon hizmet sözleşmesi): kapora, kalan ödeme, iptal ve tarih değişikliği dahil 16 madde. Ücretsiz Word indirin, PDF yazdırın.",
  yol: "/dugun-salonu-sozlesme-ornegi",
  paylasimBasligi: "Düğün salonu sözleşmesi örneği · DavetPro",
});

export default function Page() {
  return (
    <ContractSample
      sablon={SOZLESME_SABLONU.salon}
      ustBaslik="Sözleşme örneği"
      baslik="Düğün salonu sözleşmesi örneği"
      giris="Düğün, nişan, kına ve kurumsal organizasyonlar için 16 maddelik organizasyon hizmet sözleşmesi. Köşeli parantezli alanları kendi bilgilerinizle doldurun; iptal ve kapora iadesi maddesini mutlaka kendi koşullarınıza göre yazın."
      yol="/dugun-salonu-sozlesme-ornegi"
      yolAdi="Düğün salonu sözleşmesi örneği"
      ekIcerik={
        <>
          <MetinBolumu baslik="Düğün salonu sözleşmesi nasıl yapılır?">
            <ol>
              <li>
                <strong>Tarafları tam yazın.</strong> İşletmenin unvanı ve vergi
                numarası; sözleşmeyi imzalayan kişinin adı, T.C. kimlik numarası ve
                telefonu. Ödemeyi başka biri yapacaksa onu da not edin.
              </li>
              <li>
                <strong>Organizasyonu tarif edin:</strong> tarih, başlangıç ve bitiş
                saati, salon, organizasyon türü (düğün, nişan, kına, sünnet) ve
                tahmini davetli sayısı.
              </li>
              <li>
                <strong>Kapsamı kalem kalem yazın.</strong> Pakete dahil olanlar (menü,
                pasta, içecek, süsleme, DJ) ve ayrıca ücretlenenler ayrı satırda.
              </li>
              <li>
                <strong>Bedeli ve ödeme planını yazın:</strong> toplam bedel, indirim,
                alınan kapora, kalan tutar ve son ödeme tarihi.
              </li>
              <li>
                <strong>İptal, iade ve tarih değişikliğini ayrı maddelerde yazın.</strong>{" "}
                Kimin iptal ettiğine ve tarihe kalan süreye göre kademeli, rakamla.
              </li>
              <li>
                <strong>İki nüsha düzenleyin,</strong> sözleşme numarasını ikisine de
                yazın ve kapora makbuzunda bu numaraya atıf yapın.
              </li>
            </ol>
            <p>
              Bu bilgileri her müşteride yeniden yazmak istemiyorsanız{" "}
              <Link href="/">düğün salonu programı</Link> sözleşmeyi rezervasyon
              kaydından dolu hazırlar. Programları karşılaştırırken{" "}
              <Link href="/blog/dugun-salonu-programi-secimi">
                düğün salonu programı seçerken sorulacak 10 soru
              </Link>
              , şimdilik tabloyla ilerliyorsanız{" "}
              <Link href="/blog/excel-ile-dugun-salonu-takibi">
                Excel ile düğün salonu takibi
              </Link>{" "}
              yazısı işinize yarar.
            </p>
          </MetinBolumu>

          <MetinBolumu baslik="Kiralama sözleşmesi mi, organizasyon hizmet sözleşmesi mi?" tinted>
            <p>
              Halk arasında &ldquo;düğün salonu kiralama sözleşmesi&rdquo; dense de
              salon çoğunlukla yalnızca mekânı değil yemek, süsleme, müzik ve
              personeli de sağlar. Bu yüzden örnek metin bir{" "}
              <strong>organizasyon hizmet sözleşmesi</strong> olarak yazıldı: mekânın
              kullanımı ile birlikte verilecek hizmetleri de kapsıyor. Yalnızca
              salonu boş kiralıyorsanız hizmet maddelerini çıkarıp mekânın teslim
              ve iade koşullarını ekleyin.
            </p>
            <p>
              Aynı metin davet salonu sözleşmesi, kır düğünü mekânı sözleşmesi,
              nişan ve kına organizasyonu sözleşmesi olarak da kullanılabilir;
              organizasyon türü ve kapsam maddesi değişir, gerisi aynı kalır.
              Fiyatı sözleşmeden önce yazılı vermek için{" "}
              <Link href="/organizasyon-fiyat-teklifi-ornegi">fiyat teklifi örneğine</Link>,
              kaporayı belgelemek için{" "}
              <Link href="/kapora-makbuzu-ornegi">kapora makbuzu örneğine</Link>{" "}
              bakın.
            </p>
          </MetinBolumu>

          <MetinBolumu baslik="Sözleşme iptal edilirse ne olur?">
            <p>
              Önce sözleşmenin iptal maddesine bakılır. Madde yoksa ya da müşteri
              aleyhine tek taraflı yazılmışsa genel hükümler devreye girer: kanun,
              aksi kararlaştırılmadıkça kaporayı cayma parası değil bağlanma parası
              sayar (TBK m.177). Tüketiciyle tartışılmadan konmuş &ldquo;kapora
              hiçbir koşulda iade edilmez&rdquo; gibi maddeler 6502 sayılı Kanun&apos;un
              5. maddesi kapsamında haksız şart sayılabilir.
            </p>
            <p>
              Ayrıntılar ve kademeli iptal tablosu örneği{" "}
              <Link href="/blog/dugun-salonu-iptali-kapora-iadesi">
                düğün salonu iptali ve kapora iadesi
              </Link>{" "}
              rehberinde. Buradakiler genel bilgidir, hukuki görüş değildir.
            </p>
          </MetinBolumu>
        </>
      }
      ipuclari={[
        {
          baslik: "İptal ve kapora iadesi",
          metin:
            "Örnekte bu madde bilerek açık bırakıldı: koşulu siz belirleyeceksiniz. Tarihe kalan süreye göre kademe yazın (ör. 6 aydan önce iptalde kaporanın ne kadarı iade edilir) ve rakamla yazın; \"makul süre\" gibi ifadeler tartışma çıkarır.",
        },
        {
          baslik: "Kalan ödemenin tarihi",
          metin:
            "Kalan tutarın hangi tarihe kadar ödeneceği yazılmazsa ödeme organizasyon gecesine kayar. Tarihi gün olarak yazın ve ödenmezse ne olacağını (rezervasyonun iptali gibi) aynı maddede belirtin.",
        },
        {
          baslik: "Saat aralığı ve uzama",
          metin:
            "Başlangıç ve bitiş saati net olsun. Süre aşılırsa saatlik ek ücretin tutarını yazmak, gece yarısı kapıda pazarlık yapmaktan iyidir.",
        },
        {
          baslik: "Pakete dahil olanlar",
          metin:
            "Menü, pasta, içecek, DJ, süsleme… Pakete dahil her kalemi tek tek yazın. Dahil olmayanlar ve ek hizmetler ayrı satırda, tutarıyla yer almalı.",
        },
        {
          baslik: "Davetli sayısı",
          metin:
            "Kişi başı fiyat uyguluyorsanız tahmini sayının yanında kesin sayının ne zaman bildirileceğini ve fazla gelen davetlinin nasıl ücretlendirileceğini yazın.",
        },
        {
          baslik: "İki nüsha, iki imza",
          metin:
            "Sözleşme numarası ve tarih her iki nüshada aynı olmalı. Kapora makbuzunda sözleşme numarasını anmak, hangi ödemenin hangi işe ait olduğunu sonradan tartışmasız kılar.",
        },
      ]}
      sorular={[
        {
          soru: "Düğün salonu sözleşmesini Word veya PDF olarak indirebilir miyim?",
          cevap:
            "Evet. \"Word olarak indir\" düğmesi düzenlenebilir .docx dosyasını indirir; doldurulacak alanlar sarı ile işaretlidir. PDF için \"Yazdır / PDF\" düğmesine basıp yazıcı olarak \"PDF olarak kaydet\"i seçin. Üyelik gerekmez.",
        },
        {
          soru: "Düğün salonu sözleşmesinde hangi maddeler olmalı?",
          cevap:
            "En az şunlar: taraflar, organizasyon tarihi ve saat aralığı, salon ve davetli sayısı, paket ve dahil hizmetler, toplam bedel ve indirim, alınan kapora, kalan ödeme ve tarihi, iptal ve kapora iadesi, tarih değişikliği, mücbir sebepler, mekâna verilen zararlar ve yetkili merci.",
        },
        {
          soru: "Kapora iadesi sözleşmede nasıl yazılmalı?",
          cevap:
            "Organizasyon tarihine kalan süreye göre kademeli yazmak yaygın: örneğin belirli bir süreden önce iptalde kaporanın bir kısmının iadesi, sonrasında iadesiz. Oranları ve süreleri rakamla yazın; boş bırakılan iade maddesi en sık anlaşmazlık sebebidir.",
        },
        {
          soru: "Bu örneği olduğu gibi kullanabilir miyim?",
          cevap:
            "Genel bir örnek olarak kullanabilirsiniz; ancak iptal, iade ve yetkili merci maddelerini kendi işletmenize göre doldurmanız gerekir. Hukuki danışmanlık yerine geçmez.",
        },
        {
          soru: "Sözleşmeyi her müşteri için tekrar doldurmak zorunda mıyım?",
          cevap:
            "DavetPro'da hayır: rezervasyonu girdiğinizde aynı metin müşteri, tarih, salon, paket, kapora ve kalan ödeme bilgileriyle dolu hazırlanır, numarası kendiliğinden verilir. Yazdırabilir ya da müşteriye bağlantıyla gönderebilirsiniz.",
        },
      ]}
      ilgili={[
        { href: "/blog/dugun-salonu-sozlesmesi", ad: "Düğün salonu sözleşmesinde neler bulunmalı?" },
        { href: "/blog/kapora-ne-kadar-alinmali", ad: "Kapora ne kadar alınmalı?" },
        { href: "/blog/dugun-salonu-iptali-kapora-iadesi", ad: "Düğün salonu iptali ve kapora iadesi" },
        { href: "/kapora-makbuzu-ornegi", ad: "Kapora makbuzu örneği (Word)" },
        { href: "/organizasyon-fiyat-teklifi-ornegi", ad: "Organizasyon fiyat teklifi örneği (Word)" },
        { href: "/fotografci-sozlesme-ornegi", ad: "Fotoğrafçı sözleşmesi örneği" },
        { href: "/", ad: "Düğün salonu programı DavetPro" },
      ]}
    />
  );
}
