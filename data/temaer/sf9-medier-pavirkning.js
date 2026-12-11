/* Tema: Medier og påvirkning (samfunnsfag – samfunnskunnskap, 9. trinn)
   Formatering: se forklaringen øverst i sf8-industrielle-revolusjonen.js
   Faktagrunnlag: Store norske leksikon (sosiale medier, valgpåvirkning – fri gjenbruk; medier i Norge,
   massemedier, desinformasjon, mediemangfold – begrenset gjenbruk) – omskrevet med egne ord.
   Regjeringen.no og RSF for aldersgrense og pressefrihetsindeks 2026. */

window.LV = window.LV || {};
window.LV.tema = {
  id: "sf9-medier-pavirkning",
  fag: "samfunnsfag",
  trinn: 9,
  sprak: "nb",
  tittel: "Medier og påvirkning",

  ingress: "Hvor mange timer bruker du på skjermen hver dag? Nyheter, videoer, reklame, influensere og meldinger fra venner strømmer mot oss hele tiden. Mediene gir oss informasjon vi trenger for å delta i demokratiet – men de kan også påvirke hva vi mener, kjøper og tror på, uten at vi merker det. I dette temaet lærer du hvordan mediene har endret seg, hvilken makt de har, og hvordan du kan avsløre falske nyheter og forsøk på påvirkning.",

  maal: [
    "forklare hvilken rolle mediene har i et demokrati, og hva pressefrihet og mediemangfold betyr",
    "beskrive hvordan mediene har utviklet seg fra aviser til sosiale medier",
    "forklare hvordan nyheter blir valgt ut, og hvordan medier, algoritmer og reklame kan påvirke oss",
    "gjøre rede for desinformasjon og valgpåvirkning, og bruke kildekritikk i praksis",
    "drøfte muligheter og utfordringer ved sosiale medier for unge og for demokratiet"
  ],

  startsporsmal: "Hvor fikk du med deg den siste nyheten du hørte om? Hvordan vet du at den var sann?",

  avsnitt: [
    /* ---------- DEL 1 ---------- */
    {
      del: "Mediene i samfunnet",
      tittel: "Hva er medier?",
      tekst: [
        "Medier er kanaler som formidler informasjon fra én eller flere avsendere til mange mottakere. [[Massemedier]] er aviser, radio, TV, bøker og film – medier som når et stort publikum på kort tid. Der er det noen få som lager innholdet, og mange som tar imot.",
        "[[Sosiale medier]] som TikTok, Snapchat, Instagram og YouTube er annerledes: Der kan alle lage og dele innhold. Sosiale medier har noen typiske kjennetegn. De eies av store, internasjonale selskaper og brukes på tvers av landegrenser. De tjener penger på reklame som blir styrt av [[algoritmer|algoritme]]. Og grensen mellom det private og det offentlige er uklar – det du deler med venner, kan plutselig nå tusenvis.",
        "Mens det i aviser og på TV er en redaktør som bestemmer hva som publiseres, bestemmer brukerne selv i sosiale medier. Det gir stor frihet til å ytre seg, men også mindre kontroll med hva som er sant."
      ],
      lett: [
        "**Massemedier** er aviser, radio og TV. Der lager noen få innhold for mange. I **sosiale medier** kan alle lage og dele innhold. Sosiale medier eies av store internasjonale selskaper og tjener penger på reklame. Der finnes ingen redaktør som sjekker innholdet."
      ]
    },
    {
      del: "Mediene i samfunnet",
      tittel: "Fra avis til app",
      tekst: [
        "Den første avisen i Norge kom i 1763, og i 1819 kom **Morgenbladet**, landets første dagsavis. På slutten av 1800-tallet vokste det fram mange aviser knyttet til de politiske partiene – for eksempel Venstre-aviser, Høyre-aviser og arbeiderbevegelsens aviser. Dette kalles [[partipressen|partipresse]]. Fra 1970-årene ble båndene til partiene gradvis brutt, og i dag finnes det nesten ingen partiaviser.",
        "Under den tyske okkupasjonen 1940–1945 ble norsk presse sensurert og ensrettet. Mange aviser ble stoppet, og rundt 130 pressefolk ble fengslet. En illegal presse sørget likevel for at folk fikk nyheter.",
        "I 1933 ble **NRK** opprettet og fikk enerett – [[monopol]] – på radio, og senere også på TV. Fra 1981 kom de første private nærradioene, og i 1992 startet **TV 2** som den første riksdekkende reklamefinansierte TV-kanalen. Fra 2000-tallet tok internett over, og fra rundt 2007 kom sosiale medier for fullt i Norge. I dag bruker over ni av ti nordmenn internett hver dag, mens andelen som ser på vanlig TV eller leser papiravis, har falt kraftig."
      ],
      lett: [
        "Den første avisen i Norge kom i 1763. Lenge var mange aviser knyttet til politiske partier. Under krigen ble avisene sensurert. **NRK** kom i 1933 og var alene om radio og TV i mange år. TV 2 startet i 1992. I dag bruker nesten alle internett hver dag, mens færre leser papiravis."
      ],
      stoppOgTenk: "Hvordan tror du det påvirker samfunnet at mange ikke lenger ser de samme nyhetene på TV?"
    },
    {
      del: "Mediene i samfunnet",
      tittel: "Den fjerde statsmakt",
      tekst: [
        "Mediene blir ofte kalt [[den fjerde statsmakt]]. De tre første statsmaktene er den lovgivende (Stortinget), den utøvende (regjeringen) og den dømmende (domstolene). Mediene skal følge med på og kontrollere dem som har makt, og avsløre maktmisbruk og korrupsjon. Dette kalles å være **vaktbikkje**.",
        "Mediene har også **dagsordenmakt**: De bestemmer i stor grad hvilke saker vi snakker om, og hvilke saker politikerne må ta stilling til. En sak som får mye oppmerksomhet i mediene, blir ofte en politisk sak.",
        "For at mediene skal kunne gjøre denne jobben, trenger vi [[pressefrihet]]. I Norge er ytringsfriheten beskyttet i Grunnloven § 100, og myndighetene kan ikke bestemme hva avisene skal skrive. I 2026 lå Norge øverst på Reportere uten grensers liste over pressefrihet for tiende år på rad. Samtidig er pressefriheten i verden den laveste på 25 år, og i mange land blir journalister fengslet eller drept fordi de kritiserer makthaverne."
      ],
      lett: [
        "Mediene kalles **den fjerde statsmakt** fordi de skal passe på dem som har makt. De bestemmer også mye av hva vi snakker om. For å gjøre jobben trenger mediene **pressefrihet**. Norge har hatt verdens beste pressefrihet i ti år på rad. I mange land blir journalister fengslet."
      ],
      stoppOgTenk: "Hvorfor er det så viktig for et demokrati at mediene kan kritisere politikerne?"
    },
    {
      del: "Mediene i samfunnet",
      tittel: "Mediemangfold – mange stemmer",
      tekst: [
        "[[Mediemangfold]] betyr at det finnes mange ulike medier med ulike eiere, og at de forteller om samfunnet fra ulike ståsteder. Hvis bare én redaksjon fikk fortelle om virkeligheten, ville den fått svært mye makt. For at velgerne skal kunne danne sine egne meninger, trenger de mange stemmer å lytte til.",
        "Grunnloven § 100 sier at staten skal legge til rette for en åpen og opplyst offentlig samtale. Derfor har Norge flere ordninger for å sikre mangfoldet. Siden 1969 har mange aviser fått **pressestøtte** fra staten, slik at også små lokalaviser kan overleve. Det finnes regler om **eierskap**, slik at ingen kan eie for mye av mediene. **NRK** er finansiert over statsbudsjettet og har plikt til å lage innhold for alle grupper i befolkningen. **Medietilsynet** passer på mange av disse reglene.",
        "Politisk reklame er ikke tillatt på TV i Norge. Tanken er at det ikke skal være de partiene med mest penger som får mest oppmerksomhet."
      ],
      utfordring: [
        "Mediemangfoldet er under press. Mange av annonsepengene som før gikk til norske aviser, går nå til store internasjonale selskaper som Google og Meta. Det gir mindre penger til journalistikk. Samtidig har internett gitt oss tilgang til en enorm mengde innhold. Men forskere peker på at et stort tilbud bare blir ekte mangfold hvis folk faktisk bruker det. Hvis alle havner i hver sin strøm av innhold, kan samfunnet miste felles arenaer der vi får de samme nyhetene og kan diskutere dem. Norge regnes likevel som et land der mediene fortsatt fungerer som felles møteplasser."
      ],
      lett: [
        "**Mediemangfold** betyr at det finnes mange ulike medier med ulike eiere. Det er viktig for demokratiet. Staten gir **pressestøtte** til aviser, har regler om eierskap og finansierer NRK. Politisk reklame er forbudt på TV i Norge."
      ]
    },

    /* ---------- DEL 2 ---------- */
    {
      del: "Hvordan mediene påvirker oss",
      tittel: "Redaktørstyrte medier",
      tekst: [
        "I Norge har vi mange [[redaktørstyrte medier]], som NRK, VG, Aftenposten og lokalavisene. Der er det en redaktør som har ansvar for alt som publiseres. Journalistene følger **Vær Varsom-plakaten**, pressens etiske regler. Den sier blant annet at man skal sjekke fakta, la den som blir kritisert få svare, og skille tydelig mellom nyheter og reklame.",
        "Hvis noen mener at en avis har brutt reglene, kan de klage til **Pressens Faglige Utvalg (PFU)**. Redaktørstyrte medier gjør også feil, men de har et system for å rette dem. På sosiale medier finnes det ingen redaktør som sjekker innholdet før det blir publisert."
      ],
      lett: [
        "I **redaktørstyrte medier**, som NRK og lokalavisa, har en redaktør ansvar for alt som publiseres. Journalistene følger **Vær Varsom-plakaten**. Man kan klage til **PFU** hvis reglene blir brutt. På sosiale medier finnes ingen redaktør."
      ]
    },
    {
      del: "Hvordan mediene påvirker oss",
      tittel: "Hva blir en nyhet?",
      tekst: [
        "Hver dag skjer det millioner av ting i verden. Bare noen få av dem blir til nyheter. Journalistene bruker [[nyhetskriterier]] for å velge. En sak har større sjanse for å bli en nyhet hvis den er **vesentlig** (viktig for mange), skjer **nær** oss eller handler om noe vi kan **identifisere** oss med, er **sensasjonell** eller overraskende, er **aktuell** (skjer nå), eller handler om en **konflikt**.",
        "Det betyr at mediene ikke gir et helt bilde av virkeligheten. Ulykker, kriminalitet og konflikter får mye plass, mens ting som går gradvis bedre, sjelden blir nyheter. Mediene har også en tendens til å fokusere på **personer** – på hvem som sa hva – mer enn på hva sakene egentlig handler om.",
        "Mediene påvirker oss mest når vi ikke har en fast mening fra før. Når vi allerede har en mening, har mediene oftere en tendens til å **forsterke** den."
      ],
      lett: [
        "Journalistene bruker **nyhetskriterier** for å velge hva som blir nyheter. En sak blir lettere en nyhet hvis den er viktig, skjer nær oss, er overraskende, skjer nå eller handler om en konflikt. Derfor gir mediene ikke et helt bilde av virkeligheten."
      ],
      stoppOgTenk: "Se på forsiden til en nettavis i dag. Hvilke nyhetskriterier passer på de største sakene?"
    },
    {
      del: "Hvordan mediene påvirker oss",
      tittel: "Algoritmer og ekkokamre",
      tekst: [
        "Sosiale medier tjener penger på reklame. Jo lenger du blir på appen, desto mer reklame ser du, og desto mer tjener selskapet. Derfor bruker de algoritmer – dataprogrammer som velger ut hva du får se basert på hva du har likt, sett på og delt før. Innhold som vekker sterke følelser, som sinne eller frykt, blir ofte spredt mest.",
        "Når du bare ser innhold som bekrefter det du allerede mener, kan du havne i et [[ekkokammer]]. Da kan det virke som om alle er enige med deg, og andre syn kan virke rare eller farlige. Mange mener at dette kan bidra til [[polarisering]] i samfunnet, altså at grupper blir mer uenige og får mindre forståelse for hverandre.",
        "Forskerne er likevel ikke enige om hvor stort problemet er. Flere studier finner lite som tyder på at de fleste lever i lukkede «filterbobler». Folk har alltid valgt nyheter og venner som ligner dem selv. Og i Norge bruker de fleste fortsatt også felles nyhetsmedier som NRK og lokalavisa."
      ],
      lett: [
        "Sosiale medier tjener penger når du blir lenge på appen. **Algoritmer** velger hva du ser ut fra hva du har likt før. Da kan du havne i et **ekkokammer**, der alle ser ut til å mene det samme som deg. Forskere er uenige om hvor stort dette problemet er."
      ],
      stoppOgTenk: "Hva slags innhold får du mest av i feeden din? Hvorfor tror du det er slik?"
    },

    /* ---------- DEL 3 ---------- */
    {
      del: "Falske nyheter og påvirkning",
      tittel: "Falske nyheter og deepfakes",
      tekst: [
        "[[Desinformasjon]] er falsk eller villedende informasjon som spres **med vilje** for å lure folk eller få dem til å reagere på en bestemt måte. Det kan være for å tjene penger på klikk, for å skade en politisk motstander eller for at en stat vil påvirke et annet land. **Feilinformasjon** er feil som spres uten at avsenderen vet at det er feil, for eksempel når noen deler et rykte de tror er sant.",
        "Manipulasjon er ikke noe nytt. Konger og diktatorer har alltid brukt malerier, plakater og aviser til [[propaganda]]. Men begrepet «fake news» ble for alvor kjent under det amerikanske presidentvalget i 2016. Da ble falske nyheter spredt i sosiale medier, og det ble avslørt at Russland prøvde å påvirke valgkampen. Samtidig begynte noen politikere å kalle ekte nyheter de ikke likte, for «fake news».",
        "Med kunstig intelligens er det blitt enkelt å lage falske bilder, lyd og video som ser ekte ut. Slike forfalskninger kalles [[deepfakes|deepfake]]. Det kan brukes til å lure folk – men det kan også gjøre at folk slutter å tro på ekte bilder og videoer."
      ],
      lett: [
        "**Desinformasjon** er falsk informasjon som spres med vilje for å lure folk. **Feilinformasjon** er feil som spres ved et uhell. «Fake news» ble kjent i 2016. Med kunstig intelligens kan man lage falske bilder og videoer som ser ekte ut. Det kalles **deepfakes**."
      ]
    },
    {
      del: "Falske nyheter og påvirkning",
      tittel: "Valgpåvirkning",
      tekst: [
        "[[Valgpåvirkning]] betyr at noen prøver å påvirke et demokratisk valg på en **ulovlig og skjult** måte, ofte ved å spre falsk informasjon. Det er forskjellen på valgpåvirkning og vanlig valgkamp: I en valgkamp vet du hvem som prøver å overbevise deg.",
        "Det er som regel **stater** som står bak. Russland, Kina og Iran står for mye av den ulovlige valgpåvirkningen i andre land. Noen ganger vil de at en bestemt kandidat skal vinne. Men oftere er målet å skape **splid** og konflikt, slik at folk mister tilliten til valget, til politikerne og til demokratiet. Ledere i diktaturer ønsker ikke at demokratiene rundt dem skal fungere godt.",
        "Påvirkningen skjer mest gjennom sosiale medier: falske kontoer som lager og sprer innhold, kommentarfelt og falske kopier av ekte nettaviser. I 2024 ble presidentvalget i **Romania** annullert fordi Russland hadde drevet omfattende valgpåvirkning, særlig gjennom TikTok. I Norge har det ikke vært store problemer, og ved stortingsvalget i 2025 var det ingen omfattende vellykkede forsøk. Men myndighetene følger nøye med."
      ],
      lett: [
        "**Valgpåvirkning** betyr at noen prøver å påvirke et valg på en skjult og ulovlig måte. Det er ofte land som Russland, Kina og Iran som står bak. Målet er ofte å skape splid. I 2024 ble presidentvalget i Romania annullert på grunn av russisk påvirkning. I Norge har det ikke vært store problemer."
      ],
      stoppOgTenk: "Hvorfor tror du det kan være et mål i seg selv å få folk til å miste tilliten til valg?"
    },
    {
      del: "Falske nyheter og påvirkning",
      tittel: "Kildekritikk i praksis",
      tekst: [
        "[[Kildekritikk]] betyr å vurdere hvor pålitelig en kilde er. Still deg disse spørsmålene: **Hvem** står bak? **Hvorfor** er dette publisert – for å informere, selge eller påvirke? **Når** ble det laget? Og **finnes det samme informasjonen hos andre, pålitelige kilder?**",
        "Profesjonelle faktasjekkere bruker noen enkle triks. De leser **sidelengs**: I stedet for å lese hele saken nøye først, åpner de en ny fane og søker opp hvem avsenderen er. De gjør **omvendt bildesøk** for å se om et bilde har vært brukt før, i en annen sammenheng. Og de sjekker om saken er omtalt av redaktørstyrte medier eller av faktasjekkere som **Faktisk.no**.",
        "Vær ekstra varsom når noe gjør deg sint, redd eller veldig glad. Sterke følelser er det desinformasjon spiller på – og det er da vi deler raskest. Den enkleste regelen er: **Tenk før du deler.**"
      ],
      lett: [
        "**Kildekritikk** betyr å sjekke om en kilde er til å stole på. Spør: Hvem står bak? Hvorfor er det laget? Når? Finnes det samme hos andre? Søk opp avsenderen i en ny fane. Sjekk om bildet er brukt før. Tenk før du deler – særlig når noe gjør deg sint eller redd."
      ]
    },

    /* ---------- DEL 4 ---------- */
    {
      del: "Mediene og deg",
      tittel: "Reklame og influensere",
      tekst: [
        "Reklame er laget for å få oss til å kjøpe noe. Den spiller ofte på følelser, drømmer og ønsket om å høre til. På sosiale medier er reklamen ofte vanskelig å oppdage, fordi den ligner på vanlig innhold. Når en [[influenser]] viser fram en ny hudpleieserie, kan det være fordi hen har fått betalt.",
        "I Norge sier markedsføringsloven at reklame skal merkes tydelig, for eksempel med «annonse» eller «reklame» øverst. Det er også egne regler for reklame rettet mot barn. Fra 2022 må reklame der kroppen er retusjert, merkes med et eget merke. Forbrukertilsynet følger med på at reglene blir fulgt.",
        "Også dataene dine er en vare. Når en app er gratis, betaler du ofte med informasjon om deg selv: hva du liker, hvor du er og hvem du snakker med. Denne informasjonen brukes til å vise deg reklame som er skreddersydd for deg."
      ],
      lett: [
        "Reklame skal få oss til å kjøpe noe. På sosiale medier kan reklame være vanskelig å oppdage. I Norge skal reklame merkes tydelig. Retusjert reklame må ha et eget merke. Når en app er gratis, betaler du ofte med informasjon om deg selv."
      ]
    },
    {
      del: "Mediene og deg",
      tittel: "Mediene og deg",
      tekst: [
        "Sosiale medier gir unge mange muligheter: å holde kontakt med venner, lære nye ting, uttrykke seg kreativt og engasjere seg i saker de bryr seg om. Mange politiske bevegelser, som klimastreikene, ble spredt gjennom sosiale medier. Kritikere mener likevel at engasjementet på nett ofte blir kortvarig og styrt av følelser.",
        "Mange unge opplever også press, kroppspress, netthets og at det er vanskelig å legge bort mobilen. Hvordan vi bruker mediene, er derfor både et personlig valg og et politisk spørsmål. Regjeringen har varslet en lov om **aldersgrense for sosiale medier**: Man skal få tilgang fra 1. januar det året man fyller 16 år – altså når man er 15. Plattformene skal få ansvar for å sjekke alderen. Tilhengerne mener dette beskytter barn. Motstanderne mener at det kan stenge unge ute fra viktige sosiale arenaer, og at foreldrene bør bestemme."
      ],
      lett: [
        "Sosiale medier gir mange muligheter, som kontakt med venner og å lære nye ting. Men mange opplever også press og netthets. Regjeringen vil innføre en **aldersgrense** for sosiale medier, slik at man får tilgang det året man fyller 16. Noen er for, andre er imot."
      ],
      stoppOgTenk: "Bør det være aldersgrense for sosiale medier? Hva tenker du?"
    }
  ],

  tidslinje: [
    { dato: "1763", tekst: "Den første avisen i Norge kommer ut." },
    { dato: "1814", tekst: "Grunnloven slår fast at det skal være trykkefrihet i Norge." },
    { dato: "1819", tekst: "Morgenbladet blir Norges første dagsavis." },
    { dato: "1933", tekst: "NRK blir opprettet og får monopol på kringkasting." },
    { dato: "1936", tekst: "Den første versjonen av pressens etiske regler blir vedtatt." },
    { dato: "1940–1945", tekst: "Norsk presse blir sensurert under okkupasjonen. En illegal presse vokser fram." },
    { dato: "1960", tekst: "NRK starter med fast TV-sending." },
    { dato: "1969", tekst: "Pressestøtten blir innført for å sikre mange aviser." },
    { dato: "1981", tekst: "De første private nærradioene får sende. NRKs monopol slutter i praksis." },
    { dato: "1992", tekst: "TV 2 starter som første riksdekkende reklamefinansierte TV-kanal." },
    { dato: "2004", tekst: "Ny paragraf 100 i Grunnloven om ytringsfrihet. Facebook blir lansert." },
    { dato: "2007", tekst: "Facebook kommer på norsk. Sosiale medier får sitt gjennombrudd i Norge." },
    { dato: "2016", tekst: "«Fake news» blir kjent under det amerikanske presidentvalget." },
    { dato: "2022", tekst: "Det blir påbudt å merke retusjert reklame i Norge." },
    { dato: "2024", tekst: "Presidentvalget i Romania blir annullert på grunn av russisk valgpåvirkning." },
    { dato: "2026", tekst: "Norge er nummer én på pressefrihetsindeksen for tiende år på rad." }
  ],

  personer: [
    { navn: "Dmitrij Muratov", levde: "f. 1961", rolle: "Russisk journalist og redaktør", tekst: "Han var med på å starte avisa Novaja Gazeta, som i mange år avslørte korrupsjon og maktmisbruk i Russland. Flere av journalistene i avisa ble drept. I 2021 fikk han Nobels fredspris for kampen for ytringsfriheten, men avisa måtte stanse utgivelsen i Russland i 2022." },
    { navn: "Maria Ressa", levde: "f. 1963", rolle: "Filippinsk-amerikansk journalist", tekst: "Hun grunnla nettavisen Rappler og avslørte maktmisbruk og desinformasjon på Filippinene. Hun ble anklaget og saksøkt mange ganger av myndighetene. I 2021 fikk hun Nobels fredspris for kampen for ytringsfriheten." }
  ],

  ord: {
    "Massemedier": "Medier som når et stort publikum på kort tid, for eksempel aviser, radio og TV.",
    "Sosiale medier": "Nettsider og apper der brukerne selv lager og deler innhold og deltar i nettverk.",
    "algoritme": "Et dataprogram som følger regler for å velge ut hva du får se, for eksempel i en app.",
    "partipresse": "Aviser som er knyttet til et politisk parti.",
    "monopol": "Når bare én aktør har lov til eller mulighet til å drive med noe.",
    "den fjerde statsmakt": "Mediene, fordi de skal kontrollere de tre statsmaktene og avsløre maktmisbruk.",
    "pressefrihet": "Retten for mediene til å publisere informasjon og meninger uten at myndighetene kan stoppe det.",
    "Mediemangfold": "At det finnes mange ulike medier med ulike eiere og ulike stemmer.",
    "redaktørstyrte medier": "Medier der en redaktør har ansvar for alt som publiseres, og som følger pressens etiske regler.",
    "nyhetskriterier": "Kjennetegn som gjør at en sak blir valgt ut som nyhet, for eksempel at den er viktig, nær, overraskende, aktuell eller handler om konflikt.",
    "ekkokammer": "Når man bare møter meninger som ligner ens egne, slik at det virker som om alle er enige.",
    "polarisering": "Når grupper i samfunnet blir mer uenige og får mindre forståelse for hverandre.",
    "Desinformasjon": "Falsk eller villedende informasjon som spres med vilje for å lure eller påvirke folk.",
    "propaganda": "Ensidig informasjon som skal påvirke hva folk mener, ofte fra en stat eller et parti.",
    "deepfake": "Falske bilder, lyd eller video laget med kunstig intelligens, som ser ekte ut.",
    "Valgpåvirkning": "Ulovlige og skjulte forsøk på å påvirke et demokratisk valg, ofte ved å spre falsk informasjon.",
    "Kildekritikk": "Å vurdere hvor pålitelig en kilde er, ved å spørre hvem som står bak, hvorfor og når den er laget.",
    "influenser": "En person som har mange følgere i sosiale medier og kan påvirke hva følgerne mener og kjøper."
  },

  sammendrag: [
    "Massemedier når mange på kort tid. I sosiale medier kan alle publisere, og innholdet styres av algoritmer.",
    "Norske medier har gått fra partiaviser og NRK-monopol til nettaviser og sosiale medier.",
    "Mediene er den fjerde statsmakt og har dagsordenmakt. Det krever pressefrihet – og Norge er på topp i verden.",
    "Mediemangfold sikres gjennom pressestøtte, eierskapsregler og NRK.",
    "Nyhetskriterier gjør at mediene ikke viser et helt bilde av virkeligheten.",
    "Algoritmer kan skape ekkokamre, men forskerne er uenige om hvor stort problemet er.",
    "Desinformasjon, deepfakes og valgpåvirkning gjør kildekritikk viktigere enn noen gang.",
    "Reklame skal merkes. Regjeringen vil innføre aldersgrense for sosiale medier."
  ],

  oppgaver: {
    1: {
      finn: [
        "Hvorfor blir mediene kalt den fjerde statsmakt?",
        "Når kom den første avisen i Norge?",
        "Hva heter pressens etiske regler?",
        "Hva er en deepfake?"
      ],
      forsta: [
        "Forklar med egne ord hva en algoritme gjør.",
        "Forklar forskjellen på desinformasjon og feilinformasjon.",
        "Hva betyr mediemangfold?"
      ],
      diskuter: [
        { tekst: "Finn en sak dere har sett på sosiale medier. Bruk de fire kildekritiske spørsmålene på den.", partner: true }
      ]
    },
    2: {
      finn: [
        "Finn tre forskjeller på redaktørstyrte medier og sosiale medier.",
        "Finn tre måter staten prøver å sikre mediemangfold på.",
        "Finn tre nyhetskriterier, og finn et eksempel på en nyhetssak for hvert av dem."
      ],
      forsta: [
        "Forklar hva som skiller valgpåvirkning fra vanlig valgkamp.",
        "Forklar hvorfor sosiale medier tjener på at du blir lenge på appen.",
        "Forklar hvorfor politisk reklame er forbudt på TV i Norge."
      ],
      diskuter: [
        { tekst: "Bør det være aldersgrense for sosiale medier? Finn argumenter for og mot.", partner: true },
        { tekst: "Faktasjekk-utfordring: Velg et bilde eller en påstand fra nettet og bruk triksene fra «Kildekritikk i praksis». Hva fant dere ut?", partner: true }
      ]
    },
    3: {
      finn: [
        "Bruk minst tre avsnitt til å forklare hvordan mediene kan både styrke og svekke demokratiet."
      ],
      forsta: [
        "Sammenlign pressefriheten i Norge med et land der journalister blir forfulgt. Hvilke konsekvenser har det for demokratiet?",
        "Sammenlign hvordan folk fikk nyheter i 1980 og i dag. Hvilke fordeler og ulemper har endringen?"
      ],
      diskuter: [
        "«Sosiale medier er en større trussel mot demokratiet enn en hjelp.» Drøft påstanden.",
        "Drøft hvordan et demokrati kan beskytte seg mot valgpåvirkning uten å begrense ytringsfriheten.",
        "Eksamensøving: Lag en god problemstilling om ungdom, sosiale medier og påvirkning. Skriv tre punkter du ville tatt med."
      ]
    }
  },

  kobletTil: ["sf9-digital-dommekraft", "en9-media-advertising", "sf10-polarisering", "sf10-demokrati-diktatur", "en10-group-think", "sf9-kriminalitet-straff"],

  kilder: [
    { tittel: "Store norske leksikon: sosiale medier", url: "https://snl.no/sosiale_medier" },
    { tittel: "Store norske leksikon: valgpåvirkning", url: "https://snl.no/valgp%C3%A5virkning" },
    { tittel: "Store norske leksikon: massemedier", url: "https://snl.no/massemedier" },
    { tittel: "Store norske leksikon: medier i Norge", url: "https://snl.no/medier_i_Norge" },
    { tittel: "Store norske leksikon: mediemangfold", url: "https://snl.no/mediemangfald" },
    { tittel: "Store norske leksikon: desinformasjon", url: "https://snl.no/desinformasjon" },
    { tittel: "Regjeringen: Lov om aldersgrense for barn i sosiale medier", url: "https://www.regjeringen.no/no/aktuelt/loven-kommer-etter-planen-i-ar-slik-blir-aldersgrensen-for-sosiale-medier/id3157276/" },
    { tittel: "Reportere uten grenser: pressefrihetsindeksen 2026", url: "https://rsf.org/en/2026-rsf-index-press-freedom-25-year-low" },
    { tittel: "Medietilsynet: kritisk medieforståelse", url: "https://www.medietilsynet.no/digitale-medier/" },
    { tittel: "Faktisk.no", url: "https://www.faktisk.no/" },
    { tittel: "Pressens Faglige Utvalg: Vær Varsom-plakaten", url: "https://presse.no/pfu/etiske-regler/vaer-varsom-plakaten/" }
  ],

  kontroller: [
    "Første avis 1763 (Norske Intelligenz-Seddeler); Morgenbladet 1819 første dagsavis (SNL).",
    "Okkupasjonen: 130 pressefolk fengslet (Norsk Presseforbund via SNL).",
    "NRK 1933; nærradio 1981; TV 2 startet 5.9.1992 (SNL). NRK finansiert over statsbudsjettet siden 2020.",
    "Pressestøtte fra 1969; medieeierskapsloven 1997; Grl. § 100 revidert 2004 med infrastrukturkravet (SNL).",
    "Politisk reklame forbudt på TV (kringkastingsloven) – utfordret av EMD-dom 2008 (SNL).",
    "Mediebruk: internett 7 % (1997) → 93 % (2022); TV 81 % (1991) → 47 % (2022); radio 71 % → 49 % (SSB Norsk mediebarometer via SNL).",
    "RSF 2026: Norge nr. 1 for tiende år på rad; laveste globale snitt på 25 år; USA nr. 64.",
    "Valgpåvirkning: Romania 2024 annullert; stortingsvalget 2025 uten omfattende vellykkede forsøk (SNL, oppdatert juni 2026). «Særlig gjennom TikTok» bygger på bred mediedekning – sjekk.",
    "Aldersgrense: regjeringen vil gi tilgang fra 1. januar det året man fyller 16; EØS-høring mai 2026; mål om lovforslag til Stortinget innen utgangen av 2026 – sjekk om loven er lagt fram/vedtatt.",
    "Retusjeringsmerket fra 1.7.2022.",
    "Lite forskningsbelegg for filterbobler (SNL: sosiale medier, fri gjenbruk).",
    "Sjekk at kildelenkene fungerer."
  ]
};
