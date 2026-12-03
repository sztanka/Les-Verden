/* Tema: India (engelsk, 9. trinn)
   Formatering: se forklaringen øverst i sf8-industrielle-revolusjonen.js
   Utvidet desember 2026 til et stort tema i seks deler med tekst på tre nivåer (lett / vanlig / utfordring),
   med vekt på britisk kolonitid («the jewel in the crown»), frigjøringskampen og Mahatma Gandhi.
   Faktagrunnlag: Store norske leksikon (Indias historie, Oversikt over Indias historie, East India Company,
   Det indiske opprøret av 1857, Kongresspartiet, Mahatma Gandhi, ikkevold, pasifisme, Jawaharlal Nehru,
   Indira Gandhi). Bare brukt som faktagrunnlag – all tekst er skrevet med egne ord.
   Taler er omtalt, ikke sitert i lengre utdrag. Vold er omtalt kort og saklig, med vekt på steder og minnesmerker.
   Bildene (data/bilder.js) har fri lisens: falt i det fri, CC0, CC BY eller CC BY-SA. */

window.LV = window.LV || {};
window.LV.tema = {
  id: "en9-india",
  fag: "engelsk",
  trinn: 9,
  sprak: "en",
  tittel: "India – the World’s Largest Democracy",

  ingress: "India has more people than any other country in the world. It is home to hundreds of languages, several major religions, enormous cities and quiet villages, and one of the fastest-growing economies on Earth. For almost two hundred years, India was ruled by Britain and was called «the jewel in the crown» of the British Empire. Then a thin man in homespun clothes, Mahatma Gandhi, showed the world that an empire could be challenged without weapons. In this topic, you will learn how Britain took control of India, how Indians won their freedom, and how India became the largest democracy in the world.",

  maal: [
    "describe India’s geography, people, languages and religions",
    "explain how Britain took control of India, and why India was called «the jewel in the crown»",
    "describe the struggle for independence, with special focus on Mahatma Gandhi, non-violent resistance and the Salt March",
    "explain what happened when India became independent and was divided in 1947",
    "discuss opportunities and challenges for India as a democracy and a growing world power, and what role English plays in India today"
  ],

  startsporsmal: "Write down everything you associate with India. Then compare your list with a partner’s. Are your associations similar? Where do you think they come from – films, food, news, school or people you know?",

  avsnitt: [
    // =========================================================
    // PART 1: LAND AND PEOPLE
    // =========================================================
    {
      del: "Land and people",
      tittel: "A subcontinent",
      lett: [
        "India is a very **big** country in South Asia. It is often called a **subcontinent**.",
        "In the north are the **Himalayas**, the highest mountains in the world.",
        "Big rivers, like the **Ganges**, flow across wide plains.",
        "Every summer, the **monsoon** brings heavy rain. Farmers need the rain for their crops."
      ],
      tekst: [
        "India is so large that it is often called a [[subcontinent]]. In the north, the Himalayas – the highest mountains in the world – form a wall between India and China. Great rivers like the Ganges and the Indus flow from the mountains across wide, fertile plains. In the south, the land is surrounded by the Indian Ocean.",
        "Much of India’s climate is controlled by the [[monsoon]]. From June to September, warm winds bring heavy rain from the ocean. Farmers depend on the monsoon for their crops, but too much rain can cause floods, and too little can cause drought. Today, climate change is making the weather in India more extreme, with record heatwaves in the cities."
      ],
      utfordring: [
        "The name «India» comes from the river Indus. One of the world’s first great civilisations, the Indus Valley civilisation, grew up along this river more than 4,500 years ago, with planned cities, drains and toilets. Today, most of the Indus river runs through Pakistan.",
        "The word «subcontinent» is often used about the whole region, which today includes India, Pakistan, Bangladesh, Nepal, Bhutan and Sri Lanka. Until 1947, much of this area was ruled by Britain as one colony. Keep this in mind when you read about partition later in this topic."
      ]
    },
    {
      del: "Land and people",
      tittel: "1.4 billion people",
      lett: [
        "India has more than **1.4 billion** people. That is more than any other country in the world.",
        "Half of all Indians are **under 30** years old.",
        "There are **22** official languages and hundreds of other languages in India.",
        "Most Indians are **Hindus**, but India also has around **200 million Muslims**, as well as Christians, Sikhs, Buddhists and Jains."
      ],
      tekst: [
        "In 2023, India passed China and became the country with the largest population in the world: more than 1.4 billion people. That is about 260 times the population of Norway. Half of all Indians are under 30 years old. Cities like Mumbai, Delhi, Kolkata and Bengaluru have grown into enormous **megacities**, but about two out of three Indians still live in the countryside.",
        "India is also one of the most diverse countries on Earth. The constitution recognises 22 official languages, and hundreds more are spoken. Hindi is the most widely spoken language. Most Indians are Hindus, but India also has around 200 million Muslims – one of the largest Muslim populations in the world – as well as Christians, Sikhs, Buddhists and Jains. Four of the world’s religions – Hinduism, Buddhism, Jainism and Sikhism – were born in India."
      ],
      utfordring: [
        "India’s motto is often described as «unity in diversity». How does a country with so many languages, religions and ways of life hold together? Some say the answer is democracy and the constitution; others point to shared history, cricket and Bollywood films. As you read this topic, look for things that have united – and divided – Indians.",
        "Compare with Norway: How many languages are official in Norway? Which minority languages and religions do we have? What do you think is the biggest challenge of governing a very diverse country?"
      ],
      stoppOgTenk: "How do you think a country with so many languages and religions manages to stay together?"
    },

    // =========================================================
    // PART 2: THE JEWEL IN THE CROWN
    // =========================================================
    {
      del: "The jewel in the crown",
      tittel: "A rich land",
      lett: [
        "Before the British came, India was one of the **richest** places in the world.",
        "From 1526, large parts of India were ruled by the **Mughal emperors**. They built the famous **Taj Mahal**.",
        "India made the best **cotton cloth** in the world. It also had **spices** like pepper and cinnamon.",
        "European traders wanted to buy these goods. They came to India by ship."
      ],
      tekst: [
        "For thousands of years, India was famous for its riches. From 1526, large parts of the subcontinent were ruled by the Muslim [[Mughal]] emperors. Their courts were among the richest in the world, and they built magnificent palaces, mosques and tombs. The most famous is the **Taj Mahal** in Agra, built by Emperor Shah Jahan in the 1600s as a tomb for his wife.",
        "Around 1700, India produced about a quarter of everything that was made in the world – about as much as all of Europe together. Indian weavers made the finest cotton and silk cloth anywhere, and Indian spices, such as pepper, cinnamon and cardamom, were worth a fortune in Europe. Words like «pyjamas», «shampoo», «bungalow», «jungle» and «cot» came into English from Indian languages.",
        "In 1498, the Portuguese sailor Vasco da Gama found the sea route around Africa to India. After that, traders from Portugal, the Netherlands, France, Britain – and Denmark-Norway – competed to get a share of the rich trade."
      ],
      utfordring: [
        "Denmark-Norway also had a small trading colony in India: **Tranquebar** (Tharangambadi) on the south-east coast, from 1620 to 1845. The Danish-Norwegian Asiatic Company made large profits from tea, silk and spices. You can still see the old Danish fort there today.",
        "In 1700, India produced around 25 percent of the world’s goods. When the British left in 1947, the share was around 4 percent. Keep these numbers in mind as you read the next sections. What do you think happened?"
      ]
    },
    {
      del: "The jewel in the crown",
      tittel: "The East India Company",
      lett: [
        "In **1600**, a group of London merchants started the **East India Company**.",
        "At first, the company only wanted to **trade**. It bought cotton, tea and spices.",
        "But the company got its **own army**. In **1757**, it won the **Battle of Plassey** and took control of Bengal.",
        "Step by step, a private **company** came to rule most of India."
      ],
      tekst: [
        "In 1600, Queen Elizabeth I gave a group of London merchants the right to all English trade with Asia. Their company was called the [[East India Company]]. At first, it built trading stations in places like Bombay (Mumbai), Madras (Chennai) and Calcutta (Kolkata), and bought cotton, silk, indigo, saltpetre, tea and spices.",
        "In the 1700s, the Mughal empire grew weaker, and India was divided between many local rulers. The company built up its own army of Indian soldiers, called [[sepoys|sepoy]], led by British officers. In 1757, the company’s commander **Robert Clive** won the **Battle of Plassey** in Bengal – partly by bribing one of the enemy’s generals. After this, the company collected taxes from millions of people in Bengal.",
        "Bit by bit, through wars, treaties and tricks, the company took control of most of India. By 1800, its private army was twice as large as the British army. A trading company had become the ruler of a whole subcontinent."
      ],
      utfordring: [
        "Many historians use the East India Company as an example of what can happen when a business gets too much power. It had its own army, collected taxes, made its own laws and fought its own wars – while its main purpose was to make a profit for its shareholders in London. The British Parliament became more and more worried and passed laws to control it.",
        "In 1770, a terrible famine hit Bengal, and up to a third of the population may have died. The company continued to collect taxes during the famine. Discuss: Who should be responsible when a company rules a country?"
      ],
      stoppOgTenk: "What problems can arise when a company has its own army?"
    },
    {
      del: "The jewel in the crown",
      tittel: "The rebellion of 1857",
      lett: [
        "In **1857**, many Indian soldiers rose up against the British. This is called the **Indian Rebellion**.",
        "One reason was a rumour that new gun cartridges were greased with **cow and pig fat**. This offended both Hindus and Muslims.",
        "But many Indians were also angry about British rule and new taxes.",
        "The British beat down the rebellion with great force. Then the **British government** took over from the company."
      ],
      tekst: [
        "In May 1857, Indian soldiers in the company’s army rose up in the town of Meerut and marched to Delhi. The spark was a rumour about new rifle cartridges. Soldiers had to bite them open, and it was said that they were greased with fat from cows, which are holy to Hindus, and pigs, which Muslims are not allowed to eat. Many believed the British were trying to destroy their religions.",
        "But the anger went much deeper. Many Indian princes had lost their lands to the company, farmers suffered under high taxes, and many felt that the British did not respect Indian traditions. The [[rebellion]] spread across northern India. One of its famous leaders was **Rani Lakshmibai** of Jhansi, a queen who fought on horseback against the British and was killed in battle in 1858. She is still a national hero in India.",
        "Both sides committed terrible acts of violence. After more than a year of fighting, the British won. In 1858, the British government took over direct rule of India from the East India Company. This period of British rule, from 1858 to 1947, is called the [[British Raj]] (raj means «rule»)."
      ],
      utfordring: [
        "In Britain, the events of 1857 were long called the «Indian Mutiny» – a mutiny is when soldiers refuse to obey their officers. Many Indians call it the **First War of Independence**. Discuss what the different names tell us about how the two sides saw what happened. Which name would you use?",
        "After 1857, the British changed their policy. They became more careful about interfering with religion, but they also kept Indians and British more strictly apart, and they recruited soldiers from groups they saw as «loyal». The British also became more aware of the differences between Hindus and Muslims – and some historians argue that they used these differences to «divide and rule»."
      ]
    },
    {
      del: "The jewel in the crown",
      tittel: "«The jewel in the crown»",
      lett: [
        "India was the most **important** colony in the British Empire. It was called **«the jewel in the crown»**.",
        "In **1877**, **Queen Victoria** became **Empress of India**.",
        "India gave Britain **money**, **cotton**, **tea** and **soldiers**. British factories sold their goods in India.",
        "A few thousand British officials ruled more than **300 million** Indians."
      ],
      tekst: [
        "In 1877, Queen Victoria was proclaimed **Empress of India** at a huge ceremony in Delhi. India was now the most important part of the British Empire – [[the jewel in the crown]]. India was larger and had more people than all the other British colonies together.",
        "India mattered to Britain in many ways. It produced raw materials such as cotton, jute, indigo and opium, and later huge amounts of **tea** from new plantations in Assam and Darjeeling. At the same time, it was a giant market for cotton cloth from British factories. Indian taxes paid for the British administration in India and for its army. The **Indian Army** was one of the largest in the world, and it fought for Britain across the empire – and in both world wars.",
        "Amazingly, the whole country was run by a very small group of British people. About a thousand top officials in the **Indian Civil Service** governed more than 300 million Indians, with help from Indian clerks, soldiers and police officers, and from more than 500 Indian princes who ruled their own states under British control. The head of British India was called the [[Viceroy]]."
      ],
      utfordring: [
        "Britain’s position as a world power depended heavily on India. The British fought wars, built the Suez Canal route and took control of other colonies, such as Egypt and Aden, partly to protect the route to India. Some historians say that without India, the British Empire would not have been a world empire at all. Explain how losing India in 1947 changed Britain’s place in the world.",
        "How could so few people rule so many? Think about the role of Indian soldiers, officials and princes, about education in English, and about the idea – spread by the British themselves – that British rule was good for India."
      ],
      stoppOgTenk: "Why do you think India was called «the jewel in the crown»?"
    },
    {
      del: "The jewel in the crown",
      tittel: "Life under the Raj: good or bad?",
      lett: [
        "The British built **railways**, **schools**, **universities** and **courts** in India.",
        "**English** became the language of government and higher education.",
        "But India was ruled mostly for **Britain’s benefit**. British cloth from factories pushed out Indian weavers.",
        "During **famines**, millions of Indians died, while food was still sent out of the country.",
        "Indians had **no say** in how their country was governed."
      ],
      tekst: [
        "Defenders of the Raj point to what the British built. By 1947, India had more than 50,000 kilometres of railways, one of the largest networks in the world. The British built ports, telegraph lines, canals, universities and a system of courts and laws. **English** became the language of government and higher education, and a new class of English-educated Indians grew up. Many of the leaders of the freedom struggle were trained as lawyers in Britain.",
        "But critics point out that all this was built mainly to serve Britain. The railways were planned to move cotton and other raw materials to the ports, and soldiers to wherever they were needed. Cheap cloth from British factories ruined millions of Indian weavers, and India went from being a great producer of goods to a supplier of raw materials. Indians paid high taxes, but had almost no say in how the money was used.",
        "The worst consequences were the [[famines|famine]]. In the Great Famine of 1876–1878, between 5 and 10 million people died, while grain was still exported. In 1943, during the Second World War, around three million people died in the Bengal famine. Historians debate how much the British were to blame, but most agree that British policies made the famines much worse."
      ],
      utfordring: [
        "The debate about whether the British Empire was «good» or «bad» for India is still alive – both in Britain and in India. In a 2014 poll, more Britons said they were proud of the empire than ashamed of it. In India, the politician and writer Shashi Tharoor became famous for a speech and a book arguing that Britain owes India reparations. Find arguments on both sides, and discuss: Can you weigh railways against famines?",
        "Think about the word «modernisation». The British often said that they were bringing progress to India. Who decides what counts as progress? And who should pay the price for it?"
      ],
      stoppOgTenk: "Do you think British rule did more good or more harm in India? Give reasons."
    },

    // =========================================================
    // PART 3: THE STRUGGLE FOR FREEDOM
    // =========================================================
    {
      del: "The struggle for freedom",
      tittel: "The Indian National Congress",
      lett: [
        "In **1885**, educated Indians started a political party: the **Indian National Congress**.",
        "At first, they only asked for **more rights** inside British India.",
        "Later, many wanted India to be **free**. Some wanted to use violence, but most wanted peaceful methods.",
        "In **1906**, Indian Muslims started their own party, the **Muslim League**."
      ],
      tekst: [
        "In 1885, a group of English-educated Indian lawyers, teachers and journalists founded the [[Indian National Congress]], often just called **Congress**. At first, its members were polite and moderate. They asked for more Indians in the government and the civil service, and for lower taxes – not for independence.",
        "Gradually, the demands grew stronger. In 1905, the British divided the large province of Bengal into two parts, one with a Hindu majority and one with a Muslim majority. Many Indians saw this as a way to weaken the national movement. They answered with the first big [[boycott]] of British goods, called [[swadeshi]] («of our own country»): People burned British cloth and bought Indian products instead. The division of Bengal was reversed in 1911.",
        "In 1906, Muslim leaders founded the All-India [[Muslim League]] to protect the interests of Muslims, who were a minority in India. In the beginning, Congress and the League sometimes worked together. Later, the conflict between them would decide India’s future."
      ],
      utfordring: [
        "Congress was divided between «moderates», who wanted slow reforms through negotiation, and «extremists», who wanted self-rule as quickly as possible and were willing to use stronger methods. One of the most famous leaders of the second group, Bal Gangadhar Tilak, declared that self-rule was his birthright. Compare this with the debates between moderate and radical voices in other freedom movements you know, such as the Civil Rights Movement.",
        "In the First World War (1914–1918), about 1.3 million Indian soldiers served for Britain, and more than 70,000 died. Many Indians expected self-rule as a reward. Instead, the British passed new laws that allowed them to imprison people without trial. Explain why this made many Indians lose faith in British promises."
      ]
    },
    {
      del: "The struggle for freedom",
      tittel: "Gandhi: from lawyer to Mahatma",
      lett: [
        "**Mohandas Gandhi** was born in **1869** in western India.",
        "He studied law in **London** and became a lawyer.",
        "In **1893**, he went to **South Africa**. There, he was thrown off a train because he was not white.",
        "In South Africa, he developed a new way to fight injustice: **non-violent resistance**.",
        "In **1915**, he came back to India. People started to call him **Mahatma** – «great soul»."
      ],
      tekst: [
        "[[Mahatma Gandhi]] was born Mohandas Karamchand Gandhi on 2 October 1869 in Porbandar in western India. His father was the chief minister of a small princely state. At 18, Gandhi went to London to study law. He was a shy young man who dressed in English suits and tried hard to fit in.",
        "In 1893, he went to South Africa to work for an Indian trading company. Soon after he arrived, he was thrown off a train at Pietermaritzburg because a white passenger objected to sharing a first-class carriage with him. The night he spent in the cold waiting room changed his life. He stayed in South Africa for 21 years and led the Indian community in its struggle against racist laws.",
        "In South Africa, Gandhi developed a method he called **satyagraha** – «holding on to the truth» or «truth force». It meant resisting unjust laws openly and without violence, and accepting the punishment. Thousands of Indians went to prison. When he returned to India in 1915, he was already famous. The poet Rabindranath Tagore and others called him **Mahatma**, «great soul». Gandhi himself did not like the title."
      ],
      utfordring: [
        "Gandhi changed a lot during his life. The young lawyer in a suit became a man who wore only a simple loincloth and shawl of homespun cotton, ate a simple vegetarian diet and lived in an **ashram**, a community where everybody shared the work, including cleaning toilets. Why do you think he chose to live and dress so simply? Think about both his personal beliefs and his political message.",
        "Gandhi’s time in South Africa is also debated. In his early years there, he wrote about Black Africans with racist words and fought mainly for the rights of Indians, not for all non-white people. Some say he changed his views later; others say this side of him should not be hidden. Discuss: Can a person be a great hero and still have serious flaws?"
      ],
      stoppOgTenk: "Why do you think the night in the waiting room at Pietermaritzburg changed Gandhi’s life?"
    },
    {
      del: "The struggle for freedom",
      tittel: "Amritsar 1919: a turning point",
      lett: [
        "On **13 April 1919**, thousands of people gathered in a park called **Jallianwala Bagh** in the city of **Amritsar**.",
        "A British general ordered his soldiers to **shoot** at the unarmed crowd.",
        "Hundreds of people were killed.",
        "After this, many Indians decided that India had to be **free**. Today there is a memorial in the park."
      ],
      tekst: [
        "In April 1919, there was unrest in the Punjab after protests against the new laws that allowed imprisonment without trial. On 13 April, a large crowd – many of them pilgrims and families celebrating a spring festival – gathered in **Jallianwala Bagh**, a walled garden in the city of Amritsar. Public meetings had been banned, but many did not know.",
        "The British general Reginald Dyer marched in with soldiers, blocked the main exit and ordered them to open fire on the unarmed crowd without warning. The shooting went on for about ten minutes. According to the British, 379 people were killed; Indian estimates said more than a thousand. Many more were wounded.",
        "The [[Amritsar massacre]] shocked India. Dyer was removed from his post, but many in Britain praised him as the man who had «saved India». For millions of Indians, it showed that British rule rested on force. Many who had trusted the British now demanded full independence. Today, Jallianwala Bagh is a national memorial, and the bullet marks in the walls can still be seen."
      ],
      utfordring: [
        "The poet Rabindranath Tagore, who had won the Nobel Prize in Literature in 1913, gave back the knighthood the British king had given him, in protest. Gandhi, who had supported Britain during the First World War, now turned against British rule completely. Explain why one event can change people’s minds so strongly.",
        "No British government has ever made a formal apology for the massacre. In 2013, Prime Minister David Cameron called it «deeply shameful», and in 2019 Prime Minister Theresa May expressed «deep regret». Discuss the difference between regret and an apology. Why do you think it matters to many Indians?"
      ],
      stoppOgTenk: "Why do you think the massacre made so many Indians demand independence?"
    },
    {
      del: "The struggle for freedom",
      tittel: "Non-cooperation and the spinning wheel",
      lett: [
        "In **1920**, Gandhi asked all Indians to **stop cooperating** with the British.",
        "People left British schools, courts and jobs. They **boycotted** British cloth.",
        "Gandhi spun his own thread on a **spinning wheel** every day. He asked everyone to wear homespun cloth called **khadi**.",
        "The spinning wheel became a **symbol** of the freedom struggle. Congress put it in the middle of its flag."
      ],
      tekst: [
        "In 1920, Gandhi became the leader of Congress and turned it into a mass movement of millions, not just educated city people. He launched the [[non-cooperation]] movement. His idea was simple: British rule only worked because Indians cooperated with it. If Indians stopped working for the British, buying British goods and using British institutions, the Raj could not continue.",
        "Indians left government jobs, boycotted British courts, schools and elections, and – above all – boycotted British cloth. Huge bonfires of foreign cloth were lit across India. Gandhi spun cotton thread on a small **spinning wheel**, the **charkha**, every day, and asked all Indians to wear [[khadi]], homespun cloth. This gave work to poor villagers and hit British factories, but it was also a symbol: India could be self-reliant.",
        "In 1922, a crowd in the village of Chauri Chaura attacked a police station, and 22 policemen were killed. Gandhi was shocked. He immediately called off the whole movement, because he felt that Indians were not yet ready for truly non-violent action. Soon after, he was arrested and sentenced to six years in prison."
      ],
      utfordring: [
        "Many Congress leaders were angry that Gandhi stopped the movement in 1922, just when it seemed to be at its strongest. Was it right to call off a whole national campaign because of violence in one village? What does this decision tell us about how Gandhi saw the relationship between goals and methods?",
        "Compare the cloth boycott in India with the bus boycott in Montgomery (1955–1956) and the sugar boycott in Britain against slavery in the 1790s. What made these boycotts effective? Can you think of consumer boycotts today?"
      ]
    },
    {
      del: "The struggle for freedom",
      tittel: "The Salt March",
      lett: [
        "The British had a **monopoly** on salt. Indians were not allowed to make their own salt, and they had to pay a **tax** on it.",
        "Everybody needs salt – especially in a hot country. So the salt tax hit the **poorest** people hardest.",
        "On **12 March 1930**, Gandhi started to walk to the sea with **78 followers**.",
        "They walked about **385 kilometres** in **24 days**. Thousands joined them along the way.",
        "On **6 April 1930**, at the beach in **Dandi**, Gandhi picked up a lump of salt. He had **broken the law** – peacefully.",
        "After this, millions of Indians made salt and broke the law. About **60,000** were arrested."
      ],
      tekst: [
        "In 1929, Congress declared that its goal was **purna swaraj** – complete independence. But how could an unarmed people challenge the British Empire? Gandhi chose a surprising target: **salt**. Under British law, only the government could produce and sell salt, and everybody had to pay a tax on it. Salt is something everybody needs, rich and poor, Hindu and Muslim – and in the Indian heat, people need a lot of it. Many Congress leaders thought the idea was strange. But Gandhi knew that everybody would understand it.",
        "On 12 March 1930, Gandhi, now 60 years old, left his ashram near Ahmedabad with 78 carefully chosen followers. They walked about 385 kilometres to the village of **Dandi** on the coast. Every day, Gandhi spoke to crowds in the villages they passed. Journalists from all over the world followed the march, and newsreels showed it in cinemas. After 24 days, on the morning of 6 April, Gandhi waded into the sea, walked up the beach and picked up a lump of natural salt. With this small act, he had broken the law.",
        "The [[Salt March]] started a wave of [[civil disobedience]] across India. Millions of people made salt from seawater, sold it illegally and boycotted British goods. Women played a big role: The poet **Sarojini Naidu** led a peaceful protest at the Dharasana salt works after Gandhi was arrested. Lines of unarmed volunteers walked towards the police, who beat them with steel-tipped sticks; the volunteers did not hit back. An American journalist described the scene, and his report was printed in hundreds of newspapers. About 60,000 people were arrested, including Gandhi himself."
      ],
      utfordring: [
        "The Salt March is often called one of the most effective protests in history. Explain why. Think about: the choice of salt as a symbol, the long walk that built up attention day by day, the role of the media, the discipline of non-violence, and the way the British were forced to choose between letting people break the law and arresting thousands of peaceful people.",
        "The salt tax was not removed in 1930, and India did not get independence for another seventeen years. Some say that the Salt March therefore failed. Others say that it changed everything, because it showed the world – and Indians themselves – that British rule had lost its moral authority. In 1931, Gandhi was invited to London for talks with the British government, as the representative of the Indian people. Which view do you agree with?",
        "In 1930, the American magazine Time named Gandhi «Man of the Year». Find the route of the Salt March on a map of India. Why do you think Gandhi chose to walk rather than take the train?"
      ],
      stoppOgTenk: "Why do you think Gandhi chose something as ordinary as salt?"
    },
    {
      del: "The struggle for freedom",
      tittel: "Quit India and the Second World War",
      lett: [
        "In **1939**, the Second World War started. Britain declared that India was at war too – without asking Indians.",
        "About **2.5 million** Indian soldiers fought for Britain in the war.",
        "In **1942**, Gandhi demanded that the British **«Quit India»** – leave India at once.",
        "Gandhi and the other Congress leaders were put in **prison**.",
        "Some Indians, led by **Subhas Chandra Bose**, fought against the British together with Japan."
      ],
      tekst: [
        "When the Second World War broke out in 1939, the Viceroy declared that India was at war with Germany – without asking any Indian leaders. Congress was against fascism and Nazism, but refused to support the war unless India was promised independence. Even so, about 2.5 million Indians volunteered for the army. It was the largest volunteer army in history, and Indian soldiers fought in North Africa, Italy and Burma.",
        "In August 1942, as Japanese armies came close to India’s eastern border, Congress launched the [[Quit India]] movement. Gandhi called on the British to leave India at once and told Indians to «do or die» for freedom. The British answered within hours: Gandhi, Nehru and almost all the Congress leaders were arrested, and many stayed in prison until the end of the war. There were strikes, protests and sabotage across India, and the British crushed the movement by force. During the war, Gandhi’s wife Kasturba died while they were both in prison.",
        "Not all Indians believed in non-violence. **Subhas Chandra Bose**, a former Congress leader, escaped from India and formed the **Indian National Army** with Japanese support, to fight the British. Meanwhile, the Muslim League, led by **Muhammad Ali Jinnah**, grew stronger while the Congress leaders were in prison. In 1940, the League had demanded a separate homeland for Muslims: **Pakistan**."
      ],
      utfordring: [
        "The Second World War made Britain weak and deeply in debt. At the same time, Indian soldiers, sailors and officials were less and less willing to support British rule; in 1946, there was even a mutiny in the Royal Indian Navy. Explain why it became almost impossible for Britain to hold on to India after 1945.",
        "Subhas Chandra Bose is a hero to many Indians, even though he worked with Nazi Germany and Japan. Discuss: Is it acceptable to cooperate with a terrible regime if you are fighting for your own country’s freedom? Compare with other examples you know about from the Second World War."
      ]
    },
    {
      del: "The struggle for freedom",
      tittel: "Gandhi’s ideas – and his critics",
      lett: [
        "Gandhi had three big ideas: **ahimsa** (non-violence), **satyagraha** (truth force) and **swaraj** (self-rule).",
        "He believed that you should **never hate** your enemy, but you should never obey an unjust law either.",
        "He fought for the rights of the **«untouchables»**, the lowest group in the caste system.",
        "His ideas inspired **Martin Luther King** in the USA and **Nelson Mandela** in South Africa.",
        "But Gandhi also had **critics**, both then and now."
      ],
      tekst: [
        "Gandhi’s ideas grew out of Hinduism and Jainism, but also from the Bible’s Sermon on the Mount and from writers like the Russian Leo Tolstoy and the American Henry David Thoreau. Three ideas were central. [[Ahimsa]] means non-violence – not harming any living being, in actions, words or thoughts. [[Satyagraha]] means holding on to the truth: resisting injustice openly and without violence, and being willing to suffer rather than make others suffer. [[Swaraj]] means self-rule – not only political independence, but also that every person and every village should be able to govern themselves.",
        "For Gandhi, the struggle against the British was connected to a struggle against injustice inside Indian society. He fought against discrimination of the people who were called «untouchables», the lowest group in the caste system, and called them **Harijans**, «children of God». He fought for unity between Hindus and Muslims, and he wanted women to take part in public life. He used fasting – refusing to eat – as a political weapon, and his fasts sometimes stopped riots.",
        "Gandhi’s methods spread around the world. Martin Luther King studied Gandhi and visited India in 1959. Nelson Mandela called Gandhi an inspiration, even though the ANC later turned to armed struggle. In Norway, the philosophers **Arne Næss** and **Johan Galtung** wrote about Gandhi’s political ethics, and his ideas influenced peace research and environmental thinking."
      ],
      utfordring: [
        "Gandhi had strong critics. The lawyer **B. R. Ambedkar**, who was himself born an «untouchable», said that Gandhi wanted to improve the caste system instead of abolishing it, and that the name «Harijan» was patronising. In 1932, Gandhi went on a hunger strike against a British plan to give the «untouchables» their own separate seats in elections, and forced Ambedkar to give up the demand. Ambedkar never forgave him. Many [[Dalits|Dalit]] (as most people from these castes call themselves today) see Ambedkar, not Gandhi, as their hero.",
        "Others criticised Gandhi for being against modern industry, for his strict views on sex and family life, and – as you have read – for his early views on Black Africans. Revolutionary Indians felt that his non-violence was too weak. And many Muslims felt that Congress, despite Gandhi’s words, was a Hindu party.",
        "Gandhi was nominated for the **Nobel Peace Prize** five times, but never received it. In 1989, when the Dalai Lama received the prize, the Norwegian Nobel Committee said that it was partly in tribute to the memory of Gandhi. Discuss why the committee in Oslo may have hesitated to give the prize to Gandhi while he was alive."
      ],
      stoppOgTenk: "Do you think non-violent resistance can work against any kind of government? Why or why not?"
    },

    // =========================================================
    // PART 4: FREEDOM AND PARTITION
    // =========================================================
    {
      del: "Freedom and partition",
      tittel: "Midnight, 15 August 1947",
      lett: [
        "After the war, Britain was **weak** and could not keep India any longer.",
        "But Hindus and Muslims could not agree. The Muslim League wanted a **separate Muslim country**.",
        "On **15 August 1947**, India became **independent**. At the same time, the country was **divided** into **India** and **Pakistan**.",
        "This is called **partition**. Millions of people had to **flee** across the new borders. There was terrible violence.",
        "**Jawaharlal Nehru** became India’s first **prime minister**."
      ],
      tekst: [
        "In 1945, a new Labour government came to power in Britain. It had decided that India should be free. But Congress and the Muslim League could not agree on how. Congress wanted one united India; Jinnah and the Muslim League feared that Muslims would be oppressed in a country with a large Hindu majority, and demanded Pakistan. In 1946, there were deadly riots between Hindus and Muslims in Calcutta and other places.",
        "In early 1947, the last Viceroy, **Lord Mountbatten**, arrived in India. He decided to move quickly. A British lawyer who had never been to India before was given about five weeks to draw the new borders through the provinces of Punjab and Bengal. At midnight between 14 and 15 August 1947, India became independent, and Pakistan was created in two parts, West Pakistan and East Pakistan (today’s Bangladesh). In a famous speech to the parliament in Delhi that night, the new prime minister **Jawaharlal Nehru** spoke of India waking up to life and freedom while the world slept.",
        "The [[partition]] led to one of the largest migrations in history. Between 10 and 20 million people became [[refugees|refugee]]: Hindus and Sikhs to India, Muslims to Pakistan. Trains, villages and refugee columns were attacked, and women were abducted. Estimates of the number of dead range from 200,000 to two million. Gandhi did not take part in the celebrations. He was in Calcutta, trying to stop the violence through fasting and prayer."
      ],
      utfordring: [
        "Historians still argue about who was to blame for partition. Some blame the British for «divide and rule» and for leaving too quickly. Others point to Jinnah and the Muslim League, or to Congress leaders who did not take Muslim fears seriously enough. Many say that all three share the responsibility. What do you think?",
        "Partition still affects South Asia. India and Pakistan have fought several wars, especially over Kashmir, and both countries now have nuclear weapons. In 1971, East Pakistan broke away and became Bangladesh. Families who were split in 1947 often never saw each other again. You can experience a story from these days in the interactive story about Zara on this website.",
        "Gandhi had said that India would only be divided over his dead body. Why do you think he did not manage to stop partition, even though he was the most respected leader in India?"
      ],
      stoppOgTenk: "Why do you think the partition of India led to so much violence?"
    },
    {
      del: "Freedom and partition",
      tittel: "The death of Gandhi",
      lett: [
        "After independence, Gandhi kept on working for **peace** between Hindus and Muslims.",
        "In **January 1948**, he stopped eating to make people stop fighting in Delhi.",
        "On **30 January 1948**, he was **shot and killed** in Delhi by a Hindu nationalist. He was 78 years old.",
        "Millions of people all over the world mourned him.",
        "Today, the place where his body was **cremated**, **Raj Ghat** in Delhi, is a memorial."
      ],
      tekst: [
        "Gandhi spent the months after independence trying to stop the violence. In Calcutta, his fast helped to calm the riots. In January 1948, he went on his last fast in Delhi, to make Hindus, Sikhs and Muslims stop attacking each other, and to make the Indian government pay money it owed to Pakistan. After six days, leaders from all communities promised to keep the peace, and he ate again.",
        "Some Hindu nationalists hated Gandhi. They felt that he had been too friendly to Muslims and had allowed India to be divided. On the evening of 30 January 1948, as Gandhi walked to his daily prayer meeting in a garden in Delhi, a Hindu nationalist stepped forward and shot him three times. Gandhi died within minutes. He was 78 years old.",
        "Nehru told the nation on the radio that the light had gone out of their lives. Hundreds of thousands followed the funeral procession, and Gandhi’s body was cremated at **Raj Ghat** by the river Yamuna in Delhi. Today, the spot is a simple black stone platform with an eternal flame. Visiting heads of state from all over the world come there to lay flowers. Gandhi’s birthday, 2 October, is a national holiday in India and the UN’s International Day of Non-Violence."
      ],
      utfordring: [
        "It is a tragic paradox that the world’s most famous apostle of non-violence died a violent death – not at the hands of the British, but of a fellow Hindu. What does Gandhi’s death tell us about the forces that tore India apart in 1947–1948?",
        "Gandhi is still called the «Father of the Nation» in India, and his picture is on every Indian banknote. But his legacy is also used in political debates today, and some groups even celebrate his killer. Discuss why historical figures often become symbols that different groups fight over."
      ]
    },

    // =========================================================
    // PART 5: THE WORLD'S LARGEST DEMOCRACY
    // =========================================================
    {
      del: "The world’s largest democracy",
      tittel: "A new republic",
      lett: [
        "**Jawaharlal Nehru** was India’s first prime minister from **1947** to **1964**.",
        "India got a new **constitution** in **1950**. The leader of the work was **B. R. Ambedkar**.",
        "The constitution says that **all citizens are equal**. It banned discrimination based on **caste**.",
        "India became a **democracy** and a **secular** state: The state does not favour any religion."
      ],
      tekst: [
        "[[Jawaharlal Nehru]] had studied at Harrow and Cambridge in England and was Gandhi’s closest political ally. As prime minister from 1947 until his death in 1964, he built India as a [[democracy]] with free elections, a [[secular]] state where all religions were equal, and a planned economy with big state-owned factories, dams and universities. In foreign policy, India chose not to take sides in the Cold War and became a leader of the **non-aligned** countries.",
        "On 26 January 1950, India’s new [[constitution]] came into force, and India became a republic. 26 January is now celebrated as Republic Day. The constitution was written by a committee led by **B. R. Ambedkar**. All adult citizens, men and women, rich and poor, could vote – at a time when most Indians could not read or write. To help them, every party got a picture symbol on the ballot paper.",
        "The constitution made all citizens equal and banned discrimination based on [[caste]]. The caste system is an old social system that divides people into groups by birth. Ambedkar made sure that the constitution reserved places in parliament, universities and government jobs for people from the lowest castes and for tribal peoples. Although caste discrimination is illegal, it still affects many people’s lives, especially in rural areas."
      ],
      utfordring: [
        "Many experts in 1947 believed that India was too poor, too divided and too uneducated to survive as a democracy. Many other new countries that became independent after the Second World War soon became dictatorships. India did not. Discuss what may explain this.",
        "Ambedkar later converted to Buddhism together with hundreds of thousands of his followers, as a protest against the caste system in Hinduism. Today he is one of the most admired people in India, and statues of him stand in villages all over the country. Why do you think he is such an important symbol for Dalits?"
      ]
    },
    {
      del: "The world’s largest democracy",
      tittel: "Indira Gandhi and the Emergency",
      lett: [
        "**Indira Gandhi** was Nehru’s daughter. She was not related to Mahatma Gandhi.",
        "In **1966**, she became India’s first **female prime minister**.",
        "From **1975** to **1977**, she ruled with **emergency powers**. Opponents were put in prison, and newspapers were censored.",
        "In **1977**, the voters threw her out in an election. Democracy survived.",
        "She came back to power in 1980, and was killed in **1984**."
      ],
      tekst: [
        "[[Indira Gandhi]], Nehru’s only child, became prime minister in 1966 – one of the first women in the world to lead a country. (She was not related to Mahatma Gandhi; she got the name from her husband.) She was a strong and popular leader. In 1971, India won a war against Pakistan that led to the creation of Bangladesh, and her government started the «Green Revolution» that made India self-sufficient in food.",
        "In 1975, a court found her guilty of breaking election rules. Instead of stepping down, she declared a [[state of emergency]]. For 21 months, she ruled with almost unlimited power. Opposition leaders and tens of thousands of others were arrested without trial, newspapers were censored, and millions of poor men were sterilised in a brutal population programme.",
        "In 1977, she called an election – and lost. For the first time, Congress was voted out of power, and the Indian people had shown that they would defend their democracy. Indira Gandhi won the next election in 1980. In 1984, after she sent the army into the Golden Temple in Amritsar, the holiest place of the Sikhs, to remove armed separatists, she was killed by two of her own Sikh bodyguards. In the following days, thousands of Sikhs were killed in riots in Delhi."
      ],
      utfordring: [
        "The Emergency (1975–1977) is seen as the darkest period of Indian democracy. But it also shows something important: When the voters got the chance, they removed the leader who had taken away their freedom. Discuss what this tells us about the strength and weakness of democracy.",
        "Indian politics has often been dominated by one family: Nehru, his daughter Indira Gandhi, her son Rajiv Gandhi (prime minister 1984–1989, killed in 1991) and later Rajiv’s widow and son. Discuss whether «political dynasties» are a problem in a democracy. Are there examples in other countries?"
      ]
    },
    {
      del: "The world’s largest democracy",
      tittel: "Elections for almost a billion voters",
      lett: [
        "In the election in **2024**, almost **one billion** people had the right to vote.",
        "The election took **six weeks**. There were more than **one million** polling stations.",
        "Voters get a mark of **ink** on their finger, so that nobody can vote twice.",
        "Since **2014**, the prime minister has been **Narendra Modi** from the party **BJP**."
      ],
      tekst: [
        "Indian elections are the largest democratic events on Earth. In the general election in 2024, about 970 million people had the right to vote, and more than 640 million voted. The election was held in seven phases over six weeks, from April to June. There were more than a million polling stations, and election officials travelled by boat, on elephants and on foot into the mountains to make sure that even a single voter in a remote village could vote. Voters get a mark of ink on their finger that lasts for weeks.",
        "Since 2014, India has been led by **Narendra Modi** from the **BJP** (Bharatiya Janata Party), a Hindu nationalist party. His supporters praise him for economic growth, roads, toilets, bank accounts and digital services for hundreds of millions of people, and for making India stronger in the world. In 2024, the BJP lost its own majority, but Modi stayed in power for a third term with the help of other parties.",
        "Critics, both in India and abroad, worry that the rights of Muslims and other minorities are under pressure, and that the freedom of the press and of opposition politicians has been weakened. Some international organisations that measure democracy now describe India as only «partly free». The Indian government strongly rejects this criticism. The debate about the state of Indian democracy is an important – and controversial – question today."
      ],
      utfordring: [
        "Be careful with sources when you study a contested topic like this. Look at who has written a text, and what their interests might be. Find one source that praises the Indian government and one that criticises it. What arguments and evidence does each use?",
        "Compare an election in India and in Norway: the number of voters, how long it takes, and what challenges the election officials face. Why do you think the turnout in India is so high, even though voting can be difficult for many people?"
      ],
      stoppOgTenk: "What do you think makes a country a democracy – is it enough to have free elections?"
    },

    // =========================================================
    // PART 6: INDIA TODAY
    // =========================================================
    {
      del: "India today",
      tittel: "English in India",
      lett: [
        "**English** is one of India’s two official languages, together with **Hindi**.",
        "English is used in courts, in parliament, in business and at universities.",
        "People who speak different languages can talk to each other in English.",
        "Indian English has its **own words**, like «prepone» (the opposite of postpone).",
        "Many Indians mix English and Hindi. This is called **Hinglish**."
      ],
      tekst: [
        "English came to India with the East India Company, and in 1835 the British decided that higher education should be in English. They wanted to create a class of Indians who could work for them. But English also became the language of the freedom struggle: Gandhi, Nehru and Ambedkar all wrote and spoke in English, and Congress used English to unite leaders from different parts of India.",
        "Today, English is one of India’s two official languages at the national level, together with Hindi. It is used in the courts, in parliament, in business and at universities. For people from different parts of India who speak different mother tongues, English often works as a [[lingua franca]]. India has more English speakers than any other country except the USA, and many parents see English as the key to a good job.",
        "Indian English has its own words and expressions. Many Indians say «prepone» (the opposite of postpone), «do the needful» (do what is necessary) and «cousin-brother» (a male cousin). Many famous English-language authors, such as **Arundhati Roy** and **Salman Rushdie**, come from India. Many Indians also mix English and Hindi in everyday speech, which is sometimes called [[Hinglish]]."
      ],
      utfordring: [
        "In the 1960s, the government planned to make Hindi the only national language. In the south, where people speak languages like Tamil, which are very different from Hindi, there were large protests. English was kept, partly because it was «neutral» – no Indian group’s mother tongue. Explain how a colonial language can become a tool for unity after independence.",
        "Some writers argue that English in India is a sign of colonial power that still lives on; others say that English now belongs to Indians as much as to anyone. What do you think? Compare with the role of English in Norway today."
      ]
    },
    {
      del: "India today",
      tittel: "A rising power",
      lett: [
        "India’s economy is one of the **largest** and **fastest-growing** in the world.",
        "Many Indians work in **IT** and make software for the whole world.",
        "India makes more **films** than any other country. **Bollywood** in Mumbai is the most famous film industry.",
        "In **2023**, India landed a spacecraft near the **Moon’s south pole**.",
        "But many Indians are still **poor**, and the air in big cities is very **polluted**."
      ],
      tekst: [
        "India’s economy is one of the largest and fastest-growing in the world. After 1991, the government opened up the economy to private companies and foreign trade, and since then hundreds of millions of people have been lifted out of extreme poverty. The IT industry in cities like Bengaluru and Hyderabad employs millions, and Indian companies provide software and customer service to the whole world. Several of the world’s biggest technology companies have been led by Indian-born engineers.",
        "India produces more films every year than any other country, and **Bollywood** in Mumbai is the most famous of its film industries. Cricket is a national passion. In 2023, India landed a spacecraft near the Moon’s south pole – the first country ever to do so.",
        "But India also faces huge challenges. Hundreds of millions of people are still poor, and many lack access to clean water and good schools. Air pollution in Delhi is among the worst in the world. Women’s rights, religious tensions and climate change are also important issues. How India meets these challenges will matter not only to Indians, but to the whole world."
      ],
      utfordring: [
        "In 1700, India produced around a quarter of the world’s goods; in 1947, only about 4 percent. Today, the share is rising again. Some economists believe that India will be the world’s third largest economy within a few years. What do you think this will mean for the balance of power in the world?",
        "India is the world’s third largest emitter of greenhouse gases, but each Indian on average emits far less than each Norwegian. Discuss: Is it fair to ask India to cut its emissions while many people there are still poor?"
      ],
      stoppOgTenk: "What do you think is India’s biggest opportunity – and its biggest challenge?"
    }
  ],

  tidslinje: [
    { dato: "c. 2500 BCE", tekst: "The Indus Valley civilisation flourishes with planned cities." },
    { dato: "1498", tekst: "Vasco da Gama reaches India by sea around Africa." },
    { dato: "1526", tekst: "The Mughal empire is founded in northern India." },
    { dato: "1600", tekst: "The East India Company is founded in London." },
    { dato: "1620", tekst: "Denmark-Norway sets up the trading colony Tranquebar in southern India." },
    { dato: "1632–1653", tekst: "The Taj Mahal is built in Agra." },
    { dato: "1757", tekst: "Robert Clive wins the Battle of Plassey. The company takes control of Bengal." },
    { dato: "1835", tekst: "The British decide that higher education in India shall be in English." },
    { dato: "1857–1858", tekst: "The Indian Rebellion (also called the First War of Independence)." },
    { dato: "1858", tekst: "The British government takes direct control over India: the British Raj begins." },
    { dato: "1869", tekst: "Mohandas Gandhi is born in Porbandar on 2 October." },
    { dato: "1876–1878", tekst: "The Great Famine: between 5 and 10 million people die." },
    { dato: "1877", tekst: "Queen Victoria is proclaimed Empress of India." },
    { dato: "1885", tekst: "The Indian National Congress is founded." },
    { dato: "1893", tekst: "Gandhi is thrown off a train in Pietermaritzburg, South Africa." },
    { dato: "1905", tekst: "Bengal is divided. The swadeshi boycott of British goods begins." },
    { dato: "1906", tekst: "The All-India Muslim League is founded." },
    { dato: "1913", tekst: "Rabindranath Tagore wins the Nobel Prize in Literature." },
    { dato: "1914–1918", tekst: "About 1.3 million Indian soldiers serve in the First World War." },
    { dato: "1915", tekst: "Gandhi returns to India from South Africa." },
    { dato: "13 April 1919", tekst: "The Amritsar massacre at Jallianwala Bagh." },
    { dato: "1920–1922", tekst: "The non-cooperation movement. Gandhi calls it off after violence at Chauri Chaura." },
    { dato: "1929", tekst: "Congress declares that its goal is complete independence (purna swaraj)." },
    { dato: "12 March–6 April 1930", tekst: "The Salt March from Gandhi’s ashram to Dandi. About 60,000 are arrested in the following months." },
    { dato: "1931", tekst: "Gandhi takes part in the Round Table Conference in London." },
    { dato: "1939–1945", tekst: "The Second World War. About 2.5 million Indians serve in the army." },
    { dato: "1940", tekst: "The Muslim League demands a separate state for Muslims." },
    { dato: "August 1942", tekst: "The Quit India movement. Gandhi and the Congress leaders are arrested." },
    { dato: "1943", tekst: "Around three million people die in the Bengal famine." },
    { dato: "15 August 1947", tekst: "India becomes independent. British India is divided into India and Pakistan." },
    { dato: "30 January 1948", tekst: "Mahatma Gandhi is killed in Delhi." },
    { dato: "26 January 1950", tekst: "India’s constitution comes into force, and India becomes a republic." },
    { dato: "1951–1952", tekst: "The first general election: about 173 million people have the right to vote." },
    { dato: "1966", tekst: "Indira Gandhi becomes India’s first female prime minister." },
    { dato: "1971", tekst: "War with Pakistan. Bangladesh becomes independent." },
    { dato: "1975–1977", tekst: "The Emergency. Indira Gandhi loses the election in 1977." },
    { dato: "1984", tekst: "Indira Gandhi is killed by two of her bodyguards." },
    { dato: "1991", tekst: "India opens its economy to private companies and foreign trade." },
    { dato: "2014", tekst: "Narendra Modi (BJP) becomes prime minister." },
    { dato: "2023", tekst: "India passes China as the country with the largest population. A spacecraft lands near the Moon’s south pole." },
    { dato: "2024", tekst: "About 970 million people can vote in the largest election in history." }
  ],

  personer: [
    { navn: "Robert Clive", levde: "1725–1774", rolle: "Commander for the East India Company", tekst: "He won the Battle of Plassey in 1757 and laid the foundation for British rule in India. He became very rich, but was later accused of corruption in the British Parliament." },
    { navn: "Rani Lakshmibai", levde: "c. 1828–1858", rolle: "Queen of Jhansi", tekst: "She was one of the leaders of the rebellion in 1857 and was killed in battle against the British. She is a national hero in India and a symbol of resistance." },
    { navn: "Queen Victoria", levde: "1819–1901", rolle: "Queen of the United Kingdom and Empress of India", tekst: "She was proclaimed Empress of India in 1877, when India was the most important part of the British Empire. She never visited India." },
    { navn: "Rabindranath Tagore", levde: "1861–1941", rolle: "Poet and writer", tekst: "He became the first non-European to win the Nobel Prize in Literature in 1913. He gave back his British knighthood in protest after the Amritsar massacre. He wrote the national anthems of both India and Bangladesh." },
    { navn: "Mahatma Gandhi", levde: "1869–1948", rolle: "Leader of India’s independence movement", tekst: "He developed non-violent resistance (satyagraha) in South Africa and led India’s struggle for independence through boycotts, civil disobedience and the Salt March. He fought for Hindu-Muslim unity and against discrimination of the «untouchables». He was killed in 1948." },
    { navn: "Sarojini Naidu", levde: "1879–1949", rolle: "Poet and freedom fighter", tekst: "She was called «the Nightingale of India» for her poetry. She was the first Indian woman to be president of Congress, and she led the salt protest at Dharasana in 1930 after Gandhi was arrested." },
    { navn: "Muhammad Ali Jinnah", levde: "1876–1948", rolle: "Leader of the Muslim League and founder of Pakistan", tekst: "He was first a member of Congress, but came to believe that Muslims needed their own state. He became the first leader of Pakistan in 1947 and died the year after." },
    { navn: "Jawaharlal Nehru", levde: "1889–1964", rolle: "India’s first prime minister", tekst: "He was Gandhi’s closest ally and spent almost nine years in British prisons. As prime minister from 1947 to 1964, he built India as a democratic, secular state and a leader of the non-aligned countries." },
    { navn: "B. R. Ambedkar", levde: "1891–1956", rolle: "Lawyer and chief architect of India’s constitution", tekst: "He was born into a so-called «untouchable» caste and faced discrimination all his life. Still, he became one of India’s most educated men, led the work on the constitution and fought for the rights of the Dalits. He disagreed strongly with Gandhi about caste." },
    { navn: "Subhas Chandra Bose", levde: "1897–1945", rolle: "Nationalist leader", tekst: "He was a Congress leader who broke with Gandhi’s non-violence. During the Second World War, he formed the Indian National Army with Japanese support to fight the British. He died in a plane crash in 1945." },
    { navn: "Indira Gandhi", levde: "1917–1984", rolle: "Prime minister 1966–1977 and 1980–1984", tekst: "Nehru’s daughter became India’s first female prime minister. She ruled with emergency powers in 1975–1977, but lost the election in 1977. She was killed by two of her bodyguards in 1984." },
    { navn: "Narendra Modi", levde: "born 1950", rolle: "Prime minister since 2014", tekst: "He leads the Hindu nationalist party BJP. Supporters praise him for economic growth and a stronger India; critics worry about the rights of minorities and freedom of the press." }
  ],

  ord: {
    "subcontinent": "subkontinent – a large area of land that is part of a continent, such as India.",
    "monsoon": "monsun – the seasonal wind that brings heavy rain to India in summer.",
    "Mughal": "mogul – the Muslim dynasty that ruled large parts of India from 1526.",
    "East India Company": "Det britiske ostindiske kompani – the British trading company that came to rule most of India.",
    "sepoy": "sepoy – an Indian soldier in the army of the East India Company.",
    "rebellion": "opprør – an organised and often violent attempt to overthrow those in power.",
    "British Raj": "det britiske styret i India – British rule of India from 1858 to 1947.",
    "the jewel in the crown": "juvelen i kronen – a name for India as the most valuable part of the British Empire.",
    "Viceroy": "visekonge – the British ruler of India, who governed in the name of the king or queen.",
    "famine": "hungersnød – when many people in an area die or suffer because there is not enough food.",
    "Indian National Congress": "Kongresspartiet – the party that led the struggle for independence, founded in 1885.",
    "swadeshi": "swadeshi – «of our own country»; buying Indian goods instead of British ones.",
    "Mahatma Gandhi": "Mahatma Gandhi – the leader of India’s non-violent struggle for independence.",
    "satyagraha": "satyagraha – «truth force»; Gandhi’s method of resisting injustice without violence.",
    "ahimsa": "ahimsa – non-violence; not harming any living being.",
    "swaraj": "swaraj – self-rule or independence.",
    "Amritsar massacre": "Amritsar-massakren – when British soldiers shot at an unarmed crowd in Amritsar in 1919.",
    "non-cooperation": "ikke-samarbeid – refusing to work with or for those in power, as a protest.",
    "boycott": "boikott – refusing to buy or use something as a protest.",
    "khadi": "khadi – homespun cotton cloth; a symbol of the freedom struggle.",
    "Salt March": "saltmarsjen – Gandhi’s 385 km march to the sea in 1930 to protest against the British salt tax.",
    "civil disobedience": "sivil ulydighet – breaking an unjust law openly and peacefully, and accepting the punishment.",
    "Quit India": "Quit India – the movement from 1942 that demanded that the British leave India at once.",
    "Muslim League": "Den muslimske liga – the party that worked for the interests of Muslims and demanded Pakistan.",
    "partition": "deling – the division of British India into India and Pakistan in 1947.",
    "refugee": "flyktning – a person who has to flee from their home.",
    "democracy": "demokrati – a system where the people choose their leaders in free elections.",
    "secular": "sekulær – not connected to any religion; a secular state treats all religions equally.",
    "Jawaharlal Nehru": "Jawaharlal Nehru – India’s first prime minister (1947–1964).",
    "constitution": "grunnlov – the basic law of a country.",
    "caste": "kaste – a social group that a person is born into in the traditional Hindu system.",
    "Dalit": "dalit – the name used today by people from the castes that were once called «untouchable».",
    "Indira Gandhi": "Indira Gandhi – Nehru’s daughter and India’s first female prime minister.",
    "state of emergency": "unntakstilstand – when a government takes extra powers and sets aside normal rights.",
    "lingua franca": "fellesspråk – a language used to communicate between people with different mother tongues.",
    "Hinglish": "hinglish – a mix of Hindi and English."
  },

  sammendrag: [
    "India is a huge and diverse country with more than 1.4 billion people, many languages and several religions.",
    "Before the British came, India was one of the richest places in the world, ruled largely by the Mughal emperors.",
    "The East India Company came to trade in 1600, but after the Battle of Plassey in 1757 it took control of more and more of India with its own army.",
    "After the rebellion of 1857, the British government took over. India became «the jewel in the crown» of the British Empire, and Queen Victoria became Empress of India in 1877.",
    "The British built railways, schools and courts, but India was ruled for Britain’s benefit. Indian industry declined, and millions died in famines.",
    "The Indian National Congress was founded in 1885. After the Amritsar massacre in 1919, more and more Indians demanded full independence.",
    "Mahatma Gandhi led a mass movement based on non-violent resistance: non-cooperation, boycotts, the spinning wheel and civil disobedience.",
    "In the Salt March in 1930, Gandhi walked 385 kilometres to the sea to make his own salt. Millions broke the salt laws, and about 60,000 were arrested.",
    "In 1947, India became independent, but British India was divided into India and Pakistan. Partition led to enormous violence and refugee flows.",
    "Gandhi was killed in 1948. India became a democratic, secular republic with a constitution led by B. R. Ambedkar.",
    "India is the world’s largest democracy and a rising economic power, but it faces challenges like poverty, pollution and tensions between religious groups."
  ],

  oppgaver: {
    1: {
      finn: [
        "How many people live in India?",
        "What is the monsoon?",
        "When was the East India Company founded, and what did it trade in?",
        "Why was India called «the jewel in the crown»?",
        "What happened in Amritsar on 13 April 1919?",
        "How far did Gandhi walk in the Salt March, and how long did it take?",
        "When did India become independent?"
      ],
      forsta: [
        "Explain in your own words what the Salt March was, and why Gandhi chose salt.",
        "Explain what non-violent resistance means.",
        "Explain why India is called the world’s largest democracy."
      ],
      diskuter: [
        { tekst: "Which of the Indian English words in the text do you like best? Try to use it in a sentence.", partner: true },
        { tekst: "Would you have joined the Salt March? Why or why not?", partner: true }
      ]
    },
    2: {
      finn: [
        "Find three positive and three negative effects of British rule in India.",
        "Find four different methods Gandhi used in the struggle for independence.",
        "Make a short fact file about Gandhi, Nehru and Ambedkar."
      ],
      forsta: [
        "Explain how a trading company could come to rule a whole country.",
        "Explain why the rebellion of 1857 has two different names.",
        "Explain why the Amritsar massacre was a turning point.",
        "Explain what partition was, and why it was so violent."
      ],
      diskuter: [
        { tekst: "Gandhi believed in non-violence. Can non-violent resistance work against any kind of government? Discuss.", partner: true },
        { tekst: "Was Gandhi right to call off the non-cooperation movement in 1922?", partner: true },
        "Should Britain apologise or pay reparations for its rule in India?"
      ]
    },
    3: {
      finn: [
        "Use at least three sections to explain how British rule has shaped India today.",
        "Compare Gandhi’s methods with the methods used by the Civil Rights Movement in the USA or the struggle against apartheid in South Africa."
      ],
      forsta: [
        "Explain why Britain gave up India in 1947. Use at least three causes, and say which one you think was most important.",
        "Compare India and Norway as democracies. What are the biggest differences and similarities?"
      ],
      diskuter: [
        "Gandhi is a world-famous hero, but also has critics. Write a balanced text about Gandhi’s legacy.",
        "Who was most to blame for the partition of India: the British, Congress or the Muslim League?",
        "«India will be the most important country in the world in the 21st century.» Discuss the statement.",
        "Exam practice: Write a good problem statement (problemstilling) for an oral presentation about India or Gandhi. Then write three main points and find one source for each."
      ]
    }
  },

  kobletTil: ["en9-british-empire", "sf9-kolonialisme", "sf10-avkolonisering", "en10-civil-rights", "en10-apartheid", "en10-leading-following", "en10-english-speaking-world", "sf10-demokrati-diktatur", "sf10-andre-verdenskrig"],

  kilder: [
    { tittel: "Store norske leksikon: Indias historie", url: "https://snl.no/Indias_historie" },
    { tittel: "Store norske leksikon: Mahatma Gandhi", url: "https://snl.no/Mahatma_Gandhi" },
    { tittel: "Store norske leksikon: East India Company", url: "https://snl.no/East_India_Company" },
    { tittel: "Store norske leksikon: Kongresspartiet", url: "https://snl.no/Kongresspartiet" },
    { tittel: "Store norske leksikon: ikkevold", url: "https://snl.no/ikkevold" },
    { tittel: "Store norske leksikon: Jawaharlal Nehru", url: "https://snl.no/Jawaharlal_Nehru" },
    { tittel: "Store norske leksikon: Indira Gandhi", url: "https://snl.no/Indira_Gandhi" },
    { tittel: "Britannica: India", url: "https://www.britannica.com/place/India" },
    { tittel: "BBC Bitesize: Indian independence", url: "https://www.bbc.co.uk/bitesize/search?q=indian%20independence" },
    { tittel: "NDLA: søk på «India»", url: "https://ndla.no/search?query=india" }
  ],

  kontroller: [
    "Befolkning over 1,4 milliarder; passerte Kina i 2023 (FN-anslag). 22 språk i den åttende listen; hindi og engelsk offisielle på nasjonalt nivå. Ca. 200 mill. muslimer (ca. 14 %).",
    "Indias andel av verdens BNP ca. 24 % i 1700, ca. 4 % i 1950 (Maddison). Tranquebar dansk-norsk 1620–1845.",
    "East India Company 31.12.1600; Plassey 23.6.1757; Bengal-hungersnøden 1770 (opptil en tredel døde); privathæren ca. 200 000 rundt 1800 (dobbelt så stor som den britiske).",
    "Opprøret startet i Meerut 10.5.1857; Lakshmibai døde 18.6.1858; Government of India Act 1858. Victoria keiserinne 1.1.1877 (Delhi). Ca. 1000 i ICS.",
    "Jernbane: over 50 000 km ved 1947. Den store hungersnøden 1876–1878: 5,5–10 mill.; Bengal 1943: ca. 3 mill.",
    "Kongresspartiet 1885; deling av Bengal 1905 (opphevet 1911); Muslimligaen 1906; Tagore Nobelpris 1913. Første verdenskrig ca. 1,3 mill. indiske soldater, over 70 000 døde (ca. 74 000).",
    "Gandhi f. 2.10.1869 Porbandar; London 1888; Sør-Afrika 1893–1914 (Pietermaritzburg juni 1893); tilbake 1915.",
    "Amritsar 13.4.1919: offisielt 379 drept, indiske anslag over 1000; Dyer; Cameron 2013 «deeply shameful», May 2019 «deep regret».",
    "Ikke-samarbeid 1920–1922; Chauri Chaura 4.2.1922 (22 politimenn); Gandhi dømt til seks år i 1922 (løslatt 1924).",
    "Purna swaraj 1929. Saltmarsjen 12.3.–6.4.1930, 78 tilhengere, ca. 385 km (240 miles), 24 dager; Dharasana mai 1930 (Naidu, Webb Miller); ca. 60 000 arrestert (SNL). Time «Man of the Year» 1930. Rundebordskonferansen 1931.",
    "Andre verdenskrig ca. 2,5 mill. indiske soldater. Quit India 8.8.1942. Kasturba døde 22.2.1944. Lahore-resolusjonen 1940. Marineopprøret 1946.",
    "Uavhengighet 15.8.1947; Radcliffe-linjen (ca. fem uker); 10–20 mill. flyktninger; 200 000–2 mill. drepte (anslag varierer). Nehru-talen («Tryst with Destiny») er omtalt, ikke sitert.",
    "Gandhi drept 30.1.1948 (78 år); siste faste 13.–18.1.1948. Raj Ghat. 2. oktober = FNs internasjonale dag for ikkevold. Nominert til fredsprisen fem ganger (1937, 1938, 1939, 1947, 1948); Nobelkomiteen 1989.",
    "Grunnloven 26.1.1950; første valg 1951–52 (ca. 173 mill. stemmeberettigede). King besøkte India februar 1959. Ambedkar konverterte til buddhismen 14.10.1956.",
    "Indira Gandhi statsminister 1966–1977 og 1980–1984; unntakstilstanden 25.6.1975–21.3.1977; Operasjon Blue Star juni 1984; drept 31.10.1984.",
    "Valget 2024: 19.4.–1.6., sju faser, ca. 968 mill. stemmeberettigede, ca. 642 mill. stemte, over 1 mill. valglokaler; BJP 240 seter (ikke flertall), NDA-regjering. Freedom House: «Partly Free» fra 2021.",
    "Chandrayaan-3 landet 23.8.2023. Økonomisk liberalisering 1991. India tredje største utslipper av klimagasser.",
    "Sjekk at kildelenkene fungerer."
  ]
};
