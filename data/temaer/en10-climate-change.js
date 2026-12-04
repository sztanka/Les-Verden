/* Tema: Climate Change (engelsk, 10. trinn)
   Formatering: se forklaringen øverst i sf8-industrielle-revolusjonen.js
   Laget desember 2026 som et mellomstort engelsktema i fire deler med tekst på tre nivåer.
   Søstertema i samfunnsfag: sf10-klimaendringer (mer om Norge, utslippstall og oljedilemmaet).
   Her er vekten på den engelskspråklige verden, øystatene i Stillehavet, ungdomsengasjement og
   argumenterende språk.
   Faktagrunnlag: Store norske leksikon (drivhuseffekten, global oppvarming, CO₂-utslipp, klimakrisen,
   klimaavtrykk, nullutslipp) og WMO (State of the Global Climate 2025). Bare brukt som faktagrunnlag –
   all tekst er skrevet med egne ord. Tall endrer seg – se «kontroller». */

window.LV = window.LV || {};
window.LV.tema = {
  id: "en10-climate-change",
  fag: "engelsk",
  trinn: 10,
  sprak: "en",
  tittel: "Climate Change – Our Warming World",

  ingress: "Our planet is getting warmer, and humans are the main cause. Ice is melting, seas are rising and extreme weather is becoming more common. For some countries, like the low island nations of the Pacific, climate change is a question of survival. At the same time, young people all over the world are demanding action, and clean energy is growing faster than ever. In this topic, you will learn the key facts and vocabulary about climate change in English, meet people whose lives are affected by it, and practise arguing your own point of view.",

  maal: [
    "explain the greenhouse effect and the causes of global warming in English, using precise vocabulary",
    "describe the consequences of climate change for people and nature in different parts of the world",
    "explain what the Paris Agreement is and give examples of solutions to climate change",
    "discuss the role of young people in the climate movement",
    "write and present argumentative texts about climate issues, using facts and persuasive language"
  ],

  startsporsmal: "What words come to mind when you hear «climate change»? Write down five English words, then compare with a partner. Are your words mostly positive, negative or neutral?",

  avsnitt: [
    // =========================================================
    // PART 1: UNDERSTANDING CLIMATE CHANGE
    // =========================================================
    {
      del: "Understanding climate change",
      tittel: "Weather and climate",
      lett: [
        "**Weather** is what happens in the air **today**: rain, sun, wind or snow.",
        "**Climate** is the **average** weather in a place over a long time, usually **30 years**.",
        "One cold winter does not mean that the Earth is not getting warmer.",
        "The climate has always changed. But today it is changing much **faster** – because of **humans**."
      ],
      tekst: [
        "People often mix up **weather** and [[climate]]. Weather is what is happening in the atmosphere right now or in the next few days – a sunny afternoon, a storm or a snowy morning. Climate is the typical weather in a place over a long period, usually thirty years or more. As a saying goes: Climate is what you expect, weather is what you get.",
        "That is why one cold winter does not prove that the planet is not warming, and one hot summer does not prove that it is. To see if the climate is changing, scientists look at long-term trends.",
        "The Earth's climate has always changed. During the last ice age, about 20,000 years ago, thick ice covered all of Norway and much of North America. But those natural changes took thousands of years. The changes we see today are happening in a few generations, and scientists agree that human activity is the main cause."
      ],
      utfordring: [
        "The terms **global warming** and **climate change** are often used as if they meant the same thing. Global warming is the rise in the average temperature of the Earth. Climate change is the wider set of changes that follow, such as changes in rainfall, ice, sea level and extreme weather. Why do you think many scientists prefer the term climate change?",
        "Some people use a cold day to argue that global warming is not happening. Explain in English, in three or four sentences, what is wrong with this argument."
      ]
    },
    {
      del: "Understanding climate change",
      tittel: "The greenhouse effect",
      lett: [
        "The Earth is surrounded by the **atmosphere**, a layer of gases.",
        "Some gases, like **carbon dioxide (CO₂)**, **methane** and **water vapour**, keep **heat** in. They are called **greenhouse gases**.",
        "Without them, the Earth would be about **−18 °C**. Today it is about **15 °C**.",
        "When we burn **coal, oil and gas**, we add more CO₂. Then the Earth gets **warmer**."
      ],
      tekst: [
        "The Sun heats the Earth, and the Earth sends some of this heat back towards space. Certain gases in the atmosphere – such as water vapour, carbon dioxide (CO₂), methane and nitrous oxide – let sunlight in but trap some of the heat on its way out, a bit like the glass in a greenhouse. This natural [[greenhouse effect]] is essential for life. Without it, the average temperature on Earth would be around −18 °C instead of about 15 °C.",
        "The problem is that humans have added huge amounts of [[greenhouse gases|greenhouse gas]] to the atmosphere. Since the Industrial Revolution, we have burned [[fossil fuels|fossil fuel]] – coal, oil and natural gas – in factories, power stations, cars and planes. We have also cut down forests, which absorb CO₂. More greenhouse gases mean that more heat is trapped, and the planet gets warmer. This is called [[global warming]].",
        "The greenhouse effect is not a new idea. The French scientist Joseph Fourier described it in 1824, and in 1896 the Swedish chemist Svante Arrhenius calculated that more CO₂ in the air would make the Earth warmer."
      ],
      utfordring: [
        "Explain the greenhouse effect to a younger student in English, using a simple comparison – for example a car parked in the sun or a warm blanket. What does your comparison explain well, and what does it leave out?",
        "Our neighbour planet Venus has an atmosphere of about 96 per cent CO₂, and its surface temperature is about 450 °C. What can Venus teach us about the greenhouse effect?"
      ],
      stoppOgTenk: "Why is the greenhouse effect both necessary for life and a problem?"
    },
    {
      del: "Understanding climate change",
      tittel: "Carbon and the Keeling Curve",
      lett: [
        "Since **1958**, scientists have measured the CO₂ in the air on a mountain in **Hawaii**.",
        "The graph is called the **Keeling Curve**. It goes up **every year**.",
        "There is now more CO₂ in the air than at any time in the last **800,000 years**.",
        "Nature can only take up about **half** of the CO₂ we release."
      ],
      tekst: [
        "In 1958, the American scientist **Charles David Keeling** began measuring the amount of CO₂ in the air at an observatory on Mauna Loa, a volcano in Hawaii far away from cities and factories. His measurements have continued ever since. The graph, known as the [[Keeling Curve]], shows a steady rise every single year.",
        "The curve also zigzags up and down within each year. This is because most of the world's land and forests are in the Northern Hemisphere. In spring and summer, the plants take in CO₂ as they grow, and the level falls a little. In autumn and winter, leaves fall and rot, and the level rises again. You could say that the graph shows the planet breathing.",
        "Today, the amount of CO₂ in the atmosphere is higher than at any time in at least 800,000 years, according to the World Meteorological Organization (WMO). Forests, soil and oceans absorb about half of the CO₂ that humans release. The rest builds up in the atmosphere, where it can stay for hundreds of years."
      ],
      utfordring: [
        "Describe the Keeling Curve in English as if you were presenting it to the class. Use phrases like «The graph shows …», «Since 1958, the level has …», «Every year, the curve …» and «This means that …».",
        "The ocean absorbs a lot of CO₂, but this makes the water more acidic. Find out how **ocean acidification** affects coral reefs and shellfish."
      ]
    },

    // =========================================================
    // PART 2: THE EVIDENCE
    // =========================================================
    {
      del: "The evidence",
      tittel: "A warming world",
      lett: [
        "The Earth is now about **1.4 °C** warmer than before the Industrial Revolution.",
        "**2024** was the **hottest year** ever measured.",
        "The **eleven hottest years** ever measured are **2015 to 2025**.",
        "Sea levels have risen by more than **20 centimetres** since 1880."
      ],
      tekst: [
        "According to the World Meteorological Organization (WMO), the average global temperature in 2025 was about 1.44 °C higher than in the period 1850–1900, before industrialisation really took off. 2024 was the hottest year on record and the first full calendar year more than 1.5 °C above that level. The eleven years from 2015 to 2025 are the eleven warmest ever measured.",
        "A rise of 1.4 degrees may not sound like much, but it is an average for the whole planet over the whole year. During the last ice age, the Earth was only about five or six degrees colder than before industrialisation. The warming is also uneven: It is greatest over land and in the Arctic, which is warming several times faster than the global average.",
        "Sea levels rose by about 21–24 centimetres between 1880 and 2023, and the rise is speeding up. This happens because ice on land is melting and because water expands when it gets warmer. The oceans also store most of the extra heat, and ocean heat has set new records in recent years."
      ],
      utfordring: [
        "The **warming stripes**, created by the British climate scientist Ed Hawkins, show each year since 1850 as a coloured stripe, from blue (cooler) to red (warmer). Why do you think such a simple image has become so famous? What does it show well, and what does it not show?",
        "Practise reading numbers in English: Say these out loud – 1.44 °C, 21–24 cm, 800,000 years, 2015–2025. How do we say decimals and large numbers differently in English and Norwegian?"
      ],
      stoppOgTenk: "Why do you think the Arctic is warming faster than the rest of the world?"
    },
    {
      del: "The evidence",
      tittel: "How do scientists know?",
      lett: [
        "The **IPCC** is the UN's climate panel. It reads all the research about climate from scientists around the world.",
        "The IPCC says it is **unequivocal** – completely clear – that humans have warmed the planet.",
        "The IPCC won the **Nobel Peace Prize** in **2007**.",
        "Scientists use **thermometers**, **satellites**, **ice cores** and **computer models**.",
        "There is a lot of **misinformation** about climate online. Always check your sources."
      ],
      tekst: [
        "The **Intergovernmental Panel on Climate Change (IPCC)** was set up by the UN in 1988. It does not do its own research. Instead, hundreds of scientists from all over the world review what has been published about climate and write large reports. The panel has 195 member countries and three working groups: one on the climate system, one on impacts and adaptation, and one on ways to cut emissions. The governments must approve a short summary of each report line by line, but the scientists write the content. In 2007, the IPCC shared the Nobel Peace Prize with the former US Vice President Al Gore. Its latest main report (2021–2023) states that it is unequivocal – beyond any doubt – that human influence has warmed the atmosphere, ocean and land.",
        "Scientists use many kinds of [[evidence]]: temperature records from weather stations, ships and satellites; **ice cores** from Greenland and Antarctica that contain tiny bubbles of air hundreds of thousands of years old; measurements of glaciers and sea level; and climate models that calculate how the climate will change. When many independent types of evidence point in the same direction, scientists become more certain.",
        "Even so, there is a lot of [[misinformation]] about climate change, especially on social media. Some people deny that the climate is changing or that humans are responsible; others exaggerate to cause panic. To find out what is true, ask: Who is behind this claim? Do they have expert knowledge – or something to gain? What do scientific organisations like the IPCC, NASA or the Norwegian Meteorological Institute say?"
      ],
      utfordring: [
        "Scientists often disagree about details – for example, how fast the ice in Antarctica will melt. Why does this kind of disagreement not mean that they disagree about the main conclusion?",
        "Find a claim about climate on social media or in a comment section. Check it against at least two reliable sources. Write a short fact-check in English: What is the claim? What do the sources say? Is it true, partly true or false?"
      ]
    },

    // =========================================================
    // PART 3: IMPACTS
    // =========================================================
    {
      del: "Impacts",
      tittel: "Rising seas: islands at risk",
      lett: [
        "Some countries in the **Pacific Ocean**, like **Kiribati** and **Tuvalu**, are very **low**. Most of the land is only a few metres above the sea.",
        "When the sea rises, **floods** and **salt water** destroy homes, fields and drinking water.",
        "Some people may have to **move** to other countries.",
        "These countries have released very little CO₂, but they are hit **hardest**."
      ],
      tekst: [
        "For the low-lying island nations of the Pacific, climate change is a question of survival. **Kiribati** and **Tuvalu** are made up of small coral islands and atolls, and most of the land is only a few metres above the sea. A sign on the main island of Kiribati once told visitors that the highest point on South Tarawa was just three metres.",
        "As the sea rises, storms and high tides flood homes and roads more often. Salt water seeps into the ground and spoils the freshwater wells and the soil where people grow food. Some families have already moved from the outer islands to the crowded capital, and many young people think about moving abroad. In 2023, Australia and Tuvalu signed a treaty that gives a limited number of Tuvaluans the right to move to Australia each year – one of the first agreements of its kind.",
        "This raises a question of [[climate justice]]. The Pacific islands have released only a tiny share of the world's greenhouse gases, yet they are among the first places to suffer. Leaders from the islands have become some of the strongest voices at international climate summits."
      ],
      utfordring: [
        "In 2021, Tuvalu's foreign minister gave a speech to the UN climate summit while standing knee-deep in seawater. Why do you think he chose to do this? Discuss how images can be used as arguments.",
        "If a country disappears under the sea, is it still a country? Discuss what might happen to its citizenship, its seat in the UN and its fishing waters."
      ],
      stoppOgTenk: "How would you feel if your home country was at risk of disappearing?"
    },
    {
      del: "Impacts",
      tittel: "Extreme weather and a changing planet",
      lett: [
        "Climate change brings more **extreme weather**: **heatwaves**, **droughts**, **wildfires**, **storms** and **heavy rain**.",
        "**Glaciers** and **sea ice** are melting. White ice reflects sunlight; dark water absorbs heat.",
        "The ocean takes up CO₂ and becomes more **acidic**. This harms **plankton**, **shellfish** and **corals**.",
        "Some **animals and plants** cannot adapt fast enough.",
        "Poor people and poor countries often suffer most."
      ],
      tekst: [
        "Warmer air can hold more water vapour. This means that some places get heavier rain and floods, while others get longer and more severe [[droughts|drought]]. Heatwaves are becoming hotter and more frequent, and dry, hot conditions make [[wildfires|wildfire]] more likely – as seen in Australia, California and Canada in recent years. In 2023, the storm «Hans» caused serious floods in eastern Norway.",
        "[[Sea ice]] is frozen seawater, found mainly around the North and South Poles. Because seawater is salty, it only freezes at about −2 °C. In the Arctic, the summer sea ice has shrunk dramatically since satellite measurements began in 1979. This matters for the whole planet: white ice reflects sunlight back into space, while dark open water absorbs the heat, so melting ice leads to even more warming. Glaciers around the world – including in Norway – are also retreating.",
        "The oceans absorb a large part of the CO₂ we release. This slows down global warming, but it makes seawater slightly more acidic – a process called [[ocean acidification]]. Animals that build shells and skeletons from chalk, such as tiny plankton, shellfish and corals, find it harder to grow. Plankton is the base of the ocean food chain, so fish, whales and people may all be affected. Warmer and more acidic water also damages coral reefs, such as the Great Barrier Reef in Australia. Many species are moving towards the poles or up mountains to find cooler conditions, and some may not be able to adapt in time.",
        "Extreme weather hits people unequally. Those with the least money often live in the most exposed places and have the fewest resources to protect themselves or rebuild afterwards. Climate change is therefore also a question of fairness, both between countries and between generations."
      ],
      utfordring: [
        "Climate change is sometimes called a «threat multiplier». It can make existing problems, such as poverty, hunger, disease and conflict, even worse. Explain this term with an example.",
        "Choose one extreme weather event from the last few years in an English-speaking country. Write a short news report in English: What happened? Who was affected? What role may climate change have played?"
      ]
    },

    // =========================================================
    // PART 4: TAKING ACTION
    // =========================================================
    {
      del: "Taking action",
      tittel: "The Paris Agreement",
      lett: [
        "No country can solve climate change **alone**.",
        "In the **Paris Agreement** from **2015**, almost all countries agreed to keep warming **well below 2 °C**, and if possible **below 1.5 °C**.",
        "Each country makes its **own plan** to cut emissions.",
        "But the plans are **not enough** yet."
      ],
      tekst: [
        "Climate change is a global problem: CO₂ from a factory in China warms the planet just as much as CO₂ from a car in Norway. Since 1995, the world's countries have met almost every year at UN climate summits called **COPs** (Conferences of the Parties).",
        "The first agreement with real emission cuts, the Kyoto Protocol from 1997, only applied to rich, industrialised countries. In the [[Paris Agreement]], adopted in Paris on 12 December 2015, almost every country in the world signed up. The agreement has three main goals: to keep global warming «well below» 2 °C and try to limit it to 1.5 °C, to help countries adapt to climate change, and to make the world's money flows support low emissions. In the second half of this century, the world should reach **net zero**. Each country sets its own targets for cutting [[emissions|emission]] and must make them stronger every five years. Every five years, the countries also take stock together to see if their efforts add up. Rich countries have also promised money to help poorer countries cut emissions and adapt.",
        "The problem is that the countries' plans do not add up. According to the UN, current policies would lead to warming of around 2.5–3 °C this century. There is also no punishment for countries that do not keep their promises. In 2017, and again in 2025, the United States announced that it would leave the agreement. Even so, many people see the Paris Agreement as important because it gives the world a shared goal."
      ],
      utfordring: [
        "Climate change is sometimes called a «tragedy of the commons»: Everyone benefits if emissions are cut, but each country may be tempted to let others do the work. Explain this idea in your own words. Can you think of other examples?",
        "Imagine you are a delegate at a climate summit. Choose a country – for example Tuvalu, the USA, China, India or Norway – and write a one-minute speech in English presenting that country's point of view."
      ]
    },
    {
      del: "Taking action",
      tittel: "Solutions: clean energy and net zero",
      lett: [
        "**Solar** and **wind power** have become much **cheaper** and are growing fast.",
        "**Electric cars** do not release CO₂ when they drive. In Norway, almost all new cars are electric.",
        "**Net zero** means that a country does not add more greenhouse gases to the air than it removes.",
        "It is harder to cut emissions from **planes**, **ships**, **industry** and **farming**."
      ],
      tekst: [
        "The most important solution to climate change is to stop burning fossil fuels and switch to [[renewable energy]]. Solar and wind power have become much cheaper over the last fifteen years and are now growing faster than any other source of electricity. Norway gets almost all its electricity from hydropower, and almost all new cars sold in Norway are electric – something the rest of the world is watching with interest.",
        "Many countries and companies have set goals of reaching [[net zero]] by around 2050. Net zero means that the greenhouse gases still being released are balanced by the same amount being removed from the atmosphere, for example by forests or by technology that captures carbon. Some emissions are very hard to cut, such as those from aviation, shipping, steel and cement production, and farming. Here, new solutions like hydrogen, sustainable fuels and **carbon capture and storage** are being tested.",
        "Solutions can also create new conflicts. In Norway, wind farms built on Sámi reindeer grazing land at Fosen were found by the Supreme Court in 2021 to violate the rights of Sámi reindeer herders. Fighting climate change and protecting nature and human rights must go hand in hand."
      ],
      utfordring: [
        "Each of us has a **carbon footprint**: the total greenhouse gas emissions caused by the things we use and buy. Use an online carbon footprint calculator and find out which parts of your life cause the most emissions. Present your findings in English.",
        "«Technology will solve climate change, so we don't need to change how we live.» Do you agree? Give reasons."
      ],
      stoppOgTenk: "Which climate solution do you think will matter most in the next twenty years?"
    },
    {
      del: "Taking action",
      tittel: "Youth voices: «Skolstrejk för klimatet»",
      lett: [
        "In **August 2018**, a 15-year-old Swedish girl, **Greta Thunberg**, sat outside the parliament in Stockholm with a sign: «School strike for climate».",
        "Soon, **millions** of young people around the world joined her. The movement is called **Fridays for Future**.",
        "Many young people feel **worried** about the climate. That is normal.",
        "It often helps to **talk** about it and to **do something together** with others."
      ],
      tekst: [
        "In August 2018, a 15-year-old Swedish girl, **Greta Thunberg**, began skipping school to sit outside the Swedish parliament with a hand-painted sign that said «Skolstrejk för klimatet» – school strike for climate. Within a year, her protest had grown into **Fridays for Future**, a global movement. In September 2019, millions of young people in more than 150 countries joined climate strikes.",
        "Young activists from many countries have made their voices heard, often pointing out that those who are least responsible for the problem will suffer most. Youth from the Pacific islands, Africa, Asia and Indigenous communities have spoken at climate summits about what climate change means for their homes and cultures. Young people have also taken governments to court; in Norway, a group of young people and environmental organisations went to court over new oil drilling in the Arctic.",
        "Many young people feel worried, sad or angry about climate change. This is sometimes called **eco-anxiety**. It is a natural reaction to a serious problem. Experts say that it can help to talk about these feelings, to remember that a lot is actually changing, and to take action together with others – at school, in an organisation or in local politics."
      ],
      utfordring: [
        "Greta Thunberg's speeches are short, direct and full of strong contrasts. Watch one of her speeches (for example from the UN climate summit in 2019) and analyse it using **ethos**, **pathos** and **logos**. Why do you think her style has been so effective – and why has it also been criticised?",
        "Is it right for students to strike from school for the climate? Discuss arguments for and against."
      ]
    },
    {
      del: "Taking action",
      tittel: "Making your case: arguing about climate",
      lett: [
        "When you **argue** for something, you want to **convince** others.",
        "Start with a clear **opinion**. Then give **reasons** and **examples**.",
        "Use **facts** from good sources.",
        "Useful phrases: «In my opinion …», «Firstly …», «For example …», «On the other hand …», «To sum up …»."
      ],
      tekst: [
        "Climate change is a topic where people disagree strongly about what should be done. Being able to argue clearly in English – in a discussion, a speech or an argumentative essay – is an important skill. A good argument has a clear **claim** (what you think), **reasons** (why you think so) and **evidence** (facts, examples and sources that support your reasons).",
        "Useful phrases include: «In my opinion …», «I strongly believe that …», «The main reason is …», «According to the IPCC …», «For example …», «Furthermore …», «Some people argue that …, but …», «On the other hand …» and «To sum up …». Remember to deal with the counter-arguments – the best arguments show that you have understood the other side.",
        "Persuasion also uses language that appeals to feelings. Words like «crisis», «emergency» and «catastrophe» make the problem sound urgent, while words like «challenge» and «transition» sound calmer. Being aware of how words are chosen helps you both to write well and to read critically."
      ],
      utfordring: [
        "Choose one of these statements and write an argumentative text in English (about 300–400 words): «Norway should stop looking for new oil and gas.» / «Flying should be much more expensive.» / «Schools should serve only vegetarian food.» Remember introduction, arguments, counter-argument and conclusion.",
        "Find a climate campaign or advertisement in English. Analyse how it tries to persuade: Who is the sender? What words, images and appeals does it use?"
      ],
      stoppOgTenk: "What is the strongest argument you have heard about climate change – and why did it convince you?"
    }
  ],

  tidslinje: [
    { dato: "1760s", tekst: "The Industrial Revolution begins in Britain, and the use of coal grows quickly." },
    { dato: "1824", tekst: "Joseph Fourier describes the greenhouse effect." },
    { dato: "1896", tekst: "Svante Arrhenius calculates that more CO₂ will make the Earth warmer." },
    { dato: "1958", tekst: "Charles David Keeling starts measuring CO₂ on Mauna Loa, Hawaii." },
    { dato: "1979", tekst: "Satellites start measuring the sea ice in the Arctic." },
    { dato: "1988", tekst: "The UN sets up the Intergovernmental Panel on Climate Change (IPCC)." },
    { dato: "1992", tekst: "The UN Framework Convention on Climate Change is signed in Rio de Janeiro." },
    { dato: "1995", tekst: "The first UN climate summit (COP1) is held in Berlin." },
    { dato: "1997", tekst: "The Kyoto Protocol: Rich countries promise to cut emissions." },
    { dato: "2007", tekst: "The IPCC and Al Gore share the Nobel Peace Prize." },
    { dato: "2015", tekst: "The Paris Agreement is adopted on 12 December: well below 2 °C, preferably 1.5 °C." },
    { dato: "2018", tekst: "Greta Thunberg starts her school strike for the climate." },
    { dato: "2019", tekst: "Millions of young people in more than 150 countries join global climate strikes." },
    { dato: "2021", tekst: "Tuvalu's foreign minister gives a speech to the climate summit standing in seawater." },
    { dato: "2021–2023", tekst: "The IPCC publishes its sixth main report: Human influence on warming is «unequivocal»." },
    { dato: "2023", tekst: "Australia and Tuvalu sign a treaty that lets some Tuvaluans move to Australia each year." },
    { dato: "2024", tekst: "The hottest year on record, and the first full year more than 1.5 °C above pre-industrial levels." },
    { dato: "2025", tekst: "The United States announces that it is leaving the Paris Agreement for the second time." }
  ],

  personer: [
    { navn: "Svante Arrhenius", levde: "1859–1927", rolle: "Swedish chemist", tekst: "In 1896, he calculated that doubling the amount of CO₂ in the air would make the Earth several degrees warmer. He was one of the first to understand that burning coal could change the climate." },
    { navn: "Charles David Keeling", levde: "1928–2005", rolle: "American climate scientist", tekst: "From 1958, he measured CO₂ in the air on Mauna Loa in Hawaii. His graph, the Keeling Curve, shows that the amount of CO₂ has risen every year." },
    { navn: "Ed Hawkins", levde: "born 1977", rolle: "British climate scientist", tekst: "He created the «warming stripes», a simple image that shows how the Earth's temperature has risen since 1850. It has been printed on everything from T-shirts to buildings." },
    { navn: "Greta Thunberg", levde: "born 2003", rolle: "Swedish climate activist", tekst: "In 2018, at the age of 15, she started a school strike outside the Swedish parliament. Her protest grew into the global Fridays for Future movement." }
  ],

  ord: {
    "climate": "klima – the typical weather in a place over a long time, usually 30 years or more.",
    "greenhouse effect": "drivhuseffekten – when gases in the atmosphere trap heat and make the Earth warmer.",
    "greenhouse gas": "drivhusgass / klimagass – a gas that traps heat, for example carbon dioxide (CO₂) or methane.",
    "fossil fuel": "fossilt brensel – coal, oil and natural gas, formed from plants and animals millions of years ago.",
    "global warming": "global oppvarming – the rise in the average temperature of the Earth.",
    "Keeling Curve": "Keeling-kurven – the graph showing the rise in CO₂ in the air since 1958, measured in Hawaii.",
    "evidence": "bevis / belegg – facts or information that show that something is true.",
    "misinformation": "feilinformasjon – false or misleading information, often spread online.",
    "climate justice": "klimarettferdighet – the idea that those who caused climate change should take most responsibility, and that those hit hardest should get help.",
    "drought": "tørke – a long period with too little rain.",
    "wildfire": "skogbrann / villbrann – a large fire that spreads quickly through forest or grassland.",
    "Sea ice": "Havis – frozen seawater, found mainly in the Arctic and around Antarctica.",
    "ocean acidification": "Havforsuring – when the ocean becomes more acidic because it absorbs CO₂ from the air.",
    "Paris Agreement": "Parisavtalen – the climate agreement from 2015 to keep warming well below 2 °C, preferably 1.5 °C.",
    "emission": "utslipp – gases or other substances that are released into the air.",
    "renewable energy": "fornybar energi – energy from sources that do not run out, like sun, wind and water.",
    "net zero": "netto null – when the greenhouse gases released are balanced by the same amount being removed from the atmosphere."
  },

  sammendrag: [
    "Weather is what happens today. Climate is the typical weather over 30 years or more.",
    "Greenhouse gases like CO₂ trap heat. Burning fossil fuels and cutting down forests has added much more of them to the atmosphere.",
    "The Keeling Curve shows that CO₂ in the air has risen every year since 1958. Levels are the highest in at least 800,000 years.",
    "The Earth is about 1.4 °C warmer than before industrialisation. 2024 was the hottest year on record.",
    "The IPCC says it is unequivocal that humans have warmed the planet. Be critical of misinformation.",
    "Rising seas threaten low island nations like Kiribati and Tuvalu, which have contributed very little to the problem.",
    "Climate change brings more extreme weather, melting ice and threats to many species.",
    "The oceans absorb CO₂ and become more acidic, which harms plankton, shellfish and corals. Arctic sea ice is shrinking.",
    "In the Paris Agreement, almost all countries agreed to limit warming, but their plans are not yet enough.",
    "Solutions include renewable energy, electric transport and reaching net zero.",
    "Young people like Greta Thunberg have built a global climate movement.",
    "A good argument has a clear claim, reasons and evidence, and deals with counter-arguments."
  ],

  oppgaver: {
    1: {
      finn: [
        "What is the difference between weather and climate?",
        "Name three greenhouse gases.",
        "What does the Keeling Curve show?",
        "Which two Pacific island countries are mentioned in the text?",
        "What is the main goal of the Paris Agreement?"
      ],
      forsta: [
        "Explain the greenhouse effect in your own words.",
        "Explain why sea levels rise when the Earth gets warmer.",
        "Explain what Fridays for Future is."
      ],
      diskuter: [
        { tekst: "What do you already do that is good for the climate? What could you do more of?", partner: true },
        { tekst: "How do you feel when you hear about climate change? What helps?", partner: true }
      ]
    },
    2: {
      finn: [
        "Find four consequences of climate change for people and nature.",
        "Find three examples of climate solutions.",
        "Find five useful phrases for argumentative texts."
      ],
      forsta: [
        "Explain why climate change is a question of justice. Use Kiribati or Tuvalu as an example.",
        "Explain the difference between «zero-emission technology» and «net zero».",
        "Explain how scientists know that humans are causing global warming."
      ],
      diskuter: [
        { tekst: "Is it right for students to strike from school for the climate?", partner: true },
        { tekst: "Should rich countries pay for climate damage in poor countries?", partner: true }
      ]
    },
    3: {
      finn: [
        "Use at least three sections to explain how climate change is both a scientific and a political issue.",
        "Find the latest numbers on global temperature from the WMO or NASA. Present them in a short fact box in English, with sources."
      ],
      forsta: [
        "Analyse a climate speech (for example by Greta Thunberg or a leader from a Pacific island) using ethos, pathos and logos.",
        "Compare how climate change affects Norway and a Pacific island nation. What is similar, and what is different?"
      ],
      diskuter: [
        "Write an argumentative text: «Norway should stop looking for new oil and gas.» Include at least one counter-argument.",
        "«Individuals cannot solve climate change – only governments can.» Discuss.",
        "Exam practice: Write a good problem statement (problemstilling) for an oral presentation about climate change in the English-speaking world. Then write three main points and find one source for each."
      ]
    }
  },

  kobletTil: ["sf10-klimaendringer", "sf8-klima-og-vegetasjon", "en10-indigenous-peoples", "en10-democracy-citizenship", "sf10-internasjonalt-samarbeid", "sf9-baerekraftsmaal", "sf8-kildekritikk"],

  kilder: [
    { tittel: "WMO: State of the Global Climate 2025", url: "https://wmo.int/news/media-centre/earths-climate-swings-increasingly-out-of-balance" },
    { tittel: "WMO: 2025 was one of the warmest years on record", url: "https://wmo.int/news/media-centre/wmo-confirms-2025-was-one-of-warmest-years-record" },
    { tittel: "Store norske leksikon: drivhuseffekten", url: "https://snl.no/drivhuseffekten" },
    { tittel: "Store norske leksikon: global oppvarming", url: "https://snl.no/global_oppvarming" },
    { tittel: "NASA: Climate Change", url: "https://science.nasa.gov/climate-change/" },
    { tittel: "IPCC", url: "https://www.ipcc.ch/" },
    { tittel: "Store norske leksikon: FNs klimapanel", url: "https://snl.no/FNs_klimapanel_-_IPCC" },
    { tittel: "Store norske leksikon: Parisavtalen", url: "https://snl.no/Parisavtalen" },
    { tittel: "Store norske leksikon: havforsuring", url: "https://snl.no/havforsuring" },
    { tittel: "Store norske leksikon: havis", url: "https://snl.no/havis" },
    { tittel: "NDLA: søk på «climate change»", url: "https://ndla.no/search?query=climate+change" }
  ],

  kontroller: [
    "WMO: 2025 ca. 1,44 °C over 1850–1900; 2024 ca. 1,55 °C (første kalenderår over 1,5); 2015–2025 de elleve varmeste; CO₂ høyeste på 800 000 år.",
    "Havnivå 1880–2023: 21–24 cm (SNL). −18 °C uten drivhuseffekt, ca. 15 °C med; Venus ca. 96 % CO₂, ca. 450 °C (SNL). Fourier 1824. Arrhenius 1896. Keeling fra 1958.",
    "Kiribati: skiltet «The highest point on South Tarawa 3 metres» (foto 2011). Simon Kofe-talen COP26 2021. Falepili Union-avtalen Australia–Tuvalu signert november 2023 (i kraft 2024, inntil 280 personer per år).",
    "COP1 Berlin 1995. Paris 2015. USA kunngjorde uttreden 2017 (trådte ut 2020) og igjen januar 2025. FNs Emissions Gap: dagens politikk ca. 2,6–3,1 °C.",
    "Fosen-dommen 11.10.2021. Klimastreiker september 2019 i over 150 land. Norsk klimasøksmål om oljeleting i Arktis (Greenpeace Nordic og Natur og Ungdom).",
    "Ed Hawkins: warming stripes 2018. Ingen sitater fra Greta Thunbergs taler – bare skiltteksten «Skolstrejk för klimatet».",
    "Sjekk at kildelenkene fungerer, og oppdater tallene årlig."
  ]
};
