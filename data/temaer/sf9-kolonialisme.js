/* Tema: Kolonialisme og imperialisme (samfunnsfag – historie, 9. trinn)
   Formatering: se forklaringen øverst i sf8-industrielle-revolusjonen.js
   Utvidet desember 2026 til et stort, mellomstort tema i fem deler, med tekst på tre nivåer
   (lett / vanlig / utfordring). Egen del om Kongofristaten og belgisk Kongo.
   Faktagrunnlag: Store norske leksikon – kolonialisme, imperialisme, koloni, neokolonialisme,
   Afrikas historie, Asias historie, Sør-Amerikas historie, Mellom-Amerikas historie
   (alle begrenset gjenbruk – bare brukt som faktagrunnlag), Tidsskriftet for Den norske
   legeforening (Norske leger i Kongo 1885–1908) og nyhetsdekning av Belgias oppgjør
   (2020–2022). All tekst er skrevet med egne ord.
   Følsomt tema: Volden i Kongo beskrives kort og saklig. Vi viser ikke bilder av ofre,
   bare kart, karikaturer, dokumenter og portretter. */

window.LV = window.LV || {};
window.LV.tema = {
  id: "sf9-kolonialisme",
  fag: "samfunnsfag",
  trinn: 9,
  sprak: "nb",
  tittel: "Kolonialisme og imperialisme",

  ingress: "Rundt år 1900 var nesten hele Afrika og store deler av Asia styrt av europeiske land. Noen få stater i Europa bestemte over en stor del av jordas befolkning. Hvordan kunne det skje? Hvorfor ville de ha kolonier – og hvordan gjorde folk motstand? I dette temaet lærer du om kolonitiden fra 1500 til 1900-tallet, om et av de verste kapitlene i kolonihistorien, Kongo under kong Leopold 2., og om sporene kolonitiden har satt i verden i dag.",

  maal: [
    "forklare begrepene koloni, kolonialisme, imperialisme og nykolonialisme",
    "gjøre rede for årsaker til at europeiske land skaffet seg kolonier, både rundt 1500 og på 1800-tallet",
    "beskrive kolonitiden i Amerika, Afrika og Asia, og hvordan folk gjorde motstand",
    "forklare hva som skjedde i Kongofristaten, og hvordan omverdenen fikk vite om det",
    "drøfte følgene av kolonitiden og spørsmål om ansvar, unnskyldning og erstatning i dag"
  ],

  startsporsmal: "Hvorfor snakker man engelsk i India og Nigeria, fransk i Senegal og spansk i Mexico? Har du noen ideer?",

  avsnitt: [

    // =========================================================
    // DEL 1: HVA ER KOLONIALISME OG IMPERIALISME?
    // =========================================================
    {
      del: "Hva er kolonialisme og imperialisme?",
      tittel: "Koloni, kolonialisme og imperialisme",
      lett: [
        "En **koloni** er et område som blir styrt av et annet land, ofte langt borte.",
        "Landet som styrer, kalles en **kolonimakt**.",
        "**Kolonialisme** er når et land skaffer seg og styrer kolonier.",
        "**Imperialisme** betyr at et land prøver å få **makt** over andre land og folk.",
        "Tiden fra rundt **1870** til **1914** kalles **imperialismens tid**."
      ],
      tekst: [
        "En [[koloni]] er et område som blir erobret og styrt av en stat utenfor området, ofte langt borte. Staten som styrer, kalles en [[kolonimakt]]. [[Kolonialisme]] er når stater erobrer og kontrollerer andre områder og folk for å få politisk, økonomisk eller kulturell kontroll. Nesten alle kolonier ble opprettet der det allerede bodde folk, og folkene gjorde nesten alltid motstand.",
        "[[Imperialisme]] betyr at en stat legger under seg, eller prøver å legge under seg, andre stater og samfunn – med krig, økonomisk press eller politisk kontroll – og former dem etter sitt eget mønster. Ordet kommer fra det latinske «imperium», som betyr makt eller rike. Selve ordet ble vanlig i Storbritannia på 1870-tallet. Tiden fra rundt 1870 til første verdenskrig i 1914 kalles ofte **imperialismens tid**.",
        "Når en tidligere kolonimakt fortsatt har stor økonomisk og politisk makt over et land etter at landet er blitt selvstendig, kalles det [[nykolonialisme]]."
      ],
      utfordring: [
        "Historikere skiller mellom **kolonisering** – at folk flytter ut og bosetter seg et nytt sted – og **kolonialisme** – at en stat oppretter og styrer kolonier for å bli mektigere. Hvorfor kan det være nyttig å skille mellom disse to? Gi et eksempel på hver."
      ],
      stoppOgTenk: "Hva er forskjellen på kolonialisme og imperialisme? Forklar med egne ord."
    },
    {
      del: "Hva er kolonialisme og imperialisme?",
      tittel: "En lang historie",
      lett: [
        "Kolonier er ikke noe nytt.",
        "For rundt **3000 år** siden grunnla **fønikerne** kolonier rundt Middelhavet.",
        "**Romerriket** erobret store områder og styrte mange folk.",
        "Også **vikingene** grunnla kolonier, for eksempel i Irland.",
        "Når vi snakker om kolonialisme i dag, mener vi oftest **europeiske** land som skaffet seg kolonier **etter 1500**."
      ],
      tekst: [
        "Kolonier har en lang historie. De første vi kjenner til, ble grunnlagt av fønikerne rundt Middelhavet fra rundt 1000 år før vår tidsregning, for å drive handel. Greske bystater opprettet kolonier for å gi land og levebrød til en voksende befolkning. Romerriket la under seg store områder og mange folk. Senere bygde også islamske riker, mongolene, osmanerne og flere kinesiske dynastier store riker. Fra 800-tallet grunnla vikingene kolonier i blant annet Irland.",
        "Når vi snakker om kolonialisme i dag, mener vi likevel oftest at europeiske stater skaffet seg kolonier utenfor Europa fra rundt 1500. Historikere deler ofte denne tiden i to faser. Den første fasen, fra 1500 til rundt 1800, handlet mest om handel, gull og plantasjer, særlig i Amerika. Den andre fasen kom med industrialiseringen på 1800-tallet. Da ble det viktigere å dominere og kontrollere koloniene direkte. Det er denne fasen som kalles imperialismen."
      ],
      utfordring: [
        "Også Danmark-Norge hadde kolonier: handelsstasjoner i Ghana og India, og øyene i Dansk Vestindia i Karibia, der slaver arbeidet på sukkerplantasjene. Hvorfor tror du denne delen av historien har vært lite kjent i Norge?"
      ]
    },
    {
      del: "Hva er kolonialisme og imperialisme?",
      tittel: "Hvorfor ville de ha kolonier?",
      lett: [
        "Det var flere grunner til at europeiske land ville ha kolonier.",
        "**Penger:** Industrien trengte **råvarer** og steder å selge varene sine.",
        "**Makt:** Kolonier viste at landet var **sterkt**.",
        "**Ideer:** Mange europeere trodde at de var **bedre** enn andre folk og skulle «sivilisere» dem. Det var **rasisme**.",
        "**Folk:** Mange europeere **utvandret** til koloniene."
      ],
      tekst: [
        "Det var flere grunner til at europeiske land ville ha kolonier. Den første var økonomisk. Rundt 1500 var Spania på jakt etter gull og sølv. På 1800-tallet trengte industrien [[råvarer]] som bomull, gummi, kobber og olje, og nye markeder der den kunne selge varene sine og investere penger.",
        "Den andre grunnen var makt og prestisje. Kolonier ga stormaktene havner for flåten og viste at landet var mektig. Ingen ville bli forbigått av konkurrentene. Tyskland og Italia, som først ble samlet på 1800-tallet, mente de hadde fått for lite av «kaka».",
        "Den tredje grunnen var ideer. Mange europeere mente at de var mer «siviliserte» enn andre folk, og at de hadde en plikt til å spre kristendom og europeisk kultur. Den britiske forfatteren Rudyard Kipling kalte dette «den hvite manns byrde» i et dikt fra 1899. Slike tanker bygde på [[rasisme]] – troen på at noen folk er mer verdt enn andre. I tillegg utvandret millioner av europeere til koloniene for å skaffe seg jord og arbeid."
      ],
      utfordring: [
        "Mange kolonimakter sa at de kom for å «hjelpe» og «sivilisere». Hvorfor kan det være farlig når undertrykking blir forklart som hjelp? Finn eksempler i resten av temaet."
      ],
      stoppOgTenk: "Hvilken av grunnene tror du var viktigst? Begrunn svaret."
    },

    // =========================================================
    // DEL 2: DEN FØRSTE KOLONITIDEN (1500–1800)
    // =========================================================
    {
      del: "Den første kolonitiden",
      tittel: "Erobringen av Amerika",
      lett: [
        "Etter **1492** erobret **Spania** og **Portugal** store deler av Amerika.",
        "I **1494** delte de verden mellom seg i en avtale.",
        "Spanske soldater erobret **aztekerriket** i Mexico og **inkariket** i Peru.",
        "De tok med seg **gull** og **sølv** til Europa.",
        "Millioner av urfolk døde av **sykdommer**, **krig** og **tvangsarbeid**."
      ],
      tekst: [
        "Etter at Kristoffer Columbus kom til Amerika i 1492, var Spania og Portugal først ute med å skaffe seg kolonier. I [[Tordesillastraktaten]] fra 1494 delte de to landene de nye områdene utenfor Europa mellom seg langs en linje i Atlanterhavet. Spania skulle ha det som lå vest for linjen, og Portugal det som lå øst for den. Det er grunnen til at Brasil i dag er portugisiskspråklig, mens resten av Sør-Amerika snakker spansk.",
        "Fra 1519 erobret Hernán Cortés aztekerriket i Mexico, og fra 1532 erobret Francisco Pizarro inkariket i Andesfjellene. Inkakongen Atahualpa ble tatt til fange, fratatt gullet og drept. Spanjolene hadde hester, stål og skytevåpen, og de fikk hjelp av urfolk som var fiender av aztekerne og inkaene. Men den viktigste grunnen var sykdommene europeerne hadde med seg.",
        "Urfolkene i Amerika hadde ingen motstandskraft mot sykdommer som kopper og meslinger. Sammen med krig, tvangsarbeid i gruver og sult førte de til at befolkningen falt kraftig mange steder – noen steder med opptil ni av ti. Gull og sølv fra Amerika gjorde Spania rikt en periode, men pengene gikk mest til kriger i Europa."
      ],
      utfordring: [
        "Hvordan kunne noen hundre spanske soldater erobre riker med millioner av innbyggere? Vurder de ulike forklaringene: våpen, allierte, sykdommer og indre strid i rikene. Hvilken tror du var viktigst?"
      ],
      stoppOgTenk: "Hvorfor snakker man portugisisk i Brasil, men spansk i resten av Sør-Amerika?"
    },
    {
      del: "Den første kolonitiden",
      tittel: "Slavehandel og plantasjer",
      lett: [
        "I Amerika ble det laget store **plantasjer** med sukker, tobakk og bomull.",
        "Europeerne trengte mange arbeidere.",
        "Over **12 millioner** afrikanere ble fraktet over Atlanterhavet som **slaver**.",
        "Dette kalles **trekanthandelen**.",
        "Også **Danmark-Norge** var med på slavehandelen."
      ],
      tekst: [
        "I Brasil, Karibia og Nord-Amerika anla europeerne store [[plantasjer|plantasje]] der det ble dyrket sukker, tobakk, kaffe og bomull. Plantasjene trengte mye arbeidskraft, og europeerne kjøpte slaver i Vest-Afrika. Det oppsto det som kalles [[trekanthandelen]]: Skip fraktet varer fra Europa til Afrika, slaver fra Afrika til Amerika og sukker, tobakk og bomull fra Amerika tilbake til Europa.",
        "Det er usikkert hvor mange som ble ført ut av Afrika, men forskere regner med minst 12 millioner over Atlanterhavet – og enda flere hvis man regner med andre ruter. Mange døde under overfarten eller kort tid etter. For Afrika var handelen katastrofal. Krig ble ført for å ta fanger, og samfunn ble tappet for unge mennesker.",
        "Også Danmark-Norge var med. Kongeriket hadde handelsfort på Gullkysten i dagens Ghana og øyer i Karibia, Dansk Vestindia, der slaver arbeidet på sukkerplantasjene. Danmark solgte øyene til USA i 1917. I dag heter de De amerikanske Jomfruøyene."
      ],
      utfordring: [
        "Mange norske kjøpmenn og sjøfolk tjente penger på handelen med sukker og andre plantasjevarer. Hvor mye ansvar har et land for det som skjedde mens det var i union med et annet land? Diskuter."
      ],
      stoppOgTenk: "Hvorfor kalles det «trekanthandelen»?"
    },
    {
      del: "Den første kolonitiden",
      tittel: "Handelskompanier og merkantilisme",
      lett: [
        "På **1600-tallet** ble **Nederland**, **England** og **Frankrike** viktige kolonimakter.",
        "Mye av handelen ble drevet av store **handelskompanier**.",
        "Det mest kjente er det britiske **Ostindiske kompani**, som ble grunnlagt i **1600**.",
        "Kolonimaktene mente at koloniene var til for **moderlandets** skyld.",
        "Koloniene fikk ofte bare handle med sin egen kolonimakt."
      ],
      tekst: [
        "På 1600-tallet tok Nederland, England og Frankrike over ledelsen i kappløpet om kolonier. Nederland var den store handelsmakten og drev portugiserne bort fra Molukkene (Krydderøyene), Sri Lanka og Malakka. England og Frankrike kjempet om Nord-Amerika, Karibia og India.",
        "Mye av koloniseringen ble drevet av private [[handelskompanier|handelskompani]] med kongelig tillatelse. Det britiske Ostindiske kompani ble grunnlagt i 1600, og det nederlandske i 1602. Kompaniene hadde egne hærer og skip og kunne føre krig og inngå avtaler med herskere. Etter hvert styrte det britiske kompaniet store deler av India.",
        "Den økonomiske tankegangen på denne tiden kalles [[merkantilisme]]. Den gikk ut på at et land ble rikt ved å selge mer enn det kjøpte. Koloniene var til for moderlandets skyld: De skulle levere billige råvarer og kjøpe ferdigvarer fra moderlandet, og de fikk ofte ikke lov til å bygge opp sin egen industri."
      ],
      utfordring: [
        "Et privat selskap med egen hær som styrer millioner av mennesker – hvilke problemer kan det gi? Sammenlign med makten store internasjonale selskaper har i dag."
      ]
    },
    {
      del: "Den første kolonitiden",
      tittel: "Koloniene river seg løs",
      lett: [
        "Noen kolonier ble **selvstendige** allerede på **1700-** og **1800-tallet**.",
        "I **1776** erklærte de britiske koloniene i Nord-Amerika seg uavhengige. Det ble **USA**.",
        "Tidlig på **1800-tallet** ble de spanske koloniene i Latin-Amerika selvstendige.",
        "**Haiti** ble selvstendig i **1804** etter et slaveopprør.",
        "Men urfolk og etterkommere av slaver fikk ofte **ikke** mer makt."
      ],
      tekst: [
        "Noen kolonier rev seg løs tidlig. De britiske koloniene i Nord-Amerika var misfornøyde med at de måtte betale skatt uten å ha noe å si. I 1776 erklærte de seg uavhengige, og etter en krig ble USA en selvstendig stat. På den franske øya Saint-Domingue gjorde slavene opprør, og i 1804 ble Haiti den første staten grunnlagt av tidligere slaver.",
        "Tidlig på 1800-tallet ble de fleste spanske og portugisiske koloniene i Latin-Amerika selvstendige, blant annet under ledelse av Simón Bolívar. Spania var svekket etter Napoleonskrigene. Men det var ofte etterkommerne av europeiske innvandrere som fikk makten. Urfolk og etterkommere av slaver forble fattige og hadde lite å si.",
        "I 1823 la USA fram [[Monroe-doktrinen]]. Den sa at europeiske makter ikke skulle blande seg inn i Amerika. Senere ble den også brukt til å rettferdiggjøre at USA selv blandet seg inn i landene i Mellom- og Sør-Amerika."
      ],
      utfordring: [
        "USA ble grunnlagt i et opprør mot en kolonimakt, men tok senere selv kolonier. Hvordan kan et land som selv har kjempet for frihet, ende opp med å styre andre?"
      ]
    },

    // =========================================================
    // DEL 3: IMPERIALISMENS TID (1870–1914)
    // =========================================================
    {
      del: "Imperialismens tid",
      tittel: "Kappløpet om Afrika",
      lett: [
        "I **1870** styrte afrikanerne fortsatt **det meste** av Afrika.",
        "**40 år** senere var nesten hele Afrika delt mellom **europeiske** land.",
        "På **Berlinkonferansen** i 1884–1885 bestemte europeerne reglene for delingen.",
        "**Ingen afrikanere** var med.",
        "Mange grenser ble tegnet med **linjal** på kartet.",
        "Europeerne hadde **dampskip**, **medisin mot malaria** og **maskingevær**."
      ],
      tekst: [
        "I 1870 var det meste av Afrika fortsatt styrt av afrikanere. Europeerne hadde bare handelsstasjoner og kolonier langs kysten, i tillegg til Algerie i nord og Kappkolonien i sør. Bare 40 år senere var nesten hele kontinentet delt mellom Storbritannia, Frankrike, Belgia, Tyskland, Italia, Spania og Portugal. Dette kalles [[kappløpet om Afrika]].",
        "På [[Berlinkonferansen]] fra november 1884 til februar 1885 møttes europeiske stormakter og USA for å bli enige om reglene for delingen, særlig om handelen langs de store elvene Niger og Kongo. Ingen afrikanere var invitert. Grensene ble ofte trukket på kartet, mange steder som rette linjer, uten tanke på hvor folkegrupper og riker lå. Mange av dagens grenser i Afrika stammer fra denne tiden.",
        "Europeerne hadde overtaket fordi de hadde ny teknologi: dampskip som kunne gå oppover elvene, kinin mot malaria og maskingevær. Med unntak av områder der mange europeere slo seg ned, som Sør-Afrika og Algerie, ble mange kolonier styrt av få europeere. De brukte ofte lokale ledere og soldater, og økonomien i koloniene ble bygd opp for å levere råvarer til Europa."
      ],
      utfordring: [
        "Sammenlign kartet over Afrika i 1880 med kartet fra 1913. Hva var det europeerne var mest interessert i å få kontroll over? Hvorfor tror du rette grenselinjer kan skape problemer i dag?"
      ],
      stoppOgTenk: "Hva sier det om holdningene til europeerne at ingen afrikanere var med på Berlinkonferansen?"
    },
    {
      del: "Imperialismens tid",
      tittel: "Motstand i Afrika",
      lett: [
        "Mange afrikanere **gjorde motstand** mot kolonimaktene.",
        "I **1896** slo **Etiopia** en italiensk hær i slaget ved **Adwa**.",
        "**Etiopia** og **Liberia** var de eneste landene i Afrika som ikke ble kolonisert.",
        "Kolonimaktene slo ofte motstanden ned med stor **vold**.",
        "I **Namibia** drepte tyske soldater titusenvis av herero og nama i 1904–1908."
      ],
      tekst: [
        "Kolonimaktene møtte motstand nesten overalt. Mange steder kjempet afrikanske riker og folk mot erobrerne, særlig de islamske rikene på savannen i Vest-Afrika. Andre steder gjorde folk motstand ved å nekte å betale skatt, flykte unna tvangsarbeid eller holde fast ved sin egen religion og kultur.",
        "Det mest kjente eksempelet på seier er slaget ved **Adwa** i 1896. Der slo Etiopias hær under keiser Menelik 2. en italiensk invasjonshær. Etiopia forble selvstendig og ble et symbol på afrikansk frihet. Liberia, som var grunnlagt av frigitte slaver fra USA, ble heller ikke kolonisert.",
        "Kolonimaktene slo ofte motstanden ned med svært hard vold. Da herero- og namafolket gjorde opprør i Tysk Sørvest-Afrika (dagens Namibia) i 1904, svarte Tyskland med en krig der titusenvis ble drept eller døde av sult og tørst i ørkenen og i fangeleirer. I 2021 erkjente Tyskland at dette var et [[folkemord]]."
      ],
      utfordring: [
        "Hvorfor tror du seieren ved Adwa ble så viktig, ikke bare for Etiopia, men for hele Afrika og for svarte mennesker i andre deler av verden?"
      ]
    },
    {
      del: "Imperialismens tid",
      tittel: "Britisk India",
      lett: [
        "**Storbritannia** hadde det største imperiet av alle.",
        "Den viktigste kolonien var **India**. Den ble kalt «juvelen i kronen».",
        "Først ble India styrt av et **handelskompani**.",
        "Etter et stort **opprør** i 1857 overtok den britiske staten.",
        "Britene bygde jernbaner, men styrte landet for sin egen skyld. Store **hungersnøder** kostet millioner av liv.",
        "I **1947** ble India selvstendig."
      ],
      tekst: [
        "Storbritannia hadde det største imperiet av alle. Rundt 1920 styrte britene rundt en firedel av verdens befolkning. Den viktigste kolonien var **India**, som ble kalt «juvelen i kronen». Det britiske Ostindiske kompani la steg for steg under seg store deler av India. Etter et stort opprør i 1857 overtok den britiske staten styret i 1858, og i 1876 fikk dronning Victoria tittelen keiserinne av India.",
        "Britene bygde jernbaner, havner, skoler og en stor administrasjon, men de styrte landet i sin egen interesse. Indisk tekstilindustri tapte i konkurransen mot billige britiske varer, og bønder måtte dyrke varer for eksport. Flere store hungersnøder kostet millioner av liv.",
        "På 1900-tallet vokste en sterk selvstendighetsbevegelse fram, ledet av blant andre Mahatma Gandhi. I 1947 ble India og Pakistan selvstendige – du kan lese mer om dette i temaet om avkolonisering."
      ],
      utfordring: [
        "Noen britiske politikere har hevdet at India «fikk mye» av britene, som jernbaner og et felles språk. Mange indiske historikere er sterkt uenige. Hvordan kan man vurdere slike påstander? Hvem fikk mest ut av jernbanene?"
      ]
    },
    {
      del: "Imperialismens tid",
      tittel: "Kina, Japan og Sørøst-Asia",
      lett: [
        "Også store deler av **Asia** kom under europeisk kontroll.",
        "Storbritannia førte to **opiumskriger** mot Kina og tvang Kina til å åpne seg for handel.",
        "**Frankrike** tok Vietnam, Laos og Kambodsja. **Nederland** styrte Indonesia.",
        "**Japan** moderniserte seg raskt og ble selv en **kolonimakt**.",
        "Rundt **1900** var bare noen få land i Asia ikke kolonisert."
      ],
      tekst: [
        "Kina var ikke en koloni, men ble presset av stormaktene. Britiske kjøpmenn solgte opium til Kina, og da Kina prøvde å stoppe handelen, førte Storbritannia to [[opiumskriger|opiumskrig]] (1839–1842 og 1856–1860). Kina måtte åpne havner, gi fra seg Hongkong og gi europeerne handelsrettigheter på urettferdige vilkår. Kinesere kaller perioden «hundreårsydmykelsen».",
        "Frankrike tok kontroll over Indokina (dagens Vietnam, Laos og Kambodsja), og Nederland styrte Nederlandsk Ostindia (dagens Indonesia). Russland utvidet seg østover gjennom Sibir og inn i Sentral-Asia.",
        "Japan hadde vært lukket for omverdenen i over 200 år, men i 1853 ble landet tvunget til å åpne seg av amerikanske krigsskip. Japan moderniserte seg svært raskt og ble selv en kolonimakt. Landet vant en krig mot Kina i 1894–1895, tok Taiwan og gjorde Korea til koloni i 1910. Rundt 1900 var det meste av Asia, med unntak av Japan, Kina og Thailand, under europeisk styre eller kontroll."
      ],
      utfordring: [
        "Kina og Japan reagerte svært ulikt på presset fra stormaktene. Hvorfor tror du Japan klarte å modernisere seg så raskt? Hvilke følger fikk det for nabolandene?"
      ]
    },
    {
      del: "Imperialismens tid",
      tittel: "USA som imperiemakt",
      lett: [
        "USA hadde selv vært en koloni, men ble også en **imperiemakt**.",
        "Mange amerikanere mente at USA var **forutbestemt** til å styre hele Nord-Amerika.",
        "I **1898** vant USA en krig mot Spania og tok **Filippinene**, **Puerto Rico** og **Guam**.",
        "USA blandet seg ofte inn i landene i **Mellom-Amerika**, blant annet for å beskytte amerikanske selskaper."
      ],
      tekst: [
        "USA var grunnlagt i et opprør mot en kolonimakt, men utvidet seg selv kraftig. Mange amerikanere mente at landet hadde en «Manifest Destiny» – en forutbestemt rett til å styre hele kontinentet fra kyst til kyst. Det gikk hardt ut over urfolkene, som ble drevet bort fra landene sine.",
        "I 1898 vant USA den spansk-amerikanske krigen og tok over Filippinene, Puerto Rico og Guam. På Filippinene slo USA ned et forsøk på å opprette en selvstendig republikk. Cuba ble formelt selvstendig, men USA beholdt stor makt der og har fortsatt marinebasen Guantánamo.",
        "I Mellom-Amerika ble store plantasjer med bananer og kaffe eid av amerikanske selskaper. USA grep flere ganger militært inn i land som Nicaragua, Honduras og Haiti for å beskytte amerikanske interesser. Uttrykket [[bananrepublikk]] ble brukt om land der utenlandske selskaper og en liten elite hadde mye av makten."
      ],
      utfordring: [
        "Er det imperialisme når et land ikke tar formell kontroll over et annet land, men likevel bestemmer mye gjennom økonomisk makt? Bruk eksempelet med Mellom-Amerika."
      ]
    },

    // =========================================================
    // DEL 4: KONGO UNDER LEOPOLD 2.
    // =========================================================
    {
      del: "Kongo under Leopold 2.",
      tittel: "En konges private koloni",
      lett: [
        "**Leopold 2.** var konge i **Belgia**.",
        "Han ville ha en koloni, men Belgia ville ikke.",
        "Han sa at han ville **hjelpe** folk i Afrika og stoppe slavehandelen.",
        "I **1885** fikk han et enormt område rundt **Kongoelva**. Det var hans **private** eiendom.",
        "Området var rundt **80 ganger** så stort som Belgia.",
        "Leopold reiste **aldri** dit selv."
      ],
      tekst: [
        "Kong **Leopold 2.** av Belgia drømte om en koloni, men den belgiske regjeringen var ikke interessert. Leopold bestemte seg derfor for å skaffe seg en koloni selv. I 1876 inviterte han oppdagelsesreisende og forskere til en konferanse i Brussel og sa at målet var å bekjempe slavehandelen og bringe «sivilisasjon» til Sentral-Afrika. Han leide inn den kjente oppdagelsesreisende Henry Morton Stanley, som inngikk avtaler med lokale ledere langs Kongoelva. Mange av dem forsto ikke at de skrev under på å gi fra seg landet sitt.",
        "På Berlinkonferansen fikk Leopold de andre stormaktene med på at han skulle styre området. I 1885 ble [[Kongofristaten]] opprettet. Det var ikke en belgisk koloni, men Leopolds private eiendom. Området var over to og en halv million kvadratkilometer – rundt 80 ganger så stort som Belgia. Leopold styrte det fra Brussel og satte aldri sin fot der selv.",
        "Navnet «fristat» og løftene om å hjelpe befolkningen sto i grell kontrast til det som skjedde. Leopold trengte penger, og målet ble å hente ut mest mulig verdier så raskt som mulig."
      ],
      utfordring: [
        "Leopold presenterte prosjektet sitt som humanitært – han skulle jo bekjempe slavehandel. Hvorfor tror du så mange lot seg lure? Hvilke advarselstegn kunne de ha sett?"
      ],
      stoppOgTenk: "Hva var spesielt med Kongofristaten sammenlignet med andre kolonier?"
    },
    {
      del: "Kongo under Leopold 2.",
      tittel: "Gummi og tvang",
      lett: [
        "På **1890-tallet** ble **gummi** svært verdifullt. Det trengtes til dekk på sykler og biler.",
        "I Kongo vokste det mye **vill gummi**.",
        "Folk ble **tvunget** til å samle gummi. Hver landsby fikk en **kvote**.",
        "De som ikke klarte kvoten, ble straffet med **grov vold**. Mange ble drept.",
        "Folk mistet hjemmene sine og døde av **sult** og **sykdom**.",
        "Ingen vet hvor mange som døde, men forskere regner med **flere millioner**."
      ],
      tekst: [
        "På 1890-tallet økte etterspørselen etter [[gummi]] kraftig, fordi den trengtes til dekk på sykler og etter hvert biler. I Kongo vokste det vill gummi i regnskogen. Leopold erklærte at det meste av landet tilhørte staten, og ga store områder til private selskaper. Befolkningen ble tvunget til å samle gummi og elfenben uten betaling. Hver landsby fikk en kvote.",
        "Systemet ble holdt oppe med vold. Hæren og politiet i kolonien, [[Force Publique]], besto av afrikanske soldater ledet av europeiske offiserer. Kvinner ble tatt som gisler til mennene kom tilbake med nok gummi. De som ikke leverte nok, ble pisket eller drept, og landsbyer ble brent. Soldatene måtte vise at de hadde brukt kulene på å drepe mennesker, og som bevis ble det hogd av hender. Dette er blitt et symbol på grusomhetene i Kongo.",
        "Mange flyktet inn i skogen og fikk ikke dyrket mat. Sult og sykdommer som sovesyke spredte seg. Det finnes ingen sikre tall for hvor mange som døde, fordi det ikke ble gjort folketellinger, og fordi mange dokumenter senere ble ødelagt. Forskere anslår at befolkningen falt med flere millioner. Noen anslag er så høye som ti millioner, mens andre forskere mener tallet var lavere. Alle er enige om at det var en katastrofe."
      ],
      utfordring: [
        "Historikere er uenige om hvor mange som døde i Kongo, og om det er riktig å kalle det et folkemord. Hvorfor er det vanskelig å finne sikre tall? Betyr usikkerheten om tallene at forbrytelsene var mindre alvorlige?"
      ],
      stoppOgTenk: "Hvordan henger gummidekk på sykler i Europa sammen med det som skjedde i Kongo?"
    },
    {
      del: "Kongo under Leopold 2.",
      tittel: "Nordmenn i Kongo",
      lett: [
        "Leopold trengte folk til å drive kolonien. Han hentet dem fra **mange land**.",
        "Over **200 nordmenn** arbeidet i Kongo mens Leopold styrte.",
        "De fleste var **sjøfolk** på elvebåtene. Mange var **offiserer** i hæren.",
        "Også norske **leger** og jurister dro dit.",
        "Det betyr at også nordmenn var en del av systemet."
      ],
      tekst: [
        "Belgia var et lite land, og Leopold rekrutterte folk fra mange land i Europa til å drive kolonien. Over 200 nordmenn arbeidet i Kongofristaten mellom 1885 og 1908. Den største gruppen var sjøfolk som jobbet på dampbåtene på Kongoelva. Den nest største gruppen var militære offiserer i Force Publique. Også jurister, fem leger og andre dro dit. De fleste ble ansatt for tre år om gangen.",
        "For mange unge nordmenn var Kongo et eventyr og en mulighet til å tjene penger og gjøre karriere. Noen skrev brev og dagbøker hjem som forteller om det de var med på. Andre beskrev det de så, uten å stille spørsmål ved det. Kongo er derfor også en del av norsk historie. Forskere ved norske universiteter har i de siste årene undersøkt hvilken rolle nordmenn og andre skandinaver spilte."
      ],
      utfordring: [
        "Kan man holde en ung norsk sjømann på en elvebåt ansvarlig for det som skjedde i Kongo? Drøft hvor mye ansvar den enkelte har når man er en liten del av et stort, urettferdig system."
      ],
      stoppOgTenk: "Hvorfor tror du det norske engasjementet i Kongo har vært lite kjent?"
    },
    {
      del: "Kongo under Leopold 2.",
      tittel: "Verden får vite",
      lett: [
        "Etter hvert kom det **rapporter** om grusomhetene i Kongo.",
        "Misjonærer tok **fotografier** og skrev om det de så.",
        "I **1904** skrev den britiske diplomaten **Roger Casement** en rapport.",
        "**Edmund Morel** startet en stor **protestkampanje**.",
        "I **1908** måtte Leopold gi fra seg Kongo. Det ble en **belgisk koloni**."
      ],
      tekst: [
        "Det tok tid før omverdenen reagerte, men etter hvert kom det rapporter. Allerede i 1890 skrev den afroamerikanske historikeren George Washington Williams et åpent brev til Leopold der han beskrev overgrepene. Misjonærer, blant dem britiske misjonærer og den svenske baptisten Edvard Sjöblom, fortalte om det de så. Misjonæren Alice Seeley Harris tok fotografier som ble vist på møter i Europa og USA.",
        "I 1904 la den britiske konsulen **Roger Casement** fram en rapport etter en reise i Kongo. Samme år startet den britiske journalisten **Edmund Dene Morel** Congo Reform Association, og forfatteren Mark Twain skrev en bitende satire om Leopold. Kampanjen mot Leopold regnes som en av de første store internasjonale menneskerettighetskampanjene.",
        "Presset ble så stort at den belgiske staten i 1908 overtok Kongo fra kongen. Det ble nå [[Belgisk Kongo]]. Før overleveringen skal Leopold ha latt mye av arkivet over Kongofristaten brenne. Han døde året etter. Tvangsarbeidet ble mindre brutalt, men kolonistyret fortsatte i over 50 år."
      ],
      utfordring: [
        "Fotografiene av Alice Seeley Harris var avgjørende for kampanjen. Hvorfor kan bilder påvirke folk mer enn rapporter med tall? Finnes det eksempler på det samme i dag?",
        "Mange av dem som protesterte, var ikke imot kolonialisme i seg selv – bare mot Leopolds brutale styre. Hva sier det om holdningene på den tiden?"
      ],
      stoppOgTenk: "Hvorfor tror du det tok så lang tid før resten av verden reagerte på det som skjedde i Kongo?"
    },
    {
      del: "Kongo under Leopold 2.",
      tittel: "Kongo og Belgia i dag",
      lett: [
        "Kongo ble **selvstendig** i **1960**. **Patrice Lumumba** ble statsminister.",
        "Kort tid etter ble han **drept**. Belgia hadde et **moralsk ansvar**.",
        "Landet har hatt mange **kriger** og mye **fattigdom**, selv om det er rikt på naturressurser.",
        "I **2020** uttrykte Belgias konge **dyp beklagelse**, men ga ingen offisiell **unnskyldning**.",
        "Mange statuer av Leopold 2. har blitt diskutert, og noen er fjernet."
      ],
      tekst: [
        "Belgisk Kongo ble selvstendig 30. juni 1960, og **Patrice Lumumba** ble landets første statsminister. Han ble drept i januar 1961. En belgisk granskning kom i 2001 fram til at Belgia hadde et «moralsk ansvar» for drapet. I 2022 leverte Belgia tilbake en tann, den eneste kjente levningen etter Lumumba, til familien hans.",
        "Etter selvstendigheten har Kongo – i dag Den demokratiske republikken Kongo – vært preget av diktatur, kriger og fattigdom, selv om landet har noen av verdens største forekomster av mineraler som kobolt og kobber, som brukes i batterier og mobiltelefoner. Mange mener at kolonitiden er en viktig del av forklaringen.",
        "I Belgia har oppgjøret med fortiden tatt lang tid. I 2020, på 60-årsdagen for Kongos selvstendighet, ble kong Philippe den første belgiske kongen som uttrykte «dypeste beklagelse» for volden og grusomhetene. Han gjentok det på et besøk i Kongo i 2022, men ga ingen formell unnskyldning. En egen kommisjon i det belgiske parlamentet undersøkte kolonitiden fra 2020, men partiene ble ikke enige om en offisiell unnskyldning. Statuer av Leopold 2. har blitt tagget og noen er fjernet."
      ],
      utfordring: [
        "Hva er forskjellen på å uttrykke «dyp beklagelse» og å be om unnskyldning? Hvorfor tror du det er så vanskelig for Belgia å be om unnskyldning? Tenk på krav om erstatning.",
        "Bør statuer av personer som Leopold 2. fjernes, stå igjen med en forklaring, eller flyttes til et museum? Begrunn svaret."
      ],
      stoppOgTenk: "Hvordan kan noe som skjedde for over hundre år siden, fortsatt påvirke et land i dag?"
    },

    // =========================================================
    // DEL 5: SPORENE ETTER KOLONITIDEN
    // =========================================================
    {
      del: "Sporene etter kolonitiden",
      tittel: "Grenser, språk og økonomi",
      lett: [
        "De fleste koloniene ble **selvstendige** etter **andre verdenskrig**.",
        "I **1960** bestemte **FN** at alle kolonier skulle få bli frie.",
        "Men kolonitiden har satt **spor**.",
        "Mange grenser i Afrika skaper **konflikter**.",
        "Mange land selger fortsatt mest **råvarer**.",
        "**Engelsk**, **fransk**, **spansk** og **portugisisk** snakkes over hele verden."
      ],
      tekst: [
        "De fleste koloniene ble selvstendige etter andre verdenskrig, de fleste afrikanske landene på 1950- og 60-tallet. I 1960 vedtok FN en erklæring om at alle kolonier skulle få sin frihet, og at ingen nye kolonier skulle opprettes. Du kan lese mer om dette i temaet om avkolonisering.",
        "Men kolonitiden har satt dype spor. Grenser som ble trukket av kolonimaktene, delte noen folk og samlet andre som hadde lite til felles. Det har bidratt til konflikter og borgerkriger. Økonomien i mange tidligere kolonier ble bygd opp for å selge råvarer som kaffe, kakao, kobber og olje, mens ferdigvarer ble importert. Mye av fortjenesten havner fortsatt andre steder.",
        "Kolonitiden har også formet språk, religion og kultur. Engelsk, fransk, spansk og portugisisk ble verdensspråk fordi de ble spredt gjennom koloniene. I mange tidligere kolonier er kolonimaktens språk fortsatt offisielt språk og undervisningsspråk. Kolonitidens rasisme har også satt spor i holdninger, både i tidligere kolonier og i Europa."
      ],
      utfordring: [
        "Mange afrikanske ledere valgte å beholde kolonigrensene etter selvstendigheten, fordi de var redde for at nye grenser ville føre til krig. Var det et klokt valg? Hvilke alternativer fantes?"
      ],
      stoppOgTenk: "Finn et land der kolonimaktens språk fortsatt er offisielt språk."
    },
    {
      del: "Sporene etter kolonitiden",
      tittel: "Nykolonialisme",
      lett: [
        "Mange land ble **formelt** frie, men tidligere kolonimakter beholdt ofte mye **makt**.",
        "Det kalles **nykolonialisme**.",
        "Det kan skje gjennom **penger**, **handel**, **lån** og **militære baser**.",
        "Frankrike har for eksempel hatt et svært tett forhold til sine tidligere kolonier i Afrika.",
        "Noen mener at store land som **Kina** og **USA** i dag også har slik makt."
      ],
      tekst: [
        "Selv om koloniene ble selvstendige, beholdt de tidligere kolonimaktene ofte mye økonomisk og politisk makt. Dette kalles [[nykolonialisme]] eller neokolonialisme. Det kan skje gjennom kontroll over gruver og plantasjer, gjennom lån og gjeld, gjennom handelsavtaler eller ved at den tidligere kolonimakten støtter ledere som tjener dens interesser.",
        "Frankrike har lenge hatt et særlig tett forhold til mange av sine tidligere kolonier i Afrika, med militære baser, en felles valuta og nære bånd mellom politikere. Dette kalles ofte «Françafrique». Ordet nykolonialisme brukes også om måten supermaktene USA og Sovjetunionen fikk innflytelse over land i Afrika, Asia og Latin-Amerika under den kalde krigen. I dag diskuteres det om Kinas store investeringer og lån til fattige land er en ny form for imperialisme."
      ],
      utfordring: [
        "Når blir samarbeid, handel og lån mellom et rikt og et fattig land til nykolonialisme? Lag tre kriterier du kan bruke for å vurdere det, og test dem på et eksempel."
      ]
    },
    {
      del: "Sporene etter kolonitiden",
      tittel: "Unnskyldning, erstatning og museer",
      lett: [
        "I dag diskuteres det hvordan tidligere kolonimakter skal ta **ansvar**.",
        "Noen land har bedt om **unnskyldning**.",
        "Mange tidligere kolonier krever **erstatning**.",
        "Europeiske **museer** har mange gjenstander som ble tatt fra koloniene.",
        "Noen gjenstander er nå sendt **tilbake**."
      ],
      tekst: [
        "I dag diskuteres det mye hvordan tidligere kolonimakter skal forholde seg til historien sin. I 2021 erkjente Tyskland folkemordet på herero og nama i Namibia og lovet penger til utviklingsprosjekter, men mange i Namibia mente det var for lite. Belgias konge har uttrykt dyp beklagelse for kolonitiden i Kongo. Mange tidligere kolonier krever erstatning, både for kolonitiden og for slavehandelen.",
        "Europeiske museer har tusenvis av gjenstander som ble tatt fra koloniene – noen kjøpt, andre stjålet eller tatt som krigsbytte. Et kjent eksempel er Beninbronsene, som britiske soldater tok fra kongeriket Benin i dagens Nigeria i 1897. Flere land i Europa har begynt å levere slike gjenstander tilbake, og debatten om hva som skal skje med resten, fortsetter.",
        "Andre spør om det er riktig at dagens befolkning skal be om unnskyldning for noe som skjedde for over hundre år siden. Mange svarer at sporene etter kolonitiden fortsatt påvirker hvordan folk lever i dag – og at det å anerkjenne historien er et første steg."
      ],
      utfordring: [
        "«Vi kan ikke være ansvarlige for det forfedrene våre gjorde.» «Vi lever fortsatt med gevinstene av det forfedrene våre gjorde.» Drøft de to påstandene. Hvilken er du mest enig i?"
      ],
      stoppOgTenk: "Bør gjenstander som ble tatt fra koloniene, sendes tilbake? Hvorfor eller hvorfor ikke?"
    }
  ],

  tidslinje: [
    { dato: "1492", tekst: "Columbus kommer til Amerika. Den første kolonitiden begynner." },
    { dato: "1494", tekst: "Tordesillastraktaten: Spania og Portugal deler de nye områdene mellom seg." },
    { dato: "1519–1533", tekst: "Spanjolene erobrer aztekerriket i Mexico og inkariket i Peru." },
    { dato: "1600", tekst: "Det britiske Ostindiske kompani blir grunnlagt." },
    { dato: "1776", tekst: "De britiske koloniene i Nord-Amerika erklærer seg uavhengige." },
    { dato: "1804", tekst: "Haiti blir selvstendig etter et slaveopprør." },
    { dato: "1823", tekst: "USA legger fram Monroe-doktrinen." },
    { dato: "1839–1842", tekst: "Den første opiumskrigen mellom Storbritannia og Kina." },
    { dato: "1857–1858", tekst: "Opprør i India. Den britiske staten overtar styret." },
    { dato: "1876", tekst: "Leopold 2. holder en konferanse i Brussel om Sentral-Afrika. Dronning Victoria blir keiserinne av India." },
    { dato: "1884–1885", tekst: "Berlinkonferansen fastsetter regler for delingen av Afrika – uten afrikanere." },
    { dato: "1885", tekst: "Kongofristaten blir opprettet som Leopold 2.s private eiendom." },
    { dato: "1890", tekst: "George Washington Williams skriver et åpent brev til Leopold om overgrepene i Kongo." },
    { dato: "1896", tekst: "Etiopia slår Italia i slaget ved Adwa." },
    { dato: "1898", tekst: "USA vinner krigen mot Spania og tar Filippinene, Puerto Rico og Guam." },
    { dato: "1899", tekst: "Rudyard Kipling skriver diktet «The White Man's Burden»." },
    { dato: "1904", tekst: "Roger Casement legger fram rapporten om Kongo. Congo Reform Association blir stiftet." },
    { dato: "1904–1908", tekst: "Tyskland slår ned opprøret til herero og nama i Namibia med folkemord." },
    { dato: "1908", tekst: "Den belgiske staten overtar Kongo fra Leopold 2." },
    { dato: "1910", tekst: "Japan gjør Korea til koloni." },
    { dato: "1917", tekst: "Danmark selger Dansk Vestindia til USA." },
    { dato: "1947", tekst: "India og Pakistan blir selvstendige." },
    { dato: "30. juni 1960", tekst: "Kongo blir selvstendig, og Patrice Lumumba blir statsminister." },
    { dato: "14. desember 1960", tekst: "FN vedtar en erklæring om at alle kolonier skal få sin frihet." },
    { dato: "2020", tekst: "Belgias konge uttrykker «dypeste beklagelse» for kolonitiden i Kongo." },
    { dato: "2021", tekst: "Tyskland erkjenner folkemordet på herero og nama." },
    { dato: "2022", tekst: "Belgia leverer en tann etter Patrice Lumumba tilbake til familien hans." }
  ],

  personer: [
    { navn: "Leopold 2.", levde: "1835–1909", rolle: "Belgias konge", tekst: "Han eide Kongofristaten som sitt private område fra 1885 til 1908 og tjente enorme summer på gummi og elfenben. Befolkningen ble utsatt for tvangsarbeid og grov vold, og millioner døde. Etter internasjonale protester måtte han gi fra seg området til den belgiske staten." },
    { navn: "George Washington Williams", levde: "1849–1891", rolle: "Afroamerikansk historiker og soldat", tekst: "Etter en reise i Kongo skrev han i 1890 et åpent brev til Leopold 2. der han beskrev overgrepene. Han var en av de første som avslørte det som skjedde." },
    { navn: "Alice Seeley Harris", levde: "1870–1970", rolle: "Britisk misjonær og fotograf", tekst: "Hun tok fotografier i Kongo som viste følgene av volden. Bildene ble vist på hundrevis av møter i Europa og USA og var viktige for kampanjen mot Leopold." },
    { navn: "Roger Casement", levde: "1864–1916", rolle: "Britisk-irsk diplomat", tekst: "Som britisk konsul reiste han i Kongo og la i 1904 fram en rapport som dokumenterte overgrepene. Senere avslørte han lignende overgrep i gummiindustrien i Sør-Amerika." },
    { navn: "Edmund Dene Morel", levde: "1873–1924", rolle: "Britisk journalist", tekst: "Mens han jobbet for et rederi, oppdaget han at skipene til Kongo kom hjem fulle av gummi, men dro dit nesten bare med våpen. I 1904 startet han Congo Reform Association, en av de første store menneskerettighetskampanjene." },
    { navn: "Menelik 2.", levde: "1844–1913", rolle: "Keiser av Etiopia", tekst: "Han ledet den etiopiske hæren som slo Italia i slaget ved Adwa i 1896. Seieren gjorde at Etiopia forble selvstendig da resten av Afrika ble kolonisert." },
    { navn: "Cecil Rhodes", levde: "1853–1902", rolle: "Britisk forretningsmann og kolonipolitiker", tekst: "Han ble rik på diamantgruver i Sør-Afrika og drømte om et britisk imperium fra Kapp til Kairo. En britisk koloni ble oppkalt etter ham (Rhodesia). Han var en ivrig forkjemper for britisk imperialisme." },
    { navn: "Patrice Lumumba", levde: "1925–1961", rolle: "Kongos første statsminister", tekst: "Han var en ledende skikkelse i kampen for Kongos selvstendighet og ble statsminister i 1960. Han ble drept i 1961. I dag regnes han som en helt i Kongo og i mange andre land i Afrika." }
  ],

  ord: {
    "koloni": "Et område som blir erobret og styrt av en stat utenfor området, ofte langt borte.",
    "kolonimakt": "En stat som har og styrer kolonier.",
    "Kolonialisme": "Når stater erobrer og kontrollerer andre områder og folk for å få politisk, økonomisk eller kulturell kontroll.",
    "Imperialisme": "At en stat legger under seg andre land og folk, med krig, økonomisk press eller politisk kontroll.",
    "nykolonialisme": "At en tidligere kolonimakt eller en stormakt beholder stor økonomisk og politisk makt over et land som formelt er selvstendig.",
    "råvarer": "Naturressurser som brukes til å lage andre varer, for eksempel bomull, gummi og metaller.",
    "rasisme": "Troen på at noen folkegrupper er mer verdt enn andre, og forskjellsbehandling ut fra dette.",
    "Tordesillastraktaten": "Avtalen fra 1494 der Spania og Portugal delte de nye områdene utenfor Europa mellom seg.",
    "plantasje": "En stor gård der det dyrkes én vare for salg, som sukker, kaffe eller bomull – i kolonitiden ofte med slaver.",
    "trekanthandelen": "Handelen mellom Europa, Afrika og Amerika der varer, slaver og plantasjevarer ble fraktet i en «trekant».",
    "handelskompani": "Et privat selskap med rett fra staten til å drive handel – og ofte også styre områder og føre krig.",
    "merkantilisme": "Den økonomiske tanken på 1600- og 1700-tallet om at et land blir rikt ved å selge mer enn det kjøper, og at koloniene er til for moderlandet.",
    "Monroe-doktrinen": "USAs erklæring fra 1823 om at europeiske makter ikke skulle blande seg inn i Amerika.",
    "kappløpet om Afrika": "Perioden fra rundt 1880 til 1914 da europeiske stater delte nesten hele Afrika mellom seg.",
    "Berlinkonferansen": "Møtet i Berlin 1884–1885 der europeiske stormakter fastsatte regler for delingen av Afrika.",
    "folkemord": "Handlinger som har som mål å utrydde en nasjonal, etnisk eller religiøs gruppe helt eller delvis.",
    "opiumskrig": "To kriger (1839–1842 og 1856–1860) der Storbritannia tvang Kina til å åpne seg for handel, også med opium.",
    "bananrepublikk": "Nedsettende ord om et land der utenlandske selskaper og en liten elite har mye makt, særlig brukt om land i Mellom-Amerika.",
    "Kongofristaten": "Området i Sentral-Afrika som var Leopold 2.s private eiendom fra 1885 til 1908.",
    "gummi": "Et elastisk stoff som lages av saften fra visse trær og planter, og som brukes blant annet i dekk.",
    "Force Publique": "Hæren og politiet i Kongofristaten og Belgisk Kongo, med afrikanske soldater og europeiske offiserer.",
    "Belgisk Kongo": "Kongo som belgisk koloni fra 1908 til selvstendigheten i 1960."
  },

  sammendrag: [
    "En koloni er et område som styres av en stat utenfor området. Imperialisme betyr å legge under seg andre land og folk.",
    "Kolonier har en lang historie, men i dag tenker vi mest på europeiske kolonier etter 1500.",
    "Grunnene til kolonialismen var økonomi, makt og prestisje, rasistiske ideer og utvandring.",
    "I Amerika døde millioner av urfolk av sykdom, krig og tvangsarbeid, og over 12 millioner afrikanere ble ført over Atlanterhavet som slaver. Også Danmark-Norge deltok.",
    "Handelskompanier og merkantilisme preget den første kolonitiden. Mange kolonier i Amerika ble selvstendige rundt 1800.",
    "Under kappløpet om Afrika 1880–1914 ble nesten hele Afrika delt. Berlinkonferansen 1884–1885 fastsatte reglene – uten afrikanere.",
    "Folk gjorde motstand mange steder. Etiopia slo Italia ved Adwa i 1896. Tyskland begikk folkemord i Namibia.",
    "Storbritannia hadde det største imperiet, med India som viktigste koloni. Kina ble presset, og Japan og USA ble selv imperiemakter.",
    "Kongofristaten var Leopold 2.s private eiendom 1885–1908. Tvangsarbeid for gummi og grov vold førte til at millioner døde. Over 200 nordmenn arbeidet der.",
    "En internasjonal kampanje tvang Leopold til å gi fra seg Kongo i 1908. Kongo ble selvstendig i 1960.",
    "Kolonitiden har satt spor i grenser, økonomi, språk og holdninger. I dag diskuteres nykolonialisme, unnskyldninger, erstatning og tilbakelevering av museumsgjenstander."
  ],

  oppgaver: {
    1: {
      finn: [
        "Hva er en koloni?",
        "Hva skjedde på Berlinkonferansen?",
        "Hvilke to land i Afrika ble ikke kolonisert?",
        "Hvem eide Kongofristaten, og hvor lenge?",
        "Hva skjedde med Kongo i 1908?"
      ],
      forsta: [
        "Forklar med egne ord hva imperialisme betyr.",
        "Forklar hva trekanthandelen var.",
        "Forklar hvorfor gummi var så viktig for det som skjedde i Kongo."
      ],
      diskuter: [
        { tekst: "Hvordan tror du det føles å bli styrt av folk fra et annet land som ikke snakker språket ditt?", partner: true }
      ]
    },
    2: {
      finn: [
        "Finn tre grunner til at europeiske land ville ha kolonier.",
        "Finn tre eksempler på motstand mot kolonimaktene.",
        "Finn tre personer som bidro til at verden fikk vite om overgrepene i Kongo, og hva de gjorde."
      ],
      forsta: [
        "Forklar hvorfor mange grenser i Afrika skaper problemer i dag.",
        "Forklar hvordan rasisme ble brukt til å rettferdiggjøre kolonialismen.",
        "Forklar hva nykolonialisme er, og gi et eksempel."
      ],
      diskuter: [
        { tekst: "Bør museer i Europa levere tilbake gjenstander som ble tatt fra koloniene? Diskuter.", partner: true },
        { tekst: "Bør statuer av Leopold 2. fjernes? Finn argumenter for og mot.", partner: true }
      ]
    },
    3: {
      finn: [
        "Bruk minst tre avsnitt og forklar sammenhengen mellom industrialiseringen og imperialismen."
      ],
      forsta: [
        "Sammenlign kolonitiden i Amerika rundt 1500 med kappløpet om Afrika på 1800-tallet.",
        "Forklar hvordan Kongofristaten fungerte, og hvorfor systemet førte til så mange dødsfall."
      ],
      diskuter: [
        "Har tidligere kolonimakter et ansvar for problemer i tidligere kolonier i dag? Drøft.",
        "«Kolonimaktene brakte både utvikling og undertrykkelse.» Drøft utsagnet.",
        "Hvor mye ansvar hadde de nordmennene som arbeidet i Kongofristaten? Drøft.",
        "Eksamensøving: Lag en god problemstilling om kolonialisme. Skriv tre punkter du ville tatt med."
      ]
    }
  },

  kobletTil: ["sf10-avkolonisering", "en9-british-empire", "sf8-industrielle-revolusjonen", "en9-slavery", "en10-indigenous-peoples", "en9-india", "sf9-forste-verdenskrig", "sf9-globalisering"],

  kilder: [
    { tittel: "Store norske leksikon: kolonialisme", url: "https://snl.no/kolonialisme" },
    { tittel: "Store norske leksikon: imperialisme", url: "https://snl.no/imperialisme" },
    { tittel: "Store norske leksikon: Afrikas historie", url: "https://snl.no/Afrikas_historie" },
    { tittel: "Tidsskrift for Den norske legeforening: Norske leger i Kongo 1885–1908", url: "https://tidsskriftet.no/2012/06/medisinsk-historie/norske-leger-i-kongo-1885-1908" },
    { tittel: "Universitetet i Bergen: Skandinaver i Kongo (forskningsprosjekt, engelsk)", url: "https://www.uib.no/en/rg/colonialtimes/78215/entrepreneurs-congo" },
    { tittel: "NDLA: søk på «kolonialisme»", url: "https://ndla.no/search?query=kolonialisme" }
  ],

  kontroller: [
    "Imperialismens tid ca. 1870–1914. Ordet «imperialism» i OED 1878 (SNL).",
    "Over 12 millioner over Atlanterhavet (SNL: Afrika totalt trolig 14 mill. eller flere).",
    "Tordesillastraktaten 1494; Cortés fra 1519; Pizarro fra 1532; Atahualpa drept 1533.",
    "Britiske Ostindiske kompani 1600, nederlandske 1602; britisk krone overtar India 1858; Victoria keiserinne 1876.",
    "Haiti selvstendig 1.1.1804; Monroe-doktrinen 1823; opiumskrigene 1839–42 og 1856–60; Japan åpnet 1853–54; Korea annektert 1910.",
    "Berlinkonferansen 15.11.1884–26.2.1885; ca. 90 % av Afrika kolonisert i 1914.",
    "Adwa 1. mars 1896 (SNL skriver 1895 – sjekk). Etiopia okkupert av Italia 1936–1941.",
    "Herero og nama 1904–1908; Tyskland erkjente folkemord 28.5.2021 og lovet 1,1 mrd euro over 30 år.",
    "Kongofristaten 1885–1908, over 2,6 mill. km² (ca. 80 ganger Belgia). Dødstall omstridt (anslag fra 1–2 til 10 millioner).",
    "Over 200 nordmenn i Kongofristaten, fem leger (Tidsskriftet 2012).",
    "Williams' åpne brev 1890; Casement-rapporten 1904; Congo Reform Association 1904; Mark Twain «King Leopold's Soliloquy» 1905; Belgia overtok 15.11.1908; Leopold døde 1909.",
    "Kongo selvstendig 30.6.1960; Lumumba drept 17.1.1961; belgisk granskning 2001 («moralsk ansvar»); kong Philippes brev 30.6.2020; besøk i Kongo juni 2022; tannen levert 20.6.2022; kommisjonen 2020–2022 uten enighet om unnskyldning.",
    "FN-erklæringen om avkolonisering, resolusjon 1514, 14.12.1960.",
    "Dansk Vestindia solgt til USA 1917 (overlevert 31.3.1917).",
    "Beninbronsene tatt 1897; flere land har levert tilbake bronser fra 2021–2022.",
    "Sjekk at kildelenkene fungerer."
  ]
};
