/* =========================================================
   Les verden – Vikarmappe (vikarmappe.html)
   Lag et ferdig opplegg til vikaren på noen minutter:
   - velg tema, tekstnivå, avsnitt og oppgavenivå → timeplan med
     oppstart, lesing, oppgaver og avslutning (alt kan redigeres)
   - praktisk informasjon til vikaren (rutiner, hvor ting er, hvem man kan spørre)
   - utskrift med QR-kode til temaet, eget elevark og tilbakemeldingsskjema
   - kopier som tekst, eller lagre/åpne utkast som fil
   vikarmappe.html?tema=<id>&tekst=lett|vanlig|utfordring forhåndsvelger tema og nivå.
   Ingenting lagres i nettleseren.
   ========================================================= */
(function () {
  const LV = window.LV;
  const $ = id => document.getElementById(id);
  const esc = s => LV.esc(String(s == null ? "" : s));
  const ren = s => String(typeof s === "string" ? s : (s && s.tekst) || "").replace(/\*\*/g, "").replace(/\[\[([^\]|]+)(?:\|[^\]]+)?\]\]/g, "$1").replace(/\s+/g, " ").trim();
  const NIVA = { lett: "🌱 Lett", vanlig: "📄 Middels", utfordring: "🚀 Avansert", valgfritt: "Elevene velger selv" };
  const DELER = [["oppstart", "Oppstart"], ["les", "Lesing"], ["oppgaver", "Oppgaver"], ["avslutt", "Avslutning"]];
  const FORDELING = { 45: [5, 15, 20, 5], 60: [5, 20, 27, 8], 90: [10, 30, 40, 10] };
  const PRAKTISK = [
    ["vm-rutiner", "Rutiner i klassen", "For eksempel: Elevene sitter på faste plasser (klassekart ligger på kateteret). Mobilene i mobilhotellet. Toalett: én om gangen, med lapp."],
    ["vm-ting", "Hvor finner du ting?", "For eksempel: PC-ene står i skapet bak i klasserommet. Nøkkel hos …"],
    ["vm-sporre", "Hvem kan du spørre?", "For eksempel: Kollega i rom 204, eller kontoret på telefon …"],
    ["vm-ekstra", "Elever som trenger noe ekstra", "Bruk initialer, og skriv bare det vikaren trenger for å gi god hjelp i timen. Ikke skriv diagnoser eller andre sensitive opplysninger."]
  ];
  let tema = null;

  function side() {
    document.title = "Vikarmappe – " + (LV.config ? LV.config.navn : "Les verden");
    const temaer = (LV.temaer || []).slice().sort((a, b) => a.fag.localeCompare(b.fag) || a.trinn - b.trinn || a.tittel.localeCompare(b.tittel, "nb"));
    const idag = new Date(), iso = idag.getFullYear() + "-" + String(idag.getMonth() + 1).padStart(2, "0") + "-" + String(idag.getDate()).padStart(2, "0");
    $("innhold").innerHTML = '<nav class="brodsmuler" aria-label="Brødsmuler"><a href="index.html">Forside</a> › <a href="laerer.html">For lærere</a> › Vikarmappe</nav>' +
      '<header class="sidehode"><p class="overlinje">For lærere · planlegge</p><h1>🧳 Vikarmappe</h1><p class="ingress">Lag et ferdig opplegg til vikaren på noen minutter. Velg et tema, så får du en timeplan med oppstart, lesing, oppgaver og avslutning – med lenke og QR-kode til teksten, eget elevark og et skjema der vikaren kan gi deg tilbakemelding.</p></header>' +
      '<div class="vm-verktoy">' +
      '<section class="vm-del" aria-labelledby="vm-h1"><h2 id="vm-h1">1. Om timen</h2><div class="vv-oppsett">' +
      '<label class="cs-felt" for="vm-dato">Dato<input type="date" id="vm-dato" value="' + iso + '"></label>' +
      '<label class="cs-felt" for="vm-tid">Tid<input type="text" id="vm-tid" maxlength="30" placeholder="08.30–09.15"></label>' +
      '<label class="cs-felt" for="vm-klasse">Klasse<input type="text" id="vm-klasse" maxlength="30" placeholder="9B"></label>' +
      '<label class="cs-felt" for="vm-rom">Rom<input type="text" id="vm-rom" maxlength="30"></label>' +
      '<label class="cs-felt" for="vm-okt">Øktlengde<select id="vm-okt"><option value="45">45 minutter</option><option value="60" selected>60 minutter</option><option value="90">90 minutter</option></select></label>' +
      '<label class="cs-felt" for="vm-larer">Hilsen fra<input type="text" id="vm-larer" maxlength="60" placeholder="Navnet ditt"></label></div></section>' +
      '<section class="vm-del" aria-labelledby="vm-h2"><h2 id="vm-h2">2. Opplegget</h2><div class="vv-oppsett">' +
      '<label class="cs-felt vv-bred" for="vm-tema">Tema<select id="vm-tema"><option value="">– Velg tema –</option>' + ["samfunnsfag", "engelsk"].map(f => '<optgroup label="' + (f === "engelsk" ? "Engelsk" : "Samfunnsfag") + '">' + temaer.filter(t => t.fag === f).map(t => '<option value="' + esc(t.id) + '">' + t.trinn + ". trinn – " + esc(t.tittel) + "</option>").join("") + "</optgroup>").join("") + "</select></label>" +
      '<label class="cs-felt" for="vm-niva">Tekstnivå<select id="vm-niva"></select></label>' +
      '<label class="cs-felt" for="vm-oppniva">Oppgavenivå<select id="vm-oppniva"><option value="1">Nivå 1</option><option value="2" selected>Nivå 2</option><option value="3">Nivå 3</option><option value="alle">Elevene velger nivå</option></select></label></div>' +
      '<fieldset class="vm-avsnitt" id="vm-avsnitt" hidden><legend>Avsnitt elevene skal lese</legend><div id="vm-avsnittliste"></div></fieldset>' +
      '<p class="rv-merk" id="vm-info">Velg et tema, så fylles timeplanen ut. Du kan skrive om alt etterpå.</p>' +
      '<div id="vm-plan" class="vm-plan"></div>' +
      '<label class="cs-felt" for="vm-ferdig">Hvis noen blir ferdige før tiden<textarea id="vm-ferdig" rows="4"></textarea></label></section>' +
      '<section class="vm-del" aria-labelledby="vm-h3"><h2 id="vm-h3">3. Praktisk informasjon til vikaren</h2>' +
      PRAKTISK.map(([id, navn, ph]) => '<label class="cs-felt" for="' + id + '">' + navn + '<textarea id="' + id + '" rows="3" placeholder="' + esc(ph) + '"></textarea></label>').join("") +
      '<p class="fo-merk">Det du skriver her, blir bare i denne fanen. Det kommer ikke med i lenker, og forsvinner når du lukker fanen – med mindre du lagrer et utkast som fil.</p></section>' +
      '<section class="vm-del" aria-labelledby="vm-h4"><h2 id="vm-h4">4. Skriv ut og del</h2>' +
      '<p class="vm-valg"><label class="cs-avkryss"><input type="checkbox" id="vm-qr" checked> QR-kode til teksten</label><label class="cs-avkryss"><input type="checkbox" id="vm-elevark" checked> Eget elevark med oppgavene</label><label class="cs-avkryss"><input type="checkbox" id="vm-tilbake" checked> Tilbakemelding fra vikaren</label></p>' +
      '<p class="mu-knapper"><button type="button" class="knapp hoved" id="vm-skriv">🖨️ Skriv ut</button><button type="button" class="knapp" id="vm-kopier">📋 Kopier som tekst</button><button type="button" class="knapp" id="vm-lagre">💾 Lagre utkast som fil</button><button type="button" class="knapp" id="vm-apne">📂 Åpne utkast</button></p>' +
      '<p class="rv-merk" id="vm-status" role="status"></p></section></div>' +
      '<section class="vm-del" aria-labelledby="vm-h5"><h2 id="vm-h5">Forhåndsvisning</h2><div class="vm-forhand" id="vm-forhand"></div></section>';

    $("vm-ferdig").value = standardFerdig();
    $("vm-tema").addEventListener("change", () => hentTema(true));
    $("vm-niva").addEventListener("change", lagPlan);
    $("vm-oppniva").addEventListener("change", lagPlan);
    $("vm-okt").addEventListener("change", lagPlan);
    $("vm-avsnittliste").addEventListener("change", lagPlan);
    $("innhold").addEventListener("input", forhand);
    $("innhold").addEventListener("change", forhand);
    $("vm-skriv").addEventListener("click", () => { if (!LV.ark.skrivUt("Vikarmappe", arkHtml(true), CSS)) status("Tillat sprettoppvinduer for å skrive ut."); });
    $("vm-kopier").addEventListener("click", e => LV.ark.kopier(e.currentTarget, tekst(), arkHtml(false)));
    $("vm-lagre").addEventListener("click", () => { LV.ark.lagre("vikarmappe " + ($("vm-klasse").value || "") + " " + $("vm-dato").value, "vikarmappe", hentData()); status("Utkastet er lastet ned. Åpne det igjen med «Åpne utkast»."); });
    $("vm-apne").addEventListener("click", () => LV.ark.apne("vikarmappe", settData, status));

    settNiva();
    const p = LV.param("tema");
    if (p && temaer.some(t => t.id === p)) { $("vm-tema").value = p; hentTema(true); } else { lagPlan(); }
  }

  const status = t => { $("vm-status").textContent = t; };
  const standardFerdig = () => "Les sammendraget nederst på temasiden og lag fem quizspørsmål til en medelev.\nLag et tankekart med de viktigste ordene fra teksten.\nPrøv oppgavene på neste nivå.";
  const harNiva = n => !!(tema && tema.avsnitt.some(a => a[n] && a[n].length));

  function settNiva(valgt) {
    const n = ["vanlig"].concat(harNiva("lett") ? ["lett"] : [], harNiva("utfordring") ? ["utfordring"] : [], tema && (harNiva("lett") || harNiva("utfordring")) ? ["valgfritt"] : []);
    const fra = valgt || LV.param("tekst") || $("vm-niva").value || "vanlig";
    $("vm-niva").innerHTML = n.map(k => '<option value="' + k + '">' + NIVA[k] + "</option>").join("");
    $("vm-niva").value = n.includes(fra) ? fra : "vanlig";
  }

  async function hentTema(nyPlan) {
    const id = $("vm-tema").value; tema = null;
    if (id) {
      try { LV.tema = null; await LV.lastSkript("data/temaer/" + encodeURIComponent(id) + ".js"); tema = LV.tema; }
      catch (e) { $("vm-info").textContent = "Fant ikke temaet."; return; }
    }
    settNiva();
    const liste = $("vm-avsnittliste");
    if (tema) {
      const antall = { 45: 2, 60: 3, 90: 4 }[$("vm-okt").value] || 3;
      liste.innerHTML = tema.avsnitt.map((a, i) => '<label class="cs-avkryss"><input type="checkbox" value="' + i + '"' + (i < antall ? " checked" : "") + "> " + (i + 1) + ". " + esc(a.tittel) + "</label>").join("");
      $("vm-avsnitt").hidden = false;
      $("vm-info").textContent = tema.avsnitt.length + " avsnitt i temaet. Kryss av for dem elevene skal lese i timen.";
    } else { liste.innerHTML = ""; $("vm-avsnitt").hidden = true; $("vm-info").textContent = "Velg et tema, så fylles timeplanen ut. Du kan skrive om alt etterpå."; }
    if (nyPlan) lagPlan();
  }

  const valgteAvsnitt = () => tema ? [...$("vm-avsnittliste").querySelectorAll("input:checked")].map(x => tema.avsnitt[+x.value]).filter(Boolean) : [];
  function temaLenke() {
    if (!tema) return "";
    const n = $("vm-niva").value;
    return LV.ark.lenke("tema.html?id=" + encodeURIComponent(tema.id) + (n === "lett" || n === "utfordring" ? "&tekst=" + n : ""));
  }
  function oppgaver() {
    if (!tema || !tema.oppgaver) return [];
    const v = $("vm-oppniva").value, niva = v === "alle" ? [1, 2, 3] : [+v];
    const ut = [];
    niva.forEach(n => { const o = tema.oppgaver[n] || {}; ["finn", "forsta", "diskuter"].forEach(k => (o[k] || []).forEach(x => ut.push({ n: n, tekst: ren(x), partner: !!(x && x.partner) }))); });
    return ut;
  }

  function lagPlan() {
    const okt = +$("vm-okt").value, min = FORDELING[okt] || FORDELING[60];
    const av = valgteAvsnitt(), n = $("vm-niva").value;
    const nivaTekst = n === "valgfritt" ? "Elevene kan selv velge tekstnivå med knappene øverst i teksten (🌱 Lett, 📄 Middels" + (harNiva("utfordring") ? ", 🚀 Avansert" : "") + ")." : n === "vanlig" ? "" : "Lenken åpner teksten på nivået " + NIVA[n] + ". Elever som vil, kan bytte nivå med knappene øverst i teksten.";
    const oppNiva = $("vm-oppniva").value;
    const tekster = tema ? [
      "Ønsk velkommen og ta opprop. Skriv dette spørsmålet på tavla:\n«" + ren(tema.startsporsmal || "Hva vet du fra før om " + tema.tittel.toLowerCase() + "?") + "»\nElevene skriver svar i to minutter. La to–tre elever dele svaret sitt.",
      "Elevene åpner temaet «" + tema.tittel + "» på Les verden (lenke og QR-kode står på arket) og leser:\n" + (av.length ? av.map(a => "• " + a.tittel).join("\n") : "• (velg avsnitt)") + "\nDe kan lese alene eller to og to. Ord med strek under kan trykkes på for å få en forklaring, og 🔊-knappen leser teksten høyt." + (nivaTekst ? "\n" + nivaTekst : ""),
      "Elevene svarer på oppgavene på elevarket i skriveboka eller i et dokument" + (oppNiva === "alle" ? ". De velger selv nivå 1, 2 eller 3." : " (nivå " + oppNiva + ").") + " Oppgaver merket «med en partner» gjøres to og to. Gå rundt og hjelp. Svarene leveres / lagres slik elevene er vant til.",
      "Samle klassen. Hver elev skriver en exit-lapp:\n• Tre ting jeg lærte\n• To ord jeg lærte\n• Ett spørsmål jeg har\nLappene legges på kateteret."
    ] : [
      "Ønsk velkommen og ta opprop. Skriv dagens plan på tavla.",
      "Skriv hva elevene skal lese.",
      "Skriv hvilke oppgaver elevene skal gjøre.",
      "Samle klassen. Hver elev skriver en exit-lapp: tre ting jeg lærte, to ord jeg lærte og ett spørsmål jeg har."
    ];
    $("vm-plan").innerHTML = '<h3 class="vm-planh">Timeplan <span class="vm-sum" id="vm-sum"></span></h3>' + DELER.map(([k, navn], i) =>
      '<div class="vm-blokk"><div class="vm-blokkhode"><label class="cs-felt" for="vm-t-' + k + '"><span class="skjult-visuelt">Overskrift</span><input type="text" id="vm-t-' + k + '" value="' + esc(navn) + '" maxlength="60"></label>' +
      '<label class="cs-felt vm-min" for="vm-m-' + k + '"><input type="number" id="vm-m-' + k + '" min="0" max="120" value="' + min[i] + '" inputmode="numeric"><span>min</span></label></div>' +
      '<label class="cs-felt" for="vm-x-' + k + '"><span class="skjult-visuelt">' + esc(navn) + ' – hva skal skje</span><textarea id="vm-x-' + k + '" rows="' + Math.max(3, tekster[i].split("\n").length + 1) + '">' + esc(tekster[i]) + "</textarea></label></div>").join("");
    forhand();
  }

  // ---------- Innhold til ark og tekst ----------
  const val = id => ($(id) ? $(id).value.trim() : "");
  const linjer = t => String(t || "").split("\n").map(s => s.trim()).filter(Boolean);
  function datoTekst() {
    const d = val("vm-dato"); if (!d) return "";
    const x = new Date(d + "T12:00:00");
    return isNaN(x) ? d : x.toLocaleDateString("nb-NO", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
  }
  const blokker = () => DELER.map(([k]) => ({ tittel: val("vm-t-" + k), min: val("vm-m-" + k), tekst: val("vm-x-" + k) })).filter(b => b.tittel || b.tekst);
  const avsnittHtml = t => linjer(t).map(l => /^[•\-–]/.test(l) ? "<li>" + esc(l.replace(/^[•\-–]\s*/, "")) + "</li>" : "<p>" + esc(l) + "</p>").join("").replace(/(<li>.*?<\/li>)+/g, m => "<ul>" + m + "</ul>");

  function arkHtml(medQR) {
    const tittel = "Vikarmappe" + (val("vm-klasse") ? " – " + val("vm-klasse") : "");
    const fakta = [["Dato", datoTekst()], ["Tid", val("vm-tid")], ["Klasse", val("vm-klasse")], ["Rom", val("vm-rom")], ["Fag", tema ? (LV.fagNavn[tema.fag] || tema.fag) : ""], ["Tema", tema ? tema.tittel : ""]].filter(x => x[1]);
    const qr = medQR && $("vm-qr").checked ? qrSvg : "";
    let h = '<div class="vm-a-topp"><div><h1>' + esc(tittel) + "</h1>" + '<p class="vm-a-fakta">' + fakta.map(([k, v]) => "<span><b>" + k + ":</b> " + esc(v) + "</span>").join(" ") + "</p>" +
      '<p>Hei, og takk for at du tar timen! Her er planen.' + (val("vm-larer") ? " Hilsen " + esc(val("vm-larer")) + "." : "") + "</p></div>" +
      (tema && qr ? '<div class="vm-a-qr">' + qr + "<small>Teksten til elevene</small></div>" : "") + "</div>";
    if (tema) h += '<p class="vm-a-lenke"><b>Lenke til teksten:</b> ' + esc(temaLenke()) + "</p>";
    h += "<h2>Timeplan</h2>" + blokker().map(b => '<section class="vm-a-blokk"><h3>' + esc(b.tittel) + (b.min ? ' <span class="vm-a-min">' + esc(b.min) + " min</span>" : "") + "</h3>" + avsnittHtml(b.tekst) + "</section>").join("");
    const ferdig = linjer(val("vm-ferdig"));
    if (ferdig.length) h += "<h2>Hvis noen blir ferdige før tiden</h2><ul>" + ferdig.map(l => "<li>" + esc(l.replace(/^[•\-–]\s*/, "")) + "</li>").join("") + "</ul>";
    const prakt = PRAKTISK.map(([id, navn]) => [navn, val(id)]).filter(x => x[1]);
    if (prakt.length) h += "<h2>Praktisk informasjon</h2>" + prakt.map(([n, t]) => '<section class="vm-a-blokk"><h3>' + esc(n) + "</h3>" + avsnittHtml(t) + "</section>").join("");
    if ($("vm-tilbake").checked) h += '<section class="vm-a-tilbake"><h2>Tilbakemelding fra vikaren</h2>' + ["Hvor langt kom klassen?", "Hvem var borte?", "Dette gikk bra", "Dette bør læreren vite"].map(s => '<p class="vm-a-linjetittel">' + s + '</p><div class="vm-a-linjer"></div>').join("") + "</section>";
    if (tema && $("vm-elevark").checked) h += elevark(qr);
    return h;
  }

  function elevark(qr) {
    const av = valgteAvsnitt(), opp = oppgaver();
    const nivaer = [...new Set(opp.map(o => o.n))];
    return '<div class="vm-a-elev"><div class="vm-a-topp"><div><h1>' + esc(tema.tittel) + '</h1><p class="vm-a-fakta"><span>' + esc(datoTekst()) + "</span></p>" +
      "<p>Åpne teksten på Les verden – skann QR-koden eller skriv inn lenken:</p><p class=\"vm-a-lenke\">" + esc(temaLenke()) + "</p></div>" + (qr ? '<div class="vm-a-qr">' + qr + "</div>" : "") + "</div>" +
      (av.length ? "<h2>Les disse avsnittene</h2><ol>" + av.map(a => "<li>" + esc(a.tittel) + "</li>").join("") + "</ol>" : "") +
      (tema.startsporsmal ? "<h2>Tenk først</h2><p>" + esc(ren(tema.startsporsmal)) + "</p>" : "") +
      (opp.length ? "<h2>Oppgaver</h2>" + nivaer.map(n => (nivaer.length > 1 ? "<h3>Nivå " + n + "</h3>" : "") + "<ol>" + opp.filter(o => o.n === n).map(o => "<li>" + esc(o.tekst) + (o.partner ? " <i>(med en partner)</i>" : "") + "</li>").join("") + "</ol>").join("") : "") +
      "<h2>Exit-lapp</h2><p>Tre ting jeg lærte · To ord jeg lærte · Ett spørsmål jeg har</p></div>";
  }

  function tekst() {
    const ut = ["VIKARMAPPE" + (val("vm-klasse") ? " – " + val("vm-klasse") : ""), [datoTekst(), val("vm-tid"), val("vm-rom") ? "rom " + val("vm-rom") : ""].filter(Boolean).join(", ")];
    if (tema) ut.push("Tema: " + tema.tittel, "Lenke: " + temaLenke());
    ut.push("", "TIMEPLAN");
    blokker().forEach(b => ut.push("", b.tittel + (b.min ? " (" + b.min + " min)" : ""), b.tekst));
    const ferdig = val("vm-ferdig"); if (ferdig) ut.push("", "HVIS NOEN BLIR FERDIGE", ferdig);
    PRAKTISK.forEach(([id, navn]) => { if (val(id)) ut.push("", navn.toUpperCase(), val(id)); });
    if (tema && $("vm-elevark").checked) { ut.push("", "OPPGAVER TIL ELEVENE"); oppgaver().forEach((o, i) => ut.push((i + 1) + ". " + o.tekst + (o.partner ? " (med en partner)" : ""))); }
    if (val("vm-larer")) ut.push("", "Hilsen " + val("vm-larer"));
    return ut.join("\n");
  }

  let qrSvg = "", qrFor = "";
  async function lagQR() {
    const l = temaLenke();
    if (!l) { qrSvg = ""; qrFor = ""; return; }
    if (l === qrFor) return;
    try {
      if (!window.qrcode) await LV.lastSkript("assets/vendor/qrcode.js");
      const q = window.qrcode(0, "M"); q.addData(l); q.make();
      qrSvg = q.createSvgTag({ cellSize: 4, margin: 2, scalable: true }); qrFor = l;
    } catch (e) { qrSvg = ""; }
  }

  let ventForhand = null;
  function forhand() {
    clearTimeout(ventForhand);
    ventForhand = setTimeout(async () => {
      let sum = 0; DELER.forEach(([k]) => { sum += +val("vm-m-" + k) || 0; });
      const okt = +$("vm-okt").value, el = $("vm-sum");
      if (el) { el.textContent = sum + " av " + okt + " min"; el.classList.toggle("vm-over", sum > okt); }
      await lagQR();
      $("vm-forhand").innerHTML = '<div class="vm-ark">' + arkHtml(true) + "</div>";
    }, 150);
  }

  // ---------- Utkast ----------
  function hentData() {
    const d = { tema: $("vm-tema").value, niva: $("vm-niva").value, oppniva: $("vm-oppniva").value, okt: $("vm-okt").value, avsnitt: [...$("vm-avsnittliste").querySelectorAll("input:checked")].map(x => +x.value), felt: {}, valg: {} };
    ["vm-dato", "vm-tid", "vm-klasse", "vm-rom", "vm-larer", "vm-ferdig"].concat(PRAKTISK.map(p => p[0])).concat(DELER.flatMap(([k]) => ["vm-t-" + k, "vm-m-" + k, "vm-x-" + k])).forEach(id => { d.felt[id] = $(id) ? $(id).value : ""; });
    ["vm-qr", "vm-elevark", "vm-tilbake"].forEach(id => { d.valg[id] = $(id).checked; });
    return d;
  }
  async function settData(d) {
    $("vm-okt").value = d.okt || "60";
    $("vm-tema").value = d.tema || "";
    await hentTema(false);
    settNiva(d.niva); $("vm-oppniva").value = d.oppniva || "2";
    if (Array.isArray(d.avsnitt)) $("vm-avsnittliste").querySelectorAll("input").forEach(x => { x.checked = d.avsnitt.includes(+x.value); });
    lagPlan();
    Object.entries(d.felt || {}).forEach(([id, v]) => { if ($(id) && /^vm-/.test(id)) $(id).value = String(v).slice(0, 5000); });
    Object.entries(d.valg || {}).forEach(([id, v]) => { if ($(id)) $(id).checked = !!v; });
    forhand();
    status("✔ Utkastet er åpnet.");
  }

  const CSS = ".vm-a-topp{display:flex;gap:1rem;justify-content:space-between;align-items:flex-start}.vm-a-qr{width:3.4cm;text-align:center;flex:none}.vm-a-qr svg{width:100%;height:auto}.vm-a-qr small{font-size:8pt}" +
    ".vm-a-fakta span{margin-right:1rem;white-space:nowrap}.vm-a-lenke{font-size:9.5pt;word-break:break-all}.vm-a-min{font-weight:400;font-size:10pt;color:#555;margin-left:.4rem}" +
    ".vm-a-blokk{border-left:3px solid #2a6f97;padding:.1rem 0 .1rem .7rem;margin:.5rem 0}.vm-a-linjetittel{font-weight:700;margin:.6rem 0 0}.vm-a-linjer{height:1.7cm;background:repeating-linear-gradient(transparent 0 .82cm,#999 .82cm .85cm)}" +
    ".vm-a-tilbake{break-before:page}.vm-a-elev{break-before:page}";

  document.addEventListener("DOMContentLoaded", side);
})();
