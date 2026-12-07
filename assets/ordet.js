/* =========================================================
   Les verden – Ordet rundt (ordet.html)
   Hvem har sagt noe i timen? Trykk på et navn for å telle en
   håndsopprekning, markere at eleven er ute av rommet nå, eller
   fraværende i dag. «Trekk en elev» med ny stemme (ikke hørt i dag),
   tilfeldig eller fokuselever. Tavlevisning med bare trekningen.
   Oversikt over tid: hvor stor del av klassen du hører på en vanlig
   dag, hvem som har vært stille i tre eller flere skoledager, og en
   dag-for-dag-tabell.
   Personvern: Ingenting lagres i nettleseren. Historikken lagres i en
   fil som læreren åpner og lagrer selv. «Ute nå» registrerer ikke sted
   eller tid og lagres ikke. Tavlevisningen viser aldri hvor mange
   ganger hver elev har sagt noe.
   ========================================================= */
(function () {
  const LV = window.LV;
  const $ = id => document.getElementById(id);
  const esc = s => LV.esc(String(s == null ? "" : s));
  const norm = s => String(s || "").trim().toLocaleLowerCase("nb");
  const tilf = n => { const a = new Uint32Array(1); crypto.getRandomValues(a); return a[0] % n; };
  const nyId = () => "e" + Date.now().toString(36) + tilf(1e6).toString(36);
  const FARGER = ["#f6b98a", "#8fd8cf", "#9fdcab", "#9cc8f0", "#c5b5f0", "#f4a7c0", "#f2d36b", "#c9e48a"];
  const farge = id => { let h = 0; for (const c of String(id)) h = (h * 31 + c.charCodeAt(0)) >>> 0; return FARGER[h % FARGER.length]; };
  const dagNokkel = d => d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  const iDag = () => dagNokkel(new Date());
  const MND = ["jan.", "feb.", "mars", "apr.", "mai", "juni", "juli", "aug.", "sep.", "okt.", "nov.", "des."];
  const kortDato = k => { const [, m, d] = k.split("-"); return (+d) + ". " + MND[+m - 1]; };
  const langDato = () => new Date().toLocaleDateString("nb-NO", { weekday: "long", day: "numeric", month: "long" });

  // ---------- Data ----------
  // fil = { klasser: [{ id, navn, eksempel, elever: [{ id, fornavn, etternavn, fokus }], dager: { "ÅÅÅÅ-MM-DD": { tell: { id: n }, fravaer: [id] } } }], aktiv }
  let data = { klasser: [], aktiv: 0 }, endret = false, filNavn = "";
  const ui = { vis: "idag", modus: "tell", bareIkke: false, periode: "maaned", ute: [], taIgjen: [], angre: [], trekk: null, tavle: false, banner: true, rediger: null, slettKlasse: false };
  const K = () => data.klasser[data.aktiv];
  const elev = id => K().elever.find(e => e.id === id);
  function dag(k, lag) { const d = K().dager; if (!d[k] && lag) d[k] = { tell: {}, fravaer: [] }; return d[k] || { tell: {}, fravaer: [] }; }
  const tellIDag = id => dag(iDag()).tell[id] || 0;
  const fravaerIDag = id => dag(iDag()).fravaer.includes(id);
  const erUte = id => ui.ute.includes(id);

  // Visningsnavn: «Ada» – eller «Ada K.» når flere har samme fornavn eller etternavn er oppgitt.
  function visningsnavn(e) {
    const like = K().elever.filter(x => norm(x.fornavn) === norm(e.fornavn)).length > 1;
    return e.etternavn ? e.fornavn + " " + (like ? e.etternavn : e.etternavn.charAt(0) + ".") : e.fornavn;
  }
  const fulltNavn = e => (e.fornavn + " " + (e.etternavn || "")).trim();
  const sortert = () => K().elever.slice().sort((a, b) => a.fornavn.localeCompare(b.fornavn, "nb") || (a.etternavn || "").localeCompare(b.etternavn || "", "nb"));

  // Leser en klasseliste: én elev per linje. Tåler «Etternavn, Fornavn», ID-numre, semikolon og tabulator.
  function lesListe(tekst) {
    const ut = [];
    String(tekst || "").split(/\r?\n/).forEach(l => {
      l = l.replace(/[<>"]/g, "").replace(/\b\d{3,}\b/g, "").trim(); if (!l) return;
      if (/^(navn|name|elev|elevnavn|fornavn|etternavn)([;,\t].*)?$/i.test(l)) return;
      let fornavn, etternavn = "";
      const celler = l.split(/\t|;/).map(x => x.trim()).filter(Boolean);
      if (celler.length >= 2 && !celler[0].includes(",")) { [fornavn, etternavn] = celler; }
      else if (l.includes(",")) { const [a, b] = l.split(",").map(x => x.trim()); etternavn = a; fornavn = b || a; if (!b) etternavn = ""; }
      else { const d = l.split(/\s+/); fornavn = d.slice(0, d.length > 2 ? -1 : 1).join(" "); etternavn = d.length > 1 ? d[d.length - 1] : ""; if (d.length === 2) { fornavn = d[0]; etternavn = d[1]; } }
      fornavn = (fornavn || "").slice(0, 30); etternavn = (etternavn || "").slice(0, 30);
      if (fornavn) ut.push({ fornavn: fornavn, etternavn: etternavn });
    });
    return ut;
  }
  function nyKlasse(navn, liste) { return { id: nyId(), navn: navn, eksempel: false, elever: (liste || []).map(x => ({ id: nyId(), fornavn: x.fornavn, etternavn: x.etternavn, fokus: false })), dager: {} }; }

  // Eksempelklasse med oppdiktede navn og fire uker oppdiktet historikk, så «Oversikt» har noe å vise.
  function eksempel() {
    const navn = ["Ada Berg", "Bo Lien", "Cyrus Haugen", "Dina Moe", "Emil Strand", "Frida Dahl", "Gustav Lund", "Hedda Ruud", "Ivar Holm", "Jenny Aas", "Kasper Bakke", "Lea Nilsen", "Magnus Vik", "Nora Hagen", "Oskar Lie", "Pia Fjeld", "Rune Sand", "Siri Næss", "Tor Brekke", "Una Foss", "Vilde Eide", "William Hauge", "Yasmin Ali", "Åse Lunde"];
    const k = nyKlasse("Eksempelklasse", navn.map(n => { const [f, e] = n.split(" "); return { fornavn: f, etternavn: e }; }));
    k.eksempel = true;
    let fro = 7; const r = () => { fro = (fro * 16807) % 2147483647; return fro / 2147483647; };
    const vilje = k.elever.map((e, i) => [1.6, 1, .9, 1.2, .9, 1.1, 1, 1, 1.3, .9, .9, 1.4, 1, 1, 1.1, 1, .9, .9, 1.1, 1, .9, .9, .9, .9][i]);
    const d = new Date(); let teller = 0;
    for (let i = 30; i >= 1 && teller < 20; i--) {
      const x = new Date(d); x.setDate(d.getDate() - i); if (x.getDay() === 0 || x.getDay() === 6) continue;
      teller++; const dg = { tell: {}, fravaer: [] };
      k.elever.forEach((e, j) => {
        if (r() < .05) { dg.fravaer.push(e.id); return; }
        const sen = i < 8 && [6, 12, 15].includes(j) ? .1 : 1;
        const n = Math.floor(r() * 2.6 * vilje[j] * sen); if (n) dg.tell[e.id] = Math.min(4, n);
      });
      k.dager[dagNokkel(x)] = dg;
    }
    k.elever[15].fokus = true;
    return k;
  }

  // ---------- Fil ----------
  function lagreFil() {
    const kl = data.klasser.filter(k => !k.eksempel || data.klasser.length === 1), innhold = { type: "les-verden-ordet", versjon: 1, lagret: iDag(), aktiv: Math.max(0, kl.indexOf(K())), klasser: kl };
    const a = document.createElement("a"), navn = innhold.klasser.length === 1 ? innhold.klasser[0].navn : "klasser";
    a.href = URL.createObjectURL(new Blob([JSON.stringify(innhold)], { type: "application/json" }));
    a.download = filNavn || ("ordet-rundt-" + (navn.normalize("NFD").replace(/[^\w-]+/g, "-").replace(/^-+|-+$/g, "").toLowerCase() || "klasse") + ".json");
    document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 2000);
    endret = false; tegnTopp(); melding("Filen er lagret i nedlastingsmappen. Åpne den her neste time.");
  }
  function gyldig(k) {
    if (!k || !Array.isArray(k.elever)) return null;
    const c = nyKlasse(String(k.navn || "Klasse").slice(0, 40), []);
    c.elever = k.elever.filter(e => e && e.id && e.fornavn).map(e => ({ id: String(e.id), fornavn: String(e.fornavn).replace(/[<>]/g, "").slice(0, 30), etternavn: String(e.etternavn || "").replace(/[<>]/g, "").slice(0, 30), fokus: !!e.fokus }));
    const ider = new Set(c.elever.map(e => e.id));
    Object.entries(k.dager || {}).forEach(([d, v]) => {
      if (!/^\d{4}-\d{2}-\d{2}$/.test(d) || !v) return;
      const t = {}; Object.entries(v.tell || {}).forEach(([id, n]) => { if (ider.has(id) && +n > 0) t[id] = Math.min(99, Math.floor(+n)); });
      c.dager[d] = { tell: t, fravaer: (v.fravaer || []).filter(id => ider.has(id)) };
    });
    return c;
  }
  function apneFil(f) {
    f.text().then(t => {
      const d = JSON.parse(t);
      if (d && d.type === "les-verden-ordet" && Array.isArray(d.klasser)) {
        const kl = d.klasser.map(gyldig).filter(Boolean); if (!kl.length) throw new Error("tom");
        data = { klasser: kl, aktiv: Math.min(Math.max(0, +d.aktiv || 0), kl.length - 1) };
        filNavn = f.name; endret = false; ui.ute = []; ui.taIgjen = []; ui.angre = []; ui.banner = false;
        melding("Åpnet " + kl.length + (kl.length === 1 ? " klasse" : " klasser") + " fra «" + f.name + "».");
      } else if (d && d.type === "les-verden-klassekart") {
        // Klasselister fra klassekartet
        const kl = d.versjon === 2 && Array.isArray(d.klasser) ? d.klasser.map(k => ({ navn: k.navn, liste: (k.elever || []).map(e => e.navn) })) : [{ navn: "Klasse fra klassekartet", liste: d.elever || [] }];
        const nye = kl.filter(k => k.liste.length).map(k => nyKlasse(String(k.navn || "Klasse").slice(0, 40), lesListe(k.liste.join("\n"))));
        if (!nye.length) throw new Error("tom");
        data.klasser = data.klasser.filter(k => !k.eksempel).concat(nye); data.aktiv = data.klasser.length - nye.length; endret = true; ui.banner = false;
        melding("Hentet " + nye.length + (nye.length === 1 ? " klasse" : " klasser") + " fra klassekartet. Husk å lagre som Ordet rundt-fil.");
      } else throw new Error("type");
      tegnAlt();
    }).catch(() => melding("Kunne ikke åpne filen. Velg en fil som er lagret fra Ordet rundt eller Klassekart."));
  }

  // ---------- Side ----------
  function side() {
    document.title = "Ordet rundt – " + (LV.config ? LV.config.navn : "Les verden");
    $("innhold").innerHTML = '<nav class="brodsmuler" aria-label="Brødsmuler"><a href="index.html">Forside</a> › <a href="laerer.html">For lærere</a> › Ordet rundt</nav>' +
      '<header class="sidehode or-hode"><p class="overlinje">For lærere · i klasserommet</p><h1>🙋 Ordet rundt</h1><p class="ingress">Hvem har sagt noe i dag – og hvem har du ikke hørt på en stund? Trykk på et navn når en elev sier noe, trekk en ny stemme, og se hvem som har vært stille. Ingenting lagres i nettleseren – historikken lagres som fil.</p></header>' +
      '<div class="or-app" id="or-app"><div class="or-topp" id="or-topp"></div><div id="or-banner"></div><p class="kk-melding" id="or-melding" role="status"></p><div id="or-innhold"></div></div>' +
      '<dialog class="or-dialog" id="or-trekk" aria-labelledby="or-trekk-tittel"></dialog>' +
      '<div class="or-tavle" id="or-tavle" hidden></div>' +
      '<div class="or-toast" id="or-toast" role="status" aria-live="polite"></div>' +
      '<input type="file" id="or-fil" accept=".json,application/json" class="skjult-visuelt" tabindex="-1" aria-hidden="true"><input type="file" id="or-csv" accept=".csv,.txt,text/csv,text/plain" class="skjult-visuelt" tabindex="-1" aria-hidden="true">';
    data = { klasser: [eksempel()], aktiv: 0 };
    kobleHendelser(); tegnAlt();
  }
  function tegnAlt() { tegnTopp(); tegnBanner(); ({ idag: tegnIdag, oversikt: tegnOversikt, klasse: tegnKlasse })[ui.vis](); if (ui.tavle) tegnTavle(); }
  function tegnTopp() {
    const faner = [["idag", "I dag"], ["oversikt", "Oversikt"], ["klasse", "Klassen"]];
    $("or-topp").innerHTML = '<label for="or-klasse" class="skjult-visuelt">Klasse</label><select id="or-klasse" class="or-klassevalg">' + data.klasser.map((k, i) => '<option value="' + i + '"' + (i === data.aktiv ? " selected" : "") + ">" + esc(k.navn) + "</option>").join("") + '<option value="ny">➕ Ny klasse …</option></select>' +
      '<nav class="or-faner" aria-label="Visning">' + faner.map(([v, t]) => '<button type="button" data-vis="' + v + '" aria-current="' + (ui.vis === v ? "page" : "false") + '">' + t + "</button>").join("") + "</nav>" +
      '<span class="kk-fyll"></span><button type="button" class="knapp" data-a="tavle">🖥️ Tavle</button><button type="button" class="knapp hoved" data-a="trekk">🙋 Trekk en elev</button>' +
      '<span class="or-fil"><button type="button" class="knapp liten" data-a="apne">📂 Åpne fil</button><button type="button" class="knapp liten' + (endret ? " or-ulagret" : "") + '" data-a="lagre">💾 Lagre fil' + (endret ? " •" : "") + "</button></span>";
  }
  function tegnBanner() {
    const k = K();
    $("or-banner").innerHTML = k.eksempel && ui.banner ? '<div class="kk-banner"><p><strong>Dette er en eksempelklasse med oppdiktede navn og fire uker oppdiktet historikk.</strong> Trykk på navn, trekk en elev eller se på «Oversikt». Ingenting lagres i nettleseren – med din egen klasse lagrer du historikken som fil og åpner den igjen neste time.</p><p class="mu-knapper"><button type="button" class="knapp hoved" data-a="egen">✨ Start min egen klasse</button><button type="button" class="knapp" data-a="apne">📂 Åpne en fil</button><button type="button" class="knapp liten" data-a="lukkbanner" aria-label="Skjul meldingen">✕</button></p></div>' :
      (!k.eksempel && endret ? '<p class="or-husk">💾 Husk å <button type="button" class="or-lenkeknapp" data-a="lagre">lagre filen</button> før du lukker siden – ellers forsvinner dagens registreringer.</p>' : "");
  }
  function melding(t) { const m = $("or-melding"); if (!m) return; m.textContent = t; clearTimeout(melding.t); melding.t = setTimeout(() => { m.textContent = ""; }, 6000); }
  function toast(t, kanAngre) {
    const el = $("or-toast"); el.innerHTML = "<span>" + t + "</span>" + (kanAngre ? '<button type="button" data-a="angre">Angre</button>' : "");
    el.classList.add("vis"); clearTimeout(toast.t); toast.t = setTimeout(() => el.classList.remove("vis"), 5000);
  }

  // ---------- I dag ----------
  const MODUS = { tell: ["🙋", "Telle"], ute: ["🚪", "Ute nå"], fravaer: ["🏠", "Fraværende"] };
  function tegnIdag() {
    const k = K(), el = sortert(), n = el.length, hort = el.filter(e => tellIDag(e.id) > 0).length, til = el.filter(e => !fravaerIDag(e.id)).length;
    const ikke = el.filter(e => !tellIDag(e.id) && !fravaerIDag(e.id));
    const vis = ui.bareIkke ? ikke : el;
    let h = '<div class="or-idag"><div class="or-hoved"><div class="or-statuslinje"><p class="or-tall"><strong>' + hort + " av " + til + '</strong> har sagt noe i dag</p><div class="or-stripe" aria-hidden="true">' + el.filter(e => !fravaerIDag(e.id)).map(e => '<i class="' + (tellIDag(e.id) ? "pa" : "") + '"></i>').join("") + "</div>" +
      '<label class="or-filter"><input type="checkbox" id="or-bareikke"' + (ui.bareIkke ? " checked" : "") + "> Bare de som ikke har sagt noe ennå (" + ikke.length + ")</label><span class=\"or-dato\">" + esc(langDato()) + "</span></div>";
    if (!n) h += '<p class="kk-tom">Ingen elever i klassen ennå. Gå til «Klassen» og lim inn klasselista.</p>';
    h += '<ul class="or-kort" role="list">' + vis.map(e => {
      const t = tellIDag(e.id), fr = fravaerIDag(e.id), ute = erUte(e.id), nv = visningsnavn(e);
      const st = fr ? "Fraværende" : ute ? "Ute nå" : t ? "" : "Ikke ennå";
      const etikett = nv + ", " + (fr ? "fraværende i dag" : ute ? "ute av rommet nå" : t ? (t === 1 ? "har sagt noe én gang i dag" : "har sagt noe " + t + " ganger i dag") : "har ikke sagt noe i dag") + (e.fokus ? ", fokuselev" : "");
      return '<li><button type="button" class="or-elev' + (t ? " or-hort" : "") + (fr ? " or-fravaer" : "") + (ute ? " or-ute" : "") + '" data-e="' + e.id + '" aria-label="' + esc(etikett) + '" style="--of:' + farge(e.id) + '"><span class="or-initial" aria-hidden="true">' + esc(e.fornavn.charAt(0)) + '</span><span class="or-navn">' + esc(nv) + (e.fokus ? ' <span class="or-fokus" aria-hidden="true" title="Fokuselev">★</span>' : "") + "</span>" + (st ? '<span class="or-st" aria-hidden="true">' + st + "</span>" : "") + (t ? '<b class="or-antall" aria-hidden="true">' + t + "</b>" : "") + "</button></li>";
    }).join("") + "</ul>" + (ui.bareIkke && !ikke.length && n ? '<p class="or-alle">🎉 Alle som er til stede, har sagt noe i dag!</p>' : "") + "</div>";
    // Sidepanel: ute nå og ta igjen
    h += '<aside class="or-side" aria-label="Ute og ta igjen"><section class="or-boks"><h2>Ute av rommet <span class="or-teller">' + ui.ute.length + "</span></h2>" + (ui.ute.length ? '<ul class="or-liste">' + ui.ute.filter(elev).map(id => '<li><span>' + esc(visningsnavn(elev(id))) + '</span><button type="button" class="knapp liten" data-tilbake="' + id + '">Tilbake</button></li>').join("") + "</ul>" : '<p class="or-dempet">Ingen er ute nå.</p>') + '<p class="or-dempet or-liten">Verken sted eller tid registreres, og ingenting lagres.</p></section>' +
      '<section class="or-boks"><h2>Ta igjen</h2><p class="or-dempet or-liten">Elever som har vært ute. Kryss av når de har fått med seg det de gikk glipp av.</p>' + (ui.taIgjen.length ? '<ul class="or-liste">' + ui.taIgjen.filter(elev).map(id => '<li><label><input type="checkbox" data-tattigjen="' + id + '"> ' + esc(visningsnavn(elev(id))) + "</label></li>").join("") + "</ul>" : '<p class="or-dempet">Ingen trenger å ta igjen noe.</p>') + "</section></aside></div>";
    h += '<div class="or-bunn" role="group" aria-label="Hva skjer når du trykker på et navn?"><span class="or-dempet">Trykk på et navn for å</span>' + Object.entries(MODUS).map(([m, [i, t]]) => '<button type="button" class="or-modus" data-modus="' + m + '" aria-pressed="' + (ui.modus === m) + '"><span aria-hidden="true">' + i + "</span> " + t + "</button>").join("") + '<span class="kk-fyll"></span><button type="button" class="knapp liten" data-a="angre"' + (ui.angre.length ? "" : " disabled") + ">↶ Angre</button></div>";
    $("or-innhold").innerHTML = h;
  }
  function trykkElev(id) {
    const e = elev(id); if (!e) return;
    const nv = visningsnavn(e);
    if (ui.modus === "tell") {
      if (fravaerIDag(id)) { toast(esc(nv) + " er markert fraværende i dag."); return; }
      endre(() => { const d = dag(iDag(), true); d.tell[id] = (d.tell[id] || 0) + 1; });
      toast(esc(nv) + " telt · " + tellIDag(id), true);
    } else if (ui.modus === "ute") {
      if (erUte(id)) { ui.ute = ui.ute.filter(x => x !== id); if (!ui.taIgjen.includes(id)) ui.taIgjen.push(id); toast(esc(nv) + " er tilbake og står på «Ta igjen»."); }
      else { if (fravaerIDag(id)) return; ui.ute.push(id); ui.angre.push({ ute: id }); toast(esc(nv) + " er ute nå.", true); }
      tegnAlt();
    } else {
      endre(() => { const d = dag(iDag(), true); d.fravaer = d.fravaer.includes(id) ? d.fravaer.filter(x => x !== id) : d.fravaer.concat(id); });
      ui.ute = ui.ute.filter(x => x !== id);
      toast(esc(nv) + (fravaerIDag(id) ? " er markert fraværende i dag." : " er ikke lenger fraværende."), true);
    }
    const b = document.querySelector('.or-elev[data-e="' + id + '"]'); if (b) b.focus();
  }
  // Endringer i den lagrede historikken kan angres.
  function endre(fn) { ui.angre.push({ data: JSON.stringify(data.klasser[data.aktiv].dager) }); if (ui.angre.length > 50) ui.angre.shift(); fn(); endret = true; tegnAlt(); }
  function angreSiste() {
    const a = ui.angre.pop(); if (!a) return;
    if (a.ute) ui.ute = ui.ute.filter(x => x !== a.ute);
    else { K().dager = JSON.parse(a.data); endret = true; }
    toast("Angret."); tegnAlt();
  }

  // ---------- Trekk en elev ----------
  const TREKK = { ny: ["Ny stemme", "Bare elever som ikke har sagt noe i dag. Hopper over fraværende og dem som er ute."], tilfeldig: ["Tilfeldig", "Alle som er til stede, uansett hvor mye de har sagt."], fokus: ["Fokus", "Fokuselever – helst dem som ikke har sagt noe i dag."] };
  function kandidater(m) {
    const til = K().elever.filter(e => !fravaerIDag(e.id) && !erUte(e.id));
    if (m === "ny") return til.filter(e => !tellIDag(e.id));
    if (m === "fokus") { const f = til.filter(e => e.fokus); const fIkke = f.filter(e => !tellIDag(e.id)); return fIkke.length ? fIkke : f; }
    return til;
  }
  function trekk(modus, unngaa) {
    const m = modus || (ui.trekk && ui.trekk.modus) || "ny";
    let liste = kandidater(m); if (liste.length > 1 && unngaa) liste = liste.filter(e => e.id !== unngaa);
    ui.trekk = { modus: m, id: liste.length ? liste[tilf(liste.length)].id : null, spinn: true };
    tegnTrekk(); if (ui.tavle) tegnTavle();
    setTimeout(() => { if (ui.trekk) { ui.trekk.spinn = false; tegnTrekk(); if (ui.tavle) tegnTavle(); } }, matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 700);
  }
  function trekkKort(medKnapper) {
    const t = ui.trekk, e = t && t.id ? elev(t.id) : null;
    if (!e) return '<div class="or-trukket or-ingen"><p class="or-trukket-navn">' + (t && t.modus === "ny" ? "🎉 Alle har sagt noe i dag!" : t && t.modus === "fokus" ? "Ingen fokuselever er til stede" : "Ingen å trekke") + '</p><p>' + (t && t.modus === "ny" ? "Bytt til «Tilfeldig» for å trekke blant alle." : t && t.modus === "fokus" ? "Marker fokuselever under «Oversikt» eller «Klassen»." : "Alle er fraværende eller ute.") + "</p></div>";
    const sp = t.spinn ? K().elever[tilf(K().elever.length)] : e;
    return '<div class="or-trukket' + (t.spinn ? " or-spinn" : "") + '" style="--of:' + farge(sp.id) + '"><span class="or-initial stor" aria-hidden="true">' + esc(sp.fornavn.charAt(0)) + '</span><p class="or-trukket-navn" aria-live="polite">' + esc(t.spinn ? sp.fornavn : visningsnavn(e)) + "</p>" + (medKnapper ? '<p class="or-trukket-info">' + (tellIDag(e.id) ? (tellIDag(e.id) === 1 ? "Har sagt noe én gang i dag" : "Har sagt noe " + tellIDag(e.id) + " ganger i dag") : "Har ikke sagt noe i dag") + "</p>" : "") + "</div>";
  }
  function tegnTrekk() {
    const d = $("or-trekk"); if (!d.open) return;
    const t = ui.trekk, m = t ? t.modus : "ny", har = t && t.id && !t.spinn;
    d.innerHTML = '<div class="or-dialoginnhold"><div class="kk-popup-topp"><h2 id="or-trekk-tittel">Trekk en elev</h2><button type="button" class="kk-lukk" data-a="lukktrekk" aria-label="Lukk">✕</button></div>' +
      '<div class="kk-segment or-trekkvalg" role="group" aria-label="Hvem skal trekkes?">' + Object.entries(TREKK).map(([k, [n]]) => '<button type="button" data-trekkmodus="' + k + '" aria-pressed="' + (m === k) + '">' + n + "</button>").join("") + '</div><p class="or-dempet or-liten">' + TREKK[m][1] + "</p>" +
      trekkKort(true) +
      '<div class="or-trekkknapper"><button type="button" class="knapp hoved" data-a="svarte"' + (har ? "" : " disabled") + '>✔ Svarte – tell det</button><button type="button" class="knapp" data-a="staover"' + (har ? "" : " disabled") + '>Står over</button><button type="button" class="knapp" data-a="igjen">🔄 Trekk igjen</button></div></div>';
  }
  function apneTrekk() { const d = $("or-trekk"); if (!d.open) d.showModal ? d.showModal() : d.setAttribute("open", ""); trekk(ui.trekk ? ui.trekk.modus : "ny"); setTimeout(() => { const b = d.querySelector('[data-a="igjen"]'); if (b) b.focus(); }, 750); }
  function svarte() {
    const t = ui.trekk; if (!t || !t.id || t.spinn) return;
    const id = t.id; endre(() => { const d = dag(iDag(), true); d.tell[id] = (d.tell[id] || 0) + 1; });
    toast(esc(visningsnavn(elev(id))) + " telt · " + tellIDag(id), true);
    trekk(t.modus, id);
  }

  // ---------- Tavlevisning: bare trekningen, aldri tellingen per elev ----------
  function tegnTavle() {
    const el = sortert(), til = el.filter(e => !fravaerIDag(e.id)).length, hort = el.filter(e => tellIDag(e.id)).length, t = ui.trekk, har = t && t.id && !t.spinn;
    $("or-tavle").innerHTML = '<div class="or-tavle-topp"><strong>' + esc(K().navn) + '</strong><span class="or-tavle-fremdrift">' + hort + " av " + til + ' har sagt noe i dag</span><span class="kk-fyll"></span><button type="button" class="or-tavleknapp" data-a="lukktavle">✕ Lukk</button></div>' +
      '<div class="or-tavle-midt">' + (t ? trekkKort(false) : '<p class="or-tavle-hint">Trykk «Trekk» eller mellomrom</p>') + "</div>" +
      '<div class="or-tavle-bunn"><button type="button" class="or-tavleknapp" data-a="svarte"' + (har ? "" : " disabled") + '>✔ Svarte</button><button type="button" class="or-tavleknapp or-tavle-hoved" data-a="tavletrekk">🙋 Trekk' + (t ? " igjen" : "") + '</button><button type="button" class="or-tavleknapp" data-a="staover"' + (har ? "" : " disabled") + '>Står over</button><span class="or-tavle-modus">' + TREKK[t ? t.modus : "ny"][0] + "</span></div>";
  }
  function apneTavle() {
    ui.tavle = true; document.body.classList.add("or-tavlemodus"); const tv = $("or-tavle"); tv.hidden = false; tegnTavle();
    if (tv.requestFullscreen) tv.requestFullscreen().catch(() => {});
    const b = tv.querySelector('[data-a="tavletrekk"]'); if (b) b.focus();
  }
  function lukkTavle() {
    ui.tavle = false; document.body.classList.remove("or-tavlemodus"); $("or-tavle").hidden = true;
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
    tegnAlt(); const b = document.querySelector('[data-a="tavle"]'); if (b) b.focus();
  }

  // ---------- Oversikt ----------
  function dagerIPeriode() {
    const alle = Object.keys(K().dager).sort(), grense = new Date();
    if (ui.periode === "uke") grense.setDate(grense.getDate() - 6); else if (ui.periode === "maaned") grense.setDate(grense.getDate() - 29); else return alle;
    const g = dagNokkel(grense); return alle.filter(d => d >= g);
  }
  function andelDag(d) {
    const v = K().dager[d], til = K().elever.filter(e => !v.fravaer.includes(e.id));
    return til.length ? til.filter(e => v.tell[e.id] > 0).length / til.length : 0;
  }
  // Hvor mange avsluttede skoledager på rad eleven har vært til stede uten å si noe (fraværsdager hoppes over).
  function stilleDager(e) {
    const dager = Object.keys(K().dager).filter(d => d < iDag()).sort().reverse(); let n = 0;
    for (const d of dager) { const v = K().dager[d]; if (v.fravaer.includes(e.id)) continue; if (v.tell[e.id] > 0) break; n++; }
    return n;
  }
  function graf(dager) {
    if (dager.length < 2) return '<p class="or-dempet">Grafen vises når du har registrert minst to skoledager.</p>';
    const W = 640, H = 230, v = 44, b = 16, o = 14, u = 34, pw = W - v - b, ph = H - o - u;
    const pts = dager.map((d, i) => [v + (dager.length === 1 ? pw / 2 : i / (dager.length - 1) * pw), o + (1 - andelDag(d)) * ph]);
    const snitt = Math.round(dager.reduce((s, d) => s + andelDag(d), 0) / dager.length * 100);
    return '<svg class="or-graf" viewBox="0 0 ' + W + " " + H + '" role="img" aria-labelledby="or-graf-t"><title id="or-graf-t">Andel av klassen som sa noe hver dag, fra ' + kortDato(dager[0]) + " til " + kortDato(dager[dager.length - 1]) + ". Snitt " + snitt + " prosent.</title>" +
      [1, .5, 0].map(f => '<line x1="' + v + '" x2="' + (W - b) + '" y1="' + (o + (1 - f) * ph) + '" y2="' + (o + (1 - f) * ph) + '" class="or-gl"/><text x="' + (v - 8) + '" y="' + (o + (1 - f) * ph + 5) + '" text-anchor="end">' + f * 100 + " %</text>").join("") +
      '<polyline points="' + pts.map(p => p.map(x => x.toFixed(1)).join(",")).join(" ") + '" class="or-linje"/>' +
      pts.map((p, i) => '<circle cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" r="' + (i === pts.length - 1 ? 7 : 3.5) + '" class="' + (i === pts.length - 1 ? "or-siste" : "or-punkt") + '"><title>' + kortDato(dager[i]) + ": " + Math.round(andelDag(dager[i]) * 100) + " %</title></circle>").join("") +
      '<text x="' + v + '" y="' + (H - 8) + '">' + kortDato(dager[0]) + '</text><text x="' + (W - b) + '" y="' + (H - 8) + '" text-anchor="end">' + kortDato(dager[dager.length - 1]) + "</text></svg>";
  }
  function tegnOversikt() {
    const k = K(), dager = dagerIPeriode(), el = sortert();
    const snitt = dager.length ? Math.round(dager.reduce((s, d) => s + andelDag(d), 0) / dager.length * 100) : 0;
    const hender = dager.reduce((s, d) => s + Object.values(k.dager[d].tell).reduce((a, b) => a + b, 0), 0);
    const stille = el.map(e => [e, stilleDager(e)]).filter(([, n]) => n >= 3).sort((a, b) => b[1] - a[1]);
    let h = '<div class="or-oversikt"><div class="or-ov-topp"><span class="kk-segment" role="group" aria-label="Periode">' + [["uke", "Uke"], ["maaned", "Måned"], ["alt", "Alt"]].map(([p, t]) => '<button type="button" data-periode="' + p + '" aria-pressed="' + (ui.periode === p) + '">' + t + "</button>").join("") + "</span></div>";
    if (!dager.length) { $("or-innhold").innerHTML = h + '<p class="kk-tom">Ingen registrerte skoledager i perioden ennå. Bruk «I dag» i timene, og lagre filen etterpå.</p></div>'; return; }
    h += '<h2 class="or-overskrift">Du hører fra <mark>' + snitt + " % av klassen</mark> på en vanlig dag.</h2><p class=\"or-dempet\">" + hender + (hender === 1 ? " håndsopprekning" : " håndsopprekninger") + " på " + dager.length + (dager.length === 1 ? " skoledag" : " skoledager") + "." + (stille.length ? " " + stille.length + (stille.length === 1 ? " elev har" : " elever har") + " vært stille en stund." : "") + "</p>";
    h += '<div class="or-ov-rad"><section class="or-boks or-grafboks"><h3>Andel av klassen som sa noe hver dag</h3>' + graf(dager) + "</section>" +
      '<section class="or-boks"><h3>Har vært stille</h3><p class="or-dempet or-liten">Ikke sagt noe på 3 eller flere skoledager på rad (fravær teller ikke).</p>' +
      (stille.length ? '<ul class="or-liste or-stille">' + stille.map(([e, n]) => '<li><span class="or-initial liten" style="--of:' + farge(e.id) + '" aria-hidden="true">' + esc(e.fornavn.charAt(0)) + "</span><span>" + esc(visningsnavn(e)) + '</span><span class="or-dempet">' + n + " dager</span><button type=\"button\" class=\"knapp liten\" data-fokus=\"" + e.id + '" aria-pressed="' + e.fokus + '">' + (e.fokus ? "★ Fokus" : "+ Fokus") + "</button></li>").join("") + "</ul>" : '<p>👏 Ingen har vært stille i tre dager eller mer.</p>') +
      '<p class="or-dempet or-liten">Fokuselever kan trekkes med «Fokus» i «Trekk en elev».</p></section></div>';
    const vis = dager.slice(-20);
    h += '<section class="or-boks"><h3 id="or-dag-h">Dag for dag</h3>' + (dager.length > 20 ? '<p class="or-dempet or-liten">Viser de 20 siste skoledagene i perioden.</p>' : "") +
      '<div class="sg-tabell-wrap or-tabellwrap" tabindex="0" role="region" aria-labelledby="or-dag-h"><table class="or-tabell"><caption class="skjult-visuelt">Antall ganger hver elev sa noe per dag. Strek betyr fravær.</caption><thead><tr><th scope="col">Elev</th>' + vis.map(d => '<th scope="col">' + kortDato(d) + "</th>").join("") + "</tr></thead><tbody>" +
      el.map(e => "<tr><th scope=\"row\">" + esc(visningsnavn(e)) + "</th>" + vis.map(d => { const v = k.dager[d]; if (v.fravaer.includes(e.id)) return '<td class="or-c-fr"><span class="skjult-visuelt">fravær</span><span aria-hidden="true">–</span></td>'; const n = v.tell[e.id] || 0; return '<td class="or-c' + Math.min(3, n) + '">' + (n || '<span class="skjult-visuelt">0</span>') + "</td>"; }).join("") + "</tr>").join("") + "</tbody></table></div></section>";
    h += '<p class="rv-merk">Oversikten er ment for å legge merke til hvem du hører lite fra, så du kan invitere dem inn i samtalen. Hvor ofte en elev rekker opp hånda, sier lite om kompetansen i faget, og bør ikke brukes i vurderingen.</p></div>';
    $("or-innhold").innerHTML = h;
  }

  // ---------- Klassen ----------
  function tegnKlasse() {
    const k = K(), el = sortert();
    let h = '<div class="or-klasse"><section class="or-boks"><h2>Klassen</h2><label class="cs-felt" for="or-klassenavn">Navn på klassen<input id="or-klassenavn" maxlength="40" value="' + esc(k.navn) + '"></label>' +
      '<label class="cs-felt" for="or-nye">Legg til elever – lim inn lista, én elev per linje<textarea id="or-nye" rows="4" spellcheck="false" placeholder="Hansen, Per&#10;Kari Nilsen&#10;Ola"></textarea></label><p class="rv-merk">Tåler «Etternavn, Fornavn», «Fornavn Etternavn», kolonner fra et regneark og ID-numre.</p>' +
      '<p class="mu-knapper"><button type="button" class="knapp hoved" data-a="leggtil">Legg til elever</button><button type="button" class="knapp" data-a="csv">📄 Importer CSV</button><button type="button" class="knapp" data-a="apne">🗺️ Hent fra en klassekart-fil</button></p></section>';
    h += '<section class="or-boks"><h2>Elever <span class="or-teller">' + el.length + "</span></h2>" + (el.length ? '<ul class="or-roster">' + el.map(e => '<li><span class="or-initial" style="--of:' + farge(e.id) + '" aria-hidden="true">' + esc(e.fornavn.charAt(0)) + '</span><label class="skjult-visuelt" for="or-f-' + e.id + '">Fornavn</label><input id="or-f-' + e.id + '" data-fornavn="' + e.id + '" value="' + esc(e.fornavn) + '" maxlength="30"><label class="skjult-visuelt" for="or-l-' + e.id + '">Etternavn</label><input id="or-l-' + e.id + '" data-etternavn="' + e.id + '" value="' + esc(e.etternavn) + '" maxlength="30" placeholder="Etternavn"><label class="or-fokusvalg"><input type="checkbox" data-fokusvalg="' + e.id + '"' + (e.fokus ? " checked" : "") + "> ★ Fokus</label>" + (ui.rediger === e.id ? '<button type="button" class="knapp liten kk-fare" data-fjernja="' + e.id + '">Ja, fjern med historikk</button><button type="button" class="knapp liten" data-a="avbryt">Avbryt</button>' : '<button type="button" class="knapp liten" data-fjern="' + e.id + '">Fjern</button>') + "</li>").join("") + "</ul>" : '<p class="kk-tom">Ingen elever ennå.</p>') + "</section>";
    h += '<section class="or-boks"><h2>Fil og personvern</h2><p>Filen inneholder navnene og hvem som har sagt noe hvilke dager. Lagre den et trygt sted, for eksempel på skolens område, og ikke på en delt maskin. Slett filen når skoleåret er over. «Ute nå» lagres aldri.</p><p class="mu-knapper"><button type="button" class="knapp" data-a="nullstill">Nullstill dagens registreringer</button>' + (data.klasser.length > 1 ? (ui.slettKlasse ? '<button type="button" class="knapp kk-fare" data-a="slettja">Ja, slett «' + esc(k.navn) + '»</button><button type="button" class="knapp" data-a="avbryt">Avbryt</button>' : '<button type="button" class="knapp" data-a="slettklasse">Slett klassen</button>') : "") + "</p></section></div>";
    $("or-innhold").innerHTML = h;
  }
  function leggTil(tekst) {
    const k = K(), har = new Set(k.elever.map(e => norm(e.fornavn + " " + e.etternavn)));
    const nye = lesListe(tekst).filter(x => !har.has(norm(x.fornavn + " " + x.etternavn)) && har.add(norm(x.fornavn + " " + x.etternavn)));
    if (k.elever.length + nye.length > 60) { melding("Ordet rundt har plass til maks 60 elever per klasse."); return 0; }
    nye.forEach(x => k.elever.push({ id: nyId(), fornavn: x.fornavn, etternavn: x.etternavn, fokus: false }));
    if (nye.length) { k.eksempel = false; endret = true; }
    return nye.length;
  }

  // ---------- Hendelser ----------
  function kobleHendelser() {
    const app = $("or-app");
    document.addEventListener("click", e => {
      const b = e.target.closest("button"); if (!b) return;
      const a = b.dataset.a;
      if (b.dataset.vis) { ui.vis = b.dataset.vis; ui.rediger = null; ui.slettKlasse = false; tegnAlt(); const f = document.querySelector('[data-vis="' + ui.vis + '"]'); if (f) f.focus(); return; }
      if (b.dataset.e) { trykkElev(b.dataset.e); return; }
      if (b.dataset.modus) { ui.modus = b.dataset.modus; tegnIdag(); document.querySelector('[data-modus="' + ui.modus + '"]').focus(); return; }
      if (b.dataset.tilbake) { const id = b.dataset.tilbake; ui.ute = ui.ute.filter(x => x !== id); if (!ui.taIgjen.includes(id)) ui.taIgjen.push(id); tegnAlt(); return; }
      if (b.dataset.trekkmodus) { trekk(b.dataset.trekkmodus); const f = $("or-trekk").querySelector('[data-trekkmodus="' + b.dataset.trekkmodus + '"]'); if (f) f.focus(); return; }
      if (b.dataset.periode) { ui.periode = b.dataset.periode; tegnOversikt(); document.querySelector('[data-periode="' + ui.periode + '"]').focus(); return; }
      if (b.dataset.fokus) { const el = elev(b.dataset.fokus); el.fokus = !el.fokus; endret = true; tegnAlt(); const f = document.querySelector('[data-fokus="' + el.id + '"]'); if (f) f.focus(); return; }
      if (b.dataset.fjern) { ui.rediger = b.dataset.fjern; tegnKlasse(); const f = document.querySelector("[data-fjernja]"); if (f) f.focus(); return; }
      if (b.dataset.fjernja) { const id = b.dataset.fjernja, k = K(); k.elever = k.elever.filter(x => x.id !== id); Object.values(k.dager).forEach(v => { delete v.tell[id]; v.fravaer = v.fravaer.filter(x => x !== id); }); ui.ute = ui.ute.filter(x => x !== id); ui.taIgjen = ui.taIgjen.filter(x => x !== id); ui.rediger = null; endret = true; tegnAlt(); return; }
      if (!a) return;
      if (a === "trekk") apneTrekk();
      else if (a === "lukktrekk") $("or-trekk").close();
      else if (a === "igjen") trekk(null, ui.trekk && ui.trekk.id);
      else if (a === "svarte") svarte();
      else if (a === "staover") trekk(null, ui.trekk && ui.trekk.id);
      else if (a === "tavle") apneTavle();
      else if (a === "tavletrekk") trekk(null, ui.trekk && ui.trekk.id);
      else if (a === "lukktavle") lukkTavle();
      else if (a === "angre") angreSiste();
      else if (a === "lagre") lagreFil();
      else if (a === "apne") $("or-fil").click();
      else if (a === "csv") $("or-csv").click();
      else if (a === "lukkbanner") { ui.banner = false; tegnBanner(); }
      else if (a === "egen") { data.klasser.push(nyKlasse("Min klasse", [])); data.aktiv = data.klasser.length - 1; ui.vis = "klasse"; ui.banner = false; ui.ute = []; ui.taIgjen = []; ui.angre = []; tegnAlt(); $("or-nye").focus(); }
      else if (a === "leggtil") { const n = leggTil($("or-nye").value); melding(n ? n + (n === 1 ? " elev er lagt til." : " elever er lagt til.") : "Fant ingen nye navn."); tegnAlt(); if ($("or-nye")) $("or-nye").focus(); }
      else if (a === "nullstill") { endre(() => { delete K().dager[iDag()]; }); ui.ute = []; ui.taIgjen = []; toast("Dagens registreringer er nullstilt.", true); }
      else if (a === "slettklasse") { ui.slettKlasse = true; tegnKlasse(); }
      else if (a === "slettja") { data.klasser.splice(data.aktiv, 1); data.aktiv = 0; ui.slettKlasse = false; endret = true; tegnAlt(); }
      else if (a === "avbryt") { ui.rediger = null; ui.slettKlasse = false; tegnKlasse(); }
    });
    app.addEventListener("change", e => {
      const t = e.target;
      if (t.id === "or-klasse") { if (t.value === "ny") { data.klasser.push(nyKlasse("Ny klasse " + data.klasser.length, [])); data.aktiv = data.klasser.length - 1; ui.vis = "klasse"; endret = true; } else data.aktiv = +t.value; ui.ute = []; ui.taIgjen = []; ui.angre = []; ui.trekk = null; tegnAlt(); if (ui.vis === "klasse" && $("or-nye")) $("or-nye").focus(); }
      else if (t.id === "or-bareikke") { ui.bareIkke = t.checked; tegnIdag(); $("or-bareikke").focus(); }
      else if (t.dataset.tattigjen) { ui.taIgjen = ui.taIgjen.filter(x => x !== t.dataset.tattigjen); tegnIdag(); }
      else if (t.id === "or-klassenavn") { const v = t.value.replace(/[<>]/g, "").trim(); if (v) { K().navn = v.slice(0, 40); endret = true; tegnTopp(); } }
      else if (t.dataset.fornavn || t.dataset.etternavn) { const id = t.dataset.fornavn || t.dataset.etternavn, el = elev(id), v = t.value.replace(/[<>]/g, "").trim().slice(0, 30); if (t.dataset.fornavn) { if (v) el.fornavn = v; else t.value = el.fornavn; } else el.etternavn = v; endret = true; tegnTopp(); }
      else if (t.dataset.fokusvalg) { elev(t.dataset.fokusvalg).fokus = t.checked; endret = true; tegnTopp(); }
    });
    $("or-fil").addEventListener("change", e => { if (e.target.files[0]) apneFil(e.target.files[0]); e.target.value = ""; });
    $("or-csv").addEventListener("change", e => { const f = e.target.files[0]; if (f) f.text().then(t => { const n = leggTil(t); melding(n ? n + " elever er lagt til fra filen." : "Fant ingen nye navn i filen."); tegnAlt(); }); e.target.value = ""; });
    $("or-trekk").addEventListener("close", () => { const b = document.querySelector('[data-a="trekk"]'); if (b) b.focus(); });
    $("or-trekk").addEventListener("click", e => { if (e.target === $("or-trekk")) $("or-trekk").close(); });
    document.addEventListener("keydown", e => {
      if (ui.tavle) {
        if (e.key === " " || e.key === "Enter" && !e.target.closest("button")) { e.preventDefault(); trekk(null, ui.trekk && ui.trekk.id); }
        else if (e.key === "Escape" && !document.fullscreenElement) lukkTavle();
        return;
      }
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "z" && !/^(INPUT|TEXTAREA)$/.test(e.target.tagName)) { e.preventDefault(); angreSiste(); }
    });
    document.addEventListener("fullscreenchange", () => { if (!document.fullscreenElement && ui.tavle) lukkTavle(); });
    window.addEventListener("beforeunload", e => { if (endret && data.klasser.some(k => !k.eksempel)) { e.preventDefault(); e.returnValue = ""; } });
  }

  document.addEventListener("DOMContentLoaded", side);
})();
