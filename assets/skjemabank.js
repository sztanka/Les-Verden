/* =========================================================
   Les verden – Skjemabanken (skjemabank.html)
   Tankeskjemaer (grafiske organisatorer) til utskrift eller tavla:
   VØL, Venn-diagram, T-skjema, Frayer-modell, tankekart, årsak og
   virkning, tidslinje, hv-spørsmål, sammenligning, argumentasjon og
   fortellingskart. På norsk eller engelsk.
   Velg et tema for å fylle ut overskrift, begreper (Frayer) og
   tidslinje (årstall eller hendelser gitt).
   skjemabank.html?skjema=venn&tema=<id>&sprak=en
   Ingenting lagres i nettleseren.
   ========================================================= */
(function () {
  const LV = window.LV;
  const $ = id => document.getElementById(id);
  const esc = s => LV.esc(String(s == null ? "" : s));
  const ren = s => String(typeof s === "string" ? s : (s && s.tekst) || "").replace(/\*\*/g, "").replace(/\[\[([^\]|]+)(?:\|[^\]]+)?\]\]/g, "$1").replace(/\s+/g, " ").trim();
  const linjer = t => String(t || "").split("\n").map(s => s.trim()).filter(Boolean);

  const L = {
    nb: { navn: "Navn", klasse: "Klasse", dato: "Dato", begge: "Begge", alle: "Alle tre",
      v: ["V", "Dette vet jeg", "Hva vet du fra før?"], o: ["Ø", "Dette ønsker jeg å vite", "Hva lurer du på?"], l: ["L", "Dette har jeg lært", "Hva vet du nå?"],
      def: "Definisjon (med egne ord)", kjenn: "Kjennetegn", eks: "Eksempler", ikke: "Ikke-eksempler", begrep: "Begrep",
      arsaker: "Årsaker", hendelse: "Hendelse", virkninger: "Virkninger", arsak: "Årsak", virkning: "Virkning", hva: "Hva skjedde?",
      hv: [["Hvem?", "Hvem var med? Hvem ble berørt?"], ["Hva?", "Hva skjedde?"], ["Hvor?", "Hvor skjedde det?"], ["Når?", "Når skjedde det?"], ["Hvorfor?", "Hvorfor skjedde det?"], ["Hvordan?", "Hvordan skjedde det? Hva ble følgene?"]],
      kjennetegn: "Kjennetegn",
      arg: [["Påstand", "Hva mener du? Skriv det i én setning."], ["Argument 1", "Begrunnelse og eksempel eller kilde"], ["Argument 2", "Begrunnelse og eksempel eller kilde"], ["Argument 3", "Begrunnelse og eksempel eller kilde"], ["Motargument", "Hva vil noen som er uenige, si?"], ["Svar på motargumentet", "Hvorfor holder du likevel fast på påstanden?"], ["Konklusjon", "Oppsummer og svar på oppgaven."]],
      fort: { setting: ["Hvor og når?", "Sted og tid"], personer: ["Personer", "Hvem er med? Hvordan er de?"], problem: ["Problem", "Hva er problemet eller konflikten?"], beg: ["Begynnelse", ""], midt: ["Midt", ""], slutt: ["Slutt", ""], losning: ["Løsning", "Hvordan løses problemet?"], budskap: ["Budskap", "Hva vil teksten si oss?"] },
      tid: "Årstall", tidHend: "Hendelse" },
    en: { navn: "Name", klasse: "Class", dato: "Date", begge: "Both", alle: "All three",
      v: ["K", "What I Know", "What do you already know?"], o: ["W", "What I Want to know", "What do you wonder about?"], l: ["L", "What I Learned", "What do you know now?"],
      def: "Definition (in your own words)", kjenn: "Characteristics", eks: "Examples", ikke: "Non-examples", begrep: "Term",
      arsaker: "Causes", hendelse: "Event", virkninger: "Effects", arsak: "Cause", virkning: "Effect", hva: "What happened?",
      hv: [["Who?", "Who was involved? Who was affected?"], ["What?", "What happened?"], ["Where?", "Where did it happen?"], ["When?", "When did it happen?"], ["Why?", "Why did it happen?"], ["How?", "How did it happen? What were the results?"]],
      kjennetegn: "Features",
      arg: [["Claim", "What do you think? Write it in one sentence."], ["Reason 1", "Explanation and example or source"], ["Reason 2", "Explanation and example or source"], ["Reason 3", "Explanation and example or source"], ["Counterargument", "What would someone who disagrees say?"], ["Rebuttal", "Why do you still hold your claim?"], ["Conclusion", "Sum up and answer the task."]],
      fort: { setting: ["Setting", "Where and when?"], personer: ["Characters", "Who are they? What are they like?"], problem: ["Problem", "What is the problem or conflict?"], beg: ["Beginning", ""], midt: ["Middle", ""], slutt: ["End", ""], losning: ["Solution", "How is the problem solved?"], budskap: ["Theme / message", "What is the story telling us?"] },
      tid: "Year", tidHend: "Event" }
  };

  // ---------- Skjemaene ----------
  const S = {
    vol: { ikon: "🧠", navn: { nb: "VØL-skjema", en: "KWL chart" }, stående: true, om: "Vet – Ønsker å vite – Lært. Aktiverer forkunnskaper før lesing og oppsummerer etterpå.",
      instr: { nb: "Fyll ut V og Ø før du leser. Fyll ut L etter at du har lest.", en: "Fill in K and W before you read. Fill in L after reading." } },
    venn: { ikon: "⭕", navn: { nb: "Venn-diagram", en: "Venn diagram" }, om: "Sammenlign to eller tre ting: likheter i midten, forskjeller ute.",
      instr: { nb: "Skriv det som er likt der sirklene overlapper, og det som er forskjellig i hver sin sirkel.", en: "Write what they have in common where the circles overlap, and the differences in each circle." } },
    tskjema: { ikon: "⚖️", navn: { nb: "T-skjema", en: "T-chart" }, stående: true, om: "To kolonner: for og mot, fordeler og ulemper, fakta og mening, før og etter.",
      instr: { nb: "Skriv minst tre punkter på hver side.", en: "Write at least three points on each side." } },
    frayer: { ikon: "🔲", navn: { nb: "Frayer-modell", en: "Frayer model" }, stående: true, om: "Forstå et begrep: definisjon, kjennetegn, eksempler og ikke-eksempler. Velg begreper fra temaet.",
      instr: { nb: "Forklar begrepet med egne ord, og finn eksempler og ikke-eksempler.", en: "Explain the term in your own words, and find examples and non-examples." } },
    tankekart: { ikon: "🕸️", navn: { nb: "Tankekart", en: "Mind map" }, om: "Hovedtema i midten og stikkord på grenene. Du kan skrive grenene selv eller la dem stå tomme.",
      instr: { nb: "Skriv stikkord på grenene, og tegn nye små grener med detaljer.", en: "Write key words on the branches, and draw new small branches with details." } },
    arsak: { ikon: "➡️", navn: { nb: "Årsak og virkning", en: "Cause and effect" }, om: "Hva førte til en hendelse, og hva førte hendelsen til?",
      instr: { nb: "Hva førte til hendelsen, og hva førte den til? Skriv én årsak eller virkning i hver boks.", en: "What led to the event, and what did it lead to? Write one cause or effect in each box." } },
    tidslinje: { ikon: "📅", navn: { nb: "Tidslinje", en: "Timeline" }, om: "Tom tidslinje, eller fra temaet med årstallene eller hendelsene gitt.",
      instr: { nb: "Skriv årstall og hendelser i riktig rekkefølge.", en: "Write the years and events in the right order." } },
    hv: { ikon: "❓", navn: { nb: "Hv-spørsmål", en: "5 Ws and How" }, stående: true, om: "Hvem, hva, hvor, når, hvorfor og hvordan – oppsummer en hendelse eller en nyhet.",
      instr: { nb: "Svar kort med stikkord.", en: "Answer briefly with key words." } },
    sammenlign: { ikon: "📊", navn: { nb: "Sammenligningsskjema", en: "Comparison chart" }, om: "Sammenlign to–tre ting punkt for punkt (for eksempel land, ideologier eller personer).",
      instr: { nb: "Sammenlign punkt for punkt.", en: "Compare point by point." } },
    argument: { ikon: "🗣️", navn: { nb: "Argumentasjonsskjema", en: "Argument planner" }, stående: true, om: "Planlegg en argumenterende tekst eller et innlegg: påstand, argumenter, motargument og konklusjon.",
      instr: { nb: "Planlegg teksten før du skriver.", en: "Plan your text before you write." } },
    fortelling: { ikon: "📖", navn: { nb: "Fortellingskart", en: "Story map" }, stående: true, om: "Sted og tid, personer, problem, handling og budskap i en fortelling, novelle eller film.",
      instr: { nb: "Fyll ut mens du leser eller etter at du har lest.", en: "Fill in while you read or after reading." } }
  };
  const REKKE = Object.keys(S);
  const TPAR = { nb: [["For", "Mot"], ["Fordeler", "Ulemper"], ["Fakta", "Mening"], ["Før", "Etter"], ["Likheter", "Forskjeller"]], en: [["For", "Against"], ["Advantages", "Disadvantages"], ["Fact", "Opinion"], ["Before", "After"], ["Similarities", "Differences"]] };

  let tema = null, valgt = "vol";

  // ---------- Side ----------
  function side() {
    document.title = "Skjemabanken – " + (LV.config ? LV.config.navn : "Les verden");
    const temaer = (LV.temaer || []).slice().sort((a, b) => a.fag.localeCompare(b.fag) || a.trinn - b.trinn || a.tittel.localeCompare(b.tittel, "nb"));
    const p = LV.param("skjema"); if (p && S[p]) valgt = p;
    $("innhold").innerHTML = '<nav class="brodsmuler" aria-label="Brødsmuler"><a href="index.html">Forside</a> › <a href="laerer.html">For lærere</a> › Skjemabanken</nav>' +
      '<header class="sidehode"><p class="overlinje">For lærere · lag opplegg</p><h1>🗂️ Skjemabanken</h1><p class="ingress">Tankeskjemaer som hjelper elevene å sortere, sammenligne og se sammenhenger. Velg et skjema, så kan du skrive det ut eller vise det på tavla. Velger du et tema, fylles overskriften ut – og i Frayer-modellen og tidslinja hentes begreper og hendelser fra temaet.</p></header>' +
      '<div class="sb-galleri" role="radiogroup" aria-label="Velg skjema">' + REKKE.map(k => '<button type="button" class="sb-valg" role="radio" data-k="' + k + '" aria-checked="' + (k === valgt) + '"><span class="sb-vikon" aria-hidden="true">' + S[k].ikon + "</span><strong>" + esc(S[k].navn.nb) + "</strong><small>" + esc(S[k].om) + "</small></button>").join("") + "</div>" +
      '<div class="sb-oppsett"><div class="sb-venstre">' +
      '<section class="vm-del" aria-labelledby="sb-h1"><h2 id="sb-h1">Innstillinger</h2>' +
      '<label class="cs-felt" for="sb-tema">Tema (valgfritt)<select id="sb-tema"><option value="">– Uten tema –</option>' + ["samfunnsfag", "engelsk"].map(f => '<optgroup label="' + (f === "engelsk" ? "Engelsk" : "Samfunnsfag") + '">' + temaer.filter(t => t.fag === f).map(t => '<option value="' + esc(t.id) + '">' + t.trinn + ". trinn – " + esc(t.tittel) + "</option>").join("") + "</optgroup>").join("") + "</select></label>" +
      '<label class="cs-felt" for="sb-sprak">Språk på skjemaet<select id="sb-sprak"><option value="nb">Norsk</option><option value="en">Engelsk</option></select></label>' +
      '<label class="cs-felt" for="sb-tittel">Overskrift<input type="text" id="sb-tittel" maxlength="90"></label>' +
      '<label class="cs-felt" for="sb-instr">Instruksjon til elevene<textarea id="sb-instr" rows="2" maxlength="300"></textarea></label>' +
      '<p class="vm-valg"><label class="cs-avkryss"><input type="checkbox" id="sb-navn" checked> Linje for navn, klasse og dato</label><label class="cs-avkryss"><input type="checkbox" id="sb-linjer" checked> Skrivelinjer i feltene</label></p>' +
      '<div id="sb-ekstra"></div></section>' +
      '<section class="vm-del" aria-labelledby="sb-h2"><h2 id="sb-h2">Skriv ut og del</h2>' +
      '<p class="mu-knapper"><button type="button" class="knapp hoved" id="sb-skriv">🖨️ Skriv ut</button><button type="button" class="knapp" id="sb-tavle">🖥️ Vis på tavla</button><button type="button" class="knapp" id="sb-lenke">🔗 Kopier lenke</button></p>' +
      '<p class="rv-merk" id="sb-status" role="status"></p></section></div>' +
      '<section class="sb-hoyre" aria-labelledby="sb-h3"><h2 id="sb-h3">Forhåndsvisning</h2><div class="sb-forhand" id="sb-forhand" tabindex="0" role="region" aria-label="Forhåndsvisning av skjemaet"></div></section></div>';

    const stil = document.createElement("style"); stil.textContent = CSS; document.head.appendChild(stil);
    $("innhold").querySelector(".sb-galleri").addEventListener("click", e => { const b = e.target.closest(".sb-valg"); if (b) velg(b.dataset.k, true); });
    $("innhold").querySelector(".sb-galleri").addEventListener("keydown", e => {
      if (!/^Arrow(Left|Right|Up|Down)$/.test(e.key)) return;
      const i = REKKE.indexOf(valgt), n = REKKE[(i + (/Right|Down/.test(e.key) ? 1 : REKKE.length - 1)) % REKKE.length];
      e.preventDefault(); velg(n, true); document.querySelector('.sb-valg[data-k="' + n + '"]').focus();
    });
    $("sb-tema").addEventListener("change", hentTema);
    $("sb-sprak").addEventListener("change", () => { settTekster(true); ekstra(); tegn(); });
    $("innhold").querySelector(".sb-oppsett").addEventListener("input", e => { if (e.target.id !== "sb-tema" && e.target.id !== "sb-sprak") tegn(); });
    $("innhold").querySelector(".sb-oppsett").addEventListener("change", e => { if (e.target.id === "sb-tidmodus" || e.target.id === "sb-tidant") { settTekster(false, true); } if (e.target.id !== "sb-tema" && e.target.id !== "sb-sprak") tegn(); });
    $("sb-ekstra").addEventListener("click", e => {
      const b = e.target.closest("[data-tpar]"); if (b) { const [a, c] = TPAR[sprak()][+b.dataset.tpar]; $("sb-ta").value = a; $("sb-tb").value = c; tegn(); }
      const f = e.target.closest("[data-fr]"); if (f) { $("sb-frayerliste").querySelectorAll("input").forEach(x => { x.checked = f.dataset.fr === "alle"; }); tegn(); }
    });
    $("sb-skriv").addEventListener("click", () => { if (!LV.ark.skrivUt(tittel() || S[valgt].navn[sprak()], sider(), CSS + "body{margin:0}.sb-side{break-after:page}.sb-side:last-child{break-after:auto}" + (S[valgt].stående ? "@page{size:A4 portrait;margin:10mm}.sb-side{width:186mm;height:270mm}" : "@page{size:A4 landscape;margin:10mm}.sb-side{width:273mm;height:186mm}"))) status("Tillat sprettoppvinduer for å skrive ut."); });
    $("sb-tavle").addEventListener("click", tavle);
    $("sb-lenke").addEventListener("click", e => LV.ark.kopier(e.currentTarget, LV.ark.lenke("skjemabank.html?skjema=" + valgt + (tema ? "&tema=" + encodeURIComponent(tema.id) : "") + (sprak() === "en" ? "&sprak=en" : ""))));
    document.addEventListener("fullscreenchange", () => { if (!document.fullscreenElement) $("sb-forhand").classList.remove("sb-tavlevis"); });

    if (LV.param("sprak") === "en") $("sb-sprak").value = "en";
    const t = LV.param("tema");
    velg(valgt, false);
    if (t && temaer.some(x => x.id === t)) { $("sb-tema").value = t; hentTema(); } else { settTekster(true); ekstra(); tegn(); }
  }

  const status = t => { $("sb-status").textContent = t; };
  const sprak = () => $("sb-sprak").value === "en" ? "en" : "nb";
  const val = id => ($(id) ? $(id).value.trim() : "");
  const tittel = () => val("sb-tittel");

  function velg(k, oppdater) {
    valgt = k;
    document.querySelectorAll(".sb-valg").forEach(b => { const på = b.dataset.k === k; b.setAttribute("aria-checked", på); b.tabIndex = på ? 0 : -1; });
    if (oppdater) { settTekster(true); ekstra(); tegn(); }
  }

  async function hentTema() {
    const id = $("sb-tema").value; tema = null;
    if (id) {
      try { LV.tema = null; await LV.lastSkript("data/temaer/" + encodeURIComponent(id) + ".js"); tema = LV.tema; }
      catch (e) { status("Fant ikke temaet."); }
    }
    if (tema) $("sb-sprak").value = tema.sprak === "en" ? "en" : "nb";
    settTekster(true); ekstra(); tegn();
  }

  // Overskrift og instruksjon følger skjema, språk og tema – til læreren skriver noe selv
  function settTekster(tittelOgså, bareInstr) {
    const sp = sprak(), s = S[valgt];
    if (tittelOgså && !bareInstr) $("sb-tittel").value = s.navn[sp] + (tema ? ": " + tema.tittel : "");
    let ins = s.instr[sp];
    if (valgt === "tidslinje" && tema) {
      const m = val("sb-tidmodus") || "aar";
      ins = { tom: s.instr[sp], aar: sp === "en" ? "Write what happened in each year." : "Skriv hva som skjedde hvert år.", hend: sp === "en" ? "Write when each event happened." : "Skriv når hver hendelse skjedde.", begge: sp === "en" ? "Read the timeline. Choose the event you think was most important, and explain why on the back." : "Les tidslinja. Velg den hendelsen du mener var viktigst, og forklar hvorfor på baksiden." }[m] || ins;
    }
    $("sb-instr").value = ins;
  }

  // ---------- Ekstra innstillinger for hvert skjema ----------
  function ekstra() {
    const sp = sprak(), l = L[sp];
    let h = "";
    if (valgt === "venn") {
      h = '<p class="vm-valg"><label class="cs-avkryss"><input type="checkbox" id="sb-venn3"> Tre sirkler</label></p><div class="sb-tre">' +
        felt("sb-va", "Sirkel A", "") + felt("sb-vb", "Sirkel B", "") + felt("sb-vc", "Sirkel C", "") + "</div>";
    } else if (valgt === "tskjema") {
      h = '<div class="sb-tre">' + felt("sb-ta", "Venstre kolonne", TPAR[sp][0][0]) + felt("sb-tb", "Høyre kolonne", TPAR[sp][0][1]) + "</div>" +
        '<p class="sb-knapprad"><span>Forslag:</span> ' + TPAR[sp].map((p, i) => '<button type="button" class="knapp liten" data-tpar="' + i + '">' + esc(p.join(" / ")) + "</button>").join("") + "</p>";
    } else if (valgt === "frayer") {
      const ord = tema ? Object.keys(tema.ord || {}) : [];
      h = '<label class="cs-felt" for="sb-frayerper">Antall per side<select id="sb-frayerper"><option value="1">Én per side</option><option value="2" selected>To per side</option></select></label>' +
        (ord.length ? '<fieldset class="vm-avsnitt"><legend>Begreper fra temaet</legend><p class="sb-knapprad"><button type="button" class="knapp liten" data-fr="alle">Velg alle</button><button type="button" class="knapp liten" data-fr="ingen">Fjern alle</button></p><div id="sb-frayerliste" class="sb-ordliste">' +
          ord.map((o, i) => '<label class="cs-avkryss"><input type="checkbox" value="' + esc(o) + '"' + (i < 2 ? " checked" : "") + "> " + esc(o) + "</label>").join("") + "</div></fieldset>" : "") +
        felt("sb-egneord", ord.length ? "Andre begreper (ett per linje)" : "Begreper (ett per linje – tomt gir et blankt skjema)", "", 3);
    } else if (valgt === "tankekart") {
      h = felt("sb-senter", "Midten", tema ? tema.tittel : "") +
        '<label class="cs-felt" for="sb-antgren">Antall grener<select id="sb-antgren">' + [4, 5, 6, 7, 8].map(n => "<option" + (n === 6 ? " selected" : "") + ">" + n + "</option>").join("") + "</select></label>" +
        felt("sb-grener", "Tekst på grenene (én per linje, kan stå tomt)", "", 4);
    } else if (valgt === "arsak") {
      h = felt("sb-hend", l.hendelse, tema ? tema.tittel : "") + radvalg("sb-arader", "Bokser på hver side", [2, 3, 4], 3);
    } else if (valgt === "tidslinje") {
      h = (tema && (tema.tidslinje || []).length ? '<label class="cs-felt" for="sb-tidmodus">Fra temaet<select id="sb-tidmodus"><option value="aar">Årstallene er gitt – elevene skriver hendelsen</option><option value="hend">Hendelsene er gitt – elevene skriver årstallet</option><option value="begge">Ferdig utfylt</option><option value="tom">Tom tidslinje</option></select></label>' : "") +
        radvalg("sb-tidant", "Antall punkter", [4, 5, 6, 7, 8, 9, 10], 6);
    } else if (valgt === "sammenlign") {
      h = '<div class="sb-tre">' + felt("sb-s1", "Ting 1", "") + felt("sb-s2", "Ting 2", "") + felt("sb-s3", "Ting 3 (valgfritt)", "") + "</div>" +
        felt("sb-krit", "Kjennetegn å sammenligne (ett per linje, kan stå tomt)", "", 4) + radvalg("sb-srader", "Antall rader", [4, 5, 6, 7, 8], 6);
    } else if (valgt === "hv") {
      h = '<p class="rv-merk">Overskriften blir emnet. Skriv for eksempel en hendelse eller en nyhet.</p>';
    }
    $("sb-ekstra").innerHTML = h;
  }
  const felt = (id, navn, verdi, rader) => '<label class="cs-felt" for="' + id + '">' + esc(navn) + (rader ? '<textarea id="' + id + '" rows="' + rader + '" maxlength="600">' + esc(verdi) + "</textarea>" : '<input type="text" id="' + id + '" maxlength="80" value="' + esc(verdi) + '">') + "</label>";
  const radvalg = (id, navn, tall, std) => '<label class="cs-felt" for="' + id + '">' + esc(navn) + '<select id="' + id + '">' + tall.map(n => "<option" + (n === std ? " selected" : "") + ">" + n + "</option>").join("") + "</select></label>";

  // ---------- Tegn skjemaene ----------
  function hode(o) {
    const l = L[o.sp];
    return '<div class="sb-hode"><h1>' + esc(o.tittel) + "</h1>" +
      (o.navn ? '<p class="sb-navn"><span>' + l.navn + ":</span><span>" + l.klasse + ":</span><span>" + l.dato + ":</span></p>" : "") +
      (o.instr ? '<p class="sb-instr">' + esc(o.instr) + "</p>" : "") + "</div>";
  }
  const boks = (o, tittel, hint, klasse, innhold) => '<div class="sb-boks' + (klasse ? " " + klasse : "") + '">' + (tittel ? "<h2>" + tittel + "</h2>" : "") + (hint ? '<p class="sb-hint">' + esc(hint) + "</p>" : "") + (innhold != null ? innhold : '<div class="' + (o.linjer ? "sb-linjer" : "sb-tomt") + '"></div>') + "</div>";
  const ark = (o, kropp, klasse) => '<div class="sb-side ' + (S[valgt].stående ? "sb-staende" : "sb-liggende") + '">' + hode(o) + '<div class="sb-kropp ' + (klasse || "") + '">' + kropp + "</div></div>";

  function svgTekst(x, y, tekst, maks, str, vekt) {
    // Del teksten i inntil to linjer
    const ord = String(tekst || "").split(/\s+/).filter(Boolean); const rader = [""];
    ord.forEach(w => { const r = rader.length - 1; if ((rader[r] + " " + w).trim().length > maks && rader[r] && rader.length < 2) rader.push(w); else rader[r] = (rader[r] + " " + w).trim(); });
    const dy = str * 1.15, start = y - (rader.length - 1) * dy / 2;
    return '<text x="' + x + '" y="' + start + '" text-anchor="middle" dominant-baseline="middle" font-size="' + str + '" font-weight="' + (vekt || 700) + '" fill="#111">' + rader.map((r, i) => '<tspan x="' + x + '" dy="' + (i ? dy : 0) + '">' + esc(r) + "</tspan>").join("") + "</text>";
  }

  function sider() {
    const sp = sprak(), l = L[sp];
    const o = { sp: sp, tittel: tittel(), instr: val("sb-instr"), navn: $("sb-navn").checked, linjer: $("sb-linjer").checked };
    if (valgt === "vol") {
      return ark(o, [l.v, l.o, l.l].map(([b, t, h]) => boks(o, '<span class="sb-bokstav">' + b + "</span> " + esc(t), h)).join(""), "sb-tre-kol");
    }
    if (valgt === "venn") {
      const tre = $("sb-venn3") && $("sb-venn3").checked;
      const a = val("sb-va") || "A", b = val("sb-vb") || "B", c = val("sb-vc") || "C";
      const svg = tre
        ? '<svg viewBox="0 0 1000 640" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Venn-diagram med tre sirkler"><circle cx="390" cy="250" r="225" fill="#2a6f97" fill-opacity=".07" stroke="#2a6f97" stroke-width="4"/><circle cx="610" cy="250" r="225" fill="#a34c17" fill-opacity=".07" stroke="#a34c17" stroke-width="4"/><circle cx="500" cy="420" r="210" fill="#22694a" fill-opacity=".07" stroke="#22694a" stroke-width="4"/>' +
          svgTekst(250, 18, a, 22, 26) + svgTekst(750, 18, b, 22, 26) + svgTekst(820, 612, c, 22, 26) + '<text x="500" y="320" text-anchor="middle" font-size="17" fill="#555">' + esc(l.alle) + "</text></svg>"
        : '<svg viewBox="0 0 1000 600" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Venn-diagram med to sirkler"><circle cx="380" cy="320" r="265" fill="#2a6f97" fill-opacity=".07" stroke="#2a6f97" stroke-width="4"/><circle cx="620" cy="320" r="265" fill="#a34c17" fill-opacity=".07" stroke="#a34c17" stroke-width="4"/>' +
          svgTekst(270, 26, a, 24, 28) + svgTekst(730, 26, b, 24, 28) + '<text x="500" y="128" text-anchor="middle" font-size="20" fill="#555">' + esc(l.begge) + "</text></svg>";
      return ark(o, '<div class="sb-svg">' + svg + "</div>");
    }
    if (valgt === "tskjema") {
      return ark(o, '<div class="sb-t"><h2>' + esc(val("sb-ta")) + "</h2><h2>" + esc(val("sb-tb")) + '</h2><div class="' + (o.linjer ? "sb-linjer" : "sb-tomt") + '"></div><div class="' + (o.linjer ? "sb-linjer" : "sb-tomt") + '"></div></div>');
    }
    if (valgt === "frayer") {
      let ord = $("sb-frayerliste") ? [...$("sb-frayerliste").querySelectorAll("input:checked")].map(x => x.value) : [];
      ord = ord.concat(linjer(val("sb-egneord")));
      if (!ord.length) ord = [""];
      const per = +val("sb-frayerper") || 2, ut = [];
      const en = w => '<div class="sb-frayer">' + [[l.def, "fr-1"], [l.kjenn, "fr-2"], [l.eks, "fr-3"], [l.ikke, "fr-4"]].map(([t, k]) => boks(o, esc(t), "", k)).join("") + '<div class="sb-fsenter">' + (w ? esc(w) : '<span class="sb-hint">' + l.begrep + "</span>") + "</div></div>";
      for (let i = 0; i < ord.length; i += per) ut.push(ark(o, ord.slice(i, i + per).map(en).join(""), per === 2 ? "sb-frayer2" : ""));
      return ut.join("");
    }
    if (valgt === "tankekart") {
      const n = +val("sb-antgren") || 6, tekster = linjer(val("sb-grener")), senter = val("sb-senter");
      let g = "";
      for (let i = 0; i < n; i++) {
        const v = -Math.PI / 2 + i * 2 * Math.PI / n, x = 500 + Math.cos(v) * 365, y = 320 + Math.sin(v) * 235;
        const x0 = 500 + Math.cos(v) * 160, y0 = 320 + Math.sin(v) * 75;
        g += '<path d="M' + x0.toFixed(0) + " " + y0.toFixed(0) + " Q " + (500 + Math.cos(v) * 270).toFixed(0) + " " + (320 + Math.sin(v) * 120).toFixed(0) + " " + x.toFixed(0) + " " + y.toFixed(0) + '" fill="none" stroke="#2a6f97" stroke-width="5" stroke-linecap="round"/>' +
          '<rect x="' + (x - 105).toFixed(0) + '" y="' + (y - 34).toFixed(0) + '" width="210" height="68" rx="14" fill="#fff" stroke="#2a6f97" stroke-width="3"/>' + (tekster[i] ? svgTekst(x.toFixed(0), y.toFixed(0), tekster[i], 18, 19) : "");
      }
      const svg = '<svg viewBox="0 0 1000 640" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Tankekart med ' + n + ' grener">' + g +
        '<ellipse cx="500" cy="320" rx="165" ry="80" fill="#eaf2f7" stroke="#1d4e6b" stroke-width="5"/>' + (senter ? svgTekst(500, 320, senter, 22, 26) : "") + "</svg>";
      return ark(o, '<div class="sb-svg">' + svg + "</div>");
    }
    if (valgt === "arsak") {
      const n = +val("sb-arader") || 3;
      const kol = (t, ord) => '<div class="sb-kol"><h2>' + esc(t) + "</h2>" + Array.from({ length: n }, (_, i) => boks(o, "", "", "sb-liten", '<span class="sb-nr">' + esc(ord) + " " + (i + 1) + '</span><div class="' + (o.linjer ? "sb-linjer" : "sb-tomt") + '"></div>')).join("") + "</div>";
      return ark(o, kol(l.arsaker, l.arsak) + '<div class="sb-pil" aria-hidden="true">➜</div><div class="sb-kol sb-midt">' + boks(o, esc(l.hendelse), "", "sb-hendelse", (val("sb-hend") ? '<p class="sb-hendtekst">' + esc(val("sb-hend")) + "</p>" : "") + '<p class="sb-hint">' + esc(l.hva) + '</p><div class="' + (o.linjer ? "sb-linjer" : "sb-tomt") + '"></div>') + '</div><div class="sb-pil" aria-hidden="true">➜</div>' + kol(l.virkninger, l.virkning), "sb-arsak");
    }
    if (valgt === "tidslinje") {
      const n = +val("sb-tidant") || 6, m = tema && $("sb-tidmodus") ? val("sb-tidmodus") : "tom";
      const tl = tema ? (tema.tidslinje || []) : [];
      let pkt = Array.from({ length: n }, () => ({ dato: "", tekst: "" }));
      if (m !== "tom" && tl.length) {
        const k = Math.min(n, tl.length);
        pkt = Array.from({ length: k }, (_, i) => tl[Math.round(i * (tl.length - 1) / Math.max(1, k - 1))]).map(x => ({ dato: m === "hend" ? "" : ren(x.dato), tekst: m === "aar" ? "" : ren(x.tekst) }));
      }
      const k = pkt.length;
      const celle = (p, i) => '<div class="sb-tpunkt ' + (i % 2 ? "sb-ned" : "sb-opp") + '" style="grid-column:' + (2 * i + 1) + " / span 4" + '"><div class="sb-tboks"><p class="sb-tdato">' + (p.dato ? esc(p.dato) : '<span class="sb-hint">' + l.tid + "</span>") + "</p>" + (p.tekst ? '<p class="sb-ttekst">' + esc(p.tekst) + "</p>" : '<div class="' + (o.linjer ? "sb-linjer" : "sb-tomt") + '"></div>') + "</div></div>";
      return ark(o, '<div class="sb-tidslinje" style="grid-template-columns:repeat(' + (2 * k + 2) + ',minmax(0,1fr))">' + pkt.map(celle).join("") + '<div class="sb-tlinje" style="grid-column:1/-1"></div>' + pkt.map((_, i) => '<span class="sb-tprikk" style="grid-column:' + (2 * i + 1) + ' / span 4"></span>').join("") + "</div>");
    }
    if (valgt === "hv") {
      return ark(o, l.hv.map(([t, h]) => '<div class="sb-hvrad"><div class="sb-hvord">' + esc(t) + "</div>" + boks(o, "", h, "") + "</div>").join(""), "sb-hv");
    }
    if (valgt === "sammenlign") {
      const ting = [val("sb-s1"), val("sb-s2")].concat(val("sb-s3") ? [val("sb-s3")] : []);
      const krit = linjer(val("sb-krit")), r = Math.max(+val("sb-srader") || 6, krit.length);
      const kol = ting.length + 1;
      let h = '<div class="sb-tabell" style="grid-template-columns:minmax(0,.8fr) repeat(' + ting.length + ',minmax(0,1.3fr));grid-template-rows:auto repeat(' + r + ',minmax(0,1fr))"><div class="sb-th">' + esc(l.kjennetegn) + "</div>" + ting.map((t, i) => '<div class="sb-th">' + (t ? esc(t) : '<span class="sb-hint">' + (i + 1) + "</span>") + "</div>").join("");
      for (let i = 0; i < r; i++) h += '<div class="sb-td sb-tk">' + esc(krit[i] || "") + "</div>" + Array.from({ length: kol - 1 }, () => '<div class="sb-td"></div>').join("");
      return ark(o, h + "</div>");
    }
    if (valgt === "argument") {
      return ark(o, l.arg.map(([t, h], i) => boks(o, esc(t), h, i === 0 || i === 6 ? "sb-kort" : "")).join(""), "sb-arg");
    }
    if (valgt === "fortelling") {
      const f = l.fort, b = k => boks(o, esc(f[k][0]), f[k][1], "sb-f-" + k);
      return ark(o, b("setting") + b("personer") + b("problem") + b("beg") + b("midt") + b("slutt") + b("losning") + b("budskap"), "sb-fort");
    }
    return "";
  }

  let vent = null;
  function tegn() {
    clearTimeout(vent);
    vent = setTimeout(() => { $("sb-forhand").innerHTML = sider(); }, 80);
  }

  function tavle() {
    const el = $("sb-forhand");
    if (!el.requestFullscreen) { status("Nettleseren støtter ikke fullskjerm."); return; }
    el.classList.add("sb-tavlevis");
    el.requestFullscreen().catch(() => { el.classList.remove("sb-tavlevis"); status("Kunne ikke åpne fullskjerm."); });
  }

  // ---------- Stil for skjemaene (brukes både i forhåndsvisning og utskrift) ----------
  const CSS =
    ".sb-side{box-sizing:border-box;background:#fff;color:#111;font-family:system-ui,-apple-system,'Segoe UI',sans-serif;display:flex;flex-direction:column;container-type:inline-size;overflow:hidden;line-height:1.3}" +
    ".sb-staende{aspect-ratio:186/270;padding:0}.sb-liggende{aspect-ratio:273/186;padding:0}" +
    ".sb-staende .sb-hode,.sb-staende .sb-kropp{font-size:2.05cqw}.sb-liggende .sb-hode,.sb-liggende .sb-kropp{font-size:1.4cqw}" +
    ".sb-hode{margin-bottom:.5em;flex:none}.sb-hode h1{font-size:1.75em;margin:0 0 .25em;line-height:1.15;color:#111}" +
    ".sb-navn{display:flex;gap:1.2em;font-size:.9em;margin:.2em 0 .35em}.sb-navn span{flex:1;border-bottom:1px solid #555;padding-bottom:.15em;white-space:nowrap}.sb-navn span:first-child{flex:2.2}" +
    ".sb-instr{font-size:.95em;color:#333;margin:.25em 0 0;font-style:italic}" +
    ".sb-kropp{flex:1;min-height:0;display:grid;gap:.7em}" +
    ".sb-boks{border:2px solid #2a6f97;border-radius:.6em;padding:.45em .65em;display:flex;flex-direction:column;min-height:0;min-width:0;overflow:hidden;background:#fff}" +
    ".sb-boks h2{font-size:1.1em;margin:0 0 .15em;color:#1d4e6b;line-height:1.2}.sb-hint{font-size:.8em;color:#555;margin:0}" +
    ".sb-linjer{flex:1;min-height:1.9em;background:repeating-linear-gradient(transparent 0 1.85em,#b5b5b5 1.85em calc(1.85em + 1px))}.sb-tomt{flex:1}" +
    ".sb-bokstav{display:inline-grid;place-items:center;width:1.6em;height:1.6em;border-radius:50%;background:#2a6f97;color:#fff;font-size:1.05em;margin-right:.2em}" +
    ".sb-tre-kol{grid-template-columns:repeat(3,minmax(0,1fr))}.sb-tre-kol .sb-boks h2{font-size:1em}" +
    ".sb-svg{display:flex;min-height:0}.sb-svg svg{width:100%;height:100%;display:block}" +
    ".sb-t{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);grid-template-rows:auto 1fr;min-height:0}.sb-t h2{font-size:1.35em;text-align:center;margin:0;padding:.2em;border-bottom:4px solid #2a6f97;color:#1d4e6b}.sb-t h2:first-child,.sb-t>div:nth-of-type(1){border-right:4px solid #2a6f97}.sb-t>div{padding:.5em .7em}" +
    ".sb-frayer{position:relative;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);grid-template-rows:minmax(0,1fr) minmax(0,1fr);gap:.5em;min-height:0}" +
    ".sb-frayer2{grid-template-rows:minmax(0,1fr) minmax(0,1fr)}.sb-frayer2 .sb-frayer{font-size:.92em}" +
    ".sb-fsenter{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);background:#eaf2f7;border:3px solid #1d4e6b;border-radius:50%;min-width:28%;max-width:44%;min-height:22%;padding:.5em 1em;display:grid;place-items:center;text-align:center;font-weight:700;font-size:1.3em;box-sizing:border-box;overflow-wrap:anywhere}" +
    ".fr-1 h2,.fr-2 h2{padding-right:22%}.fr-2 h2,.fr-4 h2{text-align:right;padding-left:22%;padding-right:0}" +
    ".sb-arsak{grid-template-columns:minmax(0,1fr) auto minmax(0,1.1fr) auto minmax(0,1fr);align-items:stretch}.sb-kol{display:flex;flex-direction:column;gap:.5em;min-height:0}.sb-kol>h2{font-size:1.2em;margin:0;text-align:center;color:#1d4e6b}.sb-kol .sb-boks{flex:1}" +
    ".sb-midt{justify-content:center}.sb-midt .sb-boks{flex:0 0 55%;border-width:4px;border-color:#a34c17}.sb-midt .sb-boks h2{color:#a34c17;text-align:center;font-size:1.25em}.sb-hendtekst{font-weight:700;text-align:center;margin:.1em 0 .3em;font-size:1.1em}" +
    ".sb-pil{align-self:center;font-size:2.2em;color:#2a6f97}.sb-nr{font-size:.8em;color:#555;font-weight:600}" +
    ".sb-tidslinje{display:grid;grid-template-rows:minmax(0,1fr) auto minmax(0,1fr);column-gap:.5em;min-height:0;position:relative}" +
    ".sb-tpunkt{display:flex;min-height:0}.sb-opp{grid-row:1;align-items:flex-end}.sb-ned{grid-row:3;align-items:flex-start}" +
    ".sb-tboks{border:2px solid #2a6f97;border-radius:.6em;padding:.4em .5em;width:100%;height:88%;box-sizing:border-box;display:flex;flex-direction:column;min-height:0;overflow:hidden}" +
    ".sb-tdato{font-weight:700;margin:0 0 .2em;border-bottom:1px solid #999;padding-bottom:.15em;min-height:1.3em;color:#1d4e6b}.sb-ttekst{margin:0;font-size:.92em}" +
    ".sb-tlinje{grid-row:2;height:.45em;background:#1d4e6b;border-radius:.3em;margin:.9em 0}.sb-tprikk{grid-row:2;justify-self:center;align-self:center;width:1.2em;height:1.2em;border-radius:50%;background:#fff;border:4px solid #1d4e6b;box-sizing:border-box}" +
    ".sb-hv{grid-template-rows:repeat(6,minmax(0,1fr))}.sb-hvrad{display:grid;grid-template-columns:6.2em minmax(0,1fr);gap:.6em;min-height:0}.sb-hvord{display:grid;place-items:center;background:#2a6f97;color:#fff;font-weight:700;font-size:1.05em;border-radius:.6em}" +
    ".sb-tabell{display:grid;border:2px solid #2a6f97;border-radius:.6em;overflow:hidden;min-height:0}.sb-th{background:#eaf2f7;font-weight:700;padding:.45em .6em;color:#1d4e6b;border-right:1px solid #9ab;border-bottom:2px solid #2a6f97;overflow-wrap:anywhere}.sb-td{border-right:1px solid #9ab;border-bottom:1px solid #9ab;padding:.35em .6em;min-height:0}.sb-tk{font-weight:600;background:#f6f9fb}" +
    ".sb-arg{grid-template-rows:.7fr 1fr 1fr 1fr 1fr 1fr .8fr}.sb-arg .sb-boks:nth-child(5),.sb-arg .sb-boks:nth-child(6){border-color:#a34c17}.sb-arg .sb-boks:nth-child(5) h2,.sb-arg .sb-boks:nth-child(6) h2{color:#a34c17}" +
    ".sb-fort{grid-template-columns:repeat(3,minmax(0,1fr));grid-template-rows:1fr .8fr 1.3fr .9fr}.sb-f-setting{grid-column:1/2}.sb-f-personer{grid-column:2/4}.sb-f-problem{grid-column:1/4}.sb-f-losning{grid-column:1/3}.sb-f-budskap{grid-column:3/4}";

  document.addEventListener("DOMContentLoaded", side);
})();
