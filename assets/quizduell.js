/* =========================================================
   Les verden – Quizduellen (quizduell.html)
   Et gameshow i Jeopardy-stil på storskjerm. Læreren er vert.
   Spillerne trykker på en buzzer for å få svare:
   - på samme skjerm (2–4 spillere, hver sin tast eller trykkflate), eller
   - på egen mobil/PC med romkode (rom.html, så mange som vil).
   Verten dømmer riktig/feil – eller svaralternativer dømmes automatisk.
   Raskere buzz gir flere poeng. Spørsmål fra ett eller flere temaer,
   Reading Room, landsidene og/eller egne innlimte spørsmål.
   Lyd og musikk lages i nettleseren (Web Audio) – ingen lydfiler.
   Ingenting lagres. Krever assets/klassequiz.js (LV.kqKilder).
   ========================================================= */
(function () {
  const LV = window.LV;
  const $ = id => document.getElementById(id);
  const esc = s => LV.esc(String(s == null ? "" : s));
  const K = () => LV.kqKilder;
  const ren = s => K().ren(s);
  const bland = a => K().bland(a);

  const AVATARER = ["🦊", "🐼", "🐸", "🦁", "🐯", "🐨", "🐵", "🦄", "🐙", "🦖", "🐧", "🦉", "🐢", "🐝", "🐳", "🤖", "👽", "🐲", "🦜", "🐻"];
  const FARGER = ["#e4572e", "#2e86de", "#17a673", "#a259d9", "#f2b705", "#e84393", "#00a8b5", "#8d6e63"];
  const TASTER = ["Q", "P", "Z", "M"];
  const FORMER = ["▲", "◆", "●", "■"];
  const TYPENAVN = { nb: { betyr: "Hva betyr ordet?", begrep: "Hvilket begrep?", person: "Hvem er dette?", tid: "Når skjedde det?", quiz: "Quiz" },
    en: { betyr: "What does it mean?", begrep: "Which term?", person: "Who is this?", tid: "When did it happen?", quiz: "Quiz" } };

  // ==================== LYD (Web Audio) ====================
  const Lyd = (function () {
    let ctx = null, master = null, musikkGain = null, musikkTimer = null, takt = 0, nesteTid = 0, modus = "", lydPa = true, musikkPa = true;
    const init = () => {
      if (ctx) { if (ctx.state === "suspended") ctx.resume(); return true; }
      try {
        ctx = new (window.AudioContext || window.webkitAudioContext)();
        master = ctx.createGain(); master.gain.value = 0.9; master.connect(ctx.destination);
        musikkGain = ctx.createGain(); musikkGain.gain.value = 0.5; musikkGain.connect(master);
        return true;
      } catch (e) { return false; }
    };
    function tone(f, start, varighet, o) {
      o = o || {};
      const osc = ctx.createOscillator(), g = ctx.createGain();
      osc.type = o.type || "sine"; osc.frequency.setValueAtTime(f, start);
      if (o.til) osc.frequency.exponentialRampToValueAtTime(o.til, start + varighet);
      const v = o.vol == null ? 0.2 : o.vol;
      g.gain.setValueAtTime(0.0001, start); g.gain.exponentialRampToValueAtTime(v, start + (o.anslag || 0.01));
      g.gain.exponentialRampToValueAtTime(0.0001, start + varighet);
      osc.connect(g).connect(o.ut || master); osc.start(start); osc.stop(start + varighet + 0.05);
    }
    function stoy(start, varighet, vol, ut, hp) {
      const n = Math.floor(ctx.sampleRate * varighet), b = ctx.createBuffer(1, n, ctx.sampleRate), d = b.getChannelData(0);
      for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1;
      const s = ctx.createBufferSource(), g = ctx.createGain(), f = ctx.createBiquadFilter();
      f.type = "highpass"; f.frequency.value = hp || 6000; s.buffer = b;
      g.gain.setValueAtTime(vol, start); g.gain.exponentialRampToValueAtTime(0.0001, start + varighet);
      s.connect(f).connect(g).connect(ut || master); s.start(start);
    }
    const eff = fn => { if (!lydPa || !init()) return; try { fn(ctx.currentTime); } catch (e) { /* ingen lyd */ } };
    const E = {
      buzz: nr => eff(t => { const f = [180, 220, 150, 260][nr % 4]; tone(f, t, 0.45, { type: "sawtooth", vol: 0.22 }); tone(f * 1.5, t, 0.45, { type: "square", vol: 0.08 }); }),
      riktig: () => eff(t => { [784, 988, 1175, 1568].forEach((f, i) => tone(f, t + i * 0.08, 0.5, { type: "triangle", vol: 0.18 })); tone(2093, t + 0.32, 0.8, { vol: 0.08 }); }),
      feil: () => eff(t => { tone(196, t, 0.32, { type: "square", vol: 0.12, til: 185 }); tone(147, t + 0.3, 0.6, { type: "square", vol: 0.12, til: 130 }); }),
      apne: () => eff(t => { tone(1318, t, 0.18, { type: "triangle", vol: 0.12 }); tone(1760, t + 0.09, 0.25, { type: "triangle", vol: 0.1 }); }),
      tikk: siste => eff(t => tone(siste ? 1400 : 1000, t, 0.06, { type: "square", vol: 0.05 })),
      tidUte: () => eff(t => { [523, 415, 330, 262].forEach((f, i) => tone(f, t + i * 0.16, 0.3, { type: "sawtooth", vol: 0.08 })); }),
      rute: () => eff(t => { tone(300, t, 0.35, { type: "sine", vol: 0.15, til: 1200 }); stoy(t, 0.3, 0.05, null, 3000); }),
      dobbel: () => eff(t => { [523, 659, 784, 1047, 784, 1047].forEach((f, i) => tone(f, t + i * 0.11, 0.35, { type: "square", vol: 0.07 })); }),
      fanfare: () => eff(t => { [[523, 0], [659, 0.15], [784, 0.3], [1047, 0.45], [784, 0.7], [1047, 0.85]].forEach(([f, d]) => { tone(f, t + d, d > 0.8 ? 1.2 : 0.3, { type: "triangle", vol: 0.16 }); tone(f / 2, t + d, d > 0.8 ? 1.2 : 0.3, { type: "square", vol: 0.04 }); }); }),
      bli: () => eff(t => { tone(660, t, 0.12, { type: "triangle", vol: 0.1 }); tone(990, t + 0.08, 0.2, { type: "triangle", vol: 0.1 }); })
    };
    // ---- Musikk: egenkomponert, generert i nettleseren ----
    // «show»: munter løkke (I–vi–IV–V) til lobby, brett og slutt. «tenk»: rolig puls mens spørsmålet står.
    const AKKORDER = [[261.6, 329.6, 392.0], [220.0, 261.6, 329.6], [174.6, 220.0, 261.6], [196.0, 246.9, 293.7]];
    function planlegg() {
      if (!ctx || !musikkPa) return;
      const s = 60 / 116 / 2; // åttendedeler
      while (nesteTid < ctx.currentTime + 0.3) {
        const akk = AKKORDER[Math.floor(takt / 16) % 4], steg = takt % 16, t = nesteTid;
        if (modus === "show") {
          if (steg % 4 === 0) tone(akk[0] / 2, t, s * 3.6, { type: "triangle", vol: 0.16, ut: musikkGain });
          if (steg % 4 === 2) tone(akk[0] / 2 * 1.5, t, s * 1.6, { type: "triangle", vol: 0.1, ut: musikkGain });
          const arp = [0, 1, 2, 1, 2, 0, 1, 2][steg % 8];
          tone(akk[arp] * 2, t, s * 0.9, { type: "square", vol: 0.025, ut: musikkGain });
          if (steg % 2 === 1) stoy(t, 0.04, 0.03, musikkGain, 7000);
          if (steg === 0 || steg === 8) stoy(t, 0.12, 0.05, musikkGain, 1500);
        } else if (modus === "tenk") {
          if (steg % 4 === 0) tone(akk[0] / 2, t, s * 2, { type: "sine", vol: 0.12, ut: musikkGain });
          if (steg % 8 === 6) tone(akk[2], t, s * 1.5, { type: "triangle", vol: 0.03, ut: musikkGain });
          if (steg % 2 === 0) stoy(t, 0.02, 0.015, musikkGain, 8000);
        }
        nesteTid += s; takt++;
      }
    }
    function musikk(m) {
      if (m === modus) return;
      modus = m;
      clearInterval(musikkTimer); musikkTimer = null;
      if (!m || !musikkPa || !init()) return;
      nesteTid = ctx.currentTime + 0.05; takt = 0;
      musikkTimer = setInterval(planlegg, 100); planlegg();
    }
    return Object.assign(E, {
      init, musikk,
      settLyd(v) { lydPa = v; },
      settMusikk(v) { musikkPa = v; const m = modus; modus = ""; if (v) musikk(m || "show"); else { clearInterval(musikkTimer); modus = m; } },
      get lydPa() { return lydPa; }, get musikkPa() { return musikkPa; },
      stopp() { clearInterval(musikkTimer); musikkTimer = null; modus = ""; }
    });
  })();

  // ==================== EGNE SPØRSMÅL ====================
  // Én linje per spørsmål: spørsmål ; riktig svar [; feil 1 ; feil 2 ; feil 3]
  // Skilletegn: tabulator (lim inn fra regneark), | eller ;
  // Linje som starter med # eller «Kategori:» gir ny kategori.
  function tolkEgne(tekst) {
    const kat = [], ut = { kategorier: kat, antall: 0, medValg: 0, feil: [] };
    let gjeldende = null;
    String(tekst || "").split(/\r?\n/).forEach((linje, nr) => {
      const l = linje.trim(); if (!l) return;
      const m = /^(?:#+|kategori\s*:)\s*(.+)$/i.exec(l);
      if (m) { gjeldende = { navn: m[1].trim().slice(0, 40), q: [] }; kat.push(gjeldende); return; }
      const deler = (l.includes("\t") ? l.split("\t") : l.includes("|") ? l.split("|") : l.split(";")).map(x => x.trim()).filter(Boolean);
      if (deler.length < 2) { ut.feil.push(nr + 1); return; }
      if (!gjeldende) { gjeldende = { navn: "Egne spørsmål", q: [] }; kat.push(gjeldende); }
      const q = { s: deler[0], fasit: deler[1], valg: deler.length > 2 ? deler.slice(1, 5) : null, riktig: 0, egen: true };
      gjeldende.q.push(q); ut.antall++; if (q.valg) ut.medValg++;
    });
    ut.kategorier = kat.filter(k => k.q.length);
    return ut;
  }

  // ==================== TILSTAND ====================
  let CFG = null;          // innstillinger
  let BRETT = [];          // [{ navn, en, ruter: [{ verdi, q, brukt, dobbel }] }]
  let SP = [];             // spillere: { id, navn, avatar, poeng, farge, tast, tilkoblet }
  let ROM = null, VERTPIN = "", VERTER = new Set();
  let A = null;            // aktivt spørsmål
  let VELGER = null;       // id til spilleren som valgte sist (vises på brettet)
  let klokke = null, LOBBY = false;

  const spiller = id => SP.find(p => p.id === id);
  const fmt = n => (n < 0 ? "−" : "") + Math.abs(n).toLocaleString("nb-NO");

  // ==================== OPPSETT ====================
  function oppsett() {
    Lyd.stopp(); document.body.classList.remove("qd-aktiv"); document.onkeydown = null; document.onkeyup = null;
    if (ROM) { ROM.lukk(); ROM = null; }
    document.title = "Quizduellen – " + (LV.config ? LV.config.navn : "Les verden");
    const p = new URLSearchParams(location.search);
    $("innhold").innerHTML = '<nav class="brodsmuler" aria-label="Brødsmuler"><a href="index.html">Forside</a> › <a href="laerer.html">For lærere</a> › Quizduellen</nav>' +
      '<header class="sidehode"><p class="overlinje">Gameshow for storskjerm</p><h1>🛎️ Quizduellen</h1><p class="ingress">Et gameshow i Jeopardy-stil. Spillerne velger hver sin avatar og står bak et podium. Når et spørsmål vises, gjelder det å trykke først på buzzeren. Du er programleder og dømmer om svaret er riktig. Har spørsmålet svaralternativer, dømmes det automatisk. Jo raskere spilleren buzzer, desto flere poeng.</p></header>' +
      '<form id="qd-oppsett" class="qd-oppsett">' +
      '<fieldset><legend>1. Spørsmål</legend>' +
      '<p class="qd-hjelp">Velg ett eller flere temaer, tekster eller land. Hvert valg blir en kategori på brettet. Velger du bare ett tema, deles det opp i spørsmålstyper. Hold <kbd>Ctrl</kbd> (eller <kbd>⌘</kbd>) nede for å velge flere.</p>' +
      '<label for="qd-kilder" class="qd-lbl">Fra Les verden</label><select id="qd-kilder" multiple size="9">' + K().kildeValg() + "</select>" +
      '<p class="qd-valgte" id="qd-valgte" aria-live="polite"></p>' +
      '<details class="qd-egne-boks"' + (p.get("egne") ? " open" : "") + '><summary>✏️ Egne spørsmål (lim inn)</summary>' +
      '<p class="qd-hjelp">Én linje per spørsmål: <code>Spørsmål ; riktig svar</code>. Legg til feile svar for å få svaralternativer: <code>Spørsmål ; riktig ; feil ; feil ; feil</code>. Du kan også lime inn rett fra et regneark (én kolonne per del) eller bruke <code>|</code>. En linje som starter med <code>#</code> gir en ny kategori.</p>' +
      '<textarea id="qd-egne" rows="8" spellcheck="false" placeholder="# Hovedsteder\nHva er hovedstaden i Australia? ; Canberra ; Sydney ; Melbourne ; Perth\nHva er hovedstaden i Canada? ; Ottawa\n# Grunnloven\nHvilket år ble Grunnloven skrevet? ; 1814"></textarea>' +
      '<p class="qd-tolket" id="qd-tolket" aria-live="polite"></p></details></fieldset>' +
      '<fieldset><legend>2. Spillere</legend><div class="qd-modusvalg">' +
      '<label class="qd-modus"><input type="radio" name="qd-modus" value="lokal" checked><span><strong>🖥️ På samme skjerm</strong><small>2–4 spillere ved tavla. Hver spiller har sin tast (Q, P, Z, M) – eller trykker på podiet sitt på en trykkskjerm.</small></span></label>' +
      '<label class="qd-modus"><input type="radio" name="qd-modus" value="rom"><span><strong>📱 Egen buzzer på mobil eller PC</strong><small>Spillerne blir med med romkode og velger avatar på sin egen enhet. To eller mange.</small></span></label></div>' +
      '<label class="qd-lbl" id="qd-antall-lbl">Antall spillere <select id="qd-antall"><option>2</option><option>3</option><option>4</option></select></label></fieldset>' +
      '<fieldset><legend>3. Regler</legend><div class="qd-regler">' +
      '<label>Tid per spørsmål<select id="qd-tid"><option value="5">5 sekunder</option><option value="10">10 sekunder</option><option value="15" selected>15 sekunder</option><option value="20">20 sekunder</option></select></label>' +
      '<label>Lesetid før buzzerne åpnes<select id="qd-lesetid"><option value="0">Ingen</option><option value="2">2 sekunder</option><option value="3" selected>3 sekunder</option><option value="5">5 sekunder</option></select></label>' +
      '<label>Ruter per kategori<select id="qd-rader"><option value="3">3 (100–300)</option><option value="4">4 (100–400)</option><option value="5" selected>5 (100–500)</option></select></label>' +
      '<label>Svar<select id="qd-alt"><option value="1">Svaralternativer (dømmes automatisk)</option><option value="0">Muntlig svar (du dømmer)</option></select></label>' +
      '<label class="qd-sjekk"><input type="checkbox" id="qd-minus"> Minuspoeng ved feil svar (halve verdien)</label>' +
      '<label class="qd-sjekk"><input type="checkbox" id="qd-dobbel" checked> 🎁 Én skjult «dobbel»-rute på brettet</label>' +
      "</div></fieldset>" +
      '<button class="knapp hoved qd-videre" type="submit">Gå videre til spillerne →</button><p class="status" id="qd-status" role="status"></p></form>' +
      '<div class="qd-tips"><h2>Slik fungerer det</h2><ol><li><strong>Velg en rute</strong> på brettet. Spørsmålet vises stort.</li><li>Etter lesetiden <strong>åpnes buzzerne</strong> (pling!). Den som buzzer først, får svare. Tiden stopper mens hen svarer.</li><li><strong>Riktig:</strong> spilleren får poeng – flere jo raskere hen buzzet. <strong>Feil:</strong> buzzerne åpnes igjen for de andre.</li><li>Når alle rutene er tatt, kåres vinneren på pallen.</li></ol>' +
      '<p><strong>Programlederens taster:</strong> <kbd>R</kbd> riktig · <kbd>F</kbd> feil · hold <kbd>H</kbd> for å se fasit · <kbd>Mellomrom</kbd> vis svaret / tilbake til brettet. Med romkode kan du styre fra <strong>din egen mobil</strong> – da ser bare du fasiten.</p>' +
      '<p class="qd-merk">Musikk og lydeffekter er laget i nettleseren og kan slås av i spillet. Ingenting lagres.</p></div>';

    const sel = $("qd-kilder");
    const fraUrl = (p.get("kilder") || p.get("kilde") || "").split(",").filter(Boolean);
    [...sel.options].forEach(o => { o.selected = fraUrl.includes(o.value); });
    const visValgte = () => { const v = [...sel.selectedOptions].map(o => o.textContent.replace(/^\d+\. – /, "")); $("qd-valgte").textContent = v.length ? "Valgt (" + v.length + "): " + v.join(" · ") : "Ingen valgt ennå."; };
    sel.addEventListener("change", visValgte); visValgte();
    const visTolk = () => { const t = tolkEgne($("qd-egne").value); $("qd-tolket").textContent = t.antall ? "✔ " + t.antall + " spørsmål i " + t.kategorier.length + " kategori" + (t.kategorier.length === 1 ? "" : "er") + (t.medValg ? ", " + t.medValg + " med svaralternativer" : "") + "." + (t.feil.length ? " Hoppet over linje " + t.feil.join(", ") + " (mangler svar)." : "") : t.feil.length ? "Fant ingen spørsmål med svar – husk skilletegn (;) mellom spørsmål og svar." : ""; };
    $("qd-egne").addEventListener("input", visTolk);
    const modus = () => document.querySelector('input[name="qd-modus"]:checked').value;
    document.querySelectorAll('input[name="qd-modus"]').forEach(r => r.addEventListener("change", () => { $("qd-antall-lbl").hidden = modus() !== "lokal"; }));
    if (p.get("modus") === "rom") { document.querySelector('input[value="rom"]').checked = true; $("qd-antall-lbl").hidden = true; }
    ["tid", "lesetid", "rader", "alt"].forEach(k => { if (p.get(k) && $("qd-" + k).querySelector('option[value="' + p.get(k) + '"]')) $("qd-" + k).value = p.get(k); });

    $("qd-oppsett").addEventListener("submit", async e => {
      e.preventDefault();
      Lyd.init();
      const kilder = [...sel.selectedOptions].map(o => o.value), egne = tolkEgne($("qd-egne").value);
      if (!kilder.length && !egne.antall) { $("qd-status").textContent = "Velg minst ett tema – eller lim inn egne spørsmål."; return; }
      CFG = { kilder, egne, modus: modus(), antall: +$("qd-antall").value, tid: +$("qd-tid").value, lesetid: +$("qd-lesetid").value, rader: +$("qd-rader").value, alt: $("qd-alt").value === "1", minus: $("qd-minus").checked, dobbel: $("qd-dobbel").checked };
      history.replaceState(null, "", "quizduell.html?kilder=" + encodeURIComponent(kilder.join(",")) + "&modus=" + CFG.modus + "&tid=" + CFG.tid + "&lesetid=" + CFG.lesetid + "&rader=" + CFG.rader + "&alt=" + (CFG.alt ? 1 : 0) + (p.get("romserver") ? "&romserver=" + encodeURIComponent(p.get("romserver")) : ""));
      $("qd-status").textContent = "Henter spørsmål …";
      try { BRETT = await byggBrett(CFG); }
      catch (er) { $("qd-status").textContent = "Klarte ikke å hente spørsmålene. Prøv igjen."; return; }
      if (!BRETT.length) { $("qd-status").textContent = "For lite innhold til et brett. Velg flere temaer eller legg til egne spørsmål."; return; }
      SP = []; VERTER = new Set(); VELGER = null;
      if (CFG.modus === "rom") romLobby(); else lokalLobby();
    });
  }

  // ==================== BRETTET ====================
  async function byggBrett(cfg) {
    const kat = [];
    const kort = t => t.length > 28 ? t.slice(0, 26).replace(/\s+\S*$/, "") + " …" : t;
    const data = [];
    for (const k of cfg.kilder) { try { data.push(await K().hentSporsmal(k)); } catch (e) { /* hopp over */ } }
    if (data.length === 1 && !cfg.egne.antall) {
      // Ett tema: del opp etter spørsmålstype
      const d = data[0], typer = {};
      d.q.forEach(q => { const t = q.type || "quiz"; (typer[t] = typer[t] || []).push(q); });
      Object.keys(typer).forEach(t => kat.push({ navn: TYPENAVN[d.en ? "en" : "nb"][t] || "Quiz", en: d.en, q: typer[t] }));
      if (kat.length === 1 && kat[0].q.length > cfg.rader * 2) {   // f.eks. en tekst: del i to
        const alle = bland(kat[0].q); kat.length = 0;
        kat.push({ navn: kort(d.tittel) + " 1", en: d.en, q: alle.slice(0, Math.ceil(alle.length / 2)) }, { navn: kort(d.tittel) + " 2", en: d.en, q: alle.slice(Math.ceil(alle.length / 2)) });
      }
    } else data.forEach(d => kat.push({ navn: kort(d.tittel), en: d.en, q: d.q }));
    cfg.egne.kategorier.forEach(k => {
      if (k.q.length > cfg.rader && cfg.egne.kategorier.length === 1 && kat.length < 2) {
        for (let i = 0; i < k.q.length && kat.length < 6; i += cfg.rader) kat.push({ navn: k.navn + (k.q.length > cfg.rader ? " " + (i / cfg.rader + 1) : ""), en: false, q: k.q.slice(i, i + cfg.rader), ordnet: true });
      } else kat.push({ navn: kort(k.navn), en: false, q: k.q, ordnet: true });
    });
    const brett = kat.slice(0, 6).map(k => {
      const valgt = (k.ordnet ? k.q : bland(k.q)).slice(0, cfg.rader);
      return { navn: k.navn, en: k.en, ruter: valgt.map((q, i) => ({ verdi: (i + 1) * 100, q, brukt: false, dobbel: false })) };
    }).filter(k => k.ruter.length);
    if (cfg.dobbel) { const alle = brett.flatMap(k => k.ruter).filter(r => r.verdi >= 200); if (alle.length) alle[Math.floor(Math.random() * alle.length)].dobbel = true; }
    return brett;
  }

  // ==================== SKJERM-RAMME ====================
  function ramme(innhold) {
    document.body.classList.add("qd-aktiv");
    $("innhold").innerHTML = '<div class="qd-skjerm" id="qd-skjerm"><div class="qd-topp"><span class="qd-logo">🛎️ QUIZDUELLEN</span><span class="qd-romkode" id="qd-romkode">' + (ROM ? "Rom <strong>" + ROM.kode + "</strong>" : "") + '</span>' +
      '<button class="qd-ikon" type="button" id="qd-lydknapp" title="Lydeffekter på/av" aria-pressed="' + Lyd.lydPa + '">' + (Lyd.lydPa ? "🔊" : "🔇") + '</button>' +
      '<button type="button" id="qd-musikknapp" title="Musikk på/av" aria-pressed="' + Lyd.musikkPa + '" class="qd-ikon' + (Lyd.musikkPa ? "" : " qd-av") + '">' + "🎵</button>" +
      (ROM ? '<button class="qd-ikon" type="button" id="qd-fjern" title="Styr fra mobilen (bare du ser fasiten)">📱</button>' : "") +
      '<button class="qd-ikon" type="button" id="qd-full" title="Fullskjerm">⛶</button><button class="qd-ikon" type="button" id="qd-lukk" title="Avslutt">✕</button></div>' +
      '<div class="qd-scene" id="qd-scene">' + innhold + '</div><div class="qd-podier" id="qd-podier"></div></div>';
    $("qd-lydknapp").addEventListener("click", e => { Lyd.settLyd(!Lyd.lydPa); e.currentTarget.textContent = Lyd.lydPa ? "🔊" : "🔇"; e.currentTarget.setAttribute("aria-pressed", Lyd.lydPa); });
    $("qd-musikknapp").addEventListener("click", e => { Lyd.settMusikk(!Lyd.musikkPa); e.currentTarget.classList.toggle("qd-av", !Lyd.musikkPa); e.currentTarget.setAttribute("aria-pressed", Lyd.musikkPa); });
    $("qd-full").addEventListener("click", () => { if (document.fullscreenElement) document.exitFullscreen(); else if (document.documentElement.requestFullscreen) document.documentElement.requestFullscreen(); });
    $("qd-lukk").addEventListener("click", () => { if (confirm("Avslutte Quizduellen?" + (ROM ? " Rommet stenges." : ""))) avslutt(); });
    if ($("qd-fjern")) $("qd-fjern").addEventListener("click", visFjernkontroll);
    podier();
  }

  function podier(opts) {
    const el = $("qd-podier"); if (!el) return;
    opts = opts || {};
    const liste = SP.filter(p => !VERTER.has(p.id));
    const mange = liste.length > 6;
    el.classList.toggle("qd-mange", mange);
    el.innerHTML = liste.map(p => {
      const kl = ["qd-podium"];
      if (A && A.buzzer === p.id) kl.push("qd-buzzet");
      if (A && A.sperret.has(p.id)) kl.push("qd-sperret");
      if (p.tilkoblet === false) kl.push("qd-borte");
      if (opts.blink === p.id) kl.push(opts.riktig ? "qd-blink-riktig" : "qd-blink-feil");
      return '<div class="' + kl.join(" ") + '" data-id="' + p.id + '" style="--farge:' + p.farge + '"' + (p.tast ? ' role="button" tabindex="0" aria-label="Buzzer for ' + esc(p.navn) + '"' : "") + '>' +
        '<div class="qd-avatar" aria-hidden="true">' + p.avatar + "</div>" +
        '<div class="qd-stand"><div class="qd-score" id="qd-score-' + p.id + '">' + fmt(p.poeng) + '</div><div class="qd-navn">' + esc(p.navn) + "</div>" +
        (p.tast ? '<div class="qd-tast">Trykk <kbd>' + p.tast + "</kbd></div>" : "") + "</div></div>";
    }).join("") || '<p class="qd-ingen">Ingen spillere ennå</p>';
    el.querySelectorAll(".qd-podium[role=button]").forEach(d => d.addEventListener("pointerdown", e => { e.preventDefault(); buzz(d.dataset.id); }));
  }
  function animerPoeng(p, fra) {
    const el = $("qd-score-" + p.id); if (!el) return;
    const til = p.poeng, t0 = performance.now(), varighet = 700;
    const steg = na => { const t = Math.min(1, (na - t0) / varighet); el.textContent = fmt(Math.round(fra + (til - fra) * (1 - Math.pow(1 - t, 3)))); if (t < 1) requestAnimationFrame(steg); };
    requestAnimationFrame(steg);
  }

  // ==================== LOBBY: SAMME SKJERM ====================
  function lokalLobby() {
    const brukt = bland(AVATARER);
    SP = Array.from({ length: CFG.antall }, (_, i) => ({ id: "l" + i, navn: "Spiller " + (i + 1), avatar: brukt[i], poeng: 0, farge: FARGER[i], tast: TASTER[i] }));
    ramme('<div class="qd-lobby"><h1 class="qd-overskrift">Velg navn og avatar</h1><div class="qd-lokal-spillere" id="qd-lokal"></div>' +
      '<p class="qd-lobby-merk">Hver spiller buzzer med sin tast – eller ved å trykke på podiet sitt hvis tavla er en trykkskjerm. Test buzzerne nå!</p>' +
      '<p class="qd-knapper"><button class="knapp hoved qd-stor" type="button" id="qd-start">▶ Start spillet</button></p></div>');
    const tegn = () => {
      $("qd-lokal").innerHTML = SP.map((p, i) => '<div class="qd-lokal-kort" style="--farge:' + p.farge + '"><label>Spiller ' + (i + 1) + ' (tast <kbd>' + p.tast + '</kbd>)<input type="text" maxlength="14" data-i="' + i + '" value="' + esc(p.navn) + '"></label>' +
        '<div class="qd-avatarvalg" role="radiogroup" aria-label="Avatar for spiller ' + (i + 1) + '">' + AVATARER.map(a => '<button type="button" role="radio" aria-checked="' + (a === p.avatar) + '" class="' + (a === p.avatar ? "valgt" : "") + '" data-i="' + i + '" data-a="' + a + '">' + a + "</button>").join("") + "</div></div>").join("");
      $("qd-lokal").querySelectorAll("input").forEach(inp => inp.addEventListener("input", () => { SP[+inp.dataset.i].navn = LV.rom ? LV.rom.rensNavn(inp.value) || "Spiller " + (+inp.dataset.i + 1) : inp.value.trim().slice(0, 14); podier(); }));
      $("qd-lokal").querySelectorAll(".qd-avatarvalg button").forEach(b => b.addEventListener("click", () => { SP[+b.dataset.i].avatar = b.dataset.a; Lyd.bli(); tegn(); podier(); }));
    };
    tegn();
    $("qd-start").addEventListener("click", () => { LOBBY = false; Lyd.fanfare(); visBrett(); });
    LOBBY = true;
    Lyd.musikk("show");
    tastatur();
  }

  // ==================== LOBBY: ROMKODE ====================
  async function romLobby() {
    ramme('<div class="qd-lobby"><p class="qd-lobby-status" id="qd-lstatus" role="status">Åpner rommet …</p></div>');
    try {
      await LV.lastSkript("assets/rom.js");
      VERTPIN = String(1000 + Math.floor(Math.random() * 9000));
      ROM = await LV.rom.vert({ spill: "quizduell", onBli, onForlat, onMelding });
    } catch (e) {
      $("qd-lstatus").innerHTML = "✘ Klarte ikke å åpne rommet. " + esc(LV.rom ? LV.rom.feilTekst(e) : String(e)) + '<br><button type="button" class="knapp" id="qd-tilbake">← Tilbake</button>';
      $("qd-tilbake").addEventListener("click", oppsett); return;
    }
    const qr = await LV.rom.qr(ROM.lenke).catch(() => "");
    ramme('<div class="qd-lobby"><div class="qd-lobby-rad"><div><p>Gå til <strong>' + esc(ROM.lenke.replace(/^https?:\/\//, "").replace(/\?.*$/, "")) + '</strong> eller skann QR-koden, og skriv koden:</p><p class="qd-stor-kode">' + ROM.kode + '</p><p class="qd-lobby-merk">Velg avatar på din egen skjerm. Bruk kallenavn – ikke fullt navn.</p></div><div class="qd-qr" aria-hidden="true">' + qr + "</div></div>" +
      '<h2 class="qd-lobby-antall" id="qd-lantall"></h2><p class="qd-knapper"><button class="knapp hoved qd-stor" type="button" id="qd-start">▶ Start spillet</button></p></div>');
    $("qd-start").addEventListener("click", () => { if (!SP.filter(p => !VERTER.has(p.id)).length) { alert("Ingen spillere har valgt avatar ennå."); return; } Lyd.fanfare(); visBrett(); });
    oppdaterLobby();
    Lyd.musikk("show");
    tastatur();
  }
  function oppdaterLobby() {
    const n = SP.filter(p => !VERTER.has(p.id) && p.tilkoblet !== false).length;
    const el = $("qd-lantall"); if (el) el.textContent = n ? n + (n === 1 ? " spiller er klar" : " spillere er klare") : "Venter på spillere …";
    podier();
  }
  function onBli(s) {
    if (VERTER.has(s.id) || s.navn === VERTPIN) { VERTER.add(s.id); til(s.id, { t: "vert-ok" }); sendVert(); return; }
    const p = spiller(s.id);
    if (p) { p.tilkoblet = true; p.navn = s.navn; til(s.id, { t: "valgt", avatar: p.avatar, poeng: p.poeng }); sendStatus(s.id); podier(); oppdaterLobby(); return; }
    til(s.id, { t: "velg-avatar", avatarer: AVATARER, tittel: "Quizduellen" });
  }
  function onForlat(s) { const p = spiller(s.id); if (p) p.tilkoblet = false; podier(); oppdaterLobby(); }
  function onMelding(s, m) {
    if (m.t === "vert") { if (String(m.pin) === VERTPIN) { VERTER.add(s.id); SP = SP.filter(p => p.id !== s.id); podier(); oppdaterLobby(); til(s.id, { t: "vert-ok" }); sendVert(); } else til(s.id, { t: "vert-feil" }); return; }
    if (VERTER.has(s.id)) { fjernkommando(m); return; }
    if (m.t === "avatar") {
      const a = AVATARER.includes(m.a) ? m.a : AVATARER[0];
      let p = spiller(s.id);
      if (!p) { p = { id: s.id, navn: s.navn, avatar: a, poeng: 0, farge: FARGER[SP.length % FARGER.length], tilkoblet: true }; SP.push(p); Lyd.bli(); }
      else p.avatar = a;
      til(s.id, { t: "valgt", avatar: p.avatar, poeng: p.poeng });
      sendStatus(s.id); podier(); oppdaterLobby(); sendVert(); return;
    }
    if (m.t === "buzz") { buzz(s.id); return; }
    if (m.t === "svar") { if (A && A.buzzer === s.id) svarAlternativ(+m.pos); }
  }
  const til = (id, d) => { if (ROM) ROM.send(id, d); };
  const tilSpillere = fn => { if (ROM) SP.forEach(p => { if (VERTER.has(p.id)) return; const d = fn(p); if (d) ROM.send(p.id, d); }); };
  function plassering() {
    const l = SP.filter(p => !VERTER.has(p.id)).slice().sort((a, b) => b.poeng - a.poeng);
    const plass = new Map(); l.forEach((p, i) => plass.set(p.id, i > 0 && p.poeng === l[i - 1].poeng ? plass.get(l[i - 1].id) : i + 1));
    return { l, plass };
  }
  // Send riktig visning til én spiller som kobler til midt i spillet
  function sendStatus(id) {
    const p = spiller(id); if (!p) return;
    if (!A) { til(id, { t: "brett", poeng: p.poeng }); return; }
    til(id, { t: "sporsmal", kat: A.kat.navn, verdi: A.verdi, s: ren(A.q.s), en: A.kat.en, dobbel: A.rute.dobbel });
    if (A.fase === "apen" && !A.sperret.has(id)) til(id, { t: "apen" });
    if (A.sperret.has(id)) til(id, { t: "sperret" });
  }

  // ==================== FJERNKONTROLL (vertens mobil) ====================
  async function visFjernkontroll() {
    const lenke = ROM.lenke + "&vert=" + VERTPIN;
    const qr = await LV.rom.qr(lenke).catch(() => "");
    const d = document.createElement("div"); d.className = "qd-modal"; d.setAttribute("role", "dialog"); d.setAttribute("aria-label", "Styr fra mobilen");
    d.innerHTML = '<div class="qd-modal-boks"><h2>📱 Styr fra mobilen</h2><p>Skann koden med <strong>din</strong> mobil. Da får du fasit og knappene <em>Riktig</em> og <em>Feil</em> på mobilen – det er bare du som ser dem. Lukk dette vinduet før elevene ser koden.</p><div class="qd-qr">' + qr + '</div><p class="qd-lobby-merk">Eller gå til rom.html, skriv romkoden ' + ROM.kode + ' og vertskoden <strong>' + VERTPIN + '</strong> i stedet for kallenavn.</p><button type="button" class="knapp hoved" id="qd-modal-lukk">Lukk</button></div>';
    document.body.appendChild(d);
    const lukk = () => d.remove();
    d.querySelector("#qd-modal-lukk").addEventListener("click", lukk);
    d.addEventListener("click", e => { if (e.target === d) lukk(); });
  }
  function sendVert() {
    if (!ROM || !VERTER.size) return;
    const { l } = plassering();
    const tilstand = {
      t: "vert-tilstand",
      fase: A ? A.fase : "brett",
      brett: BRETT.map(k => ({ navn: k.navn, ruter: k.ruter.map(r => ({ verdi: r.verdi, brukt: r.brukt })) })),
      poeng: l.map(p => ({ navn: p.navn, avatar: p.avatar, poeng: p.poeng })),
      velger: VELGER && spiller(VELGER) ? spiller(VELGER).navn : ""
    };
    if (A) Object.assign(tilstand, { kat: A.kat.navn, verdi: A.verdi, s: ren(A.q.s), fasit: fasitTekst(A.q), valg: A.valg ? A.valg.map(v => v.tekst) : null, buzzer: A.buzzer && spiller(A.buzzer) ? spiller(A.buzzer).navn : "", auto: !!A.valg });
    VERTER.forEach(id => til(id, tilstand));
  }
  function fjernkommando(m) {
    if (m.t === "v-dom") dom(!!m.riktig);
    else if (m.t === "v-vis") { if (A && A.fase !== "ferdig") visFasit(false); }
    else if (m.t === "v-brett") { if (A && A.fase === "ferdig") tilBrett(); }
    else if (m.t === "v-rute") { if (!A) velgRute(+m.k, +m.r); }
    else if (m.t === "v-avslutt") { if (!A) slutt(); }
  }

  // ==================== BRETTVISNING ====================
  function visBrett() {
    LOBBY = false; A = null; stoppKlokke();
    const igjen = BRETT.some(k => k.ruter.some(r => !r.brukt));
    if (!igjen) { slutt(); return; }
    const kol = BRETT.length;
    $("qd-scene").innerHTML = '<div class="qd-brett" style="--kol:' + kol + '">' +
      BRETT.map(k => '<div class="qd-kat"' + (k.en ? ' lang="en"' : "") + ">" + esc(k.navn) + "</div>").join("") +
      Array.from({ length: Math.max(...BRETT.map(k => k.ruter.length)) }, (_, r) => BRETT.map((k, ki) => {
        const rute = k.ruter[r];
        if (!rute) return '<div class="qd-rute qd-tom"></div>';
        return '<button type="button" class="qd-rute' + (rute.brukt ? " qd-brukt" : "") + '" data-k="' + ki + '" data-r="' + r + '"' + (rute.brukt ? " disabled" : "") + ' aria-label="' + esc(k.navn) + ", " + rute.verdi + ' poeng">' + (rute.brukt ? "" : rute.verdi) + "</button>";
      }).join("")).join("") + "</div>" +
      '<p class="qd-brett-hint">' + (VELGER && spiller(VELGER) ? spiller(VELGER).avatar + " <strong>" + esc(spiller(VELGER).navn) + "</strong> velger neste rute" : "Velg en kategori og en verdi") + ' · <button type="button" class="qd-lenkeknapp" id="qd-ferdig">Avslutt og kår vinneren</button></p>';
    $("qd-scene").querySelectorAll(".qd-rute[data-k]").forEach(b => b.addEventListener("click", () => velgRute(+b.dataset.k, +b.dataset.r)));
    $("qd-ferdig").addEventListener("click", () => { if (confirm("Avslutte runden nå og kåre vinneren?")) slutt(); });
    podier();
    Lyd.musikk("show");
    tilSpillere(p => ({ t: "brett", poeng: p.poeng, velger: VELGER === p.id }));
    sendVert();
  }

  // ==================== SPØRSMÅL ====================
  function fasitTekst(q) { return ren(q.fasit || (q.valg ? q.valg[q.riktig || 0] : "")); }
  function velgRute(ki, ri) {
    const kat = BRETT[ki], rute = kat && kat.ruter[ri];
    if (!rute || rute.brukt || A) return;
    const q = rute.q;
    let valg = null;
    if (CFG.alt && q.valg && q.valg.length >= 2) {
      const idx = bland(q.valg.map((v, i) => i)).slice(0, 4);
      if (!idx.includes(q.riktig || 0)) idx[0] = q.riktig || 0;
      valg = bland(idx).map(j => ({ tekst: ren(q.valg[j]), rett: j === (q.riktig || 0), ute: false }));
    }
    A = { kat, rute, q, valg, verdi: rute.verdi * (rute.dobbel ? 2 : 1), fase: "lese", igjen: CFG.tid * 1000, sperret: new Set(), buzzer: null, buzzIgjen: 0 };
    Lyd.musikk("");
    if (rute.dobbel) Lyd.dobbel(); else Lyd.rute();
    const fra = document.querySelector('.qd-rute[data-k="' + ki + '"][data-r="' + ri + '"]');
    const vis = () => {
      $("qd-scene").innerHTML = '<div class="qd-kort"' + (kat.en ? ' lang="en"' : "") + '><div class="qd-kort-topp"><span>' + esc(kat.navn) + '</span><span class="qd-verdi">' + (rute.dobbel ? "🎁 DOBBEL! " : "") + A.verdi + ' poeng</span></div>' +
        '<h1 class="qd-sporsmal">' + esc(ren(q.s)) + "</h1>" +
        (valg ? '<ol class="qd-valg">' + valg.map((v, i) => '<li class="qd-alt qd-alt-' + i + '" data-i="' + i + '"><span class="qd-form" aria-hidden="true">' + FORMER[i] + '</span><span class="qd-nr">' + (i + 1) + "</span><span>" + esc(v.tekst) + "</span></li>").join("") + "</ol>" : "") +
        '<div class="qd-tidlinje"><div id="qd-tidbar"></div></div><div class="qd-statuslinje"><span class="qd-klokke" id="qd-klokke">' + CFG.tid + '</span><span class="qd-melding" id="qd-melding" aria-live="assertive"></span></div>' +
        '<p class="qd-fasit" id="qd-fasit" hidden></p></div>' +
        '<div class="qd-vertspanel" lang="nb"><span class="qd-vp-tittel">Programleder</span>' +
        '<button type="button" class="qd-vp qd-vp-riktig" id="qd-riktig" disabled>✔ Riktig <kbd>R</kbd></button><button type="button" class="qd-vp qd-vp-feil" id="qd-feil" disabled>✘ Feil <kbd>F</kbd></button>' +
        '<button type="button" class="qd-vp" id="qd-kikk" title="Hold inne for å se fasiten">👁 Fasit <kbd>H</kbd></button><span class="qd-kikk-tekst" id="qd-kikk-tekst" hidden>' + esc(fasitTekst(q)) + "</span>" +
        '<button type="button" class="qd-vp" id="qd-vis">Vis svaret <kbd>␣</kbd></button><button type="button" class="qd-vp" id="qd-tilbrett" hidden>Til brettet <kbd>␣</kbd></button></div>';
      $("qd-riktig").addEventListener("click", () => dom(true));
      $("qd-feil").addEventListener("click", () => dom(false));
      $("qd-vis").addEventListener("click", () => visFasit(false));
      $("qd-tilbrett").addEventListener("click", tilBrett);
      const kikk = $("qd-kikk"), kt = $("qd-kikk-tekst");
      ["pointerdown"].forEach(ev => kikk.addEventListener(ev, () => { kt.hidden = false; }));
      ["pointerup", "pointerleave", "blur"].forEach(ev => kikk.addEventListener(ev, () => { kt.hidden = true; }));
      if (valg) $("qd-scene").querySelectorAll(".qd-alt").forEach(li => li.addEventListener("click", () => { if (A && A.buzzer && A.buzzer.startsWith("l")) svarAlternativ(+li.dataset.i); }));
      podier();
      tilSpillere(() => ({ t: "sporsmal", kat: kat.navn, verdi: A.verdi, s: ren(q.s), en: kat.en, dobbel: rute.dobbel }));
      sendVert();
      melding(CFG.lesetid ? "Les spørsmålet …" : "");
      tegnKlokke();
      if (CFG.lesetid) A.lesetimer = setTimeout(apne, CFG.lesetid * 1000); else apne();
    };
    if (fra && !matchMedia("(prefers-reduced-motion: reduce)").matches) { fra.classList.add("qd-zoom"); setTimeout(vis, rute.dobbel ? 900 : 450); } else vis();
  }
  function melding(t, kl) { const el = $("qd-melding"); if (el) { el.textContent = t; el.className = "qd-melding" + (kl ? " " + kl : ""); } }
  function apne() {
    if (!A || A.fase === "ferdig") return;
    A.fase = "apen"; A.buzzer = null;
    melding("🛎️ Buzzerne er åpne!", "qd-apen");
    $("qd-skjerm").classList.add("qd-apen-modus");
    Lyd.apne(); Lyd.musikk("tenk");
    $("qd-riktig").disabled = true; $("qd-feil").disabled = true;
    tilSpillere(p => A.sperret.has(p.id) ? { t: "sperret" } : { t: "apen" });
    startKlokke();
    podier(); sendVert();
  }
  function startKlokke() {
    stoppKlokke();
    let forrige = performance.now(), sistSek = Math.ceil(A.igjen / 1000);
    klokke = setInterval(() => {
      if (!A || A.fase !== "apen") return;
      const na = performance.now(); A.igjen -= na - forrige; forrige = na;
      const sek = Math.ceil(A.igjen / 1000);
      if (sek !== sistSek) { sistSek = sek; if (sek <= 5 && sek > 0) Lyd.tikk(sek <= 2); }
      tegnKlokke();
      if (A.igjen <= 0) { A.igjen = 0; tegnKlokke(); tidUte(); }
    }, 100);
  }
  function stoppKlokke() { clearInterval(klokke); klokke = null; }
  function tegnKlokke() {
    if (!A) return;
    const k = $("qd-klokke"), b = $("qd-tidbar");
    if (k) { k.textContent = Math.max(0, Math.ceil(A.igjen / 1000)); k.classList.toggle("qd-lite", A.igjen <= 5000); }
    if (b) b.style.width = Math.max(0, A.igjen / (CFG.tid * 1000) * 100) + "%";
  }

  function buzz(id) {
    if (!A && LOBBY) { const p = spiller(id); if (!p) return; Lyd.buzz(SP.indexOf(p)); const d = document.querySelector('.qd-podium[data-id="' + id + '"]'); if (d) { d.classList.remove("qd-test"); void d.offsetWidth; d.classList.add("qd-test"); } return; }
    if (!A || A.fase !== "apen" || A.sperret.has(id) || VERTER.has(id)) return;
    const p = spiller(id); if (!p) return;
    A.fase = "buzzet"; A.buzzer = id; A.buzzIgjen = A.igjen;
    stoppKlokke();
    $("qd-skjerm").classList.remove("qd-apen-modus");
    Lyd.buzz(SP.indexOf(p)); Lyd.musikk("");
    const fart = 0.5 + 0.5 * Math.max(0, A.igjen) / (CFG.tid * 1000);
    A.gevinst = Math.max(10, Math.round(A.verdi * fart / 10) * 10);
    if (A.valg) {
      melding(p.avatar + " " + p.navn + " var først – velg et svar" + (p.tast ? " (tast 1–" + A.valg.length + ")" : " på skjermen din") + "!", "qd-buzz-melding");
      $("qd-scene").querySelectorAll(".qd-alt").forEach(li => li.classList.toggle("qd-velgbar", !!p.tast && !A.valg[+li.dataset.i].ute));
    } else {
      melding(p.avatar + " " + p.navn + " var først! Svar høyt – verdt " + A.gevinst + " poeng.", "qd-buzz-melding");
      $("qd-riktig").disabled = false; $("qd-feil").disabled = false;
    }
    tilSpillere(x => x.id === id ? { t: "buzzet", deg: true, gevinst: A.gevinst, valg: A.valg ? A.valg.map(v => v.ute ? null : v.tekst) : null } : { t: "buzzet", deg: false, navn: p.navn, avatar: p.avatar });
    podier(); sendVert();
  }
  function svarAlternativ(i) {
    if (!A || A.fase !== "buzzet" || !A.valg || !A.valg[i] || A.valg[i].ute) return;
    const rett = A.valg[i].rett;
    if (!rett) { A.valg[i].ute = true; const li = $("qd-scene").querySelector('.qd-alt[data-i="' + i + '"]'); if (li) li.classList.add("qd-ute"); }
    dom(rett, i);
  }
  function dom(riktig) {
    if (!A || A.fase !== "buzzet") return;
    const p = spiller(A.buzzer); if (!p) return;
    const fra = p.poeng;
    $("qd-riktig").disabled = true; $("qd-feil").disabled = true;
    $("qd-scene").querySelectorAll(".qd-alt").forEach(li => li.classList.remove("qd-velgbar"));
    if (riktig) {
      p.poeng += A.gevinst; VELGER = p.id;
      Lyd.riktig();
      melding("✔ Riktig! " + p.navn + " får " + A.gevinst + " poeng.", "qd-riktig-melding");
      podier({ blink: p.id, riktig: true }); animerPoeng(p, fra);
      til(p.id, { t: "resultat", riktig: true, poeng: A.gevinst, total: p.poeng });
      tilSpillere(x => x.id === p.id ? null : { t: "resultat", annen: true, navn: p.navn, riktig: true, fasit: fasitTekst(A.q), total: x.poeng });
      visFasit(true);
      return;
    }
    const minus = CFG.minus ? Math.round(A.verdi / 2 / 10) * 10 : 0;
    p.poeng -= minus;
    A.sperret.add(p.id); A.buzzer = null;
    Lyd.feil();
    melding("✘ Feil" + (minus ? " (−" + minus + ")" : "") + "! Buzzerne åpnes igjen …", "qd-feil-melding");
    podier({ blink: p.id, riktig: false }); if (minus) animerPoeng(p, fra);
    til(p.id, { t: "resultat", riktig: false, poeng: -minus, total: p.poeng, sperret: true });
    const igjen = SP.filter(x => !VERTER.has(x.id) && x.tilkoblet !== false && !A.sperret.has(x.id));
    const alternativerIgjen = !A.valg || A.valg.filter(v => !v.ute).length > 1;
    if (!igjen.length || !alternativerIgjen || A.igjen <= 0) { setTimeout(() => visFasit(false), 900); return; }
    A.fase = "pause";
    sendVert();
    setTimeout(() => { if (A && A.fase === "pause") apne(); }, 1100);
  }
  function tidUte() {
    if (!A || A.fase !== "apen") return;
    stoppKlokke(); Lyd.tidUte();
    melding("⏰ Tiden er ute!", "qd-feil-melding");
    visFasit(false, true);
  }
  function visFasit(etterRiktig, tidenUte) {
    if (!A) return;
    clearTimeout(A.lesetimer);
    if (!etterRiktig && A.fase !== "ferdig" && !tidenUte) { Lyd.musikk(""); if (A.fase !== "buzzet" || !A.buzzer) melding("Ingen fikk poeng denne gangen."); }
    A.fase = "ferdig"; stoppKlokke();
    $("qd-skjerm").classList.remove("qd-apen-modus");
    const f = $("qd-fasit"); if (f) { f.hidden = false; f.innerHTML = "Svar: <strong>" + esc(fasitTekst(A.q)) + "</strong>" + (A.q.forklaring ? "<br><small>" + esc(ren(A.q.forklaring)) + "</small>" : ""); }
    if (A.valg) $("qd-scene").querySelectorAll(".qd-alt").forEach(li => li.classList.add(A.valg[+li.dataset.i].rett ? "qd-rett" : "qd-ute"));
    $("qd-riktig").disabled = true; $("qd-feil").disabled = true;
    $("qd-vis").hidden = true; $("qd-tilbrett").hidden = false; $("qd-tilbrett").focus();
    if (!etterRiktig) tilSpillere(x => ({ t: "resultat", annen: true, riktig: false, ingen: true, fasit: fasitTekst(A.q), total: x.poeng }));
    podier(); sendVert();
  }
  function tilBrett() {
    if (!A) return;
    A.rute.brukt = true; clearTimeout(A.lesetimer);
    A = null; visBrett();
  }

  // ==================== SLUTT ====================
  function slutt() {
    A = null; stoppKlokke();
    const { l, plass } = plassering();
    const pall = [l[1], l[0], l[2]];
    $("qd-scene").innerHTML = '<div class="qd-slutt"><h1 class="qd-overskrift">🏆 Vinneren er …</h1><div class="qd-pall">' +
      pall.map((p, i) => p ? '<div class="qd-pall-plass qd-pall-' + ["2", "1", "3"][i] + '" style="--farge:' + p.farge + '"><div class="qd-pall-avatar">' + p.avatar + '</div><div class="qd-pall-navn">' + esc(p.navn) + '</div><div class="qd-pall-poeng">' + fmt(p.poeng) + '</div><div class="qd-pall-blokk">' + ["🥈", "🥇", "🥉"][i] + "</div></div>" : "<div></div>").join("") + "</div>" +
      (l.length > 3 ? '<ol class="qd-resten" start="4">' + l.slice(3).map(p => "<li>" + p.avatar + " " + esc(p.navn) + " – " + fmt(p.poeng) + "</li>").join("") + "</ol>" : "") +
      '<p class="qd-knapper"><button type="button" class="knapp hoved" id="qd-igjen">↺ Nytt brett, samme spillere</button> <button type="button" class="knapp" id="qd-nytt">Nye innstillinger</button></p></div>';
    $("qd-podier").innerHTML = "";
    Lyd.musikk(""); Lyd.fanfare(); setTimeout(() => Lyd.musikk("show"), 2200);
    konfetti();
    tilSpillere(p => ({ t: "slutt", plass: plass.get(p.id), av: l.length, total: p.poeng }));
    sendVert();
    $("qd-igjen").addEventListener("click", async () => { BRETT = await byggBrett(CFG); SP.forEach(p => { p.poeng = 0; }); VELGER = null; visBrett(); });
    $("qd-nytt").addEventListener("click", avslutt);
  }
  function konfetti() {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const boks = document.createElement("div"); boks.className = "qd-konfetti"; boks.setAttribute("aria-hidden", "true");
    for (let i = 0; i < 80; i++) { const s = document.createElement("i"); s.style.left = Math.random() * 100 + "%"; s.style.background = FARGER[i % FARGER.length]; s.style.animationDelay = Math.random() * 1.5 + "s"; s.style.animationDuration = 2.5 + Math.random() * 2 + "s"; boks.appendChild(s); }
    document.body.appendChild(boks); setTimeout(() => boks.remove(), 6000);
  }

  // ==================== TASTATUR ====================
  function tastatur() {
    document.onkeydown = e => {
      if (e.target.matches("input, select, textarea") || e.repeat) return;
      const k = e.key.toUpperCase();
      const lokal = SP.find(p => p.tast === k);
      if (lokal) { e.preventDefault(); buzz(lokal.id); return; }
      if (!A) return;
      if (k === "R") dom(true);
      else if (k === "F") dom(false);
      else if (k === "H") { const kt = $("qd-kikk-tekst"); if (kt) kt.hidden = false; }
      else if (/^[1-4]$/.test(k) && A.valg && A.buzzer && spiller(A.buzzer) && spiller(A.buzzer).tast) svarAlternativ(+k - 1);
      else if (e.key === " ") { e.preventDefault(); if (A.fase === "ferdig") tilBrett(); else if (A.fase !== "buzzet") visFasit(false); }
    };
    document.onkeyup = e => { if (e.key.toUpperCase() === "H") { const kt = $("qd-kikk-tekst"); if (kt) kt.hidden = true; } };
  }

  function avslutt() {
    stoppKlokke(); if (A) clearTimeout(A.lesetimer); A = null;
    if (document.fullscreenElement) document.exitFullscreen();
    oppsett();
  }

  document.addEventListener("DOMContentLoaded", () => { if (!LV.kqKilder) { $("innhold").textContent = "Klarte ikke å laste spørsmålsbanken."; return; } oppsett(); });
})();
