/* Tema: Hva er et samfunn? (samfunnsfag – samfunnskunnskap, 8. trinn)
   Formatering: se forklaringen øverst i sf8-industrielle-revolusjonen.js
   Laget desember 2026. Innholdet følger lærerens presentasjon «Hva er et samfunn?»:
   definisjon, limet i samfunnet, normer, oppdragelse, familie, arbeid, størrelse, politikk,
   religion, kommunikasjon og kunnskap, tillit – og å sammenligne to samfunn.
   Faktagrunnlag: Store norske leksikon (samfunn, sosialisering, norm, kultur, tradisjon,
   flerkulturelle samfunn, integrering, yanomami). Bare brukt som faktagrunnlag – all tekst er skrevet med egne ord.
   Bildene (data/bilder.js) har fri lisens: CC BY-SA eller falt i det fri. */

window.LV = window.LV || {};
window.LV.tema = {
  id: "sf8-hva-er-et-samfunn",
  fag: "samfunnsfag",
  trinn: 8,
  sprak: "nb",
  tittel: "Hva er et samfunn?",

  ingress: "Du er en del av mange samfunn samtidig: klassen, bydelen eller bygda, kommunen og landet. Men hva er egentlig et samfunn, og hva skal til for at det holder sammen? Alle samfunn – fra en landsby i regnskogen til et land med millioner av innbyggere – må løse de samme oppgavene. Barn må få omsorg og oppdragelse, folk må ha mat og tak over hodet, noen må bestemme, og vi må kunne stole på hverandre. I dette temaet ser du på limet som holder samfunn sammen, og du lærer å sammenligne to svært forskjellige samfunn.",

  maal: [
    "forklare hva et samfunn er, og forskjellen på små og store samfunn",
    "gi eksempler på hva som skal til for at et samfunn skal kunne opprettholdes",
    "forklare hva normer, sanksjoner og sosialisering er, og hvordan de varierer mellom samfunn og over tid",
    "beskrive ulike måter å organisere familie, arbeid, styring og religion på",
    "forklare hvordan kommunikasjon, tradisjoner og tillit binder et samfunn sammen",
    "sammenligne to eller flere samfunn og drøfte likheter og forskjeller"
  ],

  startsporsmal: "Tenk deg at klassen din strander på en øde øy og må klare seg der i mange år. Hva må dere ordne først – og hvem skal bestemme?",

  avsnitt: [
    // =========================================================
    // DEL 1: HVA ER ET SAMFUNN?
    // =========================================================
    {
      del: "Hva er et samfunn?",
      tittel: "Mer enn mange mennesker på samme sted",
      lett: [
        "Et [[samfunn]] er et **fellesskap av mennesker**.",
        "I et samfunn følger folk stort sett de **samme reglene og lovene**. De er en del av det samme **økonomiske systemet**. Og de føler at de **hører sammen**.",
        "Ordet samfunn kommer fra norrønt og betyr omtrent «å komme sammen».",
        "Du er med i mange samfunn samtidig: bygda eller byen, kommunen, Norge – og kanskje et nettsamfunn."
      ],
      tekst: [
        "Hvis hundre fremmede venter på samme flyplass, er de ikke et samfunn. De er bare mange mennesker på samme sted. Et [[samfunn]] er et fellesskap av mennesker som i stor grad følger de samme reglene og lovene, er en del av det samme økonomiske systemet og har en opplevelse av at de hører sammen. Medlemmene av et samfunn har en relasjon til hverandre, og de deler ofte [[normer|norm]], verdier, [[tradisjoner|tradisjon]] og språk.",
        "Ordet kommer av det norrøne «samfundr», som betyr «sammenkomst». I dag bruker vi ordet på flere måter. Vi kan mene en gruppe mennesker med felles tro, meninger eller mål. Vi kan mene alle som bor i en stat og har felles lover og institusjoner – som når vi snakker om «det norske samfunnet». Og vi kan mene folket i en bygd, en kommune eller en by: «lokalsamfunnet».",
        "Tidligere tenkte mange at et samfunn var det samme som et land, der alle hadde samme språk, kultur og historie. I dag er de fleste forskere enige om at et samfunn kan bestå av mange kulturelle grupper, og at samfunn også kan krysse landegrenser. Et [[nettsamfunn]] er et eksempel: mennesker som samarbeider og deler ting på internett, selv om de bor i ulike land."
      ],
      utfordring: [
        "Samfunnsforskere har lenge diskutert hva som holder et samfunn sammen. Den franske sosiologen Émile Durkheim mente at samfunnet er **mer enn summen av menneskene** i det. Felles normer og institusjoner, som skole, rettsvesen og religion, lever videre selv om enkeltmenneskene dør, og de former hvordan vi tenker og handler.",
        "Den tyske sosiologen Ferdinand Tönnies skilte mellom to typer fellesskap. **Gemeinschaft** er fellesskap bygget på nære relasjoner og følelser, som i en familie eller en liten landsby der alle kjenner alle. **Gesellschaft** er fellesskap bygget på avtaler, regler og fornuft, som i en stor by der vi forholder oss til fremmede gjennom penger, lover og kontrakter. Tönnies mente at moderniseringen førte samfunnene fra den første typen mot den andre.",
        "Nyere forskere, som britiske Anthony Giddens, legger vekt på at påvirkningen går begge veier: Samfunnet former oss, men vi former også samfunnet. Reglene vi vokser opp med, kan vi selv være med på å endre."
      ],
      stoppOgTenk: "Hvilke samfunn er du en del av? Prøv å finne minst fire – fra det minste til det største."
    },
    {
      del: "Hva er et samfunn?",
      tittel: "Små og store samfunn",
      lett: [
        "Et [[småskalasamfunn]] er et lite samfunn. Det bor kanskje noen titalls eller noen hundre mennesker der. **Alle kjenner alle.**",
        "Et [[storskalasamfunn]] er et stort samfunn med mange millioner mennesker. De fleste du ser på gata, er **fremmede** for deg.",
        "Norge er et storskalasamfunn. Vi har skriftlige lover, penger, sykehus, skoler og en regjering."
      ],
      tekst: [
        "Samfunn kan være svært ulike i størrelse. I et [[småskalasamfunn]] bor det kanskje noen titalls eller noen hundre mennesker. Alle kjenner alle, og mange er i slekt med hverandre. Reglene er sjelden skrevet ned, men alle vet hva som forventes. I tusenvis av år levde nesten alle mennesker i slike små grupper, som jegere og sankere eller i små jordbrukslandsbyer.",
        "I et [[storskalasamfunn]] bor det millioner av mennesker. Norge har rundt 5,6 millioner innbyggere, og de fleste av dem kommer du aldri til å møte. Likevel kan vi samarbeide: Vi betaler skatt til skoler og sykehus vi aldri har vært på, og vi stoler på at bussjåføren, legen og læreren kan jobben sin. Det fungerer fordi storskalasamfunn har skriftlige lover, penger, offentlige institusjoner og en stat som organiserer fellesskapet.",
        "Mellom de to ytterpunktene finnes mange varianter. Et norsk bondesamfunn på 1700-tallet var en del av et stort rike med konge og lover, men i hverdagen levde folk i små bygder der alle kjente alle."
      ],
      utfordring: [
        "Overgangen fra små til store samfunn begynte da mennesker tok i bruk jordbruk for rundt 10 000 år siden. Jordbruket ga mer mat på mindre plass, flere kunne bo sammen, og etter hvert vokste det fram byer, skrift og stater med herskere og skatt.",
        "Store samfunn må løse et problem som små samfunn slipper: Hvordan kan millioner av fremmede stole på hverandre? Svaret er blant annet [[institusjoner|institusjon]] – faste ordninger som skole, politi, domstoler og banker – og felles symboler som flagg, språk og nasjonaldag. I et småskalasamfunn holder det at du kjenner folk. I et storskalasamfunn må du stole på systemet.",
        "Mange samfunn i dag er en blanding. Selv i en stor by lever folk i små fellesskap: familien, vennegjengen, idrettslaget, nabolaget. Mange opplever at slike nære fellesskap er viktige nettopp fordi det store samfunnet er så stort og upersonlig."
      ]
    },
    {
      del: "Hva er et samfunn?",
      tittel: "Limet i samfunnet",
      lett: [
        "Alle samfunn må løse de **samme oppgavene** for å overleve.",
        "Folk trenger **mat, drikke og et sted å bo**. Barn trenger **omsorg og oppdragelse**.",
        "Vi trenger **trygghet** hos andre, for eksempel i familien. Og vi trenger **regler og noen som bestemmer**.",
        "Det som holder et samfunn sammen, kaller vi ofte **limet i samfunnet**."
      ],
      tekst: [
        "Uansett hvor eller når et samfunn finnes, må det løse noen grunnleggende oppgaver for å kunne overleve. Menneskene trenger **mat og drikke** og **beskyttelse mot været**, altså hus og klær. **Barn må passes på** og få oppdragelse og opplæring, slik at de kan klare seg selv og føre samfunnet videre. Folk trenger **trygghet** hos andre, og familien har i de fleste samfunn vært den viktigste kilden til trygghet. Og det må finnes **lover og regler** og noen som bestemmer når folk er uenige.",
        "Alle samfunn løser disse oppgavene, men de gjør det på svært forskjellige måter. Noen får maten sin fra jakt og hagebruk, andre fra butikken. Noen lar familien stå for all opplæring, andre har skoler og universiteter. Noen lar de eldste bestemme, andre holder valg.",
        "I resten av temaet ser vi på de viktigste delene av dette limet: normer og regler, oppdragelse, familie, arbeid, styring, religion, kommunikasjon og tillit. Til slutt sammenligner vi to svært ulike samfunn."
      ],
      utfordring: [
        "Sosiologer skiller ofte mellom ulike typer lim, eller [[integrasjon]]. **Systemisk integrasjon** handler om de formelle ordningene som knytter oss sammen, som arbeidsliv, skole og politikk. **Sosial integrasjon** handler om de uformelle båndene: familie, venner og nettverk. **Kulturell integrasjon** handler om at vi deler språk, verdier, skikker og tradisjoner.",
        "Det motsatte av integrasjon er at mennesker blir stående utenfor. Når noen mister tilhørigheten sin og ikke får delta, kalles det **marginalisering** eller **utenforskap**. Det er vondt for den enkelte, men det kan også være en fare for hele samfunnet, fordi tilliten og samholdet svekkes.",
        "Konflikter er ikke nødvendigvis et tegn på at limet svikter. Den tyske sosiologen Georg Simmel pekte på at uenighet kan føre til forandring og utvikling. Den som protesterer mot en regel, viser jo også at hen bryr seg om fellesskapet."
      ],
      stoppOgTenk: "Tenk på øya fra startspørsmålet. Hvilken av oppgavene i dette avsnittet ville vært vanskeligst å løse?"
    },

    // =========================================================
    // DEL 2: REGLER, OPPDRAGELSE OG FAMILIE
    // =========================================================
    {
      del: "Regler, oppdragelse og familie",
      tittel: "Normer – skrevne og uskrevne regler",
      lett: [
        "[[Normer|norm]] er regler for hvordan vi skal oppføre oss.",
        "**Formelle normer** er skrevet ned. Det er for eksempel lover og klasseromsregler.",
        "**Uformelle normer** er ikke skrevet ned, men nesten alle følger dem. Vi står i kø, vi sier hei og takk, og vi vasker oss.",
        "Bryter du en norm, kan du få en [[sanksjon]]. Det kan være et surt blikk, en kommentar eller en straff."
      ],
      tekst: [
        "[[Normer|norm]] er regler som sier noe om hvordan vi forventes å oppføre oss. Vi skiller mellom to typer. **Formelle normer** er skrevet ned som lover, reglementer eller retningslinjer. Det er som regel lett å se når de blir brutt. Et eksempel er regelen om at mobilen skal ligge i sekken eller på «mobilhotellet» i skoletiden. **Uformelle normer** er ikke skrevet ned noe sted, men de fleste kjenner dem og følger dem likevel: Vi står i kø og venter på tur, vi holder oss rene, vi hilser og sier takk.",
        "Normene holdes ved like gjennom [[sanksjoner|sanksjon]]. Følger du normene, får du ofte ros og aksept – positive sanksjoner. Bryter du dem, kan du møte kritikk, latter eller bli holdt utenfor – negative sanksjoner. Bryter du en lov, kan du bli straffet av staten. Den som sniker i køen, får sjelden bot, men blikkene fra de andre er en sanksjon de fleste merker godt.",
        "Normer er ikke like overalt. De varierer **mellom samfunn** og **over tid**. Før var det vanlig å røyke på kontoret, i klasserommet og til og med i tv-studio. Siden 2004 har det vært forbudt å røyke på serveringssteder i Norge. Det som en gang var helt vanlig, er i dag et brudd på både loven og de uformelle normene. På 1950-tallet var det vanlig å si «De» til voksne man ikke kjente. I dag sier nesten alle «du». Normene endres også etter situasjonen: Det du gjør i friminuttet, passer ikke nødvendigvis i en begravelse."
      ],
      utfordring: [
        "Uformelle normer gjør hverdagen enklere, fordi vi slipper å forhandle om alt hele tiden. Samtidig kan de skape **utenforskap**. Den som ikke kjenner de uskrevne reglene – for eksempel fordi hen er ny i landet eller på skolen – kan bryte dem uten å vite det, og bli møtt med sanksjoner hen ikke forstår.",
        "Normer ligner på **konvensjoner**, men er ikke det samme. En konvensjon er en praktisk avtale som gjør at ting flyter, for eksempel at de fleste holder seg til samme side av fortauet. Bryter du en konvensjon, blir folk kanskje irriterte, men det er ikke noe moralsk galt med det. Normer har ofte en dypere rot i hva vi mener er rettferdig og riktig. Det er grunnen til at kø-sniking føles galt, og ikke bare upraktisk.",
        "Mange normer er så selvfølgelige at vi ikke legger merke til dem før noen bryter dem. Noen sosiologer har undersøkt normer ved å bryte dem med vilje – for eksempel ved å være overdrevent høflige – og se hvordan folk reagerer. Reaksjonene viser hvor sterkt normene styrer oss."
      ],
      stoppOgTenk: "Finn én formell og én uformell norm som gjelder i klasserommet deres. Hva skjer hvis noen bryter dem?"
    },
    {
      del: "Regler, oppdragelse og familie",
      tittel: "Oppdragelse og utdanning",
      lett: [
        "[[Sosialisering]] betyr å lære det man trenger for å fungere i et samfunn.",
        "Først lærer vi av **familien**. Senere lærer vi av **barnehagen, skolen, venner og medier**.",
        "I Norge i dag har skolen og barnehagen mye av ansvaret. Slik var det ikke før, og slik er det ikke overalt i dag."
      ],
      tekst: [
        "Ingen blir født med kunnskap om språk, regler eller skikker. Alt dette må læres. [[Sosialisering]] er prosessen der vi tar opp i oss normene, verdiene og ferdighetene som trengs for å fungere i samfunnet. Den læringen som skjer i familien de første årene, kalles **primærsosialisering**. Den som skjer senere – i barnehage, skole, vennegjeng, idrettslag og medier – kalles **sekundærsosialisering**.",
        "I tradisjonelle samfunn var det familien, slekta og arbeidsfellesskapet som sto for nesten all opplæring. Barna lærte ved å se på og hjelpe de voksne. I Norge fikk kirken etter hvert en viktig rolle: Fra 1736 måtte alle konfirmeres, og fra 1739 skulle barna lære å lese, slik at de kunne lese kristendomsbøkene. Senere overtok skolen mer og mer av ansvaret. Skoleplikten har blitt lengre og lengre, og siden 1997 har norske barn hatt ti års obligatorisk skole.",
        "I dag går over ni av ti norske barn mellom ett og fem år i barnehage. Det betyr at barnehagen og skolen har tatt over mye av det familien gjorde før. Slik er det ikke i alle samfunn. Mange steder i verden er det fortsatt foreldrene og den store familien som har nesten hele ansvaret, og mange barn får lite eller ingen skolegang."
      ],
      utfordring: [
        "I senere år har **jevnaldrende** og **medier** blitt stadig viktigere for sosialiseringen. Sosiale medier spiller en stor rolle i hvordan unge kommuniserer, og dermed også i hva de lærer om normer, verdier og hvordan man «skal» være. Noen forskere mener at unge i dag blir sosialisert like mye av hverandre og av skjermen som av foreldrene.",
        "Oppdragelse handler ikke bare om å lære ferdigheter, men også om å lære **verdier**. Hva som regnes som god oppdragelse, varierer mye. I noen samfunn legges det vekt på lydighet og respekt for de eldre. I andre, som i Norge, legges det vekt på at barn skal lære å tenke selv, si sin mening og ta egne valg. Begge deler er måter å forberede barn på det samfunnet de skal leve i.",
        "Når sosialiseringen lykkes, føles normene ikke lenger som regler utenfra, men som noe vi selv mener. Dette kalles å **internalisere** normene. Du trenger ikke tenke over at du skal si takk for maten – du bare gjør det."
      ]
    },
    {
      del: "Regler, oppdragelse og familie",
      tittel: "Familien",
      lett: [
        "Alle samfunn har **familier**. Familien gir omsorg, mat og trygghet.",
        "En [[kjernefamilie]] er foreldre og barn som bor sammen.",
        "En [[storfamilie]] er flere generasjoner sammen: besteforeldre, foreldre, tanter, onkler og barn.",
        "Hos **yanomamiene** i regnskogen bor mange familier sammen i et stort, felles hus som heter **shabono**."
      ],
      tekst: [
        "Familien er nødvendig for at et samfunn skal fungere. Det er i familien barn får omsorg, mat og trygghet, og det er der den første sosialiseringen skjer. Likevel ser familien svært forskjellig ut fra samfunn til samfunn og fra tid til tid.",
        "I Norge i dag er [[kjernefamilien|kjernefamilie]] vanlig: én eller to foreldre og barna deres. Den kalles også en **togenerasjonsfamilie**. Mange barn lever også med én forelder, i to hjem, med steforeldre og bonussøsken, med to mødre eller to fedre, eller i fosterfamilie. I en [[storfamilie]] bor tre eller flere generasjoner sammen, gjerne med tanter, onkler og søskenbarn. På en norsk gård for 200 år siden kunne både besteforeldre, foreldre, barn og tjenestefolk høre til samme husholdning.",
        "Hos yanomamiene i regnskogen mellom Brasil og Venezuela bor hele landsbyen i en [[shabono]]: et stort, felles bygg rundt en åpen plass i midten. Fra 50 til 400 mennesker kan bo i samme shabono. Hver familie har sin egen del under taket, men livet leves i stor grad i fellesskap. Det finnes mange andre familieformer rundt om i verden."
      ],
      utfordring: [
        "Hvilken familieform som er vanligst, henger tett sammen med hvordan samfunnet ellers er organisert. Når familien driver en gård sammen, trengs det mange hender, og flere generasjoner bor under samme tak. Når folk har lønnsarbeid og flytter dit jobbene er, blir familiene ofte mindre.",
        "Velferdsstaten har overtatt mange oppgaver som familien hadde før. Pensjon, sykehjem, barnehage og sykehus gjør at vi er mindre avhengige av slekta. I samfunn uten slike ordninger er barna ofte foreldrenes eneste trygghet i alderdommen – og det er en av grunnene til at mange familier der får flere barn.",
        "Familien er altså en [[institusjon]] som alle samfunn har, men innholdet er forskjellig. Å sammenligne familieformer er en god måte å se at det som virker «naturlig» for oss, ofte er et resultat av samfunnet vi lever i."
      ],
      stoppOgTenk: "Hva er fordelene og ulempene med å bo mange sammen, slik som i en storfamilie eller i en shabono?"
    },

    // =========================================================
    // DEL 3: ARBEID, STYRING OG TRO
    // =========================================================
    {
      del: "Arbeid, styring og tro",
      tittel: "Arbeid og arbeidsdeling",
      lett: [
        "**Arbeid** er nødvendig for at samfunnet skal fungere. Noen må skaffe mat, bygge hus og ta vare på de syke.",
        "[[Arbeidsdeling]] betyr at folk har ulike oppgaver.",
        "I små samfunn gjør de fleste omtrent det samme. I Norge i dag finnes det **tusenvis av ulike jobber**.",
        "Vi deler arbeidet inn i tre [[næringer|næring]]: **primærnæringer** (jordbruk og fiske), **sekundærnæringer** (industri og bygg) og **tertiærnæringer** (tjenester)."
      ],
      tekst: [
        "Uten arbeid ville ingen samfunn overlevd. Noen må skaffe mat, lage redskaper, bygge hus og ta vare på barn, syke og gamle. Hvordan arbeidet fordeles, kalles [[arbeidsdeling]], og den er svært forskjellig fra samfunn til samfunn.",
        "I samfunn med **liten arbeidsdeling** gjør de fleste omtrent det samme arbeidet, og oppgavene fordeles etter kjønn og alder. Hos mange jeger- og sankerfolk har mennene jaktet, mens kvinnene har sanket eller drevet hagebruk. I samfunn med **middels arbeidsdeling** gikk arbeidet ofte **i arv**: Sønnen til bonden ble bonde, og sønnen til skomakeren ble skomaker, og de lærte yrket av foreldrene. I et **spesialisert** samfunn som Norge i dag finnes det tusenvis av ulike yrker, og nesten ingen produserer det de selv trenger. Vi er helt avhengige av hverandre.",
        "Arbeidet deles ofte inn i tre [[næringer|næring]]. **Primærnæringene** henter ressurser direkte fra naturen: jordbruk, fiske, skogbruk og fangst. **Sekundærnæringene** bearbeider råvarene til nye produkter: industri, bygg og anlegg, og energiproduksjon. **Tertiærnæringene** er tjenester: butikker, skoler, sykehus, transport, bank og mye mer. For 150 år siden jobbet de fleste nordmenn i primærnæringene. I dag jobber bare noen få prosent der, mens omtrent fire av fem jobber med tjenester."
      ],
      utfordring: [
        "Stor arbeidsdeling gjør et samfunn mer effektivt. Når hver person kan spesialisere seg, blir de flinkere, og samfunnet som helhet kan produsere mye mer. Durkheim pekte på at arbeidsdelingen også skaper et nytt slags lim: Når alle er avhengige av alle, må vi samarbeide – selv om vi er svært forskjellige.",
        "Men spesialiseringen gjør oss også sårbare. Hvis lastebilsjåførene streiker, blir butikkhyllene tomme. Hvis strømmen går, stopper nesten alt. I et småskalasamfunn kan de fleste klare seg selv i lang tid. I et storskalasamfunn er vi avhengige av at tusenvis av andre gjør jobben sin.",
        "Fordelingen mellom næringene sier mye om hvor rikt og moderne et land er. I mange fattige land arbeider fortsatt en stor del av befolkningen i jordbruket. Overgangen fra primærnæringer til industri og deretter til tjenester kalles ofte **strukturendringer i næringslivet**."
      ]
    },
    {
      del: "Arbeid, styring og tro",
      tittel: "Hvem bestemmer?",
      lett: [
        "Alle samfunn trenger noen som **bestemmer**. Det kan gjøres på mange måter.",
        "I et [[demokrati]] velger folket hvem som skal styre. I Norge stemmer vi ved valg til kommunestyret, fylkestinget og Stortinget.",
        "I et [[monarki]] er det en konge eller dronning som er statsoverhode. Før bestemte kongen nesten alt.",
        "I et [[gerontokrati]] er det de eldste som bestemmer."
      ],
      tekst: [
        "Alle samfunn må ta avgjørelser og løse konflikter. Hvem som har makten, og hvordan de får den, er svært forskjellig. I et [[demokrati]] er det folket som styrer, som regel ved at de velger representanter. I Norge velger vi kommunestyre og fylkesting, og hvert fjerde år velger vi Stortinget, som vedtar lovene.",
        "I et [[monarki]] er en konge eller dronning statsoverhode. Fra 1660 til 1814 var Norge en del av et **eneveldig** monarki: Kongen i København bestemte alt, og embetsmenn – som fogder, sorenskrivere og prester – sørget for at viljen hans ble fulgt over hele riket. I dag er Norge et **konstitusjonelt monarki**. Vi har en konge, men det er Stortinget og regjeringen som har makten.",
        "I noen samfunn er det de eldste som bestemmer. Det kalles et [[gerontokrati]], av gresk «geron», som betyr «gammel mann». Tanken er at de eldste har mest erfaring og kunnskap. Hos yanomamiene leder en voksen mann landsbyen, men viktige avgjørelser tas når alle er enige. Det finnes også mange andre styreformer, for eksempel [[diktatur]], der én person eller en liten gruppe har all makt uten frie valg."
      ],
      utfordring: [
        "I småskalasamfunn har lederen ofte lite formell makt. Hen kan ikke sende noen i fengsel eller kreve inn skatt, men må overtale de andre og ha deres respekt. Hvis lederen ikke får med seg flertallet, skjer det ingenting. I storskalasamfunn trengs det derimot en stat med lover, politi, domstoler og byråkrati.",
        "Hvorfor godtar folk at noen andre bestemmer over dem? Den tyske sosiologen Max Weber pekte på tre typer begrunnelser for makt: **tradisjon** («slik har det alltid vært», som når kongen arver tronen), **karisma** (at lederen er spesielt inspirerende) og **lover og regler** (at makten er gitt gjennom valg og lover). Moderne demokratier bygger først og fremst på den siste typen.",
        "De fleste land i dag kombinerer flere styreformer. Norge er både et monarki og et demokrati. Storbritannia, Sverige og Danmark er det samme. Andre land har en president som velges av folket. Det viktigste skillet går ikke mellom konge og president, men mellom styreformer der folket kan skifte ut lederne sine i frie valg, og styreformer der de ikke kan det."
      ],
      stoppOgTenk: "Hvilken styreform ville dere valgt på øya fra startspørsmålet? Hvorfor?"
    },
    {
      del: "Arbeid, styring og tro",
      tittel: "Religion og livssyn",
      lett: [
        "[[Religion]] har vært viktig i nesten alle samfunn gjennom historien.",
        "Før var **kirken og Gud** noe av det viktigste i livet til folk i Norge. **Presten** var ofte den viktigste mannen i bygda.",
        "I dag har religionen mindre plass i samfunnet. Det kalles [[sekularisering]].",
        "Noen samfunn tror på **mange guder** eller på **ånder i naturen**."
      ],
      tekst: [
        "[[Religion]] har nesten alltid vært en viktig del av samfunn. Religionen har gitt svar på store spørsmål om livet og døden, den har gitt regler for hvordan man skal leve, og den har samlet folk til felles ritualer og høytider. På den måten har religionen også vært en del av limet i samfunnet.",
        "I Norge var kirken i mange hundre år noe av det viktigste i folks liv. Alle måtte gå i kirken og konfirmeres, og presten var ofte den mektigste og mest lærde personen i bygda. Han var ikke bare religiøs leder, men også lærer, statsansatt embetsmann og den som førte oversikt over fødsler, giftermål og dødsfall. I dag har religionen mye mindre plass i det offentlige livet. Det kalles [[sekularisering]]. Siden 2017 har Den norske kirke ikke lenger vært en del av staten, og mange nordmenn har et annet livssyn eller ingen religion. Samtidig er det flere religioner i Norge nå enn før.",
        "Religion ser svært forskjellig ut i ulike samfunn. De gamle grekerne trodde på mange guder, som Zevs, Athene og Poseidon. Det kalles [[polyteisme]]. Kristendom, islam og jødedom tror på én gud – det kalles [[monoteisme]]. Hos yanomamiene står **sjamanene** sentralt. De mener at de kan komme i kontakt med en åndeverden i naturen, og de bruker denne kontakten til å helbrede sykdom og skader."
      ],
      utfordring: [
        "Durkheim mente at religionens viktigste oppgave var sosial: Når mennesker samles til felles ritualer, styrkes fellesskapet. Han pekte på at også ikke-religiøse samfunn har slike ritualer – tenk på 17. mai, en landskamp eller en minnestund etter en ulykke.",
        "Sekularisering betyr ikke nødvendigvis at folk slutter å tro. Det betyr først og fremst at religionen får mindre makt over andre deler av samfunnet, som skole, politikk, rettsvesen og vitenskap. Det som tidligere ble bestemt av kirken, bestemmes nå av folkevalgte og fagfolk.",
        "I store deler av verden er religionen fortsatt svært viktig, både i folks hverdag og i politikken. Noen land bygger lovene sine på religiøse regler. Det viser at det norske samfunnet ikke er «normalen» – det er ett av mange måter å organisere forholdet mellom religion og samfunn på."
      ]
    },

    // =========================================================
    // DEL 4: DET SOM BINDER OSS SAMMEN
    // =========================================================
    {
      del: "Det som binder oss sammen",
      tittel: "Kommunikasjon og kunnskap",
      lett: [
        "Kunnskap og kommunikasjon er viktige deler av et samfunn.",
        "Før ble kunnskap spredt **muntlig**: gjennom fortellinger, sanger og rim.",
        "Så kom **skriften**, og senere **boktrykkerkunsten**. Da kunne kunnskap spres mye raskere.",
        "I dag har vi internett, e-post, meldinger og nyheter på mobilen. Det kalles [[IKT]]."
      ],
      tekst: [
        "Et samfunn må kunne føre kunnskap videre fra en generasjon til den neste. I de fleste av menneskenes historie skjedde det **muntlig**. Fortellinger, sanger, rim og regler ble lært utenat og fortalt videre. Fortellingen om krigen om Troja ble fortalt muntlig i lang tid før den ble skrevet ned i diktet Iliaden. Også de norrøne fortellingene levde lenge på folkemunne før de ble skrevet ned på Island.",
        "**Skriften** ble utviklet i Mesopotamia for over 5000 år siden. Nå kunne kunnskap lagres uten at noen måtte huske den. Rundt 1450 utviklet Johannes Gutenberg [[boktrykkerkunsten|boktrykkerkunst]] med løse typer, og bøker kunne lages raskt og billig. Senere kom aviser, telegraf, telefon, radio og tv.",
        "I dag har vi [[IKT]] – informasjons- og kommunikasjonsteknologi. Med internett, e-post, meldinger og nettaviser er kunnskap blitt **allemannseie**: Nesten alle har tilgang til enorme mengder informasjon, og vi kan kommunisere med folk over hele verden på et sekund."
      ],
      utfordring: [
        "Hver ny kommunikasjonsteknologi har forandret samfunnet. Boktrykkerkunsten gjorde det mulig for mange flere å lese Bibelen selv, og den hjalp reformasjonen på 1500-tallet med å spre seg. Avisene på 1800-tallet skapte en felles offentlighet der folk over hele landet kunne diskutere de samme sakene – noe som var viktig for at demokratiet skulle fungere.",
        "Felles medier har også hjulpet til med å skape en felles identitet. Da hele Norge så de samme tv-programmene på den eneste kanalen, NRK, hadde folk mye felles å snakke om. I dag velger hver av oss våre egne strømmetjenester og nyhetskilder, og [[algoritmer|algoritme]] bestemmer hva vi får se. Noen er bekymret for at det kan svekke fellesskapet.",
        "Når kunnskap er allemannseie, er det også lettere å spre feilinformasjon. Derfor er det å kunne vurdere kilder blitt en av de viktigste ferdighetene i et moderne samfunn."
      ],
      stoppOgTenk: "Hvordan hadde du fått vite hva som skjer i verden hvis du levde for 300 år siden?"
    },
    {
      del: "Det som binder oss sammen",
      tittel: "Kultur og tradisjoner",
      lett: [
        "[[Kultur]] er alt vi lærer som medlemmer av et samfunn: språk, mat, klær, musikk, skikker og verdier.",
        "En [[tradisjon]] er noe som blir **gitt videre fra generasjon til generasjon**. Julefeiring og 17. mai er eksempler.",
        "Tradisjoner **forandrer seg**. Noe forsvinner, og noe nytt kommer til."
      ],
      tekst: [
        "Ordet [[kultur]] kommer fra latin og betydde opprinnelig å dyrke jorda. I dag bruker vi det på flere måter. Når vi snakker om «kulturlivet», mener vi kunst, musikk, litteratur og teater. Men i samfunnsfag bruker vi ofte et videre kulturbegrep: Kultur er alt mennesker lærer som medlemmer av et samfunn – kunnskap, tro, kunst, moral, lover, skikker og vaner. Med denne forklaringen har alle samfunn en kultur, og ingen kultur er «mer» kultur enn en annen.",
        "En [[tradisjon]] er en måte å tenke eller gjøre ting på som et fellesskap har fulgt over lang tid, og som er gitt videre fra generasjon til generasjon. Ordet kommer fra latin og betyr «det å gi videre». Juletradisjoner, sankthansbål, bunad og tradisjonsmat er eksempler. Tradisjonene knytter generasjonene sammen og gir en følelse av å høre til noe større. De som holder en tradisjon i live og lærer den bort, kalles **tradisjonsbærere**.",
        "Tradisjoner er ikke faste. De forandrer seg hele tiden. I de eldste norske lovene fra 1000-tallet var det faktisk påbudt for bøndene å brygge øl til jul. I dag drikker mange fortsatt juleøl, men ingen blir straffet for å la være. Noen ganger blir en tradisjon også **brutt**. Kunnskapen om hvordan stavkirkene ble bygget, ble ikke ført videre, og i dag finnes det ingen å spørre om hvordan det egentlig ble gjort."
      ],
      utfordring: [
        "Den britiske antropologen Edward Burnett Tylor ga i 1871 en definisjon som har vært utgangspunkt for mye senere tenkning: Kultur er den sammensatte helheten av kunnskap, tro, kunst, moral, lover og skikker som et menneske har lært som medlem av et samfunn. Det viktige ordet er **lært**. Kultur er ikke noe vi er født med.",
        "På 1700- og 1800-tallet tenkte mange europeere at kultur var noe man kunne ha mer eller mindre av, og at de selv hadde mest. Antropologene på 1900-tallet brøt med dette. De mente at alle kulturer må forstås ut fra sine egne forutsetninger, og at ingen kultur er bedre enn en annen. Dette kalles **kulturrelativisme**. Det betyr ikke at alt er like greit, men at vi må forstå en skikk før vi dømmer den.",
        "Norge sluttet seg i 2007 til UNESCOs konvensjon om vern av den **immaterielle kulturarven**. Den handler om levende tradisjoner som håndverk, musikk, dans og fortellinger – kunnskap som bare overlever hvis noen fører den videre."
      ]
    },
    {
      del: "Det som binder oss sammen",
      tittel: "Tillit og fellesskap",
      lett: [
        "For at et samfunn skal fungere, må vi ha [[tillit]] til hverandre. Det betyr at vi **stoler på** hverandre.",
        "Et **felles språk** hjelper oss å forstå hverandre.",
        "**Felles tradisjoner**, som 17. mai, gir oss en følelse av å høre sammen.",
        "Alt dette gir oss en **felles identitet**."
      ],
      tekst: [
        "Et samfunn fungerer bare hvis menneskene i det har [[tillit]] til hverandre. Vi må kunne stole på at andre følger trafikkreglene, at pengene våre er verdt noe i morgen, og at læreren, legen og politiet gjør jobben sin. Uten tillit må alt kontrolleres, og samarbeid blir tungt og dyrt. Undersøkelser viser at nordmenn har høy tillit både til hverandre og til institusjonene, sammenlignet med folk i de fleste andre land.",
        "Mange ting bygger tillit. Et **felles språk** gjør at vi forstår hverandre. **Felles tradisjoner**, som 17. mai, julefeiring og sankthans, gir oss opplevelser vi deler. Og en **fellesskapsfølelse**, en felles identitet, gjør at vi ser på hverandre som en del av det samme «vi».",
        "Identiteten vår har mange lag. Tenk deg en jente fra Stavanger. Hun er elev ved skolen sin, hun bor i en bestemt bydel, hun er **siddis** – som folk fra Stavanger kalles – hun er nordmann og kanskje også europeer. Alle tingene vi har sett på i dette temaet – normer, oppdragelse, familie, arbeid, styring, religion og kommunikasjon – bidrar til at vi føler at vi hører sammen og kan stole på hverandre."
      ],
      utfordring: [
        "Forskere skiller ofte mellom tillit til folk vi kjenner, og tillit til fremmede. I småskalasamfunn er det nok å stole på dem man kjenner. I storskalasamfunn er det tilliten til **fremmede** og til **institusjoner** som er avgjørende. Mange mener at den høye tilliten er en av grunnene til at de nordiske landene har lite korrupsjon og en velfungerende velferdsstat.",
        "Tillit er lett å miste og vanskelig å bygge opp igjen. Korrupsjon, kriminalitet, store forskjeller mellom folk og følelsen av å bli behandlet urettferdig kan svekke den. Derfor er det et viktig mål i politikken å ta vare på tilliten.",
        "Felles symboler og tradisjoner kan både samle og skille. 17. mai kan gi en sterk følelse av fellesskap, men tradisjonene må ha plass til alle som bor i landet hvis de skal fungere som lim. I dag er barnetogene fulle av barn med røtter fra hele verden, og bunad, hijab og sneakers går side om side i toget."
      ],
      stoppOgTenk: "Hvem stoler du på uten å kjenne dem? Lag en liste – og tenk over hvorfor du stoler på dem."
    },
    {
      del: "Det som binder oss sammen",
      tittel: "Ett samfunn – mange kulturer",
      lett: [
        "I et [[flerkulturelt samfunn]] bor det mennesker med **ulike kulturer, språk og religioner** sammen.",
        "Norge har alltid hatt flere kulturer. **Samene** er urfolk i Norge. Vi har også **nasjonale minoriteter** og mange **innvandrere**.",
        "Før prøvde staten å gjøre alle like. Det kalles [[assimilering]]. I dag er målet [[integrering]]: Alle skal kunne delta, men samtidig beholde kulturen sin."
      ],
      tekst: [
        "Et [[flerkulturelt samfunn]] er et samfunn der to eller flere grupper ser på seg selv – og blir sett på av andre – som kulturelt forskjellige. Ordet ble vanlig på 1990-tallet, men selve fenomenet er gammelt. De fleste store samfunn har alltid bestått av flere kulturer, selv om de ofte har blitt beskrevet som like.",
        "Norge er et eksempel. **Samene** er urfolk i Norge. Jøder, kvener/norskfinner, skogfinner, rom og romanifolk/tatere er **nasjonale minoriteter** med lang historie i landet. Og siden 1970-tallet har mange innvandret fra land over hele verden.",
        "Stater har behandlet minoritetene sine på svært ulike måter. [[Assimilering]] betyr at minoritetene skal bli lik flertallet og gi slipp på sitt eget språk og sin egen kultur. Norske myndigheter førte en slik politikk overfor samene og de nasjonale minoritetene i over hundre år – det kalles **fornorsking**. [[Integrering]] betyr at alle skal få de samme rettighetene og mulighetene og kunne delta i samfunnet, samtidig som de kan beholde språket, religionen og tradisjonene sine. I dag er integrering det offisielle målet i Norge."
      ],
      utfordring: [
        "Forskere diskuterer hvor balansen skal gå mellom **likhet** og **forskjellighet**. Ett ytterpunkt er assimilering, der alle skal bli like. Det andre ytterpunktet kalles **multikulturalisme**, der hver gruppe får leve etter sine egne regler. Kritikere mener at multikulturalisme kan svekke fellesskapet og gi den enkelte svakere vern mot press fra sin egen gruppe. De fleste demokratier ligger et sted mellom ytterpunktene.",
        "Noen forskere synes ordet «flerkulturelt» er for enkelt, fordi det forutsetter klare grenser mellom kulturene. I virkeligheten blander kulturene seg hele tiden. En ung person med foreldre fra Pakistan kan være muslim, snakke stavangerdialekt, spille håndball og engasjere seg i lokalpolitikken – alt på én gang.",
        "Alta-saken (1979–1981) blir ofte nevnt som et vendepunkt i norsk samepolitikk. I 1989 fikk samene sitt eget folkevalgte organ, Sametinget, og samisk språk og kultur har fått en helt annen anerkjennelse enn før."
      ]
    },
    {
      del: "Det som binder oss sammen",
      tittel: "Sammenligne to samfunn",
      lett: [
        "Nå kan du **sammenligne** to samfunn: yanomamiene og Norge.",
        "**Yanomamiene** er et urfolk i regnskogen mellom Brasil og Venezuela. De er rundt 35 000 mennesker.",
        "De bor i landsbyer med **50–400 mennesker**. De dyrker **bananer og kassava**, jakter og fisker.",
        "Begge samfunn har **familier, regler, ledere og tro**. Men de løser oppgavene på **ulike måter**."
      ],
      tekst: [
        "Når vi sammenligner samfunn, er det lurt å bruke de samme spørsmålene om hvert av dem: Hvor mange er de? Hvordan skaffer de mat? Hvordan er familien organisert? Hvem bestemmer? Hva tror de på? Hvordan føres kunnskapen videre? La oss prøve med yanomamiene og Norge.",
        "**Yanomamiene** er rundt 35 000 mennesker som bor i 200–250 landsbyer i regnskogen på grensen mellom Brasil og Venezuela. De er et **småskalasamfunn**. Maten kommer fra hagebruk – bananer, kassava, søtpoteter og mais – og fra jakt, fiske og sanking. Mennene rydder skogen til hagene, og kvinnene steller og høster. Hele landsbyen bor i en shabono, og en voksen mann er leder, men viktige saker avgjøres i fellesskap. Kunnskapen føres videre muntlig, og sjamanene har en viktig rolle. Ordet «yanomami» betyr «menneske».",
        "**Norge** er et **storskalasamfunn** med rundt 5,6 millioner innbyggere. De fleste kjøper maten i butikken, og bare noen få prosent arbeider i jordbruk og fiske. De fleste bor i kjernefamilier, barna går i barnehage og skole, og landet styres av folkevalgte etter skriftlige lover. Kunnskap spres gjennom skrift, skole og internett. Begge samfunn løser de samme grunnleggende oppgavene – men på svært forskjellige måter."
      ],
      utfordring: [
        "Når vi sammenligner samfunn, er det lett å tenke at vårt eget er «normalt» og at andre er «rare» eller «primitive». Det kalles **etnosentrisme**. En god sammenligning prøver å forstå hvorfor et samfunn er organisert slik det er, ut fra forholdene det lever under. Yanomamienes hagebruk passer for eksempel godt til regnskogen: Jorda er næringsfattig, så hagene flyttes etter noen år, og landsbyene flytter også.",
        "Samfunn lever heller ikke isolert. Mellom 1975 og 1990 tok titusenvis av gullgravere seg inn i yanomamienes områder. De førte med seg sykdommer som yanomamiene ikke hadde motstandskraft mot, og det ble voldelige konflikter. I 1992 opprettet Brasil et stort beskyttet område for yanomamiene, men ulovlig gullgraving har fortsatt vært et stort problem.",
        "Sammenligningen viser også at store og små samfunn har noe å lære av hverandre. Et småskalasamfunn har sterke, nære fellesskap og stor kunnskap om naturen rundt seg. Et storskalasamfunn har sykehus, lange liv og muligheter for å spesialisere seg. Hva som er et «godt» samfunn, avhenger av hva man legger vekt på."
      ],
      stoppOgTenk: "Hva er den største forskjellen mellom yanomamiene og Norge, synes du? Og hva er den største likheten?"
    }
  ],

  tidslinje: [
    { dato: "ca. 10 000 fvt.", tekst: "Mennesker begynner med jordbruk. Etter hvert kan flere bo sammen, og de første landsbyene og byene vokser fram." },
    { dato: "ca. 3200 fvt.", tekst: "Skriften blir utviklet i Mesopotamia. Kunnskap kan lagres uten at noen må huske den." },
    { dato: "1000-tallet", tekst: "De eldste norske lovene påbyr bøndene å brygge øl til jul – et eksempel på en tradisjon som var lov." },
    { dato: "ca. 1450", tekst: "Johannes Gutenberg utvikler boktrykkerkunsten med løse typer. Bøker kan lages raskt og billig." },
    { dato: "1660", tekst: "Eneveldet innføres i Danmark-Norge. Kongen bestemmer alt, og embetsmenn styrer på hans vegne." },
    { dato: "1736", tekst: "Konfirmasjon blir påbudt for alle i Norge." },
    { dato: "1739", tekst: "Skoleforordningen: Alle barn skal lære å lese, slik at de kan lese kristendomsbøkene." },
    { dato: "1814", tekst: "Norge får sin egen grunnlov. Makten deles mellom konge, storting og domstoler." },
    { dato: "1871", tekst: "Edward Burnett Tylor gir en definisjon av kultur som alt mennesker lærer som medlemmer av et samfunn." },
    { dato: "1887", tekst: "Ferdinand Tönnies skriver om forskjellen på Gemeinschaft og Gesellschaft – nære og formelle fellesskap." },
    { dato: "1913", tekst: "Kvinner i Norge får stemmerett på lik linje med menn." },
    { dato: "1989", tekst: "Sametinget åpner. Samene får sitt eget folkevalgte organ." },
    { dato: "1992", tekst: "Brasil oppretter et stort beskyttet område for yanomamiene." },
    { dato: "1997", tekst: "Ti års obligatorisk skole i Norge. Barna begynner på skolen som seksåringer." },
    { dato: "2004", tekst: "Røykeforbud på serveringssteder i Norge – et eksempel på at en norm blir til lov." },
    { dato: "2017", tekst: "Den norske kirke blir skilt fra staten." }
  ],

  personer: [
    { navn: "Émile Durkheim", levde: "1858–1917", rolle: "Fransk sosiolog", tekst: "Han regnes som en av grunnleggerne av sosiologien. Han var opptatt av hva som holder et samfunn sammen, og mente at felles normer, institusjoner og ritualer er limet i samfunnet. Han mente også at arbeidsdelingen gjør oss avhengige av hverandre." },
    { navn: "Ferdinand Tönnies", levde: "1855–1936", rolle: "Tysk sosiolog", tekst: "Han skilte mellom Gemeinschaft – nære fellesskap bygget på følelser og relasjoner – og Gesellschaft – fellesskap bygget på avtaler og regler. Han mente at moderne samfunn beveget seg fra den første typen mot den andre." },
    { navn: "Edward Burnett Tylor", levde: "1832–1917", rolle: "Britisk antropolog", tekst: "Han ga i 1871 en definisjon av kultur som har vært utgangspunkt for mye senere tenkning: alt mennesker lærer som medlemmer av et samfunn, som kunnskap, tro, kunst, moral, lover og skikker." },
    { navn: "Johannes Gutenberg", levde: "ca. 1400–1468", rolle: "Tysk boktrykker", tekst: "Rundt 1450 utviklet han en måte å trykke bøker på med løse metallbokstaver. Det gjorde bøker mye billigere, og kunnskap kunne spres raskere enn noen gang før." }
  ],

  ord: {
    "samfunn": "Et fellesskap av mennesker som i stor grad følger de samme reglene og lovene, er del av det samme økonomiske systemet og opplever at de hører sammen.",
    "nettsamfunn": "En gruppe mennesker som kommuniserer, samarbeider eller deler ting på internett.",
    "småskalasamfunn": "Et lite samfunn der alle kjenner alle, og der reglene sjelden er skrevet ned.",
    "storskalasamfunn": "Et stort samfunn med millioner av mennesker, skriftlige lover, penger og en stat.",
    "institusjon": "En fast ordning i samfunnet som løser viktige oppgaver, for eksempel familien, skolen, rettsvesenet eller Stortinget.",
    "integrasjon": "Det som binder delene av et samfunn sammen til en helhet. Brukes også om at nye grupper blir en del av samfunnet.",
    "norm": "En regel for hvordan vi forventes å oppføre oss. Formelle normer er skrevet ned, uformelle normer er det ikke.",
    "sanksjon": "En reaksjon på hvordan noen oppfører seg. Positive sanksjoner er ros og aksept, negative er kritikk, utestenging eller straff.",
    "sosialisering": "Prosessen der vi lærer normene, verdiene og ferdighetene vi trenger for å fungere i samfunnet.",
    "kjernefamilie": "En familie med én eller to foreldre og barna deres. Kalles også togenerasjonsfamilie.",
    "storfamilie": "En familie der tre eller flere generasjoner bor sammen, ofte med tanter, onkler og søskenbarn.",
    "shabono": "Et stort, felles hus rundt en åpen plass, der en hel yanomami-landsby bor sammen.",
    "arbeidsdeling": "At folk har ulike oppgaver og yrker i et samfunn.",
    "næring": "En gruppe yrker som henter ut, bearbeider eller selger noe. Deles i primær-, sekundær- og tertiærnæringer.",
    "demokrati": "Folkestyre. Folket styrer, som regel ved å velge representanter i frie valg.",
    "monarki": "En styreform der en konge eller dronning er statsoverhode. I et eneveldig monarki har kongen all makt.",
    "gerontokrati": "En styreform der de eldste bestemmer.",
    "diktatur": "En styreform der én person eller en liten gruppe har all makt, uten frie valg.",
    "religion": "Tro på noe guddommelig eller hellig, med ritualer, regler og fellesskap.",
    "sekularisering": "At religionen får mindre plass og makt i samfunnet.",
    "polyteisme": "Tro på mange guder.",
    "monoteisme": "Tro på én gud.",
    "boktrykkerkunst": "Kunsten å trykke bøker. Gutenberg utviklet boktrykk med løse metallbokstaver rundt 1450.",
    "IKT": "Informasjons- og kommunikasjonsteknologi: datamaskiner, mobiler, internett og annen teknologi for å lagre og dele informasjon.",
    "algoritme": "En oppskrift som en datamaskin følger. På sosiale medier bestemmer algoritmer hva du får se.",
    "kultur": "Alt mennesker lærer som medlemmer av et samfunn: språk, kunnskap, tro, kunst, moral, lover, skikker og vaner.",
    "tradisjon": "En måte å tenke eller gjøre ting på som er gitt videre fra generasjon til generasjon.",
    "tillit": "At vi stoler på andre mennesker og på institusjonene i samfunnet.",
    "flerkulturelt samfunn": "Et samfunn der det bor grupper med ulike kulturer, språk og religioner.",
    "assimilering": "At en minoritet blir gjort lik flertallet og mister sitt eget språk og sin egen kultur.",
    "integrering": "At nye grupper får delta i samfunnet med like rettigheter og muligheter, samtidig som de kan beholde sin egen kultur."
  },

  sammendrag: [
    "Et samfunn er et fellesskap av mennesker som følger de samme reglene, er del av samme økonomiske system og føler at de hører sammen.",
    "Småskalasamfunn er små, og alle kjenner alle. Storskalasamfunn har millioner av innbyggere, skriftlige lover og en stat.",
    "Alle samfunn må skaffe mat og husly, ta vare på og oppdra barn, gi trygghet og ha regler. Dette er limet i samfunnet.",
    "Normer er formelle (skrevne) eller uformelle (uskrevne). Sanksjoner holder dem ved like. Normer varierer mellom samfunn og over tid.",
    "Sosialisering er å lære det man trenger i samfunnet. I Norge har barnehage og skole tatt over mye av ansvaret fra familien.",
    "Familien finnes i alle samfunn, men ser ulik ut: kjernefamilie, storfamilie, shabono.",
    "Arbeidsdelingen kan være liten, gå i arv eller være spesialisert. Arbeid deles i primær-, sekundær- og tertiærnæringer.",
    "Samfunn styres på mange måter: demokrati, monarki, gerontokrati og diktatur.",
    "Religion har vært viktig i nesten alle samfunn. I Norge har sekulariseringen gitt religionen mindre plass.",
    "Kunnskap ble først spredt muntlig, så med skrift, boktrykk og i dag IKT.",
    "Kultur og tradisjoner føres videre fra generasjon til generasjon, men forandrer seg hele tiden.",
    "Tillit, felles språk, tradisjoner og identitet binder samfunnet sammen. Norge er et flerkulturelt samfunn.",
    "Når vi sammenligner samfunn, bruker vi de samme spørsmålene om hvert samfunn og prøver å forstå i stedet for å dømme."
  ],

  oppgaver: {
    1: {
      finn: [
        "Skriv definisjonen på et samfunn med dine egne ord.",
        "Hva er forskjellen på et småskalasamfunn og et storskalasamfunn?",
        "Nevn fire ting et samfunn trenger for å overleve.",
        "Hva er forskjellen på en formell og en uformell norm? Gi ett eksempel på hver.",
        "Hva er en kjernefamilie, og hva er en storfamilie?",
        "Nevn de tre næringene, og gi ett eksempel på et yrke i hver."
      ],
      forsta: [
        "Forklar hva sosialisering er, og hvem som har ansvaret for den i Norge i dag.",
        "Forklar hva sekularisering betyr.",
        "Forklar hvorfor tillit er viktig for at et samfunn skal fungere."
      ],
      diskuter: [
        { tekst: "Lag en liste over fem uformelle normer som gjelder på skolen deres. Hvordan har dere lært dem?", partner: true },
        { tekst: "Hvilke samfunn er dere en del av? Tegn dem som sirkler inni hverandre, fra det minste til det største.", partner: true }
      ]
    },
    2: {
      finn: [
        "Finn to eksempler på normer som har forandret seg i Norge de siste hundre årene.",
        "Hvordan var arbeidsdelingen i et samfunn der arbeidet gikk i arv?",
        "Beskriv tre ulike styreformer.",
        "Hvordan ble kunnskap spredt før skriften kom?"
      ],
      forsta: [
        "Forklar hvorfor storskalasamfunn trenger skriftlige lover, mens småskalasamfunn ofte klarer seg uten.",
        "Forklar hvorfor vi er mer avhengige av hverandre i et samfunn med stor arbeidsdeling.",
        "Forklar forskjellen på assimilering og integrering.",
        "Forklar hvordan en tradisjon kan forandre seg. Bruk et eksempel fra teksten eller fra din egen familie."
      ],
      diskuter: [
        { tekst: "Sammenlign hverdagen til et barn hos yanomamiene med hverdagen deres. Hva er likt, og hva er forskjellig? Lag en tabell.", partner: true },
        { tekst: "Er det en fordel eller en ulempe at skolen og barnehagen har tatt over mye av oppdragelsen fra familien?", partner: true }
      ]
    },
    3: {
      finn: [
        "Velg to samfunn – fra historien eller fra i dag – og finn ut hvordan de løser oppgavene i «limet i samfunnet»: mat og husly, familie, oppdragelse, arbeid, styring, religion og kommunikasjon."
      ],
      forsta: [
        "Forklar forskjellen på Gemeinschaft og Gesellschaft. Gi eksempler fra ditt eget liv på begge typer fellesskap.",
        "Forklar hva etnosentrisme er, og hvorfor det kan være et problem når vi sammenligner samfunn.",
        "Forklar hvordan ny kommunikasjonsteknologi – fra boktrykk til sosiale medier – har forandret samfunnet."
      ],
      diskuter: [
        "«Det viktigste limet i et samfunn er tillit.» Drøft påstanden.",
        "Er et storskalasamfunn som Norge et bedre samfunn å leve i enn et småskalasamfunn som yanomamienes? Drøft, og bruk ulike synspunkter.",
        "Eksamensøving: Lag en problemstilling der du sammenligner to samfunn. Skriv hvilke tre–fire punkter du ville sammenlignet dem på, og hvorfor."
      ]
    }
  },

  kobletTil: ["sf8-identitet-sosialisering", "sf8-demokratiet-i-norge", "sf8-rettsstaten", "sf9-naeringsveier", "sf9-nasjonale-minoriteter", "sf9-migrasjon-flyktninger", "sf10-demokrati-diktatur", "en10-indigenous-peoples"],

  kilder: [
    { tittel: "Store norske leksikon: samfunn", url: "https://snl.no/samfunn" },
    { tittel: "Store norske leksikon: sosialisering", url: "https://snl.no/sosialisering" },
    { tittel: "Store norske leksikon: norm", url: "https://snl.no/norm" },
    { tittel: "Store norske leksikon: kultur", url: "https://snl.no/kultur" },
    { tittel: "Store norske leksikon: tradisjon", url: "https://snl.no/tradisjon" },
    { tittel: "Store norske leksikon: flerkulturelle samfunn", url: "https://snl.no/flerkulturelle_samfunn" },
    { tittel: "Store norske leksikon: integrering", url: "https://snl.no/integrering" },
    { tittel: "Store norske leksikon: yanomami", url: "https://snl.no/yanomami" },
    { tittel: "NDLA: søk på «hva er et samfunn»", url: "https://ndla.no/search?query=samfunn" }
  ],

  kontroller: [
    "Definisjonen av samfunn i første avsnitt er hentet fra lærerens presentasjon.",
    "Samfunn: norrønt «samfundr» = «sammenkomst» (SNL).",
    "Norge: ca. 5,6 mill. innbyggere (SSB 1.1.2026: 5,63 mill.).",
    "Konfirmasjon påbudt 1736; skoleforordningen 1739; ti års obligatorisk skole fra 1997.",
    "Barnehage: over ni av ti barn 1–5 år (SSB) – sjekk siste tall.",
    "Røykeforbud på serveringssteder fra 1. juni 2004.",
    "Eneveldet 1660–1814. Kvinners stemmerett 1913. Sametinget 1989. Den norske kirke skilt fra staten 1.1.2017.",
    "Næringer: tjenesteyting ca. fire av fem sysselsatte, primærnæringene noen få prosent (SSB) – sjekk siste tall.",
    "Yanomami (SNL): ca. 35 000 i 200–250 landsbyer; shabono 50–400 personer; gullgravere 1975–1990; vernet område i Brasil 1992. Presentasjonen kaller shabono «et langt hus» – SNL beskriver et ovalt fellesbygg rundt en åpen plass.",
    "Juleøl påbudt i de eldste norske lovene (1000-tallet) og stavkirkene som brutt tradisjon (SNL: tradisjon).",
    "Tylor 1871; Tönnies 1887; Gutenberg ca. 1450; skrift i Mesopotamia ca. 3200 fvt.",
    "Norge sluttet seg til UNESCOs konvensjon om immateriell kulturarv i 2007.",
    "Sjekk at kildelenkene fungerer."
  ]
};
