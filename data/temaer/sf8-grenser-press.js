/* Tema: Grenser, kropp og press (samfunnsfag – samfunnskunnskap, 8. trinn)
   Formatering: se forklaringen øverst i sf8-industrielle-revolusjonen.js
   Utvidet desember 2026 til et mellomstort tema i fire deler med tekst på tre nivåer.
   Hovedfokus: et positivt selvbilde, og at alle er ulike.
   Faktagrunnlag: Store norske leksikon (selvbilde, kroppsbilde, kroppspress, sosial sammenligning,
   følelser, selvregulering), Store medisinske leksikon (sexpress, spiseforstyrrelser, dysmorfofobi)
   og NDLA (gruppepress). Bare brukt som faktagrunnlag – all tekst er skrevet med egne ord.
   Spiseforstyrrelser og dysmorfofobi er bevisst bare nevnt kort, uten tall, symptomlister eller
   detaljer om atferd, med vekt på at det finnes hjelp. Ingen råd om kosthold, vekt eller trening.
   Til læreren: Temaet berører sårbare erfaringer. Les gjennom på forhånd, og fortell elevene
   hvem på skolen de kan snakke med (kontaktlærer, helsesykepleier). */

window.LV = window.LV || {};
window.LV.tema = {
  id: "sf8-grenser-press",
  fag: "samfunnsfag",
  trinn: 8,
  sprak: "nb",
  tittel: "Grenser, kropp og press",

  ingress: "Ingen er helt like – og det er noe av det fineste med mennesker. Likevel møter du hver dag forventninger om hvordan du bør se ut, hva du bør like og hvordan du bør være – fra venner, sosiale medier, reklame og deg selv. I dette temaet handler det om hvordan du kan bygge et godt bilde av deg selv, kjenne etter hvor grensene dine går, respektere andres grenser og stå imot press. Og om hvor du kan få hjelp hvis noe blir for mye.",

  maal: [
    "forklare hva selvbilde og kroppsbilde er, og hva som kan påvirke dem",
    "forklare hva personlige grenser og samtykke er",
    "beskrive ulike former for press, blant annet gruppepress, sammenligning og kroppspress i sosiale medier",
    "foreslå hvordan man kan håndtere press og uønskede hendelser, og vite hvor man kan få hjelp"
  ],

  startsporsmal: "Skriv ned tre ting du liker ved deg selv – som ikke handler om utseende. Var det lett eller vanskelig? Hvorfor tror du det er slik?",

  avsnitt: [
    // =========================================================
    // DEL 1: HVEM ER JEG?
    // =========================================================
    {
      del: "Hvem er jeg?",
      tittel: "Selvbilde – hvordan du ser deg selv",
      lett: [
        "**Selvbildet** ditt er hvordan du ser på deg selv.",
        "Det handler om mye mer enn utseende: hva du er god til, hva du liker, hvem du er sammen med, og hva du mener er viktig.",
        "Selvbildet blir formet av **andre** – familie, venner og lærere – og av det du selv **opplever**.",
        "Selvbildet kan **endre seg**. Du kan jobbe for å få et bedre bilde av deg selv."
      ],
      tekst: [
        "[[Selvbilde]] er hvordan du ser på deg selv. Hvis noen sier «fortell om deg selv», er det selvbildet ditt som svarer. Det handler om mye mer enn hvordan du ser ut. Det handler om hva du er god til («jeg er flink til å tegne»), hvordan du er («jeg er en god venn»), hvem du hører sammen med («jeg spiller håndball»), og hva du mener er viktig («jeg bryr meg om dyr»).",
        "Vi får ikke selvbildet ferdig når vi blir født. Det blir formet gjennom hele oppveksten – av hvordan familie, venner og lærere møter oss, av det vi får til og ikke får til, og av hvordan vi sammenligner oss med andre. Derfor kan selvbildet også endre seg. Det du sier til deg selv inni hodet, betyr mye. Mange er mye strengere mot seg selv enn de noen gang ville vært mot en venn.",
        "Det er vanlig å skille mellom [[selvtillit]] og [[selvfølelse]]. Selvtillit handler om hva du tror du **får til** – for eksempel å holde en presentasjon eller score et mål. Selvfølelse handler om hvordan du har det med **den du er**, uansett hva du presterer. God selvfølelse er å kjenne at du er god nok, også de dagene ting går dårlig."
      ],
      utfordring: [
        "Forskning viser at mennesker med lav selvtillit ofte unngår nye utfordringer, for å slippe å gjøre feil eller dumme seg ut. Det kan gjøre at de går glipp av opplevelser som kunne gitt mer selvtillit. Hvordan kan man komme ut av en slik ond sirkel?",
        "Et godt selvbilde betyr ikke at man synes alt ved seg selv er perfekt. Det betyr heller at man ser seg selv realistisk og vennlig: med sterke sider, svake sider og ting man vil jobbe med. Diskuter forskjellen på et godt selvbilde og å være selvopptatt."
      ],
      stoppOgTenk: "Ville du snakket til en venn på samme måte som du noen ganger snakker til deg selv?"
    },
    {
      del: "Hvem er jeg?",
      tittel: "Alle er ulike – og det er bra",
      lett: [
        "Mennesker er **forskjellige**. Vi har ulike kropper, interesser, styrker og måter å være på.",
        "I ungdomsårene vokser og forandrer kroppen seg. Det skjer i **ulikt tempo** for ulike personer. Det er helt normalt.",
        "Det finnes **ingen fasit** på hvordan en kropp skal se ut.",
        "Kroppen din er ikke bare noe å se på. Den er noe du **bruker** – til å gå, spille, danse, klemme og le."
      ],
      tekst: [
        "Mennesker er forskjellige på nesten alle måter: i høyde, kroppsform, hudfarge, hår og stemme – og i interesser, humor, talenter og hva som gjør oss glade. Noen er stille og liker å lese, andre er høylytte og elsker å stå på scenen. Et klassefellesskap blir rikere av at folk er ulike.",
        "I ungdomsårene skjer det store forandringer i kroppen i puberteten. Noen begynner tidlig, andre sent, og alle forandrer seg i sitt eget tempo. Det kan gjøre at man føler seg «feil» sammenlignet med andre i klassen. Men det finnes ingen fasit. Kroppene våre er laget for å være ulike.",
        "Noen snakker om å ha et **nøytralt** eller **vennlig** forhold til kroppen: at man ikke trenger å elske alt ved utseendet sitt, men kan sette pris på hva kroppen gjør for en – at den bærer deg til skolen, lar deg kjenne smaken av favorittmaten din, klemme noen du er glad i og le til du får vondt i magen."
      ],
      utfordring: [
        "Hva som regnes som en «fin» kropp, har endret seg mye gjennom historien og er ulikt i forskjellige kulturer. Finn eksempler på skjønnhetsidealer fra andre tider eller land. Hva forteller det om hvor faste idealene egentlig er?",
        "Diskuter: Hvorfor tror du det er så vanlig å legge merke til det man ikke liker ved seg selv, og ikke det man liker?"
      ],
      stoppOgTenk: "Hva er noe kroppen din lar deg gjøre som du er glad for?"
    },
    {
      del: "Hvem er jeg?",
      tittel: "Følelser er signaler",
      lett: [
        "Alle har **følelser**: glede, sinne, frykt, tristhet, skam, misunnelse og mange flere.",
        "Følelser er **signaler**. De forteller deg noe om hva som skjer, og hva du trenger.",
        "Sinne kan for eksempel være et tegn på at noen har gått over en **grense**.",
        "Det er ingen «feil» følelser. Men du kan lære å **velge** hva du gjør med dem."
      ],
      tekst: [
        "[[Følelser|følelse]] er reaksjoner i både kroppen og hodet. Vi kjenner dem som hjertebank, sommerfugler i magen, klump i halsen eller varme i ansiktet. Alle mennesker har følelser som glede, interesse, frykt, sinne, tristhet, skam, sjalusi og misunnelse.",
        "Følelser er signaler. De hjelper oss å forstå hva som skjer, og hva vi trenger. Frykt sier at noe kan være farlig. Tristhet sier at vi har mistet noe som betyr noe. Sinne kommer ofte når vi føler oss truet, urettferdig behandlet eller overkjørt – og kan gi oss mot til å si fra og sette en grense.",
        "Det finnes ingen «feil» følelser, men vi kan lære å velge hva vi gjør med dem. Det kalles å **regulere** følelsene. Noen enkle triks: Ta en pause før du svarer. Pust rolig noen ganger. Sett ord på det du kjenner: «Jeg ble skikkelig lei meg nå.» Og snakk med noen du stoler på. Følelser blir ofte mindre når de blir delt."
      ],
      utfordring: [
        "Følelser kan være sterke eller svake, korte eller lange. Psykologer skiller mellom en **følelse**, som kommer av noe bestemt og går over, og et **humør**, som varer lenger. Tenk på en dag nylig: Hvilke følelser hadde du, og hva utløste dem?",
        "Mange har lært at noen følelser – som sinne for jenter eller tristhet for gutter – er mindre «lov» å vise. Diskuter hvor slike forventninger kommer fra, og hva de kan gjøre med oss."
      ],
      stoppOgTenk: "Hva gjør du selv når du kjenner en sterk følelse? Hva hjelper deg?"
    },

    // =========================================================
    // DEL 2: GRENSER OG SAMTYKKE
    // =========================================================
    {
      del: "Grenser og samtykke",
      tittel: "Hva er en grense?",
      lett: [
        "En **personlig grense** er en grense for hva du synes er greit – for kroppen din, tingene dine og hva som deles om deg.",
        "Alle har **ulike** grenser. Noen liker å klemme alle, andre vil helst ikke. Begge deler er greit.",
        "Ofte merker du grensen som en **følelse**, for eksempel uro eller vondt i magen.",
        "Du har lov til å **ombestemme** deg."
      ],
      tekst: [
        "En [[personlig grense]] er en grense for hva du synes er greit – for kroppen din, for tingene dine, for hva andre sier til deg, og for hva som deles om deg. Grensene er ulike fra person til person. Noen liker å klemme alle, andre vil helst ikke. Begge deler er helt i orden.",
        "Ofte merker du en grense som en følelse: Du blir urolig, får vondt i magen eller vil helst gå. Det er lurt å ta slike følelser på alvor. Grensene dine kan også endre seg. Det som var greit i går, trenger ikke være greit i dag – og du har lov til å ombestemme deg.",
        "Å respektere andres grenser er like viktig som å passe på sine egne. Det kan være så enkelt som å banke på før du går inn, spørre før du låner noe, eller slutte å tulle når noen sier stopp – også om de sier det med et smil."
      ],
      utfordring: [
        "Det kan være vanskelig å si fra om en grense, særlig til noen man liker eller ser opp til. Øv på å si fra på en tydelig, men vennlig måte. Lag tre setninger du kunne brukt, for eksempel: «Jeg liker ikke det, kan du slutte?»",
        "Hvorfor tror du noen synes det er vanskelig å ta et nei? Hva kan man gjøre hvis man selv blir skuffet over at noen sier nei?"
      ]
    },
    {
      del: "Grenser og samtykke",
      tittel: "Samtykke – et frivillig ja",
      lett: [
        "**Samtykke** er et **frivillig ja**.",
        "Et ja etter **mas** eller **trusler** er ikke et ekte ja. **Stillhet** er heller ikke et ja.",
        "Du kan alltid **ombestemme** deg.",
        "Spør før du legger ut bilder av andre eller tar på noen: «Er dette greit for deg?»",
        "Ingen skal **presse** deg til å sende bilder eller gjøre noe med kroppen din som du ikke vil."
      ],
      tekst: [
        "[[Samtykke]] betyr at noen sier ja – frivillig, og fordi de selv vil. Et ja som kommer etter mas, trusler eller fordi noen er redde, er ikke et ekte ja. Stillhet er heller ikke et ja. Et samtykke kan også trekkes tilbake når som helst.",
        "Samtykke gjelder i mange situasjoner: før du låner noe, før du legger ut et bilde av en venn, og når det gjelder kropp og berøring. Den som vil gjøre noe, har ansvaret for å sjekke at den andre virkelig vil. Når du er usikker, kan du spørre: «Er dette greit for deg?»",
        "Noen opplever [[sexpress]]: press om å sende nakenbilder, om berøring eller om å gjøre noe seksuelt de ikke vil. Det kan komme fra én person eller fra et miljø der det «alle» snakker om, virker normalt. Ingen har rett til å presse deg, og du skylder ingen noe. Press er særlig vanskelig å si nei til når den som presser, har mer makt – for eksempel er eldre, mer populær eller noen du er avhengig av."
      ],
      utfordring: [
        "Seksuell trakassering – uønsket seksuell oppmerksomhet som er krenkende, skremmende eller plagsom – er forbudt etter norsk lov. Det gjelder også kommentarer, «spøker» og meldinger. Diskuter: Hvor går grensen mellom en spøk og trakassering? Hvem bestemmer det?",
        "Hvorfor tror du det er ekstra vanskelig å si nei til noen som er eldre eller har mer makt enn deg? Hva kan venner gjøre for å hjelpe hverandre i slike situasjoner?"
      ],
      stoppOgTenk: "Hvorfor er ikke stillhet det samme som et ja?"
    },

    // =========================================================
    // DEL 3: PRESS FRA MANGE KANTER
    // =========================================================
    {
      del: "Press fra mange kanter",
      tittel: "Gruppepress og å stå imot",
      lett: [
        "Alle vil **høre til**. Derfor tilpasser vi oss gruppa vi er i.",
        "**Gruppepress** er når du føler at du **må** gjøre som de andre for å høre til.",
        "Det kan få folk til å gjøre ting de angrer på.",
        "Ofte tror alle at «alle andre» vil – mens ingen egentlig vil.",
        "Tips: Bestem deg på forhånd. Ha en setning klar. Finn én som tenker som deg. Ekte venner respekterer et nei."
      ],
      tekst: [
        "Alle mennesker vil høre til et sted. I en vennegjeng utvikler det seg uskrevne regler for hvordan man skal være: hva man har på seg, hva man liker, hvordan man snakker. Det skaper samhold. Men når kravene om å være lik blir for sterke, blir det [[gruppepress]]. Det kan være åpent – noen sier «kom igjen, ikke vær så kjedelig» – eller skjult, ved at du bare vet hva som forventes.",
        "Gruppepress kan handle om nesten alt: klær, musikk, rus, kropp, hva man deler på nett eller hvem man er med. Det kan få folk til å gjøre ting de ellers ikke ville gjort, som å hetse noen, prøve rusmidler eller dele noe de angrer på. Et interessant poeng er at gruppepress ofte bygger på en misforståelse: Alle tror at alle andre vil, mens mange i gruppa egentlig tenker det samme som deg.",
        "Det er ikke alltid lett å stå imot. Noen tips: Bestem deg på forhånd for hva du ikke vil gjøre. Ha en setning klar, som «nei, det gidder jeg ikke». Finn én annen i gruppa som tenker som deg – det er mye lettere å si nei når man er to. Og husk at ekte venner respekterer et nei. Press kan også være positivt, for eksempel når venner får deg med på trening, oppmuntrer deg til å gjøre lekser eller sier fra når noen blir mobbet."
      ],
      utfordring: [
        "Psykologen Solomon Asch gjorde på 1950-tallet et kjent forsøk. Deltakerne skulle si hvilken av tre streker som var like lang som en fjerde. Svaret var opplagt, men når alle de andre i rommet – som var med på forsøket – svarte feil, svarte mange av deltakerne også feil. Men når bare én annen svarte riktig, ble det mye lettere å stå imot. Hva lærer dette oss om gruppepress?",
        "Hvorfor tror du gruppepress ofte er sterkest i grupper der folk ikke kjenner hverandre så godt?"
      ],
      stoppOgTenk: "Når har du opplevd positivt press – at andre fikk deg med på noe bra?"
    },
    {
      del: "Press fra mange kanter",
      tittel: "Sammenligning og sosiale medier",
      lett: [
        "Alle mennesker **sammenligner** seg med andre. Det er helt naturlig.",
        "Men i sosiale medier ser vi bare det **beste** fra andres liv.",
        "Da kan det virke som alle andre har det bedre, ser bedre ut og gjør morsommere ting.",
        "Du sammenligner din **hverdag** med andres **høydepunkter**.",
        "Det kan hjelpe å **rydde** i hvem du følger, og ta **pauser** fra mobilen."
      ],
      tekst: [
        "Psykologen Leon Festinger kom på 1950-tallet med teorien om [[sosial sammenligning]]. Den sier at vi mennesker har et behov for å vite hvor vi står, og at vi finner ut av det ved å sammenligne oss med andre. Er jeg flink i matte? Morsom? Pen? Svaret får vi ofte ved å se på folk rundt oss.",
        "Før sammenlignet man seg mest med dem man kjente. I dag kan du sammenligne deg med millioner av mennesker hver eneste dag – i sosiale medier. Problemet er at det vi ser der, er nøye utvalgt. Folk legger ut de beste bildene, de fineste øyeblikkene og de største prestasjonene. Du sammenligner din vanlige hverdag med andres høydepunkter.",
        "Det hjelper å være bevisst på hvordan du bruker sosiale medier. Legg merke til hvordan du føler deg etter å ha scrollet. Rydd i hvem du følger, og følg kontoer som gjør deg glad, nysgjerrig eller inspirert. Ta pauser. Og husk at det du ser, ikke er hele sannheten om noens liv."
      ],
      utfordring: [
        "Forskere skiller mellom å sammenligne seg **oppover** – med dem som virker bedre – og **nedover** – med dem som virker dårligere. Oppover-sammenligning kan inspirere, men også gjøre oss misfornøyde. Når tror du sammenligning er nyttig, og når blir det skadelig?",
        "Sosiale medier er bygd for å holde på oppmerksomheten vår. [[Algoritmer|algoritme]] velger ut innhold som får oss til å bli værende, og viser oss mer av det vi har sett på før. Forskere er uenige om hvor stor effekt sosiale medier har på psykisk helse hos unge. Noen undersøkelser finner en sammenheng mellom mye skjermtid og dårligere selvbilde, mens andre mener at det kommer mer an på hva man gjør enn hvor mye."
      ],
      stoppOgTenk: "Hvordan føler du deg etter å ha vært en stund i sosiale medier? Hvorfor tror du det er slik?"
    },
    {
      del: "Press fra mange kanter",
      tittel: "Kroppspress og retusjerte bilder",
      lett: [
        "**Kroppsbildet** ditt er hva du tenker og føler om din egen kropp.",
        "Mange bilder i sosiale medier og reklame er **redigert**. Kroppene ser perfekte ut, men det er ikke ekte.",
        "Når vi sammenligner oss med slike bilder, kan vi bli misfornøyde. Det kalles **kroppspress**.",
        "Fra **2022** må retusjert reklame i Norge **merkes**.",
        "Kroppspress kommer **utenfra**. Det er ikke kroppen din som er feil."
      ],
      tekst: [
        "[[Kroppsbilde]] er tankene og følelsene du har om din egen kropp. Kroppsbildet blir påvirket av hvilke idealer som gjelder i samfunnet rundt oss – i reklame, film, musikk og sosiale medier – og av hva venner og familie sier. [[Kroppspress]] er presset fra omgivelsene om at kroppen skal se ut på en bestemt måte. I Norge handler det ofte om å være slank eller muskuløs. Mange unge sier at de kjenner på et slikt press.",
        "Mange av bildene vi ser, er redigert: Huden er glattet ut, midjen gjort smalere eller musklene gjort større. Noen bilder er laget med filtre eller kunstig intelligens. Når vi sammenligner oss med slike bilder, sammenligner vi oss med noe som ikke finnes. Siden 2022 har det vært lovpålagt i Norge å merke reklame der en kropp er retusjert. Merket skal minne oss på at bildet ikke viser virkeligheten.",
        "Det viktigste å huske er at kroppspress kommer utenfra. Det er ikke kroppen din som er feil – det er idealet som er urealistisk. Det kan hjelpe å legge merke til kommentarer om utseende, både de du får og de du gir. Prøv å gi komplimenter for andre ting enn utseende: at noen er morsomme, modige, snille eller flinke til noe."
      ],
      utfordring: [
        "Lovkravet om å merke retusjert reklame er et eksempel på at staten prøver å regulere et problem som oppstår på private plattformer. Kritikere har spurt om merket virker, eller om det bare minner oss på idealet. Hva mener du? Hvem har ansvaret for kroppspress: den enkelte, sosiale medier, reklamebransjen eller staten?",
        "Kroppspress rammer både jenter og gutter, men ofte på ulike måter. Diskuter hvilke idealer jenter og gutter møter i dag, og hvor de kommer fra."
      ],
      stoppOgTenk: "Hvilket kompliment som ikke handler om utseende, ville du blitt glad for å få?"
    },
    {
      del: "Press fra mange kanter",
      tittel: "Når tankene om kroppen tar for mye plass",
      lett: [
        "For noen blir tankene om kropp, mat eller utseende så **mange** at de tar over hverdagen.",
        "Da er det viktig å **snakke med noen**. Det er ikke noe å skamme seg over.",
        "Det finnes **hjelp**, og det går an å bli **frisk**.",
        "Hvis du er bekymret for en **venn**, kan du si det til en voksen du stoler på."
      ],
      tekst: [
        "For de fleste kommer og går tankene om kroppen. Men for noen kan kroppspress og misnøye med kroppen vokse seg så store at de tar mye plass i hodet og går ut over hverdagen: skolen, vennene, fritiden og humøret. Noen utvikler en **spiseforstyrrelse** eller blir svært opptatt av en «feil» ved utseendet som andre knapt ser. Dette er sykdommer som rammer både jenter og gutter, og de kan behandles.",
        "Hvis du merker at tanker om mat, kropp eller utseende styrer mye av livet ditt, er det viktig å snakke med noen. Helsesykepleieren på skolen er et godt sted å begynne, og du kan også snakke med fastlegen. Det er ikke noe å skamme seg over å be om hjelp, og jo tidligere man får hjelp, jo bedre.",
        "Hvis du er bekymret for en venn, kan det være vanskelig å vite hva man skal gjøre. Du trenger ikke løse det selv. Du kan si til vennen at du bryr deg, og at du har lagt merke til at hen ikke virker å ha det bra. Og du kan snakke med en voksen du stoler på. Det er ikke å «sladre» – det er å være en god venn."
      ],
      utfordring: [
        "Hvorfor tror du mange synes det er vanskelig å snakke om at de ikke har det bra? Hva kan en skole gjøre for at det skal bli lettere?",
        "Organisasjonen ROS – Rådgivning om spiseforstyrrelser – gir gratis råd og støtte til både dem som sliter og dem som er bekymret for andre. Finn ut hva slags hjelp de tilbyr."
      ],
      stoppOgTenk: "Hva kan du si til en venn du er bekymret for?"
    },

    // =========================================================
    // DEL 4: TRYGGHET OG HJELP
    // =========================================================
    {
      del: "Trygghet og hjelp",
      tittel: "Bilder, deling og nettet",
      lett: [
        "Et bilde du sender, kan bli **lagret** og **spredt**. Tenk deg om før du sender noe privat.",
        "Det er alltid **straffbart** å dele nakenbilder av noen under 18 år.",
        "Hvis noen har delt et bilde av deg, er det **ikke din skyld**.",
        "Ta **skjermbilde** og snakk med en voksen.",
        "Hvis noen på nett ber deg holde noe **hemmelig** eller ber om bilder, si nei og fortell det til en voksen."
      ],
      tekst: [
        "Et bilde du sender, kan bli lagret, tatt skjermbilde av og spredt – også om du sendte det til noen du stoler på. Derfor er det lurt å tenke seg om før man sender noe privat. Det er ulovlig å dele bilder som krenker andre, og det er alltid straffbart å dele nakenbilder av noen under 18 år – også om den som deler, selv er ung.",
        "Hvis noen har delt et bilde av deg, er det **ikke din skyld**. Skylden ligger hos den som spredte det. Du kan få hjelp til å få bildet fjernet, og det er lurt å ta skjermbilde som bevis og snakke med en voksen du stoler på.",
        "Vær også oppmerksom hvis noen du bare kjenner fra nettet, ber deg holde vennskapet hemmelig, sender gaver eller ber om bilder. Da er det smart å si nei, stoppe kontakten og fortelle det til en voksen. Og hvis du ser at et bilde av noen andre blir spredt: Ikke del det videre. Si fra til en voksen."
      ],
      utfordring: [
        "Mange som sprer bilder av andre, tenker ikke over hvilke konsekvenser det får. Lag en liten kampanje for 8. trinn om hvorfor man ikke skal dele bilder av andre uten samtykke.",
        "Hvorfor tror du det er så vanlig å legge skylden på den som er på bildet, og ikke på den som spredte det?"
      ],
      stoppOgTenk: "Hvorfor er det viktig å si tydelig at det ikke er offerets skyld når et bilde blir spredt?"
    },
    {
      del: "Trygghet og hjelp",
      tittel: "Når noe har skjedd – hvor får du hjelp?",
      lett: [
        "Alle elever har rett til et **trygt skolemiljø**. De voksne skal hjelpe deg.",
        "Snakk med en **lærer**, **helsesykepleieren** eller en annen voksen du stoler på.",
        "Du kan ringe **116 111** (Alarmtelefonen for barn og unge) eller chatte med **Kors på halsen**.",
        "På **ung.no** kan du spørre anonymt. **slettmeg.no** hjelper med å fjerne bilder.",
        "Er noen i fare, ring **112**."
      ],
      tekst: [
        "Alle elever har rett til et trygt og godt skolemiljø. Hvis du blir mobbet, presset eller utsatt for noe som ikke er greit – på skolen eller på nett – skal skolen hjelpe deg. Det er de voksne sitt ansvar, ikke ditt, å stoppe det.",
        "Du kan snakke med kontaktlæreren, helsesykepleieren eller en annen voksen du stoler på. Du kan også ringe **Alarmtelefonen for barn og unge** på **116 111** (gratis, døgnåpen), eller chatte med **Kors på halsen** fra Røde Kors. På **ung.no** kan du stille spørsmål anonymt, og **slettmeg.no** hjelper deg med å få fjernet bilder og innhold på nett. Er du bekymret for tanker om mat og kropp, hos deg selv eller en venn, kan du finne råd hos **ROS** på **nettros.no**. Er noen i fare, ring **112**.",
        "Å be om hjelp er ikke et tegn på at man er svak. Det er et tegn på at man tar seg selv – eller en venn – på alvor."
      ],
      utfordring: [
        "Lag en oversikt over hvem man kan kontakte på din skole og i din kommune når noe har skjedd. Hvem er helsesykepleier, og når er hen på skolen?",
        "Lag tre tiltak som kan gjøre skolen din til et sted der flere tør å si fra og be om hjelp."
      ]
    }
  ],

  tidslinje: [
    { dato: "1950-tallet", tekst: "Leon Festinger lanserer teorien om sosial sammenligning. Solomon Asch gjør sine forsøk om gruppepress." },
    { dato: "1989", tekst: "FNs barnekonvensjon: barn har rett til vern mot vold og overgrep." },
    { dato: "2003", tekst: "Barnekonvensjonen blir en del av norsk lov." },
    { dato: "2014", tekst: "Slettmeg.no starter som en tjeneste for å få fjernet innhold på nett." },
    { dato: "2017", tekst: "Opplæringsloven får strengere regler om at skolen må handle når en elev ikke har det trygt og godt." },
    { dato: "2022", tekst: "Reklame med retusjerte kropper må merkes i Norge." }
  ],

  personer: [
    { navn: "Leon Festinger", levde: "1919–1989", rolle: "Amerikansk sosialpsykolog", tekst: "Han lanserte teorien om sosial sammenligning i 1954: at vi finner ut hvor vi står ved å sammenligne oss med andre." },
    { navn: "Solomon Asch", levde: "1907–1996", rolle: "Amerikansk sosialpsykolog", tekst: "Han er kjent for forsøk på 1950-tallet som viste hvor lett vi lar oss påvirke av gruppa – og hvor mye det hjelper å ha én som er enig med oss." }
  ],

  ord: {
    "Selvbilde": "Hvordan du ser på deg selv – hva du er god til, hvordan du er, og hva du mener er viktig.",
    "selvtillit": "Hva du tror du får til, for eksempel på skolen eller i idrett.",
    "selvfølelse": "Hvordan du har det med den du er, uansett hva du presterer.",
    "følelse": "En reaksjon i kroppen og hodet, som glede, sinne, frykt eller tristhet. Følelser er signaler.",
    "personlig grense": "En grense for hva du synes er greit – for kroppen din, tingene dine og hva som deles om deg.",
    "Samtykke": "Et frivillig ja, som kan trekkes tilbake når som helst.",
    "sexpress": "Press om å sende nakenbilder, om berøring eller om å gjøre noe seksuelt man ikke vil.",
    "gruppepress": "Når man føler at man må gjøre som de andre for å høre til.",
    "sosial sammenligning": "Når vi sammenligner oss med andre for å finne ut hvor vi selv står.",
    "algoritme": "En oppskrift som datamaskiner følger. I sosiale medier bestemmer algoritmer hva du får se.",
    "Kroppsbilde": "Tankene og følelsene du har om din egen kropp.",
    "kroppspress": "Press fra omgivelsene om at kroppen skal se ut på en bestemt måte – ofte forsterket av reklame og sosiale medier."
  },

  sammendrag: [
    "Selvbildet er hvordan du ser på deg selv. Det handler om mye mer enn utseende, og det kan endre seg.",
    "Selvtillit handler om hva du får til. Selvfølelse handler om hvordan du har det med den du er.",
    "Alle er ulike, og kroppen forandrer seg i ulikt tempo. Det finnes ingen fasit på hvordan en kropp skal se ut.",
    "Følelser er signaler. Vi kan lære å velge hva vi gjør med dem.",
    "En personlig grense er en grense for hva du synes er greit. Grenser er ulike og kan endre seg.",
    "Samtykke er et frivillig ja. Stillhet eller et ja etter mas er ikke samtykke. Ingen har rett til å presse deg.",
    "Gruppepress kan få oss til å gjøre ting vi angrer på. Det er lettere å si nei når man er flere.",
    "I sosiale medier sammenligner vi vår hverdag med andres høydepunkter. Mange bilder er redigert.",
    "Kroppspress kommer utenfra. Det er ikke kroppen din som er feil.",
    "Hvis tankene om kropp og mat tar for mye plass, er det viktig å snakke med noen. Det finnes hjelp.",
    "Det er alltid straffbart å dele nakenbilder av noen under 18 år. Den som blir spredt, har ikke skylden.",
    "Du kan få hjelp hos voksne på skolen, på 116 111, hos Kors på halsen, ung.no, slettmeg.no og ROS."
  ],

  oppgaver: {
    1: {
      finn: [
        "Hva er et selvbilde?",
        "Hva er forskjellen på selvtillit og selvfølelse?",
        "Hva betyr samtykke?",
        "Nevn to steder du kan få hjelp hvis noe har skjedd."
      ],
      forsta: [
        "Forklar med egne ord hva gruppepress er.",
        "Forklar hvorfor bilder i sosiale medier ikke alltid viser virkeligheten.",
        "Hvorfor er det lurt å tenke seg om før man sender et privat bilde?"
      ],
      diskuter: [
        { tekst: "Hva gjør en god venn hvis du sier nei til noe?", partner: true },
        { tekst: "Gi hverandre et kompliment som ikke handler om utseende.", partner: true }
      ]
    },
    2: {
      finn: [
        "Finn tre tips til hvordan man kan stå imot gruppepress.",
        "Finn tre ting som kan påvirke selvbildet til en ungdom.",
        "Finn ut hva loven sier om retusjert reklame."
      ],
      forsta: [
        "Forklar hvorfor et ja etter mas ikke er et ekte samtykke.",
        "Forklar hva sosial sammenligning er, og hvorfor sosiale medier kan gjøre den sterkere.",
        "Forklar hvordan følelser kan hjelpe oss å kjenne grensene våre."
      ],
      diskuter: [
        { tekst: "Er det greit å legge ut et bilde av en venn uten å spørre, hvis bildet er fint? Diskuter.", partner: true },
        { tekst: "Kan gruppepress også være positivt? Finn eksempler.", partner: true }
      ]
    },
    3: {
      finn: [
        "Lag en liten guide for elever på 8. trinn: Hva gjør du hvis et bilde av deg blir spredt? Ta med minst fire konkrete råd.",
        "Lag en plakat eller en kort kampanje med budskapet «Alle er ulike». Bruk fakta fra temaet."
      ],
      forsta: [
        "Hvorfor tror du det er vanskeligere å si nei i en gruppe enn alene? Bruk Asch-forsøket som eksempel.",
        "Forklar sammenhengen mellom sosial sammenligning, kroppspress og selvbilde."
      ],
      diskuter: [
        "Drøft hvem som har ansvaret for kroppspress: den enkelte, sosiale medier, reklamebransjen eller staten?",
        "Lag forslag til tre tiltak som kan gjøre skolen din tryggere – både i friminuttet og på nett. Begrunn forslagene."
      ]
    }
  },

  kobletTil: ["sf8-identitet-sosialisering", "sf8-hva-er-et-samfunn", "sf9-digital-dommekraft", "sf9-medier-pavirkning"],

  kilder: [
    { tittel: "Store norske leksikon: selvbilde", url: "https://snl.no/selvbilde" },
    { tittel: "Store norske leksikon: kroppsbilde", url: "https://snl.no/kroppsbilde" },
    { tittel: "Store norske leksikon: sosial sammenligning", url: "https://snl.no/sosial_sammenligning" },
    { tittel: "ung.no – spør anonymt", url: "https://www.ung.no/" },
    { tittel: "Kors på halsen (Røde Kors)", url: "https://korspahalsen.rodekors.no/" },
    { tittel: "Alarmtelefonen for barn og unge – 116 111", url: "https://www.116111.no/" },
    { tittel: "Slettmeg.no", url: "https://slettmeg.no/" },
    { tittel: "ROS – Rådgivning om spiseforstyrrelser", url: "https://www.nettros.no/" }
  ],

  kontroller: [
    "Merking av retusjert reklame: endring i markedsføringsloven, i kraft 1.7.2022.",
    "Alarmtelefonen for barn og unge 116 111 – gratis og døgnåpen.",
    "Kors på halsen: chat/telefon for barn og unge – sjekk åpningstider.",
    "ROS: nettros.no, gratis råd og støtte (telefon, chat og e-post) – sjekk åpningstider.",
    "Slettmeg.no startet 2014 – sjekk årstall.",
    "Barnekonvensjonen 1989, inkorporert i norsk lov (menneskerettsloven) 2003. Aktivitetsplikten for skolemiljø: opplæringsloven kap. 9 A fra 1.8.2017.",
    "Festinger: sosial sammenligning 1954. Asch: konformitetsforsøkene 1951–1956.",
    "Seksuell trakassering er forbudt etter likestillings- og diskrimineringsloven (§ 13). Deling av seksualiserte bilder av personer under 18 år er straffbart (straffeloven § 311).",
    "Spiseforstyrrelser og dysmorfofobi er bevisst omtalt kort og uten detaljer. Ingen tall eller råd om mat, vekt eller trening.",
    "Sjekk at kildelenkene fungerer, og at id-ene i kobletTil finnes."
  ]
};
