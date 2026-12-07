/* =========================================================
   Les verden – Diktat (diktat.html)
   Engelsk diktat med nettleserens innebygde talestemme:
   eleven hører en setning, skriver den og får den rettet ord
   for ord. Feilstavede ord samles til en egen øvingsrunde.
   Klassemodus: setningen leses opp på tavla, elevene skriver
   på ark, og fasiten vises når læreren vil.
   diktat.html               → oversikt
   diktat.html?id=<sett>     → ferdig sett (data/diktat.js)
   diktat.html#s=<setninger> → lærerens egne setninger (ligger i lenken)
   Ingenting lagres.
   ========================================================= */
(function () {
  const LV = window.LV;
  const $ = id => document.getElementById(id);
  const esc = s => LV.esc(String(s == null ? "" : s));
  const hode = t => '<nav class="brodsmuler" aria-label="Brødsmuler"><a href="index.html">Forside</a> › <a href="index.html?fag=engelsk#temaer">Engelsk</a> › ' + (t ? '<a href="diktat.html">Diktat</a> › ' + esc(t) : "Diktat") + "</nav>";
  const TTS = "speechSynthesis" in window && "SpeechSynthesisUtterance" in window;
  const inst = { aksent: "en-GB", fart: 0.9, streng: false };

  // ---------- Stemme ----------
  let stemmer = [];
  function lesStemmer() { if (TTS) stemmer = speechSynthesis.getVoices().filter(v => /^en([-_]|$)/i.test(v.lang)); }
  function stemme() {
    if (!stemmer.length) lesStemmer();
    const pass = inst.aksent === "alle" ? stemmer : stemmer.filter(v => v.lang.replace("_", "-").toLowerCase().startsWith(inst.aksent.toLowerCase()));
    const liste = pass.length ? pass : stemmer;
    return liste.find(v => v.localService) || liste[0] || null;
  }
  let snakkId = 0;
  function si(tekst, fart, ferdig) {
    if (!TTS) return false;
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(tekst), s = stemme();
    if (s) { u.voice = s; u.lang = s.lang; } else u.lang = inst.aksent === "en-US" ? "en-US" : "en-GB";
    u.rate = fart || inst.fart;
    const id = ++snakkId;
    u.onend = () => { if (id === snakkId && ferdig) ferdig(); };
    speechSynthesis.speak(u);
    return true;
  }
  function biter(setning) {
    const ut = [];
    setning.split(/(?<=[,;:])\s+/).forEach(d => {
      const ord = d.split(/\s+/);
      for (let i = 0; i < ord.length; i += 4) { const b = ord.slice(i, i + 4); if (b.length === 1 && ut.length && i) ut[ut.length - 1] += " " + b[0]; else ut.push(b.join(" ")); }
    });
    return ut;
  }
  function biterSi(setning, ferdig) {
    const b = biter(setning); let i = 0;
    const neste = () => { if (i >= b.length) { if (ferdig) ferdig(); return; } si(b[i++], Math.min(inst.fart, 0.8), () => setTimeout(neste, 1400)); };
    neste();
  }

  // ---------- Retting ----------
  const ORDRX = /[A-Za-zÀ-ÖØ-öø-ÿ0-9]+(?:['’-][A-Za-zÀ-ÖØ-öø-ÿ0-9]+)*|[.,!?;:]/g;
  function ord(t) { return (String(t).replace(/[’‘`´]/g, "'").match(ORDRX) || []); }
  function nokkel(w) { return inst.streng ? w : w.toLowerCase().replace(/'/g, "'"); }
  function rett(fasit, svar) {
    let F = ord(fasit), S = ord(svar);
    if (!inst.streng) { F = F.filter(w => !/^[.,!?;:]$/.test(w)); S = S.filter(w => !/^[.,!?;:]$/.test(w)); }
    const n = F.length, m = S.length, L = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0));
    for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) L[i][j] = nokkel(F[i]) === nokkel(S[j]) ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
    const ops = []; let i = 0, j = 0;
    while (i < n || j < m) {
      if (i < n && j < m && nokkel(F[i]) === nokkel(S[j])) { ops.push({ t: "lik", f: F[i], s: S[j] }); i++; j++; }
      else if (j < m && (i >= n || L[i][j + 1] > L[i + 1][j])) { ops.push({ t: "ekstra", s: S[j] }); j++; }
      else { ops.push({ t: "mangler", f: F[i] }); i++; }
    }
    // Slå sammen «mangler» + «ekstra» som står ved siden av hverandre til feilstavinger
    const ut = [];
    for (let k = 0; k < ops.length; k++) {
      const a = ops[k], b = ops[k + 1];
      if (b && ((a.t === "mangler" && b.t === "ekstra") || (a.t === "ekstra" && b.t === "mangler"))) { ut.push({ t: "feil", f: a.f || b.f, s: a.s || b.s }); k++; }
      else ut.push(a);
    }
    const riktige = ut.filter(o => o.t === "lik").length;
    return { ops: ut, riktige: riktige, antall: n, ekstra: ut.filter(o => o.t === "ekstra").length };
  }
  function visRetting(r) {
    return '<p class="dk-retting" lang="en">' + r.ops.map(o =>
      o.t === "lik" ? '<span class="dk-lik">' + esc(o.s) + "</span>" :
      o.t === "feil" ? '<span class="dk-feil"><del><span class="skjult-visuelt">Du skrev: </span>' + esc(o.s) + '</del> <ins><span class="skjult-visuelt">Riktig: </span>' + esc(o.f) + "</ins></span>" :
      o.t === "mangler" ? '<span class="dk-mangler"><span class="skjult-visuelt">Mangler: </span>' + esc(o.f) + "</span>" :
      '<span class="dk-ekstra"><del><span class="skjult-visuelt">Ekstra ord: </span>' + esc(o.s) + "</del></span>").join(" ") + "</p>";
  }
  const pros = r => r.antall ? Math.max(0, Math.round((r.riktige - r.ekstra * 0.5) / r.antall * 100)) : 0;

  // ---------- Felles innstillinger ----------
  function innstillinger() {
    return '<div class="dk-inst"><div class="dk-instrad"><span id="dk-ak">Uttale</span><span class="kk-segment" role="group" aria-labelledby="dk-ak">' + [["en-GB", "🇬🇧 Britisk"], ["en-US", "🇺🇸 Amerikansk"], ["alle", "Alle"]].map(([k, t]) => '<button type="button" data-ak="' + k + '" aria-pressed="' + (inst.aksent === k) + '">' + t + "</button>").join("") + "</span></div>" +
      '<div class="dk-instrad"><span id="dk-fa">Tempo</span><span class="kk-segment" role="group" aria-labelledby="dk-fa">' + [[0.75, "Rolig"], [0.9, "Vanlig"], [1.05, "Raskt"]].map(([k, t]) => '<button type="button" data-fa="' + k + '" aria-pressed="' + (inst.fart === k) + '">' + t + "</button>").join("") + "</span></div>" +
      '<div class="dk-instrad"><label><input type="checkbox" id="dk-streng"' + (inst.streng ? " checked" : "") + "> Streng retting: store bokstaver og tegnsetting teller</label></div>" +
      '<p class="dk-stemmeinfo" id="dk-stemmeinfo"></p></div>';
  }
  function kobleInst(rot) {
    rot.addEventListener("click", e => {
      const a = e.target.closest("[data-ak]"), f = e.target.closest("[data-fa]");
      if (a) { inst.aksent = a.dataset.ak; a.parentNode.querySelectorAll("button").forEach(x => x.setAttribute("aria-pressed", x === a)); stemmeInfo(); si("Hello! This is how I sound."); }
      if (f) { inst.fart = +f.dataset.fa; f.parentNode.querySelectorAll("button").forEach(x => x.setAttribute("aria-pressed", x === f)); }
    });
    const st = $("dk-streng"); if (st) st.addEventListener("change", e => { inst.streng = e.target.checked; });
    stemmeInfo();
  }
  function stemmeInfo() {
    const el = $("dk-stemmeinfo"); if (!el) return;
    if (!TTS) { el.innerHTML = "⚠️ Denne nettleseren kan ikke lese opp tekst. Bruk klassemodus og les setningene høyt selv, eller prøv en annen nettleser."; return; }
    lesStemmer(); const s = stemme();
    el.innerHTML = s ? "Stemme: <strong>" + esc(s.name) + "</strong> (" + esc(s.lang) + ")" + (s.localService ? "" : " – denne stemmen hentes fra nettet. Setningen sendes da til stemmetjenesten, men ingenting om eleven.") : "⚠️ Fant ingen engelsk stemme på denne maskinen. Du kan legge til engelsk tale i innstillingene for språk på maskinen, eller lese høyt selv i klassemodus.";
  }

  // ---------- Oversikt ----------
  function oversikt() {
    document.title = "Diktat – " + (LV.config ? LV.config.navn : "Les verden");
    $("innhold").innerHTML = hode() +
      '<header class="sidehode"><p class="overlinje">Engelsk · lytting og staving</p><h1>🎧 Diktat</h1><p class="ingress">Hør en engelsk setning, skriv den ned – og se med en gang hvilke ord du stavet riktig. Ordene du bommer på, kan du øve på etterpå.</p></header>' +
      innstillinger() +
      '<ul class="fo-liste dk-sett">' + LV.diktat.map(d => '<li><div class="fo-kort" style="--fo-a:var(--engelsk)"><span class="fo-kort-topp"><span class="fo-ikon" aria-hidden="true">' + d.ikon + "</span><span>" + d.niva + " · " + d.trinn + ' trinn</span></span><strong lang="en">' + esc(d.tittel) + "</strong><span>" + esc(d.beskr) + '</span><span class="dk-kortknapper"><a class="knapp liten hoved" href="diktat.html?id=' + d.id + '">✏️ Skriv selv</a><a class="knapp liten" href="diktat.html?id=' + d.id + '&klasse">📺 Klassemodus</a></span></div></li>').join("") + "</ul>" +
      '<section class="le-del" aria-labelledby="dk-eh"><h2 id="dk-eh">👩‍🏫 Egne setninger</h2><p>Skriv én setning per linje – for eksempel ukas gloser i setninger eller setninger fra teksten dere leser. Du får en lenke til elevene. Setningene ligger i selve lenken, så ingenting lagres.</p>' +
      '<div class="dk-egne"><label for="dk-etittel">Tittel</label><input type="text" id="dk-etittel" class="cs-felt" maxlength="80" placeholder="For eksempel: Week 12" lang="en">' +
      '<label for="dk-etekst">Setninger (én per linje, maks 30)</label><textarea id="dk-etekst" class="cs-felt" rows="7" lang="en" spellcheck="true" placeholder="The Industrial Revolution began in Britain.&#10;Factories needed many workers."></textarea>' +
      '<div class="mu-knapper"><button type="button" class="knapp hoved" data-e="kopier">🔗 Kopier elevlenke</button><button type="button" class="knapp" data-e="prov">✏️ Prøv selv</button><button type="button" class="knapp" data-e="klasse">📺 Klassemodus</button></div>' +
      '<p class="kk-melding" id="dk-emeld" role="status"></p></div></section>' +
      '<section class="le-del" aria-labelledby="dk-th"><h2 id="dk-th">💡 Tips til læreren</h2><ul>' +
      "<li><strong>Skriv selv:</strong> Eleven hører setningen på egen maskin med hodetelefoner, skriver den og får rettingen med en gang. Til slutt kan eleven øve på ordene som ble feil.</li>" +
      "<li><strong>Klassemodus:</strong> Setningen leses opp på tavla. Elevene skriver på ark eller i et dokument, og du viser fasiten når dere er klare.</li>" +
      "<li><strong>Bit for bit</strong> leser setningen i små biter med pauser – fint for elever som trenger mer tid.</li>" +
      "<li>Stemmene kommer fra elevens egen maskin og nettleser, så de kan høres litt forskjellige ut. På noen maskiner må engelsk tale legges til i språkinnstillingene.</li></ul></section>";
    kobleInst($("innhold"));
    $("innhold").addEventListener("click", async e => {
      const b = e.target.closest("[data-e]"); if (!b) return;
      const linjer = $("dk-etekst").value.split("\n").map(x => x.trim()).filter(Boolean).slice(0, 30);
      if (!linjer.length) { $("dk-emeld").textContent = "Skriv minst én setning først."; return; }
      const url = location.origin + location.pathname + (b.dataset.e === "klasse" ? "?klasse" : "") + "#s=" + kod({ t: $("dk-etittel").value.trim(), s: linjer });
      if (b.dataset.e === "kopier") {
        const ren = url.replace("?klasse", "");
        try { await navigator.clipboard.writeText(ren); $("dk-emeld").textContent = "Lenken er kopiert. Lim den inn der elevene finner den."; }
        catch (x) { $("dk-emeld").textContent = "Kunne ikke kopiere automatisk. Kopier lenken: " + ren; }
      } else location.href = url;
    });
  }
  function kod(o) { const u8 = new TextEncoder().encode(JSON.stringify(o)); let bin = ""; u8.forEach(c => { bin += String.fromCharCode(c); }); return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, ""); }
  function dekod(s) { const bin = atob(s.replace(/-/g, "+").replace(/_/g, "/")); const o = JSON.parse(new TextDecoder().decode(Uint8Array.from(bin, c => c.charCodeAt(0)))); return { id: "egne", tittel: String(o.t || "Lærerens diktat").slice(0, 80), s: (o.s || []).slice(0, 30).map(x => String(x).slice(0, 300)).filter(Boolean), egne: true }; }

  // ---------- Skriv selv ----------
  let SETT = null, nr = 0, resultater = [], lyttet = 0, rettet = false;
  function okt(sett) {
    SETT = sett; nr = 0; resultater = []; lyttet = 0; rettet = false;
    document.title = sett.tittel + " – Diktat";
    $("innhold").innerHTML = hode(sett.tittel) +
      '<header class="sidehode dk-smal"><p class="overlinje">Diktat · skriv selv</p><h1 lang="en">' + esc(sett.tittel) + "</h1></header>" +
      '<details class="dk-instdet"><summary>⚙️ Innstillinger</summary>' + innstillinger() + "</details>" +
      '<div class="dk-okt" id="dk-okt"></div>';
    kobleInst(document.querySelector(".dk-instdet"));
    setning();
  }
  function setning() {
    if (nr >= SETT.s.length) return slutt();
    const f = SETT.s[nr]; lyttet = 0; rettet = false;
    $("dk-okt").innerHTML = '<p class="dk-teller">Setning ' + (nr + 1) + " av " + SETT.s.length + "</p>" +
      '<div class="fb-fremdrift" aria-hidden="true">' + SETT.s.map((_, i) => '<span class="' + (i < nr ? (resultater[i].p === 100 ? "fb-pr" : "fb-pf") : i === nr ? "fb-pn" : "") + '"></span>').join("") + "</div>" +
      '<div class="dk-lytt"><button type="button" class="knapp hoved dk-stor" data-d="hor">🔊 Hør setningen</button><button type="button" class="knapp" data-d="sakte">🐢 Sakte</button><button type="button" class="knapp" data-d="biter">🧩 Bit for bit</button><span class="dk-lyttet" id="dk-lyttet" aria-live="polite"></span></div>' +
      '<label class="dk-svarlabel" for="dk-svar">Skriv det du hører</label><textarea id="dk-svar" class="cs-felt dk-svar" rows="2" lang="en" spellcheck="false" autocomplete="off" autocapitalize="off" autocorrect="off"></textarea>' +
      '<p class="dk-hint">Enter = sjekk · Ctrl + mellomrom = hør igjen</p>' +
      '<div class="mu-knapper"><button type="button" class="knapp hoved" data-d="sjekk">✔ Sjekk</button><button type="button" class="knapp" data-d="hopp">Hopp over</button></div>' +
      '<div id="dk-res" aria-live="polite"></div>';
    $("dk-svar").focus();
    $("dk-okt").onclick = e => { const b = e.target.closest("[data-d]"); if (b && !b.disabled) handling(b.dataset.d); };
    $("dk-svar").addEventListener("keydown", e => {
      if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); handling(rettet ? "neste" : "sjekk"); }
      else if (e.key === " " && e.ctrlKey) { e.preventDefault(); handling("hor"); }
    });
    if (!TTS) $("dk-lyttet").textContent = "Nettleseren kan ikke lese opp. Be læreren lese setningen høyt.";
  }
  function handling(a) {
    const f = SETT.s[nr];
    if (a === "hor" || a === "sakte" || a === "biter") {
      lyttet++; $("dk-lyttet").textContent = "Hørt " + lyttet + (lyttet === 1 ? " gang" : " ganger");
      if (a === "biter") biterSi(f); else si(f, a === "sakte" ? 0.6 : inst.fart);
      $("dk-svar").focus();
    } else if (a === "sjekk" || a === "hopp") {
      if (rettet) return;
      const svar = a === "hopp" ? "" : $("dk-svar").value;
      if (a === "sjekk" && !svar.trim()) { $("dk-res").innerHTML = '<p class="fb-mangler">Skriv setningen først – eller trykk «Hopp over».</p>'; return; }
      rettet = true;
      const r = rett(f, svar), p = pros(r);
      resultater[nr] = { p: p, r: r, svar: svar };
      $("dk-svar").readOnly = true;
      document.querySelectorAll('[data-d="sjekk"],[data-d="hopp"]').forEach(x => { x.disabled = true; });
      $("dk-res").innerHTML = '<div class="dk-resboks ' + (p === 100 ? "fb-ok" : "fb-nei") + '"><p><strong>' + (p === 100 ? "Perfekt! 🎉" : p >= 75 ? "Nesten!" : a === "hopp" ? "Her er setningen:" : "Se på rettingen:") + "</strong> " + r.riktige + " av " + r.antall + " ord riktig.</p>" + visRetting(r) +
        (p < 100 ? '<p class="dk-fasit"><span>Fasit:</span> <span lang="en">' + esc(f) + "</span></p>" : "") +
        '<button type="button" class="knapp hoved" data-d="neste" id="dk-neste">' + (nr + 1 < SETT.s.length ? "Neste setning →" : "Se resultatet") + "</button></div>";
      $("dk-neste").focus();
    } else if (a === "neste") { nr++; setning(); }
  }
  function slutt() {
    speechSynthesis && TTS && speechSynthesis.cancel();
    const snitt = Math.round(resultater.reduce((a, r) => a + r.p, 0) / resultater.length);
    const ovf = []; resultater.filter(r => r.svar.trim()).forEach(r => r.r.ops.forEach(o => { if ((o.t === "feil" || o.t === "mangler") && /[A-Za-z]/.test(o.f) && !ovf.some(x => x.toLowerCase() === o.f.toLowerCase())) ovf.push(o.f); }));
    $("dk-okt").innerHTML = '<h2 id="dk-sh" tabindex="-1">Resultat</h2><p class="fb-stor">' + snitt + " % riktige ord</p>" +
      '<ol class="dk-oversikt">' + resultater.map((r, i) => '<li class="' + (r.p === 100 ? "fb-ok" : "fb-nei") + '"><span lang="en">' + esc(SETT.s[i]) + '</span><span class="dk-pros">' + r.p + " %</span></li>").join("") + "</ol>" +
      (ovf.length > 15 && ovf.splice(15), "") + (ovf.length ? '<h3>Ord å øve på</h3><p class="dk-ovord" lang="en">' + ovf.map(esc).join(" · ") + "</p>" : '<p>Ingen feilstavede ord – bra jobbet!</p>') +
      '<div class="mu-knapper">' + (ovf.length ? '<button type="button" class="knapp hoved" data-s="ov">🔁 Øv på disse ordene</button>' : "") + '<button type="button" class="knapp" data-s="igjen">Ta diktaten igjen</button><a class="knapp" href="diktat.html">Velg et annet sett</a></div>';
    $("dk-sh").focus();
    $("dk-okt").onclick = e => {
      const b = e.target.closest("[data-s]"); if (!b) return;
      if (b.dataset.s === "ov") okt({ id: "ord", tittel: "Øveord: " + SETT.tittel.replace(/^Øveord: /, ""), s: ovf });
      else okt(SETT);
    };
  }

  // ---------- Klassemodus ----------
  let visFasit = false;
  function klasse(sett) {
    SETT = sett; nr = 0; visFasit = false;
    document.title = sett.tittel + " – Diktat på tavla";
    $("innhold").innerHTML = hode(sett.tittel) +
      '<header class="sidehode dk-smal"><p class="overlinje">Diktat · klassemodus</p><h1 lang="en">' + esc(sett.tittel) + '</h1><p class="ingress">Elevene skriver på ark eller i et dokument. Les opp, gi tid – og vis fasiten når dere er klare.</p></header>' +
      '<details class="dk-instdet"><summary>⚙️ Innstillinger</summary>' + innstillinger() + "</details>" +
      '<div class="dk-tavle" id="dk-tavle"></div>';
    kobleInst(document.querySelector(".dk-instdet"));
    tavle();
  }
  function tavle() {
    const f = SETT.s[nr], ferdig = nr >= SETT.s.length;
    $("dk-tavle").innerHTML = ferdig ?
      '<h2 id="dk-th2" tabindex="-1">Fasit – alle setningene</h2><ol class="dk-allefasit" lang="en">' + SETT.s.map(s => "<li>" + esc(s) + "</li>").join("") + '</ol><div class="mu-knapper"><button type="button" class="knapp" data-k="start">Start på nytt</button><a class="knapp" href="diktat.html">Velg et annet sett</a></div>' :
      '<p class="dk-tavlenr">' + (nr + 1) + '<span> / ' + SETT.s.length + "</span></p>" +
      '<div class="dk-lytt dk-sentrert"><button type="button" class="knapp hoved dk-stor" data-k="hor">🔊 Les opp</button><button type="button" class="knapp" data-k="sakte">🐢 Sakte</button><button type="button" class="knapp" data-k="biter">🧩 Bit for bit</button></div>' +
      '<p class="dk-tavlefasit" lang="en" aria-live="polite">' + (visFasit ? esc(f) : '<span class="dk-skjult">' + "Fasiten er skjult" + "</span>") + "</p>" +
      '<div class="mu-knapper dk-sentrert"><button type="button" class="knapp" data-k="forrige"' + (nr ? "" : " disabled") + '>← Forrige</button><button type="button" class="knapp" data-k="fasit" aria-pressed="' + visFasit + '">' + (visFasit ? "🙈 Skjul fasit" : "👁️ Vis fasit") + '</button><button type="button" class="knapp hoved" data-k="neste">' + (nr + 1 < SETT.s.length ? "Neste →" : "Vis hele fasiten") + "</button></div>";
    $("dk-tavle").onclick = e => {
      const b = e.target.closest("[data-k]"); if (!b || b.disabled) return; const k = b.dataset.k;
      if (k === "hor") si(f); else if (k === "sakte") si(f, 0.6); else if (k === "biter") biterSi(f);
      else if (k === "fasit") { visFasit = !visFasit; tavle(); fokus('[data-k="fasit"]'); }
      else if (k === "neste" || k === "forrige") { TTS && speechSynthesis.cancel(); nr += k === "neste" ? 1 : -1; visFasit = false; tavle(); fokus(nr >= SETT.s.length ? "#dk-th2" : '[data-k="hor"]'); }
      else if (k === "start") { nr = 0; visFasit = false; tavle(); fokus('[data-k="hor"]'); }
    };
  }
  function fokus(sel) { const x = document.querySelector(sel); if (x) x.focus(); }

  function init() {
    if (TTS) { lesStemmer(); speechSynthesis.addEventListener("voiceschanged", () => { lesStemmer(); stemmeInfo(); }); }
    const q = new URLSearchParams(location.search);
    let sett = null;
    if (location.hash.startsWith("#s=")) { try { sett = dekod(location.hash.slice(3)); } catch (e) { $("innhold").innerHTML = hode() + '<p class="rv-feil">Lenken ser ut til å være ødelagt. Be læreren sende den på nytt.</p><p><a href="diktat.html">Til Diktat</a></p>'; return; } }
    else if (q.get("id")) sett = LV.diktat.find(d => d.id === q.get("id"));
    if (!sett || !sett.s.length) return oversikt();
    if (q.has("klasse")) klasse(sett); else okt(sett);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
