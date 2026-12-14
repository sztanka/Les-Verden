/* Tema: FN og menneskerettighetene (samfunnsfag, 10. trinn)
   Formatering: se forklaringen øverst i sf8-industrielle-revolusjonen.js
   Faktagrunnlag: Store norske leksikon (FNs sikkerhetsråd, FNs generalforsamling, Den internasjonale
   domstol, ECOSOC, FNs sekretariat, Tilsynsrådet – fri gjenbruk; FN, FN-pakten, menneskerettigheter,
   Verdenserklæringen, folkerett, Norges forhold til FN, FNs fredsbevarende operasjoner, UNICEF, WHO,
   UNHCR, FNs bærekraftsmål, internasjonal organisasjon – begrenset gjenbruk) og un.org / UN News
   (desember 2026) – alt omskrevet med egne ord. */

window.LV = window.LV || {};
window.LV.tema = {
  id: "sf10-fn-menneskerettigheter",
  fag: "samfunnsfag",
  trinn: 10,
  sprak: "nb",
  tittel: "FN og menneskerettighetene",

  ingress: "Etter to verdenskriger på 30 år ville verdens ledere skape en organisasjon som kunne bevare freden. Resultatet ble De forente nasjoner – FN. Tre år senere vedtok FN verdenserklæringen om menneskerettighetene, som slår fast at alle mennesker er født frie og med samme menneskeverd. I dag er nesten alle verdens land med i FN. Men hvordan fungerer FN egentlig, hvem bestemmer der – og hvorfor sier mange at FN er i krise?",

  maal: [
    "forklare hvorfor FN ble opprettet, og hva FN-pakten sier om FNs mål og prinsipper",
    "beskrive FNs hovedorganer og noen av FNs særorganisasjoner, og forklare hvordan vetoretten virker",
    "gjøre rede for hva menneskerettighetene er, og forklare forskjellen på en erklæring og en konvensjon",
    "beskrive Norges rolle i FN",
    "drøfte styrker og svakheter ved FN og arbeidet for menneskerettighetene i dag"
  ],

  startsporsmal: "Hvilke rettigheter mener du at alle mennesker i verden bør ha, uansett hvor de bor? Og hvem skal passe på at de blir respektert?",

  avsnitt: [
    /* ---------- DEL 1 ---------- */
    {
      del: "Hvorfor FN?",
      tittel: "Aldri mer krig",
      tekst: [
        "Etter første verdenskrig ble **Folkeforbundet** opprettet for å hindre nye kriger. Det klarte det ikke: USA ble aldri med, og Folkeforbundet hadde ingen makt til å stoppe land som Tyskland, Italia og Japan da de angrep andre land på 1930-tallet.",
        "Allerede midt under andre verdenskrig begynte de allierte å planlegge en ny og sterkere organisasjon. I 1941 la USAs president Franklin D. Roosevelt og Storbritannias statsminister Winston Churchill fram Atlanterhavserklæringen om en framtid der alle kunne leve «i frihet fra frykt og nød». Navnet «De forente nasjoner» ble først brukt om de allierte landene i 1942.",
        "Våren 1945 møttes representanter fra 50 land i **San Francisco** og forhandlet fram FNs «grunnlov», **FN-pakten**. Den ble undertegnet 26. juni 1945, og **24. oktober 1945** ble FN formelt opprettet. 51 land var med fra starten, blant dem Norge. I dag har FN 193 [[medlemsland]] – nesten alle verdens stater. Datoen 24. oktober markeres hvert år som FN-dagen.",
        "Den første generalsekretæren i FN var en nordmann: **Trygve Lie**, som hadde vært norsk utenriksminister under krigen."
      ],
      lett: [
        "Etter første verdenskrig ble Folkeforbundet startet, men det klarte ikke å hindre en ny krig. I 1945 møttes 50 land i San Francisco og skrev **FN-pakten**. **24. oktober 1945** ble **FN** opprettet. I dag er 193 land med. Den første lederen av FN var nordmannen **Trygve Lie**."
      ]
    },
    {
      del: "Hvorfor FN?",
      tittel: "FN-pakten – FNs grunnlov",
      tekst: [
        "[[FN-pakten]] er en avtale mellom alle medlemslandene. Den sier hva FN skal arbeide for. Det viktigste målet er å **bevare fred og sikkerhet** i verden. I tillegg skal FN utvikle vennskap mellom land, samarbeide om å løse økonomiske, sosiale og humanitære problemer – som fattigdom, sykdom og analfabetisme – og fremme **menneskerettighetene** for alle, uten forskjell på rase, kjønn, språk eller religion.",
        "Pakten slår også fast noen viktige prinsipper. Alle medlemsland er [[suverene|suverenitet]] og likestilte. Landene skal løse konflikter med fredelige midler og ikke true med eller bruke vold mot hverandre. Og FN skal i utgangspunktet ikke blande seg inn i landenes indre forhold.",
        "FN-pakten er en del av [[folkeretten|folkerett]] – reglene som gjelder mellom land i hele verden. Folkeretten er laget av statene selv, gjennom avtaler (traktater) og gjennom skikker som er fulgt i lang tid. Problemet er at det ikke finnes noe «verdenspoliti» som kan tvinge landene til å følge reglene."
      ],
      lett: [
        "**FN-pakten** er FNs grunnlov. Det viktigste målet er å bevare fred i verden. FN skal også bekjempe fattigdom og sykdom og fremme menneskerettighetene. Alle land er like mye verdt. Landene skal løse konflikter uten vold. FN-pakten er en del av **folkeretten**, reglene som gjelder mellom land."
      ],
      stoppOgTenk: "Det er et prinsipp at FN ikke skal blande seg inn i landenes indre forhold. Når mener du FN likevel bør gripe inn?"
    },

    /* ---------- DEL 2 ---------- */
    {
      del: "Hvordan FN fungerer",
      tittel: "Generalforsamlingen – der alle land møtes",
      tekst: [
        "FN har seks **hovedorganer**. Det største er **Generalforsamlingen**, der alle de 193 medlemslandene er med. Hvert land har én stemme – store som små. Kina med over en milliard innbyggere har like mye å si som Tuvalu med rundt 10 000.",
        "Generalforsamlingen møtes hver høst i FN-bygningen i New York. Den åpner med **generaldebatten**, der statsledere og ministre fra hele verden holder innlegg om det de mener er viktigst. Så diskuteres sakene i seks komiteer, for eksempel om nedrustning, økonomi, menneskerettigheter og FNs budsjett. Vanlige saker avgjøres med flertall, mens viktige saker krever to tredjedels flertall.",
        "Generalforsamlingen vedtar [[resolusjoner|resolusjon]], men de er bare **anbefalinger** og ikke bindende for landene. Likevel betyr de mye, fordi de viser hva verdenssamfunnet mener. Generalforsamlingen bestemmer også FNs budsjett, velger de ikke-faste medlemmene av Sikkerhetsrådet og tar opp nye medlemsland.",
        "Noen områder er ikke fullverdige medlemmer. **Palestina** og **Vatikanstaten** har status som observatører: De kan delta i debattene, men ikke stemme. Kosovo og Taiwan er heller ikke medlemmer."
      ],
      lett: [
        "I **Generalforsamlingen** er alle 193 land med, og hvert land har én stemme. Den møtes hver høst i New York. Generalforsamlingen vedtar **resolusjoner**, men de er bare anbefalinger. Likevel viser de hva verden mener."
      ],
      stoppOgTenk: "Er det rettferdig at et land med 10 000 innbyggere har like mye å si som et land med over en milliard? Hva taler for og imot?"
    },
    {
      del: "Hvordan FN fungerer",
      tittel: "Sikkerhetsrådet og vetoretten",
      tekst: [
        "Den mektigste delen av FN er **Sikkerhetsrådet**, som har hovedansvaret for fred og sikkerhet i verden. Rådet har 15 medlemmer. Fem av dem er **faste**: USA, Russland, Kina, Storbritannia og Frankrike – seiersmaktene fra andre verdenskrig. De ti andre velges av Generalforsamlingen for to år av gangen, med hensyn til en rettferdig fordeling mellom verdensdelene.",
        "Sikkerhetsrådet er det eneste organet i FN som kan ta **bindende** vedtak. Først skal rådet prøve å løse konflikter fredelig, for eksempel gjennom mekling. Hvis det ikke hjelper, kan rådet vedta [[sanksjoner|sanksjon]] – for eksempel stans i handel eller frysing av bankkontoer – og i ytterste fall gi tillatelse til å bruke militær makt.",
        "Et vedtak krever ni stemmer. Men de fem faste medlemmene har [[vetorett]]: Hvis ett av dem stemmer nei, faller forslaget, selv om alle de andre er for. Det betyr at Sikkerhetsrådet i praksis aldri kan vedta tiltak mot en av de fem stormaktene – eller mot deres nære allierte. Russland og Kina har lagt ned veto mot forslag om krigen i Syria, og USA har brukt veto i saker om Israel.",
        "Norge har sittet i Sikkerhetsrådet fem ganger, sist i 2021–2022. Selve møtesalen i FN-bygningen var en gave fra Norge, med et stort veggmaleri av den norske kunstneren Per Krohg."
      ],
      lett: [
        "**Sikkerhetsrådet** skal passe på freden i verden. Det har 15 medlemmer. Fem er faste: USA, Russland, Kina, Storbritannia og Frankrike. Sikkerhetsrådet kan bestemme sanksjoner og i verste fall bruk av militærmakt. Hvert av de fem faste landene kan stoppe et vedtak alene med **vetorett**. Norge har sittet i rådet fem ganger."
      ],
      stoppOgTenk: "Er det rettferdig at fem land har vetorett i Sikkerhetsrådet? Hvorfor tror du det ble slik i 1945?"
    },
    {
      del: "Hvordan FN fungerer",
      tittel: "Generalsekretæren og de andre hovedorganene",
      tekst: [
        "**Sekretariatet** gjør det daglige arbeidet i FN. Det har rundt 36 000 ansatte i New York, Genève, Nairobi, Wien og i felten. De ansatte skal ikke ta ordre fra sine egne land, men arbeide for hele FN. Sjefen er [[generalsekretæren|generalsekretær]], som velges av Generalforsamlingen etter forslag fra Sikkerhetsrådet – og dermed må godtas av alle de fem vetolandene.",
        "Generalsekretæren er FNs ansikt utad og kan be Sikkerhetsrådet ta opp saker som truer freden. Etter Trygve Lie kom blant andre svenske **Dag Hammarskjöld**, som omkom i en flyulykke i Afrika i 1961, og **Kofi Annan** fra Ghana, som fikk Nobels fredspris sammen med FN i 2001. **António Guterres** fra Portugal har vært generalsekretær siden 2017, og perioden hans går ut ved nyttår 2026–2027. Ingen kvinne har noen gang vært generalsekretær.",
        "**Den internasjonale domstolen (ICJ)** i Haag i Nederland avgjør tvister mellom land, for eksempel om grenser til lands og til havs. Den har 15 dommere. Domstolen kan bare dømme i en sak hvis landene har godtatt det. **Det økonomiske og sosiale rådet (ECOSOC)** har 54 medlemmer og samordner FNs arbeid med økonomi, helse og utdanning. Det sjette hovedorganet, **Tilsynsrådet**, skulle hjelpe tidligere kolonier fram mot selvstendighet. Det har ikke hatt oppgaver siden 1994, da det siste området ble selvstendig."
      ],
      lett: [
        "**Generalsekretæren** er sjefen for FNs ansatte og FNs ansikt utad. Den første var Trygve Lie. António Guterres har vært generalsekretær siden 2017. Ingen kvinne har hatt jobben. **Den internasjonale domstolen** i Haag avgjør tvister mellom land."
      ]
    },
    {
      del: "Hvordan FN fungerer",
      tittel: "FN-familien",
      tekst: [
        "Rundt hovedorganene finnes en stor familie av fond, programmer og særorganisasjoner. **UNICEF**, FNs barnefond, ble opprettet i 1946 for å hjelpe barn som var rammet av krigen. I dag arbeider UNICEF med vaksiner, skolegang og beskyttelse av barn i hele verden. **WHO**, Verdens helseorganisasjon, ble grunnlagt i 1948, blant annet etter forslag fra den norske helsedirektøren Karl Evang. WHOs største seier er at sykdommen kopper ble utryddet.",
        "**UNHCR**, FNs høykommissær for flyktninger, skal beskytte flyktninger og finne varige løsninger for dem. UNHCR har fått Nobels fredspris to ganger, i 1954 og 1981. **Verdens matvareprogram (WFP)** deler ut mat i kriser og fikk fredsprisen i 2020. Andre eksempler er UNESCO (utdanning, vitenskap og kultur) og ILO (arbeidsliv).",
        "I 2015 vedtok FN de 17 **bærekraftsmålene**, som skal utrydde fattigdom, bekjempe ulikhet og stoppe klimaendringene innen 2030. Samme år ble **Parisavtalen** om klima inngått gjennom FN. Mye av dette arbeidet er avhengig av frivillige bidrag fra medlemslandene."
      ],
      lett: [
        "FN har mange organisasjoner. **UNICEF** hjelper barn. **WHO** jobber med helse og har utryddet sykdommen kopper. **UNHCR** hjelper flyktninger. **Verdens matvareprogram** gir mat i kriser. I 2015 vedtok FN 17 **bærekraftsmål** for en bedre verden innen 2030."
      ]
    },

    /* ---------- DEL 3 ---------- */
    {
      del: "Menneskerettighetene",
      tittel: "Verdenserklæringen om menneskerettighetene",
      tekst: [
        "Ideen om at alle mennesker har visse rettigheter, er gammel. Den finnes hos filosofer i både Kina og antikkens Hellas, og fikk et gjennombrudd i opplysningstiden, i den amerikanske uavhengighetserklæringen i 1776 og den franske menneskerettighetserklæringen i 1789. Men det var etter Holocaust og grusomhetene under andre verdenskrig at verden ble enig om felles regler.",
        "En komité ledet av **Eleanor Roosevelt**, enken etter president Franklin D. Roosevelt, skrev et utkast. **10. desember 1948** vedtok FNs generalforsamling i Paris **verdenserklæringen om menneskerettighetene**. Ingen land stemte imot. 10. desember er i dag menneskerettighetsdagen – samme dag som Nobels fredspris deles ut i Oslo.",
        "Erklæringen har 30 artikler. Den første sier at alle mennesker er født frie og med samme menneskeverd og menneskerettigheter. [[Menneskerettighetene|menneskerettigheter]] er [[universelle|universell]]: De gjelder for alle mennesker, uansett kjønn, hudfarge, religion, nasjonalitet eller meninger. Erklæringen er oversatt til over 500 språk – flere enn noe annet dokument i verden."
      ],
      lett: [
        "Etter krigen ville verden sikre at alle blir behandlet med respekt. **10. desember 1948** vedtok FN **verdenserklæringen om menneskerettighetene**. Eleanor Roosevelt ledet arbeidet. Den første artikkelen sier at alle mennesker er født frie og med samme verdi. Rettighetene gjelder for alle."
      ]
    },
    {
      del: "Menneskerettighetene",
      tittel: "Ulike typer rettigheter",
      tekst: [
        "Menneskerettighetene deles ofte i to hovedgrupper. **Sivile og politiske rettigheter** beskytter mennesker mot at staten misbruker makten sin. Eksempler er retten til liv, forbud mot tortur og slaveri, ytringsfrihet, religionsfrihet, retten til en rettferdig rettssak og retten til å stemme ved valg.",
        "**Økonomiske, sosiale og kulturelle rettigheter** handler om at staten skal sørge for at folk kan leve et verdig liv. Eksempler er retten til utdanning, helsehjelp, arbeid, mat og et sted å bo. Under den kalde krigen la Vesten mest vekt på de sivile og politiske rettighetene, mens østblokken la mest vekt på de økonomiske og sosiale. I dag er FN enig om at de henger sammen.",
        "Verdenserklæringen er ikke juridisk bindende i seg selv. Derfor har FN senere laget [[konvensjoner|konvensjon]] – avtaler som landene forplikter seg til å følge når de har sluttet seg til dem. De to viktigste kom i 1966, én for hver hovedgruppe av rettigheter. Senere kom blant annet konvensjoner mot rasediskriminering, mot diskriminering av kvinner, mot tortur og om rettighetene til mennesker med nedsatt funksjonsevne."
      ],
      lett: [
        "Noen rettigheter beskytter deg mot staten, som ytringsfrihet, religionsfrihet og forbud mot tortur. Andre handler om et godt liv, som retten til skole, helsehjelp og mat. Verdenserklæringen er ikke en lov. Derfor har FN laget **konvensjoner** – avtaler som landene må følge."
      ],
      stoppOgTenk: "Hva er viktigst: retten til å si hva du mener, eller retten til mat og et sted å bo? Kan man egentlig velge?"
    },
    {
      del: "Menneskerettighetene",
      tittel: "Barnekonvensjonen",
      tekst: [
        "Den konvensjonen som angår deg mest, er **barnekonvensjonen** fra 1989. Den gjelder alle under 18 år og er den menneskerettighetsavtalen som flest land i verden har sluttet seg til.",
        "Barnekonvensjonen bygger på noen grunnprinsipper. **Barnets beste** skal komme først i alle saker som gjelder barn. Alle barn har rett til **ikke å bli diskriminert**. Barn har rett til **liv og utvikling**. Og barn har rett til å **si sin mening og bli hørt** i saker som angår dem. I tillegg har barn blant annet rett til skolegang, helsehjelp, lek og fritid, og til beskyttelse mot vold, overgrep og barnearbeid.",
        "FN har en egen **barnekomité** som følger med på om landene holder det de har lovet. Landene må sende rapporter, og komiteen kommer med kritikk og råd. Barn og unge kan selv være med på å rapportere til komiteen gjennom organisasjoner."
      ],
      lett: [
        "**Barnekonvensjonen** fra 1989 gjelder alle under 18 år. Barnets beste skal komme først. Barn har rett til å si sin mening og bli hørt. Barn har også rett til skole, helsehjelp, lek og beskyttelse mot vold. Nesten alle land i verden har skrevet under."
      ],
      stoppOgTenk: "Hvilken rettighet i barnekonvensjonen tror du er viktigst for deg? Og hvilken tror du blir brutt oftest i verden?"
    },
    {
      del: "Menneskerettighetene",
      tittel: "Hvem passer på menneskerettighetene?",
      tekst: [
        "Når et land slutter seg til en konvensjon, kalles det å **ratifisere** den. Da forplikter landet seg til å følge den. FN har komiteer som overvåker hver av de viktigste konvensjonene, og noen av dem kan ta imot klager fra enkeltpersoner. FN har også en egen **høykommissær for menneskerettigheter**, som har eksistert siden 1993, og et menneskerettighetsråd der landene vurderer hverandre.",
        "I Europa finnes et sterkere system. **Den europeiske menneskerettskonvensjonen (EMK)** fra 1950 er laget av Europarådet. Enkeltpersoner kan klage et land inn for **Den europeiske menneskerettsdomstolen (EMD)** i Strasbourg, og landene må følge dommene.",
        "Også frivillige organisasjoner er viktige. **Amnesty International**, grunnlagt i 1961, arbeider for samvittighetsfanger og mot tortur og dødsstraff. Organisasjoner som Redd Barna, Flyktninghjelpen og Røde Kors hjelper mennesker i krig og nød, og avslører brudd på rettighetene. Men i mange land er det fortsatt farlig å kjempe for menneskerettighetene."
      ],
      lett: [
        "FN har komiteer som passer på at landene følger konvensjonene. I Europa kan enkeltpersoner klage et land inn for **Den europeiske menneskerettsdomstolen**. Organisasjoner som **Amnesty**, Redd Barna og Flyktninghjelpen jobber også for menneskerettighetene."
      ]
    },
    {
      del: "Menneskerettighetene",
      tittel: "Menneskerettighetene i Norge",
      tekst: [
        "Norge har sluttet seg til de aller fleste av FNs menneskerettighetskonvensjoner og til EMK. Gjennom **menneskerettsloven** fra 1999 er flere av dem, blant annet barnekonvensjonen, gjort til norsk lov. I 2014, da Grunnloven fylte 200 år, fikk den et eget kapittel om menneskerettigheter. Der står det blant annet at statens myndigheter skal respektere og sikre menneskerettighetene.",
        "Likevel blir Norge også kritisert. Den europeiske menneskerettsdomstolen har flere ganger dømt Norge i saker om barnevernet. Norge har også fått kritikk for behandlingen av samer, kvener og romfolk i historien, for hvordan asylsøkere er blitt behandlet, og for bruk av isolasjon i fengsler. Menneskerettighetene er ikke noe et land «er ferdig med» – de må hele tiden passes på."
      ],
      lett: [
        "Norge har skrevet under på de viktigste avtalene. Siden 2014 står menneskerettighetene i Grunnloven. Likevel får Norge kritikk, for eksempel i saker om barnevernet og om hvordan samer, romfolk og asylsøkere er blitt behandlet. Menneskerettighetene må passes på hele tiden."
      ]
    },

    /* ---------- DEL 4 ---------- */
    {
      del: "FN i arbeid – og i krise",
      tittel: "Fredsbevarende styrker",
      tekst: [
        "FN har ingen egen hær. Når Sikkerhetsrådet vil sende soldater til et konfliktområde, må medlemslandene stille med dem. Disse [[fredsbevarende|fredsbevarende]] styrkene er kjent for de blå hjelmene og de blå baskerne sine. Den første operasjonen, i 1948, var ubevæpnede observatører som skulle overvåke våpenhvilen mellom Israel og nabolandene. Den første bevæpnede styrken ble sendt til Egypt etter Suezkrisen i 1956.",
        "Fram til 1990 ble det bare satt i gang 18 FN-operasjoner, fordi USA og Sovjetunionen sjelden var enige. Etter den kalde krigen kom det mange flere, særlig i Afrika. Til sammen har over to millioner mennesker fra 125 land tjenestegjort i FNs fredsoperasjoner, blant dem tusenvis av nordmenn, ikke minst i **Libanon**. FNs fredsbevarende styrker fikk Nobels fredspris i 1988.",
        "Det har også gått galt. I **Rwanda** i 1994 ba sjefen for FN-styrken om forsterkninger, men fikk det ikke, og styrken kunne ikke hindre folkemordet. I **Srebrenica** i 1995 klarte ikke FN-soldatene å beskytte de sivile i den «sikre sonen». Etter dette har mange fredsoperasjoner fått i oppdrag å beskytte sivile, med rett til å bruke makt.",
        "I dag har FN bare rundt elleve fredsoperasjoner, og ingen nye er startet siden 2014. Pengemangel har tvunget FN til å kutte rundt en fjerdedel av soldatene og politifolkene. Etter press fra USA vedtok Sikkerhetsrådet at styrken i Libanon, UNIFIL, skal avsluttes ved utgangen av 2026."
      ],
      lett: [
        "FN har ingen egen hær. Medlemslandene sender soldater med blå hjelmer til konfliktområder for å holde fred. Over to millioner mennesker har vært med, også mange nordmenn. FN klarte ikke å stoppe folkemordene i Rwanda og Srebrenica. I dag har FN færre fredsstyrker, fordi det mangler penger."
      ],
      stoppOgTenk: "Bør FN ha sin egen hær, slik Trygve Lie foreslo? Hva kunne vært fordeler og farer med det?"
    },
    {
      del: "FN i arbeid – og i krise",
      tittel: "Norge og FN",
      tekst: [
        "Norge var med og grunnla FN i 1945, og norske regjeringer kaller ofte FN en «hjørnestein» i norsk utenrikspolitikk. For et lite land er det viktig at det finnes internasjonale regler som også de store landene må forholde seg til.",
        "Flere nordmenn har hatt viktige roller i FN. I tillegg til Trygve Lie har **Gro Harlem Brundtland** ledet Verdens helseorganisasjon og en verdenskommisjon som gjorde ordet «bærekraftig utvikling» kjent. **Thorvald Stoltenberg** meklet for FN i krigen på Balkan, og **Jan Egeland** ledet FNs nødhjelpsarbeid.",
        "Norge gir mye penger til FNs organisasjoner, har sendt tusenvis av soldater og politifolk til fredsoperasjoner og var blant landene som tok ledelsen i arbeidet med bærekraftsmålene. Kritikere mener likevel at Norge ikke alltid er like prinsippfast som landet selv hevder – for eksempel når det gjelder våpeneksport eller klimapolitikk."
      ],
      lett: [
        "Norge var med og startet FN i 1945. FN er svært viktig i norsk utenrikspolitikk. Mange nordmenn har hatt viktige jobber i FN, for eksempel Trygve Lie og Gro Harlem Brundtland. Norge gir mye penger til FN og har sendt mange soldater til fredsoperasjoner."
      ]
    },
    {
      del: "FN i arbeid – og i krise",
      tittel: "Kritikk av FN",
      tekst: [
        "FN blir ofte kritisert for å være for svakt. Når en av de fem faste medlemmene i Sikkerhetsrådet bruker vetoretten, blir FN lammet. Russland har for eksempel stoppet vedtak om Syria og om sin egen krig mot Ukraina, og USA har stoppet vedtak om Israel og Palestina. Da USA og allierte gikk til krig mot Irak i 2003 uten vedtak i Sikkerhetsrådet, viste det at stormaktene kan gå forbi FN når de vil.",
        "Mange mener også at Sikkerhetsrådet er utdatert. Det speiler maktforholdene i 1945, ikke i dag. Afrika og Latin-Amerika har ingen faste plasser, og store land som India, Brasil, Tyskland og Japan har krevd å bli faste medlemmer. Men for å endre FN-pakten må alle de fem vetolandene si ja – og ingen av dem vil gi fra seg makt.",
        "Andre peker på at FN er det eneste stedet der nesten alle verdens land møtes og snakker sammen, også når de er fiender. Uten FN ville verden kanskje vært enda farligere. FNs tidligere generalsekretær Dag Hammarskjöld sa det slik: «FN ble ikke skapt for å ta menneskeheten til himmelen, men for å redde den fra helvete.»"
      ],
      lett: [
        "Mange mener at FN er for svakt. Når et av de fem faste landene bruker vetoretten, kan FN ikke gjøre noe. Mange mener også at Sikkerhetsrådet er gammeldags, fordi Afrika og Latin-Amerika ikke har faste plasser. Men FN er det eneste stedet der nesten alle land møtes og snakker sammen."
      ],
      stoppOgTenk: "Hvordan ville du endret Sikkerhetsrådet hvis du fikk bestemme? Hvem burde ha faste plasser?"
    },
    {
      del: "FN i arbeid – og i krise",
      tittel: "FN i dag – i krise?",
      tekst: [
        "I 2025 fylte FN 80 år, men organisasjonen har sjelden vært mer presset. Flere store land betaler ikke det de skal, eller betaler for sent. USA, som tradisjonelt har betalt rundt en fjerdedel av FNs budsjett, har kuttet kraftig i støtten og trukket seg ut av flere FN-organisasjoner. Det har ført til nedskjæringer i alt fra nødhjelp til fredsbevaring.",
        "Samtidig er stormaktene dypt uenige om krigene i verden, og Sikkerhetsrådet klarer sjelden å bli enig. Høsten 2026 skulle rådet foreslå en ny generalsekretær etter Guterres, men i desember var det fortsatt ikke enighet om en kandidat. Mange har tatt til orde for at det nå bør bli en kvinne – for første gang i FNs historie.",
        "Likevel gjør FN hver dag arbeid som sjelden kommer på nyhetene: FN-organisasjoner vaksinerer barn, gir mat til mennesker i krise, hjelper flyktninger, overvåker valg og samler verden om felles mål som bærekraftsmålene. Spørsmålet mange stiller, er ikke om verden trenger FN – men om medlemslandene er villige til å gi FN det som trengs."
      ],
      lett: [
        "FN har store problemer med penger, fordi mange land ikke betaler. USA har kuttet mye i støtten. Stormaktene er ofte uenige. I desember 2026 var det fortsatt ikke valgt en ny generalsekretær. Likevel gjør FN mye viktig arbeid hver dag, for eksempel med vaksiner, mat og flyktninger."
      ],
      stoppOgTenk: "Hva tror du ville skjedd hvis FN ble lagt ned i morgen?"
    }
  ],

  tidslinje: [
    { dato: "1920", tekst: "Folkeforbundet blir opprettet etter første verdenskrig." },
    { dato: "1941", tekst: "Atlanterhavserklæringen: Roosevelt og Churchill legger fram mål for en fredelig verden etter krigen." },
    { dato: "26.6.1945", tekst: "FN-pakten blir undertegnet i San Francisco." },
    { dato: "24.10.1945", tekst: "FN blir opprettet med 51 medlemsland." },
    { dato: "1946", tekst: "Trygve Lie blir FNs første generalsekretær. UNICEF blir opprettet." },
    { dato: "1948", tekst: "WHO blir grunnlagt. FN sender sine første observatører til Midtøsten." },
    { dato: "10.12.1948", tekst: "FN vedtar verdenserklæringen om menneskerettighetene." },
    { dato: "1950", tekst: "Den europeiske menneskerettskonvensjonen blir vedtatt." },
    { dato: "1956", tekst: "FNs første fredsbevarende styrke blir sendt til Egypt etter Suezkrisen." },
    { dato: "1960", tekst: "17 nye land, de fleste i Afrika, blir medlemmer av FN." },
    { dato: "1961", tekst: "Dag Hammarskjöld omkommer i en flyulykke. Amnesty International blir grunnlagt." },
    { dato: "1966", tekst: "FN vedtar de to store konvensjonene om menneskerettigheter." },
    { dato: "1988", tekst: "FNs fredsbevarende styrker får Nobels fredspris." },
    { dato: "1989", tekst: "FN vedtar barnekonvensjonen." },
    { dato: "1994–1995", tekst: "FN klarer ikke å hindre folkemordene i Rwanda og Srebrenica." },
    { dato: "2001", tekst: "FN og generalsekretær Kofi Annan får Nobels fredspris." },
    { dato: "2003", tekst: "USA og allierte går til krig mot Irak uten vedtak i Sikkerhetsrådet." },
    { dato: "2011", tekst: "Sør-Sudan blir FNs medlemsland nummer 193." },
    { dato: "2014", tekst: "Grunnloven får et eget kapittel om menneskerettigheter." },
    { dato: "2015", tekst: "FN vedtar bærekraftsmålene. Parisavtalen om klima blir inngått." },
    { dato: "2021–2022", tekst: "Norge sitter i Sikkerhetsrådet for femte gang." },
    { dato: "2025", tekst: "FN fyller 80 år midt i en økonomisk krise." },
    { dato: "31.12.2026", tekst: "António Guterres' periode som generalsekretær går ut. FN-styrken i Libanon avsluttes." }
  ],

  personer: [
    { navn: "Trygve Lie", levde: "1896–1968", rolle: "FNs første generalsekretær", tekst: "Han var norsk utenriksminister under andre verdenskrig og ble valgt til FNs første generalsekretær i 1946. Han foreslo at FN skulle få sin egen militære styrke. Han gikk av under Koreakrigen, da Sovjetunionen nektet å samarbeide med ham." },
    { navn: "Eleanor Roosevelt", levde: "1884–1962", rolle: "Amerikansk menneskerettighetsforkjemper", tekst: "Hun var gift med president Franklin D. Roosevelt. Etter krigen ledet hun komiteen som skrev FNs verdenserklæring om menneskerettighetene, og hun regnes som en av de viktigste personene bak erklæringen." },
    { navn: "Dag Hammarskjöld", levde: "1905–1961", rolle: "Svensk diplomat, FNs generalsekretær", tekst: "Han var FNs andre generalsekretær fra 1953 og bygde opp FNs fredsbevarende arbeid. Han omkom i en flyulykke i Afrika i 1961, mens han arbeidet for fred i Kongo. Han fikk Nobels fredspris etter sin død." },
    { navn: "Kofi Annan", levde: "1938–2018", rolle: "Generalsekretær fra Ghana", tekst: "Han var FNs generalsekretær fra 1997 til 2006 og den første som hadde arbeidet hele livet i FN. Han og FN fikk Nobels fredspris i 2001 for arbeidet for en bedre organisert og fredeligere verden." },
    { navn: "Gro Harlem Brundtland", levde: "f. 1939", rolle: "Norsk statsminister og leder i FN", tekst: "Hun var Norges første kvinnelige statsminister. Hun ledet FNs verdenskommisjon for miljø og utvikling, som gjorde begrepet «bærekraftig utvikling» kjent, og var senere generaldirektør i Verdens helseorganisasjon." },
    { navn: "António Guterres", levde: "f. 1949", rolle: "FNs generalsekretær 2017–2026", tekst: "Han var statsminister i Portugal og ledet deretter FNs høykommissær for flyktninger i ti år. Som generalsekretær har han særlig advart mot klimaendringene og ledet FN gjennom en tid med kriger og pengemangel." }
  ],

  ord: {
    "medlemsland": "Et land som er medlem av en organisasjon.",
    "FN-pakten": "Avtalen fra 1945 som er FNs «grunnlov». Den sier hva FN skal arbeide for, og hvordan FN er organisert.",
    "suverenitet": "At en stat bestemmer selv over sitt eget område, uten at andre stater kan blande seg inn.",
    "folkerett": "Regler som gjelder mellom stater i hele verden, for eksempel avtaler om krig, menneskerettigheter og handel.",
    "resolusjon": "Et vedtak eller en uttalelse fra en organisasjon som FN.",
    "sanksjon": "Straffetiltak mot et land, for eksempel stans i handel eller frysing av penger.",
    "vetorett": "Retten til å stoppe et vedtak alene, selv om alle andre er for.",
    "generalsekretær": "Lederen for FNs sekretariat og FNs ansikt utad.",
    "menneskerettigheter": "Rettigheter og friheter alle mennesker har fordi de er mennesker.",
    "universell": "Som gjelder for alle, overalt.",
    "konvensjon": "En avtale mellom land som er juridisk bindende for dem som har sluttet seg til den.",
    "fredsbevarende": "Om FN-styrker som skal holde fred mellom partene i en konflikt."
  },

  sammendrag: [
    "FN ble opprettet 24. oktober 1945 for å bevare freden etter andre verdenskrig. I dag har FN 193 medlemsland.",
    "FN-pakten sier at FN skal bevare fred, fremme samarbeid og menneskerettigheter, og at landene skal løse konflikter fredelig.",
    "I Generalforsamlingen har alle land én stemme, men vedtakene er bare anbefalinger.",
    "Sikkerhetsrådet kan ta bindende vedtak. Fem faste medlemmer har vetorett og kan stoppe alle vedtak.",
    "Generalsekretæren leder sekretariatet. FN har også en domstol i Haag og mange organisasjoner, som UNICEF, WHO og UNHCR.",
    "Verdenserklæringen om menneskerettighetene ble vedtatt 10. desember 1948. Konvensjoner, som barnekonvensjonen fra 1989, er bindende for landene.",
    "Norge har gjort mange konvensjoner til norsk lov og fikk et menneskerettighetskapittel i Grunnloven i 2014, men får også kritikk.",
    "FNs fredsbevarende styrker har hjulpet mange land, men har også feilet, som i Rwanda og Srebrenica.",
    "FN blir kritisert for vetoretten og et utdatert Sikkerhetsråd, og er i dag i økonomisk krise. Likevel er FN det eneste stedet der nesten alle land møtes."
  ],

  oppgaver: {
    1: {
      finn: [
        "Når ble FN opprettet, og hvor mange medlemsland har FN i dag?",
        "Hvem var FNs første generalsekretær?",
        "Hvilke fem land er faste medlemmer i Sikkerhetsrådet?",
        "Når ble verdenserklæringen om menneskerettighetene vedtatt?"
      ],
      forsta: [
        "Forklar med egne ord hva vetorett er.",
        "Hva betyr det at menneskerettighetene er universelle?",
        "Nevn tre rettigheter du har etter barnekonvensjonen."
      ],
      diskuter: [
        { tekst: "Velg tre rettigheter fra teksten som du mener er de viktigste. Begrunn valget ditt.", partner: true }
      ]
    },
    2: {
      finn: [
        "Finn tre eksempler på sivile og politiske rettigheter og tre eksempler på økonomiske og sosiale rettigheter.",
        "Finn fire FN-organisasjoner og skriv hva de arbeider med.",
        "Finn to eksempler på at FNs fredsbevarende styrker har lyktes, og to på at de har feilet."
      ],
      forsta: [
        "Forklar forskjellen på Generalforsamlingen og Sikkerhetsrådet.",
        "Forklar forskjellen på en erklæring og en konvensjon.",
        "Forklar hvorfor det er så vanskelig å endre Sikkerhetsrådet."
      ],
      diskuter: [
        { tekst: "Bør vetoretten i Sikkerhetsrådet fjernes? Diskuter argumenter for og imot.", partner: true },
        "Bør FN ha sin egen hær? Diskuter."
      ]
    },
    3: {
      finn: [
        "Bruk minst tre avsnitt og forklar hvorfor FN både kan kalles en suksess og en skuffelse.",
        "Finn ut hvem som blir FNs neste generalsekretær, og hvordan vedkommende ble valgt."
      ],
      forsta: [
        "Forklar hvordan Holocaust og andre verdenskrig påvirket opprettelsen av FN og verdenserklæringen.",
        "Forklar hvorfor FN er så viktig for et lite land som Norge."
      ],
      diskuter: [
        "«FN ble ikke skapt for å ta menneskeheten til himmelen, men for å redde den fra helvete.» Drøft hva Hammarskjöld mente, og om FN har klart oppgaven.",
        "Velg én menneskerettighet og drøft hvordan den blir respektert eller brutt i Norge og i et annet land i dag.",
        { tekst: "Lag et forslag til et nytt og mer rettferdig Sikkerhetsråd. Presenter og forsvar forslaget for en annen gruppe.", partner: true }
      ]
    }
  },

  kobletTil: ["sf10-folkemord", "sf10-andre-verdenskrig", "sf10-holocaust", "sf10-internasjonalt-samarbeid", "sf10-avkolonisering", "sf9-baerekraftsmaal", "sf9-migrasjon-flyktninger", "en9-slavery", "en10-apartheid", "en10-democracy-citizenship"],

  kilder: [
    { tittel: "United Nations (engelsk)", url: "https://www.un.org/en/" },
    { tittel: "FN-sambandet: FN.no", url: "https://www.fn.no/" },
    { tittel: "Store norske leksikon: FN – Forente nasjoner", url: "https://snl.no/FN_-_Forente_nasjoner" },
    { tittel: "Store norske leksikon: FNs sikkerhetsråd", url: "https://snl.no/FNs_sikkerhetsråd" },
    { tittel: "Store norske leksikon: Verdenserklæringen om menneskerettigheter", url: "https://snl.no/Verdenserklæringen_om_menneskerettigheter" },
    { tittel: "Store norske leksikon: Norges forhold til FN", url: "https://snl.no/Norges_forhold_til_FN" },
    { tittel: "UN News: Race for next UN chief (engelsk)", url: "https://news.un.org/en/story/2026/04/1167323" },
    { tittel: "Amnesty International Norge", url: "https://amnesty.no/" }
  ],

  kontroller: [
    "FN-pakten undertegnet 26.6.1945 av 50 stater (Polen senere – 51 grunnleggere); FN opprettet 24.10.1945; 193 medlemmer (Sør-Sudan 2011).",
    "Trygve Lie generalsekretær 1946–1953 (SNL Norges forhold; han trakk seg i november 1952, og Hammarskjöld tok over i april 1953).",
    "Sikkerhetsrådet: 15 medlemmer, 5 faste med vetorett, 10 valgt for to år; Norge medlem fem ganger: 1949–50, 1963–64, 1979–80, 2001–02, 2021–22 (SNL). Sikkerhetsrådssalen gave fra Norge, veggmaleri av Per Krohg.",
    "Sekretariatet ca. 36 000 ansatte (SNL). ICJ 15 dommere i Haag. ECOSOC 54 medlemmer. Tilsynsrådet uten oppgaver siden 1994 (Palau).",
    "Generalsekretærvalget: Guterres' periode går ut 31.12.2026. Per begynnelsen av desember 2026 var Sikkerhetsrådet ikke enig om en kandidat (Washington Post/AP 4.12.2026). OPPDATER når ny generalsekretær er valgt.",
    "Verdenserklæringen 10.12.1948 i Paris, 30 artikler; oversatt til 578 språk per oktober 2026 (SNL) – teksten sier «over 500».",
    "Ingen land stemte imot verdenserklæringen (48 for, 8 avsto) – SNL sier «enstemmig».",
    "Konvensjonene om SP og ØSK 1966; barnekonvensjonen 1989; EMK 1950; høykommissær for menneskerettigheter 1993/1994.",
    "UNICEF 1946; WHO 7.4.1948, Karl Evang en av initiativtakerne; UNHCR fredspris 1954 og 1981; WFP 2020; fredsbevarende styrker 1988.",
    "Fredsoperasjoner: 71 i 1948–2019, over 2 mill. personell fra 125 land (SNL). I dag ca. 11 operasjoner (Lacroix april 2026); ingen nye siden 2014; kutt på rundt 25 %; UNIFIL avsluttes 31.12.2026 (Sikkerhetsrådet august 2025).",
    "SNL skriver Srebrenica-massakren i 1993 – riktig er juli 1995.",
    "USA har tradisjonelt betalt om lag en fjerdedel av FNs ordinære budsjett.",
    "Sitatet tilskrives Dag Hammarskjöld (1954).",
    "Eksemplene på kritikk av Norge – vurder om de passer for klassen.",
    "Sjekk at kildelenkene fungerer."
  ]
};
