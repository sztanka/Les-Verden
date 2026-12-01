/* =========================================================
   Les verden – Stasjonsundervisning (stasjoner.html)
   Planlegg en økt med 3–6 stasjoner:
   - velg tema og stasjonstyper – oppgavene fylles ut fra temaet
   - rotasjonsplan med klokkeslett (grupper bytter stasjon hver runde)
   - utskrift: stasjonskort (ett A4 per stasjon, med QR-kode),
     rotasjonsplan og elevark
   - tavlevisning med nedtelling, hvilken gruppe som er hvor,
     og signal når det er tid for å bytte
   stasjoner.html?tema=<id>&antall=4&min=12
   Ingenting lagres i nettleseren. Utkast kan lagres som fil.
   ========================================================= */
(function () {
  const LV = window.LV;
  const $ = id => document.getElementById(id);
  const esc = s => LV.esc(String(s == null ? "" : s));
  const ren = s => String(typeof s === "string" ? s : (s && s.tekst) || "").replace(/\*\*/g, "").replace(/\[\[([^\]|]+)(?:\|[^\]]+)?\]\]/g, "$1").replace(/\s+/g, " ").trim();
  const FARGER = ["#2a6f97", "#a34c17", "#22694a", "#6b4aa0", "#835f07", "#9e1c1c"];

  // Stasjonstyper. lag(tema, en) gir { oppgave, utstyr, lenke }
  const TYPER = {
    les: { ikon: "📖", navn: "Lesestasjon", lag: (t, en, nr) => {
      const av = t ? t.avsnitt.slice(nr * 2 % Math.max(1, t.avsnitt.length - 1), nr * 2 % Math.max(1, t.avsnitt.length - 1) + 2) : [];
      return { oppgave: t ? (en ? "Read these sections of «" + t.tittel + "»:\n" : "Les disse avsnittene i «" + t.tittel + "»:\n") + av.map(a => "• " + a.tittel).join("\n") + (en ? "\nAfter reading: Each person says one thing they learned. Agree on the most important point and write it down." : "\nEtter lesingen: Alle sier én ting de lærte. Bli enige om det viktigste, og skriv det ned.") : "Les teksten. Alle sier én ting de lærte. Bli enige om det viktigste, og skriv det ned.",
        utstyr: en ? "PC or tablet, notebook" : "PC eller nettbrett, skrivebok", lenke: t ? "tema.html?id=" + t.id : "" };
    } },
    begrep: { ikon: "🧩", navn: "Begrepsstasjon", lag: (t, en) => ({
      oppgave: en ? "Play memory with the term cards. Before you keep a pair, explain the term in your own words. If the group agrees, you keep the pair." : "Spill memory med begrepskortene. Før du får beholde et par, må du forklare begrepet med egne ord. Er gruppa enig, får du paret.",
      utstyr: en ? "Term cards (print them with the Card maker)" : "Begrepskort (skriv dem ut med Kortmakeren)", lenke: t ? "kortmaker.html?tema=" + t.id + "&type=memory" : "kortmaker.html?type=memory" }) },
    tidslinje: { ikon: "📅", navn: "Tidslinjestasjon", lag: (t, en) => ({
      oppgave: en ? "Put the timeline cards in the right order without looking at the back. Turn them over and check. Which event do you think was the most important? Why?" : "Legg tidslinjekortene i riktig rekkefølge uten å se på baksiden. Snu kortene og sjekk. Hvilken hendelse mener dere var viktigst? Hvorfor?",
      utstyr: en ? "Timeline cards (Card maker → Timeline, double-sided)" : "Tidslinjekort (Kortmakeren → Tidslinje, tosidige kort)", lenke: t ? "kortmaker.html?tema=" + t.id + "&type=tosidig" : "kortmaker.html" }) },
    bilde: { ikon: "🖼️", navn: "Bildestasjon", lag: (t, en) => ({
      oppgave: en ? "Look closely at the picture. Use See – Think – Wonder:\n• What do you see?\n• What do you think is going on?\n• What do you wonder about?\nWrite at least two sentences for each." : "Se nøye på bildet. Bruk Se – tenk – undre:\n• Hva ser du?\n• Hva tror du skjer?\n• Hva lurer du på?\nSkriv minst to setninger til hver.",
      utstyr: en ? "PC or tablet (or a printed picture)" : "PC eller nettbrett (eller et utskrevet bilde)", lenke: t ? "tenkerutiner.html?rutine=se-tenk-undre&tema=" + t.id : "tenkerutiner.html" }) },
    skriv: { ikon: "✍️", navn: "Skrivestasjon", lag: (t, en) => {
      const gruppe = /\b(dere|deres|sammen med|sidemannen|gruppa|gruppen|partner|klassen|together|your group|in pairs|in groups|your partner|the class)\b/i;
      const o = t && t.oppgaver ? [2, 3, 1].map(n => (t.oppgaver[n] || {}).diskuter || []).flat().concat([3, 2].map(n => (t.oppgaver[n] || {}).forsta || []).flat()).find(x => !gruppe.test(ren(x))) : null;
      return { oppgave: (o ? ren(o) + "\n" : (en ? "Answer the task the teacher has written.\n" : "Svar på oppgaven læreren har skrevet.\n")) + (en ? "Write on your own for 8 minutes. Then read your text to a partner." : "Skriv alene i 8 minutter. Les så teksten høyt for en annen i gruppa."), utstyr: en ? "Notebook or PC" : "Skrivebok eller PC", lenke: "" };
    } },
    digital: { ikon: "🎮", navn: "Digital stasjon", lag: (t, en) => ({
      oppgave: en ? "Play «Match up» and «Timeline» on Les verden. Play in pairs and help each other. Write down two words you did not know before." : "Spill «Koble sammen» og «Tidslinje» på Les verden. Spill to og to og hjelp hverandre. Skriv ned to ord dere ikke kunne fra før.",
      utstyr: en ? "PC or tablet" : "PC eller nettbrett", lenke: t ? "spill.html?spill=koble&tema=" + t.id : "spill.html" }) },
    larer: { ikon: "🧑‍🏫", navn: "Lærerstasjon", lag: (t, en) => {
      const q = t && t.oppgaver ? [2, 1, 3].map(n => (t.oppgaver[n] || {}).forsta || []).flat().slice(0, 2).map(ren) : [];
      return { oppgave: (en ? "Talk with the teacher about the topic." : "Samtale med læreren om temaet.") + (q.length ? (en ? " We will talk about:\n" : " Vi snakker om:\n") + q.map(x => "• " + x).join("\n") : ""), utstyr: "", lenke: "" };
    } },
    egen: { ikon: "⭐", navn: "Egen stasjon", lag: () => ({ oppgave: "", utstyr: "", lenke: "" }) }
  };
  const STANDARD = ["les", "begrep", "tidslinje", "skriv", "digital", "larer"];

  let tema = null;
  const D = { antall: 4, min: 12, bytte: 2, start: "", stasjoner: [] };

  function side() {
    document.title = "Stasjonsundervisning – " + (LV.config ? LV.config.navn : "Les verden");
    const temaer = (LV.temaer || []).slice().sort((a, b) => a.fag.localeCompare(b.fag) || a.trinn - b.trinn || a.tittel.localeCompare(b.tittel, "nb"));
    $("innhold").innerHTML = '<nav class="brodsmuler" aria-label="Brødsmuler"><a href="index.html">Forside</a> › <a href="laerer.html">For lærere</a> › Stasjonsundervisning</nav>' +
      '<header class="sidehode"><p class="overlinje">For lærere · i klasserommet</p><h1>🔄 Stasjonsundervisning</h1><p class="ingress">Planlegg en økt der gruppene går fra stasjon til stasjon. Velg tema og stasjoner, så fylles oppgavene ut. Du får rotasjonsplan med klokkeslett, stasjonskort og elevark til utskrift – og en tavlevisning med nedtelling som viser hvor hver gruppe skal.</p></header>' +
      '<section class="vm-del" aria-labelledby="st-h1"><h2 id="st-h1">1. Oppsett</h2><div class="vv-oppsett">' +
      '<label class="cs-felt vv-bred" for="st-tema">Tema<select id="st-tema"><option value="">– Uten tema –</option>' + ["samfunnsfag", "engelsk"].map(f => '<optgroup label="' + (f === "engelsk" ? "Engelsk" : "Samfunnsfag") + '">' + temaer.filter(t => t.fag === f).map(t => '<option value="' + esc(t.id) + '">' + t.trinn + ". trinn – " + esc(t.tittel) + "</option>").join("") + "</optgroup>").join("") + "</select></label>" +
      '<label class="cs-felt" for="st-antall">Antall stasjoner (= antall grupper)<select id="st-antall">' + [3, 4, 5, 6].map(n => "<option" + (n === 4 ? " selected" : "") + ">" + n + "</option>").join("") + "</select></label>" +
      '<label class="cs-felt" for="st-min">Minutter per stasjon<input type="number" id="st-min" min="3" max="40" value="12"></label>' +
      '<label class="cs-felt" for="st-bytte">Minutter til bytte<input type="number" id="st-bytte" min="0" max="5" value="2"></label>' +
      '<label class="cs-felt" for="st-start">Starttid (valgfritt)<input type="time" id="st-start"></label></div>' +
      '<p class="rv-merk" id="st-sum" role="status"></p></section>' +
      '<section class="vm-del" aria-labelledby="st-h2"><h2 id="st-h2">2. Stasjonene</h2><div id="st-liste" class="st-liste"></div>' +
      '<p class="rv-merk">Bytt type for å få et nytt forslag. Alt kan skrives om. Utstyr som kort og skjemaer lager du med Kortmakeren og Skjemabanken.</p></section>' +
      '<section class="vm-del" aria-labelledby="st-h3"><h2 id="st-h3">3. Rotasjonsplan</h2><div id="st-plan" class="st-planvis"></div></section>' +
      '<section class="vm-del" aria-labelledby="st-h4"><h2 id="st-h4">4. Gjennomfør, skriv ut og lagre</h2>' +
      '<p class="mu-knapper"><button type="button" class="knapp hoved" id="st-tavle">🖥️ Start på tavla</button><button type="button" class="knapp" id="st-kort">🖨️ Stasjonskort</button><button type="button" class="knapp" id="st-skrivplan">🖨️ Rotasjonsplan</button><button type="button" class="knapp" id="st-elevark">🖨️ Elevark</button></p>' +
      '<p class="mu-knapper"><button type="button" class="knapp" id="st-lagre">💾 Lagre utkast som fil</button><button type="button" class="knapp" id="st-apne">📂 Åpne utkast</button></p>' +
      '<p class="rv-merk" id="st-status" role="status"></p></section>' +
      '<div class="st-tavle" id="st-tavleflate" hidden></div>';

    $("st-tema").addEventListener("change", () => hentTema(true));
    $("st-antall").addEventListener("change", () => { D.antall = +$("st-antall").value; fyll(false); });
    ["st-min", "st-bytte", "st-start"].forEach(id => $(id).addEventListener("input", () => { D.min = Math.max(1, +$("st-min").value || 1); D.bytte = Math.max(0, +$("st-bytte").value || 0); D.start = $("st-start").value; plan(); }));
    $("st-liste").addEventListener("input", e => { const el = e.target, i = +el.dataset.i; if (isNaN(i) || !el.dataset.f) return; D.stasjoner[i][el.dataset.f] = el.value; if (el.dataset.f === "navn") plan(); });
    $("st-liste").addEventListener("change", e => {
      const el = e.target; if (el.dataset.f !== "type") return;
      const i = +el.dataset.i, ty = TYPER[el.value]; D.stasjoner[i] = Object.assign({ type: el.value, navn: ty.navn }, ty.lag(tema, tema && tema.sprak === "en", i));
      tegnListe(); plan(); const ny = $("st-liste").querySelector('[data-i="' + i + '"][data-f="type"]'); if (ny) ny.focus();
    });
    $("st-tavle").addEventListener("click", startTavle);
    $("st-kort").addEventListener("click", () => skriv("Stasjonskort", stasjonskort()));
    $("st-skrivplan").addEventListener("click", () => skriv("Rotasjonsplan", "<h1>Rotasjonsplan" + (tema ? " – " + esc(tema.tittel) : "") + "</h1>" + planTabell()));
    $("st-elevark").addEventListener("click", () => skriv("Elevark", elevark()));
    $("st-lagre").addEventListener("click", () => { LV.ark.lagre("stasjoner " + (tema ? tema.tittel : ""), "stasjoner", Object.assign({ tema: tema ? tema.id : "" }, D)); status("Utkastet er lastet ned. Åpne det igjen med «Åpne utkast»."); });
    $("st-apne").addEventListener("click", () => LV.ark.apne("stasjoner", async d => {
      $("st-tema").value = (LV.temaer || []).some(t => t.id === d.tema) ? d.tema : ""; await hentTema(false);
      D.antall = Math.min(6, Math.max(3, +d.antall || 4)); D.min = +d.min || 12; D.bytte = d.bytte != null ? +d.bytte : 2; D.start = String(d.start || "").slice(0, 5);
      D.stasjoner = (Array.isArray(d.stasjoner) ? d.stasjoner : []).slice(0, 6).map(s => ({ type: TYPER[s.type] ? s.type : "egen", navn: String(s.navn || "").slice(0, 80), oppgave: String(s.oppgave || "").slice(0, 2000), utstyr: String(s.utstyr || "").slice(0, 300), lenke: String(s.lenke || "").slice(0, 300) }));
      $("st-antall").value = D.antall; $("st-min").value = D.min; $("st-bytte").value = D.bytte; $("st-start").value = D.start;
      fyll(false); status("✔ Utkastet er åpnet.");
    }, status));

    const p = LV.param("antall"); if (/^[3-6]$/.test(p || "")) { D.antall = +p; $("st-antall").value = p; }
    const m = +LV.param("min"); if (m >= 3 && m <= 40) { D.min = m; $("st-min").value = m; }
    const t = LV.param("tema");
    if (t && temaer.some(x => x.id === t)) { $("st-tema").value = t; hentTema(true); } else fyll(true);
  }
  const status = t => { $("st-status").textContent = t; };

  async function hentTema(ny) {
    const id = $("st-tema").value; tema = null;
    if (id) { try { LV.tema = null; await LV.lastSkript("data/temaer/" + encodeURIComponent(id) + ".js"); tema = LV.tema; } catch (e) { status("Fant ikke temaet."); } }
    fyll(ny);
  }
  // Fyll opp eller kutt ned stasjonslista. ny = lag forslag på nytt for alle
  function fyll(ny) {
    const en = tema && tema.sprak === "en";
    if (ny) D.stasjoner = [];
    while (D.stasjoner.length < D.antall) { const i = D.stasjoner.length, k = STANDARD[i] || "egen"; D.stasjoner.push(Object.assign({ type: k, navn: TYPER[k].navn }, TYPER[k].lag(tema, en, i))); }
    D.stasjoner = D.stasjoner.slice(0, D.antall);
    tegnListe(); plan();
  }
  function tegnListe() {
    $("st-liste").innerHTML = D.stasjoner.map((s, i) => '<fieldset class="st-stasjon" style="--st:' + FARGER[i] + '"><legend><span class="st-nr">' + (i + 1) + "</span> Stasjon " + (i + 1) + "</legend>" +
      '<div class="st-rad"><label class="cs-felt" for="st-ty' + i + '">Type<select id="st-ty' + i + '" data-i="' + i + '" data-f="type">' + Object.entries(TYPER).map(([k, v]) => '<option value="' + k + '"' + (k === s.type ? " selected" : "") + ">" + v.ikon + " " + v.navn + "</option>").join("") + "</select></label>" +
      '<label class="cs-felt" for="st-na' + i + '">Navn på stasjonen<input type="text" id="st-na' + i + '" data-i="' + i + '" data-f="navn" maxlength="60" value="' + esc(s.navn) + '"></label></div>' +
      '<label class="cs-felt" for="st-op' + i + '">Oppgave<textarea id="st-op' + i + '" data-i="' + i + '" data-f="oppgave" rows="' + Math.max(3, String(s.oppgave).split("\n").length + 1) + '">' + esc(s.oppgave) + "</textarea></label>" +
      '<div class="st-rad"><label class="cs-felt" for="st-ut' + i + '">Utstyr<input type="text" id="st-ut' + i + '" data-i="' + i + '" data-f="utstyr" maxlength="200" value="' + esc(s.utstyr) + '"></label>' +
      '<label class="cs-felt" for="st-le' + i + '">Lenke (blir QR-kode på kortet)<input type="text" id="st-le' + i + '" data-i="' + i + '" data-f="lenke" maxlength="300" value="' + esc(s.lenke) + '" placeholder="For eksempel tema.html?id=…"></label></div>' +
      (s.lenke && !/^https?:/.test(s.lenke) ? '<p class="st-lenkeinfo"><a href="' + esc(s.lenke) + '" target="_blank" rel="noopener">Åpne lenken ↗</a></p>' : "") + "</fieldset>").join("");
  }

  // ---------- Rotasjon ----------
  const stasjonFor = (g, r) => (g + r) % D.antall; // gruppe g (0-basert) i runde r
  function klokke(minFraStart) {
    if (!D.start) return "";
    const [h, m] = D.start.split(":").map(Number); if (isNaN(h)) return "";
    const t = h * 60 + m + minFraStart; return String(Math.floor(t / 60) % 24).padStart(2, "0") + "." + String(t % 60).padStart(2, "0");
  }
  const rundeStart = r => r * (D.min + D.bytte);
  function planTabell() {
    const n = D.antall;
    return '<table class="st-tabell"><thead><tr><th scope="col">Runde</th>' + (D.start ? '<th scope="col">Tid</th>' : "") + Array.from({ length: n }, (_, g) => '<th scope="col">Gruppe ' + (g + 1) + "</th>").join("") + "</tr></thead><tbody>" +
      Array.from({ length: n }, (_, r) => "<tr><th scope=\"row\">" + (r + 1) + "</th>" + (D.start ? "<td>" + klokke(rundeStart(r)) + "–" + klokke(rundeStart(r) + D.min) + "</td>" : "") + Array.from({ length: n }, (_, g) => { const s = stasjonFor(g, r); return '<td><span class="st-merke" style="--st:' + FARGER[s] + '">' + (s + 1) + "</span> " + esc(D.stasjoner[s] ? D.stasjoner[s].navn : "") + "</td>"; }).join("") + "</tr>").join("") + "</tbody></table>";
  }
  function plan() {
    const total = D.antall * D.min + (D.antall - 1) * D.bytte;
    $("st-sum").textContent = D.antall + " stasjoner × " + D.min + " min + " + (D.antall - 1) + " bytter × " + D.bytte + " min = " + total + " minutter" + (D.start ? " (" + klokke(0) + "–" + klokke(total) + ")" : "") + ". Legg gjerne til tid til oppstart og oppsummering.";
    $("st-plan").innerHTML = '<div class="st-tabellramme" tabindex="0" role="region" aria-label="Rotasjonsplan">' + planTabell() + "</div>";
  }

  // ---------- Utskrift ----------
  let qr = {};
  async function lagQR() {
    try { if (!window.qrcode) await LV.lastSkript("assets/vendor/qrcode.js"); } catch (e) { return; }
    D.stasjoner.forEach(s => { if (s.lenke && !qr[s.lenke]) { try { const q = window.qrcode(0, "M"); q.addData(LV.ark.lenke(s.lenke)); q.make(); qr[s.lenke] = q.createSvgTag({ cellSize: 4, margin: 2, scalable: true }); } catch (e) { /* hopp over */ } } });
  }
  const tekstHtml = t => String(t || "").split("\n").map(l => l.trim()).filter(Boolean).map(l => /^[•\-–]/.test(l) ? "<li>" + esc(l.replace(/^[•\-–]\s*/, "")) + "</li>" : "<p>" + esc(l) + "</p>").join("").replace(/(<li>.*?<\/li>)+/g, m => "<ul>" + m + "</ul>");
  function stasjonskort() {
    return D.stasjoner.map((s, i) => '<section class="st-a-kort" style="--st:' + FARGER[i] + '"><div class="st-a-hode"><span class="st-a-nr">' + (i + 1) + '</span><div><p class="st-a-type">' + TYPER[s.type].ikon + " Stasjon " + (i + 1) + " · " + D.min + " minutter</p><h1>" + esc(s.navn) + "</h1></div></div>" +
      '<div class="st-a-oppg">' + tekstHtml(s.oppgave) + "</div>" + (s.utstyr ? '<p class="st-a-utstyr"><b>Utstyr:</b> ' + esc(s.utstyr) + "</p>" : "") +
      (s.lenke && qr[s.lenke] ? '<div class="st-a-qr">' + qr[s.lenke] + '<p>' + esc(LV.ark.lenke(s.lenke)) + "</p></div>" : "") + "</section>").join("");
  }
  function elevark() {
    return '<h1>Stasjoner' + (tema ? ": " + esc(tema.tittel) : "") + '</h1><p class="st-a-navn">Navn: ______________________ Gruppe: _____</p>' +
      D.stasjoner.map((s, i) => '<section class="st-a-elev" style="--st:' + FARGER[i] + '"><h2><span class="st-a-nrl">' + (i + 1) + "</span> " + esc(s.navn) + '</h2><p class="st-a-kortopp">' + esc(String(s.oppgave).split("\n")[0]) + '</p><div class="st-a-linjer"></div></section>').join("") +
      '<section class="st-a-elev"><h2>Etterpå</h2><p class="st-a-kortopp">Hvilken stasjon lærte du mest på? Hvorfor?</p><div class="st-a-linjer st-a-kortere"></div></section>';
  }
  async function skriv(tittel, html) {
    if (!D.stasjoner.length) return;
    await lagQR();
    if (!LV.ark.skrivUt(tittel, typeof html === "string" && tittel === "Stasjonskort" ? stasjonskort() : html, CSS)) status("Tillat sprettoppvinduer for å skrive ut.");
  }
  const CSS = ".st-a-kort{break-after:page;border:6px solid var(--st);border-radius:14px;padding:1cm;min-height:24cm;box-sizing:border-box;display:flex;flex-direction:column}.st-a-kort:last-child{break-after:auto}" +
    ".st-a-hode{display:flex;gap:.8cm;align-items:center;margin-bottom:.6cm}.st-a-nr{flex:none;width:3cm;height:3cm;border-radius:50%;background:var(--st);color:#fff;font:800 60pt/3cm system-ui,sans-serif;text-align:center}.st-a-type{margin:0;font-size:13pt;color:#444}.st-a-hode h1{font-size:32pt;margin:.1cm 0 0;line-height:1.1}" +
    ".st-a-oppg{font-size:18pt;line-height:1.45}.st-a-oppg ul{padding-left:1.2em}.st-a-utstyr{font-size:14pt;margin-top:.6cm}.st-a-qr{margin-top:auto;display:flex;align-items:center;gap:.6cm}.st-a-qr svg{width:4.5cm;height:4.5cm}.st-a-qr p{font-size:10pt;word-break:break-all;color:#444}" +
    ".st-tabell{border-collapse:collapse;width:100%;font-size:12pt}.st-tabell th,.st-tabell td{border:1px solid #888;padding:.25cm .3cm;text-align:left}.st-tabell thead th{background:#eef3f6}.st-merke{display:inline-block;min-width:1.4em;text-align:center;border-radius:4px;background:var(--st);color:#fff;font-weight:700}" +
    ".st-a-elev{border-left:5px solid var(--st,#2a6f97);padding-left:.4cm;margin:.35cm 0;break-inside:avoid}.st-a-elev h2{font-size:13pt;margin:0}.st-a-nrl{display:inline-block;min-width:1.3em;text-align:center;border-radius:50%;background:var(--st,#2a6f97);color:#fff}.st-a-kortopp{font-size:10pt;color:#333;margin:.05cm 0}.st-a-linjer{height:3.4cm;background:repeating-linear-gradient(transparent 0 .82cm,#999 .82cm .85cm)}.st-a-kortere{height:1.7cm}.st-a-navn{font-size:11pt}";

  // ---------- Tavlevisning ----------
  let runde = 0, igjen = 0, tikk = null, ibytte = false;
  function startTavle() {
    const f = $("st-tavleflate");
    runde = 0; ibytte = false; igjen = D.min * 60;
    f.hidden = false; tegnTavle();
    if (f.requestFullscreen) f.requestFullscreen().catch(() => {});
    f.querySelector("[data-t=start]").focus();
    document.addEventListener("keydown", tast);
  }
  function lukkTavle() {
    clearInterval(tikk); tikk = null;
    $("st-tavleflate").hidden = true;
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
    document.removeEventListener("keydown", tast);
    $("st-tavle").focus();
  }
  function tast(e) { if (e.key === "Escape" && !document.fullscreenElement) lukkTavle(); }
  const mmss = s => Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0");
  function tegnTavle() {
    const n = D.antall, ferdig = runde >= n;
    $("st-tavleflate").innerHTML = '<div class="st-t-topp"><h2>' + (ferdig ? "Ferdig! 🎉" : ibytte ? "Bytt stasjon → runde " + (runde + 1) + " av " + n : "Runde " + (runde + 1) + " av " + n) + '</h2><div class="st-t-knapper">' +
      (ferdig ? "" : '<button type="button" class="knapp" data-t="start">' + (tikk ? "⏸ Pause" : "▶ Start") + '</button><button type="button" class="knapp" data-t="neste">⏭ Neste</button>') +
      '<label class="cs-avkryss"><input type="checkbox" id="st-lyd"' + (lydPa ? " checked" : "") + '> Lyd</label><button type="button" class="knapp" data-t="lukk">✕ Avslutt</button></div></div>' +
      (ferdig ? '<p class="st-t-ferdig">Alle gruppene har vært innom alle stasjonene. Rydd stasjonen dere står ved, og sett dere på plassene.</p>' :
        '<p class="st-t-klokke' + (ibytte ? " st-t-bytte" : "") + '" id="st-t-klokke" role="timer">' + mmss(igjen) + "</p>" +
        '<ul class="st-t-grupper">' + Array.from({ length: n }, (_, g) => { const r = ibytte ? runde : runde, s = stasjonFor(g, r); return '<li style="--st:' + FARGER[s] + '"><span class="st-t-g">Gruppe ' + (g + 1) + '</span><span class="st-t-pil" aria-hidden="true">→</span><span class="st-t-s"><b>' + (s + 1) + "</b> " + esc(D.stasjoner[s].navn) + "</span></li>"; }).join("") + "</ul>");
    $("st-tavleflate").onclick = e => {
      const b = e.target.closest("[data-t]"); if (!b) return;
      if (b.dataset.t === "lukk") lukkTavle();
      else if (b.dataset.t === "start") { if (tikk) { clearInterval(tikk); tikk = null; } else tikk = setInterval(steg, 1000); tegnTavle(); $("st-tavleflate").querySelector("[data-t=start]").focus(); }
      else if (b.dataset.t === "neste") { neste(); }
    };
    const l = $("st-lyd"); if (l) l.onchange = () => { lydPa = l.checked; };
  }
  let lydPa = false;
  function steg() {
    igjen--;
    if (igjen <= 0) { pip(); neste(true); return; }
    const k = $("st-t-klokke"); if (k) k.textContent = mmss(igjen);
  }
  function neste(auto) {
    if (ibytte) { ibytte = false; igjen = D.min * 60; }
    else { runde++; if (runde >= D.antall) { clearInterval(tikk); tikk = null; } else if (D.bytte > 0) { ibytte = true; igjen = D.bytte * 60; } else igjen = D.min * 60; }
    if (!auto && tikk) { /* fortsetter */ }
    tegnTavle();
  }
  function pip() {
    if (!lydPa) return;
    try {
      const ac = new (window.AudioContext || window.webkitAudioContext)();
      [0, 0.3].forEach((t, i) => { const o = ac.createOscillator(), g = ac.createGain(); o.frequency.value = [523, 784][i]; g.gain.setValueAtTime(0.2, ac.currentTime + t); g.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + t + 0.28); o.connect(g).connect(ac.destination); o.start(ac.currentTime + t); o.stop(ac.currentTime + t + 0.3); });
      setTimeout(() => ac.close(), 1000);
    } catch (e) { /* ingen lyd */ }
  }

  document.addEventListener("DOMContentLoaded", side);
})();
