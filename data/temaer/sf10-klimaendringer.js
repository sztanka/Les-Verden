/* Tema: Klimaendringer (samfunnsfag – geografi, 10. trinn)
   Formatering: se forklaringen øverst i sf8-industrielle-revolusjonen.js
   Utvidet desember 2026 til et stort tema i fem deler med tekst på tre nivåer. Bygger videre på
   «Klima- og vegetasjonssoner» (8. trinn). Søstertema på engelsk: en10-climate-change.
   Faktagrunnlag: Store norske leksikon (klima, klimanormal, Klima i Norge, drivhuseffekten,
   CO₂-utslipp, global oppvarming, klimakrisen, klimaavtrykk, nullutslipp), WMO (State of the
   Global Climate 2025), SSB og Miljødirektoratet (utslipp 2025). Bare brukt som faktagrunnlag –
   all tekst er skrevet med egne ord. Tall endrer seg – se «kontroller». */

window.LV = window.LV || {};
window.LV.tema = {
  id: "sf10-klimaendringer",
  fag: "samfunnsfag",
  trinn: 10,
  sprak: "nb",
  tittel: "Klimaendringer",

  ingress: "Jorda blir varmere, og det er vi mennesker som er hovedårsaken. Isbreene smelter, havet stiger, og ekstremvær blir vanligere. Klimaendringene er en av de største utfordringene i vår tid – for naturen, for samfunnet og for rettferdigheten mellom land og generasjoner. Samtidig skjer det store endringer: Sol- og vindkraft vokser raskt, og nesten alle nye biler i Norge er elektriske. I dette temaet lærer du hvordan klimasystemet virker, hva forskningen viser, hvilke følger endringene får, og hvilke løsninger og dilemmaer vi står overfor.",

  maal: [
    "forklare hvordan drivhuseffekten og karbonets kretsløp virker, og hvordan mennesker påvirker dem",
    "gjøre rede for hva forskningen viser om global oppvarming, og vurdere kilder om klima kritisk",
    "beskrive følger av klimaendringene i verden, i Norge og i Arktis, og drøfte klimarettferdighet",
    "forklare hvordan land samarbeider om klima, og hvordan Norges utslipp og klimamål ser ut",
    "drøfte dilemmaer i klimapolitikken og hva enkeltmennesker, bedrifter og myndigheter kan gjøre"
  ],

  startsporsmal: "Har du selv merket noe som kan ha med klimaendringer å gjøre – for eksempel vær, snø eller nyheter? Hva føler du når du hører om klimaendringene?",

  avsnitt: [
    // =========================================================
    // DEL 1: KLIMASYSTEMET
    // =========================================================
    {
      del: "Klimasystemet",
      tittel: "Vær, klima og klimanormaler",
      lett: [
        "**Vær** er det som skjer i lufta **nå**. **Klima** er gjennomsnittsværet over minst **30 år**.",
        "Én kald vinter betyr ikke at jorda ikke blir varmere.",
        "Klimaet på jorda har **alltid** endret seg. Men nå skjer endringene mye **raskere** enn før.",
        "Forskerne er enige om at det er **vi mennesker** som står bak."
      ],
      tekst: [
        "Vær er det som skjer i lufta rundt oss akkurat nå: om det regner, blåser eller er sol i dag. [[Klima]] er summen av det typiske været på et sted over lang tid. Vi kler oss etter været, men bygger hus etter klimaet. Meteorologer regner ut [[klimanormaler|klimanormal]] – gjennomsnittet over en fast 30-årsperiode. Fra 2021 brukes perioden 1991–2020. Fordi klimaet nå endrer seg så raskt, skal normalene oppdateres hvert tiende år.",
        "Én kald vinter betyr derfor ikke at jorda ikke blir varmere, akkurat som én varm sommer ikke beviser at den blir det. For å se om klimaet endrer seg, må vi se på lange tidsserier.",
        "Klimaet på jorda har alltid endret seg. Under den siste istiden for rundt 20 000 år siden lå hele Norge under tykk is. Men de naturlige endringene har som regel skjedd over tusenvis av år. Endringene vi ser nå, skjer i løpet av noen få generasjoner – og forskerne er enige om at det er vi mennesker som står bak."
      ],
      utfordring: [
        "Ordet klima kommer fra gresk og betyr «helning» – det viste opprinnelig til hvordan solstrålene treffer jorda på skrå. Hvorfor er det et passende ord? Tenk på hva du lærte om klimasoner på 8. trinn.",
        "Noen bruker en uvanlig kald vinterdag som «bevis» på at det ikke finnes global oppvarming. Forklar hva som er feil med denne argumentasjonen."
      ]
    },
    {
      del: "Klimasystemet",
      tittel: "Drivhuseffekten",
      lett: [
        "Rundt jorda ligger **atmosfæren**, et lag av gasser.",
        "Noen gasser, som **CO₂**, **metan** og **vanndamp**, holder på **varmen**. De kalles **drivhusgasser**.",
        "Uten drivhusgasser ville det vært **18 minusgrader** på jorda i snitt. I dag er det rundt **15 plussgrader**.",
        "Når vi brenner **kull, olje og gass**, slipper vi ut mer CO₂. Da blir jorda **varmere**."
      ],
      tekst: [
        "Sola varmer opp jorda, og jorda sender noe av varmen tilbake som varmestråling. Noen av gassene i atmosfæren, som vanndamp, karbondioksid (CO₂), metan og lystgass, slipper sollyset inn, men fanger opp en del av varmestrålingen fra jorda og sender den tilbake ned. Det fungerer litt som glasset i et drivhus. Uten denne naturlige [[drivhuseffekten]] ville gjennomsnittstemperaturen på jorda vært rundt 18 minusgrader. Med den er den rundt 15 plussgrader.",
        "Problemet er at vi mennesker har økt mengden drivhusgasser kraftig. Siden industrialiseringen har vi brent enorme mengder [[fossilt brensel|fossilt]] – kull, olje og gass – i fabrikker, kraftverk, biler og fly. Vi har også hugget ned skog, og husdyr, risåkre og avfallsdynger slipper ut metan. Mer drivhusgass betyr at mer varme holdes igjen, og at jorda blir varmere. Dette kalles [[global oppvarming]].",
        "Drivhuseffekten er ikke en ny oppdagelse. Den franske forskeren Joseph Fourier beskrev prinsippet allerede i 1824, og i 1896 regnet den svenske kjemikeren Svante Arrhenius ut at mer CO₂ i lufta ville gjøre jorda varmere."
      ],
      utfordring: [
        "Planeten Venus har en atmosfære som består av rundt 96 prosent CO₂. Der er overflatetemperaturen rundt 450 grader – varmere enn på Merkur, som ligger nærmere sola. Hva forteller Venus oss om drivhuseffekten?",
        "Vanndamp er den viktigste drivhusgassen, men forskerne er mest bekymret for CO₂. Det skyldes blant annet at mengden vanndamp styres av temperaturen, mens CO₂ blir værende i atmosfæren i hundrevis av år. Forklar hvorfor dette gjør CO₂ så viktig."
      ],
      stoppOgTenk: "Drivhuseffekten er både livsviktig og et problem. Hvordan henger det sammen?"
    },
    {
      del: "Klimasystemet",
      tittel: "Karbonets kretsløp og CO₂-utslipp",
      lett: [
        "Karbon går i et **kretsløp**: Planter tar opp CO₂, og dyr og mennesker puster den ut.",
        "Kull, olje og gass er karbon som har vært **lagret** i bakken i millioner av år.",
        "Når vi brenner dem, kommer karbonet **ut i lufta** igjen – mye raskere enn naturen klarer å ta det opp.",
        "Mengden CO₂ i lufta er nå **høyere enn på 800 000 år**."
      ],
      tekst: [
        "Karbon er et av de viktigste stoffene for alt liv. Det går hele tiden i et kretsløp mellom luft, hav, planter, dyr og jord. Planter tar opp CO₂ gjennom fotosyntesen, og CO₂ slippes ut igjen når planter og dyr puster eller råtner. Havet tar også opp store mengder CO₂. I naturen har dette kretsløpet vært omtrent i balanse.",
        "Kull, olje og gass er rester av planter og dyr som levde for millioner av år siden. Karbonet i dem har vært lagret under bakken lenge. Når vi brenner dem, slipper vi ut dette karbonet som [[CO₂-utslipp]] på noen få tiår. Også industri, som sement- og stålproduksjon, og avskoging slipper ut mye CO₂. Naturen klarer bare å ta opp omtrent halvparten av det vi slipper ut. Resten hoper seg opp i atmosfæren.",
        "Siden 1958 har forskere målt CO₂ i lufta fra en fjelltopp på Hawaii. Kurven – ofte kalt Keeling-kurven – har steget hvert eneste år. Mengden CO₂, metan og lystgass i atmosfæren er nå den høyeste på minst 800 000 år."
      ],
      utfordring: [
        "Se på kurven over CO₂ målt på Mauna Loa. Den går i små sikksakk-bølger hvert år. Forskerne forklarer dette med at det meste av landjorda og skogen ligger på den nordlige halvkule. Hvordan kan årstidene på den nordlige halvkule få CO₂-mengden til å gå opp og ned gjennom året?",
        "Utslipp av andre klimagasser regnes om til **CO₂-ekvivalenter**, ut fra hvor kraftig de varmer. Ett tonn metan varmer for eksempel mye mer enn ett tonn CO₂, men blir ikke værende like lenge i atmosfæren. Hvorfor tror du det er nyttig å regne alle gassene om til samme enhet?"
      ]
    },

    // =========================================================
    // DEL 2: HVA VISER FORSKNINGEN?
    // =========================================================
    {
      del: "Hva viser forskningen?",
      tittel: "Global oppvarming i tall",
      lett: [
        "Jorda er nå rundt **1,4 grader** varmere enn før industrialiseringen.",
        "**2024** var det varmeste året som er målt. Det var første gang et helt år var mer enn **1,5 grader** varmere.",
        "De **elleve varmeste årene** som er målt, er årene fra **2015 til 2025**.",
        "Havet har steget med over **20 centimeter** siden 1880."
      ],
      tekst: [
        "Verdens meteorologiorganisasjon, **WMO**, samler målinger fra hele verden. Ifølge WMO var gjennomsnittstemperaturen på jorda i 2025 rundt 1,44 grader høyere enn i perioden 1850–1900, altså før industrialiseringen skjøt fart. 2024 var det varmeste året som er målt, og det første hele kalenderåret der temperaturen var mer enn 1,5 grader over førindustrielt nivå. De elleve årene fra 2015 til 2025 er de elleve varmeste som er målt.",
        "1,4 grader høres kanskje lite ut, men det er et gjennomsnitt for hele kloden og hele året. Under siste istid var jorda bare rundt fem–seks grader kaldere enn før industrialiseringen. Oppvarmingen er heller ikke jevnt fordelt: Den er størst over land og i Arktis.",
        "Havnivået har steget med rundt 21–24 centimeter fra 1880 til 2023, og stigningen går stadig raskere. Det skyldes både at is på land smelter, og at havvannet utvider seg når det blir varmere. Havet tar dessuten opp mesteparten av den ekstra varmen – og havets varmeinnhold har satt nye rekorder de siste årene."
      ],
      utfordring: [
        "Klimastripene viser hvert år fra 1850 til i dag som en farget stripe. Hvorfor tror du et så enkelt bilde har blitt så kjent? Hva viser det godt, og hva viser det ikke?",
        "Parisavtalen handler om å holde oppvarmingen under 1,5 grader over **lang tid**, ikke i ett enkelt år. Forklar forskjellen, og hvorfor det likevel er et viktig varselsignal at 2024 passerte 1,5 grader."
      ],
      stoppOgTenk: "Hvorfor tror du oppvarmingen går raskere i Arktis enn i resten av verden?"
    },
    {
      del: "Hva viser forskningen?",
      tittel: "FNs klimapanel og hvordan forskere vet",
      lett: [
        "**FNs klimapanel (IPCC)** ble opprettet i **1988**. Det samler og vurderer forskning fra hele verden, men forsker ikke selv.",
        "Klimapanelet fikk **Nobels fredspris** i **2007**.",
        "Klimapanelet sier at det er **utvetydig** at mennesker har varmet opp jorda.",
        "Noen sprer **feil informasjon** om klima på nettet.",
        "Bruk **kildekritikk**: Hvem står bak? Hva sier andre kilder?"
      ],
      tekst: [
        "[[FNs klimapanel]], **IPCC**, ble opprettet i 1988 av FNs miljøprogram og Verdens meteorologiorganisasjon. Klimapanelet forsker ikke selv. I stedet går hundrevis av forskere fra hele verden gjennom forskningen som er publisert, og skriver store rapporter om hva vi vet. Panelet har tre arbeidsgrupper: én om selve klimasystemet, én om følger og tilpasning, og én om tiltak for å kutte utslipp. 195 land er medlemmer.",
        "Hver rapport har et kort sammendrag for politikere, og det må medlemslandene godkjenne linje for linje. Selve innholdet skrives av forskerne. Det gjør rapportene både faglig sterke og politisk viktige: Når landene har godkjent sammendraget, er det vanskelig for dem å si at de ikke kjenner til konklusjonene.",
        "Rapportene viser hvordan kunnskapen har blitt sikrere over tid. Den første hovedrapporten i 1990 sa at klimaet endret seg, men at det var for tidlig å si hvor mye som skyldtes mennesker. I 1995 var menneskers påvirkning «merkbar». I 2007 fikk klimapanelet Nobels fredspris sammen med den tidligere amerikanske visepresidenten Al Gore. Den sjette hovedrapporten kom i 2021–2023, og konklusjonen er tydelig: Det er utvetydig at menneskelig aktivitet har varmet opp atmosfæren, havet og landjorda.",
        "Forskere bruker mange typer bevis: temperaturmålinger fra værstasjoner, skip og satellitter, iskjerner fra Grønland og Antarktis som viser hvordan lufta var for hundretusenvis av år siden, målinger av havnivå og isbreer, og klimamodeller som regner ut hvordan klimaet vil endre seg. Når mange uavhengige typer bevis peker i samme retning, blir forskerne sikrere.",
        "Likevel sprer det seg mye feilinformasjon om klima, særlig i sosiale medier. Noen benekter at klimaet endrer seg, andre at mennesker står bak, og noen overdriver for å skape panikk. Her er kildekritikk viktig: Hvem står bak påstanden? Har de kunnskap, eller interesser i saken? Hva sier IPCC, Meteorologisk institutt og andre faglige kilder?"
      ],
      utfordring: [
        "I forskning er det normalt at forskere er uenige om detaljer – for eksempel hvor raskt isen i Antarktis vil smelte. Hvorfor betyr ikke slik uenighet at forskerne er uenige om hovedkonklusjonen?",
        "Noen av de første som visste mye om sammenhengen mellom fossilt brensel og oppvarming, var forskere i oljeselskaper på 1970- og 80-tallet. Senere brukte deler av industrien penger på å så tvil om klimaforskningen. Diskuter hvorfor det er viktig å vite hvem som står bak informasjon om klima."
      ]
    },
    {
      del: "Hva viser forskningen?",
      tittel: "Vippepunkter og «klimakrisen»",
      lett: [
        "Mange kaller situasjonen en **klimakrise**. Ordet viser at det er **alvorlig** og at det **haster**.",
        "Forskere er bekymret for **vippepunkter**: endringer som ikke kan snus når de først har startet.",
        "Et eksempel er at **permafrosten** tiner og slipper ut mer klimagass, som gir enda mer oppvarming.",
        "Jo mindre oppvarming, jo mindre er risikoen."
      ],
      tekst: [
        "Ordet [[klimakrisen]] brukes ofte om de pågående klimaendringene. Ved å kalle det en krise understreker man at problemet er alvorlig, og at det haster med løsninger. Ordet «klimaproblemet» betyr omtrent det samme, men høres mindre akutt ut. Hvilke ord vi bruker, påvirker hvordan vi tenker om saken.",
        "Forskere er særlig bekymret for [[vippepunkter|vippepunkt]]. Det er punkter der en endring blir selvforsterkende og vanskelig eller umulig å snu. Eksempler er at isen på Grønland og i Vest-Antarktis smelter så mye at prosessen ikke lar seg stoppe, at permafrosten i nord tiner og slipper ut store mengder metan og CO₂, at regnskogen i Amazonas tørker inn og blir til savanne, eller at havstrømmer i Atlanterhavet – som Golfstrømmen er en del av – svekkes.",
        "Forskerne vet ikke nøyaktig hvor vippepunktene går. Men de er enige om at risikoen øker for hver tidel grad oppvarmingen øker. Derfor betyr det mye om oppvarmingen stopper på 1,5, 2 eller 3 grader."
      ],
      utfordring: [
        "Noen forskere mener vi har gått inn i en ny geologisk tidsalder, **antropocen** – «menneskets tid» – der menneskene har blitt den viktigste kraften som endrer jorda. Hva tenker du om at mennesker kan endre en hel planet?",
        "Noen mener ord som «krise» og «katastrofe» kan få folk til å handle. Andre mener de kan skape angst og maktesløshet. Hvordan bør medier og politikere snakke om klima, synes du?"
      ]
    },

    // =========================================================
    // DEL 3: FØLGER
    // =========================================================
    {
      del: "Følger",
      tittel: "Følger for verden",
      lett: [
        "Når isen smelter og havet blir varmere, **stiger havet**. Det truer øystater og kystbyer.",
        "Det blir mer **ekstremvær**: hetebølger, tørke, skogbranner, stormer og styrtregn.",
        "Mange dyr og planter klarer ikke å tilpasse seg raskt nok."
      ],
      tekst: [
        "Når det blir varmere, smelter isbreer og isen på Grønland og i Antarktis. Samtidig utvider havvannet seg når det blir varmere. Derfor stiger havet. Det truer lavtliggende øystater i Stillehavet og Det indiske hav, som Kiribati, Tuvalu og Maldivene, og millionbyer ved kysten, som Jakarta, Dhaka og Miami.",
        "Varm luft kan holde på mer vanndamp. Derfor kommer det mer kraftig nedbør i mange områder, mens andre områder får mer tørke. Klimaendringene fører til mer [[ekstremvær]]: hetebølger, tørke, skogbranner, kraftigere tropiske stormer og styrtregn. Avlinger slår feil, og vann blir en mangelvare i noen områder.",
        "Også havet endrer seg – det kan du lese mer om i neste del. Mange dyre- og plantearter klarer ikke å flytte seg eller tilpasse seg raskt nok, og risikoen for at arter dør ut, øker."
      ],
      utfordring: [
        "Klimaendringer kan også påvirke helse og sikkerhet. Varmere klima gjør at sykdommer som spres med mygg, som denguefeber, kan spre seg til nye områder. Mangel på vann og mat kan føre til konflikter. Diskuter hvorfor klimaendringer kalles en «trusselforsterker».",
        "Velg ett land eller én by som er truet av havstigning. Finn ut hva de gjør for å beskytte seg, og hva det koster."
      ]
    },
    {
      del: "Følger",
      tittel: "Havet i endring: havforsuring og havis",
      lett: [
        "Havet tar opp mye av **CO₂-en** vi slipper ut. Da blir havet litt **surere**. Det kalles **havforsuring**.",
        "Dyr som lager **skall** og **skjelett** av kalk, får det vanskeligere. Det gjelder blant annet **plankton**, **skjell** og **koraller**.",
        "Plankton er **maten** til mange fisker og hvaler. Derfor kan hele **næringskjeden** påvirkes.",
        "**Havis** er frosset sjøvann. Den finnes mest rundt **Nordpolen** og **Sørpolen**.",
        "Havisen er **hvit** og sender sollyset tilbake. Når den smelter, tar det mørke havet opp **mer varme**."
      ],
      tekst: [
        "Havet har tatt opp en stor del av CO₂-en mennesker har sluppet ut. Det har bremset oppvarmingen, men har en pris. Når CO₂ løser seg i sjøvann, blir vannet litt surere. Dette kalles [[havforsuring]]. Sjøvann har en pH på rundt 8,1. Siden rundt år 1800 har pH sunket med omtrent 0,1, og målinger viser at endringen fortsetter. Det høres lite ut, men pH-skalaen er laget slik at en liten endring i tallet betyr en stor endring i kjemien.",
        "Havet blir ikke surt slik som sitronsaft – det er fortsatt basisk. Problemet er at stoffene som dyr bruker for å bygge skall og skjelett av kalk, blir brukt opp. Det rammer blant annet små sjøsnegler, planteplankton, skjell og koraller. Plankton er bunnen av næringskjeden i havet og er mat for fisk og hval. Forskerne vet ennå ikke nøyaktig hvor store følgene blir, og det varierer fra art til art. Korallrev er særlig utsatt, fordi korallene vokser sakte, ikke kan flytte seg og samtidig stresses av varmere vann.",
        "[[Havis]] er frosset sjøvann. Den finnes mest i Arktis og rundt Antarktis, men også i noen fjorder og i Østersjøen. Fordi sjøvann er salt, fryser det først ved rundt to minusgrader. Isen vokser gjennom vinteren, er størst tidlig på våren og smelter delvis om sommeren. Havisen er viktig for klimaet på hele jorda: Den hvite isen sender mye av sollyset tilbake til verdensrommet, mens mørkt hav tar opp varmen. Når havisen krymper, varmes havet mer – og det får enda mer is til å smelte."
      ],
      utfordring: [
        "Lag en enkel tegning eller et flytskjema som viser hvordan CO₂ fra en bil kan ende opp med å påvirke en fisk i Barentshavet. Bruk ordene havforsuring, plankton og næringskjede.",
        "Norge er en stor havnasjon med fiskeri og havbruk. Hvorfor bør norske politikere og fiskere være særlig opptatt av havforsuring?"
      ],
      stoppOgTenk: "Hvorfor kan en endring i havet langt ute påvirke maten vi spiser?"
    },
    {
      del: "Følger",
      tittel: "Følger for Norge og Arktis",
      lett: [
        "Norge får et **varmere** og **våtere** klima.",
        "Det kommer mer **styrtregn**, **flom** og **skred**.",
        "Snøsesongen blir **kortere**, og **isbreene** smelter.",
        "**Arktis** og **Svalbard** blir varmet opp mye **raskere** enn resten av verden."
      ],
      tekst: [
        "Norge får et varmere og våtere klima. Det kommer mer nedbør, og oftere som styrtregn. Det gir flere flommer, jordskred og overvann i byene. Uværet «Hans» i 2023 førte til store flommer og skader på Østlandet. Snøsesongen blir kortere i lavlandet, og vekstsesongen blir lengre.",
        "Isbreene våre smelter. De fleste norske breer har krympet kraftig de siste tiårene. Et godt eksempel er Engabreen i Nordland, en arm av Svartisen: På 1890-tallet nådde den nesten helt ned til fjorden. I dag ender den langt høyere oppe i fjellsiden.",
        "Arktis blir varmet opp mye raskere enn resten av verden. På **Svalbard** har temperaturen økt flere ganger så mye som det globale gjennomsnittet. Havisen i Arktis om sommeren er kraftig redusert siden målingene med satellitt startet i 1979. Det får følger for isbjørn, sel og andre arter som er avhengige av isen – og for folk som bor og jakter i nord."
      ],
      utfordring: [
        "Når havisen i Arktis krymper, åpnes nye skipsruter og nye områder for fiske og olje. Hvem kan tjene på at isen forsvinner, og hvem taper? Tenk på dyr, urfolk, land og bedrifter.",
        "Finn ut hvordan klimaet har endret seg der du bor, for eksempel på Norsk klimaservicesenter (klimaservicesenter.no). Hva tror forskerne om framtida i ditt fylke?"
      ],
      stoppOgTenk: "Hvordan kan klimaendringene påvirke livet der du bor om tretti år?"
    },
    {
      del: "Følger",
      tittel: "Klimarettferdighet",
      lett: [
        "De **rike landene** har sluppet ut **mest** gjennom historien.",
        "Men det er ofte **fattige land** som rammes **hardest**.",
        "De har minst penger til å beskytte seg mot flom og tørke.",
        "Noen må **flytte** fordi stedet de bor, ikke lenger kan brødfø dem."
      ],
      tekst: [
        "Klimaendringene er urettferdig fordelt. De rike landene i Europa og Nord-Amerika har sluppet ut mest CO₂ gjennom historien, og folk i rike land har mye høyere utslipp per person enn folk i fattige land. En gjennomsnittlig nordmann slipper for eksempel ut mange ganger mer enn en gjennomsnittlig innbygger i et land som Malawi eller Bangladesh.",
        "Likevel er det ofte fattige land som rammes hardest. De ligger ofte i områder som allerede er varme og tørre, eller lavt ved havet, og mange av innbyggerne lever av jordbruk som er avhengig av regn. Samtidig har de minst penger til å bygge flomvern, vanningsanlegg og gode helsetjenester. Noen mennesker blir tvunget til å flytte fordi stedet de bor, ikke lenger kan brødfø dem. De kalles ofte [[klimaflyktninger]].",
        "Det er også et spørsmål om rettferdighet mellom generasjoner. Det er dagens unge og de som kommer etter, som vil leve lengst med følgene av utslippene som skjer i dag."
      ],
      utfordring: [
        "På klimatoppmøtene krever mange fattige land at rike land betaler for skadene klimaendringene påfører dem. I 2022 ble landene enige om å opprette et eget fond for «tap og skade». Diskuter: Hvem bør betale for skadene – de som har sluppet ut mest før, eller de som slipper ut mest nå?",
        "Kina er i dag landet som slipper ut mest CO₂ totalt, mens USA har sluppet ut mest gjennom historien. Per innbygger er utslippene i USA fortsatt mye høyere enn i Kina og India. Hvilket mål synes du er mest rettferdig å bruke: totale utslipp, utslipp per person eller historiske utslipp?"
      ],
      stoppOgTenk: "Hvorfor er det urettferdig at fattige land rammes hardest av klimaendringene?"
    },

    // =========================================================
    // DEL 4: LØSNINGER OG POLITIKK
    // =========================================================
    {
      del: "Løsninger og politikk",
      tittel: "Parisavtalen og internasjonalt samarbeid",
      lett: [
        "Klimaendringene kan ikke løses av **ett land** alene.",
        "I **Parisavtalen** fra **2015** ble nesten alle land enige om å holde oppvarmingen **godt under 2 grader**, helst under **1,5 grader**.",
        "Hvert land lager **egne planer** for å kutte utslipp. Planene skal bli **strengere hvert femte år**.",
        "Det finnes **ingen straff** for land som ikke holder løftene.",
        "Planene er **ikke nok** til å nå målet ennå.",
        "Landene møtes hvert år på **klimatoppmøter**."
      ],
      tekst: [
        "Klimaendringene er et globalt problem: CO₂ fra en fabrikk i Kina varmer jorda like mye som CO₂ fra en bil i Norge. Derfor kan ingen land løse problemet alene. I 1992 ble FNs klimakonvensjon vedtatt, og siden har landene møttes på klimatoppmøter, kalt **COP**, nesten hvert år.",
        "Den første avtalen med konkrete utslippskutt var Kyotoavtalen fra 1997. Den gjaldt bare de rike industrilandene. [[Parisavtalen]] ble vedtatt på klimatoppmøtet i Paris 12. desember 2015, og nesten alle verdens land har sluttet seg til den. Avtalen har tre hovedmål: å holde oppvarmingen godt under to grader og helst ved 1,5 grader, å gjøre landene bedre i stand til å tilpasse seg klimaendringene, og å få pengestrømmene i verden til å støtte lave utslipp. I andre halvdel av dette århundret skal verden nå **netto null**: Det som slippes ut, må tas opp igjen.",
        "Hvert land bestemmer selv hvor mye det skal kutte. Planene kalles **nasjonalt fastsatte bidrag** og skal skjerpes hvert femte år. Før landene lager nye planer, gjør de en felles **global gjennomgang** for å se om innsatsen til sammen er nok. Til forskjell fra Kyotoavtalen gjelder plikten til å lage planer alle land, men rike land skal gå foran og bidra med penger til klimatiltak i fattige land.",
        "Avtalen har blitt kalt et gjennombrudd, fordi det er første gang alle land har forpliktet seg i en bindende klimaavtale. Den har også blitt kritisert for å være svak. Det finnes en komité som skal hjelpe landene å følge avtalen, men den kan ikke straffe noen. Og summen av planene er ikke nok: FN har regnet ut at verden med dagens politikk er på vei mot en oppvarming på rundt 2,5–3 grader i løpet av dette århundret."
      ],
      utfordring: [
        "Klimaproblemet kalles ofte et «allmenningens tragedie»-problem: Alle tjener på at utslippene kuttes, men hvert enkelt land kan fristes til å la de andre gjøre jobben. Forklar hvorfor dette gjør internasjonale avtaler så vanskelige.",
        "Prøv klimatoppmøtet – forhandlingsrollespillet på denne nettsiden – der klassen forhandler om utslippskutt. Hva lærte dere om hvorfor det er vanskelig å bli enige?"
      ]
    },
    {
      del: "Løsninger og politikk",
      tittel: "Norges utslipp og klimamål",
      lett: [
        "I **2025** slapp Norge ut **44 millioner tonn** klimagasser.",
        "Det er bare **rundt 14 prosent mindre** enn i **1990**.",
        "Norge har lovet å kutte **minst 55 prosent** innen **2030**.",
        "**Klimaloven** sier at Norge skal bli et **lavutslippssamfunn** innen **2050**.",
        "De største kildene er **olje- og gassutvinning**, **industri** og **transport**.",
        "Utslippene fra **veitrafikken** går ned fordi så mange kjører **elbil**."
      ],
      tekst: [
        "Ifølge Statistisk sentralbyrå var Norges utslipp av klimagasser 44 millioner tonn CO₂-ekvivalenter i 2025. Det er en nedgang på rundt 14 prosent siden 1990. Norges mål under Parisavtalen er å kutte utslippene med minst 55 prosent innen 2030, sammenlignet med 1990. Det er altså langt igjen.",
        "Klimamålene er skrevet inn i [[klimaloven]], som trådte i kraft i 2018. Loven sier at Norge skal bli et **lavutslippssamfunn** innen 2050. Det betyr at utslippene skal være 90–95 prosent lavere enn i 1990. Regjeringen må hvert år, sammen med statsbudsjettet, fortelle Stortinget hvordan det går med klimamålene og med klimatilpasningen. Loven skal sørge for åpenhet og debatt. Men den gir ikke vanlige folk rett til å saksøke staten hvis målene ikke nås.",
        "De største utslippskildene i Norge er olje- og gassutvinning, der gassturbiner på plattformene lager strøm og varme, og industri og bergverk. Deretter kommer veitrafikk, annen transport, jordbruk og oppvarming. Veitrafikken er den kilden som har gått mest ned de siste årene, fordi nesten alle nye personbiler som selges i Norge, er elbiler.",
        "Disse tallene viser bare utslippene som skjer **i Norge**. Et [[klimaavtrykk]] regner i stedet med utslippene fra alt vi kjøper og bruker, også det som er produsert i andre land. En mobiltelefon som er laget i Kina og kjøpt i Norge, havner da i Norges klimaavtrykk. Regnet på denne måten er utslippene per nordmann mye høyere."
      ],
      utfordring: [
        "Utslippene fra oljen og gassen Norge selger, skjer når den brennes i andre land, og telles i deres regnskap – ikke i Norges. Er det rettferdig? Bruk begrepet klimaavtrykk i svaret ditt.",
        "Finn de nyeste tallene for Norges utslipp på ssb.no eller miljodirektoratet.no. Hvilken kilde har gått mest ned, og hvilken har økt? Hvorfor tror du det er slik?"
      ]
    },
    {
      del: "Løsninger og politikk",
      tittel: "Nullutslipp og fornybar energi",
      lett: [
        "**Sol- og vindkraft** er blitt mye **billigere** og bygges ut raskt over hele verden.",
        "**Elbiler** og **solceller** er **nullutslippsteknologi**: De slipper ikke ut klimagasser når de brukes.",
        "Men det blir **utslipp** når de produseres.",
        "**Netto null** betyr at man ikke slipper ut mer enn det som blir tatt opp igjen.",
        "Det er vanskelig å kutte utslipp fra **fly**, **skip**, **industri** og **jordbruk**."
      ],
      tekst: [
        "Den viktigste løsningen på klimaproblemet er å slutte å brenne fossilt brensel. Sol- og vindkraft er blitt mye billigere de siste femten årene og bygges ut raskere enn noen annen energikilde. I Norge kommer nesten all strøm fra vannkraft, som ikke slipper ut klimagasser.",
        "Ordet [[nullutslipp]] brukes på to måter. **Nullutslippsteknologi** er utstyr som ikke gir utslipp når det brukes, som elbiler, solceller og vindturbiner. Men også disse gir noe utslipp når de lages, og elbiler slipper ut mikroplast fra dekkene. **Netto nullutslipp** betyr at et land eller en bedrift ikke øker den samlede mengden klimagasser i atmosfæren – for eksempel fordi utslippene som er igjen, blir tatt opp av skog eller fanget og lagret. Mange land har mål om netto null innen 2050.",
        "Noen utslipp er svært vanskelige å kutte, for eksempel fra fly, skip, sement- og stålproduksjon og jordbruk. Her prøver man nye løsninger, som hydrogen, biodrivstoff og **karbonfangst og -lagring**: CO₂ fanges fra fabrikkpipa og pumpes ned i berggrunnen under havbunnen. Norge har satset på dette i prosjektet Langskip, der CO₂ blir lagret under Nordsjøen."
      ],
      utfordring: [
        "Utbygging av vindkraft på land har skapt store konflikter i Norge – blant annet på Fosen, der Høyesterett i 2021 slo fast at vindkraftverket krenket rettighetene til samiske reindriftsutøvere. Diskuter: Hvordan kan vi bygge ut fornybar energi uten å ødelegge natur og urfolks rettigheter?",
        "Hvorfor tror du det er lettere å kutte utslipp fra personbiler enn fra fly og skip?"
      ],
      stoppOgTenk: "Hvilken klimaløsning tror du vil bety mest de neste tjue årene?"
    },
    {
      del: "Løsninger og politikk",
      tittel: "Klimatilpasning",
      lett: [
        "Selv om vi kutter utslipp, vil klimaet **fortsette** å endre seg en stund.",
        "Derfor må vi også **tilpasse** oss.",
        "Eksempler: **flomvern**, bedre **avløp** i byene, og å bygge hus **trygt** for skred og havstigning.",
        "**Naturen** kan hjelpe: Myrer og våtmark suger opp vann som en svamp.",
        "**Kommunen** har ofte ansvaret der du bor.",
        "Fattige land trenger **hjelp** til å tilpasse seg."
      ],
      tekst: [
        "Selv om verden kutter utslippene kraftig, vil klimaet fortsette å endre seg i mange tiår, fordi CO₂ blir værende i atmosfæren lenge. Derfor må samfunnet også [[tilpasse|klimatilpasning]] seg. Klimatilpasning betyr å gjøre samfunnet bedre rustet mot følgene av klimaendringene.",
        "Klimatilpasning handler om **risiko**. Risiko er hvor sannsynlig det er at noe skjer, ganget med hvor ille det blir hvis det skjer. Målet er at en flom eller et skred ikke skal komme som en overraskelse, men være noe samfunnet har regnet med og forberedt seg på. Noen følger er **direkte**, som mer nedbør og mindre snø der vi bor. Andre er **indirekte**: Tørke eller havstigning i andre deler av verden kan føre til at folk må flytte, at avlinger svikter og at matvarer blir dyrere også i Norge.",
        "I Norge kan klimatilpasning bety å bygge flomvern og rassikring, lage større avløpsrør og dimensjonere veier og bruer for mer regn, og la være å bygge nye hus der det er fare for skred eller springflo. Ofte er **naturbaserte løsninger** best: å ta vare på myrer og våtmark som suger opp vann, åpne bekker som er lagt i rør, og lage grønne tak og regnbed i byene. Kommunene skal vurdere slike løsninger først. God værvarsling og farevarsler for ekstremvær er også en viktig form for klimatilpasning.",
        "Ansvaret ligger hos den som har ansvar for oppgaven som blir rammet – for eksempel kommunen når det gjelder veier, vann og avløp i kommunen. Miljødirektoratet koordinerer arbeidet i Norge, og NVE har ansvar for å forebygge flom og skred.",
        "I fattige land kan klimatilpasning handle om varslingssystemer for storm og flom, tørkesterke avlinger, vanningsanlegg og hus på påler. Mye av dette koster penger som mange land ikke har. Parisavtalen slår fast at klimatilpasning er et felles globalt ansvar. Derfor er klimafinansiering fra rike land en viktig del av de internasjonale forhandlingene."
      ],
      utfordring: [
        "Forklar forskjellen på å **kutte utslipp** og å **tilpasse seg** klimaendringer. Hvorfor trenger vi begge deler?",
        "Finn ut hva kommunen din gjør for å tilpasse seg et våtere klima. Finnes det flomsoner eller skredfarlige områder der du bor?"
      ]
    },

    // =========================================================
    // DEL 5: DILEMMAER – OG DEG
    // =========================================================
    {
      del: "Dilemmaer – og deg",
      tittel: "Norges oljedilemma",
      lett: [
        "Norge er blitt **rikt** på **olje og gass**.",
        "Når oljen og gassen brennes i **andre land**, blir det store utslipp.",
        "Noen mener Norge bør **slutte** å lete etter ny olje for å ta ansvar for klimaet.",
        "Andre mener verden **trenger** olje og gass en stund til, og at det er bedre at den kommer fra Norge.",
        "Dette er en av de viktigste **debattene** i norsk politikk."
      ],
      tekst: [
        "Norge har blitt et av verdens rikeste land på olje og gass. Pengene har gitt oss velferd, arbeidsplasser og Statens pensjonsfond utland, ofte kalt oljefondet. Samtidig er Norge en av verdens største eksportører av olje og gass. Utslippene fra oljen og gassen vi selger, skjer i andre land og telles ikke i Norges klimaregnskap – men de er mange ganger større enn hele Norges egne utslipp.",
        "Noen mener at Norge bør trappe ned oljeproduksjonen raskere og slutte å lete etter nye felt, for å ta ansvar og gå foran som et godt eksempel. Andre mener at verden fortsatt trenger olje og gass en stund, at norsk gass kan erstatte kull i Europa, og at det er bedre at den kommer fra Norge enn fra land med dårligere miljøkrav. Mange er også opptatt av arbeidsplassene og hva som skal erstatte oljen i norsk økonomi.",
        "Debatten om oljen er en av de viktigste i norsk politikk, og partiene er svært uenige. Det er et typisk **dilemma**: Det finnes gode argumenter på begge sider, og ethvert valg har en kostnad."
      ],
      utfordring: [
        "Hold en debatt i klassen: «Norge bør slutte å lete etter ny olje og gass.» Del dere i for og mot. Bruk fakta fra temaet.",
        "Hva bør Norge leve av når oljen tar slutt? Lag forslag til tre næringer som kan bli viktige, og begrunn forslagene."
      ],
      stoppOgTenk: "Hva synes du er det sterkeste argumentet for og imot å fortsette oljeproduksjonen?"
    },
    {
      del: "Dilemmaer – og deg",
      tittel: "Hva kan du gjøre?",
      lett: [
        "Mange unge **engasjerer** seg i klimasaken.",
        "I **2018** startet **Greta Thunberg** en **skolestreik for klimaet**. Den spredte seg over hele verden.",
        "Du kan gjøre noe selv: **kaste mindre mat**, **kjøpe færre nye ting**, **gå, sykle** eller ta **buss**.",
        "Men de **største** endringene krever **politiske** beslutninger.",
        "Det er normalt å bli **bekymret**. Det hjelper ofte å **snakke** om det og å gjøre noe sammen med andre."
      ],
      tekst: [
        "Mange unge engasjerer seg i klimasaken. I august 2018 begynte den svenske 15-åringen **Greta Thunberg** å skulke skolen for å demonstrere utenfor nasjonalforsamlingen i Stockholm, med et skilt der det sto «Skolestreik for klimaet». Bevegelsen **Fridays for Future** spredte seg til millioner av ungdommer i over hundre land – også i Norge.",
        "Hver enkelt av oss har et klimaavtrykk. Du kan gjøre det mindre ved å kaste mindre mat, spise mer plantebasert, kjøpe færre nye klær og elektroniske ting, reparere og kjøpe brukt, og gå, sykle eller ta kollektivt. Men forskere påpeker at de største endringene krever politiske beslutninger: om energi, transport, industri og avgifter. Derfor handler klima også om demokrati – om å stemme, engasjere seg og si fra.",
        "Mange unge kjenner på bekymring for klimaet. Det er en naturlig reaksjon på et alvorlig problem. Det kan hjelpe å snakke om det med andre, å huske at mye faktisk er i endring, og å gjøre noe konkret sammen med andre – for eksempel i elevrådet, i en organisasjon eller i ungdomsrådet i kommunen."
      ],
      utfordring: [
        "Regn ut ditt eget omtrentlige klimaavtrykk med en klimakalkulator på nett. Hvilke deler av livet ditt gir mest utslipp? Hva kunne du endret – og hva kan du ikke endre selv?",
        "«Det hjelper ikke hva jeg gjør, så lenge Kina og USA slipper ut så mye.» Drøft påstanden."
      ],
      stoppOgTenk: "Hvem har størst ansvar for å løse klimaproblemet: enkeltmennesker, bedrifter eller politikere?"
    }
  ],

  tidslinje: [
    { dato: "1760-tallet", tekst: "Industrialiseringen begynner i Storbritannia, og bruken av kull øker." },
    { dato: "1824", tekst: "Joseph Fourier beskriver prinsippet for drivhuseffekten." },
    { dato: "1896", tekst: "Svante Arrhenius regner ut at mer CO₂ i lufta vil gjøre jorda varmere." },
    { dato: "1958", tekst: "Charles David Keeling begynner å måle CO₂ i lufta på Mauna Loa på Hawaii." },
    { dato: "1979", tekst: "Satellittmålingene av havisen i Arktis begynner." },
    { dato: "1987", tekst: "Brundtland-kommisjonen lanserer begrepet bærekraftig utvikling." },
    { dato: "1988", tekst: "FNs klimapanel (IPCC) blir opprettet." },
    { dato: "1991", tekst: "Norge innfører CO₂-avgift, som et av de første landene i verden." },
    { dato: "1992", tekst: "FNs klimakonvensjon blir vedtatt i Rio de Janeiro." },
    { dato: "1990", tekst: "FNs klimapanel legger fram sin første hovedrapport." },
    { dato: "1997", tekst: "Kyotoprotokollen: Rike land forplikter seg til å kutte utslipp." },
    { dato: "2007", tekst: "FNs klimapanel og Al Gore får Nobels fredspris." },
    { dato: "2015", tekst: "Parisavtalen blir vedtatt 12. desember: godt under 2 grader, helst 1,5 grader." },
    { dato: "2018", tekst: "Klimaloven trer i kraft i Norge 1. januar." },
    { dato: "2018", tekst: "Greta Thunberg starter skolestreik for klimaet." },
    { dato: "2021", tekst: "Høyesterett slår fast at vindkraftverkene på Fosen krenker samiske reindriftsutøveres rettigheter." },
    { dato: "2021–2023", tekst: "IPCC legger fram sin sjette hovedrapport." },
    { dato: "2022", tekst: "Klimatoppmøtet i Egypt blir enige om et fond for «tap og skade»." },
    { dato: "2023", tekst: "Uværet «Hans» gir store flommer på Østlandet." },
    { dato: "2024", tekst: "Det varmeste året som er målt, og det første hele året over 1,5 grader." },
    { dato: "2025", tekst: "Norges utslipp er 44 millioner tonn CO₂-ekvivalenter – rundt 14 prosent lavere enn i 1990." }
  ],

  personer: [
    { navn: "Svante Arrhenius", levde: "1859–1927", rolle: "Svensk kjemiker", tekst: "I 1896 regnet han ut at en dobling av CO₂ i atmosfæren ville gjøre jorda flere grader varmere. Han var en av de første som forsto at menneskers bruk av kull kunne påvirke klimaet." },
    { navn: "Charles David Keeling", levde: "1928–2005", rolle: "Amerikansk klimaforsker", tekst: "Fra 1958 målte han CO₂ i lufta på fjellet Mauna Loa på Hawaii. Målingene hans, Keeling-kurven, viser at mengden CO₂ har økt hvert eneste år." },
    { navn: "Gro Harlem Brundtland", levde: "født 1939", rolle: "Norsk statsminister", tekst: "Hun ledet FNs kommisjon for miljø og utvikling, som i 1987 la fram rapporten «Vår felles framtid». Den gjorde begrepet bærekraftig utvikling kjent over hele verden." },
    { navn: "Greta Thunberg", levde: "født 2003", rolle: "Svensk klimaaktivist", tekst: "I 2018, da hun var 15 år, begynte hun å skulke skolen hver fredag for å demonstrere for klimaet utenfor nasjonalforsamlingen i Stockholm. Skolestreiken hennes spredte seg til millioner av ungdommer over hele verden." }
  ],

  ord: {
    "Klima": "Summen av det typiske været på et sted over lang tid, vanligvis 30 år eller mer.",
    "klimanormal": "Gjennomsnittet av været over en fast 30-årsperiode, for eksempel 1991–2020.",
    "drivhuseffekten": "At gasser i atmosfæren holder på varme, slik at jorda blir varmere enn den ellers ville vært.",
    "fossilt": "Fossilt brensel er kull, olje og gass, som er dannet av planter og dyr for millioner av år siden.",
    "global oppvarming": "At gjennomsnittstemperaturen på jorda øker. I dag brukes ordet mest om oppvarmingen som skyldes menneskelige utslipp.",
    "CO₂-utslipp": "Utslipp av gassen karbondioksid, som er den viktigste klimagassen fra menneskelig aktivitet.",
    "klimakrisen": "En mye brukt betegnelse på de pågående klimaendringene, som understreker at problemet er alvorlig og haster.",
    "vippepunkt": "Et punkt der en endring i klimasystemet blir selvforsterkende og vanskelig eller umulig å snu.",
    "ekstremvær": "Vær som er mye kraftigere enn vanlig, for eksempel hetebølger, tørke, storm og styrtregn.",
    "klimaflyktninger": "Mennesker som må forlate hjemmet sitt fordi klimaendringer har gjort det for vanskelig å bo der.",
    "Parisavtalen": "Klimaavtalen fra 2015 der nesten alle land ble enige om å holde oppvarmingen godt under 2 grader, helst 1,5 grader.",
    "klimaavtrykk": "De samlede utslippene av klimagasser fra det en person, en bedrift eller et land produserer og forbruker.",
    "nullutslipp": "At man ikke slipper ut klimagasser – enten fordi teknologien ikke gir utslipp, eller fordi utslippene blir tatt opp igjen (netto null).",
    "klimatilpasning": "Tiltak som gjør samfunnet bedre rustet mot følgene av klimaendringer, for eksempel flomvern.",
    "FNs klimapanel": "FN-organet IPCC, som samler og vurderer forskningen om klimaendringer og skriver store rapporter om den.",
    "havforsuring": "At havet blir surere fordi det tar opp CO₂ fra lufta. Det gjør det vanskeligere for dyr å lage skall og skjelett av kalk.",
    "Havis": "Frosset sjøvann, som finnes mest i Arktis og rundt Antarktis.",
    "klimaloven": "Norsk lov fra 2018 som slår fast klimamålene for 2030 og 2050, og som krever at regjeringen rapporterer til Stortinget hvert år."
  },

  sammendrag: [
    "Klima er det typiske været over minst 30 år. Klimaet har alltid endret seg, men nå skjer det mye raskere – og mennesker står bak.",
    "Drivhusgasser som CO₂ holder på varmen. Vi har økt mengden kraftig ved å brenne kull, olje og gass og hugge skog.",
    "Mengden CO₂ i lufta er den høyeste på minst 800 000 år.",
    "Jorda er rundt 1,4 grader varmere enn før industrialiseringen. 2015–2025 er de elleve varmeste årene som er målt.",
    "FNs klimapanel slår fast at det er utvetydig at mennesker har varmet opp jorda. Forskerne er bekymret for vippepunkter.",
    "Følgene er blant annet havstigning, ekstremvær, tørke og tap av arter. Fattige land rammes ofte hardest.",
    "Havet blir surere når det tar opp CO₂. Det rammer dyr med kalkskall og kan påvirke hele næringskjeden. Havisen i Arktis krymper.",
    "Norge får mer nedbør, flom og skred, isbreene smelter, og Arktis varmes raskest.",
    "Parisavtalen fra 2015 gjelder alle land. Landene lager egne planer som skal skjerpes hvert femte år, men planene er ennå ikke nok, og det finnes ingen straff.",
    "Norges utslipp var 44 millioner tonn i 2025, rundt 14 prosent lavere enn i 1990. Målet er minst 55 prosent kutt innen 2030. Klimaloven sier at Norge skal være et lavutslippssamfunn innen 2050.",
    "Løsninger er blant annet fornybar energi, elbiler, karbonfangst og klimatilpasning.",
    "Norge har et dilemma fordi landet tjener mye på olje og gass. Enkeltmennesker kan bidra, men de største endringene krever politikk."
  ],

  oppgaver: {
    1: {
      finn: [
        "Hva er forskjellen på vær og klima?",
        "Nevn tre drivhusgasser.",
        "Hvor mye varmere er jorda nå enn før industrialiseringen?",
        "Hva er målet i Parisavtalen?",
        "Hva er de største kildene til klimagassutslipp i Norge?"
      ],
      forsta: [
        "Forklar med egne ord hvordan drivhuseffekten virker.",
        "Hvorfor stiger havet når jorda blir varmere?",
        "Forklar forskjellen på å kutte utslipp og å tilpasse seg klimaendringer.",
        "Hva er havforsuring, og hvorfor er det et problem for plankton og koraller?"
      ],
      diskuter: [
        { tekst: "Hva gjør du allerede i hverdagen som er bra for klimaet? Hva kunne du gjort mer av?", partner: true },
        { tekst: "Hvordan føler dere dere når dere hører om klimaendringene? Hva kan hjelpe?", partner: true }
      ]
    },
    2: {
      finn: [
        "Finn fire følger av klimaendringene i verden og tre i Norge.",
        "Finn to eksempler på vippepunkter.",
        "Finn to grunner til at det er vanskelig å kutte nok utslipp."
      ],
      forsta: [
        "Forklar hvorfor klimaendringene kalles urettferdige.",
        "Forklar forskjellen på Norges utslipp og Norges klimaavtrykk.",
        "Forklar hvordan forskerne vet at det er mennesker som står bak oppvarmingen.",
        "Forklar hva som skiller Parisavtalen fra Kyotoavtalen.",
        "Hva betyr det at risiko er «sannsynlighet ganget med konsekvens»? Bruk et eksempel fra klimatilpasning."
      ],
      diskuter: [
        { tekst: "Bør Norge slutte å lete etter ny olje og gass? Diskuter argumenter for og imot.", partner: true },
        { tekst: "Bør det være lov å bygge vindkraft i områder der det drives reindrift?", partner: true }
      ]
    },
    3: {
      finn: [
        "Bruk minst tre avsnitt og forklar hvordan klimaendringer både er et naturfaglig og et samfunnsfaglig tema.",
        "Finn de nyeste tallene for global temperatur (WMO) og Norges utslipp (SSB). Lag en kort faktaboks og oppgi kildene."
      ],
      forsta: [
        "Forklar hvorfor klimaendringer er et eksempel på et problem som krever internasjonalt samarbeid.",
        "Vurder en påstand om klima du har sett i sosiale medier. Bruk kildekritikk og faglige kilder til å finne ut om den stemmer.",
        "Parisavtalen har ingen straff, og klimaloven gir ikke folk rett til å saksøke staten. Vurder om slike avtaler og lover likevel kan virke – og i så fall hvordan."
      ],
      diskuter: [
        "«De som har skapt problemet, bør betale for å løse det.» Drøft utsagnet med eksempler fra teksten.",
        "Drøft hvem som har størst ansvar for å løse klimaproblemet: enkeltmennesker, bedrifter, Norge eller de største utslippslandene.",
        "Eksamensøving: Lag en god problemstilling om klimaendringer i Norge. Skriv tre hovedpunkter og finn én kilde til hvert punkt."
      ]
    }
  },

  kobletTil: ["sf8-klima-og-vegetasjon", "en10-climate-change", "sf10-internasjonalt-samarbeid", "sf9-baerekraftsmaal", "sf8-naturressurser", "sf8-industrielle-revolusjonen", "sf8-kildekritikk", "en10-indigenous-peoples"],

  kilder: [
    { tittel: "Store norske leksikon: global oppvarming", url: "https://snl.no/global_oppvarming" },
    { tittel: "Store norske leksikon: drivhuseffekten", url: "https://snl.no/drivhuseffekten" },
    { tittel: "Store norske leksikon: klimakrisen", url: "https://snl.no/klimakrisen" },
    { tittel: "Store norske leksikon: klimaavtrykk", url: "https://snl.no/klimaavtrykk" },
    { tittel: "Store norske leksikon: nullutslipp", url: "https://snl.no/nullutslipp" },
    { tittel: "Store norske leksikon: FNs klimapanel", url: "https://snl.no/FNs_klimapanel_-_IPCC" },
    { tittel: "Store norske leksikon: Parisavtalen", url: "https://snl.no/Parisavtalen" },
    { tittel: "Store norske leksikon: klimaloven", url: "https://snl.no/klimaloven" },
    { tittel: "Store norske leksikon: klimatilpasning", url: "https://snl.no/klimatilpasning" },
    { tittel: "Store norske leksikon: havforsuring", url: "https://snl.no/havforsuring" },
    { tittel: "Store norske leksikon: havis", url: "https://snl.no/havis" },
    { tittel: "WMO: State of the Global Climate 2025", url: "https://wmo.int/news/media-centre/earths-climate-swings-increasingly-out-of-balance" },
    { tittel: "SSB: Utslipp til luft", url: "https://ssb.no/klimagassn" },
    { tittel: "Miljødirektoratet: Utslipp av klimagasser ble redusert i 2025", url: "https://www.miljodirektoratet.no/aktuelt/nyheter/2026/november-2026/utslipp-av-klimagasser-ble-redusert-i-2025/" },
    { tittel: "Miljødirektoratet: Miljøstatus – klima", url: "https://miljostatus.miljodirektoratet.no/tema/klima/" },
    { tittel: "Norsk klimaservicesenter", url: "https://klimaservicesenter.no/" },
    { tittel: "NDLA: søk på «klimaendringer»", url: "https://ndla.no/search?query=klimaendringer" }
  ],

  kontroller: [
    "WMO: 2025 ca. 1,44 °C (±0,13) over 1850–1900; 2024 ca. 1,55 °C (første kalenderår over 1,5); 2015–2025 de elleve varmeste årene; CO₂, metan og lystgass høyeste på 800 000 år (State of the Global Climate 2025, mars 2026).",
    "Havnivå 1880–2023: 21–24 cm (SNL: global oppvarming). Drivhuseffekt: −18 °C uten, ca. +15 °C med (SNL). Venus ca. 96 % CO₂ og ca. 450 °C (SNL). Fourier 1824 (SNL). Arrhenius 1896.",
    "Klimanormal 1991–2020 fra 2021, oppdateres hvert 10. år (SNL).",
    "Norges utslipp 2025: 44,0 mill. tonn CO₂-ekv., −1,9 % fra 2024 og −14,1 % fra 1990 (endelige tall, SSB/Miljødirektoratet 4.11.2026). Største kilder: olje og gass (ca. 10,9) og industri (ca. 10,7). Mål: minst 55 % kutt innen 2030.",
    "Parisavtalen 2015; klimakonvensjonen 1992; Kyoto 1997; IPCC 1988; AR6 2021–2023; fond for tap og skade COP27 2022. FNs Emissions Gap: dagens politikk ca. 2,6–3,1 °C – vi skriver «rundt 2,5–3 grader».",
    "Fosen-dommen i Høyesterett 11.10.2021. Langskip/Northern Lights: CO₂-lagring under Nordsjøen (første injeksjon 2025) – kontroller status.",
    "Uværet «Hans» august 2023. Engabreen: foto 1892 (Axel Lindahl) og 2025.",
    "Greta Thunbergs skolestreik startet 20.8.2018. Norsk CO₂-avgift 1991.",
    "IPCC (SNL): opprettet 1988 av UNEP og WMO, 195 medlemsland, tre arbeidsgrupper; landene godkjenner SPM; FAR 1990, SAR 1995 «merkbar», AR4 2007 + fredspris med Al Gore, AR6 2021–22 + synteserapport mars 2023.",
    "Parisavtalen (SNL): vedtatt 12.12.2015 (COP21); tre mål i art. 2; nasjonalt fastsatte bidrag hvert 5. år; global gjennomgang; ikke-straffende komité; «netto null»/balanse i andre halvdel av århundret.",
    "Klimaloven (SNL, fri gjenbruk): i kraft 1.1.2018; lavutslippssamfunn 2050 = 90–95 % kutt fra 1990; årlig redegjørelse med budsjettet, også om klimatilpasning; ikke grunnlag for søksmål mot staten.",
    "Klimatilpasning (SNL): risiko = sannsynlighet × konsekvens; direkte/indirekte konsekvenser; kommunene skal vurdere naturbaserte løsninger; Miljødirektoratet koordinerer, NVE flom og skred.",
    "Havforsuring (SNL): sjøvann pH ca. 8,1; ca. −0,1 siden ca. 1800; ca. −0,02 per tiår siden 1980; havet blir ikke surt (under 7). Havis (SNL, fri gjenbruk): fryser ved ca. −2 °C, størst utbredelse tidlig vår.",
    "Sjekk at kildelenkene fungerer, og oppdater tallene årlig."
  ]
};
