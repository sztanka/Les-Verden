/* =========================================================
   Les verden – Video med pauser (video.html)
   Vis en YouTube-video i klassen med et spørsmål før, pauser med
   spørsmål underveis og et spørsmål til slutt. 3-2-1-nedtelling,
   undertekster, hastighet, «ren skjerm», samtaletid i pausene og
   tastatursnarveier (mellomrom, piltaster, F, M).
   Alle innstillingene ligger etter #-tegnet i lenken. Det som står etter
   #, sendes aldri til serveren, og ingenting lagres i nettleseren.
   YouTube (youtube-nocookie.com og IFrame API) lastes først når læreren
   trykker «Last inn forhåndsvisning» eller «Start».
   Lysbildebildet tegnes i nettleseren (canvas) med QR-kode
   (assets/vendor/qrcode.js, MIT) – uten bilder fra YouTube.
   ========================================================= */
(function () {
  const LV = window.LV;
  const $ = id => document.getElementById(id);
  const esc = s => LV.esc(String(s == null ? "" : s));

  const T = {
    nb: { video: "Video", for: "Før vi ser", pause: "Pause", slutt: "Til slutt", ferdig: "Ferdig!", start: "Start", fortsett: "Fortsett", eller: "eller trykk", mellomrom: "mellomrom", snarveier: "Mellomrom: pause · ← →: 10 sekunder · F: fullskjerm · M: lyd av/på", endre: "Endre oppsett", igjen: "Se igjen", snakk: "Snakk med sidemannen", tidIgjen: "igjen", laster: "Laster videoen …", pauset: "Pauset – trykk mellomrom for å fortsette", feil: "Denne videoen kan ikke vises her. Eieren har kanskje slått av visning på andre nettsider.", aapne: "Åpne på YouTube" },
    en: { video: "Video", for: "Before we watch", pause: "Pause", slutt: "When we finish", ferdig: "Finished!", start: "Start", fortsett: "Continue", eller: "or press", mellomrom: "Space", snarveier: "Space: pause · ← →: 10 seconds · F: full screen · M: mute", endre: "Change settings", igjen: "Watch again", snakk: "Talk to your partner", tidIgjen: "left", laster: "Loading the video …", pauset: "Paused – press Space to continue", feil: "This video can't be shown here. The owner may have turned off playback on other websites.", aapne: "Open on YouTube" }
  };
  const FARTER = [.75, 1, 1.25], SAMTALE = [0, 30, 60, 90, 120];

  // ---------- Tid og lenke ----------
  function lesTid(s) {
    s = String(s == null ? "" : s).trim().replace(",", ".");
    if (!s) return null;
    if (/^\d+(\.\d+)?$/.test(s)) return +s;
    const m = s.match(/^(?:(\d+):)?(\d{1,2}):(\d{1,2})$/);
    if (m) return (+(m[1] || 0)) * 3600 + (+m[2]) * 60 + (+m[3]);
    const y = s.match(/^(?:(\d+)h)?(?:(\d+)m)?(?:(\d+)s)?$/i);
    if (y && (y[1] || y[2] || y[3])) return (+(y[1] || 0)) * 3600 + (+(y[2] || 0)) * 60 + (+(y[3] || 0));
    return NaN;
  }
  function visTid(s) {
    if (s == null || isNaN(s)) return "";
    s = Math.max(0, Math.round(s));
    const t = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60), sek = s % 60;
    return (t ? t + ":" + String(m).padStart(2, "0") : m) + ":" + String(sek).padStart(2, "0");
  }
  const gyldigId = s => /^[\w-]{11}$/.test(s || "") ? s : "";
  function finnVideo(s) {
    s = String(s || "").trim();
    if (gyldigId(s)) return { id: s };
    let u; try { u = new URL(/^https?:\/\//.test(s) ? s : "https://" + s); } catch (e) { return { id: "" }; }
    const h = u.hostname.replace(/^(www\.|m\.|music\.)/, "");
    let id = "";
    if (h === "youtu.be") id = u.pathname.slice(1, 12);
    else if (/^youtube(-nocookie)?\.com$/.test(h)) { id = u.searchParams.get("v") || ((u.pathname.match(/\/(?:embed|shorts|live|v)\/([\w-]{11})/) || [])[1]) || ""; }
    const t = lesTid(u.searchParams.get("t") || u.searchParams.get("start") || "");
    return { id: gyldigId(id), start: t != null && !isNaN(t) ? t : null };
  }
  const STD = () => ({ v: "", t: "", a: 0, b: null, q: "", p: [], s: "", n: true, cc: true, r: 1, ren: false, l: "nb", sn: 0, m: "oppsett" });
  function lesHash() {
    const h = new URLSearchParams(location.hash.slice(1)), o = STD();
    o.v = gyldigId(h.get("v"));
    o.t = (h.get("t") || "").slice(0, 120);
    const a = lesTid(h.get("a")); o.a = a && !isNaN(a) ? a : 0;
    const b = lesTid(h.get("b")); o.b = b != null && !isNaN(b) && b > o.a ? b : null;
    o.q = (h.get("q") || "").slice(0, 400); o.s = (h.get("s") || "").slice(0, 400);
    h.getAll("p").forEach(x => { const i = x.indexOf("~"); if (i < 1) return; const tid = lesTid(x.slice(0, i)); if (tid != null && !isNaN(tid)) o.p.push({ tid: tid, tekst: x.slice(i + 1).slice(0, 400) }); });
    o.p.sort((x, y) => x.tid - y.tid); o.p = o.p.slice(0, 20);
    o.n = h.get("n") !== "0"; o.cc = h.get("cc") !== "0"; o.ren = h.get("ren") === "1";
    o.r = FARTER.includes(+h.get("r")) ? +h.get("r") : 1;
    o.l = h.get("l") === "en" ? "en" : "nb";
    o.sn = SAMTALE.includes(+h.get("sn")) ? +h.get("sn") : 0;
    o.m = h.get("m") === "klasse" && o.v ? "klasse" : "oppsett";
    return o;
  }
  function lagHash(o, modus) {
    const h = new URLSearchParams();
    if (o.v) h.set("v", o.v);
    if (o.t) h.set("t", o.t);
    if (o.a) h.set("a", Math.round(o.a));
    if (o.b != null) h.set("b", Math.round(o.b));
    if (o.q) h.set("q", o.q);
    o.p.filter(p => p.tid != null && !isNaN(p.tid)).sort((x, y) => x.tid - y.tid).forEach(p => h.append("p", Math.round(p.tid) + "~" + p.tekst));
    if (o.s) h.set("s", o.s);
    if (!o.n) h.set("n", "0");
    if (!o.cc) h.set("cc", "0");
    if (o.r !== 1) h.set("r", o.r);
    if (o.ren) h.set("ren", "1");
    if (o.l === "en") h.set("l", "en");
    if (o.sn) h.set("sn", o.sn);
    if (modus === "klasse") h.set("m", "klasse");
    return "#" + h.toString().replace(/\+/g, "%20");
  }
  const fullLenke = (o, modus) => location.href.split("#")[0] + lagHash(o, modus);

  // ---------- YouTube IFrame API – lastes først ved klikk ----------
  let apiLovet = null;
  function lastYT() {
    if (window.YT && window.YT.Player) return Promise.resolve();
    if (apiLovet) return apiLovet;
    apiLovet = new Promise((ok, feil) => {
      const forrige = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => { if (typeof forrige === "function") forrige(); ok(); };
      const s = document.createElement("script");
      s.src = "https://www.youtube.com/iframe_api"; s.async = true;
      s.onerror = () => { apiLovet = null; feil(new Error("api")); };
      document.head.appendChild(s);
    });
    return apiLovet;
  }
  function lagSpiller(el, o, klasse, hendelser) {
    const vars = { rel: 0, iv_load_policy: 3, playsinline: 1, cc_load_policy: o.cc ? 1 : 0, cc_lang_pref: o.l === "en" ? "en" : "no", hl: o.l === "en" ? "en" : "nb", autoplay: 0 };
    if (klasse) { vars.start = Math.floor(o.a); if (o.b != null) vars.end = Math.ceil(o.b); vars.controls = o.ren ? 0 : 1; vars.fs = 0; vars.disablekb = 1; }
    return new window.YT.Player(el, { host: "https://www.youtube-nocookie.com", videoId: o.v, width: "100%", height: "100%", playerVars: vars, events: hendelser });
  }

  // =========================================================
  // OPPSETT
  // =========================================================
  let o = STD(), forhand = null, forhandKlar = false;
  function oppsett() {
    document.title = "Video med pauser – " + (LV.config ? LV.config.navn : "Les verden");
    document.body.classList.remove("vp-klassemodus");
    $("innhold").innerHTML = '<nav class="brodsmuler" aria-label="Brødsmuler"><a href="index.html">Forside</a> › <a href="laerer.html">For lærere</a> › Video med pauser</nav>' +
      '<header class="sidehode"><p class="overlinje">For lærere · i klasserommet</p><h1>🎬 Video med pauser</h1><p class="ingress">Lim inn en YouTube-lenke, skriv et spørsmål før videoen, legg inn pauser med spørsmål og et spørsmål til slutt. Vis videoen på tavla med nedtelling og tastatursnarveier, eller del lenken. Alle innstillingene ligger i lenken – ingenting lagres.</p></header>' +
      '<div class="vp-oppsett"><section class="vp-venstre" aria-labelledby="vp-h-video"><h2 id="vp-h-video" class="skjult-visuelt">Videoen</h2>' +
      '<label class="cs-felt" for="vp-lenke">YouTube-lenke<input id="vp-lenke" type="url" inputmode="url" autocomplete="off" spellcheck="false" placeholder="https://www.youtube.com/watch?v=…" aria-describedby="vp-lenkefeil"></label><p class="rv-feil" id="vp-lenkefeil" role="alert"></p>' +
      '<label class="cs-felt" for="vp-tittel">Tittel som vises før videoen<input id="vp-tittel" maxlength="120" placeholder="Hentes fra YouTube når du laster inn forhåndsvisningen"></label>' +
      '<div class="vp-forhand" id="vp-forhand"></div>' +
      '<p class="vp-klar" id="vp-klar" aria-live="polite"></p></section>' +
      '<section class="vp-hoyre" aria-label="Innstillinger">' +
      '<h2 class="vp-h">Spill av fra</h2><div class="vp-tidrad"><label class="skjult-visuelt" for="vp-a">Starttid</label><input id="vp-a" class="vp-tid" placeholder="0:00" inputmode="numeric"><button type="button" class="knapp liten vp-naa" data-naa="a" disabled>Bruk tiden nå</button><span>til</span><label class="skjult-visuelt" for="vp-b">Sluttid</label><input id="vp-b" class="vp-tid" placeholder="slutten" inputmode="numeric"><button type="button" class="knapp liten vp-naa" data-naa="b" disabled>Bruk tiden nå</button></div><p class="rv-feil" id="vp-tidfeil" role="alert"></p>' +
      '<h2 class="vp-h"><label for="vp-q">Før videoen, vis</label></h2><textarea id="vp-q" rows="2" maxlength="400" placeholder="Hva tror du …? Hva vet du om …?"></textarea>' +
      '<h2 class="vp-h">Pause og spør</h2><ol class="vp-pauser" id="vp-pauser"></ol><p><button type="button" class="knapp liten" id="vp-nypause">➕ Legg til pause</button></p><p class="rv-merk">En ny pause legges der forhåndsvisningen står nå. Skriv tiden i feltet for å endre den, for eksempel 1:30.</p>' +
      '<h2 class="vp-h"><label for="vp-s">Når videoen er ferdig, vis</label></h2><textarea id="vp-s" rows="2" maxlength="400" placeholder="Snakk med sidemannen: Hva overrasket deg?"></textarea>' +
      '<div class="vp-brytere"><label class="vp-bryter"><input type="checkbox" id="vp-n"> 3-2-1-nedtelling</label><label class="vp-bryter"><input type="checkbox" id="vp-cc"> Undertekster</label><label class="vp-bryter"><input type="checkbox" id="vp-ren"> Ren skjerm <small>(skjul YouTube-knappene)</small></label></div>' +
      '<div class="vp-rad"><span class="vp-etikett" id="vp-fart-et">Hastighet</span><span class="kk-segment" role="group" aria-labelledby="vp-fart-et">' + FARTER.map(f => '<button type="button" data-fart="' + f + '">' + String(f).replace(".", ",") + "×</button>").join("") + "</span></div>" +
      '<div class="vp-rad"><span class="vp-etikett" id="vp-sn-et">Samtaletid i pausene</span><span class="kk-segment" role="group" aria-labelledby="vp-sn-et">' + SAMTALE.map(s => '<button type="button" data-sn="' + s + '">' + (s ? (s < 60 ? s + " s" : (s / 60 + "").replace(".", ",") + " min") : "Av") + "</button>").join("") + "</span></div>" +
      '<div class="vp-rad"><span class="vp-etikett" id="vp-l-et">Språk på skjermen</span><span class="kk-segment" role="group" aria-labelledby="vp-l-et"><button type="button" data-l="nb">Norsk</button><button type="button" data-l="en" lang="en">English</button></span></div>' +
      '<hr class="vp-skille"><h2 class="vp-h">Vis den nå</h2><div class="vp-handling"><button type="button" class="knapp hoved vp-stor" id="vp-start">▶ Start i klassen</button><p>Åpner videoen her, klar for klassen. Trykk F for fullskjerm.</p></div>' +
      '<h2 class="vp-h">Del og bruk i lysbilder</h2>' +
      '<div class="vp-handling"><button type="button" class="knapp vp-stor" id="vp-kopier">🔗 Kopier lenke</button><p>Lenken til videoen med alle innstillingene. Lim den inn i et lysbilde, på læringsplattformen eller i Teams.</p></div>' +
      '<div class="vp-handling"><button type="button" class="knapp vp-stor" id="vp-kopierbilde">🖼️ Kopier lysbildebilde</button><p>Et bilde med tittel, avspillingsknapp og QR-kode. Lim det inn på et lysbilde og legg lenken på bildet.</p></div>' +
      '<div class="vp-handling"><button type="button" class="knapp vp-stor" id="vp-lastned">⬇️ Last ned lysbildebilde</button><p>Det samme bildet som PNG-fil (1920 × 1080), til PowerPoint eller Google Slides.</p></div>' +
      '<label class="cs-felt vp-lenkefelt" for="vp-lenkeut">Lenken<input id="vp-lenkeut" readonly></label><p class="kk-melding" id="vp-melding" role="status"></p>' +
      "</section></div>" +
      '<section class="le-del" aria-labelledby="vp-th"><h2 id="vp-th">💡 Slik får du mest ut av video i timen</h2><ul><li><strong>Før:</strong> Et spørsmål før videoen gir elevene noe å se etter. Det hjelper særlig dem som strever med å holde oppmerksomheten.</li><li><strong>Underveis:</strong> Korte pauser med ett spørsmål gjør at elevene bearbeider innholdet mens de ser. Bruk samtaletid, så alle får sagt noe før dere går videre.</li><li><strong>Etterpå:</strong> Et oppsummerende spørsmål eller «snakk med sidemannen» hjelper elevene å huske og sette ord på det de har sett.</li><li><strong>Undertekster</strong> støtter lesingen, og det er lurt med engelske undertekster i engelsktimen.</li><li><strong>Kort er godt:</strong> Velg bare den delen av videoen dere trenger, med «Spill av fra … til».</li></ul>' +
      '<p class="rv-merk"><strong>Personvern:</strong> Les verden lagrer ingenting. Spørsmålene står etter #-tegnet i lenken, og den delen sendes aldri til noen server. YouTube lastes først når du trykker «Last inn forhåndsvisning» eller «Start». Da får YouTube vite at videoen vises, på samme måte som når du ser den på YouTube. Noen videoer kan ikke vises på andre nettsider, og YouTube kan vise reklame.</p></section>';
    // Fyll inn fra lenken
    $("vp-lenke").value = o.v ? "https://www.youtube.com/watch?v=" + o.v : "";
    $("vp-tittel").value = o.t; $("vp-a").value = o.a ? visTid(o.a) : ""; $("vp-b").value = o.b != null ? visTid(o.b) : "";
    $("vp-q").value = o.q; $("vp-s").value = o.s; $("vp-n").checked = o.n; $("vp-cc").checked = o.cc; $("vp-ren").checked = o.ren;
    tegnPauser(); tegnForhand(); oppdater(false);
    kobleOppsett();
  }
  function tegnPauser() {
    $("vp-pauser").innerHTML = o.p.map((p, i) => '<li class="vp-pause"><label class="skjult-visuelt" for="vp-pt' + i + '">Tid for pause ' + (i + 1) + '</label><input id="vp-pt' + i + '" class="vp-tid" data-pt="' + i + '" value="' + esc(visTid(p.tid)) + '" inputmode="numeric"><label class="skjult-visuelt" for="vp-ps' + i + '">Spørsmål i pause ' + (i + 1) + '</label><input id="vp-ps' + i + '" class="vp-ptekst" data-ps="' + i + '" maxlength="400" value="' + esc(p.tekst) + '" placeholder="Hva skjedde nå, og hvorfor?"><button type="button" class="kk-ikonknapp" data-slettp="' + i + '" aria-label="Fjern pause ' + (i + 1) + '">✕</button></li>').join("");
  }
  function tegnForhand() {
    const f = $("vp-forhand");
    if (!o.v) { f.innerHTML = '<div class="vp-tomvideo"><span aria-hidden="true">🎬</span><p>Lim inn en YouTube-lenke for å komme i gang.</p></div>'; forhand = null; forhandKlar = false; return; }
    if (forhand) return;
    f.innerHTML = '<div class="vp-plassholder"><p class="vp-ph-tittel">' + esc(o.t || "YouTube-video") + '</p><button type="button" class="knapp hoved" id="vp-last">▶ Last inn forhåndsvisning</button><p class="rv-merk">YouTube lastes først når du trykker. Du trenger forhåndsvisningen for å bruke «Bruk tiden nå».</p></div>';
  }
  function lastForhand() {
    const f = $("vp-forhand");
    f.innerHTML = '<div class="vp-ramme"><div id="vp-forhandspiller"></div></div>';
    lastYT().then(() => {
      forhand = lagSpiller("vp-forhandspiller", o, false, {
        onReady: e => { forhandKlar = true; document.querySelectorAll(".vp-naa").forEach(b => { b.disabled = false; }); const tt = (e.target.getVideoData() || {}).title; if (tt && !$("vp-tittel").value.trim()) { $("vp-tittel").value = tt.slice(0, 120); oppdater(true); } if (o.a) e.target.seekTo(o.a, true); },
        onError: e => { f.insertAdjacentHTML("beforeend", '<p class="rv-feil" role="alert">' + ([101, 150].includes(e.data) ? T.nb.feil : "YouTube fant ikke videoen. Sjekk lenken.") + "</p>"); }
      });
    }).catch(() => { f.innerHTML = '<p class="rv-feil" role="alert">Kunne ikke laste YouTube. Sjekk nettforbindelsen, eller om YouTube er blokkert på skolens nett.</p>'; });
  }
  const naa = () => forhand && forhandKlar && forhand.getCurrentTime ? forhand.getCurrentTime() : null;

  // Leser feltene inn i o, oppdaterer lenken og «Klar for klassen».
  function oppdater(skriv) {
    const v = finnVideo($("vp-lenke").value);
    const lenkefeil = $("vp-lenke").value.trim() && !v.id ? "Fant ingen YouTube-video i lenken. Kopier lenken fra adressefeltet eller fra «Del» på YouTube." : "";
    $("vp-lenkefeil").textContent = lenkefeil;
    if (v.id !== o.v) { o.v = v.id; if (forhand && forhand.destroy) forhand.destroy(); forhand = null; forhandKlar = false; document.querySelectorAll(".vp-naa").forEach(b => { b.disabled = true; }); if (v.start && !$("vp-a").value) $("vp-a").value = visTid(v.start); tegnForhand(); }
    o.t = $("vp-tittel").value.trim().slice(0, 120);
    const a = lesTid($("vp-a").value), b = lesTid($("vp-b").value);
    let tidfeil = "";
    if (a != null && isNaN(a) || b != null && isNaN(b)) tidfeil = "Skriv tiden som minutter og sekunder, for eksempel 1:30.";
    o.a = a && !isNaN(a) ? a : 0; o.b = b != null && !isNaN(b) ? b : null;
    if (o.b != null && o.b <= o.a) { tidfeil = "Sluttiden må komme etter starttiden."; o.b = null; }
    o.q = $("vp-q").value.trim(); o.s = $("vp-s").value.trim();
    o.p = Array.from(document.querySelectorAll(".vp-pause")).map(li => ({ tid: lesTid(li.querySelector("[data-pt]").value), tekst: li.querySelector("[data-ps]").value.trim() }));
    if (o.p.some(p => p.tid == null || isNaN(p.tid))) tidfeil = tidfeil || "En av pausene har en tid som ikke kan leses. Skriv for eksempel 2:15.";
    else if (o.p.some(p => p.tid < o.a || (o.b != null && p.tid > o.b))) tidfeil = tidfeil || "En pause ligger utenfor delen som spilles av, og blir hoppet over.";
    $("vp-tidfeil").textContent = tidfeil;
    o.n = $("vp-n").checked; o.cc = $("vp-cc").checked; o.ren = $("vp-ren").checked;
    document.querySelectorAll("[data-fart]").forEach(x => x.setAttribute("aria-pressed", +x.dataset.fart === o.r));
    document.querySelectorAll("[data-sn]").forEach(x => x.setAttribute("aria-pressed", +x.dataset.sn === o.sn));
    document.querySelectorAll(".vp-hoyre [data-l]").forEach(x => x.setAttribute("aria-pressed", x.dataset.l === o.l));
    const klar = !!o.v;
    $("vp-klar").innerHTML = klar ? '✓ Klar for klassen' + (o.p.length ? " · " + o.p.length + (o.p.length === 1 ? " pause" : " pauser") : "") + (o.b != null || o.a ? " · " + visTid(o.a) + "–" + (o.b != null ? visTid(o.b) : "slutten") : "") : "";
    ["vp-start", "vp-kopier", "vp-kopierbilde", "vp-lastned"].forEach(id => { $(id).disabled = !klar; });
    $("vp-lenkeut").value = klar ? fullLenke(o, "klasse") : "";
    if (skriv) history.replaceState(null, "", lagHash(o, "oppsett"));
  }
  function melding(t) { const m = $("vp-melding"); m.textContent = t; clearTimeout(melding.tid); melding.tid = setTimeout(() => { m.textContent = ""; }, 6000); }

  // Lytterne legges på #innhold, som består når siden tegnes på nytt – derfor bare én gang.
  let oppsettKoblet = false;
  function kobleOppsett() {
    if (oppsettKoblet) return; oppsettKoblet = true;
    const rot = $("innhold");
    rot.addEventListener("input", e => {
      if (e.target.matches("#vp-lenke, #vp-tittel, #vp-q, #vp-s, .vp-ptekst")) oppdater(true);
    });
    rot.addEventListener("change", e => {
      if (e.target.matches(".vp-tid, #vp-n, #vp-cc, #vp-ren, #vp-lenke")) {
        oppdater(true);
        if (e.target.matches("[data-pt]")) { o.p.sort((x, y) => x.tid - y.tid); tegnPauser(); oppdater(true); }
      }
    });
    rot.addEventListener("click", e => {
      const b = e.target.closest("button"); if (!b) return;
      if (b.id === "vp-last") lastForhand();
      else if (b.dataset.naa) { const t = naa(); if (t != null) { $("vp-" + b.dataset.naa).value = visTid(t); oppdater(true); } }
      else if (b.id === "vp-nypause") {
        const t = naa(), sist = o.p.length ? o.p[o.p.length - 1].tid : o.a;
        o.p.push({ tid: t != null ? Math.round(t) : Math.round(sist + 60), tekst: "" });
        o.p.sort((x, y) => x.tid - y.tid); tegnPauser(); oppdater(true);
        const i = o.p.findIndex(p => p.tekst === "" && p.tid === (t != null ? Math.round(t) : Math.round(sist + 60)));
        const f = $("vp-ps" + Math.max(0, i)); if (f) f.focus();
      }
      else if (b.dataset.slettp != null) { o.p.splice(+b.dataset.slettp, 1); tegnPauser(); oppdater(true); $("vp-nypause").focus(); }
      else if (b.dataset.fart) { o.r = +b.dataset.fart; oppdater(true); }
      else if (b.dataset.sn != null && b.closest(".vp-hoyre")) { o.sn = +b.dataset.sn; oppdater(true); }
      else if (b.dataset.l && b.closest(".vp-hoyre")) { o.l = b.dataset.l; oppdater(true); }
      else if (b.id === "vp-start") { if (forhand && forhand.pauseVideo) forhand.pauseVideo(); location.hash = lagHash(o, "klasse").slice(1); }
      else if (b.id === "vp-kopier") kopierTekst(fullLenke(o, "klasse"));
      else if (b.id === "vp-kopierbilde") kopierBilde();
      else if (b.id === "vp-lastned") lastNedBilde();
    });
  }
  function kopierTekst(t) {
    const fallback = () => { const f = $("vp-lenkeut"); f.focus(); f.select(); melding("Lenken er markert – trykk Ctrl + C (Cmd + C på Mac) for å kopiere."); };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(t).then(() => melding("Lenken er kopiert. Lim den inn der du vil."), fallback);
    else fallback();
  }

  // ---------- Lysbildebilde (canvas, 1920 × 1080) ----------
  function brytLinjer(g, tekst, maks, linjer) {
    const ord = String(tekst).split(/\s+/), ut = []; let l = "";
    ord.forEach(w => { const p = l ? l + " " + w : w; if (g.measureText(p).width > maks && l) { ut.push(l); l = w; } else l = p; });
    if (l) ut.push(l);
    if (ut.length > linjer) { ut.length = linjer; ut[linjer - 1] = ut[linjer - 1].replace(/\s*\S*$/, "") + " …"; }
    return ut;
  }
  async function lagBilde() {
    if (!window.qrcode) await LV.lastSkript("assets/vendor/qrcode.js");
    const c = document.createElement("canvas"); c.width = 1920; c.height = 1080;
    const g = c.getContext("2d"), font = '"Segoe UI", system-ui, -apple-system, Roboto, Helvetica, Arial, sans-serif';
    const bg = g.createLinearGradient(0, 0, 1920, 1080); bg.addColorStop(0, "#1c2541"); bg.addColorStop(1, "#3a506b");
    g.fillStyle = bg; g.fillRect(0, 0, 1920, 1080);
    g.fillStyle = "#5ee3a1"; g.beginPath(); g.arc(122, 128, 12, 0, 7); g.fill();
    g.font = "800 34px " + font; g.fillText(o.l === "en" ? "VIDEO" : "VIDEO", 150, 140);
    g.fillStyle = "#ffffff"; g.font = "800 84px " + font;
    let y = 260;
    brytLinjer(g, o.t || "Video", 1080, 3).forEach(l => { g.fillText(l, 110, y); y += 100; });
    if (o.q) {
      y += 30; g.fillStyle = "#9fd8ff"; g.font = "700 32px " + font; g.fillText(T[o.l].for.toUpperCase(), 110, y); y += 58;
      g.fillStyle = "#e3eef7"; g.font = "500 46px " + font;
      brytLinjer(g, o.q, 1080, 3).forEach(l => { g.fillText(l, 110, y); y += 60; });
    }
    // Avspillingsknapp
    g.fillStyle = "#3ddc97"; g.beginPath(); g.arc(190, 900, 80, 0, 7); g.fill();
    g.fillStyle = "#123"; g.beginPath(); g.moveTo(165, 855); g.lineTo(165, 945); g.lineTo(240, 900); g.closePath(); g.fill();
    g.fillStyle = "#ffffff"; g.font = "700 44px " + font; g.fillText(o.l === "en" ? "Play in class" : "Spill av i klassen", 300, 916);
    const info = [o.a || o.b != null ? visTid(o.a) + "–" + (o.b != null ? visTid(o.b) : (o.l === "en" ? "end" : "slutt")) : "", o.p.length ? o.p.length + (o.l === "en" ? (o.p.length === 1 ? " pause" : " pauses") : (o.p.length === 1 ? " pause" : " pauser")) : ""].filter(Boolean).join(" · ");
    if (info) { g.fillStyle = "#cfe0ee"; g.font = "500 32px " + font; g.fillText(info, 300, 966); }
    // QR-kode
    try {
      const q = window.qrcode(0, "M"); q.addData(fullLenke(o, "klasse")); q.make();
      const n = q.getModuleCount(), boks = 500, x0 = 1310, y0 = 210, celle = Math.floor(440 / n), str = celle * n, off = (boks - str) / 2;
      g.fillStyle = "#ffffff"; rundRekt(g, x0, y0, boks, boks + 90, 28); g.fill();
      g.fillStyle = "#111";
      for (let r = 0; r < n; r++) for (let k = 0; k < n; k++) if (q.isDark(r, k)) g.fillRect(x0 + off + k * celle, y0 + off + r * celle, celle, celle);
      g.font = "600 30px " + font; g.textAlign = "center"; g.fillText(o.l === "en" ? "Scan or click to watch" : "Skann eller klikk for å se", x0 + boks / 2, y0 + boks + 50); g.textAlign = "left";
    } catch (e) { /* For lang lenke til QR-kode – bildet lages uten */ }
    g.fillStyle = "#9fb3c8"; g.font = "500 28px " + font; g.fillText((LV.config ? LV.config.navn : "Les verden") + " · " + (o.l === "en" ? "Video with pauses" : "Video med pauser"), 110, 1035);
    return c;
  }
  function rundRekt(g, x, y, w, h, r) { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); }
  const tilBlob = c => new Promise(ok => c.toBlob(ok, "image/png"));
  async function kopierBilde() {
    try {
      const c = await lagBilde(), blob = await tilBlob(c), lenke = fullLenke(o, "klasse");
      const html = '<a href="' + esc(lenke) + '"><img src="' + c.toDataURL("image/png") + '" alt="' + esc(o.t || "Video") + '" width="960" height="540"></a>';
      try { await navigator.clipboard.write([new ClipboardItem({ "image/png": blob, "text/html": new Blob([html], { type: "text/html" }) })]); }
      catch (e) { await navigator.clipboard.write([new ClipboardItem({ "image/png": blob })]); }
      melding("Bildet er kopiert. Lim det inn på et lysbilde. Marker bildet og trykk Ctrl + K (Cmd + K på Mac) for å legge lenken på det.");
    } catch (e) { melding("Nettleseren lot ikke siden kopiere bildet. Bruk «Last ned lysbildebilde» i stedet."); }
  }
  async function lastNedBilde() {
    const c = await lagBilde(), blob = await tilBlob(c), a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "video-" + ((o.t || "lysbilde").normalize("NFD").replace(/[^\w-]+/g, "-").replace(/^-+|-+$/g, "").toLowerCase().slice(0, 50) || "lysbilde") + ".png";
    document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 2000);
    melding("Bildet er lastet ned. Sett det inn på et lysbilde og legg lenken på bildet.");
  }

  // =========================================================
  // KLASSEVISNING
  // =========================================================
  let sp = null, spKlar = false, tilstand = "start", nesteP = 0, ur = null, nedtell = null, samtaleUr = null, pauser = [];
  const tk = () => T[o.l];
  function klassemodus() {
    const t = tk();
    document.body.classList.add("vp-klassemodus");
    document.title = (o.t || t.video) + " – " + (o.l === "en" ? "Video with pauses" : "Video med pauser");
    pauser = o.p.filter(p => p.tid >= o.a && (o.b == null || p.tid <= o.b)).sort((x, y) => x.tid - y.tid);
    $("innhold").innerHTML = '<div class="vp-klasse" id="vp-klasse" tabindex="-1"' + (o.l === "en" ? ' lang="en"' : "") + '><h1 class="skjult-visuelt">' + esc(o.t || t.video) + '</h1><div class="vp-scene"><div class="vp-ramme vp-ramme-klasse"><div id="vp-spiller"></div>' + (o.ren ? '<div class="vp-fanger" id="vp-fanger"></div>' : "") + '</div></div><div class="vp-overlegg" id="vp-overlegg"></div><div class="vp-bunn"><span>' + esc(t.snarveier) + '</span><a class="vp-endre" href="' + lagHash(o, "oppsett") + '">⚙ ' + esc(t.endre) + "</a></div></div>";
    visStart();
  }
  function skjerm(html, fokus) {
    const ov = $("vp-overlegg"); ov.innerHTML = html; ov.hidden = !html;
    ov.classList.toggle("vp-lett", /vp-lite/.test(html));
    const f = ov.querySelector(".vp-startknapp, button"); if (f && fokus !== false) f.focus(); else if (!html) $("vp-klasse").focus();
  }
  const knapp = (k, tekst, kl) => '<button type="button" class="' + (kl || "vp-startknapp") + '" data-k="' + k + '">' + tekst + "</button>";
  const hint = () => '<p class="vp-hint">' + esc(tk().eller) + " <kbd>" + esc(tk().mellomrom) + "</kbd></p>";
  function visStart() {
    tilstand = "start"; const t = tk();
    skjerm('<div class="vp-kort vp-startkort"><p class="vp-stor-tittel">' + esc(o.t || t.video) + "</p>" + (o.q ? '<div class="vp-sporsmal"><p class="vp-merkelapp">' + esc(t.for) + "</p><p>" + esc(o.q) + "</p></div>" : "") + knapp("start", "▶ " + esc(t.start)) + hint() + "</div>");
  }
  function start() {
    if (tilstand !== "start" && tilstand !== "slutt") return;
    nesteP = 0;
    if (!sp) {
      tilstand = "laster"; skjerm('<div class="vp-kort"><p class="vp-laster">' + esc(tk().laster) + "</p></div>", false);
      lastYT().then(() => {
        sp = lagSpiller("vp-spiller", o, true, {
          onReady: () => { spKlar = true; try { sp.setPlaybackRate(o.r); } catch (e) { /* */ } nedtellingOgSpill(); },
          onStateChange: tilstandEndret,
          onError: e => feilSkjerm(e.data)
        });
      }).catch(() => feilSkjerm(0));
    } else { sp.seekTo(o.a, true); sp.pauseVideo(); nedtellingOgSpill(); }
  }
  function nedtellingOgSpill() {
    if (!o.n) { spill(); return; }
    tilstand = "nedtelling"; let n = 3;
    const vis = () => skjerm('<div class="vp-nedtelling" role="timer" aria-label="' + n + '">' + n + "</div>", false);
    vis(); clearInterval(nedtell);
    nedtell = setInterval(() => { n--; if (n <= 0) { clearInterval(nedtell); spill(); } else vis(); }, 1000);
  }
  function spill() {
    tilstand = "spiller"; skjerm("");
    sp.playVideo(); try { sp.setPlaybackRate(o.r); } catch (e) { /* */ }
    clearInterval(ur); ur = setInterval(sjekk, 200);
  }
  function sjekk() {
    if (tilstand !== "spiller" || !spKlar) return;
    const tid = sp.getCurrentTime();
    while (nesteP < pauser.length && tid >= pauser[nesteP].tid + 3) nesteP++;
    if (nesteP < pauser.length && tid >= pauser[nesteP].tid - .1) { const p = pauser[nesteP++]; sp.pauseVideo(); visPause(p); return; }
    if (o.b != null && tid >= o.b - .15) { sp.pauseVideo(); visSlutt(); }
  }
  function visPause(p) {
    tilstand = "pause"; const t = tk();
    skjerm('<div class="vp-kort vp-pausekort"><p class="vp-merkelapp">⏸ ' + esc(t.pause) + " · " + visTid(p.tid) + '</p><p class="vp-stort-sporsmal">' + esc(p.tekst || t.pause) + "</p>" + (o.sn ? '<p class="vp-samtale">💬 ' + esc(t.snakk) + ': <span id="vp-samtaletid">' + visTid(o.sn) + "</span> " + esc(t.tidIgjen) + "</p>" : "") + knapp("fortsett", "▶ " + esc(t.fortsett)) + hint() + "</div>");
    clearInterval(samtaleUr);
    if (o.sn) {
      let s = o.sn;
      samtaleUr = setInterval(() => {
        s--; const el = $("vp-samtaletid"); if (!el) { clearInterval(samtaleUr); return; }
        el.textContent = visTid(Math.max(0, s));
        if (s <= 0) { clearInterval(samtaleUr); el.parentElement.classList.add("vp-tid-ute"); pip(); }
      }, 1000);
    }
  }
  function fortsett() {
    if (tilstand !== "pause" && tilstand !== "pauset") return;
    clearInterval(samtaleUr); tilstand = "spiller"; skjerm(""); sp.playVideo();
  }
  function visPauset() { tilstand = "pauset"; skjerm('<div class="vp-lite"><p>⏸ ' + esc(tk().pauset) + "</p></div>", false); }
  function visSlutt() {
    tilstand = "slutt"; clearInterval(ur); const t = tk();
    skjerm('<div class="vp-kort">' + (o.s ? '<p class="vp-merkelapp">' + esc(t.slutt) + '</p><p class="vp-stort-sporsmal">' + esc(o.s) + "</p>" : '<p class="vp-stort-sporsmal">🎉 ' + esc(t.ferdig) + "</p>") + '<div class="vp-knapper">' + knapp("igjen", "↺ " + esc(t.igjen), "vp-sekundar") + '<a class="vp-sekundar" href="' + lagHash(o, "oppsett") + '">⚙ ' + esc(t.endre) + "</a></div></div>");
  }
  function feilSkjerm(kode) {
    const t = tk(); tilstand = "feil"; clearInterval(ur);
    skjerm('<div class="vp-kort"><p class="vp-stort-sporsmal">😕</p><p>' + esc([101, 150, 0].includes(kode) || kode == null ? t.feil : (o.l === "en" ? "YouTube could not find the video." : "YouTube fant ikke videoen.")) + '</p><div class="vp-knapper"><a class="vp-sekundar" href="https://www.youtube.com/watch?v=' + encodeURIComponent(o.v) + '" target="_blank" rel="noopener noreferrer">' + esc(t.aapne) + ' ↗</a><a class="vp-sekundar" href="' + lagHash(o, "oppsett") + '">⚙ ' + esc(t.endre) + "</a></div></div>");
  }
  function tilstandEndret(e) {
    const S = window.YT.PlayerState;
    if (e.data === S.ENDED && (tilstand === "spiller" || tilstand === "pauset")) visSlutt();
    else if (e.data === S.PAUSED && tilstand === "spiller") visPauset();
    else if (e.data === S.PLAYING && tilstand === "pauset") { tilstand = "spiller"; skjerm(""); }
  }
  function pip() { try { const a = new (window.AudioContext || window.webkitAudioContext)(), os = a.createOscillator(), g = a.createGain(); os.frequency.value = 880; g.gain.value = .15; os.connect(g); g.connect(a.destination); os.start(); os.stop(a.currentTime + .35); } catch (e) { /* lyd er valgfritt */ } }
  function fullskjerm() { const el = $("vp-klasse"); if (!el) return; if (document.fullscreenElement) document.exitFullscreen().catch(() => {}); else if (el.requestFullscreen) el.requestFullscreen().catch(() => {}); }
  function mellomrom() {
    if (tilstand === "start" || tilstand === "slutt") start();
    else if (tilstand === "pause" || tilstand === "pauset") fortsett();
    else if (tilstand === "spiller" && sp) { sp.pauseVideo(); visPauset(); }
  }

  // ---------- Felles hendelser (kobles én gang) ----------
  function kobleKlasse() {
    document.addEventListener("click", e => {
      if (!document.body.classList.contains("vp-klassemodus")) return;
      const b = e.target.closest("[data-k]");
      if (b) { const k = b.dataset.k; if (k === "start" || k === "igjen") { if (k === "igjen") tilstand = "slutt"; start(); } else if (k === "fortsett") fortsett(); return; }
      if (e.target.id === "vp-fanger") mellomrom();
    });
    document.addEventListener("keydown", e => {
      if (!document.body.classList.contains("vp-klassemodus") || e.ctrlKey || e.metaKey || e.altKey) return;
      if (e.target.closest && e.target.closest("input, textarea, select")) return;
      const k = e.key;
      if (k === " " || k === "Spacebar") { e.preventDefault(); mellomrom(); }
      else if ((k === "ArrowRight" || k === "ArrowLeft") && sp && spKlar && ["spiller", "pauset"].includes(tilstand)) {
        e.preventDefault();
        let ny = sp.getCurrentTime() + (k === "ArrowRight" ? 10 : -10);
        ny = Math.max(o.a, o.b != null ? Math.min(o.b - .5, ny) : ny);
        sp.seekTo(ny, true);
        nesteP = pauser.findIndex(p => p.tid > ny + .05); if (nesteP < 0) nesteP = pauser.length;
      }
      else if (k === "f" || k === "F") { e.preventDefault(); fullskjerm(); }
      else if ((k === "m" || k === "M") && sp && spKlar) { if (sp.isMuted()) sp.unMute(); else sp.mute(); }
    });
  }
  function rydd() {
    clearInterval(ur); clearInterval(nedtell); clearInterval(samtaleUr);
    [sp, forhand].forEach(x => { try { if (x && x.destroy) x.destroy(); } catch (e) { /* */ } });
    sp = forhand = null; spKlar = forhandKlar = false; tilstand = "start";
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
  }
  function vis() {
    rydd(); o = lesHash();
    if (o.m === "klasse") klassemodus(); else oppsett();
    window.scrollTo(0, 0);
  }
  document.addEventListener("DOMContentLoaded", () => { kobleKlasse(); vis(); window.addEventListener("hashchange", vis); });
})();
