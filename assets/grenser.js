/* =========================================================
   Les verden – Grensene flytter seg (grenser.html)
   Europakart med statsgrensene i 1815, 1914, 1920, 1938, 1945,
   1960, 1994 og 2010. Velg år med glidebryter, se hva som er nytt
   og hva som er borte siden forrige kart, sammenlign to år side
   om side, eller spill «Gjett året».
   Kartdata: historical-basemaps (A. Ourednik m.fl., GPL-3.0),
   forenklet av verktoy/lag-grenser.py → data/grenser.js.
   Ingenting lagres.
   ========================================================= */
(function () {
  const LV = window.LV;
  const $ = id => document.getElementById(id);
  const esc = s => LV.esc(String(s == null ? "" : s));

  const AAR = [1815, 1914, 1920, 1938, 1945, 1960, 1994, 2010];
  const TEKST = {
    1815: { tittel: "Etter Wienerkongressen", tekst: "Etter Napoleonskrigene møttes stormaktene i Wien og tegnet kartet på nytt. Tyskland og Italia var ikke samlet: Her finnes mange kongeriker, hertugdømmer og fristater. Norge hadde fått sin egen grunnlov i 1814, men var i union med Sverige. Finland var et storfyrstedømme under den russiske tsaren, og det meste av Polen var delt mellom Russland, Preussen og Østerrike.", temaer: ["sf8-napoleon", "sf8-1814-grunnloven", "sf8-italia-tyskland"] },
    1914: { tittel: "Før første verdenskrig", tekst: "Hundre år senere er kartet enklere. Italia ble samlet i 1861 og Tyskland i 1871, og Norge ble selvstendig i 1905. Fire store keiserriker dominerer: Det tyske keiserriket, Østerrike-Ungarn, Det russiske keiserriket og Det osmanske riket. På Balkan har nye stater vokst fram etter hvert som osmanerne trakk seg tilbake. Sommeren 1914 begynte første verdenskrig.", temaer: ["sf8-italia-tyskland", "sf8-unionen-1905", "sf9-nasjonalisme", "sf9-forste-verdenskrig"] },
    1920: { tittel: "Etter første verdenskrig", tekst: "Etter krigen var de fire keiserrikene borte. Fredsavtalene og sammenbruddet i Russland ga mange nye stater: Polen, Tsjekkoslovakia, Jugoslavia, Finland, Estland, Latvia og Litauen. Østerrike og Ungarn ble to små stater, og Tyskland mistet land både i øst og vest. I Russland pågikk fortsatt borgerkrigen, så grensene i øst var ikke avklart.", temaer: ["sf9-forste-verdenskrig", "sf9-russiske-revolusjonen", "sf9-mellomkrigstiden"] },
    1938: { tittel: "Mellomkrigstiden", tekst: "Irland ble en egen stat i 1922, mens Nord-Irland ble værende i Storbritannia. Sovjetunionen ble opprettet i 1922, og Tyrkia ble republikk i 1923. I mars 1938 tok Tyskland over Østerrike, som derfor ikke finnes på dette kartet. Halvannet år senere, i september 1939, angrep Tyskland Polen, og andre verdenskrig begynte.", temaer: ["sf9-mellomkrigstiden", "sf10-demokrati-diktatur", "sf10-andre-verdenskrig"] },
    1945: { tittel: "Rett etter andre verdenskrig", tekst: "Tyskland er delt i fire okkupasjonssoner styrt av seierherrene: USA, Storbritannia, Frankrike og Sovjetunionen. Polen ble flyttet mot vest: Landet mistet land i øst til Sovjetunionen og fikk tyske områder i vest. Estland, Latvia og Litauen ble en del av Sovjetunionen. Østerrike ble igjen en egen stat, men var også okkupert i ti år.", temaer: ["sf10-andre-verdenskrig", "sf10-okkupasjonen", "sf10-fn-menneskerettigheter"] },
    1960: { tittel: "Den kalde krigen", tekst: "Siden 1949 har det vært to tyske stater: Vest-Tyskland og Øst-Tyskland. Gjennom Europa går «jernteppet» mellom øst og vest. Island ble selvstendig fra Danmark i 1944, og Kypros fra Storbritannia i 1960. I Nord-Afrika er Marokko og Tunisia blitt selvstendige fra Frankrike, mens Algerie kjemper for sin selvstendighet.", temaer: ["sf10-kalde-krigen", "sf10-avkolonisering", "sf10-norge-etter-1945"] },
    1994: { tittel: "Etter den kalde krigen", tekst: "Tyskland ble samlet i 1990. Sovjetunionen gikk i oppløsning i 1991, og 15 stater ble selvstendige – blant dem Russland, Ukraina, Belarus, Moldova og de baltiske landene. Tsjekkoslovakia ble fredelig delt i Tsjekkia og Slovakia i 1993. Jugoslavia gikk i oppløsning gjennom krig: Slovenia, Kroatia, Bosnia-Hercegovina og Makedonia ble selvstendige, mens Serbia og Montenegro fortsatte som Jugoslavia.", temaer: ["sf10-kalde-krigen", "sf10-folkemord", "sf10-internasjonalt-samarbeid"] },
    2010: { tittel: "Nær vår egen tid", tekst: "Montenegro ble selvstendig i 2006. Kosovo erklærte seg selvstendig fra Serbia i 2008. Mange land anerkjenner Kosovo, men ikke Serbia og flere andre – dette kartet viser ikke Kosovo som egen stat. Siden 2014 har Russland okkupert deler av Ukraina, men grensene som de fleste land anerkjenner, er de samme som på kartet.", temaer: ["sf10-internasjonalt-samarbeid", "sf10-konfliktlosning", "sf9-globalisering"] }
  };
  const OPPGAVER = [
    "Velg 1815 og 1914. Hvordan ble Tyskland og Italia til? Pek på kartet og forklar.",
    "Hvilke fire keiserriker finnes i 1914, men ikke i 1920? Bruk «Vis endringer».",
    "Følg Polen fra 1815 til 2010. Når finnes landet, når finnes det ikke – og hvorfor flytter det seg?",
    "Følg Norge fra 1815 til i dag. Hvilke naboland har Norge hatt, og når ble Norge en egen stat på kartet?",
    "Sammenlign 1938 og 1945. Hvilke land har flyttet grenser, og hvilke er blitt borte?",
    "Sammenlign 1960 og 1994. Hvor mange nye stater finner du? Hvilke to store hendelser forklarer de fleste av dem?",
    "Velg et land du har forbindelse til, eller som du er nysgjerrig på. Lag en tidslinje over hvordan landet har endret seg på kartene.",
    "Diskuter: Er grenser naturlige, eller er de laget av mennesker? Bruk eksempler fra kartene."
  ];
  // Faste farger for de viktigste «familiene» (samme stat får samme farge over tid)
  const FARGE = {
    norge: "#e8907a", sverige: "#f1d38e", danmark: "#e3a8b6", island: "#b8cfe8", finland: "#a7dccf", storbritannia: "#efbf9f", irland: "#a8d49a",
    frankrike: "#94b6e3", spania: "#efd27a", portugal: "#9ccdb4", belgia: "#f3e39a", nederland: "#f2b48a", luxembourg: "#d7c3ea", sveits: "#f0a0a0", andorra: "#d8d8a8",
    tyskland: "#c9c3a6", osttyskland: "#c7a6cf", tysk2: "#d8cf9e", tysk3: "#bfd3b0", tysk4: "#e2bfa0", osterrike: "#e9a6a8", ungarn: "#a9cfc6",
    italia: "#a9d184", italia2: "#e6d08a", italia3: "#c4b4e0", italia4: "#f0b9a0", polen: "#d5bde6", tsjekkia: "#aed3f5", slovakia: "#f2c8a4",
    russland: "#f0c28f", hvite: "#d9d2b8", belarus: "#bfe0a6", ukraina: "#f5e08f", moldova: "#d7b7d2", estland: "#9fd0e6", latvia: "#e9b3a2", litauen: "#c3dc9b",
    georgia: "#d9c0a2", armenia: "#c6b6dc", aserbajdsjan: "#b5d6c4", tyrkia: "#e2b98f", hellas: "#a6d8ee", bulgaria: "#bfe3a8", romania: "#f4d3a1",
    serbia: "#b9d3f2", montenegro: "#efb6c6", albania: "#f1a9a9", bosnia: "#e4d49a", kroatia: "#a6d6d0", slovenia: "#d0e6a2", makedonia: "#f1c89b",
    kypros: "#e8cfa0", malta: "#d4c4e8", usa: "#b0c4de",
    afrika: "#e3d6b8", afrika2: "#e9dcc0", afrika3: "#dccfae", asia: "#d9d6c3", asia2: "#e2dcc8", asia3: "#d2ceb7", asia4: "#e6e0cf", annet: "#d8d8d8"
  };
  const fargeFor = f => FARGE[f] || FARGE.annet;
  const KORT = { "Storfyrstedømmet Finland (under Russland)": "Finland", "Det forente kongeriket Nederlandene": "Nederlandene", "Kongeriket De to Sicilier": "De to Sicilier", "Kongeriket Sardinia": "Sardinia", "Sør-Russland (De hvite i borgerkrigen)": "Sør-Russland", "Storbritannia og Irland": "Storbritannia og Irland" };
  const kort = n => KORT[n] || n.replace(/\s*\(.*\)$/, "").replace(/^Tyskland – /, "");

  let D = null, idx = 1, modus = "utforsk", visEndr = false, visNavn = true, valgt = null, spillerTid = null;
  let sammenA = 1, sammenB = 2;
  const spill = { runde: 0, poeng: 0, aar: null, svart: false, brukt: [] };

  // ---------- Kart ----------
  function landsliste(aar) { return D.aar[aar] || []; }
  const synlige = aar => landsliste(aar).filter(l => l.n && l.a > 0.5);
  const europeisk = aar => synlige(aar).filter(l => !/^(asia|afrika)/.test(l.f));
  function endringer(i) {
    if (i === 0) return { nye: [], borte: [] };
    const naa = new Set(europeisk(AAR[i]).map(l => l.n)), for_ = new Set(europeisk(AAR[i - 1]).map(l => l.n));
    return { nye: [...naa].filter(n => !for_.has(n)), borte: [...for_].filter(n => !naa.has(n)) };
  }
  function kart(aar, o) {
    o = o || {};
    const nye = o.nye ? new Set(o.nye) : null;
    const W = D.bredde, H = D.hoyde, ls = landsliste(aar);
    let h = '<svg class="gk-svg" viewBox="0 0 ' + W + " " + H + '" role="img" aria-labelledby="' + o.id + '-t"><title id="' + o.id + '-t">' + esc(o.tittel || "Kart over Europa i " + aar) + "</title>" +
      '<defs><pattern id="' + o.id + '-skr" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="8" height="8" fill="transparent"/><line x1="0" y1="0" x2="0" y2="8" stroke="#1f2937" stroke-width="2.2" stroke-opacity=".55"/></pattern></defs>' +
      '<rect class="gk-hav" width="' + W + '" height="' + H + '"/>';
    ls.slice().reverse().forEach(l => {
      const ny = nye && nye.has(l.n), dempet = nye && !ny;
      h += '<path class="gk-land' + (dempet ? " gk-dempet" : "") + (l.n && l.n === valgt ? " gk-valgt" : "") + '" d="' + l.d + '" fill="' + fargeFor(l.f) + '"' + (l.n ? ' data-n="' + esc(l.n) + '"' : "") + "/>";
      if (ny) h += '<path class="gk-ny" d="' + l.d + '" fill="url(#' + o.id + '-skr)"/>';
    });
    if (valgt) ls.filter(l => l.n === valgt).forEach(l => { h += '<path class="gk-valgtkant" d="' + l.d + '"/>'; });
    if (o.navn !== false) {
      ls.forEach(l => {
        if (!l.n || !l.c || l.a < (o.min || 4)) return;
        let [x, y] = l.c; if (x < 5 || x > W - 5 || y < 8 || y > H - 5) return;
        const st = Math.max(12, Math.min(26, 7 + Math.sqrt(l.a) * 1.6)) * (o.skala || 1), t = kort(l.n), b = t.length * st * .56;
        x = Math.max(b / 2 + 4, Math.min(W - b / 2 - 4, x));
        h += '<text class="gk-navn" x="' + x.toFixed(1) + '" y="' + y + '" font-size="' + st.toFixed(1) + '" text-anchor="middle" dominant-baseline="middle">' + esc(t) + "</text>";
      });
    }
    return h + "</svg>";
  }
  function finnesI(n) { return AAR.filter(a => synlige(a).some(l => l.n === n)); }

  // ---------- Side ----------
  function side() {
    document.title = "Grensene flytter seg – " + (LV.config ? LV.config.navn : "Les verden");
    $("innhold").innerHTML = '<nav class="brodsmuler" aria-label="Brødsmuler"><a href="index.html">Forside</a> › <a href="index.html?fag=samfunnsfag#temaer">Samfunnsfag</a> › Grensene flytter seg</nav>' +
      '<header class="sidehode"><p class="overlinje">Samfunnsfag · historie og geografi</p><h1>🗺️ Grensene flytter seg</h1><p class="ingress">Kartet over Europa har vært tegnet om mange ganger. Følg statsgrensene fra Wienerkongressen i 1815 til vår egen tid – se hvilke stater som oppstår, hvilke som forsvinner, og hvorfor.</p></header>' +
      '<div class="kk-segment gk-modus" role="group" aria-label="Velg visning">' +
      [["utforsk", "🗺️ Utforsk"], ["sammenlign", "↔️ Sammenlign to år"], ["gjett", "🎯 Gjett året"]].map(([k, t]) => '<button type="button" data-modus="' + k + '" aria-pressed="' + (modus === k) + '">' + t + "</button>").join("") + "</div>" +
      '<div id="gk-innhold"></div>' +
      '<section class="le-del" aria-labelledby="gk-oh"><h2 id="gk-oh">✏️ Oppgaver</h2><ol class="gk-oppg">' + OPPGAVER.map(o => "<li>" + esc(o) + "</li>").join("") + "</ol></section>" +
      '<p class="rv-merk gk-kilde"><strong>Om kartene:</strong> Grensene er forenklet og omtrentlige, og noen små stater er for små til å synes. Hvert kart viser én dag i et år som ofte var fullt av endringer. Kartdata: <a href="https://github.com/aourednik/historical-basemaps">historical-basemaps</a> (A. Ourednik m.fl.), lisens GPL-3.0. Navnene er oversatt til norsk av Les verden.</p>' +
      '<div class="gk-tips" id="gk-tips" role="tooltip" hidden></div>';
    document.querySelector(".gk-modus").addEventListener("click", e => {
      const b = e.target.closest("[data-modus]"); if (!b) return;
      stopp(); modus = b.dataset.modus; valgt = null;
      document.querySelectorAll(".gk-modus button").forEach(x => x.setAttribute("aria-pressed", x === b));
      tegn();
    });
    tegn();
  }
  function tegn() { if (modus === "utforsk") utforsk(); else if (modus === "sammenlign") sammenlign(); else gjett(); }

  // ---------- Utforsk ----------
  function utforsk() {
    const aar = AAR[idx], t = TEKST[aar], e = endringer(idx);
    $("gk-innhold").innerHTML =
      '<div class="gk-kontroll"><button type="button" class="knapp liten" data-a="forrige" aria-label="Forrige kart"' + (idx ? "" : " disabled") + '>◀</button>' +
      '<label class="skjult-visuelt" for="gk-glider">År</label><input type="range" id="gk-glider" min="0" max="' + (AAR.length - 1) + '" step="1" value="' + idx + '" aria-valuetext="' + aar + '">' +
      '<button type="button" class="knapp liten" data-a="neste" aria-label="Neste kart"' + (idx < AAR.length - 1 ? "" : " disabled") + ">▶</button>" +
      '<button type="button" class="knapp liten" data-a="spill" aria-pressed="' + !!spillerTid + '">' + (spillerTid ? "⏸ Stopp" : "⏯ Spill av") + "</button></div>" +
      '<div class="gk-aarrad" role="group" aria-label="Velg år">' + AAR.map((a, i) => '<button type="button" data-i="' + i + '" aria-pressed="' + (i === idx) + '">' + a + "</button>").join("") + "</div>" +
      '<div class="gk-oppsett"><figure class="gk-kart" id="gk-kart">' + kart(aar, { id: "gk1", nye: visEndr ? e.nye : null }) +
      '<figcaption class="gk-aarstall" aria-hidden="true">' + aar + "</figcaption></figure>" +
      '<div class="gk-info"><h2 class="gk-h">' + aar + ": " + esc(t.tittel) + '</h2><p>' + esc(t.tekst) + "</p>" +
      '<div class="mu-knapper"><button type="button" class="knapp liten" data-a="endr" aria-pressed="' + visEndr + '"' + (idx ? "" : " disabled") + ">✨ Vis endringer siden " + (idx ? AAR[idx - 1] : "–") + '</button><button type="button" class="knapp liten" data-a="navn" aria-pressed="' + visNavn + '">🏷️ Navn på kartet</button></div>' +
      (idx ? '<div class="gk-endr"><div><h3>Nye siden ' + AAR[idx - 1] + ' <span class="gk-antall">(' + e.nye.length + ")</span></h3>" + navneliste(e.nye) + "</div><div><h3>Borte siden " + AAR[idx - 1] + ' <span class="gk-antall">(' + e.borte.length + ")</span></h3>" + navneliste(e.borte) + "</div></div>" : "") +
      '<div id="gk-valgt" class="gk-valgtboks" aria-live="polite">' + valgtInfo() + "</div>" +
      temaLenker(t.temaer) + "</div></div>" +
      '<details class="gk-alle"><summary>Alle stater på kartet i ' + aar + " (" + synlige(aar).length + ")</summary>" + navneliste(synlige(aar).map(l => l.n).sort((a, b) => a.localeCompare(b, "nb"))) + "</details>";
    if (!visNavn) $("gk-kart").classList.add("gk-utennavn");
    kobleKart($("gk-kart"));
    $("gk-glider").addEventListener("input", e => { stopp(); idx = +e.target.value; utforsk(); $("gk-glider").focus(); });
    $("gk-innhold").onclick = e => {
      const b = e.target.closest("button"); if (!b || b.disabled) return;
      if (b.dataset.i != null) { stopp(); idx = +b.dataset.i; utforsk(); fokus('.gk-aarrad [data-i="' + idx + '"]'); return; }
      if (b.dataset.land) { velgLand(b.dataset.land); return; }
      const a = b.dataset.a;
      if (a === "forrige" || a === "neste") { stopp(); idx += a === "neste" ? 1 : -1; utforsk(); fokus('[data-a="' + a + '"]:not([disabled])') || fokus("#gk-glider"); }
      else if (a === "spill") { if (spillerTid) stopp(); else start(); utforsk(); fokus('[data-a="spill"]'); }
      else if (a === "endr") { visEndr = !visEndr; utforsk(); fokus('[data-a="endr"]'); }
      else if (a === "navn") { visNavn = !visNavn; $("gk-kart").classList.toggle("gk-utennavn", !visNavn); b.setAttribute("aria-pressed", visNavn); }
      else if (a === "fjernvalg") { valgt = null; utforsk(); }
    };
  }
  function fokus(sel) { const b = document.querySelector(sel); if (b) { b.focus(); return true; } return false; }
  function navneliste(ns) {
    if (!ns.length) return '<p class="kk-tom">Ingen.</p>';
    return '<ul class="gk-navneliste">' + ns.map(n => '<li><button type="button" class="gk-landknapp" data-land="' + esc(n) + '" aria-pressed="' + (n === valgt) + '">' + esc(n) + "</button></li>").join("") + "</ul>";
  }
  function valgtInfo() {
    if (!valgt) return '<p class="gk-hint">Trykk på et land på kartet eller i listene for å se hvilke år det finnes.</p>';
    const aar = finnesI(valgt);
    return '<p><strong>' + esc(valgt) + "</strong> finnes på " + (aar.length === 1 ? "kartet bare i " : "kartene i ") + aar.join(", ") + '.</p><button type="button" class="knapp liten" data-a="fjernvalg">Fjern markering</button>';
  }
  function temaLenker(ids) {
    const t = ids.map(id => (LV.temaer || []).find(x => x.id === id)).filter(Boolean);
    if (!t.length) return "";
    return '<p class="gk-temaer"><strong>Les mer:</strong> ' + t.map(x => '<a href="tema.html?id=' + x.id + '">' + esc(x.tittel) + "</a>").join(" · ") + "</p>";
  }
  function velgLand(n) {
    valgt = valgt === n ? null : n;
    if (modus === "utforsk") { const f = document.activeElement && document.activeElement.dataset.land; utforsk(); if (f) fokus('.gk-landknapp[data-land="' + CSS.escape(f) + '"]'); }
    else tegn();
  }
  function start() { spillerTid = setInterval(() => { idx = (idx + 1) % AAR.length; utforsk(); }, 3500); }
  function stopp() { if (spillerTid) { clearInterval(spillerTid); spillerTid = null; } }

  // Peker og klikk på kartet
  function kobleKart(fig, klikk) {
    const tips = $("gk-tips");
    fig.addEventListener("pointermove", e => {
      const p = e.target.closest("[data-n]");
      if (!p) { tips.hidden = true; return; }
      tips.textContent = p.dataset.n; tips.hidden = false;
      tips.style.left = (e.clientX + 14) + "px"; tips.style.top = (e.clientY + 14) + "px";
    });
    fig.addEventListener("pointerleave", () => { tips.hidden = true; });
    fig.addEventListener("click", e => { const p = e.target.closest("[data-n]"); if (!p) return; if (klikk) klikk(p.dataset.n); else velgLand(p.dataset.n); });
  }

  // ---------- Sammenlign ----------
  function sammenlign() {
    const velger = (id, v) => '<label class="gk-velg" for="' + id + '">År <select id="' + id + '" class="cs-felt">' + AAR.map((a, i) => '<option value="' + i + '"' + (i === v ? " selected" : "") + ">" + a + "</option>").join("") + "</select></label>";
    const A = AAR[sammenA], B = AAR[sammenB];
    const na = new Set(europeisk(A).map(l => l.n)), nb = new Set(europeisk(B).map(l => l.n));
    const kunB = [...nb].filter(n => !na.has(n)), kunA = [...na].filter(n => !nb.has(n));
    $("gk-innhold").innerHTML = '<p class="gk-hint">Velg to år. Stater som bare finnes på det ene kartet, er skravert.</p>' +
      '<div class="gk-to"><figure class="gk-kart" id="gk-ka">' + velger("gk-sa", sammenA) + kart(A, { id: "gka", nye: kunA, min: 8, skala: 1.3 }) + "</figure>" +
      '<figure class="gk-kart" id="gk-kb">' + velger("gk-sb", sammenB) + kart(B, { id: "gkb", nye: kunB, min: 8, skala: 1.3 }) + "</figure></div>" +
      '<h2 class="skjult-visuelt">Forskjeller mellom ' + A + " og " + B + "</h2>" + '<div class="gk-endr"><div><h3>Bare i ' + A + ' <span class="gk-antall">(' + kunA.length + ")</span></h3>" + navneliste(kunA.sort((a, b) => a.localeCompare(b, "nb"))) + "</div><div><h3>Bare i " + B + ' <span class="gk-antall">(' + kunB.length + ")</span></h3>" + navneliste(kunB.sort((a, b) => a.localeCompare(b, "nb"))) + "</div></div>" +
      '<div id="gk-valgt" class="gk-valgtboks" aria-live="polite">' + valgtInfo() + "</div>";
    $("gk-sa").addEventListener("change", e => { sammenA = +e.target.value; sammenlign(); $("gk-sa").focus(); });
    $("gk-sb").addEventListener("change", e => { sammenB = +e.target.value; sammenlign(); $("gk-sb").focus(); });
    kobleKart($("gk-ka")); kobleKart($("gk-kb"));
    $("gk-innhold").onclick = e => { const b = e.target.closest("button"); if (!b) return; if (b.dataset.land) velgLand(b.dataset.land); else if (b.dataset.a === "fjernvalg") { valgt = null; sammenlign(); } };
  }

  // ---------- Gjett året ----------
  const RUNDER = 6;
  function nyRunde() {
    let mulige = AAR.filter(a => !spill.brukt.includes(a)); if (!mulige.length) { spill.brukt = []; mulige = AAR.slice(); }
    spill.aar = mulige[Math.floor(Math.random() * mulige.length)]; spill.brukt.push(spill.aar); spill.svart = false; spill.runde++;
  }
  function gjett() {
    if (!spill.aar) { spill.runde = 0; spill.poeng = 0; spill.brukt = []; nyRunde(); }
    if (spill.runde > RUNDER) {
      $("gk-innhold").innerHTML = '<div class="gk-spillslutt"><p class="gk-stor">🎯 ' + spill.poeng + " av " + RUNDER + '</p><p>' + (spill.poeng >= 5 ? "Imponerende – du kjenner kartet!" : spill.poeng >= 3 ? "Godt jobbet! Se på forklaringene og prøv igjen." : "Kartlesing krever øving. Utforsk kartene og prøv igjen.") + '</p><button type="button" class="knapp hoved" data-a="igjen">Spill igjen</button></div>';
      $("gk-innhold").onclick = e => { if (e.target.closest('[data-a="igjen"]')) { spill.aar = null; gjett(); fokus(".gk-svar button"); } };
      return;
    }
    const a = spill.aar;
    $("gk-innhold").innerHTML = '<p class="gk-hint">Runde ' + spill.runde + " av " + RUNDER + " · Poeng: " + spill.poeng + '. Se på kartet: Hvilket år viser det? Ledetråd: se etter stater som finnes – og som ikke finnes.</p>' +
      '<figure class="gk-kart gk-gjettkart" id="gk-kart">' + kart(a, { id: "gkg", tittel: "Kart over Europa i et ukjent år" }) + "</figure>" +
      '<div class="gk-svar" role="group" aria-label="Hvilket år?">' + AAR.map(x => '<button type="button" class="knapp" data-svar="' + x + '"' + (spill.svart ? " disabled" : "") + ">" + x + "</button>").join("") + "</div>" +
      '<div id="gk-tilbake" aria-live="polite"></div>';
    kobleKart($("gk-kart"), () => {});
    $("gk-innhold").onclick = e => {
      const b = e.target.closest("button"); if (!b) return;
      if (b.dataset.svar && !spill.svart) {
        spill.svart = true; const rett = +b.dataset.svar === a; if (rett) spill.poeng++;
        document.querySelectorAll(".gk-svar button").forEach(x => { x.disabled = true; if (+x.dataset.svar === a) x.classList.add("gk-rett"); else if (x === b) x.classList.add("gk-feil"); });
        $("gk-tilbake").innerHTML = '<div class="gk-tilbake ' + (rett ? "gk-ok" : "gk-nei") + '"><p><strong>' + (rett ? "Riktig! " : "Ikke helt – det var " + a + ". ") + "</strong>" + esc(TEKST[a].tekst) + '</p><button type="button" class="knapp hoved" data-a="videre">' + (spill.runde >= RUNDER ? "Se resultatet" : "Neste kart") + "</button></div>";
        fokus('[data-a="videre"]');
      } else if (b.dataset.a === "videre") { nyRunde(); gjett(); fokus(".gk-svar button"); }
    };
  }

  async function init() {
    $("innhold").innerHTML = '<p class="kk-tom">Laster kartene …</p>';
    try { await LV.lastSkript("data/grenser.js"); D = LV.grenser; } catch (e) { $("innhold").innerHTML = '<p class="rv-feil">Kartene kunne ikke lastes. Prøv å laste siden på nytt.</p>'; return; }
    side();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
