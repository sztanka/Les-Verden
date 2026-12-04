/* =========================================================
   Les verden – Klassekart (klassekart.html)
   Versjon 2 (desember 2026). Bygd opp etter mønster av gode
   klassekartverktøy: kartet står i sentrum, med en kartvisning og en
   listevisning. Trykk på en elev for å åpne elevkortet (merker, lås,
   fravær, parregler, flytt). Merker har en virkemåte (spre ut, sitte
   sammen, foran, nær læreren, bak, alene, ikke ved dør/vindu eller
   bare merke) og kan være «kun for lærer». Parregler: ikke ved siden
   av, langt fra hverandre, ved siden av hverandre. «Stokk om» lager et
   nytt kart som prøver å holde alle reglene, og kan unngå naboer fra
   de tre siste kartene, la alle bytte plass og fylle pultene forfra.
   Rommet: ni oppsett, tavla på valgfri vegg, én eller to fremste
   rader, romstørrelse, dører, vinduer og lærerpult som kan dras.
   Flere klasser i én fil. Angre. Tavlevisning og utskrift skjuler
   merker som er kun for lærer.
   Ingenting lagres i nettleseren (ingen localStorage) – alt lagres som
   fil som læreren laster ned og åpner igjen.
   ========================================================= */
(function () {
  const LV = window.LV;
  const $ = id => document.getElementById(id);
  const esc = s => LV.esc(String(s == null ? "" : s));
  const norm = s => String(s || "").trim().toLocaleLowerCase("nb");
  const tilf = n => { const a = new Uint32Array(1); crypto.getRandomValues(a); return a[0] % n; };
  const nyId = () => "x" + Date.now().toString(36) + tilf(1e6).toString(36);
  const kopi = x => JSON.parse(JSON.stringify(x));
  const sorter = (a, b) => a.navn.localeCompare(b.navn, "nb");

  const OPPSETT = {
    par: { navn: "Par – rader med to og to", kort: "Par", ikon: "👥", best: "Blandet undervisning, makkerarbeid og individuelt arbeid", pluss: "Alle ser mot tavla, og det er lett å gå fra tavleundervisning til «snakk med sidemannen».", minus: "Mindre naturlig for gruppearbeid med fire." },
    trio: { navn: "Trio – rader med tre og tre", kort: "Trio", ikon: "👨‍👩‍👦", best: "Makkerarbeid i små grupper, samtidig som alle ser tavla", pluss: "Tre kan hjelpe hverandre, og alle sitter med ansiktet mot tavla.", minus: "Eleven i midten får lett to å prate med, og bordene tar litt mer plass i bredden." },
    grupper: { navn: "Grupper – bord på fire eller seks", kort: "Grupper", ikon: "🧩", best: "Samarbeid, prosjekter, læringspar og aktiv læring", pluss: "Fremmer samarbeid og sparer gulvplass.", minus: "Noen sitter med ryggen til tavla, og det blir lettere mer prat." },
    hestesko: { navn: "Hestesko / U-form", kort: "Hestesko", ikon: "🧲", best: "Klassesamtaler, sokratiske samtaler og demonstrasjoner", pluss: "Alle ser tavla og hverandre, og læreren kan gå fritt i midten.", minus: "Tar mye plass – vanskelig med mer enn 20–24 elever." },
    dobbel: { navn: "Dobbel hestesko", kort: "Dobbel hestesko", ikon: "🎯", best: "Store klasser som har mye klassesamtale", pluss: "Plass til mange, og alle vender seg mot midten og tavla.", minus: "Den indre raden kan stenge for dem som sitter i den ytre." },
    rader: { navn: "Tradisjonelle rader – enkeltpulter", kort: "Rader", ikon: "🪑", best: "Tavleundervisning, prøver og stille individuelt arbeid", pluss: "Gir plass til flest elever og minst forstyrrelser fra sidemannen.", minus: "Lite samhandling mellom elevene." },
    blokker: { navn: "Rader i blokker – venstre, midten og høyre", kort: "Blokker", ikon: "🧱", best: "Rom med ujevn plass, faste bord eller midtgang", pluss: "Du bestemmer selv hvor mange pulter som står ved siden av hverandre og hvor mange rader det er i hver del av rommet.", minus: "Antall plasser er fast – legg til rader eller pulter hvis det ikke er plass til alle." },
    buet: { navn: "Buede rader – halvsirkel mot tavla", kort: "Buede rader", ikon: "🌈", best: "Klassesamtale og tavleundervisning i samme time", pluss: "Alle ser tavla og læreren, og flere ser hverandre enn i vanlige rader.", minus: "Tar mye plass i bredden og er vanskelig med store pulter." },
    ring: { navn: "Samlingsring – sirkel", kort: "Ring", ikon: "⭕", best: "Morgenmøte, sokratiske samtaler, presentasjoner og lek", pluss: "Alle er like viktige og ser hverandre.", minus: "Noen sitter med ryggen mot tavla, og det er lite skriveplass." }
  };

  const VIRKNING = {
    merke: { navn: "Bare merke", tekst: "Vises på pulten. Stokkingen bryr seg ikke om det." },
    spre: { navn: "Spre ut", tekst: "Elever med dette merket sitter ikke ved siden av hverandre." },
    sammen: { navn: "Sitte sammen", tekst: "Hver elev med merket sitter ved siden av minst én annen med samme merke." },
    foran: { navn: "Foran", tekst: "Sitter på den fremste raden (eller de to fremste)." },
    laerer: { navn: "Nær læreren", tekst: "Sitter nær lærerpulten." },
    bak: { navn: "Bak", tekst: "Sitter på den bakerste raden." },
    alene: { navn: "Alene", tekst: "Ingen sidemann – får en pult uten naboer hvis det er mulig." },
    dorvindu: { navn: "Ikke ved dør eller vindu", tekst: "Sitter borte fra dører og vinduer – færre forstyrrelser." }
  };
  const FARGER = ["#f2c94c", "#f08a5d", "#8cc4ef", "#8fd19e", "#b9a7f0", "#f4a7c0", "#c9c9c9"];
  const FARGENAVN = ["Gul", "Oransje", "Blå", "Grønn", "Lilla", "Rosa", "Grå"];
  const PARTYPE = {
    ikke: { ikon: "🚫", navn: "Ikke ved siden av", knapp: "Ikke ved siden av …" },
    langt: { ikon: "↔️", navn: "Langt fra hverandre", knapp: "Langt fra …" },
    sammen: { ikon: "🤝", navn: "Ved siden av hverandre", knapp: "Ved siden av …" }
  };
  const VEGG = { topp: "Topp", hoyre: "Høyre", bunn: "Bunn", venstre: "Venstre" };
  const VINKEL = { topp: 0, hoyre: 90, bunn: 180, venstre: 270 };
  const STD_O = { type: "par", perRad: 3, gruppe: 4, ekstra: 0, v: 2, m: 3, h: 2, vR: 5, mR: 5, hR: 5, tavle: "topp", forsteRader: 1 };
  const EKSEMPEL = ["Ada", "Bo", "Cyrus", "Dina", "Emil", "Frida", "Gustav", "Hedda", "Ivar", "Jenny", "Kasper", "Lea", "Magnus", "Nora", "Oskar", "Pia", "Rune", "Siri", "Tor", "Una", "Vilde", "William", "Yasmin", "Åse"];

  function standardMerker() {
    return [
      { id: "m-prat", navn: "Prater lett", virkning: "spre", farge: FARGER[0], kunLaerer: true, kort: "💬" },
      { id: "m-foran", navn: "Foran", virkning: "foran", farge: FARGER[1], kunLaerer: true, kort: "⬆" },
      { id: "m-laerer", navn: "Nær læreren", virkning: "laerer", farge: FARGER[2], kunLaerer: true, kort: "" },
      { id: "m-dor", navn: "Ikke ved dør eller vindu", virkning: "dorvindu", farge: FARGER[3], kunLaerer: true, kort: "" },
      { id: "m-alene", navn: "Sitter best alene", virkning: "alene", farge: FARGER[4], kunLaerer: true, kort: "" }
    ];
  }

  // ---------- Tilstand ----------
  // Én fil = flere klasser. Hver klasse har elever, merker, parregler, rom, plassering, låste pulter, innstillinger og historikk.
  let data = { klasser: [], aktiv: 0 };
  let angre = [], endret = false;
  const ui = { vis: "kart", redigerer: false, visning: "elev", pultTekst: "navn", skjulMerker: false, popup: null, plukk: null, skuffValgt: null, valgt: null, flytt: "bord", banner: true, merkeSkjema: null, nyParFor: null, rediger: null, tavle: false, slettKlasse: null };
  let drag = null, ignorerKlikk = false, G = null;
  const K = () => data.klasser[data.aktiv];
  const elev = id => K().elever.find(e => e.id === id);
  const merke = id => K().merker.find(m => m.id === id);

  function nyKlasse(navn, navneliste) {
    const k = { id: nyId(), navn: navn, eksempel: false, elever: (navneliste || []).map(n => ({ id: nyId(), navn: n, merker: [], fravaer: false })), merker: standardMerker(), par: [], rom: null, plass: [], laast: [], pref: { spre: true, unngaa: true, alleFlytter: false, fyllForfra: true }, historikk: [] };
    k.rom = lagRom(kopi(STD_O), Math.max(k.elever.length, 24));
    k.plass = k.rom.seter.map(() => null);
    return k;
  }
  function eksempelKlasse() {
    const k = nyKlasse("Eksempelklasse", EKSEMPEL);
    k.eksempel = true;
    const id = n => k.elever.find(e => e.navn === n).id;
    k.par.push({ a: id("Bo"), b: id("Cyrus"), type: "ikke" }, { a: id("Ivar"), b: id("Kasper"), type: "ikke" }, { a: id("Lea"), b: id("Siri"), type: "sammen" }, { a: id("Magnus"), b: id("Tor"), type: "langt" });
    const gi = (n, m) => k.elever.find(e => e.navn === n).merker.push(m);
    gi("Ada", "m-foran"); gi("Dina", "m-prat"); gi("Gustav", "m-prat"); gi("Oskar", "m-prat"); gi("Emil", "m-laerer"); gi("Pia", "m-dor");
    k.elever.find(e => e.navn === "Åse").fravaer = true;
    return k;
  }

  // ---------- Geometri ----------
  // Rommet lagres alltid med tavla øverst (kanonisk). Tavleveggen og lærerens visning er bare en rotasjon når kartet tegnes.
  // Enhet: én pult er ca. 1 bred. Sete: { x, y, w, h, k } der k er bord-/gruppe-id. Ting: { id, type: laererpult|dor|vindu, x, y, w, h }.
  function lagSeter(o, n) {
    const s = [];
    if (o.type === "rader") {
      const c = Math.max(2, o.perRad); for (let i = 0; i < n; i++) s.push({ x: (i % c) * 1.55, y: Math.floor(i / c) * 1.5, w: 1, h: .75, k: "s" + i });
    } else if (o.type === "par") {
      const c = Math.max(1, o.perRad); for (let i = 0; i < n; i++) { const p = Math.floor(i / 2), kol = p % c, rad = Math.floor(p / c); s.push({ x: kol * 2.9 + (i % 2), y: rad * 1.55, w: 1, h: .75, k: "p" + p }); }
    } else if (o.type === "trio") {
      const c = Math.max(1, o.perRad); for (let i = 0; i < n; i++) { const p = Math.floor(i / 3), kol = p % c, rad = Math.floor(p / c); s.push({ x: kol * 3.9 + (i % 3), y: rad * 1.55, w: 1, h: .75, k: "t" + p }); }
    } else if (o.type === "blokker") {
      let x0 = 0;
      [["v", "vR"], ["m", "mR"], ["h", "hR"]].forEach(([b, r]) => { const w = o[b]; if (!w) return; for (let rad = 0; rad < o[r]; rad++) for (let j = 0; j < w; j++) s.push({ x: x0 + j, y: rad * 1.55, w: 1, h: .75, k: b + rad }); x0 += w + 1.5; });
      if (!s.length) s.push({ x: 0, y: 0, w: 1, h: .75, k: "x0" });
    } else if (o.type === "grupper") {
      const g = o.gruppe === 6 ? 6 : 4, kol = g / 2, c = Math.max(1, o.perRad);
      for (let i = 0; i < n; i++) { const p = Math.floor(i / g), j = i % g, px = (p % c) * (kol + 1.4), py = Math.floor(p / c) * 2.9; s.push({ x: px + (j % kol), y: py + Math.floor(j / kol) * .8, w: 1, h: .8, k: "g" + p }); }
    } else if (o.type === "hestesko") {
      const b = Math.max(2, Math.round(n * .4)), si = Math.ceil((n - b) / 2);
      u(s, 0, 0, si, b, "u");
    } else if (o.type === "dobbel") {
      let so = 3, bo = 4;
      const kap = () => 2 * so + bo + 2 * Math.max(1, so - 2) + Math.max(1, bo - 4);
      while (kap() < n) { so++; bo = Math.round(so * 1.4) + 1; }
      u(s, 0, 0, so, bo, "y");
      u(s, 1.95, 0, Math.max(1, so - 2), Math.max(1, bo - 4), "i");
    } else if (o.type === "buet") {
      // Halvsirkler rundt et punkt foran tavla. Hver rad får så mange pulter som det er plass til.
      let igjen = n, rad = 0;
      while (igjen > 0 && rad < 12) {
        const r = 3.2 + rad * 1.6, antall = Math.min(igjen, Math.max(3, Math.floor(r * Math.PI * (120 / 180) / 1.25)));
        for (let i = 0; i < antall; i++) { const t = (30 + 120 * (antall === 1 ? .5 : i / (antall - 1))) * Math.PI / 180; s.push({ x: r * Math.cos(t) - .5, y: r * Math.sin(t), w: 1, h: .75, k: "b" + rad + "-" + i }); }
        igjen -= antall; rad++;
      }
    } else if (o.type === "ring") {
      const r = Math.max(2.2, n * 1.15 / (2 * Math.PI));
      for (let i = 0; i < n; i++) { const t = 2 * Math.PI * i / n - Math.PI / 2; s.push({ x: r * Math.cos(t) - .42, y: r * Math.sin(t), w: .85, h: .85, k: "r" + i }); }
    }
    return s;
  }
  // U-form: venstre side (si seter), bakrad (b), høyre side (si). Åpner seg mot tavla.
  function u(s, x0, y0, si, b, k) {
    for (let i = 0; i < si; i++) s.push({ x: x0, y: y0 + i * 1.05, w: .75, h: 1, k: k + "v" + i });
    for (let j = 0; j < b; j++) s.push({ x: x0 + .95 + j * 1.05, y: y0 + si * 1.05 + .15, w: 1, h: .75, k: k + "b" + j });
    for (let i = 0; i < si; i++) s.push({ x: x0 + .95 + b * 1.05 + .2, y: y0 + i * 1.05, w: .75, h: 1, k: k + "h" + i });
  }
  const PAD = .9, FORAN = 2.7;
  function lagRom(o, n, gamleTing, gammelW, gammelH) {
    const seter = lagSeter(o, Math.max(2, n + (o.type === "blokker" ? 0 : (o.ekstra || 0))));
    const minX = Math.min(...seter.map(q => q.x)), maxX = Math.max(...seter.map(q => q.x + q.w)), minY = Math.min(...seter.map(q => q.y)), maxY = Math.max(...seter.map(q => q.y + q.h));
    const W = Math.max(maxX - minX + 2 * PAD, 7), dx = (W - (maxX - minX)) / 2 - minX;
    seter.forEach(q => { q.x += dx; q.y += FORAN - minY; });
    const H = FORAN + (maxY - minY) + PAD + .4;
    let ting;
    if (gamleTing && gamleTing.length) {
      ting = gamleTing.map(t => { const n2 = Object.assign({}, t); n2.x = t.x / gammelW * W; n2.y = t.type === "laererpult" ? t.y : t.y / gammelH * H; return n2; });
      ting.forEach(t => { if (t.type === "laererpult") t.x = Math.max(.2, Math.min(W - t.w - .2, t.x)); else festTilVegg(t, W, H); });
    } else {
      ting = [
        { id: nyId(), type: "laererpult", x: (W - 2.1) / 2, y: .95, w: 2.1, h: .95 },
        { id: nyId(), type: "dor", x: W - .22, y: FORAN - 1.3, w: .22, h: 1.4 },
        { id: nyId(), type: "vindu", x: 0, y: 2.4, w: .12, h: Math.max(1.5, H - 3.4) }
      ];
    }
    return { o: o, W: W, H: H, seter: seter, ting: ting, egne: false };
  }
  // Dører og vinduer festes til nærmeste vegg.
  function festTilVegg(t, W, H) {
    const lengde = Math.max(t.w, t.h), tykk = t.type === "dor" ? .22 : .12, cx = t.x + t.w / 2, cy = t.y + t.h / 2;
    const avst = { venstre: cx, hoyre: W - cx, topp: cy, bunn: H - cy };
    const vegg = Object.keys(avst).reduce((a, b) => avst[a] <= avst[b] ? a : b);
    if (vegg === "venstre" || vegg === "hoyre") { t.w = tykk; t.h = Math.min(lengde, H); t.x = vegg === "venstre" ? 0 : W - tykk; t.y = Math.max(0, Math.min(H - t.h, cy - t.h / 2)); }
    else { t.h = tykk; t.w = Math.min(lengde, W); t.y = vegg === "topp" ? 0 : H - tykk; t.x = Math.max(0, Math.min(W - t.w, cx - t.w / 2)); }
  }

  // Avledede mål for det aktive rommet: sentrum, foran/bak, naboer.
  function beregn() {
    const rom = K().rom, s = rom.seter;
    s.forEach(q => { q.cx = q.x + q.w / 2; q.cy = q.y + q.h / 2; });
    const cy = s.map(q => q.cy), lo = s.length ? Math.min(...cy) : 0, hi = s.length ? Math.max(...cy) : 0;
    const forsteGrense = lo + (rom.o.forsteRader === 2 ? 1.75 : .45), bakGrense = hi - .45;
    const nb = s.map(() => []);
    for (let i = 0; i < s.length; i++) for (let j = i + 1; j < s.length; j++) if (naboer(s[i], s[j])) { nb[i].push(j); nb[j].push(i); }
    const pulter = rom.ting.filter(t => t.type === "laererpult").map(t => [t.x + t.w / 2, t.y + t.h / 2]);
    G = { s: s, nb: nb, lo: lo, hi: hi, forsteGrense: forsteGrense, bakGrense: bakGrense, pulter: pulter, L: Math.max(3, Math.hypot(rom.W, rom.H) * .55), foran: i => s[i].cy <= forsteGrense + 1e-6, bak: i => s[i].cy >= bakGrense - 1e-6, fn: i => hi > lo ? (s[i].cy - lo) / (hi - lo) : 0 };
    return G;
  }
  const avst = (a, b) => Math.hypot(a.cx - b.cx, a.cy - b.cy);
  function naboer(a, b) { return a.k === b.k || avst(a, b) <= 1.2 || (Math.abs(a.cy - b.cy) < .3 && Math.abs(a.cx - b.cx) <= 1.65); }
  const naer = (a, b) => avst(a, b) <= 2.3;
  function laererAvst(q) { return G.pulter.length ? Math.min(...G.pulter.map(([x, y]) => Math.hypot(q.cx - x, q.cy - y))) : 0; }
  function vedDorVindu(q) {
    return K().rom.ting.some(t => {
      if (t.type === "laererpult") return false;
      const nx = Math.max(t.x, Math.min(q.cx, t.x + t.w)), ny = Math.max(t.y, Math.min(q.cy, t.y + t.h)), d = Math.hypot(q.cx - nx, q.cy - ny);
      return t.type === "dor" ? d < 1.9 : d < 1.35;
    });
  }

  // ---------- Visning: rotasjon etter tavlevegg og lærerens visning ----------
  function vinkel() { return (VINKEL[K().rom.o.tavle || "topp"] + (ui.visning === "laerer" ? 180 : 0)) % 360; }
  function skjermMaal() { const r = K().rom, a = vinkel(); return a % 180 ? [r.H, r.W] : [r.W, r.H]; }
  function tilSkjerm(x, y, w, h) {
    const r = K().rom, W = r.W, H = r.H, a = vinkel();
    if (a === 0) return [x, y, w, h];
    if (a === 180) return [W - x - w, H - y - h, w, h];
    if (a === 90) return [H - y - h, x, h, w];
    return [y, W - x - w, h, w];
  }
  function fraSkjermDelta(dX, dY) { const a = vinkel(); return a === 0 ? [dX, dY] : a === 180 ? [-dX, -dY] : a === 90 ? [dY, -dX] : [-dY, dX]; }
  function P(x, y, w, h) {
    const [SW, SH] = skjermMaal(), [X, Y, Wd, Ht] = tilSkjerm(x, y, w, h);
    return "left:" + (X / SW * 100).toFixed(2) + "%;top:" + (Y / SH * 100).toFixed(2) + "%;width:" + (Wd / SW * 100).toFixed(2) + "%;height:" + (Ht / SH * 100).toFixed(2) + "%";
  }

  // ---------- Regler ----------
  // Samler alle reglene for den aktive klassen. Elever med merker som har en virkemåte, og parreglene.
  function reglene() {
    const k = K(), R = { ikke: [], langt: [], sammen: [], spre: [], sammenGr: [], foran: [], laerer: [], bak: [], alene: [], dv: [] };
    const finnes = id => k.elever.some(e => e.id === id);
    k.par.forEach(p => { if (finnes(p.a) && finnes(p.b) && R[p.type]) R[p.type].push([p.a, p.b, p]); });
    k.merker.forEach(m => {
      const med = k.elever.filter(e => e.merker.includes(m.id)).map(e => e.id);
      if (!med.length) return;
      if (m.virkning === "spre" && k.pref.spre && med.length > 1) R.spre.push({ m: m, med: med });
      else if (m.virkning === "sammen" && med.length > 1) R.sammenGr.push({ m: m, med: med });
      else if (m.virkning === "foran") med.forEach(id => R.foran.push([id, m]));
      else if (m.virkning === "laerer") med.forEach(id => R.laerer.push([id, m]));
      else if (m.virkning === "bak") med.forEach(id => R.bak.push([id, m]));
      else if (m.virkning === "alene") med.forEach(id => R.alene.push([id, m]));
      else if (m.virkning === "dorvindu") med.forEach(id => R.dv.push([id, m]));
    });
    return R;
  }
  function antallRegler(R) { return R.ikke.length + R.langt.length + R.sammen.length + R.spre.length + R.sammenGr.length + R.foran.length + R.laerer.length + R.bak.length + R.alene.length + R.dv.length; }
  const nb = (i, j) => G.nb[i].includes(j);

  // Kostnad for en plassering. pos: Map elevId → seteindeks, occ: array seteindeks → elevId|null.
  function kostnad(pos, occ, R, hist, forrige) {
    const k = K(), s = G.s; let c = 0;
    const S = id => pos.get(id);
    R.ikke.forEach(([a, b]) => { const A = S(a), B = S(b); if (A == null || B == null) return; if (nb(A, B)) c += 100; else if (naer(s[A], s[B])) c += 22; });
    R.langt.forEach(([a, b]) => { const A = S(a), B = S(b); if (A == null || B == null) return; const d = avst(s[A], s[B]); if (d < G.L) c += 70 * (1 - d / G.L); if (nb(A, B)) c += 60; });
    R.sammen.forEach(([a, b]) => { const A = S(a), B = S(b); if (A == null || B == null) return; if (!nb(A, B)) c += 60 + 4 * avst(s[A], s[B]); });
    R.spre.forEach(g => { for (let i = 0; i < g.med.length; i++) for (let j = i + 1; j < g.med.length; j++) { const A = S(g.med[i]), B = S(g.med[j]); if (A != null && B != null && nb(A, B)) c += 50; } });
    R.sammenGr.forEach(g => g.med.forEach(id => { const A = S(id); if (A == null) return; if (!G.nb[A].some(j => occ[j] && occ[j] !== id && g.med.includes(occ[j]))) c += 45; }));
    R.foran.forEach(([id]) => { const A = S(id); if (A != null && !G.foran(A)) c += 60 + 4 * (s[A].cy - G.lo); });
    R.bak.forEach(([id]) => { const A = S(id); if (A != null && !G.bak(A)) c += 40 + 3 * (G.hi - s[A].cy); });
    R.laerer.forEach(([id]) => { const A = S(id); if (A == null) return; const d = laererAvst(s[A]); if (d > 2.8) c += 40 + 6 * (d - 2.8); });
    R.alene.forEach(([id]) => { const A = S(id); if (A == null) return; G.nb[A].forEach(j => { if (occ[j]) c += 40; }); });
    R.dv.forEach(([id]) => { const A = S(id); if (A != null && vedDorVindu(s[A])) c += 35; });
    if (hist && hist.size) pos.forEach((A, id) => G.nb[A].forEach(j => { const o = occ[j]; if (o && o > id && hist.has(id + "|" + o)) c += 8; }));
    if (forrige) pos.forEach((A, id) => { if (forrige.get(id) === A) c += 40; });
    if (k.pref.fyllForfra) pos.forEach(A => { c += .6 * G.fn(A); });
    return c;
  }
  const parNokkel = (a, b) => a < b ? a + "|" + b : b + "|" + a;
  function signatur() { const r = K().rom; return r.seter.length + ":" + r.seter.map(q => q.x.toFixed(1) + "," + q.y.toFixed(1)).join(";"); }
  function naboparNaa() {
    const k = K(), ut = [];
    k.plass.forEach((id, i) => { if (!id) return; G.nb[i].forEach(j => { const o = k.plass[j]; if (o && id < o) ut.push(parNokkel(id, o)); }); });
    return ut;
  }

  // Stokk om: lager et nytt kart. Låste plasser står fast. Simulert nedkjøling med seks starter.
  function stokk() {
    const k = K(); beregn();
    if (!k.elever.length) { melding("Legg inn elevene først – bytt til «Liste»."); return false; }
    if (k.rom.seter.length < k.elever.length) { melding("Det er " + k.rom.seter.length + " pulter til " + k.elever.length + " elever. Trykk «Legg til pulter» først."); return false; }
    if (k.plass.some(Boolean)) {
      const fra = {}; k.plass.forEach((id, i) => { if (id) fra[id] = i; });
      k.historikk.unshift({ par: naboparNaa(), sete: fra, sig: signatur() });
      k.historikk = k.historikk.slice(0, 3);
    }
    const R = reglene();
    const hist = k.pref.unngaa ? new Set(k.historikk.flatMap(h => h.par)) : null;
    const siste = k.historikk[0], forrige = k.pref.alleFlytter && siste && siste.sig === signatur() ? new Map(Object.entries(siste.sete)) : null;
    const laste = new Map(); k.laast.forEach(i => { const id = k.plass[i]; if (id && elev(id)) laste.set(id, i); });
    const fri = k.rom.seter.map((_, i) => i).filter(i => !(k.laast.includes(i) && k.plass[i] && elev(k.plass[i])));
    const los = k.elever.map(e => e.id).filter(id => !laste.has(id));
    let best = null, bestC = Infinity;
    for (let start = 0; start < 6; start++) {
      const pl = fri.slice(); for (let i = pl.length - 1; i > 0; i--) { const j = tilf(i + 1); [pl[i], pl[j]] = [pl[j], pl[i]]; }
      const pos = new Map(laste), occ = k.rom.seter.map(() => null);
      laste.forEach((i, id) => { occ[i] = id; });
      los.forEach((id, i) => { pos.set(id, pl[i]); occ[pl[i]] = id; });
      const ledig = pl.slice(los.length);
      let c = kostnad(pos, occ, R, hist, forrige);
      const steg = 5000;
      for (let t = 0; t < steg && los.length; t++) {
        const T = 25 * Math.pow(.002, t / steg), a = los[tilf(los.length)];
        let bytt;
        if (ledig.length && tilf(4) === 0) {
          const li = tilf(ledig.length);
          bytt = () => { const gml = pos.get(a), ny = ledig[li]; pos.set(a, ny); occ[ny] = a; occ[gml] = null; ledig[li] = gml; };
        } else {
          const b = los[tilf(los.length)]; if (a === b) continue;
          bytt = () => { const x = pos.get(a), y = pos.get(b); pos.set(a, y); pos.set(b, x); occ[x] = b; occ[y] = a; };
        }
        bytt(); const nc = kostnad(pos, occ, R, hist, forrige);
        if (nc <= c || Math.random() < Math.exp((c - nc) / T)) c = nc; else bytt();
      }
      if (c < bestC) { bestC = c; best = new Map(pos); }
      if (bestC < 1) break;
    }
    k.plass = k.rom.seter.map(() => null); best.forEach((i, id) => { k.plass[i] = id; });
    return true;
  }

  // Status for hver regel: holdt / nesten / brutt, med forklaring i hele setninger.
  function regelStatus() {
    const k = K(), R = reglene(), s = G.s, pos = new Map(); k.plass.forEach((id, i) => { if (id) pos.set(id, i); });
    const n = id => esc(elev(id) ? elev(id).navn : "?"), ut = [], S = id => pos.get(id);
    const legg = (tekst, status, elever, forklaring, nokkel) => ut.push({ tekst: tekst, status: status, elever: elever, forklaring: forklaring || "", nokkel: nokkel });
    R.ikke.forEach(([a, b, p]) => { const A = S(a), B = S(b); const st = A == null || B == null ? "venter" : nb(A, B) ? "brutt" : naer(s[A], s[B]) ? "nesten" : "holdt"; legg("🚫 " + n(a) + " og " + n(b) + " sitter ikke ved siden av hverandre", st, [a, b], st === "brutt" ? n(a) + " og " + n(b) + " sitter ved siden av hverandre." : st === "nesten" ? n(a) + " og " + n(b) + " sitter rett foran, bak eller på skrå for hverandre." : "", "p" + k.par.indexOf(p)); });
    R.langt.forEach(([a, b, p]) => { const A = S(a), B = S(b); const st = A == null || B == null ? "venter" : avst(s[A], s[B]) < G.L * .6 ? "brutt" : "holdt"; legg("↔️ " + n(a) + " og " + n(b) + " sitter langt fra hverandre", st, [a, b], st === "brutt" ? n(a) + " og " + n(b) + " sitter ganske nær hverandre." : "", "p" + k.par.indexOf(p)); });
    R.sammen.forEach(([a, b, p]) => { const A = S(a), B = S(b); const st = A == null || B == null ? "venter" : nb(A, B) ? "holdt" : "brutt"; legg("🤝 " + n(a) + " og " + n(b) + " sitter ved siden av hverandre", st, [a, b], st === "brutt" ? n(a) + " og " + n(b) + " sitter ikke sammen." : "", "p" + k.par.indexOf(p)); });
    R.spre.forEach(g => { const brudd = []; for (let i = 0; i < g.med.length; i++) for (let j = i + 1; j < g.med.length; j++) { const A = S(g.med[i]), B = S(g.med[j]); if (A != null && B != null && nb(A, B)) brudd.push([g.med[i], g.med[j]]); } legg("🏷️ Elever med «" + esc(g.m.navn) + "» sitter spredt", brudd.length ? "brutt" : "holdt", brudd.flat(), brudd.map(([a, b]) => n(a) + " og " + n(b) + " sitter ved siden av hverandre.").join(" "), "m" + g.m.id); });
    R.sammenGr.forEach(g => { const alene = g.med.filter(id => { const A = S(id); return A != null && !G.nb[A].some(j => k.plass[j] && k.plass[j] !== id && g.med.includes(k.plass[j])); }); legg("🏷️ Elever med «" + esc(g.m.navn) + "» sitter sammen", alene.length ? "brutt" : "holdt", alene, alene.map(n).join(", ") + (alene.length ? " sitter ikke ved noen med samme merke." : ""), "m" + g.m.id); });
    const en = (liste, tekst, test, forkl) => liste.forEach(([id, m]) => { const A = S(id); const st = A == null ? "venter" : test(A) ? "holdt" : "brutt"; legg(tekst(n(id), m), st, [id], st === "brutt" ? forkl(n(id)) : "", "e" + id + m.id); });
    en(R.foran, (x) => "⬆️ " + x + " sitter foran", A => G.foran(A), x => x + " sitter ikke på " + (K().rom.o.forsteRader === 2 ? "de to fremste radene." : "den fremste raden."));
    en(R.laerer, (x) => "🧑‍🏫 " + x + " sitter nær læreren", A => laererAvst(s[A]) <= 3.2, x => x + " sitter langt fra lærerpulten.");
    en(R.bak, (x) => "⬇️ " + x + " sitter bakerst", A => G.bak(A), x => x + " sitter ikke på den bakerste raden.");
    en(R.alene, (x) => "🧍 " + x + " sitter alene", A => !G.nb[A].some(j => k.plass[j]), x => x + " har en sidemann.");
    en(R.dv, (x) => "🚪 " + x + " sitter borte fra dør og vindu", A => !vedDorVindu(s[A]), x => x + " sitter ved dør eller vindu.");
    return ut;
  }

  // ---------- Side ----------
  function side() {
    document.title = "Klassekart – " + (LV.config ? LV.config.navn : "Les verden");
    $("innhold").innerHTML = '<nav class="brodsmuler" aria-label="Brødsmuler"><a href="index.html">Forside</a> › <a href="laerer.html">For lærere</a> › Klassekart</nav>' +
      '<header class="sidehode kk-hode"><p class="overlinje">For lærere · i klasserommet</p><h1>🗺️ Klassekart</h1><p class="ingress">Legg inn elevene, gi dem merker og regler, og trykk «Stokk om». Verktøyet lager et kart som prøver å holde alle reglene. Bytt plasser, lås pulter og vis kartet på tavla. Ingenting lagres i nettleseren – lagre klassene som fil.</p></header>' +
      '<div class="kk-app" id="kk-app">' +
      '<div class="kk-topplinje"><label class="kk-klassevalg" for="kk-klasse"><span class="skjult-visuelt">Klasse</span><select id="kk-klasse"></select></label>' +
      '<div class="kk-bryter" role="group" aria-label="Visning"><button type="button" data-vis="kart">🗺️ Kart</button><button type="button" data-vis="liste">📋 Liste</button></div>' +
      '<span class="kk-fyll"></span><button type="button" class="knapp" id="kk-tavla">🖥️ Vis på tavla</button><button type="button" class="knapp" id="kk-skriv">🖨️ Skriv ut</button><button type="button" class="knapp" id="kk-klasser">🗂️ Klasser og fil</button></div>' +
      '<div id="kk-banner"></div>' +
      '<div class="kk-tavlelinje" id="kk-tavlelinje"></div>' +
      '<section class="kk-kartvis" id="kk-kartvis" aria-label="Klassekartet"><div id="kk-redigerpanel"></div><p class="kk-melding" id="kk-melding" role="status"></p><div id="kk-skuff"></div>' +
      '<div class="kk-romramme" id="kk-romramme"><div class="kk-rom" id="kk-rom"></div><div class="kk-popup" id="kk-popup" role="dialog" aria-modal="false" hidden></div></div>' +
      '<p class="kk-status" id="kk-status" aria-live="polite"></p><div class="kk-verktoy" id="kk-verktoy"></div><div id="kk-brudd"></div>' +
      '<p class="kk-hint" id="kk-hint">Trykk på en elev for merker og regler. Dra en elev til en annen pult for å bytte plass. «Stokk om» lager et nytt kart som prøver å holde alle reglene.</p></section>' +
      '<section class="kk-listevis" id="kk-listevis" aria-label="Elever og regler" hidden></section>' +
      "</div>" +
      '<section class="le-del" aria-labelledby="kk-th"><h2 id="kk-th">💡 Tips for alle oppsett</h2><ul class="kk-tips"><li><strong>Sikt mot tavla.</strong> Ingen skal måtte vri seg for å se tavla eller skjermen.</li><li><strong>Frie gangveier.</strong> Hold veien til døra, søppelkassa og hyllene bred nok, så det ikke blir kø.</li><li><strong>Tenk gjennom støtteplassene.</strong> Elever som trenger det, bør sitte nær der du underviser og borte fra dør og vinduer. Bruk merker som er «kun for lærer», så vises de ikke på tavla eller på utskriften.</li><li><strong>Velg oppsett etter mål.</strong> Grupper fungerer best for samarbeid, rader eller hestesko best for tavleundervisning og samtale. Når oppsettet passer måten elevene jobber på, går overgangene lettere, og det blir mindre uro.</li><li><strong>Bytt jevnlig.</strong> Slå på «Unngå naboer fra de tre siste kartene», så får elevene nye sidemenn hver gang du stokker om.</li></ul>' +
      '<div class="sg-tabell-wrap" tabindex="0" role="region" aria-label="Oversikt over oppsett"><table class="sg-tabell kk-oversikt"><caption class="skjult-visuelt">Oversikt over oppsett</caption><thead><tr><th scope="col">Oppsett</th><th scope="col">Best til</th><th scope="col">Fordeler</th><th scope="col">Ulemper</th></tr></thead><tbody>' + Object.values(OPPSETT).map(v => '<tr><th scope="row">' + v.ikon + " " + esc(v.navn) + "</th><td>" + esc(v.best) + "</td><td>" + esc(v.pluss) + "</td><td>" + esc(v.minus) + "</td></tr>").join("") + "</tbody></table></div></section>" +
      '<dialog class="kk-dialog" id="kk-dialog" aria-labelledby="kk-dialog-tittel"></dialog><input type="file" id="kk-fil" accept=".json,application/json" class="skjult-visuelt" tabindex="-1" aria-hidden="true">';
    data = { klasser: [eksempelKlasse()], aktiv: 0 };
    beregn(); stokk(); endret = false;
    kobleHendelser();
    tegnAlt();
  }

  // ---------- Tegning ----------
  let status = [];
  function tegnAlt() {
    beregn(); status = regelStatus();
    tegnTopp(); tegnBanner();
    $("kk-kartvis").hidden = ui.vis !== "kart"; $("kk-listevis").hidden = ui.vis !== "liste";
    if (ui.vis === "kart") { tegnRedigerpanel(); tegnSkuff(); tegnKart(); tegnStatus(); tegnVerktoy(); tegnBrudd(); tegnPopup(); }
    else tegnListe();
  }
  function tegnTopp() {
    $("kk-klasse").innerHTML = data.klasser.map((k, i) => '<option value="' + i + '"' + (i === data.aktiv ? " selected" : "") + ">" + esc(k.navn) + " (" + k.elever.length + ")</option>").join("");
    document.querySelectorAll(".kk-bryter [data-vis]").forEach(b => b.setAttribute("aria-pressed", b.dataset.vis === ui.vis));
    $("kk-tavlelinje").innerHTML = ui.tavle ? '<strong>' + esc(K().navn) + '</strong><span class="kk-fyll"></span><button type="button" class="knapp" data-v="skjul" aria-pressed="' + ui.skjulMerker + '">🙈 Skjul merker</button><button type="button" class="knapp" data-v="snu" aria-pressed="' + (ui.visning === "laerer") + '">🔄 Snu kartet</button><button type="button" class="knapp" data-v="lukktavle">✕ Lukk</button>' : document.body.classList.contains("kk-utskrift") ? "<strong>" + esc(K().navn) + "</strong>" : "";
  }
  function tegnBanner() {
    const k = K();
    $("kk-banner").innerHTML = k.eksempel && ui.banner ? '<div class="kk-banner"><p><strong>Dette er en eksempelklasse med oppdiktede navn.</strong> Prøv «Stokk om», trykk på en elev, eller bytt til «Liste». Ingenting lagres i nettleseren – når du lager din egen klasse, lagrer du den som fil.</p><p class="mu-knapper"><button type="button" class="knapp hoved" data-b="egen">✨ Start min egen klasse</button><button type="button" class="knapp liten" data-b="lukk" aria-label="Skjul meldingen">✕</button></p></div>' : "";
  }
  function numre() { const m = new Map(); K().elever.slice().sort(sorter).forEach((e, i) => m.set(e.id, i + 1)); return m; }
  const offentlig = () => ui.tavle || document.body.classList.contains("kk-utskrift");
  function synligeMerker(e) { return ui.skjulMerker ? [] : e.merker.map(merke).filter(m => m && !(m.kunLaerer && offentlig())); }
  function bruddPerElev() { const m = new Map(); status.forEach(r => { if (r.status === "brutt") r.elever.forEach(id => m.set(id, (m.get(id) || 0) + 1)); }); return m; }

  function tegnKart() {
    const k = K(), r = k.rom, [SW, SH] = skjermMaal(), num = numre(), brudd = bruddPerElev(), off = offentlig();
    let h = '<div class="kk-flate" style="aspect-ratio:' + SW.toFixed(2) + " / " + SH.toFixed(2) + '">';
    // Fremste rad(er)
    const fr = r.seter.filter((q, i) => G.foran(i));
    if (fr.length && fr.length < r.seter.length) {
      const x0 = Math.min(...fr.map(q => q.x)) - .25, x1 = Math.max(...fr.map(q => q.x + q.w)) + .25, y0 = Math.min(...fr.map(q => q.y)) - .3, y1 = Math.max(...fr.map(q => q.y + q.h)) + .2;
      h += '<div class="kk-sone" style="' + P(x0, y0, x1 - x0, y1 - y0) + '"><span>' + (r.o.forsteRader === 2 ? "Fremste rader" : "Fremste rad") + "</span></div>";
    }
    h += '<div class="kk-tavle" style="' + P(r.W * .2, .15, r.W * .6, .4) + '"><span>Tavle</span></div>';
    r.ting.forEach((t, ti) => {
      const kl = "kk-ting kk-" + t.type + (ui.redigerer && ui.valgt && ui.valgt.t === ti ? " kk-valgt" : ""), inn = t.type === "laererpult" ? "Lærer" : t.type === "dor" ? "🚪" : "";
      const navn = { laererpult: "Lærerpult", dor: "Dør", vindu: "Vindu" }[t.type];
      h += ui.redigerer ? '<button type="button" class="' + kl + '" data-t="' + ti + '" style="' + P(t.x, t.y, t.w, t.h) + '" aria-label="' + navn + '"><span aria-hidden="true">' + inn + "</span></button>" : '<div class="' + kl + '" style="' + P(t.x, t.y, t.w, t.h) + '" aria-hidden="true"><span>' + inn + "</span></div>";
    });
    r.seter.forEach((q, i) => {
      const id = k.plass[i], e = id && elev(id), laast = k.laast.includes(i);
      const [, , sw, sh] = tilSkjerm(q.x, q.y, q.w, q.h);
      let kl = "kk-sete" + (e ? "" : " kk-ledig") + (sh > sw * 1.15 ? " kk-hoy" : "") + (laast ? " kk-laast" : "") + (e && e.fravaer ? " kk-fravaer" : "");
      if (ui.redigerer && ui.valgt && ui.valgt.s === i) kl += " kk-valgt";
      if (!ui.redigerer && e && ui.popup === id) kl += " kk-valgt";
      if (ui.plukk && e && ui.plukk.a === id) kl += " kk-kilde";
      if (ui.plukk || ui.skuffValgt) kl += " kk-plukkbar";
      let inn = "", etikett = "";
      if (e) {
        const nr = num.get(id), navn = esc(e.navn);
        inn = '<span class="kk-navn">' + (ui.pultTekst === "nummer" ? nr : ui.pultTekst === "begge" ? '<small>' + nr + "</small> " + navn : navn) + "</span>";
        const mk = synligeMerker(e);
        if (mk.length) inn += '<span class="kk-merker" aria-hidden="true">' + mk.slice(0, 4).map(m => '<i style="--mf:' + esc(m.farge) + '" title="' + esc(m.navn) + '">' + esc(m.kort || "") + "</i>").join("") + "</span>";
        if (e.fravaer) inn += '<span class="kk-fravaertekst" aria-hidden="true">Fravær</span>';
        if (!off && brudd.get(id)) inn += '<b class="kk-bruddmerke" aria-hidden="true">' + brudd.get(id) + "</b>";
        etikett = e.navn + (ui.pultTekst !== "navn" ? ", nummer " + nr : "") + (laast ? ", låst" : "") + (e.fravaer ? ", fraværende i dag" : "") + (!off && mk.length ? ", merker: " + mk.map(m => m.navn).join(", ") : "") + (!off && brudd.get(id) ? ", " + brudd.get(id) + (brudd.get(id) === 1 ? " regel brutt" : " regler brutt") : "");
      } else { inn = '<span class="kk-navn kk-ledigtekst">' + (ui.redigerer ? "Pult" : "Ledig") + "</span>"; etikett = "Ledig pult"; }
      if (laast) inn += '<i class="kk-lasikon" aria-hidden="true">🔒</i>';
      h += '<button type="button" class="' + kl + '" data-i="' + i + '" style="' + P(q.x, q.y, q.w, q.h) + '" aria-label="' + esc(etikett) + '"' + (e ? ' aria-haspopup="dialog"' : "") + ">" + inn + "</button>";
    });
    h += "</div>";
    $("kk-rom").innerHTML = h;
    $("kk-rom").classList.toggle("kk-redigerer", ui.redigerer);
    $("kk-rom").dataset.vinkel = vinkel();
  }

  function tegnStatus() {
    const k = K();
    let t = "";
    if (ui.plukk) t = ui.plukk.type === "flytt" ? "Trykk på pulten der <strong>" + esc(elev(ui.plukk.a).navn) + "</strong> skal sitte. Esc avbryter." : "Trykk på den andre eleven (" + PARTYPE[ui.plukk.ptype].ikon + " " + esc(PARTYPE[ui.plukk.ptype].navn.toLowerCase()) + " som <strong>" + esc(elev(ui.plukk.a).navn) + "</strong>). Esc avbryter.";
    else if (ui.skuffValgt) t = "Trykk på pulten der <strong>" + esc(elev(ui.skuffValgt).navn) + "</strong> skal sitte. Esc avbryter.";
    else if (ui.redigerer) t = "Dra pulter, tavla, lærerpulten, dører og vinduer dit de står i rommet ditt. Trykk på noe for å velge det – da kan du flytte det med piltastene eller fjerne det.";
    else if (!k.plass.some(Boolean)) t = k.elever.length ? "Trykk «Stokk om» for å lage et kart." : "Legg inn elevene under «Liste» først.";
    else {
      const aktive = status.filter(r => r.status !== "venter"), holdt = aktive.filter(r => r.status === "holdt").length, nesten = aktive.filter(r => r.status === "nesten").length;
      const deler = [aktive.length ? (holdt + nesten === aktive.length && !nesten ? (aktive.length === 1 ? "✔ Regelen er oppfylt" : "✔ Alle " + aktive.length + " reglene er oppfylt") : "⚠️ " + holdt + " av " + aktive.length + " regler oppfylt" + (nesten ? " (" + nesten + " nesten)" : "")) : "Ingen regler ennå"];
      if (k.laast.length) deler.push(k.laast.length + " låst");
      const fr = k.elever.filter(e => e.fravaer).length; if (fr) deler.push(fr + " fraværende i dag");
      const ledige = k.rom.seter.length - k.plass.filter(Boolean).length; if (ledige) deler.push(ledige + (ledige === 1 ? " ledig pult" : " ledige pulter"));
      t = deler.join(" · ");
    }
    $("kk-status").innerHTML = t;
    $("kk-status").classList.toggle("kk-plukkstatus", !!(ui.plukk || ui.skuffValgt));
  }
  function tegnVerktoy() {
    const k = K();
    if (ui.redigerer) { $("kk-verktoy").innerHTML = '<button type="button" class="knapp" data-v="angre"' + (angre.length ? "" : " disabled") + '>↶ Angre</button><button type="button" class="knapp hoved" data-v="ferdig">✔ Ferdig med rommet</button>'; return; }
    const tomme = k.rom.seter.filter((q, i) => !k.plass[i]).length, mangler = k.elever.length - k.rom.seter.length;
    $("kk-verktoy").innerHTML = '<button type="button" class="knapp" data-v="angre"' + (angre.length ? "" : " disabled") + ' title="Ctrl + Z">↶ Angre</button>' +
      '<button type="button" class="knapp hoved kk-stokk" data-v="stokk">🔀 Stokk om</button>' +
      (mangler > 0 ? '<button type="button" class="knapp hoved" data-v="leggtil">➕ Legg til ' + mangler + (mangler === 1 ? " pult" : " pulter") + "</button>" : "") +
      (tomme > 0 && k.plass.some(Boolean) ? '<button type="button" class="knapp" data-v="fjerntomme">🗑️ Fjern ' + tomme + (tomme === 1 ? " tom pult" : " tomme pulter") + "</button>" : "") +
      '<span class="kk-segment" role="group" aria-label="Pultene viser"><span>Pultene viser</span>' + [["navn", "Navn"], ["nummer", "Nummer"], ["begge", "Begge"]].map(([v, t]) => '<button type="button" data-tekst="' + v + '" aria-pressed="' + (ui.pultTekst === v) + '">' + t + "</button>").join("") + "</span>" +
      '<button type="button" class="knapp" data-v="skjul" aria-pressed="' + ui.skjulMerker + '">🙈 Skjul merker</button>' +
      '<button type="button" class="knapp" data-v="snu" aria-pressed="' + (ui.visning === "laerer") + '" title="Elevenes visning har tavla der du har satt den. Lærerens visning snur kartet.">🔄 Lærerens visning</button>' +
      '<button type="button" class="knapp" data-v="rediger">✏️ Endre rommet</button>';
  }
  function tegnBrudd() {
    const b = status.filter(r => r.status === "brutt" || r.status === "nesten");
    $("kk-brudd").innerHTML = b.length && K().plass.some(Boolean) && !ui.redigerer ? '<details class="kk-bruddboks"><summary>⚠️ ' + b.length + (b.length === 1 ? " regel er" : " regler er") + " ikke helt oppfylt – se hvilke</summary><ul>" + b.map(r => "<li>" + r.forklaring + (r.status === "nesten" ? " <em>(nesten oppfylt)</em>" : "") + "</li>").join("") + '</ul><p class="rv-merk">Prøv «Stokk om» én gang til, flytt elever selv, eller gi mer plass: legg til pulter eller fjern noen regler. Noen kombinasjoner av regler går ikke å oppfylle samtidig.</p></details>' : "";
  }
  function tegnSkuff() {
    const k = K(), har = new Set(k.plass.filter(Boolean)), uten = k.elever.filter(e => !har.has(e.id)).sort(sorter);
    $("kk-skuff").innerHTML = uten.length && k.plass.some(Boolean) ? '<div class="kk-skuff"><strong>Trenger pult (' + uten.length + "):</strong> " + uten.map(e => '<button type="button" class="kk-chip' + (ui.skuffValgt === e.id ? " kk-valgt" : "") + '" data-skuff="' + e.id + '" aria-pressed="' + (ui.skuffValgt === e.id) + '">' + esc(e.navn) + "</button>").join("") + ' <span class="rv-merk">Trykk på et navn og så på en pult.</span></div>' : "";
  }

  // ---------- Elevkortet ----------
  function tegnPopup() {
    const pop = $("kk-popup"), k = K();
    if (!ui.popup || ui.redigerer || !elev(ui.popup) || ui.tavle) { pop.hidden = true; pop.innerHTML = ""; return; }
    const e = elev(ui.popup), sete = k.plass.indexOf(e.id), laast = sete >= 0 && k.laast.includes(sete);
    const mine = k.par.map((p, i) => [p, i]).filter(([p]) => p.a === e.id || p.b === e.id);
    const vMerker = e.merker.map(merke).filter(Boolean);
    pop.setAttribute("aria-label", "Elevkort for " + e.navn);
    pop.innerHTML = '<div class="kk-popup-topp"><h2>' + esc(e.navn) + '</h2><button type="button" class="kk-lukk" data-p="lukk" aria-label="Lukk elevkortet">✕</button></div>' +
      '<p class="kk-popup-under">' + (vMerker.length ? vMerker.map(m => esc(m.navn)).join(" · ") : "Ingen merker") + (laast ? " · låst" : "") + (e.fravaer ? " · fraværende" : "") + "</p>" +
      '<div class="kk-chips" role="group" aria-label="Merker">' + k.merker.map(m => '<button type="button" class="kk-merkeknapp" data-p="merke" data-m="' + m.id + '" aria-pressed="' + e.merker.includes(m.id) + '" style="--mf:' + esc(m.farge) + '" title="' + esc(VIRKNING[m.virkning].tekst) + '">' + esc(m.navn) + (m.kunLaerer ? ' <span aria-label="kun for lærer" title="Kun for lærer">👁️‍🗨️</span>' : "") + "</button>").join("") + '<button type="button" class="kk-merkeknapp kk-ny" data-p="nyttmerke">+ nytt merke</button></div>' +
      '<div class="kk-popup-brytere">' + (sete >= 0 ? '<label class="kk-bryterfelt"><input type="checkbox" data-p="laas"' + (laast ? " checked" : "") + "> 🔒 Lås pulten</label>" : "") + '<label class="kk-bryterfelt"><input type="checkbox" data-p="fravaer"' + (e.fravaer ? " checked" : "") + "> Fraværende i dag</label></div>" +
      '<h3 class="kk-popup-del">Parregler</h3>' + (mine.length ? '<ul class="kk-parliste">' + mine.map(([p, i]) => { const a = elev(p.a === e.id ? p.b : p.a); return "<li>" + PARTYPE[p.type].ikon + " " + esc(PARTYPE[p.type].navn) + ": <strong>" + esc(a ? a.navn : "?") + '</strong> <button type="button" class="kk-x" data-p="slettpar" data-par="' + i + '" aria-label="Fjern regelen">✕</button></li>'; }).join("") + "</ul>" : "") +
      '<div class="kk-popup-knapper">' + Object.entries(PARTYPE).map(([t, v]) => '<button type="button" class="knapp liten" data-p="par" data-type="' + t + '">' + v.ikon + " " + esc(v.knapp) + "</button>").join("") + "</div>" +
      '<div class="kk-popup-knapper kk-popup-bunn"><button type="button" class="knapp liten" data-p="flytt">↪️ Flytt til en annen pult …</button>' + (sete >= 0 ? '<button type="button" class="knapp liten" data-p="tilskuff">Ta bort fra pulten</button>' : "") + "</div>";
    pop.hidden = false;
    // Plasser kortet ved pulten
    const ramme = $("kk-romramme"), pult = sete >= 0 ? $("kk-rom").querySelector('.kk-sete[data-i="' + sete + '"]') : null;
    if (matchMedia("(max-width: 640px)").matches || !pult) { pop.style.left = ""; pop.style.top = ""; pop.classList.add("kk-popup-bunnark"); return; }
    pop.classList.remove("kk-popup-bunnark");
    const rr = ramme.getBoundingClientRect(), pr = pult.getBoundingClientRect(), bw = pop.offsetWidth, bh = pop.offsetHeight;
    let x = pr.left - rr.left + pr.width / 2 - bw / 2, y = pr.bottom - rr.top + 8;
    if (y + bh > rr.height + 120 && pr.top - rr.top - bh - 8 > 0) y = pr.top - rr.top - bh - 8;
    x = Math.max(0, Math.min(rr.width - bw, x));
    pop.style.left = x + "px"; pop.style.top = Math.max(0, y) + "px";
  }

  // ---------- Listevisning ----------
  const PREF = {
    spre: ["Spre merkede elever", "Elever med merker som «spre ut» – for eksempel «Prater lett» – sitter ikke ved siden av hverandre."],
    unngaa: ["Unngå naboer fra de tre siste kartene", "Ser på de tre siste kartene du har stokket fram, så elevene får nye sidemenn."],
    alleFlytter: ["Alle bytter plass", "Ingen får den samme pulten som på forrige kart."],
    fyllForfra: ["Fyll forfra", "Ledige pulter havner bakerst. Slått av: de ledige pultene spres i rommet."]
  };
  function tegnListe() {
    const k = K(), num = numre(), elevene = k.elever.slice().sort(sorter), fr = k.elever.filter(e => e.fravaer).length;
    const navn = id => esc(elev(id) ? elev(id).navn : "?");
    let h = '<div class="kk-listegrid"><section class="kk-panel" aria-labelledby="kk-elevh"><h2 id="kk-elevh">Elever</h2>' +
      '<p class="rv-merk">' + k.elever.length + " elever · " + k.rom.seter.length + " pulter" + (fr ? " · " + fr + " fraværende i dag" : "") + "</p>" +
      '<div class="kk-leggtil"><label for="kk-nye" class="skjult-visuelt">Nye elever</label><textarea id="kk-nye" rows="2" spellcheck="false" placeholder="Skriv et navn, eller lim inn hele lista – ett navn per linje"></textarea><button type="button" class="knapp hoved" data-l="legg">Legg til</button></div>' +
      '<p class="mu-knapper"><button type="button" class="knapp liten" data-l="importer">📄 Importer fil (CSV eller tekst)</button>' + (fr ? '<button type="button" class="knapp liten" data-l="fravaerav">Nullstill fravær</button>' : "") + (k.elever.length ? '<span class="rv-merk">Sortert A–Å</span>' : "") + "</p>";
    h += elevene.length ? '<ol class="kk-elevliste">' + elevene.map(e => {
      const mine = k.par.map((p, i) => [p, i]).filter(([p]) => p.a === e.id || p.b === e.id);
      return '<li class="kk-elevrad"><div class="kk-elevtopp"><span class="kk-nr">' + num.get(e.id) + "</span>" +
        (ui.rediger === e.id ? '<label class="skjult-visuelt" for="kk-nyttnavn">Nytt navn</label><input id="kk-nyttnavn" class="kk-navnfelt" value="' + esc(e.navn) + '" maxlength="40"><button type="button" class="knapp liten" data-l="lagrenavn" data-e="' + e.id + '">Lagre</button>' :
          '<strong class="kk-elevnavn">' + esc(e.navn) + '</strong><button type="button" class="kk-ikonknapp" data-l="endre" data-e="' + e.id + '" aria-label="Gi ' + esc(e.navn) + ' nytt navn">✎</button><button type="button" class="kk-ikonknapp" data-l="slett" data-e="' + e.id + '" aria-label="Slett ' + esc(e.navn) + '">✕</button>') + "</div>" +
        '<div class="kk-chips" role="group" aria-label="Merker for ' + esc(e.navn) + '">' + k.merker.map(m => '<button type="button" class="kk-merkeknapp" data-l="merke" data-e="' + e.id + '" data-m="' + m.id + '" aria-pressed="' + e.merker.includes(m.id) + '" style="--mf:' + esc(m.farge) + '">' + esc(m.navn) + "</button>").join("") +
        '<button type="button" class="kk-merkeknapp kk-fravaerknapp" data-l="fravaer" data-e="' + e.id + '" aria-pressed="' + e.fravaer + '">Fravær</button></div>' +
        '<div class="kk-parrad">' + mine.map(([p, i]) => { const a = p.a === e.id ? p.b : p.a; return '<span class="kk-parchip">' + PARTYPE[p.type].ikon + " " + esc(PARTYPE[p.type].navn) + ": " + navn(a) + '<button type="button" class="kk-x" data-l="slettpar" data-par="' + i + '" aria-label="Fjern regelen ' + esc(PARTYPE[p.type].navn) + " med " + navn(a) + '">✕</button></span>'; }).join("") +
        (ui.nyParFor === e.id ? '<span class="kk-nypar"><label class="skjult-visuelt" for="kk-partype">Type regel</label><select id="kk-partype">' + Object.entries(PARTYPE).map(([t, v]) => '<option value="' + t + '">' + v.ikon + " " + esc(v.navn) + "</option>").join("") + '</select><label class="skjult-visuelt" for="kk-parelev">Elev</label><select id="kk-parelev">' + elevene.filter(x => x.id !== e.id).map(x => '<option value="' + x.id + '">' + esc(x.navn) + "</option>").join("") + '</select><button type="button" class="knapp liten" data-l="lagrepar" data-e="' + e.id + '">Legg til</button><button type="button" class="knapp liten" data-l="avbrytpar">Avbryt</button></span>' : '<button type="button" class="kk-lenkeknapp" data-l="nypar" data-e="' + e.id + '">+ parregel</button>') +
        "</div></li>";
    }).join("") + "</ol>" : '<p class="kk-tom">Ingen elever ennå. Skriv eller lim inn navnene over.</p>';
    h += "</section>";
    // Regler, innstillinger og merker
    h += '<section class="kk-panel" aria-labelledby="kk-regelh"><h2 id="kk-regelh">Regler</h2><p class="rv-merk">«Stokk om» prøver å holde alle disse.</p>' +
      (status.length ? '<ul class="kk-regelliste">' + status.map(r => '<li><span>' + r.tekst + '</span><span class="kk-st kk-st-' + r.status + '">' + { holdt: "Holdt", nesten: "Nesten", brutt: "Brutt", venter: "Ikke plassert" }[r.status] + "</span></li>").join("") + "</ul>" : '<p class="kk-tom">Ingen regler ennå. Gi elevene merker, eller legg til parregler.</p>') +
      '<h3>Når du stokker om</h3><div class="kk-prefs">' + Object.entries(PREF).map(([p, [t, b]]) => '<label class="kk-pref"><input type="checkbox" data-pref="' + p + '"' + (k.pref[p] ? " checked" : "") + "><span><strong>" + t + "</strong><small>" + b + (p === "unngaa" ? " (" + k.historikk.length + (k.historikk.length === 1 ? " kart" : " kart") + " i historikken)" : "") + "</small></span></label>").join("") + "</div>" +
      '<h3>Merker</h3><ul class="kk-merkeliste">' + k.merker.map(m => { const ant = k.elever.filter(e => e.merker.includes(m.id)).length; return '<li><i class="kk-prikk" style="--mf:' + esc(m.farge) + '" aria-hidden="true">' + esc(m.kort || "") + "</i><span><strong>" + esc(m.navn) + "</strong><small>" + esc(VIRKNING[m.virkning].navn) + (m.kunLaerer ? " · kun for lærer" : "") + " · " + ant + (ant === 1 ? " elev" : " elever") + '</small></span><button type="button" class="kk-ikonknapp" data-l="endremerke" data-m="' + m.id + '" aria-label="Endre merket ' + esc(m.navn) + '">✎</button><button type="button" class="kk-ikonknapp" data-l="slettmerke" data-m="' + m.id + '" aria-label="Slett merket ' + esc(m.navn) + '">✕</button></li>'; }).join("") + "</ul>" +
      (ui.merkeSkjema ? merkeSkjema() : '<p><button type="button" class="knapp liten" data-l="nyttmerke">+ Nytt merke</button></p>') +
      "</section></div>";
    $("kk-listevis").innerHTML = h;
  }
  function merkeSkjema() {
    const s = ui.merkeSkjema, m = s.id ? merke(s.id) : null, v = s.virkning || (m ? m.virkning : "merke"), f = s.farge || (m ? m.farge : FARGER[tilf(FARGER.length)]);
    s.virkning = v; s.farge = f;
    return '<div class="kk-merkeskjema" role="group" aria-labelledby="kk-msh"><h4 id="kk-msh">' + (m ? "Endre merket" : "Nytt merke") + (s.forElev && elev(s.forElev) ? " – gis til " + esc(elev(s.forElev).navn) : "") + "</h4>" +
      '<label class="cs-felt" for="kk-mnavn">Navn<input id="kk-mnavn" maxlength="30" value="' + esc(m ? m.navn : (s.navn || "")) + '" placeholder="For eksempel «Leser høyt» eller «Hjelper»"></label>' +
      '<fieldset class="kk-virkninger"><legend>Hva merket gjør</legend>' + Object.entries(VIRKNING).map(([k2, w]) => '<label><input type="radio" name="kk-virk" value="' + k2 + '"' + (k2 === v ? " checked" : "") + "> " + esc(w.navn) + "</label>").join("") + '</fieldset><p class="rv-merk" id="kk-virktekst">' + esc(VIRKNING[v].tekst) + "</p>" +
      '<fieldset class="kk-farger"><legend>Farge</legend>' + FARGER.map((c, i) => '<label><input type="radio" name="kk-farge" value="' + c + '"' + (c === f ? " checked" : "") + ' aria-label="' + FARGENAVN[i] + '"><span style="--mf:' + c + '" aria-hidden="true"></span></label>').join("") + "</fieldset>" +
      '<label class="kk-bryterfelt"><input type="checkbox" id="kk-mkun"' + (m ? (m.kunLaerer ? " checked" : "") : (s.kunLaerer === false ? "" : " checked")) + "> Kun for lærer – skjules på tavla og på utskrift</label>" +
      '<label class="cs-felt kk-kortfelt" for="kk-mkort">På pulten (valgfritt, maks 2 tegn – for eksempel 💬 eller ★)<input id="kk-mkort" maxlength="4" value="' + esc(m ? m.kort : "") + '"></label>' +
      '<p class="mu-knapper"><button type="button" class="knapp hoved" data-l="lagremerke">' + (m ? "Lagre" : "Lag merket") + '</button><button type="button" class="knapp" data-l="avbrytmerke">Avbryt</button></p><p class="rv-feil" id="kk-mfeil" role="alert"></p></div>';
  }

  // ---------- Redigering av rommet ----------
  function tegnRedigerpanel() {
    const p = $("kk-redigerpanel");
    if (!ui.redigerer) { p.innerHTML = ""; return; }
    const k = K(), r = k.rom, o = r.o, v = OPPSETT[o.type] || OPPSETT.par, tomme = r.seter.filter((q, i) => !k.plass[i]).length, mangler = k.elever.length - r.seter.length;
    const valgt = ui.valgt ? (ui.valgt.s != null ? "Pult" + (k.plass[ui.valgt.s] ? " (" + esc(elev(k.plass[ui.valgt.s]).navn) + ")" : "") : { laererpult: "Lærerpult", dor: "Dør", vindu: "Vindu" }[(r.ting[ui.valgt.t] || {}).type]) : "";
    p.innerHTML = '<div class="kk-redigerpanel"><h2 class="kk-rp-tittel">✏️ Endre rommet</h2>' +
      '<div class="kk-rad"><span class="kk-etikett">Start fra</span><div class="kk-oppsettknapper">' + Object.entries(OPPSETT).map(([t, x]) => '<button type="button" data-r="oppsett" data-type="' + t + '" aria-pressed="' + (t === o.type && !r.egne) + '" title="' + esc(x.navn) + '"><span aria-hidden="true">' + x.ikon + "</span> " + esc(x.kort) + "</button>").join("") + "</div></div>" +
      '<div class="kk-typeinfo"><p><strong>' + v.ikon + " " + esc(v.navn) + (r.egne ? " (endret av deg)" : "") + ":</strong> " + esc(v.best) + '</p><p><span class="kk-pluss">＋</span> ' + esc(v.pluss) + ' <span class="kk-minus">−</span> ' + esc(v.minus) + "</p></div>" +
      '<div class="kk-tall" id="kk-param">' + parametre(o) + "</div>" +
      '<details class="kk-hjelp"><summary>🤔 Hjelp meg å velge oppsett</summary><div class="kk-tall"><label class="cs-felt" for="kk-q-pult">Hva slags pulter har du?<select id="kk-q-pult"><option value="enkel">Enkeltpulter</option><option value="to">Bord for to</option><option value="gruppe">Grupper / runde bord</option><option value="stoler">Bare stoler</option></select></label>' +
      '<label class="cs-felt" for="kk-q-stil">Hvordan underviser du mest?<select id="kk-q-stil"><option value="blanding">En blanding</option><option value="gruppe">Mye gruppearbeid</option><option value="tavle">Mye tavleundervisning og prøver</option><option value="samtale">Mye klassesamtale</option></select></label></div><p id="kk-forslag" class="kk-forslag" aria-live="polite"></p></details>' +
      '<div class="kk-rad"><span class="kk-etikett">Legg til</span><button type="button" class="knapp liten" data-r="pult">➕ Pult</button><button type="button" class="knapp liten" data-r="dor">🚪 Dør</button><button type="button" class="knapp liten" data-r="vindu">🪟 Vindu</button>' + (r.ting.some(t => t.type === "laererpult") ? "" : '<button type="button" class="knapp liten" data-r="laererpult">🧑‍🏫 Lærerpult</button>') + (mangler > 0 ? '<button type="button" class="knapp liten hoved" data-v="leggtil">➕ ' + mangler + " pulter til</button>" : "") + (tomme > 0 ? '<button type="button" class="knapp liten" data-v="fjerntomme">🗑️ Fjern ' + tomme + (tomme === 1 ? " tom pult" : " tomme pulter") + "</button>" : "") + "</div>" +
      '<div class="kk-rad"><span class="kk-etikett">Tavla på</span><span class="kk-segment" role="group" aria-label="Tavla står på">' + Object.entries(VEGG).map(([w, t]) => '<button type="button" data-r="tavle" data-vegg="' + w + '" aria-pressed="' + ((o.tavle || "topp") === w) + '">' + t + "</button>").join("") + "</span>" +
      '<span class="kk-etikett">Fremste rader</span><span class="kk-segment" role="group" aria-label="Antall fremste rader">' + [1, 2].map(n => '<button type="button" data-r="forste" data-n="' + n + '" aria-pressed="' + ((o.forsteRader || 1) === n) + '">' + n + "</button>").join("") + "</span></div>" +
      '<div class="kk-rad"><span class="kk-etikett">Romstørrelse</span><span class="kk-steg">Bredde langs tavla <button type="button" data-r="str" data-d="w-" aria-label="Smalere rom">−</button><output>' + Math.round(r.W) + '</output><button type="button" data-r="str" data-d="w+" aria-label="Bredere rom">+</button></span><span class="kk-steg">Dybde <button type="button" data-r="str" data-d="h-" aria-label="Kortere rom">−</button><output>' + Math.round(r.H) + '</output><button type="button" data-r="str" data-d="h+" aria-label="Lengre rom">+</button></span></div>' +
      '<div class="kk-rad"><span class="kk-etikett">Når du drar</span><span class="kk-segment" role="group" aria-label="Hva flyttes når du drar en pult?"><button type="button" data-r="flytt" data-f="bord" aria-pressed="' + (ui.flytt === "bord") + '">Hele bordet</button><button type="button" data-r="flytt" data-f="pult" aria-pressed="' + (ui.flytt === "pult") + '">Én pult</button></span>' +
      (valgt ? '<span class="kk-valgtinfo">Valgt: <strong>' + valgt + '</strong> – flytt med piltastene</span><button type="button" class="knapp liten" data-r="fjern">🗑️ Fjern</button>' : "") + "</div></div>";
    if (ui.hjelp) { $("kk-q-pult").value = ui.hjelp.pult; $("kk-q-stil").value = ui.hjelp.stil; p.querySelector(".kk-hjelp").open = ui.hjelp.apen; }
    foreslaa();
  }
  const tallInn = (k2, min, max, navn, o) => '<input type="number" data-o="' + k2 + '" min="' + min + '" max="' + max + '" value="' + o[k2] + '" inputmode="numeric" aria-label="' + esc(navn) + '">';
  const tall = (k2, t, min, max, o) => '<label class="cs-felt" for="kk-p-' + k2 + '">' + t + '<input type="number" id="kk-p-' + k2 + '" data-o="' + k2 + '" min="' + min + '" max="' + max + '" value="' + o[k2] + '" inputmode="numeric"></label>';
  function parametre(o) {
    return (o.type === "rader" ? tall("perRad", "Pulter per rad", 2, 12, o) : "") +
      (o.type === "par" ? tall("perRad", "Par per rad", 1, 6, o) : "") +
      (o.type === "trio" ? tall("perRad", "Trioer per rad", 1, 4, o) : "") +
      (o.type === "blokker" ? '<div class="kk-blokker" role="group" aria-label="Blokker"><span></span><span>Venstre</span><span>Midten</span><span>Høyre</span><span>Pulter ved siden av hverandre</span>' + ["v", "m", "h"].map(k2 => tallInn(k2, 0, 8, { v: "Venstre", m: "Midten", h: "Høyre" }[k2] + ": pulter ved siden av hverandre", o)).join("") + "<span>Antall rader</span>" + ["vR", "mR", "hR"].map(k2 => tallInn(k2, 1, 12, { vR: "Venstre", mR: "Midten", hR: "Høyre" }[k2] + ": antall rader", o)).join("") + "</div>" : "") +
      (o.type === "grupper" ? tall("perRad", "Grupper per rad", 1, 6, o) + '<label class="cs-felt" for="kk-p-gruppe">Elever per gruppe<select id="kk-p-gruppe" data-o="gruppe"><option value="4"' + (o.gruppe === 4 ? " selected" : "") + '>4 (2 × 2)</option><option value="6"' + (o.gruppe === 6 ? " selected" : "") + ">6 (3 × 2)</option></select></label>" : "") +
      (o.type === "blokker" ? "" : tall("ekstra", "Ekstra ledige pulter", 0, 20, o));
  }
  function foreslaa() {
    const f = $("kk-forslag"); if (!f) return;
    const p = $("kk-q-pult").value, s = $("kk-q-stil").value, n = K().elever.length || 24;
    let t = p === "stoler" ? "ring" : p === "gruppe" || s === "gruppe" ? "grupper" : s === "samtale" ? (n <= 24 ? "hestesko" : "buet") : s === "tavle" ? (p === "to" ? "par" : "rader") : "par";
    const grunn = { ring: "Uten pulter er en samlingsring det enkleste – alle ser hverandre.", grupper: "Dere jobber mye sammen, og gruppebord gjør samarbeid lett.", hestesko: "Alle ser hverandre i samtalen, og med " + n + " elever er det plass til en enkel hestesko.", buet: "Med " + n + " elever blir en hestesko stor – buede rader gir plass til alle og beholder samtalen. En dobbel hestesko er også et godt valg.", rader: "Rader gir ro og minst forstyrrelser ved tavleundervisning og prøver.", par: "Par passer til en blanding: alle ser tavla, og det er lett å snakke med sidemannen." }[t];
    f.innerHTML = "Forslag: <strong>" + OPPSETT[t].ikon + " " + esc(OPPSETT[t].navn) + "</strong>. " + esc(grunn) + ' <button type="button" class="knapp liten" data-r="oppsett" data-type="' + t + '">Bruk dette</button>';
  }

  // ---------- Endringer og angre ----------
  function endre(fn) {
    angre.push(JSON.stringify(data)); if (angre.length > 40) angre.shift();
    fn(); endret = true; tegnAlt();
  }
  function angreSiste() {
    if (!angre.length) return;
    data = JSON.parse(angre.pop()); ui.popup = ui.plukk = ui.skuffValgt = ui.valgt = null; endret = true;
    if (!K()) data.aktiv = 0;
    tegnAlt(); melding("Angret.");
  }
  let meldingTid = null;
  function melding(t) { const m = $("kk-melding"); if (!m) return; m.textContent = t; clearTimeout(meldingTid); meldingTid = setTimeout(() => { m.textContent = ""; }, 5000); }

  // Bytter innholdet i to seter. Låsen følger eleven.
  function bytt(a, b) {
    const k = K(); [k.plass[a], k.plass[b]] = [k.plass[b], k.plass[a]];
    const la = k.laast.includes(a), lb = k.laast.includes(b);
    k.laast = k.laast.filter(i => i !== a && i !== b); if (la) k.laast.push(b); if (lb) k.laast.push(a);
  }
  function flyttElev(id, i) {
    const k = K(), fra = k.plass.indexOf(id);
    if (fra === i) return;
    if (fra >= 0) bytt(fra, i);
    else { k.plass[i] = id; k.laast = k.laast.filter(x => x !== i); }
  }
  function leggTilPar(a, b, type) {
    const k = K(); if (a === b) return;
    k.par = k.par.filter(p => !((p.a === a && p.b === b) || (p.a === b && p.b === a)));
    k.par.push({ a: a, b: b, type: type });
  }
  function brukOppsett(o2) {
    const k = K(), r = k.rom, gamle = k.plass.filter(id => id && elev(id));
    k.rom = lagRom(o2, k.elever.length, r.ting, r.W, r.H);
    k.plass = k.rom.seter.map((_, i) => gamle[i] || null); k.laast = []; ui.valgt = null;
  }
  function passRommet() {
    // Når det kommer flere elever enn pulter og rommet ikke er endret for hånd, bygges oppsettet på nytt.
    const k = K(); if (!k.rom.egne && k.rom.seter.length < k.elever.length) brukOppsett(k.rom.o);
  }
  function nyPult() {
    const r = K().rom, s = r.seter; beregn();
    const maxY = s.length ? Math.max(...s.map(q => q.y + q.h)) : FORAN + .75, sist = s.filter(q => q.y + q.h > maxY - .1), fri = sist.reduce((m, q) => Math.max(m, q.x + q.w), 0);
    let x = fri + .4, y = maxY - .75;
    if (!s.length || x + 1 > r.W - .2) { x = Math.max(.5, r.W / 2 - .5); y = maxY + .7; }
    if (y + .75 > r.H - .3) r.H = y + .75 + PAD;
    s.push({ x: x, y: y, w: 1, h: .75, k: nyId() }); K().plass.push(null); r.egne = true;
    return s.length - 1;
  }
  function fjernSeter(liste) {
    const k = K(), fjern = new Set(liste);
    const nyIndeks = []; let n = 0; k.rom.seter.forEach((q, i) => { nyIndeks[i] = fjern.has(i) ? -1 : n++; });
    k.rom.seter = k.rom.seter.filter((q, i) => !fjern.has(i)); k.plass = k.plass.filter((x, i) => !fjern.has(i));
    k.laast = k.laast.map(i => nyIndeks[i]).filter(i => i >= 0); k.rom.egne = true;
  }
  function endreStr(d) {
    const r = K().rom, alle = r.seter.concat(r.ting.filter(t => t.type === "laererpult"));
    if (d === "w+" || d === "w-") {
      const dW = d === "w+" ? 1 : -1, minX = Math.min(...alle.map(q => q.x)), maxX = Math.max(...alle.map(q => q.x + q.w));
      if (dW < 0 && r.W - 1 < Math.max(5, maxX - minX + .6)) { melding("Rommet kan ikke bli smalere enn møblene."); return false; }
      const nyW = r.W + dW, flytt = dW / 2;
      r.seter.forEach(q => { q.x += flytt; });
      r.ting.forEach(t => { if (t.type === "laererpult") t.x += flytt; else if (t.x < .01) t.x = 0; else if (t.x + t.w > r.W - .01) t.x = nyW - t.w; else t.x = Math.max(0, Math.min(nyW - t.w, t.x + flytt)); });
      r.W = nyW;
    } else {
      const dH = d === "h+" ? 1 : -1, maxY = Math.max(...alle.map(q => q.y + q.h));
      if (dH < 0 && r.H - 1 < maxY + .3) { melding("Rommet kan ikke bli kortere enn møblene."); return false; }
      const nyH = r.H + dH;
      r.ting.forEach(t => { if (t.type === "laererpult") return; if (t.y + t.h > r.H - .01 && t.h < .5) t.y = nyH - t.h; else if (t.y + t.h > nyH) { t.h = Math.max(.6, nyH - t.y); } });
      r.H = nyH;
    }
    r.egne = true; return true;
  }
  function leggTilElever(tekst) {
    const k = K(), har = new Set(k.elever.map(e => norm(e.navn)));
    const nye = String(tekst || "").split(/\r?\n/).map(x => x.replace(/[<>]/g, "").replace(/\s+/g, " ").trim().slice(0, 40)).filter(x => x && !har.has(norm(x)) && har.add(norm(x)));
    if (!nye.length) return 0;
    if (k.elever.length + nye.length > 60) { melding("Klassekartet har plass til maks 60 elever."); return 0; }
    nye.forEach(n => k.elever.push({ id: nyId(), navn: n, merker: [], fravaer: false }));
    k.eksempel = false;
    if (!k.rom.egne && !k.plass.some(Boolean)) brukOppsett(k.rom.o); else passRommet();
    return nye.length;
  }
  function slettElev(id) {
    const k = K();
    k.elever = k.elever.filter(e => e.id !== id);
    k.par = k.par.filter(p => p.a !== id && p.b !== id);
    const i = k.plass.indexOf(id); if (i >= 0) { k.plass[i] = null; k.laast = k.laast.filter(x => x !== i); }
    if (ui.popup === id) ui.popup = null;
  }
  function lagreMerke() {
    const s = ui.merkeSkjema, navn = $("kk-mnavn").value.replace(/[<>]/g, "").trim();
    if (!navn) { $("kk-mfeil").textContent = "Gi merket et navn."; $("kk-mnavn").focus(); return; }
    const v = (document.querySelector('input[name="kk-virk"]:checked') || {}).value || "merke", f = (document.querySelector('input[name="kk-farge"]:checked') || {}).value || FARGER[0];
    const kun = $("kk-mkort") && $("kk-mkun").checked, kort = Array.from($("kk-mkort").value.trim()).slice(0, 2).join("");
    endre(() => {
      const k = K();
      if (s.id && merke(s.id)) Object.assign(merke(s.id), { navn: navn, virkning: v, farge: f, kunLaerer: kun, kort: kort });
      else { const id = nyId(); k.merker.push({ id: id, navn: navn, virkning: v, farge: f, kunLaerer: kun, kort: kort }); if (s.forElev && elev(s.forElev)) elev(s.forElev).merker.push(id); }
      const tilbake = s.forElev; ui.merkeSkjema = null;
      if (tilbake && elev(tilbake)) { ui.vis = "kart"; ui.popup = tilbake; }
    });
  }

  // ---------- Klasser og fil ----------
  function tegnDialog() {
    const d = $("kk-dialog");
    d.innerHTML = '<div class="kk-dialoginnhold"><div class="kk-popup-topp"><h2 id="kk-dialog-tittel">🗂️ Klasser og fil</h2><button type="button" class="kk-lukk" data-k="lukk" aria-label="Lukk">✕</button></div>' +
      '<ul class="kk-klasseliste">' + data.klasser.map((k, i) => '<li' + (i === data.aktiv ? ' class="kk-aktiv"' : "") + '><div class="kk-klassenavn">' +
        (ui.rediger === "k" + i ? '<label class="skjult-visuelt" for="kk-klassenavn">Nytt navn på klassen</label><input id="kk-klassenavn" class="kk-navnfelt" maxlength="40" value="' + esc(k.navn) + '"><button type="button" class="knapp liten" data-k="lagrenavn" data-i="' + i + '">Lagre</button>' : "<strong>" + esc(k.navn) + "</strong> <span class=\"rv-merk\">" + k.elever.length + " elever" + (i === data.aktiv ? " · åpen nå" : "") + "</span>") + "</div>" +
        '<div class="kk-klasseknapper">' + (i !== data.aktiv ? '<button type="button" class="knapp liten" data-k="apne" data-i="' + i + '">Åpne</button>' : "") + '<button type="button" class="knapp liten" data-k="navn" data-i="' + i + '">Gi nytt navn</button><button type="button" class="knapp liten" data-k="kopirom" data-i="' + i + '">Kopier oppsettet</button><button type="button" class="knapp liten" data-k="kopialt" data-i="' + i + '">Kopier med elever</button>' +
        (data.klasser.length > 1 ? (ui.slettKlasse === i ? '<button type="button" class="knapp liten kk-fare" data-k="slettja" data-i="' + i + '">Ja, slett «' + esc(k.navn) + '»</button><button type="button" class="knapp liten" data-k="slettnei">Avbryt</button>' : '<button type="button" class="knapp liten" data-k="slett" data-i="' + i + '">Slett</button>') : "") + "</div></li>").join("") + "</ul>" +
      '<p><button type="button" class="knapp" data-k="ny">➕ Ny tom klasse</button></p>' +
      '<h3>Lagre og åpne</h3><p>Les verden lagrer ingenting i nettleseren. Lagre alle klassene i én fil, og åpne filen neste gang du vil bruke dem. Filen inneholder navn, merker og regler – lagre den et trygt sted, for eksempel på skolens område, og ikke på en delt maskin.</p>' +
      '<p class="mu-knapper"><button type="button" class="knapp hoved" data-k="lagre">💾 Lagre alle klassene som fil</button><button type="button" class="knapp" data-k="apnefil">📂 Åpne fil</button></p>' +
      '<p class="rv-merk">Når du åpner en fil, erstatter den klassene som er åpne nå. Filer fra den forrige versjonen av klassekartet blir lagt til som en ny klasse.</p></div>';
  }
  function apneDialog() { ui.rediger = null; ui.slettKlasse = null; tegnDialog(); const d = $("kk-dialog"); if (d.showModal) d.showModal(); else d.setAttribute("open", ""); }
  function lukkDialog() { const d = $("kk-dialog"); if (d.close) d.close(); else d.removeAttribute("open"); $("kk-klasser").focus(); }
  function renKlasse(k) {
    const c = kopi(k);
    c.rom.seter = c.rom.seter.map(q => ({ x: +q.x.toFixed(3), y: +q.y.toFixed(3), w: q.w, h: q.h, k: q.k }));
    return c;
  }
  function lagreFil() {
    const innhold = { type: "les-verden-klassekart", versjon: 2, lagret: new Date().toISOString().slice(0, 10), aktiv: data.aktiv, klasser: data.klasser.map(renKlasse) };
    const a = document.createElement("a"), navn = data.klasser.length === 1 ? K().navn : "klasser";
    a.href = URL.createObjectURL(new Blob([JSON.stringify(innhold)], { type: "application/json" }));
    a.download = "klassekart-" + (navn.normalize("NFD").replace(/[^\w-]+/g, "-").replace(/^-+|-+$/g, "").toLowerCase() || "klasser") + ".json";
    document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 2000);
    endret = false; melding("Filen er lastet ned. Åpne den her neste gang.");
  }
  function gyldigKlasse(k) {
    if (!k || !Array.isArray(k.elever) || !k.rom || !Array.isArray(k.rom.seter)) return null;
    const c = nyKlasse(String(k.navn || "Klasse").slice(0, 40), []);
    c.elever = k.elever.filter(e => e && e.id && e.navn).map(e => ({ id: String(e.id), navn: String(e.navn).replace(/[<>]/g, "").slice(0, 40), merker: Array.isArray(e.merker) ? e.merker.map(String) : [], fravaer: !!e.fravaer }));
    if (Array.isArray(k.merker) && k.merker.length) c.merker = k.merker.filter(m => m && m.id && VIRKNING[m.virkning]).map(m => ({ id: String(m.id), navn: String(m.navn || "Merke").slice(0, 30), virkning: m.virkning, farge: /^#[0-9a-f]{3,8}$/i.test(m.farge) ? m.farge : FARGER[0], kunLaerer: m.kunLaerer !== false, kort: Array.from(String(m.kort || "")).slice(0, 2).join("") }));
    c.par = (k.par || []).filter(p => p && PARTYPE[p.type]).map(p => ({ a: String(p.a), b: String(p.b), type: p.type }));
    const o = Object.assign(kopi(STD_O), k.rom.o || {}); if (!OPPSETT[o.type]) o.type = "par"; if (!VEGG[o.tavle]) o.tavle = "topp";
    c.rom = { o: o, W: +k.rom.W || 10, H: +k.rom.H || 10, seter: k.rom.seter.map(q => ({ x: +q.x || 0, y: +q.y || 0, w: +q.w || 1, h: +q.h || .75, k: String(q.k || nyId()) })), ting: (k.rom.ting || []).filter(t => t && ["laererpult", "dor", "vindu"].includes(t.type)).map(t => ({ id: String(t.id || nyId()), type: t.type, x: +t.x || 0, y: +t.y || 0, w: +t.w || 1, h: +t.h || 1 })), egne: !!k.rom.egne };
    const ider = new Set(c.elever.map(e => e.id));
    c.plass = c.rom.seter.map((_, i) => (k.plass || [])[i] && ider.has(String(k.plass[i])) ? String(k.plass[i]) : null);
    c.laast = (k.laast || []).map(Number).filter(i => i >= 0 && i < c.rom.seter.length);
    c.pref = Object.assign(c.pref, k.pref || {});
    c.historikk = Array.isArray(k.historikk) ? k.historikk.slice(0, 3) : [];
    return c;
  }
  // Fil fra versjon 1 (tekstfelt med regler og ett oppsett).
  function fraV1(d) {
    const k = nyKlasse("Klassekart (fra fil)", (d.elever || []).map(String));
    const id = n => { const e = k.elever.find(x => norm(x.navn) === norm(n)); return e && e.id; };
    const regel = t => String(t || "").split("\n").map(l => [...new Set(l.split(/\s*(?:,|\+|;|&|\bog\b)\s*/i).map(id).filter(Boolean))]).filter(l => l.length);
    const R = d.regler || {};
    [["kk-ikke", "ikke"], ["kk-langt", "langt"], ["kk-sammen", "sammen"]].forEach(([f, t]) => regel(R[f]).forEach(g => g.forEach((a, i) => g.slice(i + 1).forEach(b => k.par.push({ a: a, b: b, type: t })))));
    regel(R["kk-foran"]).flat().forEach(i => { const e = k.elever.find(x => x.id === i); if (!e.merker.includes("m-foran")) e.merker.push("m-foran"); });
    regel(R["kk-dorvindu"]).flat().forEach(i => { const e = k.elever.find(x => x.id === i); if (!e.merker.includes("m-dor")) e.merker.push("m-dor"); });
    const g = d.oppsett || {}, o = kopi(STD_O);
    ["type", "perRad", "gruppe", "ekstra", "v", "m", "h", "vR", "mR", "hR"].forEach(x => { if (g[x] != null) o[x] = g[x]; });
    if (!OPPSETT[o.type]) o.type = "par";
    k.rom = lagRom(o, k.elever.length);
    const av = new Set(d.av || []);
    if (Array.isArray(d.seter) && d.seter.length) {
      k.rom.seter = d.seter.map(q => ({ x: +q.x, y: +q.y, w: +q.w || 1, h: +q.h || .75, k: String(q.k) }));
      k.rom.W = Math.max(7, Math.max(...k.rom.seter.map(q => q.x + q.w)) + PAD); k.rom.H = Math.max(...k.rom.seter.map(q => q.y + q.h)) + PAD + .4; k.rom.egne = true;
    }
    const W = k.rom.W, H = k.rom.H, ting = [];
    if (g.pult !== "ingen") ting.push({ id: nyId(), type: "laererpult", x: g.pult === "venstre" ? .5 : g.pult === "hoyre" ? W - 2.6 : (W - 2.1) / 2, y: .95, w: 2.1, h: .95 });
    const dor = { "venstre-foran": [0, FORAN - 1.3, .22, 1.4], "venstre-bak": [0, H - 2.3, .22, 1.4], "hoyre-foran": [W - .22, FORAN - 1.3, .22, 1.4], "hoyre-bak": [W - .22, H - 2.3, .22, 1.4], bak: [W - 2.5, H - .22, 1.4, .22] }[g.dor || "hoyre-foran"];
    if (dor) ting.push({ id: nyId(), type: "dor", x: dor[0], y: dor[1], w: dor[2], h: dor[3] });
    if (g.vindu === "venstre" || !g.vindu) ting.push({ id: nyId(), type: "vindu", x: 0, y: 2.4, w: .12, h: H - 3.4 });
    else if (g.vindu === "hoyre") ting.push({ id: nyId(), type: "vindu", x: W - .12, y: 2.4, w: .12, h: H - 3.4 });
    else if (g.vindu === "bak") ting.push({ id: nyId(), type: "vindu", x: .8, y: H - .12, w: W - 3.6, h: .12 });
    k.rom.ting = ting;
    const navnTilId = n => id(n) || null;
    k.plass = k.rom.seter.map((_, i) => (d.plass || [])[i] ? navnTilId(d.plass[i]) : null);
    k.laast = (d.laast || []).filter(i => k.plass[i]);
    if (av.size) { const fjern = [...av]; const keep = k.rom.seter.map((_, i) => i).filter(i => !av.has(i)); const nyIdx = {}; keep.forEach((i, j) => { nyIdx[i] = j; }); k.rom.seter = keep.map(i => k.rom.seter[i]); k.plass = keep.map(i => k.plass[i]); k.laast = k.laast.filter(i => nyIdx[i] != null).map(i => nyIdx[i]); fjern.length; }
    return k;
  }
  function apneFil(e) {
    const f = e.target.files[0]; if (!f) return;
    f.text().then(t => {
      const d = JSON.parse(t); if (!d || d.type !== "les-verden-klassekart") throw new Error("type");
      if (d.versjon === 2 && Array.isArray(d.klasser)) {
        const kl = d.klasser.map(gyldigKlasse).filter(Boolean); if (!kl.length) throw new Error("tom");
        endre(() => { data = { klasser: kl, aktiv: Math.min(Math.max(0, +d.aktiv || 0), kl.length - 1) }; ui.popup = ui.valgt = ui.plukk = null; });
        melding("Åpnet " + kl.length + (kl.length === 1 ? " klasse." : " klasser."));
      } else {
        const k = fraV1(d);
        endre(() => { data.klasser.push(k); data.aktiv = data.klasser.length - 1; ui.popup = ui.valgt = ui.plukk = null; });
        melding("Klassekartet fra den forrige versjonen er lagt til som en ny klasse.");
      }
      endret = false; lukkDialog();
    }).catch(() => { melding("Kunne ikke åpne filen. Velg en klassekart-fil som er lagret herfra."); });
    e.target.value = "";
  }
  function importerFil(f) {
    f.text().then(t => {
      const linjer = t.split(/\r?\n/).map(l => l.split(/[;\t]|,(?=(?:[^"]*"[^"]*")*[^"]*$)/)[0].replace(/^"|"$/g, "").trim()).filter(Boolean);
      if (linjer.length && /^(navn|name|elev|elevnavn|fornavn)$/i.test(linjer[0])) linjer.shift();
      let n = 0; endre(() => { n = leggTilElever(linjer.join("\n")); });
      melding(n ? n + " elever er lagt til." : "Fant ingen nye navn i filen.");
    });
  }

  // ---------- Hendelser ----------
  function lukkPopup(fokus) {
    const id = ui.popup; ui.popup = null; tegnPopup(); tegnKart();
    if (fokus && id) { const i = K().plass.indexOf(id), b = $("kk-rom").querySelector('.kk-sete[data-i="' + i + '"]'); if (b) b.focus(); }
  }
  function fokuserSete(i) { const b = $("kk-rom").querySelector('.kk-sete[data-i="' + i + '"]'); if (b) b.focus(); }
  function apneTavle() {
    ui.tavle = true; ui.redigerer = false; ui.vis = "kart"; ui.popup = ui.plukk = null;
    document.body.classList.add("kk-tavlemodus"); tegnAlt();
    const el = $("kk-app"); if (el.requestFullscreen) el.requestFullscreen().catch(() => {});
  }
  function lukkTavle() {
    ui.tavle = false; document.body.classList.remove("kk-tavlemodus");
    if (document.fullscreenElement && document.exitFullscreen) document.exitFullscreen().catch(() => {});
    tegnAlt(); $("kk-tavla").focus();
  }
  function skrivUt() {
    const for0 = ui.vis; ui.vis = "kart"; ui.redigerer = false; ui.popup = null;
    document.body.classList.add("kk-utskrift"); tegnAlt();
    const ferdig = () => { document.body.classList.remove("kk-utskrift"); ui.vis = for0; tegnAlt(); window.removeEventListener("afterprint", ferdig); };
    window.addEventListener("afterprint", ferdig);
    setTimeout(() => window.print(), 50);
  }

  function verktoy(v) {
    const k = K();
    if (v === "angre") angreSiste();
    else if (v === "stokk") { let ok = false; endre(() => { ok = stokk(); ui.popup = null; }); if (ok) melding("Nytt kart er laget."); else angre.pop(); }
    else if (v === "fjerntomme") endre(() => { fjernSeter(k.rom.seter.map((q, i) => i).filter(i => !k.plass[i])); ui.valgt = null; });
    else if (v === "leggtil") endre(() => { if (!k.rom.egne) brukOppsett(k.rom.o); else { while (k.rom.seter.length < k.elever.length) nyPult(); } });
    else if (v === "skjul") { ui.skjulMerker = !ui.skjulMerker; tegnAlt(); }
    else if (v === "snu") { ui.visning = ui.visning === "elev" ? "laerer" : "elev"; tegnAlt(); }
    else if (v === "rediger") { ui.redigerer = true; ui.popup = ui.plukk = ui.skuffValgt = null; tegnAlt(); $("kk-redigerpanel").scrollIntoView({ block: "nearest" }); }
    else if (v === "ferdig") { ui.redigerer = false; ui.valgt = null; tegnAlt(); }
    else if (v === "lukktavle") lukkTavle();
  }

  function klikkSete(i) {
    const k = K(), id = k.plass[i];
    if (ui.redigerer) { ui.valgt = ui.valgt && ui.valgt.s === i ? null : { s: i }; tegnAlt(); fokuserSete(i); return; }
    if (ui.tavle) return;
    if (ui.plukk) {
      const p = ui.plukk;
      if (p.type === "flytt") { endre(() => { flyttElev(p.a, i); ui.plukk = null; }); fokuserSete(i); return; }
      if (id && id !== p.a) { endre(() => { leggTilPar(p.a, id, p.ptype); ui.plukk = null; ui.popup = p.a; }); melding("Regelen er lagt til: " + PARTYPE[p.ptype].navn.toLowerCase() + " – " + elev(p.a).navn + " og " + elev(id).navn + "."); }
      return;
    }
    if (ui.skuffValgt) { const s = ui.skuffValgt; endre(() => { flyttElev(s, i); ui.skuffValgt = null; }); fokuserSete(i); return; }
    if (id) { ui.popup = ui.popup === id ? null : id; tegnKart(); tegnPopup(); const f = $("kk-popup").querySelector("button, input"); if (f && ui.popup) f.focus(); else fokuserSete(i); }
    else if (ui.popup) lukkPopup(false);
  }

  function popupHandling(b) {
    const k = K(), id = ui.popup, e = elev(id); if (!e) return;
    const p = b.dataset.p;
    if (p === "lukk") lukkPopup(true);
    else if (p === "merke") { const m = b.dataset.m; endre(() => { e.merker = e.merker.includes(m) ? e.merker.filter(x => x !== m) : e.merker.concat(m); }); const f = $("kk-popup").querySelector('[data-p="merke"][data-m="' + m + '"]'); if (f) f.focus(); }
    else if (p === "nyttmerke") { ui.merkeSkjema = { id: null, forElev: id }; ui.popup = null; ui.vis = "liste"; tegnAlt(); const f = $("kk-mnavn"); if (f) { f.scrollIntoView({ block: "center" }); f.focus(); } }
    else if (p === "slettpar") { const i = +b.dataset.par; endre(() => { k.par.splice(i, 1); }); }
    else if (p === "par") { ui.plukk = { type: "par", ptype: b.dataset.type, a: id }; ui.popup = null; tegnAlt(); }
    else if (p === "flytt") { ui.plukk = { type: "flytt", a: id }; ui.popup = null; tegnAlt(); }
    else if (p === "tilskuff") { endre(() => { const i = k.plass.indexOf(id); k.plass[i] = null; k.laast = k.laast.filter(x => x !== i); ui.popup = null; }); }
  }

  function listeHandling(b) {
    const k = K(), l = b.dataset.l, eid = b.dataset.e;
    if (l === "legg") { const t = $("kk-nye").value; let n = 0; endre(() => { n = leggTilElever(t); }); if (n) { melding(n + (n === 1 ? " elev er lagt til." : " elever er lagt til.")); const f = $("kk-nye"); if (f) f.focus(); } else melding("Ingen nye navn å legge til."); }
    else if (l === "importer") { const inp = document.createElement("input"); inp.type = "file"; inp.accept = ".csv,.txt,text/csv,text/plain"; inp.addEventListener("change", () => { if (inp.files[0]) importerFil(inp.files[0]); }); inp.click(); }
    else if (l === "fravaerav") endre(() => { k.elever.forEach(e => { e.fravaer = false; }); });
    else if (l === "endre") { ui.rediger = eid; tegnListe(); const f = $("kk-nyttnavn"); if (f) { f.focus(); f.select(); } }
    else if (l === "lagrenavn") { const v = $("kk-nyttnavn").value.replace(/[<>]/g, "").trim().slice(0, 40); if (v && !k.elever.some(e => e.id !== eid && norm(e.navn) === norm(v))) endre(() => { elev(eid).navn = v; ui.rediger = null; }); else melding(v ? "Det finnes allerede en elev som heter det." : "Navnet kan ikke være tomt."); }
    else if (l === "slett") { const n = elev(eid).navn; endre(() => slettElev(eid)); melding(n + " er slettet. Trykk «Angre» i kartvisningen eller Ctrl + Z for å angre."); }
    else if (l === "merke") { const m = b.dataset.m; endre(() => { const e = elev(eid); e.merker = e.merker.includes(m) ? e.merker.filter(x => x !== m) : e.merker.concat(m); }); refokus('[data-l="merke"][data-e="' + eid + '"][data-m="' + m + '"]'); }
    else if (l === "fravaer") { endre(() => { const e = elev(eid); e.fravaer = !e.fravaer; }); refokus('[data-l="fravaer"][data-e="' + eid + '"]'); }
    else if (l === "slettpar") endre(() => { k.par.splice(+b.dataset.par, 1); });
    else if (l === "nypar") { ui.nyParFor = eid; tegnListe(); const f = $("kk-partype"); if (f) f.focus(); }
    else if (l === "avbrytpar") { ui.nyParFor = null; tegnListe(); }
    else if (l === "lagrepar") { const t = $("kk-partype").value, a = $("kk-parelev").value; endre(() => { leggTilPar(eid, a, t); ui.nyParFor = null; }); refokus('[data-l="nypar"][data-e="' + eid + '"]'); }
    else if (l === "nyttmerke") { ui.merkeSkjema = { id: null }; tegnListe(); $("kk-mnavn").focus(); }
    else if (l === "endremerke") { ui.merkeSkjema = { id: b.dataset.m }; tegnListe(); $("kk-mnavn").focus(); }
    else if (l === "slettmerke") { const m = b.dataset.m, navn = merke(m).navn; endre(() => { k.merker = k.merker.filter(x => x.id !== m); k.elever.forEach(e => { e.merker = e.merker.filter(x => x !== m); }); }); melding("Merket «" + navn + "» er slettet."); }
    else if (l === "lagremerke") lagreMerke();
    else if (l === "avbrytmerke") { const t = ui.merkeSkjema && ui.merkeSkjema.forElev; ui.merkeSkjema = null; if (t && elev(t)) { ui.vis = "kart"; ui.popup = t; } tegnAlt(); }
  }
  function refokus(sel) { const f = document.querySelector(sel); if (f) f.focus(); }

  function romHandling(b) {
    const k = K(), r = k.rom, rr = b.dataset.r;
    if (rr === "oppsett") { const t = b.dataset.type; endre(() => { const o2 = Object.assign({}, r.o, { type: t }); o2.perRad = { par: 3, trio: 2, grupper: 3, rader: 6 }[t] || o2.perRad; brukOppsett(o2); }); }
    else if (rr === "pult") endre(() => { ui.valgt = { s: nyPult() }; });
    else if (rr === "dor" || rr === "vindu") endre(() => { const t = rr === "dor" ? { id: nyId(), type: "dor", x: r.W - .22, y: r.H / 2 - .7, w: .22, h: 1.4 } : { id: nyId(), type: "vindu", x: 0, y: FORAN, w: .12, h: Math.min(3, r.H - FORAN - .3) }; r.ting.push(t); festTilVegg(t, r.W, r.H); ui.valgt = { t: r.ting.length - 1 }; r.egne = true; });
    else if (rr === "laererpult") endre(() => { r.ting.push({ id: nyId(), type: "laererpult", x: (r.W - 2.1) / 2, y: .95, w: 2.1, h: .95 }); ui.valgt = { t: r.ting.length - 1 }; });
    else if (rr === "tavle") endre(() => { r.o.tavle = b.dataset.vegg; });
    else if (rr === "forste") endre(() => { r.o.forsteRader = +b.dataset.n; });
    else if (rr === "str") { const snap = JSON.stringify(data); if (endreStr(b.dataset.d)) { angre.push(snap); endret = true; tegnAlt(); } refokus('[data-r="str"][data-d="' + b.dataset.d + '"]'); return; }
    else if (rr === "flytt") { ui.flytt = b.dataset.f; tegnAlt(); }
    else if (rr === "fjern" && ui.valgt) endre(() => { if (ui.valgt.s != null) fjernSeter([ui.valgt.s]); else { r.ting.splice(ui.valgt.t, 1); r.egne = true; } ui.valgt = null; });
    if (["tavle", "forste", "flytt"].includes(rr)) refokus('[data-r="' + rr + '"][aria-pressed="true"]');
  }

  function dialogHandling(b) {
    const kk = b.dataset.k, i = +b.dataset.i;
    if (kk === "lukk") { lukkDialog(); return; }
    if (kk === "apne") { data.aktiv = i; ui.popup = ui.valgt = ui.plukk = null; ui.merkeSkjema = null; tegnAlt(); lukkDialog(); return; }
    if (kk === "navn") { ui.rediger = "k" + i; tegnDialog(); const f = $("kk-klassenavn"); if (f) { f.focus(); f.select(); } return; }
    if (kk === "lagrenavn") { const v = $("kk-klassenavn").value.replace(/[<>]/g, "").trim().slice(0, 40); if (v) endre(() => { data.klasser[i].navn = v; ui.rediger = null; }); }
    else if (kk === "kopirom" || kk === "kopialt") endre(() => { const c = kopi(data.klasser[i]); c.id = nyId(); c.eksempel = false; c.navn = (c.navn + " (kopi)").slice(0, 40); c.historikk = []; if (kk === "kopirom") { c.elever = []; c.par = []; c.plass = c.rom.seter.map(() => null); c.laast = []; } data.klasser.push(c); data.aktiv = data.klasser.length - 1; });
    else if (kk === "slett") ui.slettKlasse = i;
    else if (kk === "slettnei") ui.slettKlasse = null;
    else if (kk === "slettja") { endre(() => { data.klasser.splice(i, 1); data.aktiv = Math.min(data.aktiv >= i && data.aktiv > 0 ? data.aktiv - 1 : data.aktiv, data.klasser.length - 1); ui.slettKlasse = null; ui.popup = null; }); }
    else if (kk === "ny") { endre(() => { data.klasser.push(nyKlasse("Ny klasse " + data.klasser.length, [])); data.aktiv = data.klasser.length - 1; ui.vis = "liste"; ui.popup = null; }); lukkDialog(); const f = $("kk-nye"); if (f) f.focus(); return; }
    else if (kk === "lagre") lagreFil();
    else if (kk === "apnefil") { $("kk-fil").click(); return; }
    tegnDialog();
  }

  function kobleHendelser() {
    const app = $("kk-app");
    $("kk-klasse").addEventListener("change", e => { data.aktiv = +e.target.value; ui.popup = ui.valgt = ui.plukk = ui.skuffValgt = null; ui.merkeSkjema = null; ui.nyParFor = null; tegnAlt(); });
    $("kk-tavla").addEventListener("click", apneTavle);
    $("kk-skriv").addEventListener("click", skrivUt);
    $("kk-klasser").addEventListener("click", apneDialog);
    $("kk-fil").addEventListener("change", apneFil);
    $("kk-dialog").addEventListener("click", e => { const b = e.target.closest("[data-k]"); if (b) dialogHandling(b); else if (e.target === $("kk-dialog")) lukkDialog(); });
    $("kk-dialog").addEventListener("keydown", e => { if (e.key === "Enter" && e.target.id === "kk-klassenavn") { e.preventDefault(); const b = $("kk-dialog").querySelector('[data-k="lagrenavn"]'); if (b) b.click(); } });
    app.addEventListener("click", e => {
      const b = e.target.closest("button"); if (!b || !app.contains(b)) return;
      if (b.dataset.vis) { ui.vis = b.dataset.vis; ui.popup = ui.plukk = null; if (ui.vis === "liste") ui.redigerer = false; tegnAlt(); refokus('[data-vis="' + ui.vis + '"]'); return; }
      if (b.dataset.b === "egen") { endre(() => { data.klasser.push(nyKlasse("Min klasse", [])); data.aktiv = data.klasser.length - 1; ui.vis = "liste"; ui.banner = false; }); const f = $("kk-nye"); if (f) f.focus(); return; }
      if (b.dataset.b === "lukk") { ui.banner = false; tegnBanner(); return; }
      if (b.dataset.v) { verktoy(b.dataset.v); if (["skjul", "snu"].includes(b.dataset.v)) refokus((ui.tavle ? "#kk-tavlelinje " : "#kk-verktoy ") + '[data-v="' + b.dataset.v + '"]'); return; }
      if (b.dataset.tekst) { ui.pultTekst = b.dataset.tekst; tegnAlt(); refokus('[data-tekst="' + ui.pultTekst + '"]'); return; }
      if (b.dataset.p && b.closest("#kk-popup")) { popupHandling(b); return; }
      if (b.dataset.l) { listeHandling(b); return; }
      if (b.dataset.r) { romHandling(b); return; }
      if (b.dataset.skuff) { ui.skuffValgt = ui.skuffValgt === b.dataset.skuff ? null : b.dataset.skuff; ui.plukk = null; ui.popup = null; tegnAlt(); refokus('[data-skuff="' + b.dataset.skuff + '"]'); return; }
      if (b.dataset.t != null && ui.redigerer) { if (ignorerKlikk) { ignorerKlikk = false; return; } const t = +b.dataset.t; ui.valgt = ui.valgt && ui.valgt.t === t ? null : { t: t }; tegnAlt(); refokus('.kk-ting[data-t="' + t + '"]'); return; }
      if (b.classList.contains("kk-sete")) { if (ignorerKlikk) { ignorerKlikk = false; return; } klikkSete(+b.dataset.i); }
    });
    app.addEventListener("change", e => {
      const t = e.target;
      if (t.dataset.p === "laas") { const k = K(), i = k.plass.indexOf(ui.popup); endre(() => { k.laast = k.laast.includes(i) ? k.laast.filter(x => x !== i) : k.laast.concat(i); }); refokus('#kk-popup [data-p="laas"]'); }
      else if (t.dataset.p === "fravaer") { const e2 = elev(ui.popup); endre(() => { e2.fravaer = !e2.fravaer; }); refokus('#kk-popup [data-p="fravaer"]'); }
      else if (t.dataset.pref) { const p = t.dataset.pref; endre(() => { K().pref[p] = t.checked; }); refokus('[data-pref="' + p + '"]'); }
      else if (t.dataset.o) { const o = Object.assign({}, K().rom.o); o[t.dataset.o] = Math.max(+t.min || 0, Math.min(+t.max || 99, Math.floor(+t.value) || 0)); endre(() => brukOppsett(o)); refokus('[data-o="' + t.dataset.o + '"]'); }
      else if (t.id === "kk-q-pult" || t.id === "kk-q-stil") { ui.hjelp = { pult: $("kk-q-pult").value, stil: $("kk-q-stil").value, apen: true }; foreslaa(); }
      else if (t.name === "kk-virk") { ui.merkeSkjema.virkning = t.value; $("kk-virktekst").textContent = VIRKNING[t.value].tekst; }
      else if (t.name === "kk-farge") ui.merkeSkjema.farge = t.value;
    });
    app.addEventListener("toggle", e => { if (e.target.classList && e.target.classList.contains("kk-hjelp")) { ui.hjelp = Object.assign({ pult: $("kk-q-pult").value, stil: $("kk-q-stil").value }, ui.hjelp || {}, { apen: e.target.open }); } }, true);
    app.addEventListener("keydown", e => {
      if (e.key === "Enter" && e.target.id === "kk-nye" && !e.shiftKey && !e.target.value.includes("\n")) { e.preventDefault(); listeHandling({ dataset: { l: "legg" } }); }
      else if (e.key === "Enter" && e.target.id === "kk-nyttnavn") { e.preventDefault(); const b = document.querySelector('[data-l="lagrenavn"]'); if (b) b.click(); }
      else if (e.key === "Enter" && e.target.id === "kk-mnavn") { e.preventDefault(); lagreMerke(); }
      else if (ui.redigerer && ui.valgt && /^Arrow/.test(e.key) && e.target.closest(".kk-sete, .kk-ting")) {
        e.preventDefault();
        const st = .25, [sx, sy] = { ArrowLeft: [-st, 0], ArrowRight: [st, 0], ArrowUp: [0, -st], ArrowDown: [0, st] }[e.key], [du, dv] = fraSkjermDelta(sx, sy), r = K().rom;
        const v = ui.valgt;
        endre(() => {
          if (v.s != null) { const gr = ui.flytt === "bord" ? r.seter.map((q, j) => j).filter(j => r.seter[j].k === r.seter[v.s].k) : [v.s]; gr.forEach(j => { const q = r.seter[j]; q.x = Math.max(0, Math.min(r.W - q.w, q.x + du)); q.y = Math.max(FORAN - 1, Math.min(r.H - q.h, q.y + dv)); }); r.egne = true; }
          else { const t = r.ting[v.t]; t.x = Math.max(0, Math.min(r.W - t.w, t.x + du)); t.y = Math.max(0, Math.min(r.H - t.h, t.y + dv)); if (t.type !== "laererpult") festTilVegg(t, r.W, r.H); r.egne = true; }
        });
        refokus(v.s != null ? '.kk-sete[data-i="' + v.s + '"]' : '.kk-ting[data-t="' + v.t + '"]');
      }
    });
    document.addEventListener("keydown", e => {
      if ((e.ctrlKey || e.metaKey) && !e.shiftKey && e.key.toLowerCase() === "z" && !/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName) && !$("kk-dialog").open) { e.preventDefault(); angreSiste(); return; }
      if (e.key !== "Escape" || $("kk-dialog").open) return;
      if (ui.popup) lukkPopup(true);
      else if (ui.plukk || ui.skuffValgt) { ui.plukk = ui.skuffValgt = null; tegnAlt(); }
      else if (ui.redigerer && ui.valgt) { ui.valgt = null; tegnAlt(); }
      else if (ui.tavle && !document.fullscreenElement) lukkTavle();
    });
    document.addEventListener("click", e => { if (ui.popup && !e.target.closest("#kk-popup, .kk-sete, #kk-listevis, #kk-dialog") && document.contains(e.target)) lukkPopup(false); });
    document.addEventListener("fullscreenchange", () => { if (!document.fullscreenElement && ui.tavle) lukkTavle(); });
    window.addEventListener("resize", () => { if (ui.popup) tegnPopup(); });
    window.addEventListener("beforeunload", e => { if (endret && data.klasser.some(k => !k.eksempel && k.elever.length)) { e.preventDefault(); e.returnValue = ""; } });

    // Dra og slipp: bytt elever (vanlig visning) eller flytt møbler (når rommet endres)
    const romEl = $("kk-rom");
    romEl.addEventListener("pointerdown", e => {
      if (e.button > 0 || ui.tavle) return;
      const b = e.target.closest(".kk-sete, .kk-ting"); if (!b || b.tagName !== "BUTTON") return;
      const k = K(), r = k.rom;
      if (b.classList.contains("kk-ting")) { if (!ui.redigerer) return; const t = +b.dataset.t; drag = { ting: t, b: b, x0: e.clientX, y0: e.clientY, flyttet: false, start: [[r.ting[t].x, r.ting[t].y]] }; }
      else {
        const i = +b.dataset.i; if (!ui.redigerer && !k.plass[i]) return;
        const gruppe = ui.redigerer && ui.flytt === "bord" ? r.seter.map((q, j) => j).filter(j => r.seter[j].k === r.seter[i].k) : [i];
        drag = { i: i, b: b, x0: e.clientX, y0: e.clientY, flyttet: false, gruppe: gruppe, start: gruppe.map(j => [r.seter[j].x, r.seter[j].y]), mal: null };
      }
      try { b.setPointerCapture(e.pointerId); } catch (x) { /* ignorer */ }
    });
    romEl.addEventListener("pointermove", e => {
      if (!drag) return;
      const dxp = e.clientX - drag.x0, dyp = e.clientY - drag.y0;
      if (!drag.flyttet && Math.hypot(dxp, dyp) < 7) return;
      if (!drag.flyttet) { drag.snap = JSON.stringify(data); if (ui.popup) { ui.popup = null; tegnPopup(); } }
      drag.flyttet = true; e.preventDefault();
      const r = K().rom;
      if (ui.redigerer) {
        const [SW] = skjermMaal(), enhet = romEl.querySelector(".kk-flate").getBoundingClientRect().width / SW;
        const [du0, dv0] = fraSkjermDelta(dxp / enhet, dyp / enhet), du = Math.round(du0 * 4) / 4, dv = Math.round(dv0 * 4) / 4;
        if (drag.ting != null) { const t = r.ting[drag.ting]; t.x = Math.max(0, Math.min(r.W - t.w, drag.start[0][0] + du)); t.y = Math.max(0, Math.min(r.H - t.h, drag.start[0][1] + dv)); drag.b.setAttribute("style", P(t.x, t.y, t.w, t.h)); }
        else drag.gruppe.forEach((j, n) => { const q = r.seter[j]; q.x = Math.max(0, Math.min(r.W - q.w, drag.start[n][0] + du)); q.y = Math.max(FORAN - 1, Math.min(r.H - q.h, drag.start[n][1] + dv)); const el = romEl.querySelector('.kk-sete[data-i="' + j + '"]'); if (el) el.setAttribute("style", P(q.x, q.y, q.w, q.h)); });
      } else {
        drag.b.classList.add("kk-drar"); drag.b.style.transform = "translate(" + dxp + "px," + dyp + "px)";
        const mal = document.elementsFromPoint(e.clientX, e.clientY).map(x => x.closest && x.closest(".kk-sete")).find(x => x && x !== drag.b);
        romEl.querySelectorAll(".kk-mal").forEach(x => x.classList.remove("kk-mal"));
        drag.mal = mal ? +mal.dataset.i : null; if (mal) mal.classList.add("kk-mal");
      }
    });
    const slipp = e => {
      if (!drag) return; const d = drag; drag = null;
      if (!d.flyttet) return;
      ignorerKlikk = true; setTimeout(() => { ignorerKlikk = false; }, 0);
      if (e.type === "pointercancel") { data = JSON.parse(d.snap); tegnAlt(); return; }
      angre.push(d.snap); if (angre.length > 40) angre.shift(); endret = true;
      const k = K(), r = k.rom;
      if (ui.redigerer) {
        if (d.ting != null) { const t = r.ting[d.ting]; if (t.type !== "laererpult") festTilVegg(t, r.W, r.H); ui.valgt = { t: d.ting }; }
        else ui.valgt = { s: d.i };
        r.egne = true;
      } else if (d.mal != null) bytt(d.i, d.mal);
      else angre.pop();
      tegnAlt();
    };
    romEl.addEventListener("pointerup", slipp); romEl.addEventListener("pointercancel", slipp);
  }

  document.addEventListener("DOMContentLoaded", side);
})();
