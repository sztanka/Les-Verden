/* Finn beviset – ferdige oppgaver.
   Teksten er skrevet av Les verden. Hvert avsnitt er en liste med setninger.
   Setningene nummereres fortløpende gjennom hele teksten (0, 1, 2 …).
   Påstander: p = påstanden, s = "ja" (stemmer) | "nei" (stemmer ikke) | "ikke" (står ikke i teksten),
   b = nummeret på setningen(e) som er beviset, f = forklaring som vises etter svaret. */
window.LV = window.LV || {};
window.LV.bevis = [
  {
    id: "unionen-1905", sp: "nb", trinn: 8, tema: "sf8-unionen-1905", ikon: "🇳🇴",
    tittel: "Unionen med Sverige blir oppløst",
    ingress: "Hvorfor ble Norge et selvstendig land i 1905 – og hvem fikk være med på å bestemme?",
    tekst: [
      ["Fra 1814 var Norge i union med Sverige.", "De to landene hadde felles konge, men Norge hadde sin egen grunnlov, sitt eget storting og sin egen regjering.", "Utenrikspolitikken ble likevel styrt fra Stockholm."],
      ["Rundt 1900 ble det strid om konsulatvesenet, altså kontorene som hjalp norske skip og kjøpmenn i utlandet.", "Norge hadde en av verdens største handelsflåter og ville ha egne konsuler.", "Da kongen nektet å godkjenne en norsk lov om dette, gikk regjeringen av, og ingen ville ta over.", "Den 7. juni 1905 vedtok Stortinget at kongen hadde sluttet å virke som norsk konge, og at unionen derfor var oppløst."],
      ["Sverige krevde at folket skulle bli spurt.", "I folkeavstemningen i august stemte over 368 000 for oppløsning, og bare 184 stemte mot.", "Kvinner hadde ikke stemmerett, men de samlet inn nesten 250 000 underskrifter for oppløsning.", "Det var stor spenning, og begge land hadde soldater ved grensen.", "Etter forhandlinger i Karlstad ble landene enige om en fredelig løsning i september."],
      ["I november stemte folket over om Norge skulle være kongerike eller republikk.", "Et stort flertall valgte kongedømmet, og den danske prinsen Carl ble konge med navnet Haakon 7."]
    ],
    pastander: [
      { p: "Norge hadde sin egen grunnlov mens landet var i union med Sverige.", s: "ja", b: [1], f: "Setning 2 sier at Norge hadde sin egen grunnlov, sitt eget storting og sin egen regjering." },
      { p: "Striden før 1905 handlet om hvem som skulle lede det norske forsvaret.", s: "nei", b: [3, 4], f: "Striden handlet om konsulatvesenet – kontorene som hjalp norske skip og kjøpmenn i utlandet." },
      { p: "Kvinnene fikk stemme i folkeavstemningen i august 1905.", s: "nei", b: [9], f: "Kvinner hadde ikke stemmerett. De samlet i stedet inn underskrifter." },
      { p: "Det ble krig mellom Norge og Sverige i 1905.", s: "nei", b: [11], f: "Det var spenning og soldater ved grensen, men landene ble enige om en fredelig løsning." },
      { p: "Mange svensker var lettet da unionen ble oppløst.", s: "ikke", b: [], f: "Teksten sier ingenting om hva svenskene følte. Kanskje det stemmer – men det kan du ikke vite ut fra denne teksten." },
      { p: "Folket fikk bestemme om Norge skulle ha en konge.", s: "ja", b: [12, 13], f: "I november var det en folkeavstemning om kongerike eller republikk." }
    ]
  },
  {
    id: "russland-1917", sp: "nb", trinn: 9, tema: "sf9-russiske-revolusjonen", ikon: "🚩",
    tittel: "To revolusjoner i Russland",
    ingress: "I 1917 falt tsaren, og senere samme år tok bolsjevikene makten. Hva skjedde – og i hvilken rekkefølge?",
    tekst: [
      ["Russland var et keiserrike styrt av en tsar med nesten ubegrenset makt.", "De fleste russere var fattige bønder, og i byene arbeidet mange under harde forhold i fabrikkene.", "Første verdenskrig gjorde situasjonen verre: Millioner av soldater døde eller ble såret, og det var mangel på mat."],
      ["I februar 1917 brøt det ut streiker og demonstrasjoner i hovedstaden Petrograd.", "Soldatene nektet å skyte på demonstrantene, og tsar Nikolaj 2. måtte gå av.", "En provisorisk regjering tok over, men den valgte å fortsette krigen."],
      ["Bolsjevikene, ledet av Lenin, lovet «fred, jord og brød».", "I oktober 1917 tok de makten i Petrograd nesten uten kamp.", "Året etter inngikk de fred med Tyskland og ga fra seg store områder."],
      ["Fra 1918 til 1922 var det borgerkrig mellom de røde og de hvite.", "De røde vant, og i 1922 ble Sovjetunionen opprettet.", "Landet fikk et ettpartistyre der kritikere ble forfulgt."]
    ],
    pastander: [
      { p: "Mange i Russland manglet mat under første verdenskrig.", s: "ja", b: [2], f: "Setning 3 sier at det var mangel på mat." },
      { p: "Tsaren ble avsatt av bolsjevikene i oktober 1917.", s: "nei", b: [4], f: "Tsaren måtte gå av allerede i februar, etter streiker og demonstrasjoner. Bolsjevikene tok makten først i oktober." },
      { p: "Den provisoriske regjeringen trakk Russland ut av krigen.", s: "nei", b: [5, 8], f: "Den provisoriske regjeringen valgte å fortsette krigen. Det var bolsjevikene som inngikk fred med Tyskland." },
      { p: "De fleste bøndene støttet bolsjevikene.", s: "ikke", b: [], f: "Teksten sier hva bolsjevikene lovet, men ikke hvem som støttet dem." },
      { p: "Sovjetunionen ble opprettet etter borgerkrigen.", s: "ja", b: [10], f: "De røde vant borgerkrigen, og i 1922 ble Sovjetunionen opprettet." },
      { p: "I det nye landet var det lov å kritisere styret.", s: "nei", b: [11], f: "Det ble et ettpartistyre der kritikere ble forfulgt." }
    ]
  },
  {
    id: "klima", sp: "nb", trinn: 10, tema: "sf10-klimaendringer", ikon: "🌡️",
    tittel: "Et varmere klima",
    ingress: "Hva er drivhuseffekten, hva vet forskerne – og hva har landene i verden blitt enige om?",
    tekst: [
      ["Drivhuseffekten er naturlig og gjør at jorda er varm nok til å leve på.", "Gasser som karbondioksid (CO₂) i atmosfæren holder på en del av varmen fra sola.", "Når vi brenner kull, olje og gass, slipper vi ut mer CO₂, og effekten blir sterkere."],
      ["Siden slutten av 1800-tallet har gjennomsnittstemperaturen på jorda steget med over én grad.", "Isbreer smelter, havet stiger, og ekstremvær som hetebølger og styrtregn blir vanligere mange steder.", "Forskerne i FNs klimapanel mener det er hevet over tvil at menneskene har varmet opp kloden."],
      ["I Parisavtalen fra 2015 ble nesten alle verdens land enige om å holde oppvarmingen godt under to grader.", "Hvert land bestemmer selv hvor mye det skal kutte.", "Norge produserer mye olje og gass, men det meste av utslippene fra dette skjer når brenselet brukes i andre land."]
    ],
    pastander: [
      { p: "Uten drivhuseffekten ville jorda vært kaldere.", s: "ja", b: [0, 1], f: "Drivhuseffekten gjør at jorda er varm nok til å leve på – gassene holder på varmen." },
      { p: "Klimapanelet er usikre på om menneskene påvirker klimaet.", s: "nei", b: [5], f: "Klimapanelet mener det er hevet over tvil." },
      { p: "I Parisavtalen fikk alle land det samme kuttmålet.", s: "nei", b: [7], f: "Hvert land bestemmer selv hvor mye det skal kutte." },
      { p: "Norge har de høyeste utslippene per innbygger i Europa.", s: "ikke", b: [], f: "Teksten sier noe om norsk olje og gass, men ingenting om utslipp per innbygger sammenlignet med andre land." },
      { p: "Havnivået stiger.", s: "ja", b: [4], f: "Setning 5 sier at havet stiger." }
    ]
  },
  {
    id: "trail-of-tears", sp: "en", trinn: 9, tema: "en9-native-americans", ikon: "🪶",
    tittel: "The Trail of Tears",
    ingress: "Why were the Cherokee forced to leave their homeland – and what happened on the way?",
    tekst: [
      ["In the early 1800s, the Cherokee Nation lived in the southeastern United States, mainly in what is now Georgia, Tennessee and North Carolina.", "Many Cherokee were farmers, and they had their own written language, schools and a newspaper.", "When gold was found on Cherokee land in Georgia in 1829, white settlers wanted the land even more."],
      ["In 1830, Congress passed the Indian Removal Act, which President Andrew Jackson strongly supported.", "The law allowed the government to move Native nations west of the Mississippi River.", "The Cherokee took their case to the Supreme Court, and in 1832 the court ruled that Georgia had no right to control Cherokee land.", "However, the government did not protect the Cherokee, and the pressure continued."],
      ["In 1838, soldiers forced about 16,000 Cherokee to leave their homes.", "They had to walk more than 1,500 kilometres to Indian Territory, in today's Oklahoma, often in winter.", "Around 4,000 people died from disease, cold and hunger on the way.", "The Cherokee call the journey \"the trail where they cried\", and in English it is known as the Trail of Tears."]
    ],
    pastander: [
      { p: "The Cherokee had their own system of writing.", s: "ja", b: [1], f: "Sentence 2 says they had their own written language." },
      { p: "The Supreme Court decided in favour of Georgia.", s: "nei", b: [5], f: "The court ruled that Georgia had no right to control Cherokee land." },
      { p: "President Jackson was against the Indian Removal Act.", s: "nei", b: [3], f: "Jackson strongly supported the law." },
      { p: "Gold made the land more attractive to settlers.", s: "ja", b: [2], f: "After gold was found, settlers wanted the land even more." },
      { p: "Most Cherokee settled in towns when they arrived in Oklahoma.", s: "ikke", b: [], f: "The text does not say where people settled after the journey." },
      { p: "Everyone who started the journey survived it.", s: "nei", b: [9], f: "Around 4,000 people died on the way." }
    ]
  },
  {
    id: "bus-boycott", sp: "en", trinn: 10, tema: "en10-civil-rights", ikon: "🚌",
    tittel: "Rosa Parks and the Bus Boycott",
    ingress: "One arrest in Alabama started a protest that lasted more than a year. Read closely – some popular stories get it wrong.",
    tekst: [
      ["In the 1950s, many states in the American South had segregation laws.", "In Montgomery, Alabama, Black passengers had to sit at the back of the bus and give up their seats to white passengers if the bus was full.", "On 1 December 1955, Rosa Parks refused to give up her seat and was arrested."],
      ["Parks was not just a tired passenger, as some stories claim.", "She was an experienced activist who worked as secretary for the local branch of the NAACP, a civil rights organisation.", "After her arrest, Black leaders organised a boycott of the city buses.", "A young pastor, Martin Luther King Jr., was chosen to lead it."],
      ["For 381 days, most Black residents walked, shared cars or used taxis instead of taking the bus.", "The bus company lost a lot of money.", "In 1956, the US Supreme Court ruled that segregation on buses was unconstitutional, and the boycott ended."]
    ],
    pastander: [
      { p: "Rosa Parks had worked for civil rights before 1955.", s: "ja", b: [4], f: "She was an experienced activist and secretary of the local NAACP branch." },
      { p: "Rosa Parks was arrested because she refused to get off the bus.", s: "nei", b: [2], f: "Read carefully: she refused to give up her seat – not to leave the bus." },
      { p: "The boycott lasted less than six months.", s: "nei", b: [7], f: "It lasted 381 days – more than a year." },
      { p: "Many white people in Montgomery supported the boycott.", s: "ikke", b: [], f: "The text does not say anything about what white residents thought." },
      { p: "Martin Luther King Jr. was an older, well-known leader when the boycott started.", s: "nei", b: [6], f: "The text calls him a young pastor." },
      { p: "A court decision ended the boycott.", s: "ja", b: [9], f: "The Supreme Court ruled that segregation on buses was unconstitutional, and the boycott ended." }
    ]
  },
  {
    id: "first-australians", sp: "en", trinn: 9, tema: "en9-australia", ikon: "🦘",
    tittel: "Australia's First Peoples",
    ingress: "Aboriginal and Torres Strait Islander peoples have the oldest living cultures in the world. What happened when the British arrived?",
    tekst: [
      ["Aboriginal and Torres Strait Islander peoples have lived in Australia for at least 65,000 years.", "Before Europeans arrived, there were hundreds of different groups with their own languages and laws.", "In 1788, the First Fleet arrived from Britain and set up a prison colony in Sydney."],
      ["The British claimed the land as if nobody owned it.", "As settlers spread, many Aboriginal people lost their land, and many died from violence and new diseases.", "From around 1910 to the 1970s, thousands of Aboriginal children were taken from their families by the authorities.", "These children are known as the Stolen Generations."],
      ["In 1967, Australians voted in a referendum to count Aboriginal people in the national census.", "In 2008, Prime Minister Kevin Rudd made a formal apology to the Stolen Generations in Parliament.", "Today, many Australians begin events with an Acknowledgement of Country to respect the traditional owners of the land."]
    ],
    pastander: [
      { p: "All Aboriginal peoples spoke the same language.", s: "nei", b: [1], f: "There were hundreds of groups with their own languages." },
      { p: "The first British settlement was a prison colony.", s: "ja", b: [2], f: "The First Fleet set up a prison colony in Sydney." },
      { p: "The children of the Stolen Generations were taken by the authorities.", s: "ja", b: [5], f: "Sentence 6 says the children were taken by the authorities." },
      { p: "The apology in 2008 was made by the Queen.", s: "nei", b: [8], f: "It was made by Prime Minister Kevin Rudd." },
      { p: "Most Aboriginal people today live in big cities.", s: "ikke", b: [], f: "The text does not say where Aboriginal people live today." }
    ]
  }
];
