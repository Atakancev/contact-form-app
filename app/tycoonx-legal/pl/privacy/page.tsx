import { legalMetadata } from '../../legal-metadata';
import { profileVisibilitySections } from "../../profile-visibility-privacy";

export const metadata = legalMetadata('pl', "Polityka prywatności", 'privacy');

const sections = [
  {
    title: "Informacje, które przetwarzamy",
    body: [
      "Dane konta i profilu, takie jak obsługiwane identyfikatory logowania, adres e-mail, nazwa wyświetlana, avatar, język, strefa czasowa, data urodzenia (jeśli ją podasz), ustawienia i zdarzenia związane z cyklem życia konta.",
      "Dane rozgrywki i gospodarki potrzebne do działania trwałego świata TycoonX, w tym postęp, ekwipunek, waluta wirtualna i saldo Diamonds, spółki, produkcja, aktywność rynkowa, nieruchomości, praca, kontrakty, pożyczki, akcje, transakcje i stan uprawnień VIP.",
      "Dane dotyczące zakupów i uprawnień, takie jak platforma płatnicza, identyfikator produktu, identyfikatory transakcji, podpisane informacje o transakcji lub potwierdzeniu, status zakupu, aktywacji i wygaśnięcia, status zwrotu, cofnięcia lub chargebacku oraz historia dostarczenia, odtworzenia, migracji lub korekty. Co do zasady CK-Labs nie otrzymuje pełnego numeru karty płatniczej od sklepów platformowych ani procesorów płatności.",
      "Dane bezpieczeństwa i przeciwdziałania oszustwom, takie jak zapisy logowania i sesji, adres IP, informacje o urządzeniu lub platformie udostępnione Usłudze, wersja aplikacji, dane diagnostyczne, podejrzane wzorce dostępu, nieważne walidacje zakupów, sygnały exploitów, sygnały przeciwdziałania nadużyciom oraz logi moderacyjne i bezpieczeństwa.",
      "Komunikacja i treści społecznościowe, takie jak publiczne i prywatne czaty, zgłoszenia, treści profilu lub spółki, zgłoszenia do pomocy technicznej, formularze kontaktowe, raporty błędów, odwołania, załączniki, znaczniki czasu, identyfikatory nadawcy i odbiorcy oraz status moderacji.",
      "Dane o użyciu i analityce, takie jak korzystanie z funkcji, sesje, retencja, wydajność, zdarzenia interakcji oraz zagregowane wskaźniki gospodarki i balansu gry.",
    ],
  },
  {
    title: "Źródła danych",
    body: [
      "Otrzymujemy dane bezpośrednio od Ciebie, gdy tworzysz konto lub z niego korzystasz, grasz w TycoonX, kontaktujesz się z TycoonX Support, publikujesz treści społecznościowe albo zmieniasz ustawienia. Otrzymujemy także ograniczone informacje od usług, z których korzystasz w połączeniu z TycoonX, w tym od obsługiwanych dostawców uwierzytelniania oraz Apple, Google, Xsolla lub innego autoryzowanego dostawcy płatności, gdy przekazują informacje o zakupie, uprawnieniu, zwrocie, cofnięciu, oszustwie lub statusie transakcji.",
      "Dostawcy płatności mogą niezależnie przetwarzać dane karty, rachunku bankowego, adresu rozliczeniowego, miejsca opodatkowania lub inne dane płatnicze zgodnie z własnymi informacjami o prywatności. CK-Labs co do zasady otrzymuje dane o transakcji i uprawnieniu niezbędne do dostarczenia oraz rozliczenia zakupów TycoonX, a nie pełne dane instrumentu płatniczego.",
    ],
  },
  {
    title: "Dlaczego przetwarzamy informacje",
    body: [
      "Przetwarzamy informacje, aby tworzyć i zabezpieczać konta, obsługiwać i synchronizować TycoonX, dostarczać i odtwarzać ważne zakupy, zapobiegać wielokrotnemu dostarczeniu i oszustwom, wykrywać cheating lub exploity, badać incydenty, korygować nieważny stan gry, zapewniać pomoc, moderować funkcje społecznościowe, egzekwować Warunki i Standardy społeczności, diagnozować problemy techniczne, ulepszać Usługę, wysyłać komunikaty operacyjne lub prawne oraz wykonywać obowiązki wynikające z prawa. Korzystamy także z usług AI, aby moderować treści społecznościowe, odpowiadać na zgłoszenia do wsparcia, obsługiwać asystenta w grze, tłumaczyć tekst na żądanie i pisać wiadomości w grze, a także wyświetlamy opcjonalne reklamy z nagrodą.",
    ],
  },
  {
    title: "Podstawy prawne",
    body: [
      "Jeżeli ma zastosowanie RODO lub podobne przepisy, opieramy przetwarzanie na podstawie prawnej właściwej dla danego celu: wykonaniu umowy w zakresie rozgrywki, dostępu do konta, realizacji zakupów i pomocy; prawnie uzasadnionych interesach w zakresie bezpieczeństwa, przeciwdziałania oszustwom, integralności gry, diagnostyki, proporcjonalnej moderacji społeczności i ochrony prawnej, o ile interesy te nie są nadrzędne wobec praw użytkownika; obowiązku prawnym w zakresie wymaganej dokumentacji i żądań organów; oraz zgodzie tam, gdzie prawo wymaga jej dla opcjonalnego przetwarzania, takiego jak spersonalizowane reklamy oraz zapisywanie lub odczytywanie informacji na urządzeniu w celach reklamowych, gdy zgody wymaga § 25 niemieckiej ustawy TDDDG lub podobne przepisy ePrivacy.",
      "Samo korzystanie z TycoonX nie jest traktowane jako zgoda na przetwarzanie, które zgodnie z prawem wymaga zgody. Jeżeli zgoda jest wymagana, prosimy o nią odrębnie i można ją wycofać na przyszłość.",
    ],
  },
  {
    title: "Dane niezbędne do świadczenia TycoonX",
    body: [
      "Niektóre informacje są niezbędne do wykonania umowy TycoonX lub obsługi zakupu. Na przykład identyfikator konta jest potrzebny do utrzymywania trwałego stanu gry, a ważne dane transakcji lub uprawnienia są potrzebne do prawidłowego dostarczenia, odtworzenia, zwrotu, cofnięcia lub uzgodnienia płatnej zawartości. Jeżeli wymagane informacje nie zostaną podane albo nie będzie można ich zweryfikować, możemy nie być w stanie utworzyć lub uwierzytelnić konta, dostarczyć zakupu, odtworzyć uprawnienia albo zapewnić danej funkcji.",
      "Dane opcjonalne lub przetwarzanie, które nie jest konieczne dla podstawowego działania Usługi, są obsługiwane oddzielnie tam, gdzie jest to wymagane, w tym poprzez odpowiednie mechanizmy zgody.",
    ],
  },
  {
    title: "Jak udostępniamy informacje",
    body: [
      "Nie sprzedajemy danych osobowych. Możemy udostępniać wyłącznie informacje rozsądnie niezbędne dostawcom wspierającym hosting, bazy danych, uwierzytelnianie, przechowywanie, analitykę, diagnostykę, moderację, komunikację, powiadomienia lub bezpieczeństwo; partnerom platformowym i płatniczym takim jak Apple, Google, Xsolla lub innym autoryzowanym dostawcom w celu walidacji zakupów, odtwarzania, zwrotów, cofnięć, przeciwdziałania oszustwom i obsługi sporów; innym graczom, gdy świadomie korzystasz z publicznych lub społecznościowych funkcji gry; organom, gdy wymaga tego prawo; oraz podmiotom uczestniczącym w zgodnym z prawem przejęciu lub reorganizacji działalności.",
      "Apple, Google, Xsolla, banki, organizacje kartowe lub inni uczestnicy płatności mogą działać jako niezależni administratorzy w odniesieniu do części własnego przetwarzania związanego z płatnościami, oszustwami, podatkami, kontem lub platformą. Do takiego niezależnego przetwarzania mają zastosowanie ich własne informacje o prywatności i obowiązki prawne. TycoonX korzysta obecnie między innymi z infrastruktury takiej jak Supabase dla części backendu, a dostawcy usług podlegają właściwym zabezpieczeniom umownym i prawnym.",
      "Jeżeli wymagają tego zasady platformy, strony trzecie, którym CK-Labs udostępnia dane użytkowników, muszą zapewniać taki sam lub równoważny poziom ochrony otrzymanych danych jak opisany w niniejszej Polityce i wymagany przez właściwe zasady platformy.",
      "Usługi AI stron trzecich nie są wyłączone z tych zasad. Usługi AI, z których korzysta TycoonX, oraz dane, które otrzymują, opisano poniżej w sekcji Usługi AI.",
    ],
  },
  {
    title: "Usługi AI",
    body: [
      "TycoonX korzysta z usług AI stron trzecich w funkcjach wymienionych poniżej. Gdy funkcja jest uruchamiana, przekazujemy dostawcy tekst lub obraz, którego potrzebuje, oraz minimalny niezbędny kontekst, taki jak identyfikator gracza lub nazwa wyświetlana, język i dane z gry istotne dla żądania. Nie przekazujemy dostawcom AI Twojego adresu e-mail, hasła ani danych płatniczych.",
      "Moderacja społeczności (OpenAI): wiadomości czatu, nazwy wyświetlane, tekst profilu, książki, listy, wpisy, prace artystyczne i zgłoszenia, które wysyłasz lub publikujesz, są sprawdzane pod kątem spamu, oszustw, nękania, mowy nienawiści, treści seksualnych, przemocy oraz innych treści zakazanych przez Warunki i Standardy społeczności.",
      "Centrum Wsparcia (OpenAI): wiadomości i załączniki w Twoich zgłoszeniach oraz dane konta i gry potrzebne do udzielenia odpowiedzi służą do przygotowywania lub wysyłania odpowiedzi od TycoonX AI oraz do przygotowywania spraw dla personelu.",
      "Asystent w grze (OpenAI): pytania, które zadajesz asystentowi, oraz informacje o grze potrzebne do udzielenia odpowiedzi.",
      "Tłumaczenia (OpenAI, Google Gemini, DeepL oraz OpenRouter jako usługa routingu dla tych modeli): tekst, który prosisz TycoonX przetłumaczyć. Żądanie może zostać wysłane do więcej niż jednego z tych dostawców, aby można było wykorzystać najszybszą odpowiedź.",
      "Wiadomości i wydarzenia w grze (OpenAI): publiczne wiadomości czatu, publiczne wpisy, nazwy wyświetlane i publiczna aktywność w grze służą do pisania numerów wiadomości w grze oraz do pomocy w ocenie zgłoszeń do wydarzeń. Numery wiadomości mogą zawierać nazwy wyświetlane i cytować publiczne wiadomości.",
      "Zgłoszenia na role (OpenAI): Twoje odpowiedzi w rozmowie z AI, gdy ubiegasz się o rolę w społeczności.",
      "Odpowiedzi TycoonX AI w Centrum Wsparcia, odpowiedzi asystenta w grze oraz numery wiadomości w grze są generowane przez AI.",
      "Korzystamy z biznesowych usług API tych dostawców. Zgodnie z tymi warunkami dostawcy przetwarzają dane w naszym imieniu, nie mogą wykorzystywać ich do trenowania swoich modeli i mogą przechowywać je tylko przez ograniczony czas w celu monitorowania nadużyć lub gdy wymaga tego prawo. Dostawcy mogą przetwarzać dane w Stanach Zjednoczonych.",
      "Opieramy się na wykonaniu umowy w przypadku funkcji, z których korzystasz na żądanie (tłumaczenia, asystent i wsparcie), oraz na naszych prawnie uzasadnionych interesach w przypadku moderacji, bezpieczeństwa i wiadomości w grze. Moderacja jest warunkiem korzystania z funkcji społecznościowych; tłumaczenia i asystent są opcjonalne. Możesz wnieść sprzeciw wobec przetwarzania opartego na prawnie uzasadnionych interesach.",
      "Wyniki AI mogą automatycznie ukrywać, wstrzymywać lub archiwizować pojedyncze treści. Ograniczenia konta i bany, rozstrzygnięcia sądu i oficerów oraz decyzje o zwrocie lub rekompensacie nie są podejmowane wyłącznie przez AI. Jeżeli uważasz, że treść usunięto przez pomyłkę, skontaktuj się z TycoonX Support lub skorzystaj z odwołania w aplikacji, a sprawę rozpatrzy człowiek.",
      "Zanim po raz pierwszy skorzystasz z funkcji, która wysyła Twoje treści do usługi AI, TycoonX wyjaśnia to i prosi Cię o zgodę. Jeżeli jej nie udzielisz, gra nadal działa, ale funkcje wymagające tych kontroli (takie jak czat, wpisy, prace artystyczne, książki, listy, tłumaczenia i asystent) pozostają wyłączone, dopóki na nie nie zezwolisz. Możesz to zmienić w dowolnym momencie w sekcji Profil, Kontrole bezpieczeństwa AI. Ten wybór decyduje o tym, czy korzystasz z tych funkcji; samo przetwarzanie opieramy na podstawach prawnych opisanych w tej Polityce.",
    ],
  },
  {
    title: "Reklamy",
    body: [
      "TycoonX wyświetla opcjonalne reklamy z nagrodą, na przykład gdy zdecydujesz się obejrzeć reklamę, aby otrzymać energię. Reklamy są wyświetlane tylko wtedy, gdy zdecydujesz się je obejrzeć. Korzystamy z Google AdMob (Google Ireland Limited w EOG i Szwajcarii, w pozostałych krajach Google LLC), który w zakresie własnego przetwarzania danych reklamowych działa jako niezależny administrator zgodnie z Polityką prywatności Google.",
      "Gdy reklama jest żądana, Google może otrzymać Twój adres IP, typ urządzenia, system operacyjny, wersję aplikacji, język, przybliżoną lokalizację wywnioskowaną z adresu IP, żądania reklam, wyświetlenia, kliknięcia, zakończone obejrzenia i zdarzenia nagród, Twoje wybory dotyczące zgody oraz reklamowy identyfikator urządzenia (IDFA w iOS, identyfikator reklamowy w Androidzie), jeżeli pozwalają na to Twoje ustawienia i wybory.",
      "W EOG, Wielkiej Brytanii i Szwajcarii TycoonX wyświetla komunikat Google o zgodzie, zanim zostanie zażądana jakakolwiek reklama. Reklamy są spersonalizowane tylko wtedy, gdy wyrazisz zgodę. Jeżeli jej nie wyrazisz, Google może wyświetlać reklamy niespersonalizowane lub ograniczone, które nadal wykorzystują dane urządzenia i dane techniczne do dostarczania reklam, ograniczania częstotliwości ich wyświetlania, zapobiegania nadużyciom i mierzenia skuteczności. W iOS Twój identyfikator reklamowy jest używany tylko wtedy, gdy zezwolisz na śledzenie w komunikacie Apple o śledzeniu. Jeżeli podano nam, że masz mniej niż 16 lat, TycoonX żąda wyłącznie niespersonalizowanych reklam odpowiednich dla nastolatków, nie wyświetla komunikatu Apple o śledzeniu i nie oferuje możliwości obejrzenia reklamy w zamian za energię.",
      "Swój wybór możesz zmienić w dowolnym momencie w TycoonX w sekcji Profil, Opcje prywatności reklam (jeśli są wyświetlane dla Twojego regionu), w iOS w Ustawieniach, Prywatność i bezpieczeństwo, Śledzenie, a w Androidzie w Ustawieniach, Prywatność, Reklamy. Wycofanie zgody nie wpływa na zgodność z prawem przetwarzania dokonanego wcześniej. Odmowa personalizowanych reklam nie odbiera możliwości oglądania reklam z nagrodą. Jeżeli nie wyrazisz zgody, której Google potrzebuje do wyświetlenia jakiejkolwiek reklamy, TycoonX nie oferuje możliwości obejrzenia reklamy w zamian za energię. Energię nadal możesz zdobywać na inne sposoby.",
    ],
  },
  {
    title: "Publiczne i prywatne treści społecznościowe",
    body: [
      "Treści, które świadomie udostępniasz publicznie w TycoonX, mogą być wyświetlane innym użytkownikom w ramach Usługi. Jeżeli Warunki TycoonX i Standardy społeczności zezwalają na prezentowanie publicznych treści tworzonych przez użytkowników na potrzeby społeczności lub promocji TycoonX, CK-Labs zastosuje odpowiednią podstawę prawną i uwzględni kontekst udostępnienia, właściwe ustawienia, prawa osób trzecich oraz bezwzględnie obowiązujące prawo. Jeżeli konkretny sposób wykorzystania promocyjnego wymaga zgody, CK-Labs poprosi o nią oddzielnie.",
      "Prywatne wiadomości bezpośrednie, prywatna korespondencja z pomocą techniczną i niepubliczne zgłoszenia są przetwarzane w zakresie potrzebnym do świadczenia, zabezpieczenia, moderowania, wspierania, badania lub prawnej ochrony Usługi. Nie stają się publiczne ani nie są wykorzystywane do publicznych celów promocyjnych tylko dlatego, że CK-Labs musi je przetworzyć w tych celach operacyjnych.",
      "Dostęp moderacyjny lub prawny do prywatnej komunikacji jest ograniczony do sytuacji, w których przetwarzanie jest rozsądnie konieczne i zgodne z prawem, na przykład w celu obsługi zgłoszenia, ochrony użytkowników, zbadania nadużycia lub oszustwa, wykonania obowiązku prawnego albo ustalenia, dochodzenia lub obrony roszczeń.",
    ],
  },
  {
    title: "Transfery międzynarodowe",
    body: [
      "TycoonX i niektórzy dostawcy mogą przetwarzać informacje poza krajem Twojego zamieszkania. Jeżeli ma zastosowanie RODO lub podobne ograniczenia transferu, stosujemy odpowiedni mechanizm prawny, gdy jest wymagany, na przykład decyzję stwierdzającą odpowiedni stopień ochrony, standardowe klauzule umowne albo inne uznane zabezpieczenie. Transfer międzynarodowy nie jest oparty wyłącznie na założeniu, że korzystanie z TycoonX oznacza zgodę. Dotyczy to również opisanych powyżej dostawców AI i reklam, którzy mogą przetwarzać dane w Stanach Zjednoczonych; przy takich transferach opieramy się na Ramach ochrony danych UE–USA (EU-U.S. Data Privacy Framework), jeżeli dostawca jest w nich certyfikowany, a w pozostałych przypadkach na standardowych klauzulach umownych.",
      "Jeżeli obowiązujące prawo daje Ci prawo do informacji o zabezpieczeniach stosowanych przy transferze międzynarodowym, możesz skontaktować się z TycoonX Support, aby poprosić o dodatkowe informacje lub dostępną kopię właściwych zabezpieczeń, z zastrzeżeniem zgodnych z prawem redakcji i obowiązków poufności wobec stron trzecich.",
    ],
  },
  {
    title: "Okres przechowywania danych",
    body: [
      "Przechowujemy dane osobowe wyłącznie tak długo, jak jest to rozsądnie konieczne dla danego celu oraz przez dodatkowe okresy wymagane lub dozwolone przez prawo. Dane aktywnego konta i gry mogą być przechowywane podczas aktywności konta; dokumentacja pomocy przez rozsądny okres potrzebny do dalszej obsługi i sporów; dane zakupu, zwrotu, uprawnienia, odtworzenia, księgowości i podatków przez okres wymagany prawnie lub potrzebny do wykonania umowy, przeciwdziałania oszustwom i rozwiązywania sporów; a zapisy bezpieczeństwa, przeciwdziałania oszustwom, exploitów, moderacji i audytu przez rozsądny okres potrzebny do ochrony Usługi, badania incydentów lub obrony roszczeń.",
      "Prywatna komunikacja nie jest przechowywana bezterminowo wyłącznie dlatego, że kiedyś została poddana przeglądowi moderacyjnemu. Dłuższe przechowywanie musi mieć odrębną zgodną z prawem podstawę, taką jak aktywny spór, postępowanie bezpieczeństwa, roszczenie prawne lub obowiązek prawny. Kopie zapasowe mogą pozostawać przez ograniczony cykl życia backupu przed usunięciem lub nadpisaniem. Dane zanonimizowane lub rzeczywiście zagregowane mogą być przechowywane, jeżeli nie pozwalają już na identyfikację osoby. Dostawcy AI przechowują dane żądań wyłącznie przez ograniczony okres dozwolony na podstawie ich biznesowych warunków API, zwykle w celu monitorowania nadużyć, chyba że prawo wymaga dłuższego okresu.",
    ],
  },
  {
    title: "Twoje prawa do prywatności",
    body: [
      "W zależności od właściwego prawa możesz mieć prawo dostępu, sprostowania, usunięcia, ograniczenia przetwarzania, wniesienia sprzeciwu, otrzymania określonych danych w formacie przenośnym, wycofania zgody w zakresie przetwarzania opartego na zgodzie oraz złożenia skargi do właściwego organu ochrony danych.",
      "Możesz zażądać usunięcia konta przez TycoonX tam, gdzie ta funkcja jest dostępna, albo skontaktować się z TycoonX Support. Możemy potrzebować zweryfikować Twoją tożsamość. Niektóre zapisy mogą być nadal przechowywane, gdy jest to wymagane lub dozwolone ze względów prawnych, podatkowych, księgowych, wykonania umowy, przeciwdziałania oszustwom, bezpieczeństwa, rozwiązywania sporów, odtwarzania uprawnień albo ustalenia, dochodzenia lub obrony roszczeń.",
    ],
  },
  {
    title: "Usunięcie konta i płatne uprawnienia",
    body: [
      "Usunięcie konta TycoonX jest odrębne od żądania zwrotu płatności. Usunięcie konta może trwale usunąć powiązany z kontem postęp rozgrywki, Diamonds, zużytą wartość, ekwipunek, dane społecznościowe i inny stan profilu. Samo usunięcie nie tworzy automatycznie prawa do wymiany wirtualnej wartości na gotówkę ani do zwrotu.",
      "Usunięcie konta TycoonX nie musi usuwać ani unieważniać odrębnego zapisu transakcji Apple, Google, Xsolla lub innego dostawcy płatności. Jeżeli ważny Lifetime VIP albo inne niekonsumowalne lub możliwe do odtworzenia uprawnienie pozostaje powiązane z nabywcą zgodnie z zasadami platformy, zapisami dostawcy, umową lub bezwzględnie obowiązującym prawem, CK-Labs może przechowywać minimalny zakres dowodów transakcji i uprawnienia rozsądnie potrzebny do weryfikacji oraz odtworzenia tego uprawnienia.",
      "Późniejsze odtworzenie może wymagać rozsądnego dowodu, że ten sam nabywca kontroluje odpowiednie konto platformowe lub płatnicze. Odtworzenie płatnego uprawnienia nie przywraca usuniętego postępu, zużytych Diamonds, ekwipunku, historii ani przeniesionych aktywów, chyba że obowiązujące prawo wymaga inaczej. Prawa do zwrotu nadal podlegają właściwemu procesowi dostawcy płatności i bezwzględnie obowiązującemu prawu.",
    ],
  },
  {
    title: "Dzieci i ograniczenia związane z wiekiem",
    body: [
      "TycoonX nie jest kierowany do dzieci poniżej minimalnego wieku pozwalającego na samodzielne korzystanie z Usługi w jurysdykcji użytkownika. Jeżeli prawo wymaga zgody rodzica, z Usługi nie należy korzystać bez wymaganej zgody. Jeżeli dowiemy się, że dane osobowe dziecka zostały zebrane w okolicznościach niespełniających wymogów prawa, możemy ograniczyć konto i usunąć informacje w wymaganym zakresie.",
      "CK-Labs może przetwarzać ograniczone informacje o wieku, przedziale wiekowym, zgodzie rodzica lub ustawieniach kontroli wieku platformy, jeżeli jest to rozsądnie konieczne do wykonania obowiązków prawnych, zastosowania odpowiednich do wieku ograniczeń funkcji społecznościowych, spełnienia wymagań App Store lub Google Play albo ochrony małoletnich. TycoonX może ograniczać lub wyłączać funkcje społecznościowe dla określonych grup wiekowych nawet wtedy, gdy sama gra pozostaje dostępna.",
      "Jeżeli podasz datę urodzenia, używamy jej do stosowania zasad dotyczących wieku: gracze poniżej 13 lat nie mogą korzystać z TycoonX, a graczom poniżej 16 lat wyłączamy spersonalizowane reklamy i komunikat o śledzeniu reklamowym. To Ty decydujesz, czy inni gracze mogą widzieć Twój wiek. Moderacja AI treści społecznościowych opiera się na naszych prawnie uzasadnionych interesach w zapewnianiu bezpieczeństwa społeczności (opisanych powyżej) w odniesieniu do wszystkich graczy, także poniżej 16 lat; nie zależy od zgody osoby małoletniej.",
    ],
  },
  {
    title: "Bezpieczeństwo",
    body: [
      "Stosujemy środki techniczne i organizacyjne zaprojektowane w celu ochrony danych TycoonX, takie jak kontrola dostępu, mechanizmy uwierzytelniania, szyfrowany transport sieciowy tam, gdzie ma zastosowanie, monitoring, ograniczanie częstotliwości żądań, walidacja zakupów, logi audytowe, kopie zapasowe i inne zabezpieczenia odpowiednie do Usługi.",
      "Żadna usługa online nie może zagwarantować całkowitego bezpieczeństwa. Jeżeli uważasz, że Twoje konto zostało przejęte albo odkryjesz podatność bezpieczeństwa, niezwłocznie skontaktuj się z TycoonX Support. Nie ogranicza to obowiązków CK-Labs w zakresie bezpieczeństwa wymaganych przez właściwe prawo.",
    ],
  },
  {
    title: "Zautomatyzowane bezpieczeństwo i moderacja",
    body: [
      "TycoonX może używać automatycznych reguł, sygnałów lub systemów do wykrywania podejrzanej aktywności, spamu, oszustw, obraźliwych treści, wzorców exploitów, nieważnych zakupów lub innych zachowań mogących zagrażać użytkownikom albo Usłudze. Sygnały automatyczne mogą prowadzić do przeglądu, tymczasowego ograniczenia, moderacji lub postępowania wyjaśniającego. Treści społecznościowe są także sprawdzane przez moderację AI, jak opisano w sekcji Usługi AI.",
      "Jeżeli właściwe prawo ogranicza decyzje podejmowane wyłącznie automatycznie, które wywołują skutki prawne lub podobnie istotnie wpływają na osobę, CK-Labs zastosuje wymagane zabezpieczenia, w tym udział człowieka lub możliwość przeglądu tam, gdzie wymaga tego prawo. Prawa dotyczące takich decyzji pozostają nienaruszone.",
      "Jeżeli automatyczna reguła ograniczy lub zablokuje Twoje konto, na przykład z powodu podejrzenia posiadania wielu kont, możesz skontaktować się z TycoonX Support, aby człowiek ponownie rozpatrzył decyzję, przedstawić swoje stanowisko i zakwestionować decyzję.",
    ],
  },
  {
    title: "Linki i usługi stron trzecich",
    body: [
      "TycoonX może zawierać linki do usług stron trzecich lub współdziałać z takimi usługami. Strony trzecie mogą przetwarzać informacje zgodnie z własnymi politykami prywatności. CK-Labs nie odpowiada za niezależne praktyki prywatności stron trzecich poza zakresem, w którym obowiązujące prawo przypisuje CK-Labs taką odpowiedzialność.",
    ],
  },
  {
    title: "Zmiany niniejszej Polityki",
    body: [
      "Możemy aktualizować niniejszą Politykę w celu odzwierciedlenia zmian w TycoonX, praktykach dotyczących danych, dostawcach, środkach bezpieczeństwa, funkcjach społecznościowych lub wymaganiach prawnych. Zmienimy datę ostatniej aktualizacji i przekażemy dodatkowe powiadomienie tam, gdzie jest wymagane. Jeżeli zmiana wymaga zgody, poprosimy o tę zgodę zamiast uznawać samo dalsze korzystanie za zgodę.",
    ],
  },
  profileVisibilitySections.pl,
];

export default function TycoonXPolishPrivacyPolicy() {
  return (
    <main className="min-h-screen bg-[#0a0a0a] text-white" lang="pl">
      <div className="border-b border-white/5 px-4 py-16">
        <div className="max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-indigo-500/10 border border-indigo-500/20 rounded-full px-3 py-1 mb-6">
            <div className="w-1.5 h-1.5 rounded-full bg-indigo-400" />
            <span className="text-indigo-400 text-xs font-medium tracking-wide">TycoonX · CK-Labs · Polski</span>
          </div>
          <h1 className="text-4xl font-bold text-white mb-3 tracking-tight">Polityka prywatności</h1>
          <p className="text-zinc-500 text-sm">Ostatnia aktualizacja: 27 sierpnia 2026 r.</p>
          <p className="text-zinc-400 text-sm leading-relaxed mt-6">
            Niniejsza Polityka prywatności wyjaśnia, w jaki sposób CK-Labs jako operator TycoonX przetwarza dane osobowe podczas korzystania z mobilnych lub internetowych aplikacji TycoonX, stron internetowych, pomocy technicznej, funkcji społecznościowych i powiązanych usług online.
          </p>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 py-12 space-y-2">
        {sections.map((section, i) => (
          <section key={section.title} className="rounded-xl p-6 hover:bg-white/[0.03] transition">
            <div className="flex gap-4">
              <span className="text-xs text-zinc-600 font-mono mt-1 w-6 shrink-0">{String(i + 1).padStart(2, "0")}</span>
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
          <h2 className="text-white font-semibold mb-3">Administrator i kontakt</h2>
          <p className="text-zinc-400 text-sm leading-relaxed mb-4">CK-Labs jest administratorem danych w odniesieniu do przetwarzania TycoonX opisanego w niniejszej Polityce. W sprawach prywatności, usunięcia konta, zgłoszeń bezpieczeństwa, pytań o dane związane z zakupami, danych moderacyjnych lub innych kwestii ochrony danych skorzystaj z TycoonX Support albo napisz do nas.</p>
          <div className="flex flex-wrap gap-3">
            <a href="/tyconx-support" className="inline-flex bg-indigo-600 hover:bg-indigo-500 transition text-white text-sm font-medium px-4 py-2 rounded-lg">TycoonX Support</a>
            <a href="mailto:cevikdev@gmail.com" className="inline-flex border border-white/10 hover:bg-white/5 transition text-zinc-300 text-sm font-medium px-4 py-2 rounded-lg">cevikdev@gmail.com</a>
            <a href="/tycoonx-legal/pl/terms" className="inline-flex border border-white/10 hover:bg-white/5 transition text-zinc-300 text-sm font-medium px-4 py-2 rounded-lg">Warunki korzystania</a>
            <a href="/tycoonx-community-standards" className="inline-flex border border-white/10 hover:bg-white/5 transition text-zinc-300 text-sm font-medium px-4 py-2 rounded-lg">Standardy społeczności</a>
          </div>
          <p className="text-zinc-600 text-xs leading-relaxed mt-4">Dodatkowe prawnie wymagane dane identyfikacyjne operatora i adres muszą być udostępnione w odpowiedniej informacji prawnej lub impressum Usługi.</p>
        </section>
      </div>
    </main>
  );
}
