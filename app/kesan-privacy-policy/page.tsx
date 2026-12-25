import type { Metadata } from 'next';
import { PrivacyCore } from '../legal-core';

export const metadata: Metadata = {
  title: "Sosyal Trakya Gizlilik Politikası | CK Labs",
  description: "Sosyal Trakya uygulamasının hangi verileri işlediği, neden işlediği, ne kadar sakladığı ve veri haklarını nasıl kullanabileceğin.",
};

export default function KesanPrivacyPolicy() {
  const sections = [
    {
      title: "1. Veri sorumlusu",
      content: (
        <p>
          Sosyal Trakya uygulamasının veri sorumlusu CK-Labs&apos;tır. Soruların, taleplerin ve veri hakların için <a href="mailto:info@ck-labs.de" className="text-indigo-400 hover:text-indigo-300 underline underline-offset-4 transition">info@ck-labs.de</a> adresinden bize ulaşabilirsin.
        </p>
      ),
    },
    {
      title: "2. Hangi verileri işleriz?",
      content: (
        <div className="space-y-3">
          <ul className="list-disc pl-5 space-y-2">
            <li><strong className="text-zinc-200">Hesap ve profil:</strong> Apple veya Google ile giriş yaptığında bu hizmetlerden gelen ad ve e-posta bilgisi; görünen adın, kullanıcı adın, biyografin, profil fotoğrafın ve seçtiğin kanal.</li>
            <li><strong className="text-zinc-200">İçerikler:</strong> Paylaşım, yorum, anket, etkinlik, fotoğraf ve işletme katkıların ile bunların düzenleme geçmişi.</li>
            <li><strong className="text-zinc-200">Uygulama kullanımın:</strong> Oyların, takiplerin, raporların, kaydettiğin paylaşımlar, sessize aldığın kişiler, gizlediğin içerikler, etkinlik katılımların, görüntülediğin paylaşım, yorum ve haberler ile son çevrimiçi olduğun zaman.</li>
            <li><strong className="text-zinc-200">Konum:</strong> İzin verirsen, yakınındaki mahalle veya köy kanalını önermek ve mesafe paylaşımı için kullanılır. Ayrıntılar aşağıdadır.</li>
            <li><strong className="text-zinc-200">Bildirimler:</strong> Bildirim tercihlerin ve cihazına bildirim gönderebilmek için kullanılan bildirim anahtarı.</li>
            <li><strong className="text-zinc-200">Güvenlik bilgileri:</strong> E-posta adresinin, varsa telefon numaranın, IP adresinin ve uygulama kurulumuna ait rastgele bir kimliğin tek yönlü şifrelenmiş (hash) hâlleri. Bunları yasaklanmış hesapların yeniden açılmasını ve kötüye kullanımı önlemek için karşılaştırırız. Eşleşme olursa hesaba erişim otomatik olarak engellenebilir.</li>
            <li><strong className="text-zinc-200">Destek:</strong> Destek taleplerin, mesajların ve eklediğin fotoğraflar.</li>
          </ul>
          <p>Mesafe paylaşımı: Kayıt sırasında konumunu kullanırsan veya bu özelliği sonradan açarsan yalnızca yaklaşık konumun (yaklaşık 1 km genişliğinde bir alan) sunucularımızda saklanır; kesin konumunu saklamayız. Mesafe paylaşımını açmış diğer kullanıcılar sana olan yaklaşık mesafeyi tam kilometre olarak görebilir. Koordinatların uygulamada gösterilmez. Özellik açıkken ve uygulamayı kullanırken konumun yaklaşık 10 dakikada bir ve uygulamaya döndüğünde güncellenir. Son yaklaşık konumun, yenisiyle değiştirilene veya sen paylaşımı kapatana kadar saklanır.</p>
          <p>Mesafe paylaşımını kapattığında kayıtlı konumun silinir. Konum izni vermek zorunda değilsin; kanalını elle seçebilirsin. Uygulama kapalıyken veya arka planda konumunu takip etmeyiz.</p>
        </div>
      ),
    },
    {
      title: "3. Yapay zekâ destekli özellikler",
      content: (
        <div className="space-y-3">
          <p>Yapay zekâ özellikleri için OpenAI hizmetlerini kullanırız. Paylaşım, yorum, anket ve etkinlik metinlerin, profil açıklaman ve yüklediğin fotoğraflar güvenlik ve moderasyon kontrolü için OpenAI&apos;a gönderilebilir. Metinler ayrıca konu etiketleri, benzer içerik veya etkinlik tespiti ve daha ilgili akış önerileri için işlenebilir.</p>
          <p>Fikri, CK-Labs&apos;ın yapay zekâ ile çalışan hesabıdır. Paylaşım ve etkinlik yayınlar, kullanıcıların paylaşım ve yorumlarına yanıt verebilir veya tepki bırakabilir. Bunun için ilgili paylaşım ve yorumların metni OpenAI&apos;a gönderilir. Fikri, sohbet ettiği yorumlardan kişisel profil içermemesi amaçlanan kısa, genel notlar çıkarabilir ve bu notları en fazla 30 gün kullanır. Fikri&apos;yi sessize alırsan yorumların bu notlar için kullanılmaz.</p>
          <p>Yapay zekâ hata yapabilir. Otomatik kontroller bir içeriğin yayınlanmasını engelleyebilir veya içeriği gizleyebilir; karara itiraz etmek için bize yazabilirsin. Yapay zekâ senin adına otomatik paylaşım yapmaz.</p>
        </div>
      ),
    },
    {
      title: "4. Verileri neden kullanırız?",
      content: (
        <p>
          Hesabını ve topluluk özelliklerini çalıştırmak, içerikleri göstermek, kötüye kullanımı önlemek, güvenliği sağlamak, uygulamayı iyileştirmek ve destek taleplerini yanıtlamak için kullanırız. İçeriklerin, hizmetin çalışması ve güvenlik kontrolleri için gerekli olduğu ölçüde yapay zekâ destekli işleme tabi tutulabilir.
        </p>
      ),
    },
    {
      title: "5. Paylaşımlar ve görünürlük",
      content: (
        <div className="space-y-3">
          <p>Yayınladığın paylaşımlar, yorumlar, anketler ve etkinlikler profil adınla birlikte diğer kullanıcılar tarafından görülebilir. Anonim paylaşım seçeneği yoktur. Son çevrimiçi olduğun zaman da diğer kullanıcılara gösterilebilir.</p>
        </div>
      ),
    },
    {
      title: "6. Hizmet sağlayıcılar ve saklama",
      content: (
        <div className="space-y-3">
          <p>Uygulamayı çalıştırmak için şu hizmetlerden yararlanırız:</p>
          <ul className="list-disc pl-5 space-y-2">
            <li><strong className="text-zinc-200">Supabase:</strong> veritabanı, kimlik doğrulama ve sunucu işlemleri</li>
            <li><strong className="text-zinc-200">Cloudflare:</strong> fotoğraf depolama</li>
            <li><strong className="text-zinc-200">OpenAI:</strong> yapay zekâ özellikleri ve içerik kontrolü</li>
            <li><strong className="text-zinc-200">Google:</strong> Google ile giriş, Firebase bildirimleri ve işletme bilgileri</li>
            <li><strong className="text-zinc-200">Apple:</strong> Apple ile giriş ve iPhone bildirimleri</li>
          </ul>
          <p>Bağlantı önizlemelerindeki ve haberlerdeki görseller başka sitelerden yüklenebilir; bu durumda ilgili site IP adresini görebilir.</p>
          <p>Veriler, amaç için gerekli süre boyunca veya yasal yükümlülükler devam ettiği sürece saklanır. Hesap silindikten sonra kalabilecek veriler 7. bölümde açıklanır.</p>
        </div>
      ),
    },
    {
      title: "7. Hakların ve hesap silme",
      content: (
        <div className="space-y-3">
          <p>Verilerine erişme, düzeltme, silme, işlenmesine itiraz etme ve uygun durumlarda kısıtlama talep etme hakların vardır. Profil bölümündeki “Profilimi sil” seçeneğiyle hesabını, profilini, paylaşımlarını, yorumlarını ve kayıtlı konumunu kalıcı olarak silebilirsin. Uygulama bu sırada bir neden seçmeni ister; hangi nedeni seçtiğin silme işlemini etkilemez.</p>
          <p>Hesabın silindikten sonra şunlar kalabilir:</p>
          <ul className="list-disc pl-5 space-y-2">
            <li>Hesap bağlantısı kaldırılmış destek taleplerin ve silme nedenin.</li>
            <li>Moderasyonun gizlediği içeriklerin inceleme kopyaları. Bu kopyalar eski kullanıcı kimlik numaranı içerebilir.</li>
            <li>Yasaklanmış hesapların yeniden açılmasını önlemek için tutulan şifrelenmiş güvenlik bilgileri.</li>
            <li>Yüklediğin fotoğraf dosyaları. Bunlar depolamadan otomatik olarak silinmeyebilir; bize yazarsan en geç bir ay içinde sileriz.</li>
          </ul>
          <p>Bunların da silinmesini istiyorsan veya uygulamadan hesabını silemiyorsan <a href="mailto:info@ck-labs.de" className="text-indigo-400 hover:text-indigo-300 underline underline-offset-4 transition">info@ck-labs.de</a> adresine yaz.</p>
        </div>
      ),
    },
    {
      title: "8. Güvenlik ve değişiklikler",
      content: (
        <p>
          Makul teknik ve idari güvenlik önlemleri uygularız. İnternet üzerindeki hiçbir aktarımın tamamen risksiz olmadığını hatırlatırız. Çocuk güvenliği ve cinsel istismarı önlemeye yönelik standartlarımızı <a href="/kesan-safety-standards" className="text-indigo-400 hover:text-indigo-300 underline underline-offset-4 transition">ayrı bir sayfada</a> yayımlarız. Bu metni hizmet veya mevzuat değiştikçe güncelleyebilir, önemli değişiklikleri uygulama içinde duyurabiliriz.
        </p>
      ),
    },
  ];

  return (
    <main className="min-h-screen bg-[#0a0a0a] text-white">
      <div className="border-b border-white/5 px-4 py-16">
        <div className="max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-indigo-500/10 border border-indigo-500/20 rounded-full px-3 py-1 mb-6">
            <div className="w-1.5 h-1.5 rounded-full bg-indigo-400" />
            <span className="text-indigo-400 text-xs font-medium tracking-wide">CK-Labs · Sosyal Trakya</span>
          </div>
          <h1 className="text-4xl font-bold text-white mb-3 tracking-tight">Gizlilik sözleşmesi</h1>
          <p className="text-zinc-500 text-sm">Son güncelleme: 25 Aralık 2026</p>
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-4 py-12 space-y-1">
        <h2 className="text-2xl font-black text-white px-6 mb-2">Verilerini nasıl kullandığımızı açıkça anlatalım.</h2>
        <p className="text-zinc-400 text-sm leading-relaxed px-6 mb-6">
          Bu metin, Sosyal Trakya (eski adıyla Sosyal Keşan) uygulamasını kullanırken işlenen veriler ve yapay zekâ destekli özellikler hakkında bilgilendirme sağlar.
        </p>

        {sections.map((section) => (
          <div key={section.title} className="group rounded-xl p-6 hover:bg-white/[0.03] transition">
            <div className="flex gap-4">
              <div>
                <h2 className="text-white font-semibold mb-3">{section.title}</h2>
                <div className="text-zinc-400 text-sm leading-relaxed">{section.content}</div>
              </div>
            </div>
          </div>
        ))}

        <PrivacyCore
          lang="tr"
          bases={[
            'Hesap, profil, paylaşımlar, oylar, etkinlikler, bildirimler ve destek: istediğin hizmeti sunmak (GDPR m. 6/1-b).',
            'Konum ve mesafe paylaşımı, bildirim izni, kamera ve fotoğraflar: iznin (GDPR m. 6/1-a). İzni uygulamadan veya cihaz ayarlarından geri alabilirsin.',
            'Güvenlik, içerik kontrolü, akış önerileri, yasaklı hesapların tanınması ve hukuki talepler: güvenli ve faydalı bir topluluktaki meşru menfaatimiz (GDPR m. 6/1-f).',
            'Yetkili makamların talepleri ve saklama yükümlülükleri: yasal yükümlülük (GDPR m. 6/1-c).',
          ]}
          automated="Otomatik kontroller bir içeriği veya yasaklı bir hesapla eşleşen bir hesabı engelleyebilir. Karara info@ck-labs.de adresinden itiraz edebilir, görüşünü bildirebilir ve kararı bir insanın incelemesini isteyebilirsin (GDPR m. 22)."
        />
        <p className="px-6 pt-6 text-sm text-zinc-500">Ayrıca bak: <a href="/kesan-terms-of-use" className="text-indigo-400 underline underline-offset-4">Kullanım Koşulları</a>.</p>

        <div className="rounded-xl border border-white/10 bg-[#111111] p-6 mt-8">
          <h2 className="text-white font-semibold mb-3">İletişim</h2>
          <p className="text-zinc-400 text-sm mb-4">Soruların, taleplerin veya veri hakların için bize ulaşabilirsin.</p>
          <a
            href="mailto:info@ck-labs.de"
            className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 transition text-white text-sm font-medium px-4 py-2 rounded-lg"
          >
            info@ck-labs.de
          </a>
        </div>
      </div>
    </main>
  );
}
