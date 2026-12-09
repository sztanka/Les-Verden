/* Tema: FNs bærekraftsmål (samfunnsfag – geografi, 9. trinn)
   Formatering: se forklaringen øverst i sf8-industrielle-revolusjonen.js
   Utvidet desember 2026 til et mellomstort tema i fem deler, med tekst på tre nivåer
   (lett / vanlig / utfordring). Faktagrunnlag: Store norske leksikon (bærekraft,
   bærekraftig utvikling, planetens tålegrenser, FNs tusenårsmål, utviklingssamarbeid –
   fri gjenbruk; FNs bærekraftsmål – begrenset gjenbruk, bare brukt som faktagrunnlag),
   FNs bærekraftsrapport 2026 (The Sustainable Development Goals Report 2026),
   SDSNs Sustainable Development Report 2026 og Norges rapport til FN (VNR 2026).
   All tekst er skrevet med egne ord. */

window.LV = window.LV || {};
window.LV.tema = {
  id: "sf9-baerekraftsmaal",
  fag: "samfunnsfag",
  trinn: 9,
  sprak: "nb",
  tittel: "FNs bærekraftsmål",

  ingress: "Ingen fattigdom. Ingen sult. God helse og god utdanning for alle. Ren energi, likestilling og et hav fullt av liv. I 2015 ble alle verdens land enige om 17 mål som skal gjøre verden bedre innen 2030. Nå er det bare noen få år igjen. Hva betyr egentlig bærekraft? Hvor kom målene fra? Hvorfor er det så vanskelig å nå dem – og hva skjer etter 2030?",

  maal: [
    "forklare hva bærekraftig utvikling er, de tre dimensjonene ved bærekraft og hva planetens tålegrenser er",
    "beskrive veien fra de første miljøkonferansene via tusenårsmålene til bærekraftsmålene",
    "gi eksempler på hvordan bærekraftsmålene henger sammen, og på målkonflikter",
    "beskrive hvordan det går med målene i verden og i Norge, og hvilken rolle bistand spiller",
    "drøfte hvordan stater, bedrifter og enkeltpersoner kan bidra"
  ],

  startsporsmal: "Hvis du kunne bestemme ett mål som hele verden skulle jobbe for de neste ti årene, hva ville det vært?",

  avsnitt: [

    // =========================================================
    // DEL 1: HVA ER BÆREKRAFT?
    // =========================================================
    {
      del: "Hva er bærekraft?",
      tittel: "Hva er bærekraftig utvikling?",
      lett: [
        "**Bærekraftig utvikling** betyr at vi skal leve godt i dag, uten å ødelegge for dem som kommer etter oss.",
        "Et eksempel: Hvis vi fisker så mye at all fisken blir borte, kan ikke barnebarna våre fiske.",
        "Da er det bedre å fiske litt mindre i dag.",
        "Ordet ble kjent i 1987. Da la en FN-kommisjon ledet av **Gro Harlem Brundtland** fram en rapport.",
        "Rapporten het **«Vår felles framtid»**."
      ],
      tekst: [
        "I 1987 la FNs verdenskommisjon for miljø og utvikling fram rapporten «Vår felles framtid». Kommisjonen ble ledet av den norske statsministeren **Gro Harlem Brundtland**, og kalles derfor ofte Brundtland-kommisjonen. Rapporten gjorde begrepet [[bærekraftig utvikling]] kjent over hele verden.",
        "Bærekraftig utvikling betyr en utvikling som dekker behovene til menneskene som lever i dag, uten å ødelegge mulighetene for at de som kommer etter oss, skal få dekket sine behov. Et enkelt eksempel er fiske. Fisker vi så mye at bestanden forsvinner, kan ingen fiske i framtiden. Bærekraftig fiske betyr å ta litt mindre i dag, slik at det også finnes fisk i morgen.",
        "Rapporten koblet sammen to store problemer som før ofte var blitt behandlet hver for seg: miljøproblemer som angår hele verden, og fattigdom og nød, som var særlig alvorlig i utviklingslandene. Begge måtte løses – og de måtte ses i et langt tidsperspektiv."
      ],
      utfordring: [
        "Ordet «bærekraft» ble brukt på norsk lenge før 1987, men med en annen betydning: Man snakket for eksempel om isens bærekraft – om isen var sterk nok til å gå på. Hva har de to betydningene til felles?",
        "Siden 1987 har ordet bærekraft blitt brukt i alt fra politiske taler til reklame for klær og flyreiser. Forskere mener at ordet har blitt «utvannet». Hva tror du de mener med det? Finn et eksempel."
      ],
      stoppOgTenk: "Tenk på noe du gjør hver dag. Kunne alle mennesker i verden gjort det samme i hundre år uten at det ble et problem?"
    },
    {
      del: "Hva er bærekraft?",
      tittel: "Tre dimensjoner",
      lett: [
        "Bærekraft handler om mer enn miljø. Man snakker om **tre dimensjoner**:",
        "**Miljø:** Vi tar vare på naturen og klimaet.",
        "**Økonomi:** Folk har arbeid og inntekt.",
        "**Det sosiale:** Samfunnet er rettferdig, og alle får helsehjelp og utdanning.",
        "Alle tre må være med for at noe skal være bærekraftig."
      ],
      tekst: [
        "Bærekraft handler om mer enn miljø. Man snakker gjerne om tre dimensjoner. [[Miljømessig bærekraft]] betyr at vi tar vare på naturen, klimaet og artsmangfoldet. [[Økonomisk bærekraft]] betyr at samfunnet har en økonomi som gir folk arbeid og inntekt, uten at vi bruker opp ressursene. [[Sosial bærekraft]] betyr at samfunnet er rettferdig, at folk har like muligheter, og at alle får grunnleggende rettigheter som helse og utdanning.",
        "De tre dimensjonene henger sammen. En fabrikk som gir mange arbeidsplasser (økonomi), men forurenser elva som landsbyen får drikkevann fra (miljø), og betaler arbeiderne så lite at de ikke kan leve av lønna (sosialt), er ikke bærekraftig. Et bærekraftig eksempel kan være at arbeidsledige får jobb i en bedrift som lager lite forurensning. Da får folk dekket behovene sine i dag, uten at det ødelegger for framtiden. Ofte må vi gjøre [[avveininger|avveining]] mellom hensyn som står mot hverandre."
      ],
      utfordring: [
        "Velg en virksomhet i nærmiljøet ditt – for eksempel en butikk, et oppdrettsanlegg eller en hyttefelt-utbygging. Vurder den etter alle tre dimensjonene. Er den bærekraftig?"
      ],
      stoppOgTenk: "Kan du komme på et eksempel der økonomi og miljø står mot hverandre i Norge?"
    },
    {
      del: "Hva er bærekraft?",
      tittel: "Planetens tålegrenser",
      lett: [
        "Forskere har funnet **ni grenser** for hvor mye naturen tåler.",
        "To av de viktigste er **klimaet** og **artsmangfoldet**.",
        "Hvis vi går over grensene, blir det vanskeligere for mennesker å leve trygt på jorda.",
        "Forskerne mener at vi allerede har gått over **seks** av grensene.",
        "Derfor snakker mange om både en **klimakrise** og en **naturkrise**."
      ],
      tekst: [
        "I 2009 la en gruppe forskere ledet av svenske **Johan Rockström** fram ideen om [[planetens tålegrenser]]. De mente at det finnes grenser for hvor mye jorda tåler, og at mennesker kan leve trygt så lenge vi holder oss innenfor dem. Forskerne har funnet ni slike grenser. De handler blant annet om klimaendringer, tap av naturmangfold, nedbygging av natur, bruk av ferskvann, kjemisk forurensning, [[havforsuring]] og ozonlaget.",
        "I 2015 var fire av grensene passert. I 2022 kom to til: bruk av ferskvann og kjemisk forurensning. Klimaendringer og tap av naturmangfold regnes som de viktigste, fordi de påvirker alle de andre. Når begge disse er passert, sier mange forskere at vi er inne i både en klimakrise og en [[naturkrise]].",
        "Den britiske økonomen **Kate Raworth** har laget [[smultringmodellen]]. Ytterkanten av smultringen er planetens tålegrenser. Innerkanten viser det alle mennesker trenger for å leve trygge og gode liv: mat, vann, helse, utdanning, fred og like rettigheter. Målet er å leve «inne i smultringen» – slik at ingen mangler det de trenger, uten at vi går over naturens grenser."
      ],
      utfordring: [
        "Noen forskere har satt bærekraftsmålene opp i tre lag, som en bryllupskake: nederst målene om natur, klima, hav og vann, i midten målene om samfunnet, og øverst målene om økonomi. Hva tror du er poenget med en slik rekkefølge? Er du enig?",
        "Hvem bør bestemme hvor grensene går – forskere eller politikere? Hva er forskjellen på å si «grensen er passert» og «vi må gjøre noe»?"
      ],
      stoppOgTenk: "Hvorfor tror du smultringmodellen har både en indre og en ytre kant?"
    },

    // =========================================================
    // DEL 2: VEIEN TIL BÆREKRAFTSMÅLENE
    // =========================================================
    {
      del: "Veien til bærekraftsmålene",
      tittel: "Fra Stockholm til Rio",
      lett: [
        "I **1972** holdt FN sin første store **miljøkonferanse** i Stockholm.",
        "Der ble FNs **miljøprogram** opprettet.",
        "I **1987** kom Brundtland-rapporten.",
        "I **1992** møttes verdens ledere i **Rio de Janeiro** i Brasil.",
        "Der vedtok de en plan for miljø og utvikling som het **Agenda 21**."
      ],
      tekst: [
        "Arbeidet med bærekraft i FN startet med miljøet. I 1972 holdt FN sin første store miljøkonferanse i Stockholm. Etter konferansen ble FNs miljøprogram (UNEP) opprettet. I 1983 satte FNs generalsekretær ned verdenskommisjonen som Gro Harlem Brundtland ledet, og i 1987 kom rapporten «Vår felles framtid».",
        "Rapporten la grunnlaget for [[Rio-konferansen]] i Rio de Janeiro i 1992. Der ble landene enige om [[Agenda 21]], en handlingsplan for miljø og utvikling i det 21. århundre. FN opprettet også en egen kommisjon for bærekraftig utvikling. Klimakonvensjonen og konvensjonen om biologisk mangfold ble lagt fram for underskrift samme år.",
        "Ti år senere, i 2002, møttes landene i Johannesburg i Sør-Afrika, og i 2012 igjen i Rio, på konferansen Rio+20. Begge gangene var målet å finne ut hvordan løftene fra 1992 skulle bli til handling. Sluttdokumentene ble ofte lite konkrete – men på Rio+20 ble landene enige om å lage nye, felles mål for bærekraftig utvikling."
      ],
      utfordring: [
        "Mange store FN-konferanser ender med fine erklæringer, men lite konkret handling. Hvorfor tror du det er slik? Tenk på at alle land må være enige, og at FN ikke kan tvinge land til noe."
      ]
    },
    {
      del: "Veien til bærekraftsmålene",
      tittel: "Tusenårsmålene 2000–2015",
      lett: [
        "I år **2000** vedtok FN **åtte tusenårsmål**.",
        "De skulle nås innen **2015**.",
        "Målene handlet mest om **fattigdom**, **skole** og **helse** i fattige land.",
        "Mye gikk bedre. Andelen ekstremt fattige ble mer enn halvert.",
        "Men ikke alle målene ble nådd, særlig ikke i Afrika sør for Sahara."
      ],
      tekst: [
        "I september 2000 samlet FN statsledere fra hele verden til et toppmøte i New York. Der vedtok de åtte [[tusenårsmålene]] med frist i 2015. Generalsekretær **Kofi Annan** hadde jobbet for at FN skulle sette menneskene i sentrum. Det var første gang alle verdens land var blitt enige om en felles plan mot fattigdom.",
        "Målene handlet om å utrydde ekstrem fattigdom og sult, gi alle barn grunnskole, fremme likestilling, redusere barnedødeligheten, bedre helsen til gravide og fødende, bekjempe hiv/aids og malaria, sikre en bærekraftig utvikling og bygge et globalt samarbeid.",
        "Resultatene var gode på mange områder. Andelen ekstremt fattige falt fra rundt 47 prosent i 1990 til rundt 14 prosent i 2015, mye takket være veksten i Kina. Andelen barn i grunnskolen økte fra 83 til 91 prosent, og barnedødeligheten ble mer enn halvert. Andelen som hadde rent drikkevann, steg fra 76 til 91 prosent. Men framgangen var ujevn. I Afrika sør for Sahara levde fortsatt rundt fire av ti i ekstrem fattigdom i 2015, og mange jenter gikk fortsatt ikke på skole."
      ],
      utfordring: [
        "Tusenårsmålene gjaldt bare utviklingslandene. Rike land som Norge skulle bare hjelpe gjennom bistand. Hvilke problemer kan det gi når én gruppe land setter mål for en annen gruppe land?",
        "Kritikere sa at tusenårsmålene tok tak i symptomene på fattigdom, ikke årsakene. Hva kan være forskjellen på et symptom og en årsak når det gjelder fattigdom? Gi et eksempel."
      ],
      stoppOgTenk: "Hvilket av de åtte tusenårsmålene tror du er viktigst? Hvorfor?"
    },
    {
      del: "Veien til bærekraftsmålene",
      tittel: "17 mål for hele verden",
      lett: [
        "I **2015** vedtok alle FNs **193** land **17 bærekraftsmål**.",
        "Målene skal nås innen **2030**.",
        "Det nye er at målene gjelder **alle land** – også rike land som Norge.",
        "Et viktig prinsipp er at **ingen skal utelates**.",
        "Nesten **ti millioner** mennesker sa sin mening før målene ble vedtatt."
      ],
      tekst: [
        "25. september 2015 vedtok alle FNs 193 medlemsland **Agenda 2030** med 17 [[bærekraftsmål]] og 169 delmål. Målene skal nås innen 2030. Før vedtaket hadde politikere, bedrifter, forskere og organisasjoner kommet med innspill, og nesten ti millioner mennesker svarte på en stor spørreundersøkelse.",
        "Målene dekker alt fra fattigdom (mål 1), sult (mål 2), helse (mål 3), utdanning (mål 4) og likestilling (mål 5) til rent vann (mål 6), ren energi (mål 7), anstendig arbeid (mål 8), mindre ulikhet (mål 10), ansvarlig forbruk (mål 12), klima (mål 13), livet i havet (mål 14) og livet på land (mål 15). Mål 16 handler om fred og rettferdighet, og mål 17 om samarbeid for å nå målene.",
        "Det er tre viktige forskjeller fra tusenårsmålene. Bærekraftsmålene gjelder for **alle** land. De ser fattigdom, miljø og økonomi i sammenheng. Og de bygger på prinsippet om at [[ingen skal utelates]] – det skal særlig tas hensyn til grupper som ofte blir glemt, som jenter og kvinner, mennesker med funksjonsnedsettelse, flyktninger, minoriteter og urfolk. Samme år ble også Parisavtalen om klima vedtatt."
      ],
      utfordring: [
        "Målene ble til gjennom forhandlinger mellom 193 land. Noen av dem er derfor helt konkrete, mens andre er ganske vage. Finn ett mål som virker konkret og målbart, og ett som virker vagt. Hvorfor tror du det ble slik?"
      ],
      stoppOgTenk: "Hvorfor tror du det var viktig at bærekraftsmålene skulle gjelde for alle land, også de rike?"
    },

    // =========================================================
    // DEL 3: ALT HENGER SAMMEN
    // =========================================================
    {
      del: "Alt henger sammen",
      tittel: "Målene påvirker hverandre",
      lett: [
        "Bærekraftsmålene **henger sammen**.",
        "Når jenter går på skole (mål 4), får de bedre jobber (mål 8) og bedre helse (mål 3).",
        "Når klimaet blir varmere (mål 13), kan det bli tørke og sult (mål 2).",
        "Derfor må man jobbe med mange mål samtidig."
      ],
      tekst: [
        "Bærekraftsmålene påvirker hverandre. Når jenter får gå på skole (mål 4), får de ofte bedre jobber (mål 8), færre barn og bedre helse (mål 3), og familien får mindre fattigdom (mål 1). Når klimaet blir varmere (mål 13), kan tørke føre til sult (mål 2) og konflikter (mål 16). Rent vann (mål 6) gir bedre helse, og bedre helse gjør at barn kan gå på skole.",
        "Dette er en av hovedtankene bak målene: Fattigdom, ulikhet, helse, utdanning, økonomi, klima og natur må ses i sammenheng. Et tiltak som hjelper på ett område, kan gi gevinster på flere andre."
      ],
      utfordring: [
        "Lag et tankekart med ett bærekraftsmål i midten. Tegn piler til minst fire andre mål det påvirker, og skriv på hver pil hvordan."
      ],
      stoppOgTenk: "Velg ett bærekraftsmål. Hvilke andre mål tror du det henger sammen med?"
    },
    {
      del: "Alt henger sammen",
      tittel: "Målkonflikter og grønn vekst",
      lett: [
        "Noen ganger **kolliderer** målene.",
        "Økonomisk vekst (mål 8) har ofte gitt mer utslipp (mål 13).",
        "Mer jordbruk (mål 2) kan føre til at regnskog blir hogd (mål 15).",
        "Mange politikere tror på **grønn vekst**: at vi kan bli rikere uten å skade miljøet.",
        "Noen forskere tviler på at det er mulig."
      ],
      tekst: [
        "Noen ganger kommer målene i konflikt med hverandre. Det kalles [[målkonflikter|målkonflikt]]. Økonomisk vekst (mål 8) har historisk ført til mer utslipp (mål 13). Mer jordbruk for å gi mat til alle (mål 2) kan føre til at regnskog blir hogd (mål 15). Vindkraft gir ren energi (mål 7), men kan ødelegge natur og beiteland for reindrift (mål 15).",
        "De fleste politiske vedtak om bærekraft bygger på at det er mulig å ha økonomisk vekst og samtidig nå miljømålene. Dette kalles [[grønn vekst]]. Et av delmålene under mål 8 handler nettopp om å «koble» vekst fra miljøødeleggelse – å bli rikere uten å skade naturen mer.",
        "Noen forskere er skeptiske. De mener at mer produksjon og forbruk alltid vil gi mer press på naturen, uansett hvor grønn teknologien blir. Samtidig trengs det mye vekst i fattige land for å utrydde fattigdom. Spørsmålet om hvor mye – og hvor – verden kan vokse, er et av de store stridsspørsmålene om bærekraft."
      ],
      utfordring: [
        "Å si at økonomisk vekst ikke er bærekraftig, er en ganske radikal kritikk av samfunnet vårt. Hvorfor tror du det er slik? Hva ville det betydd for Norge hvis vi sluttet å satse på vekst?",
        "Mange mener at rike land bør redusere forbruket sitt, slik at fattige land får plass til å vokse. Er det rettferdig? Er det realistisk?"
      ],
      stoppOgTenk: "Finn et eksempel fra Norge der to bærekraftsmål kan komme i konflikt med hverandre."
    },
    {
      del: "Alt henger sammen",
      tittel: "Hvem bestemmer hva som er bærekraftig?",
      lett: [
        "Mange ting kalles **bærekraftig** i dag, også i reklame.",
        "Noen bedrifter later som de er mer miljøvennlige enn de er. Det kalles **grønnvasking**.",
        "Hva som er bærekraftig, handler også om hva vi mener er **rettferdig**.",
        "Derfor er folk ofte uenige om det."
      ],
      tekst: [
        "Diskusjoner om bærekraft handler ofte om tall og forskning. Men selve grunnlaget er spørsmål om rett og galt: Hvor mye skal vi ta hensyn til dem som lever i andre land, eller som ikke er født ennå? Har naturen verdi i seg selv, eller bare fordi den er nyttig for oss? Bærekraft er derfor et [[normativt]] begrep – det sier noe om hvordan samfunnet **bør** være. Det er grunnen til at det ofte er politisk strid om hva som er bærekraftig.",
        "Ordet bærekraft brukes også i reklame for alt fra klær til flyreiser. Når en bedrift får seg selv eller produktene sine til å virke mer miljøvennlige enn de er, kalles det [[grønnvasking]]. EU har laget regler som skal gjøre det lettere å skille ekte bærekraftige investeringer fra grønnvasking. Reglene gjelder også i Norge gjennom EØS-avtalen."
      ],
      utfordring: [
        "Finn en reklame eller et produkt som kaller seg «bærekraftig», «grønt» eller «klimavennlig». Hva betyr ordet her? Finnes det bevis for påstanden? Vurder om dette kan være grønnvasking."
      ],
      stoppOgTenk: "Har naturen verdi i seg selv, eller bare fordi den er nyttig for mennesker? Hva mener du?"
    },

    // =========================================================
    // DEL 4: HVORDAN GÅR DET?
    // =========================================================
    {
      del: "Hvordan går det?",
      tittel: "Verden er ikke i rute",
      lett: [
        "I **2026** kom FN med en ny rapport om bærekraftsmålene.",
        "Bare omtrent **1 av 7** delmål er i rute.",
        "Omtrent **1 av 7** går faktisk **feil vei**.",
        "Ingen av målene om **likestilling** er i rute.",
        "Men noe går bedre: Flere har fått strøm, internett og helsehjelp."
      ],
      tekst: [
        "FN følger med på hvordan det går, og lager en rapport hvert år. Rapporten fra 2026 så på 139 delmål der det finnes gode nok tall. Bare 15 prosent av dem var i rute, og 21 prosent gikk framover i moderat tempo. Nesten halvparten gikk for sakte eller sto stille, og 15 prosent gikk feil vei – det var verre enn i 2015.",
        "Rundt én av ti mennesker lever fortsatt i ekstrem fattigdom. Rundt 2,3 milliarder mennesker har ikke sikker tilgang på nok mat. Ingen av delmålene om likestilling er i rute, og antallet mennesker som rammes av klimarelaterte katastrofer, har mer enn doblet seg siden 2015. FN peker på koronapandemien, kriger, høy gjeld, klimaendringer og mindre bistand som noen av årsakene.",
        "Men det finnes også fremskritt. Flere enn noen gang har strøm og internett, barnedødeligheten fortsetter å synke, flere fødsler skjer med hjelp av helsepersonell, og fornybar energi som sol og vind vokser raskere enn mange trodde. En uavhengig rapport fra 2026 viste også at nesten alle land fortsatt støtter målene – bare USA og Argentina stemte jevnlig mot FN-vedtak om Agenda 2030."
      ],
      utfordring: [
        "FN kan bare vurdere 139 av 169 delmål, fordi det mangler gode tall for resten. Hvorfor er det et problem? Hvorfor tror du det mangler tall – og hvorfor blir det verre når bistanden kuttes?",
        "Er det et nederlag at målene ikke blir nådd? Eller kan det være nyttig å ha mål selv om man ikke når dem helt? Bruk tusenårsmålene som eksempel."
      ],
      stoppOgTenk: "Hvorfor tror du det er så vanskelig å nå målene om likestilling?"
    },
    {
      del: "Hvordan går det?",
      tittel: "Norge og bærekraftsmålene",
      lett: [
        "Norge gjør det **godt** på mange mål, for eksempel helse, utdanning og fred.",
        "I en stor rangering fra 2026 kom Norge på **fjerdeplass** i verden.",
        "Men Norge har et svært høyt **forbruk**.",
        "Hvis alle i verden levde som nordmenn, ville vi trengt rundt **tre jordkloder**.",
        "Norge sliter også med **utslipp**, **natur** og **frafall** i videregående skole."
      ],
      tekst: [
        "Norge scorer godt på mange av målene, for eksempel helse, utdanning, lav fattigdom og fred. I den uavhengige rangeringen Sustainable Development Report fra 2026 kom Norge på fjerdeplass i verden, etter Finland, Sverige og Danmark. Norge var også med på å lede arbeidet med å lage målene, og daværende statsminister Erna Solberg var fra 2016 en av lederne for FNs pådrivergruppe for bærekraftsmålene.",
        "På andre mål har Norge store utfordringer. Nordmenn har et svært høyt [[forbruk]], og vi produserer mye avfall. Et [[økologisk fotavtrykk]] viser hvor mye natur som trengs for å dekke forbruket vårt. Hvis alle i verden levde som nordmenn, ville vi trengt rundt tre jordkloder. Norge har også problemer med klimagassutslipp, tap av natur, søppel i havet og frafall i videregående skole.",
        "Mye av det vi kjøper, er produsert i andre land. Når vi importerer varer, flytter vi en del av miljøproblemene dit varene lages. Dette kalles [[smitteeffekter|smitteeffekt]] (på engelsk «spillover»), og her kommer Norge dårlig ut. Norge produserer også olje og gass som fører til store utslipp når de brennes i andre land. I 2020 kritiserte Riksrevisjonen regjeringen for å ha dårlig oversikt og plan for arbeidet med målene. I 2026 vedtok Stortinget en ny melding om hvordan Norge skal følge opp."
      ],
      utfordring: [
        "Norge kommer godt ut når man måler hvordan folk har det i Norge, men dårlig når man måler hvordan forbruket vårt påvirker andre land. Hvilket mål synes du er mest rettferdig å bruke når man rangerer land? Begrunn svaret."
      ],
      stoppOgTenk: "Hvorfor tror du Norge kan gjøre det godt og dårlig på bærekraft samtidig?"
    },
    {
      del: "Hvordan går det?",
      tittel: "Bistand og utviklingssamarbeid",
      lett: [
        "**Bistand** er hjelp fra rike land til fattigere land.",
        "Man skiller mellom **nødhjelp** etter en katastrofe og **langsiktig** hjelp.",
        "Før het det «u-hjelp». I dag sier man ofte **utviklingssamarbeid**.",
        "Norge gir mye bistand i forhold til hvor stort landet er.",
        "Noen kritiserer bistand og mener at giverlandene har for mye makt."
      ],
      tekst: [
        "[[Utviklingssamarbeid]] er et samlebegrep for arbeid som skal gi bedre sosiale og økonomiske forhold i utviklingsland. Den viktigste delen er [[bistand]], enten direkte til et land eller gjennom FN, Verdensbanken og frivillige organisasjoner. Man skiller mellom langsiktig utviklingsbistand og [[humanitær bistand]], som skal hjelpe mennesker i nød etter krig eller katastrofer. Før het det «u-hjelp», men i dag brukes ordet utviklingssamarbeid for å vise at idealet er samarbeid, ikke enveis hjelp.",
        "Bistanden har endret seg mye. På 1950- og 60-tallet ble det bygd fabrikker, kraftverk og veier. På 70-tallet ble det mer vekt på å nå de fattigste direkte. På 80-tallet hadde mange fattige land stor gjeld, og giverne stilte krav om økonomiske reformer. På 90-tallet kom demokrati, menneskerettigheter og miljø i fokus. Fra 2000 styrte tusenårsmålene, og fra 2015 bærekraftsmålene. FN har lenge hatt et mål om at rike land skal gi 0,7 prosent av inntekten sin i bistand. Norge er et av få land som har nådd målet.",
        "Bistand er omstridt. Kritikere mener at giverlandene ofte har for mye makt, og at bistand noen ganger brukes til å fremme giverlandenes egne interesser, som eksport eller å hindre migrasjon. Etter år 2000 har nye givere som Kina blitt viktige. De er ofte populære hos mottakerne fordi de blander seg mindre inn, men vestlige land kritiserer dem for å ta for lite hensyn til miljø og menneskerettigheter. I 2025 falt bistanden fra de rike landene med nesten en firedel – det største fallet som noen gang er målt. Tre firedeler av nedgangen skyldtes at USA mer enn halverte bistanden sin."
      ],
      utfordring: [
        "Bistand kan bygge skoler og redde liv. Men kan den også gjøre et land avhengig av andre? Diskuter hvordan bistand bør gis for at mottakerlandet selv skal bli sterkere.",
        "Under den kalde krigen brukte både vestlige land og Sovjetunionen bistand for å vinne venner. Er det galt å gi bistand av egeninteresse, hvis pengene likevel hjelper?"
      ],
      stoppOgTenk: "Hvorfor tror du det er bedre å si «utviklingssamarbeid» enn «u-hjelp»?"
    },

    // =========================================================
    // DEL 5: HVA KAN GJØRES?
    // =========================================================
    {
      del: "Hva kan gjøres?",
      tittel: "Bedrifter og bærekraft",
      lett: [
        "Bedrifter skal tjene penger. Men i dag forventer mange at de også tar vare på **miljøet** og **menneskene** som jobber der.",
        "Dette kalles den **tredelte bunnlinjen**: penger, mennesker og miljø.",
        "Store bedrifter må nå **rapportere** om hvor bærekraftige de er.",
        "Det skal gjøre det vanskeligere å drive med grønnvasking."
      ],
      tekst: [
        "Bærekraftsmålene gjelder ikke bare for stater. Bedrifter møter også krav og forventninger om å bidra. Noen krav kommer gjennom nye lover, andre fra kunder, ansatte og investorer. En kjent tankegang er [[den tredelte bunnlinjen]]: Ved siden av den økonomiske bunnlinjen – overskudd eller underskudd – må en bedrift også se på hvordan den påvirker mennesker og miljø.",
        "EU har laget et eget system for å avgjøre hvilke investeringer som kan kalles miljømessig bærekraftige, og store selskaper må rapportere om dette. Formålet er å få mer penger til virksomheter som faktisk er bærekraftige, og å hindre grønnvasking. Siden reglene er tatt inn i EØS-avtalen, gjelder de også i Norge. I Norge finnes det dessuten en egen lov som krever at større bedrifter undersøker om det brytes menneskerettigheter hos leverandørene deres."
      ],
      utfordring: [
        "Hvem har størst makt til å gjøre en bedrift mer bærekraftig: kundene, de ansatte, eierne eller politikerne? Begrunn svaret med eksempler."
      ],
      stoppOgTenk: "Ville du betalt mer for en vare hvis du visste at den var laget på en bærekraftig måte?"
    },
    {
      del: "Hva kan gjøres?",
      tittel: "Hva kan du gjøre?",
      lett: [
        "Mange små valg betyr noe.",
        "Du kan kjøpe **mindre**, **reparere** og kjøpe **brukt**.",
        "Du kan kaste **mindre mat**, sykle, gå og ta buss.",
        "Men de **største** endringene skjer gjennom **politikk** og **bedrifter**.",
        "Derfor er det også viktig å si fra, engasjere seg og stemme ved valg."
      ],
      tekst: [
        "Noen tenker at verdens problemer er for store til at én person kan gjøre noe. Men summen av mange små valg betyr noe. Du kan kjøpe mindre og bruke ting lenger, reparere, låne og kjøpe brukt, kaste mindre mat, gå, sykle og ta kollektivtransport, og si fra når noen blir behandlet urettferdig.",
        "Samtidig er det viktig å huske at de største endringene skjer gjennom politikk og næringsliv. Lover om utslipp, avgifter på forurensning og krav til bedrifter kan bety mer enn hva hver enkelt gjør. Derfor er det også en måte å bidra på å engasjere seg, stemme ved valg og delta i [[samfunnsdebatten]]. Da Norge rapporterte til FN i 2026, skrev barn og unge selv en del av rapporten. De minnet politikerne om at det er de unge som må leve med følgene hvis målene ikke nås."
      ],
      utfordring: [
        "Lag en plan for hvordan klassen eller skolen deres kan bidra til ett av bærekraftsmålene. Planen skal ha et konkret mål, tre tiltak og en måte å måle om dere lykkes på."
      ],
      stoppOgTenk: "Hva betyr mest: det enkeltpersoner gjør, eller det politikere og bedrifter gjør? Begrunn svaret ditt."
    },
    {
      del: "Hva kan gjøres?",
      tittel: "Hva skjer etter 2030?",
      lett: [
        "Fristen for bærekraftsmålene er **2030**.",
        "Det er nesten sikkert at mange mål **ikke** blir nådd.",
        "I **2027** skal FN begynne å diskutere hva som skal komme **etter 2030**.",
        "Skal vi ha nye mål? Færre mål? Eller de samme målene med ny frist?",
        "Kanskje er det din generasjon som skal nå dem."
      ],
      tekst: [
        "Fristen for bærekraftsmålene er 2030, og det er nesten sikkert at mange av målene ikke blir nådd. En uavhengig rapport fra 2026 anslo at bare rundt 16 prosent av delmålene vil bli nådd innen fristen. Allerede i 2019 ba FN om et «tiår med handling», og på toppmøtet i 2023 innrømmet verdens ledere at verden ikke var i rute.",
        "I 2027 skal FNs land begynne å forhandle om hva som skal komme etter 2030. Samtidig skal FN få en ny generalsekretær. Noen mener at verden bør beholde de 17 målene og bare forlenge fristen. Andre mener at det trengs færre og tydeligere mål, eller mål som i større grad bygger på planetens tålegrenser. Mange mener også at det må komme mer penger, særlig nå som bistanden har falt kraftig."
      ],
      utfordring: [
        "Tenk deg at du skal være med og lage verdens nye mål etter 2030. Ville du hatt flere eller færre mål enn i dag? Hvilke tre mål ville vært viktigst for deg? Begrunn valgene."
      ],
      stoppOgTenk: "Hva tror du verden har lært av tusenårsmålene og bærekraftsmålene som kan brukes når nye mål skal lages?"
    }
  ],

  tidslinje: [
    { dato: "1972", tekst: "FNs første store miljøkonferanse holdes i Stockholm. FNs miljøprogram (UNEP) blir opprettet." },
    { dato: "1983", tekst: "FN setter ned Verdenskommisjonen for miljø og utvikling, ledet av Gro Harlem Brundtland." },
    { dato: "1987", tekst: "Brundtland-kommisjonen legger fram rapporten «Vår felles framtid» og gjør begrepet bærekraftig utvikling kjent." },
    { dato: "1992", tekst: "Rio-konferansen i Brasil vedtar Agenda 21, en handlingsplan for miljø og utvikling." },
    { dato: "8. september 2000", tekst: "FNs tusenårstoppmøte i New York vedtar tusenårsmålene, med frist i 2015." },
    { dato: "2002", tekst: "Verdenstoppmøtet om bærekraftig utvikling holdes i Johannesburg (Rio+10)." },
    { dato: "2009", tekst: "Forskere ledet av Johan Rockström legger fram ideen om planetens tålegrenser." },
    { dato: "2012", tekst: "Rio+20-konferansen bestemmer at det skal lages nye, felles mål for bærekraftig utvikling." },
    { dato: "25. september 2015", tekst: "FNs generalforsamling vedtar Agenda 2030 med 17 bærekraftsmål og 169 delmål." },
    { dato: "desember 2015", tekst: "Parisavtalen om klima blir vedtatt." },
    { dato: "2016", tekst: "Norge leverer sin første rapport til FN om hvordan landet følger opp bærekraftsmålene." },
    { dato: "2019", tekst: "FN ber om et «tiår med handling» for å nå målene innen 2030." },
    { dato: "2022", tekst: "Verdens land vedtar Naturavtalen. Forskere melder at seks av ni tålegrenser er passert." },
    { dato: "2023", tekst: "Halvveis til 2030 innrømmer verdens ledere at verden ikke er i rute." },
    { dato: "2025", tekst: "Bistanden fra rike land faller med nesten en firedel – det største fallet som er målt." },
    { dato: "2026", tekst: "FNs rapport viser at bare 15 prosent av delmålene med gode tall er i rute. Stortinget vedtar en ny melding om Norges oppfølging." },
    { dato: "2027", tekst: "FN skal begynne forhandlingene om hva som skal komme etter 2030." },
    { dato: "2030", tekst: "Fristen for å nå bærekraftsmålene." }
  ],

  personer: [
    { navn: "Gro Harlem Brundtland", levde: "f. 1939", rolle: "Lege og Norges første kvinnelige statsminister", tekst: "Hun ledet FNs verdenskommisjon for miljø og utvikling, som i 1987 la fram rapporten «Vår felles framtid». Rapporten gjorde begrepet bærekraftig utvikling kjent over hele verden. Senere ble hun leder for Verdens helseorganisasjon." },
    { navn: "Kofi Annan", levde: "1938–2018", rolle: "FNs generalsekretær 1997–2006", tekst: "Annan, fra Ghana, arbeidet for at FN skulle sette menneskene i sentrum, og var en pådriver for tusenårsmålene. Han og FN fikk Nobels fredspris i 2001." },
    { navn: "Wangari Maathai", levde: "1940–2011", rolle: "Kenyansk miljøaktivist", tekst: "Hun startet en bevegelse som fikk kvinner i Kenya til å plante titalls millioner trær for å stoppe avskoging og jorderosjon. I 2004 ble hun den første afrikanske kvinnen som fikk Nobels fredspris." },
    { navn: "Johan Rockström", levde: "f. 1965", rolle: "Svensk miljøforsker", tekst: "Han ledet forskergruppen som i 2009 la fram ideen om planetens tålegrenser – ni grenser for hvor mye jorda tåler før det blir farlig for mennesker." },
    { navn: "Kate Raworth", levde: "f. 1970", rolle: "Britisk økonom", tekst: "Hun laget smultringmodellen, som viser at samfunnet både må sikre det alle mennesker trenger, og holde seg innenfor planetens tålegrenser." },
    { navn: "Erna Solberg", levde: "f. 1961", rolle: "Norges statsminister 2013–2021", tekst: "Fra 2016 var hun en av lederne for FNs pådrivergruppe for bærekraftsmålene, sammen med Ghanas president. Norge var med i FNs arbeidsgruppe som utformet målene." }
  ],

  ord: {
    "bærekraftig utvikling": "En utvikling som dekker behovene til dagens mennesker uten å ødelegge mulighetene for kommende generasjoner.",
    "Miljømessig bærekraft": "At vi tar vare på naturen, klimaet og artsmangfoldet, slik at også de som kommer etter oss, kan leve godt.",
    "Økonomisk bærekraft": "At samfunnet har en økonomi som gir arbeid og inntekt over tid, uten å bruke opp ressursene.",
    "Sosial bærekraft": "At samfunnet er rettferdig, og at alle har like muligheter og grunnleggende rettigheter som helse og utdanning.",
    "avveining": "Når man må veie ulike hensyn mot hverandre og velge hva som er viktigst.",
    "planetens tålegrenser": "Ni grenser forskere har funnet for hvor mye jorda tåler av blant annet klimaendringer, tap av natur og forurensning, før det blir farlig for mennesker.",
    "havforsuring": "At havet blir surere fordi det tar opp CO₂ fra lufta. Det kan skade koraller, skjell og annet liv i havet.",
    "naturkrise": "At natur og arter forsvinner så raskt at det truer økosystemene mennesker er avhengige av.",
    "smultringmodellen": "En modell som viser at samfunnet må sikre alle mennesker det de trenger (innerkanten), uten å gå over planetens tålegrenser (ytterkanten).",
    "Rio-konferansen": "FNs store konferanse om miljø og utvikling i Rio de Janeiro i 1992.",
    "Agenda 21": "En handlingsplan for miljø og utvikling som ble vedtatt på Rio-konferansen i 1992.",
    "tusenårsmålene": "Åtte mål FN vedtok i 2000 for å redusere fattigdom og bedre levekårene i utviklingsland innen 2015.",
    "bærekraftsmål": "De 17 målene FN vedtok i 2015 for å utrydde fattigdom, bekjempe ulikhet og stoppe klimaendringene innen 2030.",
    "ingen skal utelates": "Et hovedprinsipp i bærekraftsmålene: Målene skal gjelde for alle, også grupper som ofte blir glemt.",
    "målkonflikt": "Når det å nå ett mål gjør det vanskeligere å nå et annet.",
    "grønn vekst": "Økonomisk vekst som ikke fører til mer skade på klima og miljø.",
    "normativt": "Som sier noe om hvordan noe bør være, ikke bare om hvordan det er.",
    "grønnvasking": "Når en bedrift eller organisasjon prøver å virke mer miljøvennlig enn den egentlig er.",
    "forbruk": "Det vi kjøper og bruker av varer og tjenester.",
    "økologisk fotavtrykk": "Et mål på hvor mye natur som trengs for å dekke forbruket til en person eller et land.",
    "smitteeffekt": "Når ett lands forbruk eller politikk gjør det vanskeligere for andre land å nå bærekraftsmålene, for eksempel gjennom import.",
    "Utviklingssamarbeid": "Arbeid som skal gi bedre sosiale og økonomiske forhold i utviklingsland, blant annet gjennom bistand.",
    "bistand": "Hjelp i form av penger, varer eller kunnskap fra rike land til fattigere land.",
    "humanitær bistand": "Nødhjelp til mennesker i krig, katastrofer eller andre kriser.",
    "den tredelte bunnlinjen": "Tanken om at en bedrift må se på hvordan den påvirker mennesker og miljø, ikke bare om den tjener penger.",
    "samfunnsdebatten": "Diskusjonen i samfunnet om viktige spørsmål, for eksempel i media, på sosiale medier og i politikken."
  },

  sammendrag: [
    "Bærekraftig utvikling betyr å dekke dagens behov uten å ødelegge for kommende generasjoner. Begrepet ble kjent gjennom Brundtland-rapporten i 1987.",
    "Bærekraft har tre dimensjoner: miljø, økonomi og det sosiale.",
    "Planetens tålegrenser er ni grenser for hvor mye jorda tåler. Forskerne mener at minst seks av dem er passert.",
    "Veien til bærekraftsmålene gikk via miljøkonferansene i Stockholm (1972) og Rio (1992) og tusenårsmålene (2000–2015).",
    "I 2015 vedtok FN 17 bærekraftsmål med 169 delmål som skal nås innen 2030. De gjelder alle land, og ingen skal utelates.",
    "Målene henger sammen, men kan også komme i konflikt med hverandre. Det er uenighet om grønn vekst er mulig.",
    "Verden er ikke i rute: Bare rundt 15 prosent av delmålene med gode tall er i rute, og bistanden har falt kraftig.",
    "Norge gjør det godt på mange mål, men har store utfordringer med forbruk, utslipp og natur – og påvirker andre land gjennom importen sin.",
    "Både stater, bedrifter og enkeltpersoner kan bidra. Fra 2027 skal FN diskutere hva som skal komme etter 2030."
  ],

  oppgaver: {
    1: {
      finn: [
        "Hvor mange bærekraftsmål er det, og når skal de nås?",
        "Hvem ledet kommisjonen som la fram «Vår felles framtid»?",
        "Hva er de tre dimensjonene ved bærekraft?",
        "Hvor mange tusenårsmål var det, og når skulle de nås?",
        "Hva er grønnvasking?"
      ],
      forsta: [
        "Forklar med egne ord hva bærekraftig utvikling betyr. Bruk et eget eksempel.",
        "Velg ett av bærekraftsmålene og forklar hva det handler om.",
        "Forklar hva planetens tålegrenser er."
      ],
      diskuter: [
        { tekst: "Hvilket bærekraftsmål synes dere er viktigst? Bli enige om ett og begrunn valget.", partner: true }
      ]
    },
    2: {
      finn: [
        "Finn to eksempler på at bærekraftsmål støtter hverandre, og to eksempler på målkonflikter.",
        "Finn tre ting Norge sliter med når det gjelder bærekraft.",
        "Hva viste FNs rapport fra 2026 om hvordan det går med målene?"
      ],
      forsta: [
        "Forklar tre viktige forskjeller mellom tusenårsmålene og bærekraftsmålene.",
        "Forklar hva økologisk fotavtrykk og smitteeffekter er, og hvorfor Norge kommer dårlig ut på dem.",
        "Forklar smultringmodellen med egne ord."
      ],
      diskuter: [
        { tekst: "Lag en liste over fem ting elever på skolen deres kan gjøre for å bidra til bærekraftsmålene.", partner: true },
        { tekst: "Er det mulig å bli rikere uten å skade miljøet? Finn argumenter for og mot grønn vekst.", partner: true }
      ]
    },
    3: {
      finn: [
        "Bruk minst tre avsnitt til å forklare veien fra miljøkonferansen i Stockholm i 1972 til bærekraftsmålene i 2015."
      ],
      forsta: [
        "Velg ett bærekraftsmål. Forklar hvordan det påvirker de tre dimensjonene ved bærekraft, og hvilke målkonflikter det kan gi.",
        "Sammenlign hvordan bistanden har endret seg fra 1950-tallet til i dag."
      ],
      diskuter: [
        "«Rike land som Norge har et større ansvar for å nå bærekraftsmålene enn fattige land.» Drøft påstanden.",
        "«Bærekraftsmålene har vært en fiasko.» Drøft påstanden.",
        "Eksamensøving: Lag en god problemstilling om bærekraftsmålene. Skriv tre punkter du ville tatt med."
      ]
    }
  },

  kobletTil: ["sf10-klimaendringer", "sf9-fattigdom-ulikhet", "sf9-globalisering", "sf10-fn-menneskerettigheter", "sf9-naeringsveier", "sf8-naturkrefter"],

  kilder: [
    { tittel: "FN-sambandet: bærekraftsmålene", url: "https://www.fn.no/om-fn/fns-baerekraftsmaal" },
    { tittel: "United Nations: Sustainable Development Goals", url: "https://sdgs.un.org/goals" },
    { tittel: "FN: The Sustainable Development Goals Report 2026 (engelsk)", url: "https://unstats.un.org/sdgs/report/2026/The-Sustainable-Development-Goals-Report-2026.pdf" },
    { tittel: "SDSN: Sustainable Development Report 2026 (engelsk)", url: "https://dashboards.sdgindex.org/" },
    { tittel: "Store norske leksikon: bærekraftig utvikling", url: "https://snl.no/b%C3%A6rekraftig_utvikling" },
    { tittel: "Store norske leksikon: planetens tålegrenser", url: "https://snl.no/planetens_t%C3%A5legrenser" },
    { tittel: "Store norske leksikon: FNs tusenårsmål", url: "https://snl.no/FNs_tusen%C3%A5rsm%C3%A5l" },
    { tittel: "Store norske leksikon: utviklingssamarbeid", url: "https://snl.no/utviklingssamarbeid" },
    { tittel: "Regjeringen: Norges rapport til FN 2026 (engelsk)", url: "https://www.regjeringen.no/en/documents/voluntary-national-review-2026-norway/id3170662/?ch=6" }
  ],

  kontroller: [
    "Agenda 2030 vedtatt 25.9.2015 av 193 land; 17 mål og 169 delmål.",
    "Brundtland-rapporten «Our Common Future» 1987; kommisjonen nedsatt 1983.",
    "FNs SDG-rapport 2026: 139 delmål med trenddata – 15 % i rute, 21 % moderat framgang, 49 % for sakte/ingen framgang, 15 % tilbakegang. 2,3 mrd uten sikker mattilgang. Ingen av likestillingsdelmålene i rute.",
    "SDSN Sustainable Development Report 2026: 16 % av delmålene ventes nådd; Finland, Sverige, Danmark, Norge på plass 1–4; USA og Argentina mot FN-vedtak om Agenda 2030. Forhandlinger om post-2030 starter 2027.",
    "Tålegrenser: 4 passert i 2015, 6 i 2022/2023 (SNL). I 2025 meldte Potsdam-instituttet at også havforsuring er passert (7 av 9) – teksten sier «minst seks»/«seks». Sjekk.",
    "Tusenårsmålene: ekstrem fattigdom 47 % → 14 % (1990–2015, 1,25 USD-grense); grunnskole 83 → 91 %; rent vann 76 → 91 %; 41 % ekstremt fattige i Afrika sør for Sahara i 2015 (SNL).",
    "OECD: bistand (ODA) falt 23,1 % i 2025; USA −56,9 %, sto for 75 % av fallet.",
    "Norges fotavtrykk ca. 3 jordkloder (anslagene varierer, 2,5–3,5).",
    "Stortinget vedtok ny melding om nasjonal oppfølging av bærekraftsmålene i mars 2026 (VNR 2026).",
    "Åpenhetsloven (2022) – aktsomhetsvurderinger for større virksomheter.",
    "Sjekk at kildelenkene fungerer."
  ]
};
