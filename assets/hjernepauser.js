/* =========================================================
   Les verden – Hjernepauser (hjernepauser.html)
   Korte pauser på 1–4 minutter: bevegelse, pust og ro, hjernetrim,
   samarbeid, faglig repetisjon og pauser på engelsk.
   - filtrer på type, tid, plass og lydnivå
   - trekk en tilfeldig pause
   - vis på tavla med store bokstaver og nedtelling
   - faglige pauser henter påstander, begreper, hendelser og personer
     fra et valgt tema
   hjernepauser.html?id=<pause>&tema=<id>
   Ingenting lagres.
   ========================================================= */
(function () {
  const LV = window.LV;
  const $ = id => document.getElementById(id);
  const esc = s => LV.esc(String(s == null ? "" : s));
  const ren = s => String(typeof s === "string" ? s : (s && s.tekst) || "").replace(/\*\*/g, "").replace(/\[\[([^\]|]+)(?:\|[^\]]+)?\]\]/g, "$1").replace(/\s+/g, " ").trim();
  const bland = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const forsteSetning = s => { s = ren(s); const m = s.match(/^.{20,220}?[.!?](\s|$)/); return m ? m[0].trim() : s; };
  const LYD = { stille: "Stille", litt: "Litt lyd", mye: "Mye lyd" };
  const P = () => LV.hjernepauser || [];
  const KAT = () => LV.hjernepauseKat || {};
  const F = { kat: new Set(), tid: "", pult: false, stille: false };
  let tema = null, aktiv = null, sist = null;

  function side() {
    document.title = "Hjernepauser – " + (LV.config ? LV.config.navn : "Les verden");
    const temaer = (LV.temaer || []).slice().sort((a, b) => a.fag.localeCompare(b.fag) || a.trinn - b.trinn || a.tittel.localeCompare(b.tittel, "nb"));
    $("innhold").innerHTML = '<nav class="brodsmuler" aria-label="Brødsmuler"><a href="index.html">Forside</a> › <a href="laerer.html">For lærere</a> › Hjernepauser</nav>' +
      '<header class="sidehode"><p class="overlinje">For lærere · i klasserommet</p><h1>⚡ Hjernepauser</h1><p class="ingress">Korte pauser på ett til fire minutter som gir ny energi – eller ro – midt i en økt. Velg selv, eller trekk en tilfeldig. Vis pausen på tavla med nedtelling. De faglige pausene henter påstander, begreper, hendelser og personer fra temaet dere jobber med.</p></header>' +
      '<div class="hp-verktoy"><button type="button" class="knapp hoved hp-trekk" id="hp-trekk">🎲 Trekk en hjernepause</button>' +
      '<label class="cs-felt hp-tema" for="hp-tema">Tema til de faglige pausene<select id="hp-tema"><option value="">– Ingen tema –</option>' + ["samfunnsfag", "engelsk"].map(f => '<optgroup label="' + (f === "engelsk" ? "Engelsk" : "Samfunnsfag") + '">' + temaer.filter(t => t.fag === f).map(t => '<option value="' + esc(t.id) + '">' + t.trinn + ". trinn – " + esc(t.tittel) + "</option>").join("") + "</optgroup>").join("") + "</select></label></div>" +
      '<fieldset class="hp-filter"><legend>Filtrer</legend><div class="hp-kat" role="group" aria-label="Type pause">' + Object.entries(KAT()).map(([k, [ik, n]]) => '<button type="button" class="hp-katknapp" data-kat="' + k + '" aria-pressed="false"' + (k === "engelsk" ? ' lang="en"' : "") + '><span aria-hidden="true">' + ik + "</span> " + n + "</button>").join("") + "</div>" +
      '<div class="hp-valgrad"><label class="cs-felt" for="hp-tid">Tid<select id="hp-tid"><option value="">Alle</option><option value="1">1 minutt</option><option value="2">Inntil 2 minutter</option><option value="3">Inntil 3 minutter</option></select></label>' +
      '<label class="cs-avkryss"><input type="checkbox" id="hp-pult"> Kan gjøres ved pulten</label><label class="cs-avkryss"><input type="checkbox" id="hp-stille"> Stille eller nesten stille</label></div></fieldset>' +
      '<p class="rv-merk" id="hp-antall" role="status"></p><ul class="hp-liste" id="hp-liste"></ul>' +
      '<dialog class="hp-tavle" id="hp-tavle" aria-labelledby="hp-t-navn"><div class="hp-t-indre" id="hp-t-indre"></div></dialog>';

    $("hp-trekk").addEventListener("click", trekk);
    $("hp-tema").addEventListener("change", hentTema);
    document.querySelector(".hp-kat").addEventListener("click", e => {
      const b = e.target.closest("[data-kat]"); if (!b) return;
      const k = b.dataset.kat; if (F.kat.has(k)) F.kat.delete(k); else F.kat.add(k);
      b.setAttribute("aria-pressed", F.kat.has(k)); liste();
    });
    $("hp-tid").addEventListener("change", () => { F.tid = $("hp-tid").value; liste(); });
    $("hp-pult").addEventListener("change", () => { F.pult = $("hp-pult").checked; liste(); });
    $("hp-stille").addEventListener("change", () => { F.stille = $("hp-stille").checked; liste(); });
    $("hp-liste").addEventListener("click", e => { const b = e.target.closest("[data-vis]"); if (b) vis(b.dataset.vis); });
    $("hp-tavle").addEventListener("close", () => { stoppTid(); if (document.fullscreenElement) document.exitFullscreen().catch(() => {}); if (sist) sist.focus(); });
    $("hp-tavle").addEventListener("click", klikkTavle);

    liste();
    const t = LV.param("tema"), id = LV.param("id");
    const start = () => { if (id && P().some(p => p.id === id)) vis(id); };
    if (t && temaer.some(x => x.id === t)) { $("hp-tema").value = t; hentTema().then(start); } else start();
  }

  async function hentTema() {
    const id = $("hp-tema").value; tema = null;
    if (id) { try { LV.tema = null; await LV.lastSkript("data/temaer/" + encodeURIComponent(id) + ".js"); tema = LV.tema; } catch (e) { tema = null; } }
    liste();
  }

  const passer = p => (!F.kat.size || F.kat.has(p.kat)) && (!F.tid || p.min <= +F.tid) && (!F.pult || p.plass === "pult") && (!F.stille || p.lyd !== "mye");
  const temaKlar = p => !p.tema || !!temaInnhold(p, true);

  function liste() {
    const l = P().filter(p => passer(p));
    $("hp-antall").textContent = l.length + " hjernepause" + (l.length === 1 ? "" : "r") + (F.kat.size || F.tid || F.pult || F.stille ? " passer filteret." : ".");
    $("hp-liste").innerHTML = l.map(p => {
      const [ik, kat] = KAT()[p.kat] || ["", ""];
      const merk = p.tema ? (tema ? (temaKlar(p) ? '<span class="hp-merke hp-ok">Fra «' + esc(tema.tittel) + "»</span>" : '<span class="hp-merke">Temaet har ikke nok stoff</span>') : '<span class="hp-merke">Velg et tema</span>') : "";
      return '<li class="hp-kort hp-k-' + p.kat + '"><button type="button" class="hp-kortknapp" data-vis="' + p.id + '"' + (p.lang === "en" ? ' lang="en"' : "") + '><span class="hp-ikon" aria-hidden="true">' + p.ikon + "</span><strong>" + esc(p.navn) + "</strong><span class=\"hp-kortt\">" + esc(p.kort) + '</span><span class="hp-meta" lang="nb"><span>' + ik + " " + kat + "</span><span>⏱ " + p.min + " min</span><span>" + (p.plass === "pult" ? "🪑 Ved pulten" : "🚶 Trenger plass") + "</span><span>" + (p.lyd === "stille" ? "🤫 " : p.lyd === "mye" ? "📣 " : "🔉 ") + LYD[p.lyd] + "</span></span>" + merk + "</button></li>";
    }).join("") || '<li class="rv-merk">Ingen hjernepauser passer filteret.</li>';
  }

  function trekk() {
    const l = P().filter(p => passer(p) && temaKlar(p) && (!aktiv || p.id !== aktiv.id));
    if (!l.length) { $("hp-antall").textContent = "Ingen hjernepauser passer filteret."; return; }
    sist = $("hp-trekk");
    vis(l[Math.floor(Math.random() * l.length)].id);
  }

  // ---------- Innhold fra temaet ----------
  function temaInnhold(p, bareSjekk) {
    if (!tema) return null;
    const en = tema.sprak === "en";
    const tl = (tema.tidslinje || []).map((x, i) => ({ i: i, d: ren(x.dato), x: ren(x.tekst) }));
    const ord = Object.entries(tema.ord || {}).map(([k, v]) => { let f = String(v); if (en) { const i = f.indexOf(" – "); if (i > 0 && i < 40) f = f.slice(i + 3); } f = forsteSetning(f); return { k: k, f: f.charAt(0).toUpperCase() + f.slice(1) }; });
    const pers = (tema.personer || []).filter(x => x.navn);
    if (p.id === "santusant") {
      if (tl.length < 4) return null; if (bareSjekk) return true;
      return bland(tl).slice(0, 5).map(h => {
        const sann = Math.random() < 0.5, feil = bland(tl.filter(x => x.d !== h.d && Math.abs(x.i - h.i) >= 2))[0];
        const d = sann || !feil ? h.d : feil.d;
        return { s: d + ": " + h.x, svar: sann || !feil ? (en ? "TRUE" : "SANT") : (en ? "FALSE – it happened: " : "USANT – det skjedde: ") + (sann || !feil ? "" : h.d) };
      });
    }
    if (p.id === "begrepluft") {
      if (ord.length < 3) return null; if (bareSjekk) return true;
      return bland(ord).slice(0, 5).map(o => ({ s: "«" + o.f + "»", svar: o.k }));
    }
    if (p.id === "tidsrekke") {
      if (tl.length < 5) return null; if (bareSjekk) return true;
      const valgt = bland(tl).slice(0, 5), rekke = bland(valgt);
      return [{ s: rekke.map((h, j) => "ABCDE"[j] + ". " + h.x).join("\n"), svar: valgt.slice().sort((a, b) => a.i - b.i).map(h => "ABCDE"[rekke.indexOf(h)] + " – " + h.d).join("\n") }];
    }
    if (p.id === "hvemerjeg") {
      const k = pers.filter(x => x.rolle || x.tekst); if (k.length < 1) return null; if (bareSjekk) return true;
      return bland(k).slice(0, 3).map(x => {
        const deler = x.navn.split(/\s+/).filter(d => d.length > 2);
        let t = forsteSetning(x.tekst); deler.forEach(d => { t = t.split(d).join("…"); });
        const hint = [x.levde ? (en ? "Lived: " : "Levde: ") + ren(x.levde) + "." : null, t || null, x.rolle ? (en ? "Role: " : "Rolle: ") + ren(x.rolle).replace(new RegExp(deler.map(d => d.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|") || "$^", "g"), "…") + "." : null].filter(Boolean);
        return { s: hint.map((h, i) => (i + 1) + ". " + h).join("\n"), svar: x.navn };
      });
    }
    return null;
  }

  // ---------- Tavlevisning ----------
  let tid = 0, igjen = 0, tikk = null, oppgaver = [], oppgNr = 0;
  function vis(id) {
    const p = P().find(x => x.id === id); if (!p) return;
    aktiv = p; if (!sist) sist = document.activeElement;
    const kat = KAT()[p.kat] || ["", ""];
    oppgaver = p.tema ? (temaInnhold(p) || []) : []; oppgNr = 0;
    tid = igjen = p.min * 60;
    $("hp-t-indre").innerHTML = '<div class="hp-t-topp"><p class="hp-t-kat">' + kat[0] + " " + esc(kat[1]) + " · " + p.min + ' min</p><div class="hp-t-knapper"><button type="button" class="knapp liten" data-t="annen">🎲 En annen</button><button type="button" class="knapp liten" data-t="full">⛶ Fullskjerm</button><button type="button" class="knapp liten" data-t="lukk">✕ Lukk</button></div></div>' +
      '<h2 id="hp-t-navn"' + (p.lang === "en" ? ' lang="en"' : "") + '><span aria-hidden="true">' + p.ikon + "</span> " + esc(p.navn) + "</h2>" +
      '<div class="hp-t-kropp"' + (p.lang === "en" ? ' lang="en"' : "") + '><ol class="hp-t-steg">' + p.steg.map(s => "<li>" + esc(s) + "</li>").join("") + "</ol>" +
      (p.tema ? '<div class="hp-t-oppg" id="hp-t-oppg"></div>' : "") + "</div>" +
      (p.tips ? '<p class="hp-t-tips">💡 ' + esc(p.tips) + "</p>" : "") +
      '<div class="hp-t-tid"><div class="hp-t-bar" aria-hidden="true"><span id="hp-t-fyll"></span></div><span class="hp-t-klokke" id="hp-t-klokke" role="timer" aria-live="off">' + mmss(igjen) + '</span><button type="button" class="knapp" data-t="start" id="hp-t-start">▶ Start</button><button type="button" class="knapp" data-t="null">↺</button><label class="cs-avkryss hp-t-lyd"><input type="checkbox" id="hp-t-lyd"> Lyd når tiden er ute</label></div>';
    visOppg();
    const d = $("hp-tavle"); if (!d.open) d.showModal();
    $("hp-t-start").focus();
    try { history.replaceState(null, "", "hjernepauser.html?id=" + p.id + (tema ? "&tema=" + encodeURIComponent(tema.id) : "")); } catch (e) { /* ignorer */ }
  }
  function visOppg() {
    const el = $("hp-t-oppg"); if (!el) return;
    if (!tema) { el.innerHTML = '<p class="hp-t-tom">Velg et tema på siden for å få ' + (aktiv.id === "hvemerjeg" ? "personer" : aktiv.id === "begrepluft" ? "begreper" : "påstander og hendelser") + " fra temaet.</p>"; return; }
    if (!oppgaver.length) { el.innerHTML = '<p class="hp-t-tom">Temaet «' + esc(tema.tittel) + '» har ikke nok stoff til denne pausen. Prøv et annet tema.</p>'; return; }
    const o = oppgaver[oppgNr];
    el.innerHTML = '<p class="hp-t-nr">' + (oppgNr + 1) + " / " + oppgaver.length + " · " + esc(tema.tittel) + '</p><p class="hp-t-sp"' + (tema.sprak === "en" ? ' lang="en"' : "") + ">" + esc(o.s).replace(/\n/g, "<br>") + '</p><p class="hp-t-svar" id="hp-t-svar" hidden' + (tema.sprak === "en" ? ' lang="en"' : "") + ">" + esc(o.svar).replace(/\n/g, "<br>") + "</p>" +
      '<p class="hp-t-oknapper"><button type="button" class="knapp" data-t="svar">👀 Vis svar</button>' + (oppgaver.length > 1 ? '<button type="button" class="knapp" data-t="neste">Neste →</button>' : "") + "</p>";
  }
  function klikkTavle(e) {
    if (e.target === $("hp-tavle")) { $("hp-tavle").close(); return; }
    const b = e.target.closest("[data-t]"); if (!b) return;
    const t = b.dataset.t;
    if (t === "lukk") $("hp-tavle").close();
    else if (t === "annen") { stoppTid(); trekk(); }
    else if (t === "full") { const d = $("hp-tavle"); if (document.fullscreenElement) document.exitFullscreen().catch(() => {}); else if (d.requestFullscreen) d.requestFullscreen().catch(() => {}); }
    else if (t === "start") { if (tikk) stoppTid(); else startTid(); }
    else if (t === "null") { stoppTid(); igjen = tid; visTid(); }
    else if (t === "svar") { $("hp-t-svar").hidden = false; b.disabled = true; }
    else if (t === "neste") { oppgNr = (oppgNr + 1) % oppgaver.length; visOppg(); const n = $("hp-t-oppg").querySelector('[data-t="neste"]'); if (n) n.focus(); }
  }
  const mmss = s => Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0");
  function visTid() {
    $("hp-t-klokke").textContent = igjen > 0 ? mmss(igjen) : "Ferdig!";
    $("hp-t-fyll").style.width = (100 * (tid - igjen) / tid) + "%";
    $("hp-t-start").textContent = tikk ? "⏸ Pause" : igjen < tid && igjen > 0 ? "▶ Fortsett" : "▶ Start";
  }
  function startTid() {
    if (igjen <= 0) igjen = tid;
    tikk = setInterval(() => { igjen--; if (igjen <= 0) { igjen = 0; stoppTid(); ferdig(); } visTid(); }, 1000);
    visTid();
  }
  function stoppTid() { clearInterval(tikk); tikk = null; if ($("hp-t-klokke")) visTid(); }
  function ferdig() {
    $("hp-t-klokke").setAttribute("aria-live", "assertive");
    if ($("hp-t-lyd") && $("hp-t-lyd").checked) {
      try {
        const ac = new (window.AudioContext || window.webkitAudioContext)();
        [0, 0.25, 0.5].forEach((t, i) => { const o = ac.createOscillator(), g = ac.createGain(); o.frequency.value = [660, 880, 990][i]; g.gain.setValueAtTime(0.18, ac.currentTime + t); g.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + t + 0.22); o.connect(g).connect(ac.destination); o.start(ac.currentTime + t); o.stop(ac.currentTime + t + 0.24); });
        setTimeout(() => ac.close(), 1200);
      } catch (e) { /* ingen lyd */ }
    }
  }

  document.addEventListener("DOMContentLoaded", side);
})();
