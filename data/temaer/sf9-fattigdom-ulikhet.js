/* Tema: Fattigdom og ulikhet (samfunnsfag – geografi, 9. trinn)
   Formatering: se forklaringen øverst i sf8-industrielle-revolusjonen.js
   Utvidet desember 2026 til et mellomstort tema i fem deler, med tekst på tre nivåer
   (lett / vanlig / utfordring). Faktagrunnlag: Store norske leksikon (fattigdom,
   inntektsfordeling – begrenset gjenbruk, bare brukt som faktagrunnlag; sosial ulikhet,
   økonomisk ulikhet – fri gjenbruk), SSB (levekårsundersøkelsen EU-SILC), ESOP/UiO
   (gnierindeksen) og Verdensbanken (Poverty, 2026). All tekst er skrevet med egne ord.
   Temaet «Økonomi» (9. trinn) og «Bærekraftsmålene» går videre på enkelte deler. */

window.LV = window.LV || {};
window.LV.tema = {
  id: "sf9-fattigdom-ulikhet",
  fag: "samfunnsfag",
  trinn: 9,
  sprak: "nb",
  tittel: "Fattigdom og ulikhet",

  ingress: "Et barn som blir født i Norge i dag, kan regne med å leve til over 80 år, gå på skole i minst ti år og aldri mangle mat. Et barn som blir født i Tsjad eller Madagaskar, har langt dårligere sjanser. Hvorfor er noen land rike og andre fattige? Hva betyr det å være fattig i et rikt land som Norge? Og hvorfor har noen mennesker mer makt, penger og muligheter enn andre – også innenfor samme land? I dette temaet lærer du hvordan fattigdom og ulikhet kan måles, hvordan det har endret seg, og hva som kan gjøres.",

  maal: [
    "forklare forskjellen på absolutt og relativ fattigdom, og hvordan fattigdom og utvikling kan måles",
    "beskrive hvordan fattigdommen i verden har endret seg siden 1990, og gi forklaringer på hvorfor noen land er fattige",
    "beskrive hva fattigdom og lavinntekt betyr i Norge, og hvem som oftest rammes",
    "forklare begreper som sosial lagdeling, klasse, sosioøkonomisk status og Gini-koeffisient",
    "drøfte ulike tiltak mot fattigdom og ulikhet, som økonomisk vekst, omfordeling og bistand"
  ],

  startsporsmal: "Hva tenker du på når du hører ordet «fattig»? Er det det samme i Norge som i resten av verden?",

  avsnitt: [

    // =========================================================
    // DEL 1: HVA ER FATTIGDOM?
    // =========================================================
    {
      del: "Hva er fattigdom?",
      tittel: "To typer fattigdom",
      lett: [
        "Det finnes to typer fattigdom.",
        "**Absolutt fattigdom** betyr at man ikke har nok mat, rent vann, klær, et sted å bo eller helsehjelp.",
        "**Relativ fattigdom** betyr at man har mye mindre enn de fleste andre der man bor.",
        "I Norge har nesten alle mat og tak over hodet. Men noen barn har ikke råd til å være med på fotball, bursdager eller klasseturer.",
        "Da kan man føle seg **utenfor**, selv om man har nok mat."
      ],
      tekst: [
        "[[Absolutt fattigdom|absolutt fattigdom]] betyr at man ikke har nok til å dekke de mest grunnleggende behovene: mat, rent vann, klær, et sted å bo og helsehjelp. Denne typen fattigdom er den samme uansett hvor i verden man bor. Den gjelder i dag rundt 800 millioner mennesker, de fleste i Afrika sør for Sahara.",
        "[[Relativ fattigdom|relativ fattigdom]] betyr at man har mye mindre enn de fleste andre i samfunnet man bor i. Hva som regnes som fattig, avhenger da av hvor rikt resten av samfunnet er. I Norge har nesten alle mat og tak over hodet. Men et barn som ikke har råd til å være med på fotballtreninger, bursdagsfeiringer eller klasseturer, kan likevel føle seg utenfor. Relativ fattigdom handler derfor også om å kunne delta i samfunnet på lik linje med andre."
      ],
      utfordring: [
        "Absolutt fattigdom kan i prinsippet utryddes, slik at ingen har for lite til å overleve. Men kan relativ fattigdom noen gang forsvinne helt? Tenk på hva som skjer med «grensen» når hele samfunnet blir rikere.",
        "Det som regnes som nødvendig, endrer seg over tid. For 50 år siden hadde få nordmenn telefon i lomma. Er en mobiltelefon et grunnleggende behov i Norge i dag? Begrunn svaret."
      ],
      stoppOgTenk: "Hvorfor tror du relativ fattigdom kan være vanskelig selv om man har nok mat?"
    },
    {
      del: "Hva er fattigdom?",
      tittel: "Hvordan måler vi fattigdom?",
      lett: [
        "For å telle hvor mange som er fattige, trenger man en **fattigdomsgrense**.",
        "**Verdensbanken** sier at den som har mindre enn **3 dollar** om dagen, er **ekstremt fattig**.",
        "Prisene er ulike i ulike land. Derfor regner man om pengene, slik at de kan kjøpe like mye overalt.",
        "I rike land bruker man ofte en annen grense. Man sammenligner med det **vanlige** i landet.",
        "Den som har mye mindre enn det vanlige, har **lavinntekt**."
      ],
      tekst: [
        "For å kunne telle hvor mange som er fattige, må man bestemme en [[fattigdomsgrense]]. [[Verdensbanken]] har brukt en felles grense for hele verden siden 1979. I dag regnes en person som ekstremt fattig hvis hen har mindre enn 3 dollar å leve for per dag. Grensen er justert flere ganger fordi prisene stiger.",
        "Tre dollar kan kjøpe mye mer i Malawi enn i Norge. Derfor bruker Verdensbanken [[kjøpekraftkorrigerte dollar]]. Det betyr at pengene regnes om slik at de skal kunne kjøpe like mye varer og tjenester i alle land. Grensen er altså ikke tre dollar vekslet til lokal valuta, men det man kan kjøpe for tre dollar i USA.",
        "For relativ fattigdom sammenligner man med inntekten til folk flest i landet. Man finner [[medianinntekten|medianinntekt]] – inntekten til personen som står midt i rekka hvis alle stilles opp fra fattigst til rikest. Den som har mindre enn 60 prosent av medianinntekten, har [[lavinntekt]] etter EUs grense. OECD bruker ofte en strengere grense på 50 prosent."
      ],
      utfordring: [
        "Forskere skiller mellom fattigdom som er **forbigående** og fattigdom som er **varig**. En student har ofte lav inntekt i noen år, men er sjelden fattig på lang sikt. Hvorfor er det viktig å skille mellom disse to når man vurderer hvor stort problemet er?",
        "Et annet mål er **fattigdomsgapet**: hvor langt under grensen de fattige ligger i gjennomsnitt. Tenk deg to land der like mange er under grensen. Hvorfor kan fattigdomsgapet likevel si noe viktig om forskjellen mellom dem?",
        "Når grensen flyttes, endres antallet fattige. Verdensbanken bruker derfor også grenser på 4,20 og 8,30 dollar per dag for land med middels inntekt. Hvem har makt når man bestemmer hvor grensen skal gå?"
      ],
      stoppOgTenk: "Hvorfor tror du man bruker medianen og ikke gjennomsnittet når man skal finne ut hva som er en vanlig inntekt?"
    },
    {
      del: "Hva er fattigdom?",
      tittel: "Hvordan måler vi utvikling?",
      lett: [
        "Man kan sammenligne land med **BNP per innbygger**. Det viser hvor mye et land produserer per person.",
        "Men BNP sier ikke alt. Pengene kan være samlet hos noen få.",
        "FN bruker derfor også **HDI**. Den måler levealder, utdanning og inntekt.",
        "Norge ligger helt øverst eller nesten øverst på HDI-lista."
      ],
      tekst: [
        "En vanlig måte å sammenligne land på er [[BNP per innbygger]] – verdien av alt som produseres i et land i løpet av et år, delt på antall innbyggere. Men BNP sier ikke alt. Et land kan ha høyt BNP selv om pengene er samlet hos noen få, og BNP sier ingenting om hvor lenge folk lever eller om barna går på skole.",
        "FN bruker derfor også **Human Development Index (HDI)**, eller [[menneskelig utviklingsindeks]]. Den kombinerer tre ting: forventet levealder, utdanning og inntekt. Norge har i mange år ligget helt øverst eller nesten øverst på lista. Andre mål er barnedødelighet, andelen som kan lese og skrive, og tilgang til rent vann og strøm."
      ],
      utfordring: [
        "Hvis du skulle lage din egen utviklingsindeks, hvilke tre eller fire ting ville du målt? Begrunn valgene, og forklar hva indeksen din ville avslørt som BNP ikke viser."
      ]
    },

    // =========================================================
    // DEL 2: FATTIGDOM I VERDEN
    // =========================================================
    {
      del: "Fattigdom i verden",
      tittel: "Verden blir bedre – men saktere",
      lett: [
        "I **1990** var over **2 milliarder** mennesker ekstremt fattige.",
        "I dag er det rundt **800 millioner**. Det er omtrent **1 av 10** mennesker i verden.",
        "Mange land i **Asia**, som Kina og India, har blitt mye rikere.",
        "Nå går det **saktere**. Krig, sykdom og dårlig vær gjør det vanskelig.",
        "De fleste ekstremt fattige bor i **Afrika sør for Sahara**."
      ],
      tekst: [
        "I 1990 levde rundt 2,3 milliarder mennesker i ekstrem fattigdom. Det var over en tredel av verdens befolkning. Ifølge Verdensbanken er tallet i dag rundt 800 millioner, eller omtrent én av ti. Barnedødeligheten er mer enn halvert, og flere barn enn noen gang går på skole. Den største endringen skjedde i Øst- og Sør-Asia. Særlig i Kina og India har hundrevis av millioner kommet seg ut av ekstrem fattigdom.",
        "Men nedgangen har bremset opp. Koronapandemien gjorde at antallet ekstremt fattige økte i 2020 for første gang på over tjue år. Høy gjeld, krig og ekstremvær gjør det vanskelig for mange land å komme videre. I dag bor de fleste ekstremt fattige i [[Afrika sør for Sahara]] og i land preget av krig og konflikt. I land som Madagaskar lever et stort flertall av befolkningen under grensen.",
        "Bruker man en høyere grense, ser bildet annerledes ut. Nesten halvparten av verdens befolkning lever for under 8,30 dollar om dagen. Mange har altså kommet seg ut av den verste fattigdommen, men lever fortsatt nær grensen. Et tørkeår eller en sykdom i familien kan sende dem tilbake."
      ],
      utfordring: [
        "Verdensbanken mener at **jobber** er den viktigste veien ut av fattigdom. Hvorfor er en fast jobb ofte bedre enn kontantstøtte på lang sikt? Og når kan støtte likevel være det beste?",
        "Hans Rosling mente at mange har et utdatert bilde av verden. Hva tror du klassen din ville svart hvis dere ble spurt om fattigdommen i verden har økt eller gått ned de siste 30 årene? Hvorfor tror du mange tar feil?"
      ],
      stoppOgTenk: "Både «verden blir bedre» og «verden har store problemer» er sant. Hvordan kan begge deler være riktig samtidig?"
    },
    {
      del: "Fattigdom i verden",
      tittel: "Hvorfor er noen land fattige?",
      lett: [
        "Det finnes **mange grunner** til at noen land er fattige.",
        "**Naturen:** tørke, flom og sykdommer som malaria kan gjøre livet vanskelig.",
        "**Historien:** Mange land var **kolonier**. Andre land tok råvarene deres.",
        "**Styret:** Krig og **korrupsjon** gjør at penger forsvinner.",
        "Mange forskere mener at et **godt og ærlig styre** er det viktigste."
      ],
      tekst: [
        "Det finnes ingen enkel forklaring. Noen forklaringer handler om **naturforhold**: tørke, flom, sykdommer som malaria og mangel på god jord kan gjøre det vanskelig å skape vekst. Land uten kystlinje har dyrere transport.",
        "Andre forklaringer handler om **historie**. Mange land i Afrika, Asia og Latin-Amerika var kolonier. Kolonimaktene hentet ut råvarer og bygde ofte bare veier og jernbaner fra gruvene til havnene. Mange grenser ble tegnet uten hensyn til folkene som bodde der.",
        "En tredje gruppe forklaringer handler om **styresett**. En svak stat med mye [[korrupsjon]] klarer ikke å bygge skoler og veier, og folk tør ikke å investere fordi de ikke vet om de får beholde det de tjener. Mange fattige land mangler også [[kapital]] – maskiner, bygninger og penger som kan brukes til å skape mer. Lav utdanning gjør det vanskelig å ta i bruk ny teknologi. Mange forskere mener at gode institusjoner – rettsstat, fungerende skoler og et styre som tjener folket – er det viktigste for utvikling."
      ],
      utfordring: [
        "Noen land med mye olje, gull eller diamanter har likevel mye fattigdom og konflikt. Forskere kaller dette noen ganger «ressursforbannelsen». Hvorfor kan rike naturressurser gjøre det lettere for korrupte ledere å holde på makten? Sammenlign med hvordan Norge har forvaltet oljeformuen."
      ],
      stoppOgTenk: "Hvilken forklaring synes du er mest overbevisende? Kan flere være riktige samtidig?"
    },
    {
      del: "Fattigdom i verden",
      tittel: "Fattigdomsfella",
      lett: [
        "Det kan være vanskelig å komme seg ut av fattigdom.",
        "En fattig familie har kanskje ikke råd til **skole** for barna.",
        "Da blir det vanskelig for barna å få gode jobber senere.",
        "Dette kalles en **fattigdomsfelle** eller en **ond sirkel**.",
        "Gratis skole, vaksiner, rent vann og små lån kan hjelpe folk ut av fella."
      ],
      tekst: [
        "Fattigdom kan være vanskelig å komme seg ut av. En familie uten penger har ikke råd til å sende barna på skole, kjøpe bedre såkorn eller betale for helsehjelp. Da blir det også vanskelig for barna å få bedre jobber senere. Dette kalles en [[fattigdomsfelle]] eller en ond sirkel. Det samme kan skje for et helt land: Fattige innbyggere betaler lite skatt, staten får lite penger til skoler og veier, og da blir det vanskelig å skape vekst.",
        "Ulike tiltak kan bryte sirkelen: gratis skole, vaksiner, rent vann, små lån til folk som vil starte en bedrift ([[mikrolån]]) og kontantoverføringer til de fattigste. Særlig utdanning for jenter har vist seg å ha stor effekt. Jenter som går lenger på skole, gifter seg senere, får færre barn og tjener mer – og barna deres får det ofte bedre."
      ],
      utfordring: [
        "Tegn en ond sirkel med minst fire ledd som viser hvordan fattigdom kan gå i arv. Tegn deretter en «god sirkel» der ett tiltak bryter mønsteret. Hvor i sirkelen er det lurest å sette inn tiltaket?"
      ]
    },
    {
      del: "Fattigdom i verden",
      tittel: "Fra tusenårsmål til bærekraftsmål",
      lett: [
        "I **2000** satte FN seg **tusenårsmålene**.",
        "Ett mål var å **halvere** den ekstreme fattigdommen fra 1990 til 2015.",
        "Det målet ble nådd i verden som helhet.",
        "I **2015** kom **bærekraftsmålene**. Mål 1 er å utrydde ekstrem fattigdom innen **2030**.",
        "Det ser ut til å bli vanskelig å nå."
      ],
      tekst: [
        "I år 2000 ble verdens ledere i FN enige om åtte [[tusenårsmål|tusenårsmålene]]. Det første var å halvere andelen ekstremt fattige mellom 1990 og 2015. Det målet ble nådd for verden som helhet, mye takket være den raske veksten i Asia. Men mange land i Afrika sør for Sahara nådde det ikke.",
        "I 2015 ble tusenårsmålene erstattet av de 17 [[bærekraftsmålene]]. Mål 1 er å utrydde all ekstrem fattigdom innen 2030, og mål 10 er å redusere ulikhet i og mellom land. Med dagens utvikling regner Verdensbanken med at det fortsatt vil være flere hundre millioner ekstremt fattige i 2030 hvis ikke veksten tar seg opp."
      ],
      utfordring: [
        "Hvorfor tror du FN valgte å skrive mål om **ulikhet** inn i bærekraftsmålene, og ikke bare mål om fattigdom? Kan et land bli kvitt ekstrem fattigdom og likevel ha et problem med ulikhet?"
      ],
      stoppOgTenk: "Er det lurt å sette mål man kanskje ikke klarer å nå? Hva kan et slikt mål likevel være godt for?"
    },

    // =========================================================
    // DEL 3: FATTIGDOM I NORGE
    // =========================================================
    {
      del: "Fattigdom i Norge",
      tittel: "Lavinntekt i Norge",
      lett: [
        "Norge har **ingen offisiell** fattigdomsgrense.",
        "**SSB** (Statistisk sentralbyrå) teller hvor mange som har **lavinntekt**.",
        "Omtrent **1 av 10** i Norge har lavinntekt.",
        "Noen har lav inntekt i **mange år** på rad. Det kalles **vedvarende lavinntekt**.",
        "Over **100 000 barn** i Norge vokser opp i familier med vedvarende lavinntekt."
      ],
      tekst: [
        "Norge har ingen offisiell fattigdomsgrense. [[SSB]] bruker i stedet begrepet [[lavinntekt]]. De regner ut medianinntekten og teller hvor mange som har mindre enn 60 prosent av den. Studenter holdes utenfor, fordi de ofte har lav inntekt i en kort periode. I 2024 hadde rundt 11 prosent av befolkningen lavinntekt etter denne grensen.",
        "Det er stor forskjell på å ha lav inntekt ett år og å ha det i mange år. Derfor måler SSB også [[vedvarende lavinntekt]] – lav inntekt i gjennomsnitt over tre år. Rundt 9–10 prosent av befolkningen var i denne gruppen i perioden 2022–2024. Over 100 000 barn i Norge vokser opp i familier med vedvarende lavinntekt.",
        "En familie med fire personer trenger mer penger enn en som bor alene, men ikke fire ganger så mye. De deler jo bolig, kjøleskap og strømregning. Når SSB sammenligner husholdninger, bruker de derfor en [[ekvivalensskala]]: Den første voksne teller 1, neste voksen teller 0,5, og hvert barn teller 0,3. En familie med to voksne og to barn regnes dermed som 2,1 «forbruksenheter»."
      ],
      utfordring: [
        "Hvis alle i Norge plutselig fikk dobbelt så høy inntekt, hvor mange ville da hatt lavinntekt etter EUs grense? Forklar hvorfor. Hva sier dette om styrker og svakheter ved et relativt mål?",
        "Regn ut: En familie med to voksne og ett barn – hvor mange forbruksenheter blir det etter EU-skalaen? Hvorfor tror du barn teller mindre enn voksne?"
      ],
      stoppOgTenk: "Hvorfor tror du studenter holdes utenfor når SSB teller hvor mange som har lavinntekt?"
    },
    {
      del: "Fattigdom i Norge",
      tittel: "Levekår – å mangle det andre har",
      lett: [
        "Inntekt sier ikke alt. SSB spør også folk om **hvordan de har det**.",
        "Omtrent **1 av 5** mangler minst én ting de fleste har, for eksempel råd til en ukes ferie.",
        "Omtrent **1 av 5** ville ikke klart en stor regning som kommer plutselig.",
        "Omtrent **1 av 12** sier det er vanskelig å få pengene til å strekke til."
      ],
      tekst: [
        "Inntekt er ikke det eneste målet på fattigdom. Hvert år spør SSB et stort utvalg av befolkningen om [[levekår]]. Spørsmålene handler om hva folk har råd til: Kan du ta en ukes ferie borte hjemmefra? Kan du kjøpe nye klær ved behov? Har barna råd til fritidsaktiviteter? Klarer du å betale en uventet regning på over 20 000 kroner uten å låne?",
        "Svarene for 2025 og 2026 viser at omtrent én av fem mangler minst én slik ting. Rundt én av fem ville ikke klart en stor, uventet utgift. Rundt åtte prosent sier at det er vanskelig å få endene til å møtes, og rundt sju prosent har hatt problemer med å betale husleie, lån eller strøm i tide. Å mangle det andre tar for gitt, kalles [[materiell mangel]]."
      ],
      utfordring: [
        "Levekårsundersøkelsen bygger på hva folk selv svarer. Hva er fordelene med å spørre folk direkte, sammenlignet med bare å se på inntekten deres? Kan det også være svakheter?"
      ],
      stoppOgTenk: "Hva synes du bør være med på en liste over ting «alle» i Norge burde ha råd til?"
    },
    {
      del: "Fattigdom i Norge",
      tittel: "Hvem rammes?",
      lett: [
        "Noen grupper har oftere lav inntekt enn andre.",
        "Det gjelder blant annet folk **uten jobb**, **enslige forsørgere** og folk med **lite utdanning**.",
        "Også folk som er **syke over lang tid**, og noen **innvandrergrupper**, har oftere lav inntekt.",
        "**Barn** kan ikke gjøre noe med familiens økonomi. Men det påvirker hverdagen deres.",
        "Skolen kan gjøre mye for at ingen skal føle seg utenfor."
      ],
      tekst: [
        "I rike land som Norge er det særlig noen grupper som oftere har lav inntekt: folk som står utenfor arbeidslivet, [[enslige forsørgere|enslig forsørger]], folk med lite utdanning, folk med langvarig sykdom og noen grupper av innvandrere – særlig de som nylig har kommet til landet. Det viktigste skillet går mellom dem som har en fast jobb, og dem som ikke har det.",
        "Barn velger ikke familiens økonomi selv. Mange barn i lavinntektsfamilier har foreldre som står utenfor arbeidslivet. For barna kan lav inntekt bety at de ikke kan være med på aktiviteter, at de bor trangt, eller at de må flytte ofte. Forskning viser at det å vokse opp med lite penger øker risikoen for at man selv får lav inntekt som voksen. Derfor diskuterer politikerne mye hvordan man kan hindre at fattigdom går i arv. Noen vil ha mer støtte til familiene, andre mener det viktigste er å få flere voksne i jobb. Mange kommuner tilbyr også gratis fritidsaktiviteter og utstyrssentraler der barn kan låne ski og sykler."
      ],
      utfordring: [
        "«Den beste medisinen mot fattigdom er en jobb.» Drøft påstanden. Hvem passer den godt for, og hvem passer den dårlig for?"
      ],
      stoppOgTenk: "Hva kan skolen gjøre for at elever fra familier med lite penger ikke skal føle seg utenfor?"
    },

    // =========================================================
    // DEL 4: ULIKHET
    // =========================================================
    {
      del: "Ulikhet",
      tittel: "Fra stender til klasser",
      lett: [
        "I alle samfunn har noen mer **makt**, **penger** og **status** enn andre.",
        "Før var samfunnet delt i **stender**. I Norden var det fire: adel, prester, borgere og bønder.",
        "Man ble født inn i en stand og ble der hele livet.",
        "På **1800-tallet** ble samfunnet delt i **klasser** i stedet, for eksempel arbeidere og fabrikkeiere.",
        "I India fantes det et **kastesystem**, og i Sør-Afrika et **apartheidsystem**. Der var forskjellene ekstra strenge."
      ],
      tekst: [
        "[[Sosial ulikhet|sosial ulikhet]] betyr at mennesker har ulik tilgang til ting som er verdifulle i et samfunn – som penger, makt, utdanning og respekt. Når samfunnet er delt i lag over hverandre, kaller vi det [[sosial lagdeling]]. Lagene kan synes gjennom statussymboler: klær, biler, boliger eller måten folk snakker på.",
        "I Europa var samfunnet lenge delt i [[stender]]. I England og Frankrike var det tre stender, i Norden fire: adel, geistlighet, borgere og bønder. Man ble som regel født inn i en stand, og hver stand hadde sine egne rettigheter og plikter. Standssamfunnet ble oppløst på 1800-tallet. I Norge ble adelen avskaffet i 1821.",
        "Med industrialiseringen vokste [[klassesamfunnet]] fram. Nå var det eierskap og arbeid som delte folk, ikke fødsel. Karl Marx delte samfunnet i kapitalister som eide fabrikkene, en mellomgruppe av småborgere, og arbeidere – proletarer – som bare hadde arbeidskraften sin å selge.",
        "Noen samfunn har hatt ekstra strenge skiller. Det tradisjonelle [[kastesystemet]] i India er et eksempel der folk ble født inn i grupper som bestemte yrke og ekteskap. I Sør-Afrika delte [[apartheid]] befolkningen etter hudfarge fra 1948 til begynnelsen av 1990-tallet."
      ],
      utfordring: [
        "I et standssamfunn var det nesten umulig å bevege seg fra ett lag til et annet. Forskere bruker ordet **sosial mobilitet** om hvor lett det er å flytte seg opp eller ned. Hvorfor tror du sosial mobilitet ofte regnes som et tegn på et rettferdig samfunn?"
      ],
      stoppOgTenk: "Hvilke statussymboler finnes blant ungdom i dag? Hvorfor tror du statussymboler er viktige for mange?"
    },
    {
      del: "Ulikhet",
      tittel: "Status og kulturell kapital",
      lett: [
        "I dag snakker vi sjelden om klasser og stender.",
        "Forskere bruker heller ordet **sosioøkonomisk status**. Det bygger på **utdanning**, **inntekt** og **yrke**.",
        "Det handler ikke bare om penger. Også **kunnskap** og **vaner** kan gi fordeler.",
        "Et barn som har mange bøker hjemme, kan få en fordel på skolen. Dette kalles **kulturell kapital**."
      ],
      tekst: [
        "Etter andre verdenskrig gjorde sosialdemokratisk politikk i Norge og Norden at klasseskillene ble svakere. Gratis skole, lån til utdanning og en sterk velferdsstat ga flere muligheter enn før. I dag snakker forskere sjelden om klasser, men heller om [[sosioøkonomisk status]]. Den måles ut fra utdanning, inntekt og yrke.",
        "Ulikhet handler ikke bare om penger. Den franske sosiologen Pierre Bourdieu brukte begrepet [[kulturell kapital]] om kunnskap, språk, vaner og smak som gir fordeler i samfunnet. Et barn som vokser opp med bøker i hylla, samtaler om nyheter ved middagsbordet og foreldre som kjenner skolesystemet, har ofte et forsprang på skolen – selv om familien ikke er spesielt rik."
      ],
      utfordring: [
        "Hvis skolen belønner kulturell kapital som noen elever har med seg hjemmefra, kan skolen da øke ulikheten i stedet for å minske den? Hva kan skolen gjøre for å gi alle elever like muligheter?"
      ]
    },
    {
      del: "Ulikhet",
      tittel: "Inntekt og formue",
      lett: [
        "**Inntekt** er penger man får, for eksempel lønn.",
        "**Formue** er det man eier, for eksempel hus, aksjer og penger i banken.",
        "Forskjellene i formue er mye **større** enn forskjellene i inntekt.",
        "**Gjennomsnittet** kan bli høyt hvis noen få er veldig rike. **Medianen** viser bedre hva som er vanlig."
      ],
      tekst: [
        "[[Økonomisk ulikhet|økonomisk ulikhet]] kan handle om to ting. [[Inntekt|inntekt]] er det man tjener eller får i løpet av en periode, for eksempel lønn, pensjon eller trygd. [[Formue|formue]] er det man eier på et tidspunkt: bolig, hytte, aksjer og penger i banken, minus gjelden. Forskjellene i formue er nesten alltid mye større enn forskjellene i inntekt, både i Norge og i verden. Den rikeste ene prosenten av verdens befolkning eier nesten halvparten av all formue.",
        "Når man sammenligner, er det viktig å skille mellom [[gjennomsnitt]] og median. Tenk deg ti personer i et rom som tjener 500 000 kroner hver. Så kommer en milliardær inn. Gjennomsnittsinntekten i rommet skyter i været, men medianen – den i midten – er nesten den samme. Derfor bruker man ofte medianen når man skal beskrive en «vanlig» inntekt."
      ],
      utfordring: [
        "Økonomer skiller også mellom **personlig** inntektsfordeling (hvordan inntekten fordeles mellom personer) og **funksjonell** fordeling (hvordan den fordeles mellom lønn til arbeidere og avkastning til dem som eier bedrifter og naturressurser). Hvorfor kan det være nyttig å se på begge?"
      ],
      stoppOgTenk: "Hvorfor tror du forskjellene i formue er større enn forskjellene i inntekt?"
    },
    {
      del: "Ulikhet",
      tittel: "Gini-koeffisienten og Lorenz-kurven",
      lett: [
        "Forskere kan **måle** ulikhet med et tall som heter **Gini-koeffisienten**.",
        "Tallet går fra **0** til **1**.",
        "**0** betyr at alle har like mye. **1** betyr at én person har alt.",
        "Norge har rundt **0,29**. Det er lavt.",
        "**Sør-Afrika** har rundt **0,62**. Det er blant de høyeste i verden."
      ],
      tekst: [
        "Det vanligste målet på økonomisk ulikhet er [[Gini-koeffisienten]], oppkalt etter den italienske statistikeren Corrado Gini. Den går fra 0 til 1. Hvis alle har nøyaktig like stor inntekt, er Gini-koeffisienten 0. Hvis én person har all inntekten og resten ingenting, er den 1. Jo høyere tall, desto større ulikhet. Noen ganger oppgis tallet i prosent, fra 0 til 100.",
        "Ifølge OECD hadde Norge en Gini-koeffisient på rundt 0,29 i 2023. Det er blant de laveste i verden. Sør-Afrika har den høyeste som er målt, rundt 0,62 – en arv blant annet fra apartheid. Land i Latin-Amerika, som Brasil, har også høy ulikhet.",
        "Gini-koeffisienten regnes ut fra en [[Lorenz-kurve]]. Tenk deg at alle i landet stilles opp etter inntekt, fra lavest til høyest. Kurven viser hvor stor del av den samlede inntekten de fattigste 10 prosentene har, de fattigste 20 prosentene, og så videre. Hvis alle hadde like mye, ville kurven vært en rett linje på skrå. Jo mer kurven henger under linja, desto større ulikhet."
      ],
      utfordring: [
        "Gini-koeffisienten er bare ett tall. To land kan ha samme Gini, men ulike problemer – i det ene kan det være de aller rikeste som skiller seg ut, i det andre de aller fattigste. Hvorfor bør man bruke flere mål samtidig når man vurderer ulikhet?",
        "Lag en enkel Lorenz-kurve for en «klasse» på fem personer som har 1, 2, 3, 4 og 10 kroner. Tegn den sammen med likhetslinja."
      ],
      stoppOgTenk: "Hva tror du skjer med Gini-koeffisienten i Norge hvis de rikeste blir mye rikere, mens alle andre har det som før?"
    },

    // =========================================================
    // DEL 5: HVA KAN GJØRES?
    // =========================================================
    {
      del: "Hva kan gjøres?",
      tittel: "Vekst eller omfordeling?",
      lett: [
        "Det finnes to hovedveier mot mindre fattigdom.",
        "**Vekst:** Landet blir rikere, og da får også de fattige mer.",
        "**Omfordeling:** Man tar litt fra de rike og gir til de fattige, for eksempel gjennom **skatt**.",
        "Mange mener at begge deler trengs.",
        "Norske forskere har vist at mange land kunne fjernet ekstrem fattigdom med **veldig lite** omfordeling."
      ],
      tekst: [
        "Forskere og politikere diskuterer to hovedveier mot mindre fattigdom. Den første er [[økonomisk vekst]]: Når et land blir rikere, får de fleste det bedre, også de fattige. En kjent studie fra 2002 fant at inntekten til de fattigste i gjennomsnitt øker omtrent like mye som inntekten til resten av befolkningen når et land vokser. Den store nedgangen i fattigdom i Asia skjedde i perioder med sterk vekst.",
        "Den andre veien er [[omfordeling]]: at noe av inntekten til de rikeste overføres til de fattigste, for eksempel gjennom skatt og offentlige tjenester. Relativ fattigdom kan bare fjernes på denne måten, for hvis alle blir like mye rikere, er forskjellene de samme.",
        "Norske forskere har laget en [[gnierindeks|gnierindeksen]] som måler hvor «gjerrig» et samfunn er – altså hvor mye fattigdom det har sammenlignet med hvor rike de rikeste er. Beregningene deres viser at 33 av 99 fattige land kunne fjernet all ekstrem fattigdom ved å omfordele mindre enn én prosent av landets samlede inntekt. Fattigdommen i disse landene skyldes altså ikke bare at landet er fattig, men også hvordan inntekten er fordelt."
      ],
      utfordring: [
        "Noen mener at høye skatter på de rikeste kan gjøre at færre starter bedrifter, slik at veksten blir lavere. Andre mener at store forskjeller i seg selv skader veksten, fordi mange ikke får brukt evnene sine. Finn argumenter for begge syn, og forklar hvorfor økonomer kan være uenige selv om de ser på de samme tallene."
      ],
      stoppOgTenk: "Hvis et land kunne fjernet ekstrem fattigdom med svært lite omfordeling, hvorfor tror du det likevel ikke skjer?"
    },
    {
      del: "Hva kan gjøres?",
      tittel: "Den norske modellen",
      lett: [
        "Norge har **små** økonomiske forskjeller sammenlignet med de fleste land.",
        "De som tjener mest, betaler **mer skatt**. Det kalles **progressiv skatt**.",
        "Fagforeninger og arbeidsgivere forhandler om **lønn** sammen. Det gjør lønningene jevnere.",
        "Alle får **gratis skole** og nesten gratis **helsehjelp**.",
        "Men forskjellene i Norge har **økt** de siste tiårene."
      ],
      tekst: [
        "Norge er et av landene i verden med minst økonomiske forskjeller. En grunn er [[progressiv skatt]]: De som tjener mest, betaler en større del av inntekten sin i skatt. Men forskning viser at skattesystemet ikke er det viktigste. Enda viktigere er at fagforeninger og arbeidsgivere forhandler om lønn sammen for store deler av arbeidslivet. Det gjør at forskjellen mellom høye og lave lønninger blir mindre allerede før skatten trekkes.",
        "Den tredje grunnen er [[velferdsstaten]]: Alle får gratis skole og helsehjelp, og de som blir syke, gamle eller arbeidsløse, får støtte fra [[folketrygden]]. Slike [[velferdsgoder]] betyr mest for dem som har minst. Dette kalles ofte den nordiske eller norske modellen.",
        "Likevel har forskjellene økt de siste tiårene. De rikeste har fått en større del av kaka, særlig av formuen, og flere barn vokser opp i familier med lav inntekt. Politikerne er uenige om hva som er de beste tiltakene. Noen vil ha høyere skatt på formue og høye inntekter, andre mener lavere skatter gir flere arbeidsplasser og mer vekst."
      ],
      utfordring: [
        "Hvorfor kan det være lettere å holde små forskjeller i et land der mange er med i fagforeninger? Hva tror du skjer med lønnsforskjellene hvis hver arbeidstaker må forhandle om lønn helt alene?"
      ],
      stoppOgTenk: "Hvilke velferdsgoder bruker du og familien din, kanskje uten å tenke over det?"
    },
    {
      del: "Hva kan gjøres?",
      tittel: "Bistand – hjelper det?",
      lett: [
        "**Bistand** er hjelp fra rike land til fattige land.",
        "Norge gir rundt **1 prosent** av inntekten sin i bistand hvert år.",
        "Pengene går blant annet til helse, skole, nødhjelp og klima.",
        "Noen mener bistand redder mange liv.",
        "Andre mener **handel** og **jobber** betyr mer enn gaver."
      ],
      tekst: [
        "Norge gir rundt én prosent av bruttonasjonalinntekten i [[bistand]] til fattige land hvert år, og er blant landene som gir mest i forhold til størrelsen. Pengene går blant annet til helse, utdanning, nødhjelp og klimatiltak.",
        "Men det er uenighet om hvor godt bistand virker. Noen peker på store suksesser, som vaksineprogrammer som har reddet millioner av liv. Andre mener bistand kan gjøre land avhengige og havne hos korrupte ledere, og at rettferdig handel, investeringer og arbeidsplasser betyr mer enn gaver. Mange er enige om at det viktigste er at landene selv får bygge opp sterke institusjoner og egen økonomi."
      ],
      utfordring: [
        "Bistand kan gis som nødhjelp etter en katastrofe eller som langsiktig utviklingshjelp. Hvorfor er de to så forskjellige? Hvilke farer kan det være ved hver av dem?"
      ],
      stoppOgTenk: "Hvis du skulle bestemme hvordan Norge brukte bistandspengene, hva ville du prioritert – og hvorfor?"
    }
  ],

  tidslinje: [
    { dato: "1821", tekst: "Stortinget vedtar å avskaffe adelen i Norge. Standssamfunnet er på vei ut." },
    { dato: "1848", tekst: "Karl Marx og Friedrich Engels gir ut «Det kommunistiske manifest», som beskriver kampen mellom klassene." },
    { dato: "1905", tekst: "Max Lorenz lanserer Lorenz-kurven for å vise hvordan inntekt og formue er fordelt." },
    { dato: "1912", tekst: "Corrado Gini lanserer målet som senere blir kalt Gini-koeffisienten." },
    { dato: "1948", tekst: "Apartheid blir offisiell politikk i Sør-Afrika og deler befolkningen etter hudfarge." },
    { dato: "1966", tekst: "Stortinget vedtar folketrygden, som trer i kraft året etter. Den gir alle rett til pensjon og støtte." },
    { dato: "1979", tekst: "Verdensbanken begynner å bruke en felles fattigdomsgrense for hele verden." },
    { dato: "1990", tekst: "FN lanserer Human Development Index (HDI). Over en tredel av verdens befolkning lever i ekstrem fattigdom." },
    { dato: "2000", tekst: "FN vedtar tusenårsmålene, med mål om å halvere den ekstreme fattigdommen innen 2015." },
    { dato: "2006", tekst: "Muhammad Yunus og Grameen Bank får Nobels fredspris for arbeidet med mikrolån." },
    { dato: "2015", tekst: "FN vedtar bærekraftsmålene. Mål 1 er å utrydde fattigdom, mål 10 å redusere ulikhet. Målet om å halvere fattigdommen fra 1990 er nådd for verden som helhet." },
    { dato: "2020", tekst: "Koronapandemien gjør at antallet ekstremt fattige øker for første gang på over 20 år." },
    { dato: "2025", tekst: "Verdensbanken hever grensen for ekstrem fattigdom til 3 dollar per dag." }
  ],

  personer: [
    { navn: "Karl Marx", levde: "1818–1883", rolle: "Tysk filosof og økonom", tekst: "Han mente at historien var preget av kamp mellom klasser, og delte samfunnet i kapitalister, småborgere og arbeidere. Ideene hans fikk enorm betydning for arbeiderbevegelsen – og for kommunistiske diktaturer på 1900-tallet." },
    { navn: "Max Lorenz", levde: "1876–1959", rolle: "Amerikansk økonom", tekst: "Som ung student lanserte han i 1905 en kurve som viser hvordan inntekt eller formue er fordelt i et land. Lorenz-kurven brukes fortsatt over hele verden." },
    { navn: "Corrado Gini", levde: "1884–1965", rolle: "Italiensk statistiker", tekst: "Han utviklet i 1912 målet på ulikhet som bærer navnet hans. Gini-koeffisienten er i dag det mest brukte tallet når man sammenligner ulikhet mellom land." },
    { navn: "Muhammad Yunus", levde: "f. 1940", rolle: "Økonom fra Bangladesh", tekst: "Han startet en bank som ga små lån til fattige, særlig kvinner, slik at de kunne starte egne små bedrifter. I 2006 fikk han og banken hans Nobels fredspris." },
    { navn: "Hans Rosling", levde: "1948–2017", rolle: "Svensk lege og statistiker", tekst: "Han ble verdensberømt for foredrag der han brukte levende diagrammer til å vise at verden har blitt mye bedre enn mange tror. Han mente at mange har et utdatert bilde av «fattige» og «rike» land." },
    { navn: "Kalle Moene", levde: "f. 1950", rolle: "Norsk økonom", tekst: "Han har forsket mye på hvorfor de nordiske landene har små forskjeller, og har vært med på å utvikle gnierindeksen, som måler hvor «gjerrig» et samfunn er mot sine fattigste." }
  ],

  ord: {
    "absolutt fattigdom": "Når man ikke har nok til å dekke grunnleggende behov som mat, rent vann, klær, bolig og helsehjelp.",
    "relativ fattigdom": "Når man har mye mindre enn de fleste andre i samfunnet man bor i.",
    "fattigdomsgrense": "En inntektsgrense som brukes for å telle hvor mange som er fattige. Den som har mindre, regnes som fattig.",
    "Verdensbanken": "En internasjonal bank eid av nesten alle land i verden. Den låner ut penger til utvikling og lager statistikk om fattigdom.",
    "kjøpekraftkorrigerte dollar": "Dollar som er regnet om slik at de kan kjøpe like mye i alle land. Gjør det mulig å sammenligne inntekter mellom land med ulike priser.",
    "medianinntekt": "Inntekten til personen i midten hvis alle stilles opp fra lavest til høyest inntekt.",
    "lavinntekt": "Når en husholdning har mindre enn 60 prosent av medianinntekten i landet (EUs grense).",
    "vedvarende lavinntekt": "Lavinntekt over flere år. SSB ser på gjennomsnittet for tre år.",
    "ekvivalensskala": "En regel for å sammenligne husholdninger av ulik størrelse. Store husholdninger trenger mer, men ikke like mye per person.",
    "levekår": "Hvordan folk har det, for eksempel med bolig, økonomi, helse, arbeid og fritid.",
    "materiell mangel": "Å ikke ha råd til ting de fleste andre har, som ferie, nye klær eller fritidsaktiviteter.",
    "SSB": "Statistisk sentralbyrå, som lager offisiell statistikk om Norge.",
    "BNP per innbygger": "Verdien av alt som produseres i et land på et år, delt på antall innbyggere.",
    "menneskelig utviklingsindeks": "FNs mål på utvikling (HDI), som kombinerer levealder, utdanning og inntekt.",
    "Afrika sør for Sahara": "Landene i Afrika som ligger sør for Saharaørkenen. Her bor de fleste av verdens ekstremt fattige i dag.",
    "korrupsjon": "Når noen misbruker makt eller stilling for å skaffe seg selv eller andre fordeler, for eksempel gjennom bestikkelser.",
    "kapital": "Ressurser som kan brukes til å skape mer, som maskiner, bygninger, verktøy og penger til investering.",
    "fattigdomsfelle": "En ond sirkel der fattigdom gjør det vanskelig å skaffe seg det man trenger for å komme ut av fattigdommen.",
    "mikrolån": "Små lån til fattige mennesker som vil starte eller utvide en liten bedrift.",
    "tusenårsmålene": "Åtte mål FN vedtok i 2000 for å redusere fattigdom og bedre levekårene i verden innen 2015.",
    "bærekraftsmålene": "17 mål FN vedtok i 2015 for å utrydde fattigdom, redusere ulikhet og stanse klimaendringene innen 2030.",
    "enslig forsørger": "En mor eller far som bor alene med barna sine og må forsørge dem uten en annen voksen i husholdningen.",
    "sosial ulikhet": "At mennesker har ulik tilgang til ting som er verdifulle i samfunnet, som penger, makt, utdanning og respekt.",
    "sosial lagdeling": "At et samfunn er delt i lag eller grupper over hverandre, med ulik makt, rikdom og status.",
    "stender": "Grupper i det gamle samfunnet som man ble født inn i, med egne rettigheter og plikter – som adel, geistlighet, borgere og bønder.",
    "klassesamfunnet": "Et samfunn der folk deles i grupper ut fra eierskap, arbeid og inntekt – for eksempel arbeidere og fabrikkeiere.",
    "kastesystemet": "Et tradisjonelt system i India der folk ble født inn i grupper som bestemte yrke, status og hvem man kunne gifte seg med.",
    "apartheid": "Politikken i Sør-Afrika (1948–1994) der befolkningen ble skilt og behandlet ulikt etter hudfarge.",
    "sosioøkonomisk status": "En persons plass i samfunnet målt ut fra utdanning, inntekt og yrke.",
    "kulturell kapital": "Kunnskap, språk, vaner og smak som gir fordeler i samfunnet, for eksempel på skolen.",
    "økonomisk ulikhet": "Forskjeller i inntekt og formue mellom personer, grupper eller land.",
    "inntekt": "Penger man tjener eller får i løpet av en periode, for eksempel lønn, pensjon eller trygd.",
    "formue": "Det man eier, som bolig, aksjer og bankinnskudd, minus gjelden.",
    "gjennomsnitt": "Summen av alle verdiene delt på hvor mange det er. Kan bli dratt opp av noen få svært høye verdier.",
    "Gini-koeffisienten": "Et tall fra 0 til 1 som måler økonomisk ulikhet. 0 betyr at alle har like mye, 1 at én har alt.",
    "Lorenz-kurve": "En kurve som viser hvor stor del av den samlede inntekten de fattigste prosentene av befolkningen har.",
    "økonomisk vekst": "At verdiene som produseres i et land, øker fra ett år til det neste.",
    "omfordeling": "At noe av inntekten eller formuen til noen overføres til andre, for eksempel gjennom skatt og trygd.",
    "gnierindeksen": "Et mål laget av norske forskere som viser hvor mye fattigdom et land har sammenlignet med hvor rike de rikeste er.",
    "progressiv skatt": "Et skattesystem der de som tjener mest, betaler en større del av inntekten sin i skatt.",
    "velferdsstaten": "Et samfunn der staten sørger for at alle får skole, helsehjelp og støtte når de trenger det.",
    "folketrygden": "Den offentlige trygdeordningen i Norge, som gir blant annet pensjon og støtte ved sykdom og arbeidsløshet.",
    "velferdsgoder": "Tjenester og støtte fra det offentlige, som skole, helsehjelp, barnehage og trygd.",
    "bistand": "Hjelp i form av penger, varer eller kunnskap fra rike land til fattige land."
  },

  sammendrag: [
    "Absolutt fattigdom betyr å mangle grunnleggende behov. Relativ fattigdom betyr å ha mye mindre enn andre i samfunnet.",
    "Verdensbanken regner den som har under 3 dollar per dag (kjøpekraftkorrigert) som ekstremt fattig. I rike land brukes ofte 60 prosent av medianinntekten som grense.",
    "Utvikling kan måles med BNP per innbygger og HDI.",
    "Andelen ekstremt fattige har falt fra over en tredel i 1990 til omtrent en tidel i dag, men nedgangen går saktere, og fattigdommen samles i Afrika sør for Sahara.",
    "Årsakene til fattigdom kan være naturforhold, kolonihistorie, krig, korrupsjon, lite kapital og svake institusjoner. Fattigdom kan bli en ond sirkel.",
    "Norge har ingen offisiell fattigdomsgrense. SSB måler lavinntekt og levekår. Rundt én av ti har lavinntekt, og over 100 000 barn vokser opp i familier med vedvarende lavinntekt.",
    "Samfunn har vært delt i stender, klasser og kaster. I dag snakker vi heller om sosioøkonomisk status og kulturell kapital.",
    "Økonomisk ulikhet kan måles med Gini-koeffisienten og Lorenz-kurven. Norge har lav ulikhet, Sør-Afrika har den høyeste.",
    "Fattigdom kan reduseres gjennom økonomisk vekst og omfordeling. I Norge betyr lønnsforhandlinger og velferdsgoder mer enn skatten for å holde forskjellene små.",
    "Norge gir mye bistand, men det er uenighet om hvor godt bistand virker."
  ],

  oppgaver: {
    1: {
      finn: [
        "Hva er forskjellen på absolutt og relativ fattigdom?",
        "Hvor går Verdensbankens grense for ekstrem fattigdom?",
        "Hvilke tre ting måler HDI?",
        "Hvilke fire stender fantes i Norden?",
        "Hva betyr det at Gini-koeffisienten er 0? Hva betyr det at den er 1?"
      ],
      forsta: [
        "Forklar med egne ord hva en fattigdomsfelle er.",
        "Forklar forskjellen på inntekt og formue.",
        "Forklar hvorfor BNP per innbygger ikke sier alt om hvordan folk har det."
      ],
      diskuter: [
        { tekst: "Hva trenger et barn i Norge for ikke å føle seg utenfor? Lag en liste sammen.", partner: true }
      ]
    },
    2: {
      finn: [
        "Finn tre ulike forklaringer på hvorfor noen land er fattige.",
        "Finn tre grupper som oftere har lavinntekt i Norge.",
        "Hvordan har antallet ekstremt fattige i verden endret seg siden 1990, og hvor bor de fleste i dag?"
      ],
      forsta: [
        "Forklar hvordan SSB måler lavinntekt, og hvorfor de bruker medianen.",
        "Forklar hva kulturell kapital er, og gi et eksempel fra skolen.",
        "Forklar hvorfor Norge har mindre økonomiske forskjeller enn mange andre land."
      ],
      diskuter: [
        { tekst: "Bør Norge gi mer eller mindre bistand? Finn argumenter for begge syn.", partner: true },
        { tekst: "Er det viktigst å få landet til å vokse, eller å fordele det man har mer rettferdig? Diskuter.", partner: true }
      ]
    },
    3: {
      finn: [
        "Bruk minst tre avsnitt til å forklare hvordan fattigdommen i verden har endret seg siden 1990, og hvorfor."
      ],
      forsta: [
        "Sammenlign det å være fattig i Norge med det å være fattig i et lavinntektsland. Hva er likt, og hva er ulikt?",
        "Sammenlign standssamfunnet, klassesamfunnet og dagens samfunn. Hva avgjorde hvor i samfunnet man havnet?"
      ],
      diskuter: [
        "«Rettferdig handel hjelper fattige land mer enn bistand.» Drøft påstanden.",
        "«Så lenge ingen er absolutt fattige, er ulikhet ikke et problem.» Drøft påstanden.",
        "Eksamensøving: Lag en god problemstilling om fattigdom og ulikhet. Skriv tre punkter du ville tatt med."
      ]
    }
  },

  kobletTil: ["sf9-okonomi", "sf9-globalisering", "sf9-baerekraftsmaal", "sf9-kolonialisme", "sf8-industrielle-revolusjonen", "sf10-apartheid", "sf10-fn-menneskerettigheter", "sf8-rettsstaten"],

  kilder: [
    { tittel: "Store norske leksikon: fattigdom", url: "https://snl.no/fattigdom" },
    { tittel: "Store norske leksikon: sosial ulikhet", url: "https://snl.no/sosial_ulikhet" },
    { tittel: "Store norske leksikon: økonomisk ulikhet", url: "https://snl.no/%C3%B8konomisk_ulikhet" },
    { tittel: "Store norske leksikon: inntektsfordeling", url: "https://snl.no/inntektsfordeling" },
    { tittel: "SSB: levekårsundersøkelsen (EU-SILC)", url: "https://www.ssb.no/inntekt-og-forbruk/levekar" },
    { tittel: "SSB: inntekt og formue", url: "https://www.ssb.no/inntekt-og-forbruk/inntekt-og-formue" },
    { tittel: "Verdensbanken: Poverty (engelsk)", url: "https://www.worldbank.org/en/topic/poverty/overview" },
    { tittel: "FN-sambandet: fattigdom", url: "https://www.fn.no/tema/fattigdom" },
    { tittel: "Gapminder", url: "https://www.gapminder.org/" }
  ],

  kontroller: [
    "Verdensbankens grense for ekstrem fattigdom: 3,00 USD per dag (2021-kjøpekraft, fra juni 2025; tidligere 2,15 USD). Verdensbanken (sept. 2026): ca. 811 millioner / 10,1 %; 18,2 % under 4,20; 46,2 % under 8,30. 1990: ca. 2,3 mrd.",
    "SNL: global fattigdomsgrense siden 1979; andel ekstremt fattige ca. 36 % (1990) til under 8 % (2023) – ulik grense/tidspunkt enn Verdensbankens 2026-tall. Teksten bruker «over en tredel» og «omtrent en tidel».",
    "SSB: lavinntekt (EU60, uten studenter) 11,1 % i 2024; vedvarende lavinntekt 9,5 % i 2022–2024. Barn i vedvarende lavinntekt: «over 100 000» – sjekk siste tall.",
    "SSB levekår 2025/2026: mangler minst ett gode 20,4/20,5 %; uforutsett utgift 20,6/18,3 % (24 000 kr i 2026); vanskelig å få endene til å møtes 8,1/8,0 %; betalingsproblemer 7,1/6,3 %.",
    "Gini: Norge 0,285 (OECD 2023), Sør-Afrika 0,62 (SNL).",
    "Gnierindeksen (Moene og Lind): 33 av 99 land under 1 % av BNP. Kalle Moene født 1950 – sjekk.",
    "Adelen avskaffet 1821; folketrygden vedtatt 1966, i kraft 1.1.1967; Lorenz 1905; Gini 1912; Dollar og Kraay 2002.",
    "Den rikeste 1 % eier ca. 45–48 % av formuen (UBS Global Wealth Report) – sjekk siste tall.",
    "Norsk bistand ca. 1 % av BNI (har variert mellom 0,9 og 1,1 %).",
    "Sjekk at kildelenkene fungerer."
  ]
};
