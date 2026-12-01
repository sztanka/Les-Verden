/* =========================================================
   Les verden – Ukebrev (ukebrev.html)
   Lag ukebrevet til elever og foresatte:
   - uke og datoer regnes ut automatisk
   - én blokk per fag – velg et tema fra Les verden for å hente
     «Dette jobber vi med», læringsmål («Jeg kan …»), ukens ord og
     et spørsmål å snakke om hjemme (alt kan redigeres)
   - lekser, lesing, viktige datoer og beskjeder
   - skriv ut, kopier til Visma/IST/Teams/e-post, eller lagre/åpne utkast som fil
   Ingenting lagres i nettleseren.
   ========================================================= */
(function () {
  const LV = window.LV;
  const $ = id => document.getElementById(id);
  const esc = s => LV.esc(String(s == null ? "" : s));
  const ren = s => String(typeof s === "string" ? s : (s && s.tekst) || "").replace(/\*\*/g, "").replace(/\[\[([^\]|]+)(?:\|[^\]]+)?\]\]/g, "$1").replace(/\s+/g, " ").trim();
  const FAG = ["Norsk", "Matematikk", "Engelsk", "Samfunnsfag", "Naturfag", "KRLE", "Kroppsøving", "Kunst og håndverk", "Musikk", "Mat og helse", "Fremmedspråk", "Valgfag", "Utdanningsvalg"];
  let blokker = [], datoer = [], nesteId = 1;
  const temaCache = {};

  function side() {
    document.title = "Ukebrev – " + (LV.config ? LV.config.navn : "Les verden");
    const n = LV.ark.uke(new Date());
    $("innhold").innerHTML = '<nav class="brodsmuler" aria-label="Brødsmuler"><a href="index.html">Forside</a> › <a href="laerer.html">For lærere</a> › Ukebrev</nav>' +
      '<header class="sidehode"><p class="overlinje">For lærere · planlegge</p><h1>📰 Ukebrev</h1><p class="ingress">Lag ukebrevet til elever og foresatte. Velg et tema fra Les verden for hvert fag, så hentes læringsmål, ukens ord og et spørsmål familien kan snakke om hjemme. Skriv ut, eller kopier brevet inn i læringsplattformen eller en e-post.</p></header>' +
      '<section class="vm-del" aria-labelledby="ub-h1"><h2 id="ub-h1">1. Uke og klasse</h2><div class="vv-oppsett">' +
      '<label class="cs-felt" for="ub-klasse">Klasse<input type="text" id="ub-klasse" maxlength="30" placeholder="9B"></label>' +
      '<label class="cs-felt" for="ub-uke">Uke<input type="number" id="ub-uke" min="1" max="53" value="' + n.uke + '" inputmode="numeric"></label>' +
      '<label class="cs-felt" for="ub-ar">År<input type="number" id="ub-ar" min="2020" max="2100" value="' + n.ar + '" inputmode="numeric"></label>' +
      '<label class="cs-felt" for="ub-til">Til<select id="ub-til"><option value="begge">Elever og foresatte</option><option value="elever">Elever</option><option value="foresatte">Foresatte</option></select></label>' +
      '<label class="cs-felt vv-bred" for="ub-intro">Innledning<textarea id="ub-intro" rows="3"></textarea></label></div></section>' +
      '<section class="vm-del" aria-labelledby="ub-h2"><h2 id="ub-h2">2. Fagene denne uka</h2><datalist id="ub-fagliste">' + FAG.map(f => "<option value=\"" + f + "\">").join("") + "</datalist>" +
      '<div id="ub-blokker"></div><p class="mu-knapper"><button type="button" class="knapp" id="ub-nyfag">➕ Legg til fag</button></p></section>' +
      '<section class="vm-del" aria-labelledby="ub-h3"><h2 id="ub-h3">3. Lesing, datoer og beskjeder</h2>' +
      '<label class="cs-felt" for="ub-lesing">Lesing denne uka<textarea id="ub-lesing" rows="2" placeholder="For eksempel: Les minst 20 minutter hver dag – gjerne høyt for noen hjemme. Snakk om hva du leser."></textarea></label>' +
      '<h3 class="ub-h3">Viktige datoer</h3><div id="ub-datoer"></div><p class="mu-knapper"><button type="button" class="knapp liten" id="ub-nydato">➕ Legg til dato</button></p>' +
      '<label class="cs-felt" for="ub-beskjed">Beskjeder<textarea id="ub-beskjed" rows="4" placeholder="Turer, utstyr, foreldremøte, påminnelser …"></textarea></label>' +
      '<label class="cs-felt" for="ub-hilsen">Hilsen<input type="text" id="ub-hilsen" maxlength="100" placeholder="Hilsen kontaktlærerne"></label>' +
      '<p class="fo-merk">Ikke skriv elevnavn eller personlige opplysninger i ukebrevet. Ukebrevet blir bare i denne fanen – lagre et utkast som fil hvis du vil bruke det igjen neste uke.</p></section>' +
      '<section class="vm-del" aria-labelledby="ub-h4"><h2 id="ub-h4">4. Skriv ut og del</h2><p class="vm-valg"><label class="cs-avkryss"><input type="checkbox" id="ub-lenker" checked> Ta med lenker til temaene</label></p>' +
      '<p class="mu-knapper"><button type="button" class="knapp hoved" id="ub-skriv">🖨️ Skriv ut</button><button type="button" class="knapp" id="ub-kopier">📋 Kopier (med formatering)</button><button type="button" class="knapp" id="ub-kopiertekst">📄 Kopier som ren tekst</button><button type="button" class="knapp" id="ub-lagre">💾 Lagre utkast som fil</button><button type="button" class="knapp" id="ub-apne">📂 Åpne utkast</button></p>' +
      '<p class="rv-merk" id="ub-status" role="status"></p></section>' +
      '<section class="vm-del" aria-labelledby="ub-h5"><h2 id="ub-h5">Forhåndsvisning</h2><div class="vm-forhand" id="ub-forhand"></div></section>';

    $("ub-intro").value = standardIntro();
    $("ub-nyfag").addEventListener("click", () => { blokker.push(nyBlokk()); tegnBlokker(); const f = document.querySelector("#ub-blokker .ub-blokk:last-child input"); if (f) f.focus(); });
    $("ub-nydato").addEventListener("click", () => { datoer.push({ id: nesteId++, dato: "", hva: "" }); tegnDatoer(); });
    $("ub-blokker").addEventListener("input", blokkEndret);
    $("ub-blokker").addEventListener("change", blokkEndret);
    $("ub-blokker").addEventListener("click", blokkKlikk);
    $("ub-datoer").addEventListener("input", datoEndret);
    $("ub-datoer").addEventListener("click", e => { const b = e.target.closest("[data-slettdato]"); if (b) { datoer = datoer.filter(d => d.id !== +b.dataset.slettdato); tegnDatoer(); } });
    ["ub-uke", "ub-ar"].forEach(id => $(id).addEventListener("change", () => { const gammel = $("ub-intro").dataset.auto; if (gammel === $("ub-intro").value) $("ub-intro").value = standardIntro(); forhand(); }));
    document.querySelectorAll("#innhold > section").forEach(s => { s.addEventListener("input", forhand); s.addEventListener("change", forhand); });
    $("ub-skriv").addEventListener("click", () => { if (!LV.ark.skrivUt("Ukebrev uke " + val("ub-uke"), brevHtml(), CSS)) status("Tillat sprettoppvinduer for å skrive ut."); });
    $("ub-kopier").addEventListener("click", e => LV.ark.kopier(e.currentTarget, brevTekst(), brevHtml()));
    $("ub-kopiertekst").addEventListener("click", e => LV.ark.kopier(e.currentTarget, brevTekst()));
    $("ub-lagre").addEventListener("click", () => { LV.ark.lagre("ukebrev " + (val("ub-klasse") || "") + " uke " + val("ub-uke"), "ukebrev", hentData()); status("Utkastet er lastet ned. Neste uke kan du åpne det, endre ukenummeret og bygge videre."); });
    $("ub-apne").addEventListener("click", () => LV.ark.apne("ukebrev", settData, status));

    blokker = [nyBlokk("Samfunnsfag"), nyBlokk("Engelsk")];
    tegnBlokker(); tegnDatoer();
  }

  const val = id => ($(id) ? $(id).value.trim() : "");
  const status = t => { $("ub-status").textContent = t; };
  const nyBlokk = fag => ({ id: nesteId++, fag: fag || "", tema: "", jobber: "", maal: "", lekse: "", hjemme: "", ord: "" });
  function standardIntro() {
    const t = "Hei! Her er ukebrevet for uke " + (val("ub-uke") || "") + ". Les gjennom det sammen, og ta kontakt hvis det er noe dere lurer på.";
    if ($("ub-intro")) $("ub-intro").dataset.auto = t;
    return t;
  }
  function periode() {
    const u = +val("ub-uke"), a = +val("ub-ar");
    if (!u || !a) return "";
    const m = LV.ark.mandag(u, a), f = new Date(m); f.setUTCDate(m.getUTCDate() + 4);
    const fmt = (d, ar) => d.toLocaleDateString("nb-NO", Object.assign({ day: "numeric", month: "long", timeZone: "UTC" }, ar ? { year: "numeric" } : {}));
    return fmt(m) + " – " + fmt(f, true);
  }

  // ---------- Fagblokker ----------
  function temaValg(valgt) {
    const temaer = (LV.temaer || []).slice().sort((a, b) => a.fag.localeCompare(b.fag) || a.trinn - b.trinn || a.tittel.localeCompare(b.tittel, "nb"));
    return '<option value="">– Ingen –</option>' + ["samfunnsfag", "engelsk"].map(f => '<optgroup label="' + (f === "engelsk" ? "Engelsk" : "Samfunnsfag") + '">' + temaer.filter(t => t.fag === f).map(t => '<option value="' + esc(t.id) + '"' + (t.id === valgt ? " selected" : "") + ">" + t.trinn + ". trinn – " + esc(t.tittel) + "</option>").join("") + "</optgroup>").join("");
  }
  function tegnBlokker() {
    $("ub-blokker").innerHTML = blokker.length ? blokker.map((b, i) => {
      const f = (k, navn, rader, ph) => '<label class="cs-felt" for="ub-' + k + "-" + b.id + '">' + navn + '<textarea id="ub-' + k + "-" + b.id + '" data-k="' + k + '" rows="' + rader + '"' + (ph ? ' placeholder="' + esc(ph) + '"' : "") + ">" + esc(b[k]) + "</textarea></label>";
      return '<fieldset class="ub-blokk" data-id="' + b.id + '"><legend>Fag ' + (i + 1) + (b.fag ? " – " + esc(b.fag) : "") + "</legend>" +
        '<div class="vv-oppsett"><label class="cs-felt" for="ub-fag-' + b.id + '">Fag<input type="text" id="ub-fag-' + b.id + '" data-k="fag" list="ub-fagliste" maxlength="40" value="' + esc(b.fag) + '"></label>' +
        '<label class="cs-felt" for="ub-tema-' + b.id + '">Hent fra tema på Les verden (valgfritt)<select id="ub-tema-' + b.id + '" data-k="tema">' + temaValg(b.tema) + "</select></label></div>" +
        f("jobber", "Dette jobber vi med", 2, "Hva skal klassen gjøre i faget denne uka?") +
        f("maal", "Læringsmål (ett per linje)", 3, "Jeg kan …") +
        f("lekse", "Lekse", 2, "") +
        '<div class="ub-to">' + f("ord", "Ukens ord (ord – forklaring, ett per linje)", 3, "") + f("hjemme", "Snakk om det hjemme", 3, "Et spørsmål familien kan snakke om") + "</div>" +
        '<p class="mu-knapper ub-blokkknapper"><button type="button" class="knapp liten" data-opp="' + b.id + '"' + (i === 0 ? " disabled" : "") + ' aria-label="Flytt opp">↑</button><button type="button" class="knapp liten" data-ned="' + b.id + '"' + (i === blokker.length - 1 ? " disabled" : "") + ' aria-label="Flytt ned">↓</button><button type="button" class="knapp liten" data-slett="' + b.id + '">🗑️ Fjern faget</button></p></fieldset>';
    }).join("") : '<p class="rv-merk">Ingen fag ennå. Trykk «Legg til fag».</p>';
    forhand();
  }
  function blokkEndret(e) {
    const el = e.target, fs = el.closest(".ub-blokk"); if (!fs || !el.dataset.k) return;
    const b = blokker.find(x => x.id === +fs.dataset.id); if (!b) return;
    b[el.dataset.k] = el.value;
    if (el.dataset.k === "fag") { const lg = fs.querySelector("legend"); lg.textContent = lg.textContent.split(" – ")[0] + (b.fag ? " – " + b.fag : ""); }
    if (el.dataset.k === "tema" && e.type === "change") fyllFraTema(b, fs);
  }
  function blokkKlikk(e) {
    const b = e.target.closest("button"); if (!b) return;
    const i = blokker.findIndex(x => x.id === +(b.dataset.opp || b.dataset.ned || b.dataset.slett));
    if (i < 0) return;
    if (b.dataset.slett) { if (!confirmFjern(blokker[i])) return; blokker.splice(i, 1); }
    else if (b.dataset.opp && i > 0) [blokker[i - 1], blokker[i]] = [blokker[i], blokker[i - 1]];
    else if (b.dataset.ned && i < blokker.length - 1) [blokker[i + 1], blokker[i]] = [blokker[i], blokker[i + 1]];
    tegnBlokker();
  }
  // Fjerner uten spørsmål hvis blokka er tom; ellers spør vi i siden (ingen nettleserdialog)
  function confirmFjern(b) {
    const tom = !["jobber", "maal", "lekse", "hjemme", "ord"].some(k => String(b[k] || "").trim());
    if (tom || b._bekreft) return true;
    b._bekreft = true; status("Trykk «Fjern faget» en gang til for å fjerne " + (b.fag || "faget") + " med alt innholdet.");
    setTimeout(() => { b._bekreft = false; }, 4000);
    return false;
  }
  async function hentTemaData(id) {
    if (temaCache[id]) return temaCache[id];
    LV.tema = null; await LV.lastSkript("data/temaer/" + encodeURIComponent(id) + ".js");
    return (temaCache[id] = LV.tema);
  }
  async function fyllFraTema(b, fs) {
    if (!b.tema) return;
    let t; try { t = await hentTemaData(b.tema); } catch (e) { status("Fant ikke temaet."); return; }
    if (!t) return;
    const en = t.sprak === "en", o = (LV.temaer || []).find(x => x.id === t.id) || {};
    if (!b.fag) b.fag = LV.fagNavn[t.fag] || "";
    b.jobber = "Vi jobber med temaet «" + t.tittel + "»." + (o.kort ? " " + ren(o.kort) : "");
    b.maal = (t.maal || []).slice(0, 3).map(m => (en ? "I can " : "Jeg kan ") + ren(m).replace(/\.$/, "")).join("\n");
    b.ord = Object.entries(t.ord || {}).slice(0, 3).map(([ord, fork]) => ord + " – " + ren(fork)).join("\n");
    b.hjemme = ren(t.startsporsmal || "");
    tegnBlokker();
    status("Hentet fra «" + t.tittel + "». Rediger det du vil.");
  }

  // ---------- Datoer ----------
  function tegnDatoer() {
    $("ub-datoer").innerHTML = datoer.map(d => '<div class="ub-dato" data-id="' + d.id + '"><label class="cs-felt" for="ub-d-' + d.id + '"><span class="skjult-visuelt">Dato</span><input type="date" id="ub-d-' + d.id + '" data-k="dato" value="' + esc(d.dato) + '"></label>' +
      '<label class="cs-felt" for="ub-h-' + d.id + '"><span class="skjult-visuelt">Hva skjer</span><input type="text" id="ub-h-' + d.id + '" data-k="hva" maxlength="120" placeholder="Hva skjer?" value="' + esc(d.hva) + '"></label>' +
      '<button type="button" class="knapp liten" data-slettdato="' + d.id + '" aria-label="Fjern datoen">✕</button></div>').join("");
    forhand();
  }
  function datoEndret(e) {
    const rad = e.target.closest(".ub-dato"); if (!rad || !e.target.dataset.k) return;
    const d = datoer.find(x => x.id === +rad.dataset.id); if (d) d[e.target.dataset.k] = e.target.value;
  }
  const datoTekst = s => { if (!s) return ""; const d = new Date(s + "T12:00:00"); return isNaN(d) ? s : d.toLocaleDateString("nb-NO", { weekday: "long", day: "numeric", month: "long" }); };
  const storForbokstav = s => s ? s.charAt(0).toUpperCase() + s.slice(1) : s;

  // ---------- Brevet ----------
  const linjer = t => String(t || "").split("\n").map(s => s.trim().replace(/^[•\-–]\s*/, "")).filter(Boolean);
  const tilTekst = () => ({ begge: "Til elever og foresatte", elever: "Til elevene", foresatte: "Til foresatte" })[$("ub-til").value];
  const fylteBlokker = () => blokker.filter(b => b.fag || b.jobber || b.maal || b.lekse || b.ord || b.hjemme);
  const fylteDatoer = () => datoer.filter(d => d.dato || d.hva).slice().sort((a, b) => (a.dato || "9").localeCompare(b.dato || "9"));

  function brevHtml() {
    const kl = val("ub-klasse");
    let h = '<header class="ub-a-hode"><h1>Ukebrev uke ' + esc(val("ub-uke")) + (kl ? " – " + esc(kl) : "") + "</h1><p>" + esc(periode()) + " · " + esc(tilTekst()) + "</p></header>";
    if (val("ub-intro")) h += linjer(val("ub-intro")).map(l => "<p>" + esc(l) + "</p>").join("");
    fylteBlokker().forEach(b => {
      h += '<section class="ub-a-fag"><h2>' + esc(b.fag || "Fag") + "</h2>";
      if (b.jobber.trim()) h += "<p>" + esc(b.jobber.trim()) + "</p>";
      if (b.tema && $("ub-lenker").checked) h += '<p class="ub-a-lenke">Les mer: <a href="' + esc(LV.ark.lenke("tema.html?id=" + encodeURIComponent(b.tema))) + '">' + esc(LV.ark.lenke("tema.html?id=" + encodeURIComponent(b.tema))) + "</a></p>";
      if (linjer(b.maal).length) h += "<h3>Læringsmål</h3><ul>" + linjer(b.maal).map(l => "<li>" + esc(l) + "</li>").join("") + "</ul>";
      if (b.lekse.trim()) h += "<h3>Lekse</h3>" + linjer(b.lekse).map(l => "<p>" + esc(l) + "</p>").join("");
      if (linjer(b.ord).length) h += "<h3>Ukens ord</h3><ul>" + linjer(b.ord).map(l => { const [o, ...r] = l.split(/\s+[–-]\s+/); return "<li><b>" + esc(o) + "</b>" + (r.length ? " – " + esc(r.join(" – ")) : "") + "</li>"; }).join("") + "</ul>";
      if (b.hjemme.trim()) h += '<p class="ub-a-hjemme"><b>Snakk om det hjemme:</b> ' + esc(b.hjemme.trim()) + "</p>";
      h += "</section>";
    });
    if (val("ub-lesing")) h += '<section class="ub-a-fag"><h2>Lesing</h2>' + linjer(val("ub-lesing")).map(l => "<p>" + esc(l) + "</p>").join("") + "</section>";
    const ds = fylteDatoer();
    if (ds.length) h += '<section class="ub-a-fag"><h2>Viktige datoer</h2><ul>' + ds.map(d => "<li>" + (d.dato ? "<b>" + esc(storForbokstav(datoTekst(d.dato))) + ":</b> " : "") + esc(d.hva) + "</li>").join("") + "</ul></section>";
    if (val("ub-beskjed")) h += '<section class="ub-a-fag"><h2>Beskjeder</h2>' + linjer(val("ub-beskjed")).map(l => "<p>" + esc(l) + "</p>").join("") + "</section>";
    if (val("ub-hilsen")) h += '<p class="ub-a-hilsen">' + esc(val("ub-hilsen")) + "</p>";
    return h;
  }
  function brevTekst() {
    const kl = val("ub-klasse"), ut = ["UKEBREV UKE " + val("ub-uke") + (kl ? " – " + kl : ""), periode() + " · " + tilTekst()];
    if (val("ub-intro")) ut.push("", val("ub-intro"));
    fylteBlokker().forEach(b => {
      ut.push("", (b.fag || "Fag").toUpperCase());
      if (b.jobber.trim()) ut.push(b.jobber.trim());
      if (b.tema && $("ub-lenker").checked) ut.push("Les mer: " + LV.ark.lenke("tema.html?id=" + encodeURIComponent(b.tema)));
      if (linjer(b.maal).length) ut.push("Læringsmål:", ...linjer(b.maal).map(l => "• " + l));
      if (b.lekse.trim()) ut.push("Lekse: " + linjer(b.lekse).join(" "));
      if (linjer(b.ord).length) ut.push("Ukens ord:", ...linjer(b.ord).map(l => "• " + l));
      if (b.hjemme.trim()) ut.push("Snakk om det hjemme: " + b.hjemme.trim());
    });
    if (val("ub-lesing")) ut.push("", "LESING", val("ub-lesing"));
    const ds = fylteDatoer();
    if (ds.length) ut.push("", "VIKTIGE DATOER", ...ds.map(d => "• " + (d.dato ? storForbokstav(datoTekst(d.dato)) + ": " : "") + d.hva));
    if (val("ub-beskjed")) ut.push("", "BESKJEDER", val("ub-beskjed"));
    if (val("ub-hilsen")) ut.push("", val("ub-hilsen"));
    return ut.join("\n");
  }
  let vent = null;
  function forhand() { clearTimeout(vent); vent = setTimeout(() => { $("ub-forhand").innerHTML = '<div class="vm-ark ub-ark">' + brevHtml() + "</div>"; }, 120); }

  // ---------- Utkast ----------
  function hentData() {
    return { klasse: $("ub-klasse").value, uke: $("ub-uke").value, ar: $("ub-ar").value, til: $("ub-til").value, intro: $("ub-intro").value, lesing: $("ub-lesing").value, beskjed: $("ub-beskjed").value, hilsen: $("ub-hilsen").value, lenker: $("ub-lenker").checked,
      blokker: blokker.map(({ fag, tema, jobber, maal, lekse, hjemme, ord }) => ({ fag, tema, jobber, maal, lekse, hjemme, ord })), datoer: datoer.map(({ dato, hva }) => ({ dato, hva })) };
  }
  function settData(d) {
    const s = (v, n) => String(v == null ? "" : v).slice(0, n || 5000);
    $("ub-klasse").value = s(d.klasse, 30); $("ub-til").value = ["begge", "elever", "foresatte"].includes(d.til) ? d.til : "begge";
    $("ub-intro").value = s(d.intro); $("ub-lesing").value = s(d.lesing); $("ub-beskjed").value = s(d.beskjed); $("ub-hilsen").value = s(d.hilsen, 100); $("ub-lenker").checked = d.lenker !== false;
    const temaIder = new Set((LV.temaer || []).map(t => t.id));
    blokker = (Array.isArray(d.blokker) ? d.blokker : []).slice(0, 20).map(b => Object.assign(nyBlokk(), { fag: s(b.fag, 40), tema: temaIder.has(b.tema) ? b.tema : "", jobber: s(b.jobber), maal: s(b.maal), lekse: s(b.lekse), hjemme: s(b.hjemme), ord: s(b.ord) }));
    datoer = (Array.isArray(d.datoer) ? d.datoer : []).slice(0, 30).map(x => ({ id: nesteId++, dato: /^\d{4}-\d{2}-\d{2}$/.test(x.dato) ? x.dato : "", hva: s(x.hva, 120) }));
    // Nytt ukenummer: et gammelt utkast åpnes på inneværende uke, så du bare trenger å endre innholdet
    const n = LV.ark.uke(new Date());
    const gammel = +d.uke === n.uke && +d.ar === n.ar;
    $("ub-uke").value = gammel ? d.uke : n.uke; $("ub-ar").value = gammel ? d.ar : n.ar;
    if (!gammel && /^\d{1,2}$/.test(String(d.uke))) $("ub-intro").value = $("ub-intro").value.replace(new RegExp("(uke )" + d.uke + "\\b", "i"), "$1" + n.uke);
    tegnBlokker(); tegnDatoer();
    status(gammel ? "✔ Utkastet er åpnet." : "✔ Utkastet fra uke " + s(d.uke, 3) + " er åpnet, og ukenummeret er satt til denne uka (" + n.uke + "). Husk å oppdatere lekser og datoer.");
  }

  const CSS = ".ub-a-hode{border-bottom:3px solid #2a6f97;margin-bottom:.6rem}.ub-a-hode p{color:#444;margin:.1rem 0 .4rem}.ub-a-fag{border:1px solid #ccc;border-radius:8px;padding:.3rem .9rem .5rem;margin:.7rem 0;break-inside:avoid}" +
    ".ub-a-fag h2{margin:.4rem 0 .3rem;color:#1d4e6b}.ub-a-lenke{font-size:9pt;word-break:break-all}.ub-a-lenke a{color:inherit}.ub-a-hjemme{background:#f1f6f9;padding:.35rem .6rem;border-radius:6px}.ub-a-hilsen{margin-top:1rem;font-style:italic}";

  document.addEventListener("DOMContentLoaded", side);
})();
