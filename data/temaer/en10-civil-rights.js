/* Tema: The Civil Rights Movement (engelsk, 10. trinn)
   Formatering: se forklaringen øverst i sf8-industrielle-revolusjonen.js
   Laget desember 2026 som et stort tema med seks deler og tekst på tre nivåer (lett / vanlig / utfordring).
   Bygger videre på slaveri-delen i en10-oppression. Følger lærerens presentasjon
   «The Civil Rights Movement (1950s–1960s)» som et grovt utgangspunkt.
   Faktagrunnlag: Store norske leksikon (borgerrettsbevegelsen, Jim Crow, segregering, rasisme, NAACP,
   Rosa Parks, Martin Luther King, Malcolm X, Thurgood Marshall, Ku Klux Klan, Black Power,
   USAs historie 1945–1981) og NDLA (From Slavery to Civil Rights). Bare brukt som faktagrunnlag –
   all tekst er skrevet med egne ord. Taler og brev av Martin Luther King er omtalt, ikke sitert
   (de er fortsatt beskyttet av opphavsrett).
   Bildene (data/bilder.js) har fri lisens: falt i det fri, CC0, CC BY eller CC BY-SA. */

window.LV = window.LV || {};
window.LV.tema = {
  id: "en10-civil-rights",
  fag: "engelsk",
  trinn: 10,
  sprak: "en",
  tittel: "The Civil Rights Movement",

  ingress: "In 1865, slavery ended in the United States. But freedom on paper was not the same as freedom in real life. For almost a hundred years, Black Americans in the South lived under laws that kept them apart from white people, took away their right to vote and kept them poor. Then, in the 1950s and 1960s, ordinary people – students, church members, workers, lawyers and children – stood up together. They boycotted buses, sat down at lunch counters, rode buses across the South and marched in their hundreds of thousands. In this topic, you will learn how they changed a nation, who the leaders were, and why the struggle is still going on.",

  maal: [
    "explain how the end of slavery was followed by the Jim Crow era, and what segregation meant in daily life",
    "describe the most important events of the Civil Rights Movement from 1954 to 1968",
    "present important people in the movement and compare their ideas, especially Martin Luther King Jr. and Malcolm X",
    "explain and compare different ways of protesting, such as boycotts, sit-ins, marches, court cases and civil disobedience",
    "discuss what the movement achieved, what it did not achieve, and how films and other texts show this history"
  ],

  startsporsmal: "Imagine that a law said you could not sit where you wanted on the bus, go to the school nearest your home or vote – because of the colour of your skin. What would you do? What could you do?",

  avsnitt: [
    // =========================================================
    // PART 1: FROM SLAVERY TO SEGREGATION
    // =========================================================
    {
      del: "From slavery to segregation",
      tittel: "Freedom on paper",
      lett: [
        "In the topic **Slavery and Oppression**, you read about slavery in America. After the [[Civil War]] (1861–1865), slavery was finally **abolished**. About **four million** people became free.",
        "Three new [[amendments|amendment]] (changes) to the Constitution gave Black Americans new rights: freedom, **citizenship** and, for men, the **right to vote**.",
        "In the years after the war, Black men were elected to Congress for the first time. This time is called **Reconstruction**."
      ],
      tekst: [
        "In the topic «Slavery and Oppression», you read about slavery in America. After the [[Civil War]] (1861–1865), the [[13th Amendment]] to the Constitution abolished slavery in 1865. About four million enslaved people were now free. Two more amendments followed: The 14th Amendment (1868) made everyone born in the USA a citizen with «equal protection of the laws», and the 15th Amendment (1870) said that no man could be denied the right to vote because of his race.",
        "The years from 1865 to 1877 are called [[Reconstruction]]. Soldiers from the North stayed in the South to make sure the new laws were followed. Formerly enslaved people started schools and churches, searched for family members who had been sold away, and voted for the first time. Hundreds of Black men were elected to state governments, and some to Congress. In 1870, Hiram Revels from Mississippi became the first Black member of the US Senate.",
        "But many white Southerners refused to accept that Black people were their equals. Freedom had been written into the Constitution – the question was whether it would be real."
      ],
      utfordring: [
        "Historians often call Reconstruction «America's unfinished revolution». For a short time, the USA tried to build a society where Black and white men had the same political rights. That was very radical for its time.",
        "Freedom did not come with land or money. Most freed people had nothing but their labour. Many ended up as [[sharecroppers|sharecropper]]: They farmed land owned by white landowners and paid with a large part of the harvest. Debts to the landowner often grew every year, so families were trapped in poverty in a system that looked a lot like the old one.",
        "As you read on, notice the gap between what the Constitution promised and what happened in real life. The Civil Rights Movement of the 1950s and 1960s was largely a fight to make the promises of the 1860s come true."
      ],
      stoppOgTenk: "Is a right worth anything if nobody makes sure that it is respected?"
    },
    {
      del: "From slavery to segregation",
      tittel: "The end of Reconstruction",
      lett: [
        "In **1877**, the soldiers from the North left the South.",
        "White politicians in the South took back power. They made new laws that took away many of the rights Black people had won.",
        "Groups like the **Ku Klux Klan** used threats and violence to scare Black people away from voting and taking part in society."
      ],
      tekst: [
        "In 1877, after a disputed presidential election, the federal government agreed to pull its soldiers out of the South. Reconstruction was over. White Southern politicians quickly took back control of the state governments, and they set out to undo what Reconstruction had built.",
        "Even before 1877, several Southern states had passed [[Black Codes|Black Code]] – laws that limited where freed people could live and work, and that could punish them for being «without work». Secret organisations such as the [[Ku Klux Klan]], founded in Tennessee in 1865–1866, used threats and violence to frighten Black voters and their white allies.",
        "Without federal protection, Black Americans in the South were left to fend for themselves. The rights in the Constitution were still there on paper, but in many places nobody would enforce them."
      ],
      utfordring: [
        "The end of Reconstruction shows how important it is who **enforces** the law. The 14th and 15th Amendments were never repealed. Instead, Southern states found ways around them, and the federal government and the Supreme Court mostly looked away for the next seventy years.",
        "Many white Southerners told the story of Reconstruction as a time of chaos and corruption, and of the years after 1877 as a «redemption». For a long time, this version was taught in American schools and shown in popular films. Historians today see it very differently. This is a good example of how the story of the past can be used to defend power in the present."
      ]
    },
    {
      del: "From slavery to segregation",
      tittel: "Jim Crow: separate and unequal",
      lett: [
        "From the **1880s**, the Southern states made laws that kept Black and white people **apart**. This is called [[segregation]].",
        "The laws were called **Jim Crow laws**. There were separate schools, buses, waiting rooms, toilets, hospitals and even cemeteries.",
        "In **1896**, the Supreme Court said this was legal, as long as things were **«separate but equal»**.",
        "But it was never equal. Schools and services for Black people got much less money."
      ],
      tekst: [
        "From the 1880s and 1890s, the Southern states passed laws that separated Black and white people in almost every part of life. These laws are known as [[Jim Crow laws|Jim Crow]]. The name came from a racist stage character from the 1820s that mocked Black people. Under Jim Crow, there were separate schools, railway carriages, buses, waiting rooms, toilets, drinking fountains, parks, hospitals, restaurants and even cemeteries. Marriage between Black and white people was banned in many states.",
        "In 1896, the US [[Supreme Court]] decided the case [[Plessy v. Ferguson]]. Homer Plessy, who was one-eighth Black, had sat in a «whites only» train carriage in Louisiana to test the law. The court ruled that segregation did not break the Constitution as long as the facilities were «separate but equal». This ruling gave segregation the blessing of the highest court in the land.",
        "In practice, things were never equal. Schools for Black children got far less money, had fewer books and older buildings, and the teachers were paid less. [[Segregation]] sent a clear message every single day: that Black people were seen as second-class citizens."
      ],
      utfordring: [
        "Historians distinguish between **de jure** segregation – separation required by law, as in the South – and **de facto** segregation – separation that happens in practice, through custom, housing and money, as in many Northern cities. Jim Crow was de jure. When the laws were abolished in the 1960s, much de facto segregation remained.",
        "Jim Crow was supported by so-called «scientific racism», which claimed that humans could be ranked into higher and lower races. These ideas were widely accepted in the USA and Europe around 1900, and they gave segregation an appearance of legitimacy. Today we know they were completely wrong.",
        "Justice John Marshall Harlan was the only one of the nine judges who disagreed in Plessy v. Ferguson. He argued that the Constitution is «color-blind». His dissent was largely ignored in 1896, but it became an important argument for the civil rights lawyers more than fifty years later."
      ],
      stoppOgTenk: "Why do you think the Supreme Court’s idea of «separate but equal» never led to equal conditions?"
    },
    {
      del: "From slavery to segregation",
      tittel: "Taking away the vote",
      lett: [
        "The Constitution said that Black men had the **right to vote**. But the Southern states found ways to stop them.",
        "People had to pay a **poll tax** to vote. Many were too poor.",
        "They had to pass a **literacy test**. White officials made the tests almost impossible for Black people to pass.",
        "People who tried to register could also lose their jobs or be threatened."
      ],
      tekst: [
        "The 15th Amendment said that no one could be denied the vote because of their race. So the Southern states used rules that did not mention race at all, but that were designed to keep Black citizens away from the ballot box. One was the [[poll tax]]: a fee you had to pay before you could vote, which many poor people could not afford. Another was the [[literacy test]]: Voters had to read and explain a passage of the state constitution to a white official, who decided whether they had passed.",
        "Some states added so-called «grandfather clauses», which let men vote without a test if their grandfather had been allowed to vote before the Civil War – which no formerly enslaved person's grandfather had. Registration offices could be open only a few hours, at times when working people could not come. And people who tried to register could lose their jobs, be evicted from their homes or be threatened with violence.",
        "The result was dramatic. In Louisiana, more than 130,000 Black voters were registered in 1896. Eight years later, there were only about 1,300. In large parts of the South, very few Black citizens voted until the late 1960s."
      ],
      utfordring: [
        "These rules are an example of how a law can look neutral but have a discriminatory purpose and effect. Poll taxes also kept many poor white people from voting, but the main targets were Black voters, and white officials could use the literacy tests very differently for Black and white applicants.",
        "Without the vote, Black Southerners could not vote out the politicians who made the Jim Crow laws. They could not become judges, sit on juries or elect sheriffs who would protect them. That is why the right to vote became one of the most important goals of the Civil Rights Movement.",
        "The fight over voting rules is not only history. Questions about who can register, which ID is needed, and how voting districts are drawn are still debated in the USA today."
      ]
    },
    {
      del: "From slavery to segregation",
      tittel: "Living with fear",
      lett: [
        "Jim Crow was kept in place by **fear**.",
        "Black people who broke the rules, or were only accused of it, could be attacked or killed by mobs. Often, nobody was punished.",
        "Groups like the **Ku Klux Klan** grew strong again in the 1920s.",
        "Today, a memorial in Alabama remembers the victims."
      ],
      tekst: [
        "The Jim Crow system was not only built on laws. It was also kept in place by fear. Black people who were accused of breaking the unwritten rules – for example by talking back to a white person, or by being successful in business – could be attacked by white mobs. Thousands were killed without any trial. Researchers at the Tuskegee Institute counted more than 3,400 Black Americans who were murdered in this way between 1882 and 1968. The real number is probably higher. Very few of the killers were ever punished.",
        "In the 1920s, the [[Ku Klux Klan]] grew into a mass movement with millions of members, also outside the South. It was against Black people, but also against Catholics, Jews and immigrants. Members marched openly in the streets, even in the capital, Washington, D.C.",
        "In 1955, the murder of a 14-year-old boy from Chicago, Emmett Till, during a visit to Mississippi shocked the nation. His mother insisted on an open coffin so that the world could see what had been done. The men accused of the crime were set free by an all-white jury. Many activists later said that this case made them decide to act."
      ],
      utfordring: [
        "Violence and the law worked together. When police, judges and juries refused to protect Black citizens, the violence sent a message that the system would not help them. This is one reason why the movement later put so much effort into getting federal laws and federal protection.",
        "The journalist and activist **Ida B. Wells** collected facts about these killings in the 1890s and showed that the common excuses for them were false. She had to leave the South because of threats, but continued her work from Chicago.",
        "In 2018, the National Memorial for Peace and Justice opened in Montgomery, Alabama. It remembers the victims by name and county. Discuss why it can be important for a country to build memorials to the darkest parts of its own history."
      ],
      stoppOgTenk: "Why do you think Emmett Till’s mother wanted the whole world to see what had happened to her son?"
    },
    {
      del: "From slavery to segregation",
      tittel: "The Great Migration",
      lett: [
        "Many Black people **left the South**. They moved to cities in the North and West, like Chicago, New York and Detroit.",
        "This is called the **Great Migration**. About **six million** people moved between 1910 and 1970.",
        "In the North, there were no Jim Crow laws. But there was still **discrimination** in jobs and housing.",
        "In Harlem in New York, Black artists, writers and musicians created a new culture: the **Harlem Renaissance**."
      ],
      tekst: [
        "Between about 1910 and 1970, around six million Black Americans left the rural South and moved to cities in the North and West, such as Chicago, New York, Detroit, Philadelphia and Los Angeles. This movement is called the [[Great Migration]]. People left to escape Jim Crow and violence, and to find jobs in factories, especially during the two world wars.",
        "Life in the North was better in many ways. Black citizens could vote, and children went to better schools. But there was still a lot of [[discrimination]]. Many employers would not hire Black workers for good jobs, and many neighbourhoods were closed to Black families. Banks and the government marked Black neighbourhoods as «risky» on maps and refused to give loans there. This practice is called [[redlining]].",
        "The Great Migration also changed American culture. In the 1920s, the New York neighbourhood of Harlem became the centre of the [[Harlem Renaissance]], with writers like Langston Hughes and Zora Neale Hurston, and jazz musicians like Duke Ellington and Louis Armstrong. Black music, from jazz and blues to soul, became a central part of American popular culture."
      ],
      utfordring: [
        "The Great Migration gave Black Americans something new: political power. In Northern cities they could vote, and their votes mattered in close elections. Politicians in Washington could no longer ignore them completely. This was an important background for the Civil Rights Movement.",
        "Redlining shows how de facto segregation could be created by decisions that were not called «segregation laws». Because Black families could not get loans, they could not buy homes and build wealth that they could pass on to their children. Researchers argue that this is one reason for the large gap in wealth between Black and white families in the USA today.",
        "Think about what you know about migration from other topics. What do people usually hope for when they move? What do they often meet when they arrive?"
      ]
    },

    // =========================================================
    // PART 2: THE STRUGGLE BEGINS
    // =========================================================
    {
      del: "The struggle begins",
      tittel: "Fighting in the courts: the NAACP",
      lett: [
        "In **1909**, Black and white activists started an organisation called the **NAACP**.",
        "The NAACP wanted equal rights for Black Americans. It used **lawyers and courts** to fight unfair laws.",
        "The most famous NAACP lawyer was **Thurgood Marshall**. He won many cases in the Supreme Court."
      ],
      tekst: [
        "In 1909, a group of Black and white activists founded the [[NAACP]] – the National Association for the Advancement of Colored People. One of the founders was the historian and writer **W.E.B. Du Bois**, who edited the organisation's magazine, The Crisis, for many years. Ida B. Wells was also among the founders. The NAACP wanted to end segregation and give Black Americans the full rights the Constitution promised.",
        "The NAACP had a clear strategy: to fight segregation in the courts, one case at a time. The lawyer **Charles Hamilton Houston** trained a whole generation of Black lawyers at Howard University in Washington. He believed that a lawyer should be a «social engineer» who used the law to change society.",
        "Houston's most famous student was [[Thurgood Marshall]]. He travelled around the South, often in danger, to defend Black people in court and to challenge segregation. He started by attacking segregation at universities and law schools, where it was easiest to show that the Black schools were not equal."
      ],
      utfordring: [
        "The legal strategy was slow, but clever. Instead of attacking «separate but equal» directly, the lawyers first showed again and again that things were not equal. Each victory created a [[precedent]] – an earlier ruling that later courts must follow – that made the next case easier to win.",
        "Not everyone agreed with this strategy. Some activists felt that court cases took too long and depended too much on lawyers and white judges. This debate – between working inside the system and putting pressure on it from outside – runs through the whole history of the movement."
      ]
    },
    {
      del: "The struggle begins",
      tittel: "World War II: fighting on two fronts",
      lett: [
        "About **one million** Black Americans fought for the USA in **World War II** (1939–1945).",
        "They fought for freedom in Europe and Asia – but in the army, they had to serve in **separate units**.",
        "Black newspapers talked about a **«Double V»**: victory over the enemy abroad, and victory over racism at home.",
        "In **1948**, President Truman ended segregation in the armed forces. In **1947**, **Jackie Robinson** became the first Black player in modern Major League Baseball."
      ],
      tekst: [
        "About one million Black Americans served in the armed forces during World War II, but in segregated units, and often in support roles rather than combat. Some units became famous for their skill and courage, such as the **Tuskegee Airmen**, the first Black pilots in the US military.",
        "In 1942, the Black newspaper The Pittsburgh Courier launched the **Double V campaign**: victory against fascism abroad and victory against racism at home. Many Black soldiers asked a simple question: How can we fight for freedom in Europe when we do not have it in our own country? When they came home, many refused to accept Jim Crow any longer.",
        "In 1948, President Harry Truman signed **Executive Order 9981**, which ordered the end of segregation in the armed forces. A year earlier, in 1947, **Jackie Robinson** had broken the «colour line» in baseball when he played for the Brooklyn Dodgers. He faced insults and threats, but became one of the best players in the league. Sport became one of the first arenas where Americans could see Black and white people on the same team."
      ],
      utfordring: [
        "The Cold War after 1945 also put pressure on the USA. The Soviet Union used American racism in its propaganda to win over newly independent countries in Africa and Asia. Some American leaders began to see segregation as a problem for the country's reputation in the world. Discuss: Is it a weakness or a strength for a movement when its goals match the interests of the government?",
        "Jackie Robinson agreed not to answer back to insults during his first seasons, because he knew that any reaction would be used against him. Compare this with the discipline of nonviolent protest later in this topic."
      ],
      stoppOgTenk: "What do you think it felt like to come home from a war for freedom to a country with Jim Crow laws?"
    },
    {
      del: "The struggle begins",
      tittel: "Brown v. Board of Education (1954)",
      lett: [
        "In **1954**, the Supreme Court made one of the most important decisions in American history: **Brown v. Board of Education**.",
        "All nine judges agreed: **Segregated schools are against the Constitution.**",
        "The court said that separate schools could never be equal.",
        "But many Southern states **refused** to follow the decision."
      ],
      tekst: [
        "In the early 1950s, the NAACP and Thurgood Marshall brought five cases from different states to the Supreme Court together. One of them was about Linda Brown, a Black girl in Topeka, Kansas, who had to travel far to a Black school even though there was a white school close to her home. The cases became known as [[Brown v. Board of Education]].",
        "On 17 May 1954, the court gave its answer. All nine judges agreed, led by Chief Justice Earl Warren. The court said that separate schools were «inherently unequal», because segregation made Black children feel that they were inferior. With this, the rule of «separate but equal» from Plessy v. Ferguson was overturned – at least for schools.",
        "But the court did not say how fast schools had to change. In a second ruling in 1955, it only said that [[desegregation]] should happen «with all deliberate speed». Many Southern politicians promised **massive resistance**. In 1956, about one hundred members of Congress from the South signed the «Southern Manifesto» against the ruling. Ten years after Brown, very few Black children in the Deep South went to school with white children."
      ],
      utfordring: [
        "Brown v. Board is a good example of the difference between a legal victory and real change. The law changed overnight, but society did not. Discuss what is needed, in addition to a court ruling, for a society to actually change.",
        "The lawyers used research by the psychologists Kenneth and Mamie Clark. In their «doll tests», many Black children preferred white dolls to Black dolls, which the researchers saw as a sign of how segregation harmed children's self-image. Using social science in a court case was new and controversial.",
        "The phrase «with all deliberate speed» is often criticised. Why do you think the court chose such a vague formulation? Who gained from it?"
      ],
      stoppOgTenk: "Why is it not enough that a court says something is illegal?"
    },

    // =========================================================
    // PART 3: PROTEST THAT CHANGED AMERICA
    // =========================================================
    {
      del: "Protest that changed America",
      tittel: "Rosa Parks and the Montgomery Bus Boycott",
      lett: [
        "On **1 December 1955**, **Rosa Parks** was on a bus in Montgomery, Alabama. The driver told her to give her seat to a white man. She said **no**.",
        "She was arrested. The Black community decided to **boycott** the buses – to stop using them.",
        "For **381 days**, people walked, shared cars or took taxis. The bus company lost a lot of money.",
        "A young minister, **Martin Luther King Jr.**, became the leader of the boycott.",
        "In **1956**, the Supreme Court said that segregated buses were illegal. The boycott had won."
      ],
      tekst: [
        "In Montgomery, Alabama, the front seats of the city buses were for white passengers. Black passengers had to sit at the back, and if the bus was full, they had to give up their seats. On 1 December 1955, [[Rosa Parks]], a 42-year-old seamstress, refused when the driver told her to stand up for a white man. She was arrested.",
        "Rosa Parks was not just a tired woman who happened to say no. She was an experienced activist and secretary of the local NAACP. Earlier that year, a 15-year-old girl, **Claudette Colvin**, had done the same thing, but the leaders thought Parks's case would be a stronger symbol. Within days, the Black community started a [[boycott]] of the city buses. They formed the Montgomery Improvement Association and chose a 26-year-old minister, [[Martin Luther King Jr.]], as their leader.",
        "The boycott lasted for 381 days. About 40,000 Black passengers walked, organised carpools or used Black taxi drivers who charged low prices. Leaders were arrested, and King's home was bombed. But the boycott held. In the court case Browder v. Gayle, the Supreme Court ruled in November 1956 that segregation on buses was unconstitutional. On 21 December 1956, Black passengers in Montgomery could sit wherever they wanted."
      ],
      utfordring: [
        "The boycott worked because it hit the bus company where it hurt: its income. About three out of four passengers had been Black. It also showed the power of organisation. Churches were used as meeting places, and a car pool system with hundreds of cars was set up to move people to work every day.",
        "Notice that the boycott was won by two methods working together: economic pressure in the streets and a court case in the Supreme Court. Neither method alone might have been enough.",
        "The story of Rosa Parks is often told as the story of a tired seamstress. Why do you think this simplified version became so popular? What is lost when we forget the careful planning and the many other people involved?"
      ],
      stoppOgTenk: "Why do you think a boycott was such an effective weapon in Montgomery?"
    },
    {
      del: "Protest that changed America",
      tittel: "Brave children: Little Rock and Ruby Bridges",
      lett: [
        "In **1957**, nine Black students wanted to start at **Central High School** in Little Rock, Arkansas.",
        "The governor sent soldiers to **stop** them. Angry crowds shouted at them.",
        "President Eisenhower then sent the **army** to protect the students. They became known as the **Little Rock Nine**.",
        "In **1960**, six-year-old **Ruby Bridges** became the first Black child at a white primary school in New Orleans. She was followed to school by US marshals."
      ],
      tekst: [
        "In September 1957, nine Black students were set to begin at Central High School in Little Rock, Arkansas, which had always been all-white. Governor Orval Faubus called out the state's National Guard to keep them out. When 15-year-old **Elizabeth Eckford** arrived alone on the first day, she was surrounded by a shouting crowd while soldiers blocked her way.",
        "The pictures of this went around the world. President Dwight D. Eisenhower, who had not been eager to get involved, felt he had to act. He sent soldiers from the army's 101st Airborne Division to escort the students into the school. The **Little Rock Nine** had soldiers with them in the corridors for the whole school year. They were harassed every day, but most of them stayed. In 1958, Ernest Green became the first Black student to graduate from Central High.",
        "In November 1960, six-year-old **Ruby Bridges** walked into William Frantz Elementary School in New Orleans, escorted by four federal marshals. Crowds shouted at her outside. Many white parents took their children out of the school, and for a year Ruby was taught alone by one teacher, Barbara Henry."
      ],
      utfordring: [
        "Little Rock was a clash between a state government and the federal government. The governor claimed the right to decide over his own schools, while the President had to make sure a Supreme Court ruling was followed. This conflict between **states' rights** and **federal power** is central to American history, from the Civil War to today.",
        "It is worth thinking about how much was asked of these children and teenagers. They were sent into hostile schools to test the law, and they paid a high personal price. Discuss: Was it fair to ask children to carry such a burden? What made them and their families do it?"
      ]
    },
    {
      del: "Protest that changed America",
      tittel: "Ways to protest: a toolbox",
      lett: [
        "The Civil Rights Movement used many different **ways to protest**.",
        "Most of the protests were **nonviolent**. The activists did not hit back, even when they were attacked.",
        "Some methods: **boycotts** (not buying or using something), **sit-ins** (sitting down where you are not allowed), **marches**, **freedom rides**, **court cases** and helping people to **register to vote**.",
        "The activists also sang **freedom songs** together. Songs gave them courage."
      ],
      tekst: [
        "The movement had a whole toolbox of methods. The most important idea was [[nonviolence]]: protesters would not use violence, even when they were attacked. Martin Luther King was inspired by Jesus' teaching to love your enemies and by **Mahatma Gandhi**, who had used nonviolent protest against British rule in India. Nonviolence was both a moral belief and a strategy: When peaceful protesters were attacked on television, public opinion turned against the attackers.",
        "Many protests were acts of [[civil disobedience]]: deliberately breaking an unjust law in public, and accepting the punishment. Here are some of the most important methods: A **boycott** puts economic pressure on a business or city by refusing to buy from it or use it. A **sit-in** means sitting down in a place reserved for white people and refusing to leave. A **freedom ride** means travelling together across state borders to test laws against segregation. A **march** shows how many people support a cause. **Voter registration** drives help people to register so they can vote. **Court cases** challenge laws in the justice system.",
        "Organisations were important too. In 1957, King and other ministers founded the **Southern Christian Leadership Conference** ([[SCLC]]), which used Black churches as a network across the South. Songs like «We Shall Overcome» – an old church song – were sung at meetings, marches and in prison cells. Music made people feel that they were part of something bigger, and helped them to stay calm in dangerous situations."
      ],
      utfordring: [
        "Nonviolence did not mean being passive. Activists trained hard, with role-plays where some acted as attackers and others practised staying calm. The idea was to create a crisis that could not be ignored – to put the injustice on stage so that everybody could see it.",
        "Civil disobedience has a long history: The American writer Henry David Thoreau wrote about it in 1849, and Gandhi used it in South Africa and India. Later, it has been used by many other movements, for example against apartheid, for climate and environmental causes and in Norway in the Alta conflict around 1980. Discuss: When, if ever, is it right to break a law?",
        "As you read the next sections, use the toolbox as a lens. For each event, ask: Which method was used? Who took part? Why did it work – or why not?"
      ],
      stoppOgTenk: "Which of these methods do you think needed the most courage? Why?"
    },
    {
      del: "Protest that changed America",
      tittel: "Students take the lead: the sit-ins",
      lett: [
        "On **1 February 1960**, four Black college students sat down at a **«whites only»** lunch counter in a shop in **Greensboro**, North Carolina.",
        "They were not served, but they stayed until the shop closed. The next day they came back with more students.",
        "Soon, students in many cities did the same. This kind of protest is called a **sit-in**.",
        "The students started their own organisation: **SNCC**."
      ],
      tekst: [
        "On 1 February 1960, four Black students from a college in Greensboro, North Carolina, sat down at the lunch counter in a Woolworth's store. Black customers could buy things in the store, but they were not allowed to sit down and eat. The students – later known as the **Greensboro Four** – politely asked for coffee. They were refused, but they stayed seated until the store closed.",
        "The next day, more students came, and soon the [[sit-in]] spread to dozens of cities across the South. The students dressed in their best clothes, brought books to study and stayed calm, even when people poured drinks over them, pushed them or shouted at them. Many were arrested. By the summer of 1960, the Woolworth's in Greensboro had begun to serve Black customers at the counter.",
        "In April 1960, the experienced activist **Ella Baker** helped the students to start their own organisation, the **Student Nonviolent Coordinating Committee** – [[SNCC]], pronounced «snick». Baker believed that ordinary people should lead, not only famous leaders. SNCC became one of the most important groups in the movement."
      ],
      utfordring: [
        "The sit-ins marked a shift: Young people took over much of the leadership from older organisations. The students were often more impatient and willing to take greater risks than the NAACP and the ministers in the SCLC. Discuss why young people have often played a leading role in movements for change.",
        "Part of the lunch counter from Greensboro is today on display at the Smithsonian's National Museum of American History in Washington, D.C. What does it tell us that a simple lunch counter has become a museum object?"
      ]
    },
    {
      del: "Protest that changed America",
      tittel: "The Freedom Rides (1961)",
      lett: [
        "The Supreme Court had said that segregation on buses **between states** was illegal. But in the South, the law was not followed.",
        "In **1961**, Black and white activists rode buses together through the South to **test** the law. They were called **Freedom Riders**.",
        "In Alabama, angry mobs attacked the buses. One bus was set on fire.",
        "Hundreds more Freedom Riders came. In the end, the government made new rules to end segregation at bus stations."
      ],
      tekst: [
        "In 1960, in the case Boynton v. Virginia, the Supreme Court ruled that segregation in bus stations and restaurants serving travellers between states was illegal. But in the Deep South, the ruling was ignored. In May 1961, the organisation **CORE** (Congress of Racial Equality) sent a small group of Black and white volunteers on two buses from Washington, D.C., towards New Orleans. They wanted to test the law by sitting together and using the «wrong» waiting rooms. They were called the [[Freedom Riders|Freedom Ride]].",
        "In Alabama, the riders met violent mobs. On 14 May 1961, one of the buses was attacked outside the town of Anniston and set on fire. The passengers escaped, but several were injured. In Birmingham and Montgomery, riders were beaten while the local police stayed away.",
        "Many people wanted to stop the rides, but students from SNCC insisted on continuing. Hundreds of new volunteers joined. More than 300 were arrested in Jackson, Mississippi, and many were sent to the state prison. In the autumn of 1961, the federal government finally made new rules that ended segregation in bus stations across the country."
      ],
      utfordring: [
        "The Freedom Riders knowingly put themselves in danger to force the federal government to act. Attorney General Robert Kennedy at first wanted a «cooling-off period», but the continued rides made it impossible for the government to look away. This is an example of a protest that creates a crisis to force those in power to choose a side.",
        "Many of the Freedom Riders were white students from the North. Discuss what it meant for the movement that white people took part – and why some Black activists later wanted the movement to be led only by Black people."
      ]
    },
    {
      del: "Protest that changed America",
      tittel: "Birmingham 1963",
      lett: [
        "**Birmingham**, Alabama, was one of the most segregated cities in the USA.",
        "In **1963**, Martin Luther King and other leaders organised marches and sit-ins there. King was arrested and wrote a famous **letter from prison**.",
        "Then thousands of **children and teenagers** marched. The police used dogs and powerful water hoses against them.",
        "The pictures shocked people all over the world. The city had to make changes."
      ],
      tekst: [
        "In the spring of 1963, King and the SCLC started a campaign in Birmingham, Alabama, together with the local leader Fred Shuttlesworth. The city was strictly segregated, and the police chief, **Bull Connor**, was known for his hard line. The campaign used boycotts of downtown shops, sit-ins and marches.",
        "King was arrested on Good Friday, 12 April. In his cell, he wrote the **Letter from Birmingham Jail** as an answer to a group of white ministers who had called the protests «unwise and untimely». In the letter, he explained why Black Americans could not wait any longer, why there is a moral duty to disobey unjust laws, and why the «white moderate» who preferred calm to justice could be a bigger obstacle than open racists. The letter has become one of the most important texts of the movement.",
        "In early May, the leaders made a risky decision: They let thousands of schoolchildren and teenagers march. This was the **Children's Crusade**. Bull Connor's police used police dogs and high-pressure fire hoses against them, and hundreds of children were arrested. Television and newspaper pictures shocked the nation and the world. Within days, business leaders agreed to end segregation in shops and to hire Black workers. In September 1963, a bomb at the 16th Street Baptist Church killed four girls. The attack caused grief and anger across the country."
      ],
      utfordring: [
        "The Children's Crusade is still debated. Critics, including some within the movement, said it was wrong to put children in danger. Supporters said that the children chose to march themselves, that they lived under segregation every day, and that the campaign was failing without them. What do you think?",
        "Birmingham shows the power of images. Leaders in the movement knew that pictures of peaceful protesters being attacked would turn public opinion. Shortly after Birmingham, President John F. Kennedy went on television and said that [[civil rights]] was a moral issue, and he sent a civil rights bill to Congress.",
        "Read about the Letter from Birmingham Jail (for example in an encyclopaedia). Find the main arguments King uses, and discuss whether they are still relevant today."
      ],
      stoppOgTenk: "Was it right to let children take part in the marches in Birmingham? Give reasons for your answer."
    },
    {
      del: "Protest that changed America",
      tittel: "The March on Washington (1963)",
      lett: [
        "On **28 August 1963**, about **250,000** people marched in Washington, D.C.",
        "They wanted **jobs and freedom** – and a new law against discrimination.",
        "Black and white people marched together. It was peaceful.",
        "Martin Luther King gave his famous **«I Have a Dream»** speech. He talked about his dream of an America where people are judged by who they are, not by their skin colour."
      ],
      tekst: [
        "On 28 August 1963, about 250,000 people gathered in front of the Lincoln Memorial in Washington, D.C., for the **March on Washington for Jobs and Freedom**. It was one of the largest demonstrations in American history up to that point. The march was planned by the veteran labour leader **A. Philip Randolph** and the organiser **Bayard Rustin**. Around a quarter of the marchers were white.",
        "The march had clear demands: a strong civil rights law, an end to segregation in schools, a programme for jobs and a higher minimum wage. Singers like Mahalia Jackson, Marian Anderson and Bob Dylan performed, and several leaders spoke, among them the young SNCC leader **John Lewis**.",
        "The last speaker was Martin Luther King. In his speech, known as «I Have a Dream», he said that America had given its Black citizens a promise in the Declaration of Independence and the Constitution, but had not kept it. He then left his written script and described his dream of a future where the children of former slaves and former slave owners could live as brothers and sisters, and where his own four children would be judged by their character and not by the colour of their skin. The speech is today seen as one of the most important speeches in American history."
      ],
      utfordring: [
        "Bayard Rustin was one of the most skilled organisers in the movement, but he was often kept in the background, partly because he was openly gay at a time when this was used against him. His story shows that a movement can also have its own blind spots.",
        "Many people only know King's dream from 1963. But King also spoke strongly about poverty, economic injustice and war, especially in his last years. Discuss: Why do you think the hopeful «dream» has become the best-known part of his message?",
        "Watch a recording of the speech (for example in an archive or a documentary). Analyse how King uses repetition, images and references to American history to persuade his audience. You can use the terms **ethos, pathos and logos**."
      ],
      stoppOgTenk: "What is your dream for the society you live in?"
    },
    {
      del: "Protest that changed America",
      tittel: "Freedom Summer and Selma",
      lett: [
        "Even after 1963, very few Black people in Mississippi and Alabama could vote.",
        "In the summer of **1964**, about 1,000 volunteers, many of them white students, went to Mississippi to help Black people **register to vote**. This was called **Freedom Summer**.",
        "In **1965**, activists in **Selma**, Alabama, planned to march to the state capital, Montgomery.",
        "On **7 March 1965**, police attacked the marchers on a bridge. The day is called **«Bloody Sunday»**.",
        "Two weeks later, thousands of people walked all the way to Montgomery."
      ],
      tekst: [
        "In Mississippi, less than seven percent of Black adults were registered to vote in the early 1960s. In the summer of 1964, SNCC and other groups organised **Freedom Summer**. About 1,000 volunteers, most of them white college students from the North, came to help with voter registration and to teach at «Freedom Schools». The violence was severe: Three young activists – James Chaney, Andrew Goodman and Michael Schwerner – were murdered by members of the Klan. The same summer, the sharecropper and activist **Fannie Lou Hamer** told a national audience on television how she had been punished for trying to register to vote.",
        "In early 1965, the campaign moved to **Selma**, Alabama, where only about two percent of Black citizens were registered. On Sunday 7 March 1965, about 600 marchers set out to walk the 87 kilometres to Montgomery. On the Edmund Pettus Bridge, they were stopped and attacked by state troopers with clubs and tear gas. John Lewis, who led the march, was badly injured. Pictures from **Bloody Sunday** were shown on television across the country the same evening.",
        "Thousands of people, including many church leaders from all over the USA, travelled to Selma to show their support. On 21 March, now protected by federal troops, the marchers set out again. When they arrived in Montgomery on 25 March, about 25,000 people had joined them. A few months later, Congress passed the Voting Rights Act."
      ],
      utfordring: [
        "Fannie Lou Hamer became famous for saying that she was «sick and tired of being sick and tired». She came from a sharecropper family and had very little formal education, but she became one of the strongest voices of the movement. Her story is a reminder that the movement was not only led by ministers and students, but also by poor rural people.",
        "John Lewis was later a member of Congress for more than thirty years. Shortly before he died in 2020, he walked across the Edmund Pettus Bridge again. Today the bridge is a symbol of the struggle for the right to vote. Discuss why places like this bridge become so important for a country's memory.",
        "Look at the toolbox section again. Which methods were used in Selma? Why do you think the national reaction was so strong this time?"
      ]
    },

    // =========================================================
    // PART 4: VICTORIES AND NEW LAWS
    // =========================================================
    {
      del: "Victories and new laws",
      tittel: "The Civil Rights Act and the Voting Rights Act",
      lett: [
        "The protests led to two very important laws.",
        "The **Civil Rights Act** (**1964**) made segregation in shops, restaurants, hotels and other public places **illegal**. It also banned discrimination at work.",
        "The **Voting Rights Act** (**1965**) stopped literacy tests and sent federal officials to the South to help Black people register to vote.",
        "After the law, the number of Black voters grew very fast."
      ],
      tekst: [
        "President Kennedy proposed a civil rights law in June 1963, but he was killed in November that year. The new President, **Lyndon B. Johnson**, a Southerner from Texas, used all his political skill to get the law through Congress. Politicians from the South tried to stop it with the longest debate in the history of the Senate, but on 2 July 1964 Johnson signed the [[Civil Rights Act]]. The law banned segregation in hotels, restaurants, theatres and other public places, and it banned discrimination at work because of race, colour, religion, sex or national origin.",
        "In 1964, the 24th Amendment also banned the poll tax in federal elections. But literacy tests and threats still kept many Black citizens from voting. After Selma, Johnson went to Congress and asked for a new law. On 6 August 1965, he signed the [[Voting Rights Act]]. It banned literacy tests and gave the federal government the power to send its own officials to register voters. States with a history of discrimination had to get permission from Washington before they could change their voting rules.",
        "The effect was dramatic. In Mississippi, the share of Black adults who were registered to vote rose from about 7 percent in 1964 to about 60 percent in 1967. Black candidates began to win elections in the South, and white politicians had to start listening to Black voters."
      ],
      utfordring: [
        "The word «sex» was added to the Civil Rights Act late in the process. Some historians think it was added by an opponent who hoped it would make the law less likely to pass. Instead, the law became an important tool for women's rights as well.",
        "Johnson is said to have predicted that the Democratic Party would lose the South for a generation because of these laws. In the following decades, many white Southern voters did move from the Democrats to the Republicans. This change still shapes American politics today.",
        "Compare the laws with the demands from the March on Washington. Which demands were met? Which were not?"
      ],
      stoppOgTenk: "Why do you think the right to vote was so important for the movement?"
    },
    {
      del: "Victories and new laws",
      tittel: "A changing America",
      lett: [
        "In **1967**, the Supreme Court said that laws against marriage between Black and white people were illegal. The case was called **Loving v. Virginia**.",
        "The same year, **Thurgood Marshall** became the first Black judge in the Supreme Court.",
        "In **1968**, a new law made it illegal to refuse to sell or rent a home to someone because of their race."
      ],
      tekst: [
        "Mildred and Richard Loving – she was Black and Native American, he was white – married in 1958, but in their home state of Virginia this was a crime. They were arrested and had to leave the state. With help from lawyers, they took their case all the way to the Supreme Court. In 1967, in **Loving v. Virginia**, the court ruled unanimously that laws against interracial marriage were unconstitutional. 12 June, the day of the ruling, is today celebrated by some as «Loving Day».",
        "The same year, President Johnson appointed Thurgood Marshall, the lawyer who had won Brown v. Board, as the first Black judge on the Supreme Court. He served on the court until 1991.",
        "In April 1968, Congress passed the **Fair Housing Act**, which banned discrimination when selling or renting homes. Together, the laws from 1964 to 1968 ended legal segregation in the United States. The Jim Crow era was over – at least on paper."
      ],
      utfordring: [
        "Look back at the first section of this topic, «Freedom on paper». In what ways do the 1960s look like a second Reconstruction? In what ways are they different?",
        "The Fair Housing Act was passed one week after the murder of Martin Luther King. Many historians think it would not have passed without the shock after his death. But the law had weak tools for enforcement, and segregation in housing continued in many cities for decades."
      ]
    },

    // =========================================================
    // PART 5: DIFFERENT VOICES
    // =========================================================
    {
      del: "Different voices",
      tittel: "Martin Luther King Jr.",
      lett: [
        "**Martin Luther King Jr.** (1929–1968) was a Baptist minister from Atlanta, Georgia.",
        "He became the best-known leader of the Civil Rights Movement.",
        "He believed in **nonviolence** and in **love** – also for your enemies.",
        "In **1964**, he won the **Nobel Peace Prize** in Oslo.",
        "In **1968**, he was shot and killed in Memphis, Tennessee. He was only 39 years old."
      ],
      tekst: [
        "[[Martin Luther King Jr.]] was born in Atlanta, Georgia, in 1929. His father and grandfather were ministers, and he grew up in the Black church. He was a gifted student and took a doctorate in theology in Boston. In 1954, he became minister of a Baptist church in Montgomery, Alabama, and only a year later he was the leader of the bus boycott.",
        "King combined the Christian message of love with Gandhi's methods of nonviolent resistance. He was a brilliant speaker who could reach both Black and white Americans, and he often used the ideals of the Declaration of Independence and the Bible to argue that segregation was wrong. He was arrested about thirty times, and he and his family received many threats.",
        "In December 1964, King received the **Nobel Peace Prize** in Oslo. At 35, he was the youngest person to receive the prize up to then. In his last years, he spoke more and more about poverty and against the Vietnam War, and he planned a «Poor People's Campaign» for all poor Americans. On 4 April 1968, he was in Memphis, Tennessee, to support striking Black sanitation workers. There he was shot and killed. His death led to grief all over the world – and to riots in more than a hundred American cities."
      ],
      utfordring: [
        "In his last years, King was much less popular than he is today. Many Americans disliked his criticism of the Vietnam War and of economic inequality, and the FBI watched him closely and tried to damage his reputation. Today he has his own national holiday (the third Monday in January), and almost all politicians praise him. Discuss why our picture of historical heroes often becomes simpler and «safer» over time.",
        "King's Nobel lecture in Oslo, and his visit to Norway, are a part of Norwegian history too. Find out more about the visit and what the Nobel Committee emphasised when they gave him the prize."
      ],
      stoppOgTenk: "Why do you think King's message of nonviolence was so powerful?"
    },
    {
      del: "Different voices",
      tittel: "Malcolm X",
      lett: [
        "**Malcolm X** (1925–1965) grew up in poverty and spent several years in prison.",
        "In prison, he joined the **Nation of Islam**, a Black Muslim organisation.",
        "He did not believe in nonviolence at all costs. He said that Black people had the right to **defend themselves**.",
        "He was proud to be Black and wanted Black people to build up their **own communities**.",
        "In **1964**, he travelled to **Mecca** and changed some of his views. He was killed in **1965**."
      ],
      tekst: [
        "[[Malcolm X]] was born Malcolm Little in Omaha, Nebraska, in 1925. His father, a preacher who supported Black pride, died when Malcolm was six, and his mother was later sent to a mental hospital. As a young man, he lived a life of crime and was sent to prison. There he educated himself by reading, and he joined the **Nation of Islam**. He changed his last name to «X», because he said that his real African family name had been taken from his ancestors during slavery.",
        "After prison, Malcolm X became the most famous speaker for the Nation of Islam. His message was very different from King's. He said that white America would never give Black people equal rights willingly, that [[integration]] was not the goal, and that Black people had the right to defend themselves «by any means necessary». He spoke about Black pride and self-respect, and urged Black people to build their own businesses and communities. Many young people in the Northern cities were inspired by his anger and honesty, while many white Americans were frightened by him.",
        "In 1964, Malcolm X broke with the Nation of Islam. On a pilgrimage to Mecca, he met Muslims of all colours, and he began to speak about human rights for all and to be more open to working with others, including white people. On 21 February 1965, he was shot and killed while giving a speech in New York. His autobiography, published the same year, became one of the most influential books of the century."
      ],
      utfordring: [
        "King and Malcolm X are often presented as opposites: nonviolence against self-defence, integration against separation, the South against the North. This is partly true, but the picture is more complex. Both men changed their views over time, and towards the end of their lives they had moved closer to each other. They met only once, briefly, in the US Capitol in March 1964.",
        "Some historians argue that Malcolm X made King look more acceptable to white Americans: If they would not listen to King, they might have to deal with more radical voices. Discuss whether a movement can benefit from having both moderate and radical wings."
      ],
      stoppOgTenk: "Compare King and Malcolm X. What did they agree on? What did they disagree on?"
    },
    {
      del: "Different voices",
      tittel: "Black Power",
      lett: [
        "From **1966**, some young activists were tired of waiting. They used a new slogan: **«Black Power»**.",
        "Black Power meant that Black people should **lead their own struggle**, be **proud** of their history and culture, and get political and economic power.",
        "The **Black Panther Party** was started in Oakland, California, in 1966. They gave free breakfast to children, but they also carried weapons.",
        "At the **Olympic Games in 1968**, two Black American athletes raised their fists on the podium as a protest."
      ],
      tekst: [
        "By the mid-1960s, many young activists, especially in SNCC, felt that nonviolence and cooperation with white liberals had not gone far enough. In June 1966, the SNCC leader **Stokely Carmichael** used the slogan [[Black Power]] during a march in Mississippi. The slogan spread quickly. It meant different things to different people, but the core ideas were that Black people should lead their own organisations, take pride in their history and culture, and build political and economic power in their own communities. The phrase «Black is beautiful» became popular, and many people began to wear their hair natural, in the «Afro» style.",
        "In October 1966, **Huey Newton** and **Bobby Seale** founded the [[Black Panther Party]] in Oakland, California. The Panthers patrolled the streets with legally owned weapons to watch the police, who they saw as an occupying force in Black neighbourhoods. They also ran free breakfast programmes for children and health clinics. The Panthers came into violent conflicts with the police, and the FBI's secret programme **COINTELPRO** worked to spy on, split and weaken the organisation.",
        "At the Olympic Games in Mexico City in 1968, the American sprinters **Tommie Smith** and **John Carlos** won gold and bronze in the 200 metres. On the podium, they each raised a fist in a black glove during the national anthem. They were sent home by the US Olympic Committee, but the picture became one of the most famous images of the 20th century."
      ],
      utfordring: [
        "Black Power was criticised by many, including Martin Luther King, who feared that the slogan would frighten white supporters and be heard as a call for violence. Supporters said that it was about self-respect and self-determination, and that it was unfair to demand that Black people should always be patient and polite. Discuss both points of view.",
        "The Australian runner who won silver in Mexico City, Peter Norman, wore a badge for the Olympic Project for Human Rights on the podium to show his support. He was criticised at home for many years. Compare the protest of 1968 with athletes who have protested in recent years, for example by kneeling during the national anthem."
      ]
    },
    {
      del: "Different voices",
      tittel: "The women of the movement",
      lett: [
        "Women did a lot of the work in the movement, but they were often not seen as **leaders**.",
        "**Rosa Parks**, **Ella Baker**, **Fannie Lou Hamer**, **Diane Nash** and **Daisy Bates** are some of the women who played important roles.",
        "**Coretta Scott King** fought for civil rights before and after her husband was killed.",
        "Many women in the movement later also fought for **women's rights**."
      ],
      tekst: [
        "When we tell the story of the Civil Rights Movement, we often hear most about men such as King, Malcolm X and John Lewis. But women did much of the work: They organised boycotts, cooked for marchers, ran offices, registered voters and filled the churches at mass meetings. In Montgomery, the **Women's Political Council** led by **Jo Ann Robinson** printed tens of thousands of leaflets about the bus boycott overnight.",
        "Some women were also central leaders. **Ella Baker** helped found SNCC and believed in strong local leadership instead of one famous leader. **Diane Nash**, a student from Nashville, led sit-ins and made sure the Freedom Rides continued. **Daisy Bates**, leader of the NAACP in Arkansas, supported the Little Rock Nine. **Fannie Lou Hamer** fought for the right to vote in Mississippi. **Coretta Scott King** was active both during and long after her husband's life.",
        "Still, only one woman, the activist Daisy Bates, got a short time to speak at the March on Washington in 1963. Many women later said that they experienced sexism inside the movement. Some of them went on to play leading roles in the women's movement of the 1960s and 1970s."
      ],
      utfordring: [
        "The lawyer and activist **Pauli Murray** wrote about what she called «Jane Crow» – the double discrimination against Black women, both because of race and because of sex. Today, the term [[intersectionality]] is used for this: the idea that different forms of discrimination can work together and reinforce each other.",
        "Choose one of the women mentioned in this section, and find out more about her. Why do you think she is less known than the male leaders?"
      ]
    },
    {
      del: "Different voices",
      tittel: "Unrest in the cities",
      lett: [
        "The new laws ended segregation in the South. But in the big cities in the **North and West**, many Black people still lived in **poverty**.",
        "There were few jobs, bad housing and often conflicts with the **police**.",
        "From **1965**, there were many **riots** in American cities, for example in Watts (Los Angeles) and Detroit.",
        "A report in **1968** said that the USA was becoming two separate societies: one Black and one white."
      ],
      tekst: [
        "The victories of 1964 and 1965 did little to change life in the poor Black neighbourhoods of the big cities. Many people there lived with unemployment, poor housing, weak schools and a tense relationship with the police. In August 1965, only days after the Voting Rights Act was signed, an arrest in the Watts neighbourhood in Los Angeles led to six days of riots in which 34 people died.",
        "In the following summers, there was unrest in many cities. The worst was in Detroit and Newark in 1967. After King's murder in April 1968, there were riots in more than a hundred cities. Many white Americans reacted with fear, and politicians began to talk more about «law and order» than about civil rights.",
        "President Johnson set up a commission to find out why the riots happened. The **Kerner Report** (1968) concluded that the main cause was white racism and the poverty and discrimination in the cities, and warned that the USA was moving towards two societies, one Black and one white – separate and unequal."
      ],
      utfordring: [
        "King described riots as a way for people who are never listened to to make themselves heard. He did not support violence, but he argued that society had to listen to the frustration behind it. Discuss the difference between explaining and excusing a riot.",
        "The Kerner Report recommended large programmes for jobs, housing and schools, but few of them were carried out, partly because of the costs of the Vietnam War. Compare the Kerner Report's description of 1968 with the situation in American cities today. What has changed? What has not?"
      ]
    },

    // =========================================================
    // PART 6: THE LEGACY
    // =========================================================
    {
      del: "The legacy",
      tittel: "Civil rights on screen",
      lett: [
        "Many **films** tell stories from the time of slavery, Jim Crow and the Civil Rights Movement.",
        "On this website, you can work with films like **12 Years a Slave**, **The Help** and **The Hate U Give**. You find them under «Everything for this topic» at the bottom of this page.",
        "A film is not the same as history. The people who make a film **choose** what to show and how to show it.",
        "When you watch, ask: **Whose story** is told? **Who is the hero**?"
      ],
      tekst: [
        "Films are one of the most important ways people learn about history today. On this website, there are film pages with tasks for several films that connect to this topic. **12 Years a Slave** (2013) shows the brutality of slavery through the true story of Solomon Northup. **The Help** (2011) takes place in Jackson, Mississippi, in the early 1960s, and is about Black housemaids who work for white families. **The Hate U Give** (2018) is about a Black teenager today who sees her friend shot by a police officer, and it shows how many of the questions from the 1960s are still alive. **Crash** (2004) looks at prejudice in Los Angeles in our own time.",
        "Other well-known films about the movement include **Selma** (2014), about the marches in 1965, **Hidden Figures** (2016), about Black women mathematicians at NASA in the 1960s, and documentaries like **I Am Not Your Negro** (2016), about the writer James Baldwin.",
        "When you watch a historical film, remember that it is a **source** with its own purpose. The filmmakers have to shorten events, invent dialogue and sometimes combine several people into one character. They also make choices about whose story to tell."
      ],
      utfordring: [
        "Some films about racism have been criticised for having a «white saviour»: a white main character who helps or saves Black characters, so that the story becomes more about the white person's good heart than about the struggle of Black people themselves. **The Help** is one of the films that has been discussed in this way – even one of its own leading actresses later said that she regretted that the voices of the maids were not heard enough. Watch one of the films and discuss whether this criticism is fair.",
        "Compare a film with what you have learned in this topic. Which events and people are shown? What is left out? How are the Black characters shown – as active people who fight for change, or as victims who need help?",
        "Use the film pages on this website to write a film review or an analysis. You can also compare two films: one set in the past and one set in the present."
      ],
      stoppOgTenk: "Why does it matter who tells the story in a film about history?"
    },
    {
      del: "The legacy",
      tittel: "Is the struggle over?",
      lett: [
        "The Civil Rights Movement changed the USA. Segregation became **illegal**, and Black Americans got the **right to vote** in practice.",
        "In **2008**, **Barack Obama** was elected the first Black President of the USA.",
        "But there are still big differences between Black and white Americans in **money, health, schools and police violence**.",
        "In **2013**, a new movement started: **Black Lives Matter**.",
        "The Civil Rights Movement has also **inspired** people in many other countries."
      ],
      tekst: [
        "The movement won great victories. Legal segregation was ended, millions of Black citizens could vote, and Black Americans moved into politics, business, science, culture and sport in a way that would have been impossible in 1950. In 2008, **Barack Obama** was elected the first Black President of the United States, and in 2020 **Kamala Harris** became the first Black and South Asian Vice President.",
        "But the struggle is not over. On average, Black families still have much less wealth than white families. Many schools are still segregated in practice because of where people live. Black Americans are sent to prison far more often than white Americans. In 2013, the Supreme Court ruled in **Shelby County v. Holder** that an important part of the Voting Rights Act was no longer needed, and several states have since introduced stricter voting rules.",
        "In 2013, three Black women – Alicia Garza, Patrisse Cullors and Opal Tometi – started the [[Black Lives Matter]] movement, after a teenager named Trayvon Martin was killed and his killer was found not guilty. After the killing of George Floyd by a police officer in Minneapolis in 2020, there were protests across the USA and in many other countries, including Norway. Many of the methods were the same as in the 1960s: marches, boycotts, social media in place of television, and a demand for new laws."
      ],
      utfordring: [
        "The Civil Rights Movement became a model for many other movements: the women's movement, the movement for gay and lesbian rights, the disability rights movement, the struggle of Mexican-American farm workers led by César Chávez, the fight against apartheid in South Africa and the struggle for the rights of indigenous peoples, including the Sami in Norway. The song «We Shall Overcome» has been sung at protests all over the world.",
        "Historians discuss whether the 1960s should be seen as the end of the struggle or as one part of a much longer struggle that began with slavery and is still going on – the «long civil rights movement». What do you think? Use examples from this topic in your answer.",
        "Think about your own society. Are there groups in Norway that do not have the same rights or opportunities as others? Which methods from the Civil Rights Movement could be used today, and which would not work?"
      ],
      stoppOgTenk: "What do you think is the most important lesson from the Civil Rights Movement for young people today?"
    }
  ],

  tidslinje: [
    { dato: "1861–1865", tekst: "The American Civil War between the North (the Union) and the South (the Confederacy)." },
    { dato: "1865", tekst: "The 13th Amendment abolishes slavery. About four million people become free." },
    { dato: "1865–1877", tekst: "Reconstruction. Black men vote and are elected to office in the South for the first time." },
    { dato: "1868", tekst: "The 14th Amendment gives citizenship and «equal protection of the laws»." },
    { dato: "1870", tekst: "The 15th Amendment: No man can be denied the vote because of his race. Hiram Revels becomes the first Black senator." },
    { dato: "1877", tekst: "Federal troops leave the South. Reconstruction ends." },
    { dato: "1880s–1890s", tekst: "Jim Crow laws spread across the South." },
    { dato: "1896", tekst: "Plessy v. Ferguson: The Supreme Court accepts «separate but equal»." },
    { dato: "1909", tekst: "The NAACP is founded." },
    { dato: "1910–1970", tekst: "The Great Migration: About six million Black Americans move from the South to the North and West." },
    { dato: "1920s", tekst: "The Harlem Renaissance in New York. The Ku Klux Klan grows into a mass movement." },
    { dato: "1942", tekst: "The Double V campaign: victory abroad and victory at home." },
    { dato: "1947", tekst: "Jackie Robinson plays for the Brooklyn Dodgers and breaks the colour line in baseball." },
    { dato: "1948", tekst: "President Truman orders an end to segregation in the armed forces." },
    { dato: "17 May 1954", tekst: "Brown v. Board of Education: Segregated schools are against the Constitution." },
    { dato: "1955", tekst: "The murder of Emmett Till in Mississippi shocks the nation." },
    { dato: "1 December 1955", tekst: "Rosa Parks is arrested in Montgomery. The bus boycott begins a few days later." },
    { dato: "21 December 1956", tekst: "The buses in Montgomery are desegregated after 381 days of boycott." },
    { dato: "1957", tekst: "The Little Rock Nine are escorted into Central High School by soldiers. The SCLC is founded." },
    { dato: "1 February 1960", tekst: "The Greensboro sit-in. SNCC is founded in April." },
    { dato: "November 1960", tekst: "Ruby Bridges starts at an all-white school in New Orleans." },
    { dato: "May 1961", tekst: "The Freedom Rides. A bus is set on fire outside Anniston, Alabama." },
    { dato: "April–May 1963", tekst: "The Birmingham campaign. King writes the Letter from Birmingham Jail. The Children's Crusade." },
    { dato: "28 August 1963", tekst: "The March on Washington. King gives his «I Have a Dream» speech." },
    { dato: "15 September 1963", tekst: "Four girls are killed in a bomb attack on the 16th Street Baptist Church in Birmingham." },
    { dato: "1964", tekst: "Freedom Summer in Mississippi. The 24th Amendment bans the poll tax in federal elections." },
    { dato: "2 July 1964", tekst: "President Johnson signs the Civil Rights Act." },
    { dato: "10 December 1964", tekst: "Martin Luther King receives the Nobel Peace Prize in Oslo." },
    { dato: "21 February 1965", tekst: "Malcolm X is killed in New York." },
    { dato: "7 March 1965", tekst: "«Bloody Sunday» on the Edmund Pettus Bridge in Selma." },
    { dato: "6 August 1965", tekst: "President Johnson signs the Voting Rights Act." },
    { dato: "August 1965", tekst: "Riots in Watts, Los Angeles." },
    { dato: "1966", tekst: "Stokely Carmichael calls for «Black Power». The Black Panther Party is founded in Oakland." },
    { dato: "1967", tekst: "Loving v. Virginia. Thurgood Marshall becomes the first Black Supreme Court judge." },
    { dato: "4 April 1968", tekst: "Martin Luther King is killed in Memphis, Tennessee." },
    { dato: "April 1968", tekst: "The Fair Housing Act bans discrimination in housing." },
    { dato: "October 1968", tekst: "Tommie Smith and John Carlos raise their fists at the Olympic Games in Mexico City." },
    { dato: "2008", tekst: "Barack Obama is elected the first Black President of the USA." },
    { dato: "2013", tekst: "Shelby County v. Holder weakens the Voting Rights Act. Black Lives Matter is founded." },
    { dato: "2020", tekst: "The killing of George Floyd leads to protests across the world." }
  ],

  personer: [
    { navn: "W.E.B. Du Bois", levde: "1868–1963", rolle: "Historian, writer and co-founder of the NAACP", tekst: "He was the first Black American to take a doctorate at Harvard. He argued that Black Americans should demand full equality at once, and he edited the NAACP magazine The Crisis for many years." },
    { navn: "Ida B. Wells", levde: "1862–1931", rolle: "Journalist and activist", tekst: "Born into slavery in Mississippi, she became a journalist who collected facts about the killings of Black Americans by mobs and exposed the lies used to excuse them. She was one of the founders of the NAACP." },
    { navn: "Thurgood Marshall", levde: "1908–1993", rolle: "Lawyer and Supreme Court judge", tekst: "As the leading lawyer of the NAACP, he won 29 of the 32 cases he argued before the Supreme Court, including Brown v. Board of Education (1954). In 1967, he became the first Black judge on the Supreme Court." },
    { navn: "Rosa Parks", levde: "1913–2005", rolle: "Civil rights activist", tekst: "She was secretary of the NAACP in Montgomery. On 1 December 1955, she refused to give up her seat on a bus and was arrested. Her arrest started the Montgomery Bus Boycott. She is often called «the mother of the civil rights movement»." },
    { navn: "Martin Luther King Jr.", levde: "1929–1968", rolle: "Minister and civil rights leader", tekst: "He led the Montgomery Bus Boycott, founded the SCLC, and became the best-known leader of the movement. He believed in nonviolence and gave the «I Have a Dream» speech in 1963. He received the Nobel Peace Prize in Oslo in 1964 and was killed in 1968." },
    { navn: "Malcolm X", levde: "1925–1965", rolle: "Muslim minister and activist", tekst: "As the spokesman of the Nation of Islam, he spoke about Black pride and self-defence and criticised the goal of integration. After his pilgrimage to Mecca in 1964, he became more open to cooperation. He was killed in 1965." },
    { navn: "Ella Baker", levde: "1903–1986", rolle: "Organiser", tekst: "She worked for the NAACP and the SCLC, and in 1960 she helped the students found SNCC. She believed that ordinary people should lead, not only famous leaders." },
    { navn: "Fannie Lou Hamer", levde: "1917–1977", rolle: "Voting rights activist", tekst: "She was a sharecropper in Mississippi who lost her job when she tried to register to vote in 1962. She became one of the strongest voices for voting rights and helped found the Mississippi Freedom Democratic Party." },
    { navn: "John Lewis", levde: "1940–2020", rolle: "Student leader and politician", tekst: "He took part in sit-ins and the Freedom Rides, led SNCC, spoke at the March on Washington and led the march on Bloody Sunday in Selma in 1965. Later, he was a member of Congress for more than 30 years." },
    { navn: "Diane Nash", levde: "born 1938", rolle: "Student activist", tekst: "As a student in Nashville, she led sit-ins and made sure the Freedom Rides continued in 1961 when others wanted to stop them. She was one of the founders of SNCC." },
    { navn: "Bayard Rustin", levde: "1912–1987", rolle: "Organiser", tekst: "He was an expert on nonviolent protest and advised Martin Luther King. He was the chief organiser of the March on Washington in 1963, but was often kept in the background." },
    { navn: "Lyndon B. Johnson", levde: "1908–1973", rolle: "President of the USA 1963–1969", tekst: "A Southerner from Texas, he used his political skill to get the Civil Rights Act (1964) and the Voting Rights Act (1965) through Congress." },
    { navn: "Stokely Carmichael", levde: "1941–1998", rolle: "Student leader", tekst: "He was a Freedom Rider and leader of SNCC. In 1966, he made the slogan «Black Power» famous. He later took the name Kwame Ture and moved to Guinea in Africa." },
    { navn: "Ruby Bridges", levde: "born 1954", rolle: "Pioneer in school desegregation", tekst: "In 1960, at the age of six, she became the first Black child at an all-white primary school in New Orleans. She had to be escorted by federal marshals." }
  ],

  ord: {
    "Civil War": "borgerkrigen – the war between the Northern and Southern states in the USA (1861–1865).",
    "13th Amendment": "det 13. grunnlovstillegget – the change to the US Constitution that abolished slavery in 1865.",
    "amendment": "grunnlovstillegg – a change or addition to the US Constitution.",
    "Reconstruction": "gjenoppbyggingen – the years 1865–1877, when the federal government tried to rebuild the South and give rights to freed people.",
    "sharecropper": "forpakter – a poor farmer who works on someone else's land and pays with part of the harvest.",
    "Black Code": "«svarte lover» – laws passed in Southern states after 1865 to limit the freedom of Black people.",
    "Ku Klux Klan": "Ku Klux Klan – a secret racist organisation that used threats and violence against Black Americans and others.",
    "Jim Crow": "Jim Crow – the system of laws and customs that kept Black and white people apart in the South from about 1880 to 1965.",
    "Plessy v. Ferguson": "Plessy mot Ferguson – the Supreme Court case from 1896 that accepted segregation as long as it was «separate but equal».",
    "segregation": "segregering / raseskille – keeping people apart because of their race.",
    "desegregation": "opphevelse av raseskille – ending segregation, for example in schools.",
    "integration": "integrering – when people of different backgrounds live, learn and work together as equals.",
    "discrimination": "diskriminering – treating someone worse than others because of who they are.",
    "poll tax": "valgskatt – a fee people had to pay before they were allowed to vote.",
    "literacy test": "lese- og skrivetest – a test voters had to pass before they could register; used to stop Black people from voting.",
    "Great Migration": "den store folkevandringen – when about six million Black Americans moved from the South to the North and West (1910–1970).",
    "redlining": "«rødlining» – when banks refused loans in Black neighbourhoods, marked in red on maps.",
    "Harlem Renaissance": "Harlem-renessansen – a flowering of Black art, literature and music in Harlem, New York, in the 1920s.",
    "NAACP": "NAACP – the National Association for the Advancement of Colored People, a civil rights organisation founded in 1909.",
    "Supreme Court": "høyesterett – the highest court in the USA.",
    "precedent": "presedens – an earlier court decision that later courts must follow.",
    "Brown v. Board of Education": "Brown mot skolestyret – the Supreme Court case from 1954 that said segregated schools were against the Constitution.",
    "boycott": "boikott – refusing to buy or use something as a protest.",
    "nonviolence": "ikkevold – fighting injustice without using violence, even when you are attacked.",
    "civil disobedience": "sivil ulydighet – breaking an unjust law openly and peacefully, and accepting the punishment.",
    "sit-in": "sittestreik – a protest where people sit down in a place and refuse to leave.",
    "Freedom Ride": "frihetsritt – bus journeys through the South in 1961 to test laws against segregation.",
    "SNCC": "SNCC – the Student Nonviolent Coordinating Committee, a student organisation founded in 1960.",
    "SCLC": "SCLC – the Southern Christian Leadership Conference, an organisation of Black churches led by Martin Luther King.",
    "Civil Rights Act": "borgerrettighetsloven – the law from 1964 that banned segregation in public places and discrimination at work.",
    "Voting Rights Act": "stemmerettsloven – the law from 1965 that banned literacy tests and protected the right to vote.",
    "civil rights": "borgerrettigheter – the rights every citizen should have, such as the right to vote and to be treated equally by the law.",
    "Rosa Parks": "Rosa Parks – the activist who refused to give up her bus seat in Montgomery in 1955.",
    "Martin Luther King Jr.": "Martin Luther King jr. – the Baptist minister who became the best-known leader of the Civil Rights Movement.",
    "Malcolm X": "Malcolm X – a Muslim minister and activist who spoke for Black pride and self-defence.",
    "Thurgood Marshall": "Thurgood Marshall – the NAACP lawyer who won Brown v. Board of Education and became the first Black Supreme Court judge.",
    "Black Power": "Black Power – a movement from 1966 for Black pride, self-determination and political and economic power.",
    "Black Panther Party": "Black Panther Party – a radical organisation founded in Oakland, California, in 1966.",
    "Black Lives Matter": "Black Lives Matter – a movement against racism and police violence, founded in 2013.",
    "intersectionality": "interseksjonalitet – the idea that different kinds of discrimination, for example because of race and sex, can work together."
  },

  sammendrag: [
    "Slavery was abolished in 1865, and new amendments gave Black Americans citizenship and, for men, the right to vote.",
    "After Reconstruction ended in 1877, the Southern states made Jim Crow laws that segregated Black and white people in almost every part of life.",
    "In 1896, the Supreme Court accepted «separate but equal» in Plessy v. Ferguson. Black citizens were kept from voting by poll taxes, literacy tests and threats.",
    "Millions of Black Americans moved north in the Great Migration, but met discrimination there too.",
    "The NAACP fought segregation in the courts, and in 1954 the Supreme Court ruled in Brown v. Board of Education that segregated schools were unconstitutional.",
    "In 1955–1956, the Montgomery Bus Boycott, started by Rosa Parks's arrest and led by Martin Luther King, ended segregation on the city's buses.",
    "The movement used many methods: nonviolence, boycotts, sit-ins, freedom rides, marches, voter registration and court cases.",
    "Major events were Little Rock (1957), the sit-ins (1960), the Freedom Rides (1961), Birmingham and the March on Washington (1963), and Selma (1965).",
    "The Civil Rights Act (1964) and the Voting Rights Act (1965) ended legal segregation and protected the right to vote.",
    "Malcolm X and the Black Power movement offered a different, more radical message about pride, self-defence and self-determination.",
    "Martin Luther King received the Nobel Peace Prize in 1964 and was killed in 1968.",
    "Many inequalities still exist today, and new movements like Black Lives Matter continue the struggle."
  ],

  oppgaver: {
    1: {
      finn: [
        "When was slavery abolished in the USA?",
        "What were the Jim Crow laws? Give three examples of places that were segregated.",
        "What did the Supreme Court decide in 1954?",
        "What did Rosa Parks do on 1 December 1955, and what happened next?",
        "How long did the Montgomery Bus Boycott last?",
        "What happened at the lunch counter in Greensboro on 1 February 1960?",
        "How many people took part in the March on Washington in 1963?",
        "What did the Civil Rights Act (1964) and the Voting Rights Act (1965) do?",
        "Where and when did Martin Luther King receive the Nobel Peace Prize?"
      ],
      forsta: [
        "Explain in your own words what segregation means.",
        "Explain what a boycott is, and why it worked in Montgomery.",
        "Why was it so hard for Black people in the South to vote?",
        "Why did many Black people move to the North during the Great Migration?"
      ],
      diskuter: [
        { tekst: "Which person in this topic do you admire the most? Why?", partner: true },
        { tekst: "Which way of protesting do you think needed the most courage? Why?", partner: true }
      ]
    },
    2: {
      finn: [
        "Find three ways the Southern states stopped Black people from voting.",
        "Find two examples of children or teenagers who played an important role in the movement.",
        "Find the main methods used in Montgomery, Greensboro, the Freedom Rides and Selma, and make a table.",
        "Find three women who played important roles in the movement, and write one sentence about each."
      ],
      forsta: [
        "Explain the difference between Plessy v. Ferguson (1896) and Brown v. Board of Education (1954).",
        "Explain what nonviolence and civil disobedience mean, and why the movement used these methods.",
        "Explain why pictures and television were so important for the movement.",
        "Compare Martin Luther King's and Malcolm X's ideas. What did they agree on, and what did they disagree on?",
        "Explain why the federal government had to step in at Little Rock and Selma."
      ],
      diskuter: [
        { tekst: "Is it ever right to break the law to fight injustice? Use examples from the topic.", partner: true },
        { tekst: "Was it right to let children march in Birmingham in 1963?", partner: true },
        "Some people say that the Civil Rights Movement was won by famous leaders. Others say it was won by ordinary people. What do you think?"
      ]
    },
    3: {
      finn: [
        "Make a timeline with the ten most important events from 1865 to 1968. Explain why you chose each event.",
        "Use at least three sections to show how the struggle for the right to vote developed from 1870 to 1965 – and after."
      ],
      forsta: [
        "Explain why legal victories, like Brown v. Board of Education, did not lead to change by themselves. What else was needed?",
        "Explain the difference between de jure and de facto segregation, and how this helps us understand why inequality continued after the 1960s.",
        "Analyse how the movement used the ideals of the Declaration of Independence and the Constitution to argue for change."
      ],
      diskuter: [
        "Was nonviolent protest or the more radical Black Power approach most important for the changes in the 1960s? Discuss, using examples.",
        "Watch one of the films connected to this topic. Discuss how the film presents the history, whose story is told, and whether the «white saviour» criticism is fair.",
        "Is the struggle for civil rights over? Discuss, using examples from the USA today, and compare with Norway.",
        "Exam practice: Write a good problem statement (problemstilling) for an oral presentation about the Civil Rights Movement. Then write three main points and find one source for each."
      ]
    }
  },

  kobletTil: ["en9-slavery", "sf10-rasisme-diskriminering", "en10-apartheid", "sf10-apartheid", "en10-american-dream", "en10-democracy-citizenship", "en10-leading-following", "sf10-fn-menneskerettigheter", "sf10-kalde-krigen", "en8-sports"],

  kilder: [
    { tittel: "NDLA: From Slavery to Civil Rights", url: "https://ndla.no/nb/r/engelsk-sf/from-slavery-to-civil-rights/cc1cc3e9b1" },
    { tittel: "NDLA: Easy text – African Americans: From Slavery to Civil Rights", url: "https://ndla.no/nb/r/engelsk-sf/easy-text-africanamericans---from-slavery-to-civil-rights/d5eb00ee81" },
    { tittel: "Store norske leksikon: Jim Crow", url: "https://snl.no/Jim_Crow" },
    { tittel: "Store norske leksikon: segregering", url: "https://snl.no/segregering" },
    { tittel: "Store norske leksikon: rasisme", url: "https://snl.no/rasisme" },
    { tittel: "Store norske leksikon: Ku Klux Klan", url: "https://snl.no/Ku_Klux_Klan" },
    { tittel: "Store norske leksikon: NAACP", url: "https://snl.no/NAACP" },
    { tittel: "Store norske leksikon: Thurgood Marshall", url: "https://snl.no/Thurgood_Marshall" },
    { tittel: "Store norske leksikon: Rosa Parks", url: "https://snl.no/Rosa_Parks" },
    { tittel: "Store norske leksikon: Martin Luther King", url: "https://snl.no/Martin_Luther_King" },
    { tittel: "Store norske leksikon: Malcolm X", url: "https://snl.no/Malcolm_X" },
    { tittel: "Store norske leksikon: Black Power", url: "https://snl.no/Black_Power" },
    { tittel: "Store norske leksikon: USAs historie 1945–1981", url: "https://snl.no/USAs_historie_1945%E2%80%931981" },
    { tittel: "National Museum of African American History and Culture", url: "https://nmaahc.si.edu/" }
  ],

  kontroller: [
    "Tuskegee Institute: 3 446 Black Americans lynched 1882–1968 (we write «more than 3,400»). Emmett Till: 14 years old, killed August 1955.",
    "Louisiana registered Black voters: ca. 130 000 (1896) → ca. 1 300 (1904).",
    "Great Migration: ca. 6 million, ca. 1910–1970.",
    "NAACP 1909. Double V 1942 (Pittsburgh Courier). Executive Order 9981: 26 July 1948. Jackie Robinson: 15 April 1947.",
    "Brown v. Board: 17 May 1954, 9–0; Brown II 1955 («all deliberate speed»); Southern Manifesto March 1956 (101 signers).",
    "Montgomery: arrest 1 Dec 1955; Parks 42 years old; Colvin 15 (March 1955); King 26; Browder v. Gayle ruling 13 Nov 1956 (upheld December); buses integrated 21 Dec 1956; 381 days.",
    "Little Rock: September 1957, 101st Airborne; Ernest Green graduated May 1958. Ruby Bridges: 14 Nov 1960, William Frantz Elementary, teacher Barbara Henry.",
    "Greensboro: 1 Feb 1960; SNCC April 1960 (Shaw University, Raleigh). Freedom Rides: from 4 May 1961; Anniston 14 May 1961; over 300 arrested in Jackson; ICC ruling in effect 1 Nov 1961.",
    "Birmingham: King arrested 12 April 1963; Children's Crusade from 2 May; church bombing 15 Sept 1963 (four girls).",
    "March on Washington: 28 Aug 1963, ca. 250 000. Freedom Summer 1964: ca. 1 000 volunteers; Chaney, Goodman, Schwerner killed June 1964.",
    "Selma: Bloody Sunday 7 March 1965 (ca. 600 marchers); march 21–25 March, ca. 25 000 at arrival; route ca. 87 km (54 miles).",
    "Civil Rights Act 2 July 1964. 24th Amendment ratified January 1964. Voting Rights Act 6 Aug 1965. Mississippi registration ca. 6.7 % (1964) → ca. 59.8 % (1967).",
    "Loving v. Virginia 12 June 1967. Marshall on the Supreme Court Oct 1967–1991. Fair Housing Act 11 April 1968.",
    "King: born 15 Jan 1929, Nobel Peace Prize 10 Dec 1964 (35 years old), killed 4 April 1968. Malcolm X: born 19 May 1925, met King 26 March 1964, killed 21 Feb 1965.",
    "Black Power: Carmichael June 1966 (Greenwood, Mississippi). Black Panther Party October 1966. Mexico City 16 Oct 1968.",
    "Watts August 1965: 34 dead. Kerner Report published 29 Feb 1968.",
    "No quotations from King's speeches or letters (copyright) – they are described in our own words. Short slogans («Black Power», «by any means necessary», Hamer's «sick and tired») are kept short.",
    "Check that the source links work."
  ]
};
