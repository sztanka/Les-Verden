/* =========================================================
   Les verden – Oversett ord (lastes av felles.js når eleven har
   valgt morsmål i Aa-menyen)
   Marker eller dobbeltklikk et ord (eller noen få ord) på en
   hvilken som helst side, så vises en liten boks med:
   1. oversettelsen fra ordlista vår (data/morsmal.js), hvis ordet finnes der
   2. maskinoversettelse fra nettleseren selv (Chrome/Edge sin innebygde
      oversetter, som jobber på maskinen – ingenting sendes ut).
      Finnes ikke den, vises ingenting her.
   3. en knapp som åpner Google Oversetter i ny fane. Først når eleven
      trykker, sendes teksten dit.
   Ingenting lagres.
   ========================================================= */
(function () {
  const LV = window.LV;
  if (LV.oversett) return;
  const MAKS = 200;
  const T = {
    liste: "Fra ordlista", maskin: "Oversatt av nettleseren", maskinMerk: "Laget av en maskin – kan være feil.",
    laster: "Oversetter …", lasterNed: "Henter språkpakke første gang …", google: "Åpne i Google Oversetter ↗",
    googleMerk: "Teksten sendes til Google når du trykker.", lukk: "Lukk", les: "Les opp", ingen: "Nettleseren din kan ikke oversette selv. Bruk knappen under."
  };
  let boks = null, vent = null, sistTekst = "", sistRekt = null, oversettere = {}, teller = 0;

  const kode = () => document.documentElement.dataset.morsmal || "";
  const sprak = () => ((LV.morsmal && LV.morsmal.sprak) || LV.MM_SPRAK || []).find(s => s.kode === kode());

  // Hent ordlista hvis siden ikke har den fra før
  if (!LV.morsmal || !LV.morsmal.ord) LV.lastSkript("data/morsmal.js").catch(() => {});

  function utvalg() {
    const sel = window.getSelection && window.getSelection();
    if (!sel || sel.isCollapsed || !sel.rangeCount) return null;
    const tekst = sel.toString().replace(/\s+/g, " ").trim();
    if (!tekst || tekst.length > MAKS || !/\p{L}/u.test(tekst)) return null;
    const r = sel.getRangeAt(0), node = r.commonAncestorContainer.nodeType === 1 ? r.commonAncestorContainer : r.commonAncestorContainer.parentElement;
    if (!node || !node.closest("main") || node.closest("input, textarea, select, [contenteditable], .ov-boks, .topp, .lesestotte")) return null;
    const langEl = node.closest("[lang]"), lang = (langEl && langEl.getAttribute("lang") || "nb").toLowerCase();
    return { tekst: tekst.replace(/^[«»"'“”‘’(\[]+|[«»"'“”‘’)\].,:;!?]+$/g, ""), rekt: r.getBoundingClientRect(), kilde: lang.startsWith("en") ? "en" : "no" };
  }

  function lukk() { if (boks) { boks.remove(); boks = null; } sistTekst = ""; }

  async function vis(u) {
    const s = sprak(); if (!s || !u || !u.tekst) return;
    if (u.tekst === sistTekst && boks) return;
    sistTekst = u.tekst; const nr = ++teller;
    if (boks) boks.remove();
    boks = document.createElement("div");
    boks.className = "ov-boks";
    boks.setAttribute("role", "dialog");
    boks.setAttribute("aria-label", "Oversettelse av «" + u.tekst + "»");
    const fraListe = LV.morsmal && LV.morsmal.ord ? LV.morsmal.ord[u.tekst.toLowerCase()] : null;
    const i = (LV.morsmal ? LV.morsmal.sprak : LV.MM_SPRAK).findIndex(x => x.kode === s.kode);
    const dir = s.rtl ? ' dir="rtl"' : "";
    const google = "https://translate.google.com/?sl=" + (u.kilde === "en" ? "en" : "no") + "&tl=" + s.kode + "&text=" + encodeURIComponent(u.tekst) + "&op=translate";
    boks.innerHTML = '<div class="ov-hode"><strong lang="' + (u.kilde === "en" ? "en" : "nb") + '">' + LV.esc(u.tekst) + '</strong><button type="button" class="ov-x" aria-label="' + T.lukk + '">✕</button></div>' +
      (fraListe && fraListe[i] ? '<p class="ov-etikett">📘 ' + T.liste + '</p><p class="ov-svar" lang="' + s.kode + '"' + dir + ">" + LV.esc(fraListe[i]) + "</p>" : "") +
      '<div class="ov-maskin" aria-live="polite"></div>' +
      '<p class="ov-google"><a href="' + LV.esc(google) + '" target="_blank" rel="noopener noreferrer">' + T.google + '</a><small>' + T.googleMerk + "</small></p>";
    document.body.appendChild(boks);
    sistRekt = u.rekt; plasser(sistRekt);
    boks.querySelector(".ov-x").addEventListener("click", lukk);
    if (!(fraListe && fraListe[i])) await maskin(u, s, nr);
  }

  function plasser(r) {
    if (!boks) return;
    const b = boks.getBoundingClientRect(), W = document.documentElement.clientWidth, H = window.innerHeight;
    let x = r.left + r.width / 2 - b.width / 2, y = r.bottom + 8;
    if (y + b.height > H - 8) y = Math.max(8, r.top - b.height - 8);
    x = Math.max(8, Math.min(W - b.width - 8, x));
    boks.style.left = x + "px"; boks.style.top = y + "px";
  }

  const medFrist = (lovnad, ms) => Promise.race([lovnad, new Promise((_, nei) => setTimeout(() => nei(new Error("tidsfrist")), ms))]);

  // Nettleserens innebygde oversetter (Translator API i Chrome og Edge). Jobber lokalt.
  async function maskin(u, s, nr) {
    const felt = boks && boks.querySelector(".ov-maskin"); if (!felt) return;
    if (!("Translator" in self)) { felt.innerHTML = '<p class="ov-merk">' + T.ingen + "</p>"; return; }
    felt.innerHTML = '<p class="ov-merk">' + T.laster + "</p>";
    try {
      const nokkel = u.kilde + ">" + s.kode;
      let ov = oversettere[nokkel];
      if (!ov) {
        let kilde = u.kilde === "en" ? "en" : "nb", tilgj = await medFrist(self.Translator.availability({ sourceLanguage: kilde, targetLanguage: s.kode }), 5000);
        if (tilgj === "unavailable" && kilde === "nb") { kilde = "no"; tilgj = await medFrist(self.Translator.availability({ sourceLanguage: kilde, targetLanguage: s.kode }), 5000); }
        if (tilgj === "unavailable") throw new Error("ikke tilgjengelig");
        if (tilgj !== "available") felt.innerHTML = '<p class="ov-merk">' + T.lasterNed + "</p>";
        ov = oversettere[nokkel] = await medFrist(self.Translator.create({ sourceLanguage: kilde, targetLanguage: s.kode }), tilgj === "available" ? 8000 : 45000);
      }
      const svar = await medFrist(ov.translate(u.tekst), 10000);
      if (nr !== teller || !boks) return;
      felt.innerHTML = '<p class="ov-etikett">🤖 ' + T.maskin + '</p><p class="ov-svar" lang="' + s.kode + '"' + (s.rtl ? ' dir="rtl"' : "") + ">" + LV.esc(svar) + '</p><p class="ov-merk">' + T.maskinMerk + "</p>";
      leseKnapp(felt, svar, s);
    } catch (e) {
      if (e && e.message === "tidsfrist") delete oversettere[u.kilde + ">" + s.kode];
      if (nr === teller && boks) felt.innerHTML = '<p class="ov-merk">' + T.ingen + "</p>";
    }
    if (boks && sistRekt) plasser(sistRekt);
  }

  function leseKnapp(felt, tekst, s) {
    if (!("speechSynthesis" in window)) return;
    const stemme = speechSynthesis.getVoices().find(v => v.lang && v.lang.toLowerCase().startsWith(s.kode));
    if (!stemme) return;
    const b = document.createElement("button");
    b.type = "button"; b.className = "ov-les"; b.textContent = "🔊 " + T.les;
    b.addEventListener("click", () => { speechSynthesis.cancel(); const y = new SpeechSynthesisUtterance(tekst); y.voice = stemme; y.lang = stemme.lang; speechSynthesis.speak(y); });
    felt.appendChild(b);
  }

  function sjekk() {
    if (!kode()) return;
    clearTimeout(vent);
    vent = setTimeout(() => { const u = utvalg(); if (u) vis(u); }, 350);
  }
  document.addEventListener("mouseup", e => { if (!e.target.closest(".ov-boks")) sjekk(); });
  document.addEventListener("keyup", e => { if (e.shiftKey || e.key === "Shift") sjekk(); });
  document.addEventListener("selectionchange", () => { if (matchMedia("(pointer: coarse)").matches) sjekk(); });
  document.addEventListener("pointerdown", e => { if (boks && !e.target.closest(".ov-boks")) lukk(); }, true);
  document.addEventListener("keydown", e => { if (e.key === "Escape" && boks) lukk(); });
  window.addEventListener("scroll", () => { if (boks && !matchMedia("(pointer: coarse)").matches) lukk(); }, { passive: true });
  document.addEventListener("lv-morsmal", e => { if (!e.detail) lukk(); });

  LV.oversett = { vis: vis, lukk: lukk };
})();
