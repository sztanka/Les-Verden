/* =========================================================
   Les verden – samler innhold fra alle temaene
   Brukes av tidslinjen og begrepsbanken. Temafilene lastes én
   etter én (de bruker alle window.LV.tema), og det som trengs,
   kopieres ut. Ingenting lagres.
   ========================================================= */

(function () {
  const LV = window.LV;

  // Laster alle temafilene i oversikt.js. Gir en liste med { kat, tema }.
  LV.lastAlleTemaer = async function () {
    const resultat = [];
    for (const kat of LV.temaer) {
      try {
        LV.tema = null;
        await LV.lastSkript("data/temaer/" + encodeURIComponent(kat.id) + ".js");
        if (LV.tema && LV.tema.id === kat.id) resultat.push({ kat: kat, tema: LV.tema });
      } catch (e) {
        console.warn(e.message);
      }
    }
    LV.tema = null;
    return resultat;
  };

  // Gjør en dato-tekst om til et tall som kan sorteres.
  // Forstår f.eks. «1.9.1939», «9.–10.11.1938», «Mars 1938», «Juli–okt. 1940»,
  // «1760-tallet», «ca. 500 fvt.», «ca. 10 000 fvt.», «c. 2500 BCE», «ca. 150 evt.»,
  // «ca. år 1 evt.», «11 September 2001», «1861–1865».
  const MANEDER = [
    ["jan"], ["feb"], ["mar"], ["apr"], ["mai", "may"], ["jun"],
    ["jul"], ["aug"], ["sep"], ["okt", "oct"], ["nov"], ["des", "dec"]
  ];
  LV.tidsar = function (dato) {
    const t = String(dato).toLowerCase().replace(/(\d)[\s\u00a0\u202f,](?=\d{3}\b)/g, "$1");
    const fvt = /f\.\s*kr|\bfvt\b|f\.\s*v\.\s*t|\bbce?\b/.test(t);
    let m = t.match(/\d{3,5}/), ar;
    if (m) ar = Number(m[0]);
    else { const s = t.match(/(?:^|ca\.\s*|c\.\s*|år\s+|by\s+c\.\s*)(\d{1,2})(?![.\d])/); if (!s) return null; ar = Number(s[1]); }
    return fvt ? -ar : ar;
  };
  LV.tidsnokkel = function (dato) {
    const ar = LV.tidsar(dato);
    if (ar == null) return 0;
    const t = String(dato).toLowerCase();
    let maned = 0, dag = 0;
    const tall = t.match(/(\d{1,2})\.\s*(\d{1,2})\.\s*\d{3,4}/);
    if (tall) {
      dag = Number(tall[1]); maned = Number(tall[2]);
    } else {
      const ord = t.match(/[a-zæøå]{3,}/g) || [];
      for (const o of ord) {
        const i = MANEDER.findIndex(m => m.some(p => o.startsWith(p)));
        if (i >= 0) { maned = i + 1; break; }
      }
      const d = t.match(/^(\d{1,2})\.?\s+[a-zæøå]/);
      if (d && maned) dag = Number(d[1]);
    }
    return ar * 10000 + maned * 100 + dag;
  };

  // Hvor like to tekster er (andel felles ord). Brukes for å slå sammen like hendelser.
  const STOPPORD = new Set(["blir", "ble", "samme", "også", "etter", "med", "mot", "som", "være", "the", "with", "from", "that", "this", "their", "after", "first", "første", "gang"]);
  LV.likhet = function (a, b) {
    const ord = s => new Set(String(s).toLowerCase().replace(/\*\*/g, "").split(/[^a-zæøåäöüé0-9]+/).filter(w => w.length > 3 && !STOPPORD.has(w)));
    const A = ord(a), B = ord(b);
    if (!A.size || !B.size) return 0;
    let felles = 0;
    A.forEach(w => { if (B.has(w)) felles++; });
    return felles / Math.min(A.size, B.size);
  };

  // Slår sammen samme hendelse fra flere temaer – også på tvers av norsk og engelsk.
  // liste: [{ dato, tekst, nokkel, sprak, temaer: [{ id, … }] }], sortert etter nokkel.
  // To hendelser regnes som like når datoene passer sammen (samme år, og måned/dag er like
  // eller mangler i den ene) og tekstene deler sjeldne navn eller mange ord.
  // En sammenslått hendelse har aldri to punkter fra samme tema.
  const VANLIGE = new Set(("norge norges norsk norske norway norwegian sverige svensk svenske sweden danmark denmark tyskland tyske germany german " +
    "frankrike france french russland russia russian storbritannia britain british england english europa europe european usa amerika america american " +
    "india indian kina china italia italy spania spain japan sovjetunionen soviet verden world united states kingdom oslo london paris " +
    "første andre etter under the this that with from their there første krigen krig kongen konge king president stortinget kongressen congress " +
    "blir blev ble skal kommer gjør fram fikk south north east west sør nord øst vest northern southern " +
    "trer kraft innført innføres vedtatt vedtar opprettet stiftet grunnlagt into force come comes becomes become founded introduced passed signed " +
    "national nasjonal nasjonale prime minister statsminister president king queen dronning parliament government regjeringen supreme court høyesterett " +
    "january february march april june july august september october november december januar februar mars juni juli oktober desember " +
    "monday tuesday wednesday thursday friday saturday sunday mandag tirsdag onsdag torsdag fredag lørdag søndag").split(" "));
  const ordstammer = t => new Set(String(t).toLowerCase().replace(/\*\*/g, "").split(/[^\p{L}\p{N}]+/u)
    .filter(w => w.length > 3 && !STOPPORD.has(w) && !VANLIGE.has(w)).map(w => w.slice(0, 6)));
  // Egennavn: ord med stor forbokstav som aldri brukes med liten forbokstav i noen av tekstene
  let smaa = new Set();
  // Ord først i en setning teller bare hvis det samme navnet står midt i en setning i den andre teksten.
  const FORKORT = /^(fn|fns|usa|us|uk|eu)$/;
  const navn = (t, midt) => {
    const r = String(t).replace(/\*\*/g, "");
    const ord = (r.match(midt ? /(?<![.!?:«]\s*|^\s*)\p{Lu}[\p{L}’']{3,}/gu : /\p{Lu}[\p{L}’']{3,}/gu) || []).map(w => w.toLowerCase()).filter(w => !VANLIGE.has(w) && !STOPPORD.has(w) && !smaa.has(w));
    const fork = (r.match(/\b\p{Lu}{2,}\b/gu) || []).map(w => w.toLowerCase()).filter(w => !FORKORT.test(w));
    return new Set(ord.concat(fork));
  };
  function passerDato(a, b) {
    if (a.ar !== b.ar) return false;
    const ma = Math.floor(a.nokkel / 100) % 100, mb = Math.floor(b.nokkel / 100) % 100, da = a.nokkel % 100, db = b.nokkel % 100;
    if (ma && mb && ma !== mb) return false;
    if (da && db && da !== db) return false;
    if (/[–-]\s*\d/.test(a.dato) !== /[–-]\s*\d/.test(b.dato)) return false;
    return true;
  }
  function poeng(a, b) {
    if (!passerDato(a, b)) return 0;
    let felles = 0; a.stammer.forEach(w => { if (b.stammer.has(w)) felles++; });
    const sim = a.stammer.size && b.stammer.size ? felles / Math.min(a.stammer.size, b.stammer.size) : 0;
    let fn = 0; a.navn.forEach(w => { if (b.navn.has(w) && (a.midt.has(w) || b.midt.has(w))) fn++; });
    const lik = a.nokkel === b.nokkel;
    const sammeTekst = String(a.tekst).toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim() === String(b.tekst).toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim();
    if (lik ? sammeTekst || felles >= 3 || (sim >= 0.5 && felles >= 2) || (sim >= 0.99 && felles >= 1) || fn >= 1 : (sim >= 0.6 && felles >= 2) || (fn >= 1 && sim >= 0.3) || fn >= 2) return sim + fn + (sammeTekst ? 3 : 0.01);
    return 0;
  }
  LV.slaSammenHendelser = function (liste) {
    smaa = new Set();
    liste.forEach(h => (String(h.tekst).match(/(?<![.!?:]\s|^)\b\p{Ll}[\p{L}’'-]{3,}/gu) || []).forEach(w => smaa.add(w)));
    const H = liste.map((h, i) => Object.assign({}, h, { i: i, ar: LV.tidsar(h.dato), stammer: ordstammer(h.tekst), navn: navn(h.tekst), midt: navn(h.tekst, true), gruppe: i }));
    const grupper = H.map(h => [h]);
    const par = [];
    for (let x = 0; x < H.length; x++) for (let y = x + 1; y < H.length; y++) {
      if (H[x].ar !== H[y].ar) { if (H[y].ar > H[x].ar) break; continue; }
      if (H[x].temaer.some(t => H[y].temaer.some(u => u.id === t.id))) continue;
      const p = poeng(H[x], H[y]); if (p) par.push([p, x, y]);
    }
    par.sort((a, b) => b[0] - a[0]);
    par.forEach(([, x, y]) => {
      const gx = H[x].gruppe, gy = H[y].gruppe; if (gx === gy) return;
      const A = grupper[gx], B = grupper[gy];
      // Ett punkt per tema, og alle datoene må passe sammen
      if (A.some(a => B.some(b => a.temaer[0].id === b.temaer[0].id || !passerDato(a, b)))) return;
      B.forEach(b => { b.gruppe = gx; A.push(b); }); grupper[gy] = [];
    });
    const ut = [];
    grupper.forEach(g => {
      if (!g.length) return;
      const pres = h => (h.nokkel % 100 ? 2 : 0) + (Math.floor(h.nokkel / 100) % 100 ? 1 : 0);
      const datoKilde = g.slice().sort((a, b) => pres(b) - pres(a))[0];
      const norske = g.filter(h => h.sprak === "nb"), tekstKilde = (norske.length ? norske : g).slice().sort((a, b) => b.tekst.length - a.tekst.length)[0];
      const temaer = []; g.forEach(h => h.temaer.forEach(t => { if (!temaer.some(x => x.id === t.id)) temaer.push(t); }));
      ut.push(Object.assign({}, tekstKilde, { dato: tekstKilde.sprak === datoKilde.sprak ? datoKilde.dato : tekstKilde.dato, nokkel: Math.max(tekstKilde.nokkel, datoKilde.nokkel), temaer: temaer, antall: g.length }));
    });
    ut.forEach(h => { delete h.stammer; delete h.navn; delete h.midt; delete h.gruppe; delete h.i; });
    return ut.sort((a, b) => a.nokkel - b.nokkel);
  };

  // Enkel formatering: **fet** (samme som på temasidene, men uten ordforklaringer).
  LV.enkelFormat = function (tekst) {
    return LV.esc(tekst).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
  };
})();
