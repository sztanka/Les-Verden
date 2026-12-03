/* =========================================================
   Les verden – Vurderingsgeneratoren (vurderingsgenerator.html)
   Læreren velger tema, form (skriftlig/muntlig/kombinasjon), organisering
   (individuelt/par/gruppe), vurderingstype og detaljer. Siden lager et
   oppgavedokument med læringsmål, kompetansemål, problemstillinger, krav,
   framgangsmåte, fagbegreper, kilder, støtte og vurderingsmatrise.
   Utvidelser:
   - Tilpasset versjon (kortere krav, ordliste med forklaringer, enklere spørsmål)
   - Velg kriterier selv (fjern rader, legg til egne)
   - Tverrfaglig: legg til et tema fra det andre faget
   - Tilbakemelding: klikk nivå per kriterium og få ferdig tekst
   - Legg vurderingen inn i Planleggeren med dato
   Dokumentet kan redigeres direkte, kopieres til Word, lastes ned som
   Word-fil eller skrives ut. Oppsettet ligger i adressen (#…), så det kan
   deles som lenke. Utkast kan lagres som fil. Ingenting lagres i nettleseren.
   Innhold: data/vurderingsgenerator.js og data/vurdering.js (nivåskalaer).
   ========================================================= */
(function () {
  const LV = window.LV;
  const $ = id => document.getElementById(id);
  const esc = s => LV.esc(String(s == null ? "" : s));
  const G = () => LV.vgen;
  const ren = s => String(s == null ? "" : (typeof s === "object" ? s.tekst : s))
    .replace(/\[\[([^\]|]+)\|[^\]]+\]\]/g, "$1").replace(/\[\[([^\]]+)\]\]/g, "$1").replace(/\*\*/g, "").trim();
  const EKSAMEN = /^(Eksamensøving|Exam practice)/i;

  const temaCache = {};
  let tema = null, tema2 = null;  // lastede temafiler
  let endret = false;             // har læreren redigert dokumentet?
  let flervalgFrø = 1;            // for «Nye spørsmål»
  let probValg = null;            // indekser for valgte problemstillinger (null = standard)
  let vurdert = {};               // tilbakemelding: kriterienøkkel → nivå (0–2)
  const S = { t: "", t2: "", f: "skriftlig", o: "ind", y: "fagtekst", s: "under", n: 2, tid: "", d: "", x: "kbisejl", u: [], e: [] };
  // x: k = kompetansemål, b = fagbegreper, i = kilder, s = støtte, e = egenvurdering, j = sjekkliste, l = logg/hverandrevurdering, a = tilpasset versjon
  // u: kriterier som er tatt bort (indekser i grunnlista), e: egne kriterier (navn)

  // ---------- Hjelpere ----------
  const sprak = () => (tema && tema.sprak === "en") ? "en" : "nb";
  const T = () => G().tekster[sprak()];
  const type = () => G().typer.find(t => t.id === S.y) || G().typer[0];
  const tt = () => type()[sprak()];
  const har = k => S.x.indexOf(k) >= 0;
  function stokk(arr, frø) { const a = arr.slice(); let s = frø * 9301 + 49297; for (let i = a.length - 1; i > 0; i--) { s = (s * 9301 + 49297) % 233280; const j = Math.floor(s / 233280 * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
  const temaNavn = () => tema ? (tema2 ? "«" + tema.tittel + "» " + T().og + " «" + tema2.tittel + "»" : "«" + tema.tittel + "»") : "";
  const datoTekst = d => { if (!/^\d{4}-\d{2}-\d{2}$/.test(d || "")) return ""; const x = new Date(d + "T12:00:00"); return x.toLocaleDateString(sprak() === "en" ? "en-GB" : "nb-NO", { weekday: "long", day: "numeric", month: "long", year: "numeric" }); };

  // Gjør krav lettere i den tilpassede versjonen
  function forenkle(k) {
    return k
      .replace(/(\d+)–(\d+) (ord|words)/, (m, a, b, o) => Math.max(100, Math.round(a / 2 / 50) * 50) + "–" + Math.max(150, Math.round(b / 2 / 50) * 50) + " " + o)
      .replace(/minst to kilder/, "minst én kilde").replace(/at least two sources/, "at least one source")
      .replace(/minst tre/g, "minst to").replace(/minst fem/g, "minst tre")
      .replace(/at least three/g, "at least two").replace(/at least five/g, "at least three");
  }

  // ---------- Siden ----------
  function side() {
    document.title = "Vurderingsgenerator – " + (LV.config ? LV.config.navn : "Les verden");
    const g = G();
    $("innhold").innerHTML =
      '<nav class="brodsmuler" aria-label="Brødsmuler"><a href="index.html">Forside</a> › <a href="laerer.html">For lærere</a> › Vurderingsgenerator</nav>' +
      '<header class="sidehode"><p class="overlinje">For lærere · vurdering</p><h1>🧾 Vurderingsgenerator</h1>' +
      '<p class="ingress">Velg tema, form, organisering og type vurdering. Da får du et ferdig oppgavedokument med læringsmål, kompetansemål, problemstillinger, krav, framgangsmåte og vurderingsmatrise – hentet fra temaet. Rediger direkte i dokumentet, og kopier det til Word, last det ned eller skriv det ut. Etter vurderingen kan du klikke deg fram til en tilbakemelding til hver elev. Ingenting lagres.</p></header>' +
      '<div class="vg-oppsett">' +
        '<section class="vg-steg" aria-labelledby="vg-h1"><h2 id="vg-h1"><span class="vg-nr">1</span> Tema</h2>' +
          '<label class="cs-felt" for="vg-tema">Velg tema<select id="vg-tema"><option value="">– Velg tema –</option></select></label>' +
          '<label class="cs-felt" for="vg-tema2">Tverrfaglig med (valgfritt)<select id="vg-tema2"><option value="">– Ingen –</option></select></label>' +
          '<p class="rv-merk">Velg et tema fra det andre faget for å lage en tverrfaglig oppgave.</p></section>' +
        '<section class="vg-steg" aria-labelledby="vg-h2"><h2 id="vg-h2"><span class="vg-nr">2</span> Form og organisering</h2>' +
          '<fieldset class="vg-valg"><legend>Form</legend>' + g.former.map(f => '<label><input type="radio" name="vg-form" value="' + f.id + '"> <span aria-hidden="true">' + f.ikon + "</span> " + f.nb + "</label>").join("") + "</fieldset>" +
          '<fieldset class="vg-valg"><legend>Organisering</legend>' + g.organisering.map(o => '<label><input type="radio" name="vg-org" value="' + o.id + '"> <span aria-hidden="true">' + o.ikon + "</span> " + o.nb + "</label>").join("") + "</fieldset></section>" +
        '<section class="vg-steg vg-bred" aria-labelledby="vg-h3"><h2 id="vg-h3"><span class="vg-nr">3</span> Type vurdering</h2><div id="vg-typer" class="vg-typer" role="radiogroup" aria-labelledby="vg-h3"></div></section>' +
        '<section class="vg-steg vg-bred" aria-labelledby="vg-h4"><h2 id="vg-h4"><span class="vg-nr">4</span> Detaljer</h2><div class="vg-detaljer">' +
          '<div><fieldset class="vg-valg"><legend>Vurderingssituasjon</legend>' + g.situasjon.map(s => '<label><input type="radio" name="vg-sit" value="' + s.id + '"> ' + s.nb + "</label>").join("") + "</fieldset>" +
          '<label class="cs-felt" for="vg-niva">Nivåer i matrisen<select id="vg-niva"></select></label>' +
          '<label class="cs-felt" for="vg-tid">Tidsramme<input type="text" id="vg-tid" maxlength="80"></label>' +
          '<label class="cs-felt" for="vg-dato">Dato for innlevering / framføring<input type="date" id="vg-dato"></label></div>' +
          '<fieldset class="vg-valg vg-med"><legend>Ta med i dokumentet</legend>' +
            [["a", "⭐ Tilpasset versjon (lettere)"], ["k", "Kompetansemål"], ["b", "Fagbegreper fra temaet"], ["i", "Kilder fra temaet"], ["s", "Støtte (setningsstartere)"], ["j", "Sjekkliste før innlevering"], ["e", "Kolonne for egenvurdering"], ["l", "Samarbeidslogg og hverandrevurdering"]]
              .map(([k, n]) => '<label' + (k === "l" ? ' id="vg-l-wrap"' : "") + '><input type="checkbox" data-x="' + k + '"> ' + n + "</label>").join("") +
          "</fieldset>" +
          '<fieldset class="vg-valg vg-med" id="vg-krit"><legend>Kriterier i matrisen</legend><div id="vg-kritliste" class="vg-kritliste"></div>' +
            '<div class="vg-nykrit"><label class="skjult-visuelt" for="vg-nykrit">Eget kriterium</label><input type="text" id="vg-nykrit" maxlength="60" placeholder="Eget kriterium, f.eks. Kreativitet"><button type="button" class="knapp" id="vg-leggtil">＋ Legg til</button></div></fieldset>' +
          "</div>" +
          '<div id="vg-prob"></div></section>' +
      "</div>" +
      '<div class="vg-verktoy" role="toolbar" aria-label="Dokumentet">' +
        '<button type="button" class="knapp hoved" id="vg-word">📋 Kopier til Word</button>' +
        '<button type="button" class="knapp" id="vg-last">⬇️ Last ned Word-fil</button>' +
        '<button type="button" class="knapp" id="vg-skriv">🖨️ Skriv ut</button>' +
        '<button type="button" class="knapp" id="vg-plan">🗓️ Legg inn i Planleggeren</button>' +
        '<button type="button" class="knapp" id="vg-lenke">🔗 Kopier lenke til oppsettet</button>' +
        '<button type="button" class="knapp" id="vg-nye" hidden>🔀 Nye spørsmål</button>' +
        '<button type="button" class="knapp" id="vg-ny">↺ Lag dokumentet på nytt</button>' +
        '<button type="button" class="knapp" id="vg-lagre">💾 Lagre utkast som fil</button>' +
        '<button type="button" class="knapp" id="vg-apne">📂 Åpne utkast</button>' +
      '</div><p class="rv-merk" id="vg-status" role="status" aria-live="polite"></p>' +
      '<div class="vg-resultat"><div class="vg-ark-wrap"><p class="rv-merk">✏️ Trykk hvor som helst i dokumentet for å skrive om teksten.</p>' +
        '<article id="vg-dok" class="vg-dok" contenteditable="true" spellcheck="true" aria-label="Oppgavedokumentet – kan redigeres"></article></div>' +
        '<aside class="vg-laerer" aria-labelledby="vg-lh"><h2 id="vg-lh">👩‍🏫 Til læreren</h2><div id="vg-laerer"></div></aside></div>' +
      '<section class="vg-tilbake" aria-labelledby="vg-th"><h2 id="vg-th">✍️ Tilbakemelding til en elev</h2>' +
        '<p class="rv-merk">Når arbeidet er levert: Velg nivå for hvert kriterium, så lages en tilbakemelding med «Dette får du til», «Dette kan du jobbe videre med» og «Neste steg». Skriv ikke elevnavn her – ingenting lagres, og alt forsvinner når du nullstiller eller lukker siden.</p>' +
        '<div id="vg-tb-tabell" class="vg-tb-wrap" tabindex="0" role="region" aria-label="Velg nivå per kriterium"></div>' +
        '<label class="cs-felt" for="vg-tb-egen">Egen kommentar (valgfritt)<textarea id="vg-tb-egen" rows="2"></textarea></label>' +
        '<label class="cs-felt" for="vg-tb-tekst">Tilbakemeldingen (kan redigeres)<textarea id="vg-tb-tekst" rows="10"></textarea></label>' +
        '<p class="mu-knapper"><button type="button" class="knapp hoved" id="vg-tb-kopier">📋 Kopier tilbakemeldingen</button><button type="button" class="knapp" id="vg-tb-null">🗑️ Nullstill for neste elev</button></p>' +
      "</section>";

    // Temavalg gruppert etter fag og trinn
    const grupper = {};
    (LV.temaer || []).forEach(t => { const k = t.fag + "|" + t.trinn; (grupper[k] = grupper[k] || []).push(t); });
    Object.values(grupper).forEach(l => l.sort((a, b) => a.tittel.localeCompare(b.tittel, "nb")));
    const nokler = Object.keys(grupper).sort((a, b) => a.localeCompare(b, "nb", { numeric: true }));
    LV.vgGrupper = { grupper: grupper, nokler: nokler };
    $("vg-tema").innerHTML += nokler.map(k => {
      const [fag, tr] = k.split("|");
      return '<optgroup label="' + esc((LV.fagNavn && LV.fagNavn[fag]) || fag) + ", " + tr + '. trinn">' + grupper[k].map(t => '<option value="' + esc(t.id) + '">' + esc(t.tittel) + "</option>").join("") + "</optgroup>";
    }).join("");

    lesAdresse();
    koble();
    oppdaterSkjema();
    lastTemaer().then(() => { oppdaterSkjema(); tegn(); });
  }

  // ---------- Adresse (#…) ----------
  function lesAdresse() {
    const p = new URLSearchParams(location.hash.slice(1));
    const gammel = id => (LV.gamleIder && LV.gamleIder[id]) || id;
    if (p.get("tema")) S.t = gammel(p.get("tema"));
    if (p.get("tema2")) S.t2 = gammel(p.get("tema2"));
    if (G().former.some(f => f.id === p.get("form"))) S.f = p.get("form");
    if (G().organisering.some(o => o.id === p.get("org"))) S.o = p.get("org");
    if (G().typer.some(t => t.id === p.get("type"))) S.y = p.get("type");
    if (G().situasjon.some(s => s.id === p.get("sit"))) S.s = p.get("sit");
    if (/^[0-2]$/.test(p.get("niva") || "")) S.n = +p.get("niva");
    if (p.get("tid")) S.tid = p.get("tid").slice(0, 80);
    if (/^\d{4}-\d{2}-\d{2}$/.test(p.get("dato") || "")) S.d = p.get("dato");
    if (p.has("med")) S.x = (p.get("med") || "").replace(/[^kbisejla]/g, "");
    if (p.get("prob")) probValg = p.get("prob").split(".").map(Number).filter(n => n >= 0 && n < 30);
    if (p.get("uten")) S.u = p.get("uten").split(".").map(Number).filter(n => n >= 0 && n < 30);
    if (p.get("egne")) S.e = p.get("egne").split("|").map(x => x.trim().slice(0, 60)).filter(Boolean).slice(0, 6);
    const tp = G().typer.find(t => t.id === S.y);
    if (tp && tp.form !== S.f) S.f = tp.form;
  }
  function oppsett() {
    const p = new URLSearchParams();
    if (S.t) p.set("tema", S.t);
    if (S.t2) p.set("tema2", S.t2);
    p.set("form", S.f); p.set("org", S.o); p.set("type", S.y); p.set("sit", S.s); p.set("niva", S.n);
    if (S.tid) p.set("tid", S.tid);
    if (S.d) p.set("dato", S.d);
    p.set("med", S.x);
    if (probValg) p.set("prob", probValg.join("."));
    if (S.u.length) p.set("uten", S.u.join("."));
    if (S.e.length) p.set("egne", S.e.join("|"));
    return p.toString();
  }
  function skrivAdresse() { try { history.replaceState(null, "", "#" + oppsett()); } catch (e) { /* ignorer */ } }

  // ---------- Hendelser ----------
  function koble() {
    $("vg-tema").addEventListener("change", async () => {
      if (!bekreft()) { $("vg-tema").value = S.t; return; }
      probValg = null; S.u = []; S.t = $("vg-tema").value;
      const ny = (LV.temaer || []).find(t => t.id === S.t), gml = (LV.temaer || []).find(t => t.id === S.t2);
      if (ny && gml && ny.fag === gml.fag) S.t2 = "";
      await lastTemaer(); oppdaterSkjema(); tegn();
    });
    $("vg-tema2").addEventListener("change", async () => {
      if (!bekreft()) { $("vg-tema2").value = S.t2; return; }
      probValg = null; S.u = []; S.t2 = $("vg-tema2").value; await lastTemaer(); oppdaterSkjema(); tegn();
    });
    document.querySelectorAll('input[name="vg-form"]').forEach(r => r.addEventListener("change", () => {
      if (!bekreft()) { oppdaterSkjema(); return; }
      S.f = r.value; const forste = G().typer.find(t => t.form === S.f); if (type().form !== S.f) { S.y = forste.id; S.tid = ""; probValg = null; S.u = []; }
      oppdaterSkjema(); tegn();
    }));
    document.querySelectorAll('input[name="vg-org"]').forEach(r => r.addEventListener("change", () => { if (!bekreft()) { oppdaterSkjema(); return; } S.o = r.value; S.u = []; oppdaterSkjema(); tegn(); }));
    $("vg-typer").addEventListener("change", e => {
      if (e.target.name !== "vg-type") return;
      if (!bekreft()) { oppdaterSkjema(); return; }
      S.y = e.target.value; S.tid = ""; probValg = null; S.u = []; oppdaterSkjema(); tegn();
    });
    document.querySelectorAll('input[name="vg-sit"]').forEach(r => r.addEventListener("change", () => {
      if (!bekreft()) { oppdaterSkjema(); return; }
      S.s = r.value; S.n = S.s === "slutt" ? 1 : 2; oppdaterSkjema(); tegn();
    }));
    $("vg-niva").addEventListener("change", () => { if (!bekreft()) { oppdaterSkjema(); return; } S.n = +$("vg-niva").value; tegn(); });
    $("vg-tid").addEventListener("change", () => { if (!bekreft()) { oppdaterSkjema(); return; } S.tid = $("vg-tid").value.trim(); tegn(); });
    $("vg-dato").addEventListener("change", () => { if (!bekreft()) { oppdaterSkjema(); return; } S.d = $("vg-dato").value; tegn(); });
    document.querySelectorAll("[data-x]").forEach(c => c.addEventListener("change", () => {
      if (!bekreft()) { oppdaterSkjema(); return; }
      const k = c.dataset.x; S.x = c.checked ? (S.x.indexOf(k) < 0 ? S.x + k : S.x) : S.x.replace(k, "");
      if (k === "a") { probValg = null; tegnProblemvalg(); }
      tegn();
    }));
    $("vg-prob").addEventListener("change", e => {
      if (!e.target.dataset.p) return;
      if (!bekreft()) { tegnProblemvalg(); return; }
      probValg = [...document.querySelectorAll("[data-p]:checked")].map(c => +c.dataset.p); tegn();
    });
    // Kriterier
    $("vg-kritliste").addEventListener("change", e => {
      const i = e.target.dataset.krit; if (i == null) return;
      if (!bekreft()) { tegnKritvalg(); return; }
      S.u = e.target.checked ? S.u.filter(x => x !== +i) : S.u.concat(+i); tegn();
    });
    $("vg-kritliste").addEventListener("click", e => {
      const b = e.target.closest("[data-egenbort]"); if (!b) return;
      if (!bekreft()) return;
      S.e.splice(+b.dataset.egenbort, 1); tegnKritvalg(); tegn();
    });
    const leggTil = () => {
      const v = $("vg-nykrit").value.trim().slice(0, 60); if (!v) return;
      if (S.e.length >= 6) { status("Du kan legge til inntil seks egne kriterier."); return; }
      if (!bekreft()) return;
      S.e.push(v); $("vg-nykrit").value = ""; tegnKritvalg(); tegn(); status("Kriteriet er lagt til nederst i matrisen. Skriv beskrivelsene direkte i dokumentet.");
    };
    $("vg-leggtil").addEventListener("click", leggTil);
    $("vg-nykrit").addEventListener("keydown", e => { if (e.key === "Enter") { e.preventDefault(); leggTil(); } });
    // Dokumentet
    $("vg-dok").addEventListener("input", () => { endret = true; });
    $("vg-word").addEventListener("click", e => LV.ark.kopier(e.currentTarget, $("vg-dok").innerText, wordHtml(false)));
    $("vg-last").addEventListener("click", lastNed);
    $("vg-skriv").addEventListener("click", () => { if (!LV.ark.skrivUt(dokTittel(), $("vg-dok").innerHTML, UTSKRIFT_CSS)) status("Tillat sprettoppvinduer for å skrive ut."); });
    $("vg-plan").addEventListener("click", tilPlanleggeren);
    $("vg-lenke").addEventListener("click", e => { skrivAdresse(); LV.ark.kopier(e.currentTarget, location.href); });
    $("vg-nye").addEventListener("click", () => { if (!bekreft()) return; flervalgFrø++; tegn(); });
    $("vg-ny").addEventListener("click", () => { if (!bekreft()) return; tegn(); status("Dokumentet er laget på nytt."); });
    $("vg-lagre").addEventListener("click", () => LV.ark.lagre("vurdering-" + (tema ? tema.tittel : "uten-tema"), "vurderingsgenerator", { S: S, prob: probValg, frø: flervalgFrø, html: $("vg-dok").innerHTML }));
    $("vg-apne").addEventListener("click", () => LV.ark.apne("vurderingsgenerator", apneUtkast, status));
    // Tilbakemelding
    $("vg-tb-tabell").addEventListener("change", e => { const k = e.target.dataset.tb; if (k == null) return; if (e.target.value === "") delete vurdert[k]; else vurdert[k] = +e.target.value; lagTilbakemelding(); });
    $("vg-tb-egen").addEventListener("input", lagTilbakemelding);
    $("vg-tb-kopier").addEventListener("click", e => LV.ark.kopier(e.currentTarget, $("vg-tb-tekst").value));
    $("vg-tb-null").addEventListener("click", () => { vurdert = {}; $("vg-tb-egen").value = ""; tegnTilbakemelding(); status("Klar for neste elev."); });
  }
  function bekreft() {
    if (!endret) return true;
    if (confirm("Du har redigert dokumentet. Hvis du endrer valgene, lages dokumentet på nytt, og endringene dine forsvinner. Vil du fortsette?")) { endret = false; return true; }
    return false;
  }
  function status(t) { $("vg-status").textContent = t; setTimeout(() => { if ($("vg-status").textContent === t) $("vg-status").textContent = ""; }, 3500); }

  async function hent(id) {
    if (!id || !(LV.temaer || []).some(t => t.id === id)) return null;
    if (!temaCache[id]) { LV.tema = null; await LV.lastSkript("data/temaer/" + encodeURIComponent(id) + ".js"); if (!LV.tema) throw new Error("tom"); temaCache[id] = LV.tema; }
    return temaCache[id];
  }
  async function lastTemaer() {
    try { tema = await hent(S.t); } catch (e) { tema = null; status("Fant ikke temaet."); }
    if (!tema) S.t = "";
    try { tema2 = tema ? await hent(S.t2) : null; } catch (e) { tema2 = null; }
    if (!tema2 || tema2.fag === tema.fag) { tema2 = null; S.t2 = ""; }
  }

  // ---------- Skjemaet ----------
  function oppdaterSkjema() {
    $("vg-tema").value = S.t;
    // Tverrfaglig: bare temaer fra det andre faget
    const hoved = (LV.temaer || []).find(t => t.id === S.t), g = LV.vgGrupper;
    $("vg-tema2").disabled = !hoved;
    $("vg-tema2").innerHTML = '<option value="">– Ingen –</option>' + (hoved ? g.nokler.filter(k => k.split("|")[0] !== hoved.fag).map(k => {
      const [fag, tr] = k.split("|");
      return '<optgroup label="' + esc((LV.fagNavn && LV.fagNavn[fag]) || fag) + ", " + tr + '. trinn">' + g.grupper[k].map(t => '<option value="' + esc(t.id) + '">' + esc(t.tittel) + "</option>").join("") + "</optgroup>";
    }).join("") : "");
    $("vg-tema2").value = S.t2;
    document.querySelectorAll('input[name="vg-form"]').forEach(r => { r.checked = r.value === S.f; });
    document.querySelectorAll('input[name="vg-org"]').forEach(r => { r.checked = r.value === S.o; });
    document.querySelectorAll('input[name="vg-sit"]').forEach(r => { r.checked = r.value === S.s; });
    const sp = sprak();
    $("vg-typer").innerHTML = G().typer.filter(t => t.form === S.f).map(t =>
      '<label class="vg-type' + (t.id === S.y ? " valgt" : "") + '"><input type="radio" name="vg-type" value="' + t.id + '"' + (t.id === S.y ? " checked" : "") + '>' +
      '<span class="vg-type-ikon" aria-hidden="true">' + t.ikon + '</span><span><strong>' + esc(t.nb.navn) + '</strong><small>' + esc(t.nb.kort) + "</small></span></label>").join("");
    const niv = (LV.vurdering && LV.vurdering.nivaaer[sp]) || [];
    $("vg-niva").innerHTML = niv.map((n, i) => '<option value="' + i + '"' + (i === S.n ? " selected" : "") + ">" + esc(n[0]) + "</option>").join("");
    $("vg-tid").value = S.tid || type().tid[sp];
    $("vg-dato").value = S.d;
    document.querySelectorAll("[data-x]").forEach(c => { c.checked = har(c.dataset.x); });
    $("vg-l-wrap").hidden = S.o === "ind";
    $("vg-nye").hidden = type().spesial !== "flervalg";
    tegnProblemvalg();
    tegnKritvalg();
  }

  // ---------- Kriterier ----------
  // Grunnlista: typens kriterier + tverrfaglige + samarbeid. Egne kommer til slutt.
  function grunnKriterier() {
    const sp = sprak(), g = G();
    const liste = tt().kriterier.map(r => ({ navn: r[0], c: r.slice(1) }));
    if (tema2) {
      const sett = ((g.tverr[sp] || {})[tema2.fag] || {})[S.f === "muntlig" ? "muntlig" : "skriftlig"] || [];
      sett.forEach(r => liste.push({ navn: r[0], c: r.slice(1) }));
    }
    if (S.o !== "ind") { const r = g.samarbeid[sp].kriterium; liste.push({ navn: r[0], c: r.slice(1) }); }
    return liste;
  }
  function kriterier() {
    const grunn = grunnKriterier().map((k, i) => Object.assign({ nokkel: "g" + i }, k)).filter((k, i) => S.u.indexOf(i) < 0);
    return grunn.concat(S.e.map((n, i) => ({ nokkel: "e" + i, navn: n, c: ["", "", ""], egen: true })));
  }
  function tegnKritvalg() {
    if (!tema) { $("vg-kritliste").innerHTML = '<p class="rv-merk">Velg tema først.</p>'; return; }
    $("vg-kritliste").innerHTML = grunnKriterier().map((k, i) => '<label><input type="checkbox" data-krit="' + i + '"' + (S.u.indexOf(i) < 0 ? " checked" : "") + "> " + esc(k.navn) + "</label>").join("") +
      S.e.map((n, i) => '<span class="vg-egenkrit">✏️ ' + esc(n) + ' <button type="button" class="lenkeknapp" data-egenbort="' + i + '" aria-label="Fjern kriteriet ' + esc(n) + '">✕</button></span>').join("");
  }

  // ---------- Problemstillinger og påstander ----------
  function problemerFra(tm, lett) {
    if (!tm || !tm.oppgaver) return [];
    const o = tm.oppgaver, ut = [];
    if (lett) {
      ((o[2] || {}).forsta || []).concat((o[1] || {}).forsta || []).forEach(d => ut.push(ren(d)));
      return ut;
    }
    [3, 2].forEach(n => ((o[n] || {}).diskuter || []).forEach(d => { const s = ren(d); if (s && !EKSAMEN.test(s)) ut.push(s); }));
    ((o[3] || {}).forsta || []).forEach(d => ut.push(ren(d)));
    return ut;
  }
  function problemer() {
    if (!tema) return [];
    const lett = har("a") && type().spesial !== "debatt";
    let ut = problemerFra(tema, lett);
    if (tema2) {
      const andre = problemerFra(tema2, lett), flett = [];
      for (let i = 0; i < Math.max(ut.length, andre.length); i++) { if (ut[i]) flett.push(ut[i]); if (andre[i]) flett.push(andre[i]); }
      ut = flett;
    }
    if (type().spesial === "debatt") {
      // Hel påstand i anførselstegn («… .») brukes alene. Ellers brukes hele spørsmålet,
      // slik at et uttrykk i anførselstegn midt i en setning ikke blir revet løs.
      const p = ut.map(s => {
        const m = s.match(/«([^»]{12,})»/) || s.match(/"([^"]{12,})"/);
        if (m && /[.!?]$/.test(m[1].trim()) && /^[A-ZÆØÅ]/.test(m[1].trim())) return m[1].trim();
        return /\?|^(Drøft|Diskuter|Vurder|Discuss|Evaluate|Do you agree)/i.test(s) ? s : null;
      }).filter(Boolean);
      return [...new Set(p)].slice(0, 10);
    }
    return [...new Set(ut)].slice(0, 10);
  }
  const standardValg = alle => alle.map((_, i) => i).slice(0, har("a") ? 3 : 4);
  function valgteProblemer() {
    const alle = problemer(), v = probValg || standardValg(alle);
    return v.filter(i => i < alle.length).map(i => alle[i]);
  }
  function tegnProblemvalg() {
    const t = type();
    if (!(t.problem || t.spesial === "debatt") || !tema) { $("vg-prob").innerHTML = ""; return; }
    const alle = problemer(), v = probValg || standardValg(alle);
    $("vg-prob").innerHTML = alle.length ? '<fieldset class="vg-valg vg-problist"><legend>' + (t.spesial === "debatt" ? "Påstander og spørsmål fra temaet" : "Problemstillinger fra temaet" + (har("a") ? " (enklere spørsmål i den tilpassede versjonen)" : "")) + " – velg hvilke som skal stå i dokumentet</legend>" +
      alle.map((p, i) => '<label><input type="checkbox" data-p="' + i + '"' + (v.indexOf(i) >= 0 ? " checked" : "") + "> " + esc(p) + "</label>").join("") + "</fieldset>" : "";
  }

  // ---------- Dokumentet ----------
  const dokTittel = () => tt().navn + (har("a") ? " (" + T().tilpasset + ")" : "") + (tema ? ": " + tema.tittel + (tema2 ? " + " + tema2.tittel : "") : "");
  const nivaNavn = () => ((LV.vurdering && LV.vurdering.nivaaer[sprak()][S.n]) || ["", ["Lav", "Middels", "Høy"]])[1];
  const ul = (arr, tag) => "<" + (tag || "ul") + ">" + arr.map(x => "<li>" + esc(x) + "</li>").join("") + "</" + (tag || "ul") + ">";

  function kompetansemaal(tm) {
    if (!tm || !LV.kompetansemal) return [];
    const ider = (LV.kompetansemal.kobling || {})[tm.id] || [];
    const fag = LV.kompetansemal[tm.fag];
    return fag ? ider.map(id => (fag.mal || []).find(m => m.id === id)).filter(Boolean).map(m => m.tekst) : [];
  }
  const fagNavnFor = tm => tm.fag === "engelsk" ? (sprak() === "en" ? "English" : "Engelsk") : (sprak() === "en" ? "Social studies" : "Samfunnsfag");
  const jegKan = (tm, m) => (tm.sprak === "en" ? "I can " : "Jeg kan ") + m.replace(/^\s*(jeg kan|i can)\s+/i, "");

  function tegn() {
    endret = false;
    skrivAdresse();
    const sp = sprak(), tx = T(), t = type(), d = tt(), g = G(), lett = har("a");
    if (!tema) {
      $("vg-dok").innerHTML = '<p class="vg-tom">Velg et tema for å lage dokumentet.</p>';
      $("vg-laerer").innerHTML = '<p class="rv-merk">Tips og fasit kommer her når du har valgt tema.</p>';
      tegnTilbakemelding();
      return;
    }
    const form = g.former.find(f => f.id === S.f)[sp], org = g.organisering.find(o => o.id === S.o)[sp];
    const sam = g.samarbeid[sp];
    let h = "";

    h += "<h1>" + esc(dokTittel()) + "</h1>";
    h += '<table class="vg-meta"><tbody>' +
      "<tr><th>" + tx.fag + "</th><td>" + esc(fagNavnFor(tema) + (tema2 ? " + " + fagNavnFor(tema2) : "")) + ", " + tema.trinn + (sp === "en" ? "th grade" : ". trinn") + "</td><th>" + tx.form + "</th><td>" + esc(form) + " · " + esc(org) + "</td></tr>" +
      "<tr><th>" + tx.tid + "</th><td>" + esc(S.tid || t.tid[sp]) + "</td><th>" + tx.frist + "</th><td>" + (esc(datoTekst(S.d)) || "&nbsp;") + "</td></tr>" +
      "<tr><th>" + tx.navn.replace(":", "") + "</th><td colspan=\"3\">&nbsp;</td></tr></tbody></table>";
    h += "<p><em>" + esc(S.s === "slutt" ? tx.sluttTekst : tx.underTekst) + "</em></p>";

    // Læringsmål og kompetansemål
    const maal = (tema.maal || []).map(m => jegKan(tema, m)).concat(tema2 ? (tema2.maal || []).map(m => jegKan(tema2, m)) : []);
    if (maal.length) h += "<h2>🎯 " + tx.maal + "</h2>" + ul(lett ? maal.slice(0, tema2 ? 4 : 3) : maal);
    const km = kompetansemaal(tema).concat(kompetansemaal(tema2));
    if (har("k") && km.length) h += "<h2>📚 " + tx.km + "</h2>" + ul(km.map(m => "Eleven skal kunne " + m));

    // Oppgaven
    h += "<h2>📝 " + tx.oppgave + "</h2><p>" + esc(d.oppgave.replace(/«?\{tema\}»?/g, temaNavn())) + "</p>";

    // Problemstillinger / påstander
    const pv = valgteProblemer();
    if ((t.problem || t.spesial === "debatt") && pv.length) {
      h += "<h3>" + (t.spesial === "debatt" ? tx.pastand : tx.prob) + "</h3>" + ul(pv, "ol");
      if (t.problem) h += "<p>" + esc(tx.probEgen) + "</p>";
    }

    // Spesialdeler
    if (t.spesial === "kortsvar") h += kortsvarDel(tx, lett);
    if (t.spesial === "flervalg") h += flervalgDel(tx, sp, lett).elev;
    if (t.spesial === "samtale") h += "<h3>" + tx.samtaleSp + "</h3>" + ul(samtaleSporsmal(lett));

    // Krav
    let krav = d.krav.slice();
    if (lett) krav = krav.map(forenkle);
    if (tema2) krav.push(g.tverr[sp].krav);
    if (S.o !== "ind") krav = krav.concat(sam.krav[S.o]);
    h += "<h2>✅ " + tx.krav + "</h2>" + ul(krav);
    if (S.o === "gruppe") h += "<h3>" + tx.roller + "</h3>" + ul(sam.roller);

    // Framgangsmåte
    h += "<h2>👣 " + tx.steg + "</h2>" + ul(d.steg, "ol");

    // Ordliste (tilpasset) eller fagbegreper
    const ordPar = Object.entries(tema.ord || {}).concat(tema2 ? Object.entries(tema2.ord || {}) : []);
    if (lett && ordPar.length && t.spesial !== "flervalg") h += "<h2>🔤 " + tx.ordKunne + '</h2><table class="vg-matrise vg-ordliste"><tbody>' + ordPar.slice(0, 8).map(([k, v]) => "<tr><th>" + esc(k) + "</th><td>" + esc(ren(v)) + "</td></tr>").join("") + "</tbody></table>";
    else if (har("b") && ordPar.length && t.spesial !== "flervalg") h += "<h2>🔤 " + tx.begr + "</h2><p>" + ordPar.slice(0, tema2 ? 18 : 14).map(([k]) => esc(k)).join(" · ") + "</p>";
    // Kilder
    const kilder = (tema.kilder || []).slice(0, tema2 ? 4 : 6).concat(tema2 ? (tema2.kilder || []).slice(0, 3) : []);
    if (har("i") && kilder.length && t.spesial !== "flervalg" && t.spesial !== "kortsvar") h += "<h2>🔗 " + tx.kilder + "</h2><ul>" + kilder.map(k => "<li>" + esc(k.tittel) + (k.url ? " – " + esc(k.url) : "") + "</li>").join("") +
      [tema, tema2].filter(Boolean).map(tm => "<li>" + (sp === "en" ? "Les verden: the topic page «" : "Les verden: temasiden «") + esc(tm.tittel) + "»</li>").join("") + "</ul>";

    // Støtte (alltid med i tilpasset versjon)
    if ((har("s") || lett) && d.stotte.length) h += "<h2>🧩 " + tx.stotte + "</h2>" + ul(d.stotte);

    // Matrise
    const n = nivaNavn(), egen = har("e"), rader = kriterier();
    if (rader.length) h += "<h2>📊 " + tx.matrise + "</h2>" +
      '<table class="vg-matrise"><thead><tr><th>' + tx.kriterium + "</th>" + n.map(x => "<th>" + esc(x) + "</th>").join("") + (egen ? "<th>" + tx.egen + "</th>" : "") + "</tr></thead><tbody>" +
      rader.map(r => "<tr><th>" + esc(r.navn) + "</th>" + r.c.map(c => "<td>" + (esc(c) || "&nbsp;") + "</td>").join("") + (egen ? "<td></td>" : "") + "</tr>").join("") + "</tbody></table>";

    // Sjekkliste
    if (har("j") && d.sjekk.length) h += "<h2>☑️ " + tx.sjekk + "</h2><ul class=\"vg-sjekk\">" + d.sjekk.map(s => "<li>☐ " + esc(s) + "</li>").join("") + "</ul>";

    // Samarbeid
    if (S.o !== "ind" && har("l")) {
      h += "<h2>🤝 " + sam.loggTittel + '</h2><table class="vg-matrise"><thead><tr>' + sam.loggKol.map(k => "<th>" + esc(k) + "</th>").join("") + "</tr></thead><tbody>" +
        [1, 2, 3, 4].map(() => "<tr>" + sam.loggKol.map(() => "<td>&nbsp;</td>").join("") + "</tr>").join("") + "</tbody></table>";
      h += "<h2>💬 " + sam.hvTittel + "</h2>" + sam.hv.map(q => "<p><strong>" + esc(q) + "</strong></p><p>&nbsp;</p>").join("");
    }

    $("vg-dok").innerHTML = h;
    $("vg-dok").setAttribute("lang", sp === "en" ? "en" : "nb");
    tegnLaerer(tx, sp);
    tegnTilbakemelding();
  }

  function kortsvarDel(tx, lett) {
    const o = tema.oppgaver || {};
    const del1 = ((o[1] || {}).finn || []).slice(0, lett ? 6 : 5).concat(((o[2] || {}).forsta || []).slice(0, lett ? 1 : 3)).map(ren);
    const del2 = (lett ? ((o[2] || {}).forsta || []).slice(1) : ((o[3] || {}).diskuter || []).concat((o[2] || {}).diskuter || [])).map(ren).filter(s => !EKSAMEN.test(s)).slice(0, 3);
    return "<h3>" + tx.del1 + "</h3>" + ul(del1, "ol") + (del2.length ? "<h3>" + tx.del2 + "</h3>" + ul(del2, "ol") : "");
  }
  function samtaleSporsmal(lett) {
    const o = tema.oppgaver || {};
    const liste = lett ? [].concat((o[1] || {}).finn || [], (o[2] || {}).forsta || []) : [].concat((o[2] || {}).forsta || [], (o[3] || {}).forsta || [], ((o[3] || {}).diskuter || []).slice(0, 2));
    return liste.map(ren).filter(s => !EKSAMEN.test(s)).slice(0, 8);
  }
  function flervalgDel(tx, sp, lett) {
    const ord = Object.entries(tema.ord || {}).map(([k, v]) => [k, ren(v)]);
    if (ord.length < 4) return { elev: "<p>" + (sp === "en" ? "This topic has too few words for a multiple-choice quiz." : "Temaet har for få begreper til en flervalgsprøve.") + "</p>", fasit: [] };
    const antAlt = lett ? 3 : 4;
    const valgt = stokk(ord, flervalgFrø).slice(0, Math.min(lett ? 8 : 10, ord.length));
    const fasit = [];
    const sp1 = valgt.map(([k, v], i) => {
      const feil = stokk(ord.filter(x => x[0] !== k), flervalgFrø * 31 + i).slice(0, antAlt - 1).map(x => x[1]);
      const alt = stokk([v].concat(feil), flervalgFrø * 7 + i * 3);
      fasit.push((i + 1) + ". " + "ABCD"[alt.indexOf(v)]);
      return "<li><strong>" + (sp === "en" ? "What does «" + esc(k) + "» mean?" : "Hva betyr «" + esc(k) + "»?") + "</strong><br>" + alt.map((a, j) => "ABCD"[j] + ") " + esc(a)).join("<br>") + "</li>";
    });
    return { elev: "<ol class=\"vg-flervalg\">" + sp1.join("") + "</ol>", fasit: fasit };
  }

  function tegnLaerer(tx, sp) {
    const t = type(), d = tt();
    let h = "";
    h += "<h3>Tips</h3>" + ul(d.tips);
    if (t.spesial === "flervalg") { const f = flervalgDel(tx, sp, har("a")).fasit; if (f.length) h += "<h3>" + tx.fasit + "</h3><p>" + esc(f.join(" · ")) + "</p>"; }
    if (har("a")) h += "<h3>Tilpasset versjon</h3><p>Kortere lengdekrav, færre læringsmål, ordliste med forklaringer, setningsstartere og enklere spørsmål. Kriteriene er de samme, så alle vurderes mot de samme målene. Vil du ha begge versjonene, kan du laste ned én, skru valget av og laste ned den andre.</p>";
    if (tema2) h += "<h3>Tverrfaglig</h3><p>Oppgaven henter mål, problemstillinger, begreper og kilder fra begge temaene, og matrisen har egne kriterier for " + (tema2.fag === "engelsk" ? "engelsk" : "samfunnsfag") + ". Avtal med faglæreren hvem som vurderer hva.</p>";
    if (S.o !== "ind") h += "<h3>Samarbeid</h3><p>Vurder om dere vil gi felles eller individuell karakter. Samarbeidsloggen og hverandrevurderingen gjør det lettere å se hvem som har gjort hva.</p>";
    h += "<h3>Tilpasning</h3><ul>" + (har("a") ? "" : "<li>Kryss av for «Tilpasset versjon» for en lettere variant av den samme oppgaven.</li>") + "<li>Elever som trenger mer støtte, kan lese temaet på nivået «lett».</li><li>Elever som trenger mer utfordring, kan lese «utfordring»-teksten og velge den mest krevende problemstillingen.</li>" +
      (S.f !== "skriftlig" ? "<li>Elever som strever med å snakke foran klassen, kan presentere for en mindre gruppe eller levere et opptak.</li>" : "") + "</ul>";
    h += "<h3>Relaterte verktøy</h3><ul>" +
      [tema, tema2].filter(Boolean).map(tm => '<li><a href="tema.html?id=' + encodeURIComponent(tm.id) + '">Temasiden «' + esc(tm.tittel) + "»</a></li>").join("") +
      '<li><a href="vurdering.html#kommentarer">Kommentarbanken</a> – flere ferdige formuleringer</li>' +
      (t.spesial === "kortsvar" || t.spesial === "flervalg" ? '<li><a href="provemaker.html">Prøvemaker</a> – flere oppgavetyper og A/B-versjon</li>' : "") +
      (t.spesial === "samtale" ? '<li><a href="horing.html">Muntlig høring</a> – trekk spørsmål og ta tid</li>' : "") +
      (t.id === "tegneserie" ? '<li><a href="tegneserie.html">Tegneseriemaker</a></li>' : "") +
      (t.id === "debatt" ? '<li><a href="debatt.html">Debattduell</a></li>' : "") +
      (t.id === "undersokelse" ? '<li><a href="undersokelse.html">Undersøkelsesverkstedet</a></li>' : "") +
      (t.id === "kildeanalyse" ? '<li><a href="kilder.html">Kildeanalyse</a></li>' : "") +
      '<li><a href="skjemabank.html">Skjemabanken</a> – tankeskjemaer til planleggingen</li></ul>';
    h += '<p class="rv-merk">Dette panelet kommer ikke med når du kopierer, laster ned eller skriver ut.</p>';
    $("vg-laerer").innerHTML = h;
  }

  // ---------- Tilbakemelding ----------
  function tegnTilbakemelding() {
    if (!tema) { $("vg-tb-tabell").innerHTML = '<p class="rv-merk">Velg tema først.</p>'; $("vg-tb-tekst").value = ""; return; }
    const tb = G().tilbake[sprak()], n = nivaNavn(), k = kriterier();
    Object.keys(vurdert).forEach(x => { if (!k.some(r => r.nokkel === x)) delete vurdert[x]; });
    $("vg-tb-tabell").innerHTML = '<table class="vg-tb"><caption class="skjult-visuelt">Velg nivå for hvert kriterium</caption><thead><tr><th scope="col">' + esc(T().kriterium) + "</th>" +
      '<th scope="col">' + esc(tb.ikke) + "</th>" + n.map(x => '<th scope="col">' + esc(x) + "</th>").join("") + "</tr></thead><tbody>" +
      k.map(r => {
        const navn = "vg-tb-" + r.nokkel;
        return '<tr><th scope="row">' + esc(r.navn) + "</th>" +
          '<td><label class="vg-tb-valg"><input type="radio" name="' + navn + '" data-tb="' + r.nokkel + '" value=""' + (vurdert[r.nokkel] == null ? " checked" : "") + '><span class="skjult-visuelt">' + esc(r.navn) + ": " + esc(tb.ikke) + "</span></label></td>" +
          [0, 1, 2].map(i => '<td><label class="vg-tb-valg"><input type="radio" name="' + navn + '" data-tb="' + r.nokkel + '" value="' + i + '"' + (vurdert[r.nokkel] === i ? " checked" : "") + "><span>" + (esc(r.c[i]) || esc(n[i])) + '</span><span class="skjult-visuelt"> (' + esc(r.navn) + ": " + esc(n[i]) + ")</span></label></td>").join("") + "</tr>";
      }).join("") + "</tbody></table>";
    lagTilbakemelding();
  }
  function lagTilbakemelding() {
    if (!tema) return;
    const tb = G().tilbake[sprak()], n = nivaNavn(), k = kriterier().filter(r => vurdert[r.nokkel] != null);
    const egen = $("vg-tb-egen").value.trim();
    if (!k.length && !egen) { $("vg-tb-tekst").value = ""; return; }
    const sm = s => s ? s.charAt(0).toLowerCase() + s.slice(1) : s;
    const niv = r => vurdert[r.nokkel];
    const fa = k.filter(r => niv(r) >= 1).map(r => "• " + r.navn + ": " + (r.c[niv(r)] || n[niv(r)]));
    const jobb = k.filter(r => niv(r) <= 1).map(r => "• " + r.navn + " – " + tb.videre + " " + (sm(r.c[niv(r) + 1]) || n[niv(r) + 1]));
    const svakest = k.slice().sort((a, b) => niv(a) - niv(b))[0];
    let tekst = "";
    if (fa.length) tekst += "✅ " + tb.fa + ":\n" + fa.join("\n") + "\n\n";
    if (jobb.length) tekst += "🔧 " + tb.jobb + ":\n" + jobb.join("\n") + "\n\n";
    if (svakest && niv(svakest) < 2) tekst += "👣 " + tb.neste + ":\n" + tb.jobbMed + " «" + sm(svakest.navn) + "»" + (svakest.c[niv(svakest) + 1] ? ": " + sm(svakest.c[niv(svakest) + 1]) : ".") + "\n\n";
    if (k.length) tekst += "📊 " + tb.samlet + ": " + n[Math.round(k.reduce((s, r) => s + niv(r), 0) / k.length)] + "\n\n";
    if (egen) tekst += "💬 " + tb.egen + ":\n" + egen + "\n";
    $("vg-tb-tekst").value = tekst.trim();
  }

  // ---------- Planleggeren ----------
  function tilPlanleggeren() {
    if (!tema) { status("Velg tema først."); return; }
    const vurd = type().spesial === "flervalg" || type().spesial === "kortsvar" ? "quiz" : S.f === "skriftlig" ? "skriftlig" : "muntlig";
    const p = new URLSearchParams();
    p.set("tema", tema.id); p.set("vurd", vurd);
    p.set("vg", oppsett()); p.set("vgn", dokTittel().slice(0, 120));
    if (S.d) p.set("frist", S.d);
    const w = window.open("planlegger.html?" + p.toString(), "_blank");
    if (w) { try { w.opener = null; } catch (e) { /* ignorer */ } status("Planleggeren er åpnet i en ny fane, med vurderingen i siste økt."); }
    else status("Tillat sprettoppvinduer for å åpne Planleggeren.");
  }

  // ---------- Eksport ----------
  const UTSKRIFT_CSS = "table{border-collapse:collapse;width:100%;margin:.4rem 0 .8rem;font-size:10pt}th,td{border:1px solid #777;padding:5px 7px;vertical-align:top;text-align:left}thead th{background:#eee}.vg-meta th{width:16%;background:#f3f3f3}.vg-sjekk{list-style:none;padding-left:0}tr{break-inside:avoid}";
  function wordHtml(helDok) {
    const kopi = $("vg-dok").cloneNode(true);
    kopi.querySelectorAll("table").forEach(t => { t.setAttribute("border", "1"); t.setAttribute("cellpadding", "6"); t.style.borderCollapse = "collapse"; t.style.width = "100%"; });
    kopi.querySelectorAll("th,td").forEach(c => { c.style.border = "1px solid #777"; c.style.verticalAlign = "top"; c.style.textAlign = "left"; });
    const indre = kopi.innerHTML;
    if (!helDok) return indre;
    return '<!doctype html><html lang="' + (sprak() === "en" ? "en" : "nb") + '"><head><meta charset="utf-8"><title>' + esc(dokTittel()) + "</title><style>body{font-family:Calibri,Arial,sans-serif;font-size:11pt}" + UTSKRIFT_CSS + "</style></head><body>" + indre + "</body></html>";
  }
  function lastNed() {
    const blob = new Blob(["﻿" + wordHtml(true)], { type: "application/msword" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = dokTittel().replace(/[^\wæøåÆØÅ .-]+/g, "").trim().replace(/\s+/g, "-").slice(0, 80) + ".doc";
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 2000);
    status("Lastet ned. Åpne filen i Word og velg «Lagre som» .docx hvis du vil.");
  }

  // ---------- Utkast fra fil ----------
  const LOV = new Set(["H1", "H2", "H3", "P", "UL", "OL", "LI", "TABLE", "THEAD", "TBODY", "TR", "TH", "TD", "STRONG", "EM", "B", "I", "U", "BR", "SPAN", "DIV"]);
  function rens(html) {
    const doc = new DOMParser().parseFromString("<div>" + String(html || "") + "</div>", "text/html");
    const gaa = el => {
      [...el.children].forEach(c => {
        if (!LOV.has(c.tagName)) { c.replaceWith(document.createTextNode(c.textContent)); return; }
        [...c.attributes].forEach(a => { if (!/^(colspan|rowspan|class)$/.test(a.name)) c.removeAttribute(a.name); });
        if (c.hasAttribute("class")) c.setAttribute("class", c.getAttribute("class").split(/\s+/).filter(k => /^vg-[a-z]+$/.test(k)).join(" "));
        gaa(c);
      });
    };
    const rot = doc.body.firstChild; gaa(rot);
    return rot.innerHTML;
  }
  async function apneUtkast(data) {
    const s = data.S || {};
    ["t", "t2", "f", "o", "y", "s", "tid", "d", "x"].forEach(k => { if (typeof s[k] === "string") S[k] = s[k].slice(0, 80); });
    if (typeof s.n === "number" && s.n >= 0 && s.n <= 2) S.n = s.n;
    S.u = Array.isArray(s.u) ? s.u.map(Number).filter(n => n >= 0 && n < 30) : [];
    S.e = Array.isArray(s.e) ? s.e.map(x => String(x).slice(0, 60)).slice(0, 6) : [];
    if (!G().typer.some(t => t.id === S.y)) S.y = "fagtekst";
    if (!/^\d{4}-\d{2}-\d{2}$/.test(S.d)) S.d = "";
    S.x = S.x.replace(/[^kbisejla]/g, "");
    S.f = type().form;
    probValg = Array.isArray(data.prob) ? data.prob.map(Number) : null;
    flervalgFrø = +data.frø || 1;
    endret = false;
    await lastTemaer(); oppdaterSkjema(); tegn();
    if (data.html) { $("vg-dok").innerHTML = rens(data.html); endret = true; }
    status("Utkastet er åpnet.");
  }

  document.addEventListener("DOMContentLoaded", side);
})();
