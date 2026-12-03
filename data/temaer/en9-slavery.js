/* Tema: Slavery and Oppression (engelsk, 9. trinn)
   Formatering: se forklaringen øverst i sf8-industrielle-revolusjonen.js
   Laget desember 2026 som et stort tema i fem deler, med tekst på tre nivåer (lett / vanlig / utfordring).
   Erstatter slaveridelen av det gamle temaet en10-oppression. Fortsetter i en10-civil-rights (10. trinn).
   Faktagrunnlag: Store norske leksikon (slaveri, slavehandelen over Atlanterhavet, dansk-norsk slavehandel,
   Slavekysten, plantasje). Bare brukt som faktagrunnlag – all tekst er skrevet med egne ord.
   Vold og overgrep er omtalt kort og saklig.
   Bildene (data/bilder.js) har fri lisens: falt i det fri, CC0, CC BY eller CC BY-SA. */

window.LV = window.LV || {};
window.LV.tema = {
  id: "en9-slavery",
  fag: "engelsk",
  trinn: 9,
  sprak: "en",
  tittel: "Slavery and Oppression",

  ingress: "Between 1450 and 1850, at least 12.5 million Africans were forced onto ships and taken across the Atlantic Ocean to work as slaves in the Americas. They grew sugar, tobacco and cotton for customers in Europe – and ships from Denmark-Norway took part in the trade. But enslaved people never stopped resisting. They kept their culture alive, ran away, rose up in revolt and told their stories. Together with brave allies, they built a movement that finally ended slavery. In this topic, you will learn how the slave trade worked, what life was like for enslaved people, and who the men and women were who fought for freedom.",

  maal: [
    "explain what slavery and oppression mean, and how the Atlantic slave trade worked",
    "describe life on the plantations and the different ways enslaved people resisted",
    "explain Denmark-Norway's part in the slave trade",
    "present important people in the fight against slavery, such as Frederick Douglass, Harriet Tubman and Sojourner Truth",
    "explain how slavery ended in the USA, and discuss how slavery has affected the world up to today"
  ],

  startsporsmal: "What does it mean to be free? Make a list of five things you can do today that an enslaved person could not do.",

  avsnitt: [
    // =========================================================
    // PART 1: WHAT IS SLAVERY?
    // =========================================================
    {
      del: "What is slavery?",
      tittel: "Slavery and oppression",
      lett: [
        "A **slave** is a person who is **owned** by another person. Slaves have no freedom and no pay.",
        "Slaves could be **bought** and **sold** like things. Their children were also slaves.",
        "There has been slavery in many parts of the world, for thousands of years.",
        "**Oppression** means that a group with power treats another group unfairly for a long time.",
        "Today, slavery is **forbidden** all over the world."
      ],
      tekst: [
        "[[Slavery|slavery]] is a system where people are treated as property. An enslaved person is owned by someone else, can be bought and sold, and has to work without pay. In most slave systems, the children of enslaved people were also born as slaves.",
        "Slavery is very old. There were slaves in ancient Egypt, Greece and Rome, in the Viking Age – also in Scandinavia – and in many parts of Africa, Asia and the Middle East. But the Atlantic slave trade from Africa to the Americas was different in an important way: It was based on **race**. Almost all enslaved people in the Americas were Africans or had African ancestors, and the system was defended with the false idea that Black people were worth less than white people. This idea is called [[racism]].",
        "Slavery is one of the most extreme forms of [[oppression]]: when a group with power treats another group unfairly over a long time, through laws, violence and ideas. In 1948, the United Nations wrote in the Universal Declaration of Human Rights that nobody shall be held in slavery. Today, slavery is illegal in every country in the world."
      ],
      utfordring: [
        "Historians today often say [[enslaved person]] instead of **slave**. The reason is that «slave» can sound like a description of who a person is, while «enslaved person» reminds us that this was something that was done to a human being by others. In this topic, you will see both words.",
        "Oppression usually has three parts that work together: **laws** that give some people fewer rights, **violence or the threat of violence** that keeps the system in place, and **ideas** – such as racism – that make the system seem normal or even right to those who benefit from it. Look for all three as you read this topic.",
        "Slavery is not only history. The UN estimates that around 50 million people live in modern slavery today. You can read more about this in the last section."
      ],
      stoppOgTenk: "Why do you think people who benefited from slavery needed ideas like racism to defend it?"
    },

    // =========================================================
    // PART 2: THE ATLANTIC SLAVE TRADE
    // =========================================================
    {
      del: "The Atlantic slave trade",
      tittel: "Sugar, cotton and a hunger for workers",
      lett: [
        "After **1492**, Europeans took control of large areas in the Americas.",
        "They started big farms called **plantations**. They grew **sugar**, **tobacco**, **coffee** and later **cotton**.",
        "The plantations needed many workers. Most of the Native people had died from war and new diseases.",
        "So the Europeans brought people from **Africa** and forced them to work as slaves."
      ],
      tekst: [
        "After Christopher Columbus crossed the Atlantic in 1492, Spain and Portugal, and later Britain, France, the Netherlands and Denmark-Norway, took control of large areas in the Caribbean and the Americas. They set up huge farms called [[plantations|plantation]], where they grew crops that could be sold in Europe: sugar, tobacco, coffee, cocoa, indigo and later cotton.",
        "In Europe, sugar went from being a luxury for the rich to something ordinary people put in their tea, coffee, bread and jam. The demand seemed endless – and the plantations needed huge numbers of workers. At first, the Europeans forced Native Americans to work, but up to 90 percent of them died from war, European diseases and forced labour.",
        "The plantation owners then turned to Africa. Africans were forced to cross the ocean and work as slaves. Many of them had experience of farming, and they brought both knowledge and crops, such as rice and peanuts, with them to the Americas."
      ],
      utfordring: [
        "Sugar has been called «white gold». A Norwegian historian has estimated that every tonne of sugar cost one human life. Think about this the next time you see sugar in a shop: How do the things we buy connect us to people far away – then and now?",
        "The slave trade was driven by **demand**: Europeans wanted cheap sugar, tobacco and cotton, and the system delivered it at a terrible human cost. Can you think of goods today that are produced by people who work in very bad conditions? What responsibility do customers have?"
      ],
      stoppOgTenk: "Why did the plantation owners want so many workers?"
    },
    {
      del: "The Atlantic slave trade",
      tittel: "The triangular trade",
      lett: [
        "The slave trade is often called the **triangular trade**, because the ships sailed in a triangle.",
        "**1:** Ships sailed from **Europe** to **Africa** with guns, cloth and alcohol.",
        "**2:** In Africa, the goods were traded for **people**, who were taken across the ocean to the **Americas**.",
        "**3:** The ships sailed back to Europe with **sugar**, **cotton** and **tobacco**."
      ],
      tekst: [
        "The slave trade linked three continents. It is often called the [[triangular trade]], because many ships sailed in a triangle. On the first leg, ships sailed from European ports such as Liverpool, Bristol, Nantes or Copenhagen to West Africa, loaded with cotton cloth, guns, gunpowder, iron goods and alcohol. There, the goods were traded for enslaved Africans.",
        "On the second leg – the [[Middle Passage]] – the enslaved people were taken across the Atlantic to the Caribbean, Brazil or North America, where they were sold. On the third leg, the ships returned to Europe with sugar, rum, tobacco, coffee and cotton produced by enslaved workers.",
        "The trade made many people in Europe very rich: ship owners, merchants, bankers, insurance companies and plantation owners. Cities like Liverpool and Bristol grew because of it. Some historians argue that the profits helped to pay for the Industrial Revolution in Britain."
      ],
      utfordring: [
        "The word «triangle» makes the trade sound simple and tidy. In reality, many ships did not sail in a triangle at all. Most Danish-Norwegian ships, for example, sailed directly back and forth between Copenhagen or Norway and the Caribbean. The triangle is a model – a simplified picture that helps us understand – but it does not show everything.",
        "Notice how the model describes human beings as one of three types of «goods». Discuss what it does to our understanding of history when people are described in the same way as sugar and cotton."
      ]
    },
    {
      del: "The Atlantic slave trade",
      tittel: "Forts on the African coast",
      lett: [
        "The Europeans built **forts** along the coast of West Africa. Here they bought gold, ivory – and people.",
        "Most of the people were captured in **wars** between African states, and sold to the Europeans.",
        "Parts of the coast were given names after what Europeans bought there: the **Gold Coast** and the **Slave Coast**.",
        "The trade made some African kings rich. But large areas lost many young people."
      ],
      tekst: [
        "From the 1400s, European countries built forts and trading stations along the coast of West Africa. The Europeans gave parts of the coast names after the goods they bought there: the Pepper Coast, the Ivory Coast, the [[Gold Coast]] (today's Ghana) and the [[Slave Coast]] (today's Togo, Benin and western Nigeria). In the forts, captured people were held in dark rooms, sometimes for weeks, until a ship came.",
        "Europeans rarely went far inland themselves. Most of the enslaved people were captured in wars and raids by African states and traders and sold to the Europeans at the coast. Powerful kingdoms such as Dahomey, Oyo and Asante grew rich from the trade and were paid in cloth, alcohol, iron – and guns. The guns made the wars bigger, which led to even more prisoners being sold.",
        "For Africa, the consequences were huge. Millions of young men and women were taken away, and in many areas the population fell. Wars and fear became part of everyday life. Historians believe that the slave trade also made Africa weaker when European countries later colonised the continent at the end of the 1800s."
      ],
      utfordring: [
        "The fact that African rulers and traders took part is sometimes used to say that Europeans were not really to blame. Historians reject this. The trade was driven by European demand and European money, and Europeans built the ships, the forts and the plantations. At the same time, the history shows that people in Africa did not see themselves as «Africans» with shared interests – they belonged to different kingdoms and peoples, just as people in Europe did.",
        "Several of the forts can be visited today. Cape Coast Castle and Elmina Castle in Ghana are UNESCO World Heritage Sites, and so is the Danish-Norwegian fort Christiansborg in Accra. The «Door of No Return» in the forts has become a symbol of the slave trade. Discuss why it is important to preserve such places."
      ]
    },
    {
      del: "The Atlantic slave trade",
      tittel: "The Middle Passage",
      lett: [
        "The journey across the Atlantic Ocean is called the **Middle Passage**.",
        "It could take from six weeks to three months.",
        "The people were **chained** together and packed tightly below deck. There was little food and water, and many got sick.",
        "About **two million** people **died** on the way."
      ],
      tekst: [
        "The journey across the Atlantic is called the [[Middle Passage]], because it was the middle leg of the triangle. It could last from six weeks to three months. Enslaved people were chained together and packed as tightly as possible below deck, where there was almost no light or fresh air. Food and water were scarce, and diseases spread quickly. Men, women and children did not know where they were going or what would happen to them.",
        "Many refused to eat or tried to take back their freedom by revolting on board. The crews used harsh violence to keep control. Historians estimate that about two million people died during the crossing. Many sailors also died.",
        "When the ships arrived, the survivors were sold at [[auctions|auction]]. Families and people who had become friends on the journey were often split up and never saw each other again. The enslaved people were also given new names, as a way of taking away their old identity."
      ],
      utfordring: [
        "Historians know a lot about the slave trade because the traders kept careful records. A large database built by researchers contains information about more than 35,000 slave voyages. The estimate of 12.5 million people comes from these records. But the numbers do not tell us everything: If we include those who died in the wars, on the long marches to the coast and in the forts, the number of victims may have been twice as high.",
        "In 1788, British campaigners against the slave trade printed a drawing of the slave ship **Brookes**, showing how tightly people were packed on board. It was printed in thousands of copies and became one of the most powerful images of the campaign. Why do you think a simple drawing could change people's minds?",
        "One of the few people who described the Middle Passage from the inside was Olaudah Equiano, who was taken from what is today Nigeria as a child. You can read more about him later in this topic."
      ],
      stoppOgTenk: "Why do you think the traders gave the enslaved people new names?"
    },
    {
      del: "The Atlantic slave trade",
      tittel: "Denmark-Norway and the slave trade",
      lett: [
        "**Denmark-Norway** also took part in the slave trade.",
        "The kingdom had forts on the **Gold Coast** (today's Ghana) and three islands in the **Caribbean**: St. Thomas, St. John and St. Croix.",
        "About **100,000** Africans were taken across the ocean on Danish and Norwegian ships.",
        "Many **Norwegians** worked on the ships and in the colonies. Norwegian dried fish was sent as food for the slaves.",
        "In 1974, divers found the slave ship **Fredensborg** outside **Arendal**. Today you can learn about it at a museum there."
      ],
      tekst: [
        "In the 1600s and 1700s, Norway and Denmark were one kingdom: Denmark-Norway. The kingdom had forts on the [[Gold Coast]] in West Africa. The most important was **Christiansborg** near Accra, built in 1658. It also had three small colonies in the Caribbean: St. Thomas, St. John (St. Jan) and St. Croix – today the US Virgin Islands.",
        "It is estimated that about 100,000 Africans were taken across the Atlantic on Danish and Norwegian ships. Most were sold at auctions in Christiansted on St. Croix and put to work on sugar plantations. On St. Croix, four out of ten newly arrived Africans died within five years.",
        "Many Norwegians took part: as ship builders, captains, sailors, soldiers, priests, officials and plantation owners. Nine of the governors of the forts in Africa were Norwegian. Large amounts of Norwegian dried and salted fish were sent to the Caribbean as cheap food for the enslaved workers, and sugar was refined in factories in Copenhagen and Trondheim. In 1733, enslaved people on St. John rose up in one of the largest slave revolts in the Caribbean. It took the colonial government more than half a year to defeat it."
      ],
      utfordring: [
        "In 1768, the slave ship **Fredensborg** sank in a storm near Arendal on its way home to Copenhagen. All the crew survived. Divers found the wreck in 1974. The ship had carried 260 enslaved Africans from the Gold Coast to St. Croix before it sailed home with sugar and tobacco. The ship's log, the crew list – with many Norwegian names – and chains from the wreck are now part of the exhibition «Slavegjort» at the KUBEN museum in Arendal.",
        "In 1792, Denmark-Norway became the first country to pass a law against the transatlantic slave trade. But the law gave the plantation owners ten years to prepare. In those ten years, they bought more enslaved Africans than ever before. Slavery itself continued in the Danish West Indies until 1848, when it was ended out of fear of a large revolt. The plantation owners – not the enslaved people – were paid compensation.",
        "In 2013, the Caribbean countries' organisation CARICOM put Norway on a list of countries they want to discuss reparations with. Discuss: Does Norway have a responsibility today for what happened when Norway was part of Denmark-Norway?"
      ],
      stoppOgTenk: "Did you know that Norway took part in the slave trade? Why do you think this part of Norwegian history is less well known?"
    },

    // =========================================================
    // PART 3: LIFE IN SLAVERY
    // =========================================================
    {
      del: "Life in slavery",
      tittel: "Life on a plantation",
      lett: [
        "Most enslaved people worked on **plantations**.",
        "They worked from sunrise to sunset, often six days a week. In the busiest season, the working day could be **18 hours** long.",
        "**Overseers** watched them and punished them if they did not work hard enough.",
        "Enslaved people lived in small, simple **cabins**. They got little food and few clothes.",
        "Children had to start working when they were very young."
      ],
      tekst: [
        "Most enslaved Africans worked on [[plantations|plantation]]. Work on the sugar plantations in the Caribbean and Brazil was the hardest and most dangerous of all. Workers cleared forest, planted and cut sugar cane, and worked in hot mills and boiling houses. In the harvest season, the working day could last 18 hours. Death rates were so high that the plantation owners constantly had to buy new workers.",
        "The workers were organised in **gangs** and driven by an [[overseer]] with a whip. Punishments for working too slowly, for disobeying or for trying to escape were harsh. Enslaved people lived in small cabins, often with dirt floors, and received a little food – often corn, rice or salted fish – and simple clothes once or twice a year.",
        "Not all enslaved people worked in the fields. Some worked in the plantation owner's house as cooks, cleaners and nannies. Others were skilled craftspeople, such as carpenters and blacksmiths, or worked in the ports. But all of them could be sold at any time, and none of them were free."
      ],
      utfordring: [
        "Historians have pointed out that the plantations were run almost like factories. Work was divided into specialised tasks, the workers were tightly controlled, and the owners planned production, contracts and accounts carefully. In this way, the plantation was an early form of the industrial system that later spread to Europe – but built on forced labour.",
        "Many plantation owners never lived on their plantations. They lived as rich people in Britain, France or Denmark, while managers ran the plantations for them. Discuss how this distance may have made it easier for them to accept the system."
      ],
      stoppOgTenk: "Why do you think the plantation owners kept the enslaved people so tightly controlled?"
    },
    {
      del: "Life in slavery",
      tittel: "Slavery in the United States",
      lett: [
        "The first enslaved Africans came to the English colony of **Virginia** in **1619**.",
        "Slavery was most common in the **South** of the USA. There, slaves grew tobacco, rice and above all **cotton**.",
        "In **1860**, there were about **four million** enslaved people in the USA.",
        "Slaves were not allowed to learn to **read**. Families could be **sold apart**.",
        "In the **North**, slavery was slowly abolished after 1780."
      ],
      tekst: [
        "In 1619, a ship brought the first enslaved Africans to the English colony of Virginia. In the colonies that became the United States, enslaved people first grew tobacco in Virginia and rice in South Carolina. After 1793, a new machine, the **cotton gin**, made it much faster to clean cotton. Cotton became «king» in the South, and the number of enslaved people grew from about one million in 1800 to almost four million in 1860. By then, the USA produced most of the world's cotton – for the textile factories in Britain.",
        "Laws called **slave codes** controlled every part of life. In most Southern states, it was a crime to teach an enslaved person to read and write. Enslaved people could not testify against white people in court, could not travel without a pass, and their marriages had no legal protection. Families were often torn apart when owners sold a mother, a father or a child to pay a debt or make money. After 1808, it was illegal to bring new slaves from Africa, so the trade moved inside the USA: About one million people were sold from the old states in the east to the new cotton states further south and west.",
        "In the Northern states, slavery was slowly abolished after the American Revolution. More and more Northerners saw slavery as wrong, while the South depended on it. This conflict would finally lead to the American Civil War."
      ],
      utfordring: [
        "The Declaration of Independence from 1776 says that «all men are created equal». Yet the man who wrote it, Thomas Jefferson, owned more than 600 people during his life, and slavery was protected in the Constitution. How could the founders of the USA believe in freedom and still own slaves? Discuss what this tells us about the gap between ideals and reality.",
        "Why do you think the slave owners were so afraid of enslaved people learning to read? Read Frederick Douglass's text «Learning to Read and Write» in the Reading Room to find his answer."
      ],
      stoppOgTenk: "Why was it so important for slave owners to stop enslaved people from learning to read?"
    },
    {
      del: "Life in slavery",
      tittel: "Resistance every day",
      lett: [
        "Enslaved people found many ways to **resist** – to fight back.",
        "Some worked **slowly**, broke tools or pretended to be sick.",
        "They kept their **culture** alive through stories, music, dance and religion. Songs gave them hope.",
        "Many **ran away**. Some started their own free communities in forests and mountains.",
        "Some joined **revolts** against the slave owners."
      ],
      tekst: [
        "Enslaved people never accepted slavery. Their [[resistance]] took many forms. In everyday life, people worked slowly, «lost» or broke tools, pretended to be ill or took food. These small acts were dangerous, but they were a way of keeping some control over their own lives.",
        "Another form of resistance was to hold on to culture and identity. Enslaved people kept African traditions alive in music, dance, food, stories and religion, and mixed them with new traditions in the Americas. Many became Christians and found hope in the Bible's story of Moses leading the enslaved Israelites to freedom. Their songs, called [[spirituals|spiritual]], sometimes carried hidden messages about escape. This culture later shaped music styles like gospel, blues, jazz, samba and hip-hop.",
        "Many people ran away. In places with forests or mountains, such as Jamaica, Suriname and Brazil, escaped slaves built free communities. They were called [[maroons]]. And many times, enslaved people rose up in armed [[revolts|revolt]]. Most of them were crushed with great violence – but they showed that the enslaved would always fight for their freedom."
      ],
      utfordring: [
        "For a long time, history books described enslaved people mostly as victims. Today, historians put much more weight on how they resisted, survived and created a rich culture under terrible conditions. Discuss why it matters how we tell this story.",
        "Compare the everyday resistance of enslaved people with other forms of resistance you know about, for example during the German occupation of Norway in 1940–1945. What is similar? What is different?"
      ]
    },
    {
      del: "Life in slavery",
      tittel: "Revolution in Haiti",
      lett: [
        "**Haiti** was a French colony in the Caribbean. About **half a million** enslaved people worked there.",
        "In **1791**, they started a big **revolt**. Their most famous leader was **Toussaint Louverture**.",
        "In **1804**, Haiti became an **independent** country.",
        "It was the first country in the world to be founded by people who had freed themselves from slavery."
      ],
      tekst: [
        "In the 1700s, the French colony of Saint-Domingue – today's [[Haiti]] – was the richest colony in the world. About half a million enslaved people worked on more than 7,000 plantations, producing almost half of all the sugar and coffee sold in the world.",
        "In August 1791, inspired partly by the ideas of freedom and equality from the French Revolution, the enslaved people rose up. About 100,000 joined the revolt. One of the leaders was **Toussaint Louverture**, a formerly enslaved man who became a brilliant general. In 1794, the revolutionary government in France abolished slavery in all its colonies.",
        "But in 1802, Napoleon Bonaparte sent a large army to bring back slavery. Toussaint Louverture was captured and taken to France, where he died in prison in 1803. Still, the French army was defeated. On 1 January 1804, Haiti declared its independence. It was the only successful slave revolution in history, and the first country in the Americas where the majority of the population was of African origin."
      ],
      utfordring: [
        "Haiti's revolution frightened slave owners all over the Americas. The USA and the European powers refused to recognise the new country for many years, and in 1825 France forced Haiti to pay huge compensation to the former plantation owners in return for recognition. Haiti paid for more than a hundred years. Many historians see this as one important reason why Haiti is one of the poorest countries in the Western Hemisphere today.",
        "Compare the revolution in Haiti with the American Revolution (1776) and the French Revolution (1789). All three spoke of freedom. Which of them gave freedom to everyone?"
      ],
      stoppOgTenk: "Why do you think the revolution in Haiti frightened slave owners in other countries?"
    },

    // =========================================================
    // PART 4: THE FIGHT AGAINST SLAVERY
    // =========================================================
    {
      del: "The fight against slavery",
      tittel: "Abolition in Britain",
      lett: [
        "People who wanted to end slavery were called **abolitionists**.",
        "In Britain, a big movement started in **1787**. People signed **petitions** and stopped buying sugar from slave plantations.",
        "**Olaudah Equiano**, a former slave, wrote a book about his life. Many people read it.",
        "**William Wilberforce** fought against the slave trade in Parliament.",
        "Britain banned the slave trade in **1807** and slavery in **1833**."
      ],
      tekst: [
        "Towards the end of the 1700s, more and more people in Britain began to say that slavery was wrong. Many of them were Christians, especially Quakers and Methodists. In 1787, they started a society to end the slave trade. People who wanted to end slavery were called [[abolitionists|abolitionist]].",
        "The movement used many methods that are still used by campaigners today. They collected hundreds of thousands of signatures on [[petitions|petition]] to Parliament. They printed pamphlets and posters, like the drawing of the slave ship Brookes. Around 300,000 people stopped buying sugar from the Caribbean – an early example of a consumer [[boycott]]. The potter Josiah Wedgwood made a medallion showing an enslaved man in chains with the words «Am I not a man and a brother?», and people wore it as jewellery. Many women were active in the campaign, even though they could not vote.",
        "Formerly enslaved Africans played an important role. **Olaudah Equiano** had been taken from West Africa as a boy, but bought his freedom. In 1789, he published his autobiography, which became a bestseller, and he travelled around Britain to speak about the slave trade. In Parliament, the politician **William Wilberforce** fought for twenty years. In 1807, Britain finally banned the slave trade. In 1833, slavery itself was [[abolished|abolish]] in most of the British Empire."
      ],
      utfordring: [
        "When slavery was abolished in the British colonies, the government paid £20 million in compensation – not to the enslaved people, but to the slave owners, for the loss of their «property». It was a huge sum, about 40 percent of the government's yearly budget. The loan was so large that British taxpayers did not finish paying it back until 2015.",
        "Who should get the credit for ending slavery? For a long time, the story in Britain was mainly about Wilberforce and other white men in Parliament. Today, historians give more credit to the enslaved people's own revolts, to Black writers like Equiano and to the many ordinary people, including women, who joined the campaign. Discuss: Why might the story have been told differently in different times?"
      ]
    },
    {
      del: "The fight against slavery",
      tittel: "Frederick Douglass: the power of words",
      lett: [
        "**Frederick Douglass** was born as a slave in **Maryland** around **1818**.",
        "As a boy, he secretly learned to **read and write**. He knew that this was his way to freedom.",
        "In **1838**, he escaped to the North.",
        "He became a famous **speaker** and **writer**. He told people the truth about slavery.",
        "Later, he gave advice to President **Abraham Lincoln**."
      ],
      tekst: [
        "[[Frederick Douglass]] was born into slavery in Maryland around 1818. He never knew his exact birthday and hardly knew his mother. As a boy, he was sent to work for a family in the city of Baltimore, where the mistress of the house started to teach him the alphabet. When her husband found out, he stopped the lessons and said that learning would make Douglass unfit to be a slave. Douglass understood that reading was the path to freedom, and he secretly taught himself with help from white boys in the street.",
        "In 1838, at the age of twenty, he escaped by train and boat to New York, disguised as a sailor. He settled in Massachusetts and soon became one of the most powerful speakers in the abolitionist movement. In 1845, he published his autobiography, **Narrative of the Life of Frederick Douglass, an American Slave**. It became a bestseller. He later started his own newspaper, **The North Star**.",
        "In 1852, he gave a famous speech in which he asked what the Fourth of July – America's independence day – meant to an enslaved person. During the Civil War, he met President Lincoln several times and argued that Black men should be allowed to fight for the Union. He also fought for women's right to vote."
      ],
      utfordring: [
        "Some people who heard Douglass speak did not believe that such a skilled speaker could ever have been a slave. This was one reason why he wrote his autobiography, with names and places that could be checked. Discuss what this tells us about the prejudices he met even in the North.",
        "In the Reading Room on this website, you can read an extract from his autobiography («Learning to Read and Write») and his speech «What to the Slave Is the Fourth of July?». Choose one of them and analyse how Douglass uses language to persuade his audience."
      ],
      stoppOgTenk: "Why do you think Douglass saw reading and writing as «the pathway from slavery to freedom»?"
    },
    {
      del: "The fight against slavery",
      tittel: "Harriet Tubman and the Underground Railroad",
      lett: [
        "**Harriet Tubman** was born as a slave in Maryland around **1822**.",
        "In **1849**, she escaped to the North.",
        "Then she went back to the South again and again to help others escape. She helped about **70 people** to freedom.",
        "The secret network that helped slaves escape was called the **Underground Railroad**.",
        "During the Civil War, she worked as a **scout** and **spy** for the North."
      ],
      tekst: [
        "The [[Underground Railroad]] was not a real railway, and it was not under the ground. It was a secret network of people – both Black and white – who helped enslaved people escape from the South to the free Northern states or to Canada. The network used railway words as a code: The helpers who guided people were «conductors», safe houses were «stations», and the escaped people were «passengers». Historians believe that tens of thousands of people escaped this way.",
        "The most famous conductor was [[Harriet Tubman]]. She was born into slavery in Maryland around 1822 with the name Araminta Ross. As a teenager, she was badly injured when an overseer threw a heavy weight at another enslaved person and hit her in the head. In 1849, she escaped alone to Philadelphia, following the North Star at night.",
        "But Tubman did not stay safe in the North. Over the next ten years, she went back to Maryland about thirteen times and guided around 70 people to freedom, among them her own parents and brothers. She was never caught, and she later said that she never lost a single passenger. During the Civil War, she worked for the Union army as a cook, nurse, scout and spy. In 1863, she helped lead a raid on the Combahee River in South Carolina that freed more than 700 enslaved people."
      ],
      utfordring: [
        "In 1850, the US Congress passed the [[Fugitive Slave Act]]. It said that escaped slaves who were found in the free states had to be returned to their owners, and people who helped them could be punished. This made the Underground Railroad much more dangerous, and many escaped people moved on to Canada. Discuss: Was it right of Tubman and her helpers to break the law?",
        "Tubman was called «Moses» by many, after the Bible story of the man who led his people out of slavery. Why do you think this name was so meaningful to enslaved people?"
      ],
      stoppOgTenk: "Why do you think Harriet Tubman went back to the South again and again, even though she risked her life?"
    },
    {
      del: "The fight against slavery",
      tittel: "Sojourner Truth: a voice for freedom and women's rights",
      lett: [
        "**Sojourner Truth** was born as a slave in the state of **New York** around **1797**.",
        "In **1826**, she escaped with her baby daughter.",
        "She went to **court** to get her son back after he was sold illegally – and she **won**.",
        "She travelled around the USA and gave speeches against slavery and for **women's rights**."
      ],
      tekst: [
        "[[Sojourner Truth]] was born into slavery around 1797 in the state of New York, with the name Isabella Baumfree. Her first language was Dutch. She was sold several times as a child. In 1826, a year before slavery was to be abolished in New York, she escaped with her baby daughter.",
        "When she found out that her five-year-old son had been sold illegally to a plantation owner in Alabama, she went to court – and won. She was one of the first Black women in the USA to win a court case against a white man.",
        "In 1843, she took the name Sojourner Truth, because she believed that God had called her to travel around (to «sojourn») and speak the truth. She could not read or write, but she was a powerful speaker. She spoke against slavery and for women's rights, and she pointed out that Black women were oppressed both because of their race and because of their sex. In 1864, she met President Lincoln in the White House."
      ],
      utfordring: [
        "In 1851, Sojourner Truth gave a famous speech at a women's rights meeting in Akron, Ohio. The speech is known as «Ain't I a Woman?». But it was not recorded word for word. The best-known version was written down twelve years later by a white activist, who put the speech into a Southern dialect – even though Truth grew up in New York and spoke Dutch as her first language. An earlier newspaper report from 1851 gives a different version. This is a good example of why we must ask who has written down a source, and when.",
        "Sojourner Truth sold photographs of herself to earn money for her work, with the text «I sell the shadow to support the substance». Why do you think she wanted to control how she was shown in pictures?"
      ]
    },
    {
      del: "The fight against slavery",
      tittel: "Harriet Beecher Stowe and Uncle Tom's Cabin",
      lett: [
        "**Harriet Beecher Stowe** was a white writer from the North.",
        "In **1852**, she wrote a novel called **Uncle Tom's Cabin**. It tells the story of enslaved people and how they suffer.",
        "The book sold more copies than any other novel in the 1800s.",
        "It made many people in the North angry about slavery."
      ],
      tekst: [
        "[[Harriet Beecher Stowe]] (1811–1896) was a white teacher and writer from a religious family in the North. She was angry about the Fugitive Slave Act of 1850, and decided to write a story that would show people what slavery really meant.",
        "Her novel [[Uncle Tom's Cabin]] was published in 1852. It tells the story of Tom, an enslaved man who is sold away from his family, and of Eliza, a young mother who escapes across a frozen river with her son to save him from being sold. The book sold 300,000 copies in the USA in its first year, and it became the best-selling novel of the 1800s. It was translated into many languages – including Norwegian – and turned into plays.",
        "The novel made many people in the North feel, for the first time, what slavery meant for real families. In the South, it was hated and banned in some places. Some historians believe that the book helped to bring about the Civil War."
      ],
      utfordring: [
        "There is a famous story that Abraham Lincoln met Stowe in 1862 and called her «the little woman who wrote the book that started this great war». Historians have found no reliable source for these words – they were first written down by her family many years later. Discuss why such stories become popular, even when we cannot prove them.",
        "Today the novel is also criticised. Many of the Black characters are described with stereotypes, and the name «Uncle Tom» later became an insult for a Black person who is seen as too obedient to white people. Discuss: Can a book do good and harm at the same time?"
      ]
    },
    {
      del: "The fight against slavery",
      tittel: "John Brown: hero or terrorist?",
      lett: [
        "**John Brown** was a white man who hated slavery.",
        "He believed that slavery could only be ended with **violence**.",
        "In **1859**, he and a small group attacked a weapons store in **Harpers Ferry**, Virginia. He wanted to give guns to the slaves so they could rise up.",
        "The attack failed. Brown was caught and **executed**.",
        "Some people saw him as a hero. Others saw him as a criminal."
      ],
      tekst: [
        "[[John Brown]] (1800–1859) was a white abolitionist who had worked with the Underground Railroad. Unlike most abolitionists, he came to believe that slavery would never be ended by peaceful means. In 1856, during violent conflicts in Kansas over whether the new territory should allow slavery, Brown and his sons killed five men who supported slavery.",
        "In October 1859, Brown led a group of 21 men, both Black and white, in an attack on the federal weapons store at **Harpers Ferry** in Virginia. His plan was to give weapons to enslaved people and start a large uprising. But few joined him, and after two days the attack was stopped by soldiers. Several people on both sides were killed, among them two of Brown's sons.",
        "Brown was put on trial and hanged on 2 December 1859. In the North, many people saw him as a martyr who had given his life for the enslaved. In the South, he was seen as a terrorist, and his attack made many white Southerners believe that the North wanted to destroy their way of life. Just over a year later, the Civil War began."
      ],
      utfordring: [
        "Frederick Douglass knew John Brown well, but refused to join the attack, because he thought it was a trap with no chance of success. Harriet Tubman supported Brown, but did not take part. Compare the different methods used by abolitionists: speeches and books, the Underground Railroad, and armed attack. Which do you think were most effective?",
        "Is it ever right to use violence against an unjust system? Discuss John Brown's actions. You can compare with other examples, such as the slave revolt in Haiti or resistance movements during the Second World War."
      ],
      stoppOgTenk: "Was John Brown a hero or a terrorist – or can he be both? Give reasons."
    },

    // =========================================================
    // PART 5: FREEDOM – AND WHAT CAME AFTER
    // =========================================================
    {
      del: "Freedom – and what came after",
      tittel: "The Civil War and the end of slavery",
      lett: [
        "In **1860**, **Abraham Lincoln** was elected President. He was against the spread of slavery.",
        "Eleven Southern states left the USA. In **1861**, the **Civil War** started between the North and the South.",
        "In **1863**, Lincoln said that the slaves in the Southern states were **free**. About **180,000** Black soldiers fought for the North.",
        "The North won the war in **1865**. The same year, slavery was **abolished** in the whole USA.",
        "Today, many Americans celebrate the end of slavery on **19 June** – **Juneteenth**."
      ],
      tekst: [
        "By the 1850s, the USA was deeply divided. The South wanted slavery to spread to the new states in the West, while more and more people in the North wanted to stop it. In 1860, **Abraham Lincoln** from the new Republican Party was elected President. He was against the spread of slavery. Eleven Southern states left the [[Union]] and formed the Confederate States of America – the [[Confederacy]]. In April 1861, the [[Civil War]] began.",
        "At first, Lincoln said the war was about keeping the country together. But on 1 January 1863, he issued the [[Emancipation Proclamation]] – a declaration of [[emancipation]] – which declared that all enslaved people in the rebel states were free. Thousands of enslaved people fled to the Union army, and about 180,000 Black men fought as soldiers for the North. The war became a war against slavery.",
        "The Civil War was the bloodiest war in American history: More than 600,000 soldiers died. In April 1865, the South surrendered. A few days later, Lincoln was shot and killed. In December 1865, the 13th Amendment to the Constitution abolished slavery in the whole country. About four million people were free. On 19 June 1865, soldiers arrived in Galveston, Texas, and told the last enslaved people that they were free. This day, **Juneteenth**, became a national holiday in the USA in 2021."
      ],
      utfordring: [
        "The Emancipation Proclamation did not free a single person in the slave states that had stayed loyal to the Union, and it could not be enforced in the South until the Union army arrived. Some historians therefore say that it freed nobody on the day it was signed. Others say that it changed the meaning of the war completely. Discuss which view you find most convincing.",
        "Freedom on paper was not the end of the story. What happened to the four million freed people after 1865 – and why it took another hundred years before Black Americans got equal rights – is the subject of the topic «The Civil Rights Movement» for 10th grade."
      ],
      stoppOgTenk: "Why do you think about 180,000 Black men chose to fight for the North?"
    },
    {
      del: "Freedom – and what came after",
      tittel: "The legacy of slavery – and slavery today",
      lett: [
        "Slavery ended more than 150 years ago. But it still affects the world today.",
        "The **racism** that was used to defend slavery did not disappear. It led to new forms of **oppression**, like **segregation** in the USA and **apartheid** in South Africa.",
        "Museums and memorials help us remember the victims.",
        "There is still **modern slavery** in the world. The UN says about **50 million** people live in modern slavery today."
      ],
      tekst: [
        "Slavery ended in the British Empire in the 1830s, in the USA in 1865 and in Brazil, the last country in the Americas, in 1888. But the consequences did not end. The racist ideas that had been used to defend slavery lived on and were used to defend new forms of oppression: [[segregation]] and the Jim Crow laws in the American South, and later [[apartheid]] in South Africa. Many descendants of enslaved people still have less money, land and power than others.",
        "In recent years, many countries have started to talk more openly about their part in slavery. Museums such as the International Slavery Museum in Liverpool and the National Museum of African American History and Culture in Washington, D.C., tell the history. In Norway, the exhibition about the slave ship Fredensborg in Arendal does the same. In several countries, statues of slave traders have been discussed – and some have been taken down.",
        "Slavery is illegal everywhere today, but it still exists. The UN's International Labour Organization estimates that around 50 million people live in [[modern slavery]]: forced to work in factories, fishing boats, farms or private homes, forced into marriage or trapped by debts they can never pay. The UN has made 2 December the International Day for the Abolition of Slavery."
      ],
      utfordring: [
        "In 2020, protesters in Bristol pulled down a statue of the slave trader Edward Colston and threw it into the harbour. Some people said this was the right thing to do; others said it was vandalism or an attempt to erase history. The statue is now in a museum. Discuss: What should happen to statues of people who took part in the slave trade?",
        "Some countries and organisations argue that the countries that profited from slavery should pay [[reparations]] – compensation – to the descendants of enslaved people. Others say that people today cannot be held responsible for what happened hundreds of years ago. What arguments can you find on both sides?",
        "Continue the story: In the 10th-grade topics «The Civil Rights Movement» and «Apartheid», you can follow how the fight against racism continued in the USA and in South Africa."
      ],
      stoppOgTenk: "Why is it important to remember the history of slavery today?"
    }
  ],

  tidslinje: [
    { dato: "1444", tekst: "Portugal builds a fort in West Africa to buy gold and slaves." },
    { dato: "1492", tekst: "Christopher Columbus crosses the Atlantic. Europeans begin to take control of the Americas." },
    { dato: "1450–1850", tekst: "At least 12.5 million Africans are taken across the Atlantic." },
    { dato: "1619", tekst: "The first enslaved Africans arrive in the English colony of Virginia." },
    { dato: "1658", tekst: "Denmark-Norway builds the fort Christiansborg on the Gold Coast (today's Ghana)." },
    { dato: "1672", tekst: "Denmark-Norway takes control of St. Thomas in the Caribbean. St. John follows in 1718." },
    { dato: "1700s", tekst: "The peak of the slave trade: about 6.5 million people are taken across the ocean in this century alone." },
    { dato: "1733", tekst: "A large slave revolt on St. John. Denmark-Norway buys St. Croix from France." },
    { dato: "1768", tekst: "The Danish-Norwegian slave ship Fredensborg sinks near Arendal." },
    { dato: "1776", tekst: "The American Declaration of Independence says that «all men are created equal»." },
    { dato: "1787", tekst: "A society to end the slave trade is founded in Britain." },
    { dato: "1788", tekst: "The drawing of the slave ship Brookes is printed and spread." },
    { dato: "1789", tekst: "Olaudah Equiano publishes his autobiography." },
    { dato: "1791", tekst: "The slave revolution in Haiti begins." },
    { dato: "1792", tekst: "Denmark-Norway passes a law against the slave trade, to take effect in 1803." },
    { dato: "1793", tekst: "The cotton gin is invented. Cotton becomes «king» in the American South." },
    { dato: "1804", tekst: "Haiti becomes independent – the first country founded after a slave revolution." },
    { dato: "1807", tekst: "Britain bans the slave trade. The USA follows in 1808." },
    { dato: "1826", tekst: "Sojourner Truth escapes with her baby daughter." },
    { dato: "1833", tekst: "Britain abolishes slavery in most of its empire." },
    { dato: "1838", tekst: "Frederick Douglass escapes to the North." },
    { dato: "1845", tekst: "Douglass publishes his autobiography." },
    { dato: "1848", tekst: "Slavery is abolished in the Danish West Indies." },
    { dato: "1849", tekst: "Harriet Tubman escapes to Philadelphia." },
    { dato: "1850", tekst: "The Fugitive Slave Act makes it a crime to help escaped slaves in the USA." },
    { dato: "1852", tekst: "Harriet Beecher Stowe publishes Uncle Tom's Cabin." },
    { dato: "1859", tekst: "John Brown attacks Harpers Ferry and is executed." },
    { dato: "1860", tekst: "About four million people live in slavery in the USA. Abraham Lincoln is elected President." },
    { dato: "1861–1865", tekst: "The American Civil War." },
    { dato: "1 January 1863", tekst: "The Emancipation Proclamation." },
    { dato: "19 June 1865", tekst: "Enslaved people in Galveston, Texas, are told that they are free (Juneteenth)." },
    { dato: "December 1865", tekst: "The 13th Amendment abolishes slavery in the USA." },
    { dato: "1888", tekst: "Brazil is the last country in the Americas to abolish slavery." },
    { dato: "1917", tekst: "Denmark sells its Caribbean islands to the USA." },
    { dato: "1948", tekst: "The UN's Universal Declaration of Human Rights says that no one shall be held in slavery." },
    { dato: "2021", tekst: "Juneteenth becomes a national holiday in the USA." }
  ],

  personer: [
    { navn: "Olaudah Equiano", levde: "c. 1745–1797", rolle: "Writer and abolitionist", tekst: "He was taken from West Africa as a child and enslaved, but bought his freedom. His autobiography from 1789 became a bestseller and was an important weapon in the British campaign against the slave trade." },
    { navn: "Toussaint Louverture", levde: "1743–1803", rolle: "Leader of the Haitian Revolution", tekst: "He was born into slavery and became the most famous leader of the revolution in Haiti. He was captured by the French and died in prison in France, a few months before Haiti became independent." },
    { navn: "William Wilberforce", levde: "1759–1833", rolle: "British politician", tekst: "He led the fight against the slave trade in the British Parliament for twenty years. Britain banned the slave trade in 1807, and slavery was abolished just after his death in 1833." },
    { navn: "Sojourner Truth", levde: "c. 1797–1883", rolle: "Abolitionist and women's rights activist", tekst: "Born into slavery in New York, she escaped with her baby daughter in 1826 and won a court case to get her son back. She travelled around the USA and spoke against slavery and for women's rights." },
    { navn: "Harriet Beecher Stowe", levde: "1811–1896", rolle: "Writer", tekst: "Her novel Uncle Tom's Cabin (1852) showed readers how slavery tore families apart. It became the best-selling novel of the 1800s and made many people in the North oppose slavery." },
    { navn: "Frederick Douglass", levde: "c. 1818–1895", rolle: "Abolitionist, speaker and writer", tekst: "He secretly learned to read as an enslaved boy and escaped in 1838. He became the most famous Black speaker and writer of his time, published his own newspaper and advised President Lincoln." },
    { navn: "Harriet Tubman", levde: "c. 1822–1913", rolle: "Underground Railroad conductor", tekst: "She escaped from slavery in 1849 and went back about thirteen times to lead around 70 people to freedom. During the Civil War, she was a scout and spy for the Union army." },
    { navn: "John Brown", levde: "1800–1859", rolle: "Radical abolitionist", tekst: "He believed that slavery could only be ended by force. His attack on Harpers Ferry in 1859 failed, and he was executed. He was seen as a martyr in the North and a terrorist in the South." },
    { navn: "Abraham Lincoln", levde: "1809–1865", rolle: "President of the USA 1861–1865", tekst: "He led the North during the Civil War and issued the Emancipation Proclamation in 1863. He was killed in April 1865, a few days after the war ended." }
  ],

  ord: {
    "slavery": "slaveri – a system where people are owned by others and forced to work without pay.",
    "enslaved person": "slavegjort person – a person who has been made a slave by others.",
    "oppression": "undertrykkelse – when a group with power treats another group unfairly over a long time.",
    "racism": "rasisme – the idea that some people are worth more than others because of their skin colour or origin.",
    "plantation": "plantasje – a large farm where one crop, like sugar or cotton, is grown for sale.",
    "triangular trade": "trekanthandelen – the trade between Europe, Africa and the Americas, where ships often sailed in a triangle.",
    "Gold Coast": "Gullkysten – the European name for the coast of today's Ghana.",
    "Slave Coast": "Slavekysten – the European name for the coast of today's Togo, Benin and western Nigeria.",
    "Middle Passage": "mellompassasjen – the terrible journey across the Atlantic for enslaved Africans.",
    "overseer": "oppsynsmann – a person who watched the enslaved workers and punished them.",
    "auction": "auksjon – a public sale where people bid; enslaved people were sold this way.",
    "resistance": "motstand – actions to fight back against oppression.",
    "revolt": "opprør – when a group rises up against those in power.",
    "maroons": "maroner – escaped slaves who built free communities in forests and mountains.",
    "spiritual": "spiritual – a religious song created by enslaved African Americans.",
    "Haiti": "Haiti – a country in the Caribbean that became independent after a slave revolution in 1804.",
    "abolitionist": "abolisjonist – a person who wanted to abolish (end) slavery.",
    "abolish": "avskaffe – to officially end something, for example a law or a system.",
    "petition": "underskriftskampanje / opprop – a document signed by many people to ask for change.",
    "boycott": "boikott – refusing to buy or use something as a protest.",
    "Frederick Douglass": "Frederick Douglass – a formerly enslaved man who became a famous speaker and writer against slavery.",
    "Harriet Tubman": "Harriet Tubman – a formerly enslaved woman who led many people to freedom on the Underground Railroad.",
    "Underground Railroad": "den underjordiske jernbanen – a secret network that helped enslaved people escape to freedom.",
    "Fugitive Slave Act": "loven om rømte slaver – a law from 1850 that said escaped slaves had to be sent back to their owners.",
    "Sojourner Truth": "Sojourner Truth – a formerly enslaved woman who spoke for the end of slavery and for women's rights.",
    "Harriet Beecher Stowe": "Harriet Beecher Stowe – the white writer of the anti-slavery novel Uncle Tom's Cabin.",
    "Uncle Tom's Cabin": "Onkel Toms hytte – the novel from 1852 that made many Northerners oppose slavery.",
    "John Brown": "John Brown – a white abolitionist who tried to start a slave uprising with an armed attack in 1859.",
    "Civil War": "borgerkrigen – the war between the Northern and Southern states in the USA (1861–1865).",
    "Union": "Unionen – the Northern states during the Civil War.",
    "Confederacy": "Konføderasjonen – the eleven Southern states that left the USA in 1860–1861.",
    "Emancipation Proclamation": "frigjøringserklæringen – Lincoln's declaration from 1863 that enslaved people in the rebel states were free.",
    "emancipation": "frigjøring – the act of setting someone free.",
    "segregation": "segregering / raseskille – keeping people apart because of their race.",
    "apartheid": "apartheid – the system of racial segregation in South Africa from 1948 to 1994.",
    "reparations": "erstatning – money or other compensation for a wrong that has been done.",
    "modern slavery": "moderne slaveri – forced labour, forced marriage, debt bondage and human trafficking today."
  },

  sammendrag: [
    "Slavery means that people are owned by others and forced to work without pay. It is one of the most extreme forms of oppression.",
    "Between 1450 and 1850, at least 12.5 million Africans were taken across the Atlantic to work on plantations in the Americas. About two million died on the way.",
    "The triangular trade linked Europe, Africa and the Americas, and made many Europeans rich.",
    "Denmark-Norway had forts on the Gold Coast and colonies in the Caribbean, and about 100,000 Africans were taken across the ocean on Danish and Norwegian ships.",
    "Life on the plantations was hard and brutal, but enslaved people resisted in many ways – from working slowly to running away and revolting.",
    "In 1804, Haiti became the first country founded after a successful slave revolution.",
    "Abolitionists in Britain and the USA used petitions, boycotts, books and speeches. Britain banned the slave trade in 1807 and slavery in 1833.",
    "Frederick Douglass, Harriet Tubman and Sojourner Truth escaped from slavery and fought for the freedom of others. Harriet Beecher Stowe's novel and John Brown's attack made the conflict sharper.",
    "The Civil War (1861–1865) ended slavery in the USA, and about four million people became free.",
    "The racism behind slavery led to new forms of oppression, and modern slavery still exists today."
  ],

  oppgaver: {
    1: {
      finn: [
        "How many Africans were taken across the Atlantic between 1450 and 1850?",
        "What did the enslaved people grow on the plantations? Name three crops.",
        "What were the three parts of the triangular trade?",
        "Which three islands in the Caribbean belonged to Denmark-Norway?",
        "What happened in Haiti in 1791 and 1804?",
        "What was the Underground Railroad?",
        "When was slavery abolished in Britain and in the USA?"
      ],
      forsta: [
        "Explain in your own words what slavery means.",
        "Explain why the plantation owners wanted workers from Africa.",
        "Explain why it was forbidden for enslaved people to learn to read."
      ],
      diskuter: [
        { tekst: "Which person in this topic do you admire the most? Why?", partner: true },
        { tekst: "Why do you think many people in Norway do not know that Denmark-Norway took part in the slave trade?", partner: true }
      ]
    },
    2: {
      finn: [
        "Find four different ways enslaved people resisted slavery.",
        "Find three methods the British abolitionists used to change people's minds.",
        "Make a short fact file about Frederick Douglass, Harriet Tubman and Sojourner Truth: born, escaped, what they did."
      ],
      forsta: [
        "Explain how Norway took part in the slave trade, even though most decisions were made in Copenhagen.",
        "Explain why the Middle Passage was so dangerous.",
        "Explain why the revolution in Haiti was so important.",
        "Explain what the Fugitive Slave Act was, and how it affected the Underground Railroad."
      ],
      diskuter: [
        { tekst: "Was it right for Harriet Tubman and the Underground Railroad to break the law?", partner: true },
        { tekst: "Was John Brown a hero or a terrorist?", partner: true },
        "Should the slave owners have been paid compensation when slavery ended? Who should have been paid instead?"
      ]
    },
    3: {
      finn: [
        "Compare two of the abolitionists in this topic. What did they have in common, and how were their methods different?",
        "Use at least three sections to explain how slavery was connected to the economy of Europe."
      ],
      forsta: [
        "Explain how laws, violence and ideas worked together to keep slavery in place. Use examples from the topic.",
        "Explain why the story of how slavery ended has been told differently in different times."
      ],
      diskuter: [
        "Who did most to end slavery: the enslaved people themselves, the abolitionists or the politicians? Discuss, using examples.",
        "Should countries that profited from slavery, including Norway, pay reparations today? Present arguments for and against.",
        "Uncle Tom's Cabin changed many people's minds, but it is also criticised for its stereotypes. Discuss whether a text can do both good and harm.",
        "Exam practice: Write a good problem statement (problemstilling) for an oral presentation about slavery or one of the abolitionists. Then write three main points and find one source for each."
      ]
    }
  },

  kobletTil: ["en10-civil-rights", "en10-apartheid", "sf9-kolonialisme", "sf8-amerikanske-revolusjonen", "sf8-franske-revolusjonen", "sf10-rasisme-diskriminering", "sf10-fn-menneskerettigheter", "en9-british-empire"],

  kilder: [
    { tittel: "Store norske leksikon: slaveri", url: "https://snl.no/slaveri" },
    { tittel: "Store norske leksikon: slavehandelen over Atlanterhavet", url: "https://snl.no/slavehandelen_over_Atlanterhavet" },
    { tittel: "Store norske leksikon: dansk-norsk slavehandel", url: "https://snl.no/dansk-norsk_slavehandel" },
    { tittel: "Store norske leksikon: Slavekysten", url: "https://snl.no/Slavekysten" },
    { tittel: "Store norske leksikon: plantasje", url: "https://snl.no/plantasje" },
    { tittel: "Norgeshistorie.no: Slaveri hjemme og ute", url: "https://www.norgeshistorie.no/" },
    { tittel: "KUBEN, Arendal: exhibitions (Enslaved / Slavegjort)", url: "https://www.kubenarendal.no/opplev-paa-kuben/english/exhibitions/" },
    { tittel: "National Museums Liverpool: Slavery histories", url: "https://liverpoolmuseums.org.uk/slavery-histories" },
    { tittel: "National Museum of African American History and Culture", url: "https://nmaahc.si.edu/" },
    { tittel: "NDLA: From Slavery to Civil Rights", url: "https://ndla.no/nb/r/engelsk-sf/from-slavery-to-civil-rights/cc1cc3e9b1" }
  ],

  kontroller: [
    "SNL: minst 12,5 mill. skipet ut 1450–1850; ca. 2 mill. døde under overfarten; ca. 6,5 mill. på 1700-tallet; over 40 % til Brasil; 3–4 % til USA/Canada før 1808.",
    "Dansk-norsk: ca. 100 000; Christiansborg 1658; St. Thomas 1672, St. Jan 1718, St. Croix kjøpt 1733; opprøret på St. Jan 1733 (over et halvt år); 40 % av nyankomne døde innen fem år; ni norske guvernører/kommandanter; forordning 1792 med virkning fra 1803; slaveriet opphevet 1848; solgt til USA 1917; CARICOM 2013.",
    "Fredensborg: SNL (dansk-norsk) sier vraket ble funnet 1974 og at skipet forliste «mer enn 200 år tidligere»; SNL-artikkelen om Atlanterhavshandelen sier 1756, men skipet forliste i desember 1768 (vi bruker 1768). 260 slaver, 250 fat råsukker, 1500 baller tobakk.",
    "Haiti: over 7000 plantasjer, ca. en halv million slaver; opprør 1791 (ca. 100 000); Frankrike opphever slaveriet 1794; Toussaint arrestert 1802, død 1803; uavhengig 1.1.1804; erstatningskrav fra Frankrike 1825.",
    "USA: 1619; 1 mill. slaver 1800 → 4 mill. 1860; bomullsandel over 60 %; import forbudt 1808; ca. 1 mill. solgt innenlands; bomullsrensemaskin 1793.",
    "Storbritannia: selskap 1787; Brookes-plakaten 1788; Equiano 1789; sukkerboikott ca. 300 000; slavehandel forbudt 1807; slaveri opphevet 1833 (virkning 1834); erstatning £20 mill. (nedbetalt 2015).",
    "Douglass: f. ca. 1818, rømte 3.9.1838, Narrative 1845, The North Star 1847, tale 5.7.1852. Tubman: f. ca. 1822, rømte 1849, ca. 13 turer / ca. 70 personer, Combahee 2.6.1863 (over 700 frigjort), død 1913. Truth: f. ca. 1797, rømte 1826, rettssak 1828, navnet 1843, Akron 1851 (Gage-versjonen 1863), møtte Lincoln 1864, død 1883.",
    "Stowe: Uncle Tom's Cabin 1852, 300 000 solgt i USA første år. Lincoln-sitatet er ikke belagt i samtidige kilder. John Brown: Pottawatomie 1856 (fem drept), Harpers Ferry 16.–18.10.1859 (21 mann), hengt 2.12.1859.",
    "Borgerkrigen: ca. 180 000 svarte soldater i unionshæren; over 600 000 døde (nyere anslag ca. 750 000); emansipasjonserklæringen 1.1.1863; Juneteenth 19.6.1865, føderal helligdag 2021; 13. grunnlovstillegg ratifisert 6.12.1865. Brasil 1888.",
    "ILO 2022/2023: ca. 50 mill. i moderne slaveri (28 mill. tvangsarbeid, 22 mill. tvangsekteskap). FN-dagen 2. desember. Colston-statuen i Bristol veltet 7.6.2020.",
    "Sjekk at kildelenkene fungerer."
  ]
};
