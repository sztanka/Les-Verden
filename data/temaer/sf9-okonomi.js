/* Tema: Økonomi – fra lommepenger til statsbudsjett (samfunnsfag – samfunnskunnskap, 9. trinn)
   Formatering: se forklaringen øverst i sf8-industrielle-revolusjonen.js
   Faktagrunnlag: Store norske leksikon (samfunnsøkonomi, økonomisk vekst, arbeidskraft, forbruker,
   inntekt – fri gjenbruk; økonomi, makro- og mikroøkonomi, rente, Statsbudsjettet i Norge, økonomisk
   krise, arbeidsgiver, arbeidstaker, formue – begrenset gjenbruk) – omskrevet med egne ord. */

window.LV = window.LV || {};
window.LV.tema = {
  id: "sf9-okonomi",
  fag: "samfunnsfag",
  trinn: 9,
  sprak: "nb",
  tittel: "Økonomi – fra lommepenger til statsbudsjett",

  ingress: "Hvorfor koster en pizza mer i dag enn for ti år siden? Hvorfor betaler vi skatt, og hvem bestemmer hva skattepengene skal brukes til? Hva er forskjellen på inntekt og formue – og hva skjer hvis du kjøper noe på avbetaling og ikke klarer å betale? Økonomi handler om hvordan vi bruker begrensede ressurser – både i din egen lommebok og i hele samfunnet.",

  maal: [
    "forklare grunnleggende økonomiske begreper som knapphet, inntekt, formue, tilbud og etterspørsel, inflasjon og rente",
    "beskrive hvordan pengene flyter mellom husholdninger, bedrifter, banker og staten, og hva økonomisk vekst og økonomiske kriser er",
    "gjøre rede for skatt og statsbudsjettet, og hvordan budsjettet blir til",
    "forklare rettighetene du har som arbeidstaker og forbruker",
    "drøfte valg i personlig økonomi, som sparing, lån og forbruk, og hvordan man kan unngå gjeldsproblemer"
  ],

  startsporsmal: "Hvis du fikk 10 000 kroner i dag, hva ville du gjort med dem? Ville du brukt, spart eller gitt bort pengene?",

  avsnitt: [
    /* ---------- DEL 1 ---------- */
    {
      del: "Grunnbegreper",
      tittel: "Hva er økonomi?",
      tekst: [
        "Ordet økonomi kommer fra de greske ordene «oikos», som betyr «hus», og «nomos», som betyr «lov» eller «lære». Opprinnelig betydde det altså «læren om husholdningen». [[Økonomi|økonomi]] handler om hvordan mennesker, bedrifter og stater bruker ressursene sine. Ressursene er alltid begrenset: Vi har ikke uendelig med penger, tid, råvarer eller arbeidskraft. Dette kalles [[knapphet]], og derfor må vi hele tiden velge.",
        "Når du velger å bruke lommepengene på en kinobillett, kan du ikke bruke de samme pengene på en genser. Det du gir opp når du velger noe, kalles [[alternativkostnad]]. Både du, kommunen og staten må tenke på alternativkostnaden: Bruker kommunen penger på en ny svømmehall, er det penger som ikke går til skolen.",
        "Faget som studerer økonomi, kalles **samfunnsøkonomi**. Det deles ofte i to. [[Mikroøkonomi]] handler om valgene til enkeltpersoner og enkeltbedrifter, for eksempel hvordan prisen på én vare blir bestemt. [[Makroøkonomi]] handler om økonomien i hele landet, for eksempel arbeidsledighet, prisvekst og økonomisk vekst."
      ],
      lett: [
        "**Økonomi** handler om hvordan vi bruker penger, tid og andre ressurser. Ressursene er begrenset – det kalles **knapphet**. Derfor må vi velge. Det du gir opp når du velger, kalles **alternativkostnad**. **Mikroøkonomi** handler om enkeltpersoner og bedrifter, og **makroøkonomi** om hele landet."
      ]
    },
    {
      del: "Grunnbegreper",
      tittel: "Inntekt, forbruk og formue",
      tekst: [
        "[[Inntekt]] er det du får inn i en periode, for eksempel i løpet av et år. Den største inntekten for de fleste er **lønn** fra arbeid. Men det finnes også andre typer: **kapitalinntekt** er renter fra sparing og utbytte fra aksjer, **næringsinntekt** er det en selvstendig næringsdrivende tjener, og **overføringer** er for eksempel pensjon, trygd, barnetrygd – eller lommepenger.",
        "Inntekten før skatt kalles **bruttoinntekt**. Det du har igjen etter skatt, kalles [[disponibel inntekt]]. Det er viktig å skille mellom **nominell inntekt**, som er antallet kroner, og [[realinntekt]], som viser hva du faktisk kan kjøpe for pengene. Hvis lønna di øker med tre prosent, men prisene også stiger med tre prosent, har du ikke fått bedre råd.",
        "[[Formue]] er alt du eier – penger i banken, aksjer, bolig og bil – minus det du skylder. Formue er altså noe man **har**, mens inntekt er noe man **får**. Inntekt som ikke blir brukt, blir til formue."
      ],
      lett: [
        "**Inntekt** er det du får inn, for eksempel lønn, pensjon eller lommepenger. Det du har igjen etter skatt, kalles **disponibel inntekt**. **Formue** er alt du eier, minus det du skylder. Inntekt er noe du **får**, formue er noe du **har**."
      ],
      stoppOgTenk: "Hvorfor er det ikke nok å vite hvor mange kroner noen tjener, for å vite om de har god råd?"
    },
    {
      del: "Grunnbegreper",
      tittel: "Tilbud og etterspørsel",
      tekst: [
        "I en [[markedsøkonomi]] bestemmes mange priser av [[tilbud og etterspørsel]]. Hvis mange vil kjøpe en vare (høy etterspørsel) og det finnes lite av den (lavt tilbud), stiger prisen. Det er derfor konsertbilletter til populære artister blir dyre, og hvorfor jordbær er billigere midt i sesongen enn tidlig på sommeren.",
        "Når prisen stiger, vil flere bedrifter ofte produsere varen, og noen kunder slutter å kjøpe. Da kan prisen gå ned igjen. På denne måten fungerer prisen som et signal som styrer hva som blir produsert. Men markedet løser ikke alt. Derfor har vi en [[blandingsøkonomi]] i Norge, der både markedet og det offentlige spiller en viktig rolle. Staten har for eksempel ansvar for skole, helse og veier.",
        "Norsk økonomi blir også kalt en **forhandlingsøkonomi**, fordi mye av den økonomiske politikken og lønningene blir bestemt gjennom forhandlinger mellom staten, arbeidsgiverne og fagforeningene."
      ],
      lett: [
        "Mange priser bestemmes av **tilbud og etterspørsel**. Hvis mange vil kjøpe noe og det finnes lite av det, blir prisen høy. Norge har **blandingsøkonomi**: Både markedet og staten styrer. Staten har ansvar for skole, helse og veier."
      ],
      stoppOgTenk: "Hvorfor tror du staten og ikke markedet har ansvar for skolen i Norge?"
    },

    /* ---------- DEL 2 ---------- */
    {
      del: "Hvordan økonomien henger sammen",
      tittel: "Det økonomiske kretsløpet",
      tekst: [
        "For å produsere varer og tjenester trengs det tre ting, som kalles **innsatsfaktorer**: [[arbeidskraft]] (folk som jobber), **kapital** (maskiner, bygninger og penger) og **naturressurser**.",
        "Pengene i et samfunn går rundt i et [[kretsløp]]. Husholdningene – altså du og familien din – stiller arbeidskraften sin til rådighet for bedriftene og får lønn. Lønna brukes til å kjøpe varer og tjenester fra bedriftene. Bedriftene bruker pengene til å betale lønn og kjøpe råvarer. Slik går pengene rundt og rundt.",
        "Staten og kommunene er også en del av kretsløpet. De krever inn skatter og avgifter fra husholdninger og bedrifter, og bruker pengene på skoler, sykehus, veier, politi og trygder. Bankene tar imot sparepenger og låner dem ut til andre som vil kjøpe bolig eller starte en bedrift. Og gjennom import og eksport er kretsløpet koblet til resten av verden."
      ],
      lett: [
        "For å produsere varer trengs **arbeidskraft**, **kapital** og **naturressurser**. Pengene går i et **kretsløp**: Folk jobber i bedrifter og får lønn. Lønna brukes til å kjøpe varer fra bedriftene. Staten krever inn skatt og bruker pengene på skoler, sykehus og veier. Bankene låner ut sparepenger."
      ]
    },
    {
      del: "Hvordan økonomien henger sammen",
      tittel: "Arbeidstaker og arbeidsgiver",
      tekst: [
        "En [[arbeidstaker]] er en person som utfører arbeid for en annen og er underordnet den som leder arbeidet. Et annet ord er **ansatt**. Den som ansetter og leder arbeidet, er **arbeidsgiveren**. Det kan være en person, en bedrift, en kommune eller staten.",
        "Arbeidstakere er beskyttet av **arbeidsmiljøloven**. Alle som jobber, skal ha en **skriftlig arbeidsavtale**, også når det er en sommerjobb eller en deltidsjobb i butikk. Hovedregelen er at man skal ha **fast ansettelse**. Unge under 18 år har egne regler om hvor mye og når de kan jobbe.",
        "En arbeidstaker er noe annet enn en **oppdragstaker** – en som jobber for andre uten å være ansatt, for eksempel som frilanser eller matbud på oppdrag. Oppdragstakere har mye svakere rettigheter, for eksempel når det gjelder sykepenger og oppsigelse. Siden 2024 sier loven at man skal regnes som arbeidstaker med mindre det er helt klart at man er oppdragstaker."
      ],
      lett: [
        "En **arbeidstaker** er en som jobber for en arbeidsgiver. Arbeidstakere er beskyttet av arbeidsmiljøloven. Alle skal ha en **skriftlig arbeidsavtale**, også i en sommerjobb. Unge under 18 år har egne regler for arbeidstid. En **oppdragstaker** jobber uten å være ansatt og har svakere rettigheter."
      ],
      stoppOgTenk: "Du får tilbud om sommerjobb, men arbeidsgiveren sier at dere ikke trenger noen arbeidsavtale. Hva gjør du?"
    },
    {
      del: "Hvordan økonomien henger sammen",
      tittel: "Økonomisk vekst og BNP",
      tekst: [
        "[[Bruttonasjonalprodukt]] – **BNP** – er verdien av alle varene og tjenestene som blir produsert i et land i løpet av et år. Når BNP øker, sier vi at det er [[økonomisk vekst]]. Deler vi BNP på antall innbyggere, får vi **BNP per innbygger**, som ofte brukes for å sammenligne hvor rike land er.",
        "Før 1800-tallet var den økonomiske veksten lav og ujevn i alle samfunn. De siste 200 årene har veksten vært høyere og mer stabil enn noen gang før – først i vestlige land, senere også i mange land i Asia. Dette kalles **moderne økonomisk vekst**, og den har gitt mye bedre levekår for svært mange mennesker. Siden 1945 har høy og stabil vekst vært et av de viktigste målene for politikken i de fleste land.",
        "Men veksten har også skapt problemer. Mer produksjon og forbruk har ført til forurensning, store klimautslipp og press på naturen. Mange spør derfor om veksten kan fortsette som før, eller om vi må tenke nytt – for eksempel med «grønn vekst» eller mindre forbruk."
      ],
      lett: [
        "**BNP** er verdien av alt som produseres i et land på et år. Når BNP øker, er det **økonomisk vekst**. De siste 200 årene har veksten gitt mye bedre levekår. Men veksten har også ført til forurensning og klimautslipp."
      ]
    },
    {
      del: "Hvordan økonomien henger sammen",
      tittel: "Kriser og konjunkturer",
      tekst: [
        "Økonomien går i bølger. Gode tider med høy vekst og lav arbeidsledighet kalles **høykonjunktur**, og dårlige tider kalles **lavkonjunktur**. Svingningene kalles [[konjunkturer]].",
        "En [[økonomisk krise]] er når de økonomiske forholdene blir mye dårligere. Ofte faller BNP, prisene på aksjer og boliger faller, arbeidsledigheten stiger, og det blir dyrt eller vanskelig å låne penger. Kjente eksempler er krakket på **Wall Street i 1929**, som førte til den store depresjonen i 1930-årene, og **finanskrisen i 2008–2009**. Norge hadde også en alvorlig **bankkrise** rundt 1990, og under koronapandemien i 2020 ble mange permittert.",
        "Den britiske økonomen **John Maynard Keynes** mente at staten burde bruke mer penger i dårlige tider for å holde folk i arbeid, og spare i gode tider. Dette kalles **motkonjunkturpolitikk**, og det er fortsatt en viktig del av den økonomiske politikken i Norge."
      ],
      lett: [
        "Økonomien går i bølger: gode tider (**høykonjunktur**) og dårlige tider (**lavkonjunktur**). I en **økonomisk krise** mister mange jobben, og det blir vanskelig å låne penger. Kjente kriser er krakket i 1929 og finanskrisen i 2008. Staten kan bruke mer penger i dårlige tider for å hjelpe."
      ]
    },

    /* ---------- DEL 3 ---------- */
    {
      del: "Staten og økonomien",
      tittel: "Skatt og avgifter",
      tekst: [
        "[[Skatt|skatt]] er penger vi betaler til fellesskapet. De fleste voksne betaler skatt av inntekten sin, og noen betaler også **formuesskatt** av det de eier. I Norge er inntektsskatten [[progressiv|progressiv skatt]]: Jo mer man tjener, desto større andel av inntekten betaler man i skatt. Bedriftene betaler skatt av overskuddet sitt og **arbeidsgiveravgift** for de ansatte.",
        "I tillegg betaler vi **merverdiavgift** (moms) på det meste vi kjøper, vanligvis 25 prosent og 15 prosent på mat. Det finnes også særavgifter på blant annet drivstoff, alkohol og tobakk.",
        "Skatten har flere formål. Den skal skaffe penger til fellesskapet, den kan **jevne ut forskjeller** mellom rike og fattige, og avgifter kan **påvirke hva vi gjør** – for eksempel få folk til å kjøre mindre bil eller røyke mindre."
      ],
      lett: [
        "**Skatt** er penger vi betaler til fellesskapet. I Norge betaler de som tjener mest, en større andel i skatt. Det kalles **progressiv skatt**. Vi betaler også **moms** på det meste vi kjøper. Skatt gir penger til fellesskapet og kan jevne ut forskjeller."
      ],
      stoppOgTenk: "Er det rettferdig at de som tjener mest, betaler en større andel i skatt? Hvorfor eller hvorfor ikke?"
    },
    {
      del: "Staten og økonomien",
      tittel: "Statsbudsjettet",
      tekst: [
        "[[Statsbudsjettet]] er planen for statens inntekter og utgifter for neste år. Regjeringen jobber med budsjettet i nesten et helt år. I begynnelsen av oktober legger finansministeren fram forslaget i Stortinget og holder **finanstalen**. Forslaget kalles «**gul bok**» fordi forsiden er gul. Så diskuterer og forhandler partiene på Stortinget i to måneder. Hvis regjeringen ikke har flertall alene, må den bli enig med andre partier. Budsjettet blir vedtatt i desember og gjelder fra 1. januar. Det vedtatte budsjettet kalles «**blå bok**». I mai hvert år blir budsjettet justert i **revidert nasjonalbudsjett**.",
        "Omtrent tre firedeler av statens inntekter kommer fra skatter og avgifter, som inntektsskatt, arbeidsgiveravgift og moms. Rundt en firedel kommer fra **oljefondet**. **Handlingsregelen** fra 2001 sier at staten over tid bare skal bruke omtrent tre prosent av fondet hvert år, slik at pengene skal vare også for framtidige generasjoner.",
        "Den største utgiften, omtrent en tredel, er **folketrygden**. Om lag halvparten av den er alderspensjon, en femdel er uføretrygd og en tidel er sykepenger. Andre store utgifter er penger til kommunene og fylkene, sykehusene, forsvaret, samferdsel og utdanning. Budsjettet regnes som den viktigste beslutningen Stortinget tar hvert år."
      ],
      utfordring: [
        "Siden 2022 legges det også fram en «**grønn bok**» sammen med statsbudsjettet. Den viser hvordan Norge ligger an til å nå klimamålene. Sammen med budsjettet legger regjeringen også fram **nasjonalbudsjettet**, som forklarer hvordan det går med norsk økonomi og hvilke vurderinger som ligger bak forslaget. Opposisjonspartiene lager sine egne alternative budsjetter. Der viser de hvordan de ville prioritert pengene – det er en god måte å se forskjellene mellom partiene på. Det norske statsbudsjettet er et av de mest detaljerte i verden, og det gir Stortinget stor makt over hva pengene brukes til."
      ],
      lett: [
        "**Statsbudsjettet** er statens plan for inntekter og utgifter neste år. Regjeringen legger fram forslaget i oktober, og Stortinget vedtar det i desember. Omtrent tre firedeler av pengene kommer fra skatter og avgifter, og en firedel fra oljefondet. Den største utgiften er **folketrygden**, som betaler pensjon, uføretrygd og sykepenger."
      ],
      stoppOgTenk: "Hvis du var finansminister og fikk én milliard kroner ekstra, hva ville du brukt dem på? Hva er alternativkostnaden?"
    },
    {
      del: "Staten og økonomien",
      tittel: "Inflasjon og rente",
      tekst: [
        "[[Inflasjon|inflasjon]] betyr at prisene generelt stiger, slik at du får mindre for de samme pengene. Hvis inflasjonen er 4 prosent, koster en handlekurv som kostet 1000 kroner i fjor, nå 1040 kroner. Litt inflasjon er normalt, men høy inflasjon gjør at folk får dårligere råd.",
        "[[Renten|rente]] er prisen på å låne penger – eller det du får betalt for å la banken låne pengene dine. Renten oppgis vanligvis i prosent per år. **Norges Bank** prøver å holde inflasjonen rundt 2 prosent ved å styre **styringsrenten**. Når Norges Bank setter opp renten, blir det dyrere å låne, og folk og bedrifter bruker mindre penger. Da blir det mindre press på prisene.",
        "Etter koronapandemien og krigen i Ukraina steg prisene kraftig, og renten ble satt opp mange ganger i 2022 og 2023. Mange familier med boliglån fikk det trangere, mens de som hadde penger i banken, fikk mer i renter."
      ],
      lett: [
        "**Inflasjon** betyr at prisene stiger, slik at pengene blir mindre verdt. **Rente** er prisen for å låne penger. Norges Bank setter opp renten når prisene stiger for fort. Da blir det dyrere å låne, og folk bruker mindre penger."
      ]
    },

    /* ---------- DEL 4 ---------- */
    {
      del: "Din egen økonomi",
      tittel: "Budsjett og sparing",
      tekst: [
        "Et [[budsjett]] er en oversikt over inntekter og utgifter. Med et budsjett kan du se hvor pengene dine går, og planlegge å spare til noe du ønsker deg. En god huskeregel er å sette av litt hver gang du får penger – før du begynner å bruke dem.",
        "Når du sparer i banken, får du renter. Neste år får du renter også av rentene – dette kalles [[rentes rente]]. Setter du inn 1000 kroner med 5 prosent rente, har du rundt 1630 kroner etter ti år og over 4300 kroner etter 30 år, uten å sette inn mer. Jo tidligere du begynner å spare, desto mer hjelper rentes rente deg.",
        "Noen voksne sparer også i aksjer og fond, som kan gi høyere avkastning, men som også kan tape seg i verdi. Jo høyere mulig avkastning, desto høyere risiko. Vær skeptisk hvis noen lover deg rask og sikker gevinst – det er et vanlig kjennetegn på svindel."
      ],
      lett: [
        "Et **budsjett** er en oversikt over inntekter og utgifter. Sett av litt hver gang du får penger. I banken får du renter – og neste år renter av rentene. Det kalles **rentes rente**. Vær skeptisk hvis noen lover rask og sikker gevinst."
      ]
    },
    {
      del: "Din egen økonomi",
      tittel: "Du som forbruker",
      tekst: [
        "En [[forbruker]] er en privatperson som kjøper varer og tjenester til eget bruk fra en bedrift. Fordi bedriftene ofte vet mer og har mer makt enn kundene, gir loven forbrukere egne rettigheter som butikkene ikke kan avtale seg bort fra.",
        "Hvis en vare er ødelagt eller har en feil, kan du **reklamere**. Etter forbrukerkjøpsloven har du som hovedregel to års reklamasjonsfrist, og fem år for ting som skal vare mye lenger, som en vaskemaskin eller en mobiltelefon. Handler du på nett, har du **angrerett** i 14 dager. Det betyr at du kan ombestemme deg og sende varen tilbake.",
        "**Forbrukerrådet** hjelper forbrukere som har problemer med en kjøpt vare eller tjeneste, og tester produkter. **Forbrukertilsynet** passer på at bedriftene følger reglene for markedsføring og ikke lurer kundene."
      ],
      lett: [
        "En **forbruker** er en som kjøper varer til seg selv. Hvis en vare har feil, kan du **reklamere** – som regel i to år. Handler du på nett, har du **angrerett** i 14 dager. **Forbrukerrådet** kan hjelpe deg hvis du har problemer med noe du har kjøpt."
      ],
      stoppOgTenk: "Hodetelefonene du kjøpte for et år siden, slutter å virke. Butikken sier at garantien bare var på seks måneder. Hva vil du si?"
    },
    {
      del: "Din egen økonomi",
      tittel: "Lån, kreditt og gjeld",
      tekst: [
        "Å låne penger kan være lurt, for eksempel for å kjøpe en bolig eller ta utdanning. Men lån må betales tilbake med renter. [[Forbrukslån|forbrukslån]] og kredittkort har ofte svært høye renter. Tilbud som «kjøp nå, betal senere» kan gjøre at man handler mer enn man har råd til.",
        "Se alltid på den [[effektive renten|effektiv rente]], ikke bare den renten som står med store bokstaver. Den effektive renten tar med gebyrer og andre kostnader. Et lån på 100 kroner med 5 prosent rente og 5 kroner i gebyr koster deg i virkeligheten 10 prosent.",
        "Hvis man ikke klarer å betale regningene sine, kan gjelden vokse raskt, fordi det kommer renter, gebyrer og inkassosalær i tillegg. Mange unge voksne får betalingsproblemer, ofte på grunn av småkjøp på nett, mobilabonnement og forbrukslån. Det finnes hjelp å få: Alle kommuner har gratis økonomisk rådgivning gjennom NAV. Det viktigste er å ta tak i problemet tidlig."
      ],
      lett: [
        "Lån må betales tilbake med renter. **Forbrukslån** og kredittkort har ofte svært høye renter. Se på den **effektive renten**, som tar med gebyrer. Hvis du ikke betaler regningene, vokser gjelden fort. NAV gir gratis hjelp med økonomien."
      ],
      stoppOgTenk: "Hvorfor tror du «kjøp nå, betal senere» er så fristende? Hvem tjener på det?"
    }
  ],

  tidslinje: [
    { dato: "1776", tekst: "Adam Smith gir ut «Nasjonenes velstand»." },
    { dato: "1816", tekst: "Norges Bank blir opprettet." },
    { dato: "1875", tekst: "Norge innfører kronen som valuta." },
    { dato: "1929", tekst: "Krakket på Wall Street. Den store depresjonen følger." },
    { dato: "1936", tekst: "Keynes gir ut boka som legger grunnlaget for moderne makroøkonomi." },
    { dato: "1967", tekst: "Folketrygden blir innført." },
    { dato: "1970", tekst: "Merverdiavgiften (momsen) blir innført i Norge." },
    { dato: "1972", tekst: "Den første markedsføringsloven og Forbrukerombudet (i dag Forbrukertilsynet)." },
    { dato: "1988–1993", tekst: "Bankkrise i Norge." },
    { dato: "2001", tekst: "Handlingsregelen for bruk av oljepenger og inflasjonsmål for Norges Bank." },
    { dato: "2002", tekst: "Forbrukerkjøpsloven gir forbrukere sterke rettigheter." },
    { dato: "2008–2009", tekst: "Den internasjonale finanskrisen." },
    { dato: "2020", tekst: "Koronapandemien. Mange blir permittert, og staten bruker mye penger for å holde økonomien i gang." },
    { dato: "2022–2023", tekst: "Høy prisvekst i Norge, og Norges Bank setter opp renten mange ganger." }
  ],

  personer: [
    { navn: "Adam Smith", levde: "1723–1790", rolle: "Skotsk filosof og økonom", tekst: "Han blir ofte kalt den moderne økonomiens far. I boka «Nasjonenes velstand» fra 1776 beskrev han hvordan markedet kan styre produksjonen gjennom tilbud og etterspørsel, som om det var styrt av «en usynlig hånd»." },
    { navn: "John Maynard Keynes", levde: "1883–1946", rolle: "Britisk økonom", tekst: "Mange regner ham som makroøkonomiens far. Under den store depresjonen på 1930-tallet argumenterte han for at staten burde bruke mer penger i dårlige tider for å skape arbeidsplasser. Ideene hans fikk stor betydning etter andre verdenskrig." },
    { navn: "Ragnar Frisch", levde: "1895–1973", rolle: "Norsk økonom", tekst: "Han var med på å grunnlegge faget økonometri, som bruker matematikk og statistikk for å forstå økonomien. Han fant også på ordene mikroøkonomi og makroøkonomi. I 1969 fikk han, sammen med en nederlandsk økonom, den aller første økonomiprisen til minne om Alfred Nobel." }
  ],

  ord: {
    "økonomi": "Hvordan mennesker, bedrifter og stater bruker begrensede ressurser som penger, tid og råvarer.",
    "knapphet": "At ressursene finnes i begrenset mengde, slik at man må prioritere hvordan de skal brukes.",
    "alternativkostnad": "Det du gir opp når du velger noe annet.",
    "Mikroøkonomi": "Den delen av økonomifaget som handler om valgene til enkeltpersoner og enkeltbedrifter.",
    "Makroøkonomi": "Den delen av økonomifaget som handler om økonomien i hele landet, som prisvekst, arbeidsledighet og BNP.",
    "Inntekt": "Det en person eller husholdning får inn i en periode, for eksempel lønn, renter, pensjon eller trygd.",
    "disponibel inntekt": "Inntekten etter at skatten er trukket fra.",
    "realinntekt": "Inntekten justert for prisendringer – altså hva du faktisk kan kjøpe for pengene.",
    "Formue": "Verdien av alt du eier, minus gjelden din.",
    "markedsøkonomi": "En økonomi der tilbud og etterspørsel i markedet bestemmer det meste av hva som produseres og hva det koster.",
    "tilbud og etterspørsel": "Hvor mye som finnes av en vare (tilbud), og hvor mye folk vil kjøpe (etterspørsel). Sammen påvirker de prisen.",
    "blandingsøkonomi": "En økonomi der både markedet og staten styrer, slik som i Norge.",
    "arbeidskraft": "Menneskers evne til å arbeide. Sammen med kapital og naturressurser er det en av innsatsfaktorene i produksjonen.",
    "kretsløp": "Måten penger, varer og arbeid flyter mellom husholdninger, bedrifter, banker og staten.",
    "arbeidstaker": "En som utfører arbeid for en arbeidsgiver og er underordnet den som leder arbeidet. Et annet ord er ansatt.",
    "Bruttonasjonalprodukt": "BNP – verdien av alle varer og tjenester som produseres i et land i løpet av et år.",
    "økonomisk vekst": "Når produksjonen av varer og tjenester i et land øker.",
    "konjunkturer": "Svingningene i økonomien mellom gode tider (høykonjunktur) og dårlige tider (lavkonjunktur).",
    "økonomisk krise": "Når de økonomiske forholdene blir mye dårligere, ofte med fall i BNP og økt arbeidsledighet.",
    "skatt": "Penger innbyggere og bedrifter betaler til staten og kommunen for å finansiere fellesskapet.",
    "progressiv skatt": "Et skattesystem der de som tjener mer, betaler en større andel av inntekten i skatt.",
    "Statsbudsjettet": "Statens plan for inntekter og utgifter for ett år, vedtatt av Stortinget.",
    "inflasjon": "Når prisene generelt stiger, slik at pengene blir mindre verdt.",
    "rente": "Prisen for å låne penger, eller det du får betalt for å spare penger i banken.",
    "budsjett": "En oversikt over planlagte inntekter og utgifter.",
    "rentes rente": "At du får renter også av rentene du har fått tidligere, slik at sparepengene vokser raskere og raskere.",
    "forbruker": "En privatperson som kjøper varer eller tjenester til eget bruk fra en bedrift.",
    "forbrukslån": "Lån uten sikkerhet, ofte med høy rente, som brukes til å kjøpe varer og tjenester.",
    "effektiv rente": "Den faktiske renten på et lån når gebyrer og andre kostnader er tatt med."
  },

  sammendrag: [
    "Økonomi handler om å bruke begrensede ressurser. Alt har en alternativkostnad.",
    "Inntekt er det du får, formue er det du har. Realinntekten viser hva du faktisk kan kjøpe.",
    "Tilbud og etterspørsel bestemmer mange priser. Norge har blandingsøkonomi.",
    "Penger går i et kretsløp mellom husholdninger, bedrifter, banker og stat.",
    "Arbeidstakere har rett til skriftlig arbeidsavtale og er beskyttet av arbeidsmiljøloven.",
    "BNP måler produksjonen i et land. Økonomien svinger mellom gode og dårlige tider, og kan rammes av kriser.",
    "Skatt finansierer fellesskapet. Regjeringen legger fram statsbudsjettet i oktober, og Stortinget vedtar det i desember.",
    "Norges Bank bruker renten for å holde inflasjonen nede.",
    "Lag budsjett, spar tidlig, kjenn rettighetene dine som forbruker og vær forsiktig med forbrukslån."
  ],

  oppgaver: {
    1: {
      finn: [
        "Hva betyr ordet økonomi opprinnelig?",
        "Hva er forskjellen på inntekt og formue?",
        "Hvem vedtar statsbudsjettet, og når?",
        "Hvor lenge har du angrerett når du handler på nett?"
      ],
      forsta: [
        "Forklar med egne ord hva inflasjon er.",
        "Gi et eksempel på alternativkostnad fra ditt eget liv.",
        "Forklar hva rentes rente betyr."
      ],
      diskuter: [
        { tekst: "Lag et enkelt budsjett for en måned for en 15-åring. Hvilke inntekter og utgifter tok dere med?", partner: true }
      ]
    },
    2: {
      finn: [
        "Finn fire ulike typer inntekt.",
        "Finn tre ting staten bruker skattepenger på, og to steder statens inntekter kommer fra.",
        "Finn tre grunner til at unge kan få gjeldsproblemer."
      ],
      forsta: [
        "Forklar hvordan tilbud og etterspørsel påvirker prisen på en vare.",
        "Forklar hvorfor Norges Bank setter opp renten når prisene stiger raskt.",
        "Forklar forskjellen på en arbeidstaker og en oppdragstaker. Hvorfor er forskjellen viktig?"
      ],
      diskuter: [
        { tekst: "Bør det være forbudt å reklamere for forbrukslån og «kjøp nå, betal senere»? Diskuter.", partner: true },
        { tekst: "Budsjettspill: Dere er en regjering med én ekstra milliard. Velg tre ting å bruke pengene på, og forklar alternativkostnaden.", partner: true }
      ]
    },
    3: {
      finn: [
        "Bruk minst tre avsnitt til å forklare hvordan økonomien i et land henger sammen."
      ],
      forsta: [
        "Forklar hvordan en renteøkning kan påvirke en familie med boliglån, en bedrift og en pensjonist med sparepenger.",
        "Forklar hvordan statsbudsjettet blir til, fra regjeringen begynner å jobbe til det blir vedtatt."
      ],
      diskuter: [
        "«Økonomisk vekst er nødvendig for velferden.» Drøft påstanden, også med tanke på klima og miljø.",
        "«Det viktigste du kan lære på skolen, er å styre din egen økonomi.» Drøft påstanden.",
        "Eksamensøving: Lag en god problemstilling om ungdom og personlig økonomi. Skriv tre punkter du ville tatt med."
      ]
    }
  },

  kobletTil: ["sf9-arbeidsliv", "sf9-naeringsveier", "sf9-fattigdom-ulikhet", "sf9-mellomkrigstiden", "sf9-globalisering", "sf8-demokratiet-i-norge"],

  kilder: [
    { tittel: "Store norske leksikon: samfunnsøkonomi", url: "https://snl.no/samfunns%C3%B8konomi" },
    { tittel: "Store norske leksikon: Statsbudsjettet i Norge", url: "https://snl.no/Statsbudsjettet_i_Norge" },
    { tittel: "Store norske leksikon: inntekt", url: "https://snl.no/inntekt" },
    { tittel: "Store norske leksikon: økonomisk vekst", url: "https://snl.no/%C3%B8konomisk_vekst" },
    { tittel: "Store norske leksikon: forbruker", url: "https://snl.no/forbruker" },
    { tittel: "Statsbudsjettet.no", url: "https://www.statsbudsjettet.no/" },
    { tittel: "Norges Bank: pengepolitikk", url: "https://www.norges-bank.no/tema/pengepolitikk/" },
    { tittel: "Forbrukerrådet", url: "https://www.forbrukerradet.no/" },
    { tittel: "Finansportalen", url: "https://www.finansportalen.no/" },
    { tittel: "NDLA: søk på «personlig økonomi»", url: "https://ndla.no/search?query=personlig+%C3%B8konomi" }
  ],

  kontroller: [
    "Norges Bank opprettet 1816; kronen innført 1875 (myntunionen).",
    "Merverdiavgift innført 1.1.1970; generell sats 25 % (mat 15 %).",
    "Folketrygden 1.1.1967. Markedsføringsloven og Forbrukerombudet 1972; Forbrukerombudet ble Forbrukertilsynet fra 2021.",
    "Inflasjonsmål fra 2001 (2,5 %), endret til 2 % i 2018. Handlingsregelen fra 2001, i dag 3 %.",
    "Statsbudsjettet: framlegg innen seks dager etter Stortingets åpning i oktober; finansinnstilling 30. november; vedtak i desember (SNL).",
    "Inntekter: ca. 3/4 skatter og avgifter, ca. 1/4 fra oljefondet; utgifter: folketrygden ca. 1/3, hvorav alderspensjon ca. halvparten, uføre ca. 1/5, sykepenger ca. 1/10 (SNL, statsbudsjettet 2026).",
    "Grønn bok fra 2022 (SNL).",
    "Arbeidstakerbegrepet presisert i arbeidsmiljøloven fra 1.1.2024 (SNL).",
    "Reklamasjonsfrist 2/5 år (forbrukerkjøpsloven § 27); angrerett 14 dager (angrerettloven).",
    "Rentes rente: 1000 kr × 1,05^10 ≈ 1629 kr; × 1,05^30 ≈ 4322 kr.",
    "Bankkrisen i Norge 1988–1993.",
    "Ragnar Frisch innførte begrepene mikro- og makroøkonomi (1933). Frisch og Tinbergen fikk den første økonomiprisen i 1969.",
    "Gratis økonomisk rådgivning gjennom NAV-kontorene (og NAVs telefon 55 55 33 39).",
    "Sjekk at kildelenkene fungerer."
  ]
};
