/* Tema: Native Americans – The First Peoples of the USA (engelsk, 9. trinn)
   Formatering: se forklaringen øverst i sf8-industrielle-revolusjonen.js
   Laget desember 2026 som et stort tema i fem deler, med tekst på tre nivåer (lett / vanlig / utfordring).
   Faktagrunnlag: Store norske leksikon (amerikanske urfolk, nordamerikanske urfolk, nordamerikanske urfolk fra
   sørøstområdet, indianer, reservat, amerikanske urfolkspråk, amerikanske urfolks religion og musikk), NDLA
   (Native Americans – Forced Removal / Today), US Census Bureau og Bureau of Indian Affairs.
   Bare brukt som faktagrunnlag – all tekst er skrevet med egne ord. Ingen sitater fra opphavsrettslig vernede verk.
   Lydfilen (assets/lyd/native-americans-ndla.mp3) er «Native Americans» av London Language Experience, NDLA, CC BY-SA 4.0.
   Vold og overgrep er omtalt kort og saklig. Krigene på slettene etter 1860 er bare omtalt kort
   (de hører hjemme i et senere tema om USA fra 1860).
   Bildene (data/bilder.js) har fri lisens: falt i det fri, CC0, CC BY eller CC BY-SA. */

window.LV = window.LV || {};
window.LV.tema = {
  id: "en9-native-americans",
  fag: "engelsk",
  trinn: 9,
  sprak: "en",
  tittel: "Native Americans – The First Peoples of the USA",

  ingress: "Long before Columbus, hundreds of nations lived in North America. They fished for salmon on the Pacific coast, built towns along the Mississippi, grew corn in the desert and followed the buffalo across the Great Plains. Then the Europeans came – with diseases, guns and a hunger for land. Native Americans lost most of their land and were often forced to give up their languages and traditions. But they did not disappear. Today, more than 570 Native nations are still here, with their own governments, languages and cultures. In this topic, you will meet the first peoples of the USA – and learn why their story is not only about the past.",

  maal: [
    "explain who Native Americans are, and why names like «Native American», «American Indian» and «Lakota» matter",
    "describe how different Native nations lived before the Europeans came",
    "explain how Native Americans lost their land, with examples like the Indian Removal Act and the Trail of Tears",
    "describe the boarding schools and the fight for Native rights in the 1900s",
    "discuss stereotypes and describe the lives of Native Americans today",
    "listen to and read texts about Native Americans critically"
  ],

  startsporsmal: "Close your eyes and picture «an Indian». What do you see? Where do you think that picture comes from – and is it true?",

  avsnitt: [

    // =========================================================
    // PART 1: WHO ARE NATIVE AMERICANS?
    // =========================================================
    {
      del: "Who are Native Americans?",
      tittel: "What's in a name?",
      lett: [
        "In **1492**, **Christopher Columbus** came to the Caribbean. He thought he was in **India**.",
        "So he called the people he met **«Indians»**. The name stuck – even though it was a mistake.",
        "Today, many people say **Native Americans**, **American Indians** or **Indigenous peoples**.",
        "But most people prefer the name of **their own nation**, for example **Lakota**, **Navajo** or **Cherokee**."
      ],
      tekst: [
        "When Christopher Columbus reached the Caribbean in 1492, he was looking for a sea route to Asia. He believed he had arrived in India, so he called the people he met **indios** – Indians. The mistake was soon discovered, and the continent was named «America» after another explorer, Amerigo Vespucci. But the name «Indian» stayed.",
        "In the USA today, the most common words are [[Native Americans|Native American]] and **American Indians**. Many Native people use both. **Indigenous peoples** is a wider term used all over the world for the first peoples of an area, like the Sámi in Norway. In Canada, people usually say **First Nations**, and in Alaska, **Alaska Natives**.",
        "Still, most Native Americans prefer to be called by the name of their own [[nation]]. A Navajo woman is first of all Navajo – or **Diné**, as the Navajo call themselves. Some well-known names were actually given by outsiders. «Sioux», for example, comes from a word that enemies of the Lakota and Dakota used about them, and the French and English picked it up. The six nations that the Europeans called the «Iroquois» call themselves **Haudenosaunee** – «people of the longhouse»."
      ],
      utfordring: [
        "In Norwegian, the word «indianer» is now seen as old-fashioned. Find out why. Are there words in Norwegian or English that were once common but are now seen as hurtful? Why do words change?",
        "Store norske leksikon writes that the word «Indigenous» is also a label given by outsiders – by international law. What could be a problem with having to use a label that others have made for you?"
      ],
      stoppOgTenk: "What would you like to be called – the name of your country, your town, or something else? Why do you think names are so important to people?"
    },
    {
      del: "Who are Native Americans?",
      tittel: "The first Americans",
      lett: [
        "During the last **Ice Age**, the sea was lower. There was **land** between **Siberia** and **Alaska**.",
        "People walked across this land bridge and came to America.",
        "Scientists believe this happened **at least 15,000 years ago**, maybe earlier.",
        "When the Europeans came, there were **hundreds of nations** and **hundreds of languages** in North America."
      ],
      tekst: [
        "During the last Ice Age, so much water was frozen into ice that the sea level was much lower than today. Between Siberia and Alaska there was dry land, which scientists call **Beringia**. Archaeology and DNA show that people came from Siberia into North America this way. By around 15,000 years ago, people were living in several places on the continent, and some finds suggest they may have arrived even earlier. Many Native nations have their own stories about how their people came to be, and these stories often say that they have always lived on their land.",
        "Over thousands of years, people spread all over North and South America and adapted to very different places – from Arctic ice to hot deserts. When the Europeans arrived around 1500, there were hundreds of different nations north of Mexico. Nobody knows exactly how many people lived there. Estimates range from around two million to more than ten million.",
        "The nations were as different from each other as Norwegians are from Greeks. Close to 300 languages were spoken in North America north of Mexico. They belonged to many different language families – a Cherokee speaker and a Navajo speaker would understand each other about as well as a Norwegian and a Japanese speaker."
      ],
      utfordring: [
        "Scientists and Native storytellers sometimes tell different stories about where the first peoples came from. Can both kinds of stories be important – but in different ways? Discuss.",
        "Why is it so hard to know how many people lived in North America in 1492? Think about what sources historians have, and who wrote them."
      ],
      stoppOgTenk: "Why do you think people kept moving further and further into a new continent?"
    },

    // =========================================================
    // PART 2: MANY NATIONS, MANY WAYS OF LIFE
    // =========================================================
    {
      del: "Many nations, many ways of life",
      tittel: "From salmon to corn: ways of life",
      lett: [
        "North America is **huge**. People lived in many different ways.",
        "On the **Northwest Coast**, people caught **salmon** and carved tall **totem poles**.",
        "In the **Southwest**, the **Pueblo** peoples built houses of stone and clay and grew **corn**, **beans** and **squash**.",
        "In the **Southeast**, people farmed along the rivers and built large **mounds** of earth.",
        "In the **Arctic**, the **Inuit** hunted seals and whales."
      ],
      tekst: [
        "Scientists often divide North America into **culture areas** – regions where people lived in similar ways. On the **Northwest Coast**, from Alaska to Oregon, the rivers were full of salmon. Nations like the Haida and Tlingit could store enough food to spend the winter on ceremonies and art. They lived in large wooden plank houses and are famous for their carved **totem poles**, which tell the history of a family or clan.",
        "In the dry **Southwest**, the Pueblo peoples, such as the Hopi and the Zuni, built villages of stone and sun-dried clay, sometimes high up in cliffs. They were skilled farmers who grew corn, beans and squash – the «Three Sisters» – and some nations dug long canals to water their fields in the desert. Later, the Navajo and Apache came to the area as hunters and gatherers, and many Navajo later became sheep herders and weavers.",
        "In the green and fertile **Southeast**, nations like the Cherokee, Creek and Choctaw lived in villages along the rivers and grew corn and tobacco. Long before them, people in the Mississippi valley built huge [[mounds|mound]] of earth for temples and graves. The largest town, **Cahokia**, near today's St. Louis, may have had more people around the year 1100 than London had at the time. In the cold **Arctic**, the Inuit and Aleut hunted seals, whales and caribou. They are usually counted as a separate group from American Indians."
      ],
      utfordring: [
        "Choose one culture area and make a fact file in English: climate, food, housing, one nation that lives there, and one interesting fact. Present it to a partner.",
        "Many people think all Native Americans lived in tipis and hunted buffalo. Use this section to explain why that is wrong."
      ],
      stoppOgTenk: "How did nature – the climate, the animals and the plants – decide how people lived? Can you think of examples from Norway?"
    },
    {
      del: "Many nations, many ways of life",
      tittel: "The Haudenosaunee: a league of peace",
      lett: [
        "In the northeast, **five nations** were often at war with each other.",
        "According to tradition, a man called **the Peacemaker** and a leader called **Hiawatha** made them stop.",
        "The nations made a law called the **Great Law of Peace**.",
        "They formed a **league**. Later, a sixth nation joined.",
        "In the council, decisions had to be **unanimous** – everyone had to agree."
      ],
      tekst: [
        "In the forests of today's New York State, five nations – the Mohawk, Oneida, Onondaga, Cayuga and Seneca – had long been at war with each other. According to Haudenosaunee tradition, a man known as **the Peacemaker** travelled from nation to nation with a message of peace. With the help of the Onondaga leader **Hiawatha**, he convinced the five nations to bury their weapons and unite. Nobody knows exactly when this happened, but it was probably some time between the 1100s and the 1600s.",
        "The nations agreed on a constitution called the **Great Law of Peace**. A Grand Council of 50 chiefs met to discuss matters that concerned everyone, and every nation had a voice. Important decisions had to be [[unanimous]]. Women played a big role: the clan mothers chose the chiefs and could remove them if they did not do their job. In 1722, the Tuscarora joined, and the [[league]] became the Six Nations.",
        "For more than a century, the Haudenosaunee were a powerful force between the French and the British colonies. Some historians believe that the ideas of the league inspired Benjamin Franklin and other founders of the USA when they discussed how separate colonies could unite. Others think this influence has been exaggerated. The Haudenosaunee Confederacy still exists today."
      ],
      utfordring: [
        "Compare the Great Law of Peace with how decisions are made in the Norwegian Storting or in your student council. What are the advantages and disadvantages of demanding that everyone agrees?",
        "The clan mothers had more political power than most European women had at the time. Find out more about their role and write a short paragraph about it."
      ],
      stoppOgTenk: "Why do you think it can be easier to keep the peace if everyone has to agree?"
    },
    {
      del: "Many nations, many ways of life",
      tittel: "Horses and buffalo on the Great Plains",
      lett: [
        "The **Great Plains** are huge, flat grasslands in the middle of North America.",
        "Millions of **buffalo** (bison) lived there.",
        "There were **no horses** in America when the Europeans came. The **Spanish** brought them.",
        "With horses, nations like the **Lakota**, **Cheyenne** and **Comanche** could hunt buffalo much more easily.",
        "The buffalo gave them **food**, **clothes**, **tools** and **tipis**."
      ],
      tekst: [
        "The [[Great Plains]] stretch from Canada in the north to Texas in the south, between the Mississippi River and the Rocky Mountains. For thousands of years, people there lived by hunting and farming along the rivers. Tens of millions of [[buffalo]] – American bison – grazed on the grasslands.",
        "Horses had lived in America long ago, but they had died out. The Spanish brought them back in the 1500s, and from the 1600s and 1700s, horses spread north from nation to nation. They changed life on the Plains completely. On horseback, hunters could follow the herds and kill a buffalo in hours instead of days. Nations like the Lakota, Cheyenne, Crow and Comanche became expert riders, and the **Comanche** controlled trade over a huge area for more than a hundred years.",
        "Almost every part of the buffalo was used: the meat for food, the hides for clothes, blankets and the covers of the **tipi**, the bones for tools and the sinews for thread. The tipi could be taken down and put up again quickly, so the whole camp could follow the herds. This Plains way of life is what most people picture when they think of «Indians» – but it only lasted for a few hundred years, and it was only one of many Native ways of life."
      ],
      utfordring: [
        "The horse is often described as a «revolution» for the Plains nations. Compare it with another invention that changed people's lives quickly – for example the car or the smartphone.",
        "Why do you think the Plains way of life, and not for example the Pueblo way of life, became the «typical Indian» in films and books?"
      ],
      stoppOgTenk: "What happens to a people when the most important animal they depend on disappears?"
    },
    {
      del: "Many nations, many ways of life",
      tittel: "Stories, beliefs and music",
      lett: [
        "Most Native nations did not use writing. They told **stories** and passed them on **by mouth**.",
        "Many stories have a **trickster** – a clever and funny animal like **Coyote** or **Raven**.",
        "Many Native religions see **people, animals and nature** as closely connected.",
        "**Drums** and **songs** are important in ceremonies.",
        "Today, many nations meet at **powwows** to dance, sing and celebrate."
      ],
      tekst: [
        "Most Native nations had an [[oral tradition]]. History, laws, myths and knowledge were remembered and told from one generation to the next. Storytellers had an important job, and many stories were only told in winter. A common figure is the [[trickster]] – often Coyote, Raven, Rabbit or Spider. The trickster is greedy, curious and often gets into trouble, but he can also be powerful and change shape. His stories make people laugh, but they also teach what happens when you break the rules.",
        "Native religions were as different as the nations themselves. Many shared the idea that people, animals, plants and places are connected and have spirit, and that humans must treat nature with respect. In many Plains nations, a young person could go out alone to fast and pray, hoping to meet a guardian spirit in a vision. The Pueblo peoples had priests and long ceremonies with dance. After 500 years of Christian missions, many Native Americans are Christian – but many also keep their traditional beliefs, or combine the two.",
        "Music is closely tied to ceremonies and gatherings. Singing and drumming are central, often with rattles and sometimes flutes. Several singers may sit around one large drum and play it together. Today, the [[powwow]] is a big celebration where nations from all over North America meet to dance, sing, compete and show off their regalia – the colourful clothing worn for dancing."
      ],
      utfordring: [
        "Write your own short trickster story in English. Choose an animal, let it try to trick someone – and let the trick go wrong. What lesson does your story teach?",
        "Some people describe all Native Americans as «the first environmentalists». Store norske leksikon writes that a respectful attitude to nature could help to protect resources. Is it fair to describe a whole continent of different nations in one way? Discuss."
      ],
      stoppOgTenk: "What stories have older people in your family told you? Why do you think people remember stories better than lists of facts?"
    },

    // =========================================================
    // PART 3: CONTACT AND CONQUEST
    // =========================================================
    {
      del: "Contact and conquest",
      tittel: "Strangers from across the sea",
      lett: [
        "In the **1500s** and **1600s**, people from **Spain**, **France**, **the Netherlands** and **Britain** came to North America.",
        "They brought **diseases** like **smallpox**. Native people had no protection against them.",
        "In many places, **most of the people** died.",
        "At first, Native nations and settlers **traded** and sometimes helped each other.",
        "But the settlers wanted more and more **land**."
      ],
      tekst: [
        "The Spanish came first, to Florida and the Southwest, in the 1500s. In the 1600s, the British, French and Dutch built colonies along the east coast. Many Native nations traded with the newcomers – furs for metal tools, cloth and guns – and made alliances with them against their enemies. In the British colony of Jamestown, Virginia, the Powhatan woman **Pocahontas** married the settler John Rolfe in 1614, and for a few years there was peace.",
        "The greatest killer was not war, but [[epidemics|epidemic]]. The Europeans brought diseases such as smallpox, measles and flu. Native Americans had never met these diseases before and had no immunity. Whole villages died, often before the people had even seen a European. Historians believe that in many areas, most of the population died within a few generations.",
        "The two sides also had different ideas about land. For most Native nations, land was not something one person could own. A nation could have the right to use an area – to hunt, fish or farm – but the land belonged to everyone, including the generations to come. When the Dutch «bought» Manhattan in 1626 for goods worth very little, it is likely that the sellers thought they were sharing the right to use the land, not selling it forever."
      ],
      utfordring: [
        "The Disney film «Pocahontas» tells a love story. Find out what we actually know about the real Pocahontas. Why do you think the film changed the story?",
        "Explain why the different ideas about land ownership were so important for what happened later."
      ],
      stoppOgTenk: "Imagine that most of the people in your town died within a few years. How would that change your community?"
    },
    {
      del: "Contact and conquest",
      tittel: "Treaties and broken promises",
      lett: [
        "After **1776**, the new **United States** wanted to grow towards the **west**.",
        "The USA made **treaties** – written agreements – with Native nations.",
        "In a treaty, a nation often gave up **land** and got a **promise** in return.",
        "Very often, the USA **broke** the promises.",
        "Native nations **lost** more and more land."
      ],
      tekst: [
        "In 1763, the British king drew a line along the Appalachian Mountains. West of it, settlers were not allowed to take Native land. Many settlers were angry about this, and it was one of the reasons why they rebelled against Britain. After the [[American Revolution|revolution]], the new United States wanted to expand west – and the land there was not empty.",
        "The USA dealt with Native nations by making [[treaties|treaty]], just as countries do with each other. Between 1778 and 1871, the US Senate approved about 370 treaties. In most of them, a Native nation gave up land in return for money, goods, a smaller area that would be theirs «forever» and a promise of protection. But the nations were often pressured, tricked or threatened into signing, and when settlers wanted the land, the promises were broken again and again.",
        "In 1824, the government set up an office that later became the **Bureau of Indian Affairs (BIA)**. It was supposed to protect Native Americans, but for a long time it was mostly used to control them. Many treaties are still valid law today, and Native nations still go to court to make the USA keep its old promises."
      ],
      utfordring: [
        "Why do you think the USA made treaties at all, instead of just taking the land? What does this tell us about how the USA saw Native nations?",
        "In 2020, the US Supreme Court decided that a large part of Oklahoma is still a reservation, because Congress never ended the treaty with the Muscogee (Creek) Nation. Find out more about the case «McGirt v. Oklahoma». What does it show about old treaties?"
      ],
      stoppOgTenk: "What does it mean to keep a promise? Should a country have to keep promises that were made 200 years ago?"
    },
    {
      del: "Contact and conquest",
      tittel: "The Trail of Tears",
      lett: [
        "The **Cherokee** lived in the southeast. They had their own **alphabet**, **newspaper** and **constitution**.",
        "But settlers wanted their land, especially after **gold** was found there.",
        "In **1830**, the USA passed the **Indian Removal Act**.",
        "In **1838**, soldiers forced about **16,000 Cherokee** to leave their homes and walk west.",
        "About **4,000** died on the way. The journey is called the **Trail of Tears**."
      ],
      tekst: [
        "The Cherokee Nation in Georgia, Tennessee and North Carolina had adapted to life next to the Americans. A Cherokee man called **Sequoyah** created a writing system for the Cherokee language around 1821, and within a few years, most Cherokee could read and write in their own language. In 1828, they started their own newspaper, the **Cherokee Phoenix**, and they had a written constitution and a capital.",
        "It did not help. Settlers wanted the fertile land, and when gold was found in Georgia in 1829, the pressure grew. In 1830, President Andrew Jackson signed the [[Indian Removal Act]]. It allowed the government to move the nations of the southeast to «Indian Territory» west of the Mississippi River, in today's Oklahoma. The Cherokee took their case to the Supreme Court and won in 1832 – but the president refused to protect them.",
        "In 1838, US soldiers rounded up around 16,000 Cherokee, kept them in camps and forced them to travel more than 1,000 kilometres west, many on foot and in winter. About 4,000 people died from cold, hunger and disease. The Cherokee call it «the trail where they cried» – in English, the [[Trail of Tears]]. The Choctaw, Creek, Chickasaw and Seminole nations suffered similar removals. Between 1830 and 1850, around 100,000 Native Americans were forced out of the southeast."
      ],
      utfordring: [
        "The Cherokee did many of the things the Americans said they wanted – they farmed, wrote laws and printed a newspaper. Why do you think they were still removed? What does this tell us about the real reasons for the Indian Removal Act?",
        "Find a map of the removal routes. Measure the distance from the Cherokee homeland to Oklahoma and compare it with a distance in Norway."
      ],
      stoppOgTenk: "The Supreme Court said the Cherokee were right, but the president ignored the court. Why is it dangerous when leaders do not follow the decisions of the courts?"
    },
    {
      del: "Contact and conquest",
      tittel: "The West: buffalo, wars and reservations",
      lett: [
        "In the **1800s**, millions of settlers moved **west**. **Railways** were built across the Plains.",
        "Hunters killed almost **all the buffalo**. The Plains nations lost their food.",
        "There were many **wars** between the US Army and Native nations.",
        "In the end, most Native Americans were forced to live on **reservations**."
      ],
      tekst: [
        "From the 1840s, settlers, gold seekers and railways pushed further and further west. Native nations fought back to protect their land, and the US Army fought a long series of wars against them. In 1876, Lakota and Cheyenne warriors led by **Sitting Bull** and **Crazy Horse** defeated the soldiers of George Armstrong Custer at the **Battle of the Little Bighorn** in Montana. It was a famous Native victory, but it did not stop the advance.",
        "At the same time, hunters shot the buffalo by the millions, mostly for their hides. The army and the government knew that without the buffalo, the Plains nations could not survive on their own. In the 1800s there had been tens of millions of buffalo – by 1889, there were fewer than a thousand left. In 1890, US soldiers killed between 250 and 300 Lakota men, women and children at **Wounded Knee** in South Dakota. It is often seen as the end of the wars on the Plains.",
        "Nation after nation was forced onto [[reservations|reservation]] – areas set aside by the government, often on poor land far from their homes. People were not allowed to leave without permission and had to depend on food from the government, which was often too little or never came. From 1887, the government also divided many reservations into small private farms and sold the «extra» land to settlers. In less than 50 years, Native Americans lost about two thirds of the land they still had. (You will learn more about this period in the topic about the USA after 1860.)"
      ],
      utfordring: [
        "In films, the «Wild West» is often told as an exciting adventure about cowboys and «Indians». Retell the same period from the point of view of a Lakota family. What changes?",
        "Explain why the killing of the buffalo was a disaster for the Plains nations. Why do you think the government did not try to stop it?"
      ],
      stoppOgTenk: "Who gets to tell the story of the «Wild West»? Whose story is usually missing?"
    },
    {
      del: "Contact and conquest",
      tittel: "Boarding schools: «Kill the Indian, save the man»",
      lett: [
        "From **1879**, many Native children were sent to **boarding schools**, often far from home.",
        "The goal was to make them **give up** their own culture.",
        "Their **hair was cut**, they got **English names** and were **punished** for speaking their own language.",
        "Many children were treated badly, and many **died**.",
        "In **2024**, the US president **apologised** for the boarding schools."
      ],
      tekst: [
        "In the late 1800s, the government decided that the «Indian problem» would be solved if Native children became like white Americans. In 1879, the army officer Richard Henry Pratt opened the **Carlisle Indian Industrial School** in Pennsylvania. He later summed up his idea with the words «Kill the Indian in him, and save the man». Hundreds of [[boarding schools|boarding school]] followed, run by the government and by churches. For decades, many children were taken from their families, sometimes by force.",
        "At the schools, the children's hair was cut, they had to wear uniforms, they were given English names and they were punished for speaking their own language. They spent much of the day doing hard work. Many children suffered from disease, hunger and abuse, and a government report from 2024 found that at least 973 children died at the schools. When the children came home, many could no longer speak with their grandparents. This is called [[assimilation]] – forcing a group to give up its own culture and become like the majority.",
        "In October 2024, President Joe Biden made an official apology to Native Americans for the boarding school system and described it as a stain on the nation's soul. Norway had a similar policy towards the Sámi and the Kven, called **fornorskingen**. You can read about it in the topic «Indigenous Peoples»."
      ],
      utfordring: [
        "Pratt believed he was helping Native children. Discuss: Can a policy be harmful even if the people behind it believe they are doing good?",
        "Compare the boarding schools in the USA with the Norwegianization of the Sámi. What was similar, and what was different?"
      ],
      stoppOgTenk: "What would you lose if you were not allowed to speak your own language for many years?"
    },

    // =========================================================
    // PART 4: FIGHTING BACK – AND SURVIVING
    // =========================================================
    {
      del: "Fighting back – and surviving",
      tittel: "Citizens in their own land",
      lett: [
        "For a long time, most Native Americans were **not US citizens**.",
        "In **1924**, a new law made all Native Americans **citizens**.",
        "But some states still stopped them from **voting** for many years.",
        "In **World War II**, Navajo soldiers used their language as a **secret code**. They were called **Code Talkers**.",
        "In the **1950s**, the government tried to move Native Americans to **cities**."
      ],
      tekst: [
        "It sounds strange, but the first people of America were for a long time not counted as Americans. Only in 1924 did the **Indian Citizenship Act** make all Native Americans born in the USA citizens. Even then, several states found ways to stop them from voting. In Arizona and New Mexico, Native Americans won the right to vote in 1948, and Utah was the last state to give in, in 1957.",
        "Thousands of Native Americans fought for the USA in the world wars. In World War II, around 400 Navajo marines served as **Code Talkers**. They sent secret messages over the radio in a code based on the Navajo language, and the Japanese never managed to break it. The irony was painful: many of them had been punished at boarding school for speaking the very language that now helped to win the war.",
        "In 1934, the government changed its policy and let the nations form their own governments again. But in the 1950s, it tried a new idea called **termination**: the government wanted to end its special relationship with the nations and stop treating them as nations at all. At the same time, a programme encouraged Native Americans to leave the reservations and move to cities like Chicago, Denver and Los Angeles, with promises of jobs and housing. Many found poverty and loneliness instead – but they also built new Native communities in the cities."
      ],
      utfordring: [
        "Find out more about the Navajo Code Talkers. Why was the Navajo language so hard to break? Write a short news article in English about them.",
        "Compare the fight for the right to vote for Native Americans with the fight for the right to vote for African Americans in the South. What was similar?"
      ],
      stoppOgTenk: "Is it possible to be a proud citizen of a country that has treated your people badly? Why, or why not?"
    },
    {
      del: "Fighting back – and surviving",
      tittel: "Red Power: standing up for rights",
      lett: [
        "In the **1960s**, many groups in the USA fought for their **rights**.",
        "Young Native Americans started a movement called **Red Power**.",
        "In **1969**, Native activists **occupied** the old prison island of **Alcatraz** in San Francisco for more than a year.",
        "The protests worked. The nations got more **self-government** and more control over their own schools and land."
      ],
      tekst: [
        "Inspired by the civil rights movement, young Native Americans began to demand their rights in the 1960s. The movement was called [[Red Power]]. In 1968, the **American Indian Movement (AIM)** was founded in Minneapolis to fight police violence and poverty in the cities.",
        "In November 1969, a group calling themselves «Indians of All Tribes» landed on **Alcatraz**, a closed prison on an island in San Francisco Bay. They claimed the island under an old treaty and offered, with a smile, to «buy» it for glass beads and red cloth – the same kind of price the Dutch had paid for Manhattan. They stayed for 19 months and got attention from all over the world. In 1973, AIM activists occupied the village of Wounded Knee in South Dakota for 71 days.",
        "The protests changed politics. In 1970, President Richard Nixon declared that termination was over. In 1975, a new law gave the nations the right to run their own schools, health services and programmes. Later laws protected Native religions and gave nations the right to get back the bones of their ancestors and sacred objects that had been taken to museums."
      ],
      utfordring: [
        "The Alcatraz activists used humour and symbols in their protest. Why can a symbolic protest sometimes be more effective than a long speech? Find another example from history or today.",
        "Read about the civil rights movement in the topic «Civil Rights». What did the Red Power movement learn from it, and how was it different?"
      ],
      stoppOgTenk: "What makes a protest successful? Is it enough to get attention?"
    },

    // =========================================================
    // PART 5: NATIVE AMERICA TODAY
    // =========================================================
    {
      del: "Native America today",
      tittel: "Nations within a nation",
      lett: [
        "Today, the USA recognises **574** Native **nations** (tribes).",
        "They have their own **governments**, **laws**, **police** and **courts**.",
        "There are about **325 reservations**. The largest is the **Navajo Nation**.",
        "About **9.7 million** people in the USA say they are Native American, alone or together with another background.",
        "Most Native Americans live **outside** the reservations, many in **cities**."
      ],
      tekst: [
        "The USA officially recognises 574 Native nations, or **tribes**, as they are called in US law. Being recognised means that the nation has a «government-to-government» relationship with the USA. The nations have [[sovereignty]] – the right to govern themselves. They can have their own constitutions, elect leaders, make laws, run police and courts and decide who can become a member. But they cannot, for example, make war or print their own money, and the US Congress still has a lot of power over them.",
        "There are about 325 reservations. The largest is the **Navajo Nation**, which covers parts of Arizona, New Mexico and Utah and is larger than the Norwegian county of Innlandet. The **Cherokee Nation** in Oklahoma has the most citizens. Some nations earn money from casinos, tourism, farming, energy or other businesses, which they use for schools, health care and jobs. Others are among the poorest communities in the USA, with few jobs and long distances to shops and hospitals.",
        "In the 2020 census, 3.7 million people said they were American Indian or Alaska Native only, and 9.7 million said they were Native American alone or together with another background. Most of them – around 87 per cent – live outside reservations and other tribal areas, and many live in big cities. Being Native American today can mean living on a reservation and speaking your nation's language, or growing up in Los Angeles and dancing at powwows at the weekend."
      ],
      utfordring: [
        "Some people say that the US government still treats Native nations like children, because it controls much of their land «in trust». Others say the special status protects the nations. Explain both views.",
        "Choose one Native nation and find its official website. What does the nation government do? Present three things in English."
      ],
      stoppOgTenk: "What does it mean to be a «nation» – do you need your own country to be one?"
    },
    {
      del: "Native America today",
      tittel: "Living languages",
      lett: [
        "Before the Europeans came, about **300** languages were spoken in what is now the USA.",
        "Today, around **150** are still spoken. Many are **in danger** of disappearing.",
        "**Navajo** has the most speakers – about **170,000**.",
        "Many nations now have **schools** where children learn their language.",
        "We use Native words every day: **Mississippi**, **Chicago** and **canoe** are some examples."
      ],
      tekst: [
        "About 300 Native languages were once spoken in what is now the USA. Today, around 150 are still in use, but many are only spoken by a few elderly people. When the boarding schools punished children for speaking their languages, they broke the chain between generations. A language is in danger when children no longer learn it at home.",
        "Navajo is the strongest Native language in the USA, with around 170,000 speakers. But all over the country, nations are working to bring their languages back to life. This is called [[language revitalisation]]. Some nations run **immersion schools**, where children are taught everything in the Native language. Others make dictionaries, apps, songs, films and children's books. The Cherokee still use the writing system that Sequoyah created 200 years ago.",
        "Native languages are also part of American English. Half of the US states have names from Native languages, such as Massachusetts, Ohio, Michigan, Texas, Utah and the Dakotas. So do many cities, rivers and lakes. English words like **canoe**, **moose**, **raccoon**, **skunk**, **chipmunk**, **moccasin**, **kayak** and **barbecue** came from Native languages in the Americas."
      ],
      utfordring: [
        "Look at a map of the USA. Find ten place names that come from Native languages and find out what they mean.",
        "In Norway, the Sámi languages are also being revitalised. Compare what is being done in Norway and in the USA. What do you think is the most important thing to keep a language alive?"
      ],
      stoppOgTenk: "What would be lost if Norwegian disappeared? What do we lose when a language dies?"
    },
    {
      del: "Native America today",
      tittel: "Stereotypes: feathers, films and mascots",
      lett: [
        "In old **Western films**, «Indians» were often shown as **wild** and **dangerous** – or as sad people from the **past**.",
        "These pictures are **stereotypes**. They are not true.",
        "Many sports teams used Native names and pictures as **mascots**.",
        "After many protests, the football team in **Washington** and the baseball team in **Cleveland** changed their names.",
        "A **feather headdress** is not a costume. For many nations, it is **sacred**."
      ],
      tekst: [
        "For more than a hundred years, Hollywood Westerns showed «Indians» as the enemy: wild warriors on horseback who attacked brave settlers. Other films showed the opposite picture – the «noble» Indian who is wise, sad and close to nature, but belongs to the past. Both are [[stereotypes|stereotype]]. They turn hundreds of different nations into one picture, and they make it hard to see Native Americans as normal people living in the present.",
        "For decades, many sports teams had Native names and logos as [[mascots|mascot]]. Native organisations protested for years. In 2020, the American football team in Washington dropped its old name, which many saw as a racist insult, and in 2022 it became the **Washington Commanders**. In 2021, the Cleveland baseball team changed its name to the **Cleveland Guardians**. Some teams still have Native names, and people still disagree about whether they honour or insult Native Americans.",
        "Another example is the feather headdress. In some Plains nations, a war bonnet had to be earned, and each feather was a sign of honour – a bit like a medal. When people wear one as a festival or Halloween costume, many Native Americans feel that something sacred has been turned into a joke. This is often called [[cultural appropriation]]. Today, many Native filmmakers, writers and artists tell their own stories – for example in TV series written and acted by Native Americans."
      ],
      utfordring: [
        "Find a picture of a «typical Indian» from an old film, cartoon or toy. Describe it in English. Which stereotypes can you find?",
        "Some people say that Native team names honour Native Americans. Others say they are disrespectful. Write a short argumentative text in English where you take a stand. Remember to deal with the counter-argument."
      ],
      stoppOgTenk: "Where does your picture of Native Americans come from – films, books, games or school? How could you find out if it is true?"
    },
    {
      del: "Native America today",
      tittel: "Standing Rock and the fight for land and water",
      lett: [
        "In **2016**, an oil company wanted to build a **pipeline** near the **Standing Rock** reservation in North and South Dakota.",
        "The Standing Rock Sioux were afraid the pipeline would **pollute** their **water** and destroy **sacred places**.",
        "**Thousands of people** came to protest. Their slogan was **«Water is life»**.",
        "The pipeline was built. But the protest inspired Native people all over the world.",
        "In **2021**, **Deb Haaland** became the first Native American to lead a US government department."
      ],
      tekst: [
        "In 2016, the Standing Rock Sioux Tribe protested against the Dakota Access Pipeline, which was going to carry oil under the Missouri River, just upstream from their reservation. The tribe said the pipeline could pollute their drinking water and that the route went through burial grounds and sacred sites. They also said they had not been properly consulted. Their Lakota slogan **Mni Wiconi** – «Water is life» – became famous.",
        "For months, thousands of people from hundreds of Native nations and from all over the world camped near the construction site. There were clashes with police and security guards. In the end, the pipeline was finished and started carrying oil in 2017, but the legal battle continued for years. Norwegian banks and pension funds were also criticised for their part in financing the project, and some of them pulled out.",
        "Standing Rock showed how land, water, climate and Native rights are connected. Native Americans have also gained more political power. In 2018, Deb Haaland (Laguna Pueblo) and Sharice Davids (Ho-Chunk) became the first Native American women elected to Congress, and in 2021, Haaland became Secretary of the Interior – the first Native American to lead a US government department. That department includes the Bureau of Indian Affairs, which had once run the boarding schools her own grandparents were sent to."
      ],
      utfordring: [
        "The pipeline was important for the oil industry and for jobs. The Standing Rock Sioux wanted to protect their water and sacred places. Make a role-play where you present both sides at a public meeting.",
        "Compare the Standing Rock protests with the Fosen case in Norway, where Sámi reindeer herders protested against wind turbines on their land. What are the similarities?"
      ],
      stoppOgTenk: "Who should decide what happens to land that a people has used for thousands of years?"
    },
    {
      del: "Native America today",
      tittel: "Listen and check: an older report",
      lett: [
        "Listen to the audio file **«Native Americans»** from NDLA. It is about **5 minutes** long.",
        "The text was written around **2019**. Some of the **numbers** are now **out of date**.",
        "Listen for **numbers**: How many Native Americans? How many tribes? How many live on reservations?",
        "Compare with what you have read in this topic. Which numbers have **changed**?"
      ],
      tekst: [
        "Texts and recordings get older, but they often stay online for many years. Listen to the recording «Native Americans» from NDLA, which is read by a British speaker. It gives a short overview of Native Americans today, the problems on many reservations and the debate about tribal [[sovereignty]].",
        "While you listen, write down every number you hear. Then compare the numbers with the section «Nations within a nation». You will find that the recording gives older numbers for the population and the number of recognised tribes. It also says that about half of all Native Americans live on reservations – but the 2020 census shows that most Native Americans live outside reservations and tribal areas.",
        "Think about the voice behind the text, too. The recording lists many social problems on the reservations, but it says little about what Native communities themselves are doing about them. It also talks about Native Americans, not with them. A good reader – and listener – always asks: **Who is telling this story? When was it made? Whose voices are missing?**"
      ],
      lyd: {
        fil: "native-americans-ndla.mp3",
        tittel: "Native Americans",
        tekst: "A short report about Native Americans today (about 4.5 minutes).",
        kreditt: "London Language Experience / NDLA",
        lisens: "bysa4",
        kilde: "https://ndla.no/audio/1032"
      },
      utfordring: [
        "Rewrite the first paragraph of the recording with up-to-date facts. Use the section «Nations within a nation» and the census numbers. Then read your new version aloud and record it.",
        "The recording says that agencies are trying to «integrate» Western medicine with Native traditions. Find a positive example of a Native community that is solving a problem in its own way, and present it in English."
      ],
      stoppOgTenk: "Why is it important to check when a text was written – even if it comes from a source you trust?"
    }
  ],

  tidslinje: [
    { dato: "By c. 13,000 BCE", tekst: "People from Siberia have settled in North America." },
    { dato: "c. 1050–1200", tekst: "Cahokia on the Mississippi is the largest town north of Mexico." },
    { dato: "1100s–1600s", tekst: "The Haudenosaunee form a league under the Great Law of Peace (the exact date is uncertain)." },
    { dato: "1492", tekst: "Columbus reaches the Caribbean and calls the people «Indians»." },
    { dato: "1600s", tekst: "British, French and Dutch colonies on the east coast. Epidemics kill a large part of the Native population." },
    { dato: "1626", tekst: "The Dutch «buy» Manhattan." },
    { dato: "1763", tekst: "The British king forbids settlers to take land west of the Appalachian Mountains." },
    { dato: "c. 1821", tekst: "Sequoyah creates a writing system for the Cherokee language." },
    { dato: "1830", tekst: "The Indian Removal Act is signed by President Andrew Jackson." },
    { dato: "1838–1839", tekst: "The Trail of Tears: about 4,000 Cherokee die on the forced march west." },
    { dato: "1876", tekst: "Lakota and Cheyenne warriors defeat Custer at the Battle of the Little Bighorn." },
    { dato: "1879", tekst: "The Carlisle Indian Industrial School opens. Hundreds of boarding schools follow." },
    { dato: "1887", tekst: "Reservations are divided into private farms. Native nations lose two thirds of their remaining land." },
    { dato: "1890", tekst: "US soldiers kill Lakota men, women and children at Wounded Knee." },
    { dato: "1924", tekst: "The Indian Citizenship Act makes all Native Americans US citizens." },
    { dato: "1942–1945", tekst: "Navajo Code Talkers send secret messages in World War II." },
    { dato: "1969–1971", tekst: "«Indians of All Tribes» occupy Alcatraz Island." },
    { dato: "1975", tekst: "A new law gives the nations the right to run their own schools and services." },
    { dato: "2016–2017", tekst: "Protests at Standing Rock against the Dakota Access Pipeline." },
    { dato: "2020", tekst: "The census counts 9.7 million Native Americans (alone or in combination)." },
    { dato: "2021", tekst: "Deb Haaland becomes the first Native American to lead a US government department." },
    { dato: "2024", tekst: "President Biden apologises for the boarding schools." }
  ],

  personer: [
    { navn: "Pocahontas", levde: "c. 1596–1617", rolle: "Powhatan woman in Virginia", tekst: "Daughter of the Powhatan leader Wahunsenacawh. She was captured by the English, became a Christian and married the settler John Rolfe in 1614. She travelled to England, where she died young. Her real life was very different from the Disney film." },
    { navn: "Sequoyah", levde: "c. 1770–1843", rolle: "Cherokee inventor of a writing system", tekst: "He could not read any language, but he created a writing system for Cherokee with a symbol for each syllable. Within a few years, most Cherokee could read and write in their own language." },
    { navn: "Sitting Bull", levde: "c. 1831–1890", rolle: "Lakota leader", tekst: "He was a spiritual and political leader who refused to give up Lakota land. He united Lakota and Cheyenne bands before their victory at the Battle of the Little Bighorn in 1876. He was killed by Native police officers working for the government in 1890." },
    { navn: "Jim Thorpe", levde: "1887–1953", rolle: "Athlete (Sac and Fox)", tekst: "A former boarding school student who won gold medals in the pentathlon and decathlon at the Olympic Games in Stockholm in 1912. He also played professional football and baseball, and is seen as one of the greatest athletes of all time." },
    { navn: "Wilma Mankiller", levde: "1945–2010", rolle: "Principal Chief of the Cherokee Nation", tekst: "Her family was moved to San Francisco by the relocation programme in the 1950s. In 1985, she became the first woman to lead the Cherokee Nation, and she worked for better health, housing and education." },
    { navn: "Deb Haaland", levde: "b. 1960", rolle: "Politician (Laguna Pueblo)", tekst: "One of the first two Native American women elected to Congress in 2018. From 2021 to 2025, she was Secretary of the Interior – the first Native American to lead a US government department." }
  ],

  ord: {
    "Native American": "urfolk i USA, amerikansk urfolk – en av de vanligste fellesbetegnelsene i dag",
    "nation": "nasjon, folk – mange urfolk i USA kaller seg nasjoner med egne myndigheter",
    "mound": "haug – store jordhauger bygd som templer og graver",
    "unanimous": "enstemmig – alle er enige",
    "league": "forbund, allianse",
    "Great Plains": "prærien – de store slettene midt i Nord-Amerika",
    "buffalo": "bison – stort dyr som slettefolkene levde av",
    "oral tradition": "muntlig tradisjon – kunnskap og fortellinger som blir fortalt videre, ikke skrevet ned",
    "trickster": "luring, skøyer – en lur og morsom figur i fortellinger, ofte et dyr som Coyote",
    "powwow": "stor samling med dans, sang og tromming der mange urfolk møtes",
    "epidemic": "epidemi – en sykdom som sprer seg raskt til mange",
    "revolution": "revolusjon – her den amerikanske revolusjonen (1775–1783)",
    "treaty": "traktat – skriftlig avtale mellom nasjoner",
    "Indian Removal Act": "lov fra 1830 som ga myndighetene rett til å tvangsflytte urfolk vest for Mississippi",
    "Trail of Tears": "«tårenes sti» – tvangsflyttingen av cherokeene i 1838–1839",
    "reservation": "reservat – et område satt av til et urfolk",
    "boarding school": "internatskole – skole der elevene bor",
    "assimilation": "assimilering – at en gruppe blir tvunget eller presset til å gi opp sin kultur og bli lik flertallet",
    "Red Power": "urfolksbevegelse i USA fra 1960-tallet som kjempet for rettigheter",
    "sovereignty": "suverenitet, selvstyre – retten til å styre seg selv",
    "language revitalisation": "språkrevitalisering – å gi et truet språk nytt liv",
    "stereotype": "stereotypi – en forenklet og ofte feil forestilling om en hel gruppe",
    "mascot": "maskot – figur eller navn som et lag bruker som symbol",
    "cultural appropriation": "kulturell appropriasjon – å ta i bruk noe fra en annen kultur uten respekt for hva det betyr"
  },

  sammendrag: [
    "Native Americans are the first peoples of the USA. Most prefer the name of their own nation, like Lakota, Navajo or Cherokee.",
    "People came from Siberia at least 15,000 years ago. When the Europeans came, there were hundreds of nations with very different ways of life.",
    "The Haudenosaunee formed a league with the Great Law of Peace. On the Great Plains, the horse and the buffalo shaped people's lives.",
    "European diseases killed a large part of the Native population. The USA made treaties with Native nations but broke many of them.",
    "In 1830, the Indian Removal Act forced the nations of the southeast west. About 4,000 Cherokee died on the Trail of Tears.",
    "Wars, the killing of the buffalo and reservations took away most of the land. Boarding schools tried to take away the children's languages and cultures.",
    "Native Americans became US citizens in 1924. From the 1960s, the Red Power movement fought for rights and self-government.",
    "Today, 574 Native nations have their own governments. Most Native Americans live outside reservations. Many work to keep their languages alive and fight stereotypes and threats to their land and water.",
    "Always check when a text was written and who is telling the story."
  ],

  oppgaver: {
    1: {
      finn: [
        "Why did Columbus call the people he met «Indians»?",
        "What was Beringia?",
        "What are the «Three Sisters»?",
        "Which animal did the Spanish bring to America that changed life on the Great Plains?",
        "What was the Trail of Tears?",
        "When did Native Americans become US citizens?",
        "How many Native nations are recognised in the USA today?"
      ],
      forsta: [
        "Explain why many Native Americans prefer to be called by the name of their own nation.",
        "Explain why diseases killed so many Native Americans.",
        "Explain what a reservation is."
      ],
      diskuter: [
        { tekst: "Which section in this topic surprised you the most? Why?", partner: true },
        { tekst: "Why do you think so many people only know the «Wild West» picture of Native Americans?", partner: true }
      ]
    },
    2: {
      finn: [
        "Find three different ways of life in different culture areas, and explain how nature shaped them.",
        "Find three ways the USA took land from Native nations.",
        "Make a short fact file about Sequoyah, Sitting Bull and Wilma Mankiller: born, nation, what they did."
      ],
      forsta: [
        "Explain how the Haudenosaunee made decisions, and what role the clan mothers had.",
        "Explain why the Cherokee were removed, even though they won in the Supreme Court.",
        "Explain what assimilation means, and how the boarding schools tried to assimilate Native children.",
        "Explain what tribal sovereignty means today."
      ],
      diskuter: [
        { tekst: "Should sports teams be allowed to use Native names and pictures as mascots?", partner: true },
        { tekst: "Should the USA give land back to Native nations? Why, or why not?", partner: true },
        "Is it enough for a president to apologise for the boarding schools? What else could be done?"
      ]
    },
    3: {
      finn: [
        "Use at least three sections to show how land has been at the centre of the conflict between Native nations and the USA – from the 1600s to today.",
        "Compare the history of Native Americans with the history of the Sámi in Norway. Find at least three similarities and one difference."
      ],
      forsta: [
        "Explain how laws, wars, diseases and schools worked together to weaken Native nations. Use examples from the topic.",
        "Explain why the story of Native Americans has often been told by others, and what happens when Native people tell it themselves."
      ],
      diskuter: [
        "«The history of Native Americans is a history of loss.» «The history of Native Americans is a history of survival.» Which statement do you agree with most? Discuss, using examples.",
        { tekst: "Should a country be responsible for injustice that happened more than a hundred years ago? Discuss, using examples from this topic.", partner: true }
      ]
    }
  },

  kobletTil: ["en10-indigenous-peoples", "sf9-nasjonale-minoriteter", "en9-slavery", "en10-civil-rights", "en10-american-dream", "sf8-amerikanske-revolusjonen", "sf9-kolonialisme", "sf10-rasisme-diskriminering", "sf8-identitet-sosialisering"],

  kilder: [
    { tittel: "Store norske leksikon: amerikanske urfolk", url: "https://snl.no/amerikanske_urfolk" },
    { tittel: "Store norske leksikon: nordamerikanske urfolk", url: "https://snl.no/nordamerikanske_urfolk" },
    { tittel: "Store norske leksikon: indianer", url: "https://snl.no/indianer" },
    { tittel: "Store norske leksikon: reservat", url: "https://snl.no/reservat" },
    { tittel: "Store norske leksikon: amerikanske urfolkspråk", url: "https://snl.no/amerikanske_urfolkspr%C3%A5k" },
    { tittel: "NDLA: Native Americans Today (med lydfilen)", url: "https://ndla.no/nb/r/engelsk-sf/native-americans-today/cb2e92c856" },
    { tittel: "NDLA: Native Americans – Forced Removal", url: "https://ndla.no/nb/r/engelsk-sf/native-americans---forced-removal/9230916c32" },
    { tittel: "Bureau of Indian Affairs: Frequently Asked Questions", url: "https://www.bia.gov/frequently-asked-questions" },
    { tittel: "US Census Bureau: National Native American Heritage Month 2025", url: "https://www.census.gov/newsroom/facts-for-features/2025/aian-month.html" },
    { tittel: "National Museum of the American Indian", url: "https://americanindian.si.edu/" }
  ],

  kontroller: [
    "BIA og Census Bureau: 574 føderalt anerkjente stammer (2024/2025), 325 reservater (2025). Census 2020: 3,7 mill. AIAN alone, 9,7 mill. alone or in combination; 87 % bor utenfor «tribal statistical areas», 13 % på reservater/trust lands.",
    "SNL nordamerikanske urfolk (fri gjenbruk): befolket for 15 500–14 000 år siden, mulige eldre funn; Haudenosaunee: fem nasjoner + tuscarora 1722, rådet med 50 høvdinger, enstemmighet; Manhattan 1626; Pocahontas og John Rolfe.",
    "SNL amerikanske urfolkspråk: nær 300 språk nord for Mexico. Census/Krauss: rundt 150 språk er fortsatt i bruk; navajo ca. 170 000 talere.",
    "Trail of Tears: ca. 16 000 cherokeer, ca. 4 000 døde (1838–39). Wounded Knee 1890: 250–300 lakota drept. Dawes Act 1887: fra ca. 138 til ca. 48 mill. acres innen 1934.",
    "Internatskoler: Carlisle 1879 (Pratt). Innenriksdepartementets rapport 2024: minst 973 barn døde. Biden ba om unnskyldning 25.10.2024 (Gila River).",
    "Stemmerett: Indian Citizenship Act 1924; Arizona og New Mexico 1948, Utah 1957. Navajo Code Talkers: ca. 400. Alcatraz 20.11.1969–11.6.1971. Wounded Knee 1973: 71 dager.",
    "Washington Commanders (navnet droppet 2020, nytt navn 2022). Cleveland Guardians (2021). Deb Haaland innenriksminister 2021–2025.",
    "Lydfilen «Native Americans» (London Language Experience, NDLA, CC BY-SA 4.0, https://ndla.no/audio/1032) har utdaterte tall (2,8 mill., 562 stammer, «almost half» på reservater) – brukt med vilje i lytteoppgaven.",
    "H5P-en «A Native American Retrospective» og lydfilen «Ancestral Voices» (Claes Nordenskiold/NRK) er CC BY-NC-ND og inneholder vernede sitater og musikk – ikke brukt.",
    "Sjekk at kildelenkene fungerer, og oppdater tallene når nye tall kommer."
  ]
};
