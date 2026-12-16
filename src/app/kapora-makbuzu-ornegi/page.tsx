import Link from "next/link";
import { ContractSample } from "@/components/marketing/contract-sample";
import { MetinBolumu } from "@/components/marketing/metin-bolumu";
import { KAPORA_MAKBUZU } from "@/lib/belge-ornekleri";
import { sayfaMetadata } from "@/lib/seo";

/*
 * "kapora makbuzu örneği", "kapora sözleşmesi örneği (word/pdf)", "kapora
 * nasıl yazılır" aramaları için şablon sayfası. Search Console'da "kapora
 * nasıl yazılır" 12. sırada gösterim alıp tıklanmıyordu: arayan kişi
 * dolduracağı bir belge istiyor, blog yazısı ise oranı anlatıyordu.
 *
 * Hukuki kısım TBK 177–178 ve 6502 s. Kanun m.5 ile sınırlı ve genel bilgi
 * olarak yazıldı; vergi sorusu bilerek mali müşavire yönlendiriliyor.
 */
export const metadata = sayfaMetadata({
  baslik: "Kapora Makbuzu Örneği (Word İndir) · Kapora Nasıl Yazılır?",
  aciklama:
    "Doldurulmaya hazır kapora makbuzu örneği: ödeyen, tutar (rakam ve yazıyla), neye karşılık, kalan bakiye ve iade maddesi. Ücretsiz Word olarak indirin veya PDF yazdırın.",
  yol: "/kapora-makbuzu-ornegi",
  paylasimBasligi: "Kapora makbuzu örneği · DavetPro",
});

export default function Page() {
  return (
    <ContractSample
      belgeModeli={KAPORA_MAKBUZU}
      ustBaslik="Belge örneği"
      baslik="Kapora makbuzu örneği"
      giris="Düğün, nişan, kına ve organizasyon kaporası için doldurulmaya hazır makbuz. Kimden, ne kadar, hangi iş için alındığını ve kalan tutarı tek sayfada yazar; iade koşulunu sözleşmeye bağlar."
      yol="/kapora-makbuzu-ornegi"
      yolAdi="Kapora makbuzu örneği"
      kopru={{
        baslik: "Kaporayı deftere değil kayda yazın",
        metin:
          "DavetPro'da kapora rezervasyonla birlikte girilir, ilk tahsilat kaydı kendiliğinden açılır ve kalan tutar her ödemede güncellenir. Girilen tahsilat silinemez; iptal edilirse gerekçesiyle iz bırakır.",
      }}
      ekIcerik={
        <>
          <MetinBolumu baslik="Kapora nasıl yazılır?">
            <p>
              Kapora yazarken amaç, paranın <strong>kimden</strong>,{" "}
              <strong>ne kadar</strong>, <strong>hangi iş için</strong> alındığını ve
              iptal hâlinde <strong>ne olacağını</strong> sonradan tartışmasız kılmaktır.
              Bunun için beş adım yeterli:
            </p>
            <ol>
              <li>
                <strong>Makbuza numara ve tarih verin.</strong> Aynı müşteriden birden
                çok ödeme alındığında hangisinin kapora olduğu numaradan anlaşılır.
              </li>
              <li>
                <strong>Ödeyeni tam yazın:</strong> ad soyad, T.C. kimlik numarası ve
                telefon. Ödemeyi gelinin babası yaptıysa sözleşmedeki kişiyle bağını
                not edin.
              </li>
              <li>
                <strong>Tutarı rakamla ve yazıyla yazın.</strong> Elle doldurulan
                makbuzda sonradan eklenen bir sıfır, yazıyla yazılmış tutarla çelişir.
              </li>
              <li>
                <strong>Neye karşılık alındığını yazın:</strong> organizasyon türü,
                tarihi, saati, salon ve sözleşme numarası. &ldquo;Düğün için
                kapora&rdquo; yazmak, hangi tarih için alındığını söylemez.
              </li>
              <li>
                <strong>Kalan tutarı ve iade koşulunu bağlayın.</strong> Toplam bedeli,
                kalanı ve kalan ödemenin son tarihini yazın; iade için sözleşmenin
                ilgili maddesine atıf yapın.
              </li>
            </ol>
          </MetinBolumu>

          <MetinBolumu baslik="Kapora makbuzu mu, kapora sözleşmesi mi?" tinted>
            <p>
              İkisi farklı işler görür. <strong>Kapora makbuzu</strong> paranın el
              değiştirdiğini kanıtlar. <strong>Kapora sözleşmesi</strong> (ya da
              organizasyon sözleşmesindeki kapora maddesi) kaporanın şartlarını
              belirler: toplam bedelden düşülüp düşülmeyeceği, iptalde iade edilip
              edilmeyeceği, tarih değişikliğinde ne olacağı.
            </p>
            <p>
              Düğün salonu ve organizasyon işlerinde ayrı bir kapora sözleşmesi
              yapmak yerine kapora maddesini organizasyon sözleşmesine yazmak
              yaygındır; makbuz da o sözleşmenin numarasına atıf yapar. Hazır metin
              için{" "}
              <Link href="/dugun-salonu-sozlesme-ornegi">düğün salonu sözleşmesi örneğine</Link>{" "}
              bakabilirsiniz.
            </p>
          </MetinBolumu>

          <MetinBolumu baslik="Bağlanma parası ve cayma parası farkı">
            <p>
              Türk Borçlar Kanunu kaporayı iki biçimde tanır.{" "}
              <strong>Bağlanma parası</strong> (TBK m.177), sözleşmenin yapıldığının
              kanıtıdır; aksi kararlaştırılmadıkça toplam bedelden düşülür ve kendisi
              bir cayma hakkı vermez. <strong>Cayma parası</strong> (TBK m.178) ise
              taraflar açıkça kararlaştırdıysa geçerlidir: parayı veren cayarsa
              parayı bırakır, alan cayarsa iki katını öder.
            </p>
            <p>
              Makbuzda ya da sözleşmede hangisinin kastedildiği yazmıyorsa, kanun
              verilen parayı cayma parası değil bağlanma parası sayar. Müşteri tüketici
              olduğunda &ldquo;kapora hiçbir koşulda iade edilmez&rdquo; gibi
              tartışılmadan konmuş tek taraflı maddeler 6502 sayılı Kanun&apos;un 5.
              maddesi kapsamında haksız şart sayılabilir. Bu yüzden iade koşulunu
              tarihe kalan süreye göre kademeli ve rakamla yazmak daha sağlamdır.
            </p>
            <p className="text-[0.9375rem]">
              Buradakiler genel bilgidir, hukuki görüş değildir. Somut bir uyuşmazlıkta
              avukatınıza danışın.
            </p>
          </MetinBolumu>
        </>
      }
      ipuclari={[
        {
          baslik: "Makbuz fatura değildir",
          metin:
            "Kapora makbuzu tahsilatı belgeler. Kapora için fatura düzenlenip düzenlenmeyeceği ve vergilendirmenin ne zaman başlayacağı işletmenizin durumuna bağlı; mali müşavirinize sorun.",
        },
        {
          baslik: "Havalede açıklama yazdırın",
          metin:
            "Kapora havaleyle geliyorsa açıklamaya sözleşme numarasını ve organizasyon tarihini yazdırın. Banka kaydı ile makbuz aynı işi gösterir.",
        },
        {
          baslik: "İki nüsha",
          metin:
            "Makbuzun bir nüshası müşteride, biri sizde kalsın. Fotoğrafını çekip WhatsApp'tan göndermek, kâğıdın kaybolması ihtimaline karşı ikinci kayıt olur.",
        },
        {
          baslik: "Kalan ödemenin tarihi",
          metin:
            "Kalan tutarın son ödeme tarihi makbuzda da yazsın. Yazmazsa ödeme organizasyon gecesine kalır; o gece kimse para konuşmak istemez.",
        },
      ]}
      sorular={[
        {
          soru: "Kapora makbuzunu Word veya PDF olarak indirebilir miyim?",
          cevap:
            "Evet. \"Word olarak indir\" düğmesi düzenlenebilir .docx dosyasını indirir; doldurulacak alanlar sarı ile işaretlidir. PDF için \"Yazdır / PDF\" düğmesine basıp \"PDF olarak kaydet\"i seçin. Üyelik gerekmez.",
        },
        {
          soru: "Kapora makbuzunda neler yazmalı?",
          cevap:
            "Makbuz numarası ve tarih; ödeyenin adı, T.C. kimlik numarası ve telefonu; tutarın rakamla ve yazıyla yazılışı; ödeme şekli; organizasyon türü, tarihi, salonu ve sözleşme numarası; toplam bedel, kalan tutar ve son ödeme tarihi; iade koşulunun hangi sözleşme maddesine tabi olduğu ve iki tarafın imzası.",
        },
        {
          soru: "Kapora toplam fiyattan düşülür mü?",
          cevap:
            "Türk Borçlar Kanunu'nun 177. maddesine göre, aksi kararlaştırılmadıkça sözleşme yapılırken verilen para (bağlanma parası) esas alacaktan düşülür. Makbuza ve sözleşmeye bunu açıkça yazmak tartışmayı önler.",
        },
        {
          soru: "Kapora iade edilir mi?",
          cevap:
            "Sözleşmedeki iptal ve iade maddesine bağlıdır. İşletme iptal ederse kaporanın iadesi neredeyse her zaman gerekir. Müşteri iptal ettiğinde ne olacağını tarihe kalan süreye göre kademeli ve rakamla yazmak, \"kapora iade edilmez\" gibi tek cümlelik maddelerden daha sağlamdır.",
        },
        {
          soru: "Kapora ne kadar alınmalı?",
          cevap:
            "Düğün ve organizasyon işlerinde yaygın aralık toplam bedelin yaklaşık %20–30'udur; tarihe kalan süre kısaldıkça oran artırılabilir. Ayrıntısı için \"Kapora ne kadar alınmalı?\" rehberine bakın.",
        },
      ]}
      ilgili={[
        { href: "/blog/kapora-ne-kadar-alinmali", ad: "Kapora ne kadar alınmalı? Oran ve iade maddesi" },
        { href: "/dugun-salonu-sozlesme-ornegi", ad: "Düğün salonu sözleşmesi örneği (Word)" },
        { href: "/blog/dugun-salonu-iptali-kapora-iadesi", ad: "Düğün salonu iptali ve kapora iadesi" },
        { href: "/organizasyon-fiyat-teklifi-ornegi", ad: "Organizasyon fiyat teklifi örneği (Word)" },
      ]}
    />
  );
}
