import type { Metadata } from 'next';
import { PrivacyCore } from '../legal-core';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  title: 'Dönerci Ata: Gizlilik Politikası / Privacy Policy',
  description: 'What Dönerci Ata stores on your phone and on our server, how purchases and bonus videos work, and how to delete your data.',
};

const link = 'text-amber-400 underline underline-offset-4 hover:text-amber-300';
const list = 'list-disc space-y-2 pl-5';
const google = <a href="https://policies.google.com/technologies/partner-sites" className={link}>policies.google.com/technologies/partner-sites</a>;

const tr: [string, ReactNode][] = [
  ['Oyunu kim sunuyor', <p key="a">Dönerci Ata&apos;yı Atakan Cevik (CK-Labs, Almanya) sunar. Burada anlatılan verilerden CK-Labs sorumludur. Soruların için: info@ck-labs.de.</p>],
  ['Kısaca', <p key="a">Dönerci Ata, 13 yaş ve üzeri oyuncular için bir dönerci oyunudur. Kayıt ve şifre yoktur. Oyun adını, e-postanı, konumunu, rehberini veya fotoğraflarını istemez. İnternetsiz oynanır. Çevrimiçi bölüm isimsiz bir dükkân hesabı kullanır. İsteğe bağlı satın alımlar ve yalnızca senin istediğin bonus videoları vardır.</p>],
  ['Telefonunda duran veriler', <p key="a">Dükkânın, ilerlemen, dükkânına ve karakterlere verdiğin adlar ve ayarların telefonunda saklanır. Telefonunun kendi yedeği (iCloud, Google) bu verileri de içerebilir. Baştan başlarsan veya başka bir dükkân getirirsen, eski dükkânın 30 gün daha telefonunda bekler; Ayarlar, &quot;Eski dükkânı kalıcı sil&quot; ile hemen silebilirsin. iPhone&apos;da dükkân hesabının anahtarı, oyunu silsen de dükkânını bulabilmen için iCloud Anahtar Zinciri&apos;nde de durur.</p>],
  ['Sunucumuzda duran veriler', <><p>Çevrimiçi bölüm (Esnaf Odası) açık olduğunda sunucu şunları saklar:</p><ul className={list}><li>Rastgele bir hesap numarası, bir dükkân kodu ve telefonunda duran gizli anahtarın özeti.</li><li>Oyun kaydın ve 60 güne kadar eski kopyaları, dükkânının adı, seviyesi, günü ve son bağlantı zamanı.</li><li>Haftalık ligdeki ciron, misafir sayın ve puanın; gönderdiğin ve aldığın ayranlar ve beğeniler.</li><li>Dükkânını başka telefona taşırken 15 dakika geçerli bir şifrenin özeti. Yedek fişinin özeti. Telefonunun anahtarının en son ne zaman kullanıldığı.</li><li>Satın alımlarda mağazanın fiş numarası, ürün ve zaman.</li><li>Başka bir dükkânın adını şikâyet edersen: hangi dükkânın hangi adı şikâyet ettiği.</li><li>Oyun bir hata yaparsa: sürüm, telefon türü (iOS, Android, tarayıcı) ve hatanın teknik metni. Dükkânınla bağlantısı yoktur.</li></ul><p>Dükkânının adını, kodunu, görünüşünü ve lig sonuçlarını başka oyuncular görebilir. Adına gerçek adını yazma.</p><p>Sunucu Cloudflare üzerinde çalışır. Cloudflare, hizmeti sunmak ve korumak için IP adresi gibi bağlantı verilerini işler. Biz IP adresini saklamayız; kötüye kullanıma karşı yalnızca her gece silinen bir anahtarla karıştırılmış özetini sayarız.</p></>],
  ['Satın alımlar', <p key="a">Ödemeyi Apple App Store veya Google Play alır. Ödeme bilgilerini görmeyiz. Sunucumuz fişi Apple veya Google&apos;a sorar, sonra aldığın şey dükkânına gelir. Üyelikler mağazada kendiliğinden yenilenir; istediğin an App Store veya Google Play hesabından iptal edebilirsin. Üyeliğin sürüp sürmediğini ve para iadelerini görmek için sunucumuz fişi daha sonra yeniden sorabilir.</p>],
  ['Bonus videoları (reklam)', <><p>Reklam yalnızca sen bir bonus videosu istediğinde oynar. Videoları Google AdMob sağlar. Google bunun için reklam kimliği gibi cihaz kimliklerini, IP adresini, kullanım ve tanılama verilerini işleyebilir. Yasanın gerektirdiği yerde oyun, ilk video yüklenmeden önce iznini sorar; kararını Ayarlar, &quot;Reklam izinlerim&quot; ile değiştirebilirsin. &quot;Videosuz&quot; satın alanlarda reklam yazılımı hiç başlatılmaz. Ayrıntılar: {google}.</p><p>Reklam izlemesi yapmayız. Yalnızca toplamları sayarız: günde kaç dükkânın açıldığını, kaçının geri geldiğini, oyunun toplam ne kadar ve kaç kez oynandığını ve kaç dükkânın belirli adımlara (örneğin 2. gün veya ilk alışveriş) ulaştığını. Bu sayılar sunucuda dükkânınla birlikte saklanmaz. Aynı adımı iki kez saymamak için oyun kaydına küçük bir işaret konur. Toplamlar 400 gün sonra silinir. Kişisel veri satmayız.</p></>],
  ['Hukuki dayanak ve alıcılar', <ul key="a" className={list}><li>Çevrimiçi hesap, yedek, lig ve satın alımlar: istediğin oyunu sunmak (GDPR m. 6/1-b).</li><li>Reklam: iznin (GDPR m. 6/1-a).</li><li>Kötüye kullanıma karşı koruma: meşru menfaat (GDPR m. 6/1-f).</li><li>Alıcılar: Cloudflare (sunucu), Apple ve Google (satın alımlar), Google AdMob (videolar). Bunlar verileri ABD&apos;de de işleyebilir; dayanak AB-ABD Veri Gizliliği Çerçevesi veya AB standart sözleşme hükümleridir.</li></ul>],
  ['Saklama ve silme', <><p>Her şeyi silmek için oyunda Ayarlar, &quot;Her şeyi sil, baştan başla&quot; düğmesini kullan. Oyun kaydın telefondan, çevrimiçi dükkânın sunucudan silinir.</p><p>12 ay açılmayan çevrimiçi dükkânlar sunucudan kendiliğinden silinir, 3. güne hiç gelmemiş olanlar 90 gün sonra. Gerçek parayla satın alım veya üyelik yapılmış dükkânlar iki yıl açılmazsa, sunucuya hiç dükkân göndermemiş hesaplar ise 30 gün kullanılmazsa silinir. Telefonundaki dükkân kalır; oyuna döndüğünde yeni bir kodla tekrar çevrimiçi olur.</p><p>Oyunu açamıyorsan &quot;Verilerimi sil&quot; konusuyla ve dükkân kodunla info@ck-labs.de adresine yaz; 30 gün içinde sileriz.</p><p>Fiş numaraları, aynı alışveriş iki kez verilmesin diye ve yasanın gerektirdiği sürece kalır. Silmeden sonra hiçbir dükkâna bağlı değildir.</p></>],
  ['Hakların', <p key="a">Verilerine erişme, düzeltme, silme, kısıtlama, kopyasını alma ve işlemeye itiraz etme hakkın vardır; iznini istediğin zaman geri alabilirsin. info@ck-labs.de adresine dükkân kodunla yaz. Bulunduğun yerdeki veri koruma kurumuna da başvurabilirsin.</p>],
  ['Çocuklar', <p key="a">Oyun 13 yaş ve üzeri içindir. Daha küçük çocuklardan bilerek veri toplamayız. Bir ebeveyn çocuğunun oynadığını düşünüyorsa bize yazsın, verileri sileriz.</p>],
  ['Değişiklikler', <p key="a">Oyunun veri işleyişi değişirse bu sayfayı güncelleriz. Yukarıdaki tarih son hâlini gösterir.</p>],
];

const en: [string, ReactNode][] = [
  ['Who provides the game', <p key="a">Dönerci Ata is provided by Atakan Cevik, trading as CK-Labs, Germany. CK-Labs is the controller of the data described here. For questions, write to info@ck-labs.de.</p>],
  ['The short version', <p key="a">Dönerci Ata is a döner restaurant game for players aged 13 and over. There is no sign-up and no password. The game never asks for your name, e-mail address, location, contacts or photos. It can be played offline. The online part uses an anonymous shop account. There are optional purchases, and bonus videos only when you ask for one.</p>],
  ['Data stored on your phone', <p key="a">Your shop, your progress, the names you give to the shop and its people, and your settings are stored on your phone. Your phone&apos;s own backup (iCloud, Google) may include them. When you start over or bring another shop, your old shop stays on your phone for another 30 days; &quot;Eski dükkânı kalıcı sil&quot; in the settings deletes it at once. On iPhones the key of your shop account is also kept in your iCloud Keychain, so that you can find your shop again after deleting the game.</p>],
  ['Data stored on our server', <><p>When the online part (Esnaf Odası) is available, the server stores:</p><ul className={list}><li>A random account number, a shop code, and a checksum of a secret key that stays on your phone.</li><li>Your saved game and earlier copies of it, for up to 60 days, your shop&apos;s name, level and day, and the time of the last connection.</li><li>Your takings, guests and rating in the weekly league, and the gifts and likes you send and receive.</li><li>A checksum of a code, valid for 15 minutes, when you move your shop to another phone. A checksum of your rescue slip. When the key of your phone was used last.</li><li>For purchases: the store&apos;s receipt number, the product and the time.</li><li>If you report the name of another shop: which shop reported which name.</li><li>If the game makes an error: the version, the kind of phone (iOS, Android, browser) and the technical text of the error. It is not connected to your shop.</li></ul><p>Other players can see your shop&apos;s name, code, look and league results. Please do not use your real name for it.</p><p>The server runs on Cloudflare, which processes connection data such as your IP address to deliver and protect the service. We do not store IP addresses. Against abuse we only count a scrambled form of it, made with a key that is thrown away every night.</p></>],
  ['Purchases', <p key="a">Purchases are paid through the Apple App Store or Google Play. We never see your payment details. Our server checks the receipt with Apple or Google, and then the purchase is delivered. Memberships renew automatically in the store; you can cancel at any time in your App Store or Google Play account. Our server may check a receipt again later to see whether a membership is still active and whether a purchase was refunded.</p>],
  ['Bonus videos (ads)', <><p>An ad plays only when you ask for a bonus video. The videos come from Google AdMob. To show them, Google may process device identifiers such as the advertising ID, your IP address, and usage and diagnostic data. Where the law requires it, the game asks for your consent before the first video is loaded, and you can change your choice in the settings under &quot;Reklam izinlerim&quot;. For players who bought &quot;Videosuz&quot;, the ad software is never started. Details: {google}.</p><p>We do not track you for ads. We only count totals: how many shops are opened each day and how many come back, how long and how often the game is played altogether, and how many shops reach certain steps (such as day 2 or a first purchase). These numbers are not stored with your shop on the server. A small mark in your saved game keeps a step from being counted twice. The totals are deleted after 400 days. We do not sell personal data.</p></>],
  ['Legal basis and recipients', <ul key="a" className={list}><li>Online account, backup, league and purchases: to provide the game you asked for (Art. 6(1)(b) GDPR).</li><li>Ads: your consent (Art. 6(1)(a) GDPR).</li><li>Protection against abuse: our legitimate interest (Art. 6(1)(f) GDPR).</li><li>Recipients: Cloudflare (server), Apple and Google (purchases), Google AdMob (videos). They may also process data in the United States, under the EU-US Data Privacy Framework or the EU&apos;s standard contractual clauses.</li></ul>],
  ['Retention and deletion', <><p>To delete everything, use &quot;Her şeyi sil, baştan başla&quot; in the game&apos;s settings. It deletes the saved game from your phone and your online shop from the server.</p><p>Online shops nobody opens for 12 months are deleted from the server automatically, those that never reached day 3 after 90 days. Shops with a real-money purchase or membership are deleted after two years without being opened, and accounts that never sent a shop to the server after 30 days without use. The shop on your phone stays, and goes online again under a new code when you return to the game.</p><p>If you can no longer open the game, write to info@ck-labs.de with the subject &quot;Delete my data&quot; and your shop code. We delete it within 30 days.</p><p>Receipt numbers are kept so that no purchase is delivered twice, and for as long as the law requires. After deletion they are no longer connected to any shop.</p></>],
  ['Your rights', <p key="a">You may ask for access to your data, for correction, deletion, restriction and a copy of it, you may object to processing, and you may withdraw your consent at any time. Write to info@ck-labs.de with your shop code. You may also contact your local data protection authority.</p>],
  ['Children', <p key="a">The game is for players aged 13 and over. We do not knowingly collect data from younger children. A parent who believes their child has played can write to us, and we will delete the data.</p>],
  ['Changes', <p key="a">We update this page when the game&apos;s data practices change. The date at the top shows the latest revision.</p>],
];

function Policy({ lang, title, date, sections }: { lang: string; title: string; date: string; sections: [string, ReactNode][] }) {
  return (
    <section lang={lang} id={lang} className="py-8">
      <h2 className="px-6 text-2xl font-bold tracking-tight">{title}</h2>
      <p className="mt-2 px-6 text-sm text-zinc-500">{date}</p>
      {sections.map(([heading, body], i) => (
        <div key={heading} className="flex gap-4 rounded-xl p-6">
          <span className="mt-1 w-5 shrink-0 font-mono text-xs text-zinc-600">{String(i + 1).padStart(2, '0')}</span>
          <div>
            <h3 className="mb-3 font-semibold text-white">{heading}</h3>
            <div className="space-y-3 text-sm leading-relaxed text-zinc-400">{body}</div>
          </div>
        </div>
      ))}
      <PrivacyCore lang={lang === 'tr' ? 'tr' : 'en'} />
    </section>
  );
}

export default function DonerciAtaPrivacyPolicy() {
  return (
    <main className="min-h-screen bg-[#0a0a0a] text-white">
      <header className="border-b border-white/5 px-4 py-16">
        <div className="mx-auto max-w-2xl">
          <p className="mb-3 text-sm font-medium text-amber-400">Dönerci Ata</p>
          <h1 className="mb-3 text-4xl font-bold tracking-tight">Gizlilik Politikası / Privacy Policy</h1>
          <p className="text-sm"><a href="#tr" className={link}>Türkçe</a> · <a href="#en" className={link}>English</a> · <a href="/donerci-ata-terms-of-use" className={link}>Kullanım Koşulları / Terms of Use</a></p>
        </div>
      </header>
      <div className="mx-auto max-w-2xl divide-y divide-white/10 px-4 py-4">
        <Policy lang="tr" title="Gizlilik Politikası" date="Son güncelleme: 30 Aralık 2026" sections={tr} />
        <Policy lang="en" title="Privacy Policy" date="Last updated December 30, 2026" sections={en} />
        <p className="px-6 py-8 text-sm text-zinc-400">CK-Labs: <a href="mailto:info@ck-labs.de" className={link}>info@ck-labs.de</a></p>
      </div>
    </main>
  );
}
