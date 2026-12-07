/* =========================================================
   Les verden – Finn beviset (bevis.html)
   Eleven leser en tekst og tar stilling til påstander:
   Stemmer – Stemmer ikke – Står ikke i teksten. For de to første
   må eleven også klikke på setningen som er beviset.
   bevis.html            → oversikt
   bevis.html?id=<id>    → ferdig oppgave (data/bevis.js)
   bevis.html?lag        → læreren lager sin egen
   bevis.html#d=<data>   → lærerens oppgave, delt som lenke
   Ingenting lagres. Lærerens oppgave ligger i lenken eller i en fil.
   ========================================================= */
(function () {
  const LV = window.LV;
  const $ = id => document.getElementById(id);
  const esc = s => LV.esc(String(s == null ? "" : s));
  const ORD = {
    nb: { ja: "Stemmer", nei: "Stemmer ikke", ikke: "Står ikke i teksten", pastand: "Påstand", av: "av", marker: "Klikk på setningen i teksten som viser det.", sjekk: "Sjekk svaret", neste: "Neste påstand", resultat: "Se resultatet", rett: "Riktig!", feil: "Ikke helt.", bevisOk: "Du fant beviset.", bevisFeil: "Beviset står et annet sted – se den grønne setningen.", bevisMangler: "Du må også klikke på setningen som er beviset.", valgt: "Valgt setning", ingenValgt: "Ingen setning valgt", velgSvar: "Velg et svar først.", tekst: "Teksten", poeng: "poeng", svar: "Ditt svar", riktig: "Riktig svar", bevis: "Beviset", igjen: "Prøv igjen", ikkeTrengs: "Når noe ikke står i teksten, finnes det ikke noe bevis å klikke på.", nummer: "Vis setningsnummer" },
    en: { ja: "True", nei: "False", ikke: "Not given", pastand: "Statement", av: "of", marker: "Click the sentence in the text that shows it.", sjekk: "Check", neste: "Next statement", resultat: "See your result", rett: "Correct!", feil: "Not quite.", bevisOk: "You found the evidence.", bevisFeil: "The evidence is somewhere else – see the green sentence.", bevisMangler: "You also need to click the sentence that is the evidence.", valgt: "Selected sentence", ingenValgt: "No sentence selected", velgSvar: "Choose an answer first.", tekst: "The text", poeng: "points", svar: "Your answer", riktig: "Correct answer", bevis: "Evidence", igjen: "Try again", ikkeTrengs: "When something is not in the text, there is no evidence to click.", nummer: "Show sentence numbers" }
  };
  const hode = t => '<nav class="brodsmuler" aria-label="Brødsmuler"><a href="index.html">Forside</a> › <a href="lesestrategier.html">Lese og skrive</a> › ' + (t ? '<a href="bevis.html">Finn beviset</a> › ' + esc(t) : "Finn beviset") + "</nav>";

  // ---------- Deling: data ↔ lenke ----------
  const b64 = u8 => btoa(String.fromCharCode.apply(null, u8)).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  const fraB64 = s => Uint8Array.from(atob(s.replace(/-/g, "+").replace(/_/g, "/")), c => c.charCodeAt(0));
  async function pakk(obj) {
    const raw = new TextEncoder().encode(JSON.stringify(obj));
    if (window.CompressionStream) {
      const s = new Blob([raw]).stream().pipeThrough(new CompressionStream("deflate-raw"));
      return "z" + b64(new Uint8Array(await new Response(s).arrayBuffer()));
    }
    let bin = ""; for (let i = 0; i < raw.length; i += 8000) bin += String.fromCharCode.apply(null, raw.subarray(i, i + 8000));
    return "u" + btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  }
  async function pakkUt(s) {
    const type = s[0], u8 = fraB64(s.slice(1));
    let tekst;
    if (type === "z") { const st = new Blob([u8]).stream().pipeThrough(new DecompressionStream("deflate-raw")); tekst = await new Response(st).text(); }
    else tekst = new TextDecoder().decode(u8);
    return gyldig(JSON.parse(tekst));
  }
  function gyldig(d) {
    if (!d || !Array.isArray(d.tekst) || !Array.isArray(d.pastander)) throw new Error("ugyldig");
    const n = [].concat(...d.tekst).length;
    return {
      egen: true, sp: d.sp === "en" ? "en" : "nb", tittel: String(d.tittel || "Finn beviset").slice(0, 120), ingress: String(d.ingress || "").slice(0, 400),
      tekst: d.tekst.slice(0, 40).map(a => (Array.isArray(a) ? a : []).slice(0, 40).map(x => String(x).slice(0, 800))),
      pastander: d.pastander.slice(0, 30).map(p => ({ p: String(p.p || "").slice(0, 400), s: ["ja", "nei", "ikke"].includes(p.s) ? p.s : "ja", b: (Array.isArray(p.b) ? p.b : []).map(Number).filter(i => i >= 0 && i < n), f: String(p.f || "").slice(0, 600) }))
    };
  }

  // Del en tekst i avsnitt og setninger
  function delOpp(tekst) {
    const fork = /(?:\b(?:bl\.a|f\.eks|ca|nr|osv|mfl|m\.fl|dvs|evt|kl|jf|St|Mr|Mrs|Ms|Dr|Prof|e\.g|i\.e|etc|vs|no))\.$/i;
    return String(tekst).replace(/\r/g, "").split(/\n\s*\n/).map(a => a.replace(/\s+/g, " ").trim()).filter(Boolean).map(a => {
      const deler = a.split(/(?<=[.!?…]["»”’)]?)\s+(?=["«“‘(]?[A-ZÆØÅÄÖÜ0-9])/u), ut = [];
      deler.forEach(d => { if (ut.length && (fork.test(ut[ut.length - 1]) || /\b\d{1,2}\.$/.test(ut[ut.length - 1]) && /^[a-zæøå]/.test(d))) ut[ut.length - 1] += " " + d; else ut.push(d); });
      return ut;
    });
  }

  // ---------- Oversikt ----------
  function oversikt() {
    document.title = "Finn beviset – " + (LV.config ? LV.config.navn : "Les verden");
    const kort = o => '<li><a class="fo-kort" href="bevis.html?id=' + o.id + '" style="--fo-a:var(--' + (o.sp === "en" ? "engelsk" : "samfunnsfag") + ')"><span class="fo-kort-topp"><span class="fo-ikon" aria-hidden="true">' + o.ikon + "</span><span>" + (o.sp === "en" ? "Engelsk" : "Samfunnsfag") + " · " + o.trinn + '. trinn</span></span><strong' + (o.sp === "en" ? ' lang="en"' : "") + ">" + esc(o.tittel) + "</strong><span" + (o.sp === "en" ? ' lang="en"' : "") + ">" + esc(o.ingress) + '</span><span class="fo-trinn">' + o.pastander.length + " påstander</span></a></li>";
    $("innhold").innerHTML = hode() +
      '<header class="sidehode"><p class="overlinje">Nærlesing · tekstbelegg</p><h1>🔎 Finn beviset</h1><p class="ingress">Stemmer det, stemmer det ikke – eller står det ikke i teksten? Les nøye, ta stilling til påstandene og pek på setningen som beviser svaret ditt.</p></header>' +
      '<div class="fb-slik"><p><strong>Slik gjør du:</strong> For hver påstand velger du ett av tre svar. Velger du «Stemmer» eller «Stemmer ikke», må du også klikke på setningen i teksten som viser det. Det vanskeligste er ofte å se at noe <em>ikke</em> står i teksten – selv om det kanskje er sant.</p></div>' +
      "<h2>Samfunnsfag</h2>" + '<ul class="fo-liste">' + LV.bevis.filter(o => o.sp === "nb").map(kort).join("") + "</ul>" +
      "<h2>Engelsk</h2>" + '<ul class="fo-liste">' + LV.bevis.filter(o => o.sp === "en").map(kort).join("") + "</ul>" +
      '<section class="le-del fb-laerer" aria-labelledby="fb-lh"><h2 id="fb-lh">👩‍🏫 For læreren: lag din egen</h2><p>Lim inn en tekst fra temaet dere jobber med, skriv påstandene og marker beviset. Du får en lenke du kan dele med elevene – teksten og påstandene ligger i selve lenken, så ingenting lagres noe sted. Du kan også lagre oppgaven som fil og åpne den igjen senere.</p><p><a class="knapp hoved" href="bevis.html?lag">✏️ Lag en oppgave</a></p>' +
      '<p class="fo-merk">Tips: Bra påstander kan omformulere teksten (så elevene ikke bare leter etter like ord), blande sammen to setninger, eller si noe som er sant i virkeligheten, men som ikke står i teksten.</p></section>';
  }

  // ---------- Spill ----------
  let O = null, S = null, nr = 0, valgtSvar = null, valgtSetn = null, sjekket = false, svar = [], visNr = true;
  function start(o) {
    O = o; S = [].concat(...o.tekst); nr = 0; svar = []; valgtSvar = null; valgtSetn = null; sjekket = false;
    const W = ORD[o.sp], lang = o.sp === "en" ? ' lang="en"' : "";
    document.title = o.tittel + " – Finn beviset";
    let i = 0;
    const tekstHtml = o.tekst.map(a => "<p>" + a.map(s => { const n = i++; return '<button type="button" class="fb-s" data-s="' + n + '" aria-pressed="false"><span class="fb-nr" aria-hidden="true">' + (n + 1) + "</span>" + esc(s) + "</button>"; }).join(" ") + "</p>").join("");
    const tema = o.tema && (LV.temaer || []).find(t => t.id === o.tema);
    $("innhold").innerHTML = hode(o.tittel) +
      '<header class="sidehode"><p class="overlinje">Finn beviset' + (o.egen ? " · lærerens oppgave" : " · " + (o.sp === "en" ? "engelsk" : "samfunnsfag") + ", " + o.trinn + ". trinn") + "</p><h1" + lang + ">" + esc(o.tittel) + "</h1>" + (o.ingress ? '<p class="ingress"' + lang + ">" + esc(o.ingress) + "</p>" : "") + "</header>" +
      '<div class="fb-oppsett"><article class="fb-tekst' + (visNr ? "" : " fb-utennr") + '" id="fb-tekst" aria-labelledby="fb-th"' + lang + '><div class="fb-tekstopp"><h2 id="fb-th">' + W.tekst + '</h2><label class="fb-nrvalg"><input type="checkbox" id="fb-visnr"' + (visNr ? " checked" : "") + "> " + W.nummer + "</label></div>" + tekstHtml +
      (tema ? '<p class="fb-kilde"><a href="tema.html?id=' + tema.id + '">' + (o.sp === "en" ? "Read more: " : "Les mer: ") + esc(tema.tittel) + "</a></p>" : "") + "</article>" +
      '<div class="fb-panel" id="fb-panel"' + lang + "></div></div>";
    $("fb-tekst").addEventListener("click", e => {
      const b = e.target.closest(".fb-s"); if (!b || sjekket) return;
      valgtSetn = valgtSetn === +b.dataset.s ? null : +b.dataset.s; merkTekst(); oppdaterValgt();
    });
    $("fb-visnr").addEventListener("change", e => { visNr = e.target.checked; $("fb-tekst").classList.toggle("fb-utennr", !visNr); });
    panel();
  }
  function merkTekst(vis) {
    document.querySelectorAll(".fb-s").forEach(b => {
      const n = +b.dataset.s;
      b.setAttribute("aria-pressed", n === valgtSetn);
      b.classList.toggle("fb-bevis", !!vis && vis.includes(n));
      b.classList.toggle("fb-galt", !!vis && n === valgtSetn && !vis.includes(n));
      b.disabled = sjekket;
    });
  }
  function oppdaterValgt() {
    const el = $("fb-valgt"); if (!el) return; const W = ORD[O.sp];
    el.innerHTML = valgtSetn == null ? '<span class="fb-dempet">' + W.ingenValgt + "</span>" : "<strong>" + W.valgt + " (" + (valgtSetn + 1) + "):</strong> «" + esc(S[valgtSetn]) + "»";
  }
  function panel() {
    const W = ORD[O.sp], p = O.pastander[nr];
    if (!p) return resultat();
    $("fb-panel").innerHTML = '<p class="fb-teller">' + W.pastand + " " + (nr + 1) + " " + W.av + " " + O.pastander.length + "</p>" +
      '<div class="fb-fremdrift" aria-hidden="true">' + O.pastander.map((_, i) => '<span class="' + (i < nr ? (svar[i].poeng === svar[i].maks ? "fb-pr" : "fb-pf") : i === nr ? "fb-pn" : "") + '"></span>').join("") + "</div>" +
      '<h2 class="fb-pastand" id="fb-ph" tabindex="-1">«' + esc(p.p) + "»</h2>" +
      '<div class="fb-valg" role="radiogroup" aria-labelledby="fb-ph">' + ["ja", "nei", "ikke"].map(k => '<button type="button" role="radio" class="fb-v fb-v-' + k + '" data-v="' + k + '" aria-checked="' + (valgtSvar === k) + '"' + (sjekket ? " disabled" : "") + ">" + (k === "ja" ? "✔ " : k === "nei" ? "✘ " : "∅ ") + W[k] + "</button>").join("") + "</div>" +
      '<p class="fb-instr" id="fb-instr">' + (valgtSvar === "ikke" ? W.ikkeTrengs : W.marker) + "</p>" +
      '<p class="fb-valgt" id="fb-valgt" aria-live="polite"></p>' +
      '<div id="fb-tilbake" aria-live="polite"></div>' +
      '<div class="mu-knapper"><button type="button" class="knapp hoved" id="fb-sjekk"' + (sjekket ? " hidden" : "") + ">" + W.sjekk + "</button></div>";
    oppdaterValgt(); merkTekst();
    $("fb-panel").onclick = e => {
      const v = e.target.closest("[data-v]");
      if (v && !sjekket) { valgtSvar = v.dataset.v; document.querySelectorAll(".fb-v").forEach(x => x.setAttribute("aria-checked", x === v)); $("fb-instr").textContent = valgtSvar === "ikke" ? W.ikkeTrengs : W.marker; return; }
      if (e.target.id === "fb-sjekk") sjekk();
      if (e.target.id === "fb-neste") { nr++; valgtSvar = null; valgtSetn = null; sjekket = false; panel(); const h = $("fb-ph"); if (h) h.focus(); else { const r = $("fb-rh"); if (r) r.focus(); } }
    };
    // Piltaster i svarvalget
    $("fb-panel").querySelector(".fb-valg").addEventListener("keydown", e => {
      if (!/Arrow(Left|Right|Up|Down)/.test(e.key)) return; e.preventDefault();
      const kn = [...document.querySelectorAll(".fb-v")], i = kn.indexOf(document.activeElement), n = kn[(i + (/Right|Down/.test(e.key) ? 1 : 2)) % 3];
      n.focus(); n.click();
    });
  }
  function sjekk() {
    const W = ORD[O.sp], p = O.pastander[nr];
    if (!valgtSvar) { $("fb-tilbake").innerHTML = '<p class="fb-mangler">' + W.velgSvar + "</p>"; return; }
    if (valgtSvar !== "ikke" && valgtSetn == null) { $("fb-tilbake").innerHTML = '<p class="fb-mangler">' + W.bevisMangler + "</p>"; return; }
    sjekket = true;
    const svarRett = valgtSvar === p.s;
    const trengerBevis = p.s !== "ikke";
    const bevisRett = trengerBevis ? p.b.includes(valgtSetn) : true;
    const maks = trengerBevis ? 2 : 1, poeng = (svarRett ? 1 : 0) + (trengerBevis && svarRett && bevisRett ? 1 : 0);
    svar.push({ svar: valgtSvar, setn: valgtSetn, poeng: poeng, maks: maks });
    document.querySelectorAll(".fb-v").forEach(x => { x.disabled = true; if (x.dataset.v === p.s) x.classList.add("fb-riktig"); else if (x.dataset.v === valgtSvar) x.classList.add("fb-feilvalg"); });
    merkTekst(p.b);
    const forste = p.b.length ? document.querySelector('.fb-s[data-s="' + p.b[0] + '"]') : null;
    if (forste && window.matchMedia("(max-width: 62rem)").matches === false) forste.scrollIntoView({ block: "nearest", behavior: "smooth" });
    $("fb-sjekk").hidden = true;
    $("fb-tilbake").innerHTML = '<div class="fb-svarboks ' + (poeng === maks ? "fb-ok" : "fb-nei") + '"><p><strong>' + (svarRett ? W.rett : W.feil) + "</strong> " + (svarRett ? "" : W.riktig + ": <strong>" + W[p.s] + "</strong>. ") +
      (svarRett && trengerBevis ? (bevisRett ? W.bevisOk : W.bevisFeil) : "") + "</p>" + (p.f ? "<p>" + esc(p.f) + "</p>" : "") +
      '<p class="fb-poeng">+' + poeng + " / " + maks + " " + W.poeng + '</p><button type="button" class="knapp hoved" id="fb-neste">' + (nr + 1 < O.pastander.length ? W.neste : W.resultat) + "</button></div>";
    $("fb-neste").focus();
  }
  function resultat() {
    const W = ORD[O.sp], sum = svar.reduce((a, s) => a + s.poeng, 0), maks = svar.reduce((a, s) => a + s.maks, 0);
    valgtSetn = null; sjekket = false; merkTekst();
    $("fb-panel").innerHTML = '<h2 id="fb-rh" tabindex="-1">' + (O.sp === "en" ? "Your result" : "Resultatet ditt") + '</h2><p class="fb-stor">' + sum + " / " + maks + " " + W.poeng + "</p>" +
      '<ol class="fb-res">' + O.pastander.map((p, i) => { const s = svar[i]; return '<li class="' + (s.poeng === s.maks ? "fb-ok" : "fb-nei") + '"><span class="fb-res-p">«' + esc(p.p) + "»</span><span>" + W.svar + ": " + W[s.svar] + (s.svar !== p.s ? " · " + W.riktig + ": " + W[p.s] : "") + (p.b.length ? " · " + W.bevis + ": " + p.b.map(b => b + 1).join(", ") : "") + "</span></li>"; }).join("") + "</ol>" +
      '<p class="fb-dempet">' + (O.sp === "en" ? "Talk about it: Which statements were hardest? Why is «Not given» different from «False»?" : "Snakk sammen: Hvilke påstander var vanskeligst? Hva er forskjellen på «Stemmer ikke» og «Står ikke i teksten»?") + "</p>" +
      '<div class="mu-knapper"><button type="button" class="knapp hoved" id="fb-igjen">' + W.igjen + '</button><a class="knapp" href="bevis.html">' + (O.sp === "en" ? "More tasks" : "Flere oppgaver") + "</a></div>";
    $("fb-igjen").onclick = () => { start(O); $("fb-ph").focus(); };
  }

  // ---------- Lærerens verktøy ----------
  let L = { tittel: "", ingress: "", sp: "nb", raatekst: "", tekst: [], pastander: [] }, aktivP = 0;
  function lag() {
    document.title = "Lag Finn beviset – " + (LV.config ? LV.config.navn : "Les verden");
    $("innhold").innerHTML = hode("Lag en oppgave") +
      '<header class="sidehode"><p class="overlinje">For læreren</p><h1>✏️ Lag «Finn beviset»</h1><p class="ingress">1) Lim inn teksten. 2) Skriv påstandene og velg riktig svar. 3) Klikk på setningen som er beviset. 4) Del lenken med elevene.</p></header>' +
      '<div class="fb-lag">' +
      '<section class="fb-lagdel" aria-labelledby="fb-l1"><h2 id="fb-l1">1. Teksten</h2>' +
      '<div class="fb-rad"><label for="fb-ltittel">Tittel</label><input type="text" id="fb-ltittel" class="cs-felt" maxlength="120"></div>' +
      '<div class="fb-rad"><label for="fb-lingress">Kort innledning (valgfritt)</label><input type="text" id="fb-lingress" class="cs-felt" maxlength="400"></div>' +
      '<div class="fb-rad"><span id="fb-lsp">Språk</span><span class="kk-segment" role="group" aria-labelledby="fb-lsp"><button type="button" data-sp="nb">Norsk</button><button type="button" data-sp="en">Engelsk</button></span></div>' +
      '<div class="fb-rad"><label for="fb-ltekst">Tekst – lag tomme linjer mellom avsnittene</label><textarea id="fb-ltekst" class="cs-felt" rows="10"></textarea></div>' +
      '<p class="fb-dempet" id="fb-lstat"></p></section>' +
      '<section class="fb-lagdel" aria-labelledby="fb-l2"><h2 id="fb-l2">2. Påstandene</h2><div id="fb-lpast"></div>' +
      '<div class="mu-knapper"><button type="button" class="knapp" data-l="ny">＋ Ny påstand</button></div></section>' +
      '<section class="fb-lagdel" aria-labelledby="fb-l3"><h2 id="fb-l3">3. Marker beviset</h2><p class="fb-dempet" id="fb-lhint"></p><div class="fb-tekst fb-lagtekst" id="fb-lsetn"></div></section>' +
      '<section class="fb-lagdel" aria-labelledby="fb-l4"><h2 id="fb-l4">4. Del</h2>' +
      '<div class="mu-knapper"><button type="button" class="knapp hoved" data-l="kopier">🔗 Kopier elevlenke</button><button type="button" class="knapp" data-l="prov">▶ Prøv som elev</button><button type="button" class="knapp" data-l="lagre">💾 Lagre som fil</button><button type="button" class="knapp" data-l="apne">📂 Åpne fil</button></div>' +
      '<p class="kk-melding" id="fb-lmeld" role="status"></p>' +
      '<p class="rv-merk">Teksten og påstandene ligger i lenken. Ingenting lagres på nettstedet. Lange tekster gir lange lenker – del lenken i Teams, Classroom eller lignende. Bruk bare tekster du har lov til å dele med elevene.</p></section>' +
      '<input type="file" id="fb-lfil" accept=".json,application/json" class="skjult-visuelt" tabindex="-1" aria-hidden="true"></div>';
    $("fb-ltittel").value = L.tittel; $("fb-lingress").value = L.ingress; $("fb-ltekst").value = L.raatekst;
    spKnapper(); tegnPast(); tegnSetn();
    $("fb-ltittel").addEventListener("input", e => { L.tittel = e.target.value; });
    $("fb-lingress").addEventListener("input", e => { L.ingress = e.target.value; });
    let tid = null;
    $("fb-ltekst").addEventListener("input", e => { L.raatekst = e.target.value; clearTimeout(tid); tid = setTimeout(() => { nyTekst(); }, 400); });
    $("fb-lfil").addEventListener("change", e => {
      const f = e.target.files[0]; e.target.value = ""; if (!f) return;
      f.text().then(t => { try { const d = JSON.parse(t); if (d.type !== "les-verden-bevis") throw 0; const g = gyldig(d); L = { tittel: g.tittel, ingress: g.ingress, sp: g.sp, tekst: g.tekst, raatekst: g.tekst.map(a => a.join(" ")).join("\n\n"), pastander: g.pastander }; aktivP = 0; lag(); melding("Oppgaven er åpnet."); } catch (x) { melding("Filen kunne ikke leses som en Finn beviset-oppgave."); } });
    });
    if (lag.koblet) { if (!L.pastander.length) { L.pastander.push(nyP()); tegnPast(); } return; }
    lag.koblet = true;
    $("innhold").addEventListener("click", lagKlikk);
    $("innhold").addEventListener("input", e => {
      const t = e.target, i = t.dataset.pi; if (i == null) return;
      if (t.dataset.felt === "p") L.pastander[i].p = t.value; else if (t.dataset.felt === "f") L.pastander[i].f = t.value;
    });
    $("innhold").addEventListener("focusin", e => { const k = e.target.closest("[data-pk]"); if (k && +k.dataset.pk !== aktivP) { aktivP = +k.dataset.pk; document.querySelectorAll(".fb-pkort").forEach(x => x.classList.toggle("fb-aktivp", +x.dataset.pk === aktivP)); tegnSetn(); } });
    if (!L.pastander.length) { L.pastander.push(nyP()); tegnPast(); }
  }
  const nyP = () => ({ p: "", s: "ja", b: [], f: "" });
  function melding(t) { const m = $("fb-lmeld"); if (m) m.textContent = t; }
  function spKnapper() { document.querySelectorAll("[data-sp]").forEach(b => b.setAttribute("aria-pressed", b.dataset.sp === L.sp)); }
  function nyTekst() {
    const gammel = [].concat(...L.tekst);
    L.tekst = delOpp(L.raatekst);
    const ny = [].concat(...L.tekst);
    // Prøv å beholde bevisene når teksten endres litt
    L.pastander.forEach(p => { p.b = p.b.map(i => ny.indexOf(gammel[i])).filter(i => i >= 0); });
    tegnSetn(); tegnPast();
  }
  function tegnPast() {
    const el = $("fb-lpast"); if (!el) return;
    const fokusId = document.activeElement && document.activeElement.id;
    const S = [].concat(...L.tekst);
    el.innerHTML = L.pastander.map((p, i) => '<div class="fb-pkort' + (i === aktivP ? " fb-aktivp" : "") + '" data-pk="' + i + '"><div class="fb-ptopp"><strong>Påstand ' + (i + 1) + '</strong><button type="button" class="kk-ikonknapp" data-l="slett" data-i="' + i + '" aria-label="Slett påstand ' + (i + 1) + '">✕</button></div>' +
      '<label class="skjult-visuelt" for="fb-p' + i + '">Påstand ' + (i + 1) + '</label><textarea id="fb-p' + i + '" class="cs-felt" rows="2" data-pi="' + i + '" data-felt="p" placeholder="Skriv en påstand om teksten">' + esc(p.p) + "</textarea>" +
      '<span class="kk-segment fb-lsvar" role="group" aria-label="Riktig svar for påstand ' + (i + 1) + '">' + ["ja", "nei", "ikke"].map(k => '<button type="button" data-l="svar" data-i="' + i + '" data-v="' + k + '" aria-pressed="' + (p.s === k) + '">' + ORD[L.sp][k] + "</button>").join("") + "</span>" +
      '<p class="fb-lbevis">' + (p.s === "ikke" ? "Ingen bevis trengs." : p.b.length ? "Bevis: " + p.b.map(b => "setning " + (b + 1) + (S[b] ? " («" + esc(S[b].slice(0, 50)) + (S[b].length > 50 ? "…" : "") + "»)" : "")).join(", ") : '<span class="fb-mangel">Velg påstanden og klikk på beviset i teksten under.</span>') + "</p>" +
      '<label class="skjult-visuelt" for="fb-f' + i + '">Forklaring til påstand ' + (i + 1) + '</label><input type="text" id="fb-f' + i + '" class="cs-felt" data-pi="' + i + '" data-felt="f" placeholder="Forklaring som vises etter svaret (valgfritt)" value="' + esc(p.f) + '"></div>').join("");
    if (fokusId && $(fokusId)) $(fokusId).focus();
  }
  function tegnSetn() {
    const el = $("fb-lsetn"); if (!el) return;
    const p = L.pastander[aktivP];
    $("fb-lhint").textContent = !L.tekst.length ? "Lim inn en tekst først." : !p ? "Lag en påstand først." : p.s === "ikke" ? "Påstand " + (aktivP + 1) + " står ikke i teksten – da trengs ikke noe bevis." : "Klikk på setningen(e) som beviser påstand " + (aktivP + 1) + ". Klikk igjen for å fjerne.";
    let n = 0;
    el.innerHTML = L.tekst.map(a => "<p>" + a.map(s => { const i = n++; const er = p && p.b.includes(i); return '<button type="button" class="fb-s' + (er ? " fb-bevis" : "") + '" data-l="bevis" data-s="' + i + '" aria-pressed="' + er + '"' + (p && p.s !== "ikke" ? "" : " disabled") + '><span class="fb-nr" aria-hidden="true">' + (i + 1) + "</span>" + esc(s) + "</button>"; }).join(" ") + "</p>").join("");
    const st = $("fb-lstat"); if (st) st.textContent = L.tekst.length ? L.tekst.length + " avsnitt, " + n + " setninger. Sjekk under at setningene er delt riktig – bruk punktum der én setning slutter." : "";
  }
  async function lenke() {
    const d = data();
    return location.origin + location.pathname + "#d=" + await pakk(d);
  }
  function data() { return { type: "les-verden-bevis", versjon: 1, tittel: L.tittel || "Finn beviset", ingress: L.ingress, sp: L.sp, tekst: L.tekst, pastander: L.pastander.filter(p => p.p.trim()) }; }
  function sjekkKlar() {
    const d = data();
    if (!d.tekst.length) return "Lim inn en tekst først.";
    if (!d.pastander.length) return "Skriv minst én påstand.";
    const u = d.pastander.findIndex(p => p.s !== "ikke" && !p.b.length);
    if (u >= 0) return "Påstand " + (L.pastander.indexOf(d.pastander[u]) + 1) + " mangler bevis. Velg påstanden og klikk på setningen i teksten.";
    return "";
  }
  async function lagKlikk(e) {
    const b = e.target.closest("[data-l], [data-sp]"); if (!b || b.disabled) return;
    if (b.dataset.sp) { L.sp = b.dataset.sp; spKnapper(); tegnPast(); return; }
    const a = b.dataset.l, i = +b.dataset.i;
    if (a === "ny") { L.pastander.push(nyP()); aktivP = L.pastander.length - 1; tegnPast(); tegnSetn(); $("fb-p" + aktivP).focus(); }
    else if (a === "slett") { L.pastander.splice(i, 1); aktivP = Math.max(0, Math.min(aktivP, L.pastander.length - 1)); tegnPast(); tegnSetn(); fokusTil('[data-l="ny"]'); }
    else if (a === "svar") { aktivP = i; L.pastander[i].s = b.dataset.v; if (b.dataset.v === "ikke") L.pastander[i].b = []; tegnPast(); tegnSetn(); fokusTil('[data-l="svar"][data-i="' + i + '"][data-v="' + b.dataset.v + '"]'); }
    else if (a === "bevis") { const p = L.pastander[aktivP]; if (!p) return; const s = +b.dataset.s; p.b = p.b.includes(s) ? p.b.filter(x => x !== s) : p.b.concat(s).sort((x, y) => x - y); tegnSetn(); tegnPast(); fokusTil('[data-l="bevis"][data-s="' + s + '"]'); }
    else if (a === "kopier" || a === "prov") {
      const feil = sjekkKlar(); if (feil) { melding(feil); return; }
      const url = await lenke();
      if (a === "prov") { window.open(url, "_blank", "noopener"); return; }
      try { await navigator.clipboard.writeText(url); melding("Lenken er kopiert (" + url.length + " tegn). Lim den inn der elevene finner den."); }
      catch (x) { melding("Kunne ikke kopiere automatisk. Merk og kopier lenken: " + url); }
    }
    else if (a === "lagre") {
      const d = data(), el = document.createElement("a");
      el.href = URL.createObjectURL(new Blob([JSON.stringify(d, null, 1)], { type: "application/json" }));
      el.download = "finn-beviset-" + (d.tittel || "oppgave").toLowerCase().replace(/[^a-z0-9æøå]+/g, "-").replace(/^-|-$/g, "").slice(0, 40) + ".json";
      document.body.appendChild(el); el.click(); el.remove(); setTimeout(() => URL.revokeObjectURL(el.href), 4000);
      melding("Oppgaven er lagret som fil.");
    }
    else if (a === "apne") $("fb-lfil").click();
  }
  function fokusTil(sel) { const x = document.querySelector(sel); if (x) x.focus(); }

  // ---------- Start ----------
  async function init() {
    const q = new URLSearchParams(location.search), h = location.hash;
    if (h.startsWith("#d=")) {
      try { start(await pakkUt(h.slice(3))); }
      catch (e) { $("innhold").innerHTML = hode() + '<p class="rv-feil">Lenken ser ut til å være ødelagt eller ufullstendig. Be læreren sende den på nytt.</p><p><a href="bevis.html">Til Finn beviset</a></p>'; }
      return;
    }
    if (q.has("lag")) return lag();
    const o = q.get("id") && LV.bevis.find(x => x.id === q.get("id"));
    if (o) start(o); else oversikt();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
