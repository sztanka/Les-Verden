/* =========================================================
   Les verden – British or American? (british-american.html)
   Spill og oppslag om forskjeller mellom britisk og amerikansk
   engelsk: stavemåter og ord. Uttale med nettleserens egne
   stemmer (britisk og amerikansk) hvis de finnes. Ingenting lagres.
   ========================================================= */
(function () {
  const LV = window.LV;
  const $ = id => document.getElementById(id);
  const esc = s => LV.esc(String(s == null ? "" : s));
  // [britisk, amerikansk, type (s = stavemåte, o = ord), norsk, merknad]
  const PAR = [
    ["colour", "color", "s", "farge", "Mange britiske ord på -our skrives -or i amerikansk: favourite/favorite, neighbour/neighbor, humour/humor."],
    ["favourite", "favorite", "s", "favoritt", ""],
    ["neighbour", "neighbor", "s", "nabo", ""],
    ["centre", "center", "s", "sentrum", "Britisk -re blir ofte -er i amerikansk: theatre/theater, metre/meter."],
    ["theatre", "theater", "s", "teater", ""],
    ["metre", "meter", "s", "meter", "I britisk engelsk er «meter» et måleapparat, mens lengdeenheten skrives «metre»."],
    ["travelled", "traveled", "s", "reiste", "Britisk dobler ofte l-en: travelled, cancelled, travelling. Amerikansk gjør det sjelden."],
    ["cancelled", "canceled", "s", "avlyst", ""],
    ["programme", "program", "s", "program (på TV, i skolen)", "Et dataprogram heter «program» både i britisk og amerikansk engelsk."],
    ["defence", "defense", "s", "forsvar", "Britisk -ce blir ofte -se i amerikansk: defence/defense, offence/offense."],
    ["catalogue", "catalog", "s", "katalog", ""],
    ["grey", "gray", "s", "grå", ""],
    ["tyre", "tire", "s", "dekk (på bil eller sykkel)", "«Tire» betyr også «bli sliten» – det gjelder både britisk og amerikansk."],
    ["cheque", "check", "s", "sjekk (til betaling)", ""],
    ["jewellery", "jewelry", "s", "smykker", ""],
    ["aluminium", "aluminum", "s", "aluminium", "Ordet uttales også forskjellig: britisk har fem stavelser, amerikansk fire."],
    ["pyjamas", "pajamas", "s", "pyjamas", ""],
    ["mum", "mom", "s", "mamma", ""],
    ["analyse", "analyze", "s", "analysere", ""],
    ["flat", "apartment", "o", "leilighet", ""],
    ["lift", "elevator", "o", "heis", ""],
    ["lorry", "truck", "o", "lastebil", "«Truck» brukes også i britisk engelsk i dag."],
    ["petrol", "gas", "o", "bensin", "«Gas» er kort for «gasoline»."],
    ["pavement", "sidewalk", "o", "fortau", "I amerikansk engelsk betyr «pavement» selve veidekket."],
    ["motorway", "highway", "o", "motorvei", "Amerikanerne sier også «freeway» og «interstate»."],
    ["car park", "parking lot", "o", "parkeringsplass", ""],
    ["queue", "line", "o", "kø", "Briter «queue up», amerikanere «stand in line»."],
    ["holiday", "vacation", "o", "ferie", "I amerikansk engelsk er «holidays» helligdager, som jul og Thanksgiving."],
    ["autumn", "fall", "o", "høst", "Begge ordene forstås begge steder."],
    ["biscuit", "cookie", "o", "kjeks / småkake", "En amerikansk «biscuit» er et slags mykt brød, ikke en kjeks."],
    ["crisps", "chips", "o", "potetgull", "Pass på: Britiske «chips» er det amerikanerne kaller «fries»!"],
    ["chips", "French fries", "o", "pommes frites", "Fish and chips = fisk med pommes frites."],
    ["sweets", "candy", "o", "godteri", ""],
    ["trousers", "pants", "o", "bukse", "Pass på: I britisk engelsk betyr «pants» underbukse!"],
    ["jumper", "sweater", "o", "genser", ""],
    ["trainers", "sneakers", "o", "joggesko", ""],
    ["rubbish", "garbage", "o", "søppel", "Amerikanerne sier også «trash». «Rubbish» kan også bety tull."],
    ["bin", "trash can", "o", "søppelbøtte", ""],
    ["mobile phone", "cell phone", "o", "mobiltelefon", ""],
    ["post", "mail", "o", "post (brev)", "Briter bruker også «mail», særlig om e-post."],
    ["postcode", "zip code", "o", "postnummer", ""],
    ["underground", "subway", "o", "T-bane", "Londons T-bane kalles også «the Tube». I britisk engelsk er en «subway» en gangtunnel under veien."],
    ["film", "movie", "o", "film", ""],
    ["football", "soccer", "o", "fotball", "Amerikansk «football» er en helt annen sport."],
    ["maths", "math", "o", "matte", ""],
    ["timetable", "schedule", "o", "timeplan / rutetabell", ""],
    ["rubber", "eraser", "o", "viskelær", "Unngå «rubber» i USA – der kan det bety kondom."],
    ["torch", "flashlight", "o", "lommelykt", "En amerikansk «torch» er en fakkel."],
    ["nappy", "diaper", "o", "bleie", ""],
    ["shop", "store", "o", "butikk", ""],
    ["tap", "faucet", "o", "kran", ""],
    ["garden", "yard", "o", "hage", ""],
    ["aubergine", "eggplant", "o", "aubergine", ""],
    ["courgette", "zucchini", "o", "squash", ""],
    ["return ticket", "round-trip ticket", "o", "tur-retur-billett", ""],
    ["full stop", "period", "o", "punktum", ""],
    ["headteacher", "principal", "o", "rektor", ""]
  ];
  // Par der ett av ordene også er vanlig i den andre varianten – brukes ikke i «Hvor kommer ordet fra?»
  const TVETYDIG = new Set(["metre", "programme", "tyre", "cheque", "lorry", "petrol", "motorway", "queue", "autumn", "crisps", "chips", "trousers", "post", "film", "football", "shop", "garden", "full stop", "timetable"]);
  const RUNDER = 10;
  const TTS = "speechSynthesis" in window && "SpeechSynthesisUtterance" in window;

  // ---------- Uttale ----------
  function stemme(lang) {
    if (!TTS) return null;
    const v = speechSynthesis.getVoices().filter(x => x.lang.replace("_", "-").toLowerCase().startsWith(lang.toLowerCase()));
    return v.find(x => x.localService) || v[0] || null;
  }
  function si(tekst, lang) {
    if (!TTS) return;
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(tekst), s = stemme(lang);
    u.lang = lang; if (s) u.voice = s; u.rate = 0.85;
    speechSynthesis.speak(u);
  }
  const hor = (ord, lang) => TTS ? '<button type="button" class="ba-hor" data-si="' + esc(ord) + '" data-lang="' + lang + '" aria-label="Hør «' + esc(ord) + '» med ' + (lang === "en-GB" ? "britisk" : "amerikansk") + ' uttale">🔊</button>' : "";

  function hode(t) { return '<nav class="brodsmuler" aria-label="Brødsmuler"><a href="index.html">Forside</a> › <a href="index.html?fag=engelsk#temaer">Engelsk</a> › ' + (t ? '<a href="british-american.html">British or American?</a> › ' + esc(t) : "British or American?") + "</nav>"; }
  const blandet = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

  // ---------- Oversikt ----------
  function oversikt() {
    document.title = "British or American? – " + (LV.config ? LV.config.navn : "Les verden");
    $("innhold").innerHTML = hode() +
      '<header class="sidehode"><p class="overlinje">Engelsk · språkvarianter</p><h1>🇬🇧 British or American? 🇺🇸</h1><p class="ingress">Colour eller color? Lift eller elevator? Britisk og amerikansk engelsk er det samme språket – men med mange små forskjeller. Kan du se hvilken som er hvilken?</p></header>' +
      '<div class="ba-spill"><a class="ba-valg" href="british-american.html?spill=hvor"><span class="ba-stor" aria-hidden="true">🇬🇧❓🇺🇸</span><strong>Hvor kommer ordet fra?</strong><span>Du ser ett ord. Er det britisk eller amerikansk?</span></a>' +
      '<a class="ba-valg" href="british-american.html?spill=par"><span class="ba-stor" aria-hidden="true">🔗</span><strong>Finn paret</strong><span>Du ser et britisk ord. Hva sier amerikanerne?</span></a></div>' +
      '<section class="le-del" aria-labelledby="ba-lh"><h2 id="ba-lh">📋 Ordliste</h2>' +
      '<div class="ba-filter"><label for="ba-sok">Søk</label><input type="search" id="ba-sok" class="cs-felt" placeholder="For eksempel «lift» eller «bensin»"><span class="kk-segment" role="group" aria-label="Vis"><button type="button" data-f="alle" aria-pressed="true">Alle</button><button type="button" data-f="s" aria-pressed="false">Stavemåter</button><button type="button" data-f="o" aria-pressed="false">Ord</button></span></div>' +
      '<div class="sg-tabell-wrap" tabindex="0" role="region" aria-label="Tabell med ordpar"><table class="sg-tabell ba-tabell"><caption class="skjult-visuelt">Britisk og amerikansk engelsk</caption><thead><tr><th scope="col">🇬🇧 Britisk</th><th scope="col">🇺🇸 Amerikansk</th><th scope="col">Norsk</th><th scope="col">Merk</th></tr></thead><tbody id="ba-rader"></tbody></table></div>' +
      '<p class="ba-merk" id="ba-antall" aria-live="polite"></p></section>' +
      '<section class="le-del" aria-labelledby="ba-th"><h2 id="ba-th">💡 Godt å vite</h2><ul>' +
      "<li>Velg én variant og hold deg til den i samme tekst – det viktigste er å være konsekvent.</li>" +
      "<li>Mange britiske ord på -ise kan også skrives -ize (organise/organize). Amerikansk bruker alltid -ize.</li>" +
      "<li>Australia, New Zealand og Sør-Afrika følger stort sett britisk stavemåte, mens Canada blander.</li>" +
      "<li>Datoer skrives ofte forskjellig: Briter skriver 7/12 for 7. desember, amerikanere skriver 12/7.</li></ul></section>";
    let f = "alle";
    const tegn = () => {
      const q = $("ba-sok").value.trim().toLowerCase();
      const r = PAR.filter(p => (f === "alle" || p[2] === f) && (!q || p.slice(0, 4).some(x => x.toLowerCase().includes(q))));
      $("ba-rader").innerHTML = r.map(p => '<tr><td lang="en-GB">' + esc(p[0]) + " " + hor(p[0], "en-GB") + '</td><td lang="en-US">' + esc(p[1]) + " " + hor(p[1], "en-US") + "</td><td>" + esc(p[3]) + '</td><td class="ba-merknad">' + esc(p[4]) + "</td></tr>").join("") || '<tr><td colspan="4">Ingen treff.</td></tr>';
      $("ba-antall").textContent = r.length + " av " + PAR.length + " ordpar";
    };
    $("ba-sok").addEventListener("input", tegn);
    document.querySelector(".ba-filter").addEventListener("click", e => { const b = e.target.closest("[data-f]"); if (!b) return; f = b.dataset.f; document.querySelectorAll("[data-f]").forEach(x => x.setAttribute("aria-pressed", x === b)); tegn(); });
    tegn(); kobleHor();
  }
  function kobleHor() { $("innhold").addEventListener("click", e => { const b = e.target.closest("[data-si]"); if (b) si(b.dataset.si, b.dataset.lang); }); }

  // ---------- Spill ----------
  let S = null;
  function spill(type) {
    document.title = (type === "hvor" ? "Hvor kommer ordet fra?" : "Finn paret") + " – British or American?";
    // «Finn paret» bruker bare ord der alternativene er tydelige
    const kilde = type === "par" ? PAR.filter(p => p[2] === "o") : PAR.filter(p => !TVETYDIG.has(p[0]));
    S = { type: type, runde: 0, poeng: 0, spm: blandet(kilde).slice(0, RUNDER).map(p => ({ p: p, side: type === "hvor" ? (Math.random() < 0.5 ? 0 : 1) : 0 })), svart: false };
    $("innhold").innerHTML = hode(type === "hvor" ? "Hvor kommer ordet fra?" : "Finn paret") +
      '<header class="sidehode ba-smal"><h1>' + (type === "hvor" ? "🇬🇧❓🇺🇸 Hvor kommer ordet fra?" : "🔗 Finn paret") + "</h1></header>" +
      '<div class="ba-kort" id="ba-kort"></div>';
    $("ba-kort").onclick = e => {
      const h = e.target.closest("[data-si]"); if (h) { si(h.dataset.si, h.dataset.lang); return; }
      const b = e.target.closest("[data-svar]"); if (b && !S.svart) svar(b.dataset.svar, b);
      if (e.target.closest('[data-ba="neste"]')) { S.runde++; S.svart = false; runde(); }
      if (e.target.closest('[data-ba="igjen"]')) { spill(S.type); }
    };
    runde();
  }
  function runde() {
    const k = $("ba-kort");
    if (S.runde >= S.spm.length) {
      k.innerHTML = '<h2 id="ba-rh" tabindex="-1">Resultat</h2><p class="ba-poeng">' + S.poeng + " av " + S.spm.length + "</p><p>" + (S.poeng >= 9 ? "Brilliant! / Awesome!" : S.poeng >= 6 ? "Godt jobbet!" : "Øvelse gjør mester – prøv igjen!") + '</p><div class="mu-knapper ba-midt"><button type="button" class="knapp hoved" data-ba="igjen">Spill igjen</button><a class="knapp" href="british-american.html">Til ordlista</a></div>';
      $("ba-rh").focus(); return;
    }
    const q = S.spm[S.runde], p = q.p;
    const topp = '<p class="ba-teller">Ord ' + (S.runde + 1) + " av " + S.spm.length + " · " + S.poeng + ' poeng</p><div class="fb-fremdrift" aria-hidden="true">' + S.spm.map((_, n) => '<span class="' + (n < S.runde ? (S.spm[n].rett ? "fb-pr" : "fb-pf") : n === S.runde ? "fb-pn" : "") + '"></span>').join("") + "</div>";
    if (S.type === "hvor") {
      const ord = p[q.side];
      k.innerHTML = topp + '<p class="ba-ordet" lang="en" id="ba-ordet">' + esc(ord) + "</p>" +
        '<div class="ba-svar" role="group" aria-labelledby="ba-ordet"><button type="button" class="knapp ba-sv" data-svar="0">🇬🇧 British</button><button type="button" class="knapp ba-sv" data-svar="1">🇺🇸 American</button></div><div id="ba-tilbake" aria-live="polite"></div>';
    } else {
      const feil = blandet(PAR.filter(x => x[2] === "o" && x !== p && x[1] !== p[1])).slice(0, 3).map(x => x[1]);
      q.valg = blandet([p[1]].concat(feil));
      k.innerHTML = topp + '<p class="ba-hint">🇬🇧 Britene sier:</p><p class="ba-ordet" lang="en-GB" id="ba-ordet">' + esc(p[0]) + "</p><p class=\"ba-hint\">Hva sier amerikanerne? 🇺🇸</p>" +
        '<div class="ba-svar ba-fire" role="group" aria-labelledby="ba-ordet">' + q.valg.map((v, n) => '<button type="button" class="knapp ba-sv" data-svar="' + n + '" lang="en-US">' + esc(v) + "</button>").join("") + '</div><div id="ba-tilbake" aria-live="polite"></div>';
    }
    const f = k.querySelector(".ba-sv"); if (f) f.focus();
  }
  function svar(v, knapp) {
    const q = S.spm[S.runde], p = q.p; S.svart = true;
    const rett = S.type === "hvor" ? +v === q.side : q.valg[+v] === p[1];
    q.rett = rett; if (rett) S.poeng++;
    document.querySelectorAll(".ba-sv").forEach((b, n) => {
      b.disabled = true;
      const riktig = S.type === "hvor" ? n === q.side : q.valg[n] === p[1];
      if (riktig) b.classList.add("ba-rett"); else if (b === knapp) b.classList.add("ba-feil");
    });
    $("ba-tilbake").innerHTML = '<div class="ba-forklar ' + (rett ? "fb-ok" : "fb-nei") + '"><p><strong>' + (rett ? "Riktig!" : "Ikke helt.") + "</strong></p>" +
      '<p class="ba-paret"><span lang="en-GB">🇬🇧 ' + esc(p[0]) + " " + hor(p[0], "en-GB") + '</span><span lang="en-US">🇺🇸 ' + esc(p[1]) + " " + hor(p[1], "en-US") + "</span><span>🇳🇴 " + esc(p[3]) + "</span></p>" +
      (p[4] ? "<p>" + esc(p[4]) + "</p>" : "") + '<button type="button" class="knapp hoved" data-ba="neste">' + (S.runde + 1 < S.spm.length ? "Neste ord →" : "Se resultatet") + "</button></div>";
    document.querySelector('[data-ba="neste"]').focus();
  }

  function init() {
    if (TTS) speechSynthesis.getVoices();
    const t = new URLSearchParams(location.search).get("spill");
    if (t === "hvor" || t === "par") spill(t); else oversikt();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
