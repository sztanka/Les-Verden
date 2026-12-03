/* =========================================================
   Les verden – innhold til Vurderingsgeneratoren (vurderingsgenerator.html)
   typer: vurderingsformer gruppert i skriftlig, muntlig og kombinasjon.
   Hver type har tekst på norsk (nb – samfunnsfag) og engelsk (en – engelsk):
     navn, kort (vises i valget), oppgave ({tema} byttes med temanavnet),
     krav, steg, kriterier [kriterium, lav, middels, høy], sjekk (sjekkliste
     før innlevering), stotte (setningsstartere / støttespørsmål), tips (til læreren).
   problem: true → eleven velger en problemstilling fra temaet.
   spesial: "flervalg" | "kortsvar" | "samtale" | "debatt" → egne deler lages fra temaet.
   Alt er forslag – læreren redigerer selv i dokumentet.
   ========================================================= */
window.LV = window.LV || {};
LV.vgen = {
  former: [
    { id: "skriftlig", ikon: "✍️", nb: "Skriftlig", en: "Written" },
    { id: "muntlig", ikon: "🗣️", nb: "Muntlig", en: "Oral" },
    { id: "kombinasjon", ikon: "🧩", nb: "Kombinasjon", en: "Combination" }
  ],
  organisering: [
    { id: "ind", ikon: "👤", nb: "Individuelt", en: "Individual" },
    { id: "par", ikon: "👥", nb: "I par", en: "In pairs" },
    { id: "gruppe", ikon: "👨‍👩‍👧", nb: "I gruppe (3–4)", en: "In groups (3–4)" }
  ],
  situasjon: [
    { id: "under", nb: "Underveisvurdering", en: "Formative assessment" },
    { id: "slutt", nb: "Sluttvurdering (karakter)", en: "Summative assessment (grade)" }
  ],

  typer: [
    // =========================================================
    // SKRIFTLIG
    // =========================================================
    { id: "fagtekst", form: "skriftlig", ikon: "📄", problem: true, tid: { nb: "3–4 skoleøkter", en: "3–4 lessons" },
      nb: { navn: "Fagtekst / drøftende tekst", kort: "Eleven svarer på en problemstilling med fagkunnskap, drøfting og kilder.",
        oppgave: "Skriv en fagtekst om {tema}. Velg én av problemstillingene nedenfor, eller lag din egen og få den godkjent av læreren. Teksten skal vise at du kan forklare sammenhenger, se saken fra flere sider og trekke en begrunnet konklusjon.",
        krav: ["Lengde: ca. 600–900 ord.", "Teksten skal ha innledning med problemstilling, hoveddel og avslutning med konklusjon.", "Bruk minst tre fagbegreper fra temaet og forklar dem.", "Bruk minst to kilder, og lag en kildeliste.", "Skriv med egne ord – ikke kopier fra kildene."],
        steg: ["Les gjennom temaet og velg problemstilling.", "Lag en disposisjon: Hva skal stå i innledningen, hoveddelen og avslutningen?", "Finn fakta og argumenter i temaet og i minst én annen kilde. Noter hvor du fant det.", "Skriv et første utkast.", "Les gjennom og sjekk mot vurderingskriteriene og sjekklisten.", "Lever den ferdige teksten."],
        kriterier: [
          ["Fagkunnskap", "Gjengir noen fakta, men med feil eller hull.", "Gjengir sentrale fakta korrekt og forklarer dem.", "Bruker presis og relevant fagkunnskap og velger ut det som er viktig for problemstillingen."],
          ["Fagbegreper", "Bruker få fagbegreper, eller bruker dem upresist.", "Bruker sentrale fagbegreper riktig.", "Bruker fagbegreper presist og forklarer dem der det trengs."],
          ["Sammenhenger", "Beskriver ting hver for seg.", "Forklarer noen årsaker og følger.", "Forklarer sammenhenger på flere nivåer og vurderer hva som var viktigst."],
          ["Drøfting", "Viser i liten grad ulike sider ved saken.", "Viser flere sider av saken og gir en enkel begrunnet konklusjon.", "Drøfter ulike syn, vurderer dem opp mot hverandre og trekker en godt begrunnet konklusjon."],
          ["Kilder", "Viser lite til kilder.", "Viser til kilder og har kildeliste.", "Bruker varierte kilder, vurderer hvor pålitelige de er, og viser til dem i teksten."],
          ["Struktur og språk", "Teksten mangler tydelig oppbygning.", "Teksten har innledning, hoveddel og avslutning og et forståelig språk.", "Teksten har en tydelig rød tråd, gode overganger og et presist språk."]
        ],
        sjekk: ["Har jeg en tydelig problemstilling i innledningen?", "Svarer jeg på problemstillingen i avslutningen?", "Har jeg brukt og forklart fagbegreper?", "Har jeg vist minst to sider av saken?", "Har jeg kildeliste, og viser jeg til kildene i teksten?", "Har jeg lest korrektur?"],
        stotte: ["Problemstillingen min er …", "En årsak til dette var …", "Dette førte til at …", "På den ene siden … På den andre siden …", "Noen mener at … fordi …", "Etter min mening er det viktigste … fordi …", "Ifølge (kilde) …"],
        tips: ["Godkjenn elevenes egne problemstillinger før de begynner å skrive.", "Vis gjerne en modelltekst eller et avsnitt med god drøfting før skrivingen.", "Bruk sjekklisten til hverandrevurdering av første utkast."] },
      en: { navn: "Factual / argumentative essay", kort: "Students answer a research question using knowledge, discussion and sources.",
        oppgave: "Write an essay about {tema}. Choose one of the questions below, or write your own and have it approved by your teacher. Your text should explain connections, look at the topic from more than one side and end with a well-supported conclusion.",
        krav: ["Length: about 500–800 words.", "Your essay needs an introduction with your question, a main part and a conclusion.", "Use at least five words or terms from the topic.", "Use at least two sources and include a list of sources.", "Write in your own words – do not copy from sources."],
        steg: ["Read through the topic and choose your question.", "Make an outline: what goes into the introduction, main part and conclusion?", "Find facts and arguments in the topic and at least one other source. Note where you found them.", "Write a first draft.", "Read through and check against the criteria and the checklist.", "Hand in the final text."],
        kriterier: [
          ["Content", "Some relevant information, but with mistakes or gaps.", "Relevant and mostly correct information that is explained.", "Precise and relevant information that is clearly connected to the question."],
          ["Discussion", "Shows little discussion of different sides.", "Shows more than one side and gives a simple conclusion.", "Discusses different views and arguments and reaches a well-supported conclusion."],
          ["Structure", "The text is hard to follow.", "Introduction, main part and conclusion; uses paragraphs.", "Clear structure with topic sentences and good transitions between paragraphs."],
          ["Vocabulary", "Simple and repetitive vocabulary.", "Varied vocabulary and some topic words.", "Precise and varied vocabulary, including topic words and linking words."],
          ["Grammar and spelling", "Many errors that make the text hard to understand.", "Some errors, but the text is easy to understand.", "Few errors; varied sentence structure."],
          ["Sources", "Few or no references to sources.", "Refers to sources and has a list of sources.", "Uses sources critically and refers to them in the text."]
        ],
        sjekk: ["Is my question clear in the introduction?", "Do I answer the question in my conclusion?", "Have I used topic words and linking words?", "Have I shown more than one side?", "Do I have a list of sources?", "Have I checked spelling and grammar?"],
        stotte: ["In this essay I will discuss …", "One reason for this is …", "As a result, …", "On the one hand … On the other hand …", "Some people argue that …", "In my opinion …, because …", "According to (source), …"],
        tips: ["Approve students' own questions before they start writing.", "Model a good paragraph with a topic sentence, evidence and explanation.", "Use the checklist for peer feedback on the first draft."] } },

    { id: "refleksjon", form: "skriftlig", ikon: "💭", problem: false, tid: { nb: "1–2 skoleøkter", en: "1–2 lessons" },
      nb: { navn: "Refleksjonstekst / logg", kort: "Eleven reflekterer over hva hen har lært, og knytter det til seg selv og samfunnet.",
        oppgave: "Skriv en refleksjonstekst om det du har lært i temaet {tema}. Fortell hva du har lært, hva som overrasket deg, og hva du fortsatt lurer på. Knytt det du har lært, til ditt eget liv eller til samfunnet i dag.",
        krav: ["Lengde: ca. 300–500 ord.", "Skriv i jeg-form.", "Svar på alle støttespørsmålene.", "Bruk minst tre fagbegreper fra temaet."],
        steg: ["Se tilbake på temaet: Les overskriftene, sammendraget og notatene dine.", "Svar kort på støttespørsmålene i stikkord.", "Skriv teksten sammenhengende.", "Les gjennom og legg til eksempler der du kan."],
        kriterier: [
          ["Fagkunnskap", "Nevner noe av det temaet handler om.", "Gjør rede for viktige sider ved temaet.", "Gjør presist rede for temaet og velger ut det viktigste."],
          ["Refleksjon", "Forteller hva hen har lært, men reflekterer lite.", "Reflekterer over hva hen har lært, og gir eksempler.", "Reflekterer selvstendig, stiller egne spørsmål og ser temaet fra flere sider."],
          ["Kobling til i dag", "Knytter i liten grad temaet til seg selv eller samfunnet.", "Knytter temaet til seg selv eller samfunnet i dag.", "Viser gode og overraskende koblinger mellom temaet, seg selv og samfunnet i dag."],
          ["Språk", "Teksten er vanskelig å følge.", "Teksten er sammenhengende og forståelig.", "Teksten er velformulert og personlig."]
        ],
        sjekk: ["Har jeg skrevet hva jeg har lært?", "Har jeg skrevet hva som overrasket meg?", "Har jeg skrevet hva jeg fortsatt lurer på?", "Har jeg koblet temaet til meg selv eller samfunnet i dag?"],
        stotte: ["Det viktigste jeg har lært, er …", "Jeg ble overrasket over at …", "Før trodde jeg … Nå tenker jeg …", "Dette minner meg om …", "Jeg lurer fortsatt på …", "Dette er viktig i dag fordi …"],
        tips: ["Egner seg godt som avslutning på et tema og som underveisvurdering.", "Les noen tekster høyt (anonymt og med tillatelse) og snakk om hva som er god refleksjon."] },
      en: { navn: "Reflective text / learning log", kort: "Students reflect on what they have learnt and connect it to themselves and the world.",
        oppgave: "Write a reflective text about what you have learnt in the topic {tema}. Tell what you have learnt, what surprised you, and what you still wonder about. Connect what you have learnt to your own life or the world today.",
        krav: ["Length: about 250–400 words.", "Write in the first person (I).", "Answer all the guiding questions.", "Use at least five words from the topic."],
        steg: ["Look back at the topic: read the headings, summary and your notes.", "Answer the guiding questions briefly in keywords.", "Write your text in full sentences and paragraphs.", "Read through and add examples where you can."],
        kriterier: [
          ["Content", "Mentions some of what the topic is about.", "Explains important parts of the topic.", "Explains the topic precisely and picks out what matters most."],
          ["Reflection", "Says what they learnt, but reflects little.", "Reflects on what they learnt and gives examples.", "Reflects independently, asks their own questions and sees the topic from different sides."],
          ["Connections", "Few connections to self or the world.", "Connects the topic to self or the world today.", "Makes strong and original connections between the topic, self and the world today."],
          ["Language", "The text is hard to follow.", "The text is coherent and understandable; some topic words.", "Fluent and personal text with varied vocabulary."]
        ],
        sjekk: ["Have I written what I learnt?", "Have I written what surprised me?", "Have I written what I still wonder about?", "Have I connected the topic to myself or the world today?"],
        stotte: ["The most important thing I have learnt is …", "I was surprised that …", "Before, I thought … Now I think …", "This reminds me of …", "I still wonder …", "This matters today because …"],
        tips: ["Works well at the end of a topic and as formative assessment.", "Read a few texts aloud (anonymously, with permission) and talk about what good reflection looks like."] } },

    { id: "prove", form: "skriftlig", ikon: "📝", problem: false, spesial: "kortsvar", tid: { nb: "1 skoleøkt (45–60 min)", en: "1 lesson (45–60 min)" },
      nb: { navn: "Skriftlig prøve (kortsvar og drøfting)", kort: "Prøve med kortsvarsspørsmål og én drøftingsoppgave hentet fra temaet.",
        oppgave: "Prøve i temaet {tema}. Svar på alle oppgavene i del 1. Velg én oppgave i del 2.",
        krav: ["Del 1: Svar kort og presist – ett til tre setninger per oppgave.", "Del 2: Skriv en sammenhengende tekst på ca. 250–400 ord.", "Hjelpemidler: Avtales med læreren."],
        steg: ["Les gjennom hele prøven før du begynner.", "Svar på oppgavene du kan best, først.", "Bruk ca. halve tiden på del 2.", "Les gjennom svarene dine til slutt."],
        kriterier: [
          ["Fagkunnskap (del 1)", "Svarer riktig på noen spørsmål.", "Svarer riktig på de fleste spørsmålene.", "Svarer riktig og presist på nesten alle spørsmålene."],
          ["Forklaring (del 1)", "Svarene er korte og lite forklarende.", "Forklarer de fleste svarene.", "Forklarer svarene presist og med eksempler."],
          ["Drøfting (del 2)", "Viser få sider av saken.", "Viser flere sider og gir en enkel konklusjon.", "Drøfter ulike syn og trekker en godt begrunnet konklusjon."],
          ["Fagbegreper", "Bruker få fagbegreper.", "Bruker sentrale fagbegreper riktig.", "Bruker fagbegreper presist og naturlig."]
        ],
        sjekk: ["Har jeg svart på alle oppgavene i del 1?", "Har jeg valgt og svart på én oppgave i del 2?", "Har jeg brukt fagbegreper?"],
        stotte: [],
        tips: ["Spørsmålene er hentet fra oppgavene i temaet. Rediger dem fritt.", "Vil du ha flervalg, koble begreper og A/B-versjon, bruk Prøvemakeren."] },
      en: { navn: "Written test (short answers and essay question)", kort: "A test with short-answer questions and one longer question from the topic.",
        oppgave: "Test: {tema}. Answer all the questions in part 1. Choose one question in part 2.",
        krav: ["Part 1: Answer briefly and precisely – one to three sentences per question.", "Part 2: Write a coherent text of about 200–350 words.", "Aids: agreed with your teacher."],
        steg: ["Read the whole test before you start.", "Answer the questions you know best first.", "Spend about half the time on part 2.", "Read through your answers at the end."],
        kriterier: [
          ["Content (part 1)", "Some correct answers.", "Most answers are correct.", "Almost all answers are correct and precise."],
          ["Explanation (part 1)", "Short answers with little explanation.", "Most answers are explained.", "Answers are explained precisely with examples."],
          ["Discussion (part 2)", "Shows little discussion.", "Shows more than one side and a simple conclusion.", "Discusses different views and reaches a well-supported conclusion."],
          ["Language", "Many errors that affect understanding.", "Some errors, but easy to understand.", "Few errors and varied vocabulary."]
        ],
        sjekk: ["Have I answered all the questions in part 1?", "Have I chosen and answered one question in part 2?", "Have I checked my spelling?"],
        stotte: [],
        tips: ["The questions are taken from the tasks in the topic. Edit them freely.", "For multiple choice, matching and A/B versions, use the test maker (Prøvemaker)."] } },

    { id: "flervalg", form: "skriftlig", ikon: "☑️", problem: false, spesial: "flervalg", tid: { nb: "20–30 minutter", en: "20–30 minutes" },
      nb: { navn: "Flervalgsprøve (begreper)", kort: "Flervalgsspørsmål om begrepene i temaet – fasiten står i lærerpanelet.",
        oppgave: "Flervalgsprøve i temaet {tema}. Sett ring rundt det riktige svaret. Det er bare ett riktig svar per spørsmål.",
        krav: ["Svar på alle spørsmålene.", "Hjelpemidler: ingen."],
        steg: ["Les hele spørsmålet og alle svaralternativene før du svarer.", "Stryk de svarene du vet er feil.", "Gå tilbake til spørsmålene du hoppet over."],
        kriterier: [
          ["Begrepsforståelse", "Under halvparten riktige.", "Mer enn halvparten riktige.", "Nesten alle riktige."]
        ],
        sjekk: ["Har jeg svart på alle spørsmålene?"],
        stotte: [],
        tips: ["Spørsmålene lages fra ordlista i temaet. Trykk «Nye spørsmål» for å stokke om.", "Flervalg måler først og fremst kunnskap om begreper. Kombiner gjerne med en kort skriveoppgave."] },
      en: { navn: "Multiple-choice quiz (vocabulary)", kort: "Multiple-choice questions on the topic words – the answer key is in the teacher panel.",
        oppgave: "Multiple-choice quiz: {tema}. Circle the correct answer. There is only one correct answer per question.",
        krav: ["Answer all the questions.", "Aids: none."],
        steg: ["Read the whole question and all the options before you answer.", "Cross out the answers you know are wrong.", "Go back to the questions you skipped."],
        kriterier: [
          ["Vocabulary", "Fewer than half correct.", "More than half correct.", "Almost all correct."]
        ],
        sjekk: ["Have I answered all the questions?"],
        stotte: [],
        tips: ["The questions are made from the word list in the topic. Press «New questions» to shuffle.", "Multiple choice mainly tests vocabulary. Combine it with a short writing task."] } },

    { id: "kildeanalyse", form: "skriftlig", ikon: "🔍", problem: false, tid: { nb: "2 skoleøkter", en: "2 lessons" },
      nb: { navn: "Kildeanalyse", kort: "Eleven analyserer en kilde: hvem, når, hvorfor og hvor pålitelig.",
        oppgave: "Velg en kilde som handler om {tema} – for eksempel et bilde, et brev, en avisartikkel, en tale eller en plakat. Du kan få en kilde av læreren, eller finne en selv. Skriv en kildeanalyse der du forklarer hva slags kilde det er, hva den forteller, og hvor nyttig og pålitelig den er.",
        krav: ["Lengde: ca. 400–600 ord.", "Legg ved kilden eller en lenke til den.", "Svar på alle støttespørsmålene."],
        steg: ["Se nøye på kilden. Noter alt du legger merke til.", "Finn ut hvem som har laget den, når og hvorfor.", "Sammenlign med det du vet om temaet.", "Vurder hvor pålitelig og nyttig kilden er.", "Skriv analysen."],
        kriterier: [
          ["Hva slags kilde", "Sier lite om hva slags kilde det er.", "Forklarer hvem som har laget kilden, når og hva slags kilde det er.", "Plasserer kilden presist i tid og sted og forklarer hva det betyr for hvordan vi kan bruke den."],
          ["Innhold", "Gjenforteller deler av innholdet.", "Gjør rede for hovedinnholdet.", "Tolker innholdet og ser hva kilden sier mellom linjene."],
          ["Kontekst", "Knytter i liten grad kilden til temaet.", "Knytter kilden til det som skjedde på den tiden.", "Bruker god fagkunnskap til å forklare kilden i sin sammenheng."],
          ["Kildekritikk", "Vurderer i liten grad påliteligheten.", "Vurderer om kilden er pålitelig, og begrunner det.", "Vurderer hensikt, perspektiv og troverdighet, og forklarer hva kilden kan og ikke kan brukes til."]
        ],
        sjekk: ["Har jeg skrevet hvem som laget kilden, når og hvorfor?", "Har jeg forklart hva kilden forteller?", "Har jeg knyttet kilden til det jeg vet om temaet?", "Har jeg vurdert hvor pålitelig den er?"],
        stotte: ["Hvem har laget kilden? Når og hvor?", "Hvorfor ble den laget? Hvem var den laget for?", "Hva forteller kilden? Hva forteller den ikke?", "Stemmer den med andre kilder og det du vet?", "Hvilket perspektiv har den som laget kilden?", "Hva kan kilden brukes til?"],
        tips: ["Bilder i temaene har lisens og kreditering i bildeteksten – de egner seg godt.", "Se også Kildeanalyse-siden på Les verden for ferdige kildeoppgaver."] },
      en: { navn: "Source analysis", kort: "Students analyse a source: who, when, why and how reliable.",
        oppgave: "Choose a source about {tema} – for example a picture, a letter, a news article, a speech or a poster. Your teacher may give you one, or you can find one yourself. Write an analysis explaining what kind of source it is, what it tells us, and how useful and reliable it is.",
        krav: ["Length: about 350–500 words.", "Include the source or a link to it.", "Answer all the guiding questions."],
        steg: ["Look closely at the source and note everything you notice.", "Find out who made it, when and why.", "Compare it with what you know about the topic.", "Decide how reliable and useful it is.", "Write your analysis."],
        kriterier: [
          ["Type of source", "Says little about the source.", "Explains who made it, when and what kind of source it is.", "Places the source precisely in time and place and explains why that matters."],
          ["Content", "Retells parts of the content.", "Explains the main content.", "Interprets the content and reads between the lines."],
          ["Context", "Few links to the topic.", "Links the source to what happened at the time.", "Uses good knowledge of the topic to explain the source."],
          ["Reliability", "Little evaluation of reliability.", "Evaluates whether the source is reliable and explains why.", "Evaluates purpose, perspective and credibility and explains what the source can and cannot be used for."],
          ["Language", "Many errors that affect understanding.", "Understandable with some errors.", "Precise and varied language with few errors."]
        ],
        sjekk: ["Have I written who made the source, when and why?", "Have I explained what it tells us?", "Have I linked it to the topic?", "Have I evaluated its reliability?"],
        stotte: ["Who made the source? When and where?", "Why was it made? Who was it made for?", "What does it tell us? What does it not tell us?", "Does it agree with other sources?", "Whose perspective does it show?", "What can the source be used for?"],
        tips: ["The pictures in the topics have licences and credits in the captions – they work well as sources."] } },

    { id: "kreativ", form: "skriftlig", ikon: "✒️", problem: false, tid: { nb: "2–3 skoleøkter", en: "2–3 lessons" },
      nb: { navn: "Kreativ tekst (dagbok, brev, avisartikkel)", kort: "Eleven skriver fra innsiden – som en person i temaet – med korrekt fagkunnskap.",
        oppgave: "Tenk deg at du er en (oppdiktet) person som opplever det som skjer i temaet {tema}. Skriv en dagbok, et brev eller en avisartikkel fra den tiden og det stedet. Teksten skal være spennende å lese, men all fagkunnskap må være riktig.",
        krav: ["Lengde: ca. 400–700 ord.", "Personen skal være oppdiktet, men hendelsene, stedene og tiden skal stemme.", "Bruk minst fem fakta fra temaet og minst tre fagbegreper.", "Skriv en kort etterskrift (3–5 setninger) der du forklarer hva som er fakta, og hva du har diktet."],
        steg: ["Bestem hvem personen er: alder, bosted, yrke, familie.", "Velg sjanger: dagbok, brev eller avisartikkel.", "Finn fem fakta fra temaet som personen kan oppleve eller fortelle om.", "Skriv teksten.", "Skriv etterskriften."],
        kriterier: [
          ["Fagkunnskap", "Få fakta, eller fakta med feil.", "Flere riktige fakta som passer inn i teksten.", "Mange riktige og godt valgte fakta som er vevd naturlig inn i teksten."],
          ["Historisk innlevelse", "Personen kunne levd når som helst.", "Personens tanker og hverdag passer til tiden.", "Viser god forståelse av hvordan det var å leve da, også for vanlige folk."],
          ["Sjanger", "Følger i liten grad sjangeren.", "Følger trekk ved sjangeren.", "Bruker sjangeren bevisst og effektivt."],
          ["Etterskrift", "Mangler eller er uklar.", "Skiller mellom fakta og fiksjon.", "Forklarer presist hva som er fakta og fiksjon, og hvorfor valgene ble gjort."],
          ["Språk", "Teksten er vanskelig å følge.", "Teksten er forståelig og har noe variasjon.", "Teksten er levende, variert og godt skrevet."]
        ],
        sjekk: ["Er personen oppdiktet, men tiden og stedet riktige?", "Har jeg med minst fem fakta?", "Har jeg brukt fagbegreper?", "Har jeg skrevet etterskrift?"],
        stotte: ["Jeg heter … og er … år gammel.", "I dag skjedde det noe jeg aldri kommer til å glemme …", "Alle snakker om …", "Jeg er redd for at …", "Kjære …, jeg må fortelle deg om …"],
        tips: ["Minn elevene på at personen skal være oppdiktet – ikke skriv som en virkelig, kjent person.", "Ved sensitive temaer: Vær tydelig på at teksten skal vise respekt for de som rammes, og vurder om sjangeren passer."] },
      en: { navn: "Creative writing (diary, letter, news story)", kort: "Students write from the inside – as a fictional person – with correct facts.",
        oppgave: "Imagine you are a fictional person experiencing what happens in the topic {tema}. Write a diary, a letter or a news story from that time and place. Make it exciting to read, but make sure all facts are correct.",
        krav: ["Length: about 350–600 words.", "The person must be fictional, but the events, places and time must be correct.", "Include at least five facts from the topic and five topic words.", "Write a short afterword (3–5 sentences) explaining what is fact and what is fiction."],
        steg: ["Decide who the person is: age, home, job, family.", "Choose your genre: diary, letter or news story.", "Find five facts the person can experience or tell about.", "Write the text.", "Write the afterword."],
        kriterier: [
          ["Content", "Few facts, or facts with mistakes.", "Several correct facts that fit the text.", "Many correct and well-chosen facts woven naturally into the text."],
          ["Perspective", "The person could have lived at any time.", "The person's thoughts and life fit the time.", "Shows a strong understanding of what life was like."],
          ["Genre", "Few features of the genre.", "Uses features of the genre.", "Uses the genre consciously and effectively."],
          ["Vocabulary", "Simple and repetitive.", "Varied, with topic words.", "Vivid and precise vocabulary."],
          ["Grammar and spelling", "Many errors that affect understanding.", "Some errors, but easy to understand.", "Few errors; varied sentences."]
        ],
        sjekk: ["Is the person fictional, but the time and place correct?", "Have I included at least five facts?", "Have I used topic words?", "Have I written the afterword?"],
        stotte: ["My name is … and I am … years old.", "Today something happened that I will never forget …", "Everyone is talking about …", "I am afraid that …", "Dear …, I have to tell you about …"],
        tips: ["Remind students that the person must be fictional.", "With sensitive topics, make it clear that the text must show respect for the people affected."] } },

    { id: "innlegg", form: "skriftlig", ikon: "📢", problem: true, tid: { nb: "2 skoleøkter", en: "2 lessons" },
      nb: { navn: "Leserinnlegg / argumenterende tekst", kort: "Eleven tar stilling i en sak og argumenterer for synet sitt.",
        oppgave: "Skriv et leserinnlegg til en avis der du tar stilling i en sak som har med {tema} å gjøre. Bruk gjerne en av problemstillingene nedenfor som utgangspunkt. Overbevis leserne med gode argumenter, og vis at du kjenner motargumentene.",
        krav: ["Lengde: ca. 300–500 ord.", "Lag en fengende tittel.", "Ha en tydelig påstand i starten.", "Bruk minst tre argumenter og ett motargument som du svarer på.", "Bruk fakta fra temaet som støtte."],
        steg: ["Velg sak og bestem hva du mener.", "Skriv ned argumenter for og mot.", "Velg de tre beste argumentene og ett motargument.", "Skriv innlegget med tittel, påstand, argumenter og avslutning.", "Les høyt for en medelev og finpuss."],
        kriterier: [
          ["Påstand", "Det er uklart hva eleven mener.", "Tydelig påstand.", "Tydelig og presis påstand som holdes gjennom hele teksten."],
          ["Argumenter", "Få eller svake argumenter.", "Flere relevante argumenter.", "Sterke, varierte argumenter som bygger på fakta."],
          ["Motargumenter", "Nevner ikke motargumenter.", "Nevner et motargument.", "Imøtegår motargumenter på en overbevisende måte."],
          ["Fagkunnskap", "Lite fagkunnskap.", "Bruker riktige fakta fra temaet.", "Bruker presis fagkunnskap som styrker argumentene."],
          ["Språk og sjanger", "Teksten følger i liten grad sjangeren.", "Teksten er et forståelig leserinnlegg.", "Overbevisende, tydelig og tilpasset leserne."]
        ],
        sjekk: ["Har jeg en tydelig påstand?", "Har jeg minst tre argumenter?", "Har jeg svart på et motargument?", "Har jeg brukt fakta fra temaet?", "Har jeg en god tittel og en avslutning som oppsummerer?"],
        stotte: ["Jeg mener at …", "For det første … For det andre … For det tredje …", "Noen vil kanskje si at … Men …", "Fakta viser at …", "Derfor mener jeg at …"],
        tips: ["Les et ekte leserinnlegg sammen og finn påstand, argumenter og motargumenter.", "Debattduell på Les verden har ferdige påstander og argumentkort."] },
      en: { navn: "Opinion piece / argumentative text", kort: "Students take a stand on an issue and argue for their view.",
        oppgave: "Write an opinion piece for a newspaper where you take a stand on an issue connected to {tema}. You can use one of the questions below as a starting point. Convince your readers with good arguments and show that you know the counterarguments.",
        krav: ["Length: about 300–450 words.", "Write a catchy headline.", "State your opinion clearly at the start.", "Use at least three arguments and answer one counterargument.", "Use facts from the topic to support your arguments."],
        steg: ["Choose your issue and decide what you think.", "List arguments for and against.", "Choose the three best arguments and one counterargument.", "Write the text: headline, claim, arguments and conclusion.", "Read it aloud to a classmate and improve it."],
        kriterier: [
          ["Claim", "It is unclear what the writer thinks.", "Clear claim.", "Clear and precise claim, kept throughout the text."],
          ["Arguments", "Few or weak arguments.", "Several relevant arguments.", "Strong and varied arguments based on facts."],
          ["Counterarguments", "No counterarguments.", "Mentions a counterargument.", "Answers counterarguments convincingly."],
          ["Language", "Many errors and simple vocabulary.", "Understandable, with linking words.", "Persuasive, varied and precise language."],
          ["Genre", "Few features of the genre.", "A recognisable opinion piece.", "Convincing and adapted to the readers."]
        ],
        sjekk: ["Is my claim clear?", "Do I have at least three arguments?", "Have I answered a counterargument?", "Have I used facts?", "Do I have a good headline and conclusion?"],
        stotte: ["I believe that …", "First of all … Secondly … Finally …", "Some people may say that … However, …", "Facts show that …", "That is why …"],
        tips: ["Read a real opinion piece together and find the claim, arguments and counterarguments."] } },

    // =========================================================
    // MUNTLIG
    // =========================================================
    { id: "presentasjon", form: "muntlig", ikon: "🎤", problem: true, tid: { nb: "3 skoleøkter + framføring", en: "3 lessons + presentation" },
      nb: { navn: "Muntlig presentasjon", kort: "Eleven holder en presentasjon med digital støtte og svarer på spørsmål.",
        oppgave: "Hold en muntlig presentasjon om {tema}. Velg én av problemstillingene nedenfor, eller lag din egen og få den godkjent. Presentasjonen skal gi tilhørerne ny kunnskap, vise sammenhenger og ende i en konklusjon. Etterpå skal du svare på spørsmål.",
        krav: ["Lengde: 5–7 minutter (individuelt), 8–12 minutter (par/gruppe).", "Bruk lysbilder eller annen digital støtte med lite tekst og gode bilder.", "Ikke les opp fra manus – bruk stikkord.", "Bruk minst tre fagbegreper og forklar dem.", "Ha et lysbilde med kilder til slutt."],
        steg: ["Velg problemstilling.", "Finn fakta og noter kildene.", "Lag en disposisjon: innledning, hoveddel, avslutning.", "Lag lysbilder med stikkord og bilder.", "Øv – gjerne med tidtaker.", "Forbered deg på spørsmål."],
        kriterier: [
          ["Fagkunnskap", "Gjengir noen fakta, men med feil eller hull.", "Gjengir sentrale fakta korrekt og forklarer dem.", "Presis og relevant fagkunnskap som svarer på problemstillingen."],
          ["Sammenhenger og refleksjon", "Beskriver ting hver for seg.", "Forklarer årsaker og følger.", "Forklarer sammenhenger og reflekterer selvstendig."],
          ["Fagbegreper", "Bruker få fagbegreper.", "Bruker fagbegreper riktig.", "Bruker fagbegreper presist og forklarer dem for tilhørerne."],
          ["Framføring", "Leser mye fra manus; lite kontakt med tilhørerne.", "Snakker tydelig og har noe kontakt med tilhørerne.", "Snakker fritt og engasjerende med god kontakt med tilhørerne."],
          ["Digital støtte", "Lysbildene har mye tekst eller passer dårlig.", "Lysbildene støtter presentasjonen.", "Lysbildene er gjennomtenkte og forsterker budskapet."],
          ["Spørsmål", "Svarer kort eller usikkert.", "Svarer på de fleste spørsmålene.", "Svarer utfyllende og bruker fagkunnskap."]
        ],
        sjekk: ["Har jeg øvd med tidtaker?", "Har lysbildene lite tekst og gode bilder?", "Har jeg kildelysbilde?", "Kan jeg forklare fagbegrepene jeg bruker?", "Har jeg tenkt gjennom hvilke spørsmål jeg kan få?"],
        stotte: ["I dag skal jeg snakke om …", "Problemstillingen min er …", "Det første jeg vil ta opp, er …", "Dette viser at …", "For å oppsummere …", "Har dere noen spørsmål?"],
        tips: ["La gjerne tilhørerne fylle ut et kort skjema med «to stjerner og et ønske».", "Ved gruppepresentasjon: Avtal på forhånd at alle skal snakke og kunne svare på spørsmål om hele presentasjonen."] },
      en: { navn: "Oral presentation", kort: "Students give a presentation with digital support and answer questions.",
        oppgave: "Give an oral presentation about {tema}. Choose one of the questions below, or write your own and have it approved. Your presentation should teach your audience something new, show connections and end with a conclusion. Afterwards you will answer questions.",
        krav: ["Length: 4–6 minutes (individual), 8–10 minutes (pairs/groups).", "Use slides with little text and good pictures.", "Do not read from a script – use keywords.", "Use at least five topic words.", "End with a slide listing your sources."],
        steg: ["Choose your question.", "Find facts and note your sources.", "Make an outline: introduction, main part, conclusion.", "Make slides with keywords and pictures.", "Practise – use a timer.", "Prepare for questions."],
        kriterier: [
          ["Content", "Some relevant information, with mistakes or gaps.", "Relevant and correct information that is explained.", "Precise and relevant content that answers the question."],
          ["Fluency", "Reads from a script; many pauses.", "Speaks quite fluently with some pauses.", "Speaks freely and fluently."],
          ["Pronunciation", "Pronunciation sometimes makes it hard to understand.", "Clear pronunciation with some mistakes.", "Clear and natural pronunciation and intonation."],
          ["Vocabulary and grammar", "Simple vocabulary and many errors.", "Varied vocabulary and some errors.", "Precise and varied vocabulary with few errors."],
          ["Audience contact", "Little contact with the audience.", "Some eye contact and engagement.", "Engages the audience throughout."],
          ["Questions", "Short or uncertain answers.", "Answers most questions.", "Answers fully and confidently."]
        ],
        sjekk: ["Have I practised with a timer?", "Do my slides have little text and good pictures?", "Do I have a sources slide?", "Can I pronounce the difficult words?", "Am I ready for questions?"],
        stotte: ["Today I am going to talk about …", "My question is …", "First, I will …", "This shows that …", "To sum up …", "Do you have any questions?"],
        tips: ["Let the audience give «two stars and a wish» on a small card.", "For group presentations: everyone must speak and be able to answer questions about the whole presentation."] } },

    { id: "samtale", form: "muntlig", ikon: "💬", problem: false, spesial: "samtale", tid: { nb: "10–15 minutter per elev/gruppe", en: "10–15 minutes per student/group" },
      nb: { navn: "Fagsamtale", kort: "Læreren og eleven(e) snakker om temaet ut fra spørsmål hentet fra temaet.",
        oppgave: "Du skal ha en fagsamtale med læreren om {tema}. I samtalen skal du vise hva du kan, forklare sammenhenger og si hva du mener – med begrunnelse. Spørsmålene nedenfor gir deg en idé om hva samtalen kan handle om.",
        krav: ["Samtalen varer ca. 10–15 minutter.", "Du kan ha med en stikkordslapp på maks ti ord.", "Bruk fagbegreper i samtalen."],
        steg: ["Les gjennom temaet og sammendraget.", "Øv på å forklare de viktigste begrepene med egne ord.", "Øv med en medelev: Still hverandre spørsmålene nedenfor.", "Lag stikkordslappen."],
        kriterier: [
          ["Fagkunnskap", "Gjengir noen fakta med hjelp.", "Gjør rede for sentrale sider ved temaet.", "Viser bred og presis fagkunnskap."],
          ["Forklaring og sammenhenger", "Forklarer lite.", "Forklarer årsaker og følger.", "Forklarer sammenhenger og drar inn eksempler selvstendig."],
          ["Refleksjon og egne meninger", "Sier lite om egne meninger.", "Gir uttrykk for meninger og begrunner dem.", "Reflekterer selvstendig og ser saken fra flere sider."],
          ["Fagbegreper", "Bruker få fagbegreper.", "Bruker fagbegreper riktig.", "Bruker fagbegreper presist og naturlig."],
          ["Samtaleferdigheter", "Svarer kort; trenger mye hjelp.", "Svarer utfyllende og følger opp spørsmål.", "Tar initiativ, stiller egne spørsmål og bygger videre på det som blir sagt."]
        ],
        sjekk: ["Kan jeg forklare de viktigste begrepene?", "Kan jeg forklare minst to sammenhenger (årsak og følge)?", "Vet jeg hva jeg mener om temaet, og hvorfor?"],
        stotte: ["Det jeg vet om dette, er …", "Dette henger sammen med …", "Et eksempel på det er …", "Jeg mener at … fordi …", "Kan jeg legge til at …"],
        tips: ["Spørsmålene er hentet fra temaet. Bruk Muntlig høring hvis du vil trekke spørsmål og ta tid.", "Start med et åpent spørsmål eleven er trygg på."] },
      en: { navn: "Conversation / oral exam", kort: "Teacher and student(s) talk about the topic using questions from the topic.",
        oppgave: "You will have a conversation with your teacher about {tema}. Show what you know, explain connections and say what you think – with reasons. The questions below give you an idea of what the conversation may be about.",
        krav: ["The conversation lasts about 10–15 minutes.", "You may bring a note with up to ten keywords.", "Use topic words in the conversation."],
        steg: ["Read through the topic and the summary.", "Practise explaining the most important words in your own words.", "Practise with a classmate: ask each other the questions below.", "Make your keyword note."],
        kriterier: [
          ["Content", "Some facts with help.", "Explains central parts of the topic.", "Broad and precise knowledge."],
          ["Interaction", "Short answers; needs a lot of help.", "Gives full answers and follows up.", "Takes initiative, asks questions and builds on what is said."],
          ["Fluency", "Many pauses; hard to follow.", "Quite fluent with some pauses.", "Fluent and natural."],
          ["Vocabulary and grammar", "Simple vocabulary and many errors.", "Varied vocabulary and some errors.", "Precise and varied vocabulary with few errors."],
          ["Reflection", "Says little about own opinions.", "Gives opinions with reasons.", "Reflects independently and sees different sides."]
        ],
        sjekk: ["Can I explain the most important words?", "Can I explain at least two connections (cause and effect)?", "Do I know what I think about the topic, and why?"],
        stotte: ["What I know about this is …", "This is connected to …", "For example, …", "I think that … because …", "Can I add that …"],
        tips: ["The questions come from the topic. Use «Muntlig høring» to draw questions and keep time.", "Start with an open question the student feels safe with."] } },

    { id: "podkast", form: "muntlig", ikon: "🎧", problem: true, tid: { nb: "3–4 skoleøkter", en: "3–4 lessons" },
      nb: { navn: "Podkast", kort: "Elevene lager en podkastepisode med samtale, fakta og drøfting.",
        oppgave: "Lag en podkastepisode om {tema}. Episoden skal gi lytterne ny kunnskap og drøfte en av problemstillingene nedenfor. Den kan være en samtale, et intervju med en (oppdiktet) ekspert eller et lite radiodokumentar.",
        krav: ["Lengde: 5–8 minutter.", "Ha en tydelig start (navn på podkasten og hva episoden handler om) og en avslutning.", "Ikke les opp et ferdig manus – bruk stikkord, så det blir en naturlig samtale.", "Bruk minst tre fagbegreper og forklar dem for lytterne.", "Lever en kildeliste sammen med lydfila."],
        steg: ["Velg problemstilling og form (samtale, intervju eller dokumentar).", "Finn fakta og noter kildene.", "Lag et kjøreplan med stikkord og tidsbruk.", "Gjør et prøveopptak og hør på det.", "Ta opp episoden.", "Klipp om nødvendig og lever."],
        kriterier: [
          ["Fagkunnskap", "Noen fakta, men med feil eller hull.", "Sentrale fakta som er riktige og forklart.", "Presis og godt valgt fagkunnskap."],
          ["Drøfting", "Lite drøfting.", "Viser flere sider av saken.", "Drøfter ulike syn og trekker en begrunnet konklusjon."],
          ["Fagbegreper", "Få fagbegreper.", "Fagbegreper brukes riktig.", "Fagbegreper brukes presist og forklares for lytterne."],
          ["Muntlig formidling", "Leser opp; vanskelig å følge.", "Tydelig og forståelig.", "Levende, naturlig og engasjerende."],
          ["Struktur", "Mangler tydelig oppbygning.", "Har start, hoveddel og avslutning.", "Godt oppbygd med en rød tråd som holder på lytterne."]
        ],
        sjekk: ["Sier vi hva episoden handler om i starten?", "Forklarer vi fagbegrepene?", "Drøfter vi problemstillingen?", "Har vi en avslutning?", "Er lyden god nok?", "Har vi kildeliste?"],
        stotte: ["Velkommen til … I dag skal vi snakke om …", "Hva tenker du om …?", "Det er interessant, fordi …", "Men det finnes også de som mener …", "Før vi runder av …"],
        tips: ["Ta opp på skolens nettbrett eller PC og lever lydfila i læringsplattformen. Ikke bruk elevenes egne kontoer på tjenester utenfor skolen.", "Snakk om personvern: Ingen fulle navn, og ikke del episoden utenfor klassen uten samtykke."] },
      en: { navn: "Podcast", kort: "Students record a podcast episode with conversation, facts and discussion.",
        oppgave: "Make a podcast episode about {tema}. The episode should teach the listeners something new and discuss one of the questions below. It can be a conversation, an interview with a fictional expert, or a short radio documentary.",
        krav: ["Length: 4–7 minutes.", "Have a clear start (podcast name and what the episode is about) and an ending.", "Do not read a script – use keywords so it sounds natural.", "Use at least five topic words.", "Hand in a list of sources with the audio file."],
        steg: ["Choose your question and format.", "Find facts and note your sources.", "Make a running order with keywords and timing.", "Do a test recording and listen to it.", "Record the episode.", "Edit if needed and hand it in."],
        kriterier: [
          ["Content", "Some facts, with mistakes or gaps.", "Correct and explained facts.", "Precise and well-chosen content."],
          ["Fluency", "Reads aloud; hard to follow.", "Quite fluent and clear.", "Natural, fluent and engaging."],
          ["Pronunciation", "Sometimes hard to understand.", "Clear with some mistakes.", "Clear and natural pronunciation."],
          ["Vocabulary and grammar", "Simple vocabulary and many errors.", "Varied vocabulary and some errors.", "Precise and varied with few errors."],
          ["Structure", "No clear structure.", "Beginning, main part and ending.", "Well structured and keeps the listener interested."]
        ],
        sjekk: ["Do we say what the episode is about at the start?", "Do we use topic words?", "Do we discuss the question?", "Do we have an ending?", "Is the sound quality good enough?", "Do we have a list of sources?"],
        stotte: ["Welcome to … Today we are going to talk about …", "What do you think about …?", "That's interesting, because …", "But some people think …", "Before we finish …"],
        tips: ["Record on school devices and hand in the file through your learning platform.", "Talk about privacy: no full names, and do not share outside the class without consent."] } },

    { id: "video", form: "muntlig", ikon: "🎬", problem: true, tid: { nb: "4–5 skoleøkter", en: "4–5 lessons" },
      nb: { navn: "Video / kortfilm", kort: "Elevene lager en forklaringsvideo eller kortfilm med fortellerstemme.",
        oppgave: "Lag en forklaringsvideo om {tema}. Videoen skal forklare temaet for andre elever på en klar og engasjerende måte og svare på en av problemstillingene nedenfor. Du kan bruke bilder, tegninger, kart, tekst på skjermen og fortellerstemme.",
        krav: ["Lengde: 3–5 minutter.", "Videoen skal ha fortellerstemme (din egen stemme).", "Bruk minst tre fagbegreper og forklar dem.", "Bruk bare bilder og musikk du har lov til å bruke, og krediter dem til slutt.", "Ikke vis ansiktene til andre uten at de har sagt ja."],
        steg: ["Velg problemstilling.", "Finn fakta og noter kilder.", "Skriv et kort manus og lag en dreiebok (skisse av bildene i rekkefølge).", "Finn eller lag bilder med fri lisens.", "Ta opp fortellerstemmen og sett sammen videoen.", "Se gjennom og lever."],
        kriterier: [
          ["Fagkunnskap", "Noen fakta, men med feil eller hull.", "Sentrale fakta som er riktige og forklart.", "Presis og godt valgt fagkunnskap."],
          ["Forklaring", "Vanskelig å forstå for tilskuerne.", "Forklarer temaet på en forståelig måte.", "Forklarer klart og engasjerende og svarer godt på problemstillingen."],
          ["Fagbegreper", "Få fagbegreper.", "Fagbegreper brukes riktig.", "Fagbegreper brukes presist og forklares."],
          ["Bilde og lyd", "Bilder og lyd passer dårlig sammen.", "Bilder og lyd støtter innholdet.", "Bilder, lyd og tekst er bevisst valgt og forsterker budskapet."],
          ["Kilder og opphavsrett", "Mangler kilder eller kreditering.", "Har kildeliste og krediterer bilder.", "Bruker bare lovlige ressurser og krediterer alt korrekt."]
        ],
        sjekk: ["Svarer videoen på problemstillingen?", "Er fortellerstemmen tydelig?", "Har vi lov til å bruke alle bildene og all musikken?", "Har vi kildeliste og kreditering?", "Er videoen mellom 3 og 5 minutter?"],
        stotte: ["Visste du at …?", "For å forstå dette må vi gå tilbake til …", "Dette betyr at …", "Den viktigste grunnen var …", "Så hva lærte vi?"],
        tips: ["Bruk skolens verktøy for videoredigering og lagring.", "Bildene i temaene på Les verden har fri lisens og kreditering i bildeteksten."] },
      en: { navn: "Video / short film", kort: "Students make an explainer video or short film with narration.",
        oppgave: "Make an explainer video about {tema}. The video should explain the topic clearly and engagingly to other students and answer one of the questions below. You can use pictures, drawings, maps, text on screen and narration.",
        krav: ["Length: 3–5 minutes.", "The video must have narration (your own voice).", "Use at least five topic words.", "Only use pictures and music you are allowed to use, and credit them at the end.", "Do not show other people's faces without their permission."],
        steg: ["Choose your question.", "Find facts and note your sources.", "Write a short script and a storyboard.", "Find or make pictures with a free licence.", "Record the narration and edit the video.", "Watch it through and hand it in."],
        kriterier: [
          ["Content", "Some facts, with mistakes or gaps.", "Correct and explained facts.", "Precise and well-chosen content."],
          ["Narration", "Hard to follow; reads with many errors.", "Clear and understandable narration.", "Fluent and engaging narration with good pronunciation."],
          ["Vocabulary and grammar", "Simple vocabulary and many errors.", "Varied vocabulary and some errors.", "Precise and varied with few errors."],
          ["Picture and sound", "Pictures and sound fit poorly.", "Pictures and sound support the content.", "Pictures, sound and text are chosen with care and strengthen the message."],
          ["Sources and copyright", "No sources or credits.", "List of sources and credits.", "Only legal resources, all correctly credited."]
        ],
        sjekk: ["Does the video answer the question?", "Is the narration clear?", "Are we allowed to use all the pictures and music?", "Do we have sources and credits?", "Is the video 3–5 minutes long?"],
        stotte: ["Did you know that …?", "To understand this, we need to go back to …", "This means that …", "The most important reason was …", "So what did we learn?"],
        tips: ["Use the school's tools for editing and storage."] } },

    { id: "debatt", form: "muntlig", ikon: "⚖️", problem: true, spesial: "debatt", tid: { nb: "2–3 skoleøkter", en: "2–3 lessons" },
      nb: { navn: "Debatt / rollespill", kort: "Elevene forbereder og gjennomfører en debatt eller et rollespill om en påstand fra temaet.",
        oppgave: "Klassen skal ha en debatt om en påstand som har med {tema} å gjøre. Du eller gruppa di får tildelt en side eller en rolle. Forbered argumenter, motargumenter og fakta, og delta aktivt i debatten.",
        krav: ["Forbered minst tre argumenter med fakta fra temaet.", "Forbered svar på minst to motargumenter.", "Hver deltaker skal ha ordet minst to ganger.", "Lytt til de andre og svar på det de sier."],
        steg: ["Les påstanden og finn ut hvilken side eller rolle du har.", "Finn argumenter og fakta i temaet.", "Tenk ut hva motparten kommer til å si, og forbered svar.", "Lag en kort åpningsappell (ca. 1 minutt).", "Gjennomfør debatten.", "Skriv en kort refleksjon etterpå: Hvilke argumenter var sterkest?"],
        kriterier: [
          ["Argumenter", "Få eller svake argumenter.", "Relevante argumenter.", "Sterke argumenter som bygger på fakta."],
          ["Fagkunnskap", "Lite fagkunnskap.", "Bruker riktige fakta.", "Bruker presis fagkunnskap overbevisende."],
          ["Lytte og svare", "Svarer i liten grad på motparten.", "Svarer på det motparten sier.", "Lytter godt og imøtegår motargumenter presist."],
          ["Muntlig framføring", "Utydelig eller lite aktiv.", "Tydelig og aktiv.", "Engasjerende, saklig og overbevisende."],
          ["Debattkultur", "Avbryter eller er usaklig.", "Saklig og respektfull.", "Saklig, respektfull og bidrar til en god debatt."]
        ],
        sjekk: ["Har jeg tre argumenter med fakta?", "Har jeg svar på motargumenter?", "Har jeg øvd på åpningsappellen?"],
        stotte: ["Vi mener at …", "Et viktig argument er …", "Fakta viser at …", "Jeg forstår at dere mener …, men …", "Kan dere forklare hvordan …?", "For å oppsummere …"],
        tips: ["Fordel roller: debattleder, tidtaker, to lag og et publikum som stemmer før og etter.", "Bruk gjerne Debattduell på Les verden for påstander og argumentkort.", "Ved rollespill: La elevene spille oppdiktede personer eller grupper, ikke virkelige personer."] },
      en: { navn: "Debate / role play", kort: "Students prepare and hold a debate or role play on a statement from the topic.",
        oppgave: "The class will debate a statement connected to {tema}. You or your group will get a side or a role. Prepare arguments, counterarguments and facts, and take an active part in the debate.",
        krav: ["Prepare at least three arguments with facts from the topic.", "Prepare answers to at least two counterarguments.", "Everyone must speak at least twice.", "Listen to others and respond to what they say."],
        steg: ["Read the statement and find out your side or role.", "Find arguments and facts.", "Think about what the other side will say and prepare answers.", "Write a short opening statement (about 1 minute).", "Hold the debate.", "Write a short reflection afterwards: which arguments were strongest?"],
        kriterier: [
          ["Arguments", "Few or weak arguments.", "Relevant arguments.", "Strong arguments based on facts."],
          ["Interaction", "Responds little to others.", "Responds to what others say.", "Listens well and answers counterarguments precisely."],
          ["Fluency", "Hesitant and hard to follow.", "Quite fluent and clear.", "Fluent, confident and persuasive."],
          ["Vocabulary and grammar", "Simple vocabulary and many errors.", "Varied vocabulary and some errors.", "Precise and varied with few errors."],
          ["Debate culture", "Interrupts or is rude.", "Polite and on topic.", "Respectful and helps make the debate good."]
        ],
        sjekk: ["Do I have three arguments with facts?", "Do I have answers to counterarguments?", "Have I practised my opening statement?"],
        stotte: ["We believe that …", "An important argument is …", "Facts show that …", "I understand that you think …, but …", "Could you explain how …?", "To sum up …"],
        tips: ["Give roles: chair, timekeeper, two teams and an audience that votes before and after."] } },

    // =========================================================
    // KOMBINASJON
    // =========================================================
    { id: "plakat", form: "kombinasjon", ikon: "🖼️", problem: true, tid: { nb: "3 skoleøkter + framføring", en: "3 lessons + presentation" },
      nb: { navn: "Plakat med muntlig framføring", kort: "Elevene lager en faglig plakat og presenterer den for klassen (gjerne som galleri).",
        oppgave: "Lag en faglig plakat om {tema} som svarer på en av problemstillingene nedenfor. Plakaten skal vise det viktigste på en oversiktlig måte med overskrifter, korte tekster, bilder, kart eller tidslinje. Til slutt skal du presentere plakaten muntlig og svare på spørsmål.",
        krav: ["Plakaten skal ha tittel, problemstilling og konklusjon.", "Bruk korte tekster med egne ord, og minst ett bilde, kart, diagram eller tidslinje.", "Bruk minst tre fagbegreper.", "Ha kildeliste nederst på plakaten.", "Muntlig presentasjon: 3–5 minutter."],
        steg: ["Velg problemstilling.", "Finn fakta og noter kilder.", "Skisser plakaten på et ark: Hvor skal overskrifter, tekster og bilder stå?", "Lag plakaten (på papir eller digitalt).", "Forbered en kort presentasjon med stikkord.", "Presenter og svar på spørsmål."],
        kriterier: [
          ["Fagkunnskap", "Noen fakta, men med feil eller hull.", "Sentrale fakta som er riktige og forklart.", "Presis og godt valgt fagkunnskap som svarer på problemstillingen."],
          ["Oversikt og design", "Rotete eller vanskelig å lese.", "Oversiktlig med overskrifter og bilder.", "Gjennomtenkt design der tekst og bilder spiller sammen."],
          ["Fagbegreper", "Få fagbegreper.", "Fagbegreper brukes riktig.", "Fagbegreper brukes presist og forklares."],
          ["Muntlig presentasjon", "Leser opp fra plakaten.", "Forklarer plakaten tydelig.", "Forklarer engasjerende og går i dybden utover plakaten."],
          ["Spørsmål", "Svarer usikkert.", "Svarer på de fleste spørsmålene.", "Svarer utfyllende med fagkunnskap."]
        ],
        sjekk: ["Har plakaten tittel, problemstilling og konklusjon?", "Er tekstene korte og med egne ord?", "Har jeg bilde, kart, diagram eller tidslinje?", "Har jeg kildeliste?", "Har jeg øvd på presentasjonen?"],
        stotte: ["Plakaten vår handler om …", "Her ser dere …", "Det viktigste vi fant ut, er …", "Bildet viser …", "Konklusjonen vår er …"],
        tips: ["Galleri-vandring: Halve klassen står ved plakatene og presenterer, den andre halvdelen går rundt og stiller spørsmål. Bytt etter 10 minutter.", "Skjemabanken på Les verden har tankeskjemaer som egner seg til planleggingen."] },
      en: { navn: "Poster with oral presentation", kort: "Students make a poster and present it to the class (for example as a gallery walk).",
        oppgave: "Make a poster about {tema} that answers one of the questions below. The poster should show the most important points clearly with headings, short texts, pictures, maps or a timeline. Finally, you will present your poster orally and answer questions.",
        krav: ["The poster must have a title, a question and a conclusion.", "Use short texts in your own words and at least one picture, map, diagram or timeline.", "Use at least five topic words.", "Include a list of sources at the bottom.", "Oral presentation: 3–5 minutes."],
        steg: ["Choose your question.", "Find facts and note your sources.", "Sketch your poster on paper.", "Make the poster (on paper or digitally).", "Prepare a short presentation with keywords.", "Present and answer questions."],
        kriterier: [
          ["Content", "Some facts, with mistakes or gaps.", "Correct and explained facts.", "Precise and well-chosen content that answers the question."],
          ["Layout", "Messy or hard to read.", "Clear, with headings and pictures.", "Well-designed; text and pictures work together."],
          ["Written language", "Many errors on the poster.", "Some errors, but clear.", "Precise and correct language."],
          ["Oral presentation", "Reads from the poster.", "Explains the poster clearly.", "Explains engagingly and goes beyond the poster."],
          ["Questions", "Uncertain answers.", "Answers most questions.", "Answers fully and confidently."]
        ],
        sjekk: ["Does the poster have a title, question and conclusion?", "Are the texts short and in my own words?", "Do I have a picture, map, diagram or timeline?", "Do I have a list of sources?", "Have I practised my presentation?"],
        stotte: ["Our poster is about …", "Here you can see …", "The most important thing we found out is …", "This picture shows …", "Our conclusion is …"],
        tips: ["Gallery walk: half the class presents at the posters, the other half walks around and asks questions. Swap after 10 minutes."] } },

    { id: "tegneserie", form: "kombinasjon", ikon: "💥", problem: false, tid: { nb: "3 skoleøkter", en: "3 lessons" },
      nb: { navn: "Tegneserie med faglig forklaring", kort: "Elevene forteller en del av temaet som tegneserie og forklarer valgene sine skriftlig eller muntlig.",
        oppgave: "Lag en tegneserie som forteller om en viktig hendelse eller utvikling i temaet {tema}. Tegneserien skal vise hva som skjedde, hvorfor det skjedde og hvilke følger det fikk. Skriv eller fortell i tillegg en kort forklaring der du viser hva som er fakta, og hvorfor du har valgt som du har.",
        krav: ["6–12 ruter.", "Bruk minst fem fakta fra temaet.", "Personene kan være oppdiktede, men hendelsene skal stemme.", "Forklaring: ca. 200–300 ord skriftlig, eller 2–3 minutter muntlig.", "Bruk minst tre fagbegreper i forklaringen."],
        steg: ["Velg hendelse eller utvikling.", "Finn fakta: hva, hvorfor og hvilke følger.", "Lag en skisse av rutene (storyboard).", "Tegn eller lag tegneserien – for eksempel i Tegneseriemakeren på Les verden.", "Skriv eller forbered forklaringen."],
        kriterier: [
          ["Fagkunnskap", "Få fakta, eller fakta med feil.", "Flere riktige fakta.", "Mange riktige og godt valgte fakta."],
          ["Årsak og følge", "Viser bare hva som skjedde.", "Viser hvorfor det skjedde eller hvilke følger det fikk.", "Viser tydelig både årsaker og følger."],
          ["Fortelling", "Vanskelig å følge.", "Forståelig fortelling.", "Engasjerende fortelling med god bruk av bilder og tekst."],
          ["Forklaring", "Mangler eller er uklar.", "Forklarer fakta og valg.", "Forklarer presist og bruker fagbegreper."]
        ],
        sjekk: ["Viser tegneserien hva, hvorfor og hvilke følger?", "Har jeg minst fem fakta?", "Har jeg skrevet eller forberedt forklaringen?"],
        stotte: ["Tegneserien min handler om …", "I rute … viser jeg …", "Dette skjedde fordi …", "Følgen var at …", "Det som er oppdiktet, er …"],
        tips: ["Tegneseriemakeren på Les verden kan brukes uten innlogging.", "Ved sensitive temaer: Vær tydelig på at tegneserien skal vise respekt for de som rammes, og vurder om formen passer."] },
      en: { navn: "Comic with explanation", kort: "Students tell part of the topic as a comic and explain their choices in writing or orally.",
        oppgave: "Make a comic about an important event or development in the topic {tema}. The comic should show what happened, why it happened and what the consequences were. Also write or tell a short explanation showing what is fact and why you made your choices.",
        krav: ["6–12 panels.", "Include at least five facts from the topic.", "The characters can be fictional, but the events must be correct.", "Explanation: about 150–250 words in writing, or 2–3 minutes orally.", "Use at least five topic words."],
        steg: ["Choose an event or development.", "Find facts: what, why and consequences.", "Make a storyboard.", "Draw or make the comic – for example in the comic maker on Les verden.", "Write or prepare your explanation."],
        kriterier: [
          ["Content", "Few facts, or facts with mistakes.", "Several correct facts.", "Many correct and well-chosen facts."],
          ["Cause and effect", "Only shows what happened.", "Shows why it happened or what followed.", "Clearly shows both causes and consequences."],
          ["Storytelling", "Hard to follow.", "An understandable story.", "An engaging story using pictures and text well."],
          ["Language", "Many errors.", "Some errors, but clear.", "Precise and varied language with few errors."]
        ],
        sjekk: ["Does the comic show what, why and consequences?", "Do I have at least five facts?", "Have I written or prepared my explanation?"],
        stotte: ["My comic is about …", "In panel … I show …", "This happened because …", "As a result, …", "What is fictional is …"],
        tips: ["The comic maker on Les verden works without logging in."] } },

    { id: "undersokelse", form: "kombinasjon", ikon: "📊", problem: true, tid: { nb: "4–6 skoleøkter", en: "4–6 lessons" },
      nb: { navn: "Egen undersøkelse (rapport og presentasjon)", kort: "Elevene stiller et spørsmål, samler inn data og presenterer funnene skriftlig og muntlig.",
        oppgave: "Gjennomfør en liten undersøkelse knyttet til {tema}. Lag en problemstilling, samle inn informasjon (for eksempel med spørreskjema, intervju, statistikk eller kilder), og skriv en kort rapport. Presenter funnene for klassen.",
        krav: ["Rapporten skal ha problemstilling, metode, resultater, drøfting og konklusjon.", "Lengde på rapporten: ca. 500–800 ord pluss eventuelle diagrammer.", "Presentasjon: 4–6 minutter.", "Ingen navn eller opplysninger som kan kjennetegne personene som deltar.", "Vurder hvor gyldige og pålitelige funnene er."],
        steg: ["Lag en problemstilling som kan undersøkes.", "Velg metode og lag spørsmålene.", "Samle inn data – husk personvern.", "Sett opp resultatene, gjerne i diagram.", "Skriv rapporten.", "Forbered og hold presentasjonen."],
        kriterier: [
          ["Problemstilling og metode", "Uklar problemstilling eller metode.", "Tydelig problemstilling og passende metode.", "Presis problemstilling og godt begrunnet metode."],
          ["Resultater", "Resultatene er uklart framstilt.", "Resultatene er framstilt forståelig.", "Resultatene er framstilt presist, gjerne med gode diagrammer."],
          ["Drøfting", "Drøfter lite.", "Forklarer funnene og knytter dem til temaet.", "Drøfter funnene, sammenligner med fagkunnskap og vurderer gyldighet og pålitelighet."],
          ["Fagkunnskap og begreper", "Lite fagkunnskap.", "Bruker fagkunnskap og begreper riktig.", "Bruker presis fagkunnskap til å forklare funnene."],
          ["Presentasjon", "Utydelig.", "Tydelig og forståelig.", "Engasjerende og godt strukturert."]
        ],
        sjekk: ["Har vi en problemstilling som kan undersøkes?", "Har vi beskrevet metoden?", "Er resultatene anonyme?", "Har vi drøftet hvor pålitelige funnene er?", "Har vi konklusjon?"],
        stotte: ["Vi ville undersøke …", "Vi brukte … som metode fordi …", "Resultatene viser at …", "Dette kan forklares med …", "En svakhet ved undersøkelsen er …", "Konklusjonen er …"],
        tips: ["Undersøkelsesverkstedet på Les verden kan brukes til spørreskjema i klassen.", "Snakk om personvern før datainnsamlingen."] },
      en: { navn: "Own survey (report and presentation)", kort: "Students ask a question, collect data and present their findings in writing and orally.",
        oppgave: "Carry out a small survey connected to {tema}. Write a research question, collect information (for example with a questionnaire, interviews, statistics or sources), and write a short report. Present your findings to the class.",
        krav: ["The report must have a research question, method, results, discussion and conclusion.", "Length of report: about 400–700 words plus diagrams.", "Presentation: 4–6 minutes.", "No names or details that can identify the people who take part.", "Evaluate how valid and reliable your findings are."],
        steg: ["Write a research question.", "Choose a method and write your questions.", "Collect data – remember privacy.", "Present the results, for example in a diagram.", "Write the report.", "Prepare and give the presentation."],
        kriterier: [
          ["Question and method", "Unclear question or method.", "Clear question and suitable method.", "Precise question and well-explained method."],
          ["Results", "Results are unclear.", "Results are presented clearly.", "Results are presented precisely with good diagrams."],
          ["Discussion", "Little discussion.", "Explains the findings.", "Discusses findings and evaluates reliability."],
          ["Language", "Many errors.", "Some errors, but clear.", "Precise and varied language."],
          ["Presentation", "Unclear.", "Clear and understandable.", "Engaging and well structured."]
        ],
        sjekk: ["Can our question be investigated?", "Have we described our method?", "Are the results anonymous?", "Have we discussed reliability?", "Do we have a conclusion?"],
        stotte: ["We wanted to find out …", "We used … because …", "The results show that …", "This can be explained by …", "A weakness of our survey is …", "Our conclusion is …"],
        tips: ["Talk about privacy before collecting data."] } }
  ],

  // Tillegg når elevene jobber i par eller gruppe
  samarbeid: {
    nb: {
      krav: { par: ["Begge skal bidra like mye – både i arbeidet og i det ferdige produktet.", "Skriv en kort logg etter hver økt: Hva gjorde vi? Hvem gjorde hva?"],
              gruppe: ["Alle skal bidra – både i arbeidet og i det ferdige produktet.", "Fordel rollene nedenfor i gruppa.", "Skriv en kort logg etter hver økt: Hva gjorde vi? Hvem gjorde hva?"] },
      roller: ["Leder – passer på at gruppa holder planen og at alle får sagt sitt.", "Kildeansvarlig – holder oversikt over kilder og kildeliste.", "Språkansvarlig – leser korrektur og passer på at fagbegrepene brukes riktig.", "Tidtaker – passer på tiden i hver økt og i framføringen."],
      kriterium: ["Samarbeid", "Bidrar lite, eller arbeidet er ujevnt fordelt.", "Bidrar til arbeidet og samarbeider godt.", "Tar ansvar, lytter til de andre og hjelper gruppa framover."],
      loggTittel: "Samarbeidslogg", loggKol: ["Økt / dato", "Hva gjorde vi?", "Hvem gjorde hva?", "Hva gjør vi neste gang?"],
      hvTittel: "Hverandrevurdering", hv: ["Hva gjorde medeleven(e) dine særlig bra?", "Hva kunne vært enda bedre?", "Hvordan fungerte samarbeidet?"]
    },
    en: {
      krav: { par: ["Both of you must contribute equally – in the work and in the final product.", "Write a short log after each lesson: What did we do? Who did what?"],
              gruppe: ["Everyone must contribute – in the work and in the final product.", "Share the roles below.", "Write a short log after each lesson: What did we do? Who did what?"] },
      roller: ["Leader – keeps the group on track and makes sure everyone is heard.", "Sources – keeps track of sources and the list of sources.", "Language – proofreads and checks topic words.", "Timekeeper – keeps time in each lesson and in the presentation."],
      kriterium: ["Cooperation", "Contributes little, or the work is unevenly shared.", "Contributes and cooperates well.", "Takes responsibility, listens and helps the group move forward."],
      loggTittel: "Group log", loggKol: ["Lesson / date", "What did we do?", "Who did what?", "What will we do next time?"],
      hvTittel: "Peer feedback", hv: ["What did your partner(s) do particularly well?", "What could be even better?", "How did the cooperation work?"]
    }
  },

  // Tverrfaglig: ekstra kriterier for det andre faget (språket følger hovedtemaet)
  tverr: {
    nb: {
      engelsk: { skriftlig: [["Engelsk: språk", "Mange feil som gjør teksten vanskelig å forstå.", "Noen feil, men teksten er lett å forstå.", "Få feil og et variert og presist ordforråd."], ["Engelsk: struktur og sammenheng", "Lite sammenheng mellom setninger og avsnitt.", "Tydelige avsnitt og noen bindeord.", "God sammenheng med varierte bindeord og overganger."]],
                   muntlig: [["Engelsk: flyt og uttale", "Mange pauser; uttalen gjør det tidvis vanskelig å forstå.", "Ganske flytende og tydelig uttale.", "Flytende og naturlig, med god uttale og intonasjon."], ["Engelsk: ordforråd og grammatikk", "Enkelt ordforråd og mange feil.", "Variert ordforråd og noen feil.", "Presist og variert ordforråd med få feil."]] },
      krav: "Oppgaven er tverrfaglig mellom samfunnsfag og engelsk: Bruk fagkunnskap fra begge temaene. Produktet skal være på engelsk."
    },
    en: {
      samfunnsfag: { skriftlig: [["Social studies: knowledge", "Some facts, with mistakes or gaps.", "Correct facts that are explained.", "Precise and well-chosen knowledge from both topics."], ["Social studies: connections and sources", "Describes things separately; few sources.", "Explains some causes and consequences and uses sources.", "Explains connections between the topics and evaluates sources."]],
                     muntlig: [["Social studies: knowledge", "Some facts, with mistakes or gaps.", "Correct facts that are explained.", "Precise and well-chosen knowledge from both topics."], ["Social studies: connections", "Describes things separately.", "Explains some causes and consequences.", "Explains connections between the topics and reflects independently."]] },
      krav: "This is a cross-curricular task with social studies: use knowledge from both topics."
    }
  },

  // Tilbakemelding koblet til matrisen
  tilbake: {
    nb: { tittel: "Tilbakemelding", fa: "Dette får du til", jobb: "Dette kan du jobbe videre med", neste: "Neste steg", samlet: "Samlet", videre: "for å komme videre:", jobbMed: "Jobb særlig med", egen: "Kommentar fra læreren", ikke: "Ikke vurdert" },
    en: { tittel: "Feedback", fa: "What you do well", jobb: "What you can work on", neste: "Next step", samlet: "Overall", videre: "to improve:", jobbMed: "Focus especially on", egen: "Teacher's comment", ikke: "Not assessed" }
  },

  // Faste tekster i dokumentet
  tekster: {
    nb: { fag: "Fag", trinn: "trinn", tema: "Tema", form: "Form", org: "Organisering", tid: "Tidsramme", frist: "Innlevering / framføring", sit: "Vurdering",
      maal: "Dette skal du lære", km: "Kompetansemål fra læreplanen", oppgave: "Oppgaven", prob: "Velg én problemstilling", probEgen: "… eller lag din egen problemstilling og få den godkjent av læreren.",
      krav: "Krav", steg: "Slik går du fram", begr: "Fagbegreper du bør bruke", kilder: "Kilder å starte med", stotte: "Støtte underveis", roller: "Roller i gruppa",
      matrise: "Vurderingskriterier", kriterium: "Kriterium", egen: "Min vurdering", sjekk: "Sjekkliste før innlevering", laerer: "Til læreren",
      underTekst: "Dette er en underveisvurdering. Du får tilbakemelding på hva du får til, og hva du kan jobbe videre med.",
      sluttTekst: "Dette er en sluttvurdering. Arbeidet vurderes med karakter ut fra kriteriene nedenfor.",
      del1: "Del 1 – Kortsvar", del2: "Del 2 – Velg én oppgave", fasit: "Fasit", samtaleSp: "Eksempler på spørsmål i samtalen", pastand: "Påstander dere kan debattere", navn: "Navn:", tilpasset: "tilpasset", ordKunne: "Ord du må kunne", og: "og" },
    en: { fag: "Subject", trinn: "grade", tema: "Topic", form: "Format", org: "Organisation", tid: "Time frame", frist: "Deadline / presentation date", sit: "Assessment",
      maal: "Learning goals", km: "Competence aims (kompetansemål)", oppgave: "Your task", prob: "Choose one question", probEgen: "… or write your own question and have it approved by your teacher.",
      krav: "Requirements", steg: "How to do it", begr: "Words you should use", kilder: "Sources to start with", stotte: "Help along the way", roller: "Roles in the group",
      matrise: "Assessment criteria", kriterium: "Criterion", egen: "My assessment", sjekk: "Checklist before you hand in", laerer: "For the teacher",
      underTekst: "This is formative assessment. You will get feedback on what you do well and what you can work on.",
      sluttTekst: "This is summative assessment. Your work will be graded using the criteria below.",
      del1: "Part 1 – Short answers", del2: "Part 2 – Choose one question", fasit: "Answer key", samtaleSp: "Examples of questions in the conversation", pastand: "Statements you can debate", navn: "Name:", tilpasset: "adapted", ordKunne: "Words you need to know", og: "and" }
  }
};
