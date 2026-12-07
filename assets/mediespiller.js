/* =========================================================
   Les verden – Mediespiller (mediespiller.html)
   En mediespiller for lærere, i ånden til VLC: spill av video- og
   lydfiler fra din egen maskin. Spilleliste, gjenta, hastighet
   0,25–4× (uten «Donald Duck-stemme»), A–B-gjentakelse, bilde for
   bilde, undertekster fra .srt/.vtt med tidsjustering, lysstyrke,
   kontrast, metning, zoom, bildeformat, speilvending og rotering,
   lydforsterkning til 200 % og equalizer, skjermbilde, bokmerker
   med notater og pauser med spørsmål, tavlevisning og VLC-lignende
   tastatursnarveier.
   Filene leses lokalt (URL.createObjectURL) og lastes aldri opp.
   Ingenting lagres i nettleseren – bokmerker kan lagres som fil.
   Nettleseren spiller bare formater den selv støtter (MP4, WebM, MP3,
   WAV, M4A, OGG, FLAC). Andre filer får en tydelig melding.
   ========================================================= */
(function () {
  const LV = window.LV;
  const $ = id => document.getElementById(id);
  const esc = s => LV.esc(String(s == null ? "" : s));
  const nyId = () => "f" + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
  function tid(s) {
    if (s == null || !isFinite(s)) return "–:––";
    s = Math.max(0, s); const t = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60), sek = Math.floor(s % 60);
    return (t ? t + ":" + String(m).padStart(2, "0") : m) + ":" + String(sek).padStart(2, "0");
  }
  const LYD = /\.(mp3|wav|m4a|aac|ogg|oga|opus|flac|weba)$/i, VIDEO = /\.(mp4|m4v|webm|ogv|mov|mkv|avi|wmv|flv|mpg|mpeg|3gp|ts|mts|m2ts|divx|vob)$/i, TEKST = /\.(srt|vtt)$/i;
  const GAMMEL = /\.(avi|wmv|flv|mpg|mpeg|divx|vob|mts|m2ts|ts|3gp)$/i;
  const FARTER = [.25, .5, .75, 1, 1.25, 1.5, 2, 3, 4];

  // ---------- Tilstand ----------
  const liste = [];           // { id, fil, navn, url, lyd, varighet, posisjon, feil, tekst: [{ fra, til, tekst }], tekstNavn, merker: [{ id, t, notat, pause }] }
  let aktiv = -1, gjenta = "av", ab = { a: null, b: null }, passert = new Set(), pauseVises = false;
  const bilde = { lys: 100, kontrast: 100, metning: 100, zoom: 100, format: "auto", speil: false, rotasjon: 0 };
  const lyd = { forsterk: 100, bass: 0, mellom: 0, diskant: 0 };
  const tekst = { vis: true, forsinkelse: 0, storrelse: 100, bakgrunn: true, plass: "bunn" };
  let fane = "liste", graf = null, osdTid = null, skjulTid = null;
  const A = () => liste[aktiv];
  const v = () => $("mp-video");

  // ---------- Side ----------
  function side() {
    document.title = "Mediespiller – " + (LV.config ? LV.config.navn : "Les verden");
    $("innhold").innerHTML = '<nav class="brodsmuler" aria-label="Brødsmuler"><a href="index.html">Forside</a> › <a href="laerer.html">For lærere</a> › Mediespiller</nav>' +
      '<header class="sidehode"><p class="overlinje">For lærere · i klasserommet</p><h1>▶️ Mediespiller</h1><p class="ingress">Spill av video- og lydfiler fra din egen maskin – med spilleliste, hastighet, A–B-gjentakelse, undertekster, lydforsterkning, bokmerker og pauser med spørsmål. Filene lastes aldri opp, og ingenting lagres.</p></header>' +
      '<div class="mp-app" id="mp-app">' +
      '<div class="mp-spiller" id="mp-spiller"><div class="mp-scene" id="mp-scene">' +
      '<video id="mp-video" playsinline preload="metadata"></video>' +
      '<div class="mp-lydbilde" id="mp-lydbilde" hidden><span class="mp-lydikon" aria-hidden="true">🎵</span><p id="mp-lydtittel"></p><canvas id="mp-visual" width="600" height="120" aria-hidden="true"></canvas></div>' +
      '<div class="mp-tekst" id="mp-tekst" aria-live="off"></div>' +
      '<div class="mp-tom" id="mp-tom"><p class="mp-tom-ikon" aria-hidden="true">🎞️</p><p><strong>Dra video- eller lydfiler hit</strong></p><p>eller</p><button type="button" class="knapp hoved" data-a="apne">📂 Åpne filer</button><p class="mp-liten">MP4, WebM, MP3, WAV, M4A, OGG og FLAC. Undertekster: .srt og .vtt.</p></div>' +
      '<div class="mp-osd" id="mp-osd" aria-hidden="true"></div>' +
      '<div class="mp-overlegg" id="mp-overlegg" hidden></div>' +
      '<div class="mp-slipp" id="mp-slipp" aria-hidden="true">Slipp filene her</div></div>' +
      '<div class="mp-kontroller" id="mp-kontroller"></div></div>' +
      '<aside class="mp-side" aria-label="Spilleliste og innstillinger"><div class="mp-faner" role="tablist" aria-label="Panel">' +
      [["liste", "📋 Spilleliste"], ["merker", "🔖 Bokmerker"], ["juster", "🎚️ Juster"]].map(([f, t]) => '<button type="button" role="tab" id="mp-fane-' + f + '" aria-controls="mp-panel" data-fane="' + f + '">' + t + "</button>").join("") +
      '</div><div class="mp-panel" id="mp-panel" role="tabpanel"></div></aside></div>' +
      '<p class="kk-melding" id="mp-melding" role="status"></p>' +
      '<section class="le-del" aria-labelledby="mp-th"><h2 id="mp-th">⌨️ Tastatursnarveier</h2><div class="sg-tabell-wrap" tabindex="0" role="region" aria-label="Tastatursnarveier"><table class="sg-tabell mp-taster"><caption class="skjult-visuelt">Tastatursnarveier</caption><thead><tr><th scope="col">Tast</th><th scope="col">Gjør</th><th scope="col">Tast</th><th scope="col">Gjør</th></tr></thead><tbody>' +
      [["Mellomrom", "Spill av / pause", "F", "Fullskjerm (tavle)"], ["← →", "5 sekunder tilbake / fram", "Shift + ← →", "30 sekunder"], ["↑ ↓", "Lyd opp / ned", "M", "Lyd av / på"], ["+ −  eller  ] [", "Raskere / saktere", "=", "Vanlig hastighet"], ["E", "Ett bilde fram", "S", "Skjermbilde"], ["L", "A–B-gjentakelse", "B", "Bokmerke her"], ["N  /  P", "Neste / forrige fil", "V", "Undertekster av / på"], ["G  /  H", "Undertekster tidligere / senere", "Esc", "Ut av fullskjerm"]].map(r => "<tr><td><kbd>" + r[0] + "</kbd></td><td>" + r[1] + "</td><td><kbd>" + r[2] + "</kbd></td><td>" + r[3] + "</td></tr>").join("") + "</tbody></table></div>" +
      '<h2>📁 Hvis en fil ikke vil spilles</h2><p>Nettleseren spiller bare formatene den selv støtter. Gamle formater som AVI, WMV og DivX, mange MKV-filer (særlig med AC3- eller DTS-lyd) og noen ganger H.265/HEVC går ikke. Gjør dem om til MP4 én gang med <strong>VLC</strong> (Medier → Konverter/lagre → «Video – H.264 + MP3 (MP4)») eller <strong>HandBrake</strong>, så virker de her. DVD og Blu-ray kan ikke spilles i nettleseren.</p>' +
      '<p class="rv-merk"><strong>Personvern:</strong> Filene åpnes direkte fra maskinen din og lastes aldri opp. Ingenting lagres i nettleseren. Bokmerker og pauser kan lagres som en egen fil. Husk at filmer og klipp du viser i klassen, må være lovlig anskaffet og kunne vises i undervisning.</p></section>' +
      '<input type="file" id="mp-fil" multiple accept="video/*,audio/*,.mkv,.avi,.wmv,.flac,.m4a,.mov,.srt,.vtt" class="skjult-visuelt" tabindex="-1" aria-hidden="true">' +
      '<input type="file" id="mp-tekstfil" accept=".srt,.vtt,text/vtt" class="skjult-visuelt" tabindex="-1" aria-hidden="true">' +
      '<input type="file" id="mp-merkefil" accept=".json,application/json" class="skjult-visuelt" tabindex="-1" aria-hidden="true">';
    tegnKontroller(); tegnPanel(); kobleHendelser(); oppdaterScene();
  }
  function melding(t) { const m = $("mp-melding"); m.textContent = t; clearTimeout(melding.t); melding.t = setTimeout(() => { m.textContent = ""; }, 7000); }
  function osd(t) { const o = $("mp-osd"); o.textContent = t; o.classList.add("vis"); clearTimeout(osdTid); osdTid = setTimeout(() => o.classList.remove("vis"), 1300); }

  // ---------- Filer ----------
  function leggTilFiler(filer) {
    const arr = Array.from(filer || []); if (!arr.length) return;
    const medier = arr.filter(f => !TEKST.test(f.name) && (LYD.test(f.name) || VIDEO.test(f.name) || /^(audio|video)\//.test(f.type)));
    const tekster = arr.filter(f => TEKST.test(f.name));
    const ukjent = arr.filter(f => !medier.includes(f) && !tekster.includes(f));
    const forste = liste.length;
    medier.forEach(f => liste.push({ id: nyId(), fil: f, navn: f.name, url: URL.createObjectURL(f), lyd: LYD.test(f.name) || /^audio\//.test(f.type), varighet: null, posisjon: 0, feil: GAMMEL.test(f.name) ? "gammel" : "", tekst: null, tekstNavn: "", merker: [] }));
    // Undertekster med samme navn som en mediefil kobles automatisk
    const grunn = n => n.replace(/\.[^.]+$/, "").replace(/\.(no|nb|nn|en|nor|eng|norsk|english)$/i, "").toLowerCase();
    let koblet = 0;
    const venter = tekster.map(f => f.text().then(t => {
      const mal = liste.find(x => grunn(x.navn) === grunn(f.name)) || (liste.length && medier.length === 0 ? A() : null) || (medier.length === 1 ? liste[forste] : null);
      if (mal) { mal.tekst = lesTekst(t, f.name); mal.tekstNavn = f.name; koblet++; }
    }));
    Promise.all(venter).then(() => {
      if (koblet) melding(koblet + (koblet === 1 ? " undertekstfil er koblet til." : " undertekstfiler er koblet til."));
      tegnPanel(); tegnTekst();
    });
    if (ukjent.length) melding("Hoppet over " + ukjent.length + (ukjent.length === 1 ? " fil" : " filer") + " som ikke er lyd, video eller undertekster.");
    if (medier.length && aktiv < 0) velg(forste, true); else { tegnPanel(); tegnKontroller(); }
  }
  // .srt eller .vtt → [{ fra, til, tekst }]
  function lesTekst(t, navn) {
    const ut = [], tidTil = s => { const m = s.trim().replace(",", ".").match(/(?:(\d+):)?(\d+):(\d+(?:\.\d+)?)/); return m ? (+(m[1] || 0)) * 3600 + (+m[2]) * 60 + (+m[3]) : null; };
    String(t).replace(/\r/g, "").split(/\n{2,}/).forEach(blokk => {
      const linjer = blokk.split("\n"), i = linjer.findIndex(l => l.includes("-->")); if (i < 0) return;
      const [a, b] = linjer[i].split("-->"), fra = tidTil(a), til = tidTil(b.split(/\s/).filter(Boolean)[0] || "");
      const tx = linjer.slice(i + 1).join("\n").replace(/<(?!\/?(i|b|u)>)[^>]*>/g, "").replace(/\{[^}]*\}/g, "").trim();
      if (fra != null && til != null && tx) ut.push({ fra: fra, til: til, tekst: tx });
    });
    if (!ut.length) melding("Fant ingen undertekster i «" + navn + "».");
    return ut;
  }
  function velg(i, spill) {
    if (i < 0 || i >= liste.length) return;
    const vid = v(); if (A() && isFinite(vid.currentTime)) A().posisjon = vid.currentTime;
    aktiv = i; ab = { a: null, b: null }; passert = new Set(); skjulOverlegg();
    const f = A(); vid.src = f.url; vid.load();
    vid.onloadedmetadata = () => {
      vid.onloadedmetadata = null; if (A() !== f) return;
      f.varighet = vid.duration;
      if (f.posisjon && f.posisjon < vid.duration - 1) vid.currentTime = f.posisjon;
      if (!f.lyd && vid.videoWidth === 0) { f.feil = "bilde"; melding("«" + f.navn + "»: Bare lyden kan spilles. Nettleseren støtter ikke bildeformatet – gjør filen om til MP4 (H.264)."); }
      else if (f.feil === "gammel") f.feil = "";
      tegnPanel(); tegnKontroller(); oppdaterScene();
      passert = new Set(f.merker.filter(m => m.t < vid.currentTime - .3).map(m => m.id));
    };
    oppdaterScene(); tegnPanel(); tegnKontroller(); tegnTekst();
    if (spill) vid.play().catch(() => {});
  }
  function fjern(i) {
    const f = liste[i]; URL.revokeObjectURL(f.url); liste.splice(i, 1);
    if (i === aktiv) { const vid = v(); vid.pause(); vid.removeAttribute("src"); vid.load(); aktiv = -1; if (liste.length) velg(Math.min(i, liste.length - 1), false); }
    else if (i < aktiv) aktiv--;
    oppdaterScene(); tegnPanel(); tegnKontroller();
  }
  function neste(retning) {
    if (!liste.length) return;
    let n = aktiv + retning;
    if (n >= liste.length) { if (gjenta === "alle") n = 0; else return; }
    if (n < 0) n = gjenta === "alle" ? liste.length - 1 : 0;
    velg(n, true);
  }
  function oppdaterScene() {
    const f = A();
    $("mp-tom").hidden = !!f;
    $("mp-video").hidden = !f || f.lyd;
    $("mp-lydbilde").hidden = !f || !f.lyd;
    if (f && f.lyd) $("mp-lydtittel").textContent = f.navn.replace(/\.[^.]+$/, "");
    brukBilde();
  }

  // ---------- Kontrollinje ----------
  // Husk hvilken knapp som hadde fokus når et område tegnes på nytt
  function husk(omr) {
    const a = document.activeElement; if (!a || !omr.contains(a)) return () => {};
    const sel = a.id ? "#" + a.id : a.dataset.a ? '[data-a="' + a.dataset.a + '"]' + (a.dataset.i != null ? '[data-i="' + a.dataset.i + '"]' : "") + (a.dataset.id ? '[data-id="' + a.dataset.id + '"]' : "") : a.dataset.seg ? '[data-seg="' + a.dataset.seg + '"][data-v="' + a.dataset.v + '"]' : null;
    return () => { const n = sel && omr.querySelector(sel); if (n && !n.disabled) n.focus(); else if (sel) { const r = omr.querySelector("button:not([disabled])"); if (r) r.focus(); } };
  }
  function tegnKontroller() {
    const k = $("mp-kontroller"); if (!k) return;
    const tilbake = husk(k);
    const f = A(), vid = v(), har = !!f;
    const fart = vid ? vid.playbackRate : 1;
    k.innerHTML =
      '<div class="mp-tidslinje"><span class="mp-tid" id="mp-naa">' + tid(har ? vid.currentTime : null) + '</span>' +
      '<div class="mp-spor"><input type="range" id="mp-sok" min="0" max="1000" step="1" value="0" aria-label="Posisjon i filen"' + (har ? "" : " disabled") + '><div class="mp-merker" id="mp-merkespor" aria-hidden="true"></div></div>' +
      '<span class="mp-tid" id="mp-total">' + tid(har ? f.varighet : null) + '</span></div>' +
      '<div class="mp-rad">' +
      '<div class="mp-kgruppe">' +
      knapp("forrige", "⏮", "Forrige fil (P)", !har || liste.length < 2 && gjenta !== "alle") +
      knapp("tilbake", "↺10", "10 sekunder tilbake (←: 5 s)", !har) +
      '<button type="button" class="mp-knapp mp-spill" data-a="spill" id="mp-spillknapp" aria-label="' + (har && !vid.paused ? "Pause" : "Spill av") + ' (mellomrom)"' + (har ? "" : " disabled") + '>' + (har && !vid.paused ? "⏸" : "▶") + "</button>" +
      knapp("fram", "10↻", "10 sekunder fram (→: 5 s)", !har) +
      knapp("neste", "⏭", "Neste fil (N)", !har || liste.length < 2 && gjenta !== "alle") +
      knapp("stopp", "⏹", "Stopp og gå til start", !har) + "</div>" +
      '<div class="mp-kgruppe">' +
      '<button type="button" class="mp-knapp" data-a="lydav" aria-pressed="' + (vid && vid.muted) + '" aria-label="Lyd av (M)">' + (vid && vid.muted ? "🔇" : "🔊") + "</button>" +
      '<input type="range" id="mp-volum" class="mp-volum" min="0" max="200" step="5" value="' + (vid ? volumNaa() : 100) + '" aria-label="Lydstyrke (prosent, over 100 forsterker)">' +
      '<span class="mp-verdi" id="mp-volumtall">' + volumTekst() + "</span></div>" +
      '<div class="mp-kgruppe">' +
      '<label class="skjult-visuelt" for="mp-fart">Hastighet</label><select id="mp-fart" class="cs-felt mp-fart">' + FARTER.concat(FARTER.includes(fart) ? [] : [fart]).sort((a, b) => a - b).map(x => '<option value="' + x + '"' + (x === fart ? " selected" : "") + ">" + String(x).replace(".", ",") + "×</option>").join("") + "</select>" +
      '<button type="button" class="mp-knapp' + (ab.a != null ? " mp-paa" : "") + '" data-a="ab" aria-pressed="' + (ab.b != null) + '" aria-label="A–B-gjentakelse (L): ' + (ab.a == null ? "sett A" : ab.b == null ? "sett B" : "av") + '"' + (har ? "" : " disabled") + ">" + (ab.a == null ? "A–B" : ab.b == null ? "A–?" : "A–B ✓") + "</button>" +
      '<button type="button" class="mp-knapp" data-a="gjenta" aria-label="Gjenta: ' + { av: "av", en: "denne filen", alle: "hele listen" }[gjenta] + '">' + { av: "🔁<small>av</small>", en: "🔂", alle: "🔁" }[gjenta] + "</button>" +
      knapp("bilde", "⏭︎1", "Ett bilde fram (E)", !har || f.lyd) +
      knapp("merke", "🔖", "Bokmerke her (B)", !har) +
      '<button type="button" class="mp-knapp" data-a="tekstvis" aria-pressed="' + !!(tekst.vis && har && f.tekst) + '" aria-label="Undertekster (V)"' + (har && f.tekst ? "" : " disabled") + ">CC</button>" +
      knapp("skjerm", "📷", "Skjermbilde (S)", !har || f.lyd) +
      knapp("fullskjerm", "⛶", "Fullskjerm (F)", !har) + "</div></div>";
    tilbake(); oppdaterTid(); tegnMerkespor();
  }
  function knapp(a, ikon, navn, av) { return '<button type="button" class="mp-knapp" data-a="' + a + '" aria-label="' + navn + '" title="' + navn + '"' + (av ? " disabled" : "") + ">" + ikon + "</button>"; }
  function volumTekst() { const vid = v(); if (!vid || vid.muted) return "av"; return Math.round(vid.volume * 100 * lyd.forsterk / 100) + " %"; }
  function oppdaterTid() {
    const vid = v(), f = A(); if (!vid || !f) return;
    const d = vid.duration, s = $("mp-sok");
    if ($("mp-naa")) $("mp-naa").textContent = tid(vid.currentTime);
    if ($("mp-total")) $("mp-total").textContent = tid(isFinite(d) ? d : f.varighet);
    if (s && isFinite(d) && d > 0 && document.activeElement !== s) {
      s.value = Math.round(vid.currentTime / d * 1000);
      s.setAttribute("aria-valuetext", tid(vid.currentTime) + " av " + tid(d));
      s.style.setProperty("--fyll", (vid.currentTime / d * 100) + "%");
    }
  }
  function tegnMerkespor() {
    const el = $("mp-merkespor"), f = A(), d = v() && v().duration; if (!el) return;
    if (!f || !isFinite(d) || d <= 0) { el.innerHTML = ""; return; }
    let h = f.merker.map(m => '<span class="mp-prikk' + (m.pause ? " mp-prikk-pause" : "") + '" style="left:' + (m.t / d * 100) + '%"></span>').join("");
    if (ab.a != null) { const b = ab.b != null ? ab.b : ab.a; h += '<span class="mp-ab" style="left:' + (ab.a / d * 100) + "%;width:" + Math.max(.4, (b - ab.a) / d * 100) + '%"></span>'; }
    el.innerHTML = h;
  }

  // ---------- Lyd: forsterkning og equalizer (Web Audio) ----------
  function lagGraf() {
    if (graf) { if (graf.ctx.state === "suspended") graf.ctx.resume(); return graf; }
    const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return null;
    try {
      const ctx = new AC(), kilde = ctx.createMediaElementSource(v());
      const bass = ctx.createBiquadFilter(); bass.type = "lowshelf"; bass.frequency.value = 250;
      const mellom = ctx.createBiquadFilter(); mellom.type = "peaking"; mellom.frequency.value = 1000; mellom.Q.value = 1;
      const diskant = ctx.createBiquadFilter(); diskant.type = "highshelf"; diskant.frequency.value = 4000;
      const gain = ctx.createGain(), analyse = ctx.createAnalyser(); analyse.fftSize = 256;
      kilde.connect(bass); bass.connect(mellom); mellom.connect(diskant); diskant.connect(gain); gain.connect(analyse); analyse.connect(ctx.destination);
      graf = { ctx: ctx, bass: bass, mellom: mellom, diskant: diskant, gain: gain, analyse: analyse };
      brukLyd(); return graf;
    } catch (e) { return null; }
  }
  function brukLyd() {
    if (!graf) return;
    graf.gain.gain.value = Math.max(1, lyd.forsterk / 100);
    graf.bass.gain.value = lyd.bass; graf.mellom.gain.value = lyd.mellom; graf.diskant.gain.value = lyd.diskant;
  }
  // Volum 0–100 % styres av videoelementet, 100–200 % av forsterkeren
  function settVolum(p) {
    p = Math.max(0, Math.min(200, Math.round(p))); const vid = v();
    vid.volume = Math.min(1, p / 100); lyd.forsterk = Math.max(100, p);
    if (p > 100) lagGraf();
    brukLyd(); vid.muted = false;
    const vol = $("mp-volum"); if (vol && document.activeElement !== vol) vol.value = p;
    if ($("mp-volumtall")) $("mp-volumtall").textContent = volumTekst();
    const lb = document.querySelector('[data-a="lydav"]'); if (lb) { lb.textContent = "🔊"; lb.setAttribute("aria-pressed", "false"); }
    return p;
  }
  const volumNaa = () => Math.round(v().volume * 100) + Math.max(0, lyd.forsterk - 100);
  function visualiser() {
    const c = $("mp-visual"), f = A();
    if (c && f && f.lyd && graf && !v().paused) {
      const g = c.getContext("2d"), data = new Uint8Array(graf.analyse.frequencyBinCount); graf.analyse.getByteFrequencyData(data);
      const w = c.width, h = c.height, n = 48, bw = w / n;
      g.clearRect(0, 0, w, h); g.fillStyle = getComputedStyle(c).color || "#2563eb";
      for (let i = 0; i < n; i++) { const val = data[Math.floor(Math.pow(i / n, 1.8) * data.length * .75)] / 255; g.fillRect(i * bw + 1, h - val * h, bw - 2, val * h); }
    }
    requestAnimationFrame(visualiser);
  }

  // ---------- Sidepanel ----------
  function tegnPanel() {
    document.querySelectorAll(".mp-faner [role=tab]").forEach(b => { const p = b.dataset.fane === fane; b.setAttribute("aria-selected", p); b.tabIndex = p ? 0 : -1; });
    const p = $("mp-panel"); if (!p) return;
    p.setAttribute("aria-labelledby", "mp-fane-" + fane);
    const tilbake = husk(p);
    p.innerHTML = fane === "liste" ? panelListe() : fane === "merker" ? panelMerker() : panelJuster();
    tilbake();
  }
  function panelListe() {
    const t = '<div class="mu-knapper"><button type="button" class="knapp liten hoved" data-a="apne">📂 Legg til filer</button>' +
      (A() ? '<button type="button" class="knapp liten" data-a="apnetekst">💬 Legg til undertekster</button>' : "") +
      (liste.length ? '<button type="button" class="knapp liten" data-a="tom">Tøm listen</button>' : "") + "</div>";
    if (!liste.length) return t + '<p class="kk-tom">Spillelisten er tom. Dra filer inn i spilleren eller trykk «Legg til filer». Du kan velge mange filer på én gang.</p>';
    return t + '<ol class="mp-liste">' + liste.map((f, i) =>
      '<li class="' + (i === aktiv ? "mp-aktiv" : "") + (f.feil ? " mp-feil" : "") + '"' + (i === aktiv ? ' aria-current="true"' : "") + '>' +
      '<button type="button" class="mp-filnavn" data-a="velg" data-i="' + i + '"><span aria-hidden="true">' + (i === aktiv ? (v().paused ? "⏸" : "▶") : f.lyd ? "🎵" : "🎬") + '</span> <span class="mp-navn">' + esc(f.navn) + "</span>" +
      '<span class="mp-info">' + (f.varighet ? tid(f.varighet) : "") + (f.tekst ? " · 💬" : "") + (f.merker.length ? " · 🔖" + f.merker.length : "") + "</span></button>" +
      (f.feil === "gammel" ? '<span class="mp-advarsel">Formatet støttes kanskje ikke – prøv, eller gjør om til MP4.</span>' : f.feil === "spill" ? '<span class="mp-advarsel">Kan ikke spilles i nettleseren. Gjør om til MP4.</span>' : f.feil === "bilde" ? '<span class="mp-advarsel">Bare lyden kan spilles.</span>' : "") +
      '<span class="mp-flytt">' +
      '<button type="button" class="kk-ikonknapp" data-a="opp" data-i="' + i + '" aria-label="Flytt «' + esc(f.navn) + '» opp"' + (i ? "" : " disabled") + ">▲</button>" +
      '<button type="button" class="kk-ikonknapp" data-a="ned" data-i="' + i + '" aria-label="Flytt «' + esc(f.navn) + '» ned"' + (i < liste.length - 1 ? "" : " disabled") + ">▼</button>" +
      '<button type="button" class="kk-ikonknapp" data-a="fjern" data-i="' + i + '" aria-label="Fjern «' + esc(f.navn) + '» fra listen">✕</button></span></li>').join("") + "</ol>";
  }
  function panelMerker() {
    const f = A();
    if (!f) return '<p class="kk-tom">Åpne en fil først. Da kan du sette bokmerker med notater, og pauser som stopper filmen og viser et spørsmål til klassen.</p>';
    const ms = f.merker.slice().sort((a, b) => a.t - b.t);
    return '<p class="mp-liten">Bokmerker for <strong>' + esc(f.navn) + '</strong>. Kryss av for «Pause» for å stoppe og vise notatet på skjermen.</p>' +
      '<div class="mu-knapper"><button type="button" class="knapp liten hoved" data-a="merke">🔖 Bokmerke ved ' + tid(v().currentTime) + "</button></div>" +
      (ms.length ? '<ol class="mp-merkeliste">' + ms.map(m =>
        '<li><button type="button" class="knapp liten mp-hopp" data-a="hopp" data-id="' + m.id + '" aria-label="Gå til ' + tid(m.t) + '">' + tid(m.t) + "</button>" +
        '<label class="skjult-visuelt" for="mp-n-' + m.id + '">Notat eller spørsmål ved ' + tid(m.t) + "</label>" +
        '<textarea id="mp-n-' + m.id + '" class="cs-felt" rows="2" data-notat="' + m.id + '" placeholder="Notat eller spørsmål til klassen">' + esc(m.notat) + "</textarea>" +
        '<span class="mp-merkevalg"><label><input type="checkbox" data-pause="' + m.id + '"' + (m.pause ? " checked" : "") + "> Pause</label>" +
        '<button type="button" class="kk-ikonknapp" data-a="slettmerke" data-id="' + m.id + '" aria-label="Slett bokmerket ved ' + tid(m.t) + '">✕</button></span></li>').join("") + "</ol>"
        : '<p class="kk-tom">Ingen bokmerker ennå. Trykk <kbd>B</kbd> mens filmen går.</p>') +
      '<div class="mu-knapper"><button type="button" class="knapp liten" data-a="lagremerker"' + (liste.some(x => x.merker.length) ? "" : " disabled") + '>💾 Lagre bokmerker som fil</button><button type="button" class="knapp liten" data-a="apnemerker">📂 Åpne bokmerkefil</button></div>' +
      '<p class="mp-liten">Bokmerkefilen kjenner igjen filmene på filnavn og størrelse, så du kan bruke den igjen neste gang du viser samme film.</p>';
  }
  function glider(id, navn, min, max, steg, verdi, enhet) {
    return '<div class="mp-glider"><label for="' + id + '">' + navn + '</label><input type="range" id="' + id + '" min="' + min + '" max="' + max + '" step="' + steg + '" value="' + verdi + '" aria-valuetext="' + verdi + " " + enhet + '"><output for="' + id + '" id="' + id + '-ut">' + String(verdi).replace(".", ",") + " " + enhet + "</output></div>";
  }
  function segment(navn, felt, valg, verdi) {
    return '<div class="mp-seg" role="group" aria-label="' + navn + '"><span class="mp-seg-navn" aria-hidden="true">' + navn + '</span><span class="kk-segment">' + valg.map(([k, t]) => '<button type="button" data-seg="' + felt + '" data-v="' + k + '" aria-pressed="' + (String(verdi) === String(k)) + '">' + t + "</button>").join("") + "</span></div>";
  }
  function panelJuster() {
    return '<fieldset class="mp-sett"><legend>🖼️ Bilde</legend>' +
      glider("mp-lys", "Lysstyrke", 30, 200, 5, bilde.lys, "%") + glider("mp-kontrast", "Kontrast", 30, 200, 5, bilde.kontrast, "%") + glider("mp-metning", "Metning", 0, 200, 5, bilde.metning, "%") + glider("mp-zoom", "Zoom", 100, 300, 10, bilde.zoom, "%") +
      segment("Bildeformat", "format", [["auto", "Auto"], ["16:9", "16:9"], ["4:3", "4:3"], ["fyll", "Fyll"]], bilde.format) +
      '<div class="mu-knapper"><button type="button" class="knapp liten" data-a="speil" aria-pressed="' + bilde.speil + '">↔ Speilvend</button><button type="button" class="knapp liten" data-a="roter">⟳ Roter 90°</button><button type="button" class="knapp liten" data-a="nullbilde">Nullstill bilde</button></div></fieldset>' +
      '<fieldset class="mp-sett"><legend>🔊 Lyd</legend>' +
      glider("mp-forsterk", "Lydstyrke", 0, 200, 5, volumNaa(), "%") +
      '<p class="mp-liten">Over 100 % forsterkes lyden – nyttig for svake opptak. Skru ned hvis det skurrer.</p>' +
      glider("mp-bass", "Bass", -12, 12, 1, lyd.bass, "dB") + glider("mp-mellom", "Mellomtone (tale)", -12, 12, 1, lyd.mellom, "dB") + glider("mp-diskant", "Diskant", -12, 12, 1, lyd.diskant, "dB") +
      '<div class="mu-knapper"><button type="button" class="knapp liten" data-a="tale">🗣️ Tydelig tale</button><button type="button" class="knapp liten" data-a="nulllyd">Nullstill lyd</button></div></fieldset>' +
      '<fieldset class="mp-sett"><legend>💬 Undertekster</legend>' +
      (A() && A().tekst ? '<p class="mp-liten">Fil: ' + esc(A().tekstNavn) + " (" + A().tekst.length + " linjer)</p>" : '<p class="mp-liten">Ingen undertekster for denne filen. Legg en .srt- eller .vtt-fil med samme navn i listen, eller bruk knappen under.</p>') +
      '<div class="mu-knapper"><button type="button" class="knapp liten" data-a="apnetekst"' + (A() ? "" : " disabled") + '>💬 Velg undertekstfil</button></div>' +
      glider("mp-forsink", "Forsinkelse", -10, 10, .1, tekst.forsinkelse, "s") + glider("mp-tstr", "Størrelse", 60, 250, 10, tekst.storrelse, "%") +
      segment("Plassering", "plass", [["bunn", "Nederst"], ["topp", "Øverst"]], tekst.plass) +
      segment("Bakgrunn", "bakgrunn", [["true", "Mørk boks"], ["false", "Bare skygge"]], tekst.bakgrunn) + "</fieldset>";
  }

  // ---------- Bilde ----------
  function brukBilde() {
    const vid = v(), sc = $("mp-scene"); if (!vid) return;
    vid.style.filter = "brightness(" + bilde.lys + "%) contrast(" + bilde.kontrast + "%) saturate(" + bilde.metning + "%)";
    const sv = bilde.rotasjon % 180 !== 0;
    let skala = bilde.zoom / 100;
    if (sv && sc.clientWidth && sc.clientHeight) {
      const W = sc.clientWidth, H = sc.clientHeight, vw = vid.videoWidth || 16, vh = vid.videoHeight || 9, k = Math.min(W / vw, H / vh);
      skala *= Math.min(W / (vh * k), H / (vw * k));
    }
    vid.style.transform = "rotate(" + bilde.rotasjon + "deg) scale(" + (bilde.speil ? -skala : skala) + "," + skala + ")";
    vid.style.objectFit = bilde.format === "fyll" ? "cover" : bilde.format === "auto" ? "contain" : "fill";
    vid.style.aspectRatio = bilde.format === "16:9" ? "16 / 9" : bilde.format === "4:3" ? "4 / 3" : "";
    vid.classList.toggle("mp-fast", bilde.format === "16:9" || bilde.format === "4:3");
  }

  // ---------- Undertekster ----------
  function tegnTekst() {
    const el = $("mp-tekst"), f = A(); if (!el) return;
    el.className = "mp-tekst mp-" + tekst.plass + (tekst.bakgrunn ? " mp-boks" : "");
    el.style.fontSize = "calc(var(--ms-tekst, 1.4rem) * " + tekst.storrelse / 100 + ")";
    if (!f || !f.tekst || !tekst.vis) { el.innerHTML = ""; return; }
    const t = v().currentTime - tekst.forsinkelse;
    const linjer = f.tekst.filter(c => t >= c.fra && t <= c.til);
    const h = linjer.map(c => "<span>" + esc(c.tekst).replace(/&lt;(\/?)(i|b|u)&gt;/g, "<$1$2>").replace(/\n/g, "<br>") + "</span>").join("<br>");
    if (el.dataset.h !== h) { el.innerHTML = h; el.dataset.h = h; }
  }

  // ---------- Bokmerker og pauser ----------
  function nyttMerke() {
    const f = A(); if (!f) return;
    const t = Math.round(v().currentTime * 10) / 10;
    if (f.merker.some(m => Math.abs(m.t - t) < .5)) { osd("Det finnes allerede et bokmerke her"); return; }
    const m = { id: nyId(), t: t, notat: "", pause: false }; f.merker.push(m); passert.add(m.id);
    osd("🔖 Bokmerke ved " + tid(t)); tegnMerkespor();
    if (fane !== "merker") { fane = "merker"; }
    tegnPanel();
    const ta = $("mp-n-" + m.id); if (ta && !document.fullscreenElement) ta.focus();
  }
  function sjekkPauser() {
    const f = A(), vid = v(); if (!f || vid.paused || pauseVises) return;
    const t = vid.currentTime;
    for (const m of f.merker) {
      if (!m.pause || passert.has(m.id)) continue;
      if (t >= m.t && t < m.t + 1.5) { passert.add(m.id); vid.pause(); visPause(m); return; }
    }
  }
  function visPause(m) {
    pauseVises = true;
    const o = $("mp-overlegg");
    o.innerHTML = '<div class="mp-pauseboks" role="dialog" aria-modal="false" aria-labelledby="mp-pt"><p class="mp-pausetid" id="mp-pt">⏸ Pause · ' + tid(m.t) + '</p><p class="mp-pausetekst">' + (m.notat ? esc(m.notat).replace(/\n/g, "<br>") : "Snakk sammen om det dere har sett så langt.") + '</p><button type="button" class="knapp hoved" data-a="fortsett">▶ Fortsett</button></div>';
    o.hidden = false; o.querySelector("button").focus();
  }
  function skjulOverlegg() { pauseVises = false; const o = $("mp-overlegg"); if (o) { o.hidden = true; o.innerHTML = ""; } }
  function lagreMerker() {
    const data = { type: "les-verden-mediespiller", versjon: 1, laget: new Date().toISOString().slice(0, 10), filer: liste.filter(f => f.merker.length).map(f => ({ navn: f.navn, storrelse: f.fil.size, merker: f.merker.slice().sort((a, b) => a.t - b.t).map(m => ({ t: m.t, notat: m.notat, pause: m.pause })) })) };
    const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([JSON.stringify(data, null, 1)], { type: "application/json" }));
    a.download = "bokmerker-" + (data.filer.length === 1 ? data.filer[0].navn.replace(/\.[^.]+$/, "").replace(/[^\wæøåÆØÅ-]+/g, "-").slice(0, 40) : data.laget) + ".json";
    document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000);
    melding("Bokmerkene er lagret som fil.");
  }
  function apneMerker(fil) {
    fil.text().then(t => {
      let d; try { d = JSON.parse(t); } catch (e) { melding("Filen kunne ikke leses."); return; }
      if (!d || d.type !== "les-verden-mediespiller" || !Array.isArray(d.filer)) { melding("Dette er ikke en bokmerkefil fra Mediespilleren."); return; }
      let n = 0, uten = [];
      d.filer.forEach(df => {
        const f = liste.find(x => x.navn === df.navn && x.fil.size === df.storrelse) || liste.find(x => x.navn === df.navn);
        if (!f) { uten.push(df.navn); return; }
        (df.merker || []).forEach(m => {
          if (typeof m.t !== "number" || f.merker.some(x => Math.abs(x.t - m.t) < .5)) return;
          f.merker.push({ id: nyId(), t: m.t, notat: String(m.notat || "").slice(0, 2000), pause: !!m.pause }); n++;
        });
      });
      melding(n + (n === 1 ? " bokmerke" : " bokmerker") + " lagt til." + (uten.length ? " Åpne disse filene først: " + uten.join(", ") + "." : ""));
      if (A()) passert = new Set(A().merker.filter(m => m.t < v().currentTime - .3).map(m => m.id));
      tegnPanel(); tegnMerkespor();
    });
  }

  // ---------- Skjermbilde ----------
  function skjermbilde() {
    const vid = v(), f = A(); if (!f || f.lyd || !vid.videoWidth) return;
    const sv = bilde.rotasjon % 180 !== 0, w = vid.videoWidth, h = vid.videoHeight;
    const c = document.createElement("canvas"); c.width = sv ? h : w; c.height = sv ? w : h;
    const g = c.getContext("2d");
    g.filter = "brightness(" + bilde.lys + "%) contrast(" + bilde.kontrast + "%) saturate(" + bilde.metning + "%)";
    g.translate(c.width / 2, c.height / 2); g.rotate(bilde.rotasjon * Math.PI / 180); if (bilde.speil) g.scale(-1, 1);
    try { g.drawImage(vid, -w / 2, -h / 2, w, h); } catch (e) { melding("Skjermbilde virket ikke for denne filen."); return; }
    c.toBlob(b => {
      if (!b) return;
      const a = document.createElement("a"); a.href = URL.createObjectURL(b);
      a.download = f.navn.replace(/\.[^.]+$/, "") + "-" + tid(vid.currentTime).replace(/:/g, ".") + ".png";
      document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000);
      osd("📷 Skjermbilde lagret");
    }, "image/png");
  }

  // ---------- Fullskjerm ----------
  function fullskjerm() {
    const el = $("mp-spiller");
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
    else if (el.requestFullscreen) el.requestFullscreen().catch(() => melding("Fullskjerm er ikke tillatt her."));
  }
  function visKontroller() {
    const sp = $("mp-spiller"); sp.classList.remove("mp-skjult");
    clearTimeout(skjulTid);
    if (document.fullscreenElement && !v().paused) skjulTid = setTimeout(() => sp.classList.add("mp-skjult"), 2500);
  }

  // ---------- Handlinger ----------
  function hopp(s) { const vid = v(); if (!A() || !isFinite(vid.duration)) return; vid.currentTime = Math.max(0, Math.min(vid.duration - .05, vid.currentTime + s)); osd((s > 0 ? "⏩ +" : "⏪ ") + s + " s"); }
  function settFart(x) {
    x = Math.max(.25, Math.min(4, Math.round(x * 100) / 100)); const vid = v();
    vid.playbackRate = x; vid.preservesPitch = vid.mozPreservesPitch = vid.webkitPreservesPitch = true;
    osd("Hastighet " + String(x).replace(".", ",") + "×");
    const s = $("mp-fart"); if (s) { if (![...s.options].some(o => +o.value === x)) tegnKontroller(); else s.value = String(x); }
  }
  function fartSteg(r) { const x = v().playbackRate; let n; if (r > 0) n = FARTER.find(f => f > x + .001) || 4; else n = FARTER.slice().reverse().find(f => f < x - .001) || .25; settFart(n); }
  function settAB() {
    const vid = v(); if (!A()) return;
    if (ab.a == null) { ab.a = vid.currentTime; osd("A satt ved " + tid(ab.a)); }
    else if (ab.b == null) { if (vid.currentTime <= ab.a + .3) { osd("B må være etter A"); return; } ab.b = vid.currentTime; vid.currentTime = ab.a; osd("Gjentar " + tid(ab.a) + "–" + tid(ab.b)); }
    else { ab = { a: null, b: null }; osd("A–B av"); }
    tegnKontroller();
  }
  function bildeFram() {
    const vid = v(); if (!A() || A().lyd) return;
    vid.pause(); vid.currentTime = Math.min(vid.duration || 0, vid.currentTime + 1 / 30); osd("Ett bilde fram");
  }
  function spillPause() {
    const vid = v(); if (!A()) return;
    if (pauseVises) { skjulOverlegg(); vid.play().catch(() => {}); return; }
    if (vid.paused) { lagGraf(); vid.play().catch(e => feilSpill(e)); } else vid.pause();
  }
  function feilSpill(e) { if (e && e.name === "NotAllowedError") return; markerFeil(); }
  function markerFeil() {
    const f = A(); if (!f) return; f.feil = "spill";
    melding("«" + f.navn + "» kan ikke spilles i nettleseren. Gjør filen om til MP4 med VLC eller HandBrake – se forklaringen nederst på siden.");
    tegnPanel();
  }

  function handling(a, el) {
    const vid = v(), i = el && el.dataset.i != null ? +el.dataset.i : -1;
    switch (a) {
      case "apne": $("mp-fil").click(); break;
      case "apnetekst": $("mp-tekstfil").click(); break;
      case "apnemerker": $("mp-merkefil").click(); break;
      case "lagremerker": lagreMerker(); break;
      case "spill": spillPause(); break;
      case "stopp": vid.pause(); vid.currentTime = 0; skjulOverlegg(); passert = new Set(); break;
      case "tilbake": hopp(-10); break;
      case "fram": hopp(10); break;
      case "forrige": if (vid.currentTime > 3) vid.currentTime = 0; else neste(-1); break;
      case "neste": neste(1); break;
      case "lydav": vid.muted = !vid.muted; osd(vid.muted ? "🔇 Lyd av" : "🔊 Lyd på"); tegnKontroller(); break;
      case "ab": settAB(); break;
      case "gjenta": gjenta = { av: "en", en: "alle", alle: "av" }[gjenta]; osd({ av: "Gjenta av", en: "🔂 Gjentar denne filen", alle: "🔁 Gjentar hele listen" }[gjenta]); tegnKontroller(); break;
      case "bilde": bildeFram(); break;
      case "merke": nyttMerke(); break;
      case "tekstvis": tekst.vis = !tekst.vis; osd(tekst.vis ? "Undertekster på" : "Undertekster av"); tegnTekst(); tegnKontroller(); break;
      case "skjerm": skjermbilde(); break;
      case "fullskjerm": fullskjerm(); break;
      case "fortsett": skjulOverlegg(); vid.play().catch(() => {}); $("mp-spillknapp") && $("mp-spillknapp").focus(); break;
      case "velg": if (i === aktiv) spillPause(); else { lagGraf(); velg(i, true); } break;
      case "opp": case "ned": {
        const j = a === "opp" ? i - 1 : i + 1; if (j < 0 || j >= liste.length) break;
        const [f] = liste.splice(i, 1); liste.splice(j, 0, f);
        if (aktiv === i) aktiv = j; else if (aktiv === j) aktiv = i;
        tegnPanel(); const b = document.querySelector('[data-a="' + a + '"][data-i="' + j + '"]'); (b && !b.disabled ? b : document.querySelector('[data-a="velg"][data-i="' + j + '"]')).focus(); break;
      }
      case "fjern": fjern(i); { const b = document.querySelector('[data-a="velg"][data-i="' + Math.min(i, liste.length - 1) + '"]') || document.querySelector('[data-a="apne"]'); if (b) b.focus(); } break;
      case "tom": if (!confirm("Tømme spillelisten? Bokmerker som ikke er lagret som fil, forsvinner.")) break;
        vid.pause(); vid.removeAttribute("src"); vid.load(); liste.forEach(f => URL.revokeObjectURL(f.url)); liste.length = 0; aktiv = -1; ab = { a: null, b: null }; skjulOverlegg();
        oppdaterScene(); tegnPanel(); tegnKontroller(); tegnTekst(); break;
      case "hopp": { const m = A() && A().merker.find(x => x.id === el.dataset.id); if (m) { vid.currentTime = Math.max(0, m.t - .05); osd("🔖 " + tid(m.t)); } break; }
      case "slettmerke": { const f = A(); f.merker = f.merker.filter(x => x.id !== el.dataset.id); tegnPanel(); tegnMerkespor(); const b = document.querySelector('[data-a="merke"]'); if (b) b.focus(); break; }
      case "speil": bilde.speil = !bilde.speil; brukBilde(); tegnPanel(); fokus('[data-a="speil"]'); break;
      case "roter": bilde.rotasjon = (bilde.rotasjon + 90) % 360; brukBilde(); osd("Rotert " + bilde.rotasjon + "°"); break;
      case "nullbilde": Object.assign(bilde, { lys: 100, kontrast: 100, metning: 100, zoom: 100, format: "auto", speil: false, rotasjon: 0 }); brukBilde(); tegnPanel(); fokus('[data-a="nullbilde"]'); break;
      case "tale": lagGraf(); Object.assign(lyd, { bass: -6, mellom: 5, diskant: 2 }); brukLyd(); tegnPanel(); fokus('[data-a="tale"]'); osd("🗣️ Tydelig tale"); break;
      case "nulllyd": Object.assign(lyd, { bass: 0, mellom: 0, diskant: 0 }); settVolum(100); brukLyd(); tegnPanel(); tegnKontroller(); fokus('[data-a="nulllyd"]'); break;
    }
  }
  function fokus(sel) { const b = document.querySelector(sel); if (b) b.focus(); }

  function glidEndret(el) {
    const id = el.id, x = +el.value, ut = $(id + "-ut");
    const map = { "mp-lys": ["b", "lys", "%"], "mp-kontrast": ["b", "kontrast", "%"], "mp-metning": ["b", "metning", "%"], "mp-zoom": ["b", "zoom", "%"], "mp-bass": ["l", "bass", "dB"], "mp-mellom": ["l", "mellom", "dB"], "mp-diskant": ["l", "diskant", "dB"], "mp-forsink": ["t", "forsinkelse", "s"], "mp-tstr": ["t", "storrelse", "%"], "mp-forsterk": ["v", "", "%"] };
    const m = map[id]; if (!m) return;
    if (m[0] === "b") { bilde[m[1]] = x; brukBilde(); }
    else if (m[0] === "l") { lagGraf(); lyd[m[1]] = x; brukLyd(); }
    else if (m[0] === "t") { tekst[m[1]] = x; tegnTekst(); }
    else { settVolum(x); const vol = $("mp-volum"); if (vol) vol.value = x; }
    const vis = String(Math.round(x * 10) / 10).replace(".", ",") + " " + m[2];
    if (ut) ut.textContent = vis; el.setAttribute("aria-valuetext", vis);
  }

  // ---------- Hendelser ----------
  function kobleHendelser() {
    const app = $("mp-app"), vid = v(), sc = $("mp-scene");
    document.addEventListener("click", e => {
      const b = e.target.closest("[data-a]"); if (b && !b.disabled && (app.contains(b) || b.closest("#innhold"))) { handling(b.dataset.a, b); return; }
      const s = e.target.closest("[data-seg]");
      if (s) {
        const felt = s.dataset.seg, val = s.dataset.v;
        if (felt === "format") { bilde.format = val; brukBilde(); }
        else if (felt === "plass") { tekst.plass = val; tegnTekst(); }
        else if (felt === "bakgrunn") { tekst.bakgrunn = val === "true"; tegnTekst(); }
        s.parentNode.querySelectorAll("button").forEach(x => x.setAttribute("aria-pressed", x === s));
      }
    });
    // Klikk på bildet = spill/pause, dobbeltklikk = fullskjerm (som i VLC)
    let klikkTid = null;
    sc.addEventListener("click", e => {
      if (e.target.closest("button, a, #mp-overlegg") || !A()) return;
      clearTimeout(klikkTid); klikkTid = setTimeout(spillPause, 220);
    });
    sc.addEventListener("dblclick", e => { if (e.target.closest("button, #mp-overlegg") || !A()) return; clearTimeout(klikkTid); fullskjerm(); });
    sc.addEventListener("wheel", e => { if (!A()) return; e.preventDefault(); const p = settVolum(volumNaa() + (e.deltaY < 0 ? 5 : -5)); osd("🔊 " + p + " %"); }, { passive: false });

    app.addEventListener("input", e => {
      const t = e.target;
      if (t.id === "mp-sok") { const d = vid.duration; if (isFinite(d)) { vid.currentTime = t.value / 1000 * d; t.style.setProperty("--fyll", t.value / 10 + "%"); t.setAttribute("aria-valuetext", tid(vid.currentTime) + " av " + tid(d)); passert = new Set(A().merker.filter(m => m.t < vid.currentTime - .3).map(m => m.id)); } }
      else if (t.id === "mp-volum") { settVolum(+t.value); const f = $("mp-forsterk"); if (f) { f.value = t.value; glidEndret(f); } }
      else if (t.type === "range") glidEndret(t);
      else if (t.dataset.notat) { const m = A() && A().merker.find(x => x.id === t.dataset.notat); if (m) m.notat = t.value; }
    });
    app.addEventListener("change", e => {
      const t = e.target;
      if (t.id === "mp-fart") settFart(+t.value);
      else if (t.dataset.pause) { const m = A() && A().merker.find(x => x.id === t.dataset.pause); if (m) { m.pause = t.checked; tegnMerkespor(); } }
    });
    // Faner med piltaster
    document.querySelector(".mp-faner").addEventListener("click", e => { const b = e.target.closest("[data-fane]"); if (b) { fane = b.dataset.fane; tegnPanel(); } });
    document.querySelector(".mp-faner").addEventListener("keydown", e => {
      const f = ["liste", "merker", "juster"], i = f.indexOf(fane);
      let n = e.key === "ArrowRight" ? (i + 1) % 3 : e.key === "ArrowLeft" ? (i + 2) % 3 : e.key === "Home" ? 0 : e.key === "End" ? 2 : -1;
      if (n < 0) return; e.preventDefault(); fane = f[n]; tegnPanel(); $("mp-fane-" + fane).focus();
    });

    $("mp-fil").addEventListener("change", e => { leggTilFiler(e.target.files); e.target.value = ""; });
    $("mp-tekstfil").addEventListener("change", e => {
      const fil = e.target.files[0], f = A(); e.target.value = ""; if (!fil || !f) return;
      fil.text().then(t => { f.tekst = lesTekst(t, fil.name); f.tekstNavn = fil.name; tekst.vis = true; if (f.tekst.length) melding("Undertekster fra «" + fil.name + "» er lagt til."); tegnPanel(); tegnKontroller(); tegnTekst(); });
    });
    $("mp-merkefil").addEventListener("change", e => { const fil = e.target.files[0]; e.target.value = ""; if (fil) apneMerker(fil); });

    // Dra og slipp hvor som helst i spilleren
    let dybde = 0;
    const sp = $("mp-spiller");
    sp.addEventListener("dragenter", e => { if (![...(e.dataTransfer.types || [])].includes("Files")) return; e.preventDefault(); dybde++; sp.classList.add("mp-drar"); });
    sp.addEventListener("dragover", e => { if ([...(e.dataTransfer.types || [])].includes("Files")) e.preventDefault(); });
    sp.addEventListener("dragleave", () => { if (--dybde <= 0) { dybde = 0; sp.classList.remove("mp-drar"); } });
    sp.addEventListener("drop", e => { e.preventDefault(); dybde = 0; sp.classList.remove("mp-drar"); lagGraf(); leggTilFiler(e.dataTransfer.files); });
    // Hindre at nettleseren åpner filen hvis den slippes utenfor spilleren
    window.addEventListener("dragover", e => e.preventDefault());
    window.addEventListener("drop", e => { if (!sp.contains(e.target)) { e.preventDefault(); if (e.dataTransfer.files.length) leggTilFiler(e.dataTransfer.files); } });

    // Video
    vid.addEventListener("play", () => { lagGraf(); tegnKontroller(); oppdaterListeIkon(); visKontroller(); });
    vid.addEventListener("pause", () => { tegnKontroller(); oppdaterListeIkon(); visKontroller(); });
    vid.addEventListener("timeupdate", () => {
      if (ab.b != null && vid.currentTime >= ab.b) vid.currentTime = ab.a;
      oppdaterTid(); tegnTekst(); sjekkPauser();
    });
    vid.addEventListener("durationchange", () => { if (A() && isFinite(vid.duration)) A().varighet = vid.duration; oppdaterTid(); tegnMerkespor(); });
    vid.addEventListener("ratechange", () => { const s = $("mp-fart"); if (s && FARTER.includes(vid.playbackRate)) s.value = String(vid.playbackRate); });
    vid.addEventListener("ended", () => {
      const f = A(); if (f) f.posisjon = 0;
      if (gjenta === "en") { vid.currentTime = 0; passert = new Set(); vid.play().catch(() => {}); }
      else if (aktiv < liste.length - 1 || gjenta === "alle") neste(1);
      else { tegnKontroller(); }
    });
    vid.addEventListener("error", () => { if (A() && vid.getAttribute("src")) markerFeil(); });
    vid.addEventListener("seeked", () => { if (A()) passert = new Set(A().merker.filter(m => m.t < vid.currentTime - .3).map(m => m.id)); oppdaterTid(); tegnTekst(); });

    document.addEventListener("fullscreenchange", () => { $("mp-spiller").classList.toggle("mp-full", !!document.fullscreenElement); requestAnimationFrame(brukBilde); visKontroller(); });
    window.addEventListener("resize", () => { if (bilde.rotasjon % 180) brukBilde(); });
    sp.addEventListener("mousemove", visKontroller);
    sp.addEventListener("focusin", visKontroller);
    document.addEventListener("keydown", tast);
    requestAnimationFrame(visualiser);
    // Tekstsporet oppdateres jevnt også mellom timeupdate-hendelser
    setInterval(() => { if (A() && !vid.paused) { tegnTekst(); sjekkPauser(); if (ab.b != null && vid.currentTime >= ab.b) vid.currentTime = ab.a; } }, 100);
  }
  function oppdaterListeIkon() { if (fane === "liste") { const b = document.querySelector('.mp-aktiv .mp-filnavn > span[aria-hidden]'); if (b) b.textContent = v().paused ? "⏸" : "▶"; } }

  // ---------- Tastatur (som i VLC) ----------
  function tast(e) {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const t = e.target;
    if (t.closest && t.closest("input:not([type=range]):not([type=checkbox]), textarea, select, [contenteditable]")) return;
    if (!A() && e.key !== "?") return;
    const k = e.key, vid = v();
    const fokusRange = t.type === "range";
    const map = {
      " ": () => { if (t.tagName === "BUTTON" && !t.closest("#mp-kontroller")) return false; spillPause(); },
      "k": () => spillPause(),
      "ArrowLeft": () => { if (fokusRange) return false; hopp(e.shiftKey ? -30 : -5); },
      "ArrowRight": () => { if (fokusRange) return false; hopp(e.shiftKey ? 30 : 5); },
      "ArrowUp": () => { if (fokusRange || t.closest(".mp-faner")) return false; osd("🔊 " + settVolum(volumNaa() + 5) + " %"); },
      "ArrowDown": () => { if (fokusRange || t.closest(".mp-faner")) return false; osd("🔊 " + settVolum(volumNaa() - 5) + " %"); },
      "f": fullskjerm, "m": () => handling("lydav"),
      "+": () => fartSteg(1), "]": () => fartSteg(1), "-": () => fartSteg(-1), "[": () => fartSteg(-1), "=": () => settFart(1),
      "e": bildeFram, "l": settAB, "b": nyttMerke, "n": () => neste(1), "p": () => handling("forrige", null),
      "s": skjermbilde, "v": () => { if (A().tekst) handling("tekstvis"); else osd("Ingen undertekster"); },
      "g": () => { tekst.forsinkelse = Math.round((tekst.forsinkelse - .1) * 10) / 10; osd("Undertekster " + String(tekst.forsinkelse).replace(".", ",") + " s"); tegnTekst(); },
      "h": () => { tekst.forsinkelse = Math.round((tekst.forsinkelse + .1) * 10) / 10; osd("Undertekster " + String(tekst.forsinkelse).replace(".", ",") + " s"); tegnTekst(); },
      "Home": () => { if (fokusRange || t.closest(".mp-faner")) return false; vid.currentTime = 0; },
      "End": () => { if (fokusRange || t.closest(".mp-faner")) return false; vid.currentTime = Math.max(0, vid.duration - .1); },
      "?": () => { $("mp-th").scrollIntoView({ behavior: "smooth" }); }
    };
    const fn = map[k] || map[k.toLowerCase()]; if (!fn) return;
    if (fn() === false) return;
    e.preventDefault(); visKontroller();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", side); else side();
})();
