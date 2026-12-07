/* Tema: Kart og kartlesing (samfunnsfag – geografi, 8. trinn)
   Formatering: se forklaringen øverst i sf8-industrielle-revolusjonen.js
   Utvidet desember 2026 til 23 avsnitt på tre nivåer (lett / vanlig / utfordring):
   kart og globus, kart til ulike formål, ekvator, meridianer, lengde- og breddegrader,
   tidssoner og naturlige grenser. Utgangspunkt: lærerens presentasjon «Naturlige grenser».
   Faktagrunnlag: Store norske leksikon (kun brukt som faktagrunnlag, all tekst er skrevet med egne ord). */

window.LV = window.LV || {};
window.LV.tema = {
  id: "sf8-kart-og-kartlesing",
  fag: "samfunnsfag",
  trinn: 8,
  sprak: "nb",
  tittel: "Kart og kartlesing",

  ingress: "Du bruker sannsynligvis kart flere ganger i uka – på mobilen for å finne veien, i et spill eller når du ser værmeldingen. Men jorda er rund, og kartet er flatt. Hver gang noen lager et kart, må de velge hva som skal være med, hvor stort det skal være, og hvordan en rund jord skal bli flat. I dette temaet lærer du å lese kart og globus, å finne et sted med lengde- og breddegrader, og hvorfor klokka er forskjellig rundt om i verden. Til slutt ser du hvordan fjell, elver og hav har vært med på å tegne grensene i Europa.",

  maal: [
    "forklare forskjellen på kart og globus, og hvorfor alle flate verdenskart har feil",
    "bruke målestokk, himmelretninger, tegnforklaring og høydekurver til å lese kart",
    "gi eksempler på hvordan kart brukes til ulike formål",
    "forklare hva ekvator, meridianer, breddegrader og lengdegrader er, og bruke koordinater",
    "forklare hvorfor jorda er delt inn i tidssoner, og regne ut tidsforskjeller",
    "gi eksempler på naturlige grenser i Europa og i Norge, og drøfte hvor godt de har fungert som grenser",
    "drøfte hvordan kart kan påvirke hvordan vi ser på verden"
  ],

  startsporsmal: "Tegn et kart over veien fra hjemmet ditt til skolen. Hva tok du med, og hva lot du være med?",

  avsnitt: [
    /* ---------- Del 1: Kart og globus ---------- */
    {
      tittel: "Hva er et kart?",
      lett: [
        "Et **kart** er en tegning av et område sett ovenfra. Kartet er mye mindre enn virkeligheten.",
        "Kartmakeren må velge hva som skal være med. Et turkart viser stier og fjell. Et bykart viser gater og busstopp.",
        "Mennesker har tegnet kart i flere tusen år."
      ],
      tekst: [
        "Et kart er en forenklet tegning av hele eller deler av jordoverflaten, sett ovenfra. Det kan vise veier, byer, fjell, elver, grenser eller nesten hva som helst annet. Fordi et kart er mindre enn virkeligheten, må kartmakeren velge ut det som er viktig, og la resten være. Et turkart viser stier og høydekurver, mens et bykart viser gater og busstopp.",
        "Det finnes to hovedtyper kart. **Generelle kart** viser mange ting samtidig, som terreng, veier og stedsnavn – slik som i et atlas. [[Tematiske kart|tematisk kart]] viser ett bestemt tema, for eksempel nedbør, befolkningstetthet, språk eller hvor mange som har tilgang på rent vann.",
        "Mennesker har laget kart i flere tusen år. De gamle grekerne var blant de første som tegnet kart med et rutenett av lengde- og breddegrader. Rundt år 150 samlet den greske geografen Ptolemaios koordinatene til rundt 8 000 steder i Europa, Asia og Afrika. Gamle kart var ofte unøyaktige, men de forteller mye om hva folk visste – og trodde – om verden."
      ],
      utfordring: [
        "Ordet kart kommer fra det greske ordet «khartes», som betyr papyrusblad. Men kart trenger ikke være på papir. Folk har brukt fortellinger, sanger og gjenstander lagt i mønstre for å huske veien. Samiske runebommer kunne ha et bilde av åndeverdenen, slik at noaiden ikke skulle gå seg vill der. Det finnes også kart over steder som ikke finnes, for eksempel kartet Robert Louis Stevenson tegnet til romanen «Skatten på Sjørøverøya» (1883).",
        "I middelalderen var mange europeiske verdenskart laget for å vise verden som Guds skaperverk. Jerusalem lå ofte i midten, og kartene var fulle av tegninger fra Bibelen. Da handel og sjøfart vokste, trengte kjøpmenn og sjøfolk kart de kunne navigere etter. På 1500-tallet ble kartlaging et eget yrke, særlig i Nederlandene. Abraham Ortelius ga i 1570 ut det mange regner som verdens første moderne atlas.",
        "Gamle kart viser også hva folk ikke visste. På mange kart fra 1500-tallet finnes et stort, tenkt sørland, «Terra Australis», som strekker seg langt nordover. Kartmakerne trodde det måtte finnes et stort kontinent i sør for å «veie opp» for landene i nord. Først på 1700- og 1800-tallet ble det klart hvordan Australia og Antarktis faktisk ser ut."
      ]
    },
    {
      tittel: "Globusen – jorda i miniatyr",
      lett: [
        "En **globus** er en kule med et kart over hele jorda. Den er en liten modell av jordkloden.",
        "Fordi jorda er rund, er globusen den mest riktige modellen. Land og hav har riktig form og riktig størrelse.",
        "Globusen snurrer rundt en akse, slik jorda gjør. Én runde er ett døgn."
      ],
      tekst: [
        "En [[globus]] er en kule med et kart over jorda. Ordet kommer fra latin og betyr «kule». Fordi jorda selv er nesten kuleformet, er globusen den beste modellen vi har av jordkloden. På en globus har alle land og hav riktig form, riktig størrelse i forhold til hverandre og riktig avstand fra hverandre.",
        "En globus er festet på en skrå akse som går gjennom nordpolen og sørpolen. Den heller omtrent like mye som jordaksen. Når du snurrer globusen, ser du hvordan jorda roterer: Én runde tilsvarer ett døgn. Rundt mange globuser er det en ring med gradinndeling, som hjelper deg å finne lengde- og breddegrader.",
        "Allerede de gamle grekerne skjønte at jorda måtte være rund. De så blant annet at jorda kaster en rund skygge på månen under en måneformørkelse. Den eldste globusen som finnes i dag, ble laget i Nürnberg i Tyskland i 1492 av Martin Behaim. Han kalte den «Jordeplet». Amerika mangler på den, for den ble laget før nyheten om Columbus' reise var kjent i Europa."
      ],
      utfordring: [
        "Den første globusen vi kjenner til, ble laget av grekeren Krates fra Mallos rundt 150 før vår tidsregning. Den skal ha vært tre meter i diameter. Han kjente bare Europa, Asia og Afrika, men tegnet inn tre ukjente verdensdeler for at kloden skulle bli «i balanse». Hundre år tidligere hadde en annen greker, Eratosthenes, regnet ut jordas omkrets ganske nøyaktig ved å måle skyggene fra sola på to steder i Egypt.",
        "Det var vanskelig å lage globuser. Kartet ble trykt på tolv spisse papirstrimler som skulle limes på kula uten rynker eller sprekker. Behaims globus var også preget av feil: Han trodde jorda var mindre enn den er, og plasserte Japan omtrent der Mexico ligger. Globusen viser den kunnskapen som fikk Columbus og andre til å tro at det var kort vei vestover til Asia.",
        "På 1600- og 1700-tallet var globusen et viktig hjelpemiddel i geografiundervisningen. I dag har den fått en digital etterfølger: digitale jordkloder på nett og mobil, der du kan snurre jorda og zoome inn på ditt eget hus. Mange karttjenester viser jorda som en kule når du zoomer langt nok ut – nettopp for å unngå feilene i de flate kartene."
      ]
    },
    {
      tittel: "Fra kule til flatt kart",
      lett: [
        "Jorda er rund, men et kart er flatt. Det er umulig å gjøre en kule flat uten at noe blir feil.",
        "Prøv å legge et appelsinskall flatt: Det sprekker, eller det må strekkes.",
        "Derfor har alle flate verdenskart feil. På mange kart ser **Grønland** altfor stort ut."
      ],
      tekst: [
        "Jorda er rund, men kart er flate. Det er umulig å gjøre en kule flat uten å strekke eller klippe i den – prøv å legge et appelsinskall flatt! Derfor må kartmakerne velge en [[kartprojeksjon]], en matematisk metode for å overføre jordas overflate til et flatt kart. Alle projeksjoner har feil: Noen gir riktig form, men feil størrelse, andre gir riktig størrelse, men feil form.",
        "Den mest kjente er **Mercator-projeksjonen** fra 1569. Den var laget for sjøfolk, fordi en kompasskurs blir en rett linje på kartet. Men den gjør områder nær polene altfor store. På et Mercator-kart ser Grønland nesten like stort ut som Afrika, men i virkeligheten er Afrika omtrent 14 ganger større.",
        "Andre projeksjoner gjør andre valg. **Gall-Peters-projeksjonen** viser landene med riktig størrelse i forhold til hverandre, men formene blir strukket: Afrika og Sør-Amerika ser lange og smale ut. **Robinson-projeksjonen** er et kompromiss der ingenting er helt riktig, men ingenting er veldig feil heller. Hvilken projeksjon som er best, kommer an på hva kartet skal brukes til."
      ],
      utfordring: [
        "Kartmakerne skiller mellom tre egenskaper et kart kan bevare: riktig **form** (vinkler), riktig **areal** (størrelse) og riktig **avstand**. Et flatt kart kan aldri ha alle tre samtidig. Mercator-projeksjonen bevarer vinklene, og derfor blir en kompasskurs en rett linje på kartet. Det var akkurat det sjøfolk på 1500-tallet trengte. Prisen er at arealene blir mer og mer forstørret jo nærmere polene du kommer – og selve polene kan ikke vises i det hele tatt.",
        "Mange digitale karttjenester bruker en variant av Mercator når du zoomer inn på en by. Der er feilen liten fordi området er lite, og gatene får riktig form. Problemet oppstår når hele verden vises på én gang. Da kan man få et feil inntrykk av hvor store land og verdensdeler er: Russland ser større ut enn hele Afrika, men Afrika er nesten dobbelt så stort.",
        "I 1973 presenterte den tyske historikeren Arno Peters «sin» projeksjon som et mer rettferdig kart, fordi den viste Afrika, Asia og Sør-Amerika i riktig størrelse. Projeksjonen var nesten lik en som skotten James Gall hadde laget i 1855. Kartet ble populært blant hjelpeorganisasjoner og skoler, men mange kartografer kritiserte det for å forvrenge formene. Debatten viser at valg av projeksjon ikke bare er matematikk – det handler også om hvordan vi ser på verden."
      ],
      stoppOgTenk: "Hvorfor tror du det har betydning om Afrika ser mindre ut enn det egentlig er på kartet?"
    },
    {
      tittel: "Kart eller globus?",
      lett: [
        "En **globus** viser hele jorda riktig. Men du ser bare halve jorda om gangen, og den er upraktisk å ta med seg.",
        "Et **kart** kan brettes og tas med. Det kan vise et lite område med mange detaljer.",
        "Et flatt verdenskart har alltid noen feil. Et kart over et lite område er nesten helt riktig."
      ],
      tekst: [
        "Kart og globus har ulike styrker. Globusen er den mest riktige modellen av jorda, fordi den er rund. Den passer godt når du vil forstå hele jorda: hvor verdensdelene ligger i forhold til hverandre, hvordan jorda roterer, og hvorfor det er dag på den ene siden og natt på den andre.",
        "Men globusen har også svakheter. Du ser bare halve jorda om gangen, og den er for liten til å vise detaljer som veier, stier og hus. Du kan heller ikke ta den med på tur. Et kart kan vise et lite område med mange detaljer, det kan brettes sammen og tas med, og du kan se hele verden på én gang. Til gjengjeld er alle flate verdenskart feil på en eller annen måte.",
        "En god regel er: Jo mindre område kartet viser, desto mindre betyr det at jorda er rund. Et turkart over en fjellside er nesten helt riktig. Et kart over hele verden må alltid ha feil i form, størrelse eller avstand."
      ],
      utfordring: [
        "Den korteste veien mellom to steder på jorda følger en [[storsirkel]], en sirkel som deler jorda i to like store halvdeler. På en globus kan du finne den ved å strekke en tråd stramt mellom to byer. På et Mercator-kart ser den korteste veien ofte ut som en bue. Derfor flyr fly fra Europa til vestkysten av Nord-Amerika ofte over Grønland, selv om det ser ut som en omvei på et flatt kart.",
        "Avstander kan derfor være vanskelige å lese på flate verdenskart. Hvis du vil finne avstanden mellom to byer langt fra hverandre, gir en globus – eller en digital karttjeneste som regner på en rund jord – et bedre svar enn en linjal på et verdenskart."
      ],
      stoppOgTenk: "Når ville du heller brukt en globus enn et kart – og når er kartet best?"
    },

    /* ---------- Del 2: Å lese kart ---------- */
    {
      tittel: "Målestokk",
      lett: [
        "**Målestokken** forteller hvor mye mindre kartet er enn virkeligheten.",
        "1 : 50 000 betyr at 1 cm på kartet er 50 000 cm i virkeligheten. Det er 500 meter.",
        "Et bykart viser et lite område med mange detaljer. Et verdenskart viser mye, men med få detaljer."
      ],
      tekst: [
        "[[Målestokken|målestokk]] forteller hvor mye virkeligheten er forminsket på kartet. På et kart med målestokk **1 : 50 000** tilsvarer 1 centimeter på kartet 50 000 centimeter i virkeligheten. Det er 500 meter. Mange kart har også en målestokklinje som viser hvor langt for eksempel én kilometer er.",
        "Et kart i **stor målestokk**, som 1 : 5 000, viser et lite område med mange detaljer, for eksempel et bykart. Et kart i **liten målestokk**, som 1 : 10 000 000, viser et stort område med få detaljer, for eksempel et kart over hele Europa. Husk: Jo større tallet etter kolon er, desto mindre er målestokken.",
        "Slik regner du: Mål avstanden på kartet i centimeter, og gang med tallet etter kolon. Da får du avstanden i virkeligheten i centimeter. Del på 100 for å få meter, og på 100 000 for å få kilometer. Eksempel: 6 cm på et kart i 1 : 50 000 blir 300 000 cm, altså 3 km."
      ],
      utfordring: [
        "Målestokken bestemmer hva som kan vises. På et kart i 1 : 1 000 kan du se hvert enkelt hus og hver eiendomsgrense. På et kart i 1 : 1 000 000 blir en by bare en prikk. Kartmakerne må derfor **generalisere**: forenkle kystlinjer, slå sammen små hus til et felt og fjerne små veier. Jo mindre målestokk, desto mer må forenkles.",
        "Vær oppmerksom på at målestokken på et verdenskart bare stemmer noen steder. Fordi jorda er rund, blir målestokken forskjellig fra sted til sted på kartet. På et Mercator-kart stemmer målestokken langs ekvator, men lenger nord og sør er alt forstørret."
      ],
      stoppOgTenk: "Hvor langt er 4 cm på et kart med målestokk 1 : 25 000 i virkeligheten?"
    },
    {
      tittel: "Himmelretninger og tegnforklaring",
      lett: [
        "De fire hovedretningene er **nord, sør, øst og vest**. De fleste kart har nord opp.",
        "Et kart bruker **symboler** og farger. Hva de betyr, står i **tegnforklaringen**.",
        "Blått er vann. Grønt er ofte skog."
      ],
      tekst: [
        "De fleste kart har nord opp. De fire hovedretningene er **nord, sør, øst og vest**. Mellom dem ligger nordøst, sørøst, sørvest og nordvest. Et kompass har en nål som peker mot nord, og det har reddet mange turgåere som har gått seg bort i tåke.",
        "Kartet bruker [[symboler|symbol]], farger og linjer for å vise ting. Hva de betyr, står i [[tegnforklaringen|tegnforklaring]]. Blått er som regel vann, grønt er skog, og gult eller hvitt er åpne områder. Veier, jernbane, hus, kirker og hytter har egne symboler. Hvis du er usikker på hva noe betyr, skal du alltid sjekke tegnforklaringen – symbolene kan være forskjellige fra kart til kart.",
        "For å orientere kartet legger du det slik at nord på kartet peker mot nord i terrenget. Da ligger alt på kartet i samme retning som i virkeligheten, og det blir mye lettere å finne ut hvor du er og hvor du skal."
      ],
      utfordring: [
        "Kompassnåla peker ikke mot den geografiske nordpolen, men mot den magnetiske nordpolen, som ligger et annet sted og flytter seg litt hvert år. Forskjellen mellom de to retningene kalles **misvisning**. Misvisningen er forskjellig fra sted til sted, og den er størst nær polene. Gode turkart oppgir misvisningen i kartkanten, slik at du kan justere for den på lange turer.",
        "At nord er opp på kartet, er en vane, ikke en naturlov. Mange middelalderkart hadde øst opp, fordi man tenkte seg at paradiset lå i øst. Ordet «orientere» kommer faktisk av «orient», som betyr øst."
      ]
    },
    {
      tittel: "Høydekurver og topografiske kart",
      lett: [
        "Et **turkart** viser hvordan terrenget ser ut: fjell, daler, vann og myrer.",
        "Brune linjer kalles **høydekurver**. Alle punkter på samme linje ligger like høyt over havet.",
        "Ligger linjene tett, er det bratt. Ligger de langt fra hverandre, er det slakt."
      ],
      tekst: [
        "Et [[topografisk kart]] viser hvordan terrenget ser ut: fjell, daler, elver, vann, skog og myr – og i tillegg veier, hus, grenser og stedsnavn. Turkartene du bruker i friluftslivet, er topografiske kart. I Norge har topografiske kart vanligvis målestokk mellom 1 : 25 000 og 1 : 250 000. Kartverket lager hovedkartserien N50 i målestokk 1 : 50 000.",
        "Kartet er flatt, men terrenget har høyder. Det løses med [[høydekurver|høydekurve]]: brune linjer som binder sammen punkter som ligger like høyt over havet. På mange turkart er det 20 meter mellom hver høydekurve. Ligger kurvene tett, er det bratt. Ligger de langt fra hverandre, er det slakt. Der kurvene danner små ringer inni hverandre, er det en topp.",
        "Mange steder står det også høydetall, for eksempel på fjelltopper og på større vann. Ved å kombinere høydekurver og høydetall kan du lese hvor fjellet er høyest, hvor det er lurt å gå, og hvor du bør holde deg unna."
      ],
      utfordring: [
        "Å lese høydekurver er å se for seg landskapet i tre dimensjoner. En dal ser ut som kurver formet som en V eller U som peker oppover mot fjellet, mens en rygg ser ut som kurver som peker nedover. Elver renner i bunnen av dalene – på tvers av høydekurvene. Erfarne turgåere kan se på kartet om en rute går i jevn stigning eller over bratte stup, før de har gått et eneste skritt.",
        "N50-serien dekker hele Norge med 727 kartblad. Kartene ble lenge laget ved å måle fra flybilder, og i dag ligger de som digitale data som oppdateres jevnlig. Det er disse dataene du ser når du bruker Norgeskart på nett."
      ],
      stoppOgTenk: "Du står på et sted der høydekurvene ligger veldig tett. Hva betyr det – og hva bør du tenke på?"
    },
    {
      tittel: "Kart til ulike formål",
      lett: [
        "Kart lages til forskjellige formål. Et **sjøkart** hjelper båter å komme trygt fram.",
        "Et kart over en by kan vise hvert hus og hver tomt. Det brukes når noen skal bygge.",
        "Det viktigste spørsmålet er: Hva skal kartet brukes til?"
      ],
      tekst: [
        "Et kart er et verktøy, og det må passe til jobben. Det viktigste spørsmålet når noen lager eller bruker et kart, er derfor: **Hva skal kartet brukes til?** Svaret bestemmer målestokken, hva som tas med, og hva som utelates.",
        "**Tekniske kart** i stor målestokk, som 1 : 500 eller 1 : 1 000, viser hvert hus og hver eiendomsgrense. De brukes når nye boligfelt, veier og ledninger skal planlegges. **Økonomiske kart** i målestokk 1 : 5 000 eller 1 : 10 000 viser blant annet dyrket mark, skog og eiendommer, og brukes til planlegging i jordbruket, skogbruket og kommunene.",
        "[[Sjøkart|sjøkart]] viser det som er viktig for dem som ferdes på sjøen: hvor dypt det er, hvor det finnes skjær og grunner, hvor fyrlyktene står, og hvilke leder skipene kan følge. På land viser sjøkartet nesten ingenting. Andre eksempler er flykart for piloter, orienteringskart for o-løpere, værkart, stjernekart og kart i dataspill. Selv kart over steder som ikke finnes, som fantasiland i bøker og filmer, følger mange av de samme reglene."
      ],
      utfordring: [
        "Ulike brukere trenger ulik informasjon om det samme stedet. For en bonde er det viktig hvor jorda er dyrket. For en sjømann er det viktig hvor dypt det er. For en o-løper er det viktig om skogen er lett eller tung å løpe i. Derfor finnes det mange kart over nøyaktig samme område – og alle er like riktige, men til forskjellige formål.",
        "Kart lages i dag ofte av data som er samlet inn én gang og brukes mange ganger. Kartverket, kommunene og andre etater samler informasjon i felles databaser, og så kan man «bestille» kartet man trenger: med eller uten bygninger, med eller uten høydekurver, med eller uten skiløyper. Det er den samme tanken som ligger bak GIS, som du kan lese om på slutten av temaet."
      ]
    },
    {
      tittel: "Tematiske kart",
      lett: [
        "Et **tematisk kart** viser ett tema, for eksempel nedbør, språk eller hvor mange som bor et sted.",
        "Klimakart, befolkningskart og valgkart er tematiske kart.",
        "Fargene forteller noe om temaet. Sjekk alltid tegnforklaringen."
      ],
      tekst: [
        "Et [[tematisk kart]] viser ett bestemt tema, mens resten av kartet er forenklet. Temaet kan være nesten hva som helst: nedbør, temperatur, vegetasjon, bergarter, språk, religion, befolkningstetthet, valgresultater eller hvor mange som har tilgang til rent vann. Kartene får gjerne navn etter temaet, som klimakart, befolkningskart eller geologisk kart.",
        "Tematiske kart bruker farger, mønstre, prikker, piler og symboler i ulike størrelser. På et befolkningskart kan mørke farger vise områder der mange bor tett, og lyse farger områder der få bor. På et kart over handel kan tykke piler vise store varestrømmer. For å forstå kartet må du lese tegnforklaringen nøye.",
        "Et eksempel er **geologiske kart**, som viser hvilke bergarter som finnes i grunnen. De brukes for å finne mineraler og byggematerialer, og for å vite hvor det er fare for ras og skred. Det første moderne geologiske kartet ble laget av engelskmannen William Smith i 1815. I Norge ble Theodor Kjerulf og Tellef Dahl i 1865 ferdige med et geologisk kart over store deler av Sør-Norge."
      ],
      utfordring: [
        "Tematiske kart er sterke, fordi de får store mengder tall til å bli ett bilde. Men nettopp derfor kan de også villede. Valget av farger, grensene mellom fargetrinnene og hvordan områdene deles inn, kan få de samme tallene til å se svært forskjellige ut. Et valgkart der store, tynt befolkede områder er farget i én farge, kan for eksempel få det til å se ut som et parti vant, selv om flest stemmer gikk til et annet.",
        "Når du møter et tematisk kart i nyhetene eller på sosiale medier, kan du stille noen kildekritiske spørsmål: Hvem har laget kartet? Hvor kommer tallene fra, og hvor gamle er de? Viser fargene antall eller andel? Og hva er utelatt?"
      ]
    },

    /* ---------- Del 3: Jordas rutenett og tid ---------- */
    {
      tittel: "Ekvator og breddegrader",
      lett: [
        "**Ekvator** er en tenkt linje rundt midten av jorda. Den deler jorda i en nordlig og en sørlig halvkule.",
        "**Breddegrader** er linjer som går rundt jorda, parallelt med ekvator. Ekvator er 0 grader. Nordpolen er 90 grader nord.",
        "Norge ligger mellom omtrent 58 og 71 grader nord."
      ],
      tekst: [
        "For å kunne si nøyaktig hvor et sted ligger, har vi delt jorda inn i et rutenett av tenkte linjer. Den viktigste linjen er [[ekvator]], som går rundt jorda midt mellom nordpolen og sørpolen. Den er omtrent 40 000 kilometer lang og deler jorda i den nordlige og den sørlige halvkulen.",
        "Parallelt med ekvator går [[breddegradene|breddegrad]]. De forteller hvor langt nord eller sør et sted ligger. Ekvator er 0 grader, og polene er 90 grader nord og 90 grader sør. Avstanden mellom to breddegrader er omtrent 111 kilometer. Lindesnes ligger på omtrent 58 grader nord, og Nordkapp på omtrent 71 grader nord. Norge strekker seg altså over 13 breddegrader – rundt 1 450 kilometer i luftlinje fra sør til nord.",
        "Noen breddegrader har egne navn. [[Polarsirklene|polarsirkel]] ligger på omtrent 66,5 grader nord og sør. Nord for den nordlige polarsirkelen er det midnattssol om sommeren og mørketid om vinteren. I Norge krysser polarsirkelen Saltfjellet i Nordland. [[Vendesirklene|vendesirkel]] ligger på omtrent 23,5 grader nord og sør. Mellom dem ligger tropene, der sola står rett over hodet minst én dag i året."
      ],
      utfordring: [
        "Breddegraden er egentlig en vinkel. Tenk deg en linje fra jordas sentrum ut til stedet du står, og en annen linje fra sentrum ut til ekvator rett sør for deg. Vinkelen mellom dem er breddegraden. For å angi stedet mer nøyaktig deles hver grad i 60 minutter og hvert minutt i 60 sekunder. I GPS og digitale kart brukes ofte desimaltall i stedet, for eksempel 59,91 grader nord for Oslo sentrum.",
        "Breddegraden sier mye om klimaet. Jo lenger fra ekvator, desto lavere står sola på himmelen, og desto mindre varme gir den. Polarsirklene og vendesirklene er ikke tilfeldige: Jordaksen heller omtrent 23,5 grader. Derfor ligger vendesirklene på 23,5 grader, og polarsirklene på 90 − 23,5 = 66,5 grader. Norge har likevel et mildere klima enn breddegraden skulle tilsi, takket være varmt vann fra Golfstrømmen.",
        "En **nautisk mil**, som brukes til sjøs og i lufta, var opprinnelig lengden av ett bueminutt langs en meridian. I dag er den satt til nøyaktig 1 852 meter. Derfor er det lett for navigatører å regne med kartet: Én breddegrad er 60 nautiske mil."
      ],
      stoppOgTenk: "Hvorfor tror du det er varmere ved ekvator enn ved polene?"
    },
    {
      tittel: "Meridianer og lengdegrader",
      lett: [
        "**Meridianer** er linjer som går fra nordpolen til sørpolen.",
        "**Nullmeridianen** går gjennom **Greenwich** i London. Den er 0 grader.",
        "**Lengdegrader** forteller hvor langt øst eller vest et sted ligger. De går til 180 grader øst og 180 grader vest."
      ],
      tekst: [
        "En [[meridian]] er en tenkt linje som går fra nordpolen til sørpolen, på tvers av ekvator. Ordet kommer fra latin og betyr «middag»: Alle steder på samme meridian har middag – når sola står høyest – på samme tidspunkt.",
        "[[Lengdegradene|lengdegrad]] forteller hvor langt øst eller vest et sted ligger. Utgangspunktet er [[nullmeridianen|nullmeridian]], som går gjennom observatoriet i Greenwich i London. Derfra teller man 180 grader østover og 180 grader vestover. Oslo ligger på omtrent 11 grader øst, New York på omtrent 74 grader vest og Tokyo på omtrent 140 grader øst.",
        "Lengdegradene er ikke parallelle slik breddegradene er. De møtes i polene. Ved ekvator er det rundt 111 kilometer mellom to lengdegrader, men jo lenger nord eller sør du kommer, desto nærmere hverandre ligger de. I Oslo er avstanden bare litt over 55 kilometer, og ved polene blir den null."
      ],
      utfordring: [
        "Det finnes ingen naturlig nullmeridian, slik ekvator har en naturlig plass midt mellom polene. Lenge brukte mange land sin egen: Frankrike regnet fra Paris, og andre land fra sine hovedsteder eller observatorier. Det skapte forvirring for sjøfolk og jernbaner. I 1884 møttes representanter for rundt 25 land på Meridiankonferansen i Washington, og der ble det bestemt at meridianen gjennom Greenwich skulle være nullmeridian for hele verden. Norge og Sverige, som da var i union, var med. Frankrike stemte ikke for, og brukte Paris-meridianen på sine kart i mange år etterpå.",
        "Greenwich ble valgt blant annet fordi de fleste sjøkart i verden allerede regnet fra Greenwich. Storbritannia var verdens største sjømakt, og britiske sjøkart ble brukt av skip fra mange land. Valget av nullmeridian forteller altså også noe om hvem som hadde makt i verden på 1800-tallet.",
        "Lengdegraden var lenge mye vanskeligere å finne enn breddegraden. Breddegraden kan man finne ved å måle hvor høyt sola eller Polarstjerna står. For å finne lengdegraden må man vite nøyaktig hva klokka er hjemme og der man er. Først da det ble laget nøyaktige klokker som tålte sjøgang, på 1700-tallet, kunne skip finne lengdegraden sikkert."
      ]
    },
    {
      tittel: "Koordinater og GPS",
      lett: [
        "Breddegrad og lengdegrad sammen kalles **koordinater**. De viser nøyaktig hvor et sted ligger.",
        "Oslo ligger på omtrent **60° N og 11° Ø**.",
        "**GPS**-en i mobilen bruker signaler fra satellitter til å finne koordinatene dine."
      ],
      tekst: [
        "Sammen gir breddegrad og lengdegrad et steds [[koordinater]]. Man skriver vanligvis breddegraden først og lengdegraden etterpå. Oslo ligger for eksempel på omtrent 60 grader nord og 11 grader øst, skrevet **60° N, 11° Ø**. På engelsk brukes E (east) for øst og W (west) for vest.",
        "Koordinater gjør det mulig å beskrive ethvert sted på jorda med bare to tall – også steder uten adresse, som en fjelltopp, et skjær i havet eller et sted midt i ørkenen. Derfor spør redningstjenesten etter koordinater når noen trenger hjelp på fjellet eller på sjøen.",
        "GPS-en i mobilen tar imot signaler fra [[satellitter|satellitt]] som går i bane rundt jorda. Ved å måle hvor lang tid signalene fra flere satellitter bruker, regner mobilen ut koordinatene dine – ofte med bare noen få meters nøyaktighet. Det amerikanske GPS-systemet var ferdig utbygd med 24 satellitter i 1994. I dag finnes det også et europeisk system (Galileo), et russisk og et kinesisk."
      ],
      utfordring: [
        "Koordinater kan skrives på flere måter. I grader, minutter og sekunder blir Oslo sentrum omtrent 59° 54′ N, 10° 45′ Ø. Som desimalgrader blir det samme stedet omtrent 59,91, 10,75. Mange digitale kart bruker desimalgrader, og da skriver man ofte sørlig bredde og vestlig lengde som negative tall. Rio de Janeiro ligger for eksempel på omtrent −22,9, −43,2.",
        "Med koordinater kan man også regne. Et sted på 70 grader nord ligger omtrent 10 × 111 = 1 110 kilometer nord for et sted på 60 grader nord, hvis begge ligger på samme lengdegrad. Avstander øst–vest er vanskeligere, fordi lengdegradene ligger tettere jo lenger nord man kommer.",
        "GPS ble først laget for det amerikanske forsvaret, og først i 2000 fikk vanlige brukere full nøyaktighet. I dag er satellittnavigasjon en usynlig del av hverdagen: Den brukes i fly, skip, biler, landbruksmaskiner og mobiler, og til å holde nøyaktig tid i strømnett og banksystemer. Det gjør samfunnet sårbart når signalene blir forstyrret – noe som har skjedd mange ganger i Finnmark de siste årene."
      ],
      stoppOgTenk: "Finn koordinatene til skolen din. Ligger den nord eller sør for Oslo? Øst eller vest?"
    },
    {
      tittel: "Tidssoner",
      lett: [
        "Jorda snurrer rundt én gang i døgnet. Derfor er det dag på den ene siden og natt på den andre.",
        "Jorda er delt inn i **24 tidssoner**. Når klokka er 12 i Norge, er den 6 om morgenen i New York.",
        "Reiser du østover, blir klokka mer. Reiser du vestover, blir den mindre."
      ],
      tekst: [
        "Jorda roterer én gang rundt sin egen akse på et døgn. Derfor er det dag på den siden som vender mot sola, og natt på den andre. Når sola står høyest på himmelen i Norge, er det midt på natta i New Zealand. Hvis alle steder brukte samme klokkeslett, ville klokka vise 12 midt på natta mange steder.",
        "Løsningen er [[tidssoner|tidssone]]. Jorda er delt inn i 24 tidssoner, én for hver time i døgnet. Fordi en hel runde er 360 grader, blir hver sone omtrent 360 : 24 = 15 lengdegrader bred. Utgangspunktet er Greenwich, og tiden der kalles i dag **UTC**. For hver sone du går østover, blir klokka én time mer. For hver sone du går vestover, blir den én time mindre.",
        "Norge bruker samme tid som det meste av Sentral-Europa, UTC+1. Det betyr at klokka i Norge er én time foran klokka i London. Tidssonegrensene følger ikke lengdegradene helt rett, men bøyer seg rundt landegrenser, slik at et land eller en region kan ha samme tid. Kina har for eksempel bare én tidssone for hele landet, selv om det strekker seg over mer enn 60 lengdegrader. Russland har elleve."
      ],
      utfordring: [
        "Før 1800-tallet brukte hvert sted sin egen **lokaltid**: Klokka var 12 når sola stod høyest akkurat der. Fordi jorda roterer 15 grader i timen, eller én grad på fire minutter, var klokka i Bergen omtrent 22 minutter bak klokka i Oslo. Det fungerte greit så lenge folk reiste med hest og seilskip. Men med jernbanen og telegrafen ble det kaos: Hvordan lager man en togtabell når hver stasjon har sin egen tid?",
        "Mange land innførte derfor en felles «jernbanetid». I 1879 ble det foreslått å dele hele jorda inn i 24 soner på 15 grader, og etter Meridiankonferansen i 1884 fikk forslaget gradvis tilslutning. Japan var først ute i 1888, og Norge innførte sonetid i 1895. Fordi Norge er så langt fra vest til øst, ligger lokaltiden på det vestligste punktet 42 minutter bak den offisielle tiden, mens det østligste punktet ligger 65 minutter foran. Vardø ligger faktisk lenger øst enn både St. Petersburg og Kyiv.",
        "Noen land har tidssoner som avviker med en halvtime eller et kvarter. India bruker UTC+5:30, og Nepal UTC+5:45. Valg av tidssone er en politisk beslutning, ikke en naturlov. Spania ligger for eksempel omtrent på samme lengdegrad som Storbritannia, men bruker samme tid som Norge og Tyskland – et valg som ble tatt i 1940."
      ],
      stoppOgTenk: "Klokka er 14.00 i Norge (UTC+1). Hva er klokka i London (UTC+0) og i Tokyo (UTC+9)?"
    },
    {
      tittel: "Datogrensen og sommertid",
      lett: [
        "Midt i Stillehavet går **datogrensen**. Der skifter datoen.",
        "Reiser du vestover over datogrensen, hopper du over en dag. Reiser du østover, får du samme dato to ganger.",
        "Om sommeren stiller vi klokka én time fram. Det kalles **sommertid**."
      ],
      tekst: [
        "Hvis du reiser østover jorda rundt, stiller du klokka én time fram i hver tidssone. Når du kommer hjem, har du stilt den 24 timer fram – en hel dag for mye. For at kalenderen skal stemme, trengs en linje der datoen skifter. Den kalles [[datogrensen|datogrense]] og går i hovedsak langs 180 grader lengde, midt i Stillehavet, på motsatt side av jorda fra Greenwich.",
        "Krysser du datogrensen vestover, for eksempel fra USA til Japan, hopper du fram én dag. Krysser du den østover, får du samme dato to ganger. Datogrensen er ikke helt rett: Den svinger rundt øygrupper, slik at et land ikke skal ha to forskjellige datoer samtidig. Noen øyer i Kiribati ligger derfor på UTC+14 og er blant de første stedene i verden som går inn i et nytt år.",
        "I Norge, som i resten av Europa, stiller vi klokka én time fram siste søndag i mars og én time tilbake siste søndag i oktober. Om sommeren bruker vi altså [[sommertid]], UTC+2. Tanken er at vi får mer dagslys om kvelden, når folk er våkne. Mange land utenfor Europa bruker ikke sommertid, og i EU har det vært diskutert om ordningen skal avskaffes."
      ],
      utfordring: [
        "Datogrensen er bestemt av mennesker, og land kan flytte seg i forhold til den. Samoa i Stillehavet lå lenge øst for datogrensen, nær USA i tid. Etter hvert handlet landet mest med Australia og New Zealand, og da var det upraktisk å ligge nesten et helt døgn bak dem. I desember 2011 hoppet Samoa derfor over 30. desember og gikk rett fra 29. til 31. desember.",
        "Jordomseilere har fått kjenne datogrensen på kroppen. I romanen «Jorden rundt på 80 dager» av Jules Verne (1872) tror hovedpersonen at han har tapt veddemålet, fordi han har talt én dag for mye. Han har reist østover og «vunnet» en dag uten å merke det.",
        "Debatten om sommertid viser at tid også er politikk. Tilhengerne peker på lyse sommerkvelder. Motstanderne mener at det er uheldig for søvnen å endre klokka to ganger i året. Fordi nabolandene helst bør ha samme tid for at handel og reiser skal fungere, har det vist seg vanskelig å endre ordningen."
      ]
    },

    /* ---------- Del 4: Verden og naturlige grenser ---------- */
    {
      tittel: "Verdensdeler og verdenshav",
      lett: [
        "Jorda har sju **verdensdeler**: Europa, Asia, Afrika, Nord-Amerika, Sør-Amerika, Oseania og Antarktis.",
        "Det er fem **verdenshav**: Stillehavet, Atlanterhavet, Indiahavet, Sørishavet og Nordishavet.",
        "Det finnes omtrent 195 land i verden."
      ],
      tekst: [
        "Omtrent 71 prosent av jordoverflaten er dekket av hav. Havet deles inn i fem **verdenshav**: Stillehavet, som er størst, Atlanterhavet, Indiahavet, Sørishavet rundt Antarktis og Nordishavet rundt nordpolen. Stillehavet alene er større enn alle landområdene på jorda til sammen.",
        "Landområdene deles ofte inn i sju [[verdensdeler|verdensdel]]: Europa, Asia, Afrika, Nord-Amerika, Sør-Amerika, Oseania og Antarktis. En verdensdel er avgrenset dels av naturen, som hav og fjellkjeder, og dels av kultur og historie. Et [[kontinent]] er en stor, sammenhengende landmasse. Europa og Asia henger sammen og blir derfor ofte regnet som ett kontinent, Eurasia. Hvor mange verdensdeler og kontinenter det finnes, kommer altså an på hvordan man teller.",
        "Jorda har store høydeforskjeller. Det høyeste fjellet, Mount Everest i Himalaya, er 8 849 meter over havet. Det dypeste punktet, i Marianergropen i Stillehavet, ligger nesten 11 000 meter under havoverflaten. Hvis Everest ble satt ned der, ville toppen fortsatt ligge rundt to kilometer under vann. I verden finnes det i dag rundt 195 selvstendige land."
      ],
      utfordring: [
        "Grensen mellom Europa og Asia er et godt eksempel på at verdensdeler er noe mennesker har bestemt. Det går ikke noe hav mellom dem. I dag regner de fleste med at grensen følger Uralfjellene, Uralelva, Kaspihavet og Kaukasus, men gjennom historien har den vært trukket på mange forskjellige måter. Derfor finnes det ulike svar på om Elbrus i Kaukasus (5 642 meter) eller Mont Blanc i Alpene er Europas høyeste fjell.",
        "Fjellklatrere snakker om «de sju toppene»: det høyeste fjellet i hver av de sju verdensdelene. Listen viser hvor ulike verdensdelene er, fra Mount Everest i Asia på 8 849 meter til Mount Kosciuszko i Australia på 2 228 meter. Hvilke fjell som er med, kommer an på hvordan man trekker grensene. Noen bruker Mont Blanc i stedet for Elbrus for Europa, og Puncak Jaya på Ny-Guinea i stedet for Kosciuszko for Oseania.",
        "Heller ikke antallet land er helt fast. FN har 193 medlemsland, men noen områder styrer seg selv uten at alle andre land anerkjenner dem som stater. Hvor mange land du får, kommer derfor an på hvem du spør."
      ],
      stoppOgTenk: "Hvorfor tror du det finnes flere svar på hvor mange verdensdeler det er?"
    },
    {
      tittel: "Hva er en naturlig grense?",
      lett: [
        "En **grense** skiller to land eller områder fra hverandre.",
        "En **naturlig grense** følger naturen, for eksempel et fjell, en elv eller et hav.",
        "Før var det vanskelig å komme over høye fjell og brede elver. Derfor ble de ofte grenser."
      ],
      tekst: [
        "En grense skiller to land, regioner eller verdensdeler fra hverandre. Noen grenser er trukket med linjal på et kart. Andre følger landskapet: en fjellkjede, en elv, en innsjø eller et smalt hav. Slike grenser kaller vi [[naturlige grenser|naturlig grense]].",
        "Før moderne veier, tunneler og fly var høye fjell, brede elver og hav vanskelige å komme over. Det var lettere å forsvare seg mot fiender som måtte over et fjellpass eller en elv. Folk på hver side hadde mindre kontakt med hverandre, og derfor utviklet de ofte ulike språk, skikker og stater. Slik var naturen med på å tegne grensene i Europa.",
        "Når du ser på et kart over Europa med høyder og hav, ser du at mange land har grenser som følger naturen. Spania og Portugal er skilt fra Frankrike av Pyreneene. Italia er skilt fra landene i nord av Alpene. Storbritannia er skilt fra fastlandet av Den engelske kanal. I de neste avsnittene skal vi se nærmere på fjell, elver, stred og skog som grenser."
      ],
      utfordring: [
        "Ideen om naturlige grenser har også vært brukt politisk. Under den franske revolusjonen hevdet revolusjonslederen Georges Danton i 1793 at Frankrikes grenser var bestemt av naturen: Rhinen, Atlanterhavet, Pyreneene og Alpene. Det ble brukt som begrunnelse for å legge under seg områder helt bort til Rhinen. Når noen sier at en grense er «naturlig», kan det altså være en måte å rettferdiggjøre at de vil ha mer land på.",
        "Geografer er opptatt av at naturen både kan skille og samle. Et fjell kan holde folk fra hverandre, men en elv kan like gjerne være en ferdselsåre som binder folk sammen. Mange elvedaler har samme språk og kultur på begge sider. Spørsmålet er derfor ikke bare hvor grensen går, men hvordan folk har levd på hver side av den."
      ]
    },
    {
      tittel: "Fjellkjeder som grenser",
      lett: [
        "Høye **fjellkjeder** er de sterkeste naturlige grensene. De er vanskelige å komme over.",
        "**Pyreneene** skiller Spania og Frankrike. **Alpene** skiller Italia fra landene i nord.",
        "**Uralfjellene** og **Kaukasus** er en del av grensen mellom Europa og Asia.",
        "**Appenninene** går på langs av Italia. De er ikke en grense mellom land."
      ],
      tekst: [
        "Fjellkjeder er de mektigste naturlige grensene vi har. De kan skille land, nord fra sør og verdensdeler fra hverandre. **Uralfjellene** strekker seg rundt 2 500 kilometer fra nord til sør og regnes som en del av grensen mellom Europa og Asia. Fjellene er ikke spesielt høye, og de skiller ikke to land – nesten hele fjellkjeden ligger i Russland. **Kaukasus**, mellom Svartehavet og Kaspihavet, er langt høyere. Her går grensen mellom Russland på den ene siden og Georgia og Aserbajdsjan på den andre, og det høyeste fjellet, Elbrus, er 5 642 meter.",
        "**Alpene** går i en stor bue gjennom åtte land, fra Frankrike i vest til Østerrike og Slovenia i øst. Det høyeste fjellet er Mont Blanc på rundt 4 800 meter. Alpene skiller Italia fra Frankrike, Sveits, Østerrike og Slovenia. Fordi fjellene var så vanskelige å krysse, ble de få fjellovergangene – passene – svært viktige. Både hærføreren Hannibal fra Kartago i 218 før vår tidsregning og Napoleon i 1800 ble berømte for å ha krysset Alpene med en hel hær.",
        "**Pyreneene** strekker seg over 400 kilometer fra Biscayabukta til Middelhavet og danner grensen mellom Spania og Frankrike. Grensen har ligget nesten på samme sted siden 1659. Midt i fjellene ligger den lille staten Andorra. **Appenninene** er et motsatt eksempel: Fjellkjeden går på langs av hele Italia og deler landet i en østside og en vestside – men den er ikke en grense mellom land."
      ],
      utfordring: [
        "Selv høye fjell skiller ikke folk helt. I Pyreneene bor baskere og katalanere på begge sider av grensen, med samme språk og kultur. Grensen fra 1659 delte altså folk som hørte sammen. I Alpene er det omvendt: Sveits ligger midt i fjellene og har fire offisielle språk, fordi folk i forskjellige daler hadde kontakt med ulike naboland.",
        "Kaukasus kalles noen ganger «språkenes fjell». I de trange dalene, der det var vanskelig å reise, har det utviklet seg mange titalls forskjellige språk på et lite område. Det viser hvordan fjell kan isolere folk fra hverandre. Samtidig har området vært preget av mange konflikter, blant annet fordi grensene ikke alltid følger hvor de ulike folkegruppene bor.",
        "I dag er fjellkjeder mindre effektive grenser enn før. Lange tunneler går gjennom Alpene, og Gotthard-tunnelen i Sveits, som åpnet i 2016, er verdens lengste jernbanetunnel med sine 57 kilometer. Fly krysser fjellene på minutter. Men fjellene preger fortsatt været, bosettingen og transporten i landene rundt dem."
      ],
      stoppOgTenk: "Hvorfor er fjellkjeder ofte sterkere grenser enn elver?"
    },
    {
      tittel: "Elver som grenser",
      lett: [
        "Elver kan også være grenser. Men de er lettere å komme over enn fjell.",
        "**Rhinen** er grensen mellom Tyskland og Frankrike et stykke.",
        "**Donau** er Europas nest lengste elv. Den renner gjennom eller langs ti land."
      ],
      tekst: [
        "Elver er også gode naturlige grenser, men de er ikke like kraftige som fjell. Allerede tidlig lærte folk å krysse dem med båter, ferjer og bruer. Likevel er elver lette å se og vanskelige å flytte, og derfor følger mange grenser elver. I Romerriket var Rhinen og Donau i lange perioder rikets grense mot nord.",
        "**Rhinen** er rundt 1 200 kilometer lang. Den starter i de sveitsiske Alpene, renner gjennom Bodensjøen og danner grense mellom Sveits og Tyskland og deretter mellom Frankrike og Tyskland, før den renner gjennom Nederland og ut i Nordsjøen. Frankrike og Tyskland kriget i flere hundre år om områdene langs Rhinen, blant annet om Alsace.",
        "**Donau** er Europas nest lengste elv, etter Volga, og rundt 2 850 kilometer lang. Den starter i Schwarzwald i Tyskland og renner ut i Svartehavet. På veien renner den gjennom eller langs ti land og gjennom fire hovedsteder: Wien, Bratislava, Budapest og Beograd. Store deler av grensen mellom Romania og Bulgaria følger Donau, og i juvet Jernporten danner elva grensen mellom Serbia og Romania."
      ],
      utfordring: [
        "Elver er ofte bedre til å samle enn til å skille. Elvedaler har god jord, og elva har vært en vei for handel og transport i tusenvis av år. Byer ble bygd på begge sider, og bruene ble viktige knutepunkter. Budapest var faktisk flere byer på hver sin side av Donau – blant annet Buda og Pest – som ble slått sammen i 1873.",
        "En elvegrense kan også skape problemer, fordi elver flytter seg. Ved flom kan elva grave seg et nytt løp, og da kan et stykke land plutselig ligge på «feil» side. Land som deler en elv, må derfor avtale om grensen skal følge midten av elva, den dypeste renna eller den ene bredden. Når elva brukes til skipsfart, kraftverk eller fiske, må landene også samarbeide om hvordan vannet skal brukes."
      ]
    },
    {
      tittel: "Stred og hav som grenser",
      lett: [
        "Et **stred** er et smalt stykke hav mellom to landområder.",
        "**Bosporus** skiller Europa og Asia. Byen Istanbul ligger på begge sider.",
        "**Gibraltarstredet** skiller Europa og Afrika. **Den engelske kanal** skiller Storbritannia fra resten av Europa."
      ],
      tekst: [
        "Et [[stred]] er et smalt stykke hav mellom to større landområder. Stred kan skille land og verdensdeler fra hverandre, men de er også viktige ferdselsårer for skip. Den som kontrollerer et stred, kan bestemme hvem som får seile gjennom – og derfor har stred vært viktige i mange kriger.",
        "**Bosporus** er rundt 30 kilometer langt og på det smaleste bare rundt 700 meter bredt. Det forbinder Svartehavet med Marmarahavet og regnes som grensen mellom Europa og Asia. Storbyen Istanbul ligger på begge sider, og bruer og tunneler binder de to verdensdelene sammen. **Gibraltarstredet** forbinder Middelhavet med Atlanterhavet og er bare rundt 14 kilometer bredt på det smaleste. På den ene siden ligger Spania i Europa, på den andre Marokko i Afrika.",
        "**Den engelske kanal** skiller Storbritannia fra Frankrike og resten av fastlandet. På det smaleste, ved Dover, er den rundt 33 kilometer bred. Kanalen har beskyttet Storbritannia mot invasjoner i lang tid: Både Napoleon og Hitler planla å sende hærer over den, men ingen av dem gjennomførte det. Siden 1994 har Kanaltunnelen gått under havbunnen mellom England og Frankrike."
      ],
      utfordring: [
        "Stred har ofte stor strategisk betydning. Tyrkia kontrollerer både Bosporus og Dardanellene, og dermed den eneste sjøveien mellom Svartehavet og Middelhavet. Skip fra Russland, Ukraina og flere andre land må gjennom her. Ved Gibraltar har Storbritannia hatt en liten bit land på sørspissen av Spania siden 1713, mens Spania har to byer på nordkysten av Afrika, Ceuta og Melilla.",
        "Det smale Gibraltarstredet viser hvor nær Europa og Afrika ligger. I 711 krysset muslimske hærer stredet og erobret store deler av Den iberiske halvøya. Navnet Gibraltar kommer fra arabisk «Jabal Tariq», «Tariqs fjell», etter hærføreren som ledet dem. I dag prøver mange migranter å krysse fra Afrika til Europa i det samme området.",
        "Havet har både skilt og samlet folk. For vikingene var havet en vei, ikke en grense. Og i 1944 gikk de allierte i land i Normandie fra den andre siden av Den engelske kanal – den samme kanalen som hadde stoppet Hitlers invasjonsplaner fire år tidligere. Om havet er en grense eller en vei, kommer an på teknologien og på hvem som har makt på havet."
      ]
    },
    {
      tittel: "Ardennene – en grense som ikke holdt",
      lett: [
        "**Ardennene** er et område med skog og lave fjell i Belgia, Luxembourg og Frankrike.",
        "Mange trodde at en stor hær ikke kunne komme gjennom skogen.",
        "Men i 1940 kom tyske stridsvogner gjennom Ardennene. Det overrasket Frankrike."
      ],
      tekst: [
        "Ikke bare fjell, elver og hav kan være grenser. Også store skoger og myrer har vært vanskelige å komme gjennom. **Ardennene** er et område med tett skog, dype daler og lave fjell i Belgia, Luxembourg og Frankrike. Det høyeste punktet er under 700 meter, men terrenget er kupert og har få store veier. Grensene mellom Belgia, Luxembourg og Frankrike går gjennom området.",
        "Før andre verdenskrig bygde Frankrike en lang rekke festningsverk mot Tyskland, Maginotlinjen. Men forsvaret var svakt ved Ardennene, fordi franske generaler mente at skogen var for tett til at en stor hær med stridsvogner kunne ta seg fram. I mai 1940 sendte Tyskland nettopp stridsvogner gjennom Ardennene. De kom ut bak de franske forsvarslinjene, og etter bare seks uker hadde Frankrike tapt.",
        "Ardennene viser at en naturlig grense bare er så sterk som teknologien tillater. Det som var et hinder for folk til fots og med hest, var ikke lenger et hinder for motoriserte hærer. I desember 1944 angrep Tyskland igjen gjennom Ardennene, i det som kalles Ardenneroffensiven. Denne gangen ble angrepet slått tilbake."
      ],
      utfordring: [
        "Historien om Ardennene handler like mye om hvordan mennesker tenker, som om hvordan landskapet ser ut. Franskmennene stolte på at naturen ville beskytte dem, og forberedte seg ikke på det uventede. Militærhistorikere bruker eksemplet for å vise hvor farlig det er å tro at noe er umulig fordi det har vært umulig før.",
        "Også i Norden har skog vært grenser. Store, øde skogområder, som Finnskogen på grensen mellom Norge og Sverige, var lenge tynt befolket. Der fant finske innvandrere på 1600-tallet plass til å rydde gårder, og området fikk navn etter dem. Grensen gikk gjennom skogen, men folk på begge sider hadde mye kontakt med hverandre."
      ]
    },
    {
      tittel: "Norges grenser",
      lett: [
        "Norge grenser til **Sverige, Finland og Russland**. Resten av Norge er omgitt av hav.",
        "Grensen mot Sverige går stort sett langs fjellene. Den ble bestemt i **1751**.",
        "Mot Finland og Russland følger grensen flere steder elver."
      ],
      tekst: [
        "Norge har landgrense mot tre land: Sverige, Finland og Russland. Resten av landet grenser mot havet – Skagerrak, Nordsjøen, Norskehavet og Barentshavet. Den lange kysten har gjort havet til både en grense og en vei for Norge gjennom hele historien.",
        "Grensen mellom Norge og Sverige er over 1 600 kilometer lang og ble i hovedsak fastsatt i en avtale i 1751. Store deler av den følger [[vannskillet|vannskille]] i fjellene: linjen der vannet på den ene siden renner mot Norge, og på den andre siden mot Sverige. Grensen er merket med grenserøyser og merker i terrenget.",
        "Lenger nord følger grensen flere steder elver. Tanaelva danner en lang del av grensen mellom Norge og Finland, og Pasvikelva og Jakobselva danner deler av grensen mellom Norge og Russland, som ble fastsatt i 1826. Kartverket, som har ansvaret for kartene over Norge, ble opprettet i 1773 som Norges Grændsers Opmaaling – nettopp for å kartlegge grensene."
      ],
      utfordring: [
        "Grensen fra 1751 delte områder der samene hadde flyttet med reinflokkene sine i generasjoner, lenge før det fantes faste statsgrenser. Derfor fikk grenseavtalen et tillegg, Lappekodisillen, som sa at samene fortsatt skulle få krysse grensen med reinen sin. Avtalen kalles noen ganger samenes Magna Carta, og den viser at en strek på kartet kan få store følger for folk som lever på stedet.",
        "Før grensen ble trukket, reiste offiseren Peter Schnitler rundt i grenseområdene på 1740-tallet og intervjuet samer om hvor de bodde og flyttet. Protokollene hans er i dag en viktig kilde til samisk historie. Det viser at grensekart ikke bare handler om fjell og elver, men om hvem som brukte landet.",
        "Norge har også grenser til havs. I 1965 ble Norge og Storbritannia enige om en delelinje midt mellom landene i Nordsjøen. Da det senere ble funnet olje, viste det seg at Ekofisk-feltet lå på norsk side. I Barentshavet ble Norge og Russland først enige om delelinjen i 2010, etter rundt 40 års forhandlinger."
      ],
      stoppOgTenk: "Hvorfor tror du vannskillet ble valgt som grense i fjellene mellom Norge og Sverige?"
    },
    {
      tittel: "Kart og makt",
      lett: [
        "Kart er ikke nøytrale. Kartmakeren velger hva som skal være i midten, og hva som skal være med.",
        "De fleste kart vi bruker i Norge, har Europa i midten.",
        "Europeiske land delte Afrika mellom seg med linjal på et kart. Grensene fulgte ikke hvor folk bodde."
      ],
      tekst: [
        "Kart er ikke nøytrale. De fleste verdenskart vi bruker i Norge, har Europa i midten og nord opp. Men det finnes ingen naturlig grunn til at nord skal være opp – i Australia selges det kart der sør er opp. Kart laget i Kina har ofte Asia i midten.",
        "Kart har også blitt brukt som et maktmiddel. Da europeiske land delte Afrika mellom seg på 1880-tallet, tegnet de mange av grensene med linjal på kartet. Grensene fulgte verken naturlige grenser eller hvor folkene bodde. Noen folk ble delt mellom flere kolonier, mens folk som var fiender, havnet i samme koloni. Mange av disse grensene er fortsatt landegrenser i dag.",
        "Stedsnavn på kart kan også være politiske. I Norge ble samiske og kvenske stedsnavn lenge utelatt fra offisielle kart, som en del av fornorskingen. I dag har samiske og kvenske navn fått plass på skilt og kart. Andre steder i verden krangler land om hva hav, øyer og byer skal hete på kartet."
      ],
      utfordring: [
        "Når land er uenige om en grense, viser kartene deres ofte forskjellige ting. På kart laget i ett land kan et omstridt område være tegnet som en del av landet, mens nabolandets kart viser det motsatte. Store karttjenester på nett har til og med vist grensene forskjellig avhengig av hvilket land brukeren befinner seg i. Et kart kan derfor være et våpen i en konflikt – og en kilde du må vurdere kritisk.",
        "Hva som står i midten og øverst på kartet, påvirker også hva vi oppfatter som viktig. Et kart med Stillehavet i midten, som er vanlig i Øst-Asia og Australia, legger Europa og Afrika ute på kanten. Et kart sett ovenfra nordpolen viser at Norge, Russland, USA og Canada er naboer rundt Nordishavet. Ingen av disse kartene er mer riktige enn de andre – de forteller bare ulike historier."
      ],
      stoppOgTenk: "Hvem bør bestemme hva et sted skal hete på kartet?"
    },
    {
      tittel: "Fra flyfoto til mobilkart",
      lett: [
        "Før ble kart tegnet for hånd etter målinger i terrenget. I dag lages kart av **flyfoto** og **satellittbilder**.",
        "På mobilen kan du zoome fra hele jorda til ett enkelt hus.",
        "Det er fortsatt lurt å kunne lese et vanlig kart og bruke kompass."
      ],
      tekst: [
        "I flere hundre år ble kart laget ved at landmålere målte vinkler og avstander i terrenget og tegnet kartet for hånd. Under første verdenskrig ble flyfotografering tatt i bruk for å kartlegge skyttergravene, og senere ble flybilder den vanligste måten å lage kart på. I 1946 ble det første fotografiet av jorda tatt fra verdensrommet, fra en rakett. I dag lages og oppdateres kart med satellittbilder, flyfoto og laserskanning.",
        "De fleste bruker i dag digitale kart, som karttjenester på mobilen. De kan zoome fra hele jorda til ett enkelt hus, og vise trafikk, kollektivtransport og satellittbilder. Geografer bruker [[GIS]] – geografiske informasjonssystemer – til å legge mange lag med informasjon oppå hverandre, for eksempel for å planlegge nye veier eller finne områder som kan rammes av flom.",
        "Digitale kart er nyttige, men gir også nye spørsmål. Kartselskapene vet hvor vi er og hvor vi skal. Mange som bare følger mobilen, blir dårligere til å orientere seg selv. Derfor er det fortsatt lurt å kunne lese et vanlig kart og bruke kompass – særlig på tur i fjellet, der mobilen kan miste dekning eller gå tom for strøm."
      ],
      utfordring: [
        "Digitale kart er ikke bare kart vi ser på – de lages også av oss. Når mange mobiler beveger seg sakte langs samme vei, kan karttjenesten vise at det er kø. Det er nyttig, men det betyr også at selskapene bak tjenestene vet mye om hvor vi beveger oss. Du kan selv bestemme i innstillingene på mobilen hvilke apper som får vite hvor du er.",
        "Det finnes også åpne alternativer. OpenStreetMap er et verdenskart som lages av frivillige, omtrent som Wikipedia. Kartverket gjør de fleste av kartene sine fritt tilgjengelige for alle, blant annet gjennom Norgeskart. Hvem som eier kartdataene, er et viktig spørsmål, fordi kartene brukes til alt fra navigasjon og beredskap til planlegging av byer.",
        "Selv med satellitter er ikke alt kartlagt. Store deler av havbunnen er fortsatt dårlig kartlagt, og mange av verdens fattigste områder mangler gode kart over veier og hus. Det kan gjøre det vanskelig for hjelpearbeidere å finne fram når en katastrofe rammer. Frivillige over hele verden hjelper derfor til med å tegne kart fra satellittbilder."
      ]
    }
  ],

  tidslinje: [
    { dato: "ca. 240 fvt.", tekst: "Den greske forskeren Eratosthenes regner ut jordas omkrets." },
    { dato: "ca. 150 evt.", tekst: "Den greske geografen Ptolemaios lager kart med lengde- og breddegrader." },
    { dato: "1492", tekst: "Martin Behaim lager den eldste globusen som finnes i dag." },
    { dato: "1569", tekst: "Gerardus Mercator lager kartprojeksjonen som fortsatt brukes i mange kart." },
    { dato: "1751", tekst: "Grensen mellom Norge og Sverige blir fastsatt. Lappekodisillen sikrer samenes rett til å krysse grensen." },
    { dato: "1773", tekst: "Norges Grændsers Opmaaling (i dag Kartverket) blir opprettet." },
    { dato: "1884", tekst: "Meridiankonferansen i Washington velger Greenwich som nullmeridian." },
    { dato: "1895", tekst: "Norge innfører felles normaltid (sonetid) for hele landet." },
    { dato: "1915", tekst: "Britene lager det første kartet basert på flyfoto, under første verdenskrig." },
    { dato: "1940", tekst: "Tyske stridsvogner kommer gjennom Ardennene og overrasker Frankrike." },
    { dato: "1994", tekst: "GPS-systemet er ferdig utbygd med 24 satellitter." },
    { dato: "2011", tekst: "Samoa flytter seg over datogrensen og hopper over 30. desember." }
  ],

  personer: [
    { navn: "Klaudios Ptolemaios", levde: "ca. 100–170", rolle: "Gresk geograf og astronom i Alexandria", tekst: "Han samlet koordinatene til rundt 8 000 steder og skrev om hvordan en rund jord kan tegnes på et flatt kart. Verket hans ble glemt i Europa i middelalderen, men ble funnet igjen rundt 1400 og fikk stor betydning for kartlagingen." },
    { navn: "Martin Behaim", levde: "1459–1507", rolle: "Tysk kjøpmann og globusmaker", tekst: "Han laget i 1492 den eldste globusen som finnes i dag, «Jordeplet». Den viser hvordan europeerne så på verden rett før Columbus kom til Amerika – og har ingen Amerika." },
    { navn: "Gerardus Mercator", levde: "1512–1594", rolle: "Flamsk kartmaker", tekst: "Han laget i 1569 en kartprojeksjon der kursen på havet blir en rett linje. Projeksjonen gjør land nær polene altfor store, men brukes fortsatt i mange digitale kart. Han var også den første som brukte ordet «atlas» om en samling kart." }
  ],

  ord: {
    "tematisk kart": "Et kart som viser ett bestemt tema, for eksempel nedbør, befolkning eller språk.",
    "topografisk kart": "Et kart som viser terrenget med høydekurver, vann, skog og veier. Turkart er topografiske kart.",
    "sjøkart": "Et kart for båter og skip som viser dybder, skjær, fyr og seilingsleder.",
    "globus": "En kule med et kart over hele jorda – en liten modell av jordkloden.",
    "målestokk": "Forholdet mellom en avstand på kartet og den samme avstanden i virkeligheten.",
    "symbol": "Et tegn som står for noe annet, for eksempel en blå strek for en elv på et kart.",
    "tegnforklaring": "En liste på kartet som forklarer hva symbolene og fargene betyr.",
    "høydekurve": "En linje på kartet som binder sammen punkter som ligger like høyt over havet.",
    "kartprojeksjon": "En matematisk metode for å overføre den runde jordoverflaten til et flatt kart.",
    "storsirkel": "En sirkel rundt jorda som deler den i to like store halvdeler. Den korteste veien mellom to steder følger en storsirkel.",
    "ekvator": "Den tenkte linjen rundt midten av jorda, midt mellom nordpolen og sørpolen. Ekvator er 0 grader bredde.",
    "breddegrad": "En tenkt linje parallelt med ekvator. Breddegraden viser hvor langt nord eller sør et sted ligger, fra 0 til 90 grader.",
    "polarsirkel": "Breddegraden på omtrent 66,5 grader nord eller sør. Innenfor polarsirkelen er det midnattssol og mørketid.",
    "vendesirkel": "Breddegraden på omtrent 23,5 grader nord eller sør. Mellom vendesirklene ligger tropene.",
    "meridian": "En tenkt linje som går fra nordpolen til sørpolen.",
    "lengdegrad": "En meridian med et tall som viser hvor langt øst eller vest for Greenwich et sted ligger, fra 0 til 180 grader.",
    "nullmeridian": "Meridianen som går gjennom Greenwich i London. Den er 0 grader lengde.",
    "koordinater": "Tall for breddegrad og lengdegrad som viser nøyaktig hvor et sted ligger på jorda.",
    "satellitt": "En gjenstand som går i bane rundt jorda, for eksempel for å sende GPS-signaler eller ta bilder.",
    "tidssone": "Et område på jorda der klokka viser det samme. Jorda er delt inn i 24 tidssoner.",
    "datogrense": "En tenkt linje i Stillehavet, omtrent på 180 grader lengde, der datoen skifter.",
    "sommertid": "Når klokka stilles én time fram om sommeren for å få mer dagslys om kvelden.",
    "verdensdel": "En av de store delene jorda deles inn i, som Europa eller Afrika. Grensene er dels naturlige og dels bestemt av mennesker.",
    "kontinent": "En stor, sammenhengende landmasse.",
    "naturlig grense": "En grense som følger noe i naturen, for eksempel en fjellkjede, en elv eller et hav.",
    "stred": "Et smalt stykke hav mellom to større landområder.",
    "vannskille": "En linje i terrenget, ofte langs fjelltopper, der vannet renner til hver sin side.",
    "GIS": "Geografiske informasjonssystemer – dataprogrammer som legger flere lag med informasjon på et digitalt kart."
  },

  sammendrag: [
    "Et kart er en forenklet tegning av jordoverflaten. Det finnes generelle og tematiske kart, og kart lages til mange ulike formål.",
    "En globus er den mest riktige modellen av jorda. Alle flate verdenskart har feil – Mercator gjør land nær polene altfor store.",
    "Målestokk, himmelretninger, tegnforklaring og høydekurver hjelper oss å lese kartet.",
    "Ekvator deler jorda i to. Breddegrader viser hvor langt nord eller sør, og lengdegrader hvor langt øst eller vest et sted ligger. Sammen gir de koordinater.",
    "Jorda er delt inn i 24 tidssoner på omtrent 15 lengdegrader. Norge bruker UTC+1, og UTC+2 om sommeren. Ved datogrensen skifter datoen.",
    "Fjellkjeder, elver, stred og skog har vært naturlige grenser i Europa, men teknologien har gjort dem svakere.",
    "Kart er ikke nøytrale. Hvem som tegner kartet, påvirker hva vi ser."
  ],

  oppgaver: {
    1: {
      finn: [
        "Nevn én fordel og én ulempe med en globus.",
        "Hva betyr målestokk 1 : 50 000?",
        "Hva er ekvator, og hvor mange grader er den?",
        "Hvor går nullmeridianen?",
        "Nevn tre naturlige grenser i Europa."
      ],
      forsta: [
        "Forklar forskjellen på breddegrader og lengdegrader.",
        "Forklar hvordan du kan se på et turkart om terrenget er bratt.",
        "Forklar hvorfor klokka ikke er den samme over hele jorda."
      ],
      diskuter: [
        { tekst: "Finn koordinatene til skolen deres på en digital karttjeneste. Hvilke koordinater har den?", partner: true },
        { tekst: "Finn Pyreneene, Alpene og Den engelske kanal på et kart over Europa. Hvilke land skiller de?", partner: true }
      ]
    },
    2: {
      finn: [
        "Finn to fordeler og to ulemper med Mercator-projeksjonen.",
        "Finn tre eksempler på kart som brukes til ulike formål, og skriv hvem som bruker dem.",
        "Klokka er 09.00 i Norge (UTC+1). Hva er klokka i London (UTC+0), New York (UTC−5) og Tokyo (UTC+9)?"
      ],
      forsta: [
        "Forklar hvorfor det er umulig å lage et helt riktig flatt verdenskart.",
        "Forklar hvorfor hver tidssone er omtrent 15 lengdegrader bred.",
        "Forklar hvorfor fjellkjeder ofte har vært sterkere grenser enn elver."
      ],
      diskuter: [
        { tekst: "Er det viktig å kunne lese papirkart og bruke kompass i dag? Diskuter.", partner: true },
        { tekst: "Ardennene ble kalt en naturlig grense, men holdt ikke i 1940. Finnes det fortsatt naturlige grenser som virkelig stopper folk? Diskuter.", partner: true }
      ]
    },
    3: {
      finn: [
        "Bruk minst tre avsnitt til å forklare hvilke valg en kartmaker må gjøre.",
        "Sammenlign grensen mellom Norge og Sverige med grensene som ble trukket i Afrika på 1880-tallet. Hva er likt, og hva er forskjellig?"
      ],
      forsta: [
        "Sammenlign et verdenskart med Mercator-projeksjon og et med en annen projeksjon. Hva er forskjellene, og hva kan de bety for hvordan vi ser på verden?",
        "Forklar hvorfor valget av nullmeridian og tidssoner både er praktisk og politisk."
      ],
      diskuter: [
        "«Ingen kart er nøytrale.» Drøft påstanden.",
        "«Naturlige grenser er de beste grensene.» Drøft påstanden med eksempler fra Europa og Norge.",
        "Eksamensøving: Lag en god problemstilling om kart og makt eller om naturlige grenser. Skriv tre punkter du ville tatt med."
      ]
    }
  },

  kobletTil: ["sf8-klima-og-vegetasjon", "sf8-naturkrefter", "sf8-befolkning-urbanisering", "sf8-franske-revolusjonen", "sf8-napoleon", "sf9-kolonialisme", "sf9-fornorskingen", "sf10-andre-verdenskrig"],

  kilder: [
    { tittel: "Kartverket", url: "https://www.kartverket.no/" },
    { tittel: "Norgeskart", url: "https://norgeskart.no/" },
    { tittel: "The True Size Of …", url: "https://www.thetruesize.com/" },
    { tittel: "Store norske leksikon: kart", url: "https://snl.no/kart" },
    { tittel: "Store norske leksikon: globus", url: "https://snl.no/globus" },
    { tittel: "Store norske leksikon: breddegrad", url: "https://snl.no/breddegrad" },
    { tittel: "Store norske leksikon: meridian", url: "https://snl.no/meridian" },
    { tittel: "Store norske leksikon: tidssone", url: "https://snl.no/tidssone" },
    { tittel: "Store norske leksikon: tematisk kart", url: "https://snl.no/tematisk_kart" },
    { tittel: "Store norske leksikon: topografisk kart", url: "https://snl.no/topografisk_kart" },
    { tittel: "NDLA: søk på «kart»", url: "https://ndla.no/search?query=kartprojeksjon" }
  ],

  kontroller: [
    "Afrika ca. 30,4 mill. km², Grønland ca. 2,17 mill. km² → ca. 14 ganger. Russland ca. 17,1 mill. km² → Afrika «nesten dobbelt så stort».",
    "Mercator 1569; Gall 1855; Peters 1973; Ptolemaios ca. 150 evt.; Behaim 1492 (SNL); Krates ca. 150 fvt. (SNL: «Kratos»); Eratosthenes ca. 240 fvt.",
    "SNL meridian-artikkelen sier at nullmeridianen «også er kjent som den internasjonale datolinjen» – det er feil og er ikke brukt.",
    "Breddegrad ca. 111 km (SNL: 110,6–111,7). Lindesnes ca. 58° N, Nordkapp ca. 71° N → ca. 13 grader ≈ 1 450 km. Lengdegrad i Oslo: 111 × cos 59,9° ≈ 55,8 km.",
    "Polarsirkel ca. 66° 34′, vendesirkel ca. 23° 26′ (teksten runder av til 66,5 og 23,5). Polarsirkelen krysser Saltfjellet.",
    "Tidssoner (SNL): 24 soner à 15°; forslag 1879; Japan 1888; Norge 1895; Norges vestligste punkt 42 min bak, østligste 65 min foran. Vardø ca. 31,1° Ø; St. Petersburg 30,3° Ø; Kyiv 30,5° Ø. Bergen 5,3° Ø vs. Oslo 10,75° Ø → ca. 22 min.",
    "Stopp og tenk tidssoner: 14.00 i Norge → 13.00 i London, 22.00 i Tokyo. Oppgave nivå 2: 09.00 → London 08.00, New York 03.00, Tokyo 17.00 (normaltid).",
    "Meridiankonferansen 1884 i Washington, 25 land; Frankrike stemte ikke for (avsto). Spania gikk over til sentraleuropeisk tid i 1940. Samoa hoppet over 30.12.2011. Kiribati (Linjeøyene) UTC+14 (SNL).",
    "Everest 8 849 m; Challenger Deep ca. 10 935 m; Elbrus 5 642 m; Mont Blanc ca. 4 806 m; Kosciuszko 2 228 m. FN 193 medlemsland.",
    "Ural ca. 2 500 km; Pyreneene ca. 430 km, grense siden Pyreneerfreden 1659; Rhinen ca. 1 230 km; Donau ca. 2 850 km, ti land; Bosporus ca. 30 km lang, ca. 700 m smalest; Gibraltar ca. 14 km; Doverstredet ca. 33 km; Kanaltunnelen 1994; Gotthard-basistunnelen 57 km, åpnet 2016; Budapest slått sammen 1873.",
    "Ardennene: høyeste punkt Signal de Botrange 694 m. Tysk angrep mai 1940, Frankrike kapitulerte 22. juni; Ardenneroffensiven des. 1944.",
    "Norge–Sverige: grensetraktaten 1751 med Lappekodisillen; Schnitlers grenseeksaminasjon 1742–1745; grensen ca. 1 630 km. Norge–Russland 1826. Nordsjø-delelinjen 1965; Barentshavet 2010. Norges Grændsers Opmaaling 1773 (SNL).",
    "GPS ferdig utbygd 1994 (SNL), full sivil nøyaktighet mai 2000. Første kart fra flyfoto: Neuve Chapelle 1915 (SNL). Første bilde av jorda fra verdensrommet 1946 (SNL).",
    "Bildene fra Kartverket via SNL har lisens NLOD. Bildene fra Wikimedia Commons er kontrollert for lisens ved nedlasting.",
    "Sjekk at kildelenkene fungerer."
  ]
};
