/* Tema: Kriminalitet og straff (samfunnsfag – samfunnskunnskap, 9. trinn)
   Formatering: se forklaringen øverst i sf8-industrielle-revolusjonen.js
   Faktagrunnlag: Store norske leksikon (rettssak, straffeloven, straffesak, tiltalt, mørketall – fri gjenbruk;
   straffeprosess, dom, fengsel, kriminalitet, kriminell lavalder – begrenset gjenbruk) – omskrevet med egne ord.
   Alle personer i eksemplene er oppdiktet. */

window.LV = window.LV || {};
window.LV.tema = {
  id: "sf9-kriminalitet-straff",
  fag: "samfunnsfag",
  trinn: 9,
  sprak: "nb",
  tittel: "Kriminalitet og straff",

  ingress: "Hvorfor bryter noen loven? Hva skjer fra politiet får en anmeldelse til dommeren sier sin dom? Når kan en ungdom straffes – og hva skjer med en 14-åring som gjør noe ulovlig? Og hva er egentlig poenget med straff: å hevne, å beskytte samfunnet eller å hjelpe den dømte til å bli en bedre nabo? I dette temaet lærer du hvordan rettssystemet fungerer, og hvorfor ungdom blir behandlet annerledes enn voksne.",

  maal: [
    "forklare hva kriminalitet er, og hvorfor mye kriminalitet aldri blir kjent",
    "beskrive mulige årsaker til at noen begår lovbrudd, og hva som kan forebygge",
    "beskrive gangen i en straffesak og rollene i en rettssak",
    "gjøre rede for ulike straffereaksjoner og drøfte hva straff skal oppnå",
    "forklare kriminell lavalder og hvordan barn og ungdom behandles i rettssystemet"
  ],

  startsporsmal: "Hva synes du bør skje med en 14-åring som har stjålet en sykkel? Hva med en 16-åring – og en voksen som har gjort det samme?",

  avsnitt: [
    /* ---------- DEL 1 ---------- */
    {
      del: "Hva er kriminalitet?",
      tittel: "Hva er kriminalitet?",
      tekst: [
        "[[Kriminalitet]] er handlinger som er forbudt ved lov, og som kan gi straff. Et annet ord for det samme er **lovbrudd**. Hva som er kriminelt, bestemmes av Stortinget. De fleste straffbare handlingene står i **straffeloven**, men det finnes også straffebestemmelser i mange andre lover, for eksempel vegtrafikkloven og legemiddelloven. Til sammen finnes det mange hundre ulike straffbare handlinger.",
        "Det finnes mange typer kriminalitet: **vinningskriminalitet** (tyveri, innbrudd, svindel), **voldskriminalitet**, **narkotikakriminalitet**, **trafikklovbrudd**, **skadeverk** og **økonomisk kriminalitet**. En stor del av kriminaliteten i dag skjer på nett, som nettsvindel, identitetstyveri og deling av bilder uten samtykke.",
        "Hva som er forbudt, endrer seg over tid. Ting som var straffbart før, kan være lovlig i dag, og nye lovbrudd kommer til når samfunnet endrer seg. Straffeloven skal vise hvilke verdier samfunnet vil beskytte."
      ],
      utfordring: [
        "Da den nye straffeloven ble laget, var et viktig prinsipp at bare handlinger som **skader andre**, eller som kan føre til skade, bør være straffbare. At flertallet misliker en handling, er ikke nok. Straff er samfunnets strengeste reaksjon, og den bør brukes med varsomhet. Hvis et problem kan løses på andre måter – for eksempel med veiledning, gebyr eller mekling – bør man velge det. Tanken er også at hvis staten gjør for mange ting straffbart uten å følge dem opp, kan folk miste respekten for loven og tilliten til politiet og domstolene."
      ],
      lett: [
        "**Kriminalitet** er handlinger som er forbudt ved lov og kan gi straff. Stortinget bestemmer hva som er forbudt. De fleste lovbrudd står i **straffeloven**. Eksempler er tyveri, vold, narkotika, trafikklovbrudd og svindel på nett. Hva som er forbudt, kan endre seg over tid."
      ]
    },
    {
      del: "Hva er kriminalitet?",
      tittel: "Mørketall – kriminaliteten vi ikke ser",
      tekst: [
        "Statistisk sentralbyrå (SSB) lager hvert år en oversikt over kriminaliteten som er registrert hos politiet. Men mange lovbrudd blir aldri oppdaget eller anmeldt. Disse kalles [[mørketall]]. Derfor kan ikke statistikken gi et helt riktig bilde av hvor mye kriminalitet det finnes.",
        "Mørketallene er størst for lovbrudd **uten et offer** som kan melde fra – som narkotikalovbrudd, trafikklovbrudd og skattesnusk. De blir bare oppdaget hvis politiet eller andre kontrollerer. Men også mange lovbrudd **med offer** blir ikke anmeldt. Hvis noe av liten verdi blir stjålet, gidder mange ikke å anmelde det. Og hvis offeret kjenner den som har gjort det, kan offeret være redd eller ikke ønske å anmelde – selv om lovbruddet er alvorlig.",
        "Forskere bruker derfor andre metoder i tillegg. I **offerundersøkelser** spør de et utvalg av befolkningen om de har vært utsatt for kriminalitet. I **selvrapporteringsundersøkelser** spør de folk om de selv har gjort noe ulovlig. Den viktigste undersøkelsen blant ungdom i Norge i dag heter **Ungdata**."
      ],
      utfordring: [
        "Selvrapporteringsundersøkelser blant ungdom har vist noe overraskende: Det er langt vanligere å gjøre noe ulovlig i ungdomstiden enn politiets tall tyder på. De fleste lovbruddene er likevel små, som naskeri eller skadeverk, og de fleste slutter av seg selv når de blir eldre. Mørketall gjør det også vanskelig å si om kriminaliteten øker eller minker. Hvis politiet bruker mer ressurser på et område, for eksempel narkotika, vil antall registrerte lovbrudd øke – uten at det nødvendigvis skjer flere lovbrudd. Og hvis det blir enklere å anmelde på nett, kan tallene stige fordi flere melder fra. Når du leser at «kriminaliteten øker», bør du derfor spørre: Hva er det egentlig som er målt?"
      ],
      lett: [
        "Mange lovbrudd blir aldri oppdaget eller anmeldt. Det kalles **mørketall**. Narkotika og trafikklovbrudd blir ofte bare oppdaget når politiet kontrollerer. Noen ofre tør ikke anmelde. Forskere spør derfor folk direkte om hva de har opplevd eller gjort. Den største undersøkelsen blant ungdom heter **Ungdata**."
      ],
      stoppOgTenk: "En avis skriver at antallet narkotikasaker har økt kraftig. Hvilke forklaringer kan det finnes på det?"
    },
    {
      del: "Hva er kriminalitet?",
      tittel: "Hvorfor blir noen kriminelle?",
      tekst: [
        "Det finnes ingen enkel forklaring på hvorfor noen bryter loven. Forskere peker på mange [[risikofaktorer]] som kan øke sjansen, for eksempel en vanskelig oppvekst, rusmisbruk, at man har droppet ut av skolen, mangel på jobb og at man har venner som begår lovbrudd. Fattigdom og utenforskap kan også spille inn.",
        "Samtidig finnes det [[beskyttelsesfaktorer]]: trygge voksne, en skole der man trives og mestrer, fritidsaktiviteter og gode venner. De aller fleste som har risikofaktorer, blir aldri kriminelle. Derfor er det viktig å ikke stemple grupper. Forebygging handler om å styrke det som beskytter, særlig for barn og unge."
      ],
      lett: [
        "Det er mange grunner til at noen bryter loven. **Risikofaktorer** kan være en vanskelig oppvekst, rus, at man dropper ut av skolen, eller venner som gjør kriminelle ting. **Beskyttelsesfaktorer** er trygge voksne, en skole der man trives, fritidsaktiviteter og gode venner. De fleste med risikofaktorer blir aldri kriminelle."
      ],
      stoppOgTenk: "Hva tror du er den viktigste beskyttelsesfaktoren for ungdom? Hvorfor?"
    },

    /* ---------- DEL 2 ---------- */
    {
      del: "Fra lovbrudd til dom",
      tittel: "Rettsstaten og vilkårene for straff",
      tekst: [
        "Norge er en [[rettsstat]]. Grunnloven § 96 slår fast at **ingen kan straffes uten lov og dom**. Det betyr at handlingen må ha vært forbudt i loven da den ble gjort, og at en uavhengig domstol må ha behandlet saken. Et annet viktig prinsipp er at man er **uskyldig til det motsatte er bevist**.",
        "Straffeloven sier også hvem som **kan** straffes. For det første må man være fylt **15 år** – dette kalles den kriminelle lavalderen. For det andre må man være **tilregnelig**: Den som var psykotisk da handlingen skjedde, kan ikke straffes, men kan i stedet få tvungen behandling hvis det er fare for nye alvorlige lovbrudd. For det tredje må man ha [[skyld]]. Som regel betyr det at man gjorde handlingen med vilje – med **forsett**. For noen lovbrudd er det nok at man var **uaktsom**, altså at man burde ha forstått at det kunne gå galt.",
        "Man kan også bli straffet for å **medvirke** – for eksempel ved å hjelpe til, holde vakt eller oppmuntre andre til å begå et lovbrudd. Den som forsvarer seg mot et angrep på en rimelig måte, handler i **nødverge** og straffes ikke."
      ],
      lett: [
        "Norge er en **rettsstat**. Ingen kan straffes uten lov og dom. Du er uskyldig til det er bevist at du er skyldig. For å kunne straffes må du være fylt **15 år**, du må forstå hva du gjør, og du må ha **skyld** – som regel at du gjorde det med vilje. Også den som hjelper til med et lovbrudd, kan straffes."
      ],
      stoppOgTenk: "Hvorfor tror du det er viktig at man bare kan straffes for noe som var forbudt da man gjorde det?"
    },
    {
      del: "Fra lovbrudd til dom",
      tittel: "Mistenkt, siktet, tiltalt",
      tekst: [
        "En straffesak starter ofte med at noen [[anmelder|anmeldelse]] et lovbrudd til politiet. Politiet **etterforsker** saken: De avhører vitner, samler bevis og avhører den som er mistenkt. Underveis går personen fra å være **mistenkt** til å bli **siktet** – det vil si at politiet formelt retter mistanken mot vedkommende.",
        "Når saken er ferdig etterforsket, bestemmer [[påtalemyndigheten]] hva som skal skje. De har flere muligheter: Saken kan **henlegges** hvis det ikke er nok bevis. Den mistenkte kan få et [[forelegg]] – et tilbud om å betale en bot uten at saken går til retten. Påtalemyndigheten kan gi **påtaleunnlatelse**, som betyr at man er skyldig, men slipper straff. Saken kan sendes til **konfliktrådet**. Eller påtalemyndigheten kan ta ut **tiltale**, og da går saken til retten.",
        "Påtalemyndigheten skal bare ta ut tiltale når den er **sikker** på at personen er skyldig og kan bevise det. Selv da regnes den [[tiltalte]] som uskyldig helt til en domstol har avgjort saken."
      ],
      utfordring: [
        "Påtalemyndigheten har en annen rolle enn forsvareren. Forsvareren skal bare passe på den tiltaltes interesser. Påtalemyndigheten skal derimot være **objektiv**: Den skal undersøke både det som taler for og det som taler mot at den mistenkte er skyldig, og bare be om straff når den er overbevist om skyld. Påtalemyndigheten består av jurister i politiet (politiadvokater), statsadvokater og Riksadvokaten øverst. Hvis du blir mistenkt for noe, har du rett til å la være å forklare deg og rett til å få vite hva du er mistenkt for. Den siktede har rett til å ha en forsvarer. Er du under 18 år, skal foreldrene eller andre foresatte som hovedregel få beskjed."
      ],
      lett: [
        "En sak starter ofte med en **anmeldelse**. Politiet etterforsker og samler bevis. Så bestemmer **påtalemyndigheten** hva som skal skje: Saken kan henlegges, den mistenkte kan få en bot (et **forelegg**), saken kan sendes til konfliktrådet, eller personen kan bli **tiltalt**. Da går saken til retten."
      ]
    },
    {
      del: "Fra lovbrudd til dom",
      tittel: "I rettssalen",
      tekst: [
        "En [[rettssak]] kan være en **straffesak** eller en **sivil sak**. I en sivil sak er to parter uenige, for eksempel om en oppsigelse eller en kjøpsavtale. I en straffesak står staten, ved påtalemyndigheten, mot den tiltalte.",
        "I en straffesak i tingretten møter du disse rollene: **Dommeren** leder saken. To **meddommere** – vanlige folk som er trukket ut – dømmer sammen med dommeren. **Aktor** er påtalemyndighetens representant og legger fram bevisene mot den tiltalte. **Forsvareren** hjelper den tiltalte. **Fornærmede** er den som er utsatt for lovbruddet, og kan ha egen **bistandsadvokat**. **Vitner** forteller hva de har sett eller vet. Den tiltalte har rett til å forklare seg, men kan også velge å ikke si noe.",
        "Rettssaker er som regel **åpne**, slik at publikum og presse kan følge med. Etter at alle bevis er lagt fram, trekker dommerne seg tilbake og diskuterer saken bak lukkede dører. Hvis det er **rimelig tvil** om den tiltalte er skyldig, skal tvilen komme den tiltalte til gode. Saken ender med en [[dom]]: Den tiltalte blir enten **domfelt** (dømt) eller **frifunnet**."
      ],
      utfordring: [
        "Dommerne skal bare bygge avgjørelsen på det som kommer fram i rettssalen – ikke på det de har lest i avisen. Først stemmer de over om den tiltalte er skyldig. Bare de som stemmer for at personen er skyldig, er med på å bestemme straffen. Hvis dommerne er uenige om straffen, blir resultatet det som er minst strengt for den tiltalte – inntil det blir flertall. En dom skal være begrunnet: Den skal si hva retten mener er bevist, og hvordan bevisene er vurdert. Dette skal sikre at avgjørelsen kan kontrolleres, og at den dømte forstår hvorfor."
      ],
      lett: [
        "I en straffesak leder **dommeren** saken, og to vanlige folk – **meddommere** – dømmer sammen med dommeren. **Aktor** legger fram bevisene. **Forsvareren** hjelper den tiltalte. **Vitner** forteller hva de vet. Hvis det er tvil, skal den tiltalte frifinnes. Saken ender med en **dom**: dømt eller frifunnet."
      ],
      stoppOgTenk: "Hvorfor tror du vanlige folk – meddommere – er med og dømmer, og ikke bare utdannede jurister?"
    },
    {
      del: "Fra lovbrudd til dom",
      tittel: "Anke – tingrett, lagmannsrett og Høyesterett",
      tekst: [
        "Norge har tre nivåer av domstoler. Alle straffesaker starter i **tingretten**. Den som er uenig i dommen – både den tiltalte og påtalemyndigheten – kan [[anke]] til **lagmannsretten**. Hvis anken gjelder spørsmålet om skyld, blir hele saken behandlet på nytt, med to fagdommere og fem meddommere.",
        "Ikke alle anker blir behandlet. I praksis blir over halvparten av ankene i straffesaker stoppet fordi dommerne mener det er klart at anken ikke vil føre fram.",
        "Øverst står **Høyesterett** med fem dommere i hver sak. Høyesterett avgjør ikke om den tiltalte faktisk gjorde det, men ser på om loven er brukt riktig, om saksbehandlingen var riktig, og om straffen er riktig. Høyesterett tar bare inn saker som er prinsipielt viktige. Når en dom ikke lenger kan ankes, er den **rettskraftig**. Les mer om domstolene i temaet «Rettsstaten»."
      ],
      lett: [
        "Norge har tre nivåer av domstoler: **tingretten**, **lagmannsretten** og **Høyesterett**. Den som er uenig i dommen, kan **anke**. Da kan saken bli behandlet på nytt i en høyere domstol. Høyesterett tar bare de viktigste sakene."
      ]
    },

    /* ---------- DEL 3 ---------- */
    {
      del: "Straff",
      tittel: "Hva skal straff oppnå?",
      tekst: [
        "Det finnes ulike syn på hva straff skal være godt for. Ett syn er **gjengjeldelse**: Den som har gjort noe galt, skal lide for det. Et annet er **avskrekking**: Straff skal få folk til å la være å bryte loven. Et tredje mål er å **beskytte samfunnet** ved å holde farlige personer borte. Et fjerde er **rehabilitering**: Den dømte skal få hjelp til å endre seg og leve et lovlydig liv etter soningen.",
        "Når straffen skal avskrekke alle andre i samfunnet, kaller vi det [[allmennprevensjon]]. Når straffen skal hindre at den dømte selv gjør nye lovbrudd, kaller vi det [[individualprevensjon]]. Norske myndigheter mener at straffen skal være **human**, men samtidig så effektiv at samfunnet blir beskyttet."
      ],
      utfordring: [
        "Den italienske tenkeren Cesare Beccaria skrev allerede på 1700-tallet at det viktigste ikke er at straffen er streng, men at den er **sikker** – at det er stor sjanse for å bli tatt. Mange forskere i dag er enige: Risikoen for å bli oppdaget avskrekker mer enn lengden på straffen. Den norske kriminologen Nils Christie mente at staten hadde «stjålet» konfliktene fra partene, og at offer og gjerningsperson oftere burde få møtes og løse saken selv. Ideene hans fikk stor betydning for konfliktrådene."
      ],
      lett: [
        "Straff kan ha fire mål: **gjengjeldelse** (den skyldige skal lide), **avskrekking** (folk skal la være å bryte loven), **beskyttelse** (farlige personer holdes borte) og **rehabilitering** (den dømte skal endre seg). Norge legger stor vekt på at den dømte skal komme tilbake til samfunnet som en lovlydig borger."
      ],
      stoppOgTenk: "Hvilket av de fire målene med straff synes du er viktigst? Begrunn svaret."
    },
    {
      del: "Straff",
      tittel: "Fra bot til forvaring – ulike straffer",
      tekst: [
        "Straffeloven har flere typer straff. Den mildeste er **bot** – å betale penger til staten. Hvor stor boten blir, avhenger av hvor mye penger personen har, bortsett fra for eksempel fartsbøter, som har faste satser.",
        "[[Samfunnsstraff]] betyr at den dømte må gjøre et bestemt antall timer med samfunnsnyttig arbeid og følge et program, i stedet for å sitte i fengsel. **Fengsel** kan være **ubetinget** – da må man sone – eller domstolen kan gi **betinget** fengsel (fullbyrdingsutsettelse). Da slipper man å sone hvis man ikke gjør noe nytt galt i en prøvetid, vanligvis to år. Man kan også miste en rettighet, for eksempel førerkortet.",
        "Fengselsstraff kan vare fra 14 dager til 21 år. For noen få svært alvorlige forbrytelser, som folkemord og terror, er strafferammen 30 år. Hvis en person er svært farlig og det er stor fare for at hen gjør nye alvorlige lovbrudd, kan retten idømme [[forvaring]]. Forvaring kan forlenges med fem år av gangen, så lenge personen regnes som en fare for samfunnet. Dødsstraff ble avskaffet i fredstid i 1902, og helt i 1979."
      ],
      lett: [
        "Den mildeste straffen er **bot** – å betale penger. **Samfunnsstraff** betyr å gjøre samfunnsnyttig arbeid i stedet for å sitte i fengsel. **Betinget fengsel** betyr at man slipper å sone hvis man ikke gjør noe nytt galt. **Fengsel** kan vare opptil 21 år, og 30 år for de aller verste forbrytelsene. Svært farlige personer kan få **forvaring**."
      ]
    },
    {
      del: "Straff",
      tittel: "Norske fengsler – myke eller smarte?",
      tekst: [
        "Norge har rundt 30 fengsler, med omtrent 3000 innsatte. Fengslene har ulike sikkerhetsnivåer: **lukkede fengsler** med høyt sikkerhetsnivå, **åpne fengsler** med lavere sikkerhetsnivå og **overgangsboliger**. Mange begynner i et lukket fengsel og flyttes gradvis til friere forhold mot slutten av straffen. Noen gjennomfører den siste delen hjemme med **fotlenke**.",
        "Norsk kriminalomsorg bygger på det som kalles [[normalitetsprinsippet]]: Livet i fengselet skal ligne mest mulig på livet utenfor. Bortsett fra friheten har de innsatte de samme rettighetene som andre, blant annet til utdanning, arbeid og helsehjelp. Halden fengsel og Bastøy fengsel har fått oppmerksomhet over hele verden for denne tankegangen.",
        "Norge har en av de laveste andelene [[tilbakefall]] i verden. Omtrent én av fem løslatte blir dømt for ny kriminalitet innen to år. I mange andre land er tallet langt høyere. Kritikere mener likevel at norske straffer kan være for milde, og at ofrene ikke blir tatt nok hensyn til. Tilhengere svarer at det beste for ofrene er at det blir færre nye ofre."
      ],
      utfordring: [
        "Fengsel brukes ikke bare til straff. Under etterforskningen kan en mistenkt bli satt i **varetekt** – for eksempel for å hindre at hen ødelegger bevis, rømmer eller gjør nye lovbrudd. Varetekt er ikke straff, og personen regnes fortsatt som uskyldig. FN vedtok i 2015 de såkalte Mandela-reglene, som er minstekrav til hvordan innsatte skal behandles, og Europarådet har egne fengselsregler. Reglene er ikke juridisk bindende, men landene skal rette seg etter dem. Ansatte i norske fengsler tar en toårig, betalt utdanning der de lærer om blant annet juss, sikkerhet, etikk og hvordan de kan hjelpe innsatte tilbake til samfunnet."
      ],
      lett: [
        "Norge har rundt 30 fengsler. Noen er **lukkede** og noen er **åpne**. Livet i fengselet skal ligne mest mulig på livet utenfor. Det kalles **normalitetsprinsippet**. De innsatte skal få skole, arbeid og helsehjelp. Norge har lite **tilbakefall** – få begår ny kriminalitet etter soningen."
      ]
    },

    /* ---------- DEL 4 ---------- */
    {
      del: "Ungdom og kriminalitet",
      tittel: "Kriminell lavalder – når kan du straffes?",
      tekst: [
        "Den [[kriminelle lavalderen|kriminell lavalder]] er alderen man må ha nådd for å kunne straffes. I Norge er den **15 år**. Den var 14 år fram til 1987. Det er alderen **da handlingen skjedde** som teller, ikke alderen når saken kommer opp.",
        "Barn under 15 år kan ikke straffes, men det betyr ikke at ingenting skjer. Politiet kan etterforske saken, og [[barnevernet]] kan sette inn tiltak for å hjelpe barnet og beskytte andre. Politiet kan også ha **bekymringssamtaler** med barnet og foreldrene. Ting som er stjålet, kan bli tatt tilbake, og foreldrene kan i noen tilfeller måtte betale **erstatning** for skader barnet har gjort.",
        "Den kriminelle lavalderen er ulik i ulike land. I de nordiske landene har den lenge vært 15 år, mens den i England er 10 år. FNs barnekomité anbefaler at ingen land bør ha lavere kriminell lavalder enn 14 år. Noen land har diskutert å senke grensen for alvorlige lovbrudd, mens andre mener at barn trenger hjelp, ikke straff."
      ],
      utfordring: [
        "Kriminell lavalder må ikke blandes sammen med **seksuell lavalder**, som er 16 år. Den regelen handler om å beskytte barn: Det er straffbart for andre å ha seksuell kontakt med noen under 16 år. Argumentene for en høy kriminell lavalder er blant annet at barn ikke er like modne som voksne, at hjernen fortsatt utvikler seg gjennom tenårene, og at straff tidlig i livet kan gjøre det vanskeligere å komme seg på rett kjøl. Argumentene for en lavere grense er blant annet at noen barn begår svært alvorlige handlinger, og at ofrene har krav på at samfunnet reagerer. Mange mener at det viktigste ikke er nøyaktig hvor grensen går, men at det skjer noe raskt og riktig – uansett alder."
      ],
      lett: [
        "Den **kriminelle lavalderen** i Norge er **15 år**. Barn under 15 kan ikke straffes. Men politiet kan etterforske, og **barnevernet** kan hjelpe. Politiet kan ha samtaler med barnet og foreldrene. I andre land er grensen annerledes. I England er den 10 år."
      ],
      stoppOgTenk: "Synes du 15 år er en riktig grense? Hvilke argumenter finnes for en høyere eller lavere grense?"
    },
    {
      del: "Ungdom og kriminalitet",
      tittel: "Ungdom mellom 15 og 18 år i rettssystemet",
      tekst: [
        "Alle under 18 år er **barn** etter FNs barnekonvensjon, som er norsk lov. Derfor skal ungdom mellom 15 og 18 år behandles annerledes enn voksne. **Barnets beste** skal alltid være et grunnleggende hensyn.",
        "Ungdom kan bare få fengselsstraff når det er **helt nødvendig**, og aldri mer enn 15 år – selv om loven ellers tillater strengere straff. I 2024 satt bare noen få personer under 18 år i norske fengsler, og de fleste av dem satt i varetekt. De som sitter i fengsel, plasseres normalt i egne **ungdomsenheter** med tett oppfølging.",
        "I stedet for fengsel får ungdom ofte [[ungdomsstraff]] eller **ungdomsoppfølging**. Da møter den unge et team fra **konfliktrådet**, og ofte også offeret, i et [[ungdomsstormøte]]. Sammen lager de en plan med avtaler – for eksempel å gjøre opp for seg, gå på skolen, holde seg unna rus eller delta på et kurs. Dette kalles **gjenopprettende rett**. Mange unge sier at det var mer krevende enn de trodde – men også at det hjalp dem videre."
      ],
      utfordring: [
        "En straff kan følge deg lenge. Mange dommer blir registrert i **strafferegisteret** og kan stå på en **politiattest**. Politiattest kreves blant annet når du skal jobbe med barn, for eksempel i barnehage eller som trener. For ungdom finnes det egne regler om hvor lenge ting står på attesten, og noen saker blir ikke med i det hele tatt. Hensikten er at unge som har gjort dumme ting, skal få en ny sjanse. Samtidig skal barn beskyttes mot personer som kan være farlige. Her må samfunnet veie to viktige hensyn mot hverandre."
      ],
      lett: [
        "Alle under 18 år er **barn** etter FNs barnekonvensjon. Ungdom kan bare få fengsel når det er helt nødvendig, og aldri mer enn 15 år. Ofte får ungdom **ungdomsstraff** i stedet. Da møter de konfliktrådet og ofte offeret, og lager en plan for å gjøre opp for seg og endre seg."
      ]
    },
    {
      del: "Ungdom og kriminalitet",
      tittel: "Ungdom og kriminalitet i dag",
      tekst: [
        "De aller fleste ungdommer begår aldri alvorlig kriminalitet. Undersøkelser som Ungdata viser at det vanligste er mindre lovbrudd, som naskeri, skadeverk eller å kjøre moped uten førerkort. Over tid har andelen unge som sier at de har brutt loven, gått ned.",
        "Etter mange år med nedgang har politiet de siste årene likevel meldt om mer vold og ran blant unge i noen byer. Politiet har også advart om at kriminelle nettverk prøver å **rekruttere ungdom** gjennom sosiale medier, for eksempel med tilbud om «lette penger» for å frakte noe eller gjøre et «oppdrag». De som blir rekruttert, blir ofte utnyttet – og det er de unge som tar risikoen og straffen.",
        "Mye kriminalitet blant unge skjer i dag **på nett**: deling av krenkende bilder og videoer, trusler, netthets og svindel. Å dele et nakenbilde av noen under 18 år er alvorlig kriminalitet – også når den som deler, selv er ung. Hvis du blir utsatt for noe, eller vet om noe som skjer, er det lurt å si fra til en voksen du stoler på, eller til politiet."
      ],
      lett: [
        "De fleste ungdommer gjør aldri noe alvorlig ulovlig. Det vanligste er små lovbrudd. Politiet advarer om at kriminelle prøver å lokke unge med «lette penger» på sosiale medier. Mye kriminalitet skjer på nett, for eksempel deling av bilder og trusler. Å dele nakenbilder av noen under 18 år er alvorlig kriminalitet. Si fra til en voksen du stoler på."
      ],
      stoppOgTenk: "Hva kan du, vennene dine og skolen gjøre hvis noen får et tilbud om «lette penger» på nettet?"
    }
  ],

  tidslinje: [
    { dato: "1274", tekst: "Magnus Lagabøtes landslov innfører fengselsstraff i Norge for første gang." },
    { dato: "1764", tekst: "Cesare Beccaria skriver «Om forbrytelser og straff» og argumenterer mot tortur og dødsstraff." },
    { dato: "1842", tekst: "Norge får sin første straffelov, kriminalloven." },
    { dato: "1902", tekst: "Ny straffelov. Dødsstraff blir avskaffet i fredstid." },
    { dato: "1959", tekst: "Den første norske undersøkelsen der folk selv forteller om lovbrudd de har gjort." },
    { dato: "1979", tekst: "Dødsstraff blir helt avskaffet i Norge, også i krigstid." },
    { dato: "1982", tekst: "Bastøy blir åpent fengsel på en øy i Oslofjorden." },
    { dato: "1987", tekst: "Den kriminelle lavalderen økes fra 14 til 15 år." },
    { dato: "2003", tekst: "FNs barnekonvensjon blir en del av norsk lov." },
    { dato: "2005", tekst: "Den nye straffeloven blir vedtatt." },
    { dato: "2010", tekst: "Halden fengsel åpner og får internasjonal oppmerksomhet." },
    { dato: "2014", tekst: "Ungdomsstraff og ungdomsoppfølging blir innført." },
    { dato: "2015", tekst: "Den nye straffeloven trer i kraft. FN vedtar Mandela-reglene for behandling av innsatte." },
    { dato: "2017", tekst: "Juryordningen i norske straffesaker blir avskaffet." }
  ],

  personer: [
    { navn: "Cesare Beccaria", levde: "1738–1794", rolle: "Italiensk filosof og jurist", tekst: "I boka «Om forbrytelser og straff» fra 1764 argumenterte han mot tortur og dødsstraff. Han mente at straff skulle være forholdsmessig og forutsigbar, og at det var viktigere at straffen var sikker enn at den var streng." },
    { navn: "Nils Christie", levde: "1928–2015", rolle: "Norsk kriminolog", tekst: "Han var professor ved Universitetet i Oslo og en av verdens mest kjente kriminologer. Han kritiserte bruken av fengsel og mente at konflikter burde løses mellom gjerningsperson og offer. Ideene hans fikk stor betydning for konfliktrådene i Norge." }
  ],

  ord: {
    "Kriminalitet": "Handlinger som er forbudt ved lov, og som kan gi straff. Et annet ord er lovbrudd.",
    "mørketall": "Kriminalitet som aldri blir anmeldt eller oppdaget, og som derfor ikke kommer med i statistikken.",
    "risikofaktorer": "Forhold som øker sjansen for at noen skal få problemer, for eksempel begå lovbrudd.",
    "beskyttelsesfaktorer": "Forhold som minsker sjansen for at noen skal få problemer, for eksempel trygge voksne og gode venner.",
    "rettsstat": "En stat der alle, også myndighetene, må følge lovene, og der uavhengige domstoler avgjør saker.",
    "skyld": "At man har gjort en straffbar handling med vilje (forsett) eller ved å være uforsiktig (uaktsomhet).",
    "anmeldelse": "Når man melder fra til politiet om et mulig lovbrudd.",
    "påtalemyndigheten": "Jurister i politiet og statsadvokatene, som bestemmer om en sak skal føres for retten, og som er anklager i retten.",
    "forelegg": "Et tilbud fra påtalemyndigheten om å betale en bot, slik at saken ikke går til retten.",
    "tiltalte": "En person som påtalemyndigheten har anklaget for et lovbrudd, og som saken i retten gjelder.",
    "rettssak": "En sak som behandles i en domstol. Det finnes straffesaker og sivile saker.",
    "dom": "Domstolens avgjørelse i en sak. I en straffesak blir den tiltalte enten dømt eller frifunnet.",
    "anke": "Å be en høyere domstol om å behandle en sak på nytt.",
    "allmennprevensjon": "At straff skal avskrekke alle i samfunnet fra å begå lovbrudd.",
    "individualprevensjon": "At straff skal hindre at den dømte selv begår nye lovbrudd.",
    "Samfunnsstraff": "En straff der den dømte gjør samfunnsnyttig arbeid og følger et program i stedet for å sitte i fengsel.",
    "forvaring": "En tidsubestemt straff for svært farlige personer, som kan forlenges så lenge de regnes som en fare for samfunnet.",
    "normalitetsprinsippet": "Prinsippet om at livet i fengsel skal ligne mest mulig på livet utenfor.",
    "tilbakefall": "Når en person som har sonet en straff, begår ny kriminalitet.",
    "kriminell lavalder": "Den laveste alderen man kan straffes for lovbrudd. I Norge er den 15 år.",
    "barnevernet": "Den delen av kommunen som skal sørge for at barn og unge som trenger det, får hjelp og omsorg.",
    "ungdomsstraff": "En straff for unge mellom 15 og 18 år, der den unge gjennom konfliktrådet lager en plan for å gjøre opp for seg og endre seg.",
    "ungdomsstormøte": "Et møte i konfliktrådet der den unge lovbryteren, familien, offeret og andre lager en plan sammen."
  },

  sammendrag: [
    "Kriminalitet er handlinger som er forbudt ved lov. Mye blir aldri anmeldt eller oppdaget (mørketall).",
    "Risikofaktorer og beskyttelsesfaktorer påvirker om noen begår lovbrudd.",
    "Ingen kan straffes uten lov og dom. For å straffes må man være fylt 15 år, være tilregnelig og ha skyld.",
    "Politiet etterforsker, og påtalemyndigheten avgjør om saken skal henlegges, gi forelegg, gå til konfliktrådet eller føre til tiltale.",
    "I retten er man uskyldig til det motsatte er bevist, og tvil skal komme den tiltalte til gode.",
    "Saker kan ankes fra tingretten til lagmannsretten og Høyesterett.",
    "Straffene går fra bot og samfunnsstraff til fengsel og forvaring. Norge har lavt tilbakefall.",
    "Barn under 15 kan ikke straffes. Ungdom mellom 15 og 18 skal bare få fengsel når det er helt nødvendig, og får ofte ungdomsstraff."
  ],

  oppgaver: {
    1: {
      finn: [
        "Hva er den kriminelle lavalderen i Norge?",
        "Hva heter de tre nivåene av domstoler i Norge?",
        "Nevn tre ulike typer straff.",
        "Hvem er aktor, og hvem er forsvarer?"
      ],
      forsta: [
        "Forklar med egne ord hva mørketall er.",
        "Forklar hva det betyr at man er uskyldig til det motsatte er bevist.",
        "Hva skjer hvis en 14-åring gjør noe ulovlig?"
      ],
      diskuter: [
        { tekst: "Hva kan skolen gjøre for å forebygge kriminalitet blant unge? Lag en liste sammen.", partner: true }
      ]
    },
    2: {
      finn: [
        "Finn tre risikofaktorer og tre beskyttelsesfaktorer.",
        "Finn de fem tingene påtalemyndigheten kan gjøre når en sak er ferdig etterforsket.",
        "Finn tre måter ungdom under 18 år blir behandlet annerledes enn voksne på."
      ],
      forsta: [
        "Forklar hva som skjer i en straffesak, fra anmeldelse til dom.",
        "Forklar forskjellen på allmennprevensjon og individualprevensjon.",
        "Forklar hvorfor kriminalstatistikken ikke gir et helt riktig bilde av kriminaliteten."
      ],
      diskuter: [
        { tekst: "Er norske fengsler for snille? Finn argumenter for og mot.", partner: true },
        { tekst: "Rollespill: Fordel rollene dommer, meddommere, aktor, forsvarer, tiltalt og vitne i en oppdiktet sak om en stjålet elsparkesykkel.", partner: true }
      ]
    },
    3: {
      finn: [
        "Bruk minst tre avsnitt til å forklare hvordan rettsstaten beskytter både ofre og mistenkte."
      ],
      forsta: [
        "Sammenlign det norske synet på straff med et land som har strengere straffer, for eksempel USA. Hvilke mål med straff legger de vekt på?",
        "Sammenlign ungdomsstraff og fengsel. Hvilke fordeler og ulemper har de for den unge, for offeret og for samfunnet?"
      ],
      diskuter: [
        "«Den kriminelle lavalderen bør senkes for alvorlige lovbrudd.» Drøft påstanden.",
        "«Det viktigste målet med straff er at den dømte ikke begår ny kriminalitet.» Drøft påstanden.",
        "Eksamensøving: Lag en god problemstilling om ungdom og kriminalitet. Skriv tre punkter du ville tatt med."
      ]
    }
  },

  kobletTil: ["sf8-rettsstaten", "sf10-fn-menneskerettigheter", "sf10-konfliktlosning", "sf9-medier-pavirkning", "sf10-demokrati-diktatur"],

  kilder: [
    { tittel: "Store norske leksikon: kriminalitet", url: "https://snl.no/kriminalitet" },
    { tittel: "Store norske leksikon: mørketall", url: "https://snl.no/m%C3%B8rketall" },
    { tittel: "Store norske leksikon: kriminell lavalder", url: "https://snl.no/kriminell_lavalder" },
    { tittel: "Store norske leksikon: straffeloven", url: "https://snl.no/straffeloven" },
    { tittel: "Store norske leksikon: straffeprosess", url: "https://snl.no/straffeprosess" },
    { tittel: "Store norske leksikon: straffesak", url: "https://snl.no/straffesak" },
    { tittel: "Store norske leksikon: tiltalt", url: "https://snl.no/tiltalt" },
    { tittel: "Store norske leksikon: rettssak", url: "https://snl.no/rettssak" },
    { tittel: "Store norske leksikon: dom (jus)", url: "https://snl.no/dom_-_jus" },
    { tittel: "Store norske leksikon: fengsel", url: "https://snl.no/fengsel" },
    { tittel: "Kriminalomsorgen", url: "https://www.kriminalomsorgen.no/" },
    { tittel: "Domstolene i Norge", url: "https://www.domstol.no/" },
    { tittel: "Ungdata", url: "https://www.ungdata.no/" }
  ],

  kontroller: [
    "Strafferammer: 14 dager–21 år; 30 år for folkemord, forbrytelser mot menneskeheten, krigsforbrytelser og visse terrorhandlinger (SNL).",
    "Under 18 år: fengsel bare når særlig påkrevd, maks 15 år (straffeloven § 33, SNL).",
    "Kriminell lavalder 15 år fra 1987 (før 14), straffeloven § 20 (SNL).",
    "FNs barnekomité (General Comment 24, 2019) anbefaler minst 14 år; England og Wales 10 år.",
    "Foreldrenes erstatningsansvar for skader barn gjør (skadeserstatningsloven § 1-2) – formulert som «i noen tilfeller».",
    "Ni barn under 18 i norske fengsler i mai 2024, to på dom og sju i varetekt (SNL) – teksten sier «noen få».",
    "Fengsler: 31 fengsler og ca. 3060 innsatte i 2024 (SNL) – teksten sier «rundt 30» og «omtrent 3000».",
    "Over halvparten av ankene i straffesaker nektes fremmet (SNL).",
    "Juryen avskaffet 2017 (SNL); Mandela-reglene 2015.",
    "Tilbakefall: ca. 20 % innen to år (Kriminalomsorgen/SSB, varierer med målemåte).",
    "Ungdomsstraff/-oppfølging fra 1.7.2014; ungdomsstormøte i konfliktrådet.",
    "Politiets meldinger om økning i vold og ran blant unge og rekruttering via sosiale medier (2022–2025) – sjekk at formuleringen fortsatt stemmer.",
    "Politiattest for unge: egne regler (begrenset politiattest) – teksten er holdt generell.",
    "Dødsstraff: straffeloven 1902 (fredstid); militær straffelov endret 1979.",
    "Første selvrapporteringsstudie i Norge 1959 (SNL)."
  ]
};
