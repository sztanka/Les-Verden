/* Tema: Næringsveier (samfunnsfag – geografi/samfunnskunnskap, 9. trinn)
   Formatering: se forklaringen øverst i sf8-industrielle-revolusjonen.js
   Faktagrunnlag: Store norske leksikon (næringsliv i Norge, næring – økonomi, Norges konkurransestyrke,
   svart økonomi – fri gjenbruk; primær-, sekundær- og tertiærnæringer, næringsliv, bransje, import,
   importør, eksportør, handelskammer – begrenset gjenbruk) – omskrevet med egne ord. */

window.LV = window.LV || {};
window.LV.tema = {
  id: "sf9-naeringsveier",
  fag: "samfunnsfag",
  trinn: 9,
  sprak: "nb",
  tittel: "Næringsveier – hva lever vi av?",

  ingress: "Fisk fra Lofoten, olje fra Nordsjøen, laks fra merdene langs kysten og programvare fra kontorer i Oslo. Hva folk jobber med, kalles næringsveier. Næringslivet i Norge har forandret seg enormt de siste 150 årene – og det kommer til å forandre seg igjen. I dette temaet lærer du viktige begreper som primær-, sekundær- og tertiærnæringer, bransje, import, eksport og toll. Du lærer også hvordan Norge handler med verden – og hva vi skal leve av når oljen tar slutt.",

  maal: [
    "forklare begrepene næring, næringsliv, bransje, primær-, sekundær- og tertiærnæringer",
    "beskrive hvordan næringslivet i Norge har endret seg over tid, og hvordan naturen påvirker hvor folk bor og jobber",
    "forklare import, eksport, toll og avgifter, og hvorfor handel med andre land er viktig for Norge",
    "gjøre rede for svart økonomi og hvorfor det skader fellesskapet",
    "drøfte hva Norge skal leve av i framtiden"
  ],

  startsporsmal: "Hvilke jobber har de voksne du kjenner? Prøv å sortere dem: Henter de noe fra naturen, lager de noe, eller hjelper de andre mennesker?",

  avsnitt: [
    /* ---------- DEL 1 ---------- */
    {
      del: "Næringer og bransjer",
      tittel: "Næring, næringsliv og bransje",
      tekst: [
        "En [[næringsvei]] er en måte å skaffe seg inntekt og livsopphold på. [[Næringslivet]] er all den økonomiske virksomheten i et område, for eksempel i et land eller en kommune. Noen ganger brukes ordet næringsliv bare om private bedrifter, slik at det offentlige – skoler, sykehus og kommuner – holdes utenfor.",
        "Ordet [[næring]] brukes om en gruppe av virksomheter som driver med lignende ting, for eksempel industri, fiske eller varehandel. En [[bransje]] er en mindre del av en næring, ofte avgrenset etter hva bedriftene selger. Innenfor varehandelen finnes for eksempel skobransjen, møbelbransjen og dagligvarebransjen. Mange bransjer har en **bransjeforening** som jobber for felles interesser, og i mange byer finnes et **handelskammer** som samler næringslivet lokalt.",
        "Statistisk sentralbyrå (SSB) deler inn alle virksomheter i Norge etter en egen standard. Alle bedrifter som registreres, får en næringskode. En gårdbruker som har sauer, får for eksempel koden A01.451. Bokstaven A står for «jordbruk, skogbruk og fiske», og tallene viser at det handler om sauehold. Standarden bygger på en felles europeisk og internasjonal ordning, slik at land kan sammenligne næringslivet sitt."
      ],
      lett: [
        "En **næringsvei** er en måte å tjene penger og leve på. **Næringslivet** er all økonomisk virksomhet i et område. En **næring** er en gruppe virksomheter som gjør lignende ting, som fiske eller industri. En **bransje** er en mindre del av en næring, for eksempel skobransjen. Alle bedrifter får en næringskode fra SSB."
      ],
      stoppOgTenk: "Tenk på en butikk eller bedrift der du bor. Hvilken næring og hvilken bransje hører den til?"
    },
    {
      del: "Næringer og bransjer",
      tittel: "Tre typer næringer",
      tekst: [
        "Næringene deles gjerne inn i tre hovedgrupper. [[Primærnæringene]] henter råvarer direkte fra naturen. De kalles også **naturnæringer**. Eksempler er jordbruk, skogbruk, reindrift, fiske og fangst. Bønder og fiskere produserer for eksempel korn, melk og fisk.",
        "[[Sekundærnæringene]] bearbeider råvarene til nye produkter. De kalles også **bearbeidende næringer**. Hit hører industri, bergverk, bygg og anlegg og kraftforsyning. [[Tertiærnæringene]] leverer **tjenester**, ikke varer. Hit hører varehandel, transport, hotell og restaurant, frisør, bank, kultur, IT, skole, helse og offentlig forvaltning.",
        "Mange varer går gjennom alle tre leddene. En bonde dyrker korn (primær). En mølle og et bakeri gjør kornet om til brød (sekundær). Butikken selger brødet til deg (tertiær). En slik rekke kalles en [[verdikjede]], fordi varen blir mer verdt for hvert ledd."
      ],
      utfordring: [
        "Inndelingen er nyttig, men ikke alltid enkel. Hører en lakseoppdretter til primærnæringen fordi hen produserer fisk, eller til sekundærnæringen fordi oppdrett er en slags industri? Og hvor hører olje- og gassutvinning hjemme – den henter råvarer fra naturen, men er høyteknologisk og ligner industri? I statistikken regnes olje- og gassutvinning og bergverk ofte til sekundærnæringene. Mange økonomer mener også at tertiærnæringene er så store og ulike at de burde deles opp, for eksempel i kunnskapstjenester og personlige tjenester. Inndelinger er verktøy for å forstå virkeligheten – de er ikke virkeligheten selv."
      ],
      lett: [
        "**Primærnæringene** henter råvarer fra naturen: jordbruk, skogbruk og fiske. **Sekundærnæringene** lager nye produkter av råvarene: industri og bygg. **Tertiærnæringene** gir tjenester: butikker, skoler, sykehus og bank. Korn blir til brød og selges i butikken – det kalles en **verdikjede**."
      ]
    },
    {
      del: "Næringer og bransjer",
      tittel: "Bedrifter i Norge",
      tekst: [
        "Norge har mange små bedrifter. Bare om lag én av tre registrerte virksomheter har ansatte i det hele tatt, og bare én av tusen har mer enn 250 ansatte. Sammenlignet med andre land er norske bedrifter små.",
        "Det er vanlig å skille mellom **eksportbedrifter** og **hjemmemarkedsbedrifter**. Eksportbedriftene selger mye til utlandet. De bruker ofte Norges råvarer og billige energi og er gjerne store, som Equinor, Norsk Hydro og Yara. Hjemmemarkedsbedriftene selger mest i Norge. Det er for eksempel bakerier, trykkerier, møbelfabrikker og byggefirmaer. De er som regel mindre.",
        "I tillegg har Norge en stor **offentlig sektor**. Stat, fylker og kommuner driver skoler, sykehus, barnehager og eldreomsorg. Om lag en tredel av alle sysselsatte i Norge jobber i offentlig sektor."
      ],
      lett: [
        "De fleste bedrifter i Norge er små. **Eksportbedrifter** selger til utlandet og er ofte store, som Equinor og Hydro. **Hjemmemarkedsbedrifter** selger mest i Norge, som bakerier og byggefirmaer. Mange jobber også i det offentlige, for eksempel på skoler og sykehus."
      ]
    },

    /* ---------- DEL 2 ---------- */
    {
      del: "Næringslivet i endring",
      tittel: "Fra bondesamfunn til tjenestesamfunn",
      tekst: [
        "Rundt 1850 jobbet omtrent tre av fire nordmenn i primærnæringene. De fleste bodde på gårder og levde av det de dyrket og fisket selv. Da industrien vokste fram, flyttet mange til byer og tettsteder for å jobbe i fabrikker. Maskiner gjorde samtidig jordbruket og fisket mer effektivt, så det trengtes færre hender. I 1950 var det om lag 100 000 fiskere i Norge. I 2019 var det bare rundt 11 000.",
        "Industrien vokste til et toppunkt rundt 1970. Siden har andelen som jobber i industrien sunket, og i 2020 var den under 8 prosent. Noe av produksjonen er flyttet til land der det er billigere å produsere. I dag jobber bare rundt 2–3 prosent i primærnæringene, mens nesten fire av fem jobber med tjenester. Denne utviklingen kalles overgangen fra bondesamfunn via industrisamfunn til [[tjenestesamfunn]] – eller det **postindustrielle samfunnet**.",
        "Det samme har skjedd i de fleste rike land. I mange fattige land jobber fortsatt en stor del av befolkningen i jordbruket."
      ],
      lett: [
        "Rundt 1850 jobbet de fleste nordmenn i jordbruk og fiske. Så kom industrien, og mange flyttet til byene. Maskiner gjorde at det trengtes færre bønder og fiskere. I dag jobber nesten fire av fem med tjenester. Det kalles et **tjenestesamfunn**."
      ],
      stoppOgTenk: "Hvorfor tror du andelen som jobber i jordbruket blir mindre når et land blir rikere?"
    },
    {
      del: "Næringslivet i endring",
      tittel: "Naturen bestemmer – men ikke alt",
      tekst: [
        "Hvor folk bor og hva de jobber med, henger tett sammen med [[naturgrunnlag]]. Bare rundt 3,5 prosent av Norges areal er dyrket mark, og om lag en firedel er produktiv skog. Langs kysten har fisket vært viktig i tusen år. Torsken som kommer for å gyte i Lofoten om vinteren, har gitt arbeid og inntekt til generasjoner. I de flate områdene rundt Oslofjorden, i Trøndelag og på Jæren er jorda god, og der finner vi mye av jordbruket.",
        "Bratte fjell og mye nedbør gjorde Norge rik på [[vannkraft]]. Fra begynnelsen av 1900-tallet ble det bygd kraftkrevende industri, som aluminiumsverk og kunstgjødselfabrikker, i små steder innerst i fjordene, for eksempel Rjukan, Odda og Sunndalsøra. Men naturen bestemmer ikke alt. Teknologi, kunnskap, politikk og markeder avgjør hvordan naturressursene blir brukt."
      ],
      lett: [
        "Naturen påvirker hvor folk bor og jobber. Langs kysten er fiske viktig. Der jorda er god, er det mye jordbruk. Fossene ga **vannkraft**, og det ble bygd fabrikker innerst i fjordene. Men også kunnskap, teknologi og politikk bestemmer."
      ]
    },
    {
      del: "Næringslivet i endring",
      tittel: "Oljeeventyret",
      tekst: [
        "Julaften 1969 fikk regjeringen beskjed om at det var funnet olje på Ekofisk-feltet i Nordsjøen. Det ble starten på det som kalles oljeeventyret. Olje og gass ble raskt Norges viktigste eksportvare, og næringen har skapt hundretusenvis av arbeidsplasser – både direkte på plattformene og indirekte i verft, ingeniørfirmaer og serviceselskaper. I 2022, da prisene på olje og gass var svært høye, sto oljevirksomheten for over en tredel av alt som ble produsert i Norge.",
        "Staten bestemte tidlig at fellesskapet skulle få en stor del av inntektene. Overskuddet settes inn i **Statens pensjonsfond utland**, ofte kalt [[oljefondet]]. Fondet er blitt et av de største i verden. Bare en liten del av det, rundt tre prosent av verdien, skal brukes over statsbudsjettet hvert år. Slik skal også framtidige generasjoner få glede av pengene."
      ],
      lett: [
        "I 1969 ble det funnet olje i Nordsjøen. Olje og gass ble Norges viktigste eksportvare og har gitt mange jobber. Overskuddet spares i **oljefondet**. Bare litt av pengene brukes hvert år, slik at også framtidige generasjoner får glede av dem."
      ],
      stoppOgTenk: "Hvorfor tror du politikerne bestemte at bare en liten del av oljefondet skal brukes hvert år?"
    },
    {
      del: "Næringslivet i endring",
      tittel: "Havbruk – en ny kystnæring",
      tekst: [
        "Fra 1970-tallet begynte nordmenn å drive [[havbruk]]: oppdrett av laks og ørret i merder i sjøen. I dag er Norge verdens største produsent av atlantisk laks, og sjømat er en av landets viktigste eksportvarer etter olje og gass. Havbruket hadde trolig ikke blitt så stort uten mange år med forskning betalt av staten. Det har gitt nye arbeidsplasser i mange små kystsamfunn som ellers kunne ha mistet folk.",
        "Men næringen har også skapt problemer. Lakselus og rømt oppdrettslaks kan skade villaksen, og fôret kommer delvis fra soya dyrket i andre deler av verden. Mange diskuterer hvordan havbruket kan vokse uten å skade naturen."
      ],
      lett: [
        "Siden 1970-tallet har Norge drevet **havbruk** – oppdrett av laks i merder i sjøen. Norge er verdens største produsent av atlantisk laks. Havbruket gir jobber langs kysten, men lakselus og rømt laks kan skade villaksen."
      ]
    },

    /* ---------- DEL 3 ---------- */
    {
      del: "Handel med verden",
      tittel: "Import og eksport",
      tekst: [
        "[[Eksport]] betyr å selge varer eller tjenester til andre land. [[Import]] betyr å kjøpe varer eller tjenester fra andre land og bringe dem inn i landet. Den som driver med eksport, kalles en **eksportør**, og den som driver med import, kalles en **importør**. Norge er for eksempel en stor eksportør av olje, gass og laks, og dagligvarekjedene er store importører av mat.",
        "Import og eksport utgjør til sammen et lands **utenrikshandel**. Forskjellen mellom hvor mye et land eksporterer og importerer, kalles [[handelsbalansen|handelsbalanse]]. Norge eksporterer vanligvis mer enn landet importerer, først og fremst på grunn av olje og gass. Da sier vi at Norge har **overskudd** på handelsbalansen.",
        "Norge er et lite land, og vi produserer ikke selv alt vi trenger. Vi importerer blant annet biler, maskiner, mobiltelefoner, klær og mye mat, som frukt, kaffe og ris. Handel med andre land har derfor vært avgjørende for velstanden i Norge. De viktigste handelspartnerne er landene i EU, særlig Tyskland, Sverige og Nederland, i tillegg til Storbritannia, Kina og USA."
      ],
      lett: [
        "**Eksport** er å selge varer til andre land. **Import** er å kjøpe varer fra andre land. Norge eksporterer mye olje, gass og fisk. Vi importerer biler, klær, mobiltelefoner og mat. Norge selger vanligvis mer enn vi kjøper – det kalles overskudd på **handelsbalansen**."
      ],
      stoppOgTenk: "Se på klærne og tingene rundt deg. Hvor mange av dem tror du er laget i Norge?"
    },
    {
      del: "Handel med verden",
      tittel: "Toll, avgifter og kvoter",
      tekst: [
        "[[Toll]] er en skatt på varer som importeres. Toll gjør utenlandske varer dyrere, slik at varer laget i landet blir mer konkurransedyktige. Å beskytte egen produksjon med toll og importforbud kalles [[proteksjonisme]]. Det motsatte er [[frihandel]], der varer kan handles mellom land uten toll. Myndighetene kan også begrense importen med **kvoter** – en grense for hvor mye av en vare som får komme inn.",
        "Proteksjonisme er ikke nytt. I Danmark-Norge på 1600- og 1700-tallet var tollen høy og importforbud vanlig, for å bygge opp egen produksjon. I dag har Norge lav eller ingen toll på de fleste industrivarer, blant annet fordi vi er med i EØS-avtalen. Men Norge har høy toll på mange **landbruksvarer**, som kjøtt og ost. Det skal beskytte norske bønder, som har høyere kostnader enn bønder i mange andre land. Kritikere mener at dette gjør maten dyrere for forbrukerne.",
        "En [[avgift]] er en skatt som legges på en vare eller tjeneste, uansett om den er laget i Norge eller i utlandet. Den viktigste er **merverdiavgiften** (moms), som legges på det meste vi kjøper – også når vi handler på nett fra utlandet. Staten har også **særavgifter** på blant annet alkohol, tobakk, drivstoff og biler. Avgiftene gir staten inntekter, men brukes også til å påvirke hva vi kjøper – for eksempel for å få folk til å velge elbil framfor bensinbil."
      ],
      utfordring: [
        "De fleste økonomer mener at frihandel gjør landene rikere til sammen, fordi hvert land kan spesialisere seg på det det er best til. Men frihandel kan også gjøre at arbeidsplasser forsvinner når bedrifter ikke klarer konkurransen fra billigere land. Derfor har toll blitt brukt igjen i nyere tid. Fra 2025 innførte USA ekstra toll på varer fra de fleste land i verden, også fra Norge og EU. Slike tiltak kan føre til en **handelskrig**, der land svarer med toll mot hverandre. Det gjør varene dyrere for forbrukerne i alle landene. Under krisen i 1930-årene ble det innført mye toll og mange importforbud, og mange mener at det gjorde den økonomiske krisen verre."
      ],
      lett: [
        "**Toll** er en skatt på varer fra andre land. Toll gjør utenlandske varer dyrere og beskytter egen produksjon. Det kalles **proteksjonisme**. Handel uten toll kalles **frihandel**. Norge har høy toll på kjøtt og ost for å beskytte bøndene. En **avgift**, som moms, legges på varer uansett hvor de er laget."
      ],
      stoppOgTenk: "Bør Norge ha høy toll på kjøtt og ost for å beskytte norske bønder, selv om maten blir dyrere?"
    },
    {
      del: "Handel med verden",
      tittel: "Konkurransestyrke og innovasjon",
      tekst: [
        "[[Konkurransestyrke]] betyr hvor godt bedriftene i et land klarer å selge varer og tjenester i konkurranse med bedrifter i andre land. Norge har høye lønninger, og mange varer er dyre å produsere her. Likevel kommer Norge høyt opp på internasjonale målinger av konkurransestyrke.",
        "En viktig grunn er det forskerne kaller **lærende organisasjoner**. I norske og nordiske bedrifter får mange ansatte ansvar, de lærer nye ting på jobben og kan bruke egne ideer. Arbeidsgivere og arbeidstakere samarbeider godt. Slik blir bedriftene stadig litt bedre på det de gjør. Dette bygger på at Norge er et samfunn med små forskjeller og høy tillit.",
        "[[Innovasjon]] betyr å skape noe nytt som blir tatt i bruk – et nytt produkt, en ny tjeneste eller en ny måte å jobbe på. Norge er godt på mange små forbedringer, men svakere på store, banebrytende nyvinninger. Her spiller forskning en viktig rolle."
      ],
      lett: [
        "**Konkurransestyrke** betyr hvor godt bedriftene klarer seg mot bedrifter i andre land. Norge har høye lønninger, men ligger likevel høyt på slike målinger. En grunn er at ansatte får ansvar og kan komme med egne ideer. **Innovasjon** betyr å skape noe nytt som blir tatt i bruk."
      ]
    },

    /* ---------- DEL 4 ---------- */
    {
      del: "Arbeid og framtid",
      tittel: "Svart økonomi",
      tekst: [
        "[[Svart økonomi]] er den delen av økonomien som ikke blir meldt inn til staten. De som deltar, jobber eller driver virksomhet uten å betale skatt og avgifter. Noe av den svarte økonomien er ulovlig i seg selv, som narkotikahandel. Men den omfatter også vanlig arbeid, for eksempel når en håndverker pusser opp et bad og får betalt kontant «uten kvittering». Dette kalles **svart arbeid**.",
        "Svart arbeid kan virke billig og enkelt for den som kjøper. Men det har mange baksider. Staten mister skatteinntekter som skulle gått til skoler, sykehus og veier. Den som jobber svart, får ikke pensjon, sykepenger eller forsikring hvis noe skjer. Seriøse bedrifter taper i konkurransen mot dem som jukser. Og kunden får ingen garanti hvis jobben blir dårlig gjort.",
        "I mange fattige land jobber en stor del av befolkningen i det som kalles den **uformelle sektoren** – for eksempel som gateselgere eller dagarbeidere. Ordet «uformell» er mer nøytralt enn «svart», fordi mange av disse ikke har mulighet til å få en fast og registrert jobb."
      ],
      lett: [
        "**Svart økonomi** er arbeid og handel som ikke blir meldt til staten, slik at det ikke blir betalt skatt. **Svart arbeid** er for eksempel når en håndverker får betalt kontant uten kvittering. Da mister fellesskapet skattepenger, og den som jobber, får ikke sykepenger eller pensjon."
      ],
      stoppOgTenk: "Naboen tilbyr deg 200 kroner kontant for å klippe plenen. Er det svart arbeid? Hva er forskjellen på dette og en håndverker som jobber svart?"
    },
    {
      del: "Arbeid og framtid",
      tittel: "Hva skal vi leve av etter oljen?",
      tekst: [
        "Olje og gass er ikke-fornybare ressurser, og bruken av dem fører til klimautslipp. Derfor diskuteres det mye hva Norge skal leve av i framtiden. Noen peker på havvind, hydrogen og batteriproduksjon. Andre mener reiseliv, sjømat, teknologi og helse kan bli viktigere. Mange av dagens elever kommer til å ha jobber som ikke finnes i dag.",
        "En annen utfordring er at mange arbeidsoppgaver blir [[automatisert|automatisering]]. Roboter og kunstig intelligens kan gjøre oppgaver som før krevde mennesker. Det kan gjøre arbeidet tryggere og mer effektivt, men noen jobber forsvinner. Derfor blir utdanning og etter- og videreutdanning stadig viktigere."
      ],
      lett: [
        "Olje og gass tar slutt en gang og gir klimautslipp. Norge må finne nye næringer, som havvind, sjømat, teknologi og reiseliv. Roboter og kunstig intelligens tar over noen jobber. Derfor blir utdanning enda viktigere."
      ],
      stoppOgTenk: "Hvilken jobb tror du finnes om tjue år som ikke finnes i dag?"
    },
    {
      del: "Arbeid og framtid",
      tittel: "Næringer og bosetting",
      tekst: [
        "Når næringer endrer seg, flytter folk. Da gårdene trengte færre folk, og industrien vokste i byene, startet en stor flytting fra bygd til by, som kalles [[urbanisering]]. I dag bor over 80 prosent av Norges befolkning i tettsteder. Mange små kommuner sliter med at unge flytter ut og ikke kommer tilbake.",
        "Politikerne har derfor ofte prøvd å holde liv i distriktene, for eksempel med støtte til jordbruket, lavere skatt i Finnmark og Nord-Troms og ved å legge statlige arbeidsplasser utenfor Oslo. Hvor mye slik politikk skal koste, og om den virker, er et viktig politisk spørsmål."
      ],
      lett: [
        "Når næringer endrer seg, flytter folk. Mange har flyttet fra bygd til by. Det kalles **urbanisering**. I dag bor over 80 prosent i tettsteder. Politikerne prøver å holde liv i bygdene, for eksempel med støtte til jordbruket."
      ]
    }
  ],

  tidslinje: [
    { dato: "1681", tekst: "Danmark-Norge innfører en tollordning med høy toll og mange importforbud for å verne egen produksjon." },
    { dato: "ca. 1850", tekst: "Rundt tre av fire nordmenn arbeider i jordbruk, skogbruk og fiske." },
    { dato: "1905–1911", tekst: "Norsk Hydro bygger kraftverk og kunstgjødselfabrikk på Notodden og Rjukan." },
    { dato: "1908", tekst: "Oslo Handelskammer blir opprettet." },
    { dato: "1930-årene", tekst: "Økonomisk krise. Mange land innfører toll og importforbud. Arbeidsledigheten i Norge er svært høy." },
    { dato: "1950", tekst: "Norge har rundt 100 000 fiskere." },
    { dato: "1969", tekst: "Olje blir funnet på Ekofisk-feltet i Nordsjøen." },
    { dato: "1970-tallet", tekst: "Industrien har flest ansatte. Det moderne lakseoppdrettet tar av langs kysten." },
    { dato: "1971", tekst: "Oljeproduksjonen på Ekofisk starter." },
    { dato: "1990", tekst: "Statens petroleumsfond (oljefondet) blir opprettet." },
    { dato: "1994", tekst: "EØS-avtalen trer i kraft og gir Norge fri handel med industrivarer i EU." },
    { dato: "2006", tekst: "Nav blir opprettet." },
    { dato: "2019", tekst: "Antallet fiskere er nede i rundt 11 000." },
    { dato: "2020", tekst: "Under 8 prosent av de sysselsatte jobber i industrien." },
    { dato: "2025", tekst: "USA innfører ekstra toll på varer fra mange land, også fra Norge." }
  ],

  personer: [
    { navn: "Sam Eyde", levde: "1866–1940", rolle: "Ingeniør og industrigründer", tekst: "Han så at fossefallene i Telemark kunne gi billig strøm til industri. Sammen med fysikeren Kristian Birkeland grunnla han Norsk Hydro i 1905 og bygde kraftverk og fabrikker på Notodden og Rjukan." },
    { navn: "Farouk al-Kasim", levde: "f. 1934", rolle: "Geolog og oljepioner", tekst: "Han kom fra Irak til Norge i 1968 og ble en av de viktigste rådgiverne da Norge skulle bygge opp oljenæringen. Han var med på å lage reglene som sørget for at staten og fellesskapet fikk en stor del av inntektene." },
    { navn: "Adam Smith", levde: "1723–1790", rolle: "Skotsk økonom og filosof", tekst: "I boka «Nasjonenes velstand» fra 1776 argumenterte han for at land blir rikere når de spesialiserer seg og handler fritt med hverandre, i stedet for å beskytte seg med toll og importforbud." }
  ],

  ord: {
    "næringsvei": "En måte å skaffe seg inntekt og livsopphold på, for eksempel fiske, industri eller handel.",
    "Næringslivet": "All den økonomiske virksomheten i et område. Noen ganger bare de private bedriftene.",
    "næring": "En gruppe virksomheter som driver med lignende ting, for eksempel industri, fiske eller varehandel.",
    "bransje": "En mindre del av en næring, ofte avgrenset etter hva bedriftene selger, for eksempel skobransjen.",
    "Primærnæringene": "Næringer som henter råvarer fra naturen: jordbruk, skogbruk, fiske, fangst og reindrift. Kalles også naturnæringer.",
    "Sekundærnæringene": "Næringer som bearbeider råvarer til nye produkter: industri, bergverk, bygg og anlegg og kraftforsyning.",
    "Tertiærnæringene": "Næringer som leverer tjenester, for eksempel handel, transport, skole, helse og bank. Kalles også tjenestenæringer.",
    "verdikjede": "Leddene en vare går gjennom fra råvare til ferdig produkt hos kunden. Varen blir mer verdt for hvert ledd.",
    "tjenestesamfunn": "Et samfunn der de fleste arbeider med tjenester, som handel, helse, skole og IT.",
    "naturgrunnlag": "Naturens forutsetninger på et sted: klima, jord, skog, fisk, vann og mineraler.",
    "vannkraft": "Elektrisk strøm som blir laget ved hjelp av vann som renner eller faller.",
    "oljefondet": "Statens pensjonsfond utland – fondet der staten sparer overskuddet fra olje- og gassvirksomheten.",
    "havbruk": "Oppdrett av fisk og andre sjødyr, for eksempel laks i merder i sjøen.",
    "Eksport": "Å selge varer eller tjenester til andre land.",
    "Import": "Å kjøpe varer eller tjenester fra andre land og bringe dem inn i landet.",
    "handelsbalanse": "Forskjellen mellom verdien av det et land eksporterer og det det importerer.",
    "Toll": "En skatt på varer som blir importert fra andre land.",
    "proteksjonisme": "Når et land beskytter sin egen produksjon med toll, kvoter eller importforbud.",
    "frihandel": "Handel mellom land uten toll og andre hindringer.",
    "avgift": "En skatt som legges på en vare eller tjeneste, for eksempel merverdiavgift (moms) eller avgift på drivstoff.",
    "Konkurransestyrke": "Hvor godt bedriftene i et land klarer å selge varer og tjenester i konkurranse med bedrifter i andre land.",
    "Innovasjon": "Å skape noe nytt som blir tatt i bruk, for eksempel et nytt produkt eller en ny måte å jobbe på.",
    "Svart økonomi": "Arbeid og handel som ikke blir meldt til staten, slik at det ikke blir betalt skatt og avgifter.",
    "automatisering": "Når maskiner, roboter eller dataprogrammer gjør arbeid som mennesker gjorde før.",
    "urbanisering": "Når en stadig større del av befolkningen flytter til og bor i byer og tettsteder."
  },

  sammendrag: [
    "En næring er en gruppe virksomheter som driver med lignende ting. En bransje er en mindre del av en næring.",
    "Næringene deles i primærnæringer (naturen), sekundærnæringer (bearbeiding) og tertiærnæringer (tjenester).",
    "Norge har mange små bedrifter, noen store eksportbedrifter og en stor offentlig sektor.",
    "I 1850 jobbet de fleste i primærnæringene. I dag jobber nesten fire av fem med tjenester.",
    "Naturgrunnlaget – fisk, jord, skog, vannkraft og olje – har formet næringslivet i Norge.",
    "Eksport er å selge til utlandet, import er å kjøpe fra utlandet. Norge har vanligvis overskudd på handelsbalansen.",
    "Toll er en skatt på importerte varer. Avgifter, som moms, legges på varer uansett hvor de er laget.",
    "Svart arbeid gir staten mindre penger og gjør arbeiderne mindre trygge.",
    "Norge må finne nye næringer når olje- og gassinntektene blir mindre."
  ],

  oppgaver: {
    1: {
      finn: [
        "Hva er de tre hovedgruppene av næringer? Gi ett eksempel på hver.",
        "Hva er forskjellen på en næring og en bransje?",
        "Hva er forskjellen på import og eksport?",
        "Hva er toll?"
      ],
      forsta: [
        "Forklar med egne ord hva en verdikjede er. Bruk et eget eksempel.",
        "Forklar med egne ord hvorfor svart arbeid skader fellesskapet."
      ],
      diskuter: [
        { tekst: "Hvilken næringsvei er viktigst der du bor? Snakk sammen om hvorfor.", partner: true }
      ]
    },
    2: {
      finn: [
        "Finn tre varer Norge eksporterer og tre varer Norge importerer.",
        "Finn tre eksempler på hvordan naturgrunnlaget har påvirket næringslivet i Norge.",
        "Finn forskjellen på toll og avgift."
      ],
      forsta: [
        "Forklar hvorfor andelen som jobber i primærnæringene har gått så kraftig ned.",
        "Forklar hvorfor Norge har høy toll på kjøtt og ost, men ikke på mobiltelefoner.",
        "Forklar forskjellen på eksportbedrifter og hjemmemarkedsbedrifter."
      ],
      diskuter: [
        { tekst: "Bør Norge slutte å lete etter ny olje og gass? Finn argumenter for og mot.", partner: true },
        { tekst: "Verdikjede-oppgave: Velg en vare dere bruker (for eksempel en sjokolade, en genser eller en fiskepinne). Tegn verdikjeden og marker hvilke ledd som er primær-, sekundær- og tertiærnæring, og hvilke ledd som skjer i utlandet.", partner: true }
      ]
    },
    3: {
      finn: [
        "Bruk minst tre avsnitt til å forklare hvordan Norge gikk fra bondesamfunn til tjenestesamfunn."
      ],
      forsta: [
        "Sammenlign næringsstrukturen i Norge med et fattig land der mange jobber i jordbruket. Hva kan forklare forskjellene?",
        "Forklar hvordan handel med andre land både kan skape og fjerne arbeidsplasser i Norge."
      ],
      diskuter: [
        "«Frihandel gjør alle rikere.» Drøft påstanden.",
        "«Norge har vært heldig med naturressursene, men det er politikken som har gjort oss rike.» Drøft påstanden.",
        "Eksamensøving: Lag en god problemstilling om framtidens næringsliv i Norge. Skriv tre punkter du ville tatt med."
      ]
    }
  },

  kobletTil: ["sf8-industrielle-revolusjonen", "sf9-globalisering", "sf10-klimaendringer", "sf9-arbeidsliv", "sf8-befolkning-urbanisering", "sf10-norge-etter-1945"],

  kilder: [
    { tittel: "Store norske leksikon: næringsliv i Norge", url: "https://snl.no/n%C3%A6ringsliv_i_Norge" },
    { tittel: "Store norske leksikon: næring (økonomi)", url: "https://snl.no/n%C3%A6ring_-_%C3%B8konomi" },
    { tittel: "Store norske leksikon: Norges konkurransestyrke", url: "https://snl.no/Norges_konkurransestyrke" },
    { tittel: "Store norske leksikon: svart økonomi", url: "https://snl.no/svart_%C3%B8konomi" },
    { tittel: "Store norske leksikon: import", url: "https://snl.no/import" },
    { tittel: "SSB: Sysselsetting etter næring", url: "https://www.ssb.no/arbeid-og-lonn/sysselsetting" },
    { tittel: "SSB: Utenrikshandel", url: "https://www.ssb.no/utenriksokonomi" },
    { tittel: "Norsk Oljemuseum", url: "https://www.norskolje.museum.no/" },
    { tittel: "NDLA: søk på «næringsveier»", url: "https://ndla.no/search?query=n%C3%A6ringsveier" }
  ],

  kontroller: [
    "Andeler sysselsatte i dag (ca. 2–3 % primær, ca. 20 % sekundær, ca. 77 % tertiær) – sjekk siste tall fra SSB.",
    "Ca. 1850: om lag tre av fire i primærnæringene (anslag varierer).",
    "Fiskere: 100 000 i 1950, 11 000 i 2019; industri knapt 8 % av sysselsatte i 2020; oljevirksomheten 36 % av BNP i 2022 (SNL: næringsliv i Norge).",
    "33 % av registrerte virksomheter har ansatte, 0,1 % har over 250 ansatte (SNL).",
    "Om lag en tredel av sysselsatte i offentlig sektor (SSB: ca. 30–32 %).",
    "Dyrket mark 3,5 %, produktiv skog 25,5 % av arealet (SNL).",
    "SN-kode A01.451 sauehold (SNL: næring – økonomi).",
    "Tollrullen 1681 (Danmark-Norge), i kraft til 1797 (SNL: import). Oslo Handelskammer 1908.",
    "Viktigste handelspartnere: EU-land (Tyskland, Sverige, Nederland), Storbritannia, Kina og USA – sjekk mot SSB.",
    "Høy toll på landbruksvarer; lav/ingen toll på industrivarer (EØS fra 1994).",
    "Mva på netthandel fra utlandet fra første krone (VOEC fra 2020).",
    "USA: ekstra toll på import fra Norge fra 2025 (15 % fra august 2025) – sjekk status.",
    "WEF 2019: Norge 17. plass på global konkurranseevne (SNL).",
    "Ekofisk-funnet annonsert desember 1969; produksjon fra 1971. Oljefondet 1990; handlingsregelen 3 %.",
    "Norsk Hydro stiftet 1905 av Sam Eyde og Kristian Birkeland. Farouk al-Kasim født 1934.",
    "Over 80 % bor i tettsteder (SSB, ca. 83 %)."
  ]
};
