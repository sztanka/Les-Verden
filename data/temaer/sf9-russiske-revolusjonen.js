/* Tema: Den russiske revolusjonen (samfunnsfag – historie, 9. trinn)
   Formatering: se forklaringen øverst i sf8-industrielle-revolusjonen.js
   Utvidet desember 2026 til et stort tema i fem deler, med tekst på tre nivåer (lett / vanlig / utfordring).
   Faktagrunnlag: Store norske leksikon (Den russiske revolusjon, februarrevolusjonen, oktoberrevolusjonen,
   bolsjevik, sovjet, livegenskap, kommunisme, Karl Marx, Vladimir Lenin, Lev Trotskij, Nikolaj 2.,
   Josef Stalin, Gulag). Bare brukt som faktagrunnlag – all tekst er skrevet med egne ord.
   Vold, terror og hungersnød er omtalt kort og saklig.
   Kobler mot sf9-forste-verdenskrig, sf9-mellomkrigstiden, sf10-andre-verdenskrig og sf10-kalde-krigen.
   Bildene (data/bilder.js) har fri lisens: falt i det fri, CC0, CC BY eller CC BY-SA. */

window.LV = window.LV || {};
window.LV.tema = {
  id: "sf9-russiske-revolusjonen",
  fag: "samfunnsfag",
  trinn: 9,
  sprak: "nb",
  tittel: "Den russiske revolusjonen",

  ingress: "I 1917 ble tsaren i Russland styrtet etter over 300 år med enevelde. Bare åtte måneder senere tok et lite, godt organisert parti makten: bolsjevikene under Vladimir Lenin. De lovte fred, jord og brød – og et samfunn uten rike og fattige. Men revolusjonen førte til borgerkrig, terror og diktatur. Under Josef Stalin ble Sovjetunionen en industrimakt, men millioner av mennesker døde i hungersnød, arbeidsleirer og utrenskninger. Revolusjonen skapte både håp og frykt over hele verden og satte spor gjennom hele 1900-tallet – fra første verdenskrig, gjennom mellomkrigstiden og andre verdenskrig, til den kalde krigen.",

  maal: [
    "beskrive hvordan Russland var før revolusjonen, og forklare hvorfor det brøt ut revolusjon i 1917",
    "forklare forskjellen på februarrevolusjonen og oktoberrevolusjonen",
    "forklare hvordan bolsjevikene vant borgerkrigen og gjorde Russland til en ettpartistat",
    "beskrive Sovjetunionen under Stalin, med femårsplaner, tvangskollektivisering, terror og Gulag",
    "forklare hovedideene i kommunismen og drøfte forskjellen på idé og virkelighet",
    "drøfte hvordan revolusjonen påvirket første verdenskrig, mellomkrigstiden, andre verdenskrig og den kalde krigen"
  ],

  startsporsmal: "Hva må til for at folk skal gjøre opprør mot dem som styrer landet? Og hva skal til for at en revolusjon blir bedre enn det den erstatter?",

  avsnitt: [

    // =========================================================
    // DEL 1: TSARENS RUSSLAND
    // =========================================================
    {
      del: "Tsarens Russland",
      tittel: "Et kjempestort rike med én hersker",
      lett: [
        "Rundt **1900** var Russland **verdens største land**. Det strakte seg fra Polen til Stillehavet.",
        "Rundt **125 millioner** mennesker bodde der. Mange var **ikke russere**, for eksempel ukrainere, polakker og finner.",
        "Landet ble styrt av en **tsar** – en keiser med **nesten all makt**.",
        "Den siste tsaren het **Nikolaj 2.** Han styrte fra **1894**.",
        "Det var **ikke lov** å kritisere tsaren. Kritikere ble sendt i fengsel eller til **Sibir**."
      ],
      tekst: [
        "Rundt år 1900 var Russland verdens største land. Det russiske keiserriket strakte seg fra Polen og Østersjøen i vest til Stillehavet i øst. Omtrent 125 millioner mennesker bodde der, og mange av dem var ikke russere. Store deler av dagens Ukraina, Polen og de baltiske landene hørte til riket, og det samme gjorde Georgia, Armenia og landene i Sentral-Asia. Også nabolandet vårt Finland var en del av riket fra 1809.",
        "Russland var et [[enevelde]]. Øverst satt [[tsaren|tsar]], som hadde nesten ubegrenset makt. Han trengte ikke å spørre noen nasjonalforsamling, og det var ingen ytringsfrihet eller trykkefrihet. Politiske partier var forbudt. Det hemmelige politiet fulgte med på kritikere, og mange ble sendt i fengsel eller [[forvist|forvisning]] til Sibir.",
        "Fra 1894 var **Nikolaj 2.** tsar. Han mente at makten var gitt ham av Gud, og han ville ikke dele den med noen. Mange historikere beskriver ham som en vennlig familiefar, men en svak hersker som lot seg påvirke av ministre, av keiserinnen Aleksandra og av den omstridte «hellige mannen» **Rasputin**. Rasputin hadde fått stor innflytelse fordi keiserinnen trodde at han kunne hjelpe tronarvingen Aleksej, som var alvorlig syk."
      ],
      utfordring: [
        "Mange folkegrupper i Russland ble undertrykt av tsarstyret. Hvorfor tror du det kunne være vanskelig å holde sammen et så stort rike med så mange ulike folk? Hva skjedde med Finland i 1917?",
        "Sammenlign makten til tsaren med makten til kongen i Norge i dag. Bruk ordene enevelde og konstitusjonelt monarki."
      ],
      stoppOgTenk: "Hvorfor tror du det er farlig at én person har all makt i et land?"
    },
    {
      del: "Tsarens Russland",
      tittel: "Bønder, livegne og jordhunger",
      lett: [
        "Omtrent **8 av 10** russere var **bønder**.",
        "Fram til **1861** var mange av dem **livegne**. De var bundet til jorda til en godseier og kunne ikke flytte.",
        "Adelen, kirken og staten eide **mye av jorda**.",
        "Mange bønder hadde **for lite jord** til å klare seg. De ville ha mer.",
        "Bøndene var **fattige**, og mange kunne ikke lese."
      ],
      tekst: [
        "Rundt 1900 var omtrent 80 prosent av befolkningen bønder. Fram til 1861 var mange av dem [[livegne|livegen]]. En livegen bonde var bundet til godset han bodde på. Han kunne ikke flytte uten lov, måtte arbeide for godseieren og kunne straffes av ham. I Vest-Europa var livegenskapet avskaffet flere hundre år tidligere.",
        "Selv om bøndene ble frie i 1861, fikk de lite og dårlig jord, og de måtte betale for den i mange år. Adelen, kirken og staten eide fortsatt store deler av jorda. Befolkningen vokste raskt, og over halvparten av bondefamiliene hadde for lite jord til å klare seg. Dette kalles **jordhunger**. Bøndene måtte leie jord av godseierne eller finne annet arbeid.",
        "Ønsket om mer jord var en av de viktigste kreftene i revolusjonene både i 1905 og i 1917. Den som kunne love bøndene jord, kunne få støtte fra flertallet av befolkningen."
      ],
      utfordring: [
        "Forklar hvorfor det ikke var nok å gjøre bøndene frie i 1861. Hva mer måtte til for at livet deres skulle bli bedre?",
        "I Norge fikk husmennene og bøndene etter hvert eie jorda selv. Finn ut litt om husmannsvesenet, og sammenlign med livegenskapet i Russland."
      ],
      stoppOgTenk: "Hvorfor tror du jord var det viktigste for bøndene?"
    },
    {
      del: "Tsarens Russland",
      tittel: "Fabrikker, arbeidere og nye ideer",
      lett: [
        "Fra **1890-årene** ble det bygd mange **fabrikker** i Russland.",
        "Arbeiderne hadde **lav lønn**, **lange dager** og bodde **trangt**.",
        "Mange leste ideene til **Karl Marx**. Han mente at arbeiderne skulle ta makten.",
        "I **1903** ble det sosialistiske partiet delt i to: **bolsjeviker** og **mensjeviker**.",
        "Bolsjevikene ble ledet av **Vladimir Lenin**."
      ],
      tekst: [
        "Først fra 1890-årene kom industrien for alvor i gang i Russland. I 1913 var det rundt 2,3 millioner industriarbeidere, særlig i St. Petersburg og Moskva. Arbeiderne hadde lav lønn, arbeidet lange dager på farlige arbeidsplasser og bodde i overfylte boliger uten vann og avløp. Det fantes nesten ingen hjelp ved ulykker, sykdom eller arbeidsløshet. Fordi arbeiderne bodde og jobbet tett sammen i store fabrikker, var det lettere for dem å organisere seg.",
        "Mange unge russere ble inspirert av den tyske tenkeren **Karl Marx**. Han mente at historien var en kamp mellom samfunnsklasser, og at arbeiderne en dag ville ta makten fra fabrikkeierne gjennom en revolusjon. Da skulle det bli et samfunn uten klasser, der alle eide fabrikkene og jorda sammen. Dette kalles [[kommunisme]].",
        "Det sosialdemokratiske partiet bygde på Marx' ideer, men måtte arbeide i hemmelighet. I 1903 ble det delt i to. [[Bolsjevikene|bolsjevik]], ledet av **Vladimir Lenin**, ville ha et lite og strengt parti av yrkesrevolusjonære som skulle lede arbeiderne. **Mensjevikene** ville ha et bredere parti og var mer åpne for å samarbeide med andre. Navnene betyr «flertallsfolk» og «mindretallsfolk», fordi bolsjevikene vant en viktig avstemning på partimøtet."
      ],
      utfordring: [
        "Sammenlign forholdene for arbeiderne i Russland rundt 1900 med forholdene i England under den industrielle revolusjonen. Hva var likt?",
        "Lenin ville ha et lite parti av «de mest bevisste». Hvilke fordeler og ulemper kan et slikt parti ha – både for å vinne makten og for hvordan det styrer etterpå?"
      ],
      stoppOgTenk: "Hvorfor tror du ideene til Marx ble populære blant arbeiderne?"
    },
    {
      del: "Tsarens Russland",
      tittel: "Den blodige søndagen og revolusjonen i 1905",
      lett: [
        "En søndag i **januar 1905** gikk titusenvis av arbeidere til tsarens palass i St. Petersburg.",
        "De ville gi tsaren et **brev** og be om hjelp.",
        "**Soldater skjøt** mot dem, og rundt **130 mennesker** ble drept.",
        "Etterpå ble det **streik** og **opprør** over hele landet.",
        "Tsaren lovte en **nasjonalforsamling**, **Dumaen**. Men han beholdt nesten all makten."
      ],
      tekst: [
        "Søndag 9. januar 1905 gikk titusenvis av arbeidere og familiene deres i tog mot Vinterpalasset i St. Petersburg. De bar bilder av tsaren og ville gi ham et bønnebrev om kortere arbeidsdager, bedre lønn og en folkevalgt forsamling. Ved palasset åpnet soldatene ild, og rundt 130 mennesker ble drept. Dagen fikk navnet **den blodige søndagen**.",
        "Mange som hadde sett på tsaren som en far for folket, mistet nå troen på ham. Det brøt ut streiker, bondeopprør og mytterier over hele riket. Russland var samtidig i ferd med å tape en krig mot Japan, og regimet var svekket. Arbeiderne i St. Petersburg valgte et eget råd, et [[sovjet]], for å lede streikene.",
        "For å roe ned folket lovte tsaren ytringsfrihet og en folkevalgt nasjonalforsamling, **Dumaen**. Men Dumaen fikk lite makt, og tsaren kunne oppløse den når han ville. Mot slutten av året ble opprøret slått ned. Lenin kalte senere 1905 for en «generalprøve» for revolusjonen i 1917."
      ],
      utfordring: [
        "Lenin kalte revolusjonen i 1905 en «generalprøve». Hva mente han med det? Finn minst to ting fra 1905 som kom tilbake i 1917.",
        "Hvorfor tror du det er farlig for en leder å bruke vold mot fredelige demonstranter? Finn et eksempel fra en annen tid eller et annet land."
      ],
      stoppOgTenk: "Hva tror du skjedde med folks tillit til tsaren etter den blodige søndagen?"
    },

    // =========================================================
    // DEL 2: 1917 – ÅRET MED TO REVOLUSJONER
    // =========================================================
    {
      del: "1917 – året med to revolusjoner",
      tittel: "Krigen som knekket tsaren",
      lett: [
        "I **1914** gikk Russland inn i **første verdenskrig** mot Tyskland og Østerrike-Ungarn.",
        "Hæren hadde for lite **våpen**, **mat** og **klær**.",
        "Innen utgangen av **1916** var rundt **3,6 millioner** russiske soldater drept eller hardt såret.",
        "Hjemme var det **mangel på mat** og brensel, og prisene steg.",
        "Tsaren reiste til fronten og fikk **skylden** for nederlagene."
      ],
      tekst: [
        "Da [[første verdenskrig]] brøt ut i 1914, gikk Russland med på Storbritannias og Frankrikes side mot Tyskland og Østerrike-Ungarn. Russland hadde verdens største hær, men den var dårlig ledet og hadde for lite våpen, ammunisjon, støvler og mat. Allerede det første året led russerne store nederlag. Innen utgangen av 1916 var rundt 3,6 millioner soldater drept eller hardt såret.",
        "I 1915 reiste tsaren selv til fronten for å lede hæren. Dermed fikk han personlig skylden for nederlagene. Hjemme i hovedstaden styrte keiserinnen sammen med Rasputin, som mange hatet. I desember 1916 ble Rasputin drept av en gruppe adelsmenn som ville redde monarkiet. Men det var for sent.",
        "Krigen ødela også økonomien. Jernbanene klarte ikke å frakte nok mat og kull til byene, og prisene steg mye raskere enn lønningene. I hovedstaden, som nå het **Petrograd**, sto kvinnene i timevis i kø for brød. Historikere er uenige om det hadde blitt revolusjon uten krigen, men alle er enige om at krigen gjorde krisen mye verre."
      ],
      utfordring: [
        "Historikere er uenige om Russland ville fått en revolusjon uten første verdenskrig. Finn argumenter for begge syn i dette temaet og i temaet om første verdenskrig. Hva mener du?",
        "St. Petersburg fikk navnet Petrograd i 1914. Hvorfor tror du navnet ble endret da krigen mot Tyskland begynte? (Tips: «burg» er et tysk ord.)"
      ],
      stoppOgTenk: "Hvorfor tror du krig ofte kan føre til revolusjon?"
    },
    {
      del: "1917 – året med to revolusjoner",
      tittel: "Februarrevolusjonen",
      lett: [
        "**23. februar 1917** gikk kvinner ut i gatene i Petrograd og krevde **brød**. Det var **kvinnedagen**.",
        "Arbeidere ble med, og demonstrasjonene vokste for hver dag.",
        "Tsaren ga ordre om å skyte. Men mange **soldater gikk over** til demonstrantene.",
        "**2. mars** måtte tsaren **gå av**. Over 300 år med tsarstyre var slutt.",
        "Russland brukte en eldre kalender. Etter vår kalender skjedde dette i **mars**."
      ],
      tekst: [
        "23. februar 1917 var det den internasjonale kvinnedagen. Tusenvis av kvinnelige fabrikkarbeidere i Petrograd gikk ut i gatene i protest mot matmangel, høye priser og krigen. Dagen etter ble de fulgt av mannlige arbeidere, og demonstrasjonene vokste for hver dag. Til slutt var hundretusener i gatene, og byen var lammet av streik.",
        "Tsaren ga ordre om å slå ned opprøret, og soldater skjøt mot demonstrantene. Men mange soldater var unge bondegutter som hadde mer til felles med demonstrantene enn med offiserene. Den 27. februar gikk regiment etter regiment over til opprørerne. Dermed var tsarens makt borte. Generalene rådet ham til å gå av, og 2. mars 1917 [[abdiserte|abdisere]] Nikolaj 2. Etter over 300 år var Romanov-dynastiets styre over.",
        "Russland brukte fortsatt den gamle julianske kalenderen, som lå 13 dager etter den kalenderen vi bruker. Etter vår kalender begynte revolusjonen derfor 8. mars. Den kalles likevel **februarrevolusjonen**. Den var ikke planlagt av noe parti – de fleste revolusjonære lederne satt i fengsel, i Sibir eller i utlandet."
      ],
      utfordring: [
        "Februarrevolusjonen startet med kvinner som demonstrerte for brød. Finn andre eksempler fra historien der kvinner har spilt en viktig rolle i en revolusjon, for eksempel kvinnetoget til Versailles under den franske revolusjonen.",
        "Revolusjonen ble avgjort da soldatene nektet å skyte. Hvorfor er det så viktig for en hersker at hæren og politiet er lojale?"
      ],
      stoppOgTenk: "Hva tror du soldatene tenkte da de fikk ordre om å skyte på sultne kvinner og arbeidere?"
    },
    {
      del: "1917 – året med to revolusjoner",
      tittel: "Dobbeltmakt: regjeringen og sovjetene",
      lett: [
        "Etter tsaren tok en **provisorisk regjering** over. Den skulle styre fram til **valg**.",
        "Regjeringen ga folk **frihet**, men den ville **fortsette krigen**.",
        "Samtidig laget arbeidere og soldater egne **råd**, som het **sovjeter**.",
        "Både regjeringen og sovjetene ville bestemme. Dette kalles **dobbeltmakt**.",
        "I april kom **Lenin** hjem. Han krevde: **«All makt til sovjetene!»**"
      ],
      tekst: [
        "Etter februarrevolusjonen fikk Russland to maktsentre. Politikere fra Dumaen dannet en [[provisorisk regjering]] som skulle styre til det kunne holdes valg på en grunnlovgivende forsamling. Samtidig valgte arbeidere og soldater sitt eget råd, Petrograd-sovjetet, og snart fantes det [[sovjeter|sovjet]] over hele landet. Regjeringen hadde den formelle makten, men sovjetet hadde støtte fra arbeiderne og soldatene. Denne tiden kalles **dobbeltmakt**.",
        "Den provisoriske regjeringen innførte ytringsfrihet, løslot politiske fanger og avskaffet dødsstraffen. Men den utsatte de to viktigste sakene: jord til bøndene og fred. Regjeringen ville fortsette krigen sammen med de allierte. Mange steder tok bøndene jorda selv, og soldater deserterte for å dra hjem.",
        "I april 1917 kom **Lenin** hjem fra eksil i Sveits. Tyskland lot ham reise gjennom landet i et lukket tog, fordi tyskerne håpet at han ville skape uro og få Russland ut av krigen. Lenin krevde at sovjetene skulle ta all makt, og han lovte «fred, jord og brød». Sommeren 1917 gikk en ny russisk offensiv i krigen i oppløsning. **Aleksandr Kerenskij** ble regjeringssjef, men regjeringen ble stadig svakere. Da generalen Lavr Kornilov prøvde å sende tropper mot Petrograd i august, var det bolsjevikene som fikk æren for å stoppe ham. I september fikk de flertall i Petrograd-sovjetet."
      ],
      utfordring: [
        "Tyskland hjalp Lenin hjem til Russland. Forklar hvorfor en fiende ville hjelpe en revolusjonær. Fikk tyskerne det de ønsket?",
        "Lag en tabell som sammenligner den provisoriske regjeringen og Petrograd-sovjetet: Hvem satt der? Hvem støttet dem? Hva ville de?"
      ],
      stoppOgTenk: "Lenin lovte «fred, jord og brød». Hvorfor tror du dette slagordet var så effektivt?"
    },
    {
      del: "1917 – året med to revolusjoner",
      tittel: "Bolsjevikene tar makten",
      lett: [
        "Natt til **25. oktober 1917** tok bolsjevikene kontroll over viktige bygninger i Petrograd.",
        "De tok **Vinterpalasset**, der regjeringen satt.",
        "Det skjedde nesten **uten kamp**. Få ville forsvare regjeringen.",
        "**Lenin** ble leder for en ny regjering.",
        "Dette kalles **oktoberrevolusjonen**. Etter vår kalender skjedde den **7. november**."
      ],
      tekst: [
        "Høsten 1917 mente Lenin at tiden var inne for å ta makten. Han fikk med seg de fleste bolsjeviklederne, og **Lev Trotskij** organiserte væpnede arbeidere, kalt røde garder, og soldater. Natt til 25. oktober (7. november etter vår kalender) tok de kontroll over broer, jernbanestasjoner, telegrafen og andre viktige steder i Petrograd. Om natten ble Vinterpalasset, der regjeringen satt, inntatt. Kerenskij hadde allerede flyktet.",
        "Det hele skjedde med svært lite blodsutgytelse – så lite støtte hadde regjeringen. Samme kveld møttes sovjetene fra hele landet i Petrograd. Bolsjevikene hadde flertall, og de andre sosialistiske partiene marsjerte ut i protest. Bolsjevikene dannet en ny regjering med Lenin som leder. Dette kalles [[oktoberrevolusjonen]].",
        "Historikere har diskutert om det var en ekte revolusjon eller et [[kupp]]. Noen peker på at et lite parti tok makten med væpnede menn, uten valg. Andre peker på at bolsjevikene hadde bred støtte blant arbeiderne og soldatene i hovedstaden, og at maktovertakelsen var starten på en total omveltning av samfunnet."
      ],
      utfordring: [
        "Var oktoberrevolusjonen en revolusjon eller et kupp? Skriv en kort argumenterende tekst der du bruker argumenter fra begge sider før du konkluderer.",
        "I sovjetiske filmer ble stormingen av Vinterpalasset vist som en stor og blodig kamp med tusenvis av deltakere. Hvorfor tror du myndighetene ville at historien skulle se slik ut?"
      ],
      stoppOgTenk: "Hva er forskjellen på en revolusjon og et kupp? Kan en hendelse være begge deler?"
    },

    // =========================================================
    // DEL 3: FRA REVOLUSJON TIL DIKTATUR
    // =========================================================
    {
      del: "Fra revolusjon til diktatur",
      tittel: "Fred, jord – og en forsamling som ble stengt",
      lett: [
        "Den nye regjeringen ga **jorda til bøndene** og lovte **fred**.",
        "**Kvinner** fikk like rettigheter som menn.",
        "I november 1917 ble det holdt **valg**. Bolsjevikene fikk bare rundt **en firedel** av stemmene.",
        "Da forsamlingen møttes i **januar 1918**, ble den **stengt** av bolsjevikene.",
        "I **mars 1918** sluttet Russland **fred** med Tyskland og ga fra seg store landområder."
      ],
      tekst: [
        "Den første dagen etter maktovertakelsen vedtok bolsjevikene at godseiernes jord skulle fordeles til bøndene, og at Russland ville ha fred. Arbeiderne fikk kontroll over fabrikkene, og kvinner ble likestilt med menn i loven. Skilsmisse og abort ble lovlig. Tidlig i 1918 gikk Russland også over til den samme kalenderen som resten av Europa.",
        "I november 1917 ble det holdt valg på den grunnlovgivende forsamlingen, som var lovet helt siden februar. Det største partiet ble De sosialrevolusjonære, som hadde støtte blant bøndene. Bolsjevikene fikk rundt 25 prosent av stemmene. Da forsamlingen møttes i januar 1918 og ikke ville godta at sovjetene hadde makten, ble den oppløst av væpnede vakter etter bare én dag. Det var slutten på det første frie valget i Russlands historie.",
        "Lenin ville ha fred for enhver pris. I mars 1918 skrev Russland under på **freden i Brest-Litovsk** med Tyskland og de andre sentralmaktene. Russland måtte gi fra seg Ukraina, de baltiske landene og store deler av Polen – rundt en tredel av befolkningen og mye av industrien. Mange, også bolsjeviker, mente at fredsvilkårene var for harde. Da Tyskland tapte verdenskrigen i november 1918, falt avtalen bort. Samme år tok bolsjevikene navnet **kommunistpartiet**."
      ],
      utfordring: [
        "Bolsjevikene stengte en forsamling som var valgt av folket. Hvordan kunne de forsvare dette? Hvorfor er det likevel et brudd med demokratiet?",
        "Se på kartet over Europa etter første verdenskrig i temaet om første verdenskrig. Hvilke nye land oppsto i områdene som Russland mistet?"
      ],
      stoppOgTenk: "Hva skal en regjering gjøre hvis folket stemmer annerledes enn regjeringen ønsker?"
    },
    {
      del: "Fra revolusjon til diktatur",
      tittel: "Borgerkrigen: røde mot hvite",
      lett: [
        "I **1918** ble det **borgerkrig** i Russland.",
        "De **røde** var bolsjevikene. De **hvite** var motstanderne deres.",
        "Flere land, blant annet **Storbritannia**, **Frankrike**, **USA** og **Japan**, sendte soldater for å hjelpe de hvite.",
        "Krigen var svært **brutal**. Tsaren og familien hans ble **drept** i juli 1918.",
        "**Trotskij** bygde opp **Den røde armé**. De røde vant i **1920–1921**."
      ],
      tekst: [
        "Våren 1918 brøt det ut [[borgerkrig]]. På den ene siden sto bolsjevikene og deres støttespillere – **de røde**. På den andre siden sto **de hvite**, en blanding av offiserer, tilhengere av tsaren, liberale og noen sosialister. Storbritannia, Frankrike, USA, Japan og flere andre land sendte soldater og våpen for å støtte de hvite. Kampene foregikk over hele det enorme riket, fra Ukraina til Sibir.",
        "Krigen ble ført med ekstrem hardhet fra begge sider, og sivile og fanger ble drept. Bolsjevikene opprettet et hemmelig politi, **Tsjekaen**, som slo ned på alle som ble sett på som fiender av revolusjonen. Dette kalles den røde terroren. I juli 1918, da de hvite nærmet seg byen Jekaterinburg, ble tsaren, keiserinnen og de fem barna deres skutt på bolsjevikenes ordre.",
        "**Lev Trotskij** bygde opp Den røde armé til en hær på flere millioner soldater. De røde vant blant annet fordi de kontrollerte midten av landet med de store byene og jernbanene, mens de hvite var spredt i utkantene og uenige seg imellom. Mange bønder fryktet dessuten at de hvite ville gi jorda tilbake til godseierne. Mot slutten av 1920 hadde de røde vunnet. Millioner døde i krigen og i sulten og sykdommene som fulgte."
      ],
      utfordring: [
        "Hvorfor tror du andre land blandet seg inn i borgerkrigen i Russland? Tenk på første verdenskrig, frykten for kommunisme og pengene som Russland skyldte.",
        "Finn tre grunner til at de røde vant borgerkrigen. Hvilken grunn tror du var viktigst?"
      ],
      stoppOgTenk: "Hvorfor tror du borgerkriger ofte blir ekstra brutale?"
    },
    {
      del: "Fra revolusjon til diktatur",
      tittel: "Kronstadt, NEP og Sovjetunionen",
      lett: [
        "Under krigen tok staten **korn** fra bøndene med makt. Mange bønder gjorde **opprør**.",
        "I **1921** gjorde sjømennene i **Kronstadt** opprør. De krevde **frihet** og **frie valg**.",
        "Opprøret ble **slått ned**. Etterpå var det bare **ett parti** som var lov.",
        "Lenin innførte **NEP**. Bøndene fikk selge varene sine igjen.",
        "**30. desember 1922** ble **Sovjetunionen** opprettet."
      ],
      tekst: [
        "Under borgerkrigen styrte bolsjevikene økonomien med hard hånd. Staten tok over industrien, privat handel ble forbudt, og soldater tok korn fra bøndene med makt for å skaffe mat til byene og hæren. Dette kalles **krigskommunisme**. Da krigen var over, gjorde bøndene opprør mange steder, og landet ble rammet av en stor hungersnød.",
        "I mars 1921 gjorde sjømennene på marinebasen **Kronstadt** utenfor Petrograd opprør. De hadde vært heltene fra 1917, men nå krevde de ytringsfrihet, frie valg til sovjetene og slutt på at ett parti bestemte alt. Opprøret ble slått ned av Den røde armé. Samme måned forbød kommunistpartiet grupper som var uenige med ledelsen inne i partiet. Alle andre partier var allerede forbudt eller ble det snart. Russland var blitt en [[ettpartistat]].",
        "For å få økonomien i gang igjen innførte Lenin **den nye økonomiske politikken (NEP)**. Bøndene betalte skatt i stedet for å få kornet tatt, og småbedrifter og privat handel ble tillatt igjen. 30. desember 1922 slo Russland, Ukraina, Belarus og republikkene i Kaukasus seg sammen til **Sovjetunionen**. Finland, Estland, Latvia, Litauen og Polen var blitt selvstendige stater."
      ],
      utfordring: [
        "Kronstadt-sjømennene krevde mange av de samme rettighetene som revolusjonen i 1917 hadde lovet. Hvorfor tror du kommunistpartiet så på dem som en trussel?",
        "Lenin innførte NEP, selv om det betydde mer handel og privat eiendom. Forklar hvorfor. Var det et nederlag for kommunismen?"
      ],
      stoppOgTenk: "Hva skjer i et land når det bare er lov med ett parti?"
    },

    // =========================================================
    // DEL 4: STALINS SOVJETUNION
    // =========================================================
    {
      del: "Stalins Sovjetunion",
      tittel: "Kampen om makten etter Lenin",
      lett: [
        "**Lenin** døde i **januar 1924**.",
        "Flere ledere kjempet om makten. De viktigste var **Trotskij** og **Stalin**.",
        "Stalin var **generalsekretær** i partiet. Han bestemte hvem som fikk viktige jobber.",
        "Stalin vant. **Trotskij** ble kastet ut av landet i **1929**.",
        "Trotskij bodde en tid i **Norge**. Han ble **drept** i Mexico i **1940** på Stalins ordre."
      ],
      tekst: [
        "Lenin ble alvorlig syk i 1922 og døde i januar 1924. Kroppen hans ble balsamert og lagt i et mausoleum på Den røde plass i Moskva, og byen Petrograd fikk navnet **Leningrad**. Like før han døde, skrev Lenin et brev til partiet der han kritiserte flere av de andre lederne. Han mente at **Josef Stalin** hadde fått for mye makt og burde fjernes som partiets [[generalsekretær]]. Men Stalin fikk beholde stillingen.",
        "Stalin var ingen stor taler, men han var en dyktig organisator. Som generalsekretær bestemte han hvem som fikk viktige stillinger i partiet, og han fylte partiet med folk som var lojale mot ham. Han allierte seg først med noen ledere mot **Lev Trotskij**, og deretter med andre mot dem. I 1929 var Trotskij kastet ut av Sovjetunionen, og Stalin var landets ubestridte leder.",
        "Trotskij levde resten av livet i eksil. Fra 1935 til 1936 bodde han i **Norge**, blant annet på Hønefoss. Etter sterkt press fra Sovjetunionen ble han internert og sendt videre til Mexico. Der ble han drept av en sovjetisk agent i 1940."
      ],
      utfordring: [
        "Den norske regjeringen ga Trotskij opphold i 1935, men sendte ham ut av landet etter press fra Sovjetunionen. Finn ut mer om saken. Hva sier den om hvor vanskelig det kan være for et lite land å stå imot en stormakt?",
        "Hvorfor var stillingen som generalsekretær så viktig, selv om den ikke så viktig ut? Forklar med egne ord."
      ],
      stoppOgTenk: "Hvorfor tror du det er vanskelig å fjerne en leder som selv bestemmer hvem som får makt?"
    },
    {
      del: "Stalins Sovjetunion",
      tittel: "Femårsplaner og tvangskollektivisering",
      lett: [
        "Stalin ville gjøre Sovjetunionen til en **industrimakt** svært raskt.",
        "Fra **1928** laget staten **femårsplaner**. Planene bestemte hva fabrikkene skulle lage.",
        "Det ble bygd store **fabrikker**, **dammer** og nye **byer**.",
        "Bøndene ble **tvunget** til å slå sammen gårdene sine til store **kollektivbruk**.",
        "I **1932–1933** var det en stor **hungersnød**. Mellom **5 og 7 millioner** mennesker døde, særlig i **Ukraina** og **Kasakhstan**."
      ],
      tekst: [
        "Stalin mente at Sovjetunionen måtte bli en industrimakt på rekordtid, ellers ville landet bli knust av fiendene sine. I 1928 vedtok partiet den første **femårsplanen**. Staten bestemte hva som skulle produseres, hvor mye og til hvilken pris. Dette kalles [[planøkonomi]]. På få år ble det bygd stålverk, kraftverk, kanaler og helt nye industribyer. Millioner av bønder flyttet til byene for å arbeide i fabrikkene, og produksjonen av stål og kull økte voldsomt.",
        "For å skaffe mat til byene og penger til industrien ble jordbruket [[kollektivisert|kollektivisering]] fra 1929–1930. Bøndene ble tvunget til å slå sammen gårdene, dyrene og redskapene sine til store kollektivbruk som staten kontrollerte. Mange gjorde motstand og slaktet heller dyrene sine. Bønder som ble stemplet som **kulaker** – «rike bønder» – ble deportert til fjerne områder, og mange døde.",
        "Kaoset etter kollektiviseringen og statens urimelige krav om å levere korn førte til en katastrofal hungersnød i 1932–1933. Mellom fem og sju millioner mennesker døde, særlig i Ukraina og Kasakhstan. Myndighetene gjorde lite for å hjelpe, og det var forbudt å snakke om sulten. I Ukraina kalles hungersnøden **Holodomor**, og flere land har anerkjent den som et folkemord."
      ],
      utfordring: [
        "Sovjetunionen ble en industrimakt på kort tid, men prisen var enorm. Drøft: Kan rask økonomisk utvikling noen gang forsvare at millioner av mennesker lider?",
        "Sammenlign planøkonomien i Sovjetunionen med markedsøkonomien i USA på 1920- og 1930-tallet (se temaet om mellomkrigstiden). Hvilke fordeler og ulemper hadde de to systemene?"
      ],
      stoppOgTenk: "Hvorfor tror du myndighetene ikke ville at folk skulle snakke om hungersnøden?"
    },
    {
      del: "Stalins Sovjetunion",
      tittel: "Terror, Gulag og personkult",
      lett: [
        "Stalin stolte **ikke** på noen. Han lot det hemmelige politiet **arrestere** millioner av mennesker.",
        "I **1937–1938** var det **den store terroren**. Hundretusener ble **skutt**.",
        "Mange ble sendt til **arbeidsleirer**, kalt **Gulag**, ofte langt nord eller i Sibir.",
        "Overalt var det **bilder** og **statuer** av Stalin. Han ble kalt **folkenes far**.",
        "Dette kalles **personkult**."
      ],
      tekst: [
        "Fra midten av 1930-årene satte Stalin i gang en terror mot alle han så på som fiender. Under [[den store terroren]] i 1937–1938 ble mange hundre tusen mennesker skutt, og enda flere ble sendt i fengsel eller leir. Ofrene var gamle bolsjeviker, offiserer, forfattere, ingeniører, bønder, medlemmer av nasjonale minoriteter og helt vanlige folk som var blitt angitt av naboer eller kolleger. I store **skueprosesser** tilsto kjente ledere forbrytelser de aldri hadde begått, etter tortur og trusler.",
        "[[Gulag]] var navnet på systemet av arbeidsleirer og straffekolonier. Mange leirer lå i ugjestmilde områder i Sibir og nord i landet, der fangene måtte hugge skog, bygge jernbaner og kanaler og arbeide i gruver. Rundt 1950 satt det omkring 2,5 millioner mennesker i leirene. Mellom 1,5 og 1,7 millioner døde under eller som følge av oppholdet. Historikerne regner med at mellom 3 og 9 millioner mennesker døde som følge av Stalins politikk, og forskere er fortsatt uenige om tallene.",
        "Samtidig ble Stalin dyrket som en nesten guddommelig leder. Bildene hans hang overalt, byer ble oppkalt etter ham, og avisene kalte ham «folkenes far». Dette kalles [[personkult]]. Bilder ble endret slik at ledere som var falt i unåde, forsvant fra fotografiene. Etter Stalins død i 1953 ble de fleste fangene sluppet fri, og i 1956 kritiserte den nye lederen, Nikita Khrusjtsjov, Stalin i en hemmelig tale."
      ],
      utfordring: [
        "Hvorfor tror du et diktatur trenger både terror og personkult? Forklar hvordan de to henger sammen.",
        "Sammenlign Stalins diktatur med Hitlers diktatur (se temaene om mellomkrigstiden og andre verdenskrig). Hva var likt, og hva var forskjellig?"
      ],
      stoppOgTenk: "Hvordan tror du det var å leve i et land der du ikke kunne stole på naboene dine?"
    },

    // =========================================================
    // DEL 5: REVOLUSJONEN OG VERDEN
    // =========================================================
    {
      del: "Revolusjonen og verden",
      tittel: "Kommunismen – idé og virkelighet",
      lett: [
        "**Karl Marx** og **Friedrich Engels** skrev **Det kommunistiske manifest** i **1848**.",
        "De mente at arbeiderne ble **utnyttet** av fabrikkeierne.",
        "Marx trodde at arbeiderne ville ta makten i en **revolusjon**.",
        "Målet var et samfunn **uten klasser**, der alle **eide alt sammen**.",
        "I Sovjetunionen ble det i stedet **diktatur**, der partiet bestemte alt."
      ],
      tekst: [
        "Den tyske filosofen **Karl Marx** og vennen hans **Friedrich Engels** ga ut **Det kommunistiske manifest** i 1848. Marx mente at historien var en kamp mellom samfunnsklasser. I det kapitalistiske samfunnet eide borgerskapet fabrikkene og maskinene – [[produksjonsmidlene]]. Arbeiderne, som han kalte [[proletariatet]], skapte verdiene, men fikk bare en liten del av dem i lønn. Resten ble profitt for eierne.",
        "Marx mente at arbeiderne en dag ville gjøre revolusjon og ta over produksjonsmidlene. Etter en overgangstid, som han kalte «proletariatets diktatur», skulle det oppstå et [[klasseløst samfunn]] uten rike og fattige, der staten etter hvert ikke lenger trengtes. Marx trodde at revolusjonen ville komme i de mest industrialiserte landene, som Storbritannia og Tyskland – ikke i et bondeland som Russland.",
        "Lenin og bolsjevikene sa at de bygde det samfunnet Marx hadde beskrevet. Men i praksis fikk ikke arbeiderne makten. Det gjorde kommunistpartiet, og etter hvert én mann. Staten ble ikke borte, men ble mektigere enn noensinne. I dag diskuterer historikere og filosofer om det var ideene til Marx som førte til diktatur, eller om det var måten Lenin og Stalin brukte dem på. Mange sosialister og sosialdemokrater, blant annet i Norge, valgte en annen vei: reformer gjennom demokratiske valg."
      ],
      utfordring: [
        "Drøft: Var det ideene til Marx eller måten de ble brukt på som førte til diktatur i Sovjetunionen? Bruk eksempler fra temaet.",
        "Forklar forskjellen på kommunisme og sosialdemokrati. Hvorfor valgte Arbeiderpartiet i Norge til slutt demokratiet og ikke revolusjonen?"
      ],
      stoppOgTenk: "Hvorfor tror du det er så vanskelig å skape et samfunn der alle er helt like?"
    },
    {
      del: "Revolusjonen og verden",
      tittel: "Fra verdenskrig til kald krig",
      lett: [
        "Revolusjonen fikk Russland **ut av første verdenskrig** i 1918.",
        "I **mellomkrigstiden** var mange **redde for kommunismen**. Noen støttet derfor **fascister** og **nazister**.",
        "I **1939** inngikk Stalin en **pakt** med **Hitler**. Så angrep Hitler Sovjetunionen i **1941**.",
        "Rundt **27 millioner** sovjetborgere døde i **andre verdenskrig**.",
        "Etter krigen ble Sovjetunionen en **supermakt**. Det ble **kald krig** mot USA fram til **1991**."
      ],
      tekst: [
        "Revolusjonen forandret **første verdenskrig**. Da Russland sluttet fred i 1918, kunne Tyskland flytte soldater fra østfronten til vestfronten. Samtidig gikk USA inn i krigen. Bolsjevikene håpet at revolusjonen skulle spre seg til hele Europa, og i 1919 grunnla de **Komintern**, en internasjonal organisasjon for kommunistpartier. Det norske Arbeiderpartiet var med fra 1919 til 1923.",
        "I **mellomkrigstiden** skapte revolusjonen både håp og frykt. Mange arbeidere så på Sovjetunionen som et forbilde. Men mange andre var redde for at kommunistene skulle ta makten også i deres land. Både Mussolini i Italia og Hitler i Tyskland brukte denne frykten til å få støtte fra borgerskapet og godseierne. I august 1939 skrev likevel Stalin og Hitler under på en **ikke-angrepspakt**, der de i hemmelighet delte Øst-Europa mellom seg.",
        "22. juni 1941 brøt Hitler pakten og angrep Sovjetunionen. Krigen på østfronten ble den mest blodige i historien, og rundt 27 millioner sovjetborgere ble drept. Sovjetunionen bar den tyngste byrden i kampen mot Nazi-Tyskland, og Den røde armé nådde Berlin i 1945. I 1944 frigjorde sovjetiske soldater Øst-Finnmark. Etter **andre verdenskrig** var Sovjetunionen en supermakt som kontrollerte Øst-Europa. Rivaliseringen med USA ble til **den kalde krigen**, som varte til Sovjetunionen ble oppløst i 1991 – 74 år etter revolusjonen."
      ],
      utfordring: [
        "Lag en tidslinje fra 1914 til 1991 som viser hvordan revolusjonen i 1917 henger sammen med første verdenskrig, mellomkrigstiden, andre verdenskrig og den kalde krigen. Skriv én setning om hver sammenheng.",
        "Stalin og Hitler var bitre fiender, men inngikk likevel en pakt i 1939. Forklar hvorfor begge to tjente på den – i hvert fall for en tid."
      ],
      stoppOgTenk: "Hvordan kan én hendelse i ett land påvirke resten av verden i mange tiår?"
    },
    {
      del: "Revolusjonen og verden",
      tittel: "Historie, propaganda og minner",
      lett: [
        "I Sovjetunionen var det **partiet** som bestemte hvordan historien skulle fortelles.",
        "Ledere som falt i unåde, ble **fjernet** fra bilder og historiebøker.",
        "Et kjent eksempel er et bilde av **Lenin** der **Trotskij** ble fjernet.",
        "Etter **1991** ble mange **statuer** av Lenin og Stalin revet. **Leningrad** fikk tilbake navnet **St. Petersburg**.",
        "Fortsatt i dag er folk **uenige** om hvordan revolusjonen skal huskes."
      ],
      tekst: [
        "I Sovjetunionen var historie en del av politikken. Revolusjonen ble fortalt som en heltefortelling der Lenin og partiet ledet folket mot en lys framtid. Det som ikke passet inn – som Kronstadt-opprøret, hungersnøden eller terroren – ble fortiet. Ledere som ble utrenset, ble fjernet fra historiebøkene og fra fotografiene. Et kjent eksempel er et bilde av Lenin som taler i Moskva i 1920. I den opprinnelige versjonen står Trotskij ved tribunen. I bøker fra Stalin-tiden er han borte.",
        "Slik [[propaganda]] brukte plakater, filmer, aviser og skolebøker. Kunstnere og forfattere som ikke fulgte partiets linje, kunne miste jobben, bli sendt i leir eller verre. Historikere fikk ikke se arkivene. Først rundt 1990 ble mange av de hemmelige arkivene åpnet, og forskerne kunne begynne å telle ofrene for terroren og Gulag.",
        "Etter at Sovjetunionen ble oppløst i 1991, ble mange statuer av Lenin og Stalin revet, og Leningrad fikk tilbake navnet St. Petersburg. Men minnene om revolusjonen er fortsatt omstridt. I Russland i dag blir Stalin av noen husket som lederen som vant krigen, mens andre minnes ofrene for terroren. Organisasjonen **Memorial**, som i over 30 år samlet informasjon om ofrene, ble oppløst etter en dom i russisk høyesterett i 2021. Året etter fikk Memorial Nobels fredspris. I Ukraina og Baltikum blir sovjettiden ofte husket som en okkupasjon."
      ],
      utfordring: [
        "Finn begge versjonene av bildet av Lenin fra 1920 – med og uten Trotskij. Hva sier bildene om hvordan makt og historie henger sammen? Kan du finne eksempler på manipulerte bilder i dag?",
        "Hvorfor tror du det er viktig for et diktatur å kontrollere historien? Bruk eksempler fra temaet."
      ],
      stoppOgTenk: "Hvem bestemmer hvordan historien blir fortalt – i Sovjetunionen og i Norge i dag?"
    }
  ],

  tidslinje: [
    { dato: "1848", tekst: "Karl Marx og Friedrich Engels gir ut Det kommunistiske manifest." },
    { dato: "1861", tekst: "Livegenskapet blir opphevet i Russland." },
    { dato: "1894", tekst: "Nikolaj 2. blir tsar." },
    { dato: "1903", tekst: "Det sosialdemokratiske partiet deles i bolsjeviker og mensjeviker." },
    { dato: "Januar 1905", tekst: "Den blodige søndagen i St. Petersburg. Revolusjon i hele riket." },
    { dato: "1914", tekst: "Russland går inn i første verdenskrig." },
    { dato: "Februar 1917", tekst: "Februarrevolusjonen: tsar Nikolaj 2. må gå av (mars etter vår kalender)." },
    { dato: "April 1917", tekst: "Lenin kommer hjem fra Sveits og krever «all makt til sovjetene»." },
    { dato: "Oktober 1917", tekst: "Oktoberrevolusjonen: bolsjevikene under Lenin tar makten (november etter vår kalender)." },
    { dato: "Januar 1918", tekst: "Bolsjevikene stenger den grunnlovgivende forsamlingen." },
    { dato: "Mars 1918", tekst: "Freden i Brest-Litovsk: Russland går ut av første verdenskrig." },
    { dato: "Juli 1918", tekst: "Tsaren og familien hans blir skutt i Jekaterinburg." },
    { dato: "1918–1921", tekst: "Borgerkrig mellom røde og hvite." },
    { dato: "1919", tekst: "Komintern blir grunnlagt. Arbeiderpartiet er med fram til 1923." },
    { dato: "Mars 1921", tekst: "Kronstadt-opprøret blir slått ned. Lenin innfører NEP." },
    { dato: "30.12.1922", tekst: "Sovjetunionen blir opprettet." },
    { dato: "Januar 1924", tekst: "Lenin dør. Stalin vinner maktkampen de neste årene." },
    { dato: "1928", tekst: "Den første femårsplanen. Året etter begynner tvangskollektiviseringen." },
    { dato: "1929", tekst: "Trotskij blir kastet ut av Sovjetunionen." },
    { dato: "1932–1933", tekst: "Hungersnød (Holodomor): 5–7 millioner mennesker dør." },
    { dato: "1935–1936", tekst: "Trotskij bor i Norge." },
    { dato: "1937–1938", tekst: "Den store terroren." },
    { dato: "23.8.1939", tekst: "Ikke-angrepspakten mellom Sovjetunionen og Tyskland." },
    { dato: "22.6.1941", tekst: "Tyskland angriper Sovjetunionen." },
    { dato: "1953", tekst: "Stalin dør. De fleste Gulag-fangene blir sluppet fri de neste årene." },
    { dato: "1991", tekst: "Sovjetunionen blir oppløst." }
  ],

  personer: [
    { navn: "Karl Marx", levde: "1818–1883", rolle: "Tysk filosof og samfunnsforsker", tekst: "Sammen med Friedrich Engels skrev han Det kommunistiske manifest (1848). Han mente at arbeiderne ville ta makten i en revolusjon og skape et klasseløst samfunn. Ideene hans inspirerte både revolusjonære og sosialdemokrater over hele verden." },
    { navn: "Nikolaj 2.", levde: "1868–1918", rolle: "Russlands siste tsar", tekst: "Han styrte Russland med nesten all makt fra 1894. Etter store tap i første verdenskrig måtte han gi fra seg makten i 1917. Året etter ble han og hele familien skutt av bolsjevikene." },
    { navn: "Vladimir Lenin", levde: "1870–1924", rolle: "Leder av bolsjevikene og Sovjet-Russland", tekst: "Han ledet bolsjevikene i mange år fra eksil. Han kom hjem i april 1917, ledet oktoberrevolusjonen med slagordet «fred, jord og brød» og grunnla Sovjetunionen. Han styrte som diktator til han døde." },
    { navn: "Lev Trotskij", levde: "1879–1940", rolle: "Revolusjonsleder", tekst: "Han organiserte oktoberrevolusjonen og bygde opp Den røde armé, som vant borgerkrigen. Etter maktkampen med Stalin ble han kastet ut av landet i 1929. Han bodde i Norge i 1935–1936 og ble drept i Mexico på Stalins ordre i 1940." },
    { navn: "Aleksandra Kollontaj", levde: "1872–1952", rolle: "Revolusjonær og diplomat", tekst: "Hun var den første kvinnen i en russisk regjering og kjempet for kvinners rettigheter etter revolusjonen. Fra 1923 var hun Sovjetunionens sendemann i Norge – en av de første kvinnelige diplomatene i verden." },
    { navn: "Josef Stalin", levde: "1878–1953", rolle: "Sovjetunionens diktator", tekst: "Han kom fra Georgia og var bolsjevik fra ung alder. Som generalsekretær i partiet tok han makten etter Lenin. Han gjennomførte femårsplaner og tvangskollektivisering, og millioner av mennesker døde i hungersnød, terror og arbeidsleirer. I andre verdenskrig ledet han Sovjetunionen mot Nazi-Tyskland." }
  ],

  ord: {
    "tsar": "Tittelen til keiseren i Russland.",
    "enevelde": "En styreform der én person, for eksempel en konge eller en tsar, har all makt.",
    "forvisning": "Straff der en person blir sendt bort og må bo på et bestemt sted langt hjemmefra, for eksempel i Sibir.",
    "livegen": "En bonde som var bundet til godseierens jord og ikke kunne flytte fritt.",
    "kommunisme": "En ideologi og et samfunnssystem der produksjonsmidlene skal eies i fellesskap, og der det ikke skal være klasser. I praksis ble kommunistiske land styrt som ettpartistater.",
    "bolsjevik": "Medlem av den radikale fløyen av det russiske sosialdemokratiske partiet, ledet av Lenin. Fra 1918 kalte partiet seg kommunistpartiet.",
    "sovjet": "Russisk ord for «råd». Arbeidere og soldater valgte sovjeter i 1905 og 1917.",
    "første verdenskrig": "Krigen fra 1914 til 1918 mellom ententen (blant annet Storbritannia, Frankrike og Russland) og sentralmaktene (blant annet Tyskland og Østerrike-Ungarn).",
    "abdisere": "Å gi fra seg tronen.",
    "provisorisk regjering": "En midlertidig regjering som skal styre til det blir holdt valg.",
    "oktoberrevolusjonen": "Bolsjevikenes maktovertakelse i Petrograd 25. oktober 1917 (7. november etter vår kalender).",
    "kupp": "Når en liten gruppe tar makten i et land med makt, uten valg.",
    "borgerkrig": "En krig mellom grupper innenfor samme land.",
    "ettpartistat": "En stat der bare ett parti er lovlig og har all makt.",
    "generalsekretær": "Lederen for partiets administrasjon. I Sovjetunionen ble dette den mektigste stillingen i landet.",
    "planøkonomi": "Et økonomisk system der staten bestemmer hva som skal produseres, hvor mye og til hvilken pris.",
    "kollektivisering": "Når små gårder blir slått sammen til store bruk som eies og styres i fellesskap eller av staten.",
    "den store terroren": "Stalins forfølgelser i 1937–1938, da hundretusener ble skutt og enda flere sendt i fengsel og leir.",
    "Gulag": "Systemet av arbeidsleirer og straffekolonier i Sovjetunionen.",
    "personkult": "Når en leder blir dyrket nesten som en gud, med bilder, statuer og lovsanger overalt.",
    "produksjonsmidlene": "Det som trengs for å produsere varer, for eksempel jord, fabrikker, maskiner og verktøy.",
    "proletariatet": "Marx' ord for arbeiderklassen – de som ikke eier noe annet enn arbeidskraften sin.",
    "klasseløst samfunn": "Et samfunn uten samfunnsklasser, der det ikke finnes rike og fattige.",
    "propaganda": "Informasjon som blir spredt for å påvirke hva folk mener, ofte ensidig eller usann."
  },

  sammendrag: [
    "Før 1917 ble Russland styrt av en tsar med nesten all makt. De fleste var fattige bønder, og arbeiderne i byene levde under elendige forhold.",
    "Etter den blodige søndagen i 1905 fikk Russland en nasjonalforsamling, men tsaren beholdt makten.",
    "Første verdenskrig førte til enorme tap, matmangel og sinne mot tsaren.",
    "I februar 1917 tok kvinner, arbeidere og soldater til gatene, og tsaren måtte gå av. En provisorisk regjering og sovjetene delte makten.",
    "I oktober 1917 tok bolsjevikene under Lenin makten. De ga jord til bøndene, sluttet fred med Tyskland og stengte den valgte forsamlingen.",
    "Etter en brutal borgerkrig vant de røde. Russland ble en ettpartistat, og Sovjetunionen ble opprettet i 1922.",
    "Stalin tok makten etter Lenin. Femårsplaner gjorde landet til en industrimakt, men tvangskollektivisering, hungersnød, terror og Gulag kostet millioner av liv.",
    "Kommunismen lovte et samfunn uten klasser, men endte i diktatur.",
    "Revolusjonen påvirket første verdenskrig, mellomkrigstiden, andre verdenskrig og den kalde krigen, og minnet om den er fortsatt omstridt."
  ],

  oppgaver: {
    1: {
      finn: [
        "Hvem var den siste tsaren i Russland?",
        "Hva var den blodige søndagen?",
        "Hvorfor kalles revolusjonen i mars 1917 for februarrevolusjonen?",
        "Hva var Lenins slagord?",
        "Hvem bygde opp Den røde armé?",
        "Når ble Sovjetunionen opprettet?",
        "Hva var Gulag?"
      ],
      forsta: [
        "Forklar forskjellen på februarrevolusjonen og oktoberrevolusjonen.",
        "Hva er en ettpartistat?",
        "Forklar hva en femårsplan var."
      ],
      diskuter: [
        { tekst: "Hvorfor tror du så mange russere støttet revolusjonen i 1917?", partner: true },
        { tekst: "Hvilken person i dette temaet ville du helst intervjuet? Hva ville du spurt om?", partner: true }
      ]
    },
    2: {
      finn: [
        "Finn tre langsiktige og tre kortsiktige årsaker til revolusjonen i 1917.",
        "Finn fire måter bolsjevikene tok og beholdt makten på.",
        "Finn tre sammenhenger mellom revolusjonen og verdenskrigene."
      ],
      forsta: [
        "Forklar hvordan første verdenskrig bidro til revolusjonen.",
        "Forklar hvordan ideene til Karl Marx henger sammen med revolusjonen, og hvordan virkeligheten ble annerledes.",
        "Forklar hvorfor de røde vant borgerkrigen.",
        "Forklar hvordan Stalin klarte å få all makt."
      ],
      diskuter: [
        { tekst: "Lenin lovte et samfunn uten rike og fattige, men endte med diktatur. Hvorfor tror du det gikk slik?", partner: true },
        { tekst: "Var oktoberrevolusjonen en revolusjon eller et kupp?", partner: true },
        "Bør statuer av Lenin og Stalin rives, eller bør de stå som en påminnelse om historien?"
      ]
    },
    3: {
      finn: [
        "Bruk minst fem avsnitt og lag en tidslinje med forklaringer fra 1905 til 1953. Marker vendepunktene.",
        "Sammenlign den russiske revolusjonen med den franske revolusjonen. Finn minst tre likheter og to forskjeller."
      ],
      forsta: [
        "Forklar hvordan en revolusjon som lovte frihet, endte med et av historiens mest brutale diktaturer. Bruk eksempler fra 1917 til 1938.",
        "Forklar hvordan revolusjonen i 1917 påvirket resten av 1900-tallet. Bruk temaene om mellomkrigstiden, andre verdenskrig og den kalde krigen."
      ],
      diskuter: [
        "Var den russiske revolusjonen en seier for arbeiderne? Drøft.",
        "Drøft påstanden: «Stalin var en naturlig følge av Lenins revolusjon.»",
        { tekst: "Hvorfor er det viktig å huske ofrene for kommunistiske diktaturer – og hvordan bør de huskes?", partner: true }
      ]
    }
  },

  kobletTil: ["sf9-forste-verdenskrig", "sf9-mellomkrigstiden", "sf10-andre-verdenskrig", "sf10-kalde-krigen", "sf8-franske-revolusjonen", "sf8-industrielle-revolusjonen", "sf10-demokrati-diktatur"],

  kilder: [
    { tittel: "Store norske leksikon: Den russiske revolusjon", url: "https://snl.no/Den_russiske_revolusjon" },
    { tittel: "Store norske leksikon: februarrevolusjonen", url: "https://snl.no/februarrevolusjonen_-_den_russiske_revolusjon" },
    { tittel: "Store norske leksikon: oktoberrevolusjonen", url: "https://snl.no/oktoberrevolusjonen" },
    { tittel: "Store norske leksikon: Vladimir Lenin", url: "https://snl.no/Vladimir_Lenin" },
    { tittel: "Store norske leksikon: Josef Stalin", url: "https://snl.no/Josef_Stalin" },
    { tittel: "Store norske leksikon: Lev Trotskij", url: "https://snl.no/Lev_Trotskij" },
    { tittel: "Store norske leksikon: Gulag", url: "https://snl.no/Gulag" },
    { tittel: "Store norske leksikon: kommunisme", url: "https://snl.no/kommunisme" },
    { tittel: "Store norske leksikon: Karl Marx", url: "https://snl.no/Karl_Marx" },
    { tittel: "NDLA: søk på «den russiske revolusjonen»", url: "https://ndla.no/search?query=den+russiske+revolusjonen" }
  ],

  kontroller: [
    "SNL Den russiske revolusjon (fri gjenbruk): ca. 125 mill. innbyggere rundt 1900; bønder ca. 80 %; 2,3 mill. industriarbeidere 1913; blodige søndag 9.1.1905 ca. 130 drept; 3,6 mill. falne eller hardt sårede innen utgangen av 1916.",
    "Februarrevolusjonen 23.2.1917 (8.3 gregoriansk); soldatene går over 27.2; tsaren abdiserer 2.3. Romanov 1613–1917. Lenin hjem i april (aprilteser); julidagene; Kornilov i august; flertall i Petrograd-sovjetet i september.",
    "Oktoberrevolusjonen 25.10.1917 (7.11). Valg til grunnlovgivende forsamling nov. 1917: bolsjevikene ca. 25 %; forsamlingen oppløst januar 1918. Brest-Litovsk mars 1918. Partiet ble Det russiske kommunistparti i mars 1918.",
    "Tsarfamilien drept 17.7.1918 i Jekaterinburg. Tsjekaen desember 1917. Utenlandsk intervensjon (Storbritannia, Frankrike, USA, Japan). Kronstadt mars 1921; NEP; fraksjonsforbud. Sovjetunionen 30.12.1922.",
    "SNL Stalin (fri gjenbruk): generalsekretær 1922–1953; Trotskij utvist 1929; femårsplan 1928; kollektivisering 1929–30; holodomor 1932–33 5–7 mill. døde; den store terror 1937–38; 3–9 mill. omkomne som følge av Stalins politikk; ca. 27 mill. sovjetborgere drept i krigen.",
    "SNL Gulag (fri gjenbruk): ca. 2,5 mill. fanger tidlig på 1950-tallet; 1,5–1,7 mill. døde under eller som følge av leiroppholdet; administrasjonen avviklet 1960.",
    "SNL Trotskij: i Norge juni 1935–desember 1936, utvist etter sovjetisk press; drept i Mexico august 1940. Kollontaj: sovjetisk sendemann i Norge fra 1923.",
    "Memorial: oppløst etter dom i Russlands høyesterett desember 2021; Nobels fredspris 2022 (delt). Arbeiderpartiet i Komintern 1919–1923.",
    "Sjekk at kildelenkene fungerer."
  ]
};
