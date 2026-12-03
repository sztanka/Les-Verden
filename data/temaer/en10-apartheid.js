/* Tema: Apartheid in South Africa (engelsk, 10. trinn)
   Formatering: se forklaringen øverst i sf8-industrielle-revolusjonen.js
   Laget desember 2026 som et stort tema i fem deler, med tekst på tre nivåer (lett / vanlig / utfordring).
   Erstatter apartheiddelen av det gamle temaet en10-oppression. Søstertema på norsk: sf10-apartheid.
   Faktagrunnlag: Store norske leksikon (apartheid, Sør-Afrikas historie, Nelson Mandela, ANC, Desmond Tutu,
   Sannhets- og forsoningskommisjonen). Bare brukt som faktagrunnlag – all tekst er skrevet med egne ord.
   Taler av Nelson Mandela er omtalt, ikke sitert. Vold er omtalt kort og saklig, med vekt på steder og minnesmerker.
   Bildene (data/bilder.js) har fri lisens: CC BY eller CC BY-SA. */

window.LV = window.LV || {};
window.LV.tema = {
  id: "en10-apartheid",
  fag: "engelsk",
  trinn: 10,
  sprak: "en",
  tittel: "Apartheid in South Africa",

  ingress: "For more than forty years, the law in South Africa decided where you could live, which school you could go to, which beach you could swim at and whom you could marry – all based on the colour of your skin. This system was called apartheid. A small white minority held all the power, while the Black majority had no vote in their own country. But people fought back: in strikes and marches, in schools and churches, in prison cells and in exile – and people all over the world, also in Norway, joined them. In this topic, you will learn how apartheid was built, how it worked, how it was defeated, and what it has left behind.",

  maal: [
    "explain the background of apartheid and how the system worked in daily life",
    "describe the most important forms of resistance against apartheid, and how the government reacted",
    "present important people in the struggle, such as Nelson Mandela, Desmond Tutu and Steve Biko",
    "explain how other countries, including Norway, reacted to apartheid, and discuss whether boycotts and sanctions work",
    "discuss how South Africa has dealt with its past, and compare apartheid with segregation in the USA"
  ],

  startsporsmal: "Imagine that a government official put you in a group based on your skin colour – and that this group decided where you could live, go to school and work for the rest of your life. Who would benefit from such a system? And how could it ever end?",

  avsnitt: [
    // =========================================================
    // PART 1: THE ROOTS OF APARTHEID
    // =========================================================
    {
      del: "The roots of apartheid",
      tittel: "A land of many peoples",
      lett: [
        "**South Africa** is a country at the southern tip of Africa. Many different peoples have lived there for thousands of years.",
        "In **1652**, Dutch settlers came to the Cape. Later, the **British** took over.",
        "The Europeans took land from the African peoples.",
        "The descendants of the Dutch settlers are called **Afrikaners**. Their language is **Afrikaans**."
      ],
      tekst: [
        "People have lived in southern Africa for a very long time. The San were hunters and gatherers, and the Khoikhoi kept cattle. From about 2,000 years ago, Bantu-speaking peoples, such as the Zulu and the Xhosa, settled in large parts of the region as farmers and cattle herders.",
        "In 1652, the Dutch East India Company set up a station at the Cape of Good Hope to supply its ships on the way to Asia. The settlers took land from the Khoikhoi, and many of them died from European diseases. The colony also imported enslaved people from Madagascar, India and Southeast Asia. The descendants of the Dutch settlers became known as [[Afrikaners|Afrikaner]] or Boers (farmers), and their language developed into **Afrikaans**.",
        "In the early 1800s, Britain took over the Cape Colony. Many Afrikaners were unhappy with British rule – not least when Britain abolished slavery in 1834 – and in the 1830s thousands of them moved inland in what they called the **Great Trek**. There they fought wars against African kingdoms and set up their own republics. Step by step, Africans lost their land to white settlers."
      ],
      utfordring: [
        "South Africa's history is often told as a story of two white groups – the British and the Afrikaners – competing with each other. But the majority of the people were always African. Discuss why the history of a country is often told from the point of view of those who have power.",
        "The Afrikaners saw themselves as a people who had fought for their freedom both against African kingdoms and against the British Empire. This strong sense of being a separate people with a special history later became an important part of the ideology behind apartheid."
      ]
    },
    {
      del: "The roots of apartheid",
      tittel: "Gold, diamonds and a divided country",
      lett: [
        "In the **1860s** and **1880s**, people found **diamonds** and **gold** in South Africa.",
        "The mines needed many workers. Black men worked hard in the mines for very low pay.",
        "In **1910**, South Africa became one country. Only white people had real power.",
        "A law from **1913** said that Black people could only own land in about **7 percent** of the country.",
        "In **1912**, Black South Africans started the organisation that later became the **ANC**."
      ],
      tekst: [
        "In 1867, diamonds were found near Kimberley, and in 1886 the world's largest gold deposits were discovered near what became Johannesburg. South Africa changed quickly. The mines needed hundreds of thousands of workers, and Black men were recruited from all over southern Africa. They lived in crowded hostels far from their families, were paid very little and had to carry passes. This system of [[migrant labour]] became a model for later apartheid laws.",
        "The British wanted control of the gold, and in 1899–1902 they fought a brutal war against the Afrikaner republics, known as the Boer War or the South African War. After the war, the British and the Afrikaners made peace with each other – at the cost of the Black majority. In 1910, the **Union of South Africa** was formed. Almost only white men could vote.",
        "The new state passed many racist laws. The most important was the **Natives Land Act** of 1913, which said that Black South Africans could only own land in about seven percent of the country (later increased to about thirteen percent). In 1912, Black lawyers, teachers and chiefs had founded the South African Native National Congress to fight for their rights. In 1923, it changed its name to the [[African National Congress]] – the **ANC**."
      ],
      utfordring: [
        "Between 1893 and 1914, a young Indian lawyer lived in South Africa and fought against laws that discriminated against Indians. His name was **Mohandas Gandhi**. In South Africa, he developed his method of nonviolent resistance, which he later used in India – and which inspired Martin Luther King in the USA. Discuss how ideas about resistance travel between countries.",
        "Segregation in South Africa did not start in 1948. Many historians say that apartheid was a harder, more complete and more ideological version of a system of racial segregation that had existed for a long time."
      ]
    },

    // =========================================================
    // PART 2: THE APARTHEID SYSTEM
    // =========================================================
    {
      del: "The apartheid system",
      tittel: "1948: apartheid becomes law",
      lett: [
        "In **1948**, the **National Party** won the election. Almost only white people could vote.",
        "The party introduced **apartheid**. The word means **«apartness»** in Afrikaans.",
        "Every person was put into one of **four groups**: white, «coloured» (mixed background), Indian or Black.",
        "Black people were about **three out of four** South Africans. But they had no right to vote."
      ],
      tekst: [
        "In 1948, the **National Party**, which was supported mainly by Afrikaners, won the general election. In this election, almost only white people could vote. The new government promised [[apartheid]], an Afrikaans word that means «apartness» or «separateness». The idea was that each «race» should live separately, under white control.",
        "The foundation of the system was the [[Population Registration Act]] of 1950. Every person was registered in one of four groups: white, «coloured» (people of mixed background), Indian (Asian) or Black (at that time called «Bantu» or «Native»). Officials sometimes decided which group a person belonged to by looking at their hair, skin or the way they spoke. Members of the same family could end up in different groups.",
        "The group you belonged to decided almost everything in your life: where you could live, which school you could attend, which jobs you could get and whom you could marry. Black South Africans made up about three quarters of the population, but they had no vote in national elections. White South Africans – less than one in five – controlled the government, the army, the police, the economy and most of the land."
      ],
      utfordring: [
        "The leaders of the National Party said that apartheid was about «separate development»: that each people would develop in its own way, in its own area. Critics pointed out that this was a way of making racial oppression sound respectable. Compare this with the idea of «separate but equal» in the American South. What do the two ideas have in common?",
        "The words used to describe the groups are themselves a part of the history. «Coloured» is still used by many South Africans about themselves, but «Bantu» and «Native» were official words that many Black South Africans felt were degrading. Discuss why words matter in a system of oppression."
      ],
      stoppOgTenk: "Why do you think the government needed to register every person in a racial group?"
    },
    {
      del: "The apartheid system",
      tittel: "Separate lives",
      lett: [
        "Under apartheid, people from different groups had to live in **different areas**.",
        "Many Black people were **forced to move** from their homes to **townships** far from the city centre.",
        "Black people over 16 always had to carry a **pass**. Without it, they could be arrested.",
        "There were separate schools, hospitals, buses, beaches, benches and toilets.",
        "It was **illegal** to marry someone from another group."
      ],
      tekst: [
        "The **Group Areas Act** of 1950 divided cities and towns into areas for each group. Hundreds of thousands of people were victims of [[forced removal]] from their homes. One famous example is **District Six** in Cape Town, a lively neighbourhood where people of all backgrounds had lived together. From 1966, it was declared a «white» area, and about 60,000 people were moved out to the Cape Flats, far from the city. Their houses were bulldozed. Black people in the cities had to live in [[townships|township]] on the outskirts.",
        "The [[pass laws]] controlled where Black people could be. Every Black person over 16 had to carry a passbook, which showed where they were allowed to live and work. Police could stop anyone at any time, and hundreds of thousands were arrested every year for not having the right papers.",
        "Daily life was full of what was called «petty apartheid»: signs saying «Whites only» on beaches, park benches, toilets, buses, post office counters and entrances. Marriage and relationships between people of different groups were banned. The **Bantu Education Act** of 1953 gave Black children a separate and much poorer school system. Its purpose was to prepare them for simple work, not to give them the same opportunities as white children."
      ],
      utfordring: [
        "Today, the District Six Museum in Cape Town tells the story of the people who were forced to move. Former residents have written their names and memories on a large map of the area on the museum floor. Why do you think personal stories are so important in museums like this?",
        "Apartheid laws made ordinary actions – like sitting on a bench, walking in a street after dark or falling in love – into crimes. Discuss how such laws affect not only people's rights, but also their dignity and self-image."
      ],
      stoppOgTenk: "Which of the apartheid laws do you think affected people's daily lives the most? Why?"
    },
    {
      del: "The apartheid system",
      tittel: "Homelands: foreigners in their own country",
      lett: [
        "The government made ten **homelands** for Black people. These areas were small and poor.",
        "Black people were told that they were citizens of a homeland – **not of South Africa**.",
        "About **3.5 million** people were forced to move between 1960 and 1983.",
        "Many had to leave their families to work in the cities."
      ],
      tekst: [
        "The final goal of apartheid was that Black South Africans should not be citizens of South Africa at all. The government created ten so-called [[homelands|homeland]], or Bantustans, one for each major Black ethnic group. Together, they made up only about thirteen percent of the land, and much of it was poor and dry, far from the cities and the mines.",
        "Every Black South African was made a citizen of a homeland, even if they had never lived there. Four of the homelands were declared «independent», but no other country in the world recognised them. In this way, the government tried to turn millions of Black South Africans into foreigners in their own country.",
        "Between 1960 and 1983, about 3.5 million people were forcibly moved – from white farms, from «black spots» in white areas and from the cities – to the homelands. There were few jobs there. Men, and later many women, had to travel to the cities as migrant workers and live in hostels far from their families for most of the year."
      ],
      utfordring: [
        "The homeland policy shows that apartheid was not only about separate benches and beaches. It was a plan to control land, labour and political power. White South Africa needed Black workers, but did not want to give them any rights. Explain how the homeland system tried to solve this «problem» for the white government.",
        "Compare the homeland system with the treatment of Native Americans in reservations in the USA, or with other forced removals you know about. What is similar? What is different?"
      ]
    },

    // =========================================================
    // PART 3: RESISTANCE
    // =========================================================
    {
      del: "Resistance",
      tittel: "The Defiance Campaign and the Freedom Charter",
      lett: [
        "The **ANC** led the fight against apartheid. In the **1950s**, it used **peaceful** methods.",
        "In **1952**, thousands of people broke apartheid laws on purpose. They were arrested.",
        "In **1955**, the ANC and others wrote the **Freedom Charter**. It said that South Africa belongs to everyone who lives there, Black and white.",
        "In **1956**, about **20,000 women** marched to the government buildings in Pretoria to protest against the pass laws."
      ],
      tekst: [
        "In the 1950s, a new generation of young leaders took over the ANC, among them **Nelson Mandela**, **Walter Sisulu** and **Oliver Tambo**. They wanted more action. In 1952, the ANC and its allies started the **Defiance Campaign**. Volunteers broke apartheid laws on purpose: They used «whites only» entrances, waiting rooms and train carriages, and walked in the streets after curfew without passes. More than 8,000 people were arrested. The campaign used the methods of nonviolent [[civil disobedience]] that Gandhi had developed in South Africa decades earlier.",
        "In 1955, about 3,000 delegates of all colours met at Kliptown, near Johannesburg, at a «Congress of the People». They adopted the [[Freedom Charter]], which stated that South Africa belongs to all who live in it, Black and white, and demanded equal rights, the vote for all and a fair share of the country's wealth. The Freedom Charter became the most important programme for the struggle, and many of its ideas are found in South Africa's constitution today.",
        "On 9 August 1956, about 20,000 women of all races marched to the Union Buildings in Pretoria to protest against plans to make Black women carry passes. They stood in silence for thirty minutes and then sang a song with the message that when you strike a woman, you strike a rock. Today, 9 August is National Women's Day in South Africa."
      ],
      utfordring: [
        "The government answered the Freedom Charter by arresting 156 leaders and charging them with treason. The **Treason Trial** lasted from 1956 to 1961. The charges against most of them were dropped along the way, and in the end none of the accused were found guilty. Discuss why a government might want to call peaceful opponents «traitors».",
        "Compare the Defiance Campaign with the sit-ins and freedom rides in the USA a few years later. What do these forms of protest have in common?"
      ]
    },
    {
      del: "Resistance",
      tittel: "Sharpeville and the turn to armed struggle",
      lett: [
        "On **21 March 1960**, thousands of people protested against the pass laws outside a police station in **Sharpeville**.",
        "The police **opened fire**. **69 people** were killed.",
        "After this, the ANC was **banned**.",
        "Some leaders, like Nelson Mandela, decided that peaceful protest was no longer enough. They started an **armed** group that attacked buildings and power lines."
      ],
      tekst: [
        "On 21 March 1960, a large crowd gathered outside the police station in **Sharpeville**, a township south of Johannesburg, in a protest organised by the Pan Africanist Congress (PAC), a group that had broken away from the ANC. The plan was for people to leave their passes at home and offer themselves for arrest. The police opened fire on the unarmed crowd. 69 people were killed, and many more were wounded. Today, the victims are buried side by side in a row of graves in Sharpeville.",
        "The [[Sharpeville massacre]] shocked the world. In South Africa, the government declared a state of emergency and banned the ANC and the PAC. Thousands of people were arrested. 21 March is today a public holiday in South Africa, Human Rights Day, and the UN has made it the International Day for the Elimination of Racial Discrimination.",
        "After Sharpeville, Nelson Mandela and other leaders concluded that peaceful protest alone would not end apartheid, and turned to [[armed struggle]]. In 1961, they formed an armed wing, **Umkhonto we Sizwe** («Spear of the Nation»). At first, it carried out [[sabotage]] against power lines, railways and government buildings, and tried to avoid killing people. Other leaders, such as Oliver Tambo, left the country to build support for the struggle from [[exile]]."
      ],
      utfordring: [
        "The ANC's decision to use violence is still debated. The apartheid government – and governments in the USA and Britain – called the ANC a terrorist organisation. In fact, Nelson Mandela was on a US terrorism watch list until 2008. Others argue that people who have no vote and no peaceful way to change the law have the right to resist with force. Compare with John Brown and the slave revolt in Haiti in the topic «Slavery and Oppression». What do you think?",
        "Compare the ANC's choice with the choice of the Civil Rights Movement in the USA, which kept to nonviolence. Why do you think the two movements chose differently? Think about the situation in each country: Who could vote? What did the courts and the federal government do?"
      ],
      stoppOgTenk: "Is it ever right to use violence against an unjust system? Use examples from this topic."
    },
    {
      del: "Resistance",
      tittel: "Nelson Mandela and Robben Island",
      lett: [
        "**Nelson Mandela** (1918–2013) was a lawyer and one of the leaders of the ANC.",
        "In **1964**, he was sentenced to **life in prison**.",
        "He spent **18 years** on the prison island **Robben Island**. There, the prisoners had to break stones.",
        "In total, he was in prison for **27 years**.",
        "Mandela became a **symbol** of the fight against apartheid all over the world."
      ],
      tekst: [
        "[[Nelson Mandela]] was born in 1918 in a village in the Eastern Cape, into a royal Xhosa family. He studied law and, together with Oliver Tambo, opened the first law firm run by Black lawyers in Johannesburg. He became one of the most important leaders of the ANC and later the first commander of its armed wing. In 1962, he was arrested.",
        "In the **Rivonia Trial** in 1963–1964, Mandela and other leaders were charged with sabotage and could have been sentenced to death. Mandela gave a long speech from the dock. He explained why the ANC had turned to sabotage, described his dream of a free and democratic society where all people live together in harmony, and said that he was prepared to die for this ideal. On 12 June 1964, he and seven others were sentenced to life in prison.",
        "Mandela spent 18 years on [[Robben Island]], a prison island off Cape Town. The prisoners slept on the floor in small cells and had to break stones and work in a lime quarry, where the bright light damaged Mandela's eyes. He was allowed one visitor and one letter every six months. Still, the prisoners organised lessons, and the island has been called «Mandela University». In 1982, he was moved to Pollsmoor Prison, and later to Victor Verster Prison. In total, he spent 27 years in prison."
      ],
      utfordring: [
        "While Mandela was in prison, the government tried to keep him out of the public eye: Newspapers were not allowed to print his picture or his words. But the more the government tried to silence him, the more famous he became. From the 1980s, the slogan «Free Nelson Mandela» was heard all over the world. Discuss why a prisoner can become a stronger symbol than a free person.",
        "Robben Island is today a museum and a UNESCO World Heritage Site, and many of the guides are former political prisoners. Why do you think it was important that former prisoners became guides?",
        "The government offered several times to release Mandela if he would give up the armed struggle. He refused, saying that only free people can negotiate. What does this tell you about his strategy?"
      ],
      stoppOgTenk: "Why do you think Mandela became a symbol for people all over the world?"
    },
    {
      del: "Resistance",
      tittel: "Steve Biko and Black Consciousness",
      lett: [
        "**Steve Biko** (1946–1977) was a young student leader.",
        "He started the **Black Consciousness** movement. He told Black South Africans to be **proud** of who they were.",
        "He believed that Black people had to free their **minds** first.",
        "In **1977**, he died in **police custody**. He was only 30 years old."
      ],
      tekst: [
        "In the 1960s, the ANC and the PAC were banned, and most of their leaders were in prison or in exile. A new generation grew up. The medical student [[Steve Biko]] became the leader of the [[Black Consciousness]] movement from the end of the 1960s.",
        "Biko argued that apartheid had not only taken away Black people's rights, but also made many believe that they were worth less than white people. Black South Africans had to free their minds and be proud of their own history, culture and identity. He also believed that Black people should lead their own struggle, without white liberals in charge. His ideas had a lot in common with the Black Power movement in the USA.",
        "Biko was banned, which meant that he could not travel, speak in public or meet more than one person at a time. In August 1977, he was arrested. He was held in police custody for weeks, and on 12 September 1977 he died from severe head injuries. The police claimed that he had hit his head in a struggle. Twenty years later, five police officers applied to the Truth and Reconciliation Commission for amnesty for his death. They were refused, because they did not tell the whole truth – but they were never put on trial."
      ],
      utfordring: [
        "Biko's death led to strong reactions abroad. A few weeks later, the UN Security Council agreed on a binding arms embargo against South Africa. The story of his friendship with the white newspaper editor Donald Woods was later told in the film «Cry Freedom» (1987). Discuss why the death of one person can affect public opinion more than statistics about many.",
        "Compare Biko's Black Consciousness with Malcolm X and the Black Power movement in the topic «The Civil Rights Movement». What ideas did they share?"
      ]
    },
    {
      del: "Resistance",
      tittel: "Soweto 1976: the students rise up",
      lett: [
        "In **1976**, the government decided that Black pupils had to learn many subjects in **Afrikaans** – a language many did not know well.",
        "On **16 June 1976**, thousands of school students in **Soweto** marched in protest.",
        "The police shot at the students. One of the first who was killed was a young boy, **Hector Pieterson**.",
        "The protests spread across the country. Hundreds were killed.",
        "Today, **16 June** is **Youth Day** in South Africa."
      ],
      tekst: [
        "In 1974, the government decided that half of all teaching in Black secondary schools should be in Afrikaans – the language of the government that many Black South Africans saw as the language of the oppressor. Students and teachers protested, but the government refused to listen.",
        "On the morning of 16 June 1976, thousands of school students in **Soweto**, a large township near Johannesburg, marched peacefully through the streets with posters. The police tried to stop the march with tear gas and then opened fire. One of the first to be killed was a schoolboy, **Hector Pieterson**. A photograph of an older student carrying him, with his sister running beside them, was printed in newspapers all over the world.",
        "The [[Soweto uprising]] spread to more than a hundred places across South Africa. Several hundred people, most of them young, were killed in the months that followed. Many young people left the country to join the ANC in exile. The uprising showed that a new generation would never accept apartheid. Today, 16 June is Youth Day, a public holiday, and the Hector Pieterson Memorial and Museum in Soweto stand close to where he was shot."
      ],
      utfordring: [
        "The Soweto uprising was a protest about language and education – but it was also about much more. Explain why the question of which language is used in school can become a question of power. Can you think of examples from Norway's history, for example the Sami or the Kven people?",
        "The photograph of Hector Pieterson became one of the most famous pictures of the 20th century. Discuss the power of photographs in the struggle against apartheid and in the Civil Rights Movement. Why do some pictures change history?"
      ],
      stoppOgTenk: "Why do you think it was young students who started the Soweto uprising?"
    },

    // =========================================================
    // PART 4: THE WORLD REACTS
    // =========================================================
    {
      del: "The world reacts",
      tittel: "Boycotts and sanctions",
      lett: [
        "Many countries and people around the world were **against** apartheid.",
        "The UN said again and again that apartheid was wrong.",
        "South Africa was **not allowed** to take part in the **Olympic Games** from 1964.",
        "People **boycotted** South African goods, like fruit and wine.",
        "Many countries stopped trading with South Africa. These punishments are called **sanctions**."
      ],
      tekst: [
        "From the 1960s, the struggle against apartheid became a worldwide movement. The UN condemned apartheid many times, and in 1973 it declared apartheid a crime against humanity. In 1977, the UN Security Council introduced a binding arms [[embargo]] against South Africa.",
        "Sport became an important arena. South Africa was excluded from the Olympic Games from 1964 to 1992 and from most other international competitions. This hurt many white South Africans, who loved rugby and cricket. In many countries, people [[boycotted|boycott]] South African goods such as oranges, wine and apples, and artists refused to perform there. In 1988, a huge concert at Wembley Stadium in London for Nelson Mandela's 70th birthday was broadcast to millions of people in more than 60 countries.",
        "Students and activists pressured companies and universities to pull their money out of South Africa. In 1986, the US Congress passed strong economic [[sanctions|sanction]] against South Africa, even though President Ronald Reagan tried to stop the law with his veto. Many foreign banks and companies left the country, and the South African economy was badly weakened."
      ],
      utfordring: [
        "Not everyone agreed with sanctions. The British Prime Minister Margaret Thatcher and US President Ronald Reagan argued that sanctions would mostly hurt poor Black workers, and that it was better to talk with the government. Many leaders of the struggle disagreed and asked the world for sanctions. Discuss: Do boycotts and sanctions work? Use examples from today, too.",
        "During the Cold War, the apartheid government presented itself as a defender of the West against communism, and some Western countries saw it as an ally. Explain how the end of the Cold War around 1989 may have made it easier to end apartheid."
      ],
      stoppOgTenk: "Would you stop buying a product to protest against injustice in another country? Why or why not?"
    },
    {
      del: "The world reacts",
      tittel: "Norway and apartheid",
      lett: [
        "Many people in **Norway** were also against apartheid.",
        "In **1985**, Norwegian school students worked for one day and gave the money to young South Africans. This was called **Operasjon Dagsverk**.",
        "In **1984**, **Desmond Tutu** received the **Nobel Peace Prize** in Oslo.",
        "In **1987**, Norway made a law that stopped most trade with South Africa."
      ],
      tekst: [
        "In Norway, a strong anti-apartheid movement grew from the 1960s. The Norwegian Council for Southern Africa (Fellesrådet for det sørlige Afrika) was founded in 1967. Students, trade unions and churches organised boycotts of South African fruit, wine and other goods. Norway gave money to the ANC and to organisations that helped the victims of apartheid.",
        "In 1985, Norwegian school students took part in **Operasjon Dagsverk** («Operation Day's Work»): They worked for a day instead of going to school, and gave the money to education for young South Africans who had fled from apartheid. Many Norwegian school students still remember this as their first political action.",
        "The Nobel Peace Prize, awarded in Oslo, also played a role. Albert Lutuli, leader of the ANC, received the prize in 1960. Archbishop Desmond Tutu received it in 1984, and Nelson Mandela and F.W. de Klerk shared it in 1993. In 1987, the Storting passed a law against most trade with South Africa."
      ],
      utfordring: [
        "Norway's role was not only positive. For many years, Norwegian shipping companies earned money by transporting oil to South Africa, which was very important for the apartheid regime because the country had no oil of its own. This was debated in Norway for a long time before the boycott law stopped most of it. Discuss: Is it enough to criticise injustice if you continue to earn money from it?",
        "Find out more about Operasjon Dagsverk. Which projects has it supported in recent years? Do you think school students can change things in other countries?"
      ]
    },
    {
      del: "The world reacts",
      tittel: "Desmond Tutu: a voice of conscience",
      lett: [
        "**Desmond Tutu** (1931–2021) was a church leader in South Africa.",
        "He spoke out against apartheid, but always for **peaceful** solutions.",
        "He asked the world to **boycott** South Africa.",
        "In **1984**, he received the **Nobel Peace Prize** in Oslo.",
        "After apartheid, he led the **Truth and Reconciliation Commission**."
      ],
      tekst: [
        "[[Desmond Tutu]] was born in 1931 and worked as a teacher before he became a priest in the Anglican Church. In the 1970s and 1980s, when most leaders of the ANC were in prison or in exile, he became one of the most important voices against apartheid inside South Africa. In 1986, he became the first Black Archbishop of Cape Town.",
        "Tutu always spoke for nonviolence and [[reconciliation]], but he was very clear that apartheid was evil and un-Christian. He travelled around the world and asked other countries to put economic pressure on South Africa. At funerals and protest meetings, he often stood between angry crowds and the police to stop violence from both sides.",
        "In 1984, Tutu received the Nobel Peace Prize in Oslo. After 1994, he called the new South Africa the «[[Rainbow Nation]]», and President Mandela asked him to lead the Truth and Reconciliation Commission. Later, he also criticised the ANC government when he felt it did not live up to its ideals. He died in Cape Town in 2021."
      ],
      utfordring: [
        "Tutu was known for his humour and his laughter, even in very serious situations. Why might humour be an important tool for a leader in a struggle against oppression?",
        "Religion played an important role on both sides. The Afrikaner Dutch Reformed Church supported apartheid for a long time and used the Bible to defend it, while many other churches and religious leaders, like Tutu, fought against it. Compare this with the role of the churches in the Civil Rights Movement in the USA."
      ]
    },

    // =========================================================
    // PART 5: FREEDOM – AND AFTER
    // =========================================================
    {
      del: "Freedom – and after",
      tittel: "From prison to president",
      lett: [
        "In the **1980s**, South Africa was in crisis. There was unrest in the townships, and sanctions hurt the economy.",
        "The new President, **F.W. de Klerk**, understood that apartheid had to end.",
        "On **11 February 1990**, Nelson Mandela was **released** after 27 years in prison.",
        "On **27 April 1994**, everyone could vote for the first time. People stood in long lines for hours.",
        "Nelson Mandela became South Africa's first **Black President**."
      ],
      tekst: [
        "In the 1980s, the townships were in open revolt, the government ruled with states of emergency, and sanctions had damaged the economy. In 1989, **F.W. de Klerk** became President. On 2 February 1990, he shocked the country by announcing that the ban on the ANC and other organisations would be lifted. Nine days later, on 11 February 1990, Nelson Mandela walked out of prison as a free man, after 27 years. Millions of people around the world watched it on television.",
        "Then followed four difficult years of [[negotiations|negotiation]]. The country came close to civil war several times, and thousands of people were killed in political violence. But Mandela and de Klerk kept talking. In 1993, they agreed on a new temporary constitution and shared the Nobel Peace Prize in Oslo.",
        "On 27 April 1994, South Africa held its first election in which all adults could vote. Millions of people, many of them old, stood in long lines for hours to vote for the first time in their lives. The ANC won about 62 percent of the votes, and on 10 May 1994, Nelson Mandela was sworn in as President in front of the Union Buildings in Pretoria. 27 April is now Freedom Day in South Africa. A new constitution from 1996 gives everyone equal rights, and the country now has twelve official languages."
      ],
      utfordring: [
        "Mandela's greatest challenge was to unite a deeply divided country and to make white South Africans feel safe without giving up justice for the Black majority. In 1995, South Africa hosted the Rugby World Cup. Rugby had been seen as a white sport, but Mandela wore the jersey of the national team, the Springboks, when they won the final. The story is told in the film «Invictus» (2009). Discuss how sport can be used to bring people together.",
        "Why do you think de Klerk decided to end apartheid? Was he forced to by pressure, or did he do it because it was right? Find arguments for both views."
      ],
      stoppOgTenk: "Why do you think people were willing to stand in line for hours to vote in 1994?"
    },
    {
      del: "Freedom – and after",
      tittel: "Truth and reconciliation",
      lett: [
        "After apartheid, South Africa had to deal with its past.",
        "The country set up a **Truth and Reconciliation Commission**, led by Desmond Tutu.",
        "**Victims** could tell what had happened to them.",
        "People who had committed political crimes could get **amnesty** (be forgiven by the law) if they told the **whole truth**."
      ],
      tekst: [
        "How can a country move on after decades of oppression and violence? South Africa chose a special solution. In 1995, the [[Truth and Reconciliation Commission]] (TRC) was set up, led by Desmond Tutu. Its job was to find out what had happened during apartheid, to listen to the victims and to help the country to heal.",
        "More than 20,000 victims gave statements, and many told their stories at public hearings that were shown on television and radio. For the first time, the whole country heard what had happened in prisons, police stations and townships. People who had committed political crimes – on both sides – could apply for [[amnesty]]: If they told the whole truth about what they had done, and the crime had a political motive, they could avoid prosecution. About 7,000 people applied, but only around 850 were granted amnesty.",
        "The commission presented its report in 1998. It concluded that the apartheid state was responsible for most of the abuses, but that the ANC and other liberation movements had also committed serious crimes."
      ],
      utfordring: [
        "The TRC is admired around the world, and many countries have copied the idea. But it is also criticised. Many victims felt that the perpetrators got away too easily, and the compensation to victims was small and came late. Few of those who were refused amnesty were ever put on trial. Discuss: Is truth more important than punishment? Can a country have both?",
        "Compare South Africa's way of dealing with the past with other examples, for example how Germany dealt with the Holocaust, or how Norway has dealt with the Norwegianisation of the Sami (the Truth and Reconciliation Commission in Norway, 2018–2023)."
      ],
      stoppOgTenk: "Do you think it is possible to forgive without forgetting?"
    },
    {
      del: "Freedom – and after",
      tittel: "South Africa today",
      lett: [
        "Today, South Africa is a **democracy** with free elections.",
        "But there are still very big differences between **rich and poor**. Most of the poor are Black.",
        "Many young people do not have a **job**.",
        "Nelson Mandela died in **2013**. People all over the world remembered him."
      ],
      tekst: [
        "South Africa today is a democracy with free elections, a free press, independent courts and one of the most modern constitutions in the world. Black South Africans now hold the highest positions in politics, business, culture and sport, and there is a growing Black middle class.",
        "But the legacy of apartheid is still clear. South Africa is one of the countries with the greatest economic [[inequality]] in the world. Many Black South Africans still live in poor townships far from the city centres, while most of the farmland is still owned by white people. Unemployment is very high – more than three in ten adults, and even more among young people. Crime and violence are serious problems.",
        "The ANC governed alone for thirty years after 1994, but many South Africans became disappointed with corruption and poor public services. In the election in 2024, the ANC lost its majority for the first time and had to form a coalition government with other parties. Nelson Mandela died on 5 December 2013, and world leaders from all continents came to his memorial service."
      ],
      utfordring: [
        "Some young South Africans, born after 1994 – the so-called «born-frees» – criticise the compromises of the 1990s. They argue that political freedom came without economic freedom, because land and wealth stayed in the same hands. Others say that the peaceful transition saved the country from civil war. Discuss both views.",
        "Look at the Freedom Charter from 1955 again. Which of its goals have been reached? Which have not?"
      ]
    },
    {
      del: "Freedom – and after",
      tittel: "Comparing apartheid and Jim Crow",
      lett: [
        "Apartheid in South Africa and **segregation** in the USA had a lot in common.",
        "In both countries, **laws** kept people apart because of their race, and white people held the power.",
        "In both countries, ordinary people **protested** and risked their lives. Leaders like **Mandela** and **King** became symbols.",
        "But there were also **differences**. In the USA, Black people were a **minority**. In South Africa, they were the **majority**."
      ],
      tekst: [
        "The two systems had a lot in common. In both countries, laws separated people by race in schools, transport, housing and public places, and banned marriage between Black and white people. In both countries, Black people were kept away from political power – by literacy tests and threats in the American South, and by a total lack of voting rights in South Africa. And both systems were defended with racist ideas and kept in place by police violence.",
        "There were also important differences. In the USA, Black Americans were about one in ten of the population, and the Constitution, at least on paper, promised them equal rights. The Civil Rights Movement could use the courts, the federal government and the votes of Black citizens in the North. In South Africa, a white minority ruled over a Black majority, and apartheid was the official policy of the national government. There was no higher court or national government to appeal to.",
        "The two struggles inspired each other. Gandhi's ideas went from South Africa to India and on to Martin Luther King. American students protested against apartheid in the 1980s, and South African activists looked to the Civil Rights Movement and to Black Power. Today, both countries are still struggling with the consequences of their history."
      ],
      utfordring: [
        "Use what you have learned in this topic and in «The Civil Rights Movement» to write a comparison. Organise it around three questions: How did the system work? How did people resist? How did the system end?",
        "Why do you think nonviolence remained the main strategy in the USA, while the ANC chose armed struggle? Do you think the outcome would have been different if the choices had been reversed?",
        "Go back to the first topic in this series, «Slavery and Oppression» (9th grade). How are slavery, segregation and apartheid connected?"
      ],
      stoppOgTenk: "What do you think is the most important similarity – and the most important difference – between apartheid and Jim Crow?"
    }
  ],

  tidslinje: [
    { dato: "1652", tekst: "The Dutch East India Company sets up a station at the Cape of Good Hope." },
    { dato: "1806", tekst: "Britain takes control of the Cape Colony." },
    { dato: "1834", tekst: "Slavery is abolished in the Cape Colony." },
    { dato: "1830s", tekst: "The Great Trek: Afrikaners move inland and set up their own republics." },
    { dato: "1867 / 1886", tekst: "Diamonds are found at Kimberley, and gold near Johannesburg." },
    { dato: "1893–1914", tekst: "Mohandas Gandhi lives in South Africa and develops nonviolent resistance." },
    { dato: "1899–1902", tekst: "The South African War (the Boer War) between Britain and the Afrikaner republics." },
    { dato: "1910", tekst: "The Union of South Africa is formed. Almost only white men can vote." },
    { dato: "1912", tekst: "The organisation that becomes the ANC is founded." },
    { dato: "1913", tekst: "The Natives Land Act: Black South Africans can only own land in about 7 percent of the country." },
    { dato: "1948", tekst: "The National Party wins the election and introduces apartheid." },
    { dato: "1950", tekst: "The Population Registration Act and the Group Areas Act." },
    { dato: "1952", tekst: "The Defiance Campaign: more than 8,000 people are arrested." },
    { dato: "1953", tekst: "The Bantu Education Act creates a poorer school system for Black children." },
    { dato: "1955", tekst: "The Freedom Charter is adopted at Kliptown." },
    { dato: "9 August 1956", tekst: "About 20,000 women march to the Union Buildings in Pretoria." },
    { dato: "1960", tekst: "Albert Lutuli, leader of the ANC, receives the Nobel Peace Prize." },
    { dato: "21 March 1960", tekst: "The Sharpeville massacre: 69 people are killed. The ANC and PAC are banned." },
    { dato: "1961", tekst: "Umkhonto we Sizwe, the armed wing of the ANC, is formed." },
    { dato: "1964", tekst: "Nelson Mandela is sentenced to life in prison. South Africa is excluded from the Olympic Games." },
    { dato: "1966", tekst: "District Six in Cape Town is declared a «white» area. About 60,000 people are later forced to move." },
    { dato: "1960–1983", tekst: "About 3.5 million people are forcibly moved, many to the homelands." },
    { dato: "1967", tekst: "The Norwegian Council for Southern Africa is founded." },
    { dato: "16 June 1976", tekst: "The Soweto uprising." },
    { dato: "12 September 1977", tekst: "Steve Biko dies in police custody. The UN introduces an arms embargo." },
    { dato: "1984", tekst: "Desmond Tutu receives the Nobel Peace Prize in Oslo." },
    { dato: "1985", tekst: "Norwegian school students support young South Africans through Operasjon Dagsverk." },
    { dato: "1986", tekst: "The USA introduces strong sanctions against South Africa." },
    { dato: "1987", tekst: "The Storting passes a law against most trade with South Africa." },
    { dato: "1988", tekst: "A concert for Mandela's 70th birthday at Wembley is seen by millions." },
    { dato: "11 February 1990", tekst: "Nelson Mandela is released after 27 years in prison." },
    { dato: "1993", tekst: "Mandela and de Klerk share the Nobel Peace Prize." },
    { dato: "27 April 1994", tekst: "The first election where all adults can vote." },
    { dato: "10 May 1994", tekst: "Nelson Mandela becomes South Africa's first Black President." },
    { dato: "1995", tekst: "South Africa wins the Rugby World Cup. The Truth and Reconciliation Commission is set up." },
    { dato: "1996", tekst: "A new constitution gives equal rights to all." },
    { dato: "1998", tekst: "The Truth and Reconciliation Commission presents its report." },
    { dato: "5 December 2013", tekst: "Nelson Mandela dies." },
    { dato: "2024", tekst: "The ANC loses its majority for the first time and forms a coalition government." }
  ],

  personer: [
    { navn: "Mohandas Gandhi", levde: "1869–1948", rolle: "Lawyer and leader of nonviolent resistance", tekst: "As a young lawyer in South Africa (1893–1914), he fought against laws that discriminated against Indians and developed his method of nonviolent resistance, which he later used in India." },
    { navn: "Albert Lutuli", levde: "1898–1967", rolle: "President of the ANC", tekst: "He led the ANC in the 1950s and believed in nonviolence. In 1960 he became the first African to receive the Nobel Peace Prize." },
    { navn: "Nelson Mandela", levde: "1918–2013", rolle: "ANC leader and President of South Africa 1994–1999", tekst: "He spent 27 years in prison, 18 of them on Robben Island. After his release in 1990, he led the negotiations that ended apartheid and became the country's first Black President. Nobel Peace Prize 1993." },
    { navn: "Walter Sisulu", levde: "1912–2003", rolle: "ANC leader", tekst: "He was Mandela's mentor and closest friend in the ANC. He was sentenced to life in prison together with Mandela in 1964." },
    { navn: "Oliver Tambo", levde: "1917–1993", rolle: "ANC leader in exile", tekst: "He opened a law firm with Mandela in Johannesburg. From 1960 he led the ANC from exile for thirty years and built international support for the struggle." },
    { navn: "Winnie Madikizela-Mandela", levde: "1936–2018", rolle: "Activist", tekst: "She kept Mandela's name alive while he was in prison and was herself banned, arrested and sent into internal exile. Later, she was a controversial figure because of violence linked to her bodyguards." },
    { navn: "Steve Biko", levde: "1946–1977", rolle: "Leader of the Black Consciousness movement", tekst: "He taught Black South Africans to be proud of themselves and to lead their own struggle. He died in police custody in 1977." },
    { navn: "Desmond Tutu", levde: "1931–2021", rolle: "Archbishop and peace activist", tekst: "He spoke out against apartheid and for nonviolence and international pressure. He received the Nobel Peace Prize in Oslo in 1984 and led the Truth and Reconciliation Commission." },
    { navn: "F.W. de Klerk", levde: "1936–2021", rolle: "President of South Africa 1989–1994", tekst: "He lifted the ban on the ANC, released Nelson Mandela in 1990 and negotiated the end of apartheid. He shared the Nobel Peace Prize with Mandela in 1993." },
    { navn: "Hector Pieterson", levde: "1963–1976", rolle: "Schoolboy in Soweto", tekst: "He was one of the first students killed when police opened fire on the student march in Soweto on 16 June 1976. The memorial and museum in his name stand close to the place where he was shot." }
  ],

  ord: {
    "apartheid": "apartheid – «apartness»; the system of racial segregation in South Africa from 1948 to 1994.",
    "Afrikaner": "afrikaner / boer – a white South African whose ancestors were mainly Dutch settlers; their language is Afrikaans.",
    "migrant labour": "fremmedarbeid / vandrearbeid – work far from home, where workers live in hostels away from their families.",
    "African National Congress": "ANC – the most important organisation in the struggle against apartheid, founded in 1912.",
    "Population Registration Act": "loven om registrering av befolkningen – the law from 1950 that put every person into a racial group.",
    "township": "township – a poor residential area for Black people on the edge of a city.",
    "pass laws": "passlovene – laws that forced Black South Africans to carry a passbook showing where they could live and work.",
    "homeland": "hjemland / bantustan – a poor area that the government said was the «home» of a Black ethnic group.",
    "forced removal": "tvangsflytting – when people are forced by the state to leave their homes.",
    "civil disobedience": "sivil ulydighet – breaking an unjust law openly and peacefully, and accepting the punishment.",
    "Freedom Charter": "Frihetscharteret – the programme from 1955 that said South Africa belongs to all who live in it.",
    "Sharpeville massacre": "Sharpeville-massakren – when police killed 69 people at a protest against the pass laws on 21 March 1960.",
    "armed struggle": "væpnet kamp – using weapons and sabotage to fight a government.",
    "sabotage": "sabotasje – damaging buildings, machines or power lines to weaken an enemy.",
    "Nelson Mandela": "Nelson Mandela – ANC leader who spent 27 years in prison and became South Africa's first Black President.",
    "Robben Island": "Robben Island – the prison island off Cape Town where Mandela and other political prisoners were held.",
    "exile": "eksil – having to live outside your own country, usually for political reasons.",
    "Steve Biko": "Steve Biko – the leader of the Black Consciousness movement, who died in police custody in 1977.",
    "Black Consciousness": "svart bevissthet – a movement that taught Black South Africans to be proud of themselves and lead their own struggle.",
    "Soweto uprising": "Soweto-opprøret – the student protest that began on 16 June 1976 against teaching in Afrikaans.",
    "boycott": "boikott – refusing to buy, use or take part in something as a protest.",
    "sanction": "sanksjon – a punishment, for example a ban on trade, that countries use to put pressure on another country.",
    "embargo": "embargo – an official ban on trade in certain goods, for example weapons.",
    "Desmond Tutu": "Desmond Tutu – the archbishop who fought apartheid with nonviolence and won the Nobel Peace Prize in 1984.",
    "negotiation": "forhandling – talks where two sides try to reach an agreement.",
    "Truth and Reconciliation Commission": "Sannhets- og forsoningskommisjonen – the commission that heard victims and perpetrators after apartheid.",
    "amnesty": "amnesti – when the state decides not to punish someone for a crime.",
    "reconciliation": "forsoning – when people who have been enemies make peace and learn to live together.",
    "Rainbow Nation": "regnbuenasjonen – Tutu's and Mandela's name for a new South Africa where all groups live together.",
    "inequality": "ulikhet – big differences between people, for example in money, land or opportunities."
  },

  sammendrag: [
    "South Africa was colonised by the Dutch from 1652 and later by the British. Africans lost most of their land.",
    "After diamonds and gold were found, Black workers were used as cheap migrant labour, and a law from 1913 limited Black land ownership to a small part of the country.",
    "In 1948, the National Party introduced apartheid. Everyone was registered in a racial group that decided where they could live, go to school, work and whom they could marry.",
    "Black South Africans had no vote, had to carry passes and were forced into townships and homelands.",
    "The ANC led the resistance, first with nonviolent methods like the Defiance Campaign and the Freedom Charter. After Sharpeville in 1960, it was banned and turned to armed struggle.",
    "Nelson Mandela was sentenced to life in prison in 1964 and spent 27 years in prison. Steve Biko died in police custody in 1977, and the Soweto uprising in 1976 showed that young people would not accept apartheid.",
    "Countries and people all over the world, also in Norway, used boycotts and sanctions against South Africa.",
    "Mandela was released in 1990, and in 1994 South Africa held its first free election. Mandela became the first Black President.",
    "The Truth and Reconciliation Commission let victims tell their stories and gave amnesty to some who told the whole truth.",
    "South Africa is a democracy today, but it is still one of the most unequal countries in the world."
  ],

  oppgaver: {
    1: {
      finn: [
        "What does the word apartheid mean?",
        "When was apartheid introduced, and when did it end?",
        "Into which four groups were South Africans registered?",
        "What happened in Sharpeville on 21 March 1960?",
        "How long was Nelson Mandela in prison?",
        "What happened in Soweto on 16 June 1976?",
        "What was Operasjon Dagsverk in 1985?"
      ],
      forsta: [
        "Explain in your own words what a township and a homeland were.",
        "Explain what the pass laws meant for Black South Africans.",
        "Explain why Nelson Mandela became a symbol all over the world."
      ],
      diskuter: [
        { tekst: "Which apartheid law do you think was the most unfair? Why?", partner: true },
        { tekst: "Which person in this topic do you admire the most? Why?", partner: true }
      ]
    },
    2: {
      finn: [
        "Find three different forms of resistance against apartheid, and give an example of each.",
        "Find three ways in which other countries put pressure on South Africa.",
        "Make a short fact file about Nelson Mandela, Desmond Tutu and Steve Biko."
      ],
      forsta: [
        "Explain why the ANC decided to use armed struggle after 1960.",
        "Explain why the Soweto students protested against teaching in Afrikaans.",
        "Explain how the Truth and Reconciliation Commission worked.",
        "Explain why de Klerk decided to release Mandela and end apartheid."
      ],
      diskuter: [
        { tekst: "Do boycotts and sanctions work? Use examples from the topic.", partner: true },
        { tekst: "Is truth more important than punishment after a period of oppression?", partner: true },
        "Was it right of the ANC to use violence against apartheid?"
      ]
    },
    3: {
      finn: [
        "Use at least four sections to show how laws, violence and ideas worked together to keep apartheid in place.",
        "Compare the role of young people in Soweto in 1976 with the role of young people in the Civil Rights Movement in the USA."
      ],
      forsta: [
        "Explain the most important similarities and differences between apartheid in South Africa and segregation in the USA.",
        "Explain why many South Africans feel that political freedom has not yet led to economic freedom."
      ],
      diskuter: [
        "What ended apartheid: the resistance inside South Africa, pressure from the world, or the end of the Cold War? Discuss, using examples.",
        "Norway supported the struggle against apartheid, but Norwegian ships also carried oil to South Africa. Discuss Norway's role.",
        "Is it possible to build a «Rainbow Nation» after decades of oppression? Use South Africa today as an example.",
        "Exam practice: Write a good problem statement (problemstilling) for an oral presentation about apartheid. Then write three main points and find one source for each."
      ]
    }
  },

  kobletTil: ["sf10-apartheid", "en9-slavery", "en10-civil-rights", "sf10-rasisme-diskriminering", "sf10-fn-menneskerettigheter", "sf9-kolonialisme", "sf10-avkolonisering", "en10-democracy-citizenship", "en8-sports"],

  kilder: [
    { tittel: "Store norske leksikon: apartheid", url: "https://snl.no/apartheid" },
    { tittel: "Store norske leksikon: Nelson Mandela", url: "https://snl.no/Nelson_Mandela" },
    { tittel: "Store norske leksikon: African National Congress", url: "https://snl.no/African_National_Congress" },
    { tittel: "Store norske leksikon: Desmond Tutu", url: "https://snl.no/Desmond_Tutu" },
    { tittel: "Store norske leksikon: segregering", url: "https://snl.no/segregering" },
    { tittel: "Store norske leksikon: rasisme", url: "https://snl.no/rasisme" },
    { tittel: "NDLA: søk på «apartheid»", url: "https://ndla.no/search?query=apartheid" },
    { tittel: "The Nobel Prize: Nelson Mandela – facts", url: "https://www.nobelprize.org/prizes/peace/1993/mandela/facts/" },
    { tittel: "Nelson Mandela Foundation", url: "https://www.nelsonmandela.org/" }
  ],

  kontroller: [
    "1652 Kapp; 1806 britisk (formelt 1814); slaveriet avskaffet 1834 (SNL: Kappkolonien hadde ca. 20 000 slaver rundt 1800); diamanter 1867, gull 1886; boerkrigen 1899–1902; Unionen 1910; SANNC 1912 (ANC fra 1923); Natives Land Act 1913 (ca. 7 %, senere ca. 13 % i 1936).",
    "Gandhi i Sør-Afrika 1893–1914.",
    "1948 Nasjonalistpartiet; Population Registration Act og Group Areas Act 1950; Mixed Marriages Act 1949; Immorality Act 1950; Bantu Education Act 1953.",
    "District Six: erklært hvitt område 11.2.1966; ca. 60 000 flyttet. Hjemland: ti; fire «uavhengige» (Transkei, Bophuthatswana, Venda, Ciskei); ca. 3,5 mill. tvangsflyttet 1960–1983 (Surplus People Project).",
    "Defiance Campaign 1952: over 8 000 arrestert. Frihetscharteret 26.6.1955 Kliptown, ca. 3 000 delegater. Kvinnemarsjen 9.8.1956, ca. 20 000. Forræderisaken 1956–1961: 156 tiltalt, ingen dømt.",
    "Sharpeville 21.3.1960: 69 drept (PAC-aksjon). ANC/PAC forbudt april 1960. MK 16.12.1961. Mandela arrestert 5.8.1962; Rivonia-dommen 12.6.1964 (åtte livstid). Robben Island 1964–1982, Pollsmoor 1982–1988, Victor Verster 1988–1990.",
    "Mandela sto på amerikansk terrorovervåkingsliste til 2008. Mandelas tale fra rettssaken er omtalt, ikke sitert.",
    "Biko: f. 18.12.1946, død 12.9.1977. FNs bindende våpenembargo 4.11.1977 (res. 418). FN: apartheid en forbrytelse mot menneskeheten 1973.",
    "Soweto 16.6.1976; afrikaans-vedtaket 1974; Hector Pieterson f. 1963 – ofte omtalt som 12 eller 13 år (vi skriver bare «a schoolboy»). Offisielt 176 drept de første dagene, anslag på flere hundre totalt.",
    "OL: utestengt fra 1964 (formelt utvist fra IOK 1970), tilbake 1992. Wembley-konserten 11.6.1988. USA: Comprehensive Anti-Apartheid Act 1986 (vetoet overstyrt). Fellesrådet 1967; Operasjon Dagsverk 1985; Stortingets boikottlov 1987. Lutuli fredspris 1960; Tutu 1984; Mandela og de Klerk 1993.",
    "De Klerk-talen 2.2.1990; Mandela løslatt 11.2.1990; valg 26.–29.4.1994 (27.4 = Freedom Day), ANC 62,65 %; innsettelse 10.5.1994; grunnloven 1996; tolv offisielle språk (tegnspråk fra 2023). Rugby-VM 24.6.1995.",
    "TRC: opprettet 1995, høringer fra 1996; ca. 21 000 offererklæringer; 7 112 amnestisøknader, 849 innvilget; hovedrapport 29.10.1998. Biko-saken: fem politimenn nektet amnesti 1999, aldri tiltalt.",
    "Arbeidsledighet over 30 % (2024–2025). ANC ca. 40 % i 2024, samlingsregjering (GNU). Mandela død 5.12.2013. Tutu død 26.12.2021. De Klerk død 11.11.2021.",
    "Sjekk at kildelenkene fungerer."
  ]
};
