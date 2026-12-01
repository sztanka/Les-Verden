/* =========================================================
   Les verden – Prøvemaker (provemaker.html)
   Lag en prøve fra ett eller flere temaer:
   - flervalg (begreper, personer og tidslinje)
   - koble begrep og forklaring
   - tidslinje: sett hendelser i riktig rekkefølge
   - sant eller usant
   - kortsvar og drøfting (fra oppgavene i temaene)
   Alt kan redigeres, byttes ut eller skrives selv.
   A/B-versjoner: samme oppgaver, men i annen rekkefølge og med
   svaralternativene blandet. Fasit til begge versjonene.
   provemaker.html?tema=<id>[,<id>]
   Ingenting lagres i nettleseren. Utkast kan lagres som fil.
   ========================================================= */
(function () {
  const LV = window.LV;
  const $ = id => document.getElementById(id);
  const esc = s => LV.esc(String(s == null ? "" : s));
  const ren = s => String(typeof s === "string" ? s : (s && s.tekst) || "").replace(/\*\*/g, "").replace(/\[\[([^\]|]+)(?:\|[^\]]+)?\]\]/g, "$1").replace(/\s+/g, " ").trim();
  const forsteSetning = s => { s = ren(s); const m = s.match(/^.{25,220}?[.!?](\s|$)/); return m ? m[0].trim() : s; };
  const stor1 = s => s ? s.charAt(0).toUpperCase() + s.slice(1) : s;
  const MAKS_TEMA = 6;
  const BOKST = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

  const T = {
    nb: { flervalg: "Flervalg", flervalgI: "Sett ring rundt riktig svar. Bare ett svar er riktig.", koble: "Koble begrep og forklaring", kobleI: "Skriv riktig bokstav ved hvert begrep. Det er flere forklaringer enn begreper.",
      rekke: "Tidslinje", rekkeI: "Sett hendelsene i riktig rekkefølge. Skriv 1 ved den som skjedde først, 2 ved den neste, og så videre.", sant: "Sant eller usant?", santI: "Kryss av for sant (S) eller usant (U).",
      kort: "Kortsvar", kortI: "Svar med egne ord. Skriv hele setninger.", lang: "Drøfting", langI: "Skriv en sammenhengende tekst. Få fram flere sider av saken, bruk eksempler fra det du har lært, og avslutt med hva du selv mener.",
      navn: "Navn", klasse: "Klasse", dato: "Dato", tid: "Tid", hjelp: "Hjelpemidler", poeng: "Poeng", p: "p", del: "Del", maks: "Maks", fikk: "Oppnådd", sum: "Sum", versjon: "Versjon", fasit: "Fasit",
      hvaBetyr: k => "Hva betyr «" + k + "»?", hvilket: f => "Hvilket begrep passer til denne forklaringen? «" + f + "»", hvem: n => "Hvem var " + n + "?", naar: t => "Når skjedde dette? «" + t + "»",
      santTid: (d, t) => d + ": " + t, santOrd: (k, f) => "«" + k + "» betyr: " + f, santPers: (n, r) => n + ": " + r,
      S: "S", U: "U", pastand: "Påstand", nr: "Nr.", begrep: "Begrep", svar: "Svar", hendelse: "Hendelse", rekkef: "Riktig rekkefølge (fra først til sist)", apent: "Åpent svar – vurder etter kjennetegnene.", poengtabell: "Poengoversikt", tittel: "Prøve" },
    en: { flervalg: "Multiple choice", flervalgI: "Circle the correct answer. Only one answer is correct.", koble: "Match the term and the explanation", kobleI: "Write the correct letter next to each term. There are more explanations than terms.",
      rekke: "Timeline", rekkeI: "Put the events in the correct order. Write 1 next to the one that happened first, 2 next to the next one, and so on.", sant: "True or false?", santI: "Tick true (T) or false (F).",
      kort: "Short answers", kortI: "Answer in your own words. Write full sentences.", lang: "Discussion", langI: "Write a coherent text. Show different sides of the issue, use examples from what you have learned, and end with your own opinion.",
      navn: "Name", klasse: "Class", dato: "Date", tid: "Time", hjelp: "Aids allowed", poeng: "Points", p: "p", del: "Part", maks: "Max", fikk: "Score", sum: "Total", versjon: "Version", fasit: "Answer key",
      hvaBetyr: k => "What does “" + k + "” mean?", hvilket: f => "Which term matches this explanation? “" + f + "”", hvem: n => "Who was " + n + "?", naar: t => "When did this happen? “" + t + "”",
      santTid: (d, t) => d + ": " + t, santOrd: (k, f) => "“" + k + "” means: " + f, santPers: (n, r) => n + ": " + r,
      S: "T", U: "F", pastand: "Statement", nr: "No.", begrep: "Term", svar: "Answer", hendelse: "Event", rekkef: "Correct order (first to last)", apent: "Open answer – assess against the criteria.", poengtabell: "Score sheet", tittel: "Test" }
  };
  const DELTYPER = [
    ["flervalg", 8, 1, "Spørsmål med fire svaralternativer, laget av begreper, personer og tidslinje."],
    ["koble", 6, 1, "Begreper til venstre, forklaringer til høyre – to ekstra forklaringer gjør det vanskeligere å gjette."],
    ["rekke", 5, 2, "Hendelser fra tidslinja i blandet rekkefølge. Poengene gjelder hele oppgaven."],
    ["sant", 6, 1, "Påstander om begreper, personer og årstall – noen er sanne, noen er usanne."],
    ["kort", 4, 2, "Hent-ut- og forstå-spørsmål fra oppgavene i temaet."],
    ["lang", 1, 6, "Drøftingsoppgaver fra temaet. Elevene skriver en lengre tekst."]
  ];
  const LINJER = { kort: 3, lang: 14 };

  let P = null; const cache = {};

  // ---------- Tilfeldighet med frø (stabil A/B) ----------
  function rng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  const blandM = (a, r) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const tilf = Math.random;
  const bland = a => blandM(a, tilf);

  // ---------- Stoffet fra temaene ----------
  function stoff() {
    const temaer = P.temaer.map(id => cache[id]).filter(Boolean);
    const en = P.sprak === "en";
    const forkl = v => { let f = String(v); if (en) { const i = f.indexOf(" – "); if (i > 0 && i < 40) f = f.slice(i + 3); } return stor1(forsteSetning(f)); };
    const ord = [], pers = [], tid = [], kort = [], lang = [];
    temaer.forEach(t => {
      Object.entries(t.ord || {}).forEach(([k, v]) => { if (!ord.some(o => o.k.toLowerCase() === k.toLowerCase())) ord.push({ k: k, f: forkl(v) }); });
      (t.personer || []).forEach(p => { if (p.rolle && !pers.some(x => x.n === p.navn)) pers.push({ n: p.navn, r: stor1(ren(p.rolle)) }); });
      (t.tidslinje || []).forEach((x, i) => tid.push({ t: t.id, i: i, d: ren(x.dato), x: ren(x.tekst) }));
      [1, 2, 3].forEach(n => { const o = (t.oppgaver || {})[n] || {}; (o.finn || []).concat(o.forsta || []).forEach(s => kort.push({ n: n, s: ren(s) })); (o.diskuter || []).forEach(s => lang.push({ n: n, s: ren(s) })); });
    });
    return { ord, pers, tid, kort, lang };
  }

  // ---------- Lag oppgaver ----------
  function lagFlervalg(st, brukt) {
    const L = T[P.sprak], typer = [];
    if (st.ord.length >= 4) typer.push("ord", "ord", "ordr");
    if (st.pers.length >= 4) typer.push("pers");
    const datoer = [...new Set(st.tid.map(x => x.d))];
    if (datoer.length >= 4) typer.push("tid");
    for (let forsok = 0; forsok < 60 && typer.length; forsok++) {
      const ty = typer[Math.floor(tilf() * typer.length)];
      if (ty === "ord" || ty === "ordr") {
        const o = st.ord[Math.floor(tilf() * st.ord.length)], key = "o:" + o.k; if (brukt.has(key)) continue;
        const andre = bland(st.ord.filter(x => x.k !== o.k)).slice(0, 3);
        const valg = ty === "ord" ? [o.f].concat(andre.map(x => x.f)) : [o.k].concat(andre.map(x => x.k));
        const b = bland(valg.map((v, i) => [v, i === 0]));
        brukt.add(key); return { key: key, s: ty === "ord" ? L.hvaBetyr(o.k) : L.hvilket(o.f), valg: b.map(x => x[0]), r: b.findIndex(x => x[1]) };
      }
      if (ty === "pers") {
        const p = st.pers[Math.floor(tilf() * st.pers.length)], key = "p:" + p.n; if (brukt.has(key)) continue;
        const b = bland([[p.r, true]].concat(bland(st.pers.filter(x => x.n !== p.n && x.r !== p.r)).slice(0, 3).map(x => [x.r, false])));
        if (b.length < 4) continue;
        brukt.add(key); return { key: key, s: L.hvem(p.n), valg: b.map(x => x[0]), r: b.findIndex(x => x[1]) };
      }
      if (ty === "tid") {
        const h = st.tid[Math.floor(tilf() * st.tid.length)], key = "t:" + h.t + h.i; if (brukt.has(key)) continue;
        const andre = bland(datoer.filter(d => d !== h.d)).slice(0, 3);
        const b = bland([[h.d, true]].concat(andre.map(d => [d, false])));
        brukt.add(key); return { key: key, s: L.naar(h.x), valg: b.map(x => x[0]), r: b.findIndex(x => x[1]) };
      }
    }
    return null;
  }
  function lagKoble(st, brukt) {
    const o = bland(st.ord.filter(x => !brukt.has("k:" + x.k)))[0]; if (!o) return null;
    brukt.add("k:" + o.k); return { key: "k:" + o.k, a: o.k, b: o.f };
  }
  function lagSant(st, brukt) {
    const L = T[P.sprak], typer = [];
    if (st.ord.length >= 2) typer.push("ord");
    if (st.pers.length >= 2) typer.push("pers");
    if (st.tid.length >= 2) typer.push("tid", "tid");
    for (let forsok = 0; forsok < 60 && typer.length; forsok++) {
      const ty = typer[Math.floor(tilf() * typer.length)], sann = tilf() < 0.5;
      if (ty === "ord") {
        const o = st.ord[Math.floor(tilf() * st.ord.length)], key = "so:" + o.k; if (brukt.has(key)) continue;
        const feil = bland(st.ord.filter(x => x.k !== o.k && x.f !== o.f))[0]; if (!sann && !feil) continue;
        brukt.add(key); return { key: key, s: L.santOrd(o.k, sann ? o.f : feil.f), sant: sann };
      }
      if (ty === "pers") {
        const p = st.pers[Math.floor(tilf() * st.pers.length)], key = "sp:" + p.n; if (brukt.has(key)) continue;
        const feil = bland(st.pers.filter(x => x.n !== p.n && x.r !== p.r))[0]; if (!sann && !feil) continue;
        brukt.add(key); return { key: key, s: L.santPers(p.n, sann ? p.r : feil.r), sant: sann };
      }
      if (ty === "tid") {
        const h = st.tid[Math.floor(tilf() * st.tid.length)], key = "st:" + h.t + h.i; if (brukt.has(key)) continue;
        const feil = bland(st.tid.filter(x => x.t === h.t && x.d !== h.d && Math.abs(x.i - h.i) >= 2))[0]; if (!sann && !feil) continue;
        brukt.add(key); return { key: key, s: L.santTid(sann ? h.d : feil.d, h.x), sant: sann };
      }
    }
    return null;
  }
  // Oppgaver som er laget for samarbeid, passer ikke på en individuell prøve
  const GRUPPE = /\b(dere|deres|sammen med|sidemannen|gruppa|gruppen|partner|klassen|together|your group|in pairs|in groups|your partner|the class)\b/i;
  function lagApen(liste, brukt, niva, pfx) {
    const kand = liste.filter(x => !GRUPPE.test(x.s) && (niva === "alle" || x.n === +niva) && !brukt.has(pfx + x.s));
    const x = bland(kand)[0]; if (!x) return null;
    brukt.add(pfx + x.s); return { key: pfx + x.s, s: x.s };
  }
  function lagRekke(st, n) {
    // Hendelser fra ett tema, så rekkefølgen er sikker
    const per = {}; st.tid.forEach(x => (per[x.t] = per[x.t] || []).push(x));
    const grupper = Object.values(per).filter(g => g.length >= 3); if (!grupper.length) return [];
    const g = grupper[Math.floor(tilf() * grupper.length)];
    const k = Math.min(n, g.length), idx = bland(g.map((_, i) => i)).slice(0, k).sort((a, b) => a - b);
    return idx.map(i => ({ key: "r:" + g[i].t + g[i].i, x: g[i].x, d: g[i].d }));
  }

  function brukteNokler(unntak) { const s = new Set(); P.deler.forEach(d => d.sp.forEach(x => { if (x !== unntak && x.key) s.add(x.key); })); return s; }
  function nyOppgave(d, brukt) {
    const st = stoff();
    if (d.type === "flervalg") return lagFlervalg(st, brukt);
    if (d.type === "koble") return lagKoble(st, brukt);
    if (d.type === "sant") return lagSant(st, brukt);
    if (d.type === "kort") return lagApen(st.kort, brukt, d.niva || "alle", "ks:");
    if (d.type === "lang") return lagApen(st.lang, brukt, d.niva || "alle", "ls:");
    return null;
  }
  function fyllDel(d, nyAlle) {
    if (nyAlle) d.sp = [];
    if (d.type === "rekke") { if (nyAlle || d.sp.length !== d.antall) d.sp = lagRekke(stoff(), d.antall); return; }
    const brukt = brukteNokler();
    d.sp = d.sp.slice(0, d.antall);
    while (d.sp.length < d.antall) { const x = nyOppgave(d, brukt); if (!x) break; d.sp.push(x); }
    if (d.type === "koble") { d.ekstra = d.ekstra || []; while (d.ekstra.length < 2) { const x = lagKoble(stoff(), brukt); if (!x) break; d.ekstra.push(x); } }
  }

  function nyProve() {
    return { temaer: [], sprak: "nb", seed: Math.floor(Math.random() * 1e9), stor: false, ab: true,
      info: { tittel: "", klasse: "", dato: "", tid: "", hjelp: "", instruks: "" },
      deler: DELTYPER.map(([t, n, p]) => ({ type: t, pa: true, tittel: "", poeng: p, antall: n, niva: t === "lang" ? "alle" : "alle", sp: [], ekstra: [] })) };
  }

  // ---------- Side ----------
  function side() {
    document.title = "Prøvemaker – " + (LV.config ? LV.config.navn : "Les verden");
    P = nyProve();
    const temaer = (LV.temaer || []).slice().sort((a, b) => a.fag.localeCompare(b.fag) || a.trinn - b.trinn || a.tittel.localeCompare(b.tittel, "nb"));
    $("innhold").innerHTML = '<nav class="brodsmuler" aria-label="Brødsmuler"><a href="index.html">Forside</a> › <a href="laerer.html">For lærere</a> › Prøvemaker</nav>' +
      '<header class="sidehode"><p class="overlinje">For lærere · lag opplegg</p><h1>📝 Prøvemaker</h1><p class="ingress">Lag en prøve fra ett eller flere temaer: flervalg, koble begreper, tidslinje, sant/usant, kortsvar og drøfting. Alt kan redigeres. Lag A- og B-versjon med samme oppgaver i ulik rekkefølge, og skriv ut fasit til begge.</p></header>' +
      '<section class="vm-del" aria-labelledby="pm-h1"><h2 id="pm-h1">1. Temaer</h2><div class="pm-temarad">' +
      '<label class="cs-felt" for="pm-temavalg">Legg til tema<select id="pm-temavalg"><option value="">– Velg tema –</option>' + ["samfunnsfag", "engelsk"].map(f => '<optgroup label="' + (f === "engelsk" ? "Engelsk" : "Samfunnsfag") + '">' + temaer.filter(t => t.fag === f).map(t => '<option value="' + esc(t.id) + '">' + t.trinn + ". trinn – " + esc(t.tittel) + "</option>").join("") + "</optgroup>").join("") + "</select></label>" +
      '<button type="button" class="knapp" id="pm-leggtil">＋ Legg til</button></div><ul class="pm-chips" id="pm-chips" aria-label="Valgte temaer"></ul>' +
      '<p class="rv-merk" id="pm-temainfo">Velg ett eller flere temaer (inntil ' + MAKS_TEMA + '). Oppgavene lages av begrepene, personene, tidslinja og oppgavene i temaene.</p></section>' +
      '<section class="vm-del" aria-labelledby="pm-h2"><h2 id="pm-h2">2. Om prøven</h2><div class="vv-oppsett">' +
      '<label class="cs-felt vv-bred" for="pm-tittel">Tittel<input type="text" id="pm-tittel" maxlength="90"></label>' +
      '<label class="cs-felt" for="pm-klasse">Klasse<input type="text" id="pm-klasse" maxlength="30" placeholder="9B"></label>' +
      '<label class="cs-felt" for="pm-dato">Dato<input type="date" id="pm-dato"></label>' +
      '<label class="cs-felt" for="pm-tid">Tid<input type="text" id="pm-tid" maxlength="30" placeholder="60 minutter"></label>' +
      '<label class="cs-felt" for="pm-hjelp">Hjelpemidler<input type="text" id="pm-hjelp" maxlength="80" placeholder="Ingen"></label>' +
      '<label class="cs-felt" for="pm-sprak">Språk på prøven<select id="pm-sprak"><option value="nb">Norsk</option><option value="en">Engelsk</option></select></label></div>' +
      '<label class="cs-felt" for="pm-instruks">Instruksjon øverst (valgfritt)<textarea id="pm-instruks" rows="2" maxlength="500"></textarea></label>' +
      '<p class="vm-valg"><label class="cs-avkryss"><input type="checkbox" id="pm-ab" checked> Lag A- og B-versjon</label><label class="cs-avkryss"><input type="checkbox" id="pm-stor"> Større skrift og mer plass (tilrettelagt versjon)</label></p></section>' +
      '<section class="vm-del" aria-labelledby="pm-h3"><h2 id="pm-h3">3. Oppgavene <span class="vm-sum" id="pm-sum"></span></h2><div id="pm-deler"></div></section>' +
      '<section class="vm-del" aria-labelledby="pm-h4"><h2 id="pm-h4">4. Skriv ut og lagre</h2>' +
      '<p class="mu-knapper"><button type="button" class="knapp hoved" id="pm-skrivA">🖨️ Versjon A</button><button type="button" class="knapp" id="pm-skrivB">🖨️ Versjon B</button><button type="button" class="knapp" id="pm-skrivF">🖨️ Fasit</button><button type="button" class="knapp" id="pm-skrivAlt">🖨️ Alt</button></p>' +
      '<p class="mu-knapper"><button type="button" class="knapp" id="pm-bland">🔀 Bland B-versjonen på nytt</button><button type="button" class="knapp" id="pm-kopier">📋 Kopier det som vises</button><button type="button" class="knapp" id="pm-lagre">💾 Lagre utkast som fil</button><button type="button" class="knapp" id="pm-apne">📂 Åpne utkast</button></p>' +
      '<p class="rv-merk" id="pm-status" role="status"></p></section>' +
      '<section class="vm-del" aria-labelledby="pm-h5"><h2 id="pm-h5">Forhåndsvisning</h2><div class="pm-faner" role="tablist" aria-label="Hva som vises">' +
      [["A", "Versjon A"], ["B", "Versjon B"], ["F", "Fasit"]].map(([k, n], i) => '<button type="button" role="tab" class="pm-fane" id="pm-fane-' + k + '" data-vis="' + k + '" aria-selected="' + (i === 0) + '" aria-controls="pm-forhand"' + (i ? ' tabindex="-1"' : "") + ">" + n + "</button>").join("") +
      '</div><div class="vm-forhand" id="pm-forhand" role="tabpanel" aria-labelledby="pm-fane-A"></div></section>';

    $("pm-leggtil").addEventListener("click", () => leggTil($("pm-temavalg").value));
    $("pm-chips").addEventListener("click", e => { const b = e.target.closest("[data-fjern]"); if (b) { P.temaer = P.temaer.filter(x => x !== b.dataset.fjern); temaEndret(); } });
    ["pm-tittel", "pm-klasse", "pm-dato", "pm-tid", "pm-hjelp", "pm-instruks"].forEach(id => $(id).addEventListener("input", () => { P.info[id.slice(3)] = $(id).value; forhand(); }));
    $("pm-sprak").addEventListener("change", () => { P.sprak = $("pm-sprak").value; P.deler.forEach(d => fyllDel(d, true)); tegnDeler(); status("Oppgavene er laget på nytt på " + (P.sprak === "en" ? "engelsk" : "norsk") + "."); });
    $("pm-ab").addEventListener("change", () => { P.ab = $("pm-ab").checked; visAB(); forhand(); });
    $("pm-stor").addEventListener("change", () => { P.stor = $("pm-stor").checked; forhand(); });
    $("pm-deler").addEventListener("input", redigert);
    $("pm-deler").addEventListener("change", redigert);
    $("pm-deler").addEventListener("click", klikkDel);
    document.querySelector(".pm-faner").addEventListener("click", e => { const b = e.target.closest(".pm-fane"); if (b) velgFane(b.dataset.vis); });
    document.querySelector(".pm-faner").addEventListener("keydown", e => {
      if (!/^Arrow(Left|Right)$/.test(e.key)) return;
      const faner = [...document.querySelectorAll(".pm-fane:not([hidden])")], i = faner.findIndex(f => f.getAttribute("aria-selected") === "true");
      const n = faner[(i + (e.key === "ArrowRight" ? 1 : faner.length - 1)) % faner.length]; e.preventDefault(); velgFane(n.dataset.vis); n.focus();
    });
    const skriv = (deler, navn) => () => { if (!P.temaer.length) { status("Velg minst ett tema først."); return; } if (!LV.ark.skrivUt(navn, deler.map(v => '<div class="pm-ark' + (P.stor ? " pm-stor" : "") + '">' + (v === "F" ? fasitHtml() : versjon(v).html) + "</div>").join(""), CSS + PRINT)) status("Tillat sprettoppvinduer for å skrive ut."); };
    $("pm-skrivA").addEventListener("click", () => skriv(["A"], tittel() + (P.ab ? " – A" : ""))());
    $("pm-skrivB").addEventListener("click", () => skriv(["B"], tittel() + " – B")());
    $("pm-skrivF").addEventListener("click", () => skriv(["F"], tittel() + " – fasit")());
    $("pm-skrivAlt").addEventListener("click", () => skriv(P.ab ? ["A", "B", "F"] : ["A", "F"], tittel())());
    $("pm-bland").addEventListener("click", () => { P.seed = Math.floor(Math.random() * 1e9); forhand(); status("B-versjonen er blandet på nytt."); });
    $("pm-kopier").addEventListener("click", e => { const el = $("pm-forhand").querySelector(".pm-ark"); if (el) LV.ark.kopier(e.currentTarget, el.innerText, el.innerHTML); });
    $("pm-lagre").addEventListener("click", () => { LV.ark.lagre("prove " + tittel(), "provemaker", P); status("Utkastet er lastet ned. Åpne det igjen med «Åpne utkast»."); });
    $("pm-apne").addEventListener("click", () => LV.ark.apne("provemaker", apne, status));

    const t = (LV.param("tema") || "").split(",").filter(id => temaer.some(x => x.id === id)).slice(0, MAKS_TEMA);
    if (t.length) { P.temaer = t; temaEndret(); } else { tegnChips(); tegnDeler(); }
  }

  const status = t => { $("pm-status").textContent = t; };
  const tittel = () => P.info.tittel.trim() || (T[P.sprak].tittel + (P.temaer.length ? " – " + P.temaer.map(id => cache[id] ? cache[id].tittel : "").filter(Boolean).join(", ") : ""));
  let fane = "A";
  function velgFane(v) {
    fane = v;
    document.querySelectorAll(".pm-fane").forEach(b => { const p = b.dataset.vis === v; b.setAttribute("aria-selected", p); b.tabIndex = p ? 0 : -1; });
    $("pm-forhand").setAttribute("aria-labelledby", "pm-fane-" + v);
    forhand();
  }
  function visAB() { $("pm-fane-B").hidden = !P.ab; $("pm-skrivB").hidden = !P.ab; $("pm-bland").hidden = !P.ab; if (!P.ab && fane === "B") velgFane("A"); }

  async function lastTema(id) {
    if (cache[id]) return cache[id];
    LV.tema = null; await LV.lastSkript("data/temaer/" + encodeURIComponent(id) + ".js");
    cache[id] = LV.tema; return LV.tema;
  }
  function leggTil(id) {
    if (!id) { status("Velg et tema i lista først."); return; }
    if (P.temaer.includes(id)) { status("Temaet er allerede med."); return; }
    if (P.temaer.length >= MAKS_TEMA) { status("Du kan ha inntil " + MAKS_TEMA + " temaer."); return; }
    P.temaer.push(id); temaEndret();
  }
  async function temaEndret() {
    for (const id of P.temaer) { try { await lastTema(id); } catch (e) { status("Fant ikke temaet " + id + "."); } }
    P.temaer = P.temaer.filter(id => cache[id]);
    const forste = cache[P.temaer[0]];
    if (forste && P.temaer.length === 1) { P.sprak = forste.sprak === "en" ? "en" : "nb"; $("pm-sprak").value = P.sprak; }
    P.deler.forEach(d => fyllDel(d, true));
    tegnChips(); tegnDeler();
    if (P.temaer.length) status("Oppgavene er laget. Les gjennom, bytt ut det som ikke passer, og skriv gjerne egne spørsmål.");
  }
  function tegnChips() {
    $("pm-chips").innerHTML = P.temaer.map(id => '<li class="pm-chip">' + esc(cache[id] ? cache[id].tittel : id) + ' <button type="button" class="pm-x" data-fjern="' + esc(id) + '" aria-label="Fjern ' + esc(cache[id] ? cache[id].tittel : id) + '">✕</button></li>').join("");
    $("pm-tittel").placeholder = tittel();
  }

  // ---------- Redigering ----------
  const inp = (d, i, f, v, navn, ekstra) => '<input type="text" data-d="' + d + '" data-i="' + i + '" data-f="' + f + '" value="' + esc(v) + '" aria-label="' + esc(navn) + '"' + (ekstra || "") + ">";
  function tegnDeler() {
    const L = T[P.sprak], st = stoff();
    const kan = { flervalg: st.ord.length >= 4 || st.pers.length >= 4 || st.tid.length >= 4, koble: st.ord.length >= 3, rekke: st.tid.length >= 3, sant: st.ord.length >= 2 || st.tid.length >= 2, kort: st.kort.length > 0, lang: st.lang.length > 0 };
    $("pm-deler").innerHTML = P.deler.map((d, di) => {
      const navn = L[d.type], hel = d.type === "rekke";
      let h = '<fieldset class="pm-delboks' + (d.pa ? "" : " pm-av") + '"><legend><label class="cs-avkryss"><input type="checkbox" data-d="' + di + '" data-f="pa"' + (d.pa ? " checked" : "") + "> " + esc(navn) + "</label></legend>" +
        '<p class="rv-merk">' + esc(DELTYPER[di][3]) + (P.temaer.length && !kan[d.type] && !(d.type === "kort" || d.type === "lang") ? " <b>Temaet har ikke nok stoff til denne delen – skriv egne oppgaver eller velg flere temaer.</b>" : "") + "</p>" +
        '<div class="pm-delhode"><label class="cs-felt" for="pm-t' + di + '">Overskrift<input type="text" id="pm-t' + di + '" data-d="' + di + '" data-f="tittel" value="' + esc(d.tittel) + '" placeholder="' + esc(navn) + '" maxlength="80"></label>' +
        '<label class="cs-felt pm-tall" for="pm-n' + di + '">Antall<input type="number" id="pm-n' + di + '" data-d="' + di + '" data-f="antall" min="0" max="30" value="' + d.antall + '"></label>' +
        '<label class="cs-felt pm-tall" for="pm-p' + di + '">' + (hel ? "Poeng (hele)" : "Poeng hver") + '<input type="number" id="pm-p' + di + '" data-d="' + di + '" data-f="poeng" min="0" max="50" step="0.5" value="' + d.poeng + '"></label>' +
        (d.type === "kort" || d.type === "lang" ? '<label class="cs-felt pm-tall" for="pm-v' + di + '">Nivå<select id="pm-v' + di + '" data-d="' + di + '" data-f="niva"><option value="alle">Alle</option><option value="1">1</option><option value="2">2</option><option value="3">3</option></select></label>' : "") +
        '<button type="button" class="knapp liten" data-ny="' + di + '">🎲 Lag nye</button></div>';
      h += '<ol class="pm-liste">' + d.sp.map((x, i) => {
        let r = "";
        if (d.type === "flervalg") r = inp(di, i, "s", x.s, "Spørsmål " + (i + 1)) + '<div class="pm-valg">' + x.valg.map((v, j) => '<label class="pm-alt"><input type="radio" name="pm-r' + di + "-" + i + '" data-d="' + di + '" data-i="' + i + '" data-f="r" value="' + j + '"' + (x.r === j ? " checked" : "") + ' aria-label="Riktig svar: alternativ ' + BOKST[j] + '">' + inp(di, i, "valg." + j, v, "Alternativ " + BOKST[j] + " til spørsmål " + (i + 1)) + "</label>").join("") + "</div>";
        else if (d.type === "koble") r = '<div class="pm-to">' + inp(di, i, "a", x.a, "Begrep " + (i + 1)) + inp(di, i, "b", x.b, "Forklaring " + (i + 1)) + "</div>";
        else if (d.type === "rekke") r = '<div class="pm-to pm-rk">' + inp(di, i, "d", x.d, "Årstall " + (i + 1)) + inp(di, i, "x", x.x, "Hendelse " + (i + 1)) + "</div>";
        else if (d.type === "sant") r = '<div class="pm-to pm-st">' + inp(di, i, "s", x.s, "Påstand " + (i + 1)) + '<select data-d="' + di + '" data-i="' + i + '" data-f="sant" aria-label="Er påstand ' + (i + 1) + ' sann?"><option value="1"' + (x.sant ? " selected" : "") + '>Sant</option><option value="0"' + (x.sant ? "" : " selected") + ">Usant</option></select></div>";
        else r = '<textarea data-d="' + di + '" data-i="' + i + '" data-f="s" rows="2" aria-label="Oppgave ' + (i + 1) + '">' + esc(x.s) + "</textarea>";
        return '<li class="pm-rad">' + r + '<span class="pm-radknapper">' + (d.type !== "rekke" ? '<button type="button" class="pm-ikon" data-bytt="' + di + "-" + i + '" title="Bytt ut" aria-label="Bytt ut oppgave ' + (i + 1) + '">🔄</button>' : "") + '<button type="button" class="pm-ikon" data-slett="' + di + "-" + i + '" title="Fjern" aria-label="Fjern oppgave ' + (i + 1) + '">✕</button></span></li>';
      }).join("") + "</ol>";
      if (d.type === "koble" && d.sp.length) h += '<p class="pm-ekstra"><span>Ekstra forklaringer (blir ikke brukt):</span> ' + (d.ekstra || []).map((x, i) => inp(di, i, "e.b", x.b, "Ekstra forklaring " + (i + 1))).join("") + "</p>";
      h += '<p class="sb-knapprad"><button type="button" class="knapp liten" data-egen="' + di + '">＋ Egen oppgave</button></p></fieldset>';
      return h;
    }).join("");
    P.deler.forEach((d, di) => { const s = $("pm-v" + di); if (s) s.value = d.niva || "alle"; });
    forhand();
  }

  function redigert(e) {
    const el = e.target, di = el.dataset.d; if (di == null) return;
    const d = P.deler[+di], f = el.dataset.f, i = el.dataset.i != null ? +el.dataset.i : null;
    if (f === "pa") { d.pa = el.checked; el.closest(".pm-delboks").classList.toggle("pm-av", !d.pa); }
    else if (f === "tittel") d.tittel = el.value;
    else if (f === "poeng") d.poeng = Math.max(0, +el.value || 0);
    else if (f === "antall") { if (e.type !== "change") return; d.antall = Math.max(0, Math.min(30, Math.round(+el.value || 0))); fyllDel(d, false); tegnDeler(); return; }
    else if (f === "niva") { d.niva = el.value; fyllDel(d, true); tegnDeler(); return; }
    else if (f === "r") d.sp[i].r = +el.value;
    else if (f === "sant") d.sp[i].sant = el.value === "1";
    else if (f === "e.b") d.ekstra[i].b = el.value;
    else if (/^valg\.\d$/.test(f)) d.sp[i].valg[+f.slice(5)] = el.value;
    else if (i != null) d.sp[i][f] = el.value;
    forhand();
  }
  function klikkDel(e) {
    const b = e.target.closest("button"); if (!b) return;
    if (b.dataset.ny != null) { const d = P.deler[+b.dataset.ny]; fyllDel(d, true); tegnDeler(); status("Nye oppgaver i «" + (d.tittel || T[P.sprak][d.type]) + "»."); return; }
    if (b.dataset.egen != null) {
      const d = P.deler[+b.dataset.egen], k = "egen:" + Date.now();
      d.sp.push(d.type === "flervalg" ? { key: k, s: "", valg: ["", "", "", ""], r: 0 } : d.type === "koble" ? { key: k, a: "", b: "" } : d.type === "rekke" ? { key: k, d: "", x: "" } : d.type === "sant" ? { key: k, s: "", sant: true } : { key: k, s: "" });
      d.antall = d.sp.length; d.pa = true; tegnDeler();
      const felt = $("pm-deler").querySelectorAll('.pm-delboks')[+b.dataset.egen].querySelectorAll(".pm-rad:last-child input, .pm-rad:last-child textarea")[0]; if (felt) felt.focus();
      return;
    }
    const [di, i] = (b.dataset.bytt || b.dataset.slett || "").split("-").map(Number); if (isNaN(di)) return;
    const d = P.deler[di];
    if (b.dataset.slett) { d.sp.splice(i, 1); d.antall = d.sp.length; tegnDeler(); return; }
    const x = nyOppgave(d, brukteNokler());
    if (x) { d.sp[i] = x; tegnDeler(); } else status("Fant ingen flere oppgaver av denne typen i temaene.");
  }

  // ---------- Prøven ----------
  const aktive = () => P.deler.filter(d => d.pa && d.sp.length);
  const delPoeng = d => d.type === "rekke" ? +d.poeng : d.sp.length * d.poeng;
  const tall = n => String(Math.round(n * 10) / 10).replace(".", ",");

  function versjon(v) {
    const L = T[P.sprak], B = v === "B";
    let nr = 0, h = "";
    const total = aktive().reduce((s, d) => s + delPoeng(d), 0);
    const datoTekst = P.info.dato ? new Date(P.info.dato + "T12:00:00").toLocaleDateString(P.sprak === "en" ? "en-GB" : "nb-NO", { day: "numeric", month: "long", year: "numeric" }) : "";
    h += '<div class="pm-a-topp"><h1>' + esc(tittel()) + "</h1>" + (P.ab ? '<span class="pm-a-ver" aria-label="' + L.versjon + " " + v + '">' + v + "</span>" : "") + "</div>" +
      '<p class="pm-a-navn"><span>' + L.navn + ":</span><span>" + L.klasse + ":" + (P.info.klasse ? " " + esc(P.info.klasse) : "") + "</span><span>" + L.dato + ":" + (datoTekst ? " " + esc(datoTekst) : "") + "</span></p>" +
      '<p class="pm-a-fakta">' + [P.info.tid ? "<b>" + L.tid + ":</b> " + esc(P.info.tid) : "", P.info.hjelp ? "<b>" + L.hjelp + ":</b> " + esc(P.info.hjelp) : "", "<b>" + L.poeng + ":</b> " + tall(total)].filter(Boolean).join(" · ") + "</p>" +
      (P.info.instruks.trim() ? '<p class="pm-a-instr">' + esc(P.info.instruks.trim()) + "</p>" : "");
    const fasit = [];
    aktive().forEach((d, di) => {
      const r = rng(P.seed + di * 101 + (B ? 7919 : 0));
      const navn = d.tittel.trim() || L[d.type], p = d.poeng;
      const poengTekst = d.type === "rekke" ? tall(p) + " " + L.p : tall(p) + " " + L.p + (d.sp.length > 1 ? " × " + d.sp.length : "");
      h += '<section class="pm-a-del"><h2>' + L.del + " " + (di + 1) + ": " + esc(navn) + ' <span class="pm-a-p">(' + poengTekst + ")</span></h2><p class=\"pm-a-ins\">" + esc(L[d.type + "I"]) + "</p>";
      const f = { navn: navn, type: d.type, svar: [] };
      if (d.type === "flervalg") {
        const rekkef = B ? blandM(d.sp.map((_, i) => i), r) : d.sp.map((_, i) => i);
        h += '<ol class="pm-a-liste" start="' + (nr + 1) + '">' + rekkef.map(i => {
          const x = d.sp[i]; nr++;
          const ord = B ? blandM(x.valg.map((_, j) => j), r) : x.valg.map((_, j) => j);
          f.svar.push([nr, BOKST[ord.indexOf(x.r)]]);
          return '<li class="pm-a-sp"><p>' + esc(x.s) + '</p><ol class="pm-a-alt" type="A">' + ord.map(j => "<li>" + esc(x.valg[j]) + "</li>").join("") + "</ol></li>";
        }).join("") + "</ol>";
      } else if (d.type === "koble") {
        const venstre = B ? blandM(d.sp.map((_, i) => i), r) : d.sp.map((_, i) => i);
        const hoyre = blandM(d.sp.map((x, i) => ({ b: x.b, i: i })).concat((d.ekstra || []).map(x => ({ b: x.b, i: -1 }))), rng(P.seed + di * 101 + (B ? 31 : 13)));
        h += '<div class="pm-a-koble"><table class="pm-a-tab"><thead><tr><th>' + L.nr + "</th><th>" + L.begrep + "</th><th>" + L.svar + "</th></tr></thead><tbody>" + venstre.map(i => { nr++; f.svar.push([nr, BOKST[hoyre.findIndex(x => x.i === i)]]); return "<tr><td>" + nr + "</td><td>" + esc(d.sp[i].a) + '</td><td class="pm-a-rute"></td></tr>'; }).join("") + "</tbody></table>" +
          '<ol class="pm-a-forkl" type="A">' + hoyre.map(x => "<li>" + esc(x.b) + "</li>").join("") + "</ol></div>";
      } else if (d.type === "rekke") {
        nr++;
        const vis = blandM(d.sp.map((_, i) => i), rng(P.seed + di * 101 + (B ? 77 : 3)));
        h += '<p class="pm-a-nr"><b>' + nr + ".</b></p><table class=\"pm-a-tab pm-a-rekke\"><thead><tr><th>" + L.nr + "</th><th>" + L.hendelse + "</th></tr></thead><tbody>" + vis.map((i, j) => '<tr><td class="pm-a-rute"></td><td><span class="pm-a-b">' + BOKST[j] + ".</span> " + esc(d.sp[i].x) + "</td></tr>").join("") + "</tbody></table>";
        f.svar.push([nr, d.sp.map((_, i) => BOKST[vis.indexOf(i)]).join(" – ")]);
        f.rekke = d.sp.map(x => x.d + ": " + x.x);
      } else if (d.type === "sant") {
        const rekkef = B ? blandM(d.sp.map((_, i) => i), r) : d.sp.map((_, i) => i);
        h += '<table class="pm-a-tab pm-a-sant"><thead><tr><th>' + L.nr + "</th><th>" + L.pastand + "</th><th>" + L.S + "</th><th>" + L.U + "</th></tr></thead><tbody>" + rekkef.map(i => { nr++; f.svar.push([nr, d.sp[i].sant ? L.S : L.U]); return "<tr><td>" + nr + "</td><td>" + esc(d.sp[i].s) + '</td><td class="pm-a-boks"><span></span></td><td class="pm-a-boks"><span></span></td></tr>'; }).join("") + "</tbody></table>";
      } else {
        const rekkef = B && d.type === "kort" ? blandM(d.sp.map((_, i) => i), r) : d.sp.map((_, i) => i);
        const linjer = Math.round((LINJER[d.type] || 3) * (P.stor ? 1.4 : 1));
        h += rekkef.map(i => { nr++; f.svar.push([nr, L.apent, d.sp[i].s]); return '<div class="pm-a-apen"><p><b>' + nr + ".</b> " + esc(d.sp[i].s) + '</p><div class="pm-a-linjer" style="height:' + (linjer * 2.1) + 'em"></div></div>'; }).join("");
      }
      h += "</section>";
      fasit.push(f);
    });
    if (aktive().length) h += '<section class="pm-a-poeng"><h2>' + L.poengtabell + '</h2><table class="pm-a-tab"><thead><tr><th>' + L.del + "</th><th>" + L.maks + "</th><th>" + L.fikk + "</th></tr></thead><tbody>" + aktive().map((d, di) => "<tr><td>" + (di + 1) + ". " + esc(d.tittel.trim() || L[d.type]) + "</td><td>" + tall(delPoeng(d)) + '</td><td class="pm-a-rute"></td></tr>').join("") + "<tr><th>" + L.sum + "</th><th>" + tall(total) + '</th><td class="pm-a-rute"></td></tr></tbody></table></section>';
    return { html: h, fasit: fasit };
  }

  function fasitHtml() {
    const L = T[P.sprak];
    const en = v => {
      const f = versjon(v).fasit;
      return '<section class="pm-a-fasit"><h2>' + L.fasit + (P.ab ? " – " + L.versjon.toLowerCase() + " " + v : "") + "</h2>" + f.map((d, di) => "<h3>" + L.del + " " + (di + 1) + ": " + esc(d.navn) + "</h3>" +
        (d.type === "kort" || d.type === "lang" ? "<ol class=\"pm-a-fliste\">" + d.svar.map(([n, s, q]) => '<li value="' + n + '"><i>' + esc(q) + "</i> – " + esc(s) + "</li>").join("") + "</ol>"
          : d.type === "rekke" ? "<p><b>" + d.svar[0][0] + ".</b> " + esc(d.svar[0][1]) + '</p><p class="pm-a-liten">' + L.rekkef + ":</p><ol class=\"pm-a-fliste\">" + d.rekke.map(x => "<li>" + esc(x) + "</li>").join("") + "</ol>"
            : '<p class="pm-a-svar">' + d.svar.map(([n, s]) => "<span><b>" + n + ".</b> " + esc(s) + "</span>").join("") + "</p>")).join("") + "</section>";
    };
    return '<div class="pm-a-topp"><h1>' + esc(tittel()) + " – " + L.fasit.toLowerCase() + "</h1></div>" + (P.ab ? en("A") + en("B") : en("A"));
  }

  let vent = null;
  function forhand() {
    clearTimeout(vent);
    vent = setTimeout(() => {
      const total = aktive().reduce((s, d) => s + delPoeng(d), 0), n = aktive().reduce((s, d) => s + (d.type === "rekke" ? 1 : d.sp.length), 0);
      $("pm-sum").textContent = n ? n + " oppgaver · " + tall(total) + " poeng" : "";
      $("pm-tittel").placeholder = tittel();
      $("pm-forhand").innerHTML = P.temaer.length || n ? '<div class="pm-ark vm-ark' + (P.stor ? " pm-stor" : "") + '">' + (fane === "F" ? fasitHtml() : versjon(fane === "B" && P.ab ? "B" : "A").html) + "</div>" : '<p class="rv-merk">Velg et tema, så vises prøven her.</p>';
    }, 150);
  }

  // ---------- Utkast ----------
  async function apne(d) {
    if (!d || !Array.isArray(d.deler) || !Array.isArray(d.temaer)) { status("Filen er ikke et utkast fra Prøvemakeren."); return; }
    const ny = nyProve();
    ny.temaer = d.temaer.filter(id => (LV.temaer || []).some(t => t.id === id)).slice(0, MAKS_TEMA);
    ny.sprak = d.sprak === "en" ? "en" : "nb"; ny.seed = +d.seed || ny.seed; ny.stor = !!d.stor; ny.ab = d.ab !== false;
    Object.keys(ny.info).forEach(k => { ny.info[k] = String((d.info || {})[k] || "").slice(0, 500); });
    ny.deler = ny.deler.map(nd => { const od = d.deler.find(x => x && x.type === nd.type); return od ? Object.assign(nd, { pa: !!od.pa, tittel: String(od.tittel || ""), poeng: +od.poeng || 0, antall: +od.antall || 0, niva: od.niva || "alle", sp: Array.isArray(od.sp) ? od.sp.slice(0, 30) : [], ekstra: Array.isArray(od.ekstra) ? od.ekstra.slice(0, 4) : [] }) : nd; });
    P = ny;
    for (const id of P.temaer) { try { await lastTema(id); } catch (e) { /* hopp over */ } }
    ["tittel", "klasse", "dato", "tid", "hjelp", "instruks"].forEach(k => { $("pm-" + k).value = P.info[k]; });
    $("pm-sprak").value = P.sprak; $("pm-ab").checked = P.ab; $("pm-stor").checked = P.stor;
    visAB(); tegnChips(); tegnDeler(); status("✔ Utkastet er åpnet.");
  }

  // ---------- Stil til prøvearket ----------
  const CSS =
    ".pm-a-topp{display:flex;justify-content:space-between;align-items:flex-start;gap:1rem}.pm-a-topp h1{margin:0 0 .4rem}" +
    ".pm-a-ver{font:700 1.3rem system-ui,sans-serif;border:2px solid #111;border-radius:.4rem;padding:0 .55rem;line-height:1.5}" +
    ".pm-a-navn{display:flex;gap:1.2rem;margin:.3rem 0 .4rem}.pm-a-navn span{flex:1;border-bottom:1px solid #444;padding-bottom:.15rem}.pm-a-navn span:first-child{flex:2}" +
    ".pm-a-fakta{color:#333;margin:.2rem 0}.pm-a-instr{background:#f1f6f9;padding:.4rem .6rem;border-radius:6px;margin:.4rem 0}" +
    ".pm-a-del{margin-top:1rem}.pm-a-del h2{border-bottom:2px solid #2a6f97;padding-bottom:.15rem;margin-bottom:.2rem}.pm-a-p{font-weight:400;font-size:.85em;color:#444}.pm-a-ins{font-style:italic;color:#333;margin:.1rem 0 .5rem}" +
    ".pm-a-liste{padding-left:1.6rem;margin:0}.pm-a-sp{margin-bottom:.6rem;break-inside:avoid}.pm-a-sp>p{margin:0 0 .2rem;font-weight:600}.pm-a-alt{padding-left:1.4rem;margin:0;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:.1rem 1.4rem}.pm-a-alt li{padding-left:.2rem}" +
    ".pm-a-koble{display:grid;grid-template-columns:minmax(0,.8fr) minmax(0,1.2fr);gap:1rem;align-items:start}.pm-a-forkl{margin:0;padding-left:1.6rem}.pm-a-forkl li{margin-bottom:.35rem;break-inside:avoid}" +
    ".pm-a-tab{border-collapse:collapse;width:100%;break-inside:avoid}.pm-a-tab th,.pm-a-tab td{border:1px solid #888;padding:.3rem .45rem;text-align:left;vertical-align:top}.pm-a-tab th{background:#eef3f6}.pm-a-rute{width:3.2em}" +
    ".pm-a-tab td:first-child{width:2.6em}.pm-a-rekke td:first-child{width:3.4em}.pm-a-b{font-weight:700;margin-right:.2rem}.pm-a-nr{margin:0 0 .2rem}" +
    ".pm-a-boks{width:2.4em;text-align:center!important}.pm-a-boks span{display:inline-block;width:1em;height:1em;border:1.5px solid #333;border-radius:2px;vertical-align:middle}" +
    ".pm-a-apen{margin-bottom:.6rem;break-inside:avoid}.pm-a-apen p{margin:0 0 .2rem}.pm-a-linjer{background:repeating-linear-gradient(transparent 0 2.05em,#999 2.05em calc(2.05em + 1px))}" +
    ".pm-a-poeng{margin-top:1.2rem;break-inside:avoid;max-width:26rem}.pm-a-poeng td:first-child,.pm-a-poeng th:first-child{width:auto}.pm-a-poeng h2{font-size:1rem}" +
    ".pm-a-fasit h2{border-bottom:2px solid #2a6f97}.pm-a-svar{display:flex;flex-wrap:wrap;gap:.25rem 1.2rem}.pm-a-svar span{white-space:nowrap}.pm-a-fliste{padding-left:1.6rem}.pm-a-liten{font-size:.9em;color:#444;margin-bottom:.1rem}" +
    ".pm-stor{font-size:1.2em;line-height:1.6}.pm-stor .pm-a-alt{grid-template-columns:1fr}";
  const PRINT = "section.pm-a-del,section.pm-a-fasit{break-inside:auto}.pm-ark{break-after:page}.pm-ark:last-child{break-after:auto}.pm-a-del h2{font-size:12.5pt}.pm-stor{font-size:14pt}.pm-a-fasit{break-before:page}.pm-a-fasit:first-of-type{break-before:auto}";

  const stil = document.createElement("style"); stil.textContent = CSS; document.head.appendChild(stil);
  document.addEventListener("DOMContentLoaded", side);
})();
