/* Tema: Demokratiet i Norge (samfunnsfag – samfunnskunnskap, 8. trinn)
   Formatering: se forklaringen øverst i sf8-industrielle-revolusjonen.js
   Utvidet desember 2026 til et stort tema i fem deler med tekst på tre nivåer (lett / vanlig / utfordring).
   Målet er en enkel og oversiktlig forståelse av Norges politiske system, med Rogaland og Stavanger
   som eksempler på fylke og kommune.
   Faktagrunnlag: Store norske leksikon (demokrati, politisk system, Norges politiske system, Stortinget,
   Temaside: Stortingsvalg, fylke, kommune, Rogaland, Stavanger, Norge), SSB, Stortinget.no og
   Stavanger kommune. Bare brukt som faktagrunnlag – all tekst er skrevet med egne ord.
   NB: Navn på ordfører, fylkesordfører og tall fra valg endrer seg – se «kontroller» nederst. */

window.LV = window.LV || {};
window.LV.tema = {
  id: "sf8-demokratiet-i-norge",
  fag: "samfunnsfag",
  trinn: 8,
  sprak: "nb",
  tittel: "Demokratiet i Norge – Storting, regjering og kommune",

  ingress: "Hvem bestemmer hvor mye det koster å ta bussen, om skolen din får ny gymsal, eller hvor mye skatt foreldrene dine betaler? I et demokrati er det til syvende og sist folket som bestemmer – gjennom valg. I dette temaet lærer du hvordan Norge styres på tre nivåer: staten med Stortinget og regjeringen i Oslo, fylket – med Rogaland som eksempel – og kommunen, der Stavanger er eksempelet. Du lærer også hvordan valg fungerer, hvordan en lov blir til, og hvordan du kan påvirke lenge før du får stemmerett.",

  maal: [
    "forklare hva demokrati er, og hvordan makten er delt i Norge",
    "beskrive hvordan Stortinget og regjeringen arbeider, og hvordan en lov blir til",
    "forklare hvordan stortingsvalg, kommunevalg og fylkestingsvalg foregår, og hvordan en regjering blir dannet",
    "beskrive hvilke oppgaver staten, fylkeskommunen og kommunen har, med Rogaland og Stavanger som eksempler",
    "drøfte hvordan unge kan påvirke samfunnet, og hvilke utfordringer demokratiet har i dag"
  ],

  startsporsmal: "Hvis du fikk bestemme én ting i kommunen din, hva ville det vært? Og hvem tror du egentlig bestemmer over den saken i dag – kommunen, fylket eller staten?",

  avsnitt: [
    // =========================================================
    // DEL 1: GRUNNLAGET
    // =========================================================
    {
      del: "Grunnlaget",
      tittel: "Hva er demokrati?",
      lett: [
        "**Demokrati** betyr **«folkestyre»**. Det er folket som har makten.",
        "Norge er et **representativt demokrati**: Vi velger politikere som bestemmer for oss.",
        "I et **direkte demokrati** stemmer folket selv over sakene.",
        "Et demokrati trenger også **ytringsfrihet**, **frie medier** og at **alle er like for loven**."
      ],
      tekst: [
        "Ordet [[demokrati]] kommer fra gresk og betyr «folkestyre». I et demokrati er det folket som har makten. Norge er et [[representativt demokrati]]: Vi velger representanter som tar beslutningene på våre vegne. I et **direkte demokrati** stemmer folket selv over sakene, for eksempel gjennom [[folkeavstemninger|folkeavstemning]]. I Norge har vi hatt noen få folkeavstemninger, blant annet om EU-medlemskap i 1972 og 1994. Begge gangene stemte et flertall nei.",
        "Et demokrati er mer enn valg. Det krever også [[ytringsfrihet]], frie medier, at folk kan organisere seg, at mindretallet blir beskyttet, og at alle er like for loven. Når flertallet bestemmer, må det likevel ikke ta fra mindretallet de grunnleggende rettighetene. Derfor sier vi at demokrati både er **flertallsstyre** og **mindretallsvern**."
      ],
      utfordring: [
        "Statsvitere skiller ofte mellom et **formelt** og et **liberalt** demokrati. Et formelt demokrati har valg, men kanskje ikke frie medier eller uavhengige domstoler. Noen land holder valg der resultatet er bestemt på forhånd. Et liberalt demokrati har både frie valg og sterke rettigheter for den enkelte. Hvorfor er det ikke nok å ha valg for å kalle et land et demokrati?",
        "Organisasjoner som måler demokrati i verden, plasserer Norge helt i toppen. Men ingen demokratier er perfekte. Diskuter: Hva kunne gjort demokratiet i Norge enda bedre?"
      ],
      stoppOgTenk: "Hvorfor er det viktig å beskytte mindretallet i et demokrati, selv om flertallet bestemmer?"
    },
    {
      del: "Grunnlaget",
      tittel: "Grunnloven – spillereglene",
      lett: [
        "**Grunnloven** er Norges viktigste lov. Den ble skrevet på **Eidsvoll** i **1814**.",
        "Grunnloven sier hvordan landet skal styres, og hvilke **rettigheter** alle har.",
        "Den gjelder fortsatt i dag, men den er blitt **endret** mange ganger.",
        "Det er **vanskelig** å endre Grunnloven. Det er med vilje."
      ],
      tekst: [
        "[[Grunnloven]] er Norges viktigste lov. Den ble vedtatt på Eidsvoll 17. mai 1814 og er en av de eldste grunnlovene i verden som fortsatt er i bruk. Grunnloven er som spillereglene for demokratiet: Den sier hvem som har makt, hvordan makten skal deles, og hvilke rettigheter innbyggerne har. Alle andre lover må følge Grunnloven.",
        "Mye har endret seg siden 1814. Den gang kunne bare en liten del av mennene stemme. I dag gir Grunnloven stemmerett til alle norske borgere over 18 år, og i 2014 fikk den et eget kapittel om **menneskerettigheter**, med blant annet retten til liv, ytringsfrihet, religionsfrihet, barns rettigheter og retten til et sunt miljø.",
        "Det er med vilje vanskelig å endre Grunnloven. Et forslag må legges fram for Stortinget, og så må det gå et valg før det nye Stortinget kan vedta endringen. Da må minst to tredeler av representantene stemme for. På den måten kan ikke et tilfeldig flertall endre spillereglene i en fart."
      ],
      utfordring: [
        "Hvorfor tror du det skal være vanskeligere å endre Grunnloven enn vanlige lover? Tenk på hva som kunne skjedd hvis et parti med flertall kunne endre reglene for valg eller ytringsfrihet over natten.",
        "Les mer om hvordan Grunnloven ble til i temaet «1814 og Grunnloven». Sammenlign rettighetene i 1814 med rettighetene i Grunnloven i dag."
      ]
    },
    {
      del: "Grunnlaget",
      tittel: "Tre statsmakter",
      lett: [
        "Makten i Norge er **delt i tre**.",
        "**Stortinget** lager lovene. Det er den **lovgivende** makten.",
        "**Regjeringen** styrer landet. Det er den **utøvende** makten.",
        "**Domstolene** dømmer om lovene er brutt. Det er den **dømmende** makten.",
        "Når makten er delt, kan ingen få for mye makt, og de tre kan **passe på** hverandre."
      ],
      tekst: [
        "Makten i Norge er delt i tre, etter ideene til den franske filosofen Montesquieu. Dette kalles [[maktfordeling]]. [[Stortinget]] har den **lovgivende** makten: Det vedtar lover og statsbudsjettet. [[Regjeringen|regjering]] har den **utøvende** makten: Den styrer landet og setter lovene ut i livet. **Domstolene** har den **dømmende** makten: De avgjør om lovene er brutt, og om staten selv følger loven. Den øverste domstolen er Høyesterett.",
        "Kongen er formelt statsoverhode, men har ingen politisk makt. Han underskriver lover og utnevner statsråder, men det er regjeringen som tar avgjørelsene og har ansvaret. Dette er et [[konstitusjonelt monarki]].",
        "Maktfordelingen skal hindre at noen får for mye makt. De tre statsmaktene kontrollerer hverandre: Stortinget kontrollerer regjeringen, domstolene kan si at en lov bryter Grunnloven, og regjeringen må følge lovene som Stortinget vedtar."
      ],
      utfordring: [
        "Noen kaller **mediene** for «den fjerde statsmakt», fordi de avslører maktmisbruk og gir folk informasjon de trenger for å stemme. Er det en god betegnelse? Hvem kontrollerer mediene?",
        "Sammenlign med et diktatur, der én person eller ett parti har all makten. Hva skjer med domstolene og mediene i et slikt land? Du kan lese mer i temaet «Demokrati og diktatur»."
      ],
      stoppOgTenk: "Hva kunne skjedd hvis den samme personen både lagde lovene, styrte landet og var dommer?"
    },

    // =========================================================
    // DEL 2: STATEN – STORTING OG REGJERING
    // =========================================================
    {
      del: "Staten – Storting og regjering",
      tittel: "Stortinget",
      lett: [
        "**Stortinget** ligger i **Oslo**. Det har **169 representanter**.",
        "Representantene velges hvert **fjerde år**. De kommer fra hele landet.",
        "**Rogaland** har **14** representanter på Stortinget.",
        "Stortinget har tre hovedoppgaver: lage **lover**, bestemme **statsbudsjettet** og **kontrollere regjeringen**.",
        "Mye av arbeidet skjer i **komiteer**."
      ],
      tekst: [
        "[[Stortinget]] er Norges nasjonalforsamling. Det har 169 representanter som blir valgt hvert fjerde år ved stortingsvalg. Landet er delt i 19 [[valgdistrikter|valgdistrikt]], og hvert distrikt velger sine egne representanter. Distrikter med mange innbyggere får flere plasser enn distrikter med få. Rogaland har 14 representanter, mens Finnmark har 4.",
        "Stortinget har tre hovedoppgaver: Det vedtar **lover**, det bestemmer **statsbudsjettet** – hvor mye staten skal få inn i skatter og avgifter, og hva pengene skal brukes til – og det **kontrollerer regjeringen**. Stortinget kan også endre Grunnloven.",
        "Mye av arbeidet skjer i [[komiteer|komité]]. Hver representant sitter i én fagkomité, for eksempel utdannings- og forskningskomiteen eller transport- og kommunikasjonskomiteen. Der går de grundig gjennom sakene før de blir behandlet og avstemt i stortingssalen. Møtene i salen ledes av **stortingspresidenten**."
      ],
      utfordring: [
        "Valgdistriktene har ikke helt like mange innbyggere per representant. I valgordningen teller også **areal**: Store fylker med få innbyggere, som Finnmark, får litt flere representanter enn folketallet alene skulle tilsi. Hvorfor tror du det er slik? Er det rettferdig?",
        "Representantene skal representere hele folket, men de er valgt fra et bestemt fylke og et bestemt parti. Hva skal en stortingsrepresentant fra Rogaland gjøre hvis det partiet mener, er dårlig for Rogaland?"
      ],
      stoppOgTenk: "Hvorfor tror du det er viktig at Stortinget kan kontrollere regjeringen?"
    },
    {
      del: "Staten – Storting og regjering",
      tittel: "Slik blir en lov til",
      lett: [
        "**1.** Noen får en **idé** til en ny lov. Ofte er det regjeringen.",
        "**2.** Forslaget sendes på **høring**. Organisasjoner og folk kan si hva de mener.",
        "**3.** Regjeringen sender lovforslaget til **Stortinget**.",
        "**4.** En **komité** på Stortinget går gjennom forslaget.",
        "**5.** Stortinget **diskuterer** og **stemmer**. Hvis flertallet sier ja, blir det en lov.",
        "**6.** Kongen og regjeringen **underskriver** loven."
      ],
      tekst: [
        "De fleste nye lover begynner i et departement. Regjeringen vil for eksempel endre reglene for skolen, og Kunnskapsdepartementet skriver et forslag. Forslaget sendes først på [[høring]]: Organisasjoner, kommuner, fagfolk og vanlige innbyggere kan si hva de mener. Elevorganisasjonen kan for eksempel sende et høringssvar om en ny opplæringslov.",
        "Deretter sender regjeringen et lovforslag, en **proposisjon**, til Stortinget. Der blir saken sendt til riktig komité, som går gjennom forslaget, kanskje inviterer til møter med dem saken gjelder, og skriver en **innstilling**. Så blir saken debattert i stortingssalen, og representantene stemmer. Får forslaget flertall, er loven vedtatt.",
        "Til slutt blir loven underskrevet av Kongen i [[statsråd]] – møtet mellom Kongen og regjeringen på Slottet – og kunngjort. Da bestemmer regjeringen når den skal gjelde fra. Også stortingsrepresentantene kan selv foreslå nye lover, men det er sjeldnere at slike forslag får flertall."
      ],
      utfordring: [
        "Høringer gjør at mange kan påvirke en lov før den blir vedtatt. Men det er ofte store organisasjoner med mye kunnskap og penger som skriver flest høringssvar. Diskuter: Har alle like stor mulighet til å påvirke? Hvem kan bli oversett?",
        "Finn en lov som har blitt vedtatt eller endret det siste året, for eksempel på stortinget.no. Følg saken bakover: Hvem foreslo den? Hva sa komiteen? Hvordan stemte partiene?"
      ],
      stoppOgTenk: "Hvorfor tror du et lovforslag sendes på høring før det blir vedtatt?"
    },
    {
      del: "Staten – Storting og regjering",
      tittel: "Regjeringen",
      lett: [
        "Lederen for regjeringen er **statsministeren**.",
        "De andre i regjeringen heter **statsråder**. Hver statsråd leder et **departement**, for eksempel for skole eller helse.",
        "Regjeringen legger fram forslag til **statsbudsjett** hver høst.",
        "En regjering kan ha **ett** eller **flere partier**."
      ],
      tekst: [
        "[[Regjeringen|regjering]] ledes av [[statsministeren|statsminister]]. De andre medlemmene kalles **statsråder**. De fleste statsrådene leder hvert sitt [[departement]], for eksempel Kunnskapsdepartementet, som har ansvar for skolen, Helse- og omsorgsdepartementet eller Samferdselsdepartementet. Departementene er en slags «kontorer» med mange ansatte fagfolk som hjelper statsråden.",
        "Regjeringen styrer landet og setter lovene ut i livet. Den legger fram de fleste lovforslagene, og hver høst legger den fram forslag til **statsbudsjett** for neste år. Hver fredag møtes regjeringen og Kongen i statsråd på Slottet, der viktige vedtak blir gjort formelle.",
        "En regjering kan bestå av ett parti eller flere partier som samarbeider. Har regjeringspartiene til sammen over halvparten av plassene på Stortinget – minst 85 av 169 – er det en **flertallsregjering**. Har de ikke det, er det en **mindretallsregjering**, som må samarbeide med andre partier for å få vedtatt forslagene sine. Mindretallsregjeringer er vanlige i Norge."
      ],
      utfordring: [
        "Statsbudsjettet er den viktigste politiske saken hvert år. Regjeringen legger det fram i oktober, og Stortinget skal vedta det før jul. Mindretallsregjeringer må ofte forhandle lenge med andre partier for å få budsjettet vedtatt. Hva kan skje hvis de ikke blir enige?",
        "En stor del av statens inntekter kommer fra skatter og avgifter, men Norge har også **Statens pensjonsfond utland**, ofte kalt oljefondet. Regjeringen kan bare bruke en liten del av fondet hvert år. Hvorfor tror du politikerne har laget en slik regel?"
      ]
    },
    {
      del: "Staten – Storting og regjering",
      tittel: "Parlamentarisme: Stortinget passer på regjeringen",
      lett: [
        "I Norge må regjeringen ha **tillit** fra Stortinget.",
        "Hvis et flertall på Stortinget sier at de **ikke har tillit** til regjeringen, må den **gå av**.",
        "Dette kalles **parlamentarisme**. Det ble innført i **1884**.",
        "Stortinget kan også stille **spørsmål** til statsrådene. Statsrådene må svare."
      ],
      tekst: [
        "Norge har [[parlamentarisme]]. Det betyr at regjeringen må ha tillit fra flertallet på Stortinget. Hvis et flertall vedtar **mistillit** til regjeringen eller en statsråd, må de gå av. Parlamentarismen ble innført i Norge i 1884, etter en lang strid mellom Stortinget og kongen. Den første regjeringen som bygde på flertallet i Stortinget, ble ledet av Johan Sverdrup.",
        "Stortinget har mange måter å kontrollere regjeringen på. Hver onsdag er det **spørretime**, der stortingsrepresentantene kan stille spørsmål direkte til statsrådene, og debatten blir sendt på TV og nett. Representantene kan også sende skriftlige spørsmål som må besvares. **Kontroll- og konstitusjonskomiteen** undersøker saker der regjeringen kan ha gjort feil.",
        "Stortinget har også egne organer som kontrollerer forvaltningen. **Riksrevisjonen** sjekker at statens penger blir brukt riktig, og **Sivilombudet** hjelper innbyggere som mener at de er blitt urettferdig behandlet av offentlige myndigheter."
      ],
      utfordring: [
        "I praksis er det sjelden at en regjering må gå av etter et mistillitsforslag. Ofte går regjeringen av før det kommer så langt, eller den stiller **kabinettsspørsmål**: Den sier at den vil gå av hvis den taper en bestemt avstemning. Hvorfor tror du en regjering kan velge å gjøre dette?",
        "Sammenlign med USA, der presidenten ikke trenger tillit fra Kongressen og sitter i fire år uansett. Hva er fordelene og ulempene med de to systemene? Du kan lese mer i temaet «Demokrati og diktatur»."
      ],
      stoppOgTenk: "Hvorfor tror du det er viktig at statsrådene må svare på spørsmål fra Stortinget?"
    },

    // =========================================================
    // DEL 3: PARTIER OG VALG
    // =========================================================
    {
      del: "Partier og valg",
      tittel: "Politiske partier",
      lett: [
        "Et **parti** er en gruppe mennesker med noenlunde like meninger om hvordan samfunnet bør være.",
        "Partiene lager et **program** som sier hva de vil gjøre hvis de får makt.",
        "Partier til **venstre** vil ofte at staten skal gjøre mye og at forskjellene skal være små.",
        "Partier til **høyre** vil ofte ha lavere skatt og mer frihet for den enkelte.",
        "Etter valget i **2025** er det **ni partier** på Stortinget."
      ],
      tekst: [
        "Et [[politisk parti]] er en organisasjon av mennesker som har noenlunde like meninger om hvordan samfunnet bør være. Partiene velger ledere, lager et **partiprogram** og stiller lister med kandidater ved valg. Uten partier ville det vært vanskelig for velgerne å vite hva de stemmer på.",
        "Partiene blir ofte plassert på en skala fra venstre til høyre. Partier på **venstresiden** vil ofte at staten skal ha en stor rolle, at skattene kan være høye for å betale for felles goder, og at forskjellene mellom folk skal være små. Partier på **høyresiden** legger ofte mer vekt på markedet, lavere skatt og den enkeltes frihet og ansvar. Partier i **sentrum** ligger et sted imellom.",
        "Mange saker passer ikke inn på denne skalaen. Noen partier er særlig opptatt av miljø og klima, av distriktene, av innvandring eller av kristne verdier. Etter stortingsvalget i 2025 er ni partier representert på Stortinget: Rødt, Sosialistisk Venstreparti (SV), Miljøpartiet De Grønne (MDG), Arbeiderpartiet (Ap), Senterpartiet (Sp), Kristelig Folkeparti (KrF), Venstre (V), Høyre (H) og Fremskrittspartiet (FrP)."
      ],
      utfordring: [
        "Venstre-høyre-skalaen er en forenkling. Statsvitere bruker ofte flere skalaer, for eksempel en for økonomi (stat eller marked), en for verdier (tradisjonelle eller liberale) og en for sentrum–periferi (by eller distrikt). Prøv å plassere noen partier på to skalaer samtidig. Blir bildet annerledes?",
        "Mange partier har egne ungdomspartier, for eksempel Unge Høyre, AUF, FpU, Rød Ungdom eller Grønn Ungdom. Hvorfor tror du ungdomspartiene ofte er mer radikale enn morpartiene?"
      ]
    },
    {
      del: "Partier og valg",
      tittel: "Valg i Norge",
      lett: [
        "I Norge er det **valg hvert andre år**.",
        "Det ene året er det **stortingsvalg**. To år etter er det **kommunevalg** og **fylkestingsvalg**.",
        "Du må være **18 år** for å stemme. Du må fylle 18 innen utgangen av valgåret.",
        "Valget er **hemmelig**. Ingen får vite hva du stemmer.",
        "I **2025** stemte **80 prosent** av velgerne ved stortingsvalget."
      ],
      tekst: [
        "I Norge er det valg hvert andre år. Hvert fjerde år er det [[stortingsvalg]], neste gang i 2029. To år etter stortingsvalget er det [[kommunevalg]] og fylkestingsvalg på samme dag, neste gang i 2027. Samtidig med stortingsvalget er det også valg til **Sametinget** for dem som står i Sametingets valgmanntall.",
        "Alle norske statsborgere som har fylt 18 år innen utgangen av valgåret, har [[stemmerett]] ved stortingsvalg. Ved kommune- og fylkestingsvalg kan også utenlandske statsborgere stemme hvis de har bodd lovlig i Norge i minst tre år. Valget er **hemmelig**: Du går alene bak et forheng, legger stemmeseddelen i en konvolutt og leverer den. Du kan også **forhåndsstemme** i ukene før valgdagen.",
        "Norge bruker [[forholdstallsvalg]]. Det betyr at partiene får plasser omtrent i forhold til hvor mange stemmer de får. I tillegg til de 150 plassene som fordeles i valgdistriktene, er det 19 **utjevningsmandater**, ett i hvert distrikt, som skal gjøre resultatet mer rettferdig for partier som har mange stemmer spredt over hele landet. For å få utjevningsmandater må et parti ha minst 4 prosent av stemmene i hele landet. Dette kalles **sperregrensen**. Ved stortingsvalget i 2025 var valgdeltakelsen 80 prosent."
      ],
      utfordring: [
        "I noen land, for eksempel Storbritannia og USA, brukes **flertallsvalg** i enmannskretser: Den kandidaten som får flest stemmer i hver krets, vinner, og alle andre stemmer går tapt. Det gir ofte to store partier. Forholdstallsvalg gir flere partier og oftere samarbeidsregjeringer. Hvilket system synes du er mest rettferdig? Du kan lese om det britiske systemet i engelsktemaet «Democracy in Britain».",
        "Ved stortingsvalget i 2025 stemte 76 prosent av velgerne mellom 18 og 21 år. Blant de unge stemte flere jenter enn gutter. Hvorfor tror du det er slik? Hva kunne fått flere unge til å stemme?"
      ],
      stoppOgTenk: "Hvorfor tror du det er så viktig at valget er hemmelig?"
    },
    {
      del: "Partier og valg",
      tittel: "Etter valget: Hvem får styre?",
      lett: [
        "Etter valget teller man hvor mange **plasser** hvert parti har fått på Stortinget.",
        "Partiene må få med seg **85 av 169** representanter for å ha **flertall**.",
        "Ofte må flere partier **samarbeide**.",
        "Etter valget i **2025** fikk **Arbeiderpartiet** flest plasser: **53**. Arbeiderpartiet fortsatte i regjering alene.",
        "Regjeringen må samarbeide med andre partier for å få flertall på Stortinget."
      ],
      tekst: [
        "Når stemmene er talt opp, er det første store spørsmålet: Hvem skal danne regjering? Det er ikke nødvendigvis partiet som får flest stemmer. Det avgjørende er om partiet – alene eller sammen med andre – har nok støtte på Stortinget. For å ha flertall trengs 85 av 169 representanter.",
        "Vi kan bruke stortingsvalget i 2025 som eksempel. Arbeiderpartiet fikk 53 plasser, Fremskrittspartiet 47 og Høyre 24. Deretter kom SV, Senterpartiet og Rødt med 9 hver, MDG med 8, KrF med 7 og Venstre med 3. Partiene på venstresiden og i sentrum – Ap, SV, Sp, Rødt og MDG – fikk til sammen 88 plasser, altså flertall. Derfor fortsatte Arbeiderpartiet å sitte i regjering alene, med Jonas Gahr Støre som statsminister, men regjeringen må forhandle med de andre fire partiene for å få flertall for forslagene sine.",
        "Når flere partier sitter i regjering sammen, kalles det en [[koalisjonsregjering]]. Da må partiene forhandle seg fram til en felles plattform. Hvert parti må gi opp noe av det det ønsker, for å få gjennomslag for andre saker. Slike kompromisser er en viktig del av norsk politikk."
      ],
      utfordring: [
        "Lag en enkel oversikt over mandatene fra 2025. Prøv å finne andre kombinasjoner av partier som kunne fått flertall. Hvorfor er ikke alle kombinasjoner realistiske?",
        "Kompromisser blir noen ganger kritisert: Velgerne får ikke det partiet de stemte på lovet. Andre mener at kompromisser er selve kjernen i demokratiet, fordi flere syn blir tatt hensyn til. Hva mener du?"
      ],
      stoppOgTenk: "Hvorfor er det ikke alltid partiet med flest stemmer som får styre?"
    },

    // =========================================================
    // DEL 4: FYLKET OG KOMMUNEN – ROGALAND OG STAVANGER
    // =========================================================
    {
      del: "Fylket og kommunen",
      tittel: "Tre nivåer: stat, fylke og kommune",
      lett: [
        "Norge styres på **tre nivåer**: **staten**, **fylket** og **kommunen**.",
        "**Staten** har ansvar for det som gjelder **hele landet**, som politi, forsvar, sykehus og universiteter.",
        "**Fylkeskommunen** har ansvar for blant annet **videregående skole**, **busser** og **fylkesveier**.",
        "**Kommunen** har ansvar for mye i hverdagen, som **barnehage**, **barneskole**, **ungdomsskole** og **sykehjem**.",
        "Norge har **15 fylker** og **357 kommuner**."
      ],
      tekst: [
        "Norge styres på tre nivåer. **Staten** – Stortinget, regjeringen og alle statlige etater – har ansvar for det som gjelder hele landet: lover, forsvar, politi, domstoler, sykehus, universiteter, trygd og pensjon, jernbane og riksveier. **Fylkeskommunen** har ansvar for oppgaver som gjelder en større region. **Kommunen** har ansvar for de tjenestene som ligger nærmest innbyggerne.",
        "Fra 1. januar 2024 har Norge 15 [[fylker|fylke]] og 357 [[kommuner|kommune]]. Både fylkene og kommunene har egne folkevalgte, som velges ved fylkestingsvalg og kommunevalg. Dette kalles **lokalt selvstyre**: Folk i et område skal selv kunne bestemme over saker som angår dem. Det lokale selvstyret i Norge går tilbake til **formannskapslovene** fra 1837.",
        "Staten har også et kontor i hvert fylke: **Statsforvalteren**. Statsforvalteren passer på at kommunene følger lovene, for eksempel at skolene gir elevene det de har krav på. Statsforvalteren i Rogaland har kontor i Stavanger."
      ],
      utfordring: [
        "Hvem har ansvaret når skolebussen ikke kommer? Når veien utenfor huset ditt har hull? Når du skal begynne på videregående? Lag en tabell med tre kolonner – stat, fylke, kommune – og plasser minst ti tjenester du bruker i hverdagen.",
        "Antallet fylker har endret seg flere ganger. I 2020 ble mange fylker slått sammen, og Norge fikk 11 fylker. Etter mye protest ble flere av dem delt opp igjen i 2024. Rogaland var ett av fylkene som ikke ble endret. Hvorfor tror du sammenslåinger av fylker og kommuner skaper så mye debatt?"
      ],
      stoppOgTenk: "Hvorfor tror du det er lurt at noen saker blir bestemt lokalt, og ikke i Oslo?"
    },
    {
      del: "Fylket og kommunen",
      tittel: "Fylkeskommunen – eksempel: Rogaland",
      lett: [
        "**Rogaland** er et fylke på Vestlandet med rundt **510 000** innbyggere.",
        "Rogaland har **23 kommuner**. Den største er **Stavanger**, og den minste er **Utsira**.",
        "Fylket styres av **fylkestinget**. Det har **47 medlemmer** som velges hvert fjerde år.",
        "Lederen heter **fylkesordfører**.",
        "Rogaland fylkeskommune har ansvar for blant annet **videregående skoler**, **bussene** til **Kolumbus** og **fylkesveiene**."
      ],
      tekst: [
        "[[Rogaland]] har rundt 510 000 innbyggere og er det fjerde største fylket i Norge etter folketall. Fylket har 23 kommuner, fra Stavanger med rundt 150 000 innbyggere til Utsira med litt over 200. Nesten sju av ti innbyggere bor på Jæren, der Stavanger og Sandnes ligger. Fylkeskommunens administrasjon ligger i Stavanger.",
        "Det øverste organet i fylkeskommunen er [[fylkestinget]]. I Rogaland har det 47 medlemmer, som ble valgt ved fylkestingsvalget i 2023. Fylkestinget velger en [[fylkesordfører]], som leder møtene, og et **fylkesutvalg**, som forbereder sakene. Etter valget i 2023 er Høyre det største partiet i fylkestinget i Rogaland, og fylkesordføreren er fra Høyre.",
        "Rogaland fylkeskommune har ansvar for blant annet de offentlige **videregående skolene** – rundt 30 skoler – og for **kollektivtransporten** gjennom selskapet **Kolumbus**, som kjører busser og hurtigbåter i hele fylket. Fylkeskommunen har også ansvar for **fylkesveiene**, **tannhelsetjenesten** for barn og unge, kultur og kulturminner, og for å planlegge utviklingen av hele regionen sammen med kommunene."
      ],
      utfordring: [
        "Når du går ut av ungdomsskolen, er det fylkeskommunen som tar over ansvaret for utdanningen din. Det er fylkestinget som bestemmer hvilke linjer og skoler det skal være i Rogaland, og hvor mye det skal koste å ta bussen. Finn ut: Hvor mye koster et ungdomskort hos Kolumbus? Hvem bestemmer prisen?",
        "Noen mener at fylkeskommunen er unødvendig, og at oppgavene heller burde vært fordelt mellom staten og kommunene. Andre mener at det trengs et regionalt nivå for å planlegge veier, busser og skoler over kommunegrensene. Hva mener du?"
      ],
      stoppOgTenk: "Hvilke av fylkeskommunens oppgaver kommer du til å merke mest de neste årene?"
    },
    {
      del: "Fylket og kommunen",
      tittel: "Kommunen – eksempel: Stavanger",
      lett: [
        "**Stavanger** er en kommune i Rogaland med rundt **150 000** innbyggere.",
        "Kommunen styres av **kommunestyret**. I Stavanger heter det **bystyret**, og det har **67 medlemmer**.",
        "Lederen heter **ordfører**.",
        "I det daglige ledes arbeidet av en **kommunedirektør** og mange ansatte.",
        "Kommunen har ansvar for blant annet **barnehager**, **barneskoler**, **ungdomsskoler**, **sykehjem**, **vann** og **søppel**."
      ],
      tekst: [
        "[[Stavanger]] er Norges fjerde største by og har rundt 150 000 innbyggere. I 2020 ble Stavanger slått sammen med øykommunene Finnøy og Rennesøy. Kommunen styres av [[kommunestyret]], som i Stavanger kalles **bystyret**. Det har 67 medlemmer og ble valgt ved kommunevalget i 2023. Bystyret velger en [[ordfører]], som leder møtene og representerer kommunen utad, og et **formannskap**, som forbereder de viktigste sakene, for eksempel budsjettet.",
        "Valget i 2023 er et godt eksempel på at det ikke alltid er det største partiet som får ordføreren. Arbeiderpartiet fikk flest plasser i bystyret, 22, men Høyre, som fikk 21, fikk ordføreren etter å ha inngått et samarbeid med flere andre partier. Til sammen hadde de flertall. Det er det samme prinsippet som når en regjering dannes etter stortingsvalget.",
        "Politikerne bestemmer, men selve arbeidet gjøres av kommunens administrasjon, som ledes av en **kommunedirektør**. Stavanger kommune har tusenvis av ansatte: lærere, barnehageansatte, sykepleiere, ingeniører og mange flere. Kommunen har ansvar for barnehager, barneskoler og ungdomsskoler, sykehjem og hjemmetjeneste, helsestasjon og fastleger, barnevern, vann, avløp og renovasjon, kommunale veier, parker, bibliotek og kulturskole. Kommunen lager også arealplaner som bestemmer hvor det kan bygges boliger, butikker og idrettsanlegg."
      ],
      utfordring: [
        "Finn ut hvem som er ordfører i din egen kommune, og hvilket parti hen tilhører. Hvor mange medlemmer har kommunestyret, og hvilke partier er størst? Sammenlign med Stavanger.",
        "Møtene i kommunestyret er åpne for publikum, og mange kommuner sender dem direkte på nett. Finn sakslisten til et kommunestyremøte i din kommune eller i Stavanger. Velg én sak og finn ut: Hva skal bestemmes? Hva mener de ulike partiene?"
      ],
      stoppOgTenk: "Hvilke av kommunens oppgaver bruker du selv hver eneste dag?"
    },
    {
      del: "Fylket og kommunen",
      tittel: "Store og små kommuner: Stavanger og Utsira",
      lett: [
        "**Utsira** er en liten øy i Rogaland. Det er den **minste kommunen** i Norge, med litt over **200** innbyggere.",
        "**Stavanger** har rundt **150 000** innbyggere – nesten **700 ganger** så mange.",
        "Likevel har begge kommunene **de samme oppgavene**.",
        "Små kommuner **samarbeider** ofte med andre kommuner for å klare alt."
      ],
      tekst: [
        "Utsira, en øy vest for Haugesund, er Norges minste kommune etter folketall, med litt over 200 innbyggere. Stavanger har nesten 700 ganger så mange. Likevel har de to kommunene i hovedsak de samme oppgavene: Begge må sørge for barnehage, skole, helsetjenester, eldreomsorg og vann. Dette kalles **generalistkommuneprinsippet**.",
        "For en liten kommune kan det være krevende. På Utsira går det bare noen få elever i hver klasse, og kommunen har få ansatte som må dekke mange oppgaver. Derfor samarbeider små kommuner ofte med nabokommunene, for eksempel om barnevern, legevakt eller brannvesen. Dette kalles **interkommunalt samarbeid**.",
        "Fordelen med små kommuner er nærheten: Alle kjenner ordføreren, og det er kort vei fra innbyggerne til dem som bestemmer. Fordelen med store kommuner er at de har flere fagfolk og bedre råd til gode tjenester. Dette er en av grunnene til at staten de siste årene har oppmuntret kommuner til å slå seg sammen, slik Stavanger, Finnøy og Rennesøy gjorde i 2020."
      ],
      utfordring: [
        "Hvis Utsira og Stavanger ble slått sammen, ville Utsiras innbyggere fått rundt 0,1 prosent av stemmene i den nye kommunen. Hva ville skjedd med demokratiet på Utsira? Hva ville innbyggerne kunne vunnet?",
        "Diskuter: Bør Norge ha færre og større kommuner? Finn argumenter om nærhet, demokrati, kvalitet på tjenestene og økonomi."
      ]
    },
    {
      del: "Fylket og kommunen",
      tittel: "Hvor kommer pengene fra?",
      lett: [
        "Kommunen får penger fra **skatt** som innbyggerne betaler.",
        "Kommunen får også penger fra **staten**.",
        "Folk betaler **gebyrer** for noen tjenester, som vann, søppel og barnehage.",
        "Hvert år lager politikerne et **budsjett**. Der bestemmer de hva pengene skal brukes til.",
        "Pengene strekker ikke til alt. Politikerne må **prioritere**."
      ],
      tekst: [
        "Kommuner og fylkeskommuner trenger mye penger. Det meste kommer fra to kilder: **skatt** som innbyggerne betaler, og **overføringer fra staten**. Staten fordeler mye av pengene som **rammetilskudd**, som kommunene selv kan bestemme hvordan de vil bruke. Kommuner med mange eldre, mange barn eller lange avstander får mer, slik at alle kan gi omtrent like gode tjenester.",
        "I tillegg betaler innbyggerne **gebyrer** og egenandeler for noen tjenester, for eksempel vann, avløp, renovasjon, barnehage, SFO og kulturskole. Noen kommuner har også eiendomsskatt.",
        "Hver høst lager kommunedirektøren et forslag til [[budsjett]] for neste år, og i desember vedtar kommunestyret budsjettet. Det er en av de viktigste sakene politikerne behandler. Pengene strekker sjelden til alt, så politikerne må **prioritere**: Skal kommunen bygge en ny skole, pusse opp et sykehjem eller senke prisen på kulturskolen? Her viser forskjellene mellom partiene seg tydelig."
      ],
      utfordring: [
        "Lag et rollespill: Klassen er kommunestyret og har 100 millioner kroner ekstra å fordele. Det kommer forslag om ny idrettshall, flere lærere, et nytt sykehjem, gratis kollektivtransport for ungdom og lavere eiendomsskatt. Del dere i partier, forhandle og stem. Hva lærte dere om hvor vanskelig det er å prioritere?",
        "Hvorfor tror du staten gir mer penger til kommuner med mange eldre eller lange avstander? Er det rettferdig at innbyggere i rike kommuner er med på å betale for tjenester i andre kommuner?"
      ],
      stoppOgTenk: "Hvis du var ordfører, hva ville du brukt mest penger på?"
    },

    // =========================================================
    // DEL 5: DU OG DEMOKRATIET
    // =========================================================
    {
      del: "Du og demokratiet",
      tittel: "Hvordan kan du påvirke?",
      lett: [
        "Du kan påvirke **før du er 18**.",
        "Du kan være med i **elevrådet** eller i **ungdomsrådet** i kommunen.",
        "Du kan bli med i en **organisasjon** eller et **ungdomsparti**.",
        "Du kan skrive **leserinnlegg**, samle **underskrifter** eller sende et **innbyggerforslag**.",
        "De som stemmer første gang de kan, fortsetter ofte å stemme **resten av livet**."
      ],
      tekst: [
        "Du trenger ikke vente til du er 18 for å påvirke samfunnet. På skolen kan du engasjere deg i **elevrådet**. Alle kommuner og fylkeskommuner skal ha et **ungdomsråd** eller et annet organ for ungdom, som skal få si sin mening om saker som angår unge, for eksempel fritidstilbud, skolevei, kollektivtransport og ungdomsklubber. Ungdomsrådene kan også få egne saker opp i kommunestyret.",
        "Du kan også bli med i en organisasjon som jobber for noe du bryr deg om, for eksempel miljø, idrett, dyrevern eller menneskerettigheter, eller i et ungdomsparti. Du kan skrive leserinnlegg, ta kontakt med lokalpolitikere, starte en underskriftskampanje eller delta i en lovlig demonstrasjon. Hvis minst 300 innbyggere i en kommune, eller 500 i et fylke, skriver under på et [[innbyggerforslag]], må kommunestyret eller fylkestinget behandle saken. Da kan også ungdom under 18 skrive under.",
        "Et levende demokrati trenger at folk deltar. Forskning viser at de som stemmer første gang de kan, ofte fortsetter å stemme resten av livet. Derfor er det viktig at unge lærer hvordan demokratiet fungerer – og at det er verdt å bry seg om."
      ],
      utfordring: [
        "Velg en sak som er viktig for deg og andre unge i kommunen din. Lag en plan: Hvem bestemmer over saken – kommunen, fylket eller staten? Hvem bør du kontakte? Hvilke metoder vil du bruke? Hvordan kan du få andre med deg?",
        "Finn ut om kommunen din har et ungdomsråd. Hvem sitter i det, hvordan blir de valgt, og hvilke saker har de jobbet med det siste året?"
      ],
      stoppOgTenk: "Hvilken sak ville du engasjert deg i hvis du skulle prøve å påvirke politikerne?"
    },
    {
      del: "Du og demokratiet",
      tittel: "Demokratiet i dag: utfordringer og debatter",
      lett: [
        "Demokratiet er ikke noe vi har **for alltid**. Det må tas vare på.",
        "Noen politikere får **hets** og **trusler**. Noen slutter derfor i politikken.",
        "På nett spres **falske nyheter** og propaganda. Det kan være vanskelig å vite hva som er sant.",
        "Noen mener at **16-åringer** burde få stemme. Andre er uenige."
      ],
      tekst: [
        "Norge har et sterkt demokrati, men det kommer ikke av seg selv. Mange lokalpolitikere forteller at de får hets og trusler, særlig på sosiale medier. Noen sier at de ikke vil stille til valg igjen. Hvis færre vil være politikere, blir demokratiet svakere.",
        "På nett kan falske nyheter, manipulerte bilder og propaganda spre seg raskt. Algoritmer viser oss ofte mer av det vi allerede er enige i. Da kan det bli vanskeligere å ha en felles samtale om fakta, og lettere å bli polarisert – at folk deler seg i grupper som ikke forstår hverandre. Derfor er **kildekritikk** og frie, uavhengige medier viktigere enn noen gang.",
        "En annen debatt handler om [[stemmerettsalder]]. Ved kommunevalgene i 2011 og 2015 fikk 16- og 17-åringer i noen kommuner prøve å stemme. Tilhengerne mener at unge er like opptatt av samfunnet som voksne, og at tidlig stemmerett kan gi høyere deltakelse resten av livet. Motstanderne mener at stemmeretten bør følge myndighetsalderen på 18 år. Foreløpig har Stortinget sagt nei til å senke stemmerettsalderen."
      ],
      utfordring: [
        "Hold en debatt i klassen: «16-åringer bør få stemmerett ved alle valg.» Del klassen i for og mot, og bruk argumenter fra temaet.",
        "Tenk over hvordan du selv får nyheter. Hvor ofte sjekker du hvem som står bak det du ser på sosiale medier? Lag tre gode råd for å avsløre falske nyheter.",
        "Demokratiet i Norge ble satt på prøve under andre verdenskrig, da landet var okkupert og Stortinget ikke kunne samles. Hva tror du er de største truslene mot demokratiet i dag?"
      ],
      stoppOgTenk: "Hva tror du er den største trusselen mot demokratiet i dag – og hva kan vi gjøre med den?"
    }
  ],

  tidslinje: [
    { dato: "17.5.1814", tekst: "Grunnloven blir vedtatt på Eidsvoll. Rundt 40 prosent av mennene over 25 år får stemmerett." },
    { dato: "1814", tekst: "Det første Stortinget samles i Christiania (Oslo)." },
    { dato: "1837", tekst: "Formannskapslovene gir Norge lokalt selvstyre i kommunene." },
    { dato: "1866", tekst: "Stortinget flytter inn i stortingsbygningen i Oslo." },
    { dato: "1884", tekst: "Parlamentarismen blir innført. Johan Sverdrup blir statsminister." },
    { dato: "1884", tekst: "De første politiske partiene, Venstre og Høyre, blir stiftet." },
    { dato: "1898", tekst: "Alle menn over 25 år får stemmerett ved stortingsvalg." },
    { dato: "1910", tekst: "Alle kvinner får stemmerett ved kommunevalg." },
    { dato: "1913", tekst: "Kvinner får alminnelig stemmerett ved stortingsvalg." },
    { dato: "1919", tekst: "Forholdstallsvalg blir innført. Det blir brukt første gang ved valget i 1921." },
    { dato: "1940–1945", tekst: "Norge er okkupert. Stortinget kan ikke samles, og regjeringen styrer fra London." },
    { dato: "1972 og 1994", tekst: "Folkeavstemninger om EU-medlemskap. Flertallet sier nei begge gangene." },
    { dato: "1978", tekst: "Stemmerettsalderen ved stortingsvalg blir senket til 18 år." },
    { dato: "1981", tekst: "Gro Harlem Brundtland blir Norges første kvinnelige statsminister." },
    { dato: "1989", tekst: "Sametinget åpner i Karasjok." },
    { dato: "2005", tekst: "Stortinget får 169 representanter og 19 utjevningsmandater." },
    { dato: "2009", tekst: "Inndelingen av Stortinget i Odelsting og Lagting blir avskaffet." },
    { dato: "2011 og 2015", tekst: "16- og 17-åringer får prøve å stemme ved kommunevalget i noen kommuner." },
    { dato: "2014", tekst: "Grunnloven får et eget kapittel om menneskerettigheter." },
    { dato: "2019", tekst: "Alle kommuner og fylkeskommuner må ha et ungdomsråd eller et lignende organ." },
    { dato: "1.1.2020", tekst: "Regionreformen: Norge får 11 fylker. Stavanger slås sammen med Finnøy og Rennesøy." },
    { dato: "September 2023", tekst: "Kommunevalg og fylkestingsvalg. Rogaland får en fylkesordfører fra Høyre, og Stavanger en ordfører fra Høyre." },
    { dato: "1.1.2024", tekst: "Flere fylker blir delt igjen. Norge får 15 fylker og 357 kommuner." },
    { dato: "8.9.2025", tekst: "Stortingsvalg. Valgdeltakelsen er 80 prosent. Regjeringen Støre (Ap) fortsetter." },
    { dato: "2027", tekst: "Neste kommune- og fylkestingsvalg." },
    { dato: "2029", tekst: "Neste stortingsvalg." }
  ],

  personer: [
    { navn: "Christian Magnus Falsen", levde: "1782–1830", rolle: "Embetsmann og grunnlovsfar", tekst: "Han var en av de mest innflytelsesrike på Eidsvoll i 1814 og blir ofte kalt «Grunnlovens far». Han var med på å skrive utkastet som Grunnloven bygger på." },
    { navn: "Johan Sverdrup", levde: "1816–1892", rolle: "Politiker og statsminister", tekst: "Han ledet Stortingets kamp mot kongens makt. I 1884 ble han statsminister i den første regjeringen som bygde på flertallet i Stortinget. Det var starten på parlamentarismen i Norge." },
    { navn: "Gina Krog", levde: "1847–1916", rolle: "Norsk kvinnesakskjemper", tekst: "Hun var en av lederne i kampen for at kvinner skulle få stemmerett i Norge. Hun var med på å starte Norsk Kvinnesaksforening i 1884 og Kvindestemmeretsforeningen i 1885. Kvinner fikk alminnelig stemmerett i 1913." },
    { navn: "Anna Rogstad", levde: "1854–1938", rolle: "Lærer og politiker", tekst: "I 1911 ble hun den første kvinnen som møtte på Stortinget, som vararepresentant for Frisinnede Venstre." },
    { navn: "Gro Harlem Brundtland", levde: "født 1939", rolle: "Statsminister", tekst: "I 1981 ble hun Norges første kvinnelige statsminister. Hun var statsminister tre ganger og ledet i 1986 en regjering der nesten halvparten av statsrådene var kvinner – noe som var uvanlig i verden på den tiden." }
  ],

  ord: {
    "demokrati": "Folkestyre – en styreform der folket har makten, for eksempel gjennom frie valg.",
    "representativt demokrati": "Et demokrati der folket velger representanter som tar beslutningene på deres vegne.",
    "folkeavstemning": "En avstemning der alle velgerne selv stemmer over én bestemt sak.",
    "ytringsfrihet": "Retten til å si, skrive og mene det man vil, innenfor lovens grenser.",
    "Grunnloven": "Norges viktigste lov, fra 1814. Den sier hvordan landet skal styres, og hvilke rettigheter alle har.",
    "maktfordeling": "Når makten i et land er delt mellom flere organer, slik at de kan kontrollere hverandre.",
    "konstitusjonelt monarki": "En styreform der landet har en konge eller dronning, men der makten er begrenset av en grunnlov.",
    "Stortinget": "Norges nasjonalforsamling, med 169 valgte representanter som vedtar lover og statsbudsjett og kontrollerer regjeringen.",
    "valgdistrikt": "Et område som velger sine egne representanter. Ved stortingsvalg er Norge delt i 19 valgdistrikter.",
    "komité": "En mindre gruppe representanter som går grundig gjennom saker innenfor et bestemt område.",
    "høring": "Når et forslag sendes ut slik at organisasjoner og innbyggere kan si hva de mener, før det blir vedtatt.",
    "statsråd": "1) Et medlem av regjeringen. 2) Møtet mellom Kongen og regjeringen på Slottet.",
    "regjering": "Statsministeren og statsrådene, som styrer landet og setter lovene ut i livet.",
    "statsminister": "Lederen for regjeringen.",
    "departement": "Et av regjeringens «kontorer», med ansvar for et bestemt område, for eksempel skole eller helse.",
    "parlamentarisme": "Et styresett der regjeringen må ha tillit fra flertallet i nasjonalforsamlingen for å kunne sitte.",
    "politisk parti": "En organisasjon av mennesker med noenlunde like meninger, som stiller til valg for å få politisk makt.",
    "stortingsvalg": "Valg av representanter til Stortinget, hvert fjerde år.",
    "kommunevalg": "Valg av representanter til kommunestyret, hvert fjerde år, to år etter stortingsvalget.",
    "stemmerett": "Retten til å stemme ved valg.",
    "forholdstallsvalg": "En valgordning der partiene får plasser omtrent i forhold til hvor mange stemmer de får.",
    "koalisjonsregjering": "En regjering der flere partier samarbeider.",
    "fylke": "Et større geografisk område i Norge. Norge har 15 fylker, blant dem Rogaland.",
    "fylkestinget": "Det øverste folkevalgte organet i en fylkeskommune.",
    "fylkesordfører": "Lederen av fylkestinget.",
    "Rogaland": "Et fylke på Vestlandet med rundt 510 000 innbyggere og 23 kommuner.",
    "kommune": "Et lokalt forvaltningsområde som har ansvar for blant annet grunnskole, barnehager og sykehjem. Norge har 357 kommuner.",
    "kommunestyret": "Det øverste folkevalgte organet i en kommune. I byer kalles det ofte bystyret.",
    "ordfører": "Lederen av kommunestyret, som også representerer kommunen utad.",
    "Stavanger": "Den største kommunen i Rogaland, med rundt 150 000 innbyggere.",
    "budsjett": "En plan for hvor mye penger man skal få inn, og hva pengene skal brukes til.",
    "innbyggerforslag": "Et forslag som innbyggerne kan sende til kommunen eller fylket. Har nok personer skrevet under, må politikerne behandle det.",
    "stemmerettsalder": "Alderen man må ha for å få stemme ved valg. I Norge er den 18 år."
  },

  sammendrag: [
    "Demokrati betyr folkestyre. Norge er et representativt demokrati, der vi velger politikere som bestemmer for oss.",
    "Grunnloven fra 1814 er Norges viktigste lov. Den sier hvordan landet skal styres, og hvilke rettigheter alle har.",
    "Makten er delt mellom Stortinget (lovgivende), regjeringen (utøvende) og domstolene (dømmende).",
    "Stortinget har 169 representanter fra 19 valgdistrikter. Rogaland har 14. Stortinget vedtar lover og statsbudsjett og kontrollerer regjeringen.",
    "En lov blir til gjennom forslag, høring, behandling i komité, debatt og avstemning i Stortinget.",
    "Regjeringen ledes av statsministeren og må ha tillit fra Stortinget. Dette kalles parlamentarisme.",
    "Det er valg hvert andre år: stortingsvalg, og to år senere kommune- og fylkestingsvalg. Alle over 18 kan stemme.",
    "Etter valget i 2025 fortsatte Arbeiderpartiet i regjering alene, med støtte fra andre partier for å få flertall.",
    "Norge styres på tre nivåer: staten, fylket og kommunen. Det er 15 fylker og 357 kommuner.",
    "Rogaland fylkeskommune har ansvar for blant annet videregående skoler, Kolumbus-bussene og fylkesveiene.",
    "Stavanger kommune styres av bystyret med 67 medlemmer, ledet av ordføreren. Kommunen har ansvar for barnehager, grunnskoler, sykehjem og mye mer.",
    "Utsira og Stavanger har de samme oppgavene, selv om de er svært ulike i størrelse.",
    "Unge kan påvirke gjennom elevråd, ungdomsråd, organisasjoner, leserinnlegg og innbyggerforslag."
  ],

  oppgaver: {
    1: {
      finn: [
        "Hva betyr ordet demokrati?",
        "Hvor mange representanter har Stortinget, og hvor mange kommer fra Rogaland?",
        "Hva heter lederen for regjeringen?",
        "Hvor mange fylker og kommuner har Norge?",
        "Hvor mange medlemmer har bystyret i Stavanger?",
        "Nevn tre oppgaver kommunen har, og tre oppgaver fylkeskommunen har."
      ],
      forsta: [
        "Forklar forskjellen på representativt og direkte demokrati.",
        "Forklar hvilke oppgaver de tre statsmaktene har.",
        "Forklar hva en ordfører gjør."
      ],
      diskuter: [
        { tekst: "Finn ut hvem som er ordfører i kommunen deres, og hvilket parti hen tilhører.", partner: true },
        { tekst: "Hvilken av kommunens oppgaver synes du er viktigst? Hvorfor?", partner: true }
      ]
    },
    2: {
      finn: [
        "Lag en tabell med tre kolonner – stat, fylke og kommune – og skriv inn minst fire oppgaver i hver.",
        "Beskriv stegene fra et lovforslag til en vedtatt lov.",
        "Finn fire måter unge kan påvirke samfunnet på."
      ],
      forsta: [
        "Forklar forskjellen på en flertallsregjering og en mindretallsregjering.",
        "Forklar hva parlamentarisme betyr, og hvordan Stortinget kontrollerer regjeringen.",
        "Forklar hvorfor Høyre fikk ordføreren i Stavanger i 2023, selv om Arbeiderpartiet var størst.",
        "Forklar hvorfor Utsira og Stavanger har de samme oppgavene, og hvilke utfordringer det gir."
      ],
      diskuter: [
        { tekst: "Bør stemmerettsalderen senkes til 16 år? Finn argumenter for og mot.", partner: true },
        { tekst: "Bør små kommuner som Utsira slås sammen med større kommuner?", partner: true }
      ]
    },
    3: {
      finn: [
        "Bruk minst tre avsnitt til å forklare hvordan et forslag kan bli til en lov i Norge – og hvem som kan påvirke underveis.",
        "Bruk mandatfordelingen fra 2025 til å forklare hvorfor Arbeiderpartiet kunne fortsette i regjering."
      ],
      forsta: [
        "Sammenlign demokratiet i Norge med demokratiet i Storbritannia eller USA. Hva er likt, og hva er ulikt?",
        "Forklar hvordan maktfordeling, frie valg og frie medier sammen beskytter demokratiet."
      ],
      diskuter: [
        "«Det er ikke nok å stemme hvert fjerde år for å ha et godt demokrati.» Drøft påstanden.",
        "Hold et kommunestyremøte i klassen: Fordel 100 millioner kroner mellom ulike forslag. Skriv etterpå en refleksjon om hva dere lærte om politiske prioriteringer.",
        "Eksamensøving: Lag en god problemstilling om unges deltakelse i demokratiet. Skriv tre hovedpunkter og finn én kilde til hvert punkt."
      ]
    }
  },

  kobletTil: ["sf8-1814-grunnloven", "sf8-rettsstaten", "sf8-hva-er-et-samfunn", "sf8-kildekritikk", "sf8-unionen-1905", "sf10-demokrati-diktatur", "sf10-okkupasjonen", "en8-democracy-britain", "en10-democracy-citizenship"],

  kilder: [
    { tittel: "Store norske leksikon: Norges politiske system", url: "https://snl.no/Norges_politiske_system" },
    { tittel: "Store norske leksikon: Stortinget", url: "https://snl.no/Stortinget" },
    { tittel: "Store norske leksikon: Stortingsvalget 2025", url: "https://snl.no/Stortingsvalget_2025" },
    { tittel: "Store norske leksikon: kommune", url: "https://snl.no/kommune" },
    { tittel: "Store norske leksikon: fylke", url: "https://snl.no/fylke" },
    { tittel: "Store norske leksikon: Rogaland", url: "https://snl.no/Rogaland" },
    { tittel: "Store norske leksikon: Stavanger", url: "https://snl.no/Stavanger" },
    { tittel: "Stortinget: Rogaland valgdistrikt", url: "https://stortinget.no/no/Representanter-og-komiteer/valgdistriktene/Rogaland/" },
    { tittel: "Stortinget: Slik fungerer Stortinget", url: "https://www.stortinget.no/no/Stortinget-og-demokratiet/" },
    { tittel: "Regjeringen.no", url: "https://www.regjeringen.no/" },
    { tittel: "Valgdirektoratet", url: "https://www.valg.no/" },
    { tittel: "SSB: Valgdeltakelse ved stortingsvalget 2025", url: "https://www.ssb.no/valg/stortingsvalg/statistikk/valgdeltakelse/artikler/flere-unge-menn-stemte-ved-arets-stortingsvalg" },
    { tittel: "Stavanger kommune: Ordføreren (engelsk)", url: "https://stavanger.kommune.no/en/politikk/mayor" },
    { tittel: "NDLA: søk på «demokratiet i Norge»", url: "https://ndla.no/search?query=demokratiet+i+norge" }
  ],

  kontroller: [
    "169 stortingsrepresentanter (siden 2005), 19 valgdistrikter, 150 distriktsmandater + 19 utjevningsmandater, sperregrense 4 %. Rogaland 14 representanter 2025–2029 (FrP 4, Ap 4, H 2, KrF 1, R 1, Sp 1, SV 1); Finnmark 4.",
    "Stortingsvalget 8.9.2025: Ap 53, FrP 47, H 24, R 9, SV 9, Sp 9, MDG 8, KrF 7, V 3. Valgdeltakelse 80 % (SSB); 18–21 år: 76 %. Regjeringen Støre (Ap alene siden februar 2025) fortsetter. Kontroller om dette fortsatt gjelder.",
    "15 fylker og 357 kommuner fra 1.1.2024. Formannskapslovene 1837; parlamentarisme 1884; alminnelig stemmerett for menn 1898; kvinner lokalt 1910, nasjonalt 1913; forholdstallsvalg vedtatt 1919 (brukt 1921); 18 år fra 1978; Sametinget 1989; Odelsting/Lagting avskaffet 2009; menneskerettighetskapittel 2014; lovpålagt ungdomsråd 2019 (kommuneloven § 5-12).",
    "Grunnlovsendring: forslag før valg, vedtak på neste storting med 2/3 flertall (§ 121).",
    "Rogaland (SNL): ca. 510 000 innbyggere (2026), 23 kommuner, fjerde største fylke; Stavanger 149 048, Utsira 215, Kvitsøy 544 (2024); ca. 69 % bor på Jæren; 30 offentlige videregående skoler; fylkesadministrasjon og Statsforvalteren i Stavanger.",
    "Rogaland fylkesting 2023–2027: 47 medlemmer (H 14, Ap 10, FrP 7, KrF 4, INP 3, Sp 3, SV 2, V 2, MDG 1, R 1). Fylkesordfører Ole Ueland (H) fra 2023 – navnet står ikke i teksten, kontroller ved neste valg.",
    "Stavanger bystyre 2023–2027: 67 medlemmer (Ap 22, H 21, FrP 6, SV 3, KrF 3, R 3, V 3, INP 2, MDG 2, Sp 1, PP 1). Ordfører Sissel Knutsen Hegdal (H) – navnet står ikke i teksten. Sammenslåing med Finnøy og Rennesøy 1.1.2020.",
    "Innbyggerforslag: 2 % av innbyggerne, eller 300 i kommunen / 500 i fylket (kommuneloven § 12-1). Forsøk med stemmerett for 16-åringer 2011 og 2015. Kontroller om Stortinget har endret stemmerettsalderen.",
    "Statsråd normalt fredager; muntlig spørretime onsdager.",
    "Anna Rogstad møtte på Stortinget 1911 som første kvinne. Brundtland statsminister 1981, 1986–1989, 1990–1996; «kvinneregjeringen» 1986 med 8 av 18 statsråder.",
    "Sjekk at kildelenkene fungerer."
  ]
};
