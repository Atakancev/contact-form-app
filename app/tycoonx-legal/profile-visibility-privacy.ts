import type { LegalLocale } from "./legal-locales";

type PrivacySection = { title: string; body: string[] };

const copy = {
  en: {
    title: "What other players can see",
    body: [
      "When other players open your TycoonX profile, they can see information such as your display name, avatar, level, VIP status, in-game money, net worth, Diamond balance, and how recently you logged in. These details help players recognize accounts and see each other’s progress and status in the game.",
      "A Diamond balance shows how many Diamonds are in the account. Other players do not see which Diamonds were earned or purchased, your purchase history, or your payment details on your profile.",
      "You can hide your in-game money, net worth, Diamond balance, last online time and local time from other players under Profile → What other players can see. Hidden details stay visible to you and to TycoonX staff where needed for support, moderation and security. These settings control what the TycoonX app shows to other players; older app versions may still show these details until they are updated.",
    ],
  },
  ru: {
    title: "Что видят другие игроки",
    body: [
      "Открыв ваш профиль в TycoonX, другие игроки могут увидеть, например, ваше отображаемое имя, аватар, уровень, VIP-статус, сумму игровых денег, чистую стоимость игровых активов, баланс алмазов и сведения о том, как давно вы входили в игру. Эти сведения помогают игрокам узнавать друг друга и видеть игровой прогресс и статус.",
      "Баланс алмазов показывает их количество на аккаунте. В профиле другие игроки не видят, какие алмазы были получены в игре или куплены, а также вашу историю покупок и платёжные данные.",
      "Вы можете скрыть от других игроков свои игровые деньги, чистую стоимость игровых активов, баланс алмазов, время последнего входа в сеть и местное время в разделе «Профиль → Что видят другие игроки». Скрытые сведения по-прежнему видны вам, а также сотрудникам TycoonX, когда это необходимо для поддержки, модерации и обеспечения безопасности. Эти настройки определяют, что приложение TycoonX показывает другим игрокам; старые версии приложения могут показывать эти сведения, пока не будут обновлены.",
    ],
  },
  de: {
    title: "Was andere Spieler sehen können",
    body: [
      "Wenn andere Spieler dein TycoonX-Profil öffnen, können sie unter anderem deinen Anzeigenamen, dein Profilbild, dein Level, deinen VIP-Status, dein Spielgeld, dein Nettovermögen im Spiel und deinen Diamond-Kontostand sehen. Sie können außerdem sehen, wie lange deine letzte Anmeldung zurückliegt. Anhand dieser Angaben können Spieler einander erkennen und den Spielfortschritt und Status anderer Spieler sehen.",
      "Der Diamond-Kontostand zeigt, wie viele Diamonds sich auf deinem Konto befinden. In deinem Profil sehen andere Spieler weder, welche Diamonds du erspielt oder gekauft hast, noch deinen Kaufverlauf oder deine Zahlungsdaten.",
      "Unter Profil → Was andere Spieler sehen kannst du dein Spielgeld, dein Nettovermögen, deinen Diamond-Kontostand, deine letzte Online-Zeit und deine Ortszeit vor anderen Spielern verbergen. Verborgene Angaben bleiben für dich sichtbar und, soweit für Support, Moderation und Sicherheit erforderlich, auch für TycoonX-Mitarbeiter. Diese Einstellungen legen fest, was die TycoonX-App anderen Spielern anzeigt; ältere App-Versionen können diese Angaben weiterhin anzeigen, bis sie aktualisiert werden.",
    ],
  },
  tr: {
    title: "Diğer oyuncular neleri görebilir?",
    body: [
      "Diğer oyuncular TycoonX profilini açtığında görünen adın, avatarın, seviyen, VIP durumun, oyun paran, oyun içi net varlığın, elmas bakiyen ve en son ne zaman giriş yaptığın gibi bilgileri görebilir. Bu bilgiler oyuncuların birbirini tanımasına ve oyun içindeki ilerlemeyi ve durumu görmesine yardımcı olur.",
      "Elmas bakiyesi hesabındaki elmas sayısını gösterir. Diğer oyuncular profilinde hangi elmasları kazandığını veya satın aldığını, satın alma geçmişini ya da ödeme bilgilerini göremez.",
      "Oyun paranı, net varlığını, elmas bakiyeni, son çevrimiçi zamanını ve yerel saatini Profil → Diğer oyuncular neleri görebilir bölümünden diğer oyunculardan gizleyebilirsin. Gizlenen bilgiler sana ve destek, moderasyon ve güvenlik için gerektiğinde TycoonX ekibine görünmeye devam eder. Bu ayarlar TycoonX uygulamasının diğer oyunculara neleri gösterdiğini belirler; eski uygulama sürümleri güncellenene kadar bu bilgileri göstermeye devam edebilir.",
    ],
  },
  es: {
    title: "Qué pueden ver otros jugadores",
    body: [
      "Cuando otros jugadores abren tu perfil de TycoonX, pueden ver datos como tu nombre visible, avatar, nivel, estado VIP, dinero del juego, patrimonio neto del juego, saldo de diamantes y cuándo iniciaste sesión por última vez. Estos datos permiten a los jugadores reconocerse y consultar su progreso y estado dentro del juego.",
      "El saldo de diamantes indica cuántos diamantes hay en tu cuenta. En tu perfil, otros jugadores no ven qué diamantes ganaste o compraste, ni tu historial de compras ni tus datos de pago.",
      "Puedes ocultar a otros jugadores tu dinero del juego, patrimonio neto, saldo de diamantes, última conexión y hora local en Perfil → Qué pueden ver otros jugadores. Los datos ocultos siguen siendo visibles para ti y para el personal de TycoonX cuando sea necesario para soporte, moderación y seguridad. Estos ajustes controlan lo que la app de TycoonX muestra a otros jugadores; las versiones anteriores de la app pueden seguir mostrando estos datos hasta que se actualicen.",
    ],
  },
  fr: {
    title: "Ce que les autres joueurs peuvent voir",
    body: [
      "Lorsque d’autres joueurs ouvrent votre profil TycoonX, ils peuvent voir notamment votre nom affiché, votre avatar, votre niveau, votre statut VIP, votre argent et votre patrimoine net en jeu, votre solde de diamants et le temps écoulé depuis votre dernière connexion. Ces informations permettent aux joueurs de se reconnaître et de voir leur progression et leur statut dans le jeu.",
      "Le solde de diamants indique combien de diamants se trouvent sur votre compte. Votre profil ne montre pas aux autres joueurs quels diamants ont été gagnés ou achetés, ni votre historique d’achats ou vos informations de paiement.",
      "Vous pouvez masquer aux autres joueurs votre argent en jeu, votre patrimoine net, votre solde de diamants, votre dernière connexion et votre heure locale dans Profil → Ce que les autres joueurs voient. Les informations masquées restent visibles pour vous et pour l’équipe TycoonX lorsque cela est nécessaire pour l’assistance, la modération et la sécurité. Ces paramètres déterminent ce que l’application TycoonX affiche aux autres joueurs ; les anciennes versions de l’application peuvent continuer à afficher ces informations jusqu’à leur mise à jour.",
    ],
  },
  it: {
    title: "Cosa possono vedere gli altri giocatori",
    body: [
      "Chi apre il tuo profilo TycoonX può vedere dati come il nome visualizzato, l’avatar, il livello, lo stato VIP, il denaro e il patrimonio netto di gioco, il saldo dei diamanti e quanto tempo è trascorso dall’ultimo accesso. Questi dati aiutano i giocatori a riconoscersi e a vedere i progressi e lo stato degli altri nel gioco.",
      "Il saldo mostra quanti diamanti hai sul tuo account. Gli altri giocatori non vedono dal profilo quali diamanti hai guadagnato o acquistato, né la cronologia degli acquisti o i dati di pagamento.",
      "Puoi nascondere agli altri giocatori il denaro di gioco, il patrimonio netto, il saldo dei diamanti, l’ultimo accesso e l’ora locale da Profilo → Cosa vedono gli altri giocatori. I dati nascosti restano visibili a te e allo staff di TycoonX quando necessario per assistenza, moderazione e sicurezza. Queste impostazioni determinano ciò che l’app TycoonX mostra agli altri giocatori; le versioni precedenti dell’app potrebbero continuare a mostrare questi dati finché non vengono aggiornate.",
    ],
  },
  pt: {
    title: "O que os outros jogadores podem ver",
    body: [
      "Ao abrir o teu perfil TycoonX, outros jogadores podem ver dados como o teu nome de exibição, avatar, nível, estatuto VIP, dinheiro e património líquido no jogo, saldo de diamantes e há quanto tempo iniciaste sessão. Estes dados permitem aos jogadores reconhecerem-se e verem o progresso e o estatuto de outros jogadores no jogo.",
      "O saldo mostra quantos diamantes tens na tua conta. No teu perfil, os outros jogadores não veem quais os diamantes que ganhaste ou compraste, nem o teu histórico de compras ou dados de pagamento.",
      "Podes ocultar dos outros jogadores o teu dinheiro no jogo, património líquido, saldo de diamantes, última vez online e hora local em Perfil → O que os outros jogadores veem. Os dados ocultos continuam visíveis para ti e para a equipa da TycoonX quando necessário para suporte, moderação e segurança. Estas definições controlam o que a app TycoonX mostra aos outros jogadores; versões mais antigas da app podem continuar a mostrar estes dados até serem atualizadas.",
    ],
  },
  pt_BR: {
    title: "O que outros jogadores podem ver",
    body: [
      "Ao abrir seu perfil no TycoonX, outros jogadores podem ver dados como seu nome de exibição, avatar, nível, status VIP, dinheiro e patrimônio líquido no jogo, saldo de diamantes e há quanto tempo você entrou no jogo. Esses dados ajudam os jogadores a se reconhecer e a acompanhar o progresso e o status de outros jogadores.",
      "O saldo mostra quantos diamantes estão na sua conta. Pelo perfil, outros jogadores não veem quais diamantes você ganhou ou comprou, nem seu histórico de compras ou dados de pagamento.",
      "Você pode ocultar de outros jogadores seu dinheiro no jogo, patrimônio líquido, saldo de diamantes, último acesso e horário local em Perfil → O que outros jogadores veem. Os dados ocultos continuam visíveis para você e para a equipe do TycoonX quando necessário para suporte, moderação e segurança. Essas configurações controlam o que o app TycoonX mostra a outros jogadores; versões mais antigas do app podem continuar mostrando esses dados até serem atualizadas.",
    ],
  },
  ja: {
    title: "他のプレイヤーに表示される情報",
    body: [
      "他のプレイヤーがあなたのTycoonXプロフィールを開くと、表示名、アバター、レベル、VIPステータス、ゲーム内マネー、ゲーム内の純資産、ダイヤモンド残高、最後のログインからの経過時間などが表示されます。これらの情報は、プレイヤー同士が互いを識別し、ゲーム内での進行状況やステータスを確認するために役立ちます。",
      "ダイヤモンド残高は、アカウントにあるダイヤモンドの数です。プロフィールでは、どのダイヤモンドをゲーム内で獲得したか、どれを購入したか、購入履歴や支払い情報は他のプレイヤーに表示されません。",
      "ゲーム内マネー、純資産、ダイヤモンド残高、最終オンライン時刻、現地時刻は、「プロフィール → ほかのプレイヤーに見える情報」から他のプレイヤーに非表示にできます。非表示にした情報はあなた自身には引き続き表示され、サポート、モデレーション、セキュリティのために必要な場合はTycoonXのスタッフも確認できます。これらの設定は、TycoonXアプリが他のプレイヤーに表示する内容を管理するものです。古いバージョンのアプリでは、アップデートされるまでこれらの情報が表示される場合があります。",
    ],
  },
  ko: {
    title: "다른 플레이어에게 표시되는 정보",
    body: [
      "다른 플레이어가 TycoonX 프로필을 열면 표시 이름, 아바타, 레벨, VIP 상태, 게임 내 자금과 순자산, 다이아몬드 잔액, 마지막 로그인 후 경과 시간 등의 정보를 볼 수 있습니다. 이 정보는 플레이어가 서로를 알아보고 게임 진행 상황과 상태를 확인하는 데 도움이 됩니다.",
      "다이아몬드 잔액은 계정에 보유한 다이아몬드 개수를 나타냅니다. 프로필에서 다른 플레이어는 어떤 다이아몬드를 획득했거나 구매했는지, 구매 내역이나 결제 정보를 볼 수 없습니다.",
      "게임 내 자금, 순자산, 다이아몬드 잔액, 마지막 접속 시간, 현지 시간은 ‘프로필 → 다른 플레이어에게 보이는 정보’에서 다른 플레이어에게 숨길 수 있습니다. 숨긴 정보는 본인에게는 계속 표시되며, 지원, 운영 관리 및 보안에 필요한 경우 TycoonX 직원도 확인할 수 있습니다. 이 설정은 TycoonX 앱이 다른 플레이어에게 표시하는 내용을 제어합니다. 이전 버전의 앱에서는 업데이트되기 전까지 이 정보가 계속 표시될 수 있습니다.",
    ],
  },
  zh: {
    title: "其他玩家可以看到哪些信息",
    body: [
      "其他玩家打开您的 TycoonX 个人资料时，可以看到显示名称、头像、等级、VIP 状态、游戏内资金、游戏内净资产、钻石余额以及距上次登录的时间等信息。这些信息帮助玩家识别彼此并了解彼此在游戏中的进度和状态。",
      "钻石余额显示账户中持有的钻石数量。其他玩家无法在您的个人资料中看到哪些钻石是通过游戏获得或购买的，也无法看到您的购买记录或付款信息。",
      "您可以在“个人资料 → 其他玩家能看到什么”中，对其他玩家隐藏您的游戏内资金、净资产、钻石余额、最后在线时间和当地时间。隐藏的信息对您本人仍然可见，并会在支持、审核和安全需要时对 TycoonX 工作人员可见。这些设置控制 TycoonX 应用向其他玩家显示的内容；旧版应用在更新之前可能仍会显示这些信息。",
    ],
  },
  zh_Hant: {
    title: "其他玩家可以看到哪些資訊",
    body: [
      "其他玩家開啟您的 TycoonX 個人檔案時，可以看到顯示名稱、頭像、等級、VIP 狀態、遊戲內資金、遊戲內淨資產、鑽石餘額，以及距離上次登入的時間等資訊。這些資訊有助於玩家辨識彼此並了解彼此在遊戲中的進度和狀態。",
      "鑽石餘額顯示帳號持有的鑽石數量。其他玩家無法透過您的個人檔案查看哪些鑽石是透過遊戲取得或購買的，也無法看到您的購買紀錄或付款資訊。",
      "您可以在「個人檔案 → 其他玩家能看到什麼」中，對其他玩家隱藏您的遊戲內資金、淨資產、鑽石餘額、最後上線時間和當地時間。隱藏的資訊對您本人仍然可見，並會在客服支援、審核和安全需要時對 TycoonX 工作人員可見。這些設定控制 TycoonX 應用程式向其他玩家顯示的內容；舊版應用程式在更新之前可能仍會顯示這些資訊。",
    ],
  },
  ar: {
    title: "ما يمكن للاعبين الآخرين رؤيته",
    body: [
      "عندما يفتح لاعبون آخرون ملفك الشخصي في TycoonX، يمكنهم رؤية معلومات مثل اسم العرض والصورة الرمزية والمستوى وحالة VIP والأموال وصافي الثروة داخل اللعبة ورصيد الألماس والوقت المنقضي منذ آخر تسجيل دخول. تساعد هذه المعلومات اللاعبين على التعرف على بعضهم ومعرفة تقدمهم وحالتهم في اللعبة.",
      "يوضح رصيد الألماس عدد الألماسات الموجودة في حسابك. لا يظهر للاعبين الآخرين في ملفك الشخصي ما إذا كنت قد ربحت ألماسات بعينها أو اشتريتها، ولا يظهر لهم سجل مشترياتك أو بيانات الدفع.",
      "يمكنك إخفاء أموالك داخل اللعبة وصافي ثروتك ورصيد الألماس وآخر ظهور لك على الإنترنت ووقتك المحلي عن اللاعبين الآخرين من الملف الشخصي ← ما يراه اللاعبون الآخرون. تظل المعلومات المخفية مرئية لك ولفريق TycoonX عند الحاجة لأغراض الدعم والإشراف والأمان. تتحكم هذه الإعدادات فيما يعرضه تطبيق TycoonX للاعبين الآخرين، وقد تستمر الإصدارات الأقدم من التطبيق في عرض هذه المعلومات إلى أن يتم تحديثها.",
    ],
  },
  nl: {
    title: "Wat andere spelers kunnen zien",
    body: [
      "Als andere spelers je TycoonX-profiel openen, kunnen ze onder meer je weergavenaam, avatar, level, VIP-status, spelgeld, nettovermogen in de game, diamantsaldo en hoe lang geleden je voor het laatst inlogde zien. Zo kunnen spelers elkaar herkennen en elkaars voortgang en status in de game zien.",
      "Je diamantsaldo geeft aan hoeveel diamanten er op je account staan. Andere spelers zien op je profiel niet welke diamanten je hebt verdiend of gekocht, en krijgen ook je aankoopgeschiedenis of betaalgegevens niet te zien.",
      "Onder Profiel → Wat andere spelers zien kun je je spelgeld, nettovermogen, diamantsaldo, laatst-online-tijd en lokale tijd verbergen voor andere spelers. Verborgen gegevens blijven zichtbaar voor jou en, waar nodig voor support, moderatie en beveiliging, voor medewerkers van TycoonX. Deze instellingen bepalen wat de TycoonX-app aan andere spelers laat zien; oudere versies van de app kunnen deze gegevens nog tonen totdat ze zijn bijgewerkt.",
    ],
  },
  sv: {
    title: "Vad andra spelare kan se",
    body: [
      "När andra spelare öppnar din TycoonX-profil kan de se uppgifter som ditt visningsnamn, din avatar, nivå, VIP-status, dina spelpengar, din nettoförmögenhet i spelet, ditt diamantsaldo och hur länge sedan du senast loggade in. Uppgifterna hjälper spelare att känna igen varandra och se varandras framsteg och status i spelet.",
      "Diamantsaldot visar hur många diamanter som finns på ditt konto. Andra spelare kan inte se vilka diamanter du har tjänat eller köpt, din köphistorik eller dina betalningsuppgifter på din profil.",
      "Under Profil → Vad andra spelare ser kan du dölja dina spelpengar, din nettoförmögenhet, ditt diamantsaldo, när du senast var online och din lokala tid för andra spelare. Dolda uppgifter är fortfarande synliga för dig och, när det behövs för support, moderering och säkerhet, för personal hos TycoonX. Inställningarna styr vad TycoonX-appen visar för andra spelare; äldre versioner av appen kan fortsätta visa uppgifterna tills de har uppdaterats.",
    ],
  },
  nb: {
    title: "Hva andre spillere kan se",
    body: [
      "Når andre spillere åpner TycoonX-profilen din, kan de se opplysninger som visningsnavn, avatar, nivå, VIP-status, spillpenger, nettoformue i spillet, diamantsaldo og hvor lenge det er siden du logget inn sist. Opplysningene hjelper spillere med å kjenne igjen hverandre og se hverandres fremgang og status i spillet.",
      "Diamantsaldoen viser hvor mange diamanter du har på kontoen din. Andre spillere ser ikke hvilke diamanter du har tjent eller kjøpt, kjøpshistorikken din eller betalingsopplysningene dine på profilen.",
      "Du kan skjule spillpengene dine, nettoformuen, diamantsaldoen, når du sist var pålogget, og lokal tid for andre spillere under Profil → Hva andre spillere kan se. Skjulte opplysninger er fortsatt synlige for deg og, når det trengs for brukerstøtte, moderering og sikkerhet, for ansatte i TycoonX. Innstillingene styrer hva TycoonX-appen viser til andre spillere; eldre versjoner av appen kan fortsatt vise disse opplysningene til de er oppdatert.",
    ],
  },
  pl: {
    title: "Co widzą inni gracze",
    body: [
      "Po otwarciu Twojego profilu w TycoonX inni gracze mogą zobaczyć między innymi Twoją nazwę wyświetlaną, awatar, poziom, status VIP, środki i majątek netto w grze, saldo diamentów oraz informację o tym, ile czasu minęło od ostatniego logowania. Dane te pomagają graczom rozpoznawać się i sprawdzać postępy oraz status innych graczy.",
      "Saldo diamentów pokazuje ich liczbę na Twoim koncie. Inni gracze nie widzą w profilu, które diamenty zdobyto w grze lub kupiono, ani Twojej historii zakupów czy danych płatniczych.",
      "W sekcji Profil → Co widzą inni gracze możesz ukryć przed innymi graczami swoje środki w grze, majątek netto, saldo diamentów, czas ostatniej aktywności i czas lokalny. Ukryte dane nadal widzisz Ty, a także pracownicy TycoonX, gdy jest to potrzebne do obsługi zgłoszeń, moderacji i zapewnienia bezpieczeństwa. Te ustawienia określają, co aplikacja TycoonX pokazuje innym graczom; starsze wersje aplikacji mogą nadal wyświetlać te dane do czasu ich aktualizacji.",
    ],
  },
  th: {
    title: "ข้อมูลที่ผู้เล่นคนอื่นมองเห็นได้",
    body: [
      "เมื่อผู้เล่นคนอื่นเปิดโปรไฟล์ TycoonX ของคุณ พวกเขาจะเห็นข้อมูลต่าง ๆ เช่น ชื่อที่แสดง อวาตาร์ ระดับ สถานะ VIP เงินและมูลค่าสุทธิในเกม ยอดเพชร และระยะเวลานับจากการเข้าสู่ระบบครั้งล่าสุด ข้อมูลเหล่านี้ช่วยให้ผู้เล่นจำกันได้และดูความคืบหน้ากับสถานะของกันและกันในเกม",
      "ยอดเพชรแสดงจำนวนเพชรในบัญชีของคุณ ผู้เล่นคนอื่นจะไม่เห็นในโปรไฟล์ว่าเพชรใดได้จากการเล่นหรือจากการซื้อ รวมถึงไม่เห็นประวัติการซื้อและข้อมูลการชำระเงินของคุณ",
      "คุณสามารถซ่อนเงินในเกม มูลค่าสุทธิ ยอดเพชร เวลาออนไลน์ล่าสุด และเวลาท้องถิ่นของคุณจากผู้เล่นคนอื่นได้ที่ โปรไฟล์ → สิ่งที่ผู้เล่นอื่นเห็นได้ ข้อมูลที่ซ่อนไว้จะยังคงแสดงให้คุณเห็น และให้ทีมงาน TycoonX เห็นเมื่อจำเป็นต่อการให้ความช่วยเหลือ การดูแลชุมชน และความปลอดภัย การตั้งค่าเหล่านี้ควบคุมสิ่งที่แอป TycoonX แสดงต่อผู้เล่นคนอื่น แอปเวอร์ชันเก่าอาจยังคงแสดงข้อมูลเหล่านี้จนกว่าจะได้รับการอัปเดต",
    ],
  },
  vi: {
    title: "Thông tin người chơi khác có thể thấy",
    body: [
      "Khi mở hồ sơ TycoonX của bạn, người chơi khác có thể thấy những thông tin như tên hiển thị, ảnh đại diện, cấp độ, trạng thái VIP, tiền và giá trị tài sản ròng trong trò chơi, số dư kim cương và thời gian kể từ lần đăng nhập gần nhất. Những thông tin này giúp người chơi nhận ra nhau và xem tiến độ cũng như trạng thái của nhau trong trò chơi.",
      "Số dư kim cương cho biết số kim cương có trong tài khoản. Người chơi khác không thể xem trên hồ sơ kim cương nào bạn kiếm được hoặc mua, lịch sử mua hàng hay thông tin thanh toán của bạn.",
      "Bạn có thể ẩn tiền trong trò chơi, giá trị tài sản ròng, số dư kim cương, thời gian trực tuyến gần nhất và giờ địa phương của mình với người chơi khác tại Hồ sơ → Người chơi khác thấy được gì. Thông tin đã ẩn vẫn hiển thị với bạn và với nhân viên TycoonX khi cần thiết cho việc hỗ trợ, kiểm duyệt và bảo mật. Các cài đặt này kiểm soát những gì ứng dụng TycoonX hiển thị cho người chơi khác; các phiên bản ứng dụng cũ có thể vẫn hiển thị những thông tin này cho đến khi được cập nhật.",
    ],
  },
  uk: {
    title: "Що бачать інші гравці",
    body: [
      "Відкривши ваш профіль у TycoonX, інші гравці можуть побачити, зокрема, ваше відображуване ім’я, аватар, рівень, VIP-статус, ігрові гроші, чисту вартість ігрових активів, баланс діамантів і відомості про те, як давно ви входили в гру. Ця інформація допомагає гравцям упізнавати одне одного та бачити ігровий прогрес і статус.",
      "Баланс діамантів показує їхню кількість на вашому акаунті. Інші гравці не бачать у вашому профілі, які діаманти ви заробили чи купили, а також вашої історії покупок або платіжних даних.",
      "Ви можете приховати від інших гравців свої ігрові гроші, чисту вартість ігрових активів, баланс діамантів, час останнього перебування в мережі та місцевий час у розділі «Профіль → Що бачать інші гравці». Приховані відомості й надалі бачите ви, а також працівники TycoonX, коли це потрібно для підтримки, модерації та безпеки. Ці налаштування визначають, що застосунок TycoonX показує іншим гравцям; старіші версії застосунку можуть і далі показувати ці відомості, доки їх не буде оновлено.",
    ],
  },
  hi: {
    title: "दूसरे खिलाड़ी क्या देख सकते हैं",
    body: [
      "जब दूसरे खिलाड़ी आपकी TycoonX प्रोफ़ाइल खोलते हैं, तो वे आपका प्रदर्शित नाम, अवतार, स्तर, VIP स्थिति, खेल के पैसे और कुल शुद्ध संपत्ति, हीरों का बैलेंस और पिछली बार लॉग इन किए हुए कितना समय बीता है जैसी जानकारी देख सकते हैं। इससे खिलाड़ियों को एक-दूसरे को पहचानने और खेल में उनकी प्रगति और स्थिति देखने में मदद मिलती है।",
      "हीरों का बैलेंस बताता है कि आपके खाते में कितने हीरे हैं। दूसरे खिलाड़ियों को आपकी प्रोफ़ाइल पर यह नहीं दिखता कि आपने कौन-से हीरे कमाए या खरीदे, और न ही आपका खरीदारी इतिहास या भुगतान विवरण दिखता है।",
      "आप प्रोफ़ाइल → दूसरे खिलाड़ी क्या देख सकते हैं में जाकर अपने खेल के पैसे, कुल शुद्ध संपत्ति, हीरों का बैलेंस, पिछली बार ऑनलाइन होने का समय और स्थानीय समय दूसरे खिलाड़ियों से छिपा सकते हैं। छिपी हुई जानकारी आपको दिखती रहती है, और सहायता, मॉडरेशन और सुरक्षा के लिए ज़रूरत पड़ने पर TycoonX स्टाफ़ को भी दिखती है। ये सेटिंग्स तय करती हैं कि TycoonX ऐप दूसरे खिलाड़ियों को क्या दिखाता है; ऐप के पुराने संस्करण अपडेट होने तक यह जानकारी दिखाते रह सकते हैं।",
    ],
  },
  id: {
    title: "Yang dapat dilihat pemain lain",
    body: [
      "Saat pemain lain membuka profil TycoonX Anda, mereka dapat melihat informasi seperti nama tampilan, avatar, level, status VIP, uang dan kekayaan bersih dalam gim, saldo berlian, dan berapa lama sejak terakhir kali Anda masuk. Informasi ini membantu pemain saling mengenali serta melihat kemajuan dan status satu sama lain dalam gim.",
      "Saldo berlian menunjukkan jumlah berlian di akun Anda. Pemain lain tidak dapat melihat di profil Anda berlian mana yang diperoleh atau dibeli, riwayat pembelian, atau informasi pembayaran Anda.",
      "Anda dapat menyembunyikan uang dalam gim, kekayaan bersih, saldo berlian, waktu terakhir online, dan waktu lokal Anda dari pemain lain di Profil → Yang bisa dilihat pemain lain. Informasi yang disembunyikan tetap terlihat oleh Anda dan oleh staf TycoonX bila diperlukan untuk dukungan, moderasi, dan keamanan. Pengaturan ini mengontrol apa yang ditampilkan aplikasi TycoonX kepada pemain lain; versi aplikasi yang lebih lama mungkin masih menampilkan informasi ini sampai diperbarui.",
    ],
  },
} satisfies Partial<Record<LegalLocale | "en", PrivacySection>>;

export const profileVisibilitySections: Record<LegalLocale | "en", PrivacySection> = {
  ...copy,
  es_MX: copy.es,
  fr_CA: copy.fr,
  zh_Hans: copy.zh,
};
