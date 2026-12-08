/* =========================================================
   Les verden – forside
   Verdenskart med temaer, «Visste du at …?» og temakort.
   ========================================================= */

(function () {
  const LV = window.LV;

  // ---------- Verdenskart med zoom ----------
  // Utsnittet (vis) er i kartets egne enheter (bredde 1000). Prikker som ligger
  // tett, slås sammen til klynger – men jo mer man zoomer, jo flere deler seg.
  const MAKS_ZOOM = 24;
  const DETALJ_FRA = 2.2;                 // detaljert kart med landegrenser lastes herfra
  const OMRADER = [
    { id: "verden", navn: "Hele verden" },
    { id: "europa", navn: "Europa", boks: [-12, 35, 42, 71] },
    { id: "norden", navn: "Norge og Norden", boks: [3, 57.3, 31.5, 71.3] },
    { id: "britisk", navn: "Storbritannia og Irland", boks: [-11, 49.6, 2.6, 59] },
    { id: "usa", navn: "USA og Canada", boks: [-127, 24, -62, 52] }
  ];
  let vis = null, sistKlynger = [], detalj = "ingen", animasjon = 0;
  let utenPrikker = false;               // «Skjul temaprikkene» – lagres ikke

  function tilPunkt(sted) {
    const k = LV.kart;
    return {
      x: (sted.lon + 180) * k.bredde / 360,
      y: (k.nord - sted.lat) * k.bredde / 360
    };
  }
  // Forholdet høyde/bredde på kartflaten (høyere på mobil enn på PC)
  function aspekt() {
    const kart = document.getElementById("kart"), r = kart && kart.getBoundingClientRect();
    return r && r.width ? r.height / r.width : LV.kart.hoyde / LV.kart.bredde;
  }
  const visHoyde = () => vis.w * aspekt();
  const zoom = () => LV.kart.bredde / vis.w;

  function avgrens(v) {
    const k = LV.kart;
    v.w = Math.max(k.bredde / MAKS_ZOOM, Math.min(k.bredde, v.w));
    const h = v.w * aspekt();
    v.x = Math.max(0, Math.min(k.bredde - v.w, v.x));
    // Er utsnittet høyere enn kartet (mobil, helt utzoomet), legges kartet midt i
    v.y = h >= k.hoyde ? (k.hoyde - h) / 2 : Math.max(0, Math.min(k.hoyde - h, v.y));
    return v;
  }

  function boksTilVis(b) {
    const k = LV.kart;
    const a = tilPunkt({ lon: b[0], lat: b[3] }), c = tilPunkt({ lon: b[2], lat: b[1] });
    const w = Math.max(c.x - a.x, (c.y - a.y) / aspekt());
    const h = w * aspekt();
    return avgrens({ x: (a.x + c.x) / 2 - w / 2, y: (a.y + c.y) / 2 - h / 2, w: w });
  }

  // Slår sammen temaer som ligger så tett at prikkene ville overlappet.
  function lagKlynger(temaer, terskel) {
    const klynger = [];
    // Start i de tetteste områdene, så ett sted (f.eks. Oslo) ikke deles på flere klynger
    const pk = temaer.map(t => ({ t, p: tilPunkt(t.sted) }));
    const naboer = pk.map(a => pk.filter(b => Math.hypot(a.p.x - b.p.x, a.p.y - b.p.y) < terskel).length);
    const ordnet = pk.map((o, i) => ({ t: o.t, n: naboer[i], i })).sort((a, b) => b.n - a.n || a.i - b.i).map(o => o.t);
    ordnet.forEach(t => {
      const p = tilPunkt(t.sted);
      // Avstanden måles fra klyngens første punkt, så klyngene ikke vokser seg store
      const naer = klynger.find(k => Math.hypot(k.sx - p.x, k.sy - p.y) < terskel);
      if (naer) {
        naer.temaer.push(t);
        const n = naer.temaer.length;
        naer.x = (naer.x * (n - 1) + p.x) / n;
        naer.y = (naer.y * (n - 1) + p.y) / n;
      } else {
        klynger.push({ x: p.x, y: p.y, sx: p.x, sy: p.y, temaer: [t] });
      }
    });
    return klynger;
  }

  // Kort navn på samlede prikker: «Washington, D.C. +2»
  function kortLapp(liste) {
    const navn = Array.from(new Set(liste.map(t => t.sted.navn)));
    return navn.length === 1 ? navn[0] : navn[0] + " +" + (navn.length - 1);
  }

  // Skjuler navnelapper som ville overlappet andre lapper eller prikker.
  // Lappen prøves først til høyre, så til venstre. Skjulte lapper vises
  // når man peker på prikken.
  function ryddLapper(kart) {
    const naler = Array.from(kart.querySelectorAll(".nal"));
    const prikker = naler.map(n => n.querySelector(".prikk").getBoundingClientRect());
    const vist = [];
    const kartR = kart.getBoundingClientRect();
    const overlapper = (a, b) => !(a.right + 4 < b.left || b.right + 4 < a.left || a.bottom + 2 < b.top || b.bottom + 2 < a.top);
    naler.map((n, i) => ({ n, i, vekt: n.classList.contains("klynge") ? 1 : 0 }))
      .sort((a, b) => b.vekt - a.vekt)
      .forEach(({ n, i }) => {
        const lapp = n.querySelector(".navnelapp");
        n.classList.remove("lapp-skjult");
        const proving = n.classList.contains("lapp-venstre") ? [true, false] : [false, true];
        let ok = false;
        for (const venstre of proving) {
          n.classList.toggle("lapp-venstre", venstre);
          const r = lapp.getBoundingClientRect();
          const innenfor = r.left >= kartR.left && r.right <= kartR.right && r.top >= kartR.top && r.bottom <= kartR.bottom;
          const kollisjon = vist.some(v => overlapper(r, v)) || prikker.some((p, j) => j !== i && overlapper(r, p));
          if (innenfor && !kollisjon) { vist.push(r); ok = true; break; }
        }
        if (!ok) n.classList.add("lapp-skjult");
      });
  }

  function steder(liste) {
    return Array.from(new Set(liste.map(t => t.sted.navn))).join(", ");
  }

  function lukkBoble(fokus) {
    const b = document.querySelector(".kartboble");
    if (b) {
      const fra = b.dataset.fra;
      b.remove();
      const knapp = fra && document.getElementById(fra);
      if (knapp) { knapp.setAttribute("aria-expanded", "false"); if (fokus !== false) knapp.focus(); }
    }
  }

  function visBoble(klynge, knapp) {
    lukkBoble(false);
    const kart = document.getElementById("kart");
    const boble = document.createElement("div");
    boble.className = "kartboble";
    boble.dataset.fra = knapp.id;
    boble.setAttribute("role", "dialog");
    boble.setAttribute("aria-label", "Temaer i " + steder(klynge.temaer));
    boble.innerHTML =
      '<button class="lukk" aria-label="Lukk">×</button>' +
      "<h3>" + LV.esc(steder(klynge.temaer)) + "</h3><ul>" +
      klynge.temaer.map(t =>
        '<li><a class="fag-' + t.fag + '" href="tema.html?id=' + encodeURIComponent(t.id) + '">' +
          LV.esc(t.tittel) + "<small>" + LV.esc(t.sted.navn) + " · " + LV.fagNavn[t.fag] + " · " + t.trinn + ". trinn</small></a></li>").join("") +
      "</ul>";
    kart.parentElement.appendChild(boble);

    // Plasser boblen ved nålen, men innenfor kartet
    const kb = kart.getBoundingClientRect();
    const bb = boble.getBoundingClientRect();
    const px = (klynge.x - vis.x) / vis.w * kb.width;
    const py = (klynge.y - vis.y) / visHoyde() * kb.height;
    let venstre = px - bb.width / 2;
    let topp = py + 22;
    if (topp + bb.height > kb.height - 6 && py - bb.height - 22 >= 6) topp = py - bb.height - 22;
    venstre = Math.max(6, Math.min(kb.width - bb.width - 6, venstre));
    topp = Math.max(6, topp);
    boble.style.left = venstre + "px";
    boble.style.top = topp + "px";

    knapp.setAttribute("aria-expanded", "true");
    boble.querySelector(".lukk").addEventListener("click", () => lukkBoble());
    boble.querySelector("a").focus();
  }

  // Trykk på en klynge: zoom inn hvis prikkene deler seg, ellers vis lista.
  function trykkKlynge(kl, knapp) {
    const kart = document.getElementById("kart");
    const skala = kart.getBoundingClientRect().width / LV.kart.bredde || 1;
    const p = kl.temaer.map(t => tilPunkt(t.sted));
    const xs = p.map(q => q.x), ys = p.map(q => q.y);
    const v = Math.min(...xs), o = Math.max(...xs), t = Math.min(...ys), b = Math.max(...ys);
    const forhold = 1 / aspekt();
    const w = Math.max((o - v) * 2.4, (b - t) * 2.4 * forhold, LV.kart.bredde / MAKS_ZOOM);
    const zNy = LV.kart.bredde / w;
    const deler = lagKlynger(kl.temaer, 34 / (skala * zNy)).length > 1;
    if (deler && zNy > zoom() * 1.2) {
      lukkBoble(false);
      const h = w / forhold;
      animerTil(avgrens({ x: (v + o) / 2 - w / 2, y: (t + b) / 2 - h / 2, w: w }), () => {
        // Hold fokus i kartet for tastaturbrukere
        const forste = kart.querySelector(".nal");
        if (forste && kart.contains(document.activeElement) === false && knapp === document.activeElement) forste.focus();
      });
    } else if (knapp.getAttribute("aria-expanded") === "true") lukkBoble();
    else visBoble(kl, knapp);
  }

  function byggKart() {
    const kart = document.getElementById("kart");
    const k = LV.kart;
    const ekvatorY = k.nord * k.bredde / 360;
    kart.innerHTML =
      '<svg viewBox="0 0 ' + k.bredde + " " + k.hoyde + '" preserveAspectRatio="none" aria-hidden="true" focusable="false">' +
      '<line class="ekvator" x1="0" y1="' + ekvatorY + '" x2="' + k.bredde + '" y2="' + ekvatorY + '"/>' +
      '<path class="land enkel" d="' + k.sti + '"/><path class="land detalj"/><path class="grenser"/></svg>' +
      '<div class="kart-landnavn" aria-hidden="true"></div><div class="kart-naler"></div>';
    const ramme = kart.parentElement;
    const kontroll = document.createElement("div");
    kontroll.className = "kart-zoom";
    kontroll.innerHTML =
      '<button type="button" data-zoom="inn" aria-label="Zoom inn" title="Zoom inn">+</button>' +
      '<button type="button" data-zoom="ut" aria-label="Zoom ut" title="Zoom ut">−</button>' +
      '<button type="button" data-zoom="hjem" aria-label="Vis hele verden" title="Hele verden">⌂</button>';
    ramme.insertBefore(kontroll, kart.nextSibling);
    const omr = document.createElement("div");
    omr.className = "kart-omrader";
    omr.setAttribute("role", "group");
    omr.setAttribute("aria-label", "Gå til et område på kartet");
    omr.innerHTML = '<span>Gå til:</span>' + OMRADER.map(o => '<button type="button" class="brikke" data-omrade="' + o.id + '">' + o.navn + "</button>").join("");
    ramme.querySelector(".kart-under").insertAdjacentElement("beforebegin", omr);
    const valg = document.createElement("button");
    valg.type = "button"; valg.className = "kart-prikkvalg"; valg.setAttribute("aria-pressed", "false");
    valg.innerHTML = '<span aria-hidden="true">📍</span> Skjul temaprikkene';
    ramme.querySelector(".kart-under").insertBefore(valg, document.getElementById("kart-antall"));
    valg.addEventListener("click", () => {
      utenPrikker = !utenPrikker; valg.setAttribute("aria-pressed", String(utenPrikker));
      lukkBoble(false); tegnKart(true);
    });

    kontroll.addEventListener("click", e => {
      const b = e.target.closest("[data-zoom]"); if (!b) return;
      if (b.dataset.zoom === "hjem") animerTil(avgrens({ x: 0, y: 0, w: k.bredde }));
      else zoomRundt(b.dataset.zoom === "inn" ? 2 : 0.5, 0.5, 0.5, true);
    });
    omr.addEventListener("click", e => {
      const b = e.target.closest("[data-omrade]"); if (!b) return;
      const o = OMRADER.find(x => x.id === b.dataset.omrade);
      animerTil(o.boks ? boksTilVis(o.boks) : avgrens({ x: 0, y: 0, w: k.bredde }));
    });
    kobleBevegelse(kart);
  }

  function zoomRundt(faktor, fx, fy, myk) {
    const mx = vis.x + fx * vis.w, my = vis.y + fy * visHoyde();
    const w = Math.max(LV.kart.bredde / MAKS_ZOOM, Math.min(LV.kart.bredde, vis.w / faktor));
    const h = w * aspekt();
    const mal = avgrens({ x: mx - fx * w, y: my - fy * h, w: w });
    if (myk) animerTil(mal);
    else { vis = mal; lukkBoble(false); tegnKart(false); planleggRydd(); }
  }

  let ryddTid;
  function planleggRydd() { clearTimeout(ryddTid); ryddTid = setTimeout(() => tegnKart(true), 140); }

  function animerTil(mal, ferdig) {
    lukkBoble(false);
    cancelAnimationFrame(animasjon);
    const fra = Object.assign({}, vis), start = performance.now();
    const varighet = matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 420;
    // Zoom logaritmisk, så det føles jevnt både inn og ut
    const steg = nu => {
      const t = varighet ? Math.min(1, (nu - start) / varighet) : 1;
      const e = t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
      const w = Math.exp(Math.log(fra.w) + (Math.log(mal.w) - Math.log(fra.w)) * e);
      const andel = fra.w === mal.w ? e : (fra.w - w) / (fra.w - mal.w);
      vis = { x: fra.x + (mal.x - fra.x) * andel, y: fra.y + (mal.y - fra.y) * andel, w: w };
      if (t < 1) { tegnKart(false); animasjon = requestAnimationFrame(steg); }
      else { vis = mal; tegnKart(true); if (ferdig) ferdig(); }
    };
    animasjon = requestAnimationFrame(steg);
  }

  // Dra for å flytte, klyp eller Ctrl + hjul for å zoome, dobbeltklikk for å zoome inn
  function kobleBevegelse(kart) {
    const pekere = new Map();
    let start = null, dro = false;
    const rel = (x, y) => { const r = kart.getBoundingClientRect(); return [(x - r.left) / r.width, (y - r.top) / r.height, r]; };

    kart.addEventListener("pointerdown", e => {
      if (e.pointerType === "mouse" && e.button !== 0) return;
      pekere.set(e.pointerId, { x: e.clientX, y: e.clientY });
      start = { vis: Object.assign({}, vis), punkter: new Map(pekere) };
      dro = false;
    });
    kart.addEventListener("pointermove", e => {
      if (!pekere.has(e.pointerId) || !start) return;
      pekere.set(e.pointerId, { x: e.clientX, y: e.clientY });
      const r = kart.getBoundingClientRect();
      if (pekere.size === 1) {
        const s = start.punkter.get(e.pointerId); if (!s) return;
        const dx = e.clientX - s.x, dy = e.clientY - s.y;
        if (!dro && Math.hypot(dx, dy) < 6) return;
        if (!dro) { dro = true; try { kart.setPointerCapture(e.pointerId); } catch (_) {} kart.classList.add("drar"); lukkBoble(false); }
        vis = avgrens({ x: start.vis.x - dx / r.width * start.vis.w, y: start.vis.y - dy / r.height * start.vis.w * aspekt(), w: start.vis.w });
        tegnKart(false);
      } else if (pekere.size === 2) {
        const [a, b] = Array.from(pekere.values());
        const [a0, b0] = Array.from(pekere.keys()).map(id => start.punkter.get(id));
        if (!a0 || !b0) { start = { vis: Object.assign({}, vis), punkter: new Map(pekere) }; return; }
        if (!dro) { dro = true; kart.classList.add("drar"); lukkBoble(false); }
        const d0 = Math.hypot(a0.x - b0.x, a0.y - b0.y) || 1, d1 = Math.hypot(a.x - b.x, a.y - b.y);
        const [fx, fy] = rel((a0.x + b0.x) / 2, (a0.y + b0.y) / 2);
        const [gx, gy] = rel((a.x + b.x) / 2, (a.y + b.y) / 2);
        const sv = start.vis, sh = sv.w * aspekt();
        const mx = sv.x + fx * sv.w, my = sv.y + fy * sh;
        const w = Math.max(LV.kart.bredde / MAKS_ZOOM, Math.min(LV.kart.bredde, sv.w * d0 / d1));
        const h = w * aspekt();
        vis = avgrens({ x: mx - gx * w, y: my - gy * h, w: w });
        tegnKart(false);
      }
    });
    const slipp = e => {
      if (!pekere.has(e.pointerId)) return;
      pekere.delete(e.pointerId);
      start = pekere.size ? { vis: Object.assign({}, vis), punkter: new Map(pekere) } : null;
      if (!pekere.size) {
        kart.classList.remove("drar");
        if (dro) { tegnKart(true); setTimeout(() => { dro = false; }, 0); }
      }
    };
    kart.addEventListener("pointerup", slipp);
    kart.addEventListener("pointercancel", slipp);
    // Et klikk rett etter at man har dratt, skal ikke åpne en prikk
    kart.addEventListener("click", e => { if (dro) { e.preventDefault(); e.stopPropagation(); } }, true);
    kart.addEventListener("dblclick", e => {
      if (e.target.closest(".nal")) return;
      const [fx, fy] = rel(e.clientX, e.clientY);
      zoomRundt(e.shiftKey ? 0.5 : 2, fx, fy, true);
    });
    kart.addEventListener("wheel", e => {
      // Vanlig rulling ruller siden. Ctrl/⌘ + hjul (og klyp på styreplate) zoomer kartet.
      if (!e.ctrlKey && !e.metaKey) { if (zoom() > 1.01 && Math.abs(e.deltaY) >= 1) visTips(); return; }
      e.preventDefault();
      const [fx, fy] = rel(e.clientX, e.clientY);
      zoomRundt(Math.exp(-e.deltaY * (e.deltaMode ? 0.05 : 0.0025)), fx, fy, false);
    }, { passive: false });
    kart.parentElement.addEventListener("keydown", e => {
      if (e.target.closest(".kartboble") || e.altKey) return;
      if (!e.target.closest(".kart, .kart-zoom")) return;
      const d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key];
      if (d && zoom() > 1) {
        e.preventDefault();
        vis = avgrens({ x: vis.x + d[0] * vis.w * 0.2, y: vis.y + d[1] * visHoyde() * 0.2, w: vis.w });
        lukkBoble(false); tegnKart(false); planleggRydd();
      } else if (e.key === "+" || e.key === "=") { e.preventDefault(); zoomRundt(2, .5, .5, true); }
      else if (e.key === "-") { e.preventDefault(); zoomRundt(.5, .5, .5, true); }
      else if (e.key === "0") { e.preventDefault(); animerTil(avgrens({ x: 0, y: 0, w: LV.kart.bredde })); }
    });
  }

  let tipsTid;
  function visTips() {
    const t = document.getElementById("kart-tips"); if (!t) return;
    t.hidden = false; clearTimeout(tipsTid);
    tipsTid = setTimeout(() => { t.hidden = true; }, 1600);
  }

  function hentDetalj() {
    if (detalj !== "ingen") return;
    detalj = "laster";
    LV.lastSkript("data/kart-detalj.js").then(() => {
      const kart = document.getElementById("kart");
      if (!LV.kartDetalj || !kart) { detalj = "ingen"; return; }
      kart.querySelector(".land.detalj").setAttribute("d", LV.kartDetalj.land);
      kart.querySelector(".grenser").setAttribute("d", LV.kartDetalj.grenser);
      detalj = "klar";
      tegnKart(true);
    }).catch(() => { detalj = "feil"; });
  }

  // Landnavn når man har zoomet inn (bare store nok land, og ikke oppå hverandre)
  function tegnLandnavn(kart, skala, z, prikker) {
    const lag = kart.querySelector(".kart-landnavn");
    if (detalj !== "klar" || (z < DETALJ_FRA && !utenPrikker)) { lag.innerHTML = ""; return; }
    const sh = visHoyde(), ut = [];
    const kb = { w: LV.kart.bredde * skala, h: LV.kart.bredde * skala * aspekt() };
    // Landnavn skal ikke ligge under prikkene
    const plass = prikker.map(([fx, fy]) => ({ l: fx * kb.w - 18, r: fx * kb.w + 18, t: fy * kb.h - 18, b: fy * kb.h + 18 }));
    const zs = z * skala;
    LV.kartDetalj.navn.forEach(([navn, x, y, a, lite]) => {
      // Store land vises når de er store nok på skjermen. Små land og øyer
      // (merket «lite») får en prikk og vises når man har zoomet godt inn.
      const flate = a * zs * zs, stort = flate >= 900;
      if (!stort && !(lite && zs >= 5) && !(!lite && flate >= 350 && zs >= 2.5)) return;
      const fx = (x - vis.x) / vis.w, fy = (y - vis.y) / sh;
      if (fx < 0.02 || fx > 0.98 || fy < 0.04 || fy > 0.96) return;
      const bx = navn.length * (stort ? 7.2 : 6.2) + 8, px = fx * kb.w, py = fy * kb.h;
      // Små land med prikk: prikken står på landet, navnet til høyre for den
      const r = !stort && lite ? { l: px - 4, r: px + bx + 6, t: py - 8, b: py + 8 } : { l: px - bx / 2, r: px + bx / 2, t: py - 9, b: py + 9 };
      if (plass.some(q => !(r.r < q.l || q.r < r.l || r.b < q.t || q.b < r.t))) return;
      plass.push(r);
      ut.push('<span' + (stort ? "" : ' class="lite' + (lite ? " punkt" : "") + '"') + ' style="left:' + (fx * 100) + "%;top:" + (fy * 100) + '%">' + LV.esc(navn) + "</span>");
    });
    lag.innerHTML = ut.join("");
  }

  function tegnKart(rydd) {
    const kart = document.getElementById("kart");
    if (!kart || !LV.kart) return;
    const k = LV.kart;
    if (!vis) { byggKart(); vis = avgrens({ x: 0, y: 0, w: k.bredde }); }
    else avgrens(vis);
    // Et tema kan ha flere steder (ekstraSteder) – hvert sted blir en egen prikk
    const medSted = [];
    LV.temaer.filter(t => t.sted).forEach(t => [t.sted].concat(t.ekstraSteder || []).forEach(s => medSted.push(s === t.sted ? t : Object.assign({}, t, { sted: s }))));
    const z = zoom(), sh = visHoyde();

    kart.querySelector("svg").setAttribute("viewBox", vis.x + " " + vis.y + " " + vis.w + " " + sh);
    // Uten temaprikker vises landegrenser og landnavn med en gang
    if (z >= DETALJ_FRA || utenPrikker) hentDetalj();
    kart.classList.toggle("detaljert", detalj === "klar" && (z >= DETALJ_FRA || utenPrikker));
    kart.classList.toggle("uten-prikker", utenPrikker);
    kart.classList.toggle("zoomet", z > 1.01);
    kart.classList.toggle("beveger", !rydd);

    // Hvor tett prikker kan ligge, avhenger av hvor stort kartet vises
    const skala = kart.getBoundingClientRect().width / k.bredde || 1;
    const terskel = 34 / (skala * z);
    const klynger = utenPrikker ? [] : lagKlynger(medSted, terskel);
    // Samme tema to ganger i én klynge (to steder som ligger tett) vises bare én gang
    klynger.forEach(kl => { const sett = new Set(); kl.temaer = kl.temaer.filter(t => !sett.has(t.id) && sett.add(t.id)); });
    sistKlynger = klynger;

    let h = "", synlige = 0;
    const synligeId = new Set();
    const prikker = [];
    klynger.forEach((kl, i) => {
      const fx = (kl.x - vis.x) / vis.w, fy = (kl.y - vis.y) / sh;
      if (fx < -0.01 || fx > 1.01 || fy < -0.02 || fy > 1.02) return;
      synlige++; kl.temaer.forEach(t => synligeId.add(t.id)); prikker.push([fx, fy]);
      const venstre = (fx * 100) + "%", topp = (fy * 100) + "%";
      const lappKlasse = fx > 0.78 ? " lapp-venstre" : "";
      if (kl.temaer.length === 1) {
        const t = kl.temaer[0];
        h += '<a class="nal fag-' + t.fag + lappKlasse + '" style="left:' + venstre + ";top:" + topp + '" href="tema.html?id=' + encodeURIComponent(t.id) + '"' +
          ' aria-label="' + LV.esc(t.tittel + " (" + t.sted.navn + ")") + '">' +
          '<span class="prikk"></span><span class="navnelapp" aria-hidden="true">' + LV.esc(t.sted.navn) + "</span></a>";
      } else {
        h += '<button type="button" class="nal klynge' + lappKlasse + '" id="klynge-' + i + '" data-klynge="' + i + '" aria-expanded="false"' +
          ' style="left:' + venstre + ";top:" + topp + '"' +
          ' aria-label="' + kl.temaer.length + " temaer: " + LV.esc(steder(kl.temaer)) + '">' +
          '<span class="prikk">' + kl.temaer.length + '</span><span class="navnelapp" aria-hidden="true">' + LV.esc(kortLapp(kl.temaer)) + "</span></button>";
      }
    });
    // Behold fokus på samme prikk når kartet tegnes på nytt
    const aktiv = document.activeElement && kart.contains(document.activeElement) ? document.activeElement.getAttribute("aria-label") : null;
    const lag = kart.querySelector(".kart-naler");
    lag.innerHTML = h;
    if (aktiv) { const f = Array.from(lag.querySelectorAll(".nal")).find(n => n.getAttribute("aria-label") === aktiv); if (f) f.focus({ preventScroll: true }); }
    kart.classList.toggle("mange", synlige > 12);
    if (rydd) {
      if (synlige <= 12) ryddLapper(kart);
      tegnLandnavn(kart, skala, z, prikker);
    }

    lag.querySelectorAll("[data-klynge]").forEach(b =>
      b.addEventListener("click", e => {
        e.stopPropagation();
        trykkKlynge(klynger[Number(b.dataset.klynge)], b);
      }));

    const n = new Set(medSted.map(t => t.id)).size;
    const ramme = kart.parentElement;
    ramme.querySelectorAll("[data-zoom=inn]").forEach(b => { b.disabled = z >= MAKS_ZOOM - 0.01; });
    ramme.querySelectorAll("[data-zoom=ut], [data-zoom=hjem]").forEach(b => { b.disabled = z <= 1.01; });
    document.getElementById("kart-antall").textContent = utenPrikker ? "Temaprikkene er skjult" : z > 1.01
      ? synligeId.size + " av " + n + " temaer i dette utsnittet"
      : n + (n === 1 ? " tema" : " temaer") + " på kartet – og flere kommer";
  }

  // ---------- Dagens begrep (samme begrep for alle hele dagen) ----------
  function dagensBegrep(forskyv) {
    const boks = document.getElementById("dagens-begrep"), L = LV.dagensBegrep;
    if (!boks || !L || !L.length) return;
    const dag = Math.floor((Date.now() - new Date().getTimezoneOffset() * 60000) / 86400000);
    const i = (((dag * 37 + (forskyv || 0)) % L.length) + L.length) % L.length;
    const [ord, forkl, id, tittel, en] = L[i];
    boks.hidden = false;
    boks.innerHTML = '<h2><span aria-hidden="true">💡</span> Dagens begrep</h2><p class="db-ord"' + (en ? ' lang="en"' : "") + ">" + LV.esc(ord) + '</p><p class="db-forkl"' + (en ? ' lang="en"' : "") + ">" + LV.esc(forkl) + '</p><p class="db-bunn"><a href="tema.html?id=' + encodeURIComponent(id) + '">Fra temaet: ' + LV.esc(tittel) + ' →</a> <a href="begreper.html?sok=' + encodeURIComponent(ord) + '">Alle begrepene</a></p>';
  }

  // ---------- Visste du at …? ----------
  const alleFakta = [];
  let forrige = -1;
  function visFakta() {
    const boks = document.getElementById("visste");
    if (!boks || !alleFakta.length) { if (boks) boks.hidden = true; return; }
    let i = Math.floor(Math.random() * alleFakta.length);
    if (alleFakta.length > 1 && i === forrige) i = (i + 1) % alleFakta.length;
    forrige = i;
    const f = alleFakta[i];
    const en = f.tema.sprak === "en";
    boks.className = "visste";
    boks.lang = en ? "en" : "nb";
    boks.innerHTML =
      "<h2>" + (en ? "Did you know …?" : "Visste du at …?") + "</h2>" +
      "<p>" + LV.esc(f.tekst) + "</p>" +
      '<div class="visste-bunn"><a href="tema.html?id=' + encodeURIComponent(f.tema.id) + '">' +
        (en ? "Read more: " : "Les mer: ") + LV.esc(f.tema.tittel) + " →</a>" +
      '<button class="knapp" id="ny-fakta" lang="nb">Vis en ny</button></div>';
    document.getElementById("ny-fakta").addEventListener("click", visFakta);
  }

  // ---------- Temakort og filter ----------
  let fag = "";
  let trinn = "";
  let emne = "";

  function oppdaterAdresse() {
    const p = new URLSearchParams();
    if (fag) p.set("fag", fag);
    if (emne) p.set("emne", emne);
    if (trinn) p.set("trinn", trinn);
    history.replaceState(null, "", "index.html" + (p.toString() ? "?" + p : "") + "#temaer");
  }

  function tegnEmnevelger() {
    const velger = document.getElementById("emnevelger");
    const intro = document.getElementById("emne-intro");
    velger.hidden = fag !== "samfunnsfag";
    const stripe = document.getElementById("landstripe");
    if (stripe && LV.landliste) {
      stripe.hidden = fag !== "engelsk";
      stripe.innerHTML = '<h3>Landsider – fakta, kartquiz og quiz om engelskspråklige land</h3><ul>' +
        LV.landliste.map(l => '<li><a href="land.html?id=' + encodeURIComponent(l.id) + '"><span aria-hidden="true">' + l.flagg + "</span>" + LV.esc(l.norsk) + "</a></li>").join("") +
        '<li><a href="sport.html" lang="en"><span aria-hidden="true">🏆</span>Sport</a></li><li><a href="land.html">Alle landsidene →</a></li></ul>';
    }
    const gstripe = document.getElementById("grammatikkstripe");
    if (gstripe && LV.grammatikkListe) {
      gstripe.hidden = fag !== "engelsk";
      gstripe.innerHTML = '<h3><a href="grammatikk.html" lang="en">Grammar and vocabulary</a> – forklaringer, ordlister og øvelser</h3><ul>' +
        LV.grammatikkListe.map(e => '<li><a href="grammatikk.html?id=' + encodeURIComponent(e.id) + '" lang="en"><span aria-hidden="true">' + e.ikon + "</span>" + LV.esc(e.tittel) + "</a></li>").join("") +
        '<li><a href="grammatikk.html">Alle emnene →</a></li></ul>';
    }
    const lstripe = document.getElementById("lesestripe");
    if (lstripe && LV.lesetekster) {
      lstripe.hidden = fag !== "engelsk";
      lstripe.innerHTML = '<h3><a href="lesing.html" lang="en">Reading Room</a> – noveller og sanne historier med lett versjon og oppgaver</h3><ul>' +
        LV.lesetekster.map(t => '<li><a href="lesing.html?id=' + encodeURIComponent(t.id) + '" lang="en"><span aria-hidden="true">' + t.ikon + "</span>" + LV.esc(t.tittel) + "</a></li>").join("") +
        '<li><a href="lesing.html">Alle tekstene →</a></li></ul>';
    }
    const e = emne && LV.emner[emne];
    intro.hidden = !e || velger.hidden;
    if (e) intro.textContent = e.tekst;
    if (velger.hidden) return;
    const sf = LV.temaer.filter(t => t.fag === "samfunnsfag");
    velger.innerHTML = '<button class="emneknapp" data-emne=""><span class="ikon" aria-hidden="true">📚</span><span>Alle deler<small>' + sf.length + ' temaer</small></span></button>' +
      Object.keys(LV.emner).map(k => {
        const n = sf.filter(t => t.emne === k).length;
        return '<button class="emneknapp" data-emne="' + k + '"><span class="ikon" aria-hidden="true">' + LV.emner[k].ikon + "</span><span>" +
          LV.emner[k].navn + "<small>" + n + (n === 1 ? " tema" : " temaer") + "</small></span></button>";
      }).join("");
    velger.querySelectorAll("[data-emne]").forEach(b => {
      b.setAttribute("aria-pressed", String(b.dataset.emne === emne));
      b.addEventListener("click", function () {
        emne = b.dataset.emne;
        oppdaterAdresse();
        tegnListe();
      });
    });
  }

  function temakort(t, niva) {
    const h = "h" + (niva || 3);
    return '<li><a class="temakort med-bilde fag-' + t.fag + '" href="tema.html?id=' + encodeURIComponent(t.id) + '">' +
      (t.bilde ? '<span class="bilde"><img src="' + LV.esc(t.bilde) + '" alt="' + LV.esc(t.bildeAlt || "") + '" loading="lazy"></span>' : "") +
      '<span class="innhold">' + LV.merker(t) +
      "<" + h + ' class="tk-tittel">' + LV.esc(t.tittel) + "</" + h + "><p>" + LV.esc(t.kort) + "</p>" +
      (t.kreditt ? '<span class="kreditt">Foto: ' + LV.esc(t.kreditt) + (t.kilde ? " / " + LV.esc(t.kilde) : "") + "</span>" : "") +
      "</span></a></li>";
  }

  let gruppering = "fag";
  function tegnListe() {
    const liste = document.getElementById("temaliste");
    const utvalg = LV.temaer
      .filter(t => !fag || t.fag === fag)
      .filter(t => !emne || t.emne === emne)
      .filter(t => !trinn || String(t.trinn) === trinn)
      .sort((a, b) => a.tittel.localeCompare(b.tittel, "nb"));

    document.getElementById("liste-tittel").textContent =
      (fag ? LV.fagNavn[fag] : "Alle temaer") + (emne && LV.emner[emne] ? ": " + LV.emner[emne].navn.toLowerCase() : "") + (trinn ? " – " + trinn + ". trinn" : "");
    tegnEmnevelger();

    // Gruppér etter fag og trinn (eller trinn og fag)
    const fagListe = ["samfunnsfag", "engelsk"].filter(f => utvalg.some(t => t.fag === f));
    const trinnListe = [8, 9, 10].filter(tr => utvalg.some(t => t.trinn === tr));
    const ytre = gruppering === "fag" ? fagListe : trinnListe, indre = gruppering === "fag" ? trinnListe : fagListe;
    const navnY = y => gruppering === "fag" ? LV.fagNavn[y] : y + ". trinn";
    const navnI = i => gruppering === "fag" ? i + ". trinn" : LV.fagNavn[i];
    const passer = (t, y, i) => gruppering === "fag" ? t.fag === y && t.trinn === i : t.trinn === y && t.fag === i;
    const id = (y, i) => "tg-" + y + (i != null ? "-" + i : "");
    let hopp = "", h = "";
    ytre.forEach(y => {
      const iY = indre.filter(i => utvalg.some(t => passer(t, y, i)));
      const antY = utvalg.filter(t => iY.some(i => passer(t, y, i))).length;
      const fagKl = gruppering === "fag" ? " fag-" + y : "";
      h += '<section class="tg-gruppe' + fagKl + '" id="' + id(y) + '" aria-labelledby="' + id(y) + '-h"><h3 id="' + id(y) + '-h" class="tg-tittel">' + LV.esc(navnY(y)) + ' <span class="tg-antall">' + antY + (antY === 1 ? " tema" : " temaer") + "</span></h3>";
      iY.forEach(i => {
        const t = utvalg.filter(x => passer(x, y, i));
        const ik = gruppering === "trinn" ? " fag-" + i : "";
        h += '<div class="tg-under' + ik + '" id="' + id(y, i) + '"><h4 class="tg-undertittel">' + LV.esc(navnI(i)) + ' <span class="tg-antall">' + t.length + '</span></h4><ul class="temaliste">' + t.map(x => temakort(x, 5)).join("") + "</ul></div>";
        hopp += '<a href="#' + id(y, i) + '">' + LV.esc(navnY(y)) + " · " + LV.esc(navnI(i)) + " <small>(" + t.length + ")</small></a>";
      });
      h += "</section>";
    });
    liste.innerHTML = utvalg.length ? (ytre.length * indre.length > 1 ? '<nav class="tg-hopp" aria-label="Hopp til gruppe">' + hopp + "</nav>" : "") + h : '<p class="tom">Ingen temaer her ennå.</p>';

    document.querySelectorAll("[data-trinn]").forEach(b =>
      b.setAttribute("aria-pressed", String(b.dataset.trinn === trinn)));
    document.querySelectorAll("[data-fagvalg]").forEach(b =>
      b.setAttribute("aria-pressed", String(b.dataset.fagvalg === fag)));
    document.querySelectorAll("[data-gruppering]").forEach(b =>
      b.setAttribute("aria-pressed", String(b.dataset.gruppering === gruppering)));
    document.querySelectorAll(".fagkort").forEach(a =>
      a.setAttribute("aria-current", String(a.dataset.fag === fag)));
  }

  document.addEventListener("DOMContentLoaded", function () {
    const k = LV.config;
    document.getElementById("sidetittel").textContent = k.navn;
    document.getElementById("undertittel").textContent = k.undertittel;

    fag = LV.param("fag") || "";
    trinn = LV.param("trinn") || "";
    if (LV.param("vis") === "trinn") gruppering = "trinn";
    emne = LV.emner[LV.param("emne")] ? LV.param("emne") : "";
    if (emne) fag = "samfunnsfag";

    ["samfunnsfag", "engelsk"].forEach(f => {
      const n = LV.temaer.filter(t => t.fag === f).length;
      const el = document.querySelector('[data-antall="' + f + '"]');
      if (el) el.textContent = n + (n === 1 ? " tema" : " temaer") + " →";
    });

    LV.temaer.forEach(t => (t.fakta || []).forEach(tekst => alleFakta.push({ tekst: tekst, tema: t })));

    tegnKart(true);
    visFakta();
    dagensBegrep();
    tegnListe();

    document.querySelectorAll("[data-trinn]").forEach(b => b.addEventListener("click", function () {
      trinn = b.dataset.trinn;
      oppdaterAdresse();
      tegnListe();
    }));
    document.querySelectorAll("[data-fagvalg]").forEach(b => b.addEventListener("click", function () {
      fag = b.dataset.fagvalg;
      if (fag !== "samfunnsfag") emne = "";
      oppdaterAdresse();
      tegnListe();
    }));
    document.querySelectorAll("[data-gruppering]").forEach(b => b.addEventListener("click", function () {
      gruppering = b.dataset.gruppering;
      tegnListe();
    }));

    document.addEventListener("click", e => {
      if (!e.target.closest(".kartboble") && !e.target.closest(".klynge")) {
        lukkBoble(false);
      }
    });
    document.addEventListener("keydown", e => { if (e.key === "Escape" && document.querySelector(".kartboble")) lukkBoble(); });

    let tid;
    window.addEventListener("resize", () => { clearTimeout(tid); tid = setTimeout(() => tegnKart(true), 150); });
  });
})();
