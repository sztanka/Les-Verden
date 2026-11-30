/* =========================================================
   Les verden – Muntlig høring (horing.html)
   Hjelp til muntlige høringer og fagsamtaler:
   - spørsmål hentes fra et tema (eller skrives inn selv)
   - trekk hovedspørsmål uten gjentakelse, med forslag til
     oppfølgingsspørsmål og begreper
   - nedtelling per elev og egen elevvisning (eget vindu til tavla)
   - vurderingsskjema med kriterier og læringsmål, notater og
     karakterforslag – samlet i en liste som kan kopieres eller skrives ut
   Ingenting lagres. Lukker du fanen, er notatene borte.
   horing.html?visning=elev  → elevvisningen (styres fra lærerens fane)
   ========================================================= */
(function () {
  const LV = window.LV;
  const $ = id => document.getElementById(id);
  const esc = s => LV.esc(String(s == null ? "" : s));
  const ren = s => String(typeof s === "string" ? s : (s && s.tekst) || "").replace(/\*\*|__/g, "").replace(/\s+/g, " ").trim();
  const tilfeldig = n => { const a = new Uint32Array(1); crypto.getRandomValues(a); return a[0] % n; };
  const stokk = l => { l = l.slice(); for (let i = l.length - 1; i > 0; i--) { const j = tilfeldig(i + 1); [l[i], l[j]] = [l[j], l[i]]; } return l; };
  const kanal = "BroadcastChannel" in window ? new BroadcastChannel("lv-horing") : null;
  const to = n => String(n).padStart(2, "0");
  const mmss = s => (s < 0 ? "−" : "") + Math.floor(Math.abs(s) / 60) + ":" + to(Math.abs(s) % 60);

  // ---------- Elevvisning ----------
  function elevvisning() {
    document.title = "Muntlig høring – elevvisning";
    document.body.classList.add("ho-elevside");
    $("innhold").innerHTML = '<h1 class="skjult-visuelt">Muntlig høring – spørsmål</h1><div class="ho-elev"><p class="ho-elev-tid" id="ho-e-tid"></p><div class="ho-elev-sp" id="ho-e-sp" aria-live="polite"><p class="ho-vent">Venter på læreren …</p></div><button type="button" class="knapp liten ho-elev-full" id="ho-e-full">⛶ Fullskjerm</button></div>';
    $("ho-e-full").addEventListener("click", () => { if (document.fullscreenElement) document.exitFullscreen(); else document.documentElement.requestFullscreen().catch(() => {}); });
    if (!kanal) { $("ho-e-sp").innerHTML = '<p class="ho-vent">Nettleseren støtter ikke elevvisning. Bruk fullskjerm i lærervisningen i stedet.</p>'; return; }
    kanal.onmessage = e => {
      const d = e.data || {};
      if (d.t === "sp") $("ho-e-sp").innerHTML = d.sp && d.sp.length ? d.sp.map((s, i) => '<p class="ho-elev-tekst">' + (d.sp.length > 1 ? "<span>" + (i + 1) + ".</span> " : "") + esc(s) + "</p>").join("") : '<p class="ho-vent">Venter på læreren …</p>';
      else if (d.t === "tid") { const el = $("ho-e-tid"); el.textContent = d.vis ? mmss(d.igjen) : ""; el.classList.toggle("ho-rod", d.igjen <= 60); }
    };
    kanal.postMessage({ t: "klar" });
  }

  // ---------- Lærervisning ----------
  let tema = null, sprak = "nb", brukt = new Set(), naa = [], logg = [], kriterier = [], maal = [];
  let igjen = 600, gaar = false, slutt = 0, timer = null;
  function side() {
    document.title = "Muntlig høring – " + (LV.config ? LV.config.navn : "Les verden");
    const temaer = (LV.temaer || []).slice().sort((a, b) => a.fag.localeCompare(b.fag) || a.trinn - b.trinn || a.tittel.localeCompare(b.tittel, "nb"));
    $("innhold").innerHTML = '<nav class="brodsmuler" aria-label="Brødsmuler"><a href="index.html">Forside</a> › <a href="laerer.html">For lærere</a> › Muntlig høring</nav>' +
      '<header class="sidehode"><p class="overlinje">For lærere · vurdering</p><h1>🎤 Muntlig høring</h1><p class="ingress">Trekk spørsmål, ta tiden og noter underveis i muntlige høringer og fagsamtaler. Spørsmålene hentes fra temaene på Les verden – eller du skriver dine egne.</p></header>' +
      '<details class="ho-oppsett" open><summary><h2>1. Forbered høringen</h2></summary><div class="ho-oppsettinnhold">' +
      '<div class="vv-oppsett"><label class="cs-felt" for="ho-tema">Tema<select id="ho-tema"><option value="">– Egne spørsmål –</option>' + ["samfunnsfag", "engelsk"].map(f => '<optgroup label="' + (f === "engelsk" ? "Engelsk" : "Samfunnsfag") + '">' + temaer.filter(t => t.fag === f).map(t => '<option value="' + esc(t.id) + '">' + t.trinn + ". trinn – " + esc(t.tittel) + "</option>").join("") + "</optgroup>").join("") + "</select></label>" +
      '<label class="cs-felt" for="ho-min">Minutter per elev<input type="number" id="ho-min" min="1" max="60" value="10" inputmode="numeric"></label>' +
      '<label class="cs-felt" for="ho-antall">Hovedspørsmål per elev<select id="ho-antall"><option value="1">1</option><option value="2" selected>2</option><option value="3">3</option></select></label></div>' +
      '<div class="ho-lister"><label class="cs-felt" for="ho-hoved"><span>Hovedspørsmål</span><span class="gt-hjelp">Ett per linje. Trekkes uten gjentakelse.</span><textarea id="ho-hoved" rows="8"></textarea></label>' +
      '<label class="cs-felt" for="ho-opp"><span>Oppfølgingsspørsmål</span><span class="gt-hjelp">Forslag du kan bruke underveis.</span><textarea id="ho-opp" rows="8"></textarea></label>' +
      '<label class="cs-felt" for="ho-beg"><span>Begreper</span><span class="gt-hjelp">«Kan du forklare …?»</span><textarea id="ho-beg" rows="8"></textarea></label></div>' +
      '<p class="rv-merk" id="ho-info"></p></div></details>' +
      '<section class="ho-kjor" aria-labelledby="ho-h2"><h2 id="ho-h2">2. Høringen</h2>' +
      '<div class="ho-topp"><label class="cs-felt" for="ho-navn">Elev (navn eller initialer)<input type="text" id="ho-navn" maxlength="40" autocomplete="off"></label>' +
      '<div class="ho-klokke"><span class="ho-tid" id="ho-tid" role="timer">10:00</span><button type="button" class="knapp" id="ho-start">▶ Start tid</button><button type="button" class="knapp liten" id="ho-null" aria-label="Nullstill tiden">↺</button></div>' +
      '<p class="mu-knapper"><button type="button" class="knapp" id="ho-elevvindu">📺 Åpne elevvisning</button><label class="cs-avkryss"><input type="checkbox" id="ho-vistid" checked> Vis tiden for eleven</label></p></div>' +
      '<div class="ho-sporsmal"><div class="ho-sp-hode"><h3>Hovedspørsmål</h3><p class="mu-knapper"><button type="button" class="knapp hoved" id="ho-trekk">🎲 Trekk spørsmål</button><button type="button" class="knapp liten" id="ho-vis" aria-pressed="false">👁️ Vis for eleven</button></p></div><ol class="ho-hovedliste" id="ho-naa"><li class="ho-tom">Trykk «Trekk spørsmål».</li></ol>' +
      '<div class="ho-forslag"><div><h3>Oppfølging <button type="button" class="knapp liten" data-flere="opp">Andre forslag</button></h3><ul id="ho-oppl"></ul></div><div><h3>Begreper <button type="button" class="knapp liten" data-flere="beg">Andre forslag</button></h3><ul id="ho-begl"></ul></div></div></div>' +
      '<div class="ho-vurder"><h3>Vurdering</h3><div id="ho-krit"></div><div id="ho-maal"></div>' +
      '<div class="vv-oppsett"><label class="cs-felt vv-bred" for="ho-notat">Notater<textarea id="ho-notat" rows="4"></textarea></label><label class="cs-felt" for="ho-kar">Forslag til karakter<select id="ho-kar"><option value="">–</option>' + [1, 2, 3, 4, 5, 6].map(k => "<option>" + k + "</option>").join("") + "</select></label></div>" +
      '<p class="mu-knapper"><button type="button" class="knapp hoved" id="ho-ferdig">✔ Ferdig – neste elev</button></p><p class="rv-merk" id="ho-status" role="status"></p></div></section>' +
      '<section class="le-del" aria-labelledby="ho-h3"><h2 id="ho-h3">3. Dagens notater</h2><div id="ho-logg"><p class="rv-merk">Ingen elever ennå.</p></div><p class="mu-knapper"><button type="button" class="knapp" id="ho-kopier">📋 Kopier alle</button><button type="button" class="knapp" id="ho-skriv">🖨️ Skriv ut</button><button type="button" class="knapp" id="ho-tom">🗑️ Tøm</button></p>' +
      '<p class="fo-merk">Notatene finnes bare i denne fanen og forsvinner når du lukker den. Kopier dem til et trygt sted – for eksempel skolens vurderingssystem – før du går. Ikke la fanen stå åpen på en delt maskin.</p></section>';

    $("ho-tema").addEventListener("change", hentTema);
    ["ho-hoved", "ho-opp", "ho-beg"].forEach(id => $(id).addEventListener("input", () => { brukt.clear(); info(); }));
    $("ho-antall").addEventListener("change", info);
    $("ho-min").addEventListener("change", () => { if (!gaar) { igjen = minutter() * 60; visTid(); } });
    $("ho-trekk").addEventListener("click", trekk);
    $("ho-vis").addEventListener("click", () => { const p = $("ho-vis").getAttribute("aria-pressed") !== "true"; $("ho-vis").setAttribute("aria-pressed", p); sendSp(); });
    $("ho-start").addEventListener("click", startStopp);
    $("ho-null").addEventListener("click", () => { stopp(); igjen = minutter() * 60; visTid(); });
    $("ho-elevvindu").addEventListener("click", () => { const w = window.open("horing.html?visning=elev", "lv-horing-elev", "width=1000,height=700"); if (!w) $("ho-status").textContent = "Tillat sprettoppvinduer for å åpne elevvisningen."; else setTimeout(() => { sendSp(); visTid(); }, 800); });
    $("ho-vistid").addEventListener("change", visTid);
    document.querySelector(".ho-forslag").addEventListener("click", e => { const b = e.target.closest("[data-flere]"); if (b) forslag(b.dataset.flere); });
    $("ho-ferdig").addEventListener("click", ferdig);
    $("ho-kopier").addEventListener("click", async () => { try { await navigator.clipboard.writeText(loggTekst()); $("ho-kopier").textContent = "✔ Kopiert"; } catch (e) { $("ho-kopier").textContent = "Kunne ikke kopiere"; } setTimeout(() => { $("ho-kopier").textContent = "📋 Kopier alle"; }, 1800); });
    $("ho-skriv").addEventListener("click", skrivUt);
    $("ho-tom").addEventListener("click", () => { if (logg.length && confirm("Slette alle notatene fra i dag?")) { logg = []; tegnLogg(); } });
    $("ho-logg").addEventListener("click", e => { const b = e.target.closest("[data-slett]"); if (b && confirm("Slette notatet?")) { logg.splice(+b.dataset.slett, 1); tegnLogg(); } });
    if (kanal) kanal.onmessage = e => { if (e.data && e.data.t === "klar") { sendSp(); visTid(); } };
    window.addEventListener("beforeunload", e => { if (logg.length) { e.preventDefault(); e.returnValue = ""; } });
    settKriterier(); visTid(); info();
    const forvalgt = LV.param("tema"); if (forvalgt && (LV.temaer || []).some(t => t.id === forvalgt)) { $("ho-tema").value = forvalgt; hentTema(); }
  }
  const minutter = () => Math.max(1, Math.min(60, +$("ho-min").value || 10));
  const linjer = id => $(id).value.split("\n").map(x => x.trim()).filter(Boolean);

  async function hentTema() {
    const id = $("ho-tema").value; tema = null; brukt.clear();
    if (id) {
      try { LV.tema = null; await LV.lastSkript("data/temaer/" + encodeURIComponent(id) + ".js"); tema = LV.tema; } catch (e) { $("ho-info").textContent = "Fant ikke temaet."; return; }
      const o = tema.oppgaver || {}, ut = (n, k) => ((o[n] || {})[k] || []).map(ren).filter(Boolean);
      $("ho-hoved").value = [...ut(1, "diskuter"), ...ut(2, "forsta"), ...ut(2, "diskuter"), ...ut(3, "forsta"), ...ut(3, "diskuter")].join("\n");
      $("ho-opp").value = [...ut(1, "finn"), ...ut(2, "finn"), ...ut(1, "forsta")].join("\n");
      $("ho-beg").value = Object.keys(tema.ord || {}).join("\n");
      sprak = tema.sprak === "en" ? "en" : "nb";
    } else sprak = "nb";
    settKriterier(); info();
  }
  function info() {
    const h = linjer("ho-hoved").length, n = +$("ho-antall").value;
    $("ho-info").textContent = h ? h + " hovedspørsmål – nok til " + Math.floor(h / n) + " elever før spørsmålene begynner på nytt." : "Skriv inn hovedspørsmål, eller velg et tema.";
  }
  function settKriterier() {
    const k = LV.vurdering && LV.vurdering.kjennetegn.find(x => x.id === (sprak === "en" ? "oral" : "horing"));
    kriterier = k ? k.kriterier.map(r => r[0]) : [];
    maal = tema && tema.maal ? tema.maal.slice() : [];
    nullstillSkjema();
  }
  function nullstillSkjema() {
    const nv = sprak === "en" ? ["Low", "Medium", "High"] : ["Lav", "Middels", "Høy"];
    $("ho-krit").innerHTML = kriterier.length ? '<div class="ho-krit">' + kriterier.map((k, i) => '<fieldset class="ho-kritrad"><legend>' + esc(k) + "</legend>" + nv.map((n, j) => '<label><input type="radio" name="ho-k' + i + '" value="' + j + '"> ' + n + "</label>").join("") + "</fieldset>").join("") + "</div>" : "";
    $("ho-maal").innerHTML = maal.length ? '<details class="ho-maalliste"><summary>Læringsmål – kryss av for det eleven viser</summary>' + maal.map((m, i) => '<label><input type="checkbox" data-m="' + i + '"> ' + esc(m) + "</label>").join("") + "</details>" : "";
    $("ho-notat").value = ""; $("ho-kar").value = ""; $("ho-navn").value = "";
  }

  function trekk() {
    const alle = linjer("ho-hoved"), n = +$("ho-antall").value;
    if (!alle.length) { $("ho-status").textContent = "Skriv inn hovedspørsmål eller velg et tema først."; $("ho-hoved").focus(); return; }
    let pott = alle.filter(s => !brukt.has(s)); if (pott.length < n) { brukt.clear(); pott = alle; }
    naa = stokk(pott).slice(0, n); naa.forEach(s => brukt.add(s));
    $("ho-naa").innerHTML = naa.map(s => "<li>" + esc(s) + "</li>").join("");
    forslag("opp"); forslag("beg"); sendSp(); info();
    if (!gaar && igjen === minutter() * 60) startStopp();
  }
  function forslag(hva) {
    const l = linjer(hva === "opp" ? "ho-opp" : "ho-beg"), el = $(hva === "opp" ? "ho-oppl" : "ho-begl");
    el.innerHTML = l.length ? stokk(l).slice(0, hva === "opp" ? 3 : 4).map(s => "<li>" + esc(hva === "beg" ? (sprak === "en" ? "Can you explain «" + s + "»?" : "Kan du forklare «" + s + "»?") : s) + "</li>").join("") : '<li class="ho-tom">Ingen forslag.</li>';
  }
  function sendSp() { if (kanal) kanal.postMessage({ t: "sp", sp: $("ho-vis").getAttribute("aria-pressed") === "true" ? naa : [] }); }

  // Tid
  function startStopp() {
    if (gaar) { stopp(); return; }
    slutt = Date.now() + igjen * 1000; gaar = true; $("ho-start").textContent = "⏸ Pause";
    timer = setInterval(() => { const ny = Math.round((slutt - Date.now()) / 1000); if (ny === 0 && igjen > 0) pip(); igjen = ny; visTid(); }, 250);
  }
  function stopp() { if (!gaar) return; gaar = false; clearInterval(timer); $("ho-start").textContent = "▶ Fortsett"; }
  function visTid() {
    $("ho-tid").textContent = mmss(igjen); $("ho-tid").classList.toggle("ho-rod", igjen <= 60);
    if (!gaar && igjen === minutter() * 60) $("ho-start").textContent = "▶ Start tid";
    if (kanal) kanal.postMessage({ t: "tid", igjen, vis: $("ho-vistid").checked });
  }
  function pip() { try { const a = new (window.AudioContext || window.webkitAudioContext)(), o = a.createOscillator(), g = a.createGain(); o.frequency.value = 660; g.gain.setValueAtTime(.15, a.currentTime); g.gain.exponentialRampToValueAtTime(.0001, a.currentTime + .6); o.connect(g).connect(a.destination); o.start(); o.stop(a.currentTime + .6); } catch (e) { /* ingen lyd */ } }

  // Ferdig med eleven
  function ferdig() {
    const nv = sprak === "en" ? ["Low", "Medium", "High"] : ["Lav", "Middels", "Høy"];
    const vurd = kriterier.map((k, i) => { const r = document.querySelector('input[name="ho-k' + i + '"]:checked'); return r ? k + ": " + nv[+r.value] : null; }).filter(Boolean);
    const viste = [...document.querySelectorAll("#ho-maal input:checked")].map(x => maal[+x.dataset.m]);
    const post = { navn: $("ho-navn").value.trim() || "Elev " + (logg.length + 1), sp: naa.slice(), vurd, viste, notat: $("ho-notat").value.trim(), kar: $("ho-kar").value, tid: minutter() * 60 - igjen };
    if (!post.sp.length && !post.notat && !vurd.length) { $("ho-status").textContent = "Det er ingenting å lagre ennå."; return; }
    logg.push(post); tegnLogg();
    stopp(); igjen = minutter() * 60; visTid();
    naa = []; $("ho-naa").innerHTML = '<li class="ho-tom">Trykk «Trekk spørsmål».</li>'; $("ho-oppl").innerHTML = ""; $("ho-begl").innerHTML = ""; $("ho-vis").setAttribute("aria-pressed", "false"); sendSp();
    nullstillSkjema(); $("ho-status").textContent = "✔ Notatet til " + post.navn + " er lagt i «Dagens notater»."; $("ho-navn").focus();
  }
  function tegnLogg() {
    $("ho-logg").innerHTML = logg.length ? '<ol class="ho-logg">' + logg.map((p, i) => '<li><div class="ho-logghode"><strong>' + esc(p.navn) + "</strong>" + (p.kar ? ' <span class="ho-kar">Karakter ' + esc(p.kar) + "</span>" : "") + ' <span class="rv-merk">' + mmss(p.tid) + ' brukt</span><button type="button" class="ts-x vv-slett" data-slett="' + i + '" aria-label="Slett notatet til ' + esc(p.navn) + '">×</button></div>' +
      (p.sp.length ? "<p><em>Spørsmål:</em> " + p.sp.map(esc).join(" / ") + "</p>" : "") + (p.vurd.length ? "<p><em>Vurdering:</em> " + p.vurd.map(esc).join(" · ") + "</p>" : "") + (p.viste.length ? "<p><em>Viste:</em> " + p.viste.map(esc).join("; ") + "</p>" : "") + (p.notat ? "<p><em>Notat:</em> " + esc(p.notat).replace(/\n/g, "<br>") + "</p>" : "") + "</li>").join("") + "</ol>" : '<p class="rv-merk">Ingen elever ennå.</p>';
  }
  function loggTekst() {
    return "Muntlig høring" + (tema ? " – " + tema.tittel : "") + " – " + new Date().toLocaleDateString("nb-NO") + "\n\n" + logg.map(p => p.navn + (p.kar ? " – karakter " + p.kar : "") + "\n" + (p.sp.length ? "Spørsmål: " + p.sp.join(" / ") + "\n" : "") + (p.vurd.length ? "Vurdering: " + p.vurd.join(" · ") + "\n" : "") + (p.viste.length ? "Viste: " + p.viste.join("; ") + "\n" : "") + (p.notat ? "Notat: " + p.notat + "\n" : "")).join("\n");
  }
  function skrivUt() {
    if (!logg.length) return;
    const w = window.open("", "_blank"); if (!w) return;
    w.document.write('<!doctype html><html lang="nb"><head><meta charset="utf-8"><title>Muntlig høring – notater</title><style>body{font-family:system-ui,sans-serif;margin:1.5cm;font-size:11pt}li{margin-bottom:1rem;break-inside:avoid}h1{font-size:15pt}</style></head><body><h1>Muntlig høring' + (tema ? " – " + esc(tema.tittel) : "") + " – " + new Date().toLocaleDateString("nb-NO") + "</h1>" + $("ho-logg").innerHTML.replace(/<button[^>]*>.*?<\/button>/g, "") + "<script>print()<\/script></body></html>");
    w.document.close();
  }

  document.addEventListener("DOMContentLoaded", () => { if (LV.param("visning") === "elev") elevvisning(); else side(); });
})();
