/* Tema: Globalisering (samfunnsfag – geografi, 9. trinn)
   Formatering: se forklaringen øverst i sf8-industrielle-revolusjonen.js
   Utvidet desember 2026 til et mellomstort tema i fem deler, med tekst på tre nivåer
   (lett / vanlig / utfordring). Faktagrunnlag: Store norske leksikon (globalisering –
   begrenset gjenbruk, bare brukt som faktagrunnlag), NDLA (Globalisering: en mindre og mer
   lik verden?; Globalisering og kulturell identitet), Udir (innholdselementet globalisering),
   NOU 2011: 3 kap. 2, Sølvberget bibliotek (spørsmål og svar) og EnkelEksamen (bare
   faktagrunnlag), samt WTO (Global Trade Outlook 2026). All tekst er skrevet med egne ord. */

window.LV = window.LV || {};
window.LV.tema = {
  id: "sf9-globalisering",
  fag: "samfunnsfag",
  trinn: 9,
  sprak: "nb",
  tittel: "Globalisering – en verden som henger sammen",

  ingress: "Mobilen din er kanskje designet i USA, satt sammen i Kina av deler fra Japan, Sør-Korea og Taiwan, med metaller fra Kongo og Chile. Klærne dine kan være sydd i Bangladesh, og musikken du hører, er laget i Sverige eller Sør-Korea. Verden henger tettere sammen enn noen gang før. Det kalles globalisering. Men når begynte det? Hvem tjener på det – og hvem taper? Og hvorfor vil noen ha mindre globalisering?",

  maal: [
    "forklare hva globalisering er, og bruke begreper som gjensidig avhengighet, standardisering og tid-rom-kompresjon",
    "beskrive globaliseringens historie, og forklare hvorfor forskere er uenige om når den begynte",
    "forklare hvordan globale verdikjeder fungerer, og hva globaliseringen betyr for økonomien i Norge og i verden",
    "drøfte hvordan globaliseringen påvirker kultur, steder og identitet",
    "drøfte motstand mot globaliseringen, og hvem som er vinnere og tapere"
  ],

  startsporsmal: "Se på klærne og tingene rundt deg. Hvor mange ulike land kommer de fra?",

  avsnitt: [

    // =========================================================
    // DEL 1: HVA ER GLOBALISERING?
    // =========================================================
    {
      del: "Hva er globalisering?",
      tittel: "Hva er globalisering?",
      lett: [
        "**Globalisering** betyr at verden blir **tettere knyttet sammen**.",
        "Varer, penger, mennesker, nyheter og ideer flytter lettere mellom land.",
        "Folk i Norge, Japan og Uganda ser på den samme fotballen.",
        "Mobilen din har deler fra mange land.",
        "Det som skjer ett sted i verden, kan påvirke oss her.",
        "Landene blir **avhengige** av hverandre."
      ],
      tekst: [
        "[[Globalisering]] er alle de prosessene som knytter verden tettere sammen. Det handler om at varer, tjenester, penger, mennesker, informasjon og ideer flyter lettere over landegrensene. Ordet kommer av «global», som betyr verdensomspennende. Globalisering har flere sider: økonomiske, politiske, kulturelle og teknologiske.",
        "Vi ser globaliseringen overalt. Fans i Norge, Japan og Uganda følger den samme engelske fotballigaen. Klesstilen er ganske lik på Oppdal, i Milano og i Brasília. En mobiltelefon inneholder råvarer fra alle verdensdeler, og ungdommer på den andre siden av kloden har akkurat den samme modellen.",
        "Et viktig kjennetegn ved globaliseringen er [[gjensidig avhengighet]]. Det betyr at en endring ett sted fører til endringer andre steder. Da Russland gikk til fullskala krig mot Ukraina i 2022, steg prisene på olje, gass og korn både i Europa og i Asia. Og når økonomien går dårlig i én stor del av verden, merkes det raskt i resten."
      ],
      utfordring: [
        "Mange forskere sier at globalisering ikke er én prosess, men et «sett av prosesser». Hva tror du de mener med det? Hvorfor kan for eksempel den økonomiske og den kulturelle globaliseringen gå i ulikt tempo?"
      ],
      stoppOgTenk: "Finn tre ting du har brukt i dag som har med globalisering å gjøre."
    },
    {
      del: "Hva er globalisering?",
      tittel: "Fire nøkkelbegreper",
      lett: [
        "Fire ord kan hjelpe oss å forstå globaliseringen:",
        "**Frakobling:** Avstand betyr mindre. Du kan ha venner på den andre siden av jorda.",
        "**Standardisering:** Ting blir like overalt, for eksempel containere og USB-C.",
        "**Akselerasjon:** Alt går **raskere**, både transport og kommunikasjon.",
        "**Sammenveving:** Steder blir avhengige av hverandre. Et skip som står fast i Egypt, kan forsinke varer til Norge."
      ],
      tekst: [
        "Geografer bruker noen begreper for å forstå hva globaliseringen gjør med verden. [[Frakobling]] betyr at tid og sted ikke er like viktig som før. Du kan spille med venner i andre land, og en norsk bedrift kan ha kundeservice i India. Dette kalles også [[tid-rom-kompresjon]]: Avstandene føles kortere fordi det går så raskt å reise og kommunisere.",
        "[[Standardisering]] betyr at ting blir like og passer sammen overalt. Varer fraktes i helt like containere, mange land bruker de samme kontaktene til lading, og engelsk fungerer som et felles språk. [[Akselerasjon]] betyr at endringer skjer raskere. Smarttelefonen ble en helt vanlig del av livet til folk i store deler av verden på bare noen få år.",
        "[[Sammenveving]] betyr at steder blir knyttet tettere sammen og blir mer avhengige av hverandre. I mars 2021 kjørte det store containerskipet Ever Given seg fast i Suezkanalen i Egypt. Kanalen var sperret i seks dager, og hundrevis av skip måtte vente. Det førte til forsinkede varer også i norske butikker."
      ],
      utfordring: [
        "Velg ett av de fire begrepene og finn et eksempel fra ditt eget liv eller nærmiljø. Forklar hvordan eksempelet viser begrepet."
      ],
      stoppOgTenk: "Hvilket av de fire begrepene synes du passer best på din egen hverdag?"
    },
    {
      del: "Hva er globalisering?",
      tittel: "En verden som krymper",
      lett: [
        "Før **1800** kunne ikke nyheter reise raskere enn mennesker, hester og seilskip.",
        "En beskjed fra Spania til Filippinene kunne bruke **flere måneder**, og svaret like lang tid tilbake.",
        "På **1800-tallet** kom **jernbane**, **dampskip** og **telegraf**.",
        "Senere kom **telefon**, **radio**, **TV**, **fly** og **internett**.",
        "I dag kan vi vite hva som skjer på den andre siden av jorda **på sekunder**."
      ],
      tekst: [
        "Fram til rundt 1800 kunne informasjon ikke reise raskere enn mennesker – til fots, med hest eller med seilskip. Årstidene bestemte om veiene var farbare og om det var trygt å seile. På slutten av 1500-tallet kunne det ta rundt to år før Spania fikk svar på et brev til kolonien sin på Filippinene, hvis alt gikk bra.",
        "På 1800-tallet endret dette seg. Med jernbane, dampskip og [[telegraf]] kunne man nå alle deler av jorda på et par måneder, og nyheter kunne spre seg på timer eller dager. I 1819 krysset det første dampskipet Atlanterhavet. Tidlig på 1900-tallet kom telefon og radio, og etter andre verdenskrig kom TV, satellitter, store jetfly og til slutt internett.",
        "I dag kan mennesker og varer flyttes over hele kloden på et par døgn, og nyheter når oss i sanntid. Lavere priser og høyere inntekter har gjort at stadig flere mennesker kan reise og kommunisere over store avstander. Derfor sier vi at verden har blitt «mindre»."
      ],
      utfordring: [
        "Mange sier at verden har blitt mindre. Men for hvem? Tenk på hvem som har råd til å reise og har god internettilgang – og hvem som ikke har det."
      ],
      stoppOgTenk: "Hvordan tror du livet ditt hadde vært uten internett?"
    },

    // =========================================================
    // DEL 2: GLOBALISERINGENS HISTORIE
    // =========================================================
    {
      del: "Globaliseringens historie",
      tittel: "Lange røtter",
      lett: [
        "Globalisering er **ikke** noe helt nytt.",
        "Mennesker har flyttet over store avstander siden **steinalderen**.",
        "For over 2000 år siden knyttet **Silkeveien** Kina og Europa sammen.",
        "Handelsfolk fraktet silke, krydder og metaller langt av sted.",
        "Med handelen fulgte også **ideer**, **religioner** – og **sykdommer**."
      ],
      tekst: [
        "Nesten ingen samfunn har levd uten kontakt med andre. Arkeologi og genetikk viser at mennesker har flyttet over store avstander siden steinalderen. I bronsealderen handlet de første statene i Europa, Nord-Afrika og Vest-Asia med metaller og luksusvarer.",
        "For rundt 2000 år siden var store deler av Europa, Asia og Nord-Afrika samlet i noen få store riker, som Romerriket og Han-Kina. Handelsfolk og soldater skapte forbindelser mellom dem. [[Silkeveien]] var navnet på handelsrutene mellom Middelhavet og Øst-Asia, over steppene og ørkenene i Asia. Middelhavet og Det indiske hav var også viktige handelsveier. Vikingene handlet fra Bagdad i øst til Grønland og Amerika i vest.",
        "Med handelen fulgte mer enn varer. Religioner som buddhisme, kristendom og islam spredte seg over store avstander. Det gjorde også de første [[pandemiene|pandemi]] – smittsomme sykdommer som spredte seg over store områder langs de samme veiene som handelsfolkene brukte."
      ],
      utfordring: [
        "Svartedauden kom til Europa i 1347 langs handelsrutene fra Asia. Hva har den til felles med koronapandemien i 2020? Hva er forskjellen?"
      ]
    },
    {
      del: "Globaliseringens historie",
      tittel: "1492: To verdener møtes",
      lett: [
        "I **1492** kom **Columbus** til Amerika.",
        "I **1498** fant **Vasco da Gama** sjøveien fra Europa til India.",
        "Nå ble nesten **hele jorda** knyttet sammen for første gang.",
        "Dyr, planter og sykdommer flyttet seg mellom kontinentene.",
        "Europeerne fikk **potet**, **mais** og **tomat**. Amerika fikk **hester**, **griser** og **sauer**.",
        "Millioner av afrikanere ble tvunget til Amerika som **slaver**."
      ],
      tekst: [
        "Mange historikere mener at den moderne globaliseringen begynte på slutten av 1400-tallet. I 1492 krysset Kristoffer Columbus Atlanterhavet, og i 1498 fant Vasco da Gama sjøveien fra Europa rundt Afrika til India. Europeiske handelsstasjoner og kolonier knyttet sammen Atlanterhavet og Stillehavet. For første gang ble nesten hele jorda bundet sammen i ett nettverk.",
        "Møtet mellom kontinentene førte til en stor utveksling av planter, dyr og sykdommer. Før 1492 fantes det ikke hester, griser eller sauer i Amerika, og europeerne hadde aldri smakt potet, mais eller tomat. Samtidig førte europeerne med seg sykdommer som kopper. De drepte en stor del av urbefolkningen i Amerika, som ikke hadde motstandskraft mot dem.",
        "Det oppsto globale [[handelskjeder|handelskjede]] for første gang: krydder og tekstiler fra Asia, slaver fra Afrika, sukker, tobakk og sølv fra Amerika og ferdigvarer fra Europa. Den transatlantiske slavehandelen tvang millioner av afrikanere over havet. Globaliseringen hadde altså fra starten av både vinnere og tapere."
      ],
      utfordring: [
        "Ofte sies det at Columbus «oppdaget» Amerika. Hvorfor er mange kritiske til det ordet? Hvem sitt perspektiv er det skrevet fra?"
      ],
      stoppOgTenk: "Hvilken matvare tror du det norske kjøkkenet ville savnet mest hvis utvekslingen etter 1492 aldri hadde skjedd?"
    },
    {
      del: "Globaliseringens historie",
      tittel: "Dampskip, telegraf og imperier",
      lett: [
        "På **1800-tallet** kom **industrialiseringen**.",
        "Dampskip og jernbane gjorde transport mye **raskere** og **billigere**.",
        "Europeiske land tok kontroll over store deler av Afrika og Asia. Det kalles **imperialisme**.",
        "Nå begynte det å finnes én **verdensøkonomi**.",
        "Etter **andre verdenskrig**, og særlig etter **1991**, ble nesten hele verden en del av den."
      ],
      tekst: [
        "Med industrialiseringen på 1800-tallet skjøt globaliseringen fart. Dampskip gjorde skipsfarten raskere og mer forutsigbar, jernbanen bandt sammen innlandet og havnene, og telegrafkabler ble lagt på havbunnen mellom kontinentene. Fabrikkene i Europa trengte råvarer som bomull, gummi og metaller fra andre verdensdeler.",
        "Samtidig tok europeiske stater kontroll over store deler av Afrika og Asia. Denne [[imperialismen]] skapte veier, havner, lover og banker som gjorde det lettere å flytte varer, informasjon og penger over hele kloden. Europeisk språk og kultur spredte seg, men folk flyttet også den andre veien – som slaver, kontraktsarbeidere og migranter. Nå ga det mening å snakke om én [[verdensøkonomi]].",
        "Etter andre verdenskrig skjøt utviklingen fart igjen, med nye internasjonale organisasjoner og avtaler om lavere toll. Da Sovjetunionen gikk i oppløsning i 1991, ble så godt som hele verden en del av det samme økonomiske systemet."
      ],
      utfordring: [
        "Imperialismen bygde infrastruktur som fortsatt brukes i dag, men den var basert på undertrykking. Hvordan bør vi vurdere en utvikling som både har skapt mye og ødelagt mye?"
      ]
    },
    {
      del: "Globaliseringens historie",
      tittel: "Når begynte globaliseringen?",
      lett: [
        "Forskere er **uenige** om når globaliseringen begynte.",
        "Noen sier rundt **år 1000**, da vikingene kom til Amerika.",
        "Mange sier **1492**, da Columbus kom til Amerika.",
        "Andre sier **1800-tallet**, med dampskip og telegraf.",
        "Noen sier **etter 1945**, **etter 1980** eller rundt **år 2000**, med internett.",
        "Svaret avhenger av hva man mener er viktigst."
      ],
      tekst: [
        "Det er ikke enighet om når globaliseringen begynte. De fleste er enige om at forbindelsene mellom ulike deler av verden går langt tilbake. Men nettverkene må ha nådd et visst omfang før det gir mening å snakke om en globalisert verden.",
        "Den amerikanske historikeren Valerie Hansen mener at globaliseringen startet rundt år 1000, da vikingene kom til Amerika og handelsrutene i Asia, Afrika og Europa vokste sammen. Mange historikere peker på slutten av 1400-tallet, da hele jorda ble knyttet sammen gjennom europeisk ekspansjon. Andre legger vekt på 1800-tallet og tid-rom-kompresjonen fra dampskip og telegraf.",
        "Mange samfunnsvitere mener at globaliseringen først tok skikkelig av etter andre verdenskrig, etter 1980 eller rundt år 2000. De peker på internasjonale organisasjoner, frie finansmarkeder, slutten på den kalde krigen og internett. Kanskje er smarttelefonen og sosiale medier på 2000-tallet et nytt steg igjen."
      ],
      utfordring: [
        "Velg ett av tidspunktene og argumenter for at det er «globaliseringens start». Hvilke kriterier bruker du? Finn deretter det sterkeste motargumentet."
      ],
      stoppOgTenk: "Hvilket tidspunkt synes du er mest overbevisende som starten på globaliseringen?"
    },

    // =========================================================
    // DEL 3: ØKONOMISK GLOBALISERING
    // =========================================================
    {
      del: "Økonomisk globalisering",
      tittel: "Hva driver globaliseringen?",
      lett: [
        "Det er tre store **drivkrefter** bak globaliseringen i dag.",
        "**Transport:** **Containere** gjorde det mye billigere å frakte varer.",
        "**Kommunikasjon:** **Internett** og mobiler gjør at informasjon når hele verden på sekunder.",
        "**Politikk:** Landene ble enige om **lavere toll** og mer **frihandel**.",
        "Rundt **80 prosent** av verdens varer fraktes med skip."
      ],
      tekst: [
        "Den første store drivkraften er **transport**. I 1956 tok et skip i USA for første gang med seg standardiserte [[containere|container]] – store stålkasser som kan løftes rett fra skip til tog og lastebil. Det gjorde frakt mye billigere og raskere. I dag fraktes rundt 80 prosent av verdens varer sjøveien, og mange av dem i containere.",
        "Den andre drivkraften er **kommunikasjon**. Internett, mobiltelefoner og sosiale medier gjør at informasjon når hele verden på sekunder. En bedrift i Oslo kan ha kundeservice i Polen og programmerere i India.",
        "Den tredje drivkraften er **politikk**. Etter andre verdenskrig ble mange land enige om å senke tollsatsene, og i 1995 ble Verdens handelsorganisasjon (WTO) opprettet for å lage felles regler for handel. [[Frihandel]] betyr handel uten toll og andre hindringer. Da Kina ble medlem av WTO i 2001, ble landet raskt «verdens fabrikk»."
      ],
      utfordring: [
        "Containeren blir ofte kalt en av de viktigste oppfinnelsene i moderne tid, selv om det «bare» er en stålkasse. Hvorfor kan en standard – en felles regel for størrelse – være så viktig?"
      ],
      stoppOgTenk: "Hvilken av de tre drivkreftene tror du har betydd mest? Hvorfor?"
    },
    {
      del: "Økonomisk globalisering",
      tittel: "Globale verdikjeder",
      lett: [
        "Mange varer lages i **flere land**.",
        "Det kalles en **global verdikjede**.",
        "Et eksempel: Bomullen dyrkes i India. Buksa sys i **Bangladesh**. Den selges i **Norge**.",
        "Når buksa kastes, kan den havne på en søppelfylling i **Chile**.",
        "**Flernasjonale selskaper** produserer der det er billigst, og selger der folk har mest penger."
      ],
      tekst: [
        "Store bedrifter som har virksomhet i mange land, kalles [[flernasjonale selskaper]]. De kan legge produksjonen dit det er billigst å produsere, for eksempel der lønningene er lave, og selge produktene der folk har mest penger. Når en bedrift flytter produksjon til et annet land, kalles det [[utflagging]].",
        "Mange varer settes i dag sammen av råvarer og deler fra hele verden. Det kalles en [[global verdikjede]]. Tenk deg en olabukse: Bomullen dyrkes kanskje i India eller USA, stoffet veves i Kina, buksa sys i Bangladesh og fraktes i container til Europa. Etter noen år blir den gitt bort eller kastet. Mye brukte klær fra rike land ender opp i fattigere land, og i Atacamaørkenen i Chile ligger det store fyllinger med tekstilavfall.",
        "Verdikjedene kan være effektive, fordi hvert sted bidrar med det det er best på. Det har gitt billigere varer og millioner av arbeidsplasser i land som Kina, Vietnam og Bangladesh. Men kjedene kan også skape ulikhet, utnytte fattige arbeidere og føre til stort forbruk, mye transport og store utslipp."
      ],
      utfordring: [
        "Følg en vare du eier gjennom hele verdikjeden – fra råvare til avfall. Hvor i kjeden tror du det tjenes mest penger? Hvor er arbeidsforholdene hardest? Hvor oppstår mest forurensning?"
      ],
      stoppOgTenk: "Hvorfor tror du olabukser kan selges så billig i Norge?"
    },
    {
      del: "Økonomisk globalisering",
      tittel: "Skyggesidene",
      lett: [
        "Globaliseringen har også **skyggesider**.",
        "I **2013** raste fabrikken **Rana Plaza** i Bangladesh sammen. Over 1100 arbeidere døde.",
        "Mange sydde klær for kjente merker i Europa og USA.",
        "Lang transport gir **utslipp**.",
        "Når landene er avhengige av hverandre, kan **kriser** spre seg raskt."
      ],
      tekst: [
        "I 2013 raste fabrikkbygningen **Rana Plaza** i Bangladesh sammen. Over 1100 tekstilarbeidere ble drept. Mange av dem sydde klær for kjente klesmerker i Europa og USA. Ulykken viste at billige klær kan ha en høy pris for dem som lager dem. Etterpå skrev mange klesmerker under på en avtale om sikkerhet i fabrikkene.",
        "Når produksjon flyttes, kan arbeidsplasser forsvinne i land som Norge. Lang transport og stort forbruk fører til klimautslipp og avfall. Og fordi landene er så avhengige av hverandre, kan problemer ett sted spre seg raskt. Finanskrisen i 2008 startet i USA, men rammet hele verden. Under koronapandemien i 2020 stoppet fabrikker i Kina, og plutselig manglet det deler og varer i butikker over hele verden.",
        "Mange mener derfor at både bedrifter og forbrukere har et [[etisk ansvar]]. Forbrukere kan bruke [[forbrukermakt]] – velge varer fra bedrifter som behandler arbeiderne og miljøet bedre. I Norge krever åpenhetsloven at store bedrifter undersøker om det brytes menneskerettigheter hos leverandørene deres."
      ],
      utfordring: [
        "Noen sier at arbeid på en klesfabrikk i Bangladesh, selv med lav lønn, er bedre enn alternativene for mange kvinner der. Andre mener det er utnytting. Drøft spørsmålet – og forklar hvorfor begge sider kan ha noe rett."
      ],
      stoppOgTenk: "Hvem har ansvaret for arbeidsforholdene på en fabrikk i Bangladesh: fabrikkeieren, klesmerket, myndighetene eller deg som kjøper klærne?"
    },
    {
      del: "Økonomisk globalisering",
      tittel: "Norge i den globale økonomien",
      lett: [
        "Norge er et lite land med en **åpen** økonomi.",
        "Vi **selger** olje, gass, fisk og metaller til andre land. Det er **eksport**.",
        "Vi **kjøper** klær, elektronikk og biler fra andre land. Det er **import**.",
        "Noen norske jobber har forsvunnet fordi varene lages billigere i andre land.",
        "Nye jobber som krever **utdanning**, kommer ofte i de store **byene**."
      ],
      tekst: [
        "Norge er et lite land med en åpen økonomi. Vi [[eksporterer|eksport]] olje, gass, fisk og metaller, og [[importerer|import]] det meste av klærne, elektronikken og bilene våre. Uten verdenshandelen ville vi vært mye fattigere. Samtidig bruker Norge [[toll]] for å beskytte enkelte næringer. Særlig er det høy toll på landbruksvarer som melk, ost og kjøtt, slik at norske bønder kan konkurrere med billigere utenlandske varer.",
        "Globaliseringen har gitt store gevinster for Norge, men har også ført til at mye tradisjonell industri er bygd ned. Når vi kjøper billigere utenlandske varer, eller når norske bedrifter flytter produksjonen til utlandet, kan arbeidsplasser forsvinne. De som mister jobben, kan ha vanskelig for å finne ny jobb, og noen faller helt ut av arbeidslivet.",
        "Et offentlig utvalg skrev i 2011 at en norsk IT-bedrift like gjerne kan finne kvalifiserte folk i Bangalore i India som i Bergen. Nye arbeidsplasser som krever høy utdanning, vokser mest i og rundt de store byene, særlig Oslo. Mange små steder i innlandet og langs kysten har mistet arbeidsplasser. Derfor er globaliseringen også en utfordring for distriktene i Norge."
      ],
      utfordring: [
        "Bør Norge ha høy toll på landbruksvarer? Finn argumenter for (matsikkerhet, bønder i distriktene, beredskap) og mot (dyrere mat, færre valg, dårligere for fattige land som vil selge mat). Hva mener du?"
      ],
      stoppOgTenk: "Hvilke varer i hjemmet ditt er laget i Norge, og hvilke er importert?"
    },

    // =========================================================
    // DEL 4: KULTUR, STEDER OG IDENTITET
    // =========================================================
    {
      del: "Kultur, steder og identitet",
      tittel: "Kulturell globalisering",
      lett: [
        "Filmer, musikk, mat og mote spres over hele verden.",
        "Ungdom i Tromsø, Lagos og Seoul ser de samme seriene og hører den samme musikken.",
        "Vi kan spise **sushi**, **pizza** og **taco** i de fleste norske byer.",
        "Noen er redde for at verden blir **for lik**, og at små språk og tradisjoner forsvinner.",
        "Men ofte **blandes** det globale og det lokale."
      ],
      tekst: [
        "Filmer, musikk, mat og mote sprer seg over hele verden. Ungdom i Tromsø, Lagos og Seoul ser de samme seriene og hører den samme musikken. Engelsk er blitt et felles språk for mange. Sushi, K-pop og anime er populært i Norge, og norske serier og musikk har fans i mange land.",
        "På den ene siden blir verden mer lik. Kjedebutikker, merkevarer og strømmetjenester er de samme mange steder. Noen er bekymret for at små språk og lokale tradisjoner forsvinner. Dette kalles [[kulturell homogenisering]]. På den andre siden har hver enkelt av oss fått et mye større utvalg enn før. Man kan si at verden har blitt likere i det store, men mer mangfoldig for den enkelte.",
        "Folk tar heller ikke bare imot det som kommer utenfra. De tilpasser det til sine egne vaner og avviser det de ikke vil ha. McDonald's selger andre retter i India enn i Norge, og artister blander lokale tradisjoner med internasjonale sjangre. Når det globale og det lokale blandes, kalles det [[glokalisering]]."
      ],
      utfordring: [
        "Engelsk påvirker norsk språk mer og mer, særlig blant unge. Er det en trussel mot norsk, eller en naturlig utvikling? Hva med samisk og kvensk, som er mye mindre språk?"
      ],
      stoppOgTenk: "Hvilke deler av kulturen din er globale, og hvilke er lokale?"
    },
    {
      del: "Kultur, steder og identitet",
      tittel: "Det lokale i en global verden",
      lett: [
        "Mange steder blir **mer like** på grunn av globaliseringen.",
        "Da blir det **særegne** ved et sted viktigere.",
        "Turister reiser ikke til Paris for å handle i en kjedebutikk, men for å se **Eiffeltårnet**.",
        "Mange norske steder satser på det som er **spesielt** for dem.",
        "**Voss** er kjent for **ekstremsport**, og **Drammen** har gjort elva til et samlingspunkt."
      ],
      tekst: [
        "Noen har ment at globaliseringen gjør at steder ikke betyr noe lenger. Men mye tyder på det motsatte. Når mange steder har de samme butikkene og kjedene, blir det som er ekte, særegent og spesielt, viktigere. Turister reiser ikke til Paris for å handle i en kjedebutikk, men for å se Eiffeltårnet og oppleve det som bare finnes der.",
        "Mange steder i Norge jobber derfor med [[stedsidentitet]] – med å løfte fram det som er særegent for stedet. På Voss har Ekstremsportveko gjort bygda kjent for natur, friluftsliv og ekstremsport. I Drammen har elva blitt gjort tilgjengelig med parker og turveier, og byen markedsfører seg som «Elvebyen». På Inderøy i Trøndelag har lokale bedrifter og kunstnere gått sammen om «Den Gyldne Omvei», der turister inviteres til å kjøre en omvei fra E6.",
        "Sosiale medier har gjort dette enda viktigere. Bilder fra spektakulære steder kan spre seg over hele verden på kort tid. Bondhusvatnet i Kvinnherad ble for eksempel et populært mål for turister etter at bilder av det gikk viralt. Det kan gi inntekter, men også slitasje og trengsel."
      ],
      utfordring: [
        "Hva gjør stedet der du bor særegent? Lag en kort «reklame» for stedet ditt rettet mot turister fra andre land. Hva vil du løfte fram – og hva vil du ikke ha mer av?"
      ],
      stoppOgTenk: "Hva er det mest særegne ved stedet der du bor?"
    },
    {
      del: "Kultur, steder og identitet",
      tittel: "Identitet: anywheres og somewheres",
      lett: [
        "Globaliseringen påvirker **hvem vi føler at vi er**.",
        "Noen føler seg hjemme **overalt**. De er ofte høyt utdannet og flytter mye.",
        "Andre føler seg sterkt knyttet til **ett sted**.",
        "En britisk journalist kalte dem «**anywheres**» og «**somewheres**».",
        "Noen reiser fordi de **vil**, som turister. Andre reiser fordi de **må**, for eksempel på flukt."
      ],
      tekst: [
        "Internett gjør at vi kan finne fellesskap med folk over hele verden, ikke bare med dem som bor i nærheten. Det kan gi flere muligheter for hvem man vil være. Men globaliseringen påvirker ikke alle på samme måte.",
        "Den britiske journalisten David Goodhart lanserte i 2017 begrepene «[[anywheres]]» og «[[somewheres]]» for å forklare uenighetene i Storbritannia rundt brexit. «Somewheres» er mennesker som er sterkt knyttet til hjemstedet og kulturen de vokste opp i. For dem er stabilitet, slekt og tradisjoner viktig, og raske endringer kan virke truende. «Anywheres» er en mindre gruppe som ofte har høy utdanning, flytter mye og føler seg hjemme mange steder. Ifølge Goodhart har de ofte mye makt i samfunnet.",
        "Den polsk-britiske sosiologen Zygmunt Bauman pekte på at det særlig er de som kan flytte på seg, som høster fordelene av globaliseringen. Han skilte mellom «turister» og «vagabonder». Turistene reiser fordi de vil oppleve verden, og kan bevege seg fritt mellom de fleste land. Vagabondene reiser fordi de må – på flukt fra fattigdom, krig eller klimaendringer – og møter stengte grenser og strenge regler."
      ],
      utfordring: [
        "Kan begrepene «anywheres» og «somewheres» brukes om Norge? Tenk på forskjeller mellom by og bygd. Er det mulig å være begge deler samtidig?",
        "Diskuter påstanden: «Globalisering gir mobilitet og muligheter for alle.»"
      ],
      stoppOgTenk: "Føler du deg mest som en «anywhere» eller en «somewhere»? Hvorfor?"
    },

    // =========================================================
    // DEL 5: POLITIKK, MOTSTAND OG FRAMTID
    // =========================================================
    {
      del: "Politikk, motstand og framtid",
      tittel: "Politisk globalisering",
      lett: [
        "Mange problemer kan **ikke** løses av ett land alene.",
        "Det gjelder for eksempel **klimaendringer**, **pandemier** og **krig**.",
        "Derfor samarbeider landene i organisasjoner som **FN**, **EU**, **NATO** og **WHO**.",
        "Noen mener at **store selskaper** har fått for mye makt.",
        "De mener at **folkevalgte** politikere har fått mindre å si."
      ],
      tekst: [
        "Mange av de største problemene i verden, som klimaendringer, pandemier, terrorisme og flyktningkriser, kan ikke løses av ett land alene. Utslipp fra ett land påvirker hele kloden, og et virus stopper ikke ved grensen. Derfor samarbeider landene i internasjonale organisasjoner som FN, EU, NATO og Verdens helseorganisasjon (WHO). Norge er ikke medlem av EU, men er tett knyttet til EU gjennom EØS-avtalen.",
        "Globaliseringen har også endret hvem som har makt. Store internasjonale selskaper kan flytte penger og arbeidsplasser mellom land, og noen av dem er rikere enn mange stater. Noen mener dette er et demokratisk problem: Folkevalgte politikere og nasjonale institusjoner får mindre makt, mens selskaper og markeder får mer. Samtidig har internasjonale organisasjoner som FN ofte ikke nok makt til å styre globaliseringen."
      ],
      utfordring: [
        "Hvis globale problemer trenger globale løsninger, bør FN få mer makt over landene? Finn argumenter for og mot. Tenk på demokrati, effektivitet og hvem som bestemmer i FN."
      ],
      stoppOgTenk: "Nevn ett problem du mener bare kan løses gjennom samarbeid mellom land."
    },
    {
      del: "Politikk, motstand og framtid",
      tittel: "Motstand og tilbakeslag",
      lett: [
        "Globaliseringen har **ikke** gått jevnt framover.",
        "Kriger, pandemier og stengte grenser har bremset den mange ganger.",
        "I dag vil mange land beskytte sine egne bedrifter med **toll**. Det kalles **proteksjonisme**.",
        "I **2025** innførte **USA** høy toll på varer fra mange land.",
        "Noen kaller det som skjer nå, en **bremset** globalisering."
      ],
      tekst: [
        "Globaliseringen har aldri gått jevnt framover. Gjennom historien har handelsnettverk brutt sammen når riker har gått i oppløsning, og innvandring og fremmede skikker har ofte møtt motstand. På 2000-tallet har koronapandemien, sanksjoner mot Russland, handelskonflikter mellom USA og Kina og strengere grensekontroll bremset globaliseringen.",
        "I flere land har det vokst fram politiske bevegelser som vil ha mer [[proteksjonisme]] – toll og regler som beskytter landets egne bedrifter mot konkurranse fra utlandet. Storbritannia gikk ut av EU (brexit) etter en folkeavstemning i 2016. I 2025 innførte USAs president Donald Trump høye tollsatser på varer fra nesten alle land. I februar 2026 slo USAs høyesterett fast at presidenten ikke hadde lov til å innføre det meste av denne tollen med de lovene han hadde brukt, men regjeringen innførte ny toll på andre måter.",
        "Likevel fortsetter verdenshandelen å vokse. I 2025 vokste den mer enn ventet, blant annet fordi det ble handlet store mengder datautstyr til kunstig intelligens. Verdens handelsorganisasjon (WTO) regnet i 2026 med at veksten ville bremse, blant annet på grunn av toll og høye energipriser etter krigen i Midtøsten. Paradoksalt nok bruker også mange globaliseringsmotstandere globale verktøy, som sosiale medier, for å organisere seg."
      ],
      utfordring: [
        "Toll skal beskytte arbeidsplasser i eget land. Men toll gjør også varene dyrere for forbrukerne i det samme landet, og andre land svarer ofte med toll tilbake. Forklar hvorfor økonomer ofte advarer mot handelskrig. Hvem tjener og hvem taper?"
      ],
      stoppOgTenk: "Hvorfor tror du noen vil ha mindre globalisering?"
    },
    {
      del: "Politikk, motstand og framtid",
      tittel: "Vinnere og tapere",
      lett: [
        "Globaliseringen har gitt både **vinnere** og **tapere**.",
        "Mange i **Asia** har fått et bedre liv.",
        "Mange har fått **billigere** varer og **flere** valg.",
        "Noen **industriarbeidere** i Europa og USA har mistet jobben.",
        "Mange land i **Afrika** har fått lite av veksten.",
        "Det viktigste spørsmålet er kanskje **hvordan** globaliseringen skal se ut."
      ],
      tekst: [
        "Globaliseringen har gitt vinnere og tapere – både mellom land og innad i land. Siden 1990 har hundrevis av millioner mennesker kommet seg ut av ekstrem fattigdom, særlig i Asia, og mange økonomer mener handel er en viktig del av forklaringen. Forbrukere over hele verden har fått billigere varer og flere valg. Høyt utdannede som kan jobbe internasjonalt, har ofte fått nye muligheter.",
        "Samtidig har noen industriarbeidere i Europa og USA mistet jobben, og i flere land har forskjellene mellom rike og fattige økt kraftig. Mange land i Afrika har i liten grad fått del i veksten. I Norge har forskjellene ikke økt like mye som i for eksempel USA og Storbritannia, men det er forskjeller mellom byene og distriktene.",
        "Globaliseringen i seg selv er verken god eller dårlig. Den gir mer handel, raskere spredning av kunnskap og teknologi og mer kontakt mellom mennesker, men også mer transport, større forbruk, belastning på miljøet og raskere spredning av sykdommer. Mange mener derfor at spørsmålet ikke er om vi skal ha globalisering, men hvordan vi kan forme den slik at flere får del i fordelene."
      ],
      utfordring: [
        "«Globaliseringen har gjort verden både rikere og mer urettferdig.» Bruk eksempler fra hele temaet til å drøfte påstanden."
      ],
      stoppOgTenk: "Er du selv en vinner eller en taper i globaliseringen? Begrunn svaret."
    }
  ],

  tidslinje: [
    { dato: "ca. 100 fvt.", tekst: "Silkeveien knytter Han-Kina sammen med Midtøsten og Middelhavet." },
    { dato: "ca. 1000", tekst: "Vikingene kommer til Amerika (Vinland). Noen historikere ser dette som starten på globaliseringen." },
    { dato: "1347", tekst: "Svartedauden kommer til Europa langs handelsrutene fra Asia." },
    { dato: "1492", tekst: "Columbus krysser Atlanterhavet, og planter, dyr og sykdommer begynner å flytte seg mellom kontinentene." },
    { dato: "1498", tekst: "Vasco da Gama finner sjøveien fra Europa rundt Afrika til India." },
    { dato: "1819", tekst: "Dampskipet Savannah krysser Atlanterhavet." },
    { dato: "1866", tekst: "Den første varige telegrafkabelen over Atlanterhavet tas i bruk." },
    { dato: "1956", tekst: "Det første containerskipet seiler fra New Jersey i USA." },
    { dato: "1991", tekst: "Verdensveven (World Wide Web) blir tilgjengelig for offentligheten. Sovjetunionen går i oppløsning." },
    { dato: "1995", tekst: "Verdens handelsorganisasjon (WTO) blir opprettet." },
    { dato: "2001", tekst: "Kina blir medlem av WTO." },
    { dato: "2008", tekst: "Finanskrisen starter i USA og sprer seg til hele verden." },
    { dato: "24. april 2013", tekst: "Fabrikkbygningen Rana Plaza i Bangladesh raser sammen, og over 1100 mennesker dør." },
    { dato: "2016", tekst: "Et flertall i Storbritannia stemmer for å gå ut av EU (brexit)." },
    { dato: "2020", tekst: "Koronapandemien stenger grenser og stopper fabrikker over hele verden." },
    { dato: "mars 2021", tekst: "Containerskipet Ever Given sperrer Suezkanalen i seks dager." },
    { dato: "2025", tekst: "USA innfører høy toll på varer fra nesten alle land." },
    { dato: "20. februar 2026", tekst: "USAs høyesterett slår fast at presidenten ikke hadde lov til å innføre det meste av tollen med nødlovene han brukte." }
  ],

  personer: [
    { navn: "Malcom McLean", levde: "1913–2001", rolle: "Amerikansk transportgründer", tekst: "Han var lastebileier og fikk ideen om å frakte varer i standardiserte stålkasser som kunne flyttes rett fra lastebil til skip. I 1956 sendte han det første containerskipet av gårde, og ideen hans forandret verdenshandelen." },
    { navn: "Tim Berners-Lee", levde: "f. 1955", rolle: "Britisk informatiker", tekst: "Mens han jobbet ved forskningssenteret CERN i Sveits, fant han opp World Wide Web rundt 1989–1991. Han valgte å ikke ta patent på oppfinnelsen, slik at alle kunne bruke den gratis." },
    { navn: "Zygmunt Bauman", levde: "1925–2017", rolle: "Polsk-britisk sosiolog", tekst: "Han skrev om hvordan globaliseringen gir frihet til dem som kan flytte på seg, men gjør andre mer stedbundne. Han skilte mellom «turister», som reiser fordi de vil, og «vagabonder», som reiser fordi de må." },
    { navn: "David Goodhart", levde: "f. 1956", rolle: "Britisk journalist og forfatter", tekst: "I en bok fra 2017 delte han befolkningen i «anywheres», som føler seg hjemme overalt, og «somewheres», som er sterkt knyttet til hjemstedet. Han ville forklare uenighetene rundt brexit." },
    { navn: "Ngozi Okonjo-Iweala", levde: "f. 1954", rolle: "Nigeriansk økonom", tekst: "Hun ble i 2021 den første kvinnen og den første afrikaneren som ble leder for Verdens handelsorganisasjon (WTO). Tidligere var hun finansminister i Nigeria." }
  ],

  ord: {
    "Globalisering": "Når land, mennesker og bedrifter i hele verden knyttes tettere sammen gjennom handel, kommunikasjon, reiser og politikk.",
    "gjensidig avhengighet": "At land og steder er avhengige av hverandre, slik at en endring ett sted fører til endringer andre steder.",
    "Frakobling": "At tid og sted betyr mindre enn før, for eksempel at du kan ha venner og jobbe sammen med folk på den andre siden av jorda.",
    "tid-rom-kompresjon": "At avstander føles kortere fordi det går raskere å reise og kommunisere.",
    "Standardisering": "At ting blir like og passer sammen overalt, for eksempel containere, ladekontakter og felles regler.",
    "Akselerasjon": "At endringer, transport og kommunikasjon går stadig raskere.",
    "Sammenveving": "At steder og samfunn knyttes tettere sammen og blir mer avhengige av hverandre.",
    "telegraf": "Et system for å sende beskjeder over lange avstander med elektriske signaler gjennom ledninger.",
    "Silkeveien": "Handelsrutene over land mellom Kina og Middelhavet, som ble brukt i over tusen år.",
    "pandemi": "En smittsom sykdom som sprer seg over store deler av verden.",
    "handelskjede": "En rekke av ledd fra råvare til ferdig vare, der varene handles mellom ulike steder.",
    "imperialismen": "Når mektige stater tar kontroll over andre land og folk, særlig europeiske stater i Afrika og Asia på 1800- og 1900-tallet.",
    "verdensøkonomi": "En økonomi der land over hele verden er knyttet sammen gjennom handel, investeringer og penger.",
    "container": "En stor, standardisert stålkasse som brukes til å frakte varer på skip, tog og lastebil.",
    "Frihandel": "Handel mellom land uten toll og andre hindringer.",
    "flernasjonale selskaper": "Store bedrifter som har virksomhet og produksjon i mange land.",
    "utflagging": "Når en bedrift flytter produksjon eller arbeidsplasser til et annet land, ofte der det er billigere.",
    "global verdikjede": "Alle leddene en vare går gjennom – fra råvare via produksjon og transport til salg og avfall – fordelt på mange land.",
    "etisk ansvar": "Ansvar for å handle riktig overfor andre mennesker og miljøet, også når loven ikke krever det.",
    "forbrukermakt": "Makten kundene har til å påvirke bedrifter gjennom det de velger å kjøpe – eller ikke kjøpe.",
    "eksport": "Å selge varer eller tjenester til andre land.",
    "import": "Å kjøpe varer eller tjenester fra andre land.",
    "toll": "En avgift staten legger på varer som føres inn i landet.",
    "kulturell homogenisering": "Når kulturer blir mer like hverandre, og lokale tradisjoner og språk forsvinner.",
    "glokalisering": "Når globale varer, ideer eller kulturuttrykk tilpasses lokale forhold.",
    "stedsidentitet": "Det som gjør et sted særegent, og som folk forbinder med stedet.",
    "anywheres": "Folk som ikke knytter identiteten sin til ett sted, ofte høyt utdannede som flytter mye (begrep fra David Goodhart).",
    "somewheres": "Folk som er sterkt knyttet til hjemstedet og kulturen de vokste opp i (begrep fra David Goodhart).",
    "proteksjonisme": "Politikk der et land beskytter egne bedrifter mot utenlandsk konkurranse, for eksempel med toll."
  },

  sammendrag: [
    "Globalisering betyr at verden knyttes tettere sammen. Landene blir gjensidig avhengige av hverandre.",
    "Begrepene frakobling, standardisering, akselerasjon og sammenveving hjelper oss å forstå hva globaliseringen gjør med verden.",
    "Globaliseringen har lange røtter, fra Silkeveien via 1492 til dampskip og telegraf på 1800-tallet. Forskere er uenige om når den begynte.",
    "Containere, internett og lavere toll har drevet globaliseringen de siste tiårene.",
    "Mange varer lages i globale verdikjeder. Det gir billigere varer og arbeidsplasser, men også dårlige arbeidsforhold, utslipp og avfall.",
    "Norge har en åpen økonomi og tjener mye på handel, men globaliseringen har også ført til tap av arbeidsplasser og forskjeller mellom by og bygd.",
    "Kultur sprer seg over hele verden. Verden blir likere, men også mer mangfoldig for den enkelte, og det særegne ved steder blir viktigere.",
    "Globaliseringen påvirker identitet ulikt: Noen kan reise og flytte fritt, andre er stedbundne eller må flykte.",
    "Globale problemer krever samarbeid, men globaliseringen møter også motstand og proteksjonisme, som tollkrigen fra 2025.",
    "Globaliseringen har gitt både vinnere og tapere. Spørsmålet er hvordan den bør formes."
  ],

  oppgaver: {
    1: {
      finn: [
        "Hva betyr globalisering?",
        "Hva skjedde i 1956?",
        "Hva skjedde i Rana Plaza i 2013?",
        "Hva er de tre store drivkreftene bak globaliseringen?",
        "Hva skjedde i Suezkanalen i 2021?"
      ],
      forsta: [
        "Forklar med egne ord hva et flernasjonalt selskap er.",
        "Forklar hva gjensidig avhengighet betyr, og gi et eksempel.",
        "Gi to eksempler på kulturell globalisering fra ditt eget liv."
      ],
      diskuter: [
        { tekst: "Er det greit å kjøpe veldig billige klær? Snakk sammen om hva som kan ligge bak prisen.", partner: true }
      ]
    },
    2: {
      finn: [
        "Finn tre ulike tidspunkter som er blitt foreslått som starten på globaliseringen.",
        "Finn tre fordeler og tre ulemper med globaliseringen.",
        "Finn to eksempler på hvordan norske steder har brukt stedsidentitet."
      ],
      forsta: [
        "Forklar hvordan en global verdikjede fungerer. Bruk et eget eksempel.",
        "Forklar forskjellen på frihandel og proteksjonisme.",
        "Forklar hva Bauman mente med «turister» og «vagabonder»."
      ],
      diskuter: [
        { tekst: "Hvem er vinnerne og hvem er taperne i globaliseringen? Lag en liste sammen.", partner: true },
        { tekst: "Bør Norge ha høy toll på landbruksvarer? Finn argumenter for og mot.", partner: true }
      ]
    },
    3: {
      finn: [
        "Bruk minst tre avsnitt til å forklare hvordan globaliseringen påvirker økonomi, kultur og politikk."
      ],
      forsta: [
        "Velg et produkt du bruker, for eksempel en mobil eller en genser. Forklar hvordan produktet er et resultat av globaliseringen, fra råvare til avfall.",
        "Sammenlign globaliseringen etter 1492 med globaliseringen i dag. Hva er likt, og hva er ulikt?"
      ],
      diskuter: [
        "«Globaliseringen har gjort verden både rikere og mer urettferdig.» Drøft påstanden.",
        "«Globaliseringen gjør alle steder like.» Drøft påstanden.",
        "Eksamensøving: Lag en god problemstilling om globalisering. Skriv tre punkter du ville tatt med."
      ]
    }
  },

  kobletTil: ["sf9-naeringsveier", "sf9-fattigdom-ulikhet", "sf10-internasjonalt-samarbeid", "en10-english-speaking-world", "sf9-baerekraftsmaal", "sf8-industrielle-revolusjonen"],

  kilder: [
    { tittel: "Store norske leksikon: globalisering", url: "https://snl.no/globalisering" },
    { tittel: "NDLA: søk på «globalisering»", url: "https://ndla.no/search?query=globalisering" },
    { tittel: "FN-sambandet: globalisering", url: "https://www.fn.no/tema/globalisering" },
    { tittel: "WTO: Global Trade Outlook and Statistics 2026 (engelsk)", url: "https://www.wto.org/english/news_e/news26_e/stat_19mar26_329_e.htm" }
  ],

  kontroller: [
    "Ideal X, 26. april 1956, fra Newark (New Jersey) til Houston; Malcom McLean (skrives med «Malcom»).",
    "Ca. 80 % av verdenshandelen målt i volum går sjøveien (UNCTAD).",
    "WTO opprettet 1.1.1995; Kina medlem 11.12.2001. Okonjo-Iweala generaldirektør fra 1.3.2021.",
    "World Wide Web: foreslått 1989, offentlig 1991 (CERN gjorde det fritt 1993).",
    "Rana Plaza 24.4.2013: 1134 døde. Bangladesh Accord inngått mai 2013.",
    "Ever Given: 23.–29. mars 2021 (seks dager).",
    "Savannah 1819 (gikk delvis for seil); første varige transatlantiske telegrafkabel 1866.",
    "Responstid Sevilla–Manila ca. to år på slutten av 1500-tallet (SNL).",
    "USAs høyesterett 20.2.2026 (6–3): IEEPA gir ikke presidenten rett til å innføre toll. Ny global toll innført samme dag med annen lovhjemmel.",
    "WTO mars 2026: varehandelen vokste 4,6 % i 2025, ventet 1,9 % i 2026 (uten energisjokk).",
    "Valerie Hansen: «The Year 1000» (2020).",
    "Goodhart: «The Road to Somewhere» (2017). Bauman: «Globalization» (1998).",
    "Toll på landbruksvarer: teksten nevner ikke prosentsatser – sjekk eventuelle tall før bruk.",
    "Sjekk at kildelenkene fungerer."
  ]
};
