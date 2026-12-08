/* Tema: Rettsstaten (samfunnsfag – samfunnskunnskap, 8. trinn)
   Formatering: se forklaringen øverst i sf8-industrielle-revolusjonen.js
   Utvidet desember 2026 til et lite til mellomstort tema i fire deler, med tekst på tre nivåer
   (lett / vanlig / utfordring). Faktagrunnlag: Store norske leksikon (rettsstat,
   maktfordelingsprinsippet, Grunnlova, dømmende makt, domstol, rettsvesen i Norge, Høgsterett),
   alle med fri gjenbruk. Bare brukt som faktagrunnlag – all tekst er skrevet med egne ord.
   Temaet «Kriminalitet og straff» (9. trinn) går dypere i straff og fengsel.
   Bildene (data/bilder.js) har fri lisens: falt i det fri eller CC BY-SA. */

window.LV = window.LV || {};
window.LV.tema = {
  id: "sf8-rettsstaten",
  fag: "samfunnsfag",
  trinn: 8,
  sprak: "nb",
  tittel: "Rettsstaten – ingen står over loven",

  ingress: "Tenk deg et land der politiet kan arrestere deg uten grunn, der dommerne gjør som presidenten sier, og der lovene endres over natta for å straffe dem som kritiserer makthaverne. I en rettsstat skal det ikke kunne skje. Her må alle – også statsministeren og kongen – følge de samme lovene, og alle har krav på en rettferdig behandling. I dette temaet lærer du hvor ideen om rettsstaten kommer fra, hvordan Grunnloven fordeler makten i Norge, hvordan domstolene fungerer – og hvorfor rettsstaten må passes på.",

  maal: [
    "forklare hva en rettsstat er, og hvilke prinsipper den bygger på",
    "beskrive hvordan ideen om rettsstaten og maktfordelingen har utviklet seg, fra Magna Carta til Montesquieu og Grunnloven",
    "forklare hvordan Grunnloven fordeler makten mellom Stortinget, regjeringen og domstolene",
    "beskrive hvordan domstolene i Norge er organisert, og hvilken rolle Høyesterett har",
    "drøfte hvorfor uavhengige domstoler er viktige, og hva som kan true rettsstaten"
  ],

  startsporsmal: "Hva er rettferdig? Prøv å forklare ordet med dine egne ord. Og hvem bør bestemme hva som er rett når to er uenige?",

  avsnitt: [

    // =========================================================
    // DEL 1: HVA ER EN RETTSSTAT?
    // =========================================================
    {
      del: "Hva er en rettsstat?",
      tittel: "Hva er en rettsstat?",
      lett: [
        "I en **rettsstat** må alle følge **lovene** – også de som styrer landet.",
        "Lovene skal være **skrevet ned** og **kjent** for alle.",
        "Ingen skal kunne bli straffet bare fordi noen med makt **har lyst** til det.",
        "Det motsatte av en rettsstat kalles en **politistat**. Der kan makthaverne gjøre som de vil.",
        "Norge har vært en rettsstat siden **1814**."
      ],
      tekst: [
        "En [[rettsstat]] er en stat der makten er bundet av lover. Myndighetene – regjeringen, politiet, skolen, kommunen – kan bare gjøre det lovene gir dem rett til. Lovene skal være skrevet ned, de skal være kjent for alle, og de skal gjelde likt for alle. På engelsk kalles dette «rule of law», og på norsk sier vi noen ganger **lovstyre**.",
        "Det motsatte av en rettsstat er en [[politistat]]. Der kan makthaverne arrestere folk uten grunn, straffe kritikere og bruke makt helt [[vilkårlig]]. «Vilkårlig» betyr at det skjer tilfeldig, eller etter hva den som har makt, har lyst til.",
        "I Norge er rettsstaten et av tre fundamenter for hvordan staten styres. De to andre er **demokratiet** og **menneskerettighetene**. Demokratiet bestemmer hvem som skal lage lovene. Rettsstaten sørger for at lovene faktisk blir fulgt – også av dem som har makt. Et demokrati der flertallet kan gjøre hva det vil med mindretallet, er ikke et godt demokrati. Man kan si at Norge har vært en rettsstat siden Grunnloven ble vedtatt i 1814."
      ],
      utfordring: [
        "Demokrati og rettsstat henger sammen, men er ikke det samme. Kan et land ha frie valg uten å være en rettsstat? Kan et land være en rettsstat uten å være et demokrati? Finn eksempler.",
        "På skolen har dere ordensreglement. Hvilke trekk ved en rettsstat finner du igjen i reglene på skolen din – og hvilke mangler?"
      ],
      stoppOgTenk: "Hvorfor er det ikke nok at et land har gode lover? Hva mer må til?"
    },
    {
      del: "Hva er en rettsstat?",
      tittel: "Prinsippene i rettsstaten",
      lett: [
        "**Likhet for loven:** Alle skal behandles likt – rike og fattige, kjente og ukjente.",
        "**Lovlighetsprinsippet:** Du kan ikke bli straffet for noe som var **lov** da du gjorde det.",
        "**Uavhengige domstoler:** Dommerne skal ikke ta imot ordre fra regjeringen.",
        "**Uskyldig til det motsatte er bevist:** Det er staten som må bevise at noen er skyldig.",
        "Den som er mistenkt, har rett til en **forsvarer** og en **rettferdig rettssak**."
      ],
      tekst: [
        "Rettsstaten bygger på noen få, men svært viktige prinsipper. Det første er **likhet for loven**: Alle skal behandles likt, uansett hvem de er, hvor rike de er, eller hvem de kjenner. Det andre er [[legalitetsprinsippet|lovlighetsprinsippet]]. Det betyr at myndighetene bare kan gripe inn i livene våre når de har en lov å vise til, og at ingen kan straffes for en handling som ikke var forbudt da den ble gjort.",
        "Det tredje prinsippet er **uavhengige domstoler**. Dommerne skal avgjøre saker ut fra lovene og bevisene – ikke ut fra hva regjeringen, Stortinget eller avisene mener. Det fjerde er [[rettssikkerhet]]: Den som er mistenkt, har rett til å vite hva hen er anklaget for, rett til en [[forsvarer]] og rett til en rettferdig og offentlig rettssak. Man er **uskyldig til det motsatte er bevist**, og er det tvil, skal tvilen komme den tiltalte til gode.",
        "Disse prinsippene står i Grunnloven og i [[Den europeiske menneskerettskonvensjonen]] (EMK), som Norge har sluttet seg til. Mange av dem er svært gamle – noen går helt tilbake til Romerriket."
      ],
      utfordring: [
        "«Det er bedre at ti skyldige går fri, enn at én uskyldig blir dømt.» Hva mener du om dette prinsippet? Hva kan være ulempene?",
        "Lovlighetsprinsippet sier at ingen kan straffes for noe som var lov da det skjedde. Hvorfor er det så farlig om en regjering kunne lage lover som gjaldt bakover i tid?"
      ],
      stoppOgTenk: "Hvorfor er det viktig at ingen kan straffes for noe som var lov da det skjedde?"
    },
    {
      del: "Hva er en rettsstat?",
      tittel: "Gamle røtter: fra Roma til Magna Carta",
      lett: [
        "Ideen om rettsstaten er **gammel**.",
        "I **Romerriket** måtte lover være **skrevne** og **kjente** for alle.",
        "I **1215** måtte kongen av England skrive under på **Magna Carta**. Der sto det at også kongen må følge loven.",
        "I **1274** fikk Norge én felles lov for hele landet: **Magnus Lagabøtes landslov**.",
        "Senere fikk kongene **all makt** igjen. Det kalles **enevelde**."
      ],
      tekst: [
        "Rettsstaten bygger på ideer som er flere tusen år gamle. I **Romerriket** var det regler for hvem som kunne vedta lover, og hvordan det skulle gjøres. Lovene måtte være skrevne og kjent for folket. Fra romerretten kommer også lovlighetsprinsippet: Ingen kan straffes for noe som ikke på forhånd var bestemt som straffbart.",
        "I middelalderen ble det å styre etter lov et ideal flere steder. I England måtte kong Johan i 1215 godta [[Magna Carta]], et dokument som ga adelen rettigheter overfor kongen. Et av de viktigste prinsippene var at frie menn ikke kunne fengsles vilkårlig, men skulle dømmes etter loven. I Norge ga kong **Magnus Lagabøte** i 1274 ut en felles lovbok for hele landet, **landsloven**. Norge fikk dermed felles lov for hele riket tidligere enn noe annet land i Norden. Kongen fikk navnet «lagabøte» – han som forbedret lovene.",
        "På 1600-tallet tok kongene i mange europeiske land all makt selv. I Danmark-Norge ble [[eneveldet|enevelde]] innført i 1660. Kongen var både den som laget lovene, den som styrte, og den øverste dommeren. Det var nettopp dette de nye ideene på 1700-tallet skulle gjøre noe med."
      ],
      utfordring: [
        "Magna Carta ga rettigheter bare til adelen, ikke til vanlige folk. Hvorfor regnes dokumentet likevel som et viktig steg mot rettsstaten?",
        "Hvorfor tror du det var viktig for en konge i middelalderen å samle landet under én lov?"
      ],
      stoppOgTenk: "Hva kan gå galt når samme person både lager lovene, styrer landet og dømmer i rettssakene?"
    },
    {
      del: "Hva er en rettsstat?",
      tittel: "Montesquieu og maktfordelingen",
      lett: [
        "På **1700-tallet** kom **opplysningstiden**. Folk begynte å stille spørsmål ved kongens makt.",
        "Franskmannen **Montesquieu** skrev en bok i **1748**.",
        "Han mente at den som har makt, ofte **misbruker** den.",
        "Derfor ville han **dele makten i tre**: én som lager lover, én som styrer, og én som dømmer.",
        "Dette kalles **maktfordelingsprinsippet**."
      ],
      tekst: [
        "Under [[opplysningstiden]] begynte filosofer å spørre hvordan man kunne hindre at makt ble misbrukt. Den britiske filosofen **John Locke** skrev om dette allerede i 1689. Men det var den franske tenkeren **Montesquieu** som i 1748 ga ideen den formen vi kjenner i dag, i boka *Om lovenes ånd*.",
        "Montesquieu tok utgangspunkt i noe han mente han hadde sett gang på gang: Mennesker med makt har lett for å misbruke den. Løsningen hans var å la makt stanse makt. Statens oppgaver skulle deles mellom tre uavhengige deler: en **lovgivende makt** (en folkevalgt forsamling), en **utøvende makt** (den gang kongen) og en **dømmende makt** (domstolene). Når ingen har det siste ordet i alt, må de ulike delene finne løsninger som flest mulig kan godta. Dette kalles [[maktfordelingsprinsippet]].",
        "Ideen fikk enorm betydning. Den preget grunnlovene i USA (1787) og Frankrike (1791) – og dermed også den norske Grunnloven i 1814. I dag står maktfordelingen i grunnlovene til svært mange land."
      ],
      utfordring: [
        "Montesquieu ville at makt skulle «stanse makt». Forklar hva han mente, og finn et eksempel fra Norge i dag der en statsmakt stopper en annen.",
        "I Montesquieus tid var det kongen som hadde den utøvende makten. Hvem har den i Norge i dag – og hvordan skjedde den endringen?"
      ],
      stoppOgTenk: "Tror du Montesquieu har rett i at mennesker med makt har lett for å misbruke den? Hvorfor, eller hvorfor ikke?"
    },

    // =========================================================
    // DEL 2: GRUNNLOVEN OG MAKTFORDELINGEN
    // =========================================================
    {
      del: "Grunnloven og maktfordelingen",
      tittel: "Grunnloven – Norges øverste lov",
      lett: [
        "**Grunnloven** ble vedtatt på **Eidsvoll** i **1814**.",
        "Den er Norges **viktigste** lov. Ingen annen lov kan gå imot den.",
        "Grunnloven sier hvem som skal ha makten i Norge.",
        "Den sier også hvilke **rettigheter** innbyggerne har.",
        "Grunnloven er grunnen til at vi feirer **17. mai**."
      ],
      tekst: [
        "[[Grunnloven]] er Norges øverste lov. Den ble vedtatt av riksforsamlingen på Eidsvoll 16. mai 1814 og datert og underskrevet dagen etter, **17. mai** – derfor feirer vi nasjonaldagen da. Eidsvollsmennene var inspirert av opplysningstidens ideer om folkesuverenitet, maktfordeling og menneskerettigheter, og de hentet ideer fra grunnlovene i USA (1787), Frankrike (1791) og Sverige (1809).",
        "Grunnloven har flere oppgaver. Den fordeler makten mellom de tre statsmaktene. Den bestemmer hvordan Stortinget skal velges, og hvordan lover skal vedtas. Og den setter grenser for hva staten kan gjøre mot innbyggerne. I dag har Grunnloven 121 paragrafer fordelt på seks kapitler, fra «A: Om statsformen» til «F: Alminnelige bestemmelser».",
        "Grunnloven står **over** alle andre lover. Under den kommer de vanlige lovene som Stortinget vedtar, og under dem igjen forskriftene som regjeringen og departementene lager. Hvis en lov eller forskrift strider mot Grunnloven, er det Grunnloven som gjelder. Denne rangordningen kalles [[trinnhøydeprinsippet]]."
      ],
      utfordring: [
        "Grunnloven fra 1814 regnes som en av de mest demokratiske i sin tid, men bare en liten del av befolkningen fikk stemmerett. Hvem ble holdt utenfor? Bruk temaet «1814 og Grunnloven».",
        "Lag en tegning eller modell som viser trinnhøydeprinsippet: Grunnlov – lov – forskrift. Gi et eksempel på hvert nivå."
      ],
      stoppOgTenk: "Hvorfor tror du det er lurt at én lov står over alle de andre?"
    },
    {
      del: "Grunnloven og maktfordelingen",
      tittel: "De tre statsmaktene i Norge",
      lett: [
        "Grunnloven deler makten i Norge i **tre**:",
        "**Stortinget** lager lover og bestemmer statsbudsjettet. Det er den **lovgivende** makten.",
        "**Regjeringen** styrer landet og sørger for at lovene blir fulgt. Det er den **utøvende** makten.",
        "**Domstolene** dømmer i rettssaker. Det er den **dømmende** makten.",
        "De tre maktene skal **passe på hverandre**."
      ],
      tekst: [
        "Grunnloven er bygd opp etter Montesquieus maktfordeling. **Stortinget** er den [[lovgivende makten|lovgivende makt]]: Det vedtar lover og statsbudsjettet, bestemmer skattene og kontrollerer regjeringen. **Kongen og regjeringen** er den [[utøvende makten|utøvende makt]]: De styrer landet og sørger for at lovene blir satt ut i livet. **Domstolene** er den [[dømmende makten|dømmende makt]]: De løser konflikter og avgjør straffesaker.",
        "I Norge er maktfordelingen likevel ikke helt streng. Etter at [[parlamentarismen]] ble innført i 1884, må regjeringen ha tillit fra et flertall på Stortinget for å kunne sitte. Den utøvende makten er altså avhengig av den lovgivende. I land med presidentstyre, som USA, er maktene mer atskilt.",
        "Makt er også fordelt på andre måter. Kommuner og fylker har egne folkevalgte som bestemmer over skoler, veier og mye annet nær oss. Og utenfor staten finnes partier, organisasjoner, bedrifter og mediene. Mediene kalles ofte den **fjerde statsmakt**, fordi de avslører maktmisbruk og gir oss informasjon. Når makten er spredt på mange, sier vi at samfunnet er [[pluralistisk]]."
      ],
      utfordring: [
        "Parlamentarismen gjør regjeringen avhengig av Stortinget. Er det et brudd på maktfordelingen, eller gjør det Norge mer demokratisk? Drøft.",
        "Mediene kalles den fjerde statsmakt, selv om de ikke står i Grunnloven som en statsmakt. Hvorfor tror du de har fått det navnet?"
      ],
      stoppOgTenk: "Hvilken av de tre statsmaktene tror du har mest makt i Norge i dag? Begrunn svaret."
    },
    {
      del: "Grunnloven og maktfordelingen",
      tittel: "Menneskerettighetene i Grunnloven",
      lett: [
        "I **2014** fikk Grunnloven et eget kapittel om **menneskerettigheter**.",
        "Der står det blant annet at du har rett til **liv**, **ytringsfrihet** og et **privatliv**.",
        "Der står det at alle er **like for loven**.",
        "Der står det at **barns beste** skal være viktig i saker som angår barn.",
        "Rettighetene gjør at staten **ikke kan gjøre hva den vil** mot oss."
      ],
      tekst: [
        "Helt fra 1814 har Grunnloven hatt noen rettigheter, blant annet forbud mot lover som gjelder bakover i tid, og retten til å ytre seg. Men da Grunnloven fylte 200 år i **2014**, fikk den et helt nytt kapittel, **kapittel E**, om [[menneskerettigheter]]. Rettighetene er formet etter mønster fra internasjonale avtaler, særlig Den europeiske menneskerettskonvensjonen.",
        "I kapittelet står blant annet retten til liv og forbudet mot tortur (§ 93), retten til en rettferdig og offentlig rettssak (§ 95), at alle er like for loven (§ 98), ytringsfriheten (§ 100), retten til privatliv og familieliv (§ 102), barns rettigheter (§ 104), samenes rett til å sikre og utvikle språket og kulturen sin (§ 108), retten til utdanning (§ 109) og retten til et sunt miljø (§ 112). I § 104 står det at **barnets beste** skal være et grunnleggende hensyn i saker som gjelder barn.",
        "Rettighetene gir oss også **plikter**: Vi må følge loven, betale skatt, gå på skolen i ti år og møte som vitne hvis retten krever det. Mener du at rettighetene dine er brutt, kan du klage – for eksempel til Sivilombudet, Barneombudet eller Likestillings- og diskrimineringsombudet. Barn har i tillegg egne rettigheter gjennom FNs barnekonvensjon, som er en del av norsk lov."
      ],
      utfordring: [
        "Hvorfor tror du Stortinget ville ha menneskerettighetene inn i Grunnloven, når Norge allerede hadde sluttet seg til internasjonale menneskerettsavtaler?",
        "Velg én rettighet fra kapittel E. Finn et eksempel fra nyhetene der denne rettigheten har vært diskutert."
      ],
      stoppOgTenk: "Hvilken av rettighetene i Grunnloven synes du er viktigst? Hvorfor?"
    },
    {
      del: "Grunnloven og maktfordelingen",
      tittel: "Slik blir lover til – og slik endres Grunnloven",
      lett: [
        "En **lov** er en regel som **Stortinget** har vedtatt.",
        "Ofte kommer forslaget fra **regjeringen**. Først får folk og organisasjoner si sin mening. Det kalles **høring**.",
        "Stortinget diskuterer og **stemmer**. Er flertallet for, blir forslaget en lov.",
        "Det er **vanskeligere** å endre Grunnloven enn vanlige lover.",
        "Da må **to av tre** stortingsrepresentanter stemme ja, og det må ha vært **valg** i mellomtiden."
      ],
      tekst: [
        "En [[lov]] er en skreven regel som Stortinget har vedtatt, og som gjelder for alle. Ofte er det regjeringen som legger fram et lovforslag. Først sendes forslaget ut på **høring**, slik at organisasjoner, kommuner og vanlige folk kan si hva de mener. Deretter behandler en komité på Stortinget forslaget, før det blir debattert og stemt over i stortingssalen. Grunnloven krever at et lovvedtak behandles to ganger, med minst tre dager imellom. Til slutt underskriver kongen loven i statsråd, og den blir kunngjort.",
        "Det er med vilje gjort mye vanskeligere å endre Grunnloven. Et forslag må settes fram i én stortingsperiode, men kan først vedtas av **det neste** Stortinget – etter et nytt valg. Tanken er at velgerne skal få si sin mening gjennom valget. For å vedta endringen må minst to tredeler av representantene være til stede, og minst to tredeler må stemme for. Stortinget kan heller ikke endre teksten i forslaget, bare si ja eller nei.",
        "Likevel er Grunnloven blitt endret mer enn 300 ganger siden 1814, og bare noen få paragrafer står som i 1814. Til sammenligning er den amerikanske grunnloven bare endret 27 ganger, og den danske er ikke endret siden 1953. Siden 2014 finnes Grunnloven på både bokmål og nynorsk. Før det var den skrevet på et gammeldags språk som var vanskelig å forstå."
      ],
      utfordring: [
        "Hvorfor tror du det er gjort så vanskelig å endre Grunnloven? Hva er fordelene og ulempene?",
        "I Danmark må folket godkjenne grunnlovsendringer i en folkeavstemning. Bør Norge innføre det samme? Drøft."
      ],
      stoppOgTenk: "Hvorfor er det lurt at alle kan si sin mening om et lovforslag før det blir vedtatt?"
    },

    // =========================================================
    // DEL 3: DOMSTOLENE
    // =========================================================
    {
      del: "Domstolene",
      tittel: "Domstolene i Norge",
      lett: [
        "Norge har **tre nivåer** av domstoler.",
        "1) **Tingretten**. De fleste saker starter her.",
        "2) **Lagmannsretten**. Hit kan du **anke** hvis du er uenig i dommen.",
        "3) **Høyesterett**. Den øverste domstolen. Bare noen få saker kommer hit.",
        "Det finnes **straffesaker** (noen er anklaget for et lovbrudd) og **sivile saker** (to parter er uenige)."
      ],
      tekst: [
        "De vanlige domstolene i Norge er delt i tre nivåer. **Tingretten** dømmer i første omgang, og de fleste saker starter der. Det finnes 28 tingretter rundt om i landet. Er man uenig i dommen, kan man [[anke]] til **lagmannsretten**. Det finnes seks lagmannsretter. Noen få saker kan ankes videre til **Høyesterett**, som er landets øverste domstol. At man anker, betyr ikke at saken automatisk blir behandlet på nytt – den høyere domstolen kan si nei.",
        "Domstolene behandler to hovedtyper saker. I **straffesaker** er det staten, ved påtalemyndigheten, som anklager noen for et lovbrudd. I **sivile saker** er det to parter som er uenige, for eksempel om en arv, en kontrakt eller hvor barna skal bo etter en skilsmisse. Mange sivile tvister starter i **forliksrådet**, som mekler mellom partene. Forliksrådet er ikke en domstol.",
        "I tillegg finnes noen **særdomstoler** for spesielle saker. **Arbeidsretten** avgjør tvister om tariffavtaler, og **jordskifterettene** avgjør saker om eiendom og grenser. **Riksretten** kan settes for å dømme medlemmer av regjeringen, Stortinget eller Høyesterett som har brutt pliktene sine etter Grunnloven. Norge har også sluttet seg til internasjonale domstoler, som Den europeiske menneskerettsdomstolen i Strasbourg."
      ],
      utfordring: [
        "Hvorfor tror du det er lurt at man kan anke en dom til en høyere domstol? Hvorfor kan ikke alle saker ankes helt til Høyesterett?",
        "Finn ut hvilken tingrett og hvilken lagmannsrett som hører til der du bor. Bruk domstol.no."
      ],
      stoppOgTenk: "Hva er forskjellen på en straffesak og en sivil sak? Finn på ett eksempel på hver."
    },
    {
      del: "Domstolene",
      tittel: "Uavhengige domstoler",
      lett: [
        "Domstolene er en **egen statsmakt**.",
        "Regjeringen og Stortinget **kan ikke bestemme** hvordan dommerne skal dømme.",
        "En dommer kan **ikke bli sparket** fordi regjeringen er uenig i en dom.",
        "I **2024** ble dette skrevet tydeligere inn i **Grunnloven**.",
        "I noen land prøver politikere å **styre domstolene**. Det svekker rettsstaten."
      ],
      tekst: [
        "Fordi domstolene er en selvstendig statsmakt, kan ikke regjeringen eller Stortinget blande seg inn i hvordan de dømmer i en sak. Dommerne skal bare følge lovene og bevisene. Dette kalles **domstolenes uavhengighet**, og det er en av de viktigste byggesteinene i en rettsstat. Det er ikke en selvfølge i alle land.",
        "I Norge ble domstolenes uavhengighet styrket i Grunnloven i **2024**. Tingrettene og lagmannsrettene fikk da plass i Grunnloven for første gang – før var det bare Høyesterett og Riksretten som sto der. Det ble også bestemt at dommere ikke kan avsettes før de fyller 70 år, unntatt ved en dom, og at de ikke kan flyttes mot sin vilje. Høyesterett kan ha høyst 22 dommere. Det skal hindre at en regjering kan endre flertallet i domstolen ved å utnevne mange nye dommere som er enige med den.",
        "Domstolene styres heller ikke av et departement. Siden 2002 har **Domstoladministrasjonen** i Trondheim hatt ansvaret for driften. Før lå domstolene under Justisdepartementet. Endringen skulle markere et tydeligere skille mellom den utøvende og den dømmende makten."
      ],
      utfordring: [
        "Hvorfor tror du det var viktig å sette en øvre grense for hvor mange dommere Høyesterett kan ha? Hva kan skje i land uten en slik grense?",
        "Dommere i Norge blir utnevnt av regjeringen, men etter forslag fra et uavhengig innstillingsråd. Hvorfor tror du ordningen er laget slik?"
      ],
      stoppOgTenk: "Hva kunne skjedd hvis regjeringen kunne sparke dommere som dømte på en måte regjeringen ikke likte?"
    },
    {
      del: "Domstolene",
      tittel: "Høyesterett",
      lett: [
        "**Høyesterett** er Norges øverste domstol. Den ligger i **Oslo**.",
        "Den har **20 dommere**. Lederen kalles **justitiarius**.",
        "Høyesterett velger selv hvilke saker den skal ta. Det er **litt over 100** saker i året.",
        "Det Høyesterett bestemmer, må **alle andre domstoler** følge senere.",
        "Det Høyesterett sier, er **endelig**. Dommen kan ikke ankes videre i Norge."
      ],
      tekst: [
        "Grunnloven slår fast at **Høyesterett dømmer i siste instans**. Det betyr at dommene ikke kan ankes videre i det norske rettssystemet. Høyesterett ble skrevet inn i Grunnloven i 1814, og den første dommen falt i 1815. Før det hadde Norge hørt inn under den dansk-norske høyesteretten i København. I dag har Høyesterett 20 dommere og holder til i Høyesteretts hus i Oslo. Lederen kalles **justitiarius**.",
        "Bare et fåtall saker kommer så langt. Et **ankeutvalg** med tre dommere går gjennom ankene og slipper bare gjennom saker som er viktige og prinsipielle – litt over hundre i året. Vanligvis dømmer fem dommere i en sak. I svært viktige saker sitter elleve dommere (**storkammer**), og i de aller viktigste sitter alle dommerne sammen (**plenum**). Dommerne er ikke alltid enige, og i omtrent hver femte sak er det noen som stemmer annerledes enn flertallet. Siden 1864 har både begrunnelsene og stemmegivningen blitt offentliggjort – noe som er uvanlig i Europa.",
        "Høyesterett har tre hovedoppgaver: å sørge for **rettsenhet**, **rettsavklaring** og **rettsutvikling**. Det betyr at dommene blir retningsgivende for alle andre domstoler, at Høyesterett avklarer hva loven betyr der den er uklar, og at domstolen utvikler retten der lovene ikke gir svar. En dom som blir et mønster for senere saker, kalles et [[prejudikat]]."
      ],
      utfordring: [
        "Høyesterett velger selv hvilke saker den skal behandle. Hva er fordelene med det? Kan det også være ulemper?",
        "Den første kvinnelige høyesterettsdommeren ble utnevnt i 1968. I 2004 dømte Høyesterett for første gang i en sak med bare kvinnelige dommere. Hvorfor tror du det er viktig at dommerne er en variert gruppe?"
      ],
      stoppOgTenk: "Hvorfor tror du det er viktig at dommerne skriver ned begrunnelsen for dommen, og at alle kan lese den?"
    },
    {
      del: "Domstolene",
      tittel: "Prøvingsretten – når domstolene kontrollerer Stortinget",
      lett: [
        "Domstolene kan **sjekke** om en lov **bryter med Grunnloven**.",
        "Det kalles **prøvingsrett**.",
        "Hvis en lov bryter med Grunnloven, gjelder **Grunnloven**. Domstolen bruker ikke loven i saken.",
        "Domstolene kan også sjekke om **regjeringen** har fulgt loven.",
        "Slik passer den **dømmende makten** på de to andre."
      ],
      tekst: [
        "Domstolene har både rett og plikt til å kontrollere om lover og vedtak er i tråd med Grunnloven. Dette kalles [[prøvingsretten]]. Hvis en domstol mener at en lov strider mot Grunnloven, kan den ikke oppheve loven, men den lar være å bruke den i saken. Det er så opp til Stortinget å endre loven – eller å endre Grunnloven. Domstolene kan også prøve om regjeringen og forvaltningen har holdt seg innenfor lovene når de har fattet vedtak.",
        "Prøvingsretten sto lenge ikke i Grunnloven, men Høyesterett tok den i bruk tidlig: Allerede i 1822 prøvde domstolen en lov mot Grunnloven. På 1800-tallet var norsk Høyesterett den øverste domstolen i Europa som brukte prøvingsretten mest. Etter 1918 ble den brukt mer forsiktig, men i **Kløfta-dommen** i 1976 ble den tatt i bruk igjen. Saken handlet om hvor mye erstatning grunneiere skulle få når det offentlige tok jorda deres for å bygge ut. Siden 2015 står prøvingsretten i **Grunnloven § 89**.",
        "I dag prøver domstolene også norske lover mot internasjonale avtaler Norge har forpliktet seg til, særlig Den europeiske menneskerettskonvensjonen og EØS-avtalen. Prøvingsretten er en viktig grunn til at domstolene er en virkelig statsmakt, og ikke bare en som følger ordre."
      ],
      utfordring: [
        "Noen mener at prøvingsretten gir dommere, som ikke er valgt av folket, for mye makt over politikken. Andre mener den er nødvendig for å beskytte mindretall. Hva mener du?",
        "Hvorfor tror du Høyesterett ikke kan oppheve en lov, bare la være å bruke den i en sak?"
      ],
      stoppOgTenk: "Hvorfor kan det være viktig at noen kan stoppe Stortinget, selv om Stortinget er valgt av folket?"
    },

    // =========================================================
    // DEL 4: RETTSSTATEN I DAG
    // =========================================================
    {
      del: "Rettsstaten i dag",
      tittel: "Rettsstaten under press",
      lett: [
        "Ikke alle land er **rettsstater**.",
        "I **diktaturer** kan kritikere og journalister bli fengslet **uten rettssak**.",
        "Noen ganger står de gode lovene **fortsatt på papiret**, men de blir ikke fulgt.",
        "Også i **demokratier** kan rettsstaten bli svekket, for eksempel når politikere prøver å **styre domstolene**.",
        "Derfor må rettsstaten **passes på**."
      ],
      tekst: [
        "Ikke alle land er rettsstater. I [[diktaturer|diktatur]] kan opposisjonelle og journalister bli fengslet uten rettssak, og domstolene dømmer slik makthaverne vil. Et kjennetegn ved land der demokratiet blir gradvis svekket, er at garantiene for uavhengige domstoler og mot vilkårlig fengsling ofte **står uforandret i loven** – men de blir ikke fulgt i praksis. Derfor er det ikke nok å lese lovene for å vite om et land er en rettsstat.",
        "Også i demokratier kan rettsstaten komme under press. Politikere kan prøve å få kontroll over domstolene, for eksempel ved å bytte ut dommere, senke pensjonsalderen for dommere eller utnevne mange nye som er enige med regjeringen. Dette er en av grunnene til at Norge har styrket domstolenes uavhengighet i Grunnloven.",
        "Det finnes også mer stille utfordringer. Lovverket er blitt så omfattende og komplisert at det kan være vanskelig for vanlige folk å finne fram i det uten hjelp fra jurister. Flere regler kommer fra internasjonale avtaler, og noen saker avgjøres av internasjonale domstoler. Mange mener også at stadig flere politiske spørsmål blir avgjort i rettssalen i stedet for av folkevalgte. Dette kalles [[rettsliggjøring]]."
      ],
      utfordring: [
        "Hvorfor tror du ledere som vil ha mer makt, ofte begynner med å svekke domstolene og pressen? Bruk temaet «Demokrati og diktatur».",
        "Er det et problem for rettsstaten at mange regler i Norge kommer fra EØS-avtalen og andre internasjonale avtaler? Drøft fordeler og ulemper."
      ],
      stoppOgTenk: "Hvordan kan man se om et land er en rettsstat, når lovene på papiret ser fine ut?"
    },
    {
      del: "Rettsstaten i dag",
      tittel: "Når rettsstaten svikter",
      lett: [
        "Også i Norge kan domstolene **ta feil**.",
        "Noen har blitt **dømt for noe de ikke har gjort**.",
        "Det mest kjente eksempelet er **Fritz Moen**. Han satt i fengsel i mange år før han ble **frikjent**.",
        "Siden **2004** har vi hatt en kommisjon som kan ta opp gamle saker **på nytt**.",
        "Derfor er det viktig at alle får en **rettferdig rettssak**."
      ],
      tekst: [
        "Også i Norge har rettsstaten gjort feil. Noen personer har blitt dømt for drap de ikke hadde begått. Den mest kjente er **Fritz Moen**, som ble dømt for to drap i Trondheim på 1970-tallet og satt i fengsel i mange år før han ble frikjent. Slike saker kalles [[justismord]].",
        "Etter flere slike saker opprettet Stortinget i 2004 **Kommisjonen for gjenopptakelse av straffesaker**. Den kan ta opp gamle saker på nytt hvis det kommer nye bevis, eller hvis det er grunn til å tro at dommen var feil. At rettsstaten kan innrømme og rette opp egne feil, er en viktig del av den.",
        "Rettsstaten handler om mye mer enn kriminalitet. Den handler om at makt skal være begrenset, at lovene skal gjelde likt for alle, og at alle skal være trygge på at de blir behandlet rettferdig av staten. Vil du vite mer om hvorfor folk begår lovbrudd, hva straff skal være godt for, og hvordan norske fengsler fungerer, kan du lese temaet **Kriminalitet og straff** på 9. trinn. På siden **Menneskerettighetsdomstolen** kan du selv prøve å dømme i oppdiktede saker om menneskerettigheter."
      ],
      utfordring: [
        "Hvorfor tror du det kan være vanskelig for en domstol å innrømme at den har tatt feil? Hvorfor er det likevel viktig?",
        "Noen land har dødsstraff. Hvordan kan justismord være et argument mot dødsstraff?"
      ],
      stoppOgTenk: "Er det verre at en uskyldig blir dømt, enn at en skyldig går fri? Begrunn svaret."
    }
  ],

  tidslinje: [
    { dato: "1215", tekst: "Magna Carta i England slår fast at kongen må følge loven." },
    { dato: "1274", tekst: "Magnus Lagabøtes landslov gir hele Norge én felles lov." },
    { dato: "1660", tekst: "Eneveldet innføres i Danmark-Norge. Kongen har all makt." },
    { dato: "1689", tekst: "John Locke skriver om at statens makt må begrenses." },
    { dato: "1748", tekst: "Montesquieu gir ut «Om lovenes ånd» og beskriver maktfordelingsprinsippet." },
    { dato: "17.5.1814", tekst: "Grunnloven blir underskrevet. Makten deles mellom konge, storting og domstoler." },
    { dato: "1815", tekst: "Norges egen høyesterett avsier sin første dom." },
    { dato: "1822", tekst: "Høyesterett prøver for første gang en lov mot Grunnloven." },
    { dato: "1864", tekst: "Høyesteretts begrunnelser for dommene blir offentlige." },
    { dato: "1884", tekst: "Parlamentarismen innføres. Regjeringen må ha Stortingets tillit." },
    { dato: "1950", tekst: "Den europeiske menneskerettskonvensjonen blir vedtatt." },
    { dato: "1968", tekst: "Lilly Bølviken blir Norges første kvinnelige høyesterettsdommer." },
    { dato: "1976", tekst: "Kløfta-dommen: Høyesterett tar prøvingsretten i bruk igjen." },
    { dato: "1989", tekst: "FN vedtar barnekonvensjonen." },
    { dato: "2002", tekst: "Domstoladministrasjonen overtar driften av domstolene fra Justisdepartementet." },
    { dato: "2004", tekst: "Kommisjonen for gjenopptakelse av straffesaker blir opprettet." },
    { dato: "2014", tekst: "Grunnloven får et eget kapittel om menneskerettigheter og blir skrevet på moderne bokmål og nynorsk." },
    { dato: "2015", tekst: "Prøvingsretten blir skrevet inn i Grunnloven § 89." },
    { dato: "2024", tekst: "Domstolenes uavhengighet blir styrket i Grunnloven." }
  ],

  personer: [
    { navn: "Magnus Lagabøte", levde: "1238–1280", rolle: "Norsk konge", tekst: "Han ga Norge én felles landslov i 1274 og en bylov i 1276. Navnet betyr «han som forbedret lovene». Norge fikk felles lov for hele riket tidligere enn noe annet land i Norden." },
    { navn: "John Locke", levde: "1632–1704", rolle: "Britisk filosof", tekst: "Han mente at mennesker har rettigheter som staten ikke kan ta fra dem, og at statens makt må begrenses. Ideene hans fikk stor betydning for opplysningstiden og revolusjonene i Amerika og Frankrike." },
    { navn: "Montesquieu", levde: "1689–1755", rolle: "Fransk filosof og jurist", tekst: "I boka «Om lovenes ånd» (1748) foreslo han å dele statens makt i en lovgivende, en utøvende og en dømmende del, slik at makt kunne stanse makt. Maktfordelingsprinsippet preget grunnlovene i USA, Frankrike og Norge." },
    { navn: "Christian Magnus Falsen", levde: "1782–1830", rolle: "Eidsvollsmann og jurist", tekst: "Han var en av hovedforfatterne av Grunnloven og kalles ofte «Grunnlovens far». Senere var han også leder (justitiarius) for Høyesterett." },
    { navn: "Lilly Bølviken", levde: "1914–2011", rolle: "Dommer", tekst: "I 1968 ble hun den første kvinnen som ble utnevnt til dommer i Høyesterett." },
    { navn: "Fritz Moen", levde: "1941–2005", rolle: "Uskyldig dømt nordmann", tekst: "Han ble dømt for to drap i Trondheim og satt i fengsel i mange år. Han ble frikjent for det ene drapet i 2004 og for det andre etter sin død i 2006. Saken regnes som et av de største justismordene i norsk historie." }
  ],

  ord: {
    "rettsstat": "En stat der alle, også myndighetene, må følge lovene, og der uavhengige domstoler avgjør saker.",
    "politistat": "En stat der makthaverne bruker makt vilkårlig, uten å være bundet av lover. Det motsatte av en rettsstat.",
    "vilkårlig": "Tilfeldig, eller etter hva den som har makt, har lyst til – uten faste regler.",
    "lovlighetsprinsippet": "Prinsippet om at myndighetene bare kan gripe inn i livene våre når de har en lov å vise til, og at ingen kan straffes for noe som var lov da det skjedde. Kalles også legalitetsprinsippet.",
    "rettssikkerhet": "Vernet mot urettferdig behandling fra myndighetene, for eksempel retten til forsvarer og en rettferdig rettssak.",
    "forsvarer": "En advokat som hjelper og forsvarer den som er mistenkt eller tiltalt i en straffesak.",
    "Den europeiske menneskerettskonvensjonen": "En avtale fra 1950 mellom landene i Europarådet om menneskerettigheter. Forkortes EMK. Den er en del av norsk lov.",
    "Magna Carta": "Et dokument fra 1215 der kongen av England ga adelen rettigheter og godtok at også kongen måtte følge loven.",
    "enevelde": "En styreform der kongen har all makt alene.",
    "opplysningstiden": "En periode på 1700-tallet da filosofer la vekt på fornuft, frihet og menneskerettigheter.",
    "maktfordelingsprinsippet": "Prinsippet om at statens makt skal deles mellom en lovgivende, en utøvende og en dømmende makt.",
    "Grunnloven": "Norges øverste lov, vedtatt på Eidsvoll i 1814. Den fordeler makten og gir innbyggerne rettigheter.",
    "trinnhøydeprinsippet": "Regelen om at Grunnloven står over vanlige lover, og at vanlige lover står over forskrifter.",
    "lovgivende makt": "Den makten som vedtar lovene. I Norge er det Stortinget.",
    "utøvende makt": "Den makten som styrer landet og setter lovene ut i livet. I Norge er det regjeringen.",
    "dømmende makt": "Den makten som avgjør rettssaker. I Norge er det domstolene.",
    "parlamentarismen": "Ordningen der regjeringen må ha tillit fra et flertall i nasjonalforsamlingen (Stortinget) for å kunne sitte.",
    "pluralistisk": "Et samfunn der makten er spredt på mange ulike grupper og organisasjoner.",
    "menneskerettigheter": "Rettigheter alle mennesker har, uansett hvem de er og hvor de bor, for eksempel retten til liv og ytringsfrihet.",
    "lov": "En skreven regel som Stortinget har vedtatt, og som gjelder for alle.",
    "anke": "Å be en høyere domstol om å behandle en sak på nytt.",
    "prejudikat": "En dom fra Høyesterett som blir et mønster for hvordan lignende saker skal avgjøres senere.",
    "prøvingsretten": "Domstolenes rett og plikt til å kontrollere om lover og vedtak er i tråd med Grunnloven.",
    "diktatur": "En styreform der én person eller en liten gruppe har all makt, uten frie valg.",
    "rettsliggjøring": "At stadig flere spørsmål blir avgjort av domstoler og jurister i stedet for av folkevalgte politikere.",
    "justismord": "At en uskyldig person blir dømt for en forbrytelse."
  },

  sammendrag: [
    "En rettsstat er en stat der også myndighetene må følge lovene. Det motsatte er en politistat.",
    "Viktige prinsipper er likhet for loven, lovlighetsprinsippet, uavhengige domstoler og at man er uskyldig til det motsatte er bevist.",
    "Ideen er gammel: Romerretten, Magna Carta (1215) og Magnus Lagabøtes landslov (1274) er viktige steg.",
    "Montesquieu beskrev i 1748 maktfordelingsprinsippet: Makten skal deles i en lovgivende, en utøvende og en dømmende del.",
    "Grunnloven fra 1814 er Norges øverste lov. Den fordeler makten og har siden 2014 et eget kapittel om menneskerettigheter.",
    "Grunnloven er vanskeligere å endre enn vanlige lover: Det krever to tredels flertall og et nytt storting etter valg.",
    "Norge har tre nivåer av domstoler: tingretten, lagmannsretten og Høyesterett, som dømmer i siste instans.",
    "Domstolene er uavhengige, og gjennom prøvingsretten kan de kontrollere at Stortinget og regjeringen følger Grunnloven.",
    "Rettsstaten kan svikte og komme under press, også i demokratier. Derfor må den passes på."
  ],

  oppgaver: {
    1: {
      finn: [
        "Hva er en rettsstat, og hva er det motsatte?",
        "Hva het boka til Montesquieu, og når kom den ut?",
        "Hvilke tre statsmakter har vi i Norge, og hvem har hver av dem?",
        "Hva heter de tre nivåene av domstoler i Norge?",
        "Når fikk Grunnloven et eget kapittel om menneskerettigheter?",
        "Hvor mange dommere har Høyesterett?"
      ],
      forsta: [
        "Forklar med egne ord hva «likhet for loven» betyr.",
        "Forklar forskjellen på en straffesak og en sivil sak.",
        "Forklar hva trinnhøydeprinsippet betyr."
      ],
      diskuter: [
        { tekst: "Hvilke rettigheter har dere som elever på skolen? Lag en liste sammen.", partner: true },
        { tekst: "Hvorfor tror dere Montesquieu mente at makten burde deles?", partner: true }
      ]
    },
    2: {
      finn: [
        "Finn fire prinsipper rettsstaten bygger på.",
        "Finn tre eksempler fra historien på steg mot rettsstaten før 1814.",
        "Finn tre måter Grunnloven beskytter domstolenes uavhengighet på.",
        "Finn tre steder du kan klage hvis du mener rettighetene dine er brutt."
      ],
      forsta: [
        "Forklar hvorfor det er viktig at domstolene er uavhengige av regjeringen.",
        "Forklar hvordan en lov blir til, og hvordan det er annerledes å endre Grunnloven.",
        "Forklar hva prøvingsretten er, og hvorfor den gjør domstolene til en virkelig statsmakt.",
        "Forklar hvorfor maktfordelingen i Norge ikke er helt streng."
      ],
      diskuter: [
        { tekst: "Er det verre at en uskyldig blir dømt, enn at en skyldig går fri? Diskuter.", partner: true },
        { tekst: "Bør det være vanskelig eller lett å endre Grunnloven? Diskuter fordeler og ulemper.", partner: true }
      ]
    },
    3: {
      finn: [
        "Bruk minst tre avsnitt til å forklare hvorfor rettsstaten er viktig for demokratiet.",
        "Lag en tidslinje fra 1215 til i dag med de viktigste stegene i utviklingen av rettsstaten i Norge og Europa. Forklar hvert steg med én setning."
      ],
      forsta: [
        "Sammenlign rettssikkerheten i Norge med et land som ikke er en rettsstat. Hva kan konsekvensene være for vanlige folk?",
        "Forklar hvordan ideene til Montesquieu kan spores i Grunnloven i dag."
      ],
      diskuter: [
        "«Flertallet bør alltid få bestemme.» Drøft påstanden i lys av rettsstatens prinsipper.",
        "Drøft påstanden: «Dommere som ikke er valgt av folket, bør ikke kunne sette til side lover som Stortinget har vedtatt.»",
        "Eksamensøving: Lag en god problemstilling om rettsstaten. Skriv tre punkter du ville tatt med."
      ]
    }
  },

  kobletTil: ["sf9-kriminalitet-straff", "sf8-demokratiet-i-norge", "sf8-1814-grunnloven", "sf8-opplysningstiden", "sf10-demokrati-diktatur", "sf10-fn-menneskerettigheter", "en8-democracy-britain"],

  kilder: [
    { tittel: "Store norske leksikon: rettsstat", url: "https://snl.no/rettsstat" },
    { tittel: "Store norske leksikon: maktfordelingsprinsippet", url: "https://snl.no/maktfordelingsprinsippet" },
    { tittel: "Store norske leksikon: Grunnlova", url: "https://snl.no/Grunnlova" },
    { tittel: "Store norske leksikon: rettsvesen i Norge", url: "https://snl.no/rettsvesen_i_Norge" },
    { tittel: "Store norske leksikon: domstol", url: "https://snl.no/domstol" },
    { tittel: "Store norske leksikon: Høgsterett", url: "https://snl.no/H%C3%B8gsterett" },
    { tittel: "Domstolene i Norge", url: "https://www.domstol.no/" },
    { tittel: "Barneombudet: barnekonvensjonen", url: "https://www.barneombudet.no/barnekonvensjonen" },
    { tittel: "NDLA: søk på «rettsstaten»", url: "https://ndla.no/search?query=rettsstaten" }
  ],

  kontroller: [
    "Grunnloven vedtatt 16.5.1814, datert og underskrevet 17.5.1814; 121 paragrafer i seks kapitler (A–F).",
    "Lovvedtak behandles to ganger med minst tre dagers mellomrom (Grl. § 76). Grunnlovsendring (§ 121): forslag i én periode, vedtak i neste storting, 2/3 til stede og 2/3 flertall; endret mer enn 300 ganger. USA: 27 endringer. Danmark: ikke endret siden 1953.",
    "Menneskerettighetskapittel E fra 2014: § 93 liv/tortur, § 95 rettferdig rettergang, § 98 likhet, § 100 ytringsfrihet, § 102 privatliv, § 104 barn, § 108 samisk kultur, § 109 utdanning, § 112 miljø.",
    "28 tingretter fra 10.6.2025; seks lagmannsretter; Høyesterett 20 dommere (feb. 2026), justitiarius Toril Marie Øie; litt over 100 saker i året; avdeling 5, storkammer 11, plenum alle; dissens i om lag 20 prosent; begrunnelser offentlige fra 1864.",
    "Grunnlovsendringer 21.5.2024: tingrett og lagmannsrett inn i § 87, maks 22 høyesterettsdommere (§ 88), dommere kan ikke avsettes før 70 år unntatt ved dom, Domstoladministrasjonen grunnlovfestet.",
    "Prøvingsretten: første lovprøving 1822 (SNL Høgsterett); Kløfta-dommen 1976; Grl. § 89. SNL oppgir 2014 i én artikkel og 2015 i en annen – sjekk årstall (vedtatt i Stortinget 2015).",
    "Domstoladministrasjonen (Trondheim) fra 2002. Kommisjonen for gjenopptakelse av straffesaker 2004.",
    "Lilly Bølviken første kvinnelige høyesterettsdommer 1968; første avdeling med bare kvinner 2004.",
    "Magnus Lagabøtes landslov 1274, bylov 1276. Montesquieu «De l'esprit des lois» 1748; Locke «Two Treatises of Government» 1689.",
    "Fritz Moen: dømt 1978 og 1981; frifunnet for Torunn Finstad-drapet 2004, for Sigrid Heggheim-drapet 2006 (posthumt); døde 2005.",
    "Sjekk at kildelenkene fungerer."
  ]
};
