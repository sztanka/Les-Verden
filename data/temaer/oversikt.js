/* Oversikt over alle temaer.
   Hvert tema har en egen fil i samme mappe, med samme navn som "id".
   Nytt tema: legg til en blokk her, og lag filen data/temaer/<id>.js.

   sted   → hvor temaet vises på verdenskartet (breddegrad og lengdegrad,
            finn dem ved å høyreklikke på stedet i Google Maps)
   bilde  → bilde på temakortet (legg bildefila i assets/bilder/)
   kreditt→ hvem som har laget bildet (skriv det når du bruker et ekte bilde)
   fakta  → 2–3 korte «Visste du at …?»-setninger til forsiden */
window.LV = window.LV || {};
window.LV.temaer = [
  {
    id: "sf8-industrielle-revolusjonen",
    fag: "samfunnsfag",
    emne: "historie",
    trinn: 8,
    tittel: "Den industrielle revolusjonen",
    kort: "Fra rokk til fabrikk, fra muskelkraft til kull – revolusjonen som forandret hvordan vi arbeider og lever.",
    sted: { navn: "Manchester", lat: 53.48, lon: -2.24 },
    bilde: "assets/bilder/sf8-industrielle-revolusjonen.svg",
    bildeAlt: "Tegning av fabrikker med høye piper og et damptog",
    kreditt: "",
    fakta: [
      "I mange fabrikker på 1800-tallet var arbeidsdagen 12–14 timer lang, seks dager i uka.",
      "Byen Manchester vokste så raskt på grunn av bomullsfabrikkene at den fikk kallenavnet «Cottonopolis» – bomullsbyen.",
      "Norsk Hydro ble stiftet i 1905 – samme år som Norge ble et selvstendig land."
    ]
  },
  {
    id: "en9-victorian-era",
    fag: "engelsk",
    trinn: 9,
    tittel: "The Victorian Era and Charles Dickens",
    kort: "Rich and poor in Victorian Britain – and the writer who told the world about it.",
    sted: { navn: "London", lat: 51.51, lon: -0.13 },
    bilde: "assets/bilder/en9-victorian-era.svg",
    bildeAlt: "Tegning av London om kvelden med klokketårn, hustak og en gatelykt",
    kreditt: "",
    sprak: "en",
    fakta: [
      "Charles Dickens had to work in a factory when he was only twelve years old.",
      "The world’s first postage stamp, the Penny Black, was introduced in Britain in 1840.",
      "Queen Victoria ruled the United Kingdom for almost 64 years."
    ]
  },
  {
    id: "en10-identity-stereotypes",
    fag: "engelsk",
    trinn: 10,
    tittel: "Identity and Stereotypes: American Born Chinese",
    kort: "Who are you – and who do others think you are? Identity, stereotypes and Gene Luen Yang’s graphic novel.",
    sted: { navn: "San Francisco", lat: 37.77, lon: -122.42 },
    bilde: "assets/bilder/en10-identity-stereotypes.svg",
    bildeAlt: "Tegning av tre tegneserieruter: en snakkeboble med «Who am I?», et speil og en gruppe ulike ansikter",
    kreditt: "",
    sprak: "en",
    fakta: [
      "American Born Chinese was the first graphic novel ever to be a finalist for the National Book Award in the USA.",
      "In 1882, the USA passed a law that stopped Chinese workers from moving to the country. It was not fully removed until 1943.",
      "The Monkey King comes from Journey to the West, a Chinese novel that is more than 400 years old."
    ]
  },
  {
    id: "en10-indigenous-peoples",
    fag: "engelsk",
    trinn: 10,
    tittel: "Indigenous Peoples",
    kort: "Indigenous peoples around the world – and what the history of Native Americans and First Nations has in common with the Sámi.",
    sted: { navn: "Wounded Knee, South Dakota", lat: 43.14, lon: -102.37 },
    bilde: "assets/bilder/unsplash-1781153337895-5eb9f488b826.jpg",
    bildeAlt: "Fargerike, utskårne totempæler i Stanley Park i Vancouver",
    kreditt: "Anthony Maw",
    kredittUrl: "https://unsplash.com/@anthonymaw?utm_source=les_verden&utm_medium=referral",
    kilde: "Unsplash",
    kildeUrl: "https://unsplash.com/?utm_source=les_verden&utm_medium=referral",
    sprak: "en",
    fakta: [
      "There are more than 470 million indigenous people in the world – more than the populations of the USA and Canada together.",
      "More than 570 Native American nations are officially recognized by the US government.",
      "The Sámi Parliament in Norway was opened in Karasjok in 1989."
    ]
  },
  {
    id: "en10-democracy-citizenship",
    fag: "engelsk",
    trinn: 10,
    tittel: "Democracy and Citizenship",
    kort: "How American democracy works, what it means to be a citizen – and why the USA has become so divided.",
    sted: { navn: "Washington, D.C.", lat: 38.89, lon: -77.01 },
    bilde: "assets/bilder/unsplash-1520525003249-2b9cdda513bc.jpg",
    bildeAlt: "Kongressbygningen (Capitol) i Washington, D.C. med hvit kuppel mot blå himmel",
    kreditt: "Louis Velazquez",
    kredittUrl: "https://unsplash.com/@angelvela?utm_source=les_verden&utm_medium=referral",
    kilde: "Unsplash",
    kildeUrl: "https://unsplash.com/?utm_source=les_verden&utm_medium=referral",
    sprak: "en",
    fakta: [
      "The US Constitution from 1787 is the oldest written national constitution still in use. Norway’s, from 1814, is the second oldest.",
      "To become president of the USA, a candidate needs 270 of the 538 electoral votes."
    ]
  },
  {
    id: "en9-native-americans",
    fag: "engelsk",
    trinn: 9,
    tittel: "Native Americans – The First Peoples of the USA",
    kort: "Hundreds of nations, from salmon fishers to buffalo hunters. The Trail of Tears, boarding schools, Red Power – and Native America today, from tribal governments to Standing Rock.",
    sted: { navn: "Mesa Verde, Colorado", lat: 37.17, lon: -108.47 },
    ekstraSteder: [{ navn: "Little Bighorn, Montana", lat: 45.57, lon: -107.43 }, { navn: "Wounded Knee, South Dakota", lat: 43.14, lon: -102.36 }, { navn: "Standing Rock, North Dakota", lat: 46.09, lon: -100.63 }],
    bilde: "assets/bilder/commons/na-cliff-palace.jpg",
    bildeAlt: "Ruiner av steinhus bygd under en stor klippe i Mesa Verde",
    kreditt: "Tobi 87",
    kilde: "Wikimedia Commons",
    kildeUrl: "https://commons.wikimedia.org/wiki/File:Cliff_Palace-Colorado-Mesa_Verde_NP.jpg",
    sprak: "en",
    fakta: [
      "The USA recognises 574 Native nations, each with its own government.",
      "Sequoyah's writing system made it possible for most Cherokee to read and write within a few years.",
      "Around 400 Navajo Code Talkers used their language as a secret code in World War II."
    ]
  },
  {
    id: "en9-slavery",
    fag: "engelsk",
    trinn: 9,
    tittel: "Slavery and Oppression",
    kort: "The Atlantic slave trade, life on the plantations, Denmark-Norway's role – and the people who fought for freedom, from Harriet Tubman to Frederick Douglass.",
    sted: { navn: "Accra, Ghana", lat: 5.55, lon: -0.18 },
    ekstraSteder: [{ navn: "Haiti", lat: 18.54, lon: -72.34 }, { navn: "Liverpool", lat: 53.41, lon: -2.98 }],
    bilde: "assets/bilder/commons/sl-christiansborg.jpg",
    bildeAlt: "Den hvite festningen Christiansborg ved havet i Accra i Ghana",
    kreditt: "Twi inaccr",
    kilde: "Wikimedia Commons",
    kildeUrl: "https://commons.wikimedia.org/wiki/File:Osu_Castle_(also_known_as_Fort_Christiansborg_or_Christiansborg_Castle)_in_Accra,_Ghana.jpg",
    sprak: "en",
    fakta: [
      "About 100,000 Africans were taken across the Atlantic on Danish and Norwegian ships.",
      "Harriet Tubman went back to the South about thirteen times and led around 70 people to freedom.",
      "Haiti became independent in 1804 – the first country founded after a successful slave revolution."
    ]
  },
  {
    id: "en10-civil-rights",
    fag: "engelsk",
    trinn: 10,
    tittel: "The Civil Rights Movement",
    kort: "From Jim Crow to the Voting Rights Act: boycotts, sit-ins, freedom rides and marches – and the people who changed America.",
    sted: { navn: "Selma, Alabama", lat: 32.41, lon: -87.02 },
    ekstraSteder: [{ navn: "Montgomery, Alabama", lat: 32.37, lon: -86.3 }, { navn: "Birmingham, Alabama", lat: 33.52, lon: -86.8 }, { navn: "Little Rock, Arkansas", lat: 34.75, lon: -92.29 }, { navn: "Washington, D.C.", lat: 38.89, lon: -77.03 }],
    bilde: "assets/bilder/commons/cr-march.jpg",
    bildeAlt: "Svart-hvitt flyfoto av en enorm folkemengde under marsjen mot Washington i 1963",
    kreditt: "U.S. Information Agency / National Archives",
    kilde: "Wikimedia Commons",
    kildeUrl: "https://commons.wikimedia.org/wiki/File:View_of_Crowd_at_1963_March_on_Washington.jpg",
    sprak: "en",
    fakta: [
      "In Louisiana, the number of registered Black voters fell from more than 130,000 in 1896 to about 1,300 in 1904.",
      "The Montgomery Bus Boycott lasted for 381 days.",
      "In Mississippi, the share of Black adults registered to vote rose from about 7 percent in 1964 to about 60 percent in 1967."
    ]
  },
  {
    id: "en10-apartheid",
    fag: "engelsk",
    trinn: 10,
    tittel: "Apartheid in South Africa",
    kort: "How apartheid was built and how it worked – and how Mandela, Biko, Tutu, the students of Soweto and people all over the world brought it down.",
    sted: { navn: "Soweto, South Africa", lat: -26.24, lon: 27.86 },
    bilde: "assets/bilder/commons/ap-museum.jpg",
    bildeAlt: "To innganger merket «Whites» og «Non-whites» ved Apartheidmuseet i Johannesburg",
    kreditt: "Justin Hall",
    kilde: "Wikimedia Commons",
    kildeUrl: "https://commons.wikimedia.org/wiki/File:Apartheid_Museum_Segregated_Entrance.jpg",
    sprak: "en",
    fakta: [
      "Black South Africans were about three quarters of the population, but had no vote in national elections until 1994.",
      "Nelson Mandela spent 27 years in prison, 18 of them on Robben Island.",
      "In 1985, Norwegian school students supported young South Africans through Operasjon Dagsverk."
    ]
  },
  {
    id: "en10-leading-following",
    fag: "engelsk",
    trinn: 10,
    tittel: "Leading and Following",
    kort: "What makes a good leader, why people obey – and what dystopias like The Hunger Games warn us about.",
    sted: { navn: "New Haven (Yale University)", lat: 41.31, lon: -72.92 },
    bilde: "assets/bilder/unsplash-1758990849040-800ca71f84e2.jpg",
    bildeAlt: "Svart-hvitt foto av en svane som svømmer foran en stor flokk ender",
    kreditt: "Evgeniy Beloshytskiy",
    kredittUrl: "https://unsplash.com/@eugeniqa?utm_source=les_verden&utm_medium=referral",
    kilde: "Unsplash",
    kildeUrl: "https://unsplash.com/?utm_source=les_verden&utm_medium=referral",
    sprak: "en",
    fakta: [
      "In Stanley Milgram’s experiment, about two out of three people obeyed orders all the way to the highest level of electric shock.",
      "Malala Yousafzai was only 17 when she won the Nobel Peace Prize – the youngest winner ever.",
      "George Orwell’s novel Nineteen Eighty-Four gave us the expression “Big Brother is watching you”."
    ]
  },
  {
    id: "en10-group-think",
    fag: "engelsk",
    trinn: 10,
    tittel: "Group Think: Fake News and Echo Chambers",
    kort: "Why groups make bad decisions, how false information spreads – and how to think for yourself.",
    sted: { navn: "Bay of Pigs, Cuba", lat: 22.35, lon: -80.95 },
    bilde: "assets/bilder/unsplash-1532356884227-66d7c0e9e4c2.jpg",
    bildeAlt: "En rekke hender som holder mobiltelefoner og scroller",
    kreditt: "Robin Worrall",
    kredittUrl: "https://unsplash.com/@robin_rednine?utm_source=les_verden&utm_medium=referral",
    kilde: "Unsplash",
    kildeUrl: "https://unsplash.com/?utm_source=les_verden&utm_medium=referral",
    sprak: "en",
    fakta: [
      "In Solomon Asch’s experiment, three out of four people gave an obviously wrong answer at least once – just to fit in.",
      "A large study from 2018 found that false news spreads further and faster on Twitter than true news."
    ]
  },
  {
    id: "en10-narrated-stories",
    fag: "engelsk",
    trinn: 10,
    tittel: "Narrated Stories: How Stories Work",
    kort: "Plot, narrator, characters and themes – the tools writers use, and how to talk about a story.",
    bilde: "assets/bilder/unsplash-1457369804613-52c61a468e7d.jpg",
    bildeAlt: "Mange åpne bøker som ligger oppå hverandre",
    kreditt: "Patrick Tomasso",
    kredittUrl: "https://unsplash.com/@impatrickt?utm_source=les_verden&utm_medium=referral",
    kilde: "Unsplash",
    kildeUrl: "https://unsplash.com/?utm_source=les_verden&utm_medium=referral",
    sprak: "en",
    fakta: [
      "The word “protagonist” comes from Greek and means “first actor”.",
      "S. E. Hinton started writing The Outsiders when she was only fifteen years old."
    ]
  },
  {
    id: "en10-english-speaking-world",
    fag: "engelsk",
    trinn: 10,
    tittel: "The English-Speaking World",
    kort: "How English became a world language, the many varieties of English – and what it means for Norwegian.",
    bilde: "assets/bilder/unsplash-1650526087824-163941841b52.jpg",
    bildeAlt: "Et verdenskart med nåler som markerer steder",
    kreditt: "Leandro Barreto",
    kredittUrl: "https://unsplash.com/@lpbarreto?utm_source=les_verden&utm_medium=referral",
    kilde: "Unsplash",
    kildeUrl: "https://unsplash.com/?utm_source=les_verden&utm_medium=referral",
    sprak: "en",
    fakta: [
      "Only about one in four English speakers in the world has English as their mother tongue.",
      "Pilots and air traffic controllers all over the world use English to talk to each other.",
      "South Africa has twelve official languages – English is only one of them."
    ]
  },
  {
    id: "en10-american-dream",
    fag: "engelsk",
    trinn: 10,
    tittel: "The American Dream and Immigration",
    kort: "Ellis Island, 800,000 Norwegian emigrants and today’s immigration debate – is the American Dream real for everyone?",
    sted: { navn: "Minnesota", lat: 45.5, lon: -94.5 },
    ekstraSteder: [{ navn: "Ellis Island, New York", lat: 40.7, lon: -74.04 }],
    bilde: "assets/bilder/unsplash-1605130284535-11dd9eedc58a.jpg",
    bildeAlt: "Frihetsgudinnen foran skylinen på Manhattan under klar blå himmel",
    kreditt: "Pierre Blaché",
    kredittUrl: "https://unsplash.com/@pierre9x6?utm_source=les_verden&utm_medium=referral",
    kilde: "Unsplash",
    kildeUrl: "https://unsplash.com/?utm_source=les_verden&utm_medium=referral",
    sprak: "en",
    fakta: [
      "Around 800,000 Norwegians emigrated to America between 1825 and 1930. Only Ireland lost a larger share of its population.",
      "Around 12 million immigrants passed through Ellis Island in New York between 1892 and 1954.",
      "More than four million Americans today say they have Norwegian ancestors."
    ]
  },
  {
    id: "en10-9-11",
    fag: "engelsk",
    trinn: 10,
    tittel: "9/11 and the War on Terror",
    kort: "What happened on 11 September 2001, the wars that followed – and the debate about freedom and security.",
    sted: { navn: "New York", lat: 40.71, lon: -74.01 },
    ekstraSteder: [{ navn: "Kabul, Afghanistan", lat: 34.53, lon: 69.17 }, { navn: "Pentagon, Washington", lat: 38.87, lon: -77.06 }],
    bilde: "assets/bilder/unsplash-1536799097017-5b57f1a7e56e.jpg",
    bildeAlt: "New York om kvelden på minnedagen 11. september, med lys over byen",
    kreditt: "Jesse Mills",
    kredittUrl: "https://unsplash.com/@photographybyjrmills?utm_source=les_verden&utm_medium=referral",
    kilde: "Unsplash",
    kildeUrl: "https://unsplash.com/?utm_source=les_verden&utm_medium=referral",
    sprak: "en",
    fakta: [
      "The day after 9/11, NATO used Article 5 for the first time in its history: an attack on one member is an attack on all.",
      "One World Trade Center is 1,776 feet tall – a reference to 1776, the year of the Declaration of Independence."
    ]
  },
  {
    id: "sf9-mellomkrigstiden",
    fag: "samfunnsfag",
    emne: "historie",
    trinn: 9,
    tittel: "Mellomkrigstiden",
    kort: "De glade tjueårene, forbudstiden og Al Capone, krakket i 1929, Mussolini og fascismen, hyperinflasjonen, Hitlers vei til makten, appeasement – og Norge i krisetid.",
    sted: { navn: "München", lat: 48.14, lon: 11.58 },
    ekstraSteder: [{ navn: "Roma", lat: 41.9, lon: 12.5 }, { navn: "Wall Street, New York", lat: 40.706, lon: -74.009 }],
    bilde: "assets/bilder/unsplash-1703381132774-caeab4f6a9db.jpg",
    bildeAlt: "Gamle aviser stablet oppå hverandre",
    kreditt: "Jonathan Gong",
    kredittUrl: "https://unsplash.com/@jonathangongphotography?utm_source=les_verden&utm_medium=referral",
    kilde: "Unsplash",
    kildeUrl: "https://unsplash.com/?utm_source=les_verden&utm_medium=referral",
    fakta: [
      "Under krakket på børsen i New York 29. oktober 1929 – «svarte tirsdag» – ble det solgt over 16 millioner aksjer på én dag.",
      "I 1923 var inflasjonen i Tyskland så høy at et brød kunne koste 200 milliarder mark.",
      "Gangsteren Al Capone ble aldri dømt for vold – han ble tatt for skattesvik.",
      "Mussolini var ikke selv med på marsjen mot Roma. Han tok nattoget dit da han visste at han skulle få makten."
    ]
  },
  {
    id: "sf10-andre-verdenskrig",
    fag: "samfunnsfag",
    emne: "historie",
    trinn: 10,
    tittel: "Andre verdenskrig",
    kort: "Hele krigen fra Hitlers vei til makten til atombombene i 1945 – utvidet tema med tidslinje og begrepsliste.",
    sted: { navn: "Normandie", lat: 49.25, lon: -0.6 },
    ekstraSteder: [{ navn: "Pearl Harbor", lat: 21.35, lon: -157.95 }, { navn: "Stalingrad", lat: 48.71, lon: 44.51 }, { navn: "Hiroshima", lat: 34.39, lon: 132.45 }],
    bilde: "assets/bilder/unsplash-1633595917024-52104bc2b730.jpg",
    bildeAlt: "Rader med hvite kors på en krigskirkegård",
    kreditt: "Diane Picchiottino",
    kredittUrl: "https://unsplash.com/@diane_soko?utm_source=les_verden&utm_medium=referral",
    kilde: "Unsplash",
    kildeUrl: "https://unsplash.com/?utm_source=les_verden&utm_medium=referral",
    fakta: [
      "Over 150 000 allierte soldater gikk i land i Normandie på D-dagen 6. juni 1944.",
      "Sovjetunionen mistet rundt 27 millioner mennesker i krigen – flere enn noe annet land."
    ]
  },
  {
    id: "sf10-holocaust",
    fag: "samfunnsfag",
    emne: "historie",
    trinn: 10,
    tittel: "Holocaust",
    kort: "Fra middelalderens jødehat, pogromer og sionisme til nazistenes ghettoer, Warszawa-opprøret og dødsleirene – og hva som skjedde i Norge.",
    sted: { navn: "Auschwitz (Oświęcim)", lat: 50.03, lon: 19.18 },
    ekstraSteder: [{ navn: "Amsterdam (Anne Frank)", lat: 52.375, lon: 4.884 }, { navn: "Oslo (Donau, 1942)", lat: 59.905, lon: 10.735 }, { navn: "Warszawa-ghettoen", lat: 52.24, lon: 20.99 }, { navn: "Treblinka", lat: 52.63, lon: 22.05 }, { navn: "Wannsee (Berlin)", lat: 52.43, lon: 13.17 }],
    bilde: "assets/bilder/unsplash-1747197948501-539caea4f54f.jpg",
    bildeAlt: "Betongblokkene i minnesmerket over de myrdede jødene i Europa, Berlin",
    kreditt: "Yoav Aziz",
    kredittUrl: "https://unsplash.com/@yoavaziz?utm_source=les_verden&utm_medium=referral",
    kilde: "Unsplash",
    kildeUrl: "https://unsplash.com/?utm_source=les_verden&utm_medium=referral",
    fakta: [
      "Av de 772 jødene som ble deportert fra Norge, overlevde bare rundt 35.",
      "Grunnloven fra 1814 nektet jøder å komme til Norge helt til 1851.",
      "I 1940 planla nazistene å sende Europas jøder til Madagaskar – en plan som ble lagt bort samme år.",
      "27. januar, dagen Auschwitz ble befridd i 1945, er den internasjonale minnedagen for Holocaust."
    ]
  },
  {
    id: "sf10-folkemord",
    fag: "samfunnsfag",
    emne: "historie",
    trinn: 10,
    tittel: "Folkemord",
    kort: "Armenerne i 1915, Pol Pot og Røde Khmer i Kambodsja, hundre dager i Rwanda og Srebrenica: hvordan folkemord skjer, hvorfor verden sviktet – og hvordan de kan forebygges.",
    sted: { navn: "Kigali", lat: -1.95, lon: 30.06 },
    ekstraSteder: [{ navn: "Srebrenica", lat: 44.10, lon: 19.30 }, { navn: "Phnom Penh", lat: 11.56, lon: 104.92 }, { navn: "Jerevan (minnesmerket for armenerne)", lat: 40.19, lon: 44.49 }],
    bilde: "https://images.unsplash.com/photo-1647891684895-15c5b831fde1?w=1200&q=80&auto=format&fit=crop",
    bildeAlt: "En åsside med et tre ved Kivusjøen i Rwanda",
    kreditt: "Ifeoluwa B.",
    kredittUrl: "https://unsplash.com/@ife_?utm_source=les_verden&utm_medium=referral",
    kilde: "Unsplash",
    kildeUrl: "https://unsplash.com/?utm_source=les_verden&utm_medium=referral",
    fakta: [
      "Ordet «folkemord» ble laget av juristen Raphael Lemkin i 1944.",
      "Rwanda minnes folkemordet hvert år i hundre dager fra 7. april. Det kalles Kwibuka – «å huske».",
      "Under Røde Khmer i Kambodsja 1975–1979 kunne det å gå med briller være nok til å bli drept.",
      "Den norske sykepleieren Bodil Biørn var et av få vestlige vitner til folkemordet på armenerne i 1915."
    ]
  },
  {
    id: "sf10-okkupasjonen",
    fag: "samfunnsfag",
    emne: "historie",
    trinn: 10,
    tittel: "Okkupasjon – Norge under andre verdenskrig",
    kort: "9. april, kongens nei, Narvik, Terboven og Quisling, hverdagen, motstandskampen, frigjøringen og oppgjøret – Norges del av andre verdenskrig.",
    sted: { navn: "Oslo", lat: 59.91, lon: 10.75 },
    ekstraSteder: [{ navn: "Narvik", lat: 68.44, lon: 17.43 }, { navn: "Vemork", lat: 59.87, lon: 8.49 }, { navn: "London (regjeringen i eksil)", lat: 51.5, lon: -0.13 }, { navn: "Oscarsborg", lat: 59.67, lon: 10.61 }, { navn: "Kirkenes", lat: 69.73, lon: 30.05 }],
    bilde: "assets/bilder/unsplash-1599999268882-78ef52790bd6.jpg",
    bildeAlt: "Norges flagg som vaier mot blå himmel",
    kreditt: "Mark König",
    kredittUrl: "https://unsplash.com/@markkoenig?utm_source=les_verden&utm_medium=referral",
    kilde: "Unsplash",
    kildeUrl: "https://unsplash.com/?utm_source=les_verden&utm_medium=referral",
    fakta: [
      "Over 10 000 norske lærere nektet å melde seg inn i NS sitt lærersamband i 1942 – og vant.",
      "Navnet Quisling brukes på mange språk som et ord for «forræder».",
      "Kampene i Norge i 1940 varte i 62 dager – lenger enn Polen og Frankrike klarte å stå imot."
    ]
  },
  {
    id: "sf10-fn-menneskerettigheter",
    fag: "samfunnsfag",
    emne: "historie",
    trinn: 10,
    tittel: "FN og menneskerettighetene",
    kort: "Hvorfor FN ble opprettet, hvem som bestemmer i Sikkerhetsrådet, hvilke rettigheter alle mennesker har – og hvorfor mange sier FN er i krise.",
    sted: { navn: "New York (FN)", lat: 40.75, lon: -73.97 },
    ekstraSteder: [{ navn: "San Francisco (FN-pakten 1945)", lat: 37.78, lon: -122.42 }, { navn: "Paris (verdenserklæringen 1948)", lat: 48.86, lon: 2.29 }, { navn: "Haag (Den internasjonale domstolen)", lat: 52.09, lon: 4.30 }],
    bilde: "assets/bilder/unsplash-1727221167365-d365e63e7ebc.jpg",
    bildeAlt: "FNs hovedkvarter i New York med flagg foran",
    kreditt: "Nils Huenerfuerst",
    kredittUrl: "https://unsplash.com/@nhuenerfuerst?utm_source=les_verden&utm_medium=referral",
    kilde: "Unsplash",
    kildeUrl: "https://unsplash.com/?utm_source=les_verden&utm_medium=referral",
    fakta: [
      "FNs første generalsekretær var nordmannen Trygve Lie.",
      "Barnekonvensjonen er den menneskerettighetskonvensjonen som flest land i verden har sluttet seg til.",
      "Møtesalen til FNs sikkerhetsråd i New York var en gave fra Norge.",
      "Verdenserklæringen om menneskerettighetene er oversatt til over 500 språk."
    ]
  },
  {
    id: "sf10-kalde-krigen",
    fag: "samfunnsfag",
    emne: "historie",
    trinn: 10,
    tittel: "Den kalde krigen",
    kort: "USA mot Sovjetunionen: jernteppet, Berlinmuren, atomtrusselen og romkappløpet.",
    sted: { navn: "Berlin", lat: 52.52, lon: 13.4 },
    ekstraSteder: [{ navn: "Havanna, Cuba", lat: 23.11, lon: -82.37 }, { navn: "Panmunjom, Korea", lat: 37.96, lon: 126.68 }],
    bilde: "assets/bilder/unsplash-1772132823993-e0cb98edf929.jpg",
    bildeAlt: "Fargerik graffiti på en rest av Berlinmuren",
    kreditt: "Daria K",
    kredittUrl: "https://unsplash.com/@amberfoxfilm?utm_source=les_verden&utm_medium=referral",
    kilde: "Unsplash",
    kildeUrl: "https://unsplash.com/?utm_source=les_verden&utm_medium=referral",
    fakta: [
      "Berlinmuren sto i 28 år, fra 1961 til 1989.",
      "Norge var det eneste NATO-landet i Nord-Europa med grense mot Sovjetunionen."
    ]
  },
  {
    id: "sf10-avkolonisering",
    fag: "samfunnsfag",
    emne: "historie",
    trinn: 10,
    tittel: "Avkolonisering",
    kort: "Fra Gandhis saltmarsj og krigen i Indonesia til «Afrikas år», Bandung og Vest-Sahara – hvordan koloniene ble selvstendige stater, og hva kolonitiden etterlot seg.",
    sted: { navn: "New Delhi", lat: 28.61, lon: 77.21 },
    ekstraSteder: [{ navn: "Accra, Ghana", lat: 5.56, lon: -0.2 }, { navn: "Nairobi, Kenya", lat: -1.29, lon: 36.82 }, { navn: "Alger, Algerie", lat: 36.75, lon: 3.06 }, { navn: "Jakarta, Indonesia", lat: -6.2, lon: 106.85 }, { navn: "Bandung, Indonesia", lat: -6.92, lon: 107.61 }],
    bilde: "assets/bilder/unsplash-1587474260584-136574528ed5.jpg",
    bildeAlt: "India Gate i New Delhi under en rosa himmel",
    kreditt: "shalender kumar",
    kredittUrl: "https://unsplash.com/@shalender?utm_source=les_verden&utm_medium=referral",
    kilde: "Unsplash",
    kildeUrl: "https://unsplash.com/?utm_source=les_verden&utm_medium=referral",
    fakta: [
      "I 1960 ble 17 afrikanske land selvstendige – året kalles «Afrikas år».",
      "Da India og Pakistan ble delt i 1947, flyktet rundt 15 millioner mennesker.",
      "I 1945 levde over 750 millioner mennesker i kolonier. FN hadde da 51 medlemmer – i dag har FN 193.",
      "I 1955 møttes 29 land fra Asia og Afrika i Bandung i Indonesia – uten ett eneste land fra Europa."
    ]
  },
  {
    id: "sf10-apartheid",
    fag: "samfunnsfag",
    emne: "historie",
    trinn: 10,
    tittel: "Apartheid i Sør-Afrika",
    kort: "Raseskille ved lov, Soweto-opprøret og Nelson Mandelas vei fra fange til president.",
    sted: { navn: "Robben Island", lat: -33.81, lon: 18.37 },
    ekstraSteder: [{ navn: "Sharpeville", lat: -26.69, lon: 27.87 }, { navn: "Soweto", lat: -26.27, lon: 27.86 }],
    bilde: "assets/bilder/unsplash-1636212962845-da175a828551.jpg",
    bildeAlt: "Cape Town og Taffelberget sett fra Robben Island",
    kreditt: "katsuma tanaka",
    kredittUrl: "https://unsplash.com/@kt2080?utm_source=les_verden&utm_medium=referral",
    kilde: "Unsplash",
    kildeUrl: "https://unsplash.com/?utm_source=les_verden&utm_medium=referral",
    fakta: [
      "Nelson Mandela satt 27 år i fengsel, 18 av dem på Robben Island.",
      "Soweto-opprøret i 1976 ble startet av skoleelever."
    ]
  },
  {
    id: "sf10-midtosten",
    fag: "samfunnsfag",
    emne: "historie",
    trinn: 10,
    tittel: "Midtøsten-konflikten",
    kort: "Israelere og palestinere, fra 1948 og Oslo-avtalen til krigen i Gaza – sett fra begge sider.",
    sted: { navn: "Jerusalem", lat: 31.78, lon: 35.23 },
    ekstraSteder: [{ navn: "Gaza", lat: 31.5, lon: 34.47 }],
    bilde: "assets/bilder/unsplash-1549575483-14686a641c28.jpg",
    bildeAlt: "Klagemuren og Klippedomen i Jerusalem",
    kreditt: "Anton Mislawsky",
    kredittUrl: "https://unsplash.com/@antonmislawsky?utm_source=les_verden&utm_medium=referral",
    kilde: "Unsplash",
    kildeUrl: "https://unsplash.com/?utm_source=les_verden&utm_medium=referral",
    fakta: [
      "Jerusalem er hellig for jøder, kristne og muslimer.",
      "Oslo-avtalen fra 1993 ble forhandlet fram i hemmelighet i Norge.",
      "I 1948 måtte rundt 700 000 palestinere flykte. Palestinerne kaller det Nakba – «katastrofen»."
    ]
  },
  {
    id: "sf10-norge-etter-1945",
    fag: "samfunnsfag",
    emne: "historie",
    trinn: 10,
    tittel: "Norge etter 1945",
    kort: "Gerhardsen og gjenreisningen, trygd og folketrygd, fra husmor til yrkeskvinne og oljeeventyret – fra fattig etterkrigsland til et av verdens rikeste.",
    sted: { navn: "Ekofisk", lat: 56.55, lon: 3.21 },
    bilde: "assets/bilder/unsplash-1787770048282-ac20bd9452f1.jpg",
    bildeAlt: "En oljeplattform i Nordsjøen i disig vær",
    kreditt: "Paul Einerhand",
    kredittUrl: "https://unsplash.com/@pauleinerhand?utm_source=les_verden&utm_medium=referral",
    kilde: "Unsplash",
    kildeUrl: "https://unsplash.com/?utm_source=les_verden&utm_medium=referral",
    fakta: [
      "Ekofisk-funnet ble kjent 23. desember 1969.",
      "Folketrygden, som samlet pensjoner og trygder, kom i 1967.",
      "Einar Gerhardsen var statsminister i til sammen 17 år – lenger enn noen annen i Norge."
    ]
  },
  {
    id: "sf10-klimaendringer",
    fag: "samfunnsfag",
    emne: "geografi",
    trinn: 10,
    tittel: "Klimaendringer",
    kort: "Drivhuseffekten, hva forskningen viser, følgene for verden, havet og Norge, Parisavtalen, klimaloven og Norges utslipp – og dilemmaene når klimaet skal reddes.",
    sted: { navn: "Svalbard", lat: 78.22, lon: 15.65 },
    ekstraSteder: [{ navn: "Paris (Parisavtalen)", lat: 48.86, lon: 2.35 }],
    bilde: "assets/bilder/unsplash-1550695319-209e0e343dc9.jpg",
    bildeAlt: "Isblokker som brekker av en isbre",
    kreditt: "Dominik Van Opdenbosch",
    kredittUrl: "https://unsplash.com/@derobi?utm_source=les_verden&utm_medium=referral",
    kilde: "Unsplash",
    kildeUrl: "https://unsplash.com/?utm_source=les_verden&utm_medium=referral",
    fakta: [
      "Uten den naturlige drivhuseffekten ville gjennomsnittstemperaturen på jorda vært rundt 18 minusgrader.",
      "Svalbard varmes opp flere ganger raskere enn gjennomsnittet for hele kloden.",
      "Norges utslipp av klimagasser var 44 millioner tonn i 2025 – rundt 14 prosent lavere enn i 1990."
    ]
  },
  {
    id: "en10-climate-change",
    fag: "engelsk",
    trinn: 10,
    tittel: "Climate Change – Our Warming World",
    kort: "The greenhouse effect, the evidence, rising seas in the Pacific, the Paris Agreement, youth voices – and how to argue your case in English.",
    sted: { navn: "Tuvalu", lat: -8.52, lon: 179.2 },
    bilde: "assets/bilder/commons/kl-kiribati.jpg",
    bildeAlt: "Håndmalt skilt på Kiribati: «The highest point on South Tarawa 3 metres»",
    kreditt: "Erin Magee / DFAT",
    kilde: "Wikimedia Commons",
    kildeUrl: "https://commons.wikimedia.org/wiki/File:As_an_extremely_low-lying_country,_surrounded_by_vast_oceans,_Kiribati_is_at_risk_from_the_negative_effects_of_climate_change,_such_as_sea-level_rise_and_storm_surges,_2011._Photo-_Erin_Magee_-_DFAT_(12426392094).jpg",
    sprak: "en",
    fakta: [
      "The amount of CO₂ in the air is the highest in at least 800,000 years.",
      "2024 was the hottest year ever measured.",
      "On the main island of Kiribati, the highest point is only about three metres above the sea."
    ]
  },
  {
    id: "sf10-internasjonalt-samarbeid",
    fag: "samfunnsfag",
    emne: "geografi",
    trinn: 10,
    tittel: "Internasjonalt samarbeid: EU, NATO og Norge",
    kort: "Hvorfor land samarbeider, hvordan NATO og EU har vokst – og hvorfor Norge står utenfor EU, men likevel er med gjennom EØS og Schengen.",
    sted: { navn: "Brussel", lat: 50.85, lon: 4.35 },
    bilde: "assets/bilder/unsplash-1594810205183-18a8b0ce6c13.jpg",
    bildeAlt: "Rad med EU-flagg utenfor EU-kommisjonens bygning i Brussel",
    kreditt: "Guillaume Périgois",
    kredittUrl: "https://unsplash.com/@guillaumeperigois?utm_source=les_verden&utm_medium=referral",
    kilde: "Unsplash",
    kildeUrl: "https://unsplash.com/?utm_source=les_verden&utm_medium=referral",
    fakta: [
      "Norge har sagt nei til EU-medlemskap to ganger, i 1972 og 1994.",
      "NATOs artikkel 5 er bare brukt én gang – etter terrorangrepene mot USA i 2001.",
      "NATO har vokst fra 12 land i 1949 til 32 land i dag, og EU fra 6 til 27."
    ]
  },
  {
    id: "sf10-demokrati-diktatur",
    fag: "samfunnsfag",
    emne: "samfunnskunnskap",
    trinn: 10,
    tittel: "Politiske systemer",
    kort: "Monarki og republikk, enevelde og folkestyre, demokrati og diktatur – hvordan land blir styrt, og hvordan et demokrati kan svekkes steg for steg.",
    bilde: "assets/bilder/unsplash-1782998307726-f93ec14eda24.jpg",
    bildeAlt: "To stemmebåser klare til bruk i et valglokale",
    kreditt: "Jesse Paul",
    kredittUrl: "https://unsplash.com/@jesseapaul?utm_source=les_verden&utm_medium=referral",
    kilde: "Unsplash",
    kildeUrl: "https://unsplash.com/?utm_source=les_verden&utm_medium=referral",
    fakta: [
      "Norges grunnlov fra 1814 er en av de eldste grunnlovene i verden som fortsatt er i bruk.",
      "Ordet demokrati kommer fra gresk og betyr «folkestyre».",
      "Eneveldet varte i Norge fra 1660 til 1814 – i over 150 år.",
      "Norge og Saudi-Arabia er begge monarkier, men styres helt forskjellig."
    ]
  },
  {
    id: "sf10-polarisering",
    fag: "samfunnsfag",
    emne: "samfunnskunnskap",
    trinn: 10,
    tittel: "Polarisering: når vi glir fra hverandre",
    kort: "Uenighet, algoritmer og ekkokamre – og hvorfor det er viktig å kunne være uenig på en god måte.",
    bilde: "assets/bilder/unsplash-1532356884227-66d7c0e9e4c2.jpg",
    bildeAlt: "Rad med hender som holder mobiltelefoner",
    kreditt: "Robin Worrall",
    kredittUrl: "https://unsplash.com/@robin_rednine?utm_source=les_verden&utm_medium=referral",
    kilde: "Unsplash",
    kildeUrl: "https://unsplash.com/?utm_source=les_verden&utm_medium=referral",
    fakta: [
      "Innlegg som vekker sinne, sprer seg ofte raskere på sosiale medier enn rolige og nyanserte innlegg.",
      "Ordet polarisering kommer fra «pol», som i Nordpolen og Sydpolen."
    ]
  },
  {
    id: "sf10-ekstremisme-terror",
    fag: "samfunnsfag",
    emne: "samfunnskunnskap",
    trinn: 10,
    tittel: "Ekstremisme og terror",
    kort: "Hva er ekstremisme og terror? 11. september 2001, veien fra al-Qaida til IS, 22. juli 2011 – og hvordan terror kan stoppes og forebygges.",
    sted: { navn: "Oslo (Regjeringskvartalet)", lat: 59.915, lon: 10.745 },
    ekstraSteder: [{ navn: "Utøya", lat: 60.023, lon: 10.25 }, { navn: "World Trade Center, New York", lat: 40.712, lon: -74.013 }, { navn: "Paris", lat: 48.857, lon: 2.352 }],
    bilde: "assets/bilder/unsplash-1550015296-7fd664acc768.jpg",
    bildeAlt: "En rød rose",
    kreditt: "Ricky Kharawala",
    kredittUrl: "https://unsplash.com/@sweetmangostudios?utm_source=les_verden&utm_medium=referral",
    kilde: "Unsplash",
    kildeUrl: "https://unsplash.com/?utm_source=les_verden&utm_medium=referral",
    fakta: [
      "Etter 22. juli 2011 gikk hundretusener i rosetog over hele Norge.",
      "PST melder at stadig yngre personer blir radikalisert på nettet.",
      "Over 400 brannfolk og politifolk ble drept da de prøvde å redde andre 11. september 2001.",
      "Rundt 100 personer med tilknytning til Norge reiste for å kjempe i Syria og Irak."
    ]
  },
  {
    id: "sf10-rasisme-diskriminering",
    fag: "samfunnsfag",
    emne: "samfunnskunnskap",
    trinn: 10,
    tittel: "Rasisme og diskriminering",
    kort: "Fordommer, former for rasisme, rasetenkningens historie, Benjamin Hermansen, strukturell rasisme, loven mot diskriminering og hatefulle ytringer.",
    sted: { navn: "Holmlia", lat: 59.84, lon: 10.80 },
    ekstraSteder: [{ navn: "Bergen (Diskrimineringsnemnda)", lat: 60.39, lon: 5.32 }, { navn: "Sápmi", lat: 69.0, lon: 23.0 }],
    bilde: "https://images.unsplash.com/photo-1495667496513-9068843d7679?w=800&q=80&auto=format&fit=crop",
    bildeAlt: "Mange tente stearinlys i mørket",
    kreditt: "Nicola Fioravanti",
    kredittUrl: "https://unsplash.com/@nicolafioravanti?utm_source=les_verden&utm_medium=referral",
    kilde: "Unsplash",
    kildeUrl: "https://unsplash.com/?utm_source=les_verden&utm_medium=referral",
    fakta: [
      "1. februar 2001 gikk rundt 40 000 mennesker i fakkeltog mot rasisme i Oslo.",
      "Benjaminprisen deles ut hvert år til en skole som arbeider mot rasisme.",
      "Moderne genetikk viser at mennesker ikke kan deles inn i biologiske raser."
    ]
  },
  {
    id: "sf10-konfliktlosning",
    fag: "samfunnsfag",
    emne: "samfunnskunnskap",
    trinn: 10,
    tittel: "Konflikt og konfliktløsning",
    kort: "Fra konflikttrappa, mekling og Konfliktrådet til våpenhvilen i Korea, Camp David og Norge som fredsmegler.",
    sted: { navn: "Oslo (Nobels fredssenter)", lat: 59.91, lon: 10.73 },
    bilde: "assets/bilder/unsplash-1521791136064-7986c2920216.jpg",
    bildeAlt: "To personer som håndhilser",
    kreditt: "Cytonn Photography",
    kredittUrl: "https://unsplash.com/@cytonn_photography?utm_source=les_verden&utm_medium=referral",
    kilde: "Unsplash",
    kildeUrl: "https://unsplash.com/?utm_source=les_verden&utm_medium=referral",
    fakta: [
      "Oslo-avtalen fra 1993 ble forhandlet fram i hemmelighet i Norge.",
      "Den norske fredsforskeren Johan Galtung skilte mellom negativ og positiv fred.",
      "Koreakrigen sluttet med en våpenhvile i 1953 – det er aldri inngått noen fredsavtale."
    ]
  },
  {
    id: "sf10-utdanning-yrkesvalg",
    fag: "samfunnsfag",
    emne: "samfunnskunnskap",
    trinn: 10,
    tittel: "Utdanning og yrkesvalg",
    kort: "Utdanningssystemet i Norge: de 15 utdanningsprogrammene, 2+2-modellen og fagbrev, veier til studiekompetanse, fagskole, universitet og høyskole – og hvordan du søker.",
    sted: { navn: "Oslo", lat: 59.91, lon: 10.75 },
    ekstraSteder: [{ navn: "Bergen", lat: 60.39, lon: 5.32 }, { navn: "Trondheim", lat: 63.43, lon: 10.40 }, { navn: "Tromsø", lat: 69.65, lon: 18.96 }],
    bilde: "assets/bilder/unsplash-1546964432-2ca7fcd08632.jpg",
    bildeAlt: "Svart-hvitt bilde av en ung person som sager i et verksted",
    kreditt: "Vance Osterhout",
    kredittUrl: "https://unsplash.com/@rankandfiledostoevsky?utm_source=les_verden&utm_medium=referral",
    kilde: "Unsplash",
    kildeUrl: "https://unsplash.com/?utm_source=les_verden&utm_medium=referral",
    fakta: [
      "Du søker videregående på vigo.no innen 1. mars. På vilbli.no finner du informasjon om alle utdanningsprogrammene.",
      "Norge mangler fagarbeidere i mange yrker, blant annet helsefagarbeidere og elektrikere.",
      "De ti yrkesfaglige utdanningsprogrammene fører til rundt 195 ulike fag- og svennebrev."
    ]
  },
  {
    id: "sf9-arbeiderbevegelsen",
    fag: "samfunnsfag",
    emne: "historie",
    trinn: 9,
    tittel: "Arbeiderbevegelsen",
    kort: "Fra Marcus Thrane til åttetimersdagen – hvordan arbeiderne gikk sammen og fikk bedre kår.",
    sted: { navn: "Arendal", lat: 58.46, lon: 8.77, sjekket: true },
    bilde: "assets/bilder/sf9-arbeiderbevegelsen.svg",
    bildeAlt: "Tegning av et 1. mai-tog med arbeidere som bærer en rød fane",
    kreditt: "",
    fakta: [
      "Kravet om åttetimersdagen lød: «åtte timer arbeid, åtte timer hvile og åtte timer fritid».",
      "Arbeiderpartiets første regjering i 1928 varte bare i 18 dager."
    ]
  },
  {
    id: "sf9-utvandringen",
    fag: "samfunnsfag",
    emne: "historie",
    trinn: 9,
    tittel: "Utvandringen til Amerika",
    kort: "800 000 nordmenn dro over havet. Push og pull, utvandringsbølger, amerikabrev, reisen via Ellis Island, livet på prærien, jorda som ble tatt fra urfolk – og de som kom hjem igjen.",
    sted: { navn: "Stavanger", lat: 58.97, lon: 5.73 },
    ekstraSteder: [{ navn: "Ellis Island, New York", lat: 40.7, lon: -74.04 }],
    bilde: "assets/bilder/unsplash-1605999358548-c8593e96cb83.jpg",
    bildeAlt: "Et gammelt seilskip med hvite seil på havet",
    kreditt: "Michael Jerrard",
    kredittUrl: "https://unsplash.com/@michaeljerrard?utm_source=les_verden&utm_medium=referral",
    kilde: "Unsplash",
    kildeUrl: "https://unsplash.com/?utm_source=les_verden&utm_medium=referral",
    fakta: [
      "Da sluppen Restauration kom fram til New York i 1825, var det én passasjer mer om bord enn da den dro – et barn ble født underveis.",
      "Rundt 800 000 nordmenn utvandret til Amerika mellom 1825 og 1930.",
      "I toppåret 1882 utvandret nesten 29 000 nordmenn.",
      "Omtrent én av fire utvandrere kom senere tilbake til Norge."
    ]
  },
  {
    id: "sf9-kolonialisme",
    fag: "samfunnsfag",
    emne: "historie",
    trinn: 9,
    tittel: "Kolonialisme og imperialisme",
    kort: "Fra erobringen av Amerika til kappløpet om Afrika: hvordan europeiske land skaffet seg kolonier, grusomhetene i Leopold 2.s Kongo – og sporene kolonitiden har satt.",
    sted: { navn: "Kongo (Kinshasa)", lat: -4.32, lon: 15.31 },
    ekstraSteder: [{ navn: "Berlin (Berlinkonferansen)", lat: 52.52, lon: 13.4 }, { navn: "Brussel (Leopold 2.)", lat: 50.85, lon: 4.35 }, { navn: "Adwa (slaget 1896)", lat: 14.17, lon: 38.9 }, { navn: "Cusco (inkariket)", lat: -13.53, lon: -71.97 }, { navn: "Windhoek (herero og nama)", lat: -22.56, lon: 17.08 }, { navn: "Kanton/Guangzhou (opiumskrigene)", lat: 23.13, lon: 113.26 }],
    bilde: "assets/bilder/unsplash-1723306743407-cb6ac8f19941.jpg",
    bildeAlt: "Et gammelt verdenskart fra 1880",
    kreditt: "The New York Public Library",
    kredittUrl: "https://unsplash.com/@nypl?utm_source=les_verden&utm_medium=referral",
    kilde: "Unsplash",
    kildeUrl: "https://unsplash.com/?utm_source=les_verden&utm_medium=referral",
    fakta: [
      "Ingen afrikanere var invitert da europeiske stormakter møttes i Berlin i 1884–1885 for å bli enige om delingen av Afrika.",
      "Etiopia slo en italiensk hær ved Adwa i 1896 og ble ikke kolonisert.",
      "Kongofristaten var Leopold 2.s private eiendom fra 1885 til 1908 – rundt 80 ganger så stor som Belgia.",
      "Over 200 nordmenn arbeidet i Kongofristaten, de fleste som sjøfolk og offiserer.",
      "Danmark-Norge hadde kolonier i Ghana, India og Karibia."
    ]
  },
  {
    id: "sf9-nasjonalisme",
    fag: "samfunnsfag",
    emne: "historie",
    trinn: 9,
    tittel: "Nasjonalisme og 1905",
    kort: "Hva er en nasjon? Samling og splittelse i Europa, nasjonalromantikk og unionsoppløsningen i 1905 – og nasjonalismens lyse og mørke sider før og nå.",
    sted: { navn: "Karlstad", lat: 59.38, lon: 13.5 },
    ekstraSteder: [{ navn: "Stortinget (7. juni 1905)", lat: 59.913, lon: 10.74 }, { navn: "Versailles (det tyske keiserriket 1871)", lat: 48.805, lon: 2.12 }, { navn: "Edinburgh (folkeavstemningen 2014)", lat: 55.95, lon: -3.19 }],
    bilde: "assets/bilder/unsplash-1616263674612-842b02a25dbe.jpg",
    bildeAlt: "En norsk stavkirke",
    kreditt: "Karo K.",
    kredittUrl: "https://unsplash.com/@karo1504?utm_source=les_verden&utm_medium=referral",
    kilde: "Unsplash",
    kildeUrl: "https://unsplash.com/?utm_source=les_verden&utm_medium=referral",
    fakta: [
      "I folkeavstemningen om unionsoppløsningen i 1905 stemte bare 184 nordmenn nei.",
      "Asbjørnsen og Moe ga ut de første norske folkeeventyrene i 1841.",
      "Mellom 1960 og 1965 fikk FN 33 nye medlemsland – de fleste tidligere kolonier."
    ]
  },
  {
    id: "sf9-fornorskingen",
    fag: "samfunnsfag",
    emne: "historie",
    trinn: 9,
    tittel: "Fornorskingen av samene",
    kort: "Samene som urfolk, fornorskingspolitikken med skolen og internatene, samisk motstand – og veien fra Altasaken til sannhet og forsoning.",
    sted: { navn: "Karasjok", lat: 69.47, lon: 25.51 },
    ekstraSteder: [{ navn: "Alta", lat: 69.97, lon: 23.27 }, { navn: "Trondheim (landsmøtet 1917)", lat: 63.43, lon: 10.39 }, { navn: "Fosen", lat: 63.95, lon: 10.05 }],
    bilde: "assets/bilder/unsplash-1707550511844-a5d913deb20b.jpg",
    bildeAlt: "To reinsdyr i snøen",
    kreditt: "Mylène Haudebourg",
    kredittUrl: "https://unsplash.com/@mylenehaudebourg14?utm_source=les_verden&utm_medium=referral",
    kilde: "Unsplash",
    kildeUrl: "https://unsplash.com/?utm_source=les_verden&utm_medium=referral",
    fakta: [
      "Samefolkets dag 6. februar er til minne om det første samiske landsmøtet i Trondheim i 1917.",
      "I 1997 ba kong Harald samene om unnskyldning for den uretten staten hadde gjort.",
      "Det finnes rundt ti samiske språk, og alle regnes som truet.",
      "Fra 1898 skulle samisk og kvensk bare brukes som «hjelpespråk» i skolen – først i 1959 ble samisk tillatt igjen.",
      "Norge var i 1990 det første landet som sluttet seg til ILO-konvensjon 169 om urfolks rettigheter."
    ]
  },
  {
    id: "sf9-nasjonale-minoriteter",
    fag: "samfunnsfag",
    emne: "historie",
    trinn: 9,
    tittel: "Nasjonale minoriteter",
    kort: "Hva er en minoritet? Jøder, kvener/norskfinner, rom, romanifolket/taterne og skogfinner – urett, rettigheter og språk – og minoriteter i Kina, Myanmar og USA.",
    sted: { navn: "Finnskogen", lat: 60.55, lon: 12.45 },
    ekstraSteder: [{ navn: "Vadsø (kvensk kultur)", lat: 70.07, lon: 29.75 }, { navn: "Oslo (Det Mosaiske Trossamfund)", lat: 59.92, lon: 10.73 }, { navn: "Xinjiang (uigurer)", lat: 43.8, lon: 87.6 }, { navn: "Cox's Bazar (rohingya-leirene)", lat: 21.2, lon: 92.15 }],
    bilde: "https://images.unsplash.com/photo-1544009520-e2ea9189f15e?w=800&q=80&auto=format&fit=crop",
    bildeAlt: "Hus i skogkledde fjell",
    kreditt: "Michael Fousert",
    kredittUrl: "https://unsplash.com/@michaelfousert?utm_source=les_verden&utm_medium=referral",
    kilde: "Unsplash",
    kildeUrl: "https://unsplash.com/?utm_source=les_verden&utm_medium=referral",
    fakta: [
      "Norge har fem nasjonale minoriteter. Alle har bodd i landet i mer enn hundre år.",
      "Fram til 1851 sto det i Grunnloven at jøder ikke fikk komme til Norge.",
      "Kvensk, romani og romanes er nasjonale minoritetsspråk. Siden 2022 er de likeverdige med norsk.",
      "Rohingyaene i Myanmar kalles verdens største statsløse folkegruppe."
    ]
  },
  {
    id: "sf9-titanic",
    fag: "samfunnsfag",
    emne: "historie",
    trinn: 9,
    tittel: "Titanic – et samfunn i miniatyr",
    kort: "Verdens største skip, rike og fattige om bord – og overgangen fra 1800- til 1900-tallet.",
    sted: { navn: "Nord-Atlanteren", lat: 41.73, lon: -49.95 },
    ekstraSteder: [{ navn: "Belfast", lat: 54.6, lon: -5.93 }, { navn: "Southampton", lat: 50.9, lon: -1.4 }],
    bilde: "assets/bilder/commons/tit-southampton-1912.jpg",
    bildeAlt: "Svart-hvitt foto av Titanic som forlater Southampton i 1912",
    kreditt: "F. G. O. Stuart (public domain)",
    kredittUrl: "https://snl.no/Titanic",
    kilde: "Store norske leksikon",
    kildeUrl: "https://snl.no/Titanic",
    fakta: [
      "På tredje klasse på Titanic døde tre av fire passasjerer – på første klasse under fire av ti.",
      "Titanic hadde fire skorsteiner, men bare tre var i bruk. Den fjerde var der for at skipet skulle se mektigere ut.",
      "En billett på tredje klasse fra Norge kostet 181 kroner – rundt 9500 kroner i dagens penger."
    ]
  },
  {
    id: "sf9-forste-verdenskrig",
    fag: "samfunnsfag",
    emne: "historie",
    trinn: 9,
    tittel: "Første verdenskrig",
    kort: "MANI, skuddene i Sarajevo, jubel og skyttergraver – årsaker til og konsekvenser av krigen som forandret Europa.",
    sted: { navn: "Verdun", lat: 49.16, lon: 5.38 },
    ekstraSteder: [{ navn: "Sarajevo", lat: 43.86, lon: 18.41 }],
    bilde: "assets/bilder/unsplash-1527615532814-540d0d97d938.jpg",
    bildeAlt: "En åker full av røde valmuer",
    kreditt: "Léonard Cotte",
    kredittUrl: "https://unsplash.com/@ettocl?utm_source=les_verden&utm_medium=referral",
    kilde: "Unsplash",
    kildeUrl: "https://unsplash.com/?utm_source=les_verden&utm_medium=referral",
    fakta: [
      "Den røde valmuen er et minnesymbol for første verdenskrig, fordi valmuer vokste på slagmarkene i Flandern.",
      "Våpenhvilen trådte i kraft den 11. dagen i den 11. måneden klokka 11 i 1918.",
      "Versaillestraktaten ble undertegnet 28. juni 1919 – fem år på dagen etter skuddene i Sarajevo."
    ]
  },
  {
    id: "sf9-russiske-revolusjonen",
    fag: "samfunnsfag",
    emne: "historie",
    trinn: 9,
    tittel: "Den russiske revolusjonen",
    kort: "Fra tsarens enevelde til Lenins revolusjon og Stalins diktatur – 1905, 1917, borgerkrigen, femårsplaner, terror og Gulag, og hvordan revolusjonen preget verdenskrigene og den kalde krigen.",
    sted: { navn: "St. Petersburg", lat: 59.94, lon: 30.31 },
    bilde: "assets/bilder/unsplash-1609192604404-8574f77e5f5a.jpg",
    bildeAlt: "Palassplassen i St. Petersburg om kvelden",
    kreditt: "Klaus Wright",
    kredittUrl: "https://unsplash.com/@klausswright?utm_source=les_verden&utm_medium=referral",
    kilde: "Unsplash",
    kildeUrl: "https://unsplash.com/?utm_source=les_verden&utm_medium=referral",
    fakta: [
      "Oktoberrevolusjonen skjedde i november etter vår kalender, fordi Russland brukte en eldre kalender.",
      "Byen St. Petersburg har hatt tre navn: Petrograd fra 1914 og Leningrad fra 1924 til 1991.",
      "Lev Trotskij, en av lederne av revolusjonen, bodde i Norge i 1935–1936."
    ]
  },
  {
    id: "en9-british-empire",
    fag: "engelsk",
    trinn: 9,
    tittel: "The British Empire and the Spread of English",
    kort: "How a small island ruled a quarter of the world – and why English became a world language.",
    sted: { navn: "London", lat: 51.51, lon: -0.13 },
    ekstraSteder: [{ navn: "Amritsar, India", lat: 31.62, lon: 74.88 }, { navn: "Jamestown, Virginia", lat: 37.21, lon: -76.78 }],
    bilde: "assets/bilder/unsplash-1600907055749-d6cc7e75efd4.jpg",
    bildeAlt: "Et gammelt globus i gull og sølv",
    kreditt: "CHUTTERSNAP",
    kredittUrl: "https://unsplash.com/@chuttersnap?utm_source=les_verden&utm_medium=referral",
    kilde: "Unsplash",
    kildeUrl: "https://unsplash.com/?utm_source=les_verden&utm_medium=referral",
    sprak: "en",
    fakta: [
      "Around 1920, the British Empire ruled about a quarter of the world’s land.",
      "Most of the world’s English speakers today are not native speakers."
    ]
  },
  {
    id: "en9-australia",
    fag: "engelsk",
    trinn: 9,
    tittel: "Australia and the Stolen Generations",
    kort: "Life in Australia – cities, outback, animals and Aussie English – the First Australians, colonization, the Stolen Generations and the rabbit-proof fence, the fight for rights, and icons like the Sydney Opera House and Bondi Beach.",
    sted: { navn: "Sydney", lat: -33.87, lon: 151.21 },
    ekstraSteder: [{ navn: "Uluru", lat: -25.34, lon: 131.04 }, { navn: "Canberra", lat: -35.28, lon: 149.13 }, { navn: "Jigalong", lat: -23.36, lon: 120.78 }, { navn: "Moore River", lat: -31.0, lon: 116.05 }, { navn: "Torres Strait Islands", lat: -10.2, lon: 142.5 }, { navn: "Bondi Beach", lat: -33.89, lon: 151.27 }],
    bilde: "assets/bilder/unsplash-1685362862102-1f9858423939.jpg",
    bildeAlt: "Aboriginal helleristninger på en stor stein i Vest-Australia",
    kreditt: "René Riegal",
    kredittUrl: "https://unsplash.com/@riegal?utm_source=les_verden&utm_medium=referral",
    kilde: "Unsplash",
    kildeUrl: "https://unsplash.com/?utm_source=les_verden&utm_medium=referral",
    sprak: "en",
    fakta: [
      "People have lived in Australia for more than 60,000 years.",
      "Before the British arrived, more than 250 languages were spoken in Australia.",
      "The Sydney Opera House was designed by a Dane and has more than one million Swedish tiles on its roof.",
      "In 1931, three girls walked home along a rabbit-proof fence – about 1,600 kilometres.",
      "Roald Amundsen sent the news that he had reached the South Pole from Hobart, Tasmania."
    ]
  },
  {
    id: "sf9-naeringsveier",
    fag: "samfunnsfag",
    emne: "geografi",
    trinn: 9,
    tittel: "Næringsveier – hva lever vi av?",
    kort: "Primær-, sekundær- og tertiærnæringer, bransjer, import, eksport, toll og avgifter – fra bondesamfunn til oljeland, og hva vi skal leve av i framtiden.",
    sted: { navn: "Lofoten", lat: 68.15, lon: 13.61, sjekket: true },
    bilde: "assets/bilder/unsplash-1681027100002-0cd58c68b4f2.jpg",
    bildeAlt: "Fiskebåter i havna i Henningsvær i Lofoten, med snødekte fjell i bakgrunnen",
    kreditt: "Daniel Diemer",
    kredittUrl: "https://unsplash.com/@danieldiemer?utm_source=les_verden&utm_medium=referral",
    kilde: "Unsplash",
    kildeUrl: "https://unsplash.com/?utm_source=les_verden&utm_medium=referral",
    fakta: [
      "Rundt 1850 jobbet omtrent tre av fire nordmenn i jordbruk, skogbruk og fiske. I dag er det bare rundt 2–3 prosent.",
      "Norge er verdens største produsent av atlantisk oppdrettslaks.",
      "I 1950 var det rundt 100 000 fiskere i Norge. I 2019 var det rundt 11 000.",
      "Norge har høy toll på mange landbruksvarer, som kjøtt og ost, men nesten ingen toll på industrivarer."
    ]
  },
  {
    id: "sf9-globalisering",
    fag: "samfunnsfag",
    emne: "geografi",
    trinn: 9,
    tittel: "Globalisering – en verden som henger sammen",
    kort: "Fra Silkeveien til containerskip og internett: Hvordan verden har blitt knyttet sammen – og hvem som vinner og taper på det.",
    sted: { navn: "Shanghai", lat: 31.23, lon: 121.47 },
    ekstraSteder: [{ navn: "Suezkanalen (Ever Given 2021)", lat: 30.0, lon: 32.58 }, { navn: "Dhaka (Rana Plaza 2013)", lat: 23.85, lon: 90.26 }, { navn: "Atacamaørkenen (tekstilavfall)", lat: -20.3, lon: -70.0 }, { navn: "Newark (første containerskip 1956)", lat: 40.69, lon: -74.15 }],
    bilde: "assets/bilder/unsplash-1578575437130-527eed3abbec.jpg",
    bildeAlt: "Et stort containerskip lastet med fargerike containere ved kai",
    kreditt: "Andy Li",
    kredittUrl: "https://unsplash.com/@andylid0?utm_source=les_verden&utm_medium=referral",
    kilde: "Unsplash",
    kildeUrl: "https://unsplash.com/?utm_source=les_verden&utm_medium=referral",
    fakta: [
      "Rundt 80 prosent av verdens varer fraktes sjøveien.",
      "Det første containerskipet seilte fra USA i 1956 – og gjorde frakt mye billigere.",
      "Før 1800 kunne en beskjed mellom Spania og Filippinene bruke rundt to år fram og tilbake.",
      "I 2021 sperret containerskipet Ever Given Suezkanalen i seks dager – og varer til Norge ble forsinket."
    ]
  },
  {
    id: "sf9-fattigdom-ulikhet",
    fag: "samfunnsfag",
    emne: "geografi",
    trinn: 9,
    tittel: "Fattigdom og ulikhet",
    kort: "Hvordan måler vi fattigdom og ulikhet? Hvorfor er noen land rike og andre fattige – og hva betyr det å ha lavinntekt i Norge?",
    sted: { navn: "Recife", lat: -8.07, lon: -34.95 },
    ekstraSteder: [{ navn: "Antananarivo, Madagaskar", lat: -18.88, lon: 47.51 }, { navn: "Dhaka (Grameen Bank)", lat: 23.81, lon: 90.41 }, { navn: "Johannesburg", lat: -26.2, lon: 28.05 }],
    bilde: "assets/bilder/unsplash-1584289488698-6f7b099c9ae0.jpg",
    bildeAlt: "Tett bebyggelse med enkle murhus i en brasiliansk by",
    kreditt: "thiago japyassu",
    kredittUrl: "https://unsplash.com/@thiagojapyassu?utm_source=les_verden&utm_medium=referral",
    kilde: "Unsplash",
    kildeUrl: "https://unsplash.com/?utm_source=les_verden&utm_medium=referral",
    fakta: [
      "I 1990 levde over en tredel av verdens befolkning i ekstrem fattigdom. I dag er det under en tidel.",
      "Norge er et av landene i verden med minst økonomiske forskjeller.",
      "Verdensbanken regner den som har under 3 dollar per dag å leve for, som ekstremt fattig.",
      "Norge har ingen offisiell fattigdomsgrense. SSB måler i stedet lavinntekt: under 60 prosent av medianinntekten.",
      "Sør-Afrika har den høyeste Gini-koeffisienten som er målt i verden."
    ]
  },
  {
    id: "sf9-migrasjon-flyktninger",
    fag: "samfunnsfag",
    emne: "geografi",
    trinn: 9,
    tittel: "Migrasjon og flyktninger",
    kort: "Hvorfor flytter folk? Om push og pull, flyktninger, arbeidsinnvandring og integrering i Norge.",
    sted: { navn: "Sinjar", lat: 36.32, lon: 41.87 },
    bilde: "assets/bilder/unsplash-1619569124496-4f35021bdbf1.jpg",
    bildeAlt: "Hvite telt i en leir for internt fordrevne i Sinjar i Irak",
    kreditt: "Levi Meir Clancy",
    kredittUrl: "https://unsplash.com/@levimeirclancy?utm_source=les_verden&utm_medium=referral",
    kilde: "Unsplash",
    kildeUrl: "https://unsplash.com/?utm_source=les_verden&utm_medium=referral",
    fakta: [
      "Rundt sju av ti flyktninger bor i et naboland til landet de flyktet fra.",
      "Rundt 300 millioner mennesker bor i et annet land enn der de ble født."
    ]
  },
  {
    id: "sf9-baerekraftsmaal",
    fag: "samfunnsfag",
    emne: "geografi",
    trinn: 9,
    tittel: "FNs bærekraftsmål",
    kort: "17 mål for en bedre verden innen 2030 – hva betyr bærekraft, hvor kom målene fra, og hvorfor er verden ikke i rute?",
    sted: { navn: "New York (FN)", lat: 40.75, lon: -73.97 },
    ekstraSteder: [{ navn: "Stockholm (miljøkonferansen 1972)", lat: 59.33, lon: 18.07 }, { navn: "Rio de Janeiro (Rio-konferansen 1992)", lat: -22.91, lon: -43.17 }],
    bilde: "assets/bilder/unsplash-1562519990-50eb51e282b2.jpg",
    bildeAlt: "Hvite vindturbiner på en grønn mark under blå himmel",
    kreditt: "Thomas Réaubourg",
    kredittUrl: "https://unsplash.com/@thomasreaubourg?utm_source=les_verden&utm_medium=referral",
    kilde: "Unsplash",
    kildeUrl: "https://unsplash.com/?utm_source=les_verden&utm_medium=referral",
    fakta: [
      "Begrepet bærekraftig utvikling ble kjent gjennom en FN-rapport ledet av Gro Harlem Brundtland i 1987.",
      "Hvis alle i verden levde som nordmenn, ville vi trengt rundt tre jordkloder.",
      "Bare rundt 15 prosent av delmålene med gode nok tall var i rute i 2026, ifølge FN.",
      "Forskere mener at minst seks av ni av planetens tålegrenser er passert."
    ]
  },
  {
    id: "sf9-okonomi",
    fag: "samfunnsfag",
    emne: "samfunnskunnskap",
    trinn: 9,
    tittel: "Økonomi – fra lommepenger til statsbudsjett",
    kort: "Knapphet, inntekt og formue, tilbud og etterspørsel, BNP og kriser, skatt og statsbudsjettet, rente og inflasjon – og din egen økonomi som arbeidstaker og forbruker.",
    sted: { navn: "Oslo (Norges Bank)", lat: 59.91, lon: 10.74 },
    bilde: "assets/bilder/unsplash-1516570161787-2fd917215a3d.jpg",
    bildeAlt: "Mynter og sedler i en haug",
    kreditt: "Mathieu Turle",
    kredittUrl: "https://unsplash.com/@nbmat?utm_source=les_verden&utm_medium=referral",
    kilde: "Unsplash",
    kildeUrl: "https://unsplash.com/?utm_source=les_verden&utm_medium=referral",
    fakta: [
      "Norges Bank ble opprettet i 1816, og kronen ble innført i 1875.",
      "Ordet økonomi kommer fra gresk og betyr «husholdning».",
      "Omtrent en firedel av statens inntekter kommer fra oljefondet.",
      "Folketrygden – med pensjoner, uføretrygd og sykepenger – er den største utgiften på statsbudsjettet."
    ]
  },
  {
    id: "sf9-arbeidsliv",
    fag: "samfunnsfag",
    emne: "samfunnskunnskap",
    trinn: 9,
    tittel: "Arbeidslivet – rettigheter, plikter og samarbeid",
    kort: "Hva har du krav på i din første jobb? Om arbeidsmiljøloven, lønn, skatt, brutto og netto, frikort, fagforeninger og den norske modellen.",
    sted: { navn: "Oslo", lat: 59.913, lon: 10.739 },
    ekstraSteder: [{ navn: "Trondheim", lat: 63.43, lon: 10.40 }, { navn: "Kongsvinger", lat: 60.19, lon: 12.0 }, { navn: "Menstad (Skien)", lat: 59.17, lon: 9.62 }],
    bilde: "assets/bilder/unsplash-1552879890-3a06dd3a06c2.jpg",
    bildeAlt: "Mange gule vernehjelmer hengt opp i rader",
    kreditt: "Pop & Zebra",
    kredittUrl: "https://unsplash.com/@popandzebra?utm_source=les_verden&utm_medium=referral",
    kilde: "Unsplash",
    kildeUrl: "https://unsplash.com/?utm_source=les_verden&utm_medium=referral",
    fakta: [
      "Åtte timers arbeidsdag ble innført ved lov i Norge i 1919.",
      "Fra du er 13 år, kan du gjøre lett arbeid, som å bære ut aviser.",
      "Med frikort kan du tjene opptil 100 000 kroner i året uten å betale skatt (2026).",
      "Feriepenger er minst 10,2 prosent av det du tjente året før."
    ]
  },
  {
    id: "sf9-likestilling",
    fag: "samfunnsfag",
    emne: "samfunnskunnskap",
    trinn: 9,
    tittel: "Likestilling – fra stemmerett til i dag",
    kort: "Fra umyndige kvinner i 1814 til stemmerett, husmorepoken, kvinnebevegelsen og kvinneregjeringen – og hva diskriminering er og hva som gjenstår i dag.",
    sted: { navn: "Stortinget (stemmeretten 1913)", lat: 59.913, lon: 10.74 },
    ekstraSteder: [{ navn: "Utsira (første kvinnelige ordfører 1925)", lat: 59.31, lon: 4.88 }],
    bilde: "https://images.unsplash.com/photo-1488942446680-85dd7de440ef?w=800&q=80&auto=format&fit=crop",
    bildeAlt: "En stor folkemengde med plakater i et demonstrasjonstog",
    kreditt: "Vlad Tchompalov",
    kredittUrl: "https://unsplash.com/@tchompalov?utm_source=les_verden&utm_medium=referral",
    kilde: "Unsplash",
    kildeUrl: "https://unsplash.com/?utm_source=les_verden&utm_medium=referral",
    fakta: [
      "Kvinner i Norge fikk alminnelig stemmerett i 1913.",
      "I 1986 var åtte av atten statsråder kvinner – «kvinneregjeringen».",
      "I 1905 samlet kvinnene inn nesten 280 000 underskrifter for unionsoppløsningen – selv om de ikke fikk stemme.",
      "Fram til 1888 var gifte kvinner i Norge umyndige og fikk ikke bestemme over sin egen lønn."
    ]
  },
  {
    id: "sf9-kriminalitet-straff",
    fag: "samfunnsfag",
    emne: "samfunnskunnskap",
    trinn: 9,
    tittel: "Kriminalitet og straff",
    kort: "Hvorfor bryter noen loven, og hva skjer fra anmeldelse til dom? Om mørketall, rettssaken, straff og fengsler – og om ungdom, kriminell lavalder og ungdomsstraff.",
    sted: { navn: "Halden", lat: 59.12, lon: 11.39 },
    ekstraSteder: [{ navn: "Bastøy fengsel", lat: 59.38, lon: 10.53 }, { navn: "Høyesterett (Oslo)", lat: 59.915, lon: 10.738 }],
    bilde: "assets/bilder/unsplash-1568092806323-8ec13dfa9b92.jpg",
    bildeAlt: "En tom rettssal med dommerbord, vitneboks og trebenker",
    kreditt: "David Veksler",
    kredittUrl: "https://unsplash.com/@davidveksler?utm_source=les_verden&utm_medium=referral",
    kilde: "Unsplash",
    kildeUrl: "https://unsplash.com/?utm_source=les_verden&utm_medium=referral",
    fakta: [
      "Den kriminelle lavalderen i Norge er 15 år.",
      "Omtrent én av fem som slippes ut av fengsel i Norge, blir dømt for ny kriminalitet innen to år – et av de laveste tallene i verden.",
      "Ungdom under 18 år kan aldri få mer enn 15 års fengsel i Norge.",
      "Den kriminelle lavalderen i Norge var 14 år fram til 1987."
    ]
  },
  {
    id: "sf9-medier-pavirkning",
    fag: "samfunnsfag",
    emne: "samfunnskunnskap",
    trinn: 9,
    tittel: "Medier og påvirkning",
    kort: "Fra partiaviser til TikTok: den fjerde statsmakt, mediemangfold, nyhetskriterier, algoritmer, desinformasjon og valgpåvirkning – og kildekritikk i praksis.",
    bilde: "assets/bilder/unsplash-1651465531201-7e430660fd82.jpg",
    bildeAlt: "Et TV-studio med kamera og lys rettet mot nyhetsdesken",
    kreditt: "Brad Weaver",
    kredittUrl: "https://unsplash.com/@bweaver?utm_source=les_verden&utm_medium=referral",
    kilde: "Unsplash",
    kildeUrl: "https://unsplash.com/?utm_source=les_verden&utm_medium=referral",
    fakta: [
      "Norge har i mange år ligget øverst på listen over land med størst pressefrihet.",
      "Fra 2022 må reklame med retusjerte kropper merkes i Norge.",
      "Norge har vært nummer én på Reportere uten grensers pressefrihetsindeks ti år på rad (2017–2026).",
      "Politisk reklame er ikke lov på TV i Norge."
    ]
  },
  {
    id: "sf9-digital-dommekraft",
    fag: "samfunnsfag",
    emne: "samfunnskunnskap",
    trinn: 9,
    tittel: "Digital dømmekraft",
    kort: "Digitale spor, personvern, algoritmer, deepfakes og nettvett – hvordan ta gode valg på nett.",
    bilde: "https://images.unsplash.com/photo-1758812925626-e30b5b345582?w=1200&q=80&auto=format&fit=crop",
    bildeAlt: "En ung person med krøllete hår som ser på mobilen",
    kreditt: "Richard Williams",
    kredittUrl: "https://unsplash.com/@richardjw?utm_source=les_verden&utm_medium=referral",
    kilde: "Unsplash",
    kildeUrl: "https://unsplash.com/?utm_source=les_verden&utm_medium=referral",
    fakta: [
      "Personvernloven GDPR gir deg rett til å få vite hva et selskap vet om deg.",
      "Det er alltid straffbart å dele nakenbilder av noen under 18 år."
    ]
  },
  {
    id: "en9-new-zealand",
    fag: "engelsk",
    trinn: 9,
    sprak: "en",
    tittel: "New Zealand and the Māori",
    kort: "Kiwis, the haka, the All Blacks, Middle-earth – and the Māori fight for land and language.",
    sted: { navn: "Taupō", lat: -38.69, lon: 176.07 },
    ekstraSteder: [{ navn: "Waitangi", lat: -35.27, lon: 174.08 }, { navn: "Wellington", lat: -41.29, lon: 174.78 }, { navn: "Auckland", lat: -36.85, lon: 174.76 }, { navn: "Hobbiton, Matamata", lat: -37.87, lon: 175.68 }, { navn: "Rotorua", lat: -38.14, lon: 176.25 }, { navn: "Aoraki/Mount Cook", lat: -43.6, lon: 170.14 }, { navn: "Milford Sound", lat: -44.67, lon: 167.93 }, { navn: "Norsewood", lat: -40.07, lon: 176.21 }],
    bilde: "assets/bilder/unsplash-1604995384335-6b5ca07aee5a.jpg",
    bildeAlt: "A red sailboat beside a huge Māori rock carving at Lake Taupō in New Zealand",
    kreditt: "Aaron Mickan",
    kredittUrl: "https://unsplash.com/@aaronmickan?utm_source=les_verden&utm_medium=referral",
    kilde: "Unsplash",
    kildeUrl: "https://unsplash.com/?utm_source=les_verden&utm_medium=referral",
    fakta: [
      "The Māori name for New Zealand, Aotearoa, is often translated as “the land of the long white cloud”.",
      "In 1893, New Zealand became the first self-governing country where women could vote.",
      "The haka «Ka Mate» is said to have been composed around 1820 by the chief Te Rauparaha after he escaped his enemies by hiding in a food pit.",
      "In 2017, the Whanganui River became the first river in the world to get the legal rights of a person."
    ]
  },
  {
    id: "en9-canada",
    fag: "engelsk",
    trinn: 9,
    sprak: "en",
    tittel: "Canada and the First Nations",
    kort: "How Canada differs from the USA, loonies and maple syrup, English and French, First Nations, Inuit and Métis, Vikings in Newfoundland, residential schools – and the road to reconciliation.",
    sted: { navn: "Ottawa", lat: 45.42, lon: -75.70 },
    ekstraSteder: [{ navn: "Toronto", lat: 43.65, lon: -79.38 }, { navn: "Quebec City", lat: 46.81, lon: -71.21 }, { navn: "Iqaluit, Nunavut", lat: 63.75, lon: -68.52 }, { navn: "L'Anse aux Meadows", lat: 51.6, lon: -55.53 }, { navn: "Vancouver", lat: 49.28, lon: -123.12 }, { navn: "Kamloops", lat: 50.67, lon: -120.33 }],
    bilde: "https://images.unsplash.com/photo-1610141353646-14306dc6a9ab?w=800&q=80&auto=format&fit=crop",
    bildeAlt: "The Canadian flag in front of the Three Sisters mountains in Canmore, Alberta",
    kreditt: "Igor Kyryliuk & Tetiana Kravchenko",
    kredittUrl: "https://unsplash.com/@igor_and_teti?utm_source=les_verden&utm_medium=referral",
    kilde: "Unsplash",
    kildeUrl: "https://unsplash.com/?utm_source=les_verden&utm_medium=referral",
    fakta: [
      "Vikings built a settlement in Newfoundland around the year 1000.",
      "Since 2021, 30 September has been Canada’s National Day for Truth and Reconciliation.",
      "Canada and the USA share the longest border in the world – almost 8,900 km.",
      "Canada still has the British king as head of state.",
      "Two Norwegians, Helge and Anne Stine Ingstad, found the Viking site in Newfoundland in 1960."
    ]
  },
  {
    id: "en9-india",
    fag: "engelsk",
    trinn: 9,
    sprak: "en",
    tittel: "India – the World’s Largest Democracy",
    kort: "From «the jewel in the crown» of the British Empire to the world’s largest democracy – with Gandhi, the Salt March and the struggle for freedom.",
    sted: { navn: "Mumbai", lat: 19.08, lon: 72.88 },
    ekstraSteder: [{ navn: "Amritsar", lat: 31.62, lon: 74.88 }, { navn: "Delhi", lat: 28.61, lon: 77.21 }, { navn: "Dandi", lat: 20.89, lon: 72.8 }],
    bilde: "assets/bilder/unsplash-1728325444513-f6f7bdd0950a.jpg",
    bildeAlt: "A busy street with shops and a mosque in Mumbai, India",
    kreditt: "Zoshua Colah",
    kredittUrl: "https://unsplash.com/@zoshuacolah?utm_source=les_verden&utm_medium=referral",
    kilde: "Unsplash",
    kildeUrl: "https://unsplash.com/?utm_source=les_verden&utm_medium=referral",
    fakta: [
      "In 2023, India passed China as the country with the most people in the world.",
      "Gandhi’s Salt March in 1930 was about 385 kilometres long.",
      "Around 1700, India produced about a quarter of all the goods in the world.",
      "In the election in 2024, about 970 million people had the right to vote."
    ]
  },
  {
    id: "en9-british-american-english",
    fag: "engelsk",
    trinn: 9,
    sprak: "en",
    tittel: "British and American English",
    kort: "Chips or fries? Colour or color? Where the differences come from, Noah Webster's spelling, food, school and traffic words, false friends, grammar, accents and varieties – and which one you should use.",
    sted: { navn: "London", lat: 51.507, lon: -0.128 },
    ekstraSteder: [{ navn: "New York", lat: 40.71, lon: -74.0 }, { navn: "Jamestown, Virginia", lat: 37.21, lon: -76.78 }, { navn: "Liverpool", lat: 53.41, lon: -2.98 }, { navn: "Boston", lat: 42.36, lon: -71.06 }],
    bilde: "assets/bilder/unsplash-1675518482021-19ad136762d4.jpg",
    bildeAlt: "A red telephone box in front of a clock tower in London",
    kreditt: "Chloe Christine",
    kredittUrl: "https://unsplash.com/@chloechristinemarketing?utm_source=les_verden&utm_medium=referral",
    kilde: "Unsplash",
    kildeUrl: "https://unsplash.com/?utm_source=les_verden&utm_medium=referral",
    fakta: [
      "Noah Webster’s dictionary from 1828 gave Americans spellings like color and center.",
      "In Britain, pants are underwear – in the USA, pants are trousers!",
      "In some ways, American English is closer to Shakespeare's English than modern British English is.",
      "In the USA, the date 18 December is written 12/18."
    ]
  },
  {
    id: "en9-media-advertising",
    fag: "engelsk",
    trinn: 9,
    sprak: "en",
    tittel: "Media and Advertising",
    kort: "From the Moon Hoax and Martians on the radio to Hollywood, TikTok and the Super Bowl – the story of the media and advertising, ethos, pathos and logos, influencers and targeted ads.",
    sted: { navn: "New York (Times Square)", lat: 40.758, lon: -73.985 },
    ekstraSteder: [{ navn: "Hollywood", lat: 34.13, lon: -118.33 }, { navn: "London", lat: 51.5, lon: -0.12 }, { navn: "São Paulo", lat: -23.55, lon: -46.63 }, { navn: "Pompeii", lat: 40.75, lon: 14.48 }],
    bilde: "assets/bilder/unsplash-1652998060272-313862d0a145.jpg",
    bildeAlt: "A city street lined with tall buildings covered in bright digital billboards",
    kreditt: "Amelia",
    kredittUrl: "https://unsplash.com/@redtulipsky?utm_source=les_verden&utm_medium=referral",
    kilde: "Unsplash",
    kildeUrl: "https://unsplash.com/?utm_source=les_verden&utm_medium=referral",
    fakta: [
      "The first official TV commercial was shown in the USA in 1941.",
      "The first clickable banner ad appeared on the internet in 1994.",
      "The Hollywood sign started as an advert for houses in 1923.",
      "In 1835, a New York newspaper claimed there were unicorns and bat people on the Moon."
    ]
  },
  {
    id: "en9-holes",
    fag: "engelsk",
    trinn: 9,
    sprak: "en",
    tittel: "Reading Holes by Louis Sachar",
    kort: "A camp with no lake, a hole every day and a family curse – help before, during and after reading.",
    sted: { navn: "Texas", lat: 31.5, lon: -100.0 },
    bilde: "assets/bilder/unsplash-1451418280345-67a6b4d10bba.jpg",
    bildeAlt: "Dry, cracked earth in a desert",
    kreditt: "Brad Helmink",
    kredittUrl: "https://unsplash.com/@bradhelmink?utm_source=les_verden&utm_medium=referral",
    kilde: "Unsplash",
    kildeUrl: "https://unsplash.com/?utm_source=les_verden&utm_medium=referral",
    fakta: [
      "Holes won both the National Book Award and the Newbery Medal.",
      "The main character’s name, Stanley Yelnats, is a palindrome – it is spelled the same backwards."
    ]
  },
  {
    id: "en9-poetry",
    fag: "engelsk",
    trinn: 9,
    sprak: "en",
    tittel: "Poetry – Reading and Writing Poems",
    kort: "Read famous poems, learn the poet's toolbox – and write haiku, limericks, acrostics and poems of your own.",
    sted: { navn: "Lake District", lat: 54.46, lon: -3.02 },
    ekstraSteder: [{ navn: "Stratford-upon-Avon", lat: 52.19, lon: -1.71 }, { navn: "London", lat: 51.51, lon: -0.13 }, { navn: "Oxford", lat: 51.75, lon: -1.26 }, { navn: "Ypres (Flanders)", lat: 50.85, lon: 2.89 }, { navn: "Amherst, Massachusetts", lat: 42.37, lon: -72.52 }, { navn: "Tokyo (Edo)", lat: 35.69, lon: 139.69 }],
    bilde: "assets/bilder/unsplash-1506513083865-434a8a207e11.jpg",
    bildeAlt: "An old open book with handwritten text",
    kreditt: "Kiwihug",
    kredittUrl: "https://unsplash.com/@kiwihug?utm_source=les_verden&utm_medium=referral",
    kilde: "Unsplash",
    kildeUrl: "https://unsplash.com/?utm_source=les_verden&utm_medium=referral",
    fakta: [
      "Shakespeare wrote 154 sonnets.",
      "Emily Dickinson wrote almost 1,800 poems, but only about ten were published while she was alive.",
      "Lewis Carroll invented the word «chortle» in a nonsense poem – today it is in the dictionary.",
      "The red poppy became a symbol of remembrance because of the poem «In Flanders Fields» from 1915."
    ]
  },
  {
    id: "sf8-opplysningstiden",
    fag: "samfunnsfag",
    emne: "historie",
    trinn: 8,
    tittel: "Opplysningstiden – fornuften tar over",
    kort: "Locke, Montesquieu, Rousseau og Voltaire utfordret kongene og kirken – og la grunnlaget for demokratiet.",
    sted: { navn: "Paris", lat: 48.86, lon: 2.35 },
    bilde: "assets/bilder/unsplash-1625053376622-e462848c453f.jpg",
    bildeAlt: "Høye bokhyller av tre fulle av gamle bøker i et bibliotek",
    kreditt: "Peter Herrmann",
    kredittUrl: "https://unsplash.com/@tama66?utm_source=les_verden&utm_medium=referral",
    kilde: "Unsplash",
    kildeUrl: "https://unsplash.com/?utm_source=les_verden&utm_medium=referral",
    fakta: [
      "Det franske leksikonet Encyclopédie fikk 28 bind og skulle samle all kunnskap i verden.",
      "Montesquieus idé om å dele makten i tre brukes i Norge i dag: Stortinget, regjeringen og domstolene."
    ]
  },
  {
    id: "sf8-amerikanske-revolusjonen",
    fag: "samfunnsfag",
    emne: "historie",
    trinn: 8,
    tittel: "Den amerikanske revolusjonen",
    kort: "Ingen skatt uten representasjon! Hvordan tretten kolonier gjorde opprør og ble USA.",
    sted: { navn: "Philadelphia", lat: 39.95, lon: -75.15 },
    ekstraSteder: [{ navn: "Boston", lat: 42.36, lon: -71.06 }, { navn: "Yorktown", lat: 37.24, lon: -76.51 }],
    bilde: "assets/bilder/unsplash-1665888382663-74a86f3ceb32.jpg",
    bildeAlt: "Independence Hall i Philadelphia, en bygning i rød murstein med klokketårn",
    kreditt: "Ernie Journeys",
    kredittUrl: "https://unsplash.com/@erniejourneys?utm_source=les_verden&utm_medium=referral",
    kilde: "Unsplash",
    kildeUrl: "https://unsplash.com/?utm_source=les_verden&utm_medium=referral",
    fakta: [
      "I 1773 kastet kolonister i Boston 342 kister med britisk te i sjøen.",
      "USAs grunnlov fra 1787 er den eldste skrevne grunnloven som fortsatt er i bruk."
    ]
  },
  {
    id: "sf8-franske-revolusjonen",
    fag: "samfunnsfag",
    emne: "historie",
    trinn: 8,
    tittel: "Den franske revolusjonen",
    kort: "Frihet, likhet, brorskap – fra stenderforsamlingen og Bastillen til terroren og Robespierres fall.",
    sted: { navn: "Versailles", lat: 48.8, lon: 2.12 },
    ekstraSteder: [{ navn: "Paris (Bastillen)", lat: 48.853, lon: 2.369 }],
    bilde: "assets/bilder/unsplash-1591828353335-197466da2a4e.jpg",
    bildeAlt: "Slottet i Versailles med gullforgylte detaljer",
    kreditt: "Mathias Reding",
    kredittUrl: "https://unsplash.com/@matreding?utm_source=les_verden&utm_medium=referral",
    kilde: "Unsplash",
    kildeUrl: "https://unsplash.com/?utm_source=les_verden&utm_medium=referral",
    fakta: [
      "14. juli, dagen Bastillen ble stormet i 1789, er Frankrikes nasjonaldag.",
      "Menneskerettighetserklæringen fra 1789 påvirket også den norske Grunnloven i 1814."
    ]
  },
  {
    id: "sf8-napoleon",
    fag: "samfunnsfag",
    emne: "historie",
    trinn: 8,
    tittel: "Napoleon og napoleonskrigene",
    kort: "Fra ung offiser på Korsika til keiser over Europa – og hvordan krigene hans førte Norge til 1814.",
    sted: { navn: "Paris", lat: 48.86, lon: 2.35 },
    ekstraSteder: [{ navn: "Austerlitz", lat: 49.15, lon: 16.76 }, { navn: "Trafalgar", lat: 36.18, lon: -6.03 }, { navn: "Moskva", lat: 55.75, lon: 37.62 }, { navn: "Waterloo", lat: 50.68, lon: 4.41 }],
    bilde: "assets/bilder/commons/np-kroningen.jpg",
    bildeAlt: "Maleri av kroningen i Notre-Dame, der Napoleon holder en krone over en knelende kvinne",
    kreditt: "Jacques-Louis David (public domain)",
    kredittUrl: "https://snl.no/Napoleon_1._Bonaparte",
    kilde: "Store norske leksikon",
    kildeUrl: "https://snl.no/Napoleon_1._Bonaparte",
    fakta: [
      "Napoleon satte keiserkronen på sitt eget hode da han ble kronet i 1804.",
      "Under napoleonskrigene var det så lite korn i Norge at folk blandet bark i brødet.",
      "Av rundt 600 000 soldater som marsjerte inn i Russland i 1812, kom bare en liten brøkdel tilbake."
    ]
  },
  {
    id: "sf8-1814-grunnloven",
    fag: "samfunnsfag",
    emne: "historie",
    trinn: 8,
    tittel: "1814 og Grunnloven",
    kort: "Fra Kielfreden til Eidsvoll – hvordan Norge fikk en av verdens mest demokratiske grunnlover.",
    sted: { navn: "Eidsvoll", lat: 60.33, lon: 11.26 },
    ekstraSteder: [{ navn: "Kiel", lat: 54.32, lon: 10.14 }, { navn: "Moss", lat: 59.43, lon: 10.66 }],
    bilde: "assets/bilder/unsplash-1780339500471-88f7f17f6e5d.jpg",
    bildeAlt: "Barnetog med norske flagg og bunader på 17. mai i Oslo",
    kreditt: "Ingeborg Korme",
    kredittUrl: "https://unsplash.com/@ingeborgkorme?utm_source=les_verden&utm_medium=referral",
    kilde: "Unsplash",
    kildeUrl: "https://unsplash.com/?utm_source=les_verden&utm_medium=referral",
    fakta: [
      "Grunnloven ble skrevet på bare fem uker av 112 eidsvollsmenn.",
      "Den norske Grunnloven fra 1814 er en av verdens eldste skrevne grunnlover som fortsatt er i bruk."
    ]
  },
  {
    id: "sf8-1848",
    fag: "samfunnsfag",
    emne: "historie",
    trinn: 8,
    tittel: "1848 – revolusjonsåret",
    kort: "Barrikader fra Paris til Wien – og Marcus Thrane som samlet husmenn og arbeidere i Norge.",
    sted: { navn: "Berlin", lat: 52.52, lon: 13.4 },
    ekstraSteder: [{ navn: "Paris", lat: 48.86, lon: 2.35 }, { navn: "Wien", lat: 48.21, lon: 16.37 }],
    bilde: "assets/bilder/commons/r48-berlin-barrikader.jpg",
    bildeAlt: "Tegning av folk som kjemper bak en barrikade i Berlin i 1848",
    kreditt: "Ukjent kunstner (public domain)",
    kredittUrl: "https://snl.no/februarrevolusjonen",
    kilde: "Store norske leksikon",
    kildeUrl: "https://snl.no/februarrevolusjonen",
    fakta: [
      "I 1848 brøt det ut revolusjoner i nesten hele Europa på bare noen uker – bare Russland var nesten upåvirket.",
      "Marcus Thranes arbeiderforeninger fikk på det meste rundt 25 000–30 000 medlemmer."
    ]
  },
  {
    id: "sf8-italia-tyskland",
    fag: "samfunnsfag",
    emne: "historie",
    trinn: 8,
    tittel: "Italias og Tysklands samling",
    kort: "Fra mange små fyrstedømmer til to nye stormakter – med Garibaldi, Bismarck og keiserne Wilhelm 1. og 2.",
    sted: { navn: "Versailles", lat: 48.805, lon: 2.12 },
    ekstraSteder: [{ navn: "Roma", lat: 41.9, lon: 12.5 }],
    bilde: "assets/bilder/commons/sam-keiserproklamasjonen.jpg",
    bildeAlt: "Maleri av keiserutropingen i Speilsalen i Versailles i 1871",
    kreditt: "Anton von Werner (public domain)",
    kredittUrl: "https://snl.no/Otto_von_Bismarck",
    kilde: "Store norske leksikon",
    kildeUrl: "https://snl.no/Otto_von_Bismarck",
    fakta: [
      "Tysk keiser ble utropt i Speilsalen i Versailles i 1871 – og i den samme salen ble Versaillestraktaten undertegnet i 1919.",
      "Italia og Tyskland ble begge samlet i løpet av bare tolv år, fra 1859 til 1871."
    ]
  },
  {
    id: "sf8-unionen-1905",
    fag: "samfunnsfag",
    emne: "historie",
    trinn: 8,
    tittel: "Unionen med Sverige og 1905",
    kort: "Felles konge i 91 år: Karl Johan, parlamentarismen i 1884, flaggsaken og konsulatsaken, 7. juni-vedtaket, folkeavstemningene, Karlstad og kongevalget – et brudd uten krig.",
    sted: { navn: "Oslo (Slottet)", lat: 59.917, lon: 10.727 },
    bilde: "assets/bilder/unsplash-1568381548317-727088be22c4.jpg",
    bildeAlt: "Rytterstatuen av Karl Johan foran Slottet i Oslo",
    kreditt: "Delia Giandeini",
    kredittUrl: "https://unsplash.com/@dels?utm_source=les_verden&utm_medium=referral",
    kilde: "Unsplash",
    kildeUrl: "https://unsplash.com/?utm_source=les_verden&utm_medium=referral",
    fakta: [
      "I folkeavstemningen i 1905 stemte over 368 000 for å oppløse unionen – og bare 184 imot.",
      "Kvinnene hadde ikke stemmerett i 1905, men samlet inn rundt 280 000 underskrifter for bruddet.",
      "Unionsmerket i hjørnet av det norske og det svenske flagget ble kalt «sildesalaten».",
      "I Sverige regnes ikke 7. juni, men 26. oktober 1905 som dagen da unionen ble oppløst."
    ]
  },
  {
    id: "en8-democracy-britain",
    fag: "engelsk",
    trinn: 8,
    sprak: "en",
    tittel: "Democracy in Britain: from Magna Carta to Parliament",
    kort: "From the Norman Conquest and Magna Carta to civil war, the Bill of Rights and votes for women – how power moved from the king to the people.",
    sted: { navn: "Runnymede", lat: 51.44, lon: -0.565 },
    ekstraSteder: [{ navn: "Hastings", lat: 50.91, lon: 0.49 }, { navn: "Westminster", lat: 51.4995, lon: -0.1248 }, { navn: "Stamford Bridge", lat: 53.99, lon: -0.91 }],
    bilde: "assets/bilder/unsplash-1624651030272-d38c3d8bb9fe.jpg",
    bildeAlt: "The Houses of Parliament and Big Ben in London at sunset",
    kreditt: "Peter Kostov",
    kredittUrl: "https://unsplash.com/@strippedlight?utm_source=les_verden&utm_medium=referral",
    kilde: "Unsplash",
    kildeUrl: "https://unsplash.com/?utm_source=les_verden&utm_medium=referral",
    fakta: [
      "Magna Carta was sealed in a meadow called Runnymede in 1215.",
      "The word “parliament” comes from the French word parler – “to talk”.",
      "Three clauses of Magna Carta are still law in England and Wales today."
    ]
  },
  {
    id: "en8-united-kingdom",
    fag: "engelsk",
    trinn: 8,
    sprak: "en",
    tittel: "The United Kingdom – Four Nations in One",
    kort: "England, Scotland, Wales and Northern Ireland – geography, symbols, history, the monarchy, politics and Brexit, everyday life, culture and the links between Britain and Norway.",
    sted: { navn: "Loch Awe, Scotland", lat: 56.4, lon: -5.03 },
    ekstraSteder: [{ navn: "London", lat: 51.507, lon: -0.128 }, { navn: "Edinburgh", lat: 55.953, lon: -3.189 }, { navn: "Cardiff", lat: 51.481, lon: -3.179 }, { navn: "Belfast", lat: 54.597, lon: -5.93 }, { navn: "Liverpool", lat: 53.408, lon: -2.991 }, { navn: "Lerwick, Shetland", lat: 60.155, lon: -1.145 }],
    bilde: "assets/bilder/unsplash-1589489873423-d1745278a8f4.jpg",
    bildeAlt: "Kilchurn Castle ruins reflected in the calm water of Loch Awe, Scotland",
    kreditt: "Connor Mollison",
    kredittUrl: "https://unsplash.com/@connormollison?utm_source=les_verden&utm_medium=referral",
    kilde: "Unsplash",
    kildeUrl: "https://unsplash.com/?utm_source=les_verden&utm_medium=referral",
    fakta: [
      "The Union Jack combines the crosses of England, Scotland and Ireland.",
      "Orkney and Shetland in Scotland belonged to Norway until the 1460s.",
      "Scotland's national animal is the unicorn.",
      "Big Ben is the name of the bell, not the tower.",
      "Oslo has given London a Christmas tree for Trafalgar Square every year since 1947."
    ]
  },
  {
    id: "en8-ireland",
    fag: "engelsk",
    trinn: 8,
    sprak: "en",
    tittel: "Ireland – the Emerald Isle",
    kort: "Newgrange, St Patrick and the Vikings, the Great Famine, independence and peace – plus the Irish language, St Patrick's Day and the Celtic Tiger.",
    sted: { navn: "Cliffs of Moher", lat: 52.95, lon: -9.33, sjekket: true },
    ekstraSteder: [{ navn: "Dublin", lat: 53.35, lon: -6.26 }, { navn: "Belfast", lat: 54.6, lon: -5.93 }, { navn: "Newgrange", lat: 53.69, lon: -6.48 }, { navn: "Skellig Michael", lat: 51.77, lon: -10.54 }, { navn: "Galway", lat: 53.27, lon: -9.05 }],
    bilde: "assets/bilder/unsplash-1602354817989-b9664561ae84.jpg",
    bildeAlt: "Green cliffs above the Atlantic Ocean at the Cliffs of Moher in Ireland",
    kreditt: "Sean Kuriyan",
    kredittUrl: "https://unsplash.com/@sean189?utm_source=les_verden&utm_medium=referral",
    kilde: "Unsplash",
    kildeUrl: "https://unsplash.com/?utm_source=les_verden&utm_medium=referral",
    fakta: [
      "Dublin was founded by Vikings in the 800s.",
      "More than 30 million Americans say they have Irish ancestors.",
      "Newgrange is older than both Stonehenge and the pyramids of Giza.",
      "Nowhere in Ireland is more than 90 km from the sea."
    ]
  },
  {
    id: "sf8-kart-og-kartlesing",
    fag: "samfunnsfag",
    emne: "geografi",
    trinn: 8,
    tittel: "Kart og kartlesing",
    kort: "Kart og globus, lengde- og breddegrader, tidssoner og naturlige grenser – og hvorfor ingen kart er nøytrale.",
    sted: { navn: "Greenwich", lat: 51.477, lon: 0.0 },
    bilde: "assets/bilder/unsplash-1516503424803-708327384b90.jpg",
    bildeAlt: "Et gammelt kompass i nærbilde",
    kreditt: "Aaron Burden",
    kredittUrl: "https://unsplash.com/@aaronburden?utm_source=les_verden&utm_medium=referral",
    kilde: "Unsplash",
    kildeUrl: "https://unsplash.com/?utm_source=les_verden&utm_medium=referral",
    fakta: [
      "På et Mercator-kart ser Grønland nesten like stort ut som Afrika – men Afrika er omtrent 14 ganger større.",
      "Nullmeridianen går gjennom Greenwich i London.",
      "Vardø ligger lenger øst enn både St. Petersburg og Kyiv."
    ]
  },
  {
    id: "sf8-klima-og-vegetasjon",
    fag: "samfunnsfag",
    emne: "geografi",
    trinn: 8,
    tittel: "Klima- og vegetasjonssoner",
    kort: "Fra regnskog ved ekvator til tundra og is ved polene – hva bestemmer klimaet?",
    sted: { navn: "Ubud, Bali", lat: -8.51, lon: 115.26 },
    bilde: "assets/bilder/unsplash-1646928234724-ddfac30993e6.jpg",
    bildeAlt: "Tett, grønn regnskog sett ovenfra",
    kreditt: "Geio Tischler",
    kredittUrl: "https://unsplash.com/@oww?utm_source=les_verden&utm_medium=referral",
    kilde: "Unsplash",
    kildeUrl: "https://unsplash.com/?utm_source=les_verden&utm_medium=referral",
    fakta: [
      "Regnskogen dekker bare rundt 6 prosent av landjorda, men er hjem for over halvparten av alle arter.",
      "Den laveste temperaturen som er målt på en værstasjon, er −89,2 °C i Antarktis."
    ]
  },
  {
    id: "sf8-naturressurser",
    fag: "samfunnsfag",
    emne: "geografi",
    trinn: 8,
    tittel: "Naturressurser – det naturen gir oss",
    kort: "Fornybare og ikke-fornybare ressurser, vannkraft, metaller i mobilen og ressurskonflikter.",
    bilde: "assets/bilder/unsplash-1495061055503-66bcc351a9b0.jpg",
    bildeAlt: "En innsjø omgitt av fjell under en hvit himmel",
    kreditt: "Wolf Vandierendonck",
    kredittUrl: "https://unsplash.com/@wolf_?utm_source=les_verden&utm_medium=referral",
    kilde: "Unsplash",
    kildeUrl: "https://unsplash.com/?utm_source=les_verden&utm_medium=referral",
    fakta: [
      "Rundt 90 prosent av strømmen i Norge kommer fra vannkraft.",
      "En vanlig mobiltelefon inneholder mer enn 30 ulike grunnstoffer."
    ]
  },
  {
    id: "sf8-naturkrefter",
    fag: "samfunnsfag",
    emne: "geografi",
    trinn: 8,
    tittel: "Naturkrefter og naturfare",
    kort: "Platetektonikk, jordskjelv, vulkaner og tsunamier – og skred og flom i Norge.",
    sted: { navn: "Åknes", lat: 62.18, lon: 6.98 },
    ekstraSteder: [{ navn: "Gjerdrum", lat: 60.08, lon: 11.03 }, { navn: "Fukushima, Japan", lat: 37.42, lon: 141.03 }],
    bilde: "https://images.unsplash.com/photo-1619266465172-02a857c3556d?w=800&q=80&auto=format&fit=crop",
    bildeAlt: "Glødende lava renner fra vulkanen Fagradalsfjall på Island",
    kreditt: "Tetiana GRY",
    kredittUrl: "https://unsplash.com/@tetiana_gry?utm_source=les_verden&utm_medium=referral",
    kilde: "Unsplash",
    kildeUrl: "https://unsplash.com/?utm_source=les_verden&utm_medium=referral",
    fakta: [
      "Kontinentalplatene beveger seg omtrent like fort som neglene dine vokser.",
      "Skred er den største naturfaren i Norge."
    ]
  },
  {
    id: "sf8-befolkning-urbanisering",
    fag: "samfunnsfag",
    emne: "geografi",
    trinn: 8,
    tittel: "Befolkning og urbanisering",
    kort: "Demografi: fødte, døde og flyttinger, fruktbarhet, levealder, befolkningspyramider, eldrebølgen – og hvorfor stadig flere bor i byer.",
    sted: { navn: "Tokyo", lat: 35.68, lon: 139.69 },
    bilde: "assets/bilder/unsplash-1639037179118-d1a475030792.jpg",
    bildeAlt: "Et travelt gatekryss i en storby sett ovenfra",
    kreditt: "Michael Myers",
    kredittUrl: "https://unsplash.com/@myers2021?utm_source=les_verden&utm_medium=referral",
    kilde: "Unsplash",
    kildeUrl: "https://unsplash.com/?utm_source=les_verden&utm_medium=referral",
    fakta: [
      "Jordas befolkning passerte åtte milliarder i 2022.",
      "Siden 2007 har over halvparten av verdens befolkning bodd i byer.",
      "I 1840 døde ett av sju barn i Norge før de fylte ett år. I dag er det under to av tusen.",
      "Rundt 2030 blir det for første gang flere eldre enn barn og unge i Norge."
    ]
  },
  {
    id: "sf8-hva-er-et-samfunn",
    fag: "samfunnsfag",
    emne: "samfunnskunnskap",
    trinn: 8,
    tittel: "Hva er et samfunn?",
    kort: "Limet i samfunnet: normer, oppdragelse, familie, arbeid, styring, religion, kommunikasjon og tillit – og hvordan du sammenligner to samfunn.",
    bilde: "https://images.unsplash.com/photo-1789171198020-4192aacdbe5e?w=800&q=80&auto=format&fit=crop",
    bildeAlt: "Mange mennesker går på et solfylt fortau i en storby",
    kreditt: "Romell Avendaño",
    kredittUrl: "https://unsplash.com/@xavendano?utm_source=les_verden&utm_medium=referral",
    kilde: "Unsplash",
    kildeUrl: "https://unsplash.com/?utm_source=les_verden&utm_medium=referral",
    fakta: [
      "Ordet «samfunn» kommer fra norrønt og betyr «sammenkomst».",
      "I de eldste norske lovene fra 1000-tallet var det påbudt å brygge øl til jul.",
      "Hos yanomamiene i regnskogen kan opptil 400 mennesker bo under samme tak.",
      "For 150 år siden jobbet de fleste nordmenn i jordbruk og fiske. I dag jobber omtrent fire av fem med tjenester."
    ]
  },
  {
    id: "sf8-identitet-sosialisering",
    fag: "samfunnsfag",
    emne: "samfunnskunnskap",
    trinn: 8,
    tittel: "Identitet og sosialisering – hvem er jeg?",
    kort: "Hvem er jeg – og hvem har formet meg? Om identitet, sosialisering, normer og roller, kjønn, etnisitet og stereotypier – med en bro til American Born Chinese.",
    bilde: "assets/bilder/unsplash-1509029032154-54ba8b3216d4.jpg",
    bildeAlt: "En person med briller som ser ut gjennom et vindu",
    kreditt: "Laurenz Kleinheider",
    kredittUrl: "https://unsplash.com/@laurlenz?utm_source=les_verden&utm_medium=referral",
    kilde: "Unsplash",
    kildeUrl: "https://unsplash.com/?utm_source=les_verden&utm_medium=referral",
    fakta: [
      "Sosialiseringen starter den dagen vi blir født, og varer hele livet.",
      "Normer er uskrevne regler – som at man står i kø og sier takk for maten."
    ]
  },
  {
    id: "sf8-grenser-press",
    fag: "samfunnsfag",
    emne: "samfunnskunnskap",
    trinn: 8,
    tittel: "Grenser, kropp og press",
    kort: "Alle er ulike – om selvbilde, følelser, grenser, samtykke, gruppepress, sammenligning og kroppspress – og hvor du får hjelp.",
    bilde: "https://images.unsplash.com/photo-1593733925160-6f78dc0be8b6?w=800&q=80&auto=format&fit=crop",
    bildeAlt: "En person i hvit genser holder en mobiltelefon",
    kreditt: "Kelli McClintock",
    kredittUrl: "https://unsplash.com/@kelli_mcclintock?utm_source=les_verden&utm_medium=referral",
    kilde: "Unsplash",
    kildeUrl: "https://unsplash.com/?utm_source=les_verden&utm_medium=referral",
    fakta: [
      "I sosiale medier sammenligner vi vår egen hverdag med andres høydepunkter.",
      "Alarmtelefonen for barn og unge, 116 111, er gratis og åpen hele døgnet.",
      "Siden 2022 må reklame med retusjerte kropper merkes i Norge."
    ]
  },
  {
    id: "sf8-demokratiet-i-norge",
    fag: "samfunnsfag",
    emne: "samfunnskunnskap",
    trinn: 8,
    tittel: "Demokratiet i Norge – Storting, regjering og kommune",
    kort: "Hvem bestemmer hva? Storting, regjering, valg og partier – og fylket og kommunen, med Rogaland og Stavanger som eksempler.",
    sted: { navn: "Oslo (Stortinget)", lat: 59.913, lon: 10.74 },
    bilde: "assets/bilder/unsplash-1759065456198-4d404f4cb495.jpg",
    bildeAlt: "En utsmykket bygning i gul murstein med buede vinduer",
    kreditt: "paws and prints",
    kredittUrl: "https://unsplash.com/@paws_and_prints?utm_source=les_verden&utm_medium=referral",
    kilde: "Unsplash",
    kildeUrl: "https://unsplash.com/?utm_source=les_verden&utm_medium=referral",
    fakta: [
      "Stortinget har 169 representanter. 14 av dem kommer fra Rogaland.",
      "Ordet demokrati kommer fra gresk og betyr «folkestyre».",
      "Utsira og Stavanger har de samme oppgavene, selv om Stavanger har nesten 700 ganger så mange innbyggere."
    ]
  },
  {
    id: "sf8-rettsstaten",
    fag: "samfunnsfag",
    emne: "samfunnskunnskap",
    trinn: 8,
    tittel: "Rettsstaten – ingen står over loven",
    kort: "Fra Magna Carta og Montesquieu til Grunnloven og Høyesterett: likhet for loven, maktfordeling, uavhengige domstoler og dine rettigheter.",
    sted: { navn: "Oslo (Høyesteretts hus)", lat: 59.913, lon: 10.741 },
    ekstraSteder: [{ navn: "Runnymede (Magna Carta)", lat: 51.44, lon: -0.56 }],
    bilde: "assets/bilder/unsplash-1589994965851-a8f479c573a9.jpg",
    bildeAlt: "En statue av rettferdighetsgudinnen med vekt og sverd",
    kreditt: "Tingey Injury Law Firm",
    kredittUrl: "https://unsplash.com/@tingeyinjurylawfirm?utm_source=les_verden&utm_medium=referral",
    kilde: "Unsplash",
    kildeUrl: "https://unsplash.com/?utm_source=les_verden&utm_medium=referral",
    fakta: [
      "Norge har tre nivåer av domstoler: tingretten, lagmannsretten og Høyesterett.",
      "FNs barnekonvensjon er en del av norsk lov og gir barn rett til å si sin mening.",
      "Grunnloven er endret mer enn 300 ganger siden 1814. Den amerikanske grunnloven er bare endret 27 ganger.",
      "Høyesterett velger selv hvilke saker den tar – bare litt over hundre i året.",
      "Allerede i 1822 prøvde Høyesterett om en lov fra Stortinget var i strid med Grunnloven."
    ]
  },
  {
    id: "sf8-kildekritikk",
    fag: "samfunnsfag",
    emne: "samfunnskunnskap",
    trinn: 8,
    tittel: "Kildekritikk og kritisk tenkning",
    kort: "Hvem står bak, og kan du stole på det? Om kilder, TONE-modellen, falske nyheter, filterbobler, KI og deepfakes – og om hjernen vår.",
    bilde: "assets/bilder/unsplash-1786840506907-f4911c1ee3b0.jpg",
    bildeAlt: "Et forstørrelsesglass som ligger på en side med trykt tekst",
    kreditt: "Spencer Liao",
    kredittUrl: "https://unsplash.com/@spencerliao?utm_source=les_verden&utm_medium=referral",
    kilde: "Unsplash",
    kildeUrl: "https://unsplash.com/?utm_source=les_verden&utm_medium=referral",
    fakta: [
      "En propagandaplakat er en dårlig kilde til hva som skjedde, men en god kilde til hvordan makthaverne ville påvirke folk.",
      "Chatboter kan finne opp kilder som ikke finnes."
    ]
  },
  {
    id: "en8-identity-friendship",
    fag: "engelsk",
    trinn: 8,
    sprak: "en",
    tittel: "Identity and Friendship",
    kort: "From Plato and Aristotle to Erikson and Goffman: the layers of identity, growing up and belonging – and what makes a good friend.",
    bilde: "assets/bilder/unsplash-1506869640319-fe1a24fd76dc.jpg",
    bildeAlt: "Silhouettes of six friends on top of a mountain at sunset",
    kreditt: "Chang Duong",
    kredittUrl: "https://unsplash.com/@iamchang?utm_source=les_verden&utm_medium=referral",
    kilde: "Unsplash",
    kildeUrl: "https://unsplash.com/?utm_source=les_verden&utm_medium=referral",
    sted: { navn: "Athens", lat: 37.98, lon: 23.73 },
    ekstraSteder: [{ navn: "Stagira", lat: 40.53, lon: 23.75 }, { navn: "Rome", lat: 41.9, lon: 12.5 }, { navn: "Frankfurt", lat: 50.11, lon: 8.68 }, { navn: "Ann Arbor, Michigan", lat: 42.28, lon: -83.74 }],
    fakta: [
      "Your identity has many layers, and it often changes most in your teenage years.",
      "Empathy means imagining how another person feels.",
      "Aristotle described three kinds of friendship: of pleasure, of usefulness and of virtue.",
      "Most people like you more than you think after a first conversation – the «liking gap»."
    ]
  },
  {
    id: "en8-school-youth-culture",
    fag: "engelsk",
    trinn: 8,
    sprak: "en",
    tittel: "School and Youth Culture",
    kort: "Uniforms, GCSEs and public schools, high school, prom and college – plus the birth of the teenager, subcultures from mods to hip hop, and how slang works.",
    sted: { navn: "Eton", lat: 51.49, lon: -0.61 },
    ekstraSteder: [{ navn: "Rugby", lat: 52.37, lon: -1.26 }, { navn: "Harvard (Cambridge, Massachusetts)", lat: 42.37, lon: -71.12 }, { navn: "Little Rock", lat: 34.75, lon: -92.29 }, { navn: "The Bronx, New York", lat: 40.84, lon: -73.87 }, { navn: "Brighton", lat: 50.82, lon: -0.14 }],
    bilde: "assets/bilder/unsplash-1580188911874-f95af62924ee.jpg",
    bildeAlt: "A blue metal school locker with a padlock",
    kreditt: "Joshua Hoehne",
    kredittUrl: "https://unsplash.com/@joshua_hoehne?utm_source=les_verden&utm_medium=referral",
    kilde: "Unsplash",
    kildeUrl: "https://unsplash.com/?utm_source=les_verden&utm_medium=referral",
    fakta: [
      "In England, children start school the year they turn five.",
      "Eton College was founded in 1440.",
      "In Britain, a «public school» is a famous private school.",
      "The sport of rugby got its name from Rugby School.",
      "Hip hop was born at block parties in the Bronx, New York, around 1973."
    ]
  },
  {
    id: "en8-sports",
    fag: "engelsk",
    trinn: 8,
    sprak: "en",
    tittel: "Sports in the English-Speaking World",
    kort: "Where modern sport began, Sunday league football, cricket and rugby around the world, college sports in the USA, and big events from Wimbledon to the Super Bowl.",
    sted: { navn: "Wembley, London", lat: 51.556, lon: -0.279 },
    ekstraSteder: [{ navn: "Wimbledon", lat: 51.434, lon: -0.214 }, { navn: "Hackney Marshes", lat: 51.556, lon: -0.026 }, { navn: "St Andrews", lat: 56.34, lon: -2.8 }, { navn: "Springfield, Massachusetts", lat: 42.1, lon: -72.59 }, { navn: "New York", lat: 40.71, lon: -74.0 }, { navn: "Melbourne", lat: -37.81, lon: 144.96 }, { navn: "Mumbai", lat: 19.08, lon: 72.88 }],
    bilde: "assets/bilder/unsplash-1629217855633-79a6925d6c47.jpg",
    bildeAlt: "Fans watching a football match in a huge stadium",
    kreditt: "Krzysztof Dubiel",
    kredittUrl: "https://unsplash.com/@kris1902?utm_source=les_verden&utm_medium=referral",
    kilde: "Unsplash",
    kildeUrl: "https://unsplash.com/?utm_source=les_verden&utm_medium=referral",
    fakta: [
      "The first official rules of football were written in London in 1863.",
      "Basketball was invented by a teacher in 1891 who needed an indoor game for winter.",
      "Wimbledon is the oldest tennis tournament in the world (1877).",
      "The America's Cup (1851) is the oldest international sporting trophy."
    ]
  },
  {
    id: "en8-food-travel",
    fag: "engelsk",
    trinn: 8,
    sprak: "en",
    tittel: "Food and Travel",
    kort: "Fish and chips, poutine, pavlova and bunny chow – a food trip around the English-speaking world, plus the English you need to order a meal and plan a journey.",
    bilde: "assets/bilder/unsplash-1579208030886-b937da0925dc.jpg",
    bildeAlt: "Fish and chips with calamari in a paper tray",
    kreditt: "Meelan Bawjee",
    kredittUrl: "https://unsplash.com/@milodude?utm_source=les_verden&utm_medium=referral",
    kilde: "Unsplash",
    kildeUrl: "https://unsplash.com/?utm_source=les_verden&utm_medium=referral",
    sted: { navn: "London", lat: 51.507, lon: -0.128 },
    ekstraSteder: [{ navn: "New York", lat: 40.713, lon: -74.006 }, { navn: "Montréal", lat: 45.502, lon: -73.567 }, { navn: "Sydney", lat: -33.869, lon: 151.209 }, { navn: "Wellington", lat: -41.286, lon: 174.776 }, { navn: "Durban", lat: -29.858, lon: 31.022 }],
    fakta: [
      "Britons drink around 100 million cups of tea every day.",
      "Fish and chips was not rationed during the Second World War.",
      "The Hawaiian pizza, with pineapple, was invented in Canada.",
      "Canada is the world's largest producer of maple syrup."
    ]
  },
  {
    id: "en8-english-around-the-world",
    fag: "engelsk",
    trinn: 8,
    sprak: "en",
    tittel: "The History of English: From Old English to a World Language",
    kort: "From Anglo-Saxons and Vikings to Chaucer, Shakespeare and dictionaries – how a small Germanic language changed again and again and became a world language.",
    sted: { navn: "Hastings", lat: 50.91, lon: 0.49 },
    ekstraSteder: [{ navn: "Lindisfarne", lat: 55.68, lon: -1.80 }, { navn: "Westminster (Caxton)", lat: 51.4995, lon: -0.1248 }, { navn: "Stratford-upon-Avon", lat: 52.19, lon: -1.71 }],
    bilde: "assets/bilder/unsplash-1524661135-423995f22d0b.jpg",
    bildeAlt: "A world map with coloured pins marking locations",
    kreditt: "Andrew Stutesman",
    kredittUrl: "https://unsplash.com/@drwmrk?utm_source=les_verden&utm_medium=referral",
    kilde: "Unsplash",
    kildeUrl: "https://unsplash.com/?utm_source=les_verden&utm_medium=referral",
    fakta: [
      "The English words sky, egg, knife and they all come from the Vikings.",
      "Most conversations in English today are between people who are not native speakers.",
      "Before the Great Vowel Shift, «house» was pronounced almost like Norwegian «hus».",
      "The animals are English (cow, pig), but the meat is French (beef, pork)."
    ]
  },
  {
    id: "en8-norwegian-and-english",
    fag: "engelsk",
    trinn: 8,
    sprak: "en",
    tittel: "Norwegian and English",
    kort: "Cognates and old gods in the days of the week, Viking words and place names in England and Shetland, anglicisms in Norwegian – and the most common mistakes Norwegians make in English.",
    sted: { navn: "York (Jórvík)", lat: 53.96, lon: -1.08 },
    ekstraSteder: [{ navn: "Whitby", lat: 54.49, lon: -0.61 }, { navn: "Grimsby", lat: 53.57, lon: -0.08 }, { navn: "Lindisfarne", lat: 55.67, lon: -1.8 }, { navn: "Lerwick (Shetland)", lat: 60.15, lon: -1.15 }, { navn: "Kirkwall (Orkney)", lat: 58.98, lon: -2.96 }, { navn: "Dublin", lat: 53.35, lon: -6.26 }],
    bilde: "https://images.unsplash.com/photo-1451226428352-cf66bf8a0317?w=1200&q=80&auto=format&fit=crop",
    bildeAlt: "A close-up of a page in a dictionary",
    kreditt: "Romain Vignes",
    kredittUrl: "https://unsplash.com/@rvignes?utm_source=les_verden&utm_medium=referral",
    kilde: "Unsplash",
    kildeUrl: "https://unsplash.com/?utm_source=les_verden&utm_medium=referral",
    fakta: [
      "The English words they, them and their come from Old Norse.",
      "«Window» comes from the Old Norse vindauga – the «wind eye».",
      "More than 600 places in England have names ending in -by, from Old Norse «býr» (farm, village).",
      "Thursday is Thor's day, and Wednesday is Odin's day.",
      "Shetland and Orkney belonged to Norway until 1468–69."
    ]
  },
  {
    id: "en8-wonder",
    fag: "engelsk",
    trinn: 8,
    sprak: "en",
    tittel: "Reading Wonder by R. J. Palacio",
    kort: "A boy with a facial difference starts school for the first time – a novel about kindness and courage.",
    sted: { navn: "New York", lat: 40.81, lon: -73.95 },
    bilde: "assets/bilder/unsplash-1515705576963-95cad62945b6.jpg",
    bildeAlt: "The Milky Way over dark mountains",
    kreditt: "Dns Dgn",
    kredittUrl: "https://unsplash.com/@dnsdgn?utm_source=les_verden&utm_medium=referral",
    kilde: "Unsplash",
    kildeUrl: "https://unsplash.com/?utm_source=les_verden&utm_medium=referral",
    fakta: [
      "Wonder is told by six different narrators.",
      "The book was made into a film in 2017."
    ]
  }
];
