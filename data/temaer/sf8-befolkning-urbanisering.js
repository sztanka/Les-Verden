/* Tema: Befolkning og urbanisering (samfunnsfag – geografi, 8. trinn)
   Formatering: se forklaringen øverst i sf8-industrielle-revolusjonen.js
   Utvidet desember 2026 med fire deler og tekst på tre nivåer (lett / vanlig / utfordring).
   Faktagrunnlag: Store norske leksikon og Store medisinske leksikon (befolkning, verdens befolkning,
   demografi, befolkningsvekst, samlet fruktbarhetstall, dødelighet, levealder, aldring, befolkningspyramide,
   overbefolkning, levekår, urbanisering). Bare brukt som faktagrunnlag – all tekst er skrevet med egne ord.
   Figurene (data/bilder.js) har fri lisens: CC BY-SA, «fri gjenbruk», NASA eller falt i det fri. */

window.LV = window.LV || {};
window.LV.tema = {
  id: "sf8-befolkning-urbanisering",
  fag: "samfunnsfag",
  trinn: 8,
  sprak: "nb",
  tittel: "Befolkning og urbanisering",

  ingress: "For 12 000 år siden levde kanskje fire millioner mennesker på jorda. I dag er vi over åtte milliarder. Vi lever lenger enn noen gang før, vi får færre barn, og stadig flere av oss bor i byer. Hvorfor har befolkningen vokst så raskt – og hvorfor er det mange land som nå bekymrer seg for at det blir for få barn? I dette temaet lærer du å lese befolkningen i et land som en fortelling: om fødte og døde, om de som flytter, og om hvor vi bor.",

  maal: [
    "forklare hva demografi er, og hvilke fire faktorer som avgjør om befolkningen vokser eller minker",
    "beskrive hvordan verdens befolkning har utviklet seg, og hvordan den er fordelt på verdensdelene",
    "forklare begrepene fruktbarhet, levealder og spedbarnsdødelighet, og hva de forteller om levekårene i et land",
    "lese og sammenligne befolkningspyramider, og forklare den demografiske overgangen",
    "drøfte utfordringer ved både befolkningsvekst og en aldrende befolkning",
    "forklare årsaker til og følger av urbanisering i Norge og i verden"
  ],

  startsporsmal: "Tenk på familien din. Hvor mange barn fikk oldeforeldrene dine, besteforeldrene dine og foreldrene dine? Ser du et mønster?",

  avsnitt: [
    // =========================================================
    // DEL 1: VERDENS BEFOLKNING
    // =========================================================
    {
      del: "Verdens befolkning",
      tittel: "Hva er demografi?",
      lett: [
        "**Befolkningen** er alle som bor i et område, for eksempel i en by eller et land.",
        "[[Demografi]] betyr læren om befolkningen. Ordet kommer fra gresk: «demos» betyr folk, og «grafein» betyr å skrive.",
        "Befolkningen blir større når noen **blir født** eller **flytter inn**. Den blir mindre når noen **dør** eller **flytter ut**."
      ],
      tekst: [
        "En befolkning er summen av alle som bor i et område, eller alle som hører til en bestemt gruppe. Vi kan snakke om befolkningen i Norge, i en kommune eller i hele verden. Læren om befolkningen kalles [[demografi]]. Ordet kommer fra gresk: «demos» betyr «folk», og «grafein» betyr «å skrive». Demografi handler altså om å beskrive folk – hvor mange vi er, hvor gamle vi er, og hvor vi bor.",
        "Det er bare fire ting som kan endre folketallet i et land: Noen blir **født**, noen **dør**, noen **flytter inn** og noen **flytter ut**. Demografer studerer derfor særlig tre ting: [[fruktbarhet]] (hvor mange barn som blir født), dødelighet og levealder (hvor lenge folk lever) og [[migrasjon]] (hvem som flytter). I tillegg ser de på hvordan befolkningen er fordelt på alder og kjønn, og hvor i landet folk bor.",
        "Kunnskap om befolkningen er viktig for å planlegge samfunnet. En kommune må vite hvor mange barn som skal begynne på skolen om seks år, og hvor mange eldre som trenger sykehjemsplass om tjue år. Derfor lager Statistisk sentralbyrå (SSB) [[befolkningsframskrivinger|befolkningsframskriving]] – anslag over hvordan befolkningen vil utvikle seg."
      ],
      utfordring: [
        "Demografi er et tverrfaglig felt. Historikere, geografer, økonomer, sosiologer og leger bruker alle befolkningstall i arbeidet sitt, men stiller ulike spørsmål. En økonom er kanskje opptatt av hvor mange som er i arbeid, mens en lege er opptatt av hva folk dør av.",
        "Demografer skiller mellom to typer forklaringer. I en **formell** analyse forklares en demografisk endring med andre demografiske forhold, for eksempel at det blir født flere barn fordi det er mange kvinner i alderen der man vanligvis får barn. I en **materiell** analyse forklares endringen med forhold utenfor demografien, for eksempel at fødselstallet stiger etter at foreldrepermisjonen ble lengre, eller at dødeligheten faller fordi helsetilbudet blir bedre.",
        "Befolkningsframskrivinger er ikke spådommer. De viser hva som vil skje **dersom** fruktbarheten, levealderen og innvandringen utvikler seg slik man antar. Derfor lager SSB og FN ofte flere alternativer – et lavt, et middels og et høyt. Jo lenger fram i tid, desto mer usikre blir tallene."
      ]
    },
    {
      del: "Verdens befolkning",
      tittel: "Fra noen millioner til åtte milliarder",
      lett: [
        "For 12 000 år siden levde det kanskje **fire millioner** mennesker på jorda. Folk levde av jakt, fiske og sanking.",
        "I tusenvis av år vokste befolkningen veldig sakte. Mange barn døde, og sykdom, krig og sult holdt tallet nede.",
        "Tidlig på 1800-tallet var vi **én milliard**. I **2022** passerte vi **åtte milliarder**."
      ],
      tekst: [
        "Mennesket har eksistert i flere hundre tusen år, men i det meste av denne tiden vokste befolkningen svært sakte. Folk levde av jakt, fiske og sanking, og forskere anslår at det levde rundt fire millioner mennesker på jorda for 12 000 år siden. Da jordbruket ble tatt i bruk, ble det mulig å brødfø flere, men veksten var fortsatt langsom. Rundt år 1 var vi kanskje 200 millioner.",
        "I nesten 1800 år vokste befolkningen med bare rundt 0,1 prosent i året i gjennomsnitt. I noen perioder sank folketallet, for eksempel da svartedauden herjet i Europa og Asia på 1300-tallet. Mange barn døde før de ble voksne, og sykdommer, krig og hungersnød holdt folketallet nede.",
        "Fra midten av 1700-tallet begynte befolkningen å vokse raskere. Tidlig på 1800-tallet passerte den én milliard. Deretter gikk det stadig fortere: to milliarder rundt 1930, tre milliarder i 1960, fire milliarder i 1974, seks milliarder i 1999 og åtte milliarder i 2022. Det tok altså hele menneskehetens historie å nå én milliard, men bare tolv år å gå fra sju til åtte. Den raske veksten kalles ofte en [[befolkningseksplosjon]]."
      ],
      utfordring: [
        "Hvorfor skjøt veksten fart? På 1800-tallet kom det mange endringer samtidig: Jordbruket ga mer mat, jernbane og dampskip gjorde det lettere å frakte mat dit det var mangel, og stadig flere forsto hvor viktig rent vann, kloakk og hygiene var for å hindre sykdom. Senere kom vaksiner og antibiotika. Alt dette fikk dødeligheten til å falle – særlig blant barn.",
        "Det viktige poenget er at befolkningseksplosjonen ikke skyldtes at folk fikk flere barn, men at **færre døde**. Når fødselstallet holder seg høyt mens dødstallet faller, blir det et stort [[fødselsoverskudd]], og befolkningen vokser raskt.",
        "Tallene for de eldste tidene er svært usikre. Ingen telte folk for 2000 år siden, så forskerne må regne seg fram ved hjelp av arkeologi, skattelister og anslag over hvor mange mennesker et område kunne brødfø. Det er derfor vanlig å oppgi slike tall som et spenn, for eksempel at det bodde mellom 275 og 345 millioner mennesker på jorda i år 1000."
      ],
      stoppOgTenk: "Det tok tusenvis av år å nå én milliard, men bare tolv år å gå fra sju til åtte milliarder. Hvordan kan det ha seg?"
    },
    {
      del: "Verdens befolkning",
      tittel: "Hvor fort vokser vi nå?",
      lett: [
        "Hvert år blir det rundt **70 millioner** flere mennesker på jorda. Det er mer enn tolv ganger så mange som bor i Norge.",
        "Men veksten går **saktere** enn før. På 1960-tallet vokste befolkningen med over 2 prosent i året. Nå er det under 1 prosent.",
        "FN tror at vi blir rundt **10 milliarder** på 2080-tallet. Etter det kan tallet begynne å synke."
      ],
      tekst: [
        "Verdens befolkning vokser fortsatt, med rundt 70 millioner mennesker i året. Det er mer enn tolv ganger så mange som bor i Norge. Likevel går veksten saktere enn før. Målt i prosent var veksten størst på 1960-tallet, da befolkningen økte med over 2 prosent i året. I 2020 var veksten sunket til under 1 prosent. Målt i antall mennesker var veksten størst på slutten av 1980-tallet, med over 90 millioner i året.",
        "[[Befolkningsvekst]] kan altså vises på to måter: i antall og i prosent. Prosent er nyttig når vi skal sammenligne land med ulikt folketall. En vekst på over 2 prosent i året regnes som høy. Det finnes en enkel tommelfingerregel for hvor lang tid det tar før befolkningen er dobbelt så stor: Del 70 på veksten i prosent. Med 2 prosent vekst i året tar det rundt 70 : 2 = 35 år.",
        "FN regner med at verdens befolkning når en topp på litt over 10 milliarder en gang på 2080-tallet, og deretter sakte begynner å synke. Men slike framskrivinger er usikre. Andre forskere mener at toppen kan komme allerede på 2060-tallet. Uansett hvilken framskriving vi ser på, vil andelen eldre i verden øke klart."
      ],
      utfordring: [
        "De globale tallene skjuler store forskjeller. Mange fattige land, særlig i Afrika sør for Sahara, har fortsatt en vekst på over 2 prosent i året. Samtidig opplever flere land i Øst-Europa, Sør-Europa og Øst-Asia – blant dem Japan – at folketallet går ned. Også inne i land med vekst finnes det områder som krymper, for eksempel mange små kommuner i Norge.",
        "Hvorfor fortsetter befolkningen å vokse i mange tiår etter at kvinner har begynt å få færre barn? Svaret kalles **demografisk treghet**. Når et land i mange år har hatt store barnekull, vil det en generasjon senere være svært mange unge voksne. Selv om hver av dem får få barn, blir det til sammen mange fødsler. Det tar derfor tid før en lavere fruktbarhet slår ut i lavere vekst.",
        "Koronapandemien ga et lite knekk i kurven: I årene 2020–2022 døde flere enn vanlig, og noen ventet med å få barn. Slike hendelser synes som små hakk i diagrammet, men endrer ikke hovedtrenden – at veksten blir stadig lavere."
      ]
    },
    {
      del: "Verdens befolkning",
      tittel: "Hvor bor verdens befolkning?",
      lett: [
        "**Asia** har flest mennesker. Nesten seks av ti mennesker i verden bor der.",
        "**India** og **Kina** er de landene som har flest innbyggere. I 2023 gikk India forbi Kina.",
        "**Afrika** er verdensdelen som vokser raskest. FN tror at folketallet i Afrika blir dobbelt så stort innen 2065."
      ],
      tekst: [
        "Asia har lenge vært den mest folkerike verdensdelen, med flere innbyggere enn alle de andre verdensdelene til sammen. I dag bor rundt 59 prosent av verdens befolkning i Asia, 18 prosent i Afrika, 13 prosent i Amerika (Nord-, Mellom- og Sør-Amerika), 9 prosent i Europa og under 1 prosent i Oseania. India og Kina har hver over 1,4 milliarder innbyggere. I 2023 gikk India forbi Kina som verdens mest folkerike land.",
        "Fordelingen har endret seg mye. Rundt år 1900 bodde en fjerdedel av verdens befolkning i Europa. I dag er det under en tidel. Afrika er den verdensdelen som vokser raskest, fordi kvinner der fortsatt får mange barn. FN regner med at folketallet i Afrika vil dobles fra 1,5 milliarder i 2025 til rundt 3 milliarder i 2065.",
        "Det er litt flere menn enn kvinner i verden, fordi det fødes litt flere gutter enn jenter. Men kvinner lever i gjennomsnitt lenger enn menn, så blant de aller eldste er det flest kvinner."
      ],
      utfordring: [
        "Når andelen av verdens befolkning flytter seg mellom verdensdelene, får det følger for økonomi og politikk. En voksende, ung befolkning kan gi mye arbeidskraft og økonomisk vekst – dersom det finnes nok jobber, skoler og helsetjenester. Dersom ikke, kan det føre til arbeidsløshet og misnøye. Økonomer snakker om et **demografisk utbytte**: en periode der det er mange i arbeidsfør alder og relativt få barn og eldre å forsørge.",
        "Europas synkende andel av verdens befolkning er også et eksempel på at historien snur. På 1800-tallet vokste Europa raskt, og millioner av europeere utvandret til Amerika og andre verdensdeler. I dag er det Afrika og deler av Asia som har den unge, voksende befolkningen – og Europa som har en aldrende befolkning.",
        "Se på figuren som viser FNs framskriving: Kurven for Asia flater ut og begynner å synke rundt midten av århundret, mens kurven for Afrika fortsetter å stige. Når du leser slike figurer, er det viktig å legge merke til at de stiplede linjene er anslag, ikke fasit."
      ]
    },
    {
      del: "Verdens befolkning",
      tittel: "Hvor tett bor vi?",
      lett: [
        "Folk bor ikke jevnt fordelt på jorda. Noen steder er det svært mange, andre steder nesten ingen.",
        "Det bor få folk i **ørkener**, i **kalde** områder og i tett **regnskog**.",
        "[[Befolkningstetthet]] viser hvor mange som bor på hver kvadratkilometer. I Bangladesh er det over 1000. I Norge er det bare rundt 15."
      ],
      tekst: [
        "Folk bor svært ujevnt fordelt på jorda. Store områder, som Sahara, Sibir, Grønland, Amazonas og Antarktis, har nesten ingen faste innbyggere. Der er det for tørt, for kaldt eller for vanskelig å dyrke mat. Gjennom historien har mennesker helst bosatt seg der det er godt klima, fruktbar jord, ferskvann og muligheter for handel, for eksempel langs elver og kyster.",
        "[[Befolkningstetthet]] viser hvor mange som bor per kvadratkilometer. I Bangladesh bor det over 1000 mennesker per kvadratkilometer. I Norge er tallet bare rundt 15, men det skjuler store forskjeller: I Oslo bor det tusenvis per kvadratkilometer, mens det på Finnmarksvidda nesten ikke bor noen.",
        "Et satellittbilde av jorda om natten viser hvor folk bor – og hvor det er strøm. De lyseste områdene er tett befolkede og rike, som Europa, Japan og østkysten av USA. Tett befolkede områder i fattige land kan være mørkere, fordi mange der ikke har strøm."
      ],
      utfordring: [
        "Befolkningstetthet er et gjennomsnitt, og gjennomsnitt kan villede. Egypt har rundt 100 innbyggere per kvadratkilometer, noe som høres moderat ut. Men nesten hele befolkningen bor i en smal stripe langs Nilen og i deltaet, der tettheten er blant de høyeste i verden. Resten av landet er ørken.",
        "Når vi skal forklare hvor folk bor, skiller geografer mellom **naturgitte** forhold (klima, jordsmonn, vann, terreng) og **menneskeskapte** forhold (arbeidsplasser, veier, historie og politikk). I dag betyr de menneskeskapte forholdene stadig mer. Folk flytter dit jobbene er, ikke dit jorda er best.",
        "Nattbildet er et eksempel på et tematisk kart: Det viser ikke befolkning direkte, men lys. Det er derfor lurt å spørre hva et kart egentlig måler, før man trekker konklusjoner."
      ],
      stoppOgTenk: "Se på bildet av jorda om natten. Hvilke områder lyser mest? Hvilke områder er mørke – og hvorfor tror du det er slik?"
    },
    {
      del: "Verdens befolkning",
      tittel: "Hvordan teller vi folk?",
      lett: [
        "Mange land teller innbyggerne sine i en **folketelling**, vanligvis hvert tiende år.",
        "Den første folketellingen i Norge ble holdt i **1769**. Da bodde det 723 618 mennesker i Norge.",
        "I dag har Norge et **folkeregister**. Der står alle som bor i landet."
      ],
      tekst: [
        "For å vite hvor mange som bor i et land, må noen telle. I en [[folketelling]] registrerer myndighetene alle innbyggerne på samme tid, med opplysninger om alder, kjønn og bosted. De fleste land i verden har folketellinger med jevne mellomrom, vanligvis hvert tiende år.",
        "Den første folketellingen i Norge ble holdt i 1769. Da bodde det 723 618 mennesker her. I dag har Norge et **folkeregister** som oppdateres hele tiden. Der står alle som bor i landet, og der registreres fødsler, dødsfall og flyttinger. Det gjør Norge til et av landene med best befolkningsstatistikk i verden.",
        "Ikke alle land har så gode tall. I noen land gjøres folketellinger sjelden, og mange fødsler og dødsfall blir aldri registrert. I store byer kan millioner av mennesker bo i slumområder eller på gata, og da er det vanskelig å vite nøyaktig hvor mange som bor der. Befolkningstall må derfor brukes med forsiktighet, særlig når vi sammenligner land."
      ],
      utfordring: [
        "Hvem som blir telt, kan være et politisk spørsmål. I noen land avgjør folketallet hvor mange representanter et område får i nasjonalforsamlingen, eller hvor mye penger det får fra staten. Da kan det være fristende å telle feil. Også spørsmål om hvilke grupper (for eksempel etnisitet eller religion) man skal registrere, kan være omstridt.",
        "Norge var tidlig ute med befolkningsstatistikk. Presten og samfunnsforskeren **Eilert Sundt** reiste rundt i landet på 1800-tallet og samlet inn opplysninger om hvordan folk levde, giftet seg og døde. Han la merke til at store fødselskull ofte førte til nye store fødselskull rundt en generasjon senere, fordi det da var mange i alderen der man får barn.",
        "Gode data er en forutsetning for god politikk. Uten pålitelige tall er det vanskelig å planlegge hvor mange skoler, sykehus og boliger som trengs – og vanskelig å vite om tiltak virker."
      ]
    },

    // =========================================================
    // DEL 2: FØDTE, DØDE OG ALDER
    // =========================================================
    {
      del: "Fødte, døde og alder",
      tittel: "Den demografiske hovedformelen",
      lett: [
        "Befolkningen endrer seg på grunn av fire ting: **fødte**, **døde**, **innflyttere** og **utflyttere**.",
        "Fødte minus døde kalles [[fødselsoverskudd]].",
        "Innflyttere minus utflyttere kalles [[nettoinnvandring]]. Legger vi dem sammen, får vi hvor mye befolkningen har vokst."
      ],
      tekst: [
        "Om befolkningen i et land vokser eller minker, kan regnes ut med en enkel formel, som kalles **den demografiske hovedformelen**: **Vekst = (fødte – døde) + (innvandrere – utvandrere)**.",
        "Den første delen, fødte minus døde, kalles [[fødselsoverskudd]]. Den andre delen, innvandrere minus utvandrere, kalles [[nettoinnvandring]]. Er det flere som dør enn som blir født, får vi et fødselsunderskudd, og er det flere som flytter ut enn inn, får vi en netto utvandring.",
        "Et eksempel: I en tenkt kommune ble det i løpet av ett år født 120 barn, og 150 personer døde. 400 flyttet inn, og 300 flyttet ut. Fødselsoverskuddet er 120 – 150 = –30. Nettoinnflyttingen er 400 – 300 = 100. Til sammen vokste kommunen med –30 + 100 = 70 innbyggere."
      ],
      utfordring: [
        "For hele verden er det bare fødte og døde som betyr noe – ingen kan flytte til eller fra jorda. Men for et land, og enda mer for en kommune, er flytting ofte den viktigste grunnen til at folketallet endrer seg. De fleste svingningene i befolkningsveksten i Norge skyldes endringer i inn- og utvandringen, ikke i fødsler og dødsfall.",
        "Formelen viser også at det finnes flere veier til samme resultat. To kommuner kan vokse like mye, men av helt ulike grunner: den ene fordi mange unge familier flytter inn, den andre fordi det fødes mange barn. Det har betydning for hva kommunen må planlegge for.",
        "Demografer skiller mellom **innvandring/utvandring** om flytting over landegrenser og **innflytting/utflytting** om flytting innenfor et land. Formelen gjelder begge deler – det kommer an på om vi regner for et land eller for en kommune."
      ],
      stoppOgTenk: "Lag ditt eget regnestykke: Hvor mye vokser en kommune der det blir født 80, dør 100, flytter inn 250 og flytter ut 200?"
    },
    {
      del: "Fødte, døde og alder",
      tittel: "Hvor mange barn får vi?",
      lett: [
        "[[Fruktbarhet]] betyr hvor mange barn hver kvinne får i gjennomsnitt.",
        "Hvis hver kvinne får rundt **2,1 barn**, holder befolkningen seg omtrent like stor på lang sikt.",
        "I Norge får kvinner nå rundt **1,5 barn**. I noen land i Afrika får de over **5**. I Kina og Sør-Korea får de rundt **1** eller enda færre."
      ],
      tekst: [
        "Et viktig mål på hvor mange barn som blir født, er [[samlet fruktbarhetstall]]. Det viser hvor mange barn hver kvinne i gjennomsnitt vil få i løpet av livet, dersom fødselsmønsteret holder seg som i dag. For at befolkningen skal holde seg stabil på lang sikt uten innvandring, må tallet ligge på rundt 2,1. Dette kalles [[reproduksjonsnivået|reproduksjonsnivå]]. Det er litt over 2 fordi noen barn dør før de selv blir voksne, og fordi det fødes litt flere gutter enn jenter.",
        "I Norge fikk kvinner over fire barn i gjennomsnitt før år 1900. Mellom de to verdenskrigene sank tallet til under to. Etter andre verdenskrig steg det igjen, til nesten tre på 1960-tallet. Siden 1970-tallet har tallet ligget under 2,1. I 2009 var det 1,98, men i 2023 var det sunket til 1,40 – det laveste som noen gang er målt i Norge. I 2025 var det 1,48. Likevel har Norge relativt høy fruktbarhet sammenlignet med mange andre land i Europa.",
        "I verden som helhet får kvinner rundt 2,2 barn i gjennomsnitt, men forskjellene er store. I Afrika er gjennomsnittet nesten fire, og i land som Niger, Tsjad, Mali og Somalia er det over fem. I Sør-Europa og Øst-Asia er tallene svært lave: I Italia og Spania rundt 1,2–1,3, i Kina rundt 1, og i Sør-Korea under 1."
      ],
      utfordring: [
        "Hvorfor får kvinner i rike land færre barn? Forskerne peker på flere grunner som henger sammen. Når barnedødeligheten faller, trenger ikke foreldre å få mange barn for å være sikre på at noen overlever. Når jenter tar lang utdanning og kvinner har lønnet arbeid, blir det vanlig å få barn senere. Prevensjon gir mulighet til å planlegge. I byer er barn dyre – de trenger plass, utdanning og tid. På landsbygda i fattige land kan barn derimot hjelpe til i jordbruket og være foreldrenes trygghet i alderdommen.",
        "Tallet 2,1 er en forenkling. Det forutsetter at det ikke er inn- eller utvandring, og at aldersfordelingen er jevn. Norge har både innvandring og ujevn aldersfordeling, og derfor blir det fortsatt født flere enn det dør her i landet, selv om fruktbarheten er godt under 2,1.",
        "Fruktbarheten varierer også inne i Norge. På slutten av 1960-tallet fikk kvinner i Finnmark i gjennomsnitt 3,4 barn, mens kvinner i Oslo fikk 2,0. I dag er forskjellene mye mindre. Innvandrerkvinner i Norge har tradisjonelt fått flere barn enn andre kvinner, men forskjellen har krympet – i 2025 var fruktbarheten blant innvandrerkvinner for første gang lavere enn blant kvinnene i majoritetsbefolkningen. Én forklaring er at fruktbarheten også har falt i landene de kommer fra."
      ],
      stoppOgTenk: "Hvorfor tror du kvinner i rike land får færre barn enn kvinner i fattige land? Finn minst tre grunner."
    },
    {
      del: "Fødte, døde og alder",
      tittel: "Hvor lenge lever vi?",
      lett: [
        "[[Forventet levealder]] viser hvor lenge et nyfødt barn kan regne med å leve, i gjennomsnitt.",
        "I Norge var levealderen rundt **45 år** på 1820-tallet. I dag er den over **80 år**.",
        "Den viktigste grunnen er at mye færre **babyer dør**. Rent vann, bedre mat, vaksiner og sykehus har hjulpet."
      ],
      tekst: [
        "Dødelighet og levealder er to sider av samme sak: Når dødeligheten er høy, er levealderen lav. Det vanligste målet er [[forventet levealder]] ved fødselen. Det viser hvor lenge en nyfødt kan regne med å leve dersom dødeligheten i alle aldre holder seg som i fødselsåret.",
        "I Norge har levealderen økt nesten hvert år i 200 år. På 1820-tallet var forventet levealder 45 år for menn og 48 år for kvinner. Hundre år senere var den 60 og 63 år. I 2024 var den 81,6 år for menn og 84,8 år for kvinner. De få tilbakeslagene kom under spanskesyken i 1918, under andre verdenskrig og for menn en periode på 1960-tallet.",
        "Den viktigste grunnen til at levealderen har økt, er at langt færre barn dør. [[Spedbarnsdødelighet]] betyr hvor mange av 1000 nyfødte som dør før de fyller ett år. I Norge var tallet 140 i 1840 – omtrent ett av sju barn døde. I dag er det under to. Bedre mat, rent vann, kloakk, hygiene, vaksiner og et godt helsevesen har gjort forskjellen."
      ],
      utfordring: [
        "Forventet levealder er ikke en spådom om hvor lenge en bestemt person vil leve. Det er et sammendrag av dødeligheten i et samfunn et bestemt år. Fordi dødeligheten vanligvis fortsetter å synke, vil de fleste nyfødte i dag faktisk leve lenger enn det tallet tilsier.",
        "Forskjellene i verden er store. Japan og Australia har en forventet levealder på rundt 85 år, mens den i Nigeria og Tsjad er rundt 53 år. Spedbarnsdødeligheten forklarer mye av forskjellen: I Afrika sør for Sahara dør nesten 50 av 1000 nyfødte før de fyller ett år. Spedbarnsdødeligheten regnes derfor som en av de beste målene på [[levekår]] i et land – den sier noe om både mat, rent vann, utdanning og helsetilbud.",
        "Også i Norge er det forskjeller. Kvinner i Vestland har den høyeste forventede levealderen, og menn i Finnmark den laveste. Personer med høy utdanning lever lenger enn personer med kort utdanning. Menn har høyere dødelighet enn kvinner i alle aldre, blant annet fordi de oftere rammes av hjertesykdom og ulykker. Hvor gamle kan mennesker bli? Den eldste personen med sikre papirer, franske Jeanne Calment, ble 122 år."
      ]
    },
    {
      del: "Fødte, døde og alder",
      tittel: "Den demografiske overgangen",
      lett: [
        "Mange land har gått gjennom de samme fire stegene, eller **stadiene**.",
        "**1:** Mange blir født, og mange dør. Befolkningen vokser lite. **2:** Færre dør, men fortsatt blir mange født. Befolkningen vokser raskt.",
        "**3:** Folk begynner å få færre barn. Veksten går ned. **4:** Få blir født, og få dør. Befolkningen vokser lite igjen."
      ],
      tekst: [
        "Når demografer ser på hvordan befolkningen har utviklet seg i land som har blitt industrialisert, ser de et felles mønster. Det kalles [[den demografiske overgangen|demografisk overgang]], og det deles ofte i fire stadier.",
        "**Stadium 1:** Både fødselsraten og dødsraten er høye. Mange barn blir født, men mange dør også, og befolkningen vokser lite. Slik var det i Norge før 1800. **Stadium 2:** Dødsraten faller fordi det blir bedre mat, renere vann og bedre helse, men fødselsraten holder seg høy. Nå vokser befolkningen raskt. **Stadium 3:** Folk begynner å få færre barn, og veksten avtar. **Stadium 4:** Både fødselsraten og dødsraten er lave, og befolkningen vokser lite igjen.",
        "Norge gikk gjennom overgangen fra rundt 1800 til midten av 1900-tallet. Mange land i Asia og Latin-Amerika har gått gjennom den mye raskere i løpet av de siste 50–70 årene. Flere land i Afrika er fortsatt i stadium 2 eller 3."
      ],
      utfordring: [
        "Modellen beskriver det som skjedde i Europa, men den er ikke en naturlov. Den forteller ikke hvor lang tid hvert stadium tar, eller hva som skjer etterpå. Mange land har nå fruktbarhet langt under 2,1, og befolkningen er i ferd med å synke. Noen forskere snakker derfor om et **femte stadium**, der dødsraten blir høyere enn fødselsraten fordi befolkningen er så gammel.",
        "I Europa falt dødeligheten sakte, i takt med at samfunnet ble rikere og industrialisert. I mange land i sør falt dødeligheten svært raskt etter andre verdenskrig, fordi vaksiner, antibiotika og rent drikkevann ble tatt i bruk før landene var blitt rike. Derfor ble befolkningsveksten i stadium 2 mye kraftigere der enn den hadde vært i Europa.",
        "Den demografiske overgangen henger tett sammen med andre endringer du lærer om i samfunnsfag: industrialisering, urbanisering og utdanning. Det er et godt eksempel på at demografiske endringer både er en **følge** av og en **årsak** til samfunnsendringer."
      ],
      stoppOgTenk: "Se på figuren over den demografiske overgangen. I hvilket stadium vokser befolkningen raskest? Forklar hvorfor."
    },
    {
      del: "Fødte, døde og alder",
      tittel: "Befolkningspyramider",
      lett: [
        "En [[befolkningspyramide]] er et diagram som viser hvor mange som er i hver aldersgruppe.",
        "**Menn** er på den ene siden og **kvinner** på den andre. De **yngste** er nederst, og de **eldste** er øverst.",
        "Et land med mange barn har en pyramide med **bred bunn**. Et land med få barn og mange eldre ligner mer en **søyle**."
      ],
      tekst: [
        "En [[befolkningspyramide]] viser hvordan befolkningen i et land er fordelt på alder og kjønn. Aldersgruppene er stablet oppå hverandre, med de yngste nederst og de eldste øverst. Menn står vanligvis på venstre side og kvinner på høyre. Jo bredere en søyle er, desto flere er det i den aldersgruppen.",
        "I land med mange barn og kort levealder, som Niger eller Uganda, ligner diagrammet en ekte pyramide: bred nederst og smal øverst. I land som har hatt lav fruktbarhet og lang levealder i mange år, som Japan og Italia, er bunnen smal og toppen bred. Da ligner diagrammet mer en søyle eller en urne.",
        "Norges pyramide har blitt stadig smalere nederst og bredere øverst. I 2022 var den største aldersgruppen folk i begynnelsen av 30-årene. Legg også merke til at det er mange i begynnelsen av 50-årene. De ble født rundt 1970, da kvinner i Norge fortsatt fikk nesten tre barn i gjennomsnitt."
      ],
      utfordring: [
        "En befolkningspyramide kan leses som en historiebok. Et fødselskull kalles en [[kohort]]. Et lite kull vil være et lite kull hele livet, og et stort kull vil være stort – så lenge ikke migrasjon eller høy dødelighet endrer det. Vi kan derfor følge et stort kull oppover i pyramiden som en «bule», og et lite kull som en «innsnevring». Små kull kan skyldes krig, nedgangstider eller pandemier, mens store kull kan komme etter en krig, slik som babyboomen etter 1945.",
        "De fleste pyramider er litt skjeve. Nederst er søylene for gutter litt lengre enn for jenter, fordi det fødes litt flere gutter. Øverst er søylene for kvinner lengst, fordi kvinner lever lenger. I land med mye arbeidsinnvandring kan det også være en tydelig overvekt av unge menn.",
        "Når du skal lese en befolkningspyramide, kan du stille disse spørsmålene: Er bunnen bred eller smal? Hvor er den bredeste delen? Er det tydelige buler eller innsnevringer – og hva kan de skyldes? Hvordan vil pyramiden se ut om 20 år?"
      ],
      stoppOgTenk: "Se på befolkningspyramiden for Norge. Hvilke aldersgrupper er størst? Hvordan tror du pyramiden vil se ut om 30 år?"
    },
    {
      del: "Fødte, døde og alder",
      tittel: "En verden som blir eldre",
      lett: [
        "Nesten alle land i verden får flere **eldre**. Det kalles [[aldring]].",
        "Det skjer fordi vi **lever lenger** og får **færre barn**.",
        "Rundt **2030** vil det for første gang være flere eldre enn barn og unge i Norge. Det kalles ofte **eldrebølgen**."
      ],
      tekst: [
        "En av de viktigste endringene i vår tid er at befolkningen blir eldre. Demografer kaller det [[aldring]]: at de eldre aldersgruppene utgjør en stadig større del av befolkningen. Nesten alle land i verden opplever dette. FN regner med at antallet mennesker over 65 år i verden blir dobbelt så stort fram mot 2050, mens antallet barn knapt øker.",
        "I Norge har antallet barn og unge under 20 år holdt seg på rundt én million i over hundre år. Samtidig er det fire ganger så mange 67–79-åringer som i 1900, sju ganger så mange i 80-årene, og over 20 ganger så mange som er 90 år eller eldre. Rundt 2030 vil det ifølge SSB for første gang være flere eldre enn barn og unge i Norge. Dette kalles ofte **eldrebølgen**.",
        "Det er to hovedgrunner til aldringen: Vi lever lenger, og vi får færre barn. Når det blir født færre barn, blir barna en mindre del av befolkningen, og andelen voksne og eldre øker. Innvandring av unge mennesker kan dempe aldringen en stund, men innvandrerne blir også eldre."
      ],
      utfordring: [
        "Hvorfor er aldring en utfordring? Eldre trenger oftere helse- og omsorgstjenester, og pensjonene skal betales av dem som er i arbeid. For å vise dette bruker demografer [[eldrebrøken|eldrebrøk]]: antallet eldre delt på antallet i yrkesaktiv alder (ofte 20–64 år). Når eldrebrøken øker, blir det færre arbeidende til å betale for hver pensjonist. Men målet er grovt – mange eldre er friske og i arbeid, og ikke alle i yrkesaktiv alder jobber.",
        "Aldringen er ikke jevnt fordelt. Byene har ofte en yngre befolkning enn distriktene, fordi unge flytter til byene for å studere og jobbe. Oslo har landets yngste befolkning, mens Innlandet har den eldste. I en del små kommuner kan det bli svært få i arbeidsfør alder til å ta vare på mange eldre.",
        "Det er også viktig å se de positive sidene. At vi lever lenger, er et resultat av at samfunnet har lyktes: med bedre helse, mat og levekår. Mange eldre er friske lenge, jobber, er frivillige og passer barnebarn. Spørsmålet er hvordan samfunnet best kan tilpasse seg – for eksempel ved at folk jobber lenger, at teknologi brukes i omsorgen, eller at flere unge velger helse- og omsorgsyrker."
      ],
      stoppOgTenk: "Hva er de største utfordringene – og de største mulighetene – når det blir flere eldre i Norge?"
    },

    // =========================================================
    // DEL 3: HVOR MANGE KAN JORDA BRØDFØ?
    // =========================================================
    {
      del: "Hvor mange kan jorda brødfø?",
      tittel: "Malthus og frykten for overbefolkning",
      lett: [
        "I **1798** skrev engelskmannen **Thomas Malthus** at befolkningen ville vokse **fortere enn maten**.",
        "Han trodde det ville føre til **sult**, sykdom og død.",
        "Han tok feil om mye, for det ble produsert mye mer mat enn han trodde. Men spørsmålet om hvor mange jorda kan brødfø, diskuteres fortsatt."
      ],
      tekst: [
        "Hvor mange mennesker kan jorda brødfø? Det spørsmålet har vært diskutert i over 200 år. I 1798 skrev den britiske presten og økonomen Thomas Malthus en berømt bok om befolkningen. Han mente at befolkningen kunne vokse raskere enn matproduksjonen. Før eller senere ville det derfor bli for lite mat, og da ville sult, sykdom og krig føre til at mange døde.",
        "Malthus tok feil om mye. Han så ikke for seg hvor mye mer mat det gikk an å produsere med nye maskiner, kunstgjødsel og bedre plantesorter. Han trodde heller ikke at folk frivillig ville få færre barn. Likevel fikk ideene hans en renessanse i andre halvdel av 1900-tallet, da befolkningen vokste svært raskt og mange fryktet [[overbefolkning]] – at det ble for mange mennesker i forhold til ressursene.",
        "I dag snakker forskere sjeldnere om overbefolkning, og mer om [[bæreevne]] og bærekraft. Spørsmålet er ikke bare hvor mange vi er, men hvordan vi lever: hvor mye mat, energi og natur hver person bruker."
      ],
      utfordring: [
        "Malthus’ tankegang kan oppsummeres slik: Befolkningen kan vokse **geometrisk** (2, 4, 8, 16 …), mens matproduksjonen bare kan vokse **aritmetisk** (2, 3, 4, 5 …). Til slutt vil befolkningen derfor møte en grense. Kritikerne har pekt på at teknologien har økt matproduksjonen langt mer enn han trodde, og at fruktbarheten faller når folk får bedre levekår.",
        "Debatten om bæreevne har likevel ikke forsvunnet – den har endret seg. I dag er det klimaendringer, tap av natur og bruk av ressurser som står i sentrum. En person i et rikt land bruker langt mer energi og ressurser enn en person i et fattig land. Noen mener derfor at problemet ikke er hvor mange vi er, men at ressursene er urettferdig fordelt. Andre mener at både antallet mennesker og forbruket per person har betydning.",
        "Ordet «overbefolkning» brukes sjeldnere i dag, blant annet fordi det kan bli brukt til å gi skylden for verdens problemer til de fattigste landene, som har høyest fruktbarhet, men lavest forbruk."
      ]
    },
    {
      del: "Hvor mange kan jorda brødfø?",
      tittel: "Befolkningspolitikk",
      lett: [
        "Noen land prøver å påvirke hvor mange barn folk får. Det kalles [[befolkningspolitikk]].",
        "**Kina** hadde i mange år en regel om at de fleste familier bare skulle få **ett barn**.",
        "Andre land, særlig i Europa, prøver å få folk til å få **flere** barn."
      ],
      tekst: [
        "[[Befolkningspolitikk]] er politikk for å påvirke hvor mange som blir født, hvor lenge folk lever, eller hvem som flytter inn og ut av et land. Noen ganger er den tydelig og uttalt, andre ganger er den en del av helsepolitikk, familiepolitikk eller innvandringspolitikk.",
        "Det mest kjente eksempelet er Kinas **ettbarnspolitikk**. Fra rundt 1980 til 2015 bestemte myndighetene at de fleste familier bare skulle få ett barn. Politikken ble gjennomført med propaganda, bøter og i mange tilfeller tvang. Den bidro til at folkeveksten falt, men førte også til at det ble født langt flere gutter enn jenter, og at Kina i dag har en raskt aldrende befolkning. Selv etter at politikken ble opphevet, får kinesiske kvinner svært få barn.",
        "I flere andre land i Asia, Afrika og Latin-Amerika har myndighetene også ønsket færre fødsler, for eksempel gjennom kampanjer og enkel tilgang til prevensjon. I mange land i Europa og Øst-Asia er det motsatt: Der er fruktbarheten så lav at myndighetene oppmuntrer folk til å få flere barn, for eksempel med penger, lengre foreldrepermisjon og billigere barnehager."
      ],
      utfordring: [
        "Befolkningspolitikk reiser vanskelige spørsmål om forholdet mellom staten og den enkelte. Hvor mange barn man vil ha, er et av de mest private valgene et menneske tar. FN slår fast at par og enkeltpersoner har rett til selv å bestemme hvor mange barn de vil ha, og når. Tvang, som tvangssterilisering og tvungne aborter, regnes som brudd på menneskerettighetene.",
        "I Norge er foreldrepermisjon, barnehager og barnetrygd først og fremst sosiale tiltak – de skal gjøre det lettere å kombinere jobb og familie. Men de kan også ha en indirekte effekt på hvor mange barn som blir født. Forskning tyder likevel på at det er vanskelig å få fruktbarheten særlig opp med økonomiske tiltak alene.",
        "Også helsepolitikk er en form for befolkningspolitikk: Alle tiltak som får folk til å leve lenger, påvirker befolkningen. Og innvandringspolitikk avgjør hvor mange som kan flytte til et land – noe du kan lese mer om i temaet om migrasjon."
      ],
      stoppOgTenk: "Bør staten prøve å påvirke hvor mange barn folk får? Hvor går grensen mellom å oppmuntre og å tvinge?"
    },
    {
      del: "Hvor mange kan jorda brødfø?",
      tittel: "Levekår",
      lett: [
        "[[Levekår]] er de ytre forholdene vi lever under, som bolig, helse, jobb, utdanning og venner.",
        "Gode levekår gjør det lettere å leve et godt liv. Et annet ord for gode levekår er **velferd**.",
        "Levekår henger tett sammen med befolkningen: Der levekårene er gode, lever folk lenger og får færre barn."
      ],
      tekst: [
        "[[Levekår]] er de ytre forholdene mennesker lever under, og hvilke muligheter de gir til å leve et godt liv. Gode levekår kan være å ha en god bolig, god helse, en jobb med grei lønn og godt arbeidsmiljø, og kontakt med familie og venner. Dårlige levekår kan være fattigdom, arbeidsløshet, dårlig bolig og et nærmiljø med mye støy, forurensning og kriminalitet.",
        "For å måle levekår undersøker forskere mange ting: helse, utdanning, arbeid, inntekt, bolig, familie og nærmiljø. I Norge har SSB gjennomført levekårsundersøkelser siden 1973. Det mest kjente målet for å sammenligne land er FNs **indeks for menneskelig utvikling** (HDI), som kombinerer levealder, utdanning og inntekt.",
        "Levekår og befolkning henger tett sammen. Der levekårene blir bedre, faller spedbarnsdødeligheten, levealderen øker, og etter en stund får folk færre barn. Derfor brukes demografiske tall – som levealder og spedbarnsdødelighet – ofte som mål på levekår."
      ],
      utfordring: [
        "Hva som er «gode» levekår, er ikke bare et faktaspørsmål. Det handler også om verdier: Er det viktigst med høy inntekt, god helse, frihet eller sterke fellesskap? Forskere er ikke helt enige om hvilke indikatorer man bør legge mest vekt på.",
        "Levekår handler om de **ytre** forholdene. Livskvalitet og lykke handler om hvordan folk **selv** opplever at de har det. To personer med like levekår kan oppleve livet svært forskjellig. Undersøkelser av livskvalitet spør derfor folk direkte hvor fornøyde de er.",
        "Forskere er særlig opptatt av om dårlige levekår «hoper seg opp» hos noen grupper – at de samme menneskene kommer dårlig ut på mange områder samtidig. Det kan gi grunnlag for politiske tiltak mot fattigdom og [[ulikhet]]."
      ]
    },

    // =========================================================
    // DEL 4: FRA LAND TIL BY
    // =========================================================
    {
      del: "Fra land til by",
      tittel: "Urbanisering",
      lett: [
        "[[Urbanisering]] betyr at stadig flere bor i **byer** og **tettsteder**.",
        "I **1900** bodde bare noen få prosent av verdens befolkning i byer. I **2007** bodde over **halvparten** i byer.",
        "I Norge bor over **80 prosent** i tettsteder. I 1835 var det bare rundt 10 prosent."
      ],
      tekst: [
        "[[Urbanisering]] betyr at folk, arbeidsplasser og tjenester flytter fra landsbygda til byer og tettsteder. Vi måler det som andelen av befolkningen som bor i byer og tettsteder. I 1950 bodde under en tredel av verdens befolkning i byer. I 2007 passerte andelen 50 prosent, og FN regner med at nesten sju av ti vil bo i byer i 2050.",
        "Hva som regnes som et tettsted, varierer. I Norden er et [[tettsted]] en samling hus der det bor minst 200 personer, og der husene ligger tett. I FNs statistikk må et område ha minst 20 000 innbyggere for å regnes som et byområde. Det gjør det vanskelig å sammenligne tall fra ulike land.",
        "Byer med over ti millioner innbyggere kalles [[megabyer|megaby]]. Tokyo, Delhi, Shanghai, São Paulo og Kairo er blant de største. De fleste av verdens raskest voksende byer ligger i dag i Afrika og Asia."
      ],
      utfordring: [
        "I Europa skjøt urbaniseringen fart under den industrielle revolusjonen. Nye maskiner i jordbruket gjorde at det trengtes færre arbeidere på landet, samtidig som fabrikkene i byene trengte arbeidskraft. I Norge bodde rundt 10 prosent i byer og tettsteder i 1835. I dag er det over 80 prosent.",
        "Urbaniseringen i mange land i sør skjer raskere enn den gjorde i Europa, og i land som er fattigere. Der har økonomien og arbeidsmarkedet ofte ikke klart å ta imot alle som flytter til byene. Resultatet blir store uformelle bydeler uten vann, avløp, skoler og kollektivtransport. Rask urbanisering fører også til store sosiale og kulturelle endringer, og kan skape politisk uro.",
        "Urbanisering og den demografiske overgangen henger sammen. I byene er barn dyrere, utdanning viktigere og prevensjon lettere tilgjengelig. Derfor får folk i byene vanligvis færre barn enn folk på landsbygda. Når stadig flere flytter til byene, bidrar det til at fruktbarheten synker."
      ]
    },
    {
      del: "Fra land til by",
      tittel: "Push og pull – hvorfor flytter folk til byen?",
      lett: [
        "Folk flytter til byene fordi det finnes **jobber**, **skoler** og **sykehus** der.",
        "Det som trekker folk til et sted, kalles **pull-faktorer**.",
        "Det som skyver folk bort fra et sted, kalles **push-faktorer**. Det kan være få jobber eller dårlige skoler."
      ],
      tekst: [
        "Folk flytter til byene av mange grunner. I byene finnes det flere jobber, høyere lønn, bedre skoler og sykehus, og mer kultur og underholdning. På landsbygda kan det være få jobber, og jordbruket trenger færre arbeidere når det blir mer moderne.",
        "Geografer bruker begrepene [[push-faktorer|push-faktor]] og [[pull-faktorer|pull-faktor]]. Push-faktorer er det som skyver folk bort fra et sted, som arbeidsløshet, fattigdom, tørke, konflikt eller mangel på skoler. Pull-faktorer er det som trekker folk til et nytt sted, som jobber, utdanning, trygghet og familie og venner som allerede bor der.",
        "Push og pull virker sammen. En ung person på landsbygda i Tanzania kan bli skjøvet bort av dårlige avlinger og trukket mot Dar es Salaam av håpet om jobb. En ung person i Nordland kan flytte til Trondheim for å studere – og bli der fordi jobben, kjæresten og vennene er der."
      ],
      utfordring: [
        "Push- og pull-modellen er nyttig, men den har svakheter. Den kan få det til å se ut som om folk bare regner på fordeler og ulemper. I virkeligheten spiller også familie, nettverk, tilfeldigheter og drømmer en stor rolle. Mange flytter dit noen de kjenner allerede bor.",
        "Det finnes også **hindringer** underveis: avstand, kostnader, lover og språk. Derfor er det sjelden de aller fattigste som flytter lengst. Mange flytter i flere steg – først til en nærliggende by, så videre til hovedstaden.",
        "De samme begrepene brukes om migrasjon mellom land. Utvandringen fra Norge til Amerika på 1800-tallet kan forklares med push (lite jord, fattigdom) og pull (billig jord og arbeid i USA). Les mer i temaene om utvandringen og om migrasjon."
      ],
      stoppOgTenk: "Tenk på stedet der du bor. Hvilke push- og pull-faktorer kan få unge til å flytte derfra – eller dit?"
    },
    {
      del: "Fra land til by",
      tittel: "Byer i vekst – muligheter og problemer",
      lett: [
        "Byer kan være gode steder å bo. Mange kan dele på **busser, skoler og sykehus**.",
        "Men når byer vokser veldig fort, rekker man ikke å bygge nok **boliger**, **veier** og **vann og avløp**.",
        "Da vokser det fram [[slum]]: bydeler med enkle hus og dårlige forhold."
      ],
      tekst: [
        "Byer kan være svært effektive. Når mange bor tett, kan de dele på kollektivtransport, skoler, sykehus og vann- og avløpsnett. Byene er også sentre for handel, nye ideer og kultur. Mange byer bruker mindre energi per innbygger enn spredt bebyggelse, fordi avstandene er korte.",
        "Men når byer vokser veldig raskt, rekker ikke myndighetene å bygge nok boliger, veier, vann og avløp. I mange byer i Afrika, Asia og Latin-Amerika bor derfor millioner av mennesker i [[slum]] – uformelle bydeler med enkle hus, dårlig sanitær og få offentlige tjenester. Mange av dem som bor der, jobber i den uformelle sektoren, for eksempel som gateselgere, uten fast lønn eller rettigheter.",
        "Andre problemer i store byer er trafikk, luftforurensning, støy og høye boligpriser. Mange byer jobber nå for å bli mer bærekraftige, med flere sykkelveier, grønne parker, bedre kollektivtransport og boliger folk har råd til."
      ],
      utfordring: [
        "Slum er ikke bare et problem – det er også et uttrykk for at folk prøver å skape seg et bedre liv. Mange slumområder har et yrende næringsliv og sterke fellesskap. Noen forskere kaller dem «ankomstbyer»: de første stedene folk bor når de kommer fra landsbygda, før de etter hvert får det bedre. Myndighetene har noen ganger revet slum med makt, men mange mener det er bedre å forbedre områdene med vann, avløp, strøm og trygge eierforhold.",
        "FNs bærekraftsmål nummer 11 handler om bærekraftige byer og lokalsamfunn. Det skal blant annet sikre alle tilgang til trygge boliger, kollektivtransport og grøntområder. Fordi stadig flere bor i byer, mener mange at kampen for bærekraft i stor grad vil bli vunnet eller tapt i byene.",
        "Også i rike land skaper byveksten debatt. Høye boligpriser kan gjøre det vanskelig for unge og folk med lav inntekt å bo i byen. Det kan føre til at byen deles opp i rike og fattige områder."
      ],
      stoppOgTenk: "Hva skal til for at en by er et godt sted å vokse opp?"
    },
    {
      del: "Fra land til by",
      tittel: "Befolkning og urbanisering i Norge",
      lett: [
        "I 1769 bodde det rundt **720 000** mennesker i Norge. I dag er vi over **5,6 millioner**.",
        "De fleste bor nå i og rundt **byene**, særlig i Oslo-området.",
        "Mange små kommuner får **færre** innbyggere fordi unge flytter til byene."
      ],
      tekst: [
        "Ved den første folketellingen i 1769 bodde det 723 618 mennesker i Norge. 1. januar 2026 var tallet 5,63 millioner – mer enn sju ganger så mange. Veksten har først og fremst kommet av at det er blitt født flere enn det har dødd. Den store utvandringen til Amerika på 1800-tallet og tidlig på 1900-tallet bremset veksten, men siden 1883 har folketallet økt hvert eneste år. Siden 1970 har også innvandring bidratt, og i årene 2007–2014 sto nettoinnvandringen for to tredeler av veksten.",
        "Norge har også gått gjennom en stor urbanisering. I dag bor over 80 prosent i tettsteder. De mest folkerike kommunene er Oslo, Bergen, Trondheim, Stavanger og Bærum. Det er særlig i og rundt de store byene at befolkningen vokser.",
        "Samtidig har mange små kommuner i distriktene fått færre innbyggere. Når unge flytter for å ta utdanning og ikke kommer tilbake, blir det færre barn og flere eldre. Skoler og butikker kan bli lagt ned. Politikerne diskuterer derfor hvordan man kan få folk til å bo i hele landet, for eksempel gjennom bedre veier, bredbånd og arbeidsplasser utenfor de store byene."
      ],
      utfordring: [
        "SSBs framskrivinger tyder på at befolkningsveksten i Norge vil bli lavere i årene som kommer, og at folketallet kan begynne å synke mot slutten av dette århundret. Hvor mye befolkningen vokser, avhenger mest av hvor mange som innvandrer – og det er det vanskeligste å forutsi.",
        "Distriktspolitikk er et gammelt tema i norsk politikk. Noen mener at det er viktig å ta hele landet i bruk – for bosetting, beredskap, kultur og for å bruke naturressursene. Andre mener at det er naturlig at folk flytter dit jobbene og tilbudene er, og at staten ikke bør bruke for mye penger på å hindre det. Debatten handler både om fakta og om verdier.",
        "Norge er et lite land i verdensmålestokk, men demografien er den samme som i mange rike land: lav fruktbarhet, lang levealder, innvandring og urbanisering. Kunnskap om disse trendene er viktig for å forstå politiske debatter om alt fra skolenedleggelser og sykehjem til pensjon og innvandring."
      ],
      stoppOgTenk: "Bør staten bruke penger på å få folk til å bo i distriktene? Finn ett argument for og ett mot."
    }
  ],

  // Video som vises i avsnittet med samme tittel. Lastes først når eleven trykker (youtube-nocookie.com).
  videoer: [
    { youtube: "vJ5p3pZlBi4", avsnitt: "Fra noen millioner til åtte milliarder",
      tittel: "Verdens befolkning gjennom tidene – American Museum of Natural History (engelsk)",
      tekst: "Se hvordan verdens befolkning har vokst. Legg merke til når veksten virkelig tar av.",
      kilde: "American Museum of Natural History via YouTube" }
  ],

  tidslinje: [
    { dato: "ca. 10 000 fvt.", tekst: "Rundt fire millioner mennesker lever på jorda. Jordbruket begynner å spre seg." },
    { dato: "ca. år 1 evt.", tekst: "Jordas befolkning er rundt 200 millioner." },
    { dato: "1300-tallet", tekst: "Svartedauden fører til at folketallet i Europa og Asia synker kraftig." },
    { dato: "1769", tekst: "Den første folketellingen i Norge: 723 618 innbyggere." },
    { dato: "1798", tekst: "Thomas Malthus advarer om at befolkningen vil vokse raskere enn matproduksjonen." },
    { dato: "tidlig 1800-tall", tekst: "Jordas befolkning passerer én milliard." },
    { dato: "1840", tekst: "Ett av sju barn i Norge dør før de fyller ett år." },
    { dato: "ca. 1930", tekst: "Jordas befolkning passerer to milliarder." },
    { dato: "1960-tallet", tekst: "Verdens befolkning vokser med over 2 prosent i året – raskere enn noen gang." },
    { dato: "1974", tekst: "Jordas befolkning passerer fire milliarder." },
    { dato: "ca. 1980", tekst: "Kina innfører ettbarnspolitikken. Den blir opphevet i 2015." },
    { dato: "2007", tekst: "For første gang bor over halvparten av verdens befolkning i byer." },
    { dato: "15.11.2022", tekst: "FN anslår at jordas befolkning passerer åtte milliarder." },
    { dato: "2023", tekst: "India passerer Kina som verdens mest folkerike land. Fruktbarheten i Norge er rekordlav: 1,40 barn per kvinne." },
    { dato: "ca. 2030", tekst: "Ifølge SSB blir det for første gang flere eldre enn barn og unge i Norge." },
    { dato: "2080-tallet", tekst: "FN regner med at verdens befolkning når en topp på litt over 10 milliarder." }
  ],

  personer: [
    { navn: "Thomas Malthus", levde: "1766–1834", rolle: "Britisk prest og økonom", tekst: "I 1798 skrev han at befolkningen ville vokse raskere enn matproduksjonen, og at det ville føre til hungersnød. Han tok feil om at det ikke gikk an å øke matproduksjonen kraftig, men spørsmålet om hvor mange mennesker jorda kan brødfø, diskuteres fortsatt." },
    { navn: "Eilert Sundt", levde: "1817–1875", rolle: "Norsk prest og samfunnsforsker", tekst: "Han reiste rundt i Norge og samlet inn opplysninger om hvordan vanlige folk levde, giftet seg, fikk barn og døde. Han regnes som en pioner innen norsk samfunnsforskning og befolkningsstatistikk, og la merke til at store fødselskull ofte gir nye store kull en generasjon senere." },
    { navn: "Hans Rosling", levde: "1948–2017", rolle: "Svensk lege og statistiker", tekst: "Han var med på å starte Gapminder og ble verdenskjent for foredrag der han viste befolkningstall med levende diagrammer. Han ville vise at verden på mange måter har blitt bedre – at levealderen har økt og at familiene har blitt mindre – og at mange har et utdatert bilde av verden." },
    { navn: "Jeanne Calment", levde: "1875–1997", rolle: "Fransk kvinne med verdensrekord i alder", tekst: "Hun ble 122 år gammel, og er det eldste mennesket med sikre papirer på alderen sin. Hun brukes ofte som eksempel når forskere diskuterer hvor gamle mennesker kan bli." }
  ],

  ord: {
    "demografi": "Læren om befolkningen: hvor mange vi er, hvor gamle vi er, hvor vi bor, og hvordan befolkningen endrer seg.",
    "befolkningsframskriving": "Et anslag over hvordan befolkningen vil utvikle seg i framtiden, basert på antakelser om fødsler, dødsfall og flytting.",
    "befolkningseksplosjon": "Rask befolkningsvekst som skjer når mange fortsatt blir født, men færre dør.",
    "befolkningsvekst": "Økningen i folketallet fra én periode til en annen, målt i antall eller prosent.",
    "befolkningstetthet": "Hvor mange mennesker som bor per kvadratkilometer.",
    "folketelling": "En opptelling av alle innbyggerne i et land på samme tidspunkt.",
    "fødselsoverskudd": "Forskjellen mellom antall fødte og antall døde i et område.",
    "nettoinnvandring": "Forskjellen mellom hvor mange som flytter inn i et land, og hvor mange som flytter ut.",
    "migrasjon": "Når mennesker flytter fra ett sted til et annet for å bo der en lengre periode.",
    "fruktbarhet": "Hvor mange barn kvinner i en befolkning får. Måles ofte som samlet fruktbarhetstall.",
    "samlet fruktbarhetstall": "Hvor mange barn hver kvinne i gjennomsnitt vil få i løpet av livet, hvis fødselsmønsteret holder seg som i dag.",
    "reproduksjonsnivå": "Fruktbarheten som trengs for at befolkningen skal holde seg stabil på lang sikt uten innvandring – rundt 2,1 barn per kvinne.",
    "forventet levealder": "Hvor mange år en nyfødt i gjennomsnitt kan regne med å leve, hvis dødeligheten holder seg som i fødselsåret.",
    "spedbarnsdødelighet": "Hvor mange av 1000 nyfødte som dør før de fyller ett år.",
    "demografisk overgang": "Overgangen fra et samfunn der både fødselstallet og dødstallet er høyt, til et samfunn der begge er lave. Deles ofte i fire stadier.",
    "befolkningspyramide": "Et diagram som viser hvordan befolkningen er fordelt på alder og kjønn.",
    "kohort": "En gruppe mennesker som er født samme år eller i samme periode, for eksempel et årskull.",
    "aldring": "At de eldre aldersgruppene utgjør en stadig større del av befolkningen.",
    "eldrebrøk": "Antallet eldre delt på antallet mennesker i yrkesaktiv alder. Viser omtrent hvor mange eldre hver person i arbeidsfør alder må forsørge.",
    "overbefolkning": "Et eldre begrep for at det bor for mange mennesker i et område i forhold til ressursene.",
    "bæreevne": "Hvor mange mennesker (eller dyr) et område kan brødfø over lang tid uten å bli ødelagt.",
    "befolkningspolitikk": "Politikk som skal påvirke hvor mange som blir født, dør eller flytter inn og ut av et land.",
    "levekår": "De ytre forholdene mennesker lever under, som bolig, helse, arbeid, inntekt og utdanning.",
    "ulikhet": "At goder som penger, helse og muligheter er ujevnt fordelt mellom mennesker eller land.",
    "urbanisering": "Når en stadig større del av befolkningen flytter til og bor i byer og tettsteder.",
    "tettsted": "En samling hus som ligger tett, der det bor minst 200 personer (i Norden).",
    "megaby": "En by med over ti millioner innbyggere.",
    "push-faktor": "Noe som skyver folk bort fra et sted, for eksempel arbeidsløshet eller krig.",
    "pull-faktor": "Noe som trekker folk til et sted, for eksempel jobber, utdanning eller trygghet.",
    "slum": "Uformelle og fattige bydeler med enkle boliger, dårlig sanitær og få offentlige tjenester."
  },

  sammendrag: [
    "Demografi er læren om befolkningen. Folketallet endres av fødte, døde, innvandrere og utvandrere.",
    "Jordas befolkning har vokst fra noen millioner for 12 000 år siden til over åtte milliarder i dag. Veksten skyldes særlig at færre dør.",
    "Veksten går nå saktere. FN regner med en topp på litt over 10 milliarder på 2080-tallet. Afrika vokser raskest, Asia har flest innbyggere.",
    "Samlet fruktbarhetstall viser hvor mange barn hver kvinne får. Rundt 2,1 trengs for at befolkningen skal holde seg stabil. I Norge er tallet rundt 1,5.",
    "Levealderen i Norge har økt fra rundt 45 år på 1820-tallet til over 80 år i dag, mest fordi langt færre spedbarn dør.",
    "Den demografiske overgangen går fra høye til lave fødsels- og dødsrater i fire stadier. Befolkningen vokser raskest i stadium 2.",
    "Befolkningspyramider viser alder og kjønn. Nesten alle land får flere eldre (aldring). I Norge kalles det eldrebølgen.",
    "Malthus fryktet overbefolkning. I dag diskuteres bæreevne, forbruk og bærekraft. Befolkningspolitikk kan både bremse og øke fødselstallet.",
    "Over halvparten av verdens befolkning bor i byer. Push- og pull-faktorer forklarer flyttingen. Rask byvekst kan gi slum og forurensning.",
    "I Norge bor over 80 prosent i tettsteder, folketallet vokser i byene, mens mange distriktskommuner krymper."
  ],

  oppgaver: {
    1: {
      finn: [
        "Hva betyr ordet demografi, og hvilket språk kommer det fra?",
        "Hvilke fire ting avgjør om folketallet i et land vokser eller minker?",
        "Hvor mange mennesker bor det på jorda i dag, og hvilken verdensdel har flest?",
        "Hva er en befolkningspyramide?",
        "Hva betyr urbanisering?"
      ],
      forsta: [
        "Forklar hvorfor befolkningen begynte å vokse raskt etter 1800.",
        "Forklar hva fruktbarhet betyr, og hvorfor 2,1 er et viktig tall.",
        "Forklar med egne ord hva forventet levealder er.",
        "Regn ut: I en kommune ble det født 50 barn, 40 døde, 120 flyttet inn og 100 flyttet ut. Hvor mye vokste kommunen?"
      ],
      diskuter: [
        { tekst: "Hva er det beste og det verste med å bo der dere bor? Snakk sammen.", partner: true },
        { tekst: "Spør hjemme hvor mange søsken foreldrene og besteforeldrene deres hadde. Sammenlign med hverandre. Ser dere et mønster?", partner: true }
      ]
    },
    2: {
      finn: [
        "Finn tre grunner til at levealderen i Norge har økt så mye de siste 200 årene.",
        "Finn tre push-faktorer og tre pull-faktorer som får folk til å flytte til byene.",
        "Finn ut hva som kjennetegner hvert av de fire stadiene i den demografiske overgangen.",
        "Finn tre problemer som kan oppstå når byer vokser raskt."
      ],
      forsta: [
        "Forklar hvordan befolkningspyramiden til et land med mange barn er forskjellig fra et land med mange eldre.",
        "Bruk 70-regelen: Hvor lang tid tar det før befolkningen dobles hvis den vokser med 1 prosent i året? Og med 3,5 prosent?",
        "Forklar hvorfor spedbarnsdødeligheten er et godt mål på levekårene i et land.",
        "Forklar hvorfor eldrebølgen er en utfordring for Norge – og hvilke muligheter den gir."
      ],
      diskuter: [
        { tekst: "Bør staten bruke penger på å få folk til å bo i distriktene? Finn argumenter for og mot.", partner: true },
        { tekst: "Er det greit at en stat bestemmer hvor mange barn folk kan få? Diskuter med utgangspunkt i Kinas ettbarnspolitikk.", partner: true }
      ]
    },
    3: {
      finn: [
        "Bruk minst tre avsnitt til å forklare sammenhengen mellom den demografiske overgangen, industrialisering og urbanisering.",
        "Velg ett land i Afrika og ett land i Europa. Finn befolkningspyramidene deres (for eksempel på populationpyramid.net) og beskriv forskjellene."
      ],
      forsta: [
        "Sammenlign urbaniseringen i Norge med urbaniseringen i et land i Afrika eller Asia. Hva er likt, og hva er ulikt?",
        "Forklar hvorfor befolkningen i et land kan fortsette å vokse i mange år selv om kvinner får færre enn 2,1 barn (demografisk treghet).",
        "Forklar forskjellen på en formell og en materiell forklaring på en demografisk endring. Gi ett eksempel på hver."
      ],
      diskuter: [
        "«Det er ikke for mange mennesker i verden, men ressursene er urettferdig fordelt.» Drøft påstanden.",
        "«Lav fruktbarhet er et større problem for Norge enn høy befolkningsvekst er for verden.» Drøft påstanden.",
        "Eksamensøving: Lag en god problemstilling om befolkning eller urbanisering. Skriv tre punkter du ville tatt med."
      ]
    }
  },

  kobletTil: ["sf9-migrasjon-flyktninger", "sf9-utvandringen", "sf9-fattigdom-ulikhet", "sf8-industrielle-revolusjonen", "sf9-naeringsveier", "sf8-kart-og-kartlesing"],

  kilder: [
    { tittel: "Store norske leksikon: befolkning", url: "https://snl.no/befolkning" },
    { tittel: "Store norske leksikon: verdens befolkning", url: "https://snl.no/verdens_befolkning" },
    { tittel: "Store norske leksikon: samlet fruktbarhetstall", url: "https://snl.no/samlet_fruktbarhetstall" },
    { tittel: "Store norske leksikon: aldring – demografi", url: "https://snl.no/aldring_-_demografi" },
    { tittel: "Store medisinske leksikon: levealder", url: "https://sml.snl.no/levealder" },
    { tittel: "Store norske leksikon: urbanisering", url: "https://snl.no/urbanisering" },
    { tittel: "SSB: befolkning", url: "https://www.ssb.no/befolkning" },
    { tittel: "Gapminder", url: "https://www.gapminder.org/" },
    { tittel: "NDLA: søk på «urbanisering»", url: "https://ndla.no/search?query=urbanisering" }
  ],

  kontroller: [
    "Milepæler (SNL-tabell): 1 mrd ca. 1825 (FN: 1804), 2 mrd 1930 (FN: 1927), 3 mrd 1960, 4 mrd 1974, 5 mrd 1987, 6 mrd 1999, 7 mrd 2011, 8 mrd 15.11.2022.",
    "Ca. 4 mill. for 12 000 år siden; ca. 200 mill. år 1; 275–345 mill. år 1000 (SNL).",
    "Vekst: ca. 70 mill./år; over 90 mill./år sent 1980-tall; over 2 % sent 1960-tall; under 1 % fra 2020 (SNL, WPP 2024).",
    "Topp ca. 10,3–10,4 mrd midt på 2080-tallet (WPP 2024).",
    "Fordeling 2025: Asia 59 %, Afrika 18 %, Amerika 13 %, Europa 9 %, Oseania under 1 %. Afrika 1,5 mrd (2025) → 3 mrd (2065).",
    "SFT Norge: 1,98 (2009), 1,40 (2023), 1,44 (2024), 1,48 (2025). Verden 2,24 (2025). Kina 1,02, India 1,94 (2025). Finnmark 3,4 / Oslo 2,0 (1968).",
    "Levealder Norge: 45/48 (1820-årene), 60/63 (1920-årene), 81,6/84,8 (2024). Spedbarnsdødelighet 140 (1840), under 2 i dag.",
    "Japan/Australia ca. 85 år; Nigeria/Tsjad ca. 53 år (2021). Jeanne Calment 122 år.",
    "Norge: 723 618 (1769); 5,63 mill. (1.1.2026); vekst hvert år siden 1883; nettoinnvandring 2/3 av veksten 2007–2014.",
    "Aldring: ca. 2030 flere eldre enn barn og unge (SSB).",
    "Urbanisering: ca. 30 % 1950, over 50 % 2007, ca. 68 % 2050 (FN). Norge ca. 10 % i 1835, over 80 % i dag.",
    "Kinas ettbarnspolitikk ca. 1980–2015. Malthus 1798.",
    "Bangladesh ca. 1 300/km²; Norge ca. 15/km².",
    "Sjekk at kildelenkene fungerer."
  ]
};
