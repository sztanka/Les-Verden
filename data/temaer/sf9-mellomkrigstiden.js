/* Tema: Mellomkrigstiden (samfunnsfag – historie, 9. trinn)
   Formatering: se forklaringen øverst i sf8-industrielle-revolusjonen.js
   Flyttet fra 10. trinn (sf10-mellomkrigstiden) og bygd ut desember 2026 med fem deler og tekst på tre nivåer
   (lett / vanlig / utfordring). Gamle lenker sendes videre via LV.gamleIder i assets/felles.js.
   Innholdet følger lærerens presentasjoner «Den økonomiske verdenskrisen», «Hitler og Mussolini – nazisme og
   fascisme» og «Mot ny krig».
   Faktagrunnlag: Store norske leksikon (mellomkrigstiden, Wall Street-krakket i 1929, den store depresjonen,
   Fascismen i Italia, Benito Mussolini, NSDAP, Adolf Hitler, Anschluss, appeasement, Münchenavtalen,
   Neville Chamberlain). Bare brukt som faktagrunnlag – all tekst er skrevet med egne ord.
   Bildene (data/bilder.js) har fri lisens: falt i det fri, CC BY-SA eller «ingen kjente begrensninger». */

window.LV = window.LV || {};
window.LV.tema = {
  id: "sf9-mellomkrigstiden",
  fag: "samfunnsfag",
  trinn: 9,
  sprak: "nb",
  tittel: "Mellomkrigstiden",

  ingress: "Da første verdenskrig sluttet i 1918, håpet mange at det hadde vært «krigen som skulle avslutte alle kriger». Bare 21 år senere var verden i krig igjen. I mellomtiden danset amerikanerne charleston og kjøpte aksjer på lån, gangstere tjente seg rike på forbudt sprit, og børsen i New York krasjet. I Italia tok Benito Mussolini makten med svartskjortene sine, og i Tyskland gikk pengene i oppløsning før Adolf Hitler ble rikskansler. Storbritannia og Frankrike ga etter for kravene hans, i håp om å bevare freden. I dette temaet følger du veien fra én verdenskrig til den neste – og ser hvordan Norge klarte seg i de harde årene.",

  maal: [
    "beskrive de glade tjueårene i USA, forbudstiden og den organiserte kriminaliteten",
    "forklare årsaker til børskrakket i 1929, og hvordan den store depresjonen spredte seg til resten av verden",
    "forklare hvorfor fascismen vokste fram i Italia, og hvordan Mussolini gjorde landet til et diktatur",
    "forklare hvordan Versaillestraktaten, hyperinflasjonen i 1923 og verdenskrisen bidro til at Hitler kom til makten",
    "beskrive appeasement-politikken og drøfte om den kunne ha hindret andre verdenskrig",
    "beskrive hvordan mellomkrigstiden var i Norge"
  ],

  startsporsmal: "Tenk deg at pengene i lommeboka di var verdt halvparten så mye i morgen – og bare en brøkdel i neste uke. Hva ville du gjort? Og hvem ville du stolt på?",

  avsnitt: [
    // =========================================================
    // DEL 1: EN UROLIG FRED
    // =========================================================
    {
      del: "En urolig fred",
      tittel: "En fred som ikke ga ro",
      lett: [
        "[[Mellomkrigstiden]] er tiden mellom de to verdenskrigene, fra **1918 til 1939**.",
        "Etter første verdenskrig var mange land ødelagt. Millioner av soldater var døde eller skadet. Mange kom hjem og fant ingen jobb.",
        "Samtidig spredte **spanskesyken** seg over hele verden. Den drepte flere enn krigen.",
        "Tyskland tapte krigen og måtte godta en hard fred: [[Versaillestraktaten]]. Mange tyskere ble sinte og bitre."
      ],
      tekst: [
        "[[Mellomkrigstiden]] er de drøyt tjue årene mellom slutten av første verdenskrig i november 1918 og utbruddet av andre verdenskrig i september 1939. Perioden begynte med håp om varig fred, men endte i en ny og enda større krig.",
        "Krigen hadde satt dype spor. Millioner av soldater var drept, og mange av dem som kom hjem, var skadet både fysisk og psykisk. Mange fant ingen jobb. Kvinner hadde tatt over mange av mennenes jobber under krigen, og mange ville ikke tilbake til livet bare i hjemmet. Samtidig herjet **spanskesyken**, en influensapandemi som drepte mellom 20 og 50 millioner mennesker i 1918–1920 – flere enn selve krigen.",
        "Ved fredskonferansen i Paris i 1919 bestemte seierherrene vilkårene for freden. Den viktigste avtalen, [[Versaillestraktaten]], ga Tyskland skylden for krigen og påla landet å gi fra seg land, ruste ned og betale enorme [[krigserstatninger|krigserstatning]]. Store imperier gikk i oppløsning, og mange nye stater ble opprettet. For å hindre nye kriger ble [[Folkeforbundet]] stiftet i 1920. Men mange var misfornøyde med freden – ikke bare taperne, men også noen av vinnerne, som Italia."
      ],
      utfordring: [
        "Historikere peker ofte på at freden etter første verdenskrig bar i seg spirene til nye konflikter. Tyskerne opplevde Versaillestraktaten som et **diktat** – en fred de ble tvunget til å godta uten å få forhandle. Mange mente at den tyske hæren egentlig ikke var slått, og at nederlaget skyldtes forrædere på hjemmefronten. Denne løgnen ble kalt **dolkestøtlegenden**, og den ble senere brukt av nazistene mot sosialister, liberale og jøder.",
        "Den russiske revolusjonen i 1917 skapte dessuten frykt for kommunisme i mange vestlige land. Arbeiderbevegelsen var splittet mellom moderate sosialdemokrater som godtok demokratiet, og kommunister som ville ha revolusjon. Frykten for revolusjon ble en viktig grunn til at mange i middelklassen og blant de rike støttet fascistiske bevegelser.",
        "Folkeforbundet hadde verken egen hær eller makt til å tvinge medlemmene. USA ble aldri med, og Tyskland og Sovjetunionen var lenge holdt utenfor. Da diktaturene begynte å bryte avtaler på 1930-tallet, sto Folkeforbundet nesten maktesløst."
      ],
      stoppOgTenk: "Hvorfor tror du mange tyskere ble sinte på Versaillestraktaten? Ville du blitt det?"
    },

    // =========================================================
    // DEL 2: USA – FRA GLADE TJUEÅR TIL HARDE TRETTIÅR
    // =========================================================
    {
      del: "USA – fra glade tjueår til harde trettiår",
      tittel: "De glade tjueårene",
      lett: [
        "USA kom styrket ut av første verdenskrig. På 1920-tallet ble mange amerikanere rikere.",
        "Folk kjøpte **biler, radioer og kjøleskap**. Mange kjøpte på **avbetaling** – de betalte litt hver måned.",
        "Det var fest og moro: **jazz**, **kino** og dansen **charleston**.",
        "Perioden kalles [[de glade tjueårene]]."
      ],
      tekst: [
        "USA hadde kommet sent inn i første verdenskrig, og ingen kamper hadde foregått på amerikansk jord. Etter krigen var USA verdens rikeste land. Storbritannia og Frankrike skyldte amerikanerne store summer, og amerikanske banker lånte ut penger til gjenoppbyggingen i Europa. Fra 1923 og fram til 1929 vokste økonomien raskt. Perioden kalles [[de glade tjueårene]] – på engelsk «the Roaring Twenties».",
        "Nye varer ble vanlige i mange hjem: biler, radioer, telefoner, støvsugere og kjøleskap. Bilfabrikken til Henry Ford brukte samlebånd, og bilen ble så billig at vanlige arbeidere kunne kjøpe den. Mange handlet på **kreditt** eller **avbetaling**: De fikk varen med en gang og betalte litt hver måned. Det holdt hjulene i gang, men gjorde også at mange fikk gjeld.",
        "Det var også en tid med nye tanker og ny livsstil. **Jazzen** spredte seg fra afroamerikanske miljøer i sør til hele landet, og folk danset **charleston**. Kinoene trakk millioner, og fra 1927 kom de første lydfilmene. Amerikanske kvinner fikk stemmerett i 1920. Unge kvinner – kalt **flappers** – klippet håret kort, gikk i korte kjoler og røykte og danset offentlig, noe som sjokkerte mange eldre."
      ],
      utfordring: [
        "De glade tjueårene var ikke glade for alle. Bøndene slet med lave priser gjennom hele tiåret, og mange arbeidere tjente for lite til å ta del i forbruksfesten. Afroamerikanere i sørstatene levde under raseskillelover, og Ku Klux Klan hadde millioner av medlemmer midt på 1920-tallet.",
        "Mye av veksten var bygget på **lån**. Både forbrukere, bedrifter og aksjespekulanter lånte penger i forventning om at alt bare ville fortsette å gå oppover. Når så mange er avhengige av lån, blir økonomien sårbar: Hvis noe går galt, kan krisen spre seg raskt.",
        "Også Europa fikk sine glade år. Etter at problemene med de tyske krigserstatningene ble løst i 1924, vokste økonomien flere steder, og byer som Berlin og Paris ble kjent for kunst, jazz og natteliv. Men oppgangen i Europa var skjør, fordi mye av den var finansiert med amerikanske lån."
      ]
    },
    {
      del: "USA – fra glade tjueår til harde trettiår",
      tittel: "Forbudstiden",
      lett: [
        "Fra **1920 til 1933** var det forbudt å lage og selge alkohol i USA. Det kalles [[forbudstiden]].",
        "Men mange ville fortsatt drikke. Det ble **smuglet** sprit inn i landet, og folk drakk på hemmelige barer.",
        "Kriminelle tjente mye penger på å selge forbudt alkohol."
      ],
      tekst: [
        "I 1920 innførte USA et forbud mot å lage, selge og frakte alkohol. Forbudet ble skrevet inn i grunnloven. Bak forbudet sto [[avholdsbevegelsen]], som i mange år hadde kjempet mot alkohol. De mente at drikking ødela familier, skapte vold og fattigdom og gjorde arbeiderne dårligere. Mange håpet at forbudet ville gi et sunnere og tryggere samfunn. Perioden fram til 1933 kalles [[forbudstiden]] – på engelsk «Prohibition».",
        "Men millioner av amerikanere ville fortsatt drikke. Sprit ble smuglet inn fra Canada, Mexico og Karibia, og mange laget sin egen hjemmebrent – noen ganger så dårlig at folk ble blinde eller døde av den. I byene åpnet det tusenvis av hemmelige barer, kalt **speakeasies**, der man måtte hviske et passord for å komme inn.",
        "Den ulovlige handelen ble en gullgruve for kriminelle. Gjenger organiserte seg i store nettverk som styrte smugling, barer, gambling og bestikkelser. Det var starten på den moderne [[organiserte kriminaliteten|organisert kriminalitet]] i USA. I 1933 ble forbudet opphevet igjen."
      ],
      utfordring: [
        "Forbudstiden er et kjent eksempel på at en lov kan få helt andre følger enn den var ment å få. Alkoholforbruket gikk trolig ned, særlig i starten. Men forbudet skapte et enormt ulovlig marked, og myndighetene mistet store skatteinntekter. Når mange vanlige folk bryter en lov, kan respekten for lover generelt svekkes.",
        "Politi og dommere ble bestukket av gjengene, og mange mente at forbudet gjorde mer skade enn nytte. Da depresjonen kom, ble det også et viktig argument at lovlig alkohol ville gi staten skatteinntekter og folk jobber.",
        "Også **Norge** hadde forbud. Fra 1916 var det forbudt å selge brennevin, og forbudet ble gjort permanent etter en folkeavstemning i 1919. Også her blomstret smugling og hjemmebrenning. Etter en ny folkeavstemning i 1926 ble brennevinsforbudet opphevet året etter."
      ],
      stoppOgTenk: "Kan en lov gjøre et problem verre? Finner du eksempler fra i dag?"
    },
    {
      del: "USA – fra glade tjueår til harde trettiår",
      tittel: "Al Capone og gangsterne i Chicago",
      lett: [
        "**Al Capone** var den mest kjente gangsteren i forbudstiden. Han styrte en stor kriminell gjeng i **Chicago**.",
        "Han tjente millioner på å selge forbudt alkohol. Gjengene kjempet mot hverandre, og mange ble drept.",
        "Politiet klarte ikke å bevise drapene. Men i **1931** ble Capone dømt for å ikke ha betalt **skatt**. Han måtte i fengsel i 11 år."
      ],
      tekst: [
        "Den mest kjente gangsteren fra forbudstiden er **Al Capone** (1899–1947). Han vokste opp i en italiensk innvandrerfamilie i New York, men flyttet til Chicago og tok over en av byens mektigste gjenger på midten av 1920-tallet. Gjengen tjente enorme summer på smuglersprit, barer, gambling og bordeller. Capone bestakk politifolk, dommere og politikere, og i mange år virket han urørlig.",
        "Konkurransen mellom gjengene var brutal. Hundrevis av mennesker ble drept i gjengkriger i Chicago. Mest kjent er **Valentinsdagsmassakren** 14. februar 1929, da sju menn fra en rivaliserende gjeng ble skutt i en garasje. Mange mente at Capone sto bak, men det ble aldri bevist.",
        "Til slutt var det ikke drap, men regnskap som felte ham. Myndighetene kunne vise at Capone hadde enorme inntekter som han aldri hadde betalt skatt av. I 1931 ble han dømt til 11 års fengsel for skattesvik. Han satt blant annet i det kjente fengselet Alcatraz og ble løslatt syk i 1939."
      ],
      utfordring: [
        "Mange amerikanere så på Capone med en blanding av frykt og beundring. Han ga seg ut for å være en forretningsmann som bare solgte folk det de ville ha, og under depresjonen åpnet han suppekjøkken for arbeidsløse i Chicago. Avisene skrev om ham som en kjendis. Det viser hvordan kriminelle kan bruke medier og velgjørenhet til å bygge et bedre bilde av seg selv.",
        "Saken mot Capone førte til at myndighetene begynte å bruke nye metoder mot organisert kriminalitet: å følge pengene. Den metoden brukes fortsatt – politiet etterforsker hvitvasking og skattesvik for å ta ledere som selv aldri er på åstedet.",
        "Gangsterne fra forbudstiden har vært gjenstand for mange filmer og serier. Når vi ser slike framstillinger, er det lurt å huske at de ofte gjør gangsterne mer spennende og glamorøse enn de var – og at ofrene sjelden får like stor plass."
      ]
    },
    {
      del: "USA – fra glade tjueår til harde trettiår",
      tittel: "Krakket på Wall Street",
      lett: [
        "På slutten av 1920-tallet kjøpte mange amerikanere **aksjer**. De lånte ofte penger for å kjøpe dem.",
        "Prisene på aksjene steg og steg. Men i **oktober 1929** fikk folk panikk og ville selge alle aksjene samtidig.",
        "Da stupte prisene. Det kalles [[børskrakket|børskrakk]] på Wall Street. Mange mistet alt de eide."
      ],
      tekst: [
        "En [[aksje]] er en liten eierandel i en bedrift. Når det går godt for bedriften, stiger verdien av aksjen. På slutten av 1920-tallet ble det nesten en mani å kjøpe aksjer i USA. Prisene steg til rekordhøyder, og mange kjøpte ikke fordi bedriftene var gode, men fordi de regnet med å kunne selge dyrere senere. Det kalles [[spekulasjon]]. Ofte var to tredjedeler av aksjekjøpene finansiert med lån.",
        "I oktober 1929 begynte tilliten å sprekke. Torsdag 24. oktober – **den svarte torsdagen** – fikk mange panikk og ville selge. Bankfolk prøvde å stanse fallet ved å kjøpe aksjer, men tirsdag 29. oktober – **den svarte tirsdagen** – ble over 16 millioner aksjer solgt på børsen i New York på én dag. På få dager mistet det amerikanske aksjemarkedet nesten halvparten av verdien.",
        "Fallet fortsatte i nesten tre år. Sommeren 1932 hadde aksjene mistet nesten 90 prosent av verdien fra toppen i 1929. Det tok helt til 1954 før kursene var tilbake på samme nivå. Krakket på Wall Street regnes som startskuddet for [[den store depresjonen]]."
      ],
      utfordring: [
        "Bare rundt én prosent av amerikanerne eide aksjer i 1929. Likevel fikk krakket enorme følger, fordi hele økonomien var vevd sammen gjennom lån. De som hadde lånt for å kjøpe aksjer, kunne ikke betale tilbake. Bankene som hadde lånt dem penger, tapte. Folk ble redde og stormet bankene for å ta ut sparepengene sine, og tusenvis av banker gikk konkurs.",
        "Når en pris stiger fordi alle tror den skal stige, kaller økonomer det en **boble**. Bobler kan vare lenge, men før eller siden sprekker de. Lignende bobler har skjedd mange ganger senere, for eksempel med boligprisene før finanskrisen i 2008.",
        "Historikere er ikke helt enige om hvor stor rolle selve krakket spilte. Mange mener at det var det som skjedde etterpå, som gjorde krisen så dyp: Myndighetene i USA strammet inn i stedet for å hjelpe økonomien i gang, sentralbanken holdt renten høy, og i 1930 innførte USA høy toll på varer fra utlandet. Andre land svarte med det samme, og verdenshandelen falt kraftig."
      ],
      stoppOgTenk: "Hvorfor kan det være farlig å låne penger for å kjøpe noe du håper skal stige i verdi?"
    },
    {
      del: "USA – fra glade tjueår til harde trettiår",
      tittel: "Den store depresjonen",
      lett: [
        "Etter krakket gikk mange **banker og bedrifter konkurs**. Millioner mistet jobben.",
        "I **1933** var **hver fjerde** amerikaner uten arbeid. Mange mistet huset sitt og bodde i hytter av skrot.",
        "Krisen spredte seg til **Europa** og resten av verden. Den kalles [[den store depresjonen]] eller **de harde trettiårene**.",
        "President **Franklin D. Roosevelt** startet [[New Deal]]. Staten satte i gang arbeid for å hjelpe folk."
      ],
      tekst: [
        "Etter krakket kom en ond sirkel. Folk mistet sparepengene sine og sluttet å kjøpe varer. Bedriftene solgte mindre og måtte si opp folk. De arbeidsløse hadde enda mindre å handle for, og flere bedrifter gikk konkurs. Det fantes nesten ingen arbeidsledighetstrygd. I 1929 var 1,5 millioner amerikanere arbeidsløse. I mars 1933 var tallet 14,5 millioner – **hver fjerde** arbeider sto uten jobb.",
        "Mange mistet hjemmene sine og bodde i leirer av skur og papp i utkanten av byene. Leirene ble kalt **Hoovervilles**, etter president Herbert Hoover, som mange mente gjorde for lite. Samtidig rammet tørke og store sandstormer prærien i Midtvesten – den såkalte **Dust Bowl**. Hundretusener av bondefamilier mistet alt og dro vestover på jakt etter arbeid.",
        "I 1932 vant **Franklin D. Roosevelt** presidentvalget med løftet om en [[New Deal]] – en «ny giv». Staten satte i gang store byggeprosjekter som veier, demninger og skoler for å skape arbeid, og innførte blant annet pensjon og arbeidsledighetstrygd. Krisen spredte seg raskt til Europa. Amerikanske banker krevde lånene sine tilbake, og handelen mellom landene falt. Særlig hardt gikk det ut over **Tyskland**."
      ],
      utfordring: [
        "Den store depresjonen regnes som den største økonomiske krisen i verdenshistorien. Verdens samlede produksjon falt med rundt 15 prosent fra 1929 til 1932, og i USA falt den med opptil 30 prosent. I Storbritannia var en fjerdedel av arbeidsstyrken arbeidsløs i 1933, i Tyskland rundt en tredjedel.",
        "Krisen forandret synet på hva staten skal gjøre. Den britiske økonomen John Maynard Keynes mente at staten bør bruke mer penger i nedgangstider for å holde folk i arbeid, i stedet for å spare. Tankene hans fikk stor betydning for økonomisk politikk etter 1945, også i Norge.",
        "Depresjonen fikk også store politiske følger. I mange land mistet folk troen på at demokratiet kunne løse problemene, og ytterliggående partier på både venstre- og høyresiden vokste. Sovjetunionen ble lite rammet, fordi landet hadde en planøkonomi og lite handel og lån med vestlige land – noe kommunistene brukte i propagandaen sin."
      ]
    },

    // =========================================================
    // DEL 3: ITALIA – MUSSOLINI OG FASCISMEN
    // =========================================================
    {
      del: "Italia – Mussolini og fascismen",
      tittel: "Italia etter første verdenskrig",
      lett: [
        "Italia var på **vinnersiden** i første verdenskrig. Over **600 000** italienske soldater døde.",
        "Italia hadde fått løfte om mye nytt land. Men etter krigen fikk landet mindre enn det var lovet. Mange snakket om en **«lemlestet seier»**.",
        "Økonomien var dårlig. Mange var arbeidsløse, og prisene steg.",
        "Arbeidere streiket og tok over fabrikker. Mange rike var redde for en **revolusjon** som i Russland."
      ],
      tekst: [
        "Italia gikk inn i første verdenskrig på de alliertes side i 1915. I en hemmelig avtale var landet blitt lovet store landområder fra Østerrike-Ungarn. Krigen ble svært blodig, og over 600 000 italienske soldater falt. Da fredsavtalene ble laget, fikk Italia noe av det som var lovet, men ikke alt. Mange italienere mente at landet var blitt snytt, og snakket om en **«lemlestet seier»**.",
        "Økonomien var i dårlig forfatning. Staten hadde stor gjeld, prisene steg raskt, og mange hjemvendte soldater fant ingen jobb. I 1919 og 1920 var det store streiker. Arbeidere okkuperte fabrikker, og jordløse landarbeidere tok over jord. Sosialistene ble det største partiet ved valget i 1919, og mange i middelklassen og blant godseierne og fabrikkeierne var livredde for en revolusjon som i Russland.",
        "Regjeringene var svake og byttet ofte. De greide verken å skape orden eller å løse de økonomiske problemene. Mange mistet troen på at demokratiet kunne styre landet. I denne situasjonen fikk en ny bevegelse vind i seilene: [[fascismen|fascisme]]."
      ],
      utfordring: [
        "Italia hadde bare vært samlet som én stat siden 1861–1870. Den unge staten hadde mange problemer: store forskjeller mellom det industrialiserte nord og det fattige sør, konflikt med paven etter at Roma ble innlemmet i 1870, og ydmykende nederlag som da Italia tapte mot Etiopia i 1896. Mange italienere drømte om å gjenreise storheten fra Romerriket.",
        "Forventningene steg raskere enn staten klarte å oppfylle dem. Gapet mellom drømmen om et stort og mektig Italia og virkeligheten med fattigdom, splittelse og svake regjeringer skapte grobunn for sinne og misnøye.",
        "Situasjonen i Italia etter krigen ligner på situasjonen i Tyskland på flere måter: en følelse av nasjonal ydmykelse, økonomisk krise, politisk vold og frykt for kommunisme. Forskjellen var at Italia hadde vært på vinnersiden. Det viser at også seierherrene kunne bli misfornøyde med freden."
      ],
      stoppOgTenk: "Italia var på vinnersiden i krigen. Hvorfor ble likevel så mange italienere misfornøyde?"
    },
    {
      del: "Italia – Mussolini og fascismen",
      tittel: "Hva er fascisme?",
      lett: [
        "[[Fascismen|fascisme]] er en ideologi som sier at **nasjonen er viktigere enn enkeltmennesket**.",
        "Fascister vil ha **én sterk leder** og ett parti. De er **mot demokrati** og mot kommunisme.",
        "Ordet kommer av latin **«fasces»**: en bunt med stokker og en øks. Én stokk er lett å knekke, men en hel bunt er sterk.",
        "Nazismen i Tyskland lignet på fascismen. Men nazistene la i tillegg stor vekt på **rase** og **jødehat**."
      ],
      tekst: [
        "Ordet [[fascismen|fascisme]] kommer av det latinske «fasces» – en bunt med stokker rundt en øks, som var et maktsymbol i Romerriket. Bunten viste tanken bak fascismen: Hver enkelt er svak, men sammen er folket sterkt. Fascismen satte **nasjonen og staten over enkeltmennesket**. Folket skulle være samlet bak én [[fører]], og det skulle bare finnes ett parti.",
        "Fascistene var mot demokrati, som de mente skapte splittelse og svakhet. De var sterkt mot kommunisme og sosialisme, men også mot liberalisme. De hyllet styrke, disiplin og vold, og de ville gjøre landet stort gjennom opprustning og erobringer. Motstandere skulle knuses, og staten skulle kontrollere aviser, skole, kultur og arbeidsliv. Et samfunn der staten prøver å kontrollere alle sider av livet, kalles [[totalitært|totalitær]].",
        "[[Nazismen|nazisme]] – nasjonalsosialismen – i Tyskland hadde mye til felles med fascismen: én fører, ett parti, nasjonalisme, militarisme og kamp mot demokrati og kommunisme. Men nazismen bygget i tillegg på en [[raselære]] som sa at den såkalte ariske rasen var mer verdt enn andre, og på et sterkt hat mot jøder – [[antisemittisme]]."
      ],
      utfordring: [
        "Fascismen var ikke en ferdig teori, men vokste fram mens bevegelsen kjempet om makten. Mussolini sa selv at fascismen var mer handling enn lære. Ideologien hentet elementer fra både venstre og høyre: Den ville ha en sterk stat som styrte økonomien, men godtok privat eiendom og samarbeidet med industrieiere og godseiere.",
        "Fascisme, nazisme og kommunisme blir ofte sammenlignet. Alle tre endte i **totalitære diktaturer** med ett parti, hemmelig politi, propaganda og fangeleirer. Men målene var forskjellige. Kommunismen ville skape et klasseløst samfunn og var i teorien internasjonal. Fascismen og nazismen var nasjonalistiske og mente at kampen mellom nasjoner – eller raser – var naturlig.",
        "I dag brukes ordet «fascist» ofte som skjellsord om nesten hvem som helst man er uenig med. Historikere er opptatt av å bruke ordet presist, fordi det ellers mister meningen. Det er også en god øvelse å kjenne igjen trekkene ved fascismen: dyrking av én leder, fiendebilder, forakt for demokrati og presse, og bruk av vold mot meningsmotstandere."
      ]
    },
    {
      del: "Italia – Mussolini og fascismen",
      tittel: "Mussolini og svartskjortene",
      lett: [
        "**Benito Mussolini** var først **sosialist** og avisredaktør. Under første verdenskrig ble han nasjonalist.",
        "I **1919** startet han en fascistisk bevegelse i Milano. Medlemmene gikk i svarte skjorter og ble kalt [[svartskjorter|svartskjorte]].",
        "Svartskjortene brukte **vold**. De slo ned sosialister, brente fagforeningskontorer og ødela aviser.",
        "Mange rike og mange i middelklassen støttet dem. De trodde fascistene kunne stoppe kommunismen."
      ],
      tekst: [
        "**Benito Mussolini** (1883–1945) var sønn av en smed og en lærerinne. Som ung var han sosialist, og han ble redaktør for sosialistenes avis «Avanti!». Da første verdenskrig brøt ut, gikk han inn for at Italia skulle delta. Det var stikk i strid med partiets linje, og han ble kastet ut av sosialistpartiet. Han var selv soldat i krigen.",
        "I mars 1919 samlet Mussolini krigsveteraner, nasjonalister og misfornøyde unge menn i Milano og stiftet den første fascistiske bevegelsen. I 1921 ble den til et parti. Fascistene hadde egne væpnede grupper som gikk i svarte skjorter – [[svartskjortene|svartskjorte]]. De angrep streikende arbeidere, brente kontorer for fagforeninger og sosialistiske aviser og tvang politiske motstandere til å drikke lakserolje eller banket dem opp. I årene 1919–1922 kan rundt 3000 mennesker ha blitt drept i politisk vold i Italia.",
        "Mange godseiere, fabrikkeiere og folk i middelklassen så på fascistene som en beskyttelse mot kommunismen. Politiet og hæren grep sjelden inn mot dem. Paradoksalt nok lovet fascistene å skape **ro og orden** – samtidig som de selv sto for mye av volden og uroen."
      ],
      utfordring: [
        "Mussolini var en dyktig taler og journalist og forsto tidlig hvor viktig propaganda og symboler var. Fascistene brukte uniformer, flagg, sanger og den romerske hilsenen med strak arm for å vise samhold og makt. Senere kopierte nazistene mange av disse virkemidlene.",
        "At fascistene både skapte kaos og lovet å rydde opp i det, er et mønster vi ser i flere diktaturers vei til makten. Volden gjorde folk redde og fikk demokratiet til å se svakt ut. Da kunne fascistene presentere seg som de eneste som kunne skape orden.",
        "Det er viktig å merke seg at fascismen aldri hadde flertall i folket da den kom til makten. Ved valget i 1921 fikk fascistene bare 35 av over 500 plasser i nasjonalforsamlingen. De kom til makten fordi de etablerte politikerne og kongen ga dem den, ikke fordi et flertall av velgerne hadde stemt på dem."
      ]
    },
    {
      del: "Italia – Mussolini og fascismen",
      tittel: "Marsjen mot Roma",
      lett: [
        "I **oktober 1922** marsjerte tusenvis av svartskjorter mot Roma. Det kalles [[marsjen mot Roma]].",
        "Kongen kunne ha stoppet dem med hæren. Men han ville ikke.",
        "I stedet ba kongen **Mussolini** bli **statsminister**."
      ],
      tekst: [
        "Høsten 1922 krevde Mussolini å få makten. Han truet med at fascistene ville ta den med makt hvis de ikke fikk den frivillig. I slutten av oktober samlet mellom 25 000 og 30 000 svartskjorter seg for å marsjere mot hovedstaden – [[marsjen mot Roma]].",
        "Fascistene var dårlig bevæpnet, og hæren kunne lett ha stanset dem. Regjeringen ville erklære unntakstilstand, men kong Viktor Emanuel 3. nektet å skrive under. Kanskje fryktet han borgerkrig, kanskje håpet han at fascistene kunne holde sosialistene i sjakk. I stedet ba han Mussolini om å danne regjering. Den 28. oktober 1922 marsjerte svartskjortene inn i Roma, og noen dager senere var Mussolini statsminister – bare 39 år gammel.",
        "Marsjen mot Roma er et eksempel på et **kupp**: Makten ble tatt med trusler om vold, ikke gjennom valg. Men på papiret skjedde det hele lovlig, fordi kongen utnevnte Mussolini."
      ],
      utfordring: [
        "Mussolini selv var ikke med på marsjen. Han ventet i Milano, nær grensen til Sveits, til han fikk beskjed om at kongen ville gi ham makten. Først da tok han nattoget til Roma. Senere gjorde fascistisk propaganda marsjen til en heroisk revolusjon.",
        "Kongens valg har vært mye diskutert. Hadde han latt hæren stanse fascistene, ville Mussolini kanskje aldri kommet til makten. Det viser at enkeltpersoners valg kan få store følger i historien – men også at kongen handlet i en situasjon der mange i eliten ønsket en sterk mann.",
        "Marsjen mot Roma inspirerte andre. Adolf Hitler prøvde å gjøre noe lignende i München året etter, men der mislyktes kuppforsøket."
      ]
    },
    {
      del: "Italia – Mussolini og fascismen",
      tittel: "Il Duce – Italia blir et diktatur",
      lett: [
        "Mussolini ble kalt **«Il Duce»** – føreren.",
        "Han forandret valgloven, og fascistene vant valget i **1924**. Etter hvert ble alle andre partier **forbudt**.",
        "Aviser, radio og film ble **sensurert**. Barn og unge ble med i fascistiske ungdomsorganisasjoner.",
        "I **1935** angrep Italia **Etiopia** i Afrika."
      ],
      tekst: [
        "Da Mussolini ble statsminister, hadde han bare noen få fascister i regjeringen. Men steg for steg samlet han all makt hos seg selv. I 1923 fikk han gjennomført en ny valglov som ga det største partiet to tredjedeler av plassene i nasjonalforsamlingen. Ved valget i 1924 vant fascistene, men valgkampen var preget av vold og juks. Da sosialistlederen **Giacomo Matteotti** protesterte, ble han kidnappet og drept av fascister. I januar 1925 tok Mussolini åpent ansvaret og erklærte i praksis at Italia var et [[diktatur]]. I 1926 ble alle andre partier forbudt.",
        "Mussolini – **«Il Duce»**, føreren – ble dyrket som en helt. Aviser, radio og film ble [[sensurert|sensur]], og det fantes et hemmelig politi. Skolene skulle oppdra barna til gode fascister, og barn og unge ble organisert i fascistiske ungdomsorganisasjoner. I 1929 inngikk Mussolini en avtale med paven, **Lateranavtalen**. Pavens stat, Vatikanstaten, ble et eget land, og katolisismen ble Italias statsreligion. Til gjengjeld støttet kirken regimet.",
        "Mussolini satte i gang store byggeprosjekter, tørket ut myrer og skapte arbeidsplasser. Men økonomien var svak, og under verdenskrisen søkte han å få folket til å glemme problemene med krig og erobringer. I 1935 angrep Italia **Etiopia**, et av få afrikanske land som ikke var kolonisert. Folkeforbundet innførte sanksjoner, men de var svake. Hitler støttet Mussolini, og i 1936 knyttet Italia og Tyskland seg sammen i det som ble kalt **aksen Roma–Berlin**."
      ],
      utfordring: [
        "Mussolinis diktatur var mindre totalt enn Hitlers og Stalins. Kongen ble sittende, kirken beholdt mye makt, og hæren og industrien hadde stor innflytelse. Likevel ble motstandere fengslet eller sendt i eksil på avsidesliggende øyer, og fra 1938 innførte også Italia lover mot jøder etter tysk mønster.",
        "Krigen i Etiopia var brutal. Italienske styrker brukte giftgass mot både soldater og sivile, i strid med internasjonale avtaler. Folkeforbundets svake reaksjon viste diktatorene at de kunne bryte avtaler uten å møte stor motstand – en lærdom Hitler tok med seg.",
        "Etter at Italia gikk inn i andre verdenskrig på Tysklands side i 1940, gikk det dårlig. Mussolini ble avsatt i 1943 og ble drept av italienske motstandsfolk i april 1945, noen dager før krigen i Europa var slutt."
      ],
      stoppOgTenk: "Mussolini kom til makten lovlig, men ble diktator. Hvilke steg tok han på veien?"
    },

    // =========================================================
    // DEL 4: TYSKLAND – HITLERS VEI TIL MAKTEN
    // =========================================================
    {
      del: "Tyskland – Hitlers vei til makten",
      tittel: "Weimarrepublikken og Versaillestraktaten",
      lett: [
        "Etter krigen ble Tyskland en **republikk** og et **demokrati**. Den kalles [[Weimarrepublikken]].",
        "Tyskland måtte godta **Versaillestraktaten**. Landet måtte gi fra seg land, ha en liten hær og betale store [[krigserstatninger|krigserstatning]].",
        "Mange tyskere var sinte. De ga **demokratiet** skylden for den harde freden.",
        "Det var mye uro. Både kommunister og ytterliggående nasjonalister prøvde å ta makten."
      ],
      tekst: [
        "Da Tyskland tapte krigen i 1918, gikk keiseren av og flyktet. Landet ble en republikk med en demokratisk grunnlov som ble vedtatt i byen Weimar i 1919. Derfor kalles den [[Weimarrepublikken]]. Det nye demokratiet hadde stemmerett for både menn og kvinner og mange rettigheter for innbyggerne.",
        "Men demokratiet fikk en vanskelig start. Det var de nye demokratiske politikerne som måtte skrive under på Versaillestraktaten. Tyskland ble gitt skylden for krigen og måtte avstå rundt en åttendedel av landområdet sitt, blant annet Alsace-Lorraine til Frankrike og områder i øst til Polen. Alle koloniene gikk tapt. Hæren ble begrenset til 100 000 mann, og landet fikk ikke ha flyvåpen, ubåter eller stridsvogner. Rhinland ved grensen til Frankrike skulle være fritt for tyske soldater. I 1921 ble krigserstatningene satt til 132 milliarder gullmark – en enorm sum.",
        "Mange tyskere mente freden var urettferdig og ydmykende, og de ga demokratene skylden. Samtidig var det uro fra begge sider: Kommunister prøvde å gjennomføre revolusjon, og ytterliggående nasjonalister og tidligere soldater forsøkte kupp og drepte politikere. Mange tyskere fikk aldri tillit til det nye demokratiet."
      ],
      utfordring: [
        "Historikere diskuterer fortsatt hvor hard Versaillestraktaten egentlig var. Tyskland mistet land og penger, men landet ble ikke delt opp, og industrien var stort sett intakt. Noen mener at traktaten var for hard til å bli godtatt, men for mild til å hindre Tyskland i å bli sterkt igjen.",
        "Vel så viktig som selve vilkårene var hvordan tyskerne **opplevde** dem. Fordi krigen aldri hadde nådd tysk jord, og fordi propagandaen hadde lovet seier til det siste, kom nederlaget som et sjokk. Dolkestøtlegenden ga en enkel forklaring: Tyskland var forrådt innenfra. Den gjorde det lettere å gi demokratene, sosialistene og jødene skylden.",
        "Et demokrati trenger demokrater. I Weimarrepublikken var mange av dommerne, offiserene og embetsmennene fra keisertiden skeptiske til demokratiet. Det gjorde republikken sårbar da krisene kom."
      ]
    },
    {
      del: "Tyskland – Hitlers vei til makten",
      tittel: "Hyperinflasjonen i 1923",
      lett: [
        "I **1923** klarte ikke Tyskland å betale krigserstatningene. Da tok **Frankrike og Belgia** over industriområdet **Ruhr**.",
        "Den tyske staten **trykket mer og mer penger**. Da ble pengene **mindre og mindre verdt**.",
        "Prisene steg flere ganger om dagen. Et brød kunne koste **milliarder** av mark.",
        "Folk som hadde spart penger, mistet alt. Det kalles [[hyperinflasjon]]."
      ],
      tekst: [
        "[[Inflasjon]] betyr at prisene stiger og at pengene blir mindre verdt. [[Hyperinflasjon]] er når inflasjonen kommer helt ut av kontroll. Det skjedde i Tyskland i 1923. Allerede under krigen hadde staten trykket penger for å betale for krigen, og etter krigen fortsatte pengene å miste verdi. Da Tyskland ikke klarte å betale krigserstatningene i tide, rykket franske og belgiske soldater i januar 1923 inn i **Ruhr**, Tysklands viktigste industriområde, for å hente ut kull og varer selv.",
        "Den tyske regjeringen ba arbeiderne i Ruhr om å streike og betalte lønna deres. For å få penger trykket staten bare flere sedler. Resultatet ble katastrofalt. Før krigen kostet én amerikansk dollar rundt fire mark. I november 1923 kostet den 4,2 billioner mark – et tall med tolv nuller. Et brød kunne koste 200 milliarder mark. Arbeidere fikk lønna utbetalt flere ganger om dagen og løp til butikken før prisene steg igjen. Sedler ble brukt som tapet og brensel, fordi de var verdt mer slik enn som penger.",
        "De som hadde lån, tjente på krisen, fordi gjelden nesten forsvant. Men millioner av vanlige tyskere – særlig i middelklassen – mistet alle sparepengene sine. Pensjonister og folk med fast lønn ble fattige. I november 1923 fikk Tyskland en ny valuta, og krisen tok slutt. Med hjelp av amerikanske lån gikk det bedre i Tyskland fra 1924 – men mange glemte aldri 1923."
      ],
      utfordring: [
        "Hyperinflasjonen ødela tilliten til staten og demokratiet hos mange i middelklassen. Folk som hadde gjort alt «riktig» – spart, jobbet og betalt skatt – mistet alt, mens spekulanter ble rike. Følelsen av at systemet var urettferdig, gjorde mange mer åpne for partier som lovet å rive hele systemet ned.",
        "Med **Dawes-planen** i 1924 fikk Tyskland lengre tid og mindre avdrag på krigserstatningene, og amerikanske banker lånte ut store summer. Det ga noen gode år. Men det gjorde også Tyskland svært avhengig av amerikanske penger – noe som skulle vise seg farlig da krakket kom i 1929.",
        "Både hyperinflasjonen i 1923 og depresjonen fra 1929 rammet Tyskland hardt, men på motsatt måte: I 1923 mistet pengene verdi, mens det etter 1929 var for lite penger, og prisene og lønningene falt. Begge kriser svekket demokratiet og ga ekstremistene vind i seilene."
      ],
      stoppOgTenk: "Hvem tapte mest på hyperinflasjonen, og hvem tjente på den? Hvorfor?"
    },
    {
      del: "Tyskland – Hitlers vei til makten",
      tittel: "Hitler og nazistpartiet",
      lett: [
        "**Adolf Hitler** ble født i **Østerrike** i 1889. Han var soldat i første verdenskrig.",
        "I **1921** ble han leder for [[NSDAP]], nazistpartiet.",
        "I **1923** prøvde Hitler å ta makten med et kupp i München. Det mislyktes, og han kom i fengsel.",
        "I fengselet skrev han boka **«Mein Kampf»**. Der skrev han om hat mot jøder og om at Tyskland trengte mer land i øst."
      ],
      tekst: [
        "**Adolf Hitler** ble født i 1889 i Braunau am Inn i Østerrike. Han ville bli kunstner, men kom ikke inn på kunstakademiet i Wien. I 1913 flyttet han til München, og under første verdenskrig var han soldat i den tyske hæren og fikk medaljen Jernkorset. Han lå på sykehus etter et gassangrep da krigen sluttet, og han tok nederlaget svært tungt.",
        "Etter krigen ble Hitler med i et lite nasjonalistisk parti i München, som i 1920 fikk navnet [[NSDAP]] – Det nasjonalsosialistiske tyske arbeiderpartiet. Medlemmene ble kalt **nazister**. Programmet krevde at Versaillestraktaten skulle oppheves, at alle tyskere skulle samles i ett rike, og at jødene skulle miste statsborgerskapet sitt. Hitler var en dyktig taler, og i 1921 ble han partiets leder. Partiet fikk en egen væpnet gruppe, **SA** – stormavdelingene – som gikk i brune skjorter.",
        "I november 1923, midt i hyperinflasjonen, forsøkte Hitler å ta makten i delstaten Bayern med det som kalles **ølkjellerkuppet** i München. Han ville gjøre det samme som Mussolini hadde gjort i Roma. Kuppet ble slått ned av politiet. Hitler ble dømt til fem års fengsel, men slapp ut etter ni måneder. I fengselet skrev han boka **«Mein Kampf»** («Min kamp»)."
      ],
      utfordring: [
        "I «Mein Kampf» la Hitler fram ideene som senere skulle styre Nazi-Tyskland. Han beskrev verden som en kamp mellom raser, der den «ariske» rasen skulle herske. Jødene framstilte han som en fiende som sto bak både kapitalismen og kommunismen. Tyskland måtte skaffe seg **«Lebensraum»** – livsrom – ved å erobre land i øst. Demokratiet skulle erstattes av en fører med all makt.",
        "Etter ølkjellerkuppet endret Hitler strategi. Han innså at han ikke kunne ta makten med vold, men måtte vinne den gjennom valg – for så å avskaffe demokratiet innenfra. På slutten av 1920-tallet, i de gode årene, fikk nazistene likevel få stemmer. Ved valget i 1928 fikk de bare 2,6 prosent.",
        "Retten i München var mild mot Hitler, og han fikk bruke rettssaken som en scene for propagandaen sin. Det viser hvordan mange i rettsvesenet hadde sympati med nasjonalistene – og hvor sårbart demokratiet var."
      ]
    },
    {
      del: "Tyskland – Hitlers vei til makten",
      tittel: "Krisen gir nazistene vind i seilene",
      lett: [
        "Etter krakket i **1929** krevde amerikanske banker pengene sine tilbake fra Tyskland.",
        "Mange tyske banker og bedrifter gikk konkurs. I **1932** var rundt **6 millioner** tyskere arbeidsløse.",
        "Folk var desperate. Mange stemte på **nazistene** eller **kommunistene**.",
        "I **1932** ble nazistene **det største partiet** i Tyskland."
      ],
      tekst: [
        "Den store depresjonen rammet Tyskland hardere enn nesten noe annet land i Europa. Mye av den tyske økonomien hadde gått på amerikanske lån. Da amerikanske banker krevde pengene tilbake, gikk tyske bedrifter konkurs. I 1931 brøt flere store banker sammen. I 1932 var industriproduksjonen halvert, og rundt 6 millioner tyskere – nesten en tredjedel av arbeidsstyrken – var uten jobb.",
        "Regjeringene i Weimarrepublikken klarte ikke å løse krisen. Partiene var uenige, og fra 1930 styrte rikskanslerne ved hjelp av nødforordninger fra president Paul von Hindenburg i stedet for gjennom Riksdagen. Mange mistet troen på demokratiet. Både nazistene og kommunistene vokste. Nazistene lovet arbeid og brød, å rive Versaillestraktaten og å gjøre Tyskland sterkt igjen. De ga jødene, kommunistene og «novemberforbryterne» som hadde skrevet under på freden, skylden for alt som var galt.",
        "Resultatene viser hvor raskt det gikk: Ved valget i 1928 fikk nazistene 2,6 prosent av stemmene. I 1930 fikk de 18,3 prosent, og i juli 1932 fikk de 37,4 prosent og ble det største partiet i Riksdagen. Kommunistene fikk samtidig over 14 prosent. Det var mange gatekamper mellom SA og kommunistene."
      ],
      utfordring: [
        "Nazistene fikk stemmer fra alle samfunnslag, og særlig mange unge stemte på dem. De sto sterkest blant protestanter på landsbygda og i småbyer og i middelklassen, som hadde mistet mye både i 1923 og etter 1929. De fikk færrest stemmer i miljøer der andre bevegelser sto sterkt, som blant katolikkene og i den sosialdemokratiske arbeiderbevegelsen.",
        "Nazistene var mestere i propaganda. De brukte moderne virkemidler som fly, radio, film, store massemøter og enkle slagord. Hitler fløy fra by til by under valgkampene for å holde taler. Budskapet ble tilpasset ulike grupper: Arbeiderne fikk høre om jobb, bøndene om bedre priser og industrieierne om kamp mot kommunismen.",
        "Frykten for kommunismen var avgjørende. Kommunistene og nazistene hadde til sammen flertall i Riksdagen etter valget i juli 1932, og ingen av dem ville samarbeide med de demokratiske partiene. Mange i den konservative eliten mente at Hitler var et mindre onde enn kommunistene – og at de kunne kontrollere ham."
      ],
      stoppOgTenk: "Hvorfor tror du så mange tyskere stemte på et parti som var mot demokrati?"
    },
    {
      del: "Tyskland – Hitlers vei til makten",
      tittel: "Fra rikskansler til fører",
      lett: [
        "**30. januar 1933** ble Hitler **rikskansler** – regjeringssjef – i Tyskland.",
        "Kort tid etter brant **Riksdagen**. Nazistene ga kommunistene skylden og arresterte motstanderne sine.",
        "I løpet av få måneder ble alle andre partier **forbudt**. Tyskland ble et diktatur.",
        "Nazistene forfulgte **jøder** og andre grupper. I **1935** kom **Nürnberglovene**, og i **1938** kom **krystallnatten**."
      ],
      tekst: [
        "Nazistene gikk litt tilbake ved et nytt valg i november 1932. Likevel lot president Hindenburg seg overtale av konservative politikere til å utnevne Hitler til **rikskansler** den 30. januar 1933. De trodde at de kunne temme ham ved å omgi ham med konservative ministre. Det tok bare noen måneder før de skjønte at de tok feil.",
        "Natt til 28. februar 1933 brant Riksdagsbygningen i Berlin. Nazistene påsto at kommunistene sto bak, og fikk Hindenburg til å oppheve viktige rettigheter som ytringsfrihet og pressefrihet. Tusenvis av kommunister og sosialdemokrater ble arrestert og sendt til de første [[konsentrasjonsleirene|konsentrasjonsleir]]. I mars vedtok Riksdagen **fullmaktsloven**, som ga Hitler rett til å lage lover uten Riksdagen. Om sommeren var alle andre partier forbudt, og fagforeningene oppløst. Da Hindenburg døde i 1934, gjorde Hitler seg til både president og kansler – **«Der Führer»**, føreren. Hemmelig politi, **Gestapo**, og **SS** skulle slå ned all motstand.",
        "Nazistene begynte straks å forfølge jødene. Jødiske butikker ble boikottet, og jøder mistet jobbene sine i staten. **Nürnberglovene** fra 1935 tok fra jødene statsborgerskapet og forbød ekteskap mellom jøder og ikke-jøder. Natt til 10. november 1938 – **krystallnatten** – ble synagoger brent og jødiske butikker og hjem knust i hele Tyskland og Østerrike, og rundt 30 000 jødiske menn ble sendt til konsentrasjonsleirer. Samtidig fikk regimet arbeidsledigheten ned med store byggeprosjekter som motorveier, og ikke minst med opprustning. Mange tyskere støttet Hitler fordi de igjen fikk jobb."
      ],
      utfordring: [
        "Hitlers maktovertakelse viser hvordan et demokrati kan avskaffes med demokratiske midler. Hitler ble utnevnt etter grunnloven, og fullmaktsloven ble vedtatt av Riksdagen. Men det skjedde under trusler: SA-menn sto i salen da det ble stemt, og kommunistenes representanter var allerede arrestert eller på flukt. Bare sosialdemokratene stemte imot.",
        "Prosessen der nazistene tok kontroll over alle deler av samfunnet – stat, delstater, aviser, skoler, idrettslag og ungdomsorganisasjoner – kalles **ensretting** (tysk: Gleichschaltung). Barn og unge skulle melde seg inn i Hitlerjugend og Bund Deutscher Mädel.",
        "Forfølgelsen av jødene i 1930-årene var steg på veien mot Holocaust, folkemordet under andre verdenskrig. Også andre grupper ble forfulgt: politiske motstandere, rom og sinti, homofile, Jehovas vitner og mennesker med funksjonsnedsettelser. Du kan lese mer om dette i temaet om Holocaust."
      ]
    },

    // =========================================================
    // DEL 5: MOT NY KRIG
    // =========================================================
    {
      del: "Mot ny krig",
      tittel: "Hitler bryter Versaillestraktaten",
      lett: [
        "Hitler ville **bryte Versaillestraktaten** steg for steg.",
        "I **1935** innførte han **verneplikt** og bygde opp et flyvåpen. Det var forbudt etter freden.",
        "I **1936** sendte han soldater inn i **Rhinland**. Ingen stoppet ham.",
        "I **1938** ble **Østerrike** en del av Tyskland. Det kalles [[Anschluss]]."
      ],
      tekst: [
        "De første årene var Hitler forsiktig i utenrikspolitikken, fordi Tyskland ennå var militært svakt. Men målet var klart: Versaillestraktaten skulle rives, alle tyskere samles i ett rike og Tyskland skaffe seg livsrom i øst. I 1933 meldte Tyskland seg ut av Folkeforbundet. I 1935 stemte over 90 prosent i **Saarområdet** for å bli en del av Tyskland igjen. Samme år innførte Hitler verneplikt og bygde opp et flyvåpen – åpent i strid med freden. Storbritannia svarte med å inngå en avtale som lot Tyskland bygge en flåte.",
        "I mars 1936 marsjerte tyske soldater inn i **Rhinland**, som skulle være fritt for tyske tropper. Hitler tok en stor sjanse: Hadde franskmennene svart med makt, måtte soldatene ha trukket seg tilbake. Men Frankrike og Storbritannia nøyde seg med å protestere. Mange briter mente at tyskerne bare tok tilbake det som var deres. Samme år inngikk Tyskland avtaler med Italia og Japan, og tyske og italienske styrker hjalp general **Franco** i den spanske borgerkrigen.",
        "I mars 1938 presset Hitler Østerrikes regjering til å gå av. Den nye nazistiske kansleren inviterte tyske tropper inn i landet, og de ble møtt med jubel og blomster. Den 13. mars 1938 ble Østerrike innlemmet i Tyskland – [[Anschluss]]. Ved en folkeavstemning noen uker senere stemte over 99 prosent for, men avstemningen var verken fri eller hemmelig."
      ],
      utfordring: [
        "Hvert steg Hitler tok, ble presentert som rimelig. Saar-befolkningen hadde selv stemt. Rhinland var tysk land. Østerrikerne snakket tysk, og mange hadde ønsket en sammenslutning med Tyskland helt siden 1918 – noe seierherrene hadde forbudt. Ved å vise til folkenes **selvbestemmelsesrett**, som var et av prinsippene bak fredsavtalene i 1919, kunne Hitler få vestmaktene til å tvile på om de hadde rett til å stoppe ham.",
        "For jødene og nazistenes politiske motstandere i Østerrike var Anschluss en katastrofe. Allerede de første dagene ble tusenvis arrestert og trakassert, og jøder ble tvunget til å skrubbe fortauene i Wien mens folk så på og hånet dem.",
        "I ettertid har mange historikere ment at Rhinland i 1936 var den siste gode sjansen til å stoppe Hitler uten en stor krig. Men det er lettere å se i ettertid enn det var for politikerne den gangen, som ikke visste hva som skulle komme."
      ]
    },
    {
      del: "Mot ny krig",
      tittel: "Appeasement og Münchenavtalen",
      lett: [
        "Storbritannia og Frankrike ville for all del **unngå en ny krig**. Derfor ga de etter for Hitlers krav. Det kalles [[appeasement]].",
        "Hitler krevde **Sudetenland**, et område i Tsjekkoslovakia der det bodde mange tysktalende.",
        "I **München** i **september 1938** ble Storbritannia, Frankrike, Italia og Tyskland enige om at Hitler skulle få området. Tsjekkoslovakia fikk ikke være med.",
        "Den britiske statsministeren **Neville Chamberlain** sa at han hadde skapt **«fred i vår tid»**. Men et halvt år senere tok Hitler **resten av Tsjekkoslovakia**."
      ],
      tekst: [
        "[[Appeasement]] er engelsk og betyr å blidgjøre eller berolige. Ordet brukes om politikken Storbritannia og Frankrike førte overfor Hitler og Mussolini på 1930-tallet: De ga etter for kravene deres i håp om å unngå krig. Det fremste ansiktet utad for politikken var den britiske statsministeren **Neville Chamberlain**.",
        "I Sudetenland, i grenseområdene i Tsjekkoslovakia, bodde rundt 3,5 millioner tysktalende. Sommeren 1938 krevde Hitler at området skulle bli tysk, og truet med krig. Chamberlain fløy til Tyskland tre ganger for å forhandle. Natt til 30. september 1938 skrev Chamberlain, Frankrikes statsminister Édouard Daladier, Mussolini og Hitler under på **Münchenavtalen**: Tyskland skulle få Sudetenland. Tsjekkoslovakia selv var ikke invitert. Hitler lovte at dette var hans siste krav i Europa.",
        "Da Chamberlain kom hjem til London, viftet han med et papir med Hitlers underskrift og sa at han hadde skapt **«fred i vår tid»**. Mange jublet. Men i mars 1939 rykket tyske tropper inn i resten av Tsjekkia, og Slovakia ble en tysk lydstat. Nå var det klart at Hitler ikke bare ville samle tyskere. Storbritannia og Frankrike lovet å hjelpe **Polen** hvis landet ble angrepet."
      ],
      utfordring: [
        "Det var mange grunner til appeasement-politikken. Minnene fra første verdenskrig var friske, og nesten alle ville unngå en ny krig for enhver pris. Storbritannia og Frankrike var ikke klare militært og slet økonomisk etter depresjonen. Mange mente også at Versaillestraktaten hadde vært for hard, og at noen av Hitlers krav var rimelige. Noen så dessuten på Nazi-Tyskland som et vern mot Sovjetunionen og kommunismen.",
        "I ettertid er appeasement blitt et skjellsord, og Chamberlain er blitt symbolet på naiv ettergivenhet. Kritikerne, med **Winston Churchill** i spissen, mente at ettergivenheten bare gjorde Hitler mer selvsikker og sulten. Andre historikere har forsvart Chamberlain: Han kjøpte tid, slik at Storbritannia fikk rustet opp før krigen kom – og da krigen kom, sto det britiske folket samlet, fordi alle visste at alt var prøvd for å bevare freden.",
        "Münchenavtalen brukes fortsatt som argument i politiske debatter. Når noen vil ha en hard linje mot en aggressiv stat, kalles det ofte å «lære av München». Men historiske sammenligninger kan også bli for enkle. Hver situasjon er forskjellig, og det er ikke alltid riktig at det å forhandle er det samme som å gi etter."
      ],
      stoppOgTenk: "Var Chamberlain naiv eller klok? Hva ville du gjort i hans sted høsten 1938?"
    },
    {
      del: "Mot ny krig",
      tittel: "Pakten som sjokkerte verden",
      lett: [
        "Hitler og den sovjetiske lederen **Stalin** var bitre fiender. Likevel skrev de i **august 1939** under på en avtale om ikke å angripe hverandre.",
        "I en **hemmelig del** av avtalen ble de enige om å dele **Polen** og Øst-Europa mellom seg.",
        "**1. september 1939** angrep Tyskland Polen. To dager senere erklærte Storbritannia og Frankrike krig mot Tyskland.",
        "**Andre verdenskrig** hadde begynt."
      ],
      tekst: [
        "Våren og sommeren 1939 forhandlet Storbritannia og Frankrike med Sovjetunionen om et samarbeid mot Tyskland. Men Stalin var mistenksom overfor vestmaktene, som ikke hadde tatt med Sovjetunionen i München. Den 23. august 1939 kom sjokket: Tyskland og Sovjetunionen – de to ideologiske erkefiendene – skrev under på en avtale om ikke å angripe hverandre. Den kalles **Molotov–Ribbentrop-pakten**, etter de to utenriksministrene.",
        "I en hemmelig tilleggsavtale delte de Øst-Europa mellom seg. Polen skulle deles, og Sovjetunionen skulle få fritt fram i de baltiske landene, Finland og deler av Romania. For Hitler betydde pakten at han kunne angripe Polen uten å risikere krig mot Sovjetunionen på samme tid.",
        "Den 1. september 1939 angrep tyske styrker Polen. Hitler trodde ikke at Storbritannia og Frankrike ville gå til krig for Polen etter alt de hadde godtatt. Men denne gangen tok han feil. Den 3. september 1939 erklærte Storbritannia og Frankrike krig mot Tyskland. Andre verdenskrig hadde begynt – bare 21 år etter at den første var slutt."
      ],
      utfordring: [
        "Stalin hadde flere grunner til å inngå pakten. Han trengte tid til å ruste opp, han mistenkte vestmaktene for å ville la Tyskland og Sovjetunionen slite hverandre ut, og pakten ga ham land i Øst-Europa. Den 17. september 1939 rykket også sovjetiske styrker inn i Polen fra øst.",
        "Pakten skapte forvirring blant kommunister over hele verden, som i årevis hadde kjempet mot nazismen. Den varte i under to år: I juni 1941 angrep Tyskland Sovjetunionen.",
        "Når historikere forklarer hvorfor andre verdenskrig brøt ut, skiller de ofte mellom **langsiktige årsaker** (Versaillestraktaten, den økonomiske krisen, de nye ideologiene), **kortsiktige årsaker** (Hitlers erobringer og vestmaktenes ettergivenhet) og **utløsende årsak** (angrepet på Polen). Prøv selv å sortere årsakene i dette temaet."
      ]
    },

    // =========================================================
    // DEL 6: NORGE I MELLOMKRIGSTIDEN
    // =========================================================
    {
      del: "Norge i mellomkrigstiden",
      tittel: "Krisetid i Norge",
      lett: [
        "Norge var **nøytralt** i første verdenskrig. Noen ble rike, men på **1920-tallet** kom det kriser.",
        "Mange banker gikk konkurs. Mange var **arbeidsløse**, og mange bønder mistet gården sin.",
        "Det var mange **streiker** og harde konflikter mellom arbeidere og arbeidsgivere.",
        "**Arbeiderpartiet** vokste og ble det største partiet."
      ],
      tekst: [
        "Norge holdt seg nøytralt i første verdenskrig. Noen tjente store penger på handel og spekulasjon – de ble kalt **«jobbere»**. Men etter krigen kom nedturen. Prisene falt, og mange banker og bedrifter gikk konkurs. Regjeringen ville få kronen tilbake til samme verdi i gull som før krigen. Denne **paripolitikken** gjorde at det ble dyrt å låne penger og vanskelig for norske bedrifter å selge varer til utlandet. Derfor fikk Norge ikke den samme oppgangen på slutten av 1920-tallet som mange andre land.",
        "Arbeidsløsheten var høy gjennom store deler av mellomkrigstiden. Tidlig på 1930-tallet var rundt en tredjedel av de fagorganiserte uten arbeid. Mange bønder og fiskere fikk ikke betalt gjelden sin, og gården ble solgt på **tvangsauksjon**. Det var store streiker og lockouter, blant annet en storstreik i 1921. I 1931 kom det til slagsmål mellom streikende arbeidere og politiet ved **Menstad** nær Porsgrunn, og regjeringen sendte soldater til området.",
        "Politisk var tiden urolig, og regjeringene byttet ofte. **Arbeiderpartiet** var svært radikalt på 1920-tallet og var en tid med i den kommunistiske internasjonalen, Komintern. Partiet vokste raskt og ble det største i Norge. I 1928 dannet Christopher Hornsrud den første Arbeiderparti-regjeringen, men den ble felt etter bare 18 dager."
      ],
      utfordring: [
        "Målt i økonomisk tilbakegang slapp Norge relativt billig unna den store depresjonen. I likhet med Storbritannia og de andre skandinaviske landene forlot Norge gullstandarden i 1931. Det ga lavere renter og en svakere krone, som hjalp eksporten. Men for dem som var arbeidsløse eller mistet gården, var krisen like hard.",
        "Også i Norge fantes det krefter som ville ha et mer autoritært styre. I 1933 stiftet tidligere forsvarsminister **Vidkun Quisling** partiet **Nasjonal Samling (NS)**, som var inspirert av fascismen og nazismen. Partiet fikk bare rundt 2 prosent ved stortingsvalget i 1933 og enda færre i 1936. Norsk demokrati sto mye sterkere enn det tyske.",
        "En av grunnene til at demokratiet holdt, var at de store partiene til slutt valgte å samarbeide i stedet for å kjempe mot hverandre. Det kan du lese om i neste avsnitt."
      ]
    },
    {
      del: "Norge i mellomkrigstiden",
      tittel: "Kriseforliket og en ny tid",
      lett: [
        "I **1935** ble **Arbeiderpartiet** og **Bondepartiet** enige om et [[kriseforlik]]. De skulle samarbeide for å løse krisen.",
        "**Johan Nygaardsvold** ble statsminister. Staten satte i gang arbeid og hjalp bønder og fiskere.",
        "Samme år ble **LO og arbeidsgiverne** enige om regler for hvordan de skulle løse konflikter.",
        "Norge var **nøytralt** og brukte lite penger på forsvaret."
      ],
      tekst: [
        "I 1935 inngikk Arbeiderpartiet og Bondepartiet et [[kriseforlik]] – en avtale om å samarbeide for å løse krisen. Arbeiderpartiet hadde lagt bort revolusjonsprogrammet og godtok demokratiet fullt ut. Bondepartiet fikk støtte til bøndene, og Arbeiderpartiet fikk gjennomslag for tiltak mot arbeidsløsheten. **Johan Nygaardsvold** ble statsminister, og regjeringen ble sittende helt til krigen kom til Norge i 1940.",
        "Staten satte i gang offentlige arbeider, som bygging av veier og jernbaner, og hjalp gjeldstyngede bønder og fiskere. Det ble innført alderstrygd i 1936 og arbeidsledighetstrygd i 1938. Samme år som kriseforliket, i 1935, inngikk LO og arbeidsgiverforeningen **Hovedavtalen**, som ga regler for forhandlinger og hvordan konflikter i arbeidslivet skal løses. Den kalles ofte arbeidslivets grunnlov.",
        "Utenrikspolitisk holdt Norge fast ved nøytraliteten og brukte lite penger på forsvaret. Mange håpet at Norge kunne holde seg utenfor en ny storkrig, slik landet hadde gjort i 1914–1918. Det håpet brast 9. april 1940."
      ],
      utfordring: [
        "Kriseforliket og Hovedavtalen regnes som starten på den norske **samarbeidsmodellen**, der staten, arbeidstakerne og arbeidsgiverne forhandler og inngår kompromisser. Denne modellen ble grunnmuren i velferdsstaten etter 1945, og Arbeiderpartiet satt med makten nesten sammenhengende fram til 1965.",
        "Sammenligner du Norge og Tyskland i mellomkrigstiden, ser du både likheter og forskjeller. Begge land hadde økonomisk krise, høy arbeidsløshet og sterke motsetninger mellom arbeiderbevegelsen og borgerskapet. Men i Norge valgte de store partiene kompromiss og samarbeid, mens demokratiet i Tyskland brøt sammen. Det er et viktig spørsmål hvorfor det gikk så forskjellig.",
        "Nøytralitetspolitikken er blitt kritisert i ettertid, fordi Norge sto svært dårlig rustet da Tyskland angrep i 1940. Andre peker på at det var bred politisk enighet om politikken, og at et lite land uansett ikke kunne forsvare seg mot en stormakt alene."
      ],
      stoppOgTenk: "Hvorfor tror du demokratiet overlevde i Norge, men ikke i Tyskland og Italia?"
    }
  ],

  tidslinje: [
    { dato: "11.11.1918", tekst: "Første verdenskrig slutter med våpenhvile. Keiseren i Tyskland har gått av." },
    { dato: "1918–1920", tekst: "Spanskesyken dreper mellom 20 og 50 millioner mennesker i hele verden." },
    { dato: "1919", tekst: "Versaillestraktaten blir undertegnet. Weimarrepublikken får sin grunnlov. Mussolini stifter den første fascistiske bevegelsen i Milano." },
    { dato: "1920", tekst: "Alkoholforbudet trer i kraft i USA. Folkeforbundet blir opprettet. NSDAP får navnet sitt i München." },
    { dato: "1921", tekst: "Hitler blir leder for NSDAP. Krigserstatningene for Tyskland blir satt til 132 milliarder gullmark." },
    { dato: "Oktober 1922", tekst: "Marsjen mot Roma. Kongen ber Mussolini danne regjering. Fridtjof Nansen får Nobels fredspris." },
    { dato: "1923", tekst: "Franske og belgiske soldater rykker inn i Ruhr. Hyperinflasjon i Tyskland. Ølkjellerkuppet i München mislykkes." },
    { dato: "1924", tekst: "Matteotti blir drept av fascister i Italia. Dawes-planen gir Tyskland nye lån og lettere betingelser." },
    { dato: "1926", tekst: "Alle andre partier enn fascistpartiet blir forbudt i Italia." },
    { dato: "1927", tekst: "Brennevinsforbudet i Norge blir opphevet etter folkeavstemningen i 1926." },
    { dato: "1928", tekst: "Norge får sin første Arbeiderparti-regjering, som sitter i 18 dager." },
    { dato: "14.2.1929", tekst: "Valentinsdagsmassakren i Chicago. Sju gangstere blir skutt." },
    { dato: "29.10.1929", tekst: "Den svarte tirsdagen: krakket på Wall Street. Den store depresjonen begynner." },
    { dato: "1931", tekst: "Al Capone blir dømt for skattesvik. Bankkrise i Tyskland. Menstadslaget i Norge." },
    { dato: "Juli 1932", tekst: "Nazistene blir det største partiet i Tyskland med 37,4 prosent av stemmene." },
    { dato: "30.1.1933", tekst: "Hitler blir rikskansler. Senere samme år blir alle andre partier forbudt. Roosevelt starter New Deal i USA, og alkoholforbudet blir opphevet. Quisling stifter Nasjonal Samling." },
    { dato: "1935", tekst: "Kriseforliket og Hovedavtalen i Norge. Tyskland innfører verneplikt. Nürnberglovene. Italia angriper Etiopia." },
    { dato: "1936", tekst: "Tyske soldater rykker inn i Rhinland. Den spanske borgerkrigen begynner. Aksen Roma–Berlin." },
    { dato: "13.3.1938", tekst: "Anschluss: Østerrike blir innlemmet i Tyskland." },
    { dato: "30.9.1938", tekst: "Münchenavtalen: Tyskland får Sudetenland. Chamberlain lover «fred i vår tid»." },
    { dato: "9.–10.11.1938", tekst: "Krystallnatten: Synagoger brennes og jødiske butikker knuses i hele Tyskland og Østerrike." },
    { dato: "15.3.1939", tekst: "Tyske tropper rykker inn i Praha og tar resten av Tsjekkia." },
    { dato: "23.8.1939", tekst: "Molotov–Ribbentrop-pakten mellom Tyskland og Sovjetunionen." },
    { dato: "1.9.1939", tekst: "Tyskland angriper Polen. To dager senere erklærer Storbritannia og Frankrike krig. Andre verdenskrig har begynt." }
  ],

  personer: [
    { navn: "Al Capone", levde: "1899–1947", rolle: "Amerikansk gangster", tekst: "Han styrte en av de mektigste gjengene i Chicago under forbudstiden og tjente millioner på smuglersprit, barer og gambling. Han ble aldri dømt for vold, men ble i 1931 dømt til 11 års fengsel for skattesvik." },
    { navn: "Franklin D. Roosevelt", levde: "1882–1945", rolle: "USAs president 1933–1945", tekst: "Han vant presidentvalget i 1932 midt i den store depresjonen og satte i gang New Deal – store offentlige prosjekter og nye trygdeordninger. Han ble valgt fire ganger og ledet USA gjennom det meste av andre verdenskrig." },
    { navn: "Benito Mussolini", levde: "1883–1945", rolle: "Italias fascistiske diktator", tekst: "Han var først sosialist, men grunnla den fascistiske bevegelsen i 1919. Etter marsjen mot Roma i 1922 ble han statsminister, og han gjorde Italia til et diktatur. Han gikk inn i andre verdenskrig på Hitlers side, ble avsatt i 1943 og drept i 1945." },
    { navn: "Adolf Hitler", levde: "1889–1945", rolle: "Tysklands nazistiske diktator", tekst: "Han ble født i Østerrike og var soldat i første verdenskrig. Han ble leder for NSDAP i 1921, rikskansler i 1933 og gjorde Tyskland til et diktatur. Han startet andre verdenskrig og sto bak Holocaust. Han tok sitt eget liv i Berlin i april 1945." },
    { navn: "Neville Chamberlain", levde: "1869–1940", rolle: "Storbritannias statsminister 1937–1940", tekst: "Han er kjent som den fremste representanten for appeasement-politikken. Etter Münchenavtalen i 1938 sa han at han hadde skapt «fred i vår tid». Han gikk av i mai 1940 og ble etterfulgt av Winston Churchill." },
    { navn: "Fridtjof Nansen", levde: "1861–1930", rolle: "Norsk polfarer, forsker og humanist", tekst: "Etter første verdenskrig arbeidet han for Folkeforbundet og hjalp hundretusener av krigsfanger og flyktninger hjem. Han fikk Nobels fredspris i 1922. «Nansenpasset» ga statsløse flyktninger et reisedokument." },
    { navn: "Johan Nygaardsvold", levde: "1879–1952", rolle: "Norsk statsminister 1935–1945", tekst: "Han ble statsminister for Arbeiderpartiet etter kriseforliket i 1935. Regjeringen hans satte i gang tiltak mot arbeidsløsheten. Da Tyskland angrep Norge i 1940, ledet han regjeringen fra London." },
    { navn: "Vidkun Quisling", levde: "1887–1945", rolle: "Leder for Nasjonal Samling", tekst: "Han var forsvarsminister fra 1931 til 1933 og stiftet samme år partiet Nasjonal Samling, som var inspirert av fascismen og nazismen. Partiet fikk få stemmer. Under okkupasjonen samarbeidet han med tyskerne, og han ble henrettet for landssvik i 1945." }
  ],

  ord: {
    "mellomkrigstiden": "Tiden mellom første og andre verdenskrig, fra 1918 til 1939.",
    "Versaillestraktaten": "Fredsavtalen mellom de allierte og Tyskland etter første verdenskrig, undertegnet i 1919.",
    "krigserstatning": "Penger et land må betale til et annet land etter en krig for å dekke skadene.",
    "Folkeforbundet": "En internasjonal organisasjon som ble opprettet i 1920 for å bevare freden. Forløperen til FN.",
    "de glade tjueårene": "Navnet på 1920-tallet i USA, en tid med økonomisk vekst, nye varer, jazz og ny livsstil.",
    "avholdsbevegelsen": "En bevegelse som kjempet mot bruk av alkohol.",
    "forbudstiden": "Perioden fra 1920 til 1933 da det var forbudt å lage og selge alkohol i USA.",
    "organisert kriminalitet": "Kriminalitet som drives av grupper som samarbeider over tid for å tjene penger, ofte med vold og bestikkelser.",
    "aksje": "En liten eierandel i en bedrift som kan kjøpes og selges, for eksempel på en børs.",
    "spekulasjon": "Å kjøpe noe fordi man regner med å kunne selge det dyrere senere.",
    "børskrakk": "Når prisene på aksjene faller kraftig på kort tid.",
    "den store depresjonen": "Den store økonomiske verdenskrisen fra 1929 til rundt 1933, med massearbeidsløshet i mange land.",
    "New Deal": "Programmet til president Roosevelt fra 1933 med offentlige arbeider og nye trygdeordninger for å få USA ut av krisen.",
    "fascisme": "En ideologi som setter nasjonen over enkeltmennesket, vil ha én sterk leder og ett parti, og er mot demokrati og kommunisme.",
    "nazisme": "Nasjonalsosialisme: den tyske varianten av fascismen, med raselære og jødehat som sentrale deler.",
    "fører": "En leder med all makt. Mussolini ble kalt «Il Duce» og Hitler «Der Führer».",
    "totalitær": "Når staten prøver å kontrollere alle sider av samfunnet og livet til folk.",
    "raselære": "En falsk lære om at mennesker kan deles inn i raser med ulik verdi.",
    "antisemittisme": "Hat mot eller fordommer mot jøder.",
    "svartskjorte": "Medlem av de væpnede gruppene til de italienske fascistene, som gikk i svarte skjorter.",
    "marsjen mot Roma": "Fascistenes marsj mot Roma i oktober 1922, som førte til at Mussolini ble statsminister.",
    "diktatur": "Et styre der én person eller ett parti har all makt, og folket ikke kan velge.",
    "sensur": "Når myndighetene kontrollerer og stopper det som blir sagt i aviser, bøker, radio og film.",
    "Weimarrepublikken": "Den tyske demokratiske republikken fra 1919 til 1933.",
    "inflasjon": "At prisene stiger og pengene blir mindre verdt.",
    "hyperinflasjon": "Når inflasjonen kommer helt ut av kontroll, og pengene raskt mister nesten all verdi.",
    "NSDAP": "Det nasjonalsosialistiske tyske arbeiderpartiet – nazistpartiet – ledet av Adolf Hitler.",
    "konsentrasjonsleir": "En fangeleir der mennesker ble holdt uten dom, under svært harde forhold.",
    "Anschluss": "Tysk for «tilslutning»: da Østerrike ble innlemmet i Nazi-Tyskland i mars 1938.",
    "appeasement": "Ettergivenhetspolitikk: å gi etter for kravene til en aggressiv stat for å unngå krig.",
    "kriseforlik": "En avtale mellom partier om å samarbeide for å løse en krise. I Norge mellom Arbeiderpartiet og Bondepartiet i 1935."
  },

  sammendrag: [
    "Mellomkrigstiden varte fra 1918 til 1939. Versaillestraktaten ga Tyskland skylden for krigen og skapte bitterhet. Folkeforbundet skulle bevare freden, men var svakt.",
    "I USA var 1920-tallet de glade tjueårene: vekst, nye varer, jazz – og mye kjøp på lån.",
    "Under forbudstiden (1920–1933) var alkohol forbudt i USA. Smugling skapte organisert kriminalitet, og Al Capone ble den mest kjente gangsteren.",
    "Krakket på Wall Street i oktober 1929 utløste den store depresjonen. I 1933 var hver fjerde amerikaner arbeidsløs. Roosevelt svarte med New Deal.",
    "Italia var misfornøyd med freden og hadde økonomisk krise og frykt for revolusjon. Mussolini og svartskjortene tok makten etter marsjen mot Roma i 1922 og gjorde Italia til et fascistisk diktatur.",
    "Fascismen setter nasjonen over enkeltmennesket og vil ha én fører og ett parti. Nazismen la i tillegg vekt på raselære og jødehat.",
    "Weimarrepublikken slet med Versaillestraktaten, politisk uro og hyperinflasjonen i 1923, da pengene mistet nesten all verdi.",
    "Verdenskrisen rammet Tyskland hardt. Nazistene gikk fra 2,6 prosent i 1928 til 37,4 prosent i 1932. Hitler ble rikskansler i 1933 og gjorde Tyskland til et diktatur.",
    "Hitler brøt Versaillestraktaten steg for steg: verneplikt, Rhinland, Anschluss. Storbritannia og Frankrike førte appeasement-politikk og ga ham Sudetenland i München i 1938.",
    "Etter pakten med Stalin angrep Tyskland Polen 1. september 1939, og andre verdenskrig begynte.",
    "Norge hadde krise, arbeidsløshet og harde arbeidskonflikter. Kriseforliket i 1935 ga Arbeiderpartiet regjeringsmakt og la grunnlaget for samarbeid i arbeidslivet."
  ],

  oppgaver: {
    1: {
      finn: [
        "Hvilke år regnes som mellomkrigstiden?",
        "Nevn tre ting som var nytt i USA på 1920-tallet.",
        "Hva var forbudstiden, og hvem var Al Capone?",
        "Hva skjedde på Wall Street i oktober 1929?",
        "Hvem var Benito Mussolini, og hva var marsjen mot Roma?",
        "Hva er hyperinflasjon?",
        "Når ble Hitler rikskansler?",
        "Hva var Münchenavtalen?"
      ],
      forsta: [
        "Forklar med egne ord hva fascisme er.",
        "Forklar hvorfor mange tyskere var sinte på Versaillestraktaten.",
        "Forklar hva appeasement betyr.",
        "Forklar hva kriseforliket i Norge var."
      ],
      diskuter: [
        { tekst: "Hvorfor tror dere så mange amerikanere fortsatte å drikke alkohol selv om det var forbudt?", partner: true },
        { tekst: "Lag en tidslinje med de ti viktigste hendelsene fra 1918 til 1939. Sammenlign med en annen gruppe. Valgte dere de samme?", partner: true }
      ]
    },
    2: {
      finn: [
        "Finn tre vilkår Tyskland måtte godta i Versaillestraktaten.",
        "Finn tre grunner til at mange italienere var misfornøyde etter første verdenskrig.",
        "Finn tre steg Mussolini tok for å gjøre Italia til et diktatur.",
        "Finn tre steg Hitler tok for å bryte Versaillestraktaten mellom 1935 og 1939."
      ],
      forsta: [
        "Forklar hvorfor det var farlig at så mange kjøpte aksjer på lån.",
        "Forklar hvordan krisen i USA spredte seg til Tyskland.",
        "Forklar hvem som tapte mest på hyperinflasjonen i 1923, og hvorfor.",
        "Forklar hvorfor nazistene fikk så mange flere stemmer etter 1929.",
        "Forklar hvorfor Storbritannia og Frankrike førte appeasement-politikk."
      ],
      diskuter: [
        { tekst: "Kunne andre verdenskrig vært unngått hvis Storbritannia og Frankrike hadde stoppet Hitler i Rhinland i 1936?", partner: true },
        { tekst: "Sammenlign Mussolinis og Hitlers vei til makten. Hva var likt, og hva var forskjellig?", partner: true }
      ]
    },
    3: {
      finn: [
        "Sorter årsakene til andre verdenskrig i langsiktige, kortsiktige og utløsende årsaker. Bruk minst seks årsaker fra temaet."
      ],
      forsta: [
        "Forklar sammenhengen mellom Versaillestraktaten, hyperinflasjonen, verdenskrisen og Hitlers vei til makten.",
        "Sammenlign fascisme, nazisme og kommunisme. Hva hadde de til felles, og hva skilte dem?",
        "Forklar hvorfor demokratiet overlevde i Norge, men brøt sammen i Tyskland og Italia."
      ],
      diskuter: [
        "«Den økonomiske verdenskrisen var den viktigste årsaken til andre verdenskrig.» Drøft påstanden.",
        "Var Chamberlain naiv, eller var appeasement en fornuftig politikk ut fra det han visste i 1938? Drøft, og bruk ulike synspunkter.",
        "Ser du noen likheter mellom mellomkrigstiden og verden i dag? Drøft, og vær forsiktig med for enkle sammenligninger.",
        "Eksamensøving: Lag en problemstilling om hvordan økonomisk krise kan true demokratiet. Skriv hvilke tre–fire eksempler du ville brukt."
      ]
    }
  },

  kobletTil: ["sf9-forste-verdenskrig", "sf9-russiske-revolusjonen", "sf10-andre-verdenskrig", "sf10-holocaust", "sf10-demokrati-diktatur", "sf9-arbeiderbevegelsen", "sf9-okonomi", "sf10-okkupasjonen", "en10-american-dream"],

  kilder: [
    { tittel: "Store norske leksikon: mellomkrigstiden", url: "https://snl.no/mellomkrigstiden" },
    { tittel: "Store norske leksikon: Wall Street-krakket i 1929", url: "https://snl.no/Wall_Street-krakket_i_1929" },
    { tittel: "Store norske leksikon: den store depresjonen", url: "https://snl.no/den_store_depresjonen" },
    { tittel: "Store norske leksikon: Fascismen i Italia", url: "https://snl.no/Fascismen_i_Italia" },
    { tittel: "Store norske leksikon: Benito Mussolini", url: "https://snl.no/Benito_Mussolini" },
    { tittel: "Store norske leksikon: NSDAP", url: "https://snl.no/NSDAP" },
    { tittel: "Store norske leksikon: Adolf Hitler", url: "https://snl.no/Adolf_Hitler" },
    { tittel: "Store norske leksikon: Anschluss", url: "https://snl.no/Anschluss" },
    { tittel: "Store norske leksikon: appeasement", url: "https://snl.no/appeasement" },
    { tittel: "Store norske leksikon: Münchenavtalen", url: "https://snl.no/Münchenavtalen" },
    { tittel: "Store norske leksikon: Neville Chamberlain", url: "https://snl.no/Neville_Chamberlain" },
    { tittel: "Norgeshistorie.no: 1914–1940", url: "https://www.norgeshistorie.no/" },
    { tittel: "NDLA: søk på «mellomkrigstiden»", url: "https://ndla.no/search?query=mellomkrigstiden" }
  ],

  kontroller: [
    "Spanskesyken: 20–50 millioner døde (presentasjonen og SNL bruker ulike tall).",
    "Versailles: ca. en åttendedel av landområdet, hær på 100 000, 132 mrd. gullmark (1921).",
    "Alkoholforbud i USA 1920–1933. Norge: brennevinsforbud fra 1916, folkeavstemning 1919 og 1926, opphevet 1927.",
    "Capone: Valentinsdagsmassakren 14.2.1929 (sju drept); dømt 1931 til 11 år; løslatt 1939.",
    "Krakket (SNL): 24.10 svart torsdag (13 mill. aksjer), 29.10 svart tirsdag (over 16 mill.), 47 % fall på få dager, 89 % til juli 1932, tilbake på 1929-nivå 1954.",
    "Arbeidsløshet USA: 1,5 mill. (1929), 14,5 mill. (mars 1933) = hver fjerde. Tyskland ca. 6 mill./30,8 % (1932).",
    "Italia: over 600 000 falne soldater (presentasjonen sier 1 000 000 døde – tallet inkluderer trolig sivile). Ca. 3000 drept i politisk vold 1919–1922. Marsjen mot Roma 25 000–30 000 svartskjorter.",
    "Acerbo-loven 1923; Matteotti drept 1924; diktatur erklært januar 1925 (SNL: Mussolini-artikkelen sier 1928); andre partier forbudt 1926; Lateranavtalen 1929; Etiopia 1935–36.",
    "Hyperinflasjon: 1 dollar = ca. 4,2 mark før krigen, 4,2 billioner mark i november 1923. Ruhr okkupert januar 1923; ny valuta (rentenmark) november 1923.",
    "Ølkjellerkuppet 8.–9.11.1923: dømt til fem år (presentasjonen sier fire), sonet ca. ni måneder.",
    "NSDAP: 2,6 % (1928), 18,3 % (1930), 37,4 % (juli 1932), 33,1 % (nov. 1932). KPD juli 1932: 14,3 %.",
    "Riksdagsbrannen 27.2.1933; fullmaktsloven 23.3.1933; Hindenburg død august 1934; Nürnberglovene september 1935; krystallnatten 9.–10.11.1938 (ca. 30 000 arrestert).",
    "Saar januar 1935 (ca. 90 %); Rhinland 7.3.1936; Anschluss 13.3.1938 (over 99 % i folkeavstemningen 10.4.1938); Sudetenland ca. 3,5 mill. tysktalende; München 29.–30.9.1938; Praha 15.3.1939; pakten 23.8.1939.",
    "Norge: Hornsrud 1928 (18 dager); Menstadslaget 8.6.1931; NS ca. 2,2 % (1933); kriseforliket og Hovedavtalen 1935; alderstrygd 1936; arbeidsledighetstrygd 1938; arbeidsløshet over 30 % blant fagorganiserte tidlig 1930-tall.",
    "Sjekk at kildelenkene fungerer."
  ]
};
