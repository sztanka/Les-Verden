/* =========================================================
   Les verden – Forventningsplakat (forventningsplakat.html)
   Tydelige forventninger til ulike aktiviteter i timen:
   lydnivå (0–4), hva skal jeg gjøre, hvordan får jeg hjelp,
   bevegelse, deltakelse og hva jeg gjør når jeg er ferdig.
   - ti ferdige plakater som kan redigeres, eller en tom plakat
   - vis på tavla i fullskjerm, skriv ut én eller alle, eller del lenke
   forventningsplakat.html?akt=<id>         → ferdig plakat
   forventningsplakat.html?akt=<id>&vis=1   → rett til tavlevisning
   forventningsplakat.html?p=<kode>         → egen plakat (alt ligger i adressen)
   Ingenting lagres i nettleseren.
   ========================================================= */
(function () {
  const LV = window.LV;
  const $ = id => document.getElementById(id);
  const esc = s => LV.esc(String(s == null ? "" : s));

  const VOLUM = [
    ["0", "Stille", "Ingen snakker", "#1d5f86"],
    ["1", "Hvisking", "Bare den ved siden av hører", "#22694a"],
    ["2", "Lav stemme", "Bare gruppa di hører", "#835f07"],
    ["3", "Samtalestemme", "Hele klassen hører én om gangen", "#a34c17"],
    ["4", "Utestemme", "Bare ute!", "#9e1c1c"]
  ];
  const FELT = [
    ["gjore", "🎯", "Dette gjør jeg"],
    ["hjelp", "🙋", "Slik får jeg hjelp"],
    ["bevegelse", "🚶", "Bevegelse"],
    ["deltakelse", "🤝", "Slik deltar jeg"],
    ["ferdig", "✅", "Når jeg er ferdig"]
  ];
  const MALER = [
    { id: "oppstart", ikon: "🔔", tittel: "Oppstart av timen", volum: 1,
      gjore: ["Gå rett til plassen din.", "Ta fram det du trenger: bok, PC og skrivesaker.", "Les dagens plan på tavla.", "Start på oppstartsoppgaven."],
      hjelp: ["Les planen på tavla en gang til.", "Spør sidemannen lavt.", "Vent til læreren er klar."],
      bevegelse: ["Gå rolig til plassen din.", "Sekk og jakke på plass før timen starter."],
      deltakelse: ["Mobilen er av og ligger der den skal.", "Du er klar når læreren starter."],
      ferdig: ["Tenk over hva du kan om temaet fra før."] },
    { id: "individuelt", ikon: "✏️", tittel: "Individuelt arbeid", volum: 0,
      gjore: ["Jobb med oppgavene på egen hånd.", "Les oppgaven nøye før du begynner.", "Gjør ditt beste – også på de vanskelige."],
      hjelp: ["Les oppgaven på nytt.", "Se i teksten, ordlista eller notatene dine.", "Rekk opp hånda – og jobb videre med noe annet mens du venter."],
      bevegelse: ["Bli på plassen din.", "Spør hvis du må hente noe."],
      deltakelse: ["Øynene på din egen oppgave.", "La de andre jobbe i fred."],
      ferdig: ["Les gjennom svarene dine.", "Gjør en ekstraoppgave eller les videre."] },
    { id: "par", ikon: "👥", tittel: "Arbeid i par", volum: 1,
      gjore: ["Jobb sammen med læringspartneren din.", "Bytt på å snakke og lytte.", "Bli enige om et svar."],
      hjelp: ["Spør partneren din først.", "Let i teksten sammen.", "Rekk opp hånda hvis dere står fast."],
      bevegelse: ["Sitt sammen med partneren din.", "Bli på plassene deres."],
      deltakelse: ["Begge snakker – begge lytter.", "Si fra på en vennlig måte hvis dere er uenige."],
      ferdig: ["Sjekk at begge kan forklare svaret.", "Gå videre til neste oppgave."] },
    { id: "gruppe", ikon: "🧩", tittel: "Gruppearbeid", volum: 2,
      gjore: ["Fordel rollene: ordstyrer, sekretær og tidtaker.", "Jobb mot det felles målet.", "Alle bidrar."],
      hjelp: ["Spør gruppa først.", "Les oppgavebeskrivelsen sammen.", "Én fra gruppa rekker opp hånda."],
      bevegelse: ["Bli ved gruppebordet.", "Én fra gruppa kan hente utstyr."],
      deltakelse: ["Alle får ordet.", "Lytt, og bygg videre på det de andre sier.", "Kritiser saken, ikke personen."],
      ferdig: ["Sjekk at alle i gruppa kan forklare det dere har laget.", "Forbered dere på å presentere."] },
    { id: "samtale", ikon: "💬", tittel: "Klassesamtale", volum: 3,
      gjore: ["Lytt til den som snakker.", "Tenk over hva du mener – og hvorfor."],
      hjelp: ["Rekk opp hånda hvis du lurer på noe.", "Be om å få høre noe en gang til."],
      bevegelse: ["Bli på plassen din."],
      deltakelse: ["Én snakker om gangen.", "Rekk opp hånda for å få ordet.", "Vis respekt for andres meninger – det er lov å være uenig."],
      ferdig: ["Skriv ned én ting du tar med deg fra samtalen."] },
    { id: "lesing", ikon: "📖", tittel: "Stillelesing", volum: 0,
      gjore: ["Les i boka eller teksten din hele tiden.", "Bruk lesestrategiene: se på overskrifter, still spørsmål og oppsummer."],
      hjelp: ["Slå opp vanskelige ord – eller trykk på dem i teksten på Les verden.", "Les avsnittet en gang til.", "Skriv ned spørsmål du vil ta opp etterpå."],
      bevegelse: ["Finn en god leseplass før lesingen starter, og bli der."],
      deltakelse: ["Alle leser.", "Ikke forstyrr de andre."],
      ferdig: ["Skriv noen setninger i lesedagboka.", "Begynn på en ny tekst."] },
    { id: "presentasjon", ikon: "🎤", tittel: "Når noen presenterer", volum: 0,
      gjore: ["Lytt aktivt til den som presenterer.", "Noter én ting du lærte og ett spørsmål."],
      hjelp: ["Spør når presentasjonen er ferdig."],
      bevegelse: ["Bli sittende.", "Ikke gå inn eller ut under en presentasjon."],
      deltakelse: ["Se på den som snakker.", "Gi applaus.", "Gi en vennlig og konkret tilbakemelding."],
      ferdig: ["Still et spørsmål, eller si: «Én ting som var bra …, ett tips …»"] },
    { id: "prove", ikon: "📝", tittel: "Prøve", volum: 0,
      gjore: ["Les instruksjonene og alle oppgavene først.", "Begynn med oppgavene du kan best.", "Svar så fullstendig du kan."],
      hjelp: ["Rekk opp hånda hvis noe i oppgaveteksten er uklart.", "Læreren kan ikke hjelpe med svarene."],
      bevegelse: ["Bli på plassen din til prøven er levert."],
      deltakelse: ["Bare dine egne svar.", "Bare de hjelpemidlene som er lov.", "Mobilen er av og ligger der den skal."],
      ferdig: ["Les gjennom alle svarene.", "Lever slik læreren har sagt.", "Les stille til alle er ferdige."] },
    { id: "pc", ikon: "💻", tittel: "Arbeid på PC", volum: 1,
      gjore: ["Åpne bare det du trenger til oppgaven.", "Lagre arbeidet ofte."],
      hjelp: ["Sjekk at du er på riktig side.", "Spør sidemannen.", "Rekk opp hånda."],
      bevegelse: ["Bli på plassen din.", "Skjermen halvveis ned når læreren snakker."],
      deltakelse: ["Bruk nettet til skolearbeid.", "Ikke del bilder eller opplysninger om andre uten lov.", "Tenk kildekritisk."],
      ferdig: ["Lagre og lever.", "Lukk faner du ikke trenger.", "Les videre eller gjør en ekstraoppgave."] },
    { id: "avslutning", ikon: "🧹", tittel: "Avslutning og rydding", volum: 1,
      gjore: ["Skriv exit-lappen.", "Rydd pulten din og plukk opp rundt deg.", "Sett på plass utstyr og PC."],
      hjelp: ["Spør hvis du er usikker på leksa."],
      bevegelse: ["Bli sittende til læreren sier at timen er slutt.", "Skyv stolen inn."],
      deltakelse: ["Hjelp til med å rydde felles ting."],
      ferdig: ["Gå rolig ut når læreren gir beskjed."] }
  ];
  const TOM = { id: "egen", ikon: "⭐", tittel: "", volum: 1, gjore: [], hjelp: [], bevegelse: [], deltakelse: [], ferdig: [] };

  let p = null; // gjeldende plakat: { akt, ikon, tittel, volum, med:{felt:true}, gjore:[…], … }

  const fraMal = m => ({ akt: m.id, ikon: m.ikon, tittel: m.tittel, volum: m.volum, med: Object.fromEntries(FELT.map(f => [f[0], true])), ...Object.fromEntries(FELT.map(f => [f[0], (m[f[0]] || []).slice()])) });

  function side() {
    document.title = "Forventningsplakat – " + (LV.config ? LV.config.navn : "Les verden");
    if (!$("fp-stil")) { const st = document.createElement("style"); st.id = "fp-stil"; st.textContent = PLAKAT_CSS; document.head.appendChild(st); }
    $("innhold").innerHTML = '<nav class="brodsmuler" aria-label="Brødsmuler"><a href="index.html">Forside</a> › <a href="laerer.html">For lærere</a> › Forventningsplakat</nav>' +
      '<header class="sidehode"><p class="overlinje">For lærere · i klasserommet</p><h1>🪧 Forventningsplakat</h1><p class="ingress">Gjør forventningene tydelige før en aktivitet starter: lydnivå, hva elevene skal gjøre, hvordan de får hjelp, om de kan bevege seg, hvordan de deltar og hva de gjør når de er ferdige. Velg en ferdig plakat, skriv om det du vil, og vis den på tavla eller skriv den ut.</p></header>' +
      '<div class="fp-oppsett"><div class="fp-skjema">' +
      '<label class="cs-felt" for="fp-mal">Aktivitet<select id="fp-mal">' + MALER.map(m => '<option value="' + m.id + '">' + m.ikon + " " + esc(m.tittel) + "</option>").join("") + '<option value="egen">⭐ Egen plakat (tom)</option></select></label>' +
      '<div class="vv-oppsett"><label class="cs-felt" for="fp-tittel">Overskrift<input type="text" id="fp-tittel" maxlength="60"></label><label class="cs-felt fp-ikonfelt" for="fp-ikon">Ikon<input type="text" id="fp-ikon" maxlength="4"></label></div>' +
      '<fieldset class="fp-volum"><legend>Lydnivå</legend>' + VOLUM.map(([n, navn, fork]) => '<label class="fp-vvalg"><input type="radio" name="fp-volum" value="' + n + '"><span><b>' + n + "</b> " + navn + "<small>" + fork + "</small></span></label>").join("") + "</fieldset>" +
      FELT.map(([k, ikon, navn]) => '<div class="fp-felt"><label class="cs-avkryss"><input type="checkbox" id="fp-med-' + k + '" checked> ' + ikon + " " + navn + '</label><label class="cs-felt" for="fp-' + k + '"><span class="skjult-visuelt">' + navn + ' – ett punkt per linje</span><textarea id="fp-' + k + '" rows="3"></textarea></label></div>').join("") +
      '<p class="rv-merk">Ett punkt per linje. Skriv positivt: hva elevene <em>skal</em> gjøre.</p></div>' +
      '<div class="fp-hoyre"><div class="fp-ramme" id="fp-forhand" aria-label="Forhåndsvisning av plakaten"></div>' +
      '<p class="mu-knapper"><button type="button" class="knapp hoved" id="fp-tavle">📺 Vis på tavla</button><button type="button" class="knapp" id="fp-skriv">🖨️ Skriv ut</button><button type="button" class="knapp" id="fp-lenke">🔗 Kopier lenke</button><button type="button" class="knapp" id="fp-tilbake">↺ Tilbakestill</button></p>' +
      '<p class="mu-knapper"><button type="button" class="knapp liten" id="fp-alle">🖨️ Skriv ut alle de ti ferdige plakatene</button></p><p class="rv-merk" id="fp-status" role="status"></p></div></div>' +
      '<div class="fp-tavle" id="fp-tavlevisning" hidden><div class="fp-tavleinnhold" id="fp-tavleinnhold"></div><button type="button" class="knapp liten fp-lukk" id="fp-lukk">✕ Lukk (Esc)</button></div>';

    $("fp-mal").addEventListener("change", () => { velgMal($("fp-mal").value); });
    $("fp-tittel").addEventListener("input", () => { p.tittel = $("fp-tittel").value; tegn(); });
    $("fp-ikon").addEventListener("input", () => { p.ikon = $("fp-ikon").value; tegn(); });
    document.querySelectorAll('input[name="fp-volum"]').forEach(r => r.addEventListener("change", () => { p.volum = +r.value; tegn(); }));
    FELT.forEach(([k]) => {
      $("fp-" + k).addEventListener("input", () => { p[k] = $("fp-" + k).value.split("\n").map(s => s.trim()).filter(Boolean); tegn(); });
      $("fp-med-" + k).addEventListener("change", () => { p.med[k] = $("fp-med-" + k).checked; $("fp-" + k).disabled = !p.med[k]; tegn(); });
    });
    $("fp-tavle").addEventListener("click", visTavle);
    $("fp-lukk").addEventListener("click", lukkTavle);
    document.addEventListener("keydown", e => { if (e.key === "Escape" && !$("fp-tavlevisning").hidden) lukkTavle(); });
    document.addEventListener("fullscreenchange", () => { if (!document.fullscreenElement && !$("fp-tavlevisning").hidden) lukkTavle(); });
    $("fp-skriv").addEventListener("click", () => { if (!LV.ark.skrivUt("Forventningsplakat – " + (p.tittel || "plakat"), plakatHtml(p), PLAKAT_CSS + UTSKRIFT_CSS)) status("Tillat sprettoppvinduer for å skrive ut."); });
    $("fp-alle").addEventListener("click", () => { if (!LV.ark.skrivUt("Forventningsplakater", MALER.map(m => plakatHtml(fraMal(m))).join(""), PLAKAT_CSS + UTSKRIFT_CSS)) status("Tillat sprettoppvinduer for å skrive ut."); });
    $("fp-lenke").addEventListener("click", e => LV.ark.kopier(e.currentTarget, lenke()));
    $("fp-tilbake").addEventListener("click", () => velgMal(p.akt));

    // Start: egen plakat fra adressen, ferdig plakat eller oppstart
    const kode = LV.param("p"), akt = LV.param("akt");
    const lest = kode ? lesKode(kode) : null;
    if (lest) { p = lest; $("fp-mal").value = MALER.some(m => m.id === p.akt) ? p.akt : "egen"; fyllSkjema(); tegn(); }
    else velgMal(MALER.some(m => m.id === akt) ? akt : "oppstart");
    if (LV.param("vis") === "1") visTavle();
  }

  const status = t => { $("fp-status").textContent = t; };
  function velgMal(id) {
    const m = MALER.find(x => x.id === id) || TOM;
    p = fraMal(m); $("fp-mal").value = m.id;
    fyllSkjema(); tegn();
  }
  function fyllSkjema() {
    $("fp-tittel").value = p.tittel; $("fp-ikon").value = p.ikon;
    document.querySelectorAll('input[name="fp-volum"]').forEach(r => { r.checked = +r.value === p.volum; });
    FELT.forEach(([k]) => { $("fp-" + k).value = (p[k] || []).join("\n"); $("fp-med-" + k).checked = p.med[k] !== false; $("fp-" + k).disabled = p.med[k] === false; });
  }

  function plakatHtml(x) {
    const v = VOLUM[x.volum] || VOLUM[0];
    const felt = FELT.filter(([k]) => x.med[k] !== false && (x[k] || []).length);
    return '<article class="fp-plakat" style="--fp-farge:' + v[3] + '">' +
      '<header class="fp-p-hode"><span class="fp-p-ikon" aria-hidden="true">' + esc(x.ikon) + "</span><h2>" + esc(x.tittel || "Forventninger") + "</h2></header>" +
      '<div class="fp-p-volum" role="img" aria-label="Lydnivå ' + v[0] + ": " + esc(v[1]) + '">' + VOLUM.map(([n, navn], i) => '<span class="fp-p-trinn' + (i === x.volum ? " fp-p-valgt" : "") + '" style="--fp-t:' + VOLUM[i][3] + '"><b>' + n + "</b>" + navn + "</span>").join("") + "</div>" +
      '<p class="fp-p-volumtekst">🔊 <b>' + esc(v[1]) + ":</b> " + esc(v[2]) + "</p>" +
      '<div class="fp-p-felt">' + felt.map(([k, ikon, navn]) => '<section class="fp-p-boks"><h3><span aria-hidden="true">' + ikon + "</span> " + navn + "</h3><ul>" + x[k].map(l => "<li>" + esc(l) + "</li>").join("") + "</ul></section>").join("") + "</div></article>";
  }
  function tegn() { $("fp-forhand").innerHTML = plakatHtml(p); }

  // ---------- Tavlevisning ----------
  function visTavle() {
    $("fp-tavleinnhold").innerHTML = plakatHtml(p);
    const t = $("fp-tavlevisning"); t.hidden = false; document.body.classList.add("fp-tavle-aapen");
    if (t.requestFullscreen) t.requestFullscreen().catch(() => {});
    $("fp-lukk").focus();
  }
  function lukkTavle() {
    $("fp-tavlevisning").hidden = true; document.body.classList.remove("fp-tavle-aapen");
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
    $("fp-tavle").focus();
  }

  // ---------- Lenke ----------
  const b64 = s => btoa(String.fromCharCode(...new TextEncoder().encode(s))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  const fraB64 = s => new TextDecoder().decode(Uint8Array.from(atob(s.replace(/-/g, "+").replace(/_/g, "/")), c => c.charCodeAt(0)));
  function uendret() {
    const m = MALER.find(x => x.id === p.akt); if (!m) return false;
    const o = fraMal(m);
    return JSON.stringify(o) === JSON.stringify(p);
  }
  function lenke() {
    if (uendret()) return LV.ark.lenke("forventningsplakat.html?akt=" + p.akt);
    const kort = { a: p.akt, i: p.ikon, t: p.tittel, v: p.volum, m: FELT.filter(([k]) => p.med[k] === false).map(f => f[0]) };
    FELT.forEach(([k]) => { kort[k] = p[k]; });
    return LV.ark.lenke("forventningsplakat.html?p=" + b64(JSON.stringify(kort)));
  }
  function lesKode(kode) {
    try {
      if (kode.length > 6000) return null;
      const k = JSON.parse(fraB64(kode));
      const s = (v, n) => String(v == null ? "" : v).slice(0, n);
      const ut = { akt: s(k.a, 20), ikon: s(k.i, 4), tittel: s(k.t, 60), volum: Math.min(4, Math.max(0, parseInt(k.v, 10) || 0)), med: {} };
      FELT.forEach(([f]) => { ut[f] = (Array.isArray(k[f]) ? k[f] : []).slice(0, 10).map(l => s(l, 200)); ut.med[f] = !(Array.isArray(k.m) && k.m.includes(f)); });
      return ut;
    } catch (e) { return null; }
  }

  // Plakaten er et «papirark» med lyse farger også i mørk modus
  const PLAKAT_CSS = ".fp-plakat{background:#fff;color:#111;border:6px solid var(--fp-farge);border-radius:18px;padding:1.2rem 1.4rem;font-family:system-ui,-apple-system,'Segoe UI',sans-serif;box-sizing:border-box}" +
    ".fp-p-hode{display:flex;align-items:center;gap:.8rem;margin-bottom:.8rem}.fp-p-ikon{font-size:2.6em;line-height:1}.fp-p-hode h2{font-size:2.1em;margin:0;line-height:1.1;color:#111}" +
    ".fp-p-volum{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:.3rem;margin:.4rem 0}.fp-p-trinn{min-width:0;overflow-wrap:anywhere;hyphens:auto;border:2px solid #ccc;border-radius:10px;text-align:center;padding:.3rem .2rem;font-size:.78em;color:#555;line-height:1.2}" +
    ".fp-p-trinn b{display:block;font-size:1.6em}.fp-p-valgt{background:var(--fp-t);border-color:var(--fp-t);color:#fff;transform:scale(1.06);font-weight:700}" +
    ".fp-p-volumtekst{font-size:1.15em;margin:.6rem 0 .9rem;color:#111}.fp-p-felt{display:grid;grid-template-columns:repeat(auto-fit,minmax(14em,1fr));gap:.7rem}" +
    ".fp-p-boks{border:2px solid #e2e2e2;border-radius:12px;padding:.5rem .9rem;background:#fafafa;break-inside:avoid}.fp-p-boks h3{margin:.2rem 0 .3rem;font-size:1.2em;color:#111}" +
    ".fp-p-boks ul{margin:0;padding-left:1.2em}.fp-p-boks li{margin:.2em 0;font-size:1.05em}";
  const UTSKRIFT_CSS = "body{margin:0}.fp-plakat{page-break-after:always;break-after:page;min-height:26cm;font-size:12.5pt;-webkit-print-color-adjust:exact;print-color-adjust:exact}.fp-plakat:last-child{page-break-after:auto;break-after:auto}";

  document.addEventListener("DOMContentLoaded", side);
})();
