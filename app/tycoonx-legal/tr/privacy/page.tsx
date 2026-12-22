import { legalMetadata } from '../../legal-metadata';
import { profileVisibilitySections } from "../../profile-visibility-privacy";

export const metadata = legalMetadata('tr', "Gizlilik Politikası", 'privacy');

const sections = [
  {
    title: 'İşlediğimiz bilgiler',
    body: [
      'Hesap ve profil verileri: desteklenen giriş yöntemlerinden gelen hesap tanımlayıcıları, e-posta adresi, görünen ad, avatar, dil, saat dilimi, ayarlar, girerseniz doğum tarihiniz ve hesap oluşturma, giriş, çıkış, kurtarma, askıya alma veya silme gibi hesap yaşam döngüsü olayları.',
      'Oyun ve ekonomi verileri: TycoonX’in kalıcı oyun dünyasını çalıştırmak için gerekli seviye, deneyim, beceri, meslek, başarı, görev, ödül, enerji, sağlık, ilerleme, envanter, oyun içi para ve Elmas bakiyeleri, sanal öğeler, üretim, mağazalar, konut, lojistik, şirketler, işler, krediler, hisseler, sözleşmeler, pazar hareketleri, işlem kayıtları ve VIP hak durumu.',
      'Satın alma ve hak verileri: ödeme platformu veya sağlayıcısı, ürün kimliği, işlem ve varsa ilk işlem kimliği, makbuz veya imzalı işlem bilgileri, satın alma, etkinleştirme, sona erme, iade, iptal, geri alma veya ters ibraz durumu ile teslim, geri yükleme, taşıma ve düzeltme geçmişi. Platform mağazalarından veya ödeme sağlayıcılarından genellikle tam kart numaranızı almayız.',
      'Güvenlik, dolandırıcılık ve kötüye kullanım verileri: oturum ve giriş kayıtları, IP adresi, Hizmete sunulan cihaz veya platform bilgileri, uygulama sürümü, işletim sistemi, hata ve tanılama bilgileri, başarısız doğrulamalar, şüpheli erişim örüntüleri, geçersiz satın alma doğrulamaları, açık istismarı göstergeleri, kötüye kullanım sinyalleri ve moderasyon veya güvenlik kayıtları.',
      'İletişim ve topluluk içerikleri: herkese açık veya özel sohbetler, profil ve şirket içerikleri, raporlar, destek talepleri, iletişim formu gönderimleri, hata bildirimleri, itirazlar, ekler ve bunlara bağlı zaman damgaları, gönderen/alıcı tanımlayıcıları, moderasyon durumu ve bildirim geçmişi.',
      'Kullanım ve analiz verileri: özellik kullanımı, oturumlar, elde tutma, gezinme, performans ve etkileşim olayları ile anonimleştirilmiş veya toplulaştırılmış oyun ekonomisi ve dengeleme ölçümleri.',
    ],
  },
  {
    title: 'Verilerin kaynakları',
    body: [
      'Bilgileri sizden; hesap oluşturduğunuzda veya kullandığınızda, TycoonX oynadığınızda, Destek ile iletişime geçtiğinizde, topluluk içeriği gönderdiğinizde veya ayarlarınızı değiştirdiğinizde alabiliriz.',
      'Ayrıca desteklenen kimlik doğrulama sağlayıcılarından ve Apple, Google, Xsolla veya başka bir yetkili ödeme sağlayıcısından satın alma, hak, iade, geri alma, dolandırıcılık veya işlem durumu bilgileri gibi sınırlı veriler alabiliriz.',
      'Ödeme sağlayıcıları kart, banka, fatura adresi, vergi konumu veya diğer ödeme bilgilerini kendi gizlilik bildirimleri kapsamında bağımsız olarak işleyebilir. CK-Labs genellikle tam ödeme aracı bilgileri yerine TycoonX satın alımını teslim etmek ve uzlaştırmak için gereken işlem ve hak bilgilerini alır.',
    ],
  },
  {
    title: 'Bilgileri neden işliyoruz',
    body: [
      'Hesap oluşturmak, doğrulamak ve güvenli tutmak; TycoonX’i çalıştırmak ve kalıcı oyun durumunu senkronize etmek; Elmaslar ve VIP gibi ücretli içerikleri teslim etmek, geri yüklemek, doğrulamak ve uzlaştırmak için bilgi işleriz.',
      'Ayrıca mükerrer teslimatı, sahte makbuzları, ters ibraz kötüye kullanımını, hileyi, açık istismarını, yetkisiz aktarımı ve hesap ele geçirmeyi önlemek; olayları incelemek; bozulmuş veya geçersiz oyun durumunu düzeltmek; destek ve itiraz süreçlerini yürütmek; topluluk özelliklerini denetlemek; teknik sorunları teşhis etmek; hizmeti geliştirmek; güvenlik, satın alma, destek, yasal veya operasyonel bildirimleri göndermek ve yasal yükümlülükleri yerine getirmek için veri işleyebiliriz.',
      'Gerektiğinde hukuki talepleri oluşturmak, kullanmak veya savunmak amacıyla da ilgili verileri işleyebiliriz.',
      'Ayrıca topluluk içeriklerini denetlemek, destek taleplerini yanıtlamak, oyun içi asistanı çalıştırmak, istek üzerine metin çevirmek ve oyun içi haberler yazmak için yapay zekâ hizmetleri kullanırız; ayrıca isteğe bağlı ödüllü reklamlar gösteririz.',
    ],
  },
  {
    title: 'Hukuki dayanaklar',
    body: [
      'GDPR veya benzer bir veri koruma hukuku uygulandığında, işlemenin niteliğine göre uygun hukuki dayanağa güveniriz.',
      'Sözleşmenin ifası: hesap erişimi, oyun hizmeti, senkronize oyun durumu, satın alma teslimi, geçerli hakların geri yüklenmesi ve destek gibi sizden talep edilen Hizmeti sunmak için gerekli işlemler.',
      'Meşru menfaatler: hesapları ve altyapıyı koruma, dolandırıcılık ve hileyi önleme, oyun ekonomisinin bütünlüğünü koruma, teknik sorunları teşhis etme, hukuki talepleri savunma, ölçülü topluluk moderasyonu ve TycoonX’i geliştirme gibi amaçlar; ancak bu menfaatler hak ve özgürlükleriniz karşısında üstün gelmediğinde.',
      'Yasal yükümlülük: muhasebe, vergi, tüketici koruması, geçerli makam talepleri ve kanunen gerekli kayıt tutma gibi zorunlu işlemler.',
      'Açık rıza: belirli pazarlama, çerez, analiz veya isteğe bağlı özellikler gibi hukuken rıza gerektiren işlemler; bunlara kişiselleştirilmiş reklamcılık ile Alman TDDDG’nin 25. maddesi veya benzer ePrivacy kuralları uyarınca rıza gerektiğinde reklam amacıyla cihazınızda bilgi saklanması ya da bu bilgilere erişilmesi de dahildir. Rızanızı geleceğe yönelik olarak istediğiniz zaman geri çekebilirsiniz. TycoonX’i yalnızca kullanmanız, hukuken rıza gerektiren bir işleme verilmiş rıza olarak kabul edilmez.',
    ],
  },
  {
    title: 'TycoonX’i sunmak için gerekli veriler',
    body: [
      'Bazı bilgiler TycoonX sözleşmesini yerine getirmek veya bir satın alımı işlemek için gereklidir. Örneğin kalıcı oyun durumunu korumak için hesap tanımlayıcısı, ücretli içeriği doğru şekilde teslim etmek, geri yüklemek, iade etmek, geri almak veya uzlaştırmak için ise geçerli işlem ve hak bilgileri gerekir.',
      'Gerekli bilgi sağlanmaz veya doğrulanamazsa hesap oluşturamayabilir ya da doğrulayamayabilir, bir satın alımı teslim edemeyebilir, bir hakkı geri yükleyemeyebilir veya ilgili özelliği sunamayabiliriz.',
      'Temel Hizmet için gerekli olmayan isteğe bağlı bilgi ve işlemler, hukuk gerektirdiğinde ayrı şekilde ve gerekli rıza kontrolleriyle ele alınır.',
    ],
  },
  {
    title: 'Bilgileri nasıl paylaşıyoruz',
    body: [
      'Kişisel verileri satmayız.',
      'Barındırma, veritabanı, kimlik doğrulama, depolama, analiz, tanılama, moderasyon, iletişim, bildirim veya güvenlik gibi teknik işlevleri sağlayan hizmet sağlayıcılarla yalnızca görevleri için makul ölçüde gerekli verileri paylaşabiliriz. Bu sağlayıcılar geçerli sözleşmesel ve yasal güvencelere tabidir.',
      'Apple, Google, Xsolla veya başka bir yetkili platform/ödeme ortağıyla satın alma doğrulaması, geri yükleme, hak durumu, iade, geri alma, dolandırıcılık, ihtilaf, vergi veya platform kuralları için gerekli bilgileri paylaşabiliriz.',
      'Apple, Google, Xsolla, bankalar, kart ağları ve diğer ödeme katılımcıları kendi ödeme, dolandırıcılık, vergi, hesap veya platform işlemlerinin bazı bölümlerinde bağımsız veri sorumlusu olabilir. Bu işlemler için kendi gizlilik bildirimleri ve yükümlülükleri geçerlidir.',
      'Herkese açık veya çok oyunculu özelliklerde bilinçli olarak paylaştığınız profil bilgileri, sohbetler, sıralamalar, şirket üyeliği, pazar ilanları veya herkese açık oyun hareketleri diğer oyuncular tarafından görülebilir.',
      'Hukuken zorunlu olduğunda, güvenliği sağlamak, dolandırıcılığı önlemek, olayları incelemek veya hukuki talepleri oluşturmak, kullanmak ya da savunmak için gerekli olduğunda yetkili mercilerle veya diğer yasal alıcılarla bilgi paylaşabiliriz.',
      'TycoonX veya CK-Labs yeniden yapılandırılır, satılır, birleşir, finanse edilir veya devredilirse ilgili bilgiler geçerli veri koruma hukukuna, gerekli bildirime ve diğer güvencelere tabi olarak bu işlemin parçası şeklinde aktarılabilir.',
      'Üçüncü taraf yapay zekâ hizmetleri bu kurallardan muaf değildir. TycoonX’in kullandığı yapay zekâ hizmetleri ve aldıkları veriler aşağıdaki Yapay Zekâ Hizmetleri bölümünde açıklanmıştır.',
    ],
  },
  {
    title: 'Yapay Zekâ Hizmetleri',
    body: [
      'TycoonX, aşağıdaki özellikler için üçüncü taraf yapay zekâ hizmetleri kullanır. Bir özellik çalıştığında sağlayıcıya gereken metni veya görseli ve gereken asgari bağlamı, örneğin oyuncu kimliğini veya görünen adı, dili ve isteğe ilişkin oyun kayıtlarını göndeririz. Yapay zekâ sağlayıcılarına e-posta adresinizi, parolanızı veya ödeme bilgilerinizi göndermeyiz.',
      'Topluluk moderasyonu (OpenAI): gönderdiğiniz veya yayımladığınız sohbet mesajları, görünen adlar, profil metinleri, kitaplar, mektuplar, gönderiler, sanat eserleri ve raporlar; spam, dolandırıcılık, taciz, nefret söylemi, cinsel içerik, şiddet ve TycoonX Koşulları ile Topluluk Standartları’nın yasakladığı diğer içerikler bakımından kontrol edilir.',
      'Destek Merkezi (OpenAI): destek talebi mesajlarınız ve ekleriniz ile soruyu yanıtlamak için gereken hesap ve oyun kayıtları, TycoonX yapay zekâsından yanıt taslağı hazırlamak veya göndermek ve personel için dosyalar hazırlamak amacıyla kullanılır.',
      'Oyun içi asistan (OpenAI): asistana sorduğunuz sorular ve bunları yanıtlamak için gereken oyun bilgileri.',
      'Çeviri (OpenAI, Google Gemini, DeepL ve bu modeller için yönlendirme hizmeti olarak OpenRouter): TycoonX’ten çevirmesini istediğiniz metin. En hızlı yanıtın kullanılabilmesi için bir istek bu sağlayıcılardan birden fazlasına gönderilebilir.',
      'Oyun içi haberler ve etkinlikler (OpenAI): herkese açık sohbet mesajları, herkese açık gönderiler, görünen adlar ve herkese açık oyun etkinliği; oyun içi haber sayılarını yazmak ve etkinlik katılımlarının değerlendirilmesine yardımcı olmak için kullanılır. Haber sayılarında görünen adlar anılabilir ve herkese açık mesajlardan alıntı yapılabilir.',
      'Rol başvuruları (OpenAI): bir topluluk rolüne başvurduğunuzda yapay zekâ mülakatındaki yanıtlarınız.',
      'Destek Merkezi’ndeki TycoonX yapay zekâsı yanıtları, oyun içi asistanın cevapları ve oyun içi haber sayıları yapay zekâ tarafından üretilir.',
      'Bu sağlayıcıların kurumsal API hizmetlerini kullanırız. Bu şartlar uyarınca sağlayıcılar verileri bizim adımıza işler, verileri modellerini eğitmek için kullanamaz ve yalnızca kötüye kullanım izleme amacıyla veya hukukun gerektirdiği ölçüde sınırlı bir süre saklayabilir. Sağlayıcılar verileri Amerika Birleşik Devletleri’nde işleyebilir.',
      'Talebiniz üzerine kullandığınız özellikler (çeviri, asistan ve destek) için sözleşmenin ifasına; moderasyon, güvenlik ve oyun içi haberler için meşru menfaatlerimize dayanırız. Moderasyon topluluk özelliklerini kullanmanın bir koşuludur; çeviri ve asistan isteğe bağlıdır. Meşru menfaate dayanan işlemeye itiraz edebilirsiniz.',
      'Yapay zekâ sonuçları tek tek içerikleri otomatik olarak gizleyebilir, bekletebilir veya arşivleyebilir. Hesap kısıtlamaları ve yasaklar, mahkeme ve görevli kararları ile iade veya tazminat kararları yalnızca yapay zekâ tarafından verilmez. Bir içeriğin yanlışlıkla kaldırıldığını düşünüyorsanız TycoonX Destek ile iletişime geçin veya uygulama içi itirazı kullanın; bir kişi inceleyecektir.',
      'İçeriğinizi bir yapay zekâ hizmetine gönderen bir özelliği ilk kez kullanmadan önce TycoonX bunu açıklar ve izninizi ister. İzin vermezseniz oyun çalışmaya devam eder, ancak bu kontrollere ihtiyaç duyan özellikler (sohbet, gönderiler, sanat eserleri, kitaplar, mektuplar, çeviri ve asistan gibi) siz izin verene kadar kapalı kalır. Bu tercihi istediğiniz zaman Profil → Yapay zeka güvenlik kontrolleri bölümünden değiştirebilirsiniz. Bu tercih, bu özellikleri kullanıp kullanmayacağınızı belirler; işlemenin kendisi için burada açıklanan hukuki dayanaklara güveniriz.',
    ],
  },
  {
    title: 'Reklamlar',
    body: [
      'TycoonX, örneğin enerji kazanmak için reklam izlemeyi seçtiğinizde gösterilen isteğe bağlı ödüllü reklamlar sunar. Reklamlar yalnızca siz izlemeyi seçtiğinizde gösterilir. Google AdMob’u kullanırız (AEA ve İsviçre’de Google Ireland Limited, diğer yerlerde Google LLC); Google, kendi reklam işlemesi bakımından Google Gizlilik Politikası uyarınca bağımsız veri sorumlusu olarak hareket eder.',
      'Reklam istendiğinde Google; IP adresinizi, cihaz türünü, işletim sistemini, uygulama sürümünü, dili, IP adresinden türetilen yaklaşık konumu, reklam isteklerini, gösterimleri, tıklamaları, tamamlanan izlemeleri ve ödül olaylarını, rıza tercihlerinizi ve ayarlarınız ile tercihleriniz izin verdiğinde cihazın reklam tanımlayıcısını (iOS’ta IDFA, Android’de Reklam Kimliği) alabilir.',
      'AEA, Birleşik Krallık ve İsviçre’de TycoonX, herhangi bir reklam istenmeden önce Google’ın rıza mesajını gösterir. Reklamlar yalnızca kabul ederseniz kişiselleştirilir. Kabul etmezseniz Google, reklamları sunmak, bir reklamın ne sıklıkta gösterileceğini sınırlamak, dolandırıcılığı önlemek ve performansı ölçmek için yine cihaz ve teknik verileri kullanan kişiselleştirilmemiş veya sınırlı reklamlar gösterebilir. iOS’ta reklam tanımlayıcınız yalnızca Apple’ın izleme istemine izin verirseniz kullanılır. Bize 16 yaşından küçük olduğunuzu bildirdiyseniz TycoonX yalnızca gençlere uygun kişiselleştirilmemiş reklamlar ister, Apple’ın izleme istemini göstermez ve enerji için reklam izleme seçeneği sunmaz.',
      'Tercihinizi istediğiniz zaman TycoonX’te Profil, Reklam gizliliği seçenekleri bölümünden (bölgeniz için gösterildiğinde), iOS’ta Ayarlar, Gizlilik ve Güvenlik, İzleme bölümünden ve Android’de Ayarlar, Gizlilik, Reklamlar bölümünden değiştirebilirsiniz. Rızanın geri çekilmesi önceki işlemeyi etkilemez. Kişiselleştirilmiş reklamları reddetmek ödüllü reklam izleme seçeneğini ortadan kaldırmaz. Google’ın herhangi bir reklam göstermek için ihtiyaç duyduğu rızayı vermezseniz TycoonX enerji için reklam izleme seçeneği sunmaz. Enerjiyi yine başka yollarla kazanabilirsiniz.',
    ],
  },
  {
    title: 'Herkese açık ve özel topluluk içerikleri',
    body: [
      'TycoonX içinde bilerek herkese açık hale getirdiğiniz içerikler Hizmetin parçası olarak diğer kullanıcılara gösterilebilir. TycoonX Koşulları ve Topluluk Standartları, herkese açık kullanıcı içeriklerinin topluluk veya tanıtım amaçlı öne çıkarılmasına izin veriyorsa CK-Labs uygun hukuki dayanağı kullanır; içeriğin paylaşıldığı bağlama, ayarlara, üçüncü taraf haklarına ve zorunlu hukuka uyar. Belirli bir tanıtım kullanımı için rıza gerekiyorsa ayrıca isteriz.',
      'Özel doğrudan mesajlar, özel destek yazışmaları ve herkese açık olmayan raporlar; Hizmeti sağlamak, güvenli tutmak, denetlemek, desteklemek, incelemek veya hukuken korumak için gerektiği ölçüde işlenir. Sırf bu operasyonel nedenlerle işlenmeleri onları herkese açık hale getirmez ve kamuya yönelik tanıtım kullanımına izin vermez.',
      'Özel iletişimlere moderasyon veya hukuki inceleme amacıyla erişim; bir rapora cevap verme, kullanıcıları koruma, kötüye kullanım veya dolandırıcılığı araştırma, hukuka uyma ya da hukuki talepleri oluşturma veya savunma gibi işlemenin makul ölçüde gerekli ve hukuka uygun olduğu durumlarla sınırlıdır.',
    ],
  },
  {
    title: 'Uluslararası veri aktarımları',
    body: [
      'TycoonX ve bazı hizmet sağlayıcıları verileri ikamet ettiğiniz ülkenin dışında işleyebilir.',
      'GDPR veya benzer aktarım kısıtlamaları uygulandığında, gerektiği ölçüde yeterlilik kararı, Standart Sözleşme Maddeleri veya hukuken tanınan başka bir uygun aktarım mekanizması kullanırız. Uluslararası aktarım yalnızca “TycoonX’i kullanmak rızadır” yaklaşımına dayanmaz. Bu durum yukarıda açıklanan yapay zekâ ve reklam sağlayıcılarını da kapsar; bu sağlayıcılar verileri Amerika Birleşik Devletleri’nde işleyebilir. Bu aktarımlarda, sağlayıcı AB-ABD Veri Gizliliği Çerçevesi (EU-U.S. Data Privacy Framework) kapsamında sertifikalıysa bu çerçeveye, aksi halde Standart Sözleşme Maddeleri’ne dayanırız.',
      'Geçerli hukuk size kullanılan aktarım güvenceleri hakkında bilgi isteme hakkı veriyorsa TycoonX Destek ile iletişime geçerek, hukuka uygun karartmalar ve üçüncü taraf gizliliği saklı kalmak üzere, daha fazla bilgi veya mevcut güvencelerin bir kopyasını talep edebilirsiniz.',
    ],
  },
  {
    title: 'Veri saklama süreleri',
    body: [
      'Kişisel verileri yalnızca toplandıkları amaç için makul ölçüde gerekli olduğu süre boyunca ve hukukun zorunlu tuttuğu veya izin verdiği ek süreler boyunca saklarız.',
      'Aktif hesap ve oyun verileri hesap aktif kaldığı sürece ve Hizmeti sunmak için gerektiği müddetçe; destek kayıtları takip, ihtilaf, kötüye kullanım veya hukuki talepler için makul bir süre; satın alma, iade, hak, geri yükleme, işlem, muhasebe ve vergi kayıtları ise yasal, sözleşmesel, dolandırıcılık önleme veya ihtilaf amaçlı süreler boyunca saklanabilir.',
      'Güvenlik, dolandırıcılık önleme, açık istismarı, moderasyon ve denetim kayıtları Hizmeti korumak, tekrar eden kötüye kullanımı tespit etmek, olayları incelemek veya talepleri savunmak için makul bir süre saklanabilir.',
      'Özel iletişimler yalnızca bir kez moderasyon için incelendi diye süresiz saklanmaz. Daha uzun saklama için aktif ihtilaf, güvenlik incelemesi, hukuki talep veya yasal yükümlülük gibi ayrı ve geçerli bir gerekçe bulunmalıdır.',
      'Yedekler sınırlı yedekleme yaşam döngüsü boyunca silinmeden veya üzerine yazılmadan önce kalabilir. Bir kişiyi artık belirlemeyen anonimleştirilmiş veya gerçekten toplulaştırılmış veriler daha uzun tutulabilir. Yapay zekâ sağlayıcıları, hukuk daha uzun süre gerektirmedikçe, istek verilerini yalnızca kurumsal API şartlarının izin verdiği sınırlı süre, genellikle kötüye kullanım izleme amacıyla saklar.',
      'Hesap silindiğinde artık gerekli olmayan kişisel verileri, yasal saklama yükümlülükleri, geçerli hakların geri yüklenmesi için gereken asgari kanıtlar ve teknik yedekleme döngüleri saklı kalmak üzere siler veya anonimleştiririz.',
    ],
  },
  {
    title: 'Gizlilik haklarınız',
    body: [
      'Geçerli hukuka göre hakkınızda tuttuğumuz kişisel verilere erişme, yanlış verileri düzeltme, silme talep etme, belirli işlemleri kısıtlama, meşru menfaate dayalı işleme itiraz etme, belirli verileri taşınabilir biçimde alma, rızaya dayalı işlemlerde rızayı geri çekme ve yetkili veri koruma makamına şikâyette bulunma haklarına sahip olabilirsiniz.',
      'Hesap silme seçeneği TycoonX içinde mevcutsa buradan talepte bulunabilir veya TycoonX Destek ile iletişime geçebilirsiniz. Talebi yerine getirmeden önce kimliğinizi doğrulamamız gerekebilir.',
      'Yasal, vergi, muhasebe, sözleşmenin ifası, dolandırıcılık önleme, güvenlik, ihtilaf çözümü, hak geri yükleme veya hukuki talepler için gerekli ya da izin verilen belirli kayıtlar silme talebinden sonra da tutulabilir.',
    ],
  },
  {
    title: 'Hesap silme ve ücretli haklar',
    body: [
      'TycoonX hesabınızı silmek, ödeme iadesi istemekten ayrı bir işlemdir.',
      'Hesap silme; hesaba bağlı oyun ilerlemesini, Elmasları, tüketilmiş değeri, envanteri, sosyal verileri ve diğer profil durumunu kalıcı olarak kaldırabilir. Hesabın silinmesi tek başına nakde çevirme veya iade hakkı doğurmaz.',
      'TycoonX hesabının silinmesi Apple, Google, Xsolla veya başka bir ödeme sağlayıcısındaki ayrı ve geçerli işlem kaydını zorunlu olarak silmez ya da geçersiz kılmaz. Geçerli bir Lifetime VIP veya başka bir tüketilmeyen/geri yüklenebilir hak platform kuralları, sağlayıcı kaydı, sözleşme veya zorunlu hukuk uyarınca alıcıyla bağlantılı kalıyorsa CK-Labs bu hakkı doğrulamak ve geri yüklemek için makul ölçüde gerekli asgari işlem ve hak kanıtını saklayabilir.',
      'Daha sonraki geri yükleme sırasında aynı alıcının ilgili platform veya ödeme hesabını kontrol ettiğine dair makul doğrulama istenebilir. Ücretli bir hakkın geri yüklenmesi, zorunlu hukuk aksini gerektirmedikçe silinmiş oyun ilerlemesini, tüketilmiş Elmasları, envanteri, geçmişi veya devredilmiş varlıkları yeniden oluşturmaz.',
      'İade hakları ilgili ödeme sağlayıcısının süreci ve zorunlu hukuk tarafından belirlenmeye devam eder.',
    ],
  },
  {
    title: 'Çocuklar ve yaşa bağlı kontroller',
    body: [
      'TycoonX, kullanıcının bulunduğu yerde bağımsız kullanım için izin verilen asgari yaşın altındaki çocuklara yönelik değildir. Ebeveyn onayının kanunen gerektiği durumlarda gerekli izin olmadan Hizmet kullanılmamalıdır.',
      'CK-Labs; hukuka uymak, yaşa uygun sosyal özellik kısıtlamaları uygulamak, App Store veya Google Play gerekliliklerini karşılamak ya da küçükleri korumak için makul ölçüde gerekli olduğunda sınırlı yaş, yaş aralığı, ebeveyn onayı veya platform yaş kontrolü bilgileri işleyebilir. Oyun erişilebilir kalsa bile belirli yaş grupları için topluluk özellikleri kısıtlanabilir veya devre dışı bırakılabilir.',
      'Doğum tarihinizi girerseniz bunu yaş kurallarını uygulamak için kullanırız: 13 yaşından küçük oyuncular TycoonX’i kullanamaz, 16 yaşından küçük oyuncular için ise kişiselleştirilmiş reklamları ve reklam izleme istemini kapatırız. Yaşınızı diğer oyuncuların görüp göremeyeceğini siz seçersiniz. Topluluk içeriklerinin yapay zekâ ile denetlenmesi, 16 yaşından küçükler dahil tüm oyuncular için topluluğu güvende tutmaya yönelik meşru menfaatlerimize (Yapay Zekâ Hizmetleri bölümü) dayanır; bir küçüğün rızasına bağlı değildir.',
      'Kişisel verilerin bir çocuktan geçerli hukuka aykırı şekilde toplandığını öğrenirsek hesabı kısıtlayabilir ve bilgileri hukukun gerektirdiği şekilde silebiliriz. Bir çocuğun kişisel verileri hukuka aykırı şekilde sağladığını düşünen ebeveyn veya vasiler TycoonX Destek ile iletişime geçmelidir.',
    ],
  },
  {
    title: 'Güvenlik',
    body: [
      'TycoonX verilerini korumak için erişim ve kimlik doğrulama kontrolleri, uygun yerlerde şifreli ağ iletişimi, izleme, hız sınırlama, satın alma doğrulaması, denetim kayıtları, yedeklemeler ve Hizmete uygun diğer teknik ve organizasyonel önlemler kullanırız.',
      'Hiçbir çevrim içi hizmet mutlak güvenlik garanti edemez. Hesabınızın ele geçirildiğini düşünüyorsanız veya bir güvenlik açığı keşfederseniz gecikmeden TycoonX Destek ile iletişime geçin.',
      'Kendi hesap bilgileriniz ve cihazlarınızın güvenliğini korumak sizin sorumluluğunuzdadır. Bu durum CK-Labs’ın geçerli hukuk uyarınca alması gereken güvenlik önlemlerine ilişkin yükümlülüklerini azaltmaz.',
    ],
  },
  {
    title: 'Otomatik güvenlik ve moderasyon',
    body: [
      'TycoonX; şüpheli faaliyet, spam, dolandırıcılık, kötüye kullanım içeren içerik, açık istismarı örüntüleri, geçersiz satın alımlar veya kullanıcıları ya da Hizmeti tehdit edebilecek başka davranışları belirlemek için otomatik kurallar, sinyaller veya sistemler kullanabilir.',
      'Otomatik sinyaller inceleme, geçici kısıtlama, moderasyon veya soruşturmayı tetikleyebilir. Topluluk içerikleri ayrıca Yapay Zekâ Hizmetleri bölümünde açıklandığı şekilde yapay zekâ moderasyonuyla da kontrol edilir.',
      'Geçerli hukuk yalnızca otomatik işlemeye dayanan ve hukuki veya benzer ölçüde önemli sonuç doğuran kararları sınırlandırıyorsa CK-Labs, hukukun gerektirdiği yerlerde insan müdahalesi veya incelemesi dahil gerekli güvenceleri uygular.',
      'Otomatik bir kural hesabınızı kısıtlar veya yasaklarsa, örneğin birden fazla hesap şüphesi nedeniyle, kararın bir kişi tarafından incelenmesi, kendi açıklamanızı yapmak ve karara itiraz etmek için TycoonX Destek ile iletişime geçebilirsiniz.',
    ],
  },
  {
    title: 'Üçüncü taraf bağlantılar ve hizmetler',
    body: [
      'TycoonX üçüncü taraf hizmetlerine bağlantı verebilir veya onlarla birlikte çalışabilir. Bu üçüncü taraflar bilgileri kendi gizlilik politikalarına göre işleyebilir. Geçerli hukuk CK-Labs’ı sorumlu kılmadıkça CK-Labs bağımsız üçüncü taraf gizlilik uygulamalarından sorumlu değildir.',
    ],
  },
  {
    title: 'Bu Politikadaki değişiklikler',
    body: [
      'TycoonX, veri uygulamaları, hizmet sağlayıcılar, güvenlik önlemleri, topluluk özellikleri veya yasal gereklilikler değiştiğinde bu Politikayı güncelleyebiliriz.',
      '“Son güncelleme” tarihini değiştirir ve geçerli hukuk ek bildirim gerektiriyorsa bunu sağlarız. Bir değişiklik için rıza gerekiyorsa, yalnızca Hizmeti kullanmaya devam etmenizi rıza saymak yerine rızanızı ayrıca isteriz.',
    ],
  },
  profileVisibilitySections.tr,
];

export default function TycoonXTurkishPrivacyPolicy() {
  return (
    <main className="min-h-screen bg-[#0a0a0a] text-white" lang="tr">
      <div className="border-b border-white/5 px-4 py-16">
        <div className="max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-indigo-500/10 border border-indigo-500/20 rounded-full px-3 py-1 mb-6">
            <div className="w-1.5 h-1.5 rounded-full bg-indigo-400" />
            <span className="text-indigo-400 text-xs font-medium tracking-wide">TycoonX · CK-Labs · Türkçe</span>
          </div>
          <h1 className="text-4xl font-bold text-white mb-3 tracking-tight">Gizlilik Politikası</h1>
          <p className="text-zinc-500 text-sm">Son güncelleme: 2 Aralık 2026</p>
          <p className="text-zinc-400 text-sm leading-relaxed mt-6">
            Bu Gizlilik Politikası, TycoonX’in işletmecisi CK-Labs’ın TycoonX mobil ve web uygulamalarını, internet sitelerini, destek hizmetlerini, topluluk özelliklerini ve bağlantılı çevrim içi hizmetleri kullandığınızda kişisel verilerinizi nasıl işlediğini açıklar. Hukuken rıza gereken işlemlerde rızanız ayrıca istenir; TycoonX’i kullanmanız tek başına böyle bir rıza sayılmaz.
          </p>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 py-12 space-y-2">
        {sections.map((section, i) => (
          <section key={section.title} className="rounded-xl p-6 hover:bg-white/[0.03] transition">
            <div className="flex gap-4">
              <span className="text-xs text-zinc-600 font-mono mt-1 w-6 shrink-0">{String(i + 1).padStart(2, '0')}</span>
              <div>
                <h2 className="text-white font-semibold mb-3">{section.title}</h2>
                <div className="space-y-3 text-zinc-400 text-sm leading-relaxed">
                  {section.body.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                </div>
              </div>
            </div>
          </section>
        ))}

        <section className="rounded-xl border border-white/10 bg-[#111111] p-6 mt-8">
          <h2 className="text-white font-semibold mb-3">Veri sorumlusu ve iletişim</h2>
          <p className="text-zinc-400 text-sm leading-relaxed mb-4">Bu Politikada açıklanan TycoonX veri işleme faaliyetleri bakımından veri sorumlusu CK-Labs’tır. Gizlilik talepleri, hesap silme, güvenlik bildirimleri, satın alma ile ilgili gizlilik soruları, moderasyon verileri veya diğer veri koruma konuları için TycoonX Destek’i kullanabilir veya bize e-posta gönderebilirsiniz.</p>
          <div className="flex flex-wrap gap-3">
            <a href="/tyconx-support" className="inline-flex bg-indigo-600 hover:bg-indigo-500 transition text-white text-sm font-medium px-4 py-2 rounded-lg">TycoonX Destek</a>
            <a href="mailto:cevikdev@gmail.com" className="inline-flex border border-white/10 hover:bg-white/5 transition text-zinc-300 text-sm font-medium px-4 py-2 rounded-lg">cevikdev@gmail.com</a>
            <a href="/tycoonx-legal/tr/terms" className="inline-flex border border-white/10 hover:bg-white/5 transition text-zinc-300 text-sm font-medium px-4 py-2 rounded-lg">Hizmet Koşulları</a>
            <a href="/tycoonx-community-standards" className="inline-flex border border-white/10 hover:bg-white/5 transition text-zinc-300 text-sm font-medium px-4 py-2 rounded-lg">Topluluk Standartları</a>
          </div>
          <p className="text-zinc-600 text-xs leading-relaxed mt-4">Kanunen gerekli ek işletmeci kimliği ve adres bilgileri, TycoonX için geçerli yasal bildirim veya künyede ayrıca sunulmalıdır.</p>
        </section>
      </div>
    </main>
  );
}
