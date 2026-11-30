/* =========================================================
   Les verden – innhold til Vurderingsverkstedet (vurdering.html)
   og Muntlig høring (horing.html).
   kjennetegn: oppgavetyper med kriterier på tre nivåer.
   kommentarer: frasebank for underveisvurdering, sortert etter
   ferdighet, med «får til», «jobbe videre med» og «neste steg».
   Alt er forslag – læreren tilpasser selv.
   ========================================================= */
window.LV = window.LV || {};
LV.vurdering = {
  nivaaer: {
    nb: [["Lav / Middels / Høy måloppnåelse", ["Lav måloppnåelse", "Middels måloppnåelse", "Høy måloppnåelse"]], ["Karakter 2 / 3–4 / 5–6", ["Karakter 2", "Karakter 3–4", "Karakter 5–6"]], ["På vei / Når målet / Godt over målet", ["På vei", "Når målet", "Godt over målet"]]],
    en: [["Low / Medium / High", ["Low achievement", "Medium achievement", "High achievement"]], ["Grade 2 / 3–4 / 5–6", ["Grade 2", "Grade 3–4", "Grade 5–6"]], ["Getting there / Meets / Exceeds", ["Getting there", "Meets the goal", "Exceeds the goal"]]]
  },

  kjennetegn: [
    { id: "fagtekst", fag: "samfunnsfag", sprak: "nb", navn: "Fagtekst / drøftende tekst", kriterier: [
      ["Fagkunnskap", "Gjengir noen fakta, men med feil eller hull.", "Gjengir sentrale fakta korrekt og forklarer dem.", "Bruker presis og relevant fagkunnskap og velger ut det som er viktig for problemstillingen."],
      ["Begreper", "Bruker få fagbegreper, eller bruker dem upresist.", "Bruker sentrale fagbegreper riktig.", "Bruker fagbegreper presist og forklarer dem der det trengs."],
      ["Sammenhenger", "Beskriver hendelser hver for seg.", "Forklarer noen årsaker og følger.", "Forklarer sammenhenger på flere nivåer (kort og lang sikt, politisk, økonomisk, sosialt) og vurderer hva som var viktigst."],
      ["Drøfting", "Viser i liten grad ulike syn eller sider ved saken.", "Viser flere sider av saken og gir en enkel begrunnet konklusjon.", "Drøfter ulike syn og argumenter, vurderer dem opp mot hverandre og trekker en godt begrunnet konklusjon."],
      ["Kilder", "Viser lite eller ingenting til kilder.", "Viser til kilder og har kildeliste.", "Bruker varierte kilder, vurderer hvor pålitelige de er og viser til dem i teksten."],
      ["Struktur og språk", "Teksten mangler tydelig oppbygning; språket gjør den vanskelig å følge.", "Teksten har innledning, hoveddel og avslutning og et forståelig språk.", "Teksten har en tydelig rød tråd, gode overganger og et presist og variert språk."]
    ] },
    { id: "kildeanalyse", fag: "samfunnsfag", sprak: "nb", navn: "Kildeanalyse", kriterier: [
      ["Hva slags kilde", "Sier lite om hva slags kilde det er.", "Forklarer hvem som har laget kilden, når og hva slags kilde det er.", "Plasserer kilden presist i tid og sted og forklarer hva det betyr for hvordan vi kan bruke den."],
      ["Innhold", "Gjenforteller deler av innholdet.", "Gjør rede for hovedinnholdet i kilden.", "Tolker innholdet og ser hva som er sagt direkte og hva som ligger mellom linjene."],
      ["Formål og perspektiv", "Nevner ikke formål eller perspektiv.", "Forklarer hvorfor kilden kan ha blitt laget, og fra hvilket perspektiv.", "Vurderer hvordan formål, avsender og mottaker preger kilden, og hva som kan være utelatt."],
      ["Troverdighet og bruk", "Sier at kilden er «sann» eller «usann» uten begrunnelse.", "Vurderer troverdigheten med en begrunnelse.", "Vurderer hva kilden kan og ikke kan fortelle oss, og sammenligner med andre kilder."],
      ["Fagkunnskap og sammenheng", "Kobler i liten grad kilden til fagkunnskap.", "Setter kilden inn i en historisk eller samfunnsfaglig sammenheng.", "Bruker solid fagkunnskap til å forklare og problematisere kilden."]
    ] },
    { id: "presentasjon", fag: "samfunnsfag", sprak: "nb", navn: "Muntlig presentasjon", kriterier: [
      ["Problemstilling og rød tråd", "Problemstillingen er uklar, eller presentasjonen svarer ikke på den.", "Har en problemstilling og en tydelig oppbygning.", "Har en presis problemstilling som hele presentasjonen svarer på, med tydelig konklusjon."],
      ["Fagkunnskap", "Presenterer noen fakta, delvis upresist.", "Presenterer relevant fagkunnskap korrekt.", "Velger ut og presenterer fagkunnskap presist og selvstendig."],
      ["Forklare og drøfte", "Forteller mest om hva som skjedde.", "Forklarer årsaker og følger og viser noen ulike syn.", "Forklarer sammenhenger og drøfter ulike syn på en reflektert måte."],
      ["Begreper", "Bruker få fagbegreper.", "Bruker sentrale fagbegreper riktig.", "Bruker fagbegreper presist og naturlig."],
      ["Framføring", "Leser mye fra manus; lite kontakt med publikum.", "Snakker stort sett fritt og tydelig og har kontakt med publikum.", "Snakker fritt, engasjerende og tydelig og bruker hjelpemidler som støtter innholdet."],
      ["Kilder", "Oppgir ikke kilder.", "Oppgir kilder.", "Oppgir og vurderer kildene og viser til dem underveis."]
    ] },
    { id: "horing", fag: "samfunnsfag", sprak: "nb", navn: "Muntlig høring / fagsamtale", kriterier: [
      ["Fagkunnskap", "Svarer med enkelte fakta, gjerne med hjelp.", "Svarer med relevante og korrekte fakta.", "Svarer presist og utfyllende og trekker inn egne eksempler."],
      ["Begreper", "Bruker få fagbegreper.", "Bruker og forklarer sentrale fagbegreper.", "Bruker fagbegreper presist og kan forklare dem med egne ord."],
      ["Forklare sammenhenger", "Gjengir hendelser uten å koble dem.", "Forklarer noen årsaker og følger.", "Forklarer sammenhenger og vurderer hvilke årsaker som var viktigst."],
      ["Reflektere og drøfte", "Gir korte svar uten begrunnelse.", "Gir begrunnede svar og ser mer enn én side.", "Drøfter selvstendig, ser saken fra flere perspektiver og trekker linjer til i dag."],
      ["Samtale", "Trenger mye hjelp for å komme i gang.", "Følger opp spørsmål og utdyper når hen blir bedt om det.", "Tar initiativ, utdyper av seg selv og bygger videre på spørsmålene."]
    ] },
    { id: "undersokelse", fag: "samfunnsfag", sprak: "nb", navn: "Egen undersøkelse", kriterier: [
      ["Problemstilling og hypotese", "Problemstillingen er uklar.", "Har en tydelig problemstilling og en hypotese.", "Har en presis, avgrenset problemstilling og en begrunnet hypotese."],
      ["Metode", "Metoden passer dårlig til problemstillingen.", "Velger en metode som passer, og beskriver hvordan den ble gjennomført.", "Begrunner metodevalget og gjennomfører undersøkelsen nøye og etisk forsvarlig."],
      ["Resultater", "Presenterer resultatene uoversiktlig.", "Presenterer resultatene tydelig, gjerne med tabell eller diagram.", "Presenterer resultatene presist og velger framstilling som får fram det viktigste."],
      ["Tolkning og drøfting", "Gjentar resultatene uten å tolke dem.", "Tolker resultatene og svarer på problemstillingen.", "Drøfter hvor gyldige og pålitelige funnene er, og hva som kunne vært gjort annerledes."]
    ] },
    { id: "argumentative", fag: "engelsk", sprak: "en", navn: "Argumentative text", kriterier: [
      ["Content and arguments", "Few arguments, little support.", "Clear arguments supported by examples.", "Strong, well-chosen arguments supported by relevant facts and examples; counterarguments are addressed."],
      ["Structure", "Unclear structure; paragraphs are missing or mixed.", "Introduction, body paragraphs with topic sentences, and a conclusion.", "Clear and logical structure with smooth transitions and a strong conclusion."],
      ["Vocabulary", "Simple and repetitive vocabulary.", "Varied vocabulary, some topic-specific words.", "Precise and varied vocabulary used naturally."],
      ["Grammar and spelling", "Frequent errors that make the text hard to understand.", "Some errors, but they rarely affect understanding.", "Few errors; varied sentence structures used correctly."],
      ["Sources", "No references to sources.", "Refers to sources and includes a list of sources.", "Uses and evaluates relevant sources and refers to them in the text."]
    ] },
    { id: "creative", fag: "engelsk", sprak: "en", navn: "Creative writing / narrative", kriterier: [
      ["Plot and idea", "The story is hard to follow.", "The story has a clear beginning, middle and end.", "An original idea with a well-built plot and an effective ending."],
      ["Characters and setting", "Characters and setting are barely described.", "Characters and setting are described.", "Vivid characters and setting, shown through actions, dialogue and details."],
      ["Narrative techniques", "Little use of narrative techniques.", "Uses some techniques, such as dialogue or descriptive language.", "Uses techniques like point of view, suspense, imagery and dialogue purposefully."],
      ["Vocabulary", "Simple and repetitive vocabulary.", "Varied vocabulary.", "Rich and precise vocabulary that creates mood."],
      ["Grammar and spelling", "Frequent errors that disturb the reading.", "Some errors, but the text is easy to follow.", "Few errors; correct use of tenses and punctuation, including dialogue."]
    ] },
    { id: "analysis", fag: "engelsk", sprak: "en", navn: "Text or film analysis", kriterier: [
      ["Understanding", "Retells parts of the content.", "Shows good understanding of content and main themes.", "Shows deep understanding and sees the text in a wider context."],
      ["Analysis", "Few comments on how the text is made.", "Identifies and explains some literary or film techniques.", "Analyses how techniques create meaning and effect, with well-chosen examples."],
      ["Use of examples and quotes", "Few or no examples from the text.", "Uses examples and quotes from the text.", "Integrates quotes smoothly and comments on them."],
      ["Reflection", "Gives a short opinion without reasons.", "Reflects on the text and gives reasons.", "Reflects independently and connects the text to other texts, society or own experiences."],
      ["Language", "Frequent errors and simple vocabulary.", "Mostly correct language with some subject terms.", "Precise language with subject terms (theme, narrator, symbol, etc.)."]
    ] },
    { id: "oral", fag: "engelsk", sprak: "en", navn: "Oral presentation", kriterier: [
      ["Content", "Some relevant content, partly unclear.", "Relevant and correct content with examples.", "Rich, well-chosen content that answers the problem statement."],
      ["Structure", "Unclear structure.", "Clear introduction, main part and conclusion.", "A clear red thread with signposting (first, then, finally)."],
      ["Fluency and pronunciation", "Reads from the manuscript; pronunciation makes it hard to understand.", "Speaks fairly freely with understandable pronunciation.", "Speaks freely and fluently with clear pronunciation and good intonation."],
      ["Vocabulary and grammar", "Simple vocabulary and frequent errors.", "Varied vocabulary with some errors.", "Precise and varied vocabulary with few errors."],
      ["Contact with the audience", "Little eye contact; visual aids do not help.", "Good eye contact; visual aids support the talk.", "Engages the audience and uses visual aids effectively."]
    ] }
  ],

  // Kommentarbank: kategori → [får til, jobbe videre med, neste steg]
  kommentarer: {
    nb: [
      { navn: "Fagkunnskap", ikon: "🧠", fa: ["Du viser god oversikt over temaet.", "Du har med mange relevante fakta, og de stemmer.", "Du velger ut det som er viktigst, i stedet for å ta med alt.", "Du bruker konkrete eksempler som gjør teksten troverdig."], jobb: ["Noen av opplysningene er upresise eller feil – sjekk årstall og navn.", "Du forteller mye, men ikke alt er like relevant for problemstillingen.", "Teksten blir litt generell – den trenger flere konkrete eksempler.", "Det mangler noen viktige deler av temaet."], neste: ["Neste gang: Lag en tidslinje eller tankekart før du skriver, så du ser hva som er viktigst.", "Neste gang: Til hvert hovedpoeng – finn ett konkret eksempel.", "Neste gang: Les problemstillingen igjen etter hvert avsnitt og spør: Svarer jeg på den?"] },
      { navn: "Begreper", ikon: "🔤", fa: ["Du bruker fagbegreper riktig og naturlig.", "Du forklarer begrepene du bruker, så leseren forstår dem.", "Du bruker fagbegreper presist, for eksempel …"], jobb: ["Du bruker få fagbegreper – teksten blir mer faglig med flere.", "Noen begreper blir brukt litt feil eller upresist.", "Husk å forklare begrepene første gang du bruker dem."], neste: ["Neste gang: Velg ut 5 fagbegreper fra ordlista før du begynner, og bruk dem i teksten.", "Neste gang: Forklar hvert nye begrep med egne ord – «… det vil si …».", "Neste gang: Bruk Begrepsbanken for å sjekke betydningen."] },
      { navn: "Sammenhenger", ikon: "🔗", fa: ["Du forklarer årsaker og følger på en god måte.", "Du ser sammenhenger mellom hendelser og forklarer hvordan de henger sammen.", "Du skiller mellom kortsiktige og langsiktige årsaker.", "Du trekker gode linjer mellom fortid og i dag."], jobb: ["Du beskriver hva som skjedde, men forklarer lite om hvorfor.", "Prøv å koble hendelsene sammen i stedet for å fortelle dem hver for seg.", "Du nevner flere årsaker – vurder også hvilken som var viktigst."], neste: ["Neste gang: Bruk ord som «fordi», «derfor», «det førte til» og «som en følge av».", "Neste gang: Lag en årsak–virkning-kjede før du skriver.", "Neste gang: Avslutt drøftingen med hvilken årsak du mener var viktigst – og hvorfor."] },
      { navn: "Drøfting", ikon: "⚖️", fa: ["Du viser flere sider av saken.", "Du drøfter ulike syn og veier dem opp mot hverandre.", "Konklusjonen din er godt begrunnet.", "Du viser selvstendig tenkning og egne refleksjoner."], jobb: ["Teksten viser mest én side av saken.", "Du har med ulike syn, men vurderer dem lite opp mot hverandre.", "Konklusjonen kommer litt brått – den trenger en begrunnelse.", "Skill tydeligere mellom fakta og dine egne meninger."], neste: ["Neste gang: Bruk «på den ene siden … på den andre siden …».", "Neste gang: Still deg spørsmålet «Hvem ville vært uenig – og hvorfor?».", "Neste gang: La konklusjonen svare direkte på problemstillingen."] },
      { navn: "Kilder", ikon: "📚", fa: ["Du bruker flere og varierte kilder.", "Du viser til kildene i teksten.", "Du vurderer hvor troverdige kildene er.", "Kildelista er fullstendig og ryddig."], jobb: ["Det er vanskelig å se hvor opplysningene kommer fra.", "Du bruker få kilder – prøv å sjekke opplysninger i flere.", "Husk å vurdere kildene, ikke bare bruke dem.", "Kildelista mangler, eller den er ufullstendig."], neste: ["Neste gang: Skriv «Ifølge …» når du bruker opplysninger fra en kilde.", "Neste gang: Bruk Kildesøk og sjekk viktige opplysninger i minst to kilder.", "Neste gang: Skriv én setning om hvorfor du stoler på hver kilde."] },
      { navn: "Struktur og språk", ikon: "🏗️", fa: ["Teksten har en tydelig rød tråd.", "Du har en god innledning som presenterer temaet og problemstillingen.", "Avsnittene er godt bygd opp, med én hovedtanke hver.", "Språket er presist og lett å følge."], jobb: ["Teksten mangler en tydelig innledning eller avslutning.", "Del teksten i flere avsnitt – ett avsnitt per hovedtanke.", "Noen setninger er veldig lange og blir vanskelige å følge.", "Les korrektur – det er noen skrivefeil som forstyrrer lesingen."], neste: ["Neste gang: Start hvert avsnitt med en temasetning som sier hva avsnittet handler om.", "Neste gang: Bruk overgangsord som «i tillegg», «derimot» og «til slutt».", "Neste gang: Les teksten høyt for deg selv før du leverer."] },
      { navn: "Muntlig", ikon: "🗣️", fa: ["Du snakker tydelig og i et godt tempo.", "Du snakker fritt og har god kontakt med publikum.", "Du svarer godt på spørsmål og utdyper svarene dine.", "Lysbildene støtter det du sier, uten for mye tekst."], jobb: ["Du leser mye fra manus – prøv å bruke stikkord.", "Du snakker litt fort – ta pauser mellom hovedpoengene.", "Svarene dine blir litt korte – prøv å forklare mer.", "Lysbildene har mye tekst – publikum leser i stedet for å lytte."], neste: ["Neste gang: Øv med stikkordkort og ta tiden.", "Neste gang: Bruk «Et eksempel på det er …» for å utdype svarene dine.", "Neste gang: Maks 6 linjer tekst per lysbilde – bruk heller bilder."] }
    ],
    en: [
      { navn: "Content", ikon: "🧠", fa: ["You show good knowledge of the topic.", "Your examples are relevant and make your points clear.", "You answer the task well and stay on topic."], jobb: ["Some of the content is not relevant to the task.", "Your text needs more concrete examples.", "Some information is inaccurate – check facts and names."], neste: ["Next time: Underline the key words in the task before you start.", "Next time: Give one example for each main point.", "Next time: Make a mind map before you write."] },
      { navn: "Structure", ikon: "🏗️", fa: ["Your text has a clear structure.", "Your introduction catches the reader's interest.", "Your paragraphs each have one clear main idea."], jobb: ["Your text needs clearer paragraphs.", "The introduction or conclusion is missing or very short.", "The text jumps between ideas – work on transitions."], neste: ["Next time: Start each paragraph with a topic sentence.", "Next time: Use linking words like however, furthermore and as a result.", "Next time: Let your conclusion answer the question in your introduction."] },
      { navn: "Vocabulary", ikon: "🔤", fa: ["You use a varied vocabulary.", "You use topic-specific words correctly.", "Your word choices are precise and help create mood."], jobb: ["You repeat some words often – try synonyms.", "Some words are used in the wrong context.", "Your text would benefit from more topic words."], neste: ["Next time: Replace three common words (good, nice, things) with more precise ones.", "Next time: Use the word bank for the topic before you write.", "Next time: Check unsure words in a dictionary."] },
      { navn: "Grammar", ikon: "✏️", fa: ["Your grammar is mostly correct.", "You use tenses correctly and consistently.", "You vary your sentence structures well."], jobb: ["Watch out for subject–verb agreement (he goes, they go).", "Be consistent with your tenses.", "Remember capital letters (I, Monday, Norway, English)."], neste: ["Next time: Proofread once just for verbs and tenses.", "Next time: Read your text aloud to catch errors.", "Next time: Practise with the grammar exercises on Les verden."] },
      { navn: "Sources", ikon: "📚", fa: ["You use relevant sources and refer to them.", "Your list of sources is complete.", "You evaluate your sources critically."], jobb: ["It is unclear where your information comes from.", "Your list of sources is missing or incomplete.", "Try to use more than one source."], neste: ["Next time: Write «According to …» when you use a source.", "Next time: Check important facts in at least two sources.", "Next time: Add the date you visited each website."] },
      { navn: "Speaking", ikon: "🗣️", fa: ["You speak clearly and fluently.", "Your pronunciation is easy to understand.", "You engage the audience and keep eye contact."], jobb: ["You read a lot from your manuscript – try using keywords.", "Speak a little slower and take pauses.", "Practise the pronunciation of key words."], neste: ["Next time: Practise with keyword cards and time yourself.", "Next time: Record yourself and listen back.", "Next time: Ask a friend to listen and give you one tip."] }
    ]
  }
};
