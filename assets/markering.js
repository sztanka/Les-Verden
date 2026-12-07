/* =========================================================
   Les verden – Markeringstusjen (markering.html)
   Eleven markerer i en tekst med faste farger: hovedpoeng,
   ukjent ord, spørsmål og uenig/overrasket. Markeringene samles
   i et notatark som kan kopieres, skrives ut eller lastes ned.
   Mus: dra over ordene. Berøring: trykk på første og siste ord.
   Tastatur: piltaster, Shift + piltast, Enter. Ingenting lagres.
   ========================================================= */
(function () {
  const LV = window.LV;
  const $ = id => document.getElementById(id);
  const esc = s => LV.esc(String(s == null ? "" : s));
  const PENN = {
    hoved: { navn: "Hovedpoeng", ikon: "⭐", tast: "1", felt: null, hjelp: "Det viktigste i teksten" },
    ord: { navn: "Ukjent ord", ikon: "❓", tast: "2", felt: "Hva tror du ordet betyr?", hjelp: "Ord eller uttrykk du ikke forstår" },
    sp: { navn: "Spørsmål", ikon: "💬", tast: "3", felt: "Spørsmålet mitt", hjelp: "Noe du lurer på" },
    uenig: { navn: "Uenig / overrasket", ikon: "❗", tast: "4", felt: "Hvorfor?", hjelp: "Noe du reagerer på" }
  };
  const PENNER = Object.keys(PENN);

  let T = null, W = [], farge = [], penn = "hoved", notater = {}, oppsum = "";
  let markor = 0, anker = null, drar = null, trykkAnker = null;

  function side() {
    document.title = "Markeringstusjen – " + (LV.config ? LV.config.navn : "Les verden");
    $("innhold").innerHTML = '<nav class="brodsmuler" aria-label="Brødsmuler"><a href="index.html">Forside</a> › <a href="lesestrategier.html">Lese og skrive</a> › Markeringstusjen</nav>' +
      '<header class="sidehode"><p class="overlinje">Lesestrategi · aktiv lesing</p><h1>🖍️ Markeringstusjen</h1><p class="ingress">Les med tusj i hånda: Marker hovedpoeng, ukjente ord, spørsmål og det du er uenig i. Til slutt får du et ferdig notatark med alt du har markert.</p></header>' +
      '<div id="mt-velg"></div><div id="mt-arbeid" hidden></div>';
  }
  function visVelger() {
    $("mt-arbeid").hidden = true; $("mt-velg").hidden = false;
    LV.tekstvelger.velger($("mt-velg"), { side: "markering.html", knapp: "🖍️ Start markeringen", velg: t => start(t) });
  }

  // ---------- Arbeidsflate ----------
  function start(t) {
    T = t; W = []; notater = {}; oppsum = ""; markor = 0; anker = null; trykkAnker = null;
    t.avsnitt.forEach((a, p) => a.split(/\s+/).filter(Boolean).forEach(o => W.push({ t: o, p: p })));
    farge = new Array(W.length).fill(null);
    $("mt-velg").hidden = true; $("mt-arbeid").hidden = false;
    const lang = t.sp === "en" ? ' lang="en"' : "";
    let html = "", p = -1;
    W.forEach((w, i) => {
      if (w.p !== p) { if (p >= 0) html += "</p>"; html += "<p>"; p = w.p; } else html += " ";
      html += '<span class="mt-o" data-i="' + i + '">' + esc(w.t) + "</span>";
    });
    html += "</p>";
    $("mt-arbeid").innerHTML =
      '<div class="mt-verktoy" role="toolbar" aria-label="Velg tusj">' +
      PENNER.map(k => '<button type="button" class="mt-penn mt-p-' + k + '" data-penn="' + k + '" aria-pressed="' + (penn === k) + '"><span class="mt-farge" aria-hidden="true"></span><span><strong>' + PENN[k].navn + '</strong><small>' + PENN[k].hjelp + '</small></span><span class="mt-antall" data-antall="' + k + '">0</span></button>').join("") +
      '<button type="button" class="mt-penn mt-p-visk" data-penn="visk" aria-pressed="' + (penn === "visk") + '"><span class="mt-farge" aria-hidden="true">🧽</span><span><strong>Viskelær</strong><small>Fjern markering</small></span></button></div>' +
      '<div class="mt-oppsett"><article class="mt-tekstboks"><div class="mt-topp"><h2' + lang + ">" + esc(t.tittel) + '</h2><button type="button" class="knapp liten" data-mt="bytt">↩ Bytt tekst</button></div>' +
      '<p class="mt-hjelp" id="mt-hjelp">Dra over ordene med musa – eller trykk på første og siste ord. Med tastatur: gå inn i teksten med Tab, flytt med piltastene, hold Shift for å velge flere ord og trykk Enter. Tallene 1–4 bytter tusj, 0 er viskelær.</p>' +
      '<div class="mt-tekst" id="mt-tekst" tabindex="0" role="group" aria-roledescription="tekst å markere" aria-label="Teksten. Bruk piltastene for å flytte og Enter for å markere." aria-describedby="mt-hjelp"' + lang + ">" + html + "</div>" +
      '<p class="skjult-visuelt" id="mt-status" aria-live="polite"></p></article>' +
      '<section class="mt-notat" id="mt-notat" aria-labelledby="mt-nh"></section></div>';
    tegnNotat(); oppdaterTekst();
    kobleHendelser();
    $("mt-tekst").focus({ preventScroll: true });
    window.scrollTo({ top: $("mt-arbeid").offsetTop - 80, behavior: "smooth" });
  }

  function oppdaterTekst() {
    const [a, b] = utvalg();
    document.querySelectorAll(".mt-o").forEach(s => {
      const i = +s.dataset.i, f = farge[i];
      s.className = "mt-o" + (f ? " mt-f-" + f : "") + (f && farge[i + 1] === f && W[i + 1] && W[i + 1].p === W[i].p ? " mt-videre" : "") + (i >= a && i <= b && a >= 0 ? " mt-valgt" : "") + (i === markor && document.activeElement === $("mt-tekst") ? " mt-markor" : "") + (trykkAnker === i ? " mt-anker" : "");
    });
    PENNER.forEach(k => { const el = document.querySelector('[data-antall="' + k + '"]'); if (el) el.textContent = biter().filter(r => r.penn === k).length; });
  }
  function utvalg() {
    if (drar) return [Math.min(drar.fra, drar.til), Math.max(drar.fra, drar.til)];
    if (anker != null) return [Math.min(anker, markor), Math.max(anker, markor)];
    return [-1, -1];
  }
  // Sammenhengende markeringer med samme farge (innenfor ett avsnitt)
  function biter() {
    const ut = [];
    for (let i = 0; i < W.length; i++) {
      const f = farge[i]; if (!f) continue;
      const forr = ut[ut.length - 1];
      if (forr && forr.penn === f && forr.til === i - 1 && W[i - 1].p === W[i].p) { forr.til = i; forr.tekst += " " + W[i].t; }
      else ut.push({ penn: f, fra: i, til: i, tekst: W[i].t });
    }
    ut.forEach(r => { r.nokkel = r.fra + "-" + r.penn; if (r.penn === "ord") r.tekst = r.tekst.replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu, ""); });
    return ut;
  }
  function marker(a, b) {
    if (a < 0) return;
    const fra = Math.min(a, b), til = Math.max(a, b), ny = penn === "visk" ? null : penn;
    for (let i = fra; i <= til; i++) farge[i] = ny;
    const ord = W.slice(fra, til + 1).map(w => w.t).join(" ");
    $("mt-status").textContent = ny ? "Markert som " + PENN[ny].navn.toLowerCase() + ": " + ord : "Markering fjernet: " + ord;
    anker = null; trykkAnker = null;
    oppdaterTekst(); tegnNotat();
  }

  // ---------- Notatark ----------
  function tegnNotat() {
    const r = biter(), el = $("mt-notat"); if (!el) return;
    const lang = T.sp === "en" ? ' lang="en"' : "";
    el.innerHTML = '<div class="mt-topp"><h2 id="mt-nh">📝 Notatarket</h2></div>' +
      (r.length ? "" : '<p class="kk-tom">Det du markerer, dukker opp her.</p>') +
      PENNER.map(k => {
        const rr = r.filter(x => x.penn === k); if (!rr.length) return "";
        return '<div class="mt-gruppe mt-g-' + k + '"><h3><span aria-hidden="true">' + PENN[k].ikon + "</span> " + PENN[k].navn + " (" + rr.length + ')</h3><ul class="mt-liste">' + rr.map(x =>
          '<li><button type="button" class="mt-sitat" data-hopp="' + x.fra + '"' + lang + ' aria-label="Gå til i teksten: ' + esc(x.tekst) + '">«' + esc(x.tekst) + "»</button>" +
          (PENN[k].felt ? '<label class="skjult-visuelt" for="mt-n-' + x.nokkel + '">' + PENN[k].felt + ": " + esc(x.tekst) + '</label><input type="text" class="cs-felt" id="mt-n-' + x.nokkel + '" data-notat="' + x.nokkel + '" placeholder="' + PENN[k].felt + '" value="' + esc(notater[x.nokkel] || "") + '">' : "") + "</li>").join("") + "</ul></div>";
      }).join("") +
      '<div class="mt-gruppe"><h3><label for="mt-oppsum">✍️ Oppsummer teksten med egne ord</label></h3><textarea id="mt-oppsum" class="cs-felt" rows="4" placeholder="Hva handler teksten om? Bruk hovedpoengene dine.">' + esc(oppsum) + "</textarea></div>" +
      '<div class="mu-knapper mt-eksport"><button type="button" class="knapp hoved" data-mt="kopier">📋 Kopier notatarket</button><button type="button" class="knapp" data-mt="last">💾 Last ned</button><button type="button" class="knapp" data-mt="skriv">🖨️ Skriv ut</button><button type="button" class="knapp" data-mt="tom">Fjern alle markeringer</button></div>' +
      '<p class="kk-melding" role="status" id="mt-meld"></p>' +
      '<p class="mt-merk">Ingenting lagres. Kopier eller last ned notatarket før du lukker siden.</p>';
  }
  function somTekst() {
    const r = biter();
    let s = "MARKERINGER – " + T.tittel + "\n\n";
    PENNER.forEach(k => {
      const rr = r.filter(x => x.penn === k); if (!rr.length) return;
      s += PENN[k].navn.toUpperCase() + "\n" + rr.map(x => "– «" + x.tekst + "»" + (notater[x.nokkel] ? "\n   " + PENN[k].felt + " " + notater[x.nokkel] : "")).join("\n") + "\n\n";
    });
    if (oppsum.trim()) s += "OPPSUMMERING\n" + oppsum.trim() + "\n";
    return s;
  }

  // ---------- Hendelser ----------
  function kobleHendelser() {
    const tk = $("mt-tekst"), ark = $("mt-arbeid");
    const ordVed = e => { const el = (e.target.closest ? e.target : null) && e.target.closest(".mt-o"); return el ? +el.dataset.i : null; };
    tk.addEventListener("pointerdown", e => {
      const i = ordVed(e); if (i == null) return;
      if (e.pointerType === "mouse") { e.preventDefault(); drar = { fra: i, til: i, flyttet: false }; tk.focus({ preventScroll: true }); markor = i; oppdaterTekst(); }
    });
    tk.addEventListener("pointerover", e => { if (!drar) return; const i = ordVed(e); if (i != null && i !== drar.til) { drar.til = i; drar.flyttet = true; oppdaterTekst(); } });
    document.addEventListener("pointerup", e => {
      if (!drar) return;
      const d = drar; drar = null;
      if (d.flyttet) marker(d.fra, d.til); else trykk(d.fra);
    });
    tk.addEventListener("click", e => { if (e.pointerType === "mouse" || e.detail === 0) return; const i = ordVed(e); if (i != null) trykk(i); });
    tk.addEventListener("focus", oppdaterTekst);
    tk.addEventListener("blur", () => { anker = null; oppdaterTekst(); });
    tk.addEventListener("keydown", tast);
    document.querySelector(".mt-verktoy").addEventListener("click", e => { const b = e.target.closest("[data-penn]"); if (b) velgPenn(b.dataset.penn); });
    ark.addEventListener("input", e => {
      if (e.target.dataset.notat) notater[e.target.dataset.notat] = e.target.value;
      if (e.target.id === "mt-oppsum") oppsum = e.target.value;
    });
    ark.addEventListener("click", e => {
      const h = e.target.closest("[data-hopp]");
      if (h) { markor = +h.dataset.hopp; anker = null; const s = document.querySelector('.mt-o[data-i="' + markor + '"]'); tk.focus({ preventScroll: true }); s.scrollIntoView({ block: "center", behavior: "smooth" }); oppdaterTekst(); return; }
      const b = e.target.closest("[data-mt]"); if (!b) return;
      const a = b.dataset.mt;
      if (a === "bytt") { history.replaceState(null, "", location.pathname); visVelger(); }
      else if (a === "kopier") navigator.clipboard.writeText(somTekst()).then(() => meld("Notatarket er kopiert. Lim det inn i et dokument."), () => meld("Kunne ikke kopiere. Prøv «Last ned» i stedet."));
      else if (a === "last") {
        const el = document.createElement("a"); el.href = URL.createObjectURL(new Blob([somTekst()], { type: "text/plain;charset=utf-8" }));
        el.download = "notatark-" + T.tittel.toLowerCase().replace(/[^a-z0-9æøå]+/g, "-").replace(/^-|-$/g, "").slice(0, 40) + ".txt";
        document.body.appendChild(el); el.click(); el.remove(); setTimeout(() => URL.revokeObjectURL(el.href), 4000); meld("Notatarket er lastet ned.");
      }
      else if (a === "skriv") window.print();
      else if (a === "tom") { if (confirm("Fjerne alle markeringene?")) { farge.fill(null); notater = {}; oppdaterTekst(); tegnNotat(); meld("Alle markeringene er fjernet."); } }
    });
  }
  function meld(t) { const m = $("mt-meld"); if (m) m.textContent = t; }
  function trykk(i) {
    if (trykkAnker == null) { trykkAnker = i; markor = i; $("mt-status").textContent = "Startord valgt: «" + W[i].t + "». Trykk på siste ord – eller samme ord igjen."; oppdaterTekst(); }
    else { const a = trykkAnker; trykkAnker = null; marker(a, i); }
  }
  function velgPenn(k) {
    penn = k;
    document.querySelectorAll("[data-penn]").forEach(b => b.setAttribute("aria-pressed", b.dataset.penn === k));
    $("mt-status").textContent = "Tusj: " + (k === "visk" ? "viskelær" : PENN[k].navn);
  }
  function tast(e) {
    const n = W.length; if (!n) return;
    const k = e.key;
    if (/^[0-4]$/.test(k)) { velgPenn(k === "0" ? "visk" : PENNER[+k - 1]); e.preventDefault(); return; }
    let ny = null;
    if (k === "ArrowRight") ny = Math.min(n - 1, markor + 1);
    else if (k === "ArrowLeft") ny = Math.max(0, markor - 1);
    else if (k === "ArrowDown" || k === "ArrowUp") { // neste/forrige setning
      const d = k === "ArrowDown" ? 1 : -1; let i = markor + d;
      while (i > 0 && i < n - 1 && !/[.!?]["»”)]?$/.test(W[d > 0 ? i - 1 : i - 1].t)) i += d;
      ny = Math.max(0, Math.min(n - 1, i));
    }
    else if (k === "Home") { let i = markor; while (i > 0 && W[i - 1].p === W[markor].p) i--; ny = i; }
    else if (k === "End") { let i = markor; while (i < n - 1 && W[i + 1].p === W[markor].p) i++; ny = i; }
    else if (k === "Enter" || k === " ") { e.preventDefault(); const [a, b] = anker != null ? utvalg() : [markor, markor]; marker(a, b); return; }
    else if (k === "Delete" || k === "Backspace") { e.preventDefault(); const gml = penn; penn = "visk"; const [a, b] = anker != null ? utvalg() : [markor, markor]; marker(a, b); penn = gml; return; }
    else if (k === "Escape") { anker = null; oppdaterTekst(); return; }
    if (ny == null) return;
    e.preventDefault();
    if (e.shiftKey) { if (anker == null) anker = markor; } else anker = null;
    markor = ny; oppdaterTekst();
    const s = document.querySelector('.mt-o[data-i="' + markor + '"]'); if (s) s.scrollIntoView({ block: "nearest" });
    const [a, b] = utvalg();
    $("mt-status").textContent = anker != null ? "Valgt: " + W.slice(a, b + 1).map(w => w.t).join(" ") : W[markor].t + (farge[markor] ? " (" + PENN[farge[markor]].navn.toLowerCase() + ")" : "");
  }

  async function init() {
    side();
    let t = null;
    try { t = await LV.tekstvelger.fraAdresse(); } catch (e) { $("mt-velg").innerHTML = '<p class="rv-feil">Lenken ser ut til å være ødelagt. Be læreren sende den på nytt, eller velg en tekst under.</p>'; }
    if (t && t.avsnitt.length) start(t); else { const feil = $("mt-velg").innerHTML; visVelger(); if (feil) $("mt-velg").insertAdjacentHTML("afterbegin", feil); }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
