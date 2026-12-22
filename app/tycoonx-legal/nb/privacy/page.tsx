import { legalMetadata } from '../../legal-metadata';
import { profileVisibilitySections } from "../../profile-visibility-privacy";

export const metadata = legalMetadata('nb', "Personvernerklæring", 'privacy');

const sections = [
  {
    title: "Opplysninger vi behandler",
    body: [
      "Konto- og profilopplysninger, som støttede innloggingsidentifikatorer, e-postadresse, visningsnavn, avatar, språk, tidssone, innstillinger, fødselsdatoen din hvis du oppgir den, og hendelser knyttet til kontoens livssyklus.",
      "Spill- og økonomidata som er nødvendige for å drive den vedvarende TycoonX-verdenen, blant annet progresjon, beholdning, virtuelle valutaer og Diamond-saldoer, selskaper, produksjon, markedsaktivitet, boliger, jobber, kontrakter, lån, aksjer, transaksjoner og status for VIP-rettigheter.",
      "Kjøps- og rettighetsdata, som betalingsplattform, produkt-ID, transaksjonsidentifikatorer, signert transaksjons- eller kvitteringsinformasjon, status for kjøp, aktivering og utløp, refusjon, tilbakekalling eller chargeback, samt historikk for levering, gjenoppretting, migrering eller korrigering. Vi mottar normalt ikke hele betalingskortnummeret ditt fra plattformbutikker eller betalingsleverandører.",
      "Sikkerhets- og svindeldata, som innloggings- og øktlogger, IP-adresse, enhets- og plattforminformasjon som gjøres tilgjengelig for tjenesten, appversjon, diagnostikk, mistenkelige tilgangsmønstre, ugyldige kjøpsvalideringer, indikatorer på utnyttelse av feil eller sårbarheter, signaler mot misbruk samt modererings- og sikkerhetslogger.",
      "Kommunikasjon og fellesskapsinnhold, som offentlige eller private chatter, rapporter, profil- og selskapsinnhold, supportsaker, innsendinger via kontaktskjema, feilrapporter, klager, vedlegg, tidsstempler, avsender- og mottakeridentifikatorer og modereringsstatus.",
      "Bruks- og analysedata, som funksjonsbruk, økter, brukerbevaring, ytelse, samhandlingshendelser og aggregerte målinger knyttet til økonomi og balansering.",
    ],
  },
  {
    title: "Hvor opplysningene kommer fra",
    body: [
      "Vi mottar opplysninger direkte fra deg når du oppretter eller bruker en konto, spiller TycoonX, kontakter Support, sender inn fellesskapsinnhold eller endrer innstillinger. Vi mottar også begrenset informasjon fra tjenester du velger eller bruker sammen med TycoonX, blant annet støttede autentiseringsleverandører og Apple, Google, Xsolla eller en annen autorisert betalingsleverandør når de sender informasjon om kjøp, rettigheter, refusjoner, tilbakekallinger, svindel eller transaksjonsstatus.",
      "Betalingsleverandører kan behandle betalingskortopplysninger, bankopplysninger, faktureringsadresse, skatterelatert lokasjonsinformasjon eller andre betalingsopplysninger selvstendig etter sine egne personvernerklæringer. CK-Labs mottar normalt transaksjons- og rettighetsinformasjonen som er nødvendig for å levere og avstemme TycoonX-kjøp, ikke fullstendige opplysninger om betalingsinstrumentet.",
    ],
  },
  {
    title: "Hvorfor vi behandler opplysninger",
    body: [
      "Vi behandler opplysninger for å opprette og sikre kontoer, drive og synkronisere TycoonX, levere og gjenopprette gyldige kjøp, hindre dobbeltlevering og svindel, oppdage juks eller utnyttelse av feil, undersøke hendelser, korrigere ugyldig spilltilstand, yte support, moderere fellesskapsfunksjoner, håndheve vilkårene og fellesskapsreglene, diagnostisere tekniske problemer, forbedre tjenesten, sende driftsmessige eller juridiske meldinger og oppfylle rettslige forpliktelser. Vi bruker også AI-tjenester til å moderere fellesskapsinnhold, besvare supporthenvendelser, drive assistenten i spillet, oversette tekst på forespørsel og skrive nyheter i spillet, og vi viser valgfri belønningsreklame.",
    ],
  },
  {
    title: "Rettslig grunnlag",
    body: [
      "Når GDPR eller tilsvarende regler gjelder, bruker vi det rettslige grunnlaget som passer til den konkrete behandlingen: oppfyllelse av avtale for spill, kontotilgang, levering av kjøp og support; berettigede interesser for sikkerhet, svindelforebygging, spillintegritet, diagnostikk, forholdsmessig moderering og rettslig forsvar når disse interessene ikke overstyres av dine rettigheter; rettslige forpliktelser for nødvendig dokumentasjon og myndighetskrav; og samtykke når loven krever det for valgfri behandling, for eksempel personalisert reklame og lagring eller lesing av opplysninger på enheten din til reklameformål der § 25 i den tyske TDDDG eller tilsvarende ePrivacy-regler krever samtykke.",
      "Det å bruke TycoonX regnes ikke i seg selv som samtykke til behandling som etter loven krever samtykke. Når samtykke er nødvendig, ber vi om det særskilt, og du kan trekke det tilbake for fremtidig behandling.",
    ],
  },
  {
    title: "Opplysninger som er nødvendige for å levere TycoonX",
    body: [
      "Noen opplysninger er nødvendige for å oppfylle TycoonX-avtalen eller behandle et kjøp. For eksempel trenger vi en kontoidentifikator for å opprettholde vedvarende spilltilstand, og gyldig transaksjons- eller rettighetsinformasjon for å levere, gjenopprette, refundere, tilbakekalle eller avstemme betalt innhold korrekt. Hvis nødvendig informasjon ikke gis eller ikke kan verifiseres, kan vi være ute av stand til å opprette eller autentisere en konto, levere et kjøp, gjenopprette en rettighet eller tilby den aktuelle funksjonen.",
      "Valgfrie opplysninger eller behandling som ikke er nødvendig for kjernetjenesten, håndteres separat der det kreves, blant annet med samtykkekontroller når dette er aktuelt.",
    ],
  },
  {
    title: "Hvordan vi deler opplysninger",
    body: [
      "Vi selger ikke personopplysninger. Vi kan dele det som med rimelighet er nødvendig med tjenesteleverandører for hosting, databaser, autentisering, lagring, analyse, diagnostikk, moderering, kommunikasjon, varslinger eller sikkerhet; plattform- og betalingspartnere som Apple, Google, Xsolla eller andre autoriserte leverandører for kjøpsvalidering, gjenoppretting, refusjoner, tilbakekallinger, svindel og tvister; andre spillere når du bevisst bruker offentlige eller sosiale spillfunksjoner; myndigheter når loven krever det; og parter i en lovlig virksomhetsoverdragelse.",
      "Apple, Google, Xsolla, banker, kortnettverk eller andre betalingsaktører kan være selvstendige behandlingsansvarlige for deler av sin egen behandling knyttet til betaling, svindel, skatt, konto eller plattform. Deres egne personvernerklæringer og rettslige forpliktelser gjelder for slik selvstendig behandling. TycoonX bruker for tiden infrastruktur som Supabase for deler av backend-tjenestene, og tjenesteleverandører er underlagt relevante kontraktsmessige og rettslige sikkerhetstiltak.",
      "Når plattformregler krever det, skal tredjeparter som mottar brukerdata fra CK-Labs gi samme eller et tilsvarende beskyttelsesnivå for opplysningene de mottar fra CK-Labs som det som beskrives i denne policyen og kreves etter de aktuelle plattformreglene.",
      "Tredjeparts AI-tjenester er ikke unntatt fra disse reglene. AI-tjenestene TycoonX bruker, og opplysningene de mottar, er beskrevet i avsnittet AI-tjenester nedenfor.",
    ],
  },
  {
    title: "AI-tjenester",
    body: [
      "TycoonX bruker AI-tjenester fra tredjeparter til funksjonene nedenfor. Når en funksjon kjører, sender vi leverandøren teksten eller bildet den trenger og den minste nødvendige konteksten, for eksempel spiller-ID eller visningsnavn, språk og spillopplysninger som er relevante for forespørselen. Vi sender ikke e-postadressen din, passordet ditt eller betalingsopplysningene dine til AI-leverandører.",
      "Moderering av fellesskapet (OpenAI): chatmeldinger, visningsnavn, profiltekst, bøker, brev, innlegg, kunstverk og rapporter du sender eller publiserer, kontrolleres for spam, svindel, trakassering, hatytringer, seksuelt innhold, vold og annet innhold som er forbudt i Vilkårene og fellesskapsreglene.",
      "Supportsenter (OpenAI): supportsakens meldinger og vedlegg, samt kontoopplysninger og spillopplysninger som trengs for å besvare spørsmålet, brukes til å utarbeide eller sende svar fra TycoonX AI og til å forberede saker for ansatte.",
      "Assistent i spillet (OpenAI): spørsmålene du stiller assistenten, og spillopplysningene som trengs for å svare.",
      "Oversettelse (OpenAI, Google Gemini, DeepL og OpenRouter som rutingtjeneste for disse modellene): teksten du ber TycoonX oversette. En forespørsel kan sendes til mer enn én av disse leverandørene slik at det raskeste svaret kan brukes.",
      "Nyheter og arrangementer i spillet (OpenAI): offentlige chatmeldinger, offentlige innlegg, visningsnavn og offentlig spillaktivitet brukes til å skrive nyhetsutgaver i spillet og til å hjelpe til med å vurdere bidrag til arrangementer. Nyhetsutgavene kan nevne visningsnavn og sitere offentlige meldinger.",
      "Rollesøknader (OpenAI): svarene dine i AI-intervjuet når du søker på en rolle i fellesskapet.",
      "Svar fra TycoonX AI i Supportsenteret, svar fra assistenten i spillet og nyhetsutgaver i spillet er generert av AI.",
      "Vi bruker leverandørenes forretnings-API-tjenester. Etter disse vilkårene behandler leverandørene opplysningene på våre vegne, har ikke lov til å bruke dem til å trene modellene sine, og kan bare lagre dem i en begrenset periode for overvåking av misbruk eller når loven krever det. Leverandørene kan behandle opplysningene i USA.",
      "Vi bygger på avtaleoppfyllelse for funksjoner du bruker etter forespørsel (oversettelse, assistenten og support) og på våre berettigede interesser for moderering, sikkerhet og nyheter i spillet. Moderering er en forutsetning for å bruke fellesskapsfunksjonene; oversettelse og assistenten er valgfrie. Du kan protestere mot behandling som bygger på berettigede interesser.",
      "AI-resultater kan automatisk skjule, holde tilbake eller arkivere enkeltstående innhold. Kontobegrensninger og utestengelser, avgjørelser fra domstol og offiserer og beslutninger om refusjon eller kompensasjon tas ikke av AI alene. Hvis du mener innhold er fjernet ved en feil, kan du kontakte TycoonX Support eller bruke klagefunksjonen i appen, og en person vil gjennomgå saken.",
      "Før du for første gang bruker en funksjon som sender innholdet ditt til en AI-tjeneste, forklarer TycoonX dette og ber deg om å tillate det. Hvis du ikke tillater det, fungerer spillet fortsatt, men funksjoner som trenger disse kontrollene (som chat, innlegg, kunstverk, bøker, brev, oversettelse og assistenten), forblir slått av til du tillater dem. Du kan endre dette når som helst under Profil → AI-sikkerhetssjekker. Dette valget styrer om du bruker disse funksjonene; for selve behandlingen bygger vi på rettsgrunnlagene som er beskrevet her.",
    ],
  },
  {
    title: "Reklame",
    body: [
      "TycoonX viser valgfri belønningsreklame, for eksempel når du velger å se en annonse for å få energi. Annonser vises bare når du selv velger å se en. Vi bruker Google AdMob (Google Ireland Limited i EØS og Sveits, Google LLC ellers), som opptrer som selvstendig behandlingsansvarlig for sin egen annonsebehandling etter Googles personvernerklæring.",
      "Når en annonse forespørres, kan Google motta IP-adressen din, enhetstype, operativsystem, appversjon, språk, omtrentlig plassering utledet fra IP-adressen, annonseforespørsler, visninger, klikk, fullførte visninger og belønningshendelser, samtykkevalgene dine og enhetens annonseidentifikator (IDFA på iOS, annonse-ID på Android) når innstillingene og valgene dine tillater det.",
      "I EØS, Storbritannia og Sveits viser TycoonX Googles samtykkemelding før noen annonse forespørres. Annonser personaliseres bare hvis du samtykker. Hvis du ikke samtykker, kan Google vise ikke-personaliserte eller begrensede annonser, som fortsatt bruker enhets- og tekniske data til å levere annonser, begrense hvor ofte en annonse vises, forhindre svindel og måle ytelse. På iOS brukes annonseidentifikatoren din bare hvis du tillater sporing i Apples sporingsforespørsel. Hvis du har oppgitt at du er under 16 år, ber TycoonX bare om ikke-personaliserte annonser som passer for ungdom, viser ikke Apples sporingsforespørsel og tilbyr ikke muligheten til å se en annonse for å få energi.",
      "Du kan endre valget når som helst i TycoonX under Profil, Personvern for annonser (der det vises for din region), på iOS under Innstillinger, Personvern og sikkerhet, Sporing, og på Android under Innstillinger, Personvern, Annonser. Å trekke tilbake samtykke påvirker ikke tidligere behandling. Å avslå personaliserte annonser fjerner ikke muligheten til å se belønningsannonser. Hvis du ikke gir samtykket Google trenger for å vise annonser i det hele tatt, tilbyr ikke TycoonX muligheten til å se en annonse for å få energi. Du kan fortsatt få energi på andre måter.",
    ],
  },
  {
    title: "Offentlig og privat fellesskapsinnhold",
    body: [
      "Innhold du bevisst gjør offentlig i TycoonX, kan vises til andre brukere som en del av tjenesten. Når TycoonX-vilkårene og fellesskapsreglene tillater at offentlig brukergenerert innhold fremheves for TycoonX-fellesskapet eller i markedsføringssammenheng, bruker CK-Labs et passende rettslig grunnlag og respekterer sammenhengen innholdet ble delt i, relevante innstillinger, tredjeparts rettigheter og ufravikelig lov. Hvis samtykke kreves for en bestemt markedsføringsbruk, ber CK-Labs om det særskilt.",
      "Private direktemeldinger, privat kommunikasjon med Support og ikke-offentlige rapporter behandles når det er nødvendig for å levere, sikre, moderere, støtte, undersøke eller rettslig beskytte tjenesten. De gjøres ikke offentlige eller brukes i offentlig markedsføring bare fordi CK-Labs må behandle dem for slike driftsformål.",
      "Tilgang til privat kommunikasjon for moderering eller juridisk gjennomgang begrenses til situasjoner der behandlingen med rimelighet er nødvendig og lovlig, for eksempel for å følge opp en rapport, beskytte brukere, undersøke misbruk eller svindel, overholde loven eller fastsette, gjøre gjeldende eller forsvare rettskrav.",
    ],
  },
  {
    title: "Internasjonale overføringer",
    body: [
      "TycoonX og enkelte leverandører kan behandle opplysninger utenfor landet der du bor. Når GDPR eller tilsvarende begrensninger for internasjonale overføringer gjelder, bruker vi ved behov en egnet rettslig overføringsmekanisme, som en beslutning om tilstrekkelig beskyttelsesnivå, EUs standard personvernbestemmelser eller en annen anerkjent garanti. Internasjonale overføringer bygger ikke bare på en påstand om at bruk av TycoonX innebærer samtykke. Dette gjelder også AI- og reklameleverandørene beskrevet ovenfor, som kan behandle opplysninger i USA. For slike overføringer bygger vi på EU–USA-rammeverket for personvern (Data Privacy Framework) når leverandøren er sertifisert under det, og ellers på standard personvernbestemmelser.",
      "Når gjeldende lov gir deg rett til informasjon om garantiene som brukes ved en internasjonal overføring, kan du kontakte TycoonX Support for mer informasjon eller en tilgjengelig kopi av relevante garantier, med forbehold for lovlige sladdinger og tredjeparts konfidensialitetskrav.",
    ],
  },
  {
    title: "Lagringstid",
    body: [
      "Vi beholder personopplysninger bare så lenge det med rimelighet er nødvendig for formålet og i ytterligere perioder som kreves eller tillates ved lov. Aktive konto- og spilldata kan lagres mens kontoen er aktiv; supportopplysninger i en rimelig periode for oppfølging og tvister; opplysninger om kjøp, refusjon, rettigheter, gjenoppretting, regnskap og skatt i perioder som kreves etter lov eller er nødvendige for avtaleoppfyllelse, svindelforebygging eller tvister; og sikkerhets-, svindel-, exploit-, modererings- og revisjonslogger i en rimelig periode som er nødvendig for å beskytte tjenesten, undersøke hendelser eller forsvare krav.",
      "Privat kommunikasjon lagres ikke på ubestemt tid bare fordi den en gang ble gjennomgått som ledd i moderering. Lengre lagring må ha et eget lovlig behov, som en aktiv tvist, sikkerhetsundersøkelse, rettskrav eller rettslig forpliktelse. Sikkerhetskopier kan bestå i en begrenset backup-syklus før de slettes eller overskrives. Anonymiserte eller reelt aggregerte data kan beholdes når de ikke lenger identifiserer en person. AI-leverandører lagrer forespørselsdata bare i den begrensede perioden som tillates etter deres forretnings-API-vilkår, vanligvis for overvåking av misbruk, med mindre loven krever lengre lagring.",
    ],
  },
  {
    title: "Dine personvernrettigheter",
    body: [
      "Avhengig av gjeldende lov kan du ha rett til innsyn, retting, sletting, begrensning, innsigelse, å motta visse opplysninger i et portabelt format, å trekke tilbake samtykke når behandlingen bygger på samtykke, og å klage til en kompetent personvernmyndighet.",
      "Du kan be om sletting av kontoen gjennom TycoonX der funksjonen er tilgjengelig, eller kontakte TycoonX Support. Vi kan måtte bekrefte identiteten din. Enkelte opplysninger kan likevel beholdes når det kreves eller tillates av hensyn til lov, skatt, regnskap, avtaleoppfyllelse, svindelforebygging, sikkerhet, tvisteløsning, gjenoppretting av rettigheter eller rettskrav.",
    ],
  },
  {
    title: "Kontosletting og betalte rettigheter",
    body: [
      "Å slette TycoonX-kontoen er noe annet enn å be om refusjon av en betaling. Kontosletting kan permanent fjerne kontotilknyttet spillprogresjon, Diamonds, forbruksverdi, beholdning, sosiale data og annen profiltilstand. Det gir ikke automatisk rett til kontant innløsning eller refusjon.",
      "Sletting av TycoonX-kontoen sletter eller ugyldiggjør ikke nødvendigvis en separat transaksjonspost hos Apple, Google, Xsolla eller en annen betalingsleverandør. Dersom en gyldig Lifetime VIP eller annen ikke-forbrukbar eller gjenopprettbar rettighet fortsatt er knyttet til kjøperen etter plattformregler, leverandørregistre, avtalen eller ufravikelig lov, kan CK-Labs beholde det minimum av transaksjons- og rettighetsbevis som med rimelighet er nødvendig for å verifisere og gjenopprette rettigheten.",
      "En senere gjenoppretting kan kreve rimelig dokumentasjon på at samme kjøper kontrollerer den relevante plattform- eller betalingskontoen. Gjenoppretting av en betalt rettighet gjenskaper ikke slettet spillprogresjon, brukte Diamonds, beholdning, historikk eller overførte eiendeler med mindre gjeldende lov krever det. Refusjonsrettigheter følger fortsatt betalingsleverandørens prosess og ufravikelig lov.",
    ],
  },
  {
    title: "Barn og aldersrelaterte kontroller",
    body: [
      "TycoonX er ikke rettet mot barn under minstealderen for selvstendig bruk i brukerens jurisdiksjon. Der foreldresamtykke er påkrevd, skal tjenesten ikke brukes uten nødvendig godkjenning. Hvis vi blir kjent med at personopplysninger er samlet inn fra et barn under forhold som ikke oppfyller gjeldende lov, kan vi begrense kontoen og slette opplysninger slik loven krever.",
      "CK-Labs kan behandle begrensede opplysninger om alder, aldersgruppe, foreldreautorisasjon eller plattformbaserte alderskontroller når det med rimelighet er nødvendig for å overholde loven, bruke alderstilpassede begrensninger på sosiale funksjoner, oppfylle App Store- eller Google Play-krav eller beskytte mindreårige. TycoonX kan begrense eller deaktivere fellesskapsfunksjoner for visse aldersgrupper selv om selve spillet fortsatt er tilgjengelig.",
      "Hvis du oppgir fødselsdatoen din, bruker vi den til å anvende aldersregler: spillere under 13 år kan ikke bruke TycoonX, og for spillere under 16 år slår vi av personaliserte annonser og sporingsforespørselen for annonser. Du velger selv om andre spillere kan se alderen din. AI-moderering av fellesskapsinnhold bygger på våre berettigede interesser i å holde fellesskapet trygt for alle spillere, også spillere under 16 år; det avhenger ikke av samtykke fra en mindreårig.",
    ],
  },
  {
    title: "Sikkerhet",
    body: [
      "Vi bruker tekniske og organisatoriske tiltak som er utformet for å beskytte TycoonX-data, blant annet tilgangskontroller, autentiseringskontroller, kryptert nettverkstransport der det er relevant, overvåking, hastighetsbegrensning, kjøpsvalidering, revisjonslogging, sikkerhetskopier og andre sikkerhetstiltak som passer til tjenesten.",
      "Ingen nettjeneste kan garantere absolutt sikkerhet. Hvis du tror kontoen din er kompromittert eller oppdager en sikkerhetssårbarhet, bør du kontakte TycoonX Support raskt. Dette reduserer ikke CK-Labs' plikt til å gjennomføre sikkerhetstiltak som kreves etter gjeldende lov.",
    ],
  },
  {
    title: "Automatisert sikkerhet og moderering",
    body: [
      "TycoonX kan bruke automatiserte regler, signaler eller systemer for å identifisere mistenkelig aktivitet, spam, svindel, krenkende innhold, exploit-mønstre, ugyldige kjøp eller annen atferd som kan true brukere eller tjenesten. Automatiserte signaler kan føre til gjennomgang, midlertidige begrensninger, moderering eller etterforskning. Fellesskapsinnhold kontrolleres også av AI-moderering, som beskrevet i avsnittet AI-tjenester.",
      "Når gjeldende lov begrenser utelukkende automatiserte avgjørelser som har rettsvirkning eller tilsvarende betydelig virkning, vil CK-Labs bruke de sikkerhetstiltakene som kreves, blant annet menneskelig involvering eller gjennomgang der loven krever det. Rettigheter knyttet til slike avgjørelser berøres ikke.",
      "Hvis en automatisert regel begrenser eller utestenger kontoen din, for eksempel på grunn av mistanke om flere kontoer, kan du kontakte TycoonX Support for å få avgjørelsen gjennomgått av en person, forklare din side av saken og bestride den.",
    ],
  },
  {
    title: "Tredjepartslenker og -tjenester",
    body: [
      "TycoonX kan lenke til eller samhandle med tredjepartstjenester. Disse tredjepartene kan behandle opplysninger etter sine egne personvernerklæringer. CK-Labs er ikke ansvarlig for selvstendige personvernpraksiser hos tredjeparter, bortsett fra i den utstrekning gjeldende lov gjør CK-Labs ansvarlig.",
    ],
  },
  {
    title: "Endringer i denne policyen",
    body: [
      "Vi kan oppdatere denne policyen for å gjenspeile endringer i TycoonX, datapraksis, leverandører, sikkerhetstiltak, fellesskapsfunksjoner eller rettslige krav. Vi oppdaterer datoen for siste endring og gir ytterligere varsel der det kreves. Hvis en endring krever samtykke, vil vi be om dette samtykket i stedet for å behandle fortsatt bruk alene som samtykke.",
    ],
  },
  profileVisibilitySections.nb,
];

export default function TycoonXPrivacyPolicyNb() {
  return (
    <main className="min-h-screen bg-[#0a0a0a] text-white" lang="nb">
      <div className="border-b border-white/5 px-4 py-16">
        <div className="max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-indigo-500/10 border border-indigo-500/20 rounded-full px-3 py-1 mb-6">
            <div className="w-1.5 h-1.5 rounded-full bg-indigo-400" />
            <span className="text-indigo-400 text-xs font-medium tracking-wide">TycoonX · CK-Labs</span>
          </div>
          <h1 className="text-4xl font-bold text-white mb-3 tracking-tight">Personvernerklæring</h1>
          <p className="text-zinc-500 text-sm">Sist oppdatert 27. august 2026</p>
          <p className="text-zinc-400 text-sm leading-relaxed mt-6">
            Denne personvernerklæringen forklarer hvordan CK-Labs, som driver TycoonX, behandler personopplysninger når du bruker TycoonX-appen eller webtjenesten, nettsteder, supporttjenester, fellesskapsfunksjoner og tilknyttede nettjenester.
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
          <h2 className="text-white font-semibold mb-3">Behandlingsansvarlig og kontakt</h2>
          <p className="text-zinc-400 text-sm leading-relaxed mb-4">CK-Labs er behandlingsansvarlig for TycoonX-behandlingen som beskrives i denne erklæringen. For personvernforespørsler, sletting av konto, sikkerhetsmeldinger, personvernspørsmål knyttet til kjøp, spørsmål om modereringsdata eller andre personvernforhold kan du bruke TycoonX Support eller sende oss e-post.</p>
          <div className="flex flex-wrap gap-3">
            <a href="/tyconx-support" className="inline-flex bg-indigo-600 hover:bg-indigo-500 transition text-white text-sm font-medium px-4 py-2 rounded-lg">TycoonX Support</a>
            <a href="mailto:cevikdev@gmail.com" className="inline-flex border border-white/10 hover:bg-white/5 transition text-zinc-300 text-sm font-medium px-4 py-2 rounded-lg">cevikdev@gmail.com</a>
            <a href="/tycoonx-legal/nb/terms" className="inline-flex border border-white/10 hover:bg-white/5 transition text-zinc-300 text-sm font-medium px-4 py-2 rounded-lg">Vilkår for bruk</a>
            <a href="/tycoonx-legal/nb/community" className="inline-flex border border-white/10 hover:bg-white/5 transition text-zinc-300 text-sm font-medium px-4 py-2 rounded-lg">Fellesskapsregler</a>
          </div>
          <p className="text-zinc-600 text-xs leading-relaxed mt-4">Ytterligere lovpålagte opplysninger om operatørens identitet og adresse skal være tilgjengelige i den relevante juridiske informasjonen eller imprinten for tjenesten.</p>
        </section>
      </div>
    </main>
  );
}
