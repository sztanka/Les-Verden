/* =========================================================
   Les verden – Korlesing på tavla (korlesing.html)
   Teksten vises stort på tavla, og en markør går gjennom teksten
   i et tempo læreren velger – ord for ord, linje for linje, eller
   som rulletekst (teleprompter). Ekkolesing: pause etter hver
   setning så klassen kan gjenta. Ingenting lagres.
   Taster: mellomrom = start/pause, ← → = ord, Shift + ← → = setning,
   ↑ ↓ = tempo, + − = tekststørrelse, F = fullskjerm, Home = start.
   ========================================================= */
(function () {
  const LV = window.LV;
  const $ = id => document.getElementById(id);
  const esc = s => LV.esc(String(s == null ? "" : s));
  const MODUS = { ord: "Ord for ord", linje: "Linje for linje", rull: "Rulletekst" };

  let T = null, W = [], i = 0, spiller = false, tid = null, rullRAF = null, sist = 0, ventEkko = false;
  const inst = { modus: "ord", opm: 100, str: 2.4, ekko: false, tema: "lys" };

  function side() {
    document.title = "Korlesing – " + (LV.config ? LV.config.navn : "Les verden");
    $("innhold").innerHTML = '<nav class="brodsmuler" aria-label="Brødsmuler"><a href="index.html">Forside</a> › <a href="lesestrategier.html">Lese og skrive</a> › Korlesing</nav>' +
      '<header class="sidehode"><p class="overlinje">Leseflyt · på tavla</p><h1>📜 Korlesing på tavla</h1><p class="ingress">Teksten vises stort, og en markør viser hvor dere er. Les i kor, ekkoles etter læreren – eller bruk rulleteksten som teleprompter når elevene øver på muntlige presentasjoner.</p></header>' +
      '<div id="kr-velg"></div><div id="kr-arbeid" hidden></div>';
  }
  function visVelger() {
    stopp(); $("kr-arbeid").hidden = true; $("kr-velg").hidden = false;
    LV.tekstvelger.velger($("kr-velg"), { side: "korlesing.html", knapp: "📜 Vis på tavla", velg: t => start(t) });
  }

  function start(t) {
    T = t; W = []; i = 0; stopp();
    t.avsnitt.forEach((a, p) => a.split(/\s+/).filter(Boolean).forEach((o, k, arr) => W.push({ t: o, p: p, sisteIAvsnitt: k === arr.length - 1 })));
    $("kr-velg").hidden = true; $("kr-arbeid").hidden = false;
    const lang = t.sp === "en" ? ' lang="en"' : "";
    let html = "", p = -1;
    W.forEach((w, n) => { if (w.p !== p) { if (p >= 0) html += "</p>"; html += "<p>"; p = w.p; } else html += " "; html += '<span class="kr-o" data-i="' + n + '">' + esc(w.t) + "</span>"; });
    html += "</p>";
    $("kr-arbeid").innerHTML =
      '<div class="kr-kontroll" role="group" aria-label="Innstillinger">' +
      '<div class="kr-gruppe"><span id="kr-ml">Visning</span><span class="kk-segment" role="group" aria-labelledby="kr-ml">' + Object.keys(MODUS).map(k => '<button type="button" data-modus="' + k + '" aria-pressed="' + (inst.modus === k) + '">' + MODUS[k] + "</button>").join("") + "</span></div>" +
      '<div class="kr-gruppe"><label for="kr-opm">Tempo</label><input type="range" id="kr-opm" min="40" max="220" step="5" value="' + inst.opm + '" aria-valuetext="' + inst.opm + ' ord i minuttet"><output id="kr-opm-ut" for="kr-opm">' + inst.opm + " ord/min</output></div>" +
      '<div class="kr-gruppe"><label for="kr-str">Tekst</label><input type="range" id="kr-str" min="1.2" max="5" step="0.2" value="' + inst.str + '" aria-valuetext="' + Math.round(inst.str * 100 / 2.4) + ' prosent"></div>' +
      '<div class="kr-gruppe"><label class="kr-ekko"><input type="checkbox" id="kr-ekko"' + (inst.ekko ? " checked" : "") + "> 🔁 Ekkolesing (pause etter hver setning)</label></div>" +
      '<div class="kr-gruppe"><span id="kr-tl">Tavle</span><span class="kk-segment" role="group" aria-labelledby="kr-tl"><button type="button" data-krtema="lys" aria-pressed="' + (inst.tema === "lys") + '">Lys</button><button type="button" data-krtema="mork" aria-pressed="' + (inst.tema === "mork") + '">Mørk</button></span></div>' +
      '<button type="button" class="knapp liten" data-kr="bytt">↩ Bytt tekst</button></div>' +
      '<div class="kr-scene kr-t-' + inst.tema + " kr-m-" + inst.modus + '" id="kr-scene">' +
      '<div class="kr-rulle" id="kr-rulle" tabindex="0" role="region" aria-label="Teksten"><div class="kr-tekst" id="kr-tekst"' + lang + ' style="--kr-str:' + inst.str + 'rem"><h2 class="kr-tittel">' + esc(t.tittel) + "</h2>" + html + '<p class="kr-slutt" aria-hidden="true">· · ·</p></div></div>' +
      '<div class="kr-leselinje" aria-hidden="true"></div>' +
      '<div class="kr-ekkoskilt" id="kr-ekkoskilt" aria-hidden="true">🔁 Gjenta!</div>' +
      '<div class="kr-knapper"><button type="button" class="kr-k" data-kr="start" aria-label="Til start (Home)">⏮</button><button type="button" class="kr-k" data-kr="tilbake" aria-label="Forrige setning (Shift + venstre pil)">⏪</button>' +
      '<button type="button" class="kr-k kr-spill" data-kr="spill" id="kr-spill" aria-label="Start (mellomrom)">▶</button>' +
      '<button type="button" class="kr-k" data-kr="fram" aria-label="Neste setning (Shift + høyre pil)">⏩</button><button type="button" class="kr-k" data-kr="full" aria-label="Fullskjerm (F)">⛶</button></div></div>' +
      '<p class="kr-hjelp">Taster: <kbd>mellomrom</kbd> start/pause · <kbd>←</kbd> <kbd>→</kbd> ett ord · <kbd>Shift</kbd> + pil én setning · <kbd>↑</kbd> <kbd>↓</kbd> tempo · <kbd>+</kbd> <kbd>−</kbd> tekststørrelse · <kbd>F</kbd> fullskjerm. Trykk på et ord for å starte derfra.</p>' +
      '<p class="skjult-visuelt" id="kr-status" aria-live="polite"></p>';
    kobleHendelser(); vis(true);
  }

  // ---------- Tidsberegning ----------
  function varighet(n) {
    const w = W[n], grunn = 60000 / inst.opm, len = w.t.replace(/[^\p{L}\p{N}]/gu, "").length;
    let ms = grunn * (0.55 + Math.min(len, 14) * 0.065);
    if (/[,;:–]$/.test(w.t)) ms += grunn * 0.5;
    if (/[.!?…]["»”)]?$/.test(w.t)) ms += grunn * 1.1;
    if (w.sisteIAvsnitt) ms += grunn * 1.2;
    return ms;
  }
  const slutterSetning = n => W[n] && (/[.!?…]["»”)]?$/.test(W[n].t) || W[n].sisteIAvsnitt);
  function setningsstart(n) { while (n > 0 && !slutterSetning(n - 1)) n--; return n; }
  function setningsVarighet(slutt) { let s = setningsstart(slutt), ms = 0; for (let k = s; k <= slutt; k++) ms += varighet(k); return ms; }

  // ---------- Visning ----------
  function vis(hopp) {
    if (inst.modus === "rull") return;
    const spans = document.querySelectorAll(".kr-o");
    const naa = spans[i]; if (!naa) return;
    const linjeTopp = naa.offsetTop;
    spans.forEach((s, n) => {
      s.classList.toggle("kr-naa", inst.modus === "ord" && n === i);
      s.classList.toggle("kr-lest", n < i);
      s.classList.toggle("kr-linje", inst.modus === "linje" && Math.abs(s.offsetTop - linjeTopp) < 4);
    });
    // Hold markøren rundt en tredjedel ned på skjermen
    const r = $("kr-rulle"), maal = linjeTopp - r.clientHeight * 0.33;
    if (hopp || Math.abs(r.scrollTop - maal) > 4) r.scrollTo({ top: Math.max(0, maal), behavior: hopp ? "auto" : "smooth" });
  }
  function steg() {
    if (!spiller) return;
    const ms = varighet(i);
    tid = setTimeout(() => {
      if (inst.ekko && slutterSetning(i) && !ventEkko) {
        ventEkko = true; $("kr-ekkoskilt").classList.add("vis");
        tid = setTimeout(() => { ventEkko = false; $("kr-ekkoskilt").classList.remove("vis"); neste(); }, setningsVarighet(i) + 600);
        return;
      }
      neste();
    }, ms);
  }
  function neste() {
    if (i >= W.length - 1) { i = W.length; vis(); document.querySelectorAll(".kr-o").forEach(s => { s.classList.remove("kr-naa", "kr-linje"); s.classList.add("kr-lest"); }); stopp(); status("Slutt på teksten."); return; }
    i++; vis(); steg();
  }
  // Rulletekst: jevn rulling, farten følger tempoet
  function rull(t) {
    if (!spiller) return;
    const r = $("kr-rulle"), dt = sist ? t - sist : 0; sist = t;
    const ordPerPx = W.length / Math.max(1, $("kr-tekst").scrollHeight);
    r.scrollTop += (inst.opm / 60000) * dt / ordPerPx;
    if (r.scrollTop + r.clientHeight >= r.scrollHeight - 2) { stopp(); status("Slutt på teksten."); return; }
    rullRAF = requestAnimationFrame(rull);
  }
  function spill() {
    if (i >= W.length) i = 0;
    spiller = true; ventEkko = false; knapp();
    const sc = $("kr-scene").getBoundingClientRect();
    if (!document.fullscreenElement && (sc.top < 70 || sc.bottom > window.innerHeight)) window.scrollTo({ top: window.scrollY + sc.top - 80, behavior: "smooth" });
    if (inst.modus === "rull") { sist = 0; rullRAF = requestAnimationFrame(rull); }
    else { vis(); steg(); }
    status("Start");
  }
  function stopp() {
    spiller = false; clearTimeout(tid); cancelAnimationFrame(rullRAF); ventEkko = false;
    const e = $("kr-ekkoskilt"); if (e) e.classList.remove("vis");
    knapp();
  }
  function knapp() { const b = $("kr-spill"); if (b) { b.textContent = spiller ? "⏸" : "▶"; b.setAttribute("aria-label", (spiller ? "Pause" : "Start") + " (mellomrom)"); } }
  function status(t) { const s = $("kr-status"); if (s) s.textContent = t; }
  function flytt(n) {
    const var_ = spiller; stopp();
    i = Math.max(0, Math.min(W.length - 1, n));
    if (inst.modus === "rull") { const s = document.querySelectorAll(".kr-o")[i]; $("kr-rulle").scrollTop = s.offsetTop - $("kr-rulle").clientHeight * 0.33; }
    vis(); if (var_) spill();
  }
  function setning(d) {
    let n = Math.min(i, W.length - 1);
    if (d < 0) { n = setningsstart(n); if (n === i || i - n < 2) n = setningsstart(Math.max(0, n - 1)); }
    else { while (n < W.length - 1 && !slutterSetning(n)) n++; n++; }
    flytt(n);
  }
  function settModus(m) {
    const var_ = spiller; stopp(); inst.modus = m;
    $("kr-scene").className = "kr-scene kr-t-" + inst.tema + " kr-m-" + m + (document.fullscreenElement ? " kr-full" : "");
    document.querySelectorAll(".kr-o").forEach(s => s.classList.remove("kr-naa", "kr-linje", "kr-lest"));
    document.querySelectorAll("[data-modus]").forEach(b => b.setAttribute("aria-pressed", b.dataset.modus === m));
    if (m !== "rull") vis(true); else if (i > 0) flytt(i);
    if (var_) spill();
  }
  function settStr(v) {
    inst.str = Math.max(1.2, Math.min(5, Math.round(v * 10) / 10));
    $("kr-tekst").style.setProperty("--kr-str", inst.str + "rem");
    const s = $("kr-str"); s.value = inst.str; s.setAttribute("aria-valuetext", Math.round(inst.str * 100 / 2.4) + " prosent");
    requestAnimationFrame(() => vis(true));
  }
  function settOpm(v) {
    inst.opm = Math.max(40, Math.min(220, Math.round(v / 5) * 5));
    const s = $("kr-opm"); s.value = inst.opm; s.setAttribute("aria-valuetext", inst.opm + " ord i minuttet");
    $("kr-opm-ut").textContent = inst.opm + " ord/min"; status(inst.opm + " ord i minuttet");
  }

  // ---------- Hendelser ----------
  function kobleHendelser() {
    const ark = $("kr-arbeid");
    ark.onclick = e => {
      const o = e.target.closest(".kr-o"); if (o) { flytt(+o.dataset.i); return; }
      const m = e.target.closest("[data-modus]"); if (m) { settModus(m.dataset.modus); return; }
      const t = e.target.closest("[data-krtema]");
      if (t) { inst.tema = t.dataset.krtema; $("kr-scene").classList.toggle("kr-t-mork", inst.tema === "mork"); $("kr-scene").classList.toggle("kr-t-lys", inst.tema === "lys"); document.querySelectorAll("[data-krtema]").forEach(b => b.setAttribute("aria-pressed", b === t)); return; }
      const b = e.target.closest("[data-kr]"); if (!b) return;
      const a = b.dataset.kr;
      if (a === "spill") spiller ? stopp() : spill();
      else if (a === "start") flytt(0);
      else if (a === "tilbake") setning(-1);
      else if (a === "fram") setning(1);
      else if (a === "full") fullskjerm();
      else if (a === "bytt") { history.replaceState(null, "", location.pathname); visVelger(); }
    };
    $("kr-opm").addEventListener("input", e => settOpm(+e.target.value));
    $("kr-str").addEventListener("input", e => settStr(+e.target.value));
    $("kr-ekko").addEventListener("change", e => { inst.ekko = e.target.checked; });
    document.addEventListener("fullscreenchange", () => { const s = $("kr-scene"); if (s) { s.classList.toggle("kr-full", document.fullscreenElement === s); requestAnimationFrame(() => vis(true)); } });
  }
  function fullskjerm() { const s = $("kr-scene"); if (document.fullscreenElement) document.exitFullscreen().catch(() => {}); else if (s.requestFullscreen) s.requestFullscreen().catch(() => {}); }
  document.addEventListener("keydown", e => {
    if (!T || $("kr-arbeid").hidden || e.ctrlKey || e.metaKey || e.altKey) return;
    const t = e.target;
    if (t.closest && t.closest("input:not([type=checkbox]), textarea, select")) return;
    const k = e.key;
    if (k === " ") { if (t.tagName === "BUTTON" && !t.closest(".kr-knapper")) return; e.preventDefault(); spiller ? stopp() : spill(); if (t.tagName === "BUTTON") t.blur(); }
    else if (k === "ArrowRight") { e.preventDefault(); e.shiftKey ? setning(1) : flytt(i + 1); }
    else if (k === "ArrowLeft") { e.preventDefault(); e.shiftKey ? setning(-1) : flytt(i - 1); }
    else if (k === "ArrowUp") { e.preventDefault(); settOpm(inst.opm + 10); }
    else if (k === "ArrowDown") { e.preventDefault(); settOpm(inst.opm - 10); }
    else if (k === "+") settStr(inst.str + 0.2);
    else if (k === "-") settStr(inst.str - 0.2);
    else if (k === "f" || k === "F") fullskjerm();
    else if (k === "Home") { e.preventDefault(); flytt(0); }
  });

  async function init() {
    side();
    let t = null;
    try { t = await LV.tekstvelger.fraAdresse(); } catch (e) { t = null; }
    if (t && t.avsnitt.length) start(t); else visVelger();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
