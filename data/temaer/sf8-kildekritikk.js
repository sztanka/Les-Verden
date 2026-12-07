/* Tema: Kildekritikk og kritisk tenkning (samfunnsfag – samfunnskunnskap, 8. trinn)
   Grunnleggende innføring. «Medier og påvirkning» og «Digital dømmekraft» (9. trinn) går dypere
   i algoritmer, filterbobler og ekkokamre – her er de bare kort forklart.
   Utvidet desember 2026 til et mellomstort tema i fire deler med tekst på tre nivåer.
   Faktagrunnlag: Store norske leksikon (kilde, kildekritikk, primærkilder, sekundærkilder, levning,
   beretning, falske nyheter, deepfake, algoritme, filterboble, ekkokammer, kunstig intelligens) og
   Norgeshistorie.no (Kildekritikk og kildegransking). Bare brukt som faktagrunnlag – all tekst er
   skrevet med egne ord.
   Formatering: se forklaringen øverst i sf8-industrielle-revolusjonen.js */

window.LV = window.LV || {};
window.LV.tema = {
  id: "sf8-kildekritikk",
  fag: "samfunnsfag",
  trinn: 8,
  sprak: "nb",
  tittel: "Kildekritikk og kritisk tenkning",

  ingress: "Har du noen gang delt noe på nettet som viste seg å være feil? Det har de fleste. Hver dag møter vi tusenvis av påstander – i videoer, artikler, reklame, meldinger fra venner og svar fra chatboter. Noe er sant, noe er feil, og noe er laget for å lure oss. Kildekritikk er verktøykassen du trenger for å skille mellom dem – enten du leser et brev fra 1800-tallet eller en video du fikk tilsendt i går.",

  maal: [
    "forklare hva en kilde er, og skille mellom primærkilder og sekundærkilder",
    "bruke kildekritiske spørsmål og modeller til å vurdere hvor pålitelig en kilde er",
    "forklare hva falske nyheter, deepfakes og filterbobler er, og hvordan man kan avsløre dem",
    "drøfte hvorfor kritisk tenkning er viktig, både på skolen og i et demokrati"
  ],

  startsporsmal: "Tenk på noe du har lest eller sett på nettet den siste uka. Hvordan vet du om det var sant?",

  avsnitt: [
    // =========================================================
    // DEL 1: HVA ER EN KILDE?
    // =========================================================
    {
      del: "Hva er en kilde?",
      tittel: "Hva er en kilde?",
      lett: [
        "En **kilde** er der vi henter **informasjon** fra.",
        "Det kan være en bok, en nettside, en avis, en video, et intervju, en statistikk eller et gammelt brev.",
        "Også **personer** kan være kilder, for eksempel en som har sett noe skje.",
        "Det er lurt å skille mellom **hvem** som sier noe, og **hva** som blir sagt."
      ],
      tekst: [
        "En [[kilde]] er der vi henter kunnskap eller informasjon fra. Det kan være en bok, en nettside, en avisartikkel, en video, en podkast, et intervju, en statistikk, et bilde eller et gammelt brev. Også personer kan være kilder – for eksempel en lege som uttaler seg om helse, eller et vitne som så en ulykke.",
        "Det er vanlig å skille mellom **kilden** – hvem som sier eller lager noe – og **kildematerialet** – det som faktisk blir sagt, skrevet eller vist. Når du ser en video på nettet, er kilden personen eller kontoen som har laget den, mens kildematerialet er selve videoen. For å vurdere en kilde må du se på begge deler."
      ],
      utfordring: [
        "Lag en liste over alle kildene du har brukt i dag – også de du ikke tenkte på som kilder, som foreldre, venner, reklameplakater og varslinger på mobilen. Hvilke stolte du mest på? Hvorfor?",
        "Kan en kilde være god til ett formål og dårlig til et annet? Tenk på en reklamefilm for en ny mobil: Hva kan den fortelle deg, og hva kan den ikke fortelle deg?"
      ]
    },
    {
      del: "Hva er en kilde?",
      tittel: "Primærkilder og sekundærkilder",
      lett: [
        "En **primærkilde** er laget av noen som **var der** da noe skjedde. For eksempel en dagbok, et brev eller et bilde.",
        "En **sekundærkilde** er laget **senere** av noen som har studert primærkildene. For eksempel en lærebok eller en dokumentarfilm.",
        "Begge typene er nyttige. Men de må brukes på **ulike måter**."
      ],
      tekst: [
        "Historikere skiller mellom [[primærkilder|primærkilde]] og [[sekundærkilder|sekundærkilde]]. En primærkilde er det originale materialet fra tiden man studerer: brev, dagbøker, lover, kirkebøker, aviser, fotografier eller gjenstander. En sekundærkilde er en tolkning av primærkildene, skrevet eller laget senere – for eksempel en lærebok, en leksikonartikkel, en podkast eller en historisk film.",
        "Et dagbokinnlegg fra en soldat under andre verdenskrig er en primærkilde. En lærebok om andre verdenskrig er en sekundærkilde. Primærkilden er nærmere det som skjedde, men viser bare én persons opplevelse. Sekundærkilden gir oversikt, men bygger på noen andres tolkning. Ulike sekundærkilder kan derfor si ulike ting om det samme – fordi forfatterne har tolket kildene forskjellig.",
        "Også i nyheter skiller vi mellom førstehånds- og andrehåndsinformasjon. Et **førstehåndsvitne** har sett hendelsen selv. En **andrehåndskilde** gjenforteller det noen andre har sagt. Jo flere ledd en historie har gått gjennom, jo større er sjansen for at noe er endret på veien – akkurat som i leken «hviskeleken»."
      ],
      utfordring: [
        "Wikipedia og Store norske leksikon er sekundærkilder. Hvorfor kan det likevel være lurt å starte der når du skal lære om et nytt tema? Og hvorfor bør du ikke stoppe der?",
        "Finn en primærkilde fra et tema du har jobbet med i historie, for eksempel et bilde, et brev eller en plakat. Hva kan den fortelle deg som en lærebok ikke kan?"
      ],
      stoppOgTenk: "Hvorfor kan to lærebøker si forskjellige ting om den samme hendelsen?"
    },
    {
      del: "Hva er en kilde?",
      tittel: "Levning eller beretning? Det kommer an på spørsmålet",
      lett: [
        "En kilde kan brukes på to måter.",
        "Som **beretning**: Vi ser på **hva kilden forteller** om en hendelse.",
        "Som **levning**: Vi ser på hva kilden sier om **tiden den ble laget i**.",
        "En propagandaplakat lyver kanskje om hva som skjedde. Men den viser hvordan makthaverne ville **påvirke** folk."
      ],
      tekst: [
        "Historikere sier at en kilde kan brukes på to måter. Når vi bruker en kilde som [[beretning]], ser vi på det den forteller om en hendelse: Hva skjedde? En avisartikkel fra 1905 om unionsoppløsningen er en beretning. Da må vi spørre om avisen visste hva den skrev om, og om den kan ha vært farget av egne meninger.",
        "Når vi bruker en kilde som [[levning]], ser vi på hva kilden i seg selv forteller om tiden den ble laget i – uansett om innholdet er sant. Den samme avisen kan vise oss hvordan folk skrev i 1905, hvilke annonser som var vanlige, og hvilke saker som ble regnet som viktige. Også gjenstander er levninger: En runestein, en gammel frakk på et museum eller en mobiltelefon fra 2007.",
        "Derfor sier mange historikere at en kilde ikke er god eller dårlig i seg selv. Det kommer an på **spørsmålet** du stiller. En propagandaplakat fra 1940 er en dårlig kilde til hva som faktisk skjedde, men en svært god kilde til hvordan makthaverne ville påvirke folk."
      ],
      utfordring: [
        "Tenk deg at en historiker om hundre år finner TikTok-kontoen din. Hva kan den fortelle som beretning? Hva kan den fortelle som levning – om deg og om tiden vi lever i?",
        "Kan en kilde som lyver, likevel være nyttig? Bruk begrepene levning og beretning i svaret ditt."
      ],
      stoppOgTenk: "Hva kan en gammel skolebok fortelle oss om skolen den gang – selv om noe av innholdet er feil?"
    },

    // =========================================================
    // DEL 2: VERKTØY FOR KILDEKRITIKK
    // =========================================================
    {
      del: "Verktøy for kildekritikk",
      tittel: "Hva er kildekritikk?",
      lett: [
        "**Kildekritikk** betyr å **vurdere** hvor mye vi kan stole på en kilde.",
        "Det betyr ikke å tro at alt er **løgn**.",
        "Det betyr å stille **gode spørsmål** før vi tror på noe.",
        "Historikere, journalister og forskere bruker kildekritikk hver dag. Det kan du også."
      ],
      tekst: [
        "[[Kildekritikk|kildekritikk]] betyr å vurdere hvor pålitelig og relevant en kilde er. I sin enkleste form handler det om to spørsmål: **Hvem er kilden?** og **Hvor troverdig er det som blir sagt akkurat her?** Kildekritikk handler ikke om å være negativ eller å tro at alt er løgn. Det handler om å stille gode spørsmål før man stoler på noe, og om å finne ut **hvor mye** man kan stole på det.",
        "Kildekritikken ble utviklet av historikere på 1800-tallet. Den tyske historikeren **Leopold von Ranke** mente at historikere skulle finne ut hvordan det egentlig var, ved å bygge på kilder som sto nær det som skjedde. I dag bruker også journalister, forskere, politi og domstoler kildekritikk. Journalister i redaktørstyrte medier skal for eksempel sjekke opplysninger med flere kilder før de publiserer.",
        "Kildekritikk er ikke bare for eksperter. Hver gang du lurer på om en video er ekte, om en anmeldelse er kjøpt eller om en melding fra «banken» er svindel, driver du med kildekritikk."
      ],
      utfordring: [
        "Kildekritikk kan bli til overdrevet mistenksomhet: «Alt er løgn, man kan ikke stole på noen.» Hvorfor er det også et problem? Hva skjer i et samfunn der ingen stoler på noen kilder?",
        "Hvordan jobber en journalist i en redaktørstyrt avis annerledes enn en influenser når det gjelder å sjekke kilder? Du kan lese mer i temaet «Medier og påvirkning»."
      ]
    },
    {
      del: "Verktøy for kildekritikk",
      tittel: "Fem kildekritiske spørsmål",
      lett: [
        "**1. Hvem står bak?** En avis, en forsker, et firma eller en anonym konto?",
        "**2. Hvorfor er det laget?** For å informere, underholde, selge eller overbevise?",
        "**3. Når ble det laget?** Kan det være utdatert?",
        "**4. Hva sier andre kilder?** Finner du det samme andre steder?",
        "**5. Hvordan er det laget?** Er det fakta og kilder – eller mest følelser og utropstegn?"
      ],
      tekst: [
        "**1. Hvem står bak?** Er det en kjent avis, en forsker, en offentlig etat, et firma, en privatperson eller en anonym konto? Har avsenderen kunnskap om temaet? **2. Hvorfor er dette laget?** Vil avsenderen informere, underholde, selge noe eller overbevise deg om en mening?",
        "**3. Når ble det laget?** Er informasjonen oppdatert, eller kan den være utdatert? En nyhet fra fem år siden kan bli delt som om den var ny. **4. Hva sier andre kilder?** Finner du den samme informasjonen hos andre, uavhengige og pålitelige kilder? Dette kalles å [[kryssjekke]]. **5. Hvordan er det laget?** Er det henvisninger til kilder, tall og fakta? Eller er det mest sterke følelser, store bokstaver og utropstegn?",
        "Et godt triks på nett er å **gå ut av siden**. I stedet for å lese videre på en side du ikke kjenner, åpner du en ny fane og søker etter hvem som står bak siden, og hva andre sier om saken. Faktasjekkere gjør nettopp dette."
      ],
      utfordring: [
        "Ta en nyhet eller en video du har sett nylig, og gå gjennom de fem spørsmålene. Hvilket spørsmål var vanskeligst å svare på? Hvorfor?",
        "Hvorfor tror du det å «gå ut av siden» ofte fungerer bedre enn å lese siden selv svært nøye?"
      ],
      stoppOgTenk: "Hvilket av de fem spørsmålene tror du er det viktigste? Hvorfor?"
    },
    {
      del: "Verktøy for kildekritikk",
      tittel: "TONE-modellen og nærhet",
      lett: [
        "**TONE** er en huskeregel for kildekritikk.",
        "**T** – **Troverdighet**: Er kilden til å stole på?",
        "**O** – **Objektivitet**: Er kilden nøytral?",
        "**N** – **Nøyaktighet**: Er det feil eller slurv?",
        "**E** – **Egnethet**: Gir kilden svar på det du lurer på?",
        "Det hjelper også å spørre: Hvor **nær** var kilden det som skjedde?"
      ],
      tekst: [
        "En kjent huskeregel i kildekritikken er [[TONE-modellen]]. **T** står for **troverdighet**: Er kilden til å stole på? Har den kunnskap, og har den tidligere vært pålitelig? **O** står for **objektivitet**: Er kilden nøytral, eller har den en interesse i saken? **N** står for **nøyaktighet**: Finner du spor av juks, slurv eller feil? **E** står for **egnethet**: Gir kilden svar på det du faktisk lurer på?",
        "Historikere stiller også spørsmål om **nærhet**. Hvor nær i **tid** ble kilden laget? Et brev skrevet samme dag som en hendelse er ofte mer pålitelig enn en fortelling nedskrevet femti år senere. Hvor nær i **sted** var den som laget kilden? Var hen selv til stede, eller hørte hen det fra andre?",
        "Ingen kilde er helt nøytral. Alle som lager noe, har et ståsted. Det betyr ikke at kilden er ubrukelig, men at du må vite om ståstedet når du leser."
      ],
      utfordring: [
        "Velg to kilder om samme sak, for eksempel en nyhetsartikkel og et innlegg fra en interesseorganisasjon. Vurder begge med TONE-modellen. Kom kildene ut likt?",
        "Hvorfor kan en person som var med på en hendelse, både være den beste og den minst nøytrale kilden?"
      ]
    },
    {
      del: "Verktøy for kildekritikk",
      tittel: "Fakta, meninger og propaganda",
      lett: [
        "**Fakta** er påstander som kan **sjekkes**. For eksempel: «Norge har 169 stortingsrepresentanter.»",
        "**Meninger** er hva noen **synes**. For eksempel: «Stortinget burde ha færre representanter.»",
        "Mange tekster blander fakta og meninger.",
        "**Propaganda** er ensidig informasjon som skal påvirke hva folk mener og gjør."
      ],
      tekst: [
        "Et viktig skille er mellom [[fakta]] og meninger. Fakta er påstander som kan sjekkes og bevises, for eksempel «Norge har 169 stortingsrepresentanter». Meninger er vurderinger, for eksempel «Stortinget burde ha færre representanter». Mange tekster blander fakta og meninger. En god leser legger merke til hva som er hva.",
        "[[Propaganda|propaganda]] er ensidig informasjon som spres for å påvirke hva folk mener og gjør. Propaganda velger ut fakta som passer, utelater det som ikke passer, og spiller på følelser som frykt, sinne og stolthet. Diktaturer bruker propaganda systematisk, men også i demokratier finnes det ensidig informasjon, for eksempel i valgkamper og reklame."
      ],
      utfordring: [
        "Finn en avisartikkel og en kommentar eller et leserinnlegg om samme sak. Marker fakta med én farge og meninger med en annen. Hva oppdager du?",
        "Hvorfor tror du propaganda ofte spiller på følelser i stedet for fakta?"
      ]
    },

    // =========================================================
    // DEL 3: KILDEKRITIKK PÅ NETT
    // =========================================================
    {
      del: "Kildekritikk på nett",
      tittel: "Falske nyheter",
      lett: [
        "**Falske nyheter** ser ut som ekte nyheter, men er laget for å **lure** deg.",
        "De kan spres for å tjene **penger** på klikk, for å påvirke **politikk** eller bare for å skape kaos.",
        "**Satire** er noe annet. Satire er humor som ikke later som om det er sant.",
        "Falske nyheter spiller ofte på sterke **følelser**. Stopp opp før du deler."
      ],
      tekst: [
        "[[Falske nyheter|falske nyheter]] er saker som ser ut som ekte nyheter, men der hensikten er å villede. De bruker vanlige journalistiske virkemidler – overskrifter, bilder, «sitater» og tall – for å virke troverdige. Noen lages for å tjene penger på klikk og annonser, andre for å påvirke politikk eller valg, og noen bare for å skape forvirring og mistillit. Falske nyheter har en lang historie, men internett og sosiale medier har gjort det mye lettere å lage og spre dem. I 2016 ble «fake news» kåret til årets ord i Australia.",
        "Falske nyheter må ikke blandes sammen med **satire**, som er humor som spiller på nyheter uten å late som om den er sann, eller med vanlige feil som ærlige medier retter når de oppdager dem. Det som skiller falske nyheter, er at de er laget for å lure.",
        "Falske nyheter spiller ofte på sterke følelser: sinne, frykt eller sjokk. Det gjør at vi får lyst til å dele med en gang. Et godt råd er derfor: **Stopp opp før du deler.** Spør deg selv hvem som står bak, og sjekk om seriøse medier har omtalt saken. I Norge jobber faktasjekkere, som **Faktisk.no**, hver dag med å sjekke påstander som sprer seg."
      ],
      utfordring: [
        "Forskning har vist at falske nyheter ofte sprer seg raskere enn ekte nyheter i sosiale medier. Hvorfor tror du det er slik?",
        "Gå inn på Faktisk.no og finn en påstand de har sjekket nylig. Hvordan gikk de fram? Hvilke kilder brukte de?"
      ],
      stoppOgTenk: "Hvorfor gjør sterke følelser at vi deler raskere?"
    },
    {
      del: "Kildekritikk på nett",
      tittel: "Algoritmer og filterbobler",
      lett: [
        "En **algoritme** er en oppskrift som en datamaskin følger.",
        "I sosiale medier bestemmer algoritmer hva **du** får se.",
        "Du får mer av det du allerede har sett på og likt.",
        "Da kan du havne i en **filterboble**, der du bare ser det du er enig i."
      ],
      tekst: [
        "En [[algoritme]] er en nøyaktig oppskrift for å løse en oppgave – akkurat som en matoppskrift eller reglene for å dele tall. Ordet kommer fra navnet på den arabiske matematikeren al-Khwarizmi, som levde rundt år 820. Alle dataprogrammer er bygd på algoritmer.",
        "I sosiale medier og søkemotorer bestemmer algoritmer hva du får se. De bruker informasjon om hva du har klikket på, sett lenge på og likt før, for å vise deg mer av det samme. Det kan være praktisk, men det kan også gjøre at du havner i en [[filterboble]]: Du får stadig bekreftet det du allerede mener, mens annen informasjon blir sortert bort uten at du merker det.",
        "Et beslektet begrep er [[ekkokammer]]: Et sted der folk med like meninger hører de samme synspunktene sagt igjen og igjen, slik at de blir enda sikrere på at de har rett. Ekkokamre kan gi fellesskap, men også gjøre det vanskeligere å forstå folk som tenker annerledes. Du kan lære mer om dette i temaene «Medier og påvirkning» og «Digital dømmekraft» på 9. trinn."
      ],
      utfordring: [
        "Sammenlign det du ser i feeden din med det en klassekamerat ser. Hvor like er de? Hva tror du algoritmen vet om dere?",
        "Hva kan du gjøre for å komme ut av en filterboble? Lag tre konkrete råd."
      ]
    },
    {
      del: "Kildekritikk på nett",
      tittel: "Kunstig intelligens og deepfakes",
      lett: [
        "Med **kunstig intelligens** (KI) kan man lage tekst, bilder, lyd og video som ser **ekte** ut.",
        "**Chatboter** kan gi svar som høres sikre ut, men som er **feil**. De kan til og med finne opp kilder.",
        "En **deepfake** er en falsk video eller et falskt lydopptak laget med KI.",
        "Se etter **rare detaljer**, bruk **omvendt bildesøk** og sjekk om seriøse medier har omtalt saken."
      ],
      tekst: [
        "[[Kunstig intelligens]] (KI) er teknologi som gjør at datamaskiner kan løse oppgaver vi forbinder med intelligens, som å forstå språk, gjenkjenne bilder og lære av erfaring. Etter at chatboten ChatGPT ble lansert i slutten av 2022, har KI blitt en del av hverdagen for mange. Chatboter kan være nyttige, men de kan gi svar som høres sikre ut og likevel er feil. Noen ganger finner de til og med opp kilder som ikke finnes. Derfor må du være like kritisk til svar fra KI som til andre kilder – og alltid sjekke viktige opplysninger et annet sted.",
        "En [[deepfake]] er et bilde, en video eller et lydopptak som er laget eller manipulert med KI, slik at det ser ut som noen har sagt eller gjort noe de aldri har gjort. Deepfakes av politikere og kjente personer har spredt seg til millioner av mennesker på kort tid. De kan også brukes til mobbing og svindel – for eksempel falske lydopptak der noen later som de er et familiemedlem som trenger penger.",
        "For å avsløre falske bilder og videoer kan du se etter rare detaljer, som hender med feil antall fingre, tekst som ikke gir mening, skygger som går i feil retning eller munnbevegelser som ikke passer til lyden. Du kan bruke **omvendt bildesøk** for å finne ut hvor et bilde først ble publisert. Og du kan sjekke om seriøse medier har omtalt saken. Men KI blir stadig bedre, og det blir vanskeligere å se forskjell med det blotte øye. Da blir det enda viktigere å spørre: Hvem står bak, og hvor kommer dette fra?"
      ],
      utfordring: [
        "Hvis du bruker en chatbot i skolearbeid, hvordan kan du sjekke at svaret er riktig? Lag en sjekkliste med minst tre punkter.",
        "Deepfakes kan gjøre at folk slutter å tro på ekte videoer også – fordi «alt kan være falskt». Hvorfor kan det være farlig for et demokrati?"
      ],
      stoppOgTenk: "Hvordan ville du sjekket om en video av en kjent person er ekte?"
    },

    // =========================================================
    // DEL 4: Å TENKE KRITISK
    // =========================================================
    {
      del: "Å tenke kritisk",
      tittel: "Når vi lurer oss selv",
      lett: [
        "Også **hjernen vår** kan lure oss.",
        "Vi tror lettere på det som passer med det vi **allerede mener**. Det kalles **bekreftelsesfeil**.",
        "Vi stoler mer på det vi har sett **mange ganger**, og på det **venner** deler.",
        "Kritisk tenkning betyr å være klar over dette – og å være villig til å **endre mening**."
      ],
      tekst: [
        "Kildekritikk handler ikke bare om andre. Også vår egen hjerne kan lure oss. Vi har en tendens til å tro på det som bekrefter det vi allerede mener, og avvise det som går imot. Dette kalles [[bekreftelsesfeil]]. Hvis du er sikker på at laget ditt er best, vil du lettere legge merke til nyheter som viser det.",
        "Vi stoler også mer på det vi har sett mange ganger, og på det venner deler. Derfor kan rykter spre seg raskt, selv om de er feil. Kritisk tenkning betyr å være klar over slike feller, og å være villig til å endre mening når man får gode argumenter eller ny kunnskap.",
        "Den greske filosofen **Sokrates** gikk rundt i Athen for 2400 år siden og stilte folk spørsmål for å få dem til å tenke over det de trodde de visste. Han mente at den som vet at han ikke vet alt, er klokere enn den som tror han vet alt. Det er fortsatt et godt utgangspunkt for kritisk tenkning."
      ],
      utfordring: [
        "Tenk på en sak der du har en sterk mening. Finn det beste argumentet for det motsatte synet. Var det vanskelig? Hvorfor?",
        "Hvorfor er det så vanskelig å innrømme at man har tatt feil? Hva kan gjøre det lettere – for deg selv og for andre?"
      ],
      stoppOgTenk: "Har du noen gang endret mening om noe fordi du fikk vite mer? Hva var det?"
    },
    {
      del: "Å tenke kritisk",
      tittel: "Hvorfor er dette viktig?",
      lett: [
        "I et **demokrati** skal folk være med og bestemme. Da må de vite hva som er **sant**.",
        "Hvis folk ikke vet hva som er sant, kan de lett bli **lurt**.",
        "På skolen bruker du kildekritikk når du skriver fagtekster og holder presentasjoner.",
        "Husk alltid å skrive hvilke **kilder** du har brukt."
      ],
      tekst: [
        "I et demokrati skal innbyggerne være med og bestemme. Da må de ha tilgang til pålitelig informasjon og kunne vurdere den kritisk. Hvis folk ikke vet hva som er sant, kan de lett bli manipulert, og tilliten mellom mennesker kan bli svekket. Kildekritikk er derfor ikke bare en skoleferdighet – det er en del av å være en aktiv samfunnsborger.",
        "På skolen bruker du kildekritikk når du skriver fagtekster og forbereder presentasjoner. Husk alltid å oppgi kildene dine, med tittel, forfatter eller avsender og nettadresse, slik at andre kan sjekke dem. Hvis du har brukt KI, skal du også si fra om det. Å skrive av andres tekst uten å si hvor den kommer fra, kalles **plagiat** og regnes som fusk.",
        "Vil du lære mer om hvordan medier, algoritmer og reklame påvirker oss, kan du lese temaene **Medier og påvirkning** og **Digital dømmekraft** på 9. trinn."
      ],
      utfordring: [
        "«Kildekritikk er den viktigste ferdigheten du lærer på skolen.» Drøft påstanden.",
        "Lag en kildeliste for en fagtekst du har skrevet nylig. Hvilke kilder brukte du? Hvor gode var de etter TONE-modellen?"
      ]
    }
  ],

  tidslinje: [
    { dato: "ca. 400 fvt.", tekst: "Sokrates utfordrer folk i Athen til å tenke kritisk over det de tror de vet." },
    { dato: "ca. 820 evt.", tekst: "Matematikeren al-Khwarizmi skriver om regnemetoder. Navnet hans gir oss ordet algoritme." },
    { dato: "1450-tallet", tekst: "Boktrykkerkunsten gjør det mulig å spre tekster – og propaganda – raskt." },
    { dato: "1800-tallet", tekst: "Historikere som Leopold von Ranke utvikler den moderne kildekritikken." },
    { dato: "2016", tekst: "«Fake news» blir kåret til årets ord i Australia." },
    { dato: "2017", tekst: "Faktisk.no starter som faktasjekktjeneste i Norge." },
    { dato: "2017", tekst: "Ordet «deepfake» blir tatt i bruk om manipulerte videoer laget med KI." },
    { dato: "2022", tekst: "ChatGPT blir lansert, og KI-chatboter blir hverdag for mange." }
  ],

  personer: [
    { navn: "Sokrates", levde: "ca. 470–399 fvt.", rolle: "Gresk filosof", tekst: "Han gikk rundt i Athen og stilte folk spørsmål for å få dem til å tenke kritisk over det de trodde de visste. Han mente at den som vet at han ikke vet, er klokere enn den som tror han vet alt. Han ble dømt til døden for å ha «forført ungdommen»." },
    { navn: "Leopold von Ranke", levde: "1795–1886", rolle: "Tysk historiker", tekst: "Han regnes som en av grunnleggerne av moderne kildekritikk. Han mente at historikere skulle bygge på kilder som sto nær det som skjedde, og finne ut hvordan det egentlig var." }
  ],

  ord: {
    "kilde": "Der vi henter informasjon fra, for eksempel en bok, en nettside, et intervju eller et gammelt brev.",
    "primærkilde": "En kilde fra tiden man studerer, laget av noen som var der, for eksempel et brev eller en dagbok.",
    "sekundærkilde": "En kilde som bygger på og tolker primærkilder, for eksempel en lærebok.",
    "beretning": "En kilde brukt for det den forteller om en hendelse.",
    "levning": "En kilde brukt for det den i seg selv viser om tiden den ble laget i.",
    "kildekritikk": "Å vurdere hvor pålitelig en kilde er, ved å spørre hvem som står bak, hvorfor og når den er laget.",
    "kryssjekke": "Å sjekke om den samme informasjonen finnes i andre, uavhengige kilder.",
    "TONE-modellen": "En huskeregel for kildekritikk: troverdighet, objektivitet, nøyaktighet og egnethet.",
    "fakta": "Påstander som kan sjekkes og bevises.",
    "propaganda": "Ensidig informasjon som brukes for å påvirke hva folk mener og gjør.",
    "falske nyheter": "Saker som ser ut som ekte nyheter, men som er laget for å villede.",
    "algoritme": "En nøyaktig oppskrift for å løse en oppgave. I sosiale medier bestemmer algoritmer hva du får se.",
    "filterboble": "Når algoritmer sorterer bort informasjon, slik at du mest ser det du allerede er enig i.",
    "ekkokammer": "Et sted der folk med like meninger hører de samme synspunktene igjen og igjen.",
    "kunstig intelligens": "Teknologi som gjør at datamaskiner kan løse oppgaver vi forbinder med intelligens, som å forstå språk og lage tekst og bilder.",
    "deepfake": "Et falskt bilde, en falsk video eller et falskt lydopptak laget med kunstig intelligens.",
    "bekreftelsesfeil": "Tendensen til å tro mest på informasjon som bekrefter det man allerede mener."
  },

  sammendrag: [
    "En kilde er der vi henter informasjon fra. Vi skiller mellom kilden (avsenderen) og kildematerialet.",
    "Primærkilder er laget av noen som var der. Sekundærkilder tolker primærkildene senere.",
    "En kilde kan brukes som beretning (hva den forteller) eller levning (hva den viser om sin egen tid). Om en kilde er god, kommer an på spørsmålet.",
    "Kildekritikk betyr å vurdere hvor pålitelig og relevant en kilde er.",
    "Spør: Hvem står bak? Hvorfor? Når? Hva sier andre kilder? Hvordan er det laget? Bruk gjerne TONE-modellen.",
    "Skill mellom fakta og meninger, og vær oppmerksom på propaganda.",
    "Falske nyheter er laget for å lure. Stopp opp før du deler, og sjekk andre kilder.",
    "Algoritmer kan sette oss i filterbobler og ekkokamre.",
    "KI kan lage tekster, bilder og deepfakes som ser ekte ut. Chatboter kan ta feil.",
    "Vår egen hjerne kan lure oss gjennom bekreftelsesfeil. Kritisk tenkning er viktig for demokratiet."
  ],

  oppgaver: {
    1: {
      finn: [
        "Hva er forskjellen på en primærkilde og en sekundærkilde?",
        "Hva betyr det å kryssjekke?",
        "Hva står bokstavene i TONE-modellen for?",
        "Hva er en deepfake?"
      ],
      forsta: [
        "Forklar forskjellen på fakta og meninger, og gi ett eksempel på hver.",
        "Forklar hvorfor man må være kritisk til svar fra chatboter.",
        "Forklar forskjellen på falske nyheter og satire."
      ],
      diskuter: [
        { tekst: "Finn en nyhet på nettet. Bruk de fem kildekritiske spørsmålene på den sammen.", partner: true },
        { tekst: "Har dere noen gang trodd på noe på nettet som viste seg å være feil? Hva lurte dere?", partner: true }
      ]
    },
    2: {
      finn: [
        "Finn tre kjennetegn som kan avsløre et falskt bilde eller en deepfake.",
        "Finn tre grunner til at falske nyheter kan spre seg raskt.",
        "Gi ett eksempel på en levning og ett eksempel på en beretning."
      ],
      forsta: [
        "Forklar hva bekreftelsesfeil er, og gi et eksempel fra hverdagen.",
        "Forklar hvorfor en kilde som lyver, likevel kan være nyttig for en historiker.",
        "Forklar hvordan algoritmer kan føre til filterbobler."
      ],
      diskuter: [
        { tekst: "Hvem har mest ansvar for å stoppe falske nyheter: de som lager dem, plattformene eller oss som deler? Diskuter.", partner: true },
        { tekst: "Bør det være lov å bruke KI i skolearbeid? På hvilke måter?", partner: true }
      ]
    },
    3: {
      finn: [
        "Bruk minst tre avsnitt til å forklare hvordan du kan vurdere om en kilde er pålitelig."
      ],
      forsta: [
        "Velg to kilder om samme tema, for eksempel en avisartikkel og en video på sosiale medier. Sammenlign dem med TONE-modellen.",
        "Forklar hvorfor historikere sier at en kilde ikke er god eller dårlig i seg selv. Bruk et eget eksempel."
      ],
      diskuter: [
        "«Kildekritikk er den viktigste ferdigheten du lærer på skolen.» Drøft påstanden.",
        "Drøft hvordan deepfakes og KI kan påvirke demokratiet – både negativt og kanskje positivt.",
        "Eksamensøving: Lag en god problemstilling om kildekritikk og kunstig intelligens. Skriv tre punkter du ville tatt med."
      ]
    }
  },

  kobletTil: ["sf9-digital-dommekraft", "sf9-medier-pavirkning", "en10-group-think", "sf10-polarisering", "sf8-identitet-sosialisering", "sf8-demokratiet-i-norge"],

  kilder: [
    { tittel: "Store norske leksikon: kildekritikk", url: "https://snl.no/kildekritikk" },
    { tittel: "Store norske leksikon: primærkilder", url: "https://snl.no/prim%C3%A6rkilder" },
    { tittel: "Store norske leksikon: falske nyheter", url: "https://snl.no/falske_nyheter" },
    { tittel: "Store norske leksikon: deepfake", url: "https://snl.no/deepfake" },
    { tittel: "Store norske leksikon: filterboble", url: "https://snl.no/filterboble" },
    { tittel: "Norgeshistorie: Kildekritikk og kildegransking", url: "https://www.norgeshistorie.no/studere-fortid/historie/2042-Kildekritikk-og-kildegransking.html" },
    { tittel: "Faktisk.no", url: "https://www.faktisk.no/" },
    { tittel: "Medietilsynet: kritisk medieforståelse", url: "https://www.medietilsynet.no/" },
    { tittel: "NDLA: søk på «kildekritikk»", url: "https://ndla.no/search?query=kildekritikk" }
  ],

  kontroller: [
    "Sokrates ca. 470–399 fvt.; anklaget for å forderve ungdommen og for gudsbespottelse.",
    "Ranke 1795–1886 («wie es eigentlich gewesen»).",
    "TONE-modellen (SNL: kildekritikk): troverdighet, objektivitet, nøyaktighet, egnethet.",
    "«Fake news» årets ord 2016 hos Macquarie Dictionary (SNL). Faktisk.no startet 2017. Ordet deepfake fra 2017 (Reddit-bruker). ChatGPT lansert november 2022.",
    "Al-Khwarizmi ca. 820 (SNL: algoritme).",
    "Sjekk at kildelenkene fungerer."
  ]
};
