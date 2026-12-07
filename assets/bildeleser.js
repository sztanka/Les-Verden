/* =========================================================
   Les verden – Bildeleseren (bildeleser.html)
   Et historisk bilde ligger skjult bak ruter. Klassen åpner rute
   for rute og jobber seg gjennom Se – Tenk – Undre før bildet og
   bildeteksten avsløres. Bildene er frie (public domain) og hentes
   fra data/bilder.js. Læreren kan også bruke et eget bilde fra
   maskinen – det åpnes lokalt og lastes aldri opp. Ingenting lagres.
   ========================================================= */
(function () {
  const LV = window.LV;
  const $ = id => document.getElementById(id);
  const esc = s => LV.esc(String(s == null ? "" : s));
  const UTVALG = [
    { id: "u5-grensevakter", trinn: 8, sp: ["Hvorfor sto det soldater ved grensen mot Sverige i 1905?", "Hva forteller klærne og utstyret om hvordan det var å stå vakt?", "Hvordan tror du det føltes å vente på om det ble krig?"] },
    { id: "ir-iron-and-coal", trinn: 8, sp: ["Hva vil kunstneren at vi skal tenke om industriarbeid?", "Hva viser ikke bildet om livet til arbeiderne?", "Sammenlign med det du vet om arbeidsforholdene i fabrikkene."] },
    { id: "samf-samer-1882", trinn: 8, sp: ["Hva forteller klærne og utstyret om livet i Finnmark på 1880-tallet?", "Fotografen var ikke samisk. Hvordan kan det ha påvirket bildet?", "Hva vet du om samisk reindrift i dag?"] },
    { id: "vk1-togvogn", trinn: 9, sp: ["Hva forteller teksten på vognen om hva soldatene trodde om krigen?", "Ble krigen så kort som mange trodde i 1914?", "Hvorfor tror du noen ville ta bilde av akkurat dette?"] },
    { id: "rr-kvinnedagen-1917", trinn: 9, sp: ["Hva protesterte kvinnene mot i februar 1917?", "Hvorfor kan det være viktig at det var kvinner som startet protestene?", "Hva skjedde i Russland i dagene etter?"] },
    { id: "tit-livbat-carpathia", trinn: 9, sp: ["Hvem fikk plass i livbåtene – og hvem fikk det ikke?", "Hvorfor var det ikke nok livbåter til alle?", "Fotografen var passasjer på redningsskipet. Hvorfor er det viktig å vite?"] },
    { id: "mk-hooverville", trinn: 9, sp: ["Hvorfor ble slike leirer kalt «Hooverville»?", "Hva forteller bildet om hvordan den store depresjonen rammet vanlige folk?", "Hvem tror du bodde her, og hvorfor?"] },
    { id: "mk-forbud", trinn: 9, sp: ["Hvorfor ble alkohol forbudt i USA?", "Hvorfor tror du myndighetene ville at dette skulle bli fotografert?", "Hvilke uventede følger fikk forbudet?"] },
    { id: "na-bisonskaller", trinn: 9, sp: ["Hvorfor ble så mange bisoner drept på 1870-tallet?", "Hva betydde bisonen for folkene på slettene?", "Hvem tjente på dette – og hvem tapte?"] },
    { id: "colored-waiting-room", trinn: 10, sp: ["Hva forteller skiltet på døra?", "Hvordan påvirket slike regler hverdagen for mennesker i Sørstatene?", "Hvordan ble disse lovene endret senere?"] },
    { id: "kk-barn-piggtraad", trinn: 10, sp: ["Hvorfor ble Berlin delt i 1961?", "Hva tror du barna tenkte – og hva tror du foreldrene deres tenkte?", "Bildet ble tatt vare på av en amerikansk etterretningstjeneste. Hvorfor kan det ha vært nyttig for dem?"] }
  ];
  const STEG = [
    { k: "se", tittel: "Se", ikon: "👀", tekst: "Hva ser du? Beskriv bare det du faktisk ser – mennesker, ting, klær, steder, tekst. Ingen tolkninger ennå!" },
    { k: "tenk", tittel: "Tenk", ikon: "💭", tekst: "Hva tror du skjer? Når og hvor tror du bildet er tatt? Pek på noe i bildet som får deg til å tro det." },
    { k: "undre", tittel: "Undre", ikon: "❓", tekst: "Hva lurer du på? Skriv minst to spørsmål du vil ha svar på." },
    { k: "fasit", tittel: "Avsløring", ikon: "🔓", tekst: "" }
  ];
  let B = null, steg = 0, rutenett = 3, aapne = new Set(), notat = {}, egenUrl = null;

  const bilde = id => (LV.bilder || []).find(b => b.id === id);
  const tema = id => (LV.temaer || []).find(t => t.id === id);
  const temaFra = b => { const s = (b.steder || []).find(x => x.startsWith("tema:")); return s ? s.split(":")[1] : null; };

  function hode(t) { return '<nav class="brodsmuler" aria-label="Brødsmuler"><a href="index.html">Forside</a> › <a href="index.html?fag=samfunnsfag#temaer">Samfunnsfag</a> › ' + (t ? '<a href="bildeleser.html">Bildeleseren</a> › ' + esc(t) : "Bildeleseren") + "</nav>"; }

  // ---------- Oversikt ----------
  function oversikt() {
    document.title = "Bildeleseren – " + (LV.config ? LV.config.navn : "Les verden");
    $("innhold").innerHTML = hode() +
      '<header class="sidehode"><p class="overlinje">Kildearbeid · bilder som kilder</p><h1>🔍 Bildeleseren</h1><p class="ingress">Et historisk bilde ligger skjult bak ruter. Åpne rute for rute, se nøye, tenk og undre dere – før dere får vite hva bildet viser.</p></header>' +
      '<div class="bl-slik"><p><strong>Slik gjør dere:</strong> Velg et bilde uten å vite hva det viser. Åpne én eller to ruter, og beskriv det dere ser. Åpne flere og gjett hva som skjer. Skriv spørsmål. Til slutt avslører dere hele bildet med bildetekst – stemte gjetningene? Fungerer fint på tavla, i par eller alene.</p></div>' +
      '<ul class="fo-liste bl-liste">' + UTVALG.map((u, n) => {
        const b = bilde(u.id); if (!b) return ""; const t = tema(temaFra(b));
        return '<li><a class="fo-kort" href="bildeleser.html?bilde=' + u.id + '" style="--fo-a:var(--' + (t && /^en/.test(t.id) ? "engelsk" : "samfunnsfag") + ')"><span class="fo-kort-topp"><span class="fo-ikon" aria-hidden="true">🖼️</span><span>' + u.trinn + '. trinn</span></span><strong>Bilde ' + (n + 1) + "</strong><span>" + (t ? "Fra temaet «" + esc(t.tittel) + "»" : "Historisk bilde") + "</span></a></li>";
      }).join("") + "</ul>" +
      '<section class="le-del" aria-labelledby="bl-eh"><h2 id="bl-eh">📁 Bruk ditt eget bilde</h2><p>Velg et bilde fra maskinen din, for eksempel et lokalhistorisk foto eller en kilde dere jobber med. Bildet åpnes bare i nettleseren din og lastes aldri opp. Husk å sjekke at du har lov til å vise bildet.</p>' +
      '<div class="bl-egen"><label for="bl-fil" class="knapp hoved">🖼️ Velg bilde …</label><input type="file" id="bl-fil" accept="image/*" class="skjult-visuelt">' +
      '<label for="bl-etekst">Bildetekst som vises til slutt (valgfritt)</label><input type="text" id="bl-etekst" class="cs-felt" maxlength="300" placeholder="Hva viser bildet, når og hvor er det tatt, og hvem tok det?"></div></section>' +
      '<p class="fo-merk">Se også <a href="tenkerutiner.html">Tenkerutiner</a> for flere måter å jobbe med bilder og kilder på.</p>';
    $("bl-fil").addEventListener("change", e => {
      const f = e.target.files[0]; if (!f) return;
      if (egenUrl) URL.revokeObjectURL(egenUrl);
      egenUrl = URL.createObjectURL(f);
      vis({ egen: true, src: egenUrl, nb: $("bl-etekst").value.trim() || "Ditt eget bilde.", kreditt: "", sp: ["Hva er det viktigste bildet forteller?", "Hva forteller det ikke?", "Hvordan kan dere finne ut mer?"] });
    });
  }

  // ---------- Visning ----------
  function vis(o) {
    B = o; steg = 0; aapne = new Set(); notat = {};
    document.title = "Bildeleseren – " + (LV.config ? LV.config.navn : "Les verden");
    $("innhold").innerHTML = hode(o.egen ? "Eget bilde" : "Skjult bilde") +
      '<h1 class="bl-h1">🔍 Hva viser bildet?</h1><div class="bl-oppsett"><div class="bl-scene" id="bl-scene"><div class="bl-ramme" id="bl-ramme"><img id="bl-img" src="' + esc(o.src) + '" alt="Skjult bilde. Beskrivelsen vises når bildet avsløres." draggable="false"><div class="bl-ruter" id="bl-ruter"></div></div>' +
      '<div class="bl-knapper"><span id="bl-rl">Ruter</span><span class="kk-segment" role="group" aria-labelledby="bl-rl">' + [2, 3, 4].map(n => '<button type="button" data-rn="' + n + '" aria-pressed="' + (rutenett === n) + '">' + n + "×" + n + "</button>").join("") + "</span>" +
      '<button type="button" class="knapp liten" data-bl="tilfeldig">🎲 Åpne en tilfeldig rute</button><button type="button" class="knapp liten" data-bl="alt">Vis hele bildet</button><button type="button" class="knapp liten" data-bl="skjul">Skjul igjen</button><button type="button" class="knapp liten" data-bl="full" aria-label="Fullskjerm">⛶ Fullskjerm</button></div></div>' +
      '<section class="bl-panel" id="bl-panel" aria-label="Se, tenk, undre"></section></div>';
    const img = $("bl-img");
    if (img.complete) tegnRuter(); else img.addEventListener("load", tegnRuter);
    tegnPanel(); koble();
  }
  function tegnRuter() {
    const el = $("bl-ruter"); el.style.gridTemplateColumns = "repeat(" + rutenett + ", 1fr)"; el.style.gridTemplateRows = "repeat(" + rutenett + ", 1fr)";
    let h = "";
    for (let n = 0; n < rutenett * rutenett; n++) {
      const r = Math.floor(n / rutenett) + 1, k = n % rutenett + 1;
      h += '<button type="button" class="bl-rute' + (aapne.has(n) ? " bl-aapen" : "") + '" data-rute="' + n + '" aria-label="Rute rad ' + r + ", kolonne " + k + (aapne.has(n) ? " (åpen)" : "") + '"' + (aapne.has(n) ? ' aria-pressed="true"' : ' aria-pressed="false"') + "><span aria-hidden=\"true\">" + (n + 1) + "</span></button>";
    }
    el.innerHTML = h;
  }
  function apne(n) {
    if (aapne.has(n)) aapne.delete(n); else aapne.add(n);
    const b = document.querySelector('[data-rute="' + n + '"]');
    if (b) { b.classList.toggle("bl-aapen", aapne.has(n)); b.setAttribute("aria-pressed", aapne.has(n)); b.setAttribute("aria-label", b.getAttribute("aria-label").replace(/ \(åpen\)$/, "") + (aapne.has(n) ? " (åpen)" : "")); }
    sjekkAlle();
  }
  function apneAlle(ja) {
    aapne = new Set(ja ? [...Array(rutenett * rutenett).keys()] : []);
    document.querySelectorAll(".bl-rute").forEach((b, n) => { b.classList.toggle("bl-aapen", ja); b.setAttribute("aria-pressed", ja); });
    sjekkAlle();
  }
  function sjekkAlle() {
    const alle = aapne.size === rutenett * rutenett;
    $("bl-ramme").classList.toggle("bl-helt", alle);
    if (alle && steg === STEG.length - 1) $("bl-img").alt = beskrivelse();
  }
  function beskrivelse() { return B.egen ? B.nb : (B.nb || ""); }

  function tegnPanel() {
    const s = STEG[steg], p = $("bl-panel");
    const trinn = '<ol class="bl-steg">' + STEG.map((x, n) => '<li class="' + (n === steg ? "bl-naa" : n < steg ? "bl-ferdig" : "") + '"' + (n === steg ? ' aria-current="step"' : "") + '><span aria-hidden="true">' + x.ikon + "</span> " + x.tittel + "</li>").join("") + "</ol>";
    if (s.k !== "fasit") {
      p.innerHTML = trinn + '<h2 id="bl-sh" tabindex="-1">' + s.ikon + " " + s.tittel + '</h2><p class="bl-sporsmal">' + s.tekst + "</p>" +
        '<p class="bl-tips">' + (steg === 0 ? "Tips: Åpne bare én eller to ruter først. Trykk på rutene i bildet." : steg === 1 ? "Tips: Åpne et par ruter til. Endrer du mening?" : "Tips: Åpne de siste rutene før dere avslører bildeteksten.") + "</p>" +
        '<label for="bl-n-' + s.k + '">Notater (lagres ikke)</label><textarea id="bl-n-' + s.k + '" class="cs-felt" rows="4" data-notat="' + s.k + '">' + esc(notat[s.k] || "") + "</textarea>" +
        '<div class="mu-knapper">' + (steg ? '<button type="button" class="knapp" data-bl="forrige">← Tilbake</button>' : "") + '<button type="button" class="knapp hoved" data-bl="neste">' + (steg === STEG.length - 2 ? "🔓 Avslør bildet" : "Neste: " + STEG[steg + 1].tittel + " →") + "</button></div>";
      return;
    }
    apneAlle(true);
    const t = B.egen ? null : tema(B.tema);
    const lis = !B.egen && LV.lisenser && LV.lisenser[B.lisens];
    p.innerHTML = trinn + '<h2 id="bl-sh" tabindex="-1">🔓 Bildet</h2><p class="bl-fasit">' + esc(beskrivelse()) + "</p>" +
      (B.egen ? "" : '<p class="bl-kreditt">Foto/kunstner: ' + esc(B.kreditt) + (lis ? " · " + (lis[1] ? '<a href="' + esc(lis[1]) + '">' + esc(lis[0]) + "</a>" : esc(lis[0])) : "") + (B.kilde ? ' · <a href="' + esc(B.kilde) + '">Kilde</a>' : "") + "</p>") +
      '<h3>Snakk sammen</h3><ol class="bl-diskusjon"><li>Stemte gjetningene deres? Hva i bildet ledet dere riktig – eller feil?</li>' + B.sp.map(x => "<li>" + esc(x) + "</li>").join("") + "</ol>" +
      (t ? '<p><a href="tema.html?id=' + t.id + '">📖 Les mer i temaet «' + esc(t.tittel) + "»</a></p>" : "") +
      (Object.values(notat).some(x => x && x.trim()) ? '<div class="mu-knapper"><button type="button" class="knapp" data-bl="kopier">📋 Kopier notatene</button></div><p class="kk-melding" role="status" id="bl-meld"></p>' : "") +
      '<div class="mu-knapper"><button type="button" class="knapp" data-bl="forrige">← Tilbake</button><a class="knapp hoved" href="bildeleser.html">Et nytt bilde</a></div>';
  }
  function koble() {
    $("innhold").onclick = e => {
      const r = e.target.closest("[data-rute]"); if (r) { apne(+r.dataset.rute); return; }
      const rn = e.target.closest("[data-rn]");
      if (rn) { rutenett = +rn.dataset.rn; aapne = new Set(); document.querySelectorAll("[data-rn]").forEach(x => x.setAttribute("aria-pressed", x === rn)); tegnRuter(); sjekkAlle(); if (steg === STEG.length - 1) apneAlle(true); return; }
      const b = e.target.closest("[data-bl]"); if (!b) return;
      const a = b.dataset.bl;
      if (a === "tilfeldig") { const lukket = [...Array(rutenett * rutenett).keys()].filter(n => !aapne.has(n)); if (lukket.length) apne(lukket[Math.floor(Math.random() * lukket.length)]); }
      else if (a === "alt") apneAlle(true);
      else if (a === "skjul") apneAlle(false);
      else if (a === "full") { const s = $("bl-scene"); if (document.fullscreenElement) document.exitFullscreen().catch(() => {}); else if (s.requestFullscreen) s.requestFullscreen().catch(() => {}); }
      else if (a === "neste" || a === "forrige") { steg += a === "neste" ? 1 : -1; tegnPanel(); $("bl-sh").focus(); }
      else if (a === "kopier") {
        const txt = STEG.filter(s => notat[s.k] && notat[s.k].trim()).map(s => s.tittel.toUpperCase() + "\n" + notat[s.k].trim()).join("\n\n") + "\n\nBILDET\n" + beskrivelse();
        navigator.clipboard.writeText(txt).then(() => { $("bl-meld").textContent = "Notatene er kopiert."; }, () => { $("bl-meld").textContent = "Kunne ikke kopiere automatisk."; });
      }
    };
    $("innhold").oninput = e => { if (e.target.dataset.notat) notat[e.target.dataset.notat] = e.target.value; };
    document.addEventListener("fullscreenchange", () => { const s = $("bl-scene"); if (s) s.classList.toggle("bl-full", document.fullscreenElement === s); });
  }

  async function init() {
    if (!LV.bilder) { try { await LV.lastSkript("data/bilder.js"); } catch (e) { /* vises som tom liste */ } }
    const id = new URLSearchParams(location.search).get("bilde"), u = UTVALG.find(x => x.id === id), b = u && bilde(u.id);
    if (b) vis({ id: b.id, src: "assets/bilder/commons/" + b.fil, nb: b.nb, kreditt: b.kreditt, lisens: b.lisens, kilde: b.kilde, tema: temaFra(b), sp: u.sp });
    else oversikt();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
