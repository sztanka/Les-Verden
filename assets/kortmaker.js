/* =========================================================
   Les verden – Kortmaker (kortmaker.html)
   Lag kort til utklipping fra begreper, personer og tidslinje i et
   tema – eller fra egne ord. Fire typer:
   - tosidige kort (forside og bakside, skrives ut tosidig)
   - brettekort (forside og bakside på samme ark, brettes på midten)
   - memory / parkort (begrep og forklaring på hvert sitt kort)
   - «Jeg har – hvem har?» (hele klassen i en ring)
   kortmaker.html?tema=<id>&type=tosidig|brett|memory|jeghar
   Ingenting lagres i nettleseren.
   ========================================================= */
(function () {
  const LV = window.LV;
  const $ = id => document.getElementById(id);
  const esc = s => LV.esc(String(s == null ? "" : s));
  const ren = s => String(typeof s === "string" ? s : (s && s.tekst) || "").replace(/\*\*/g, "").replace(/\[\[([^\]|]+)(?:\|[^\]]+)?\]\]/g, "$1").replace(/\s+/g, " ").trim();
  const bland = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const forsteSetning = s => { s = ren(s); const m = s.match(/^.{25,200}?[.!?](\s|$)/); return m ? m[0].trim() : s; };
  const MAKS = 60;

  const TYPER = {
    tosidig: ["🔁", "Tosidige kort", "Forside og bakside. Skriv ut tosidig (vend på langsiden) – baksidene speilvendes automatisk."],
    brett: ["📄", "Brettekort", "Forside og bakside på samme ark. Klipp ut og brett på midten. Trenger ikke tosidig utskrift."],
    memory: ["🧩", "Memory / parkort", "Forside og bakside på hvert sitt kort. Elevene finner parene – som memory eller i gruppe."],
    jeghar: ["🔗", "Jeg har – hvem har?", "Ett kort per elev. Den som har svaret, leser opp og stiller neste spørsmål. Kortene går i ring."]
  };
  const STR = { stor: [2, 4, "Store (8 per side)"], middels: [3, 4, "Middels (12 per side)"], sma: [4, 5, "Små (20 per side)"] };
  let tema = null, kort = [], type = "tosidig", nokkel = 0;

  function side() {
    document.title = "Kortmaker – " + (LV.config ? LV.config.navn : "Les verden");
    const temaer = (LV.temaer || []).slice().sort((a, b) => a.fag.localeCompare(b.fag) || a.trinn - b.trinn || a.tittel.localeCompare(b.tittel, "nb"));
    const pt = LV.param("type"); if (pt && TYPER[pt]) type = pt;
    $("innhold").innerHTML = '<nav class="brodsmuler" aria-label="Brødsmuler"><a href="index.html">Forside</a> › <a href="laerer.html">For lærere</a> › Kortmaker</nav>' +
      '<header class="sidehode"><p class="overlinje">For lærere · lag opplegg</p><h1>🃏 Kortmaker</h1><p class="ingress">Lag kort til utklipping – begrepskort, personkort, tidslinjekort, memory eller «Jeg har – hvem har?». Hent ord og forklaringer fra et tema, eller skriv dine egne.</p></header>' +
      '<div class="sb-oppsett"><div class="sb-venstre">' +
      '<section class="vm-del" aria-labelledby="kmk-h1"><h2 id="kmk-h1">1. Innholdet</h2>' +
      '<label class="cs-felt" for="kmk-tema">Hent fra tema<select id="kmk-tema"><option value="">– Bare egne kort –</option>' + ["samfunnsfag", "engelsk"].map(f => '<optgroup label="' + (f === "engelsk" ? "Engelsk" : "Samfunnsfag") + '">' + temaer.filter(t => t.fag === f).map(t => '<option value="' + esc(t.id) + '">' + t.trinn + ". trinn – " + esc(t.tittel) + "</option>").join("") + "</optgroup>").join("") + "</select></label>" +
      '<fieldset class="vm-avsnitt" id="kmk-kilder" hidden><legend>Hva skal med?</legend><p class="vm-valg">' +
      '<label class="cs-avkryss"><input type="checkbox" value="ord" checked> Begreper <span class="kmk-ant" data-k="ord"></span></label>' +
      '<label class="cs-avkryss"><input type="checkbox" value="personer"> Personer <span class="kmk-ant" data-k="personer"></span></label>' +
      '<label class="cs-avkryss"><input type="checkbox" value="tidslinje"> Tidslinje <span class="kmk-ant" data-k="tidslinje"></span></label></p>' +
      '<p class="rv-merk">Begreper: ordet på forsiden, forklaringen på baksiden. Personer: navnet foran, hvem de var bak. Tidslinje: hendelsen foran, årstallet bak – fint til å sortere i riktig rekkefølge.</p></fieldset>' +
      '<label class="cs-felt" for="kmk-tekst">Kortene – ett kort per linje: <span class="kmk-format">forside | bakside</span><textarea id="kmk-tekst" rows="12" spellcheck="false" placeholder="demokrati | folkestyre – folket bestemmer gjennom valg\nmonarki | et land med konge eller dronning"></textarea></label>' +
      '<p class="rv-merk" id="kmk-info" role="status"></p></section>' +
      '<section class="vm-del" aria-labelledby="kmk-h2"><h2 id="kmk-h2">2. Type kort</h2><div class="kmk-typer" role="radiogroup" aria-label="Type kort">' +
      Object.entries(TYPER).map(([k, [ik, n, t]]) => '<label class="kmk-type"><input type="radio" name="kmk-type" value="' + k + '"' + (k === type ? " checked" : "") + '><span class="sb-vikon" aria-hidden="true">' + ik + "</span><strong>" + n + "</strong><small>" + t + "</small></label>").join("") + "</div>" +
      '<label class="cs-felt" for="kmk-str">Størrelse<select id="kmk-str">' + Object.entries(STR).map(([k, v]) => '<option value="' + k + '"' + (k === "middels" ? " selected" : "") + ">" + v[2] + "</option>").join("") + "</select></label>" +
      '<label class="cs-felt" for="kmk-merke">Merke i hjørnet av kortene (valgfritt)<input type="text" id="kmk-merke" maxlength="40" placeholder="For eksempel 9B eller temanavnet"></label>' +
      '<p class="vm-valg"><label class="cs-avkryss"><input type="checkbox" id="kmk-bland"> Bland rekkefølgen</label><label class="cs-avkryss"><input type="checkbox" id="kmk-farge" checked> Farge på forsiden</label></p></section>' +
      '<section class="vm-del" aria-labelledby="kmk-h3"><h2 id="kmk-h3">3. Skriv ut</h2>' +
      '<p class="mu-knapper"><button type="button" class="knapp hoved" id="kmk-skriv">🖨️ Skriv ut</button><button type="button" class="knapp" id="kmk-blandny">🔀 Bland på nytt</button><button type="button" class="knapp" id="kmk-lagre">💾 Lagre utkast som fil</button><button type="button" class="knapp" id="kmk-apne">📂 Åpne utkast</button></p>' +
      '<p class="rv-merk" id="kmk-status" role="status"></p></section></div>' +
      '<section class="sb-hoyre" aria-labelledby="kmk-h4"><h2 id="kmk-h4">Forhåndsvisning</h2><p class="rv-merk" id="kmk-tips"></p><div class="sb-forhand" id="kmk-forhand" tabindex="0" role="region" aria-label="Forhåndsvisning av kortene"></div></section></div>';

    const stil = document.createElement("style"); stil.textContent = CSS; document.head.appendChild(stil);
    $("kmk-tema").addEventListener("change", () => hentTema(true));
    $("kmk-kilder").addEventListener("change", fyll);
    $("innhold").addEventListener("input", e => { if (e.target.id === "kmk-tekst" || e.target.id === "kmk-merke") tegn(); });
    $("innhold").addEventListener("change", e => { if (e.target.name === "kmk-type") type = e.target.value; if (/^kmk-(str|bland|farge)$/.test(e.target.id) || e.target.name === "kmk-type") tegn(); });
    $("kmk-blandny").addEventListener("click", () => { nokkel++; $("kmk-bland").checked = true; tegn(); });
    $("kmk-skriv").addEventListener("click", () => {
      if (!kort.length) { status("Skriv eller hent noen kort først."); return; }
      if (!LV.ark.skrivUt("Kort", sider(true), CSS + "body{margin:0}@page{size:A4 portrait;margin:10mm}.kmk-side{width:190mm;height:277mm;break-after:page}.kmk-side:last-child{break-after:auto}.kmk-sidetekst{display:none}")) status("Tillat sprettoppvinduer for å skrive ut.");
    });
    $("kmk-lagre").addEventListener("click", () => { LV.ark.lagre("kort " + (tema ? tema.tittel : "egne"), "kortmaker", { tema: $("kmk-tema").value, tekst: $("kmk-tekst").value, type: type, str: $("kmk-str").value, merke: $("kmk-merke").value, bland: $("kmk-bland").checked, farge: $("kmk-farge").checked }); status("Utkastet er lastet ned. Åpne det igjen med «Åpne utkast»."); });
    $("kmk-apne").addEventListener("click", () => LV.ark.apne("kortmaker", async d => {
      $("kmk-tema").value = d.tema || ""; await hentTema(false);
      $("kmk-tekst").value = String(d.tekst || "").slice(0, 20000);
      if (TYPER[d.type]) { type = d.type; document.querySelector('input[name=kmk-type][value="' + type + '"]').checked = true; }
      if (STR[d.str]) $("kmk-str").value = d.str;
      $("kmk-merke").value = String(d.merke || "").slice(0, 40); $("kmk-bland").checked = !!d.bland; $("kmk-farge").checked = d.farge !== false;
      tegn(); status("✔ Utkastet er åpnet.");
    }, status));

    const t = LV.param("tema");
    if (t && temaer.some(x => x.id === t)) { $("kmk-tema").value = t; hentTema(true); } else tegn();
  }
  const status = t => { $("kmk-status").textContent = t; };

  async function hentTema(fyllUt) {
    const id = $("kmk-tema").value; tema = null;
    if (id) {
      try { LV.tema = null; await LV.lastSkript("data/temaer/" + encodeURIComponent(id) + ".js"); tema = LV.tema; }
      catch (e) { status("Fant ikke temaet."); }
    }
    $("kmk-kilder").hidden = !tema;
    if (tema) {
      const n = { ord: Object.keys(tema.ord || {}).length, personer: (tema.personer || []).length, tidslinje: (tema.tidslinje || []).length };
      document.querySelectorAll(".kmk-ant").forEach(s => { s.textContent = "(" + n[s.dataset.k] + ")"; s.closest("label").querySelector("input").disabled = !n[s.dataset.k]; });
      if (!n.ord) document.querySelector('#kmk-kilder input[value=ord]').checked = false;
      if (!$("kmk-merke").value) $("kmk-merke").placeholder = tema.tittel;
    }
    if (fyllUt) fyll(); else tegn();
  }

  function fyll() {
    if (!tema) { tegn(); return; }
    const k = [...$("kmk-kilder").querySelectorAll("input:checked")].map(x => x.value), ut = [];
    const en = tema.sprak === "en";
    if (k.includes("ord")) Object.entries(tema.ord || {}).forEach(([o, f]) => ut.push([o, forsteSetning(f)]));
    if (k.includes("personer")) (tema.personer || []).forEach(p => ut.push([p.navn + (p.levde ? " (" + ren(p.levde) + ")" : ""), (p.rolle ? ren(p.rolle) + ". " : "") + forsteSetning(p.tekst)]));
    if (k.includes("tidslinje")) (tema.tidslinje || []).forEach(x => ut.push([ren(x.tekst), ren(x.dato)]));
    $("kmk-tekst").value = ut.map(([a, b]) => a.replace(/\|/g, "/") + " | " + b.replace(/\|/g, "/")).join("\n");
    status(ut.length ? (en ? "" : "") + ut.length + " kort hentet fra «" + tema.tittel + "». Du kan endre, slette eller legge til linjer." : "Velg hva som skal med.");
    tegn();
  }

  function les() {
    return $("kmk-tekst").value.split("\n").map(l => l.trim()).filter(Boolean).map(l => {
      const i = l.search(/\s*[|\t]\s*/);
      return i < 0 ? [l, ""] : [l.slice(0, i).trim(), l.slice(i).replace(/^\s*[|\t]\s*/, "").trim()];
    }).slice(0, MAKS);
  }

  // ---------- Kortene ----------
  const stor = s => { const n = String(s).length; return n <= 14 ? "kmk-xl" : n <= 30 ? "kmk-l" : n <= 70 ? "kmk-m" : n <= 140 ? "kmk-s" : "kmk-xs"; };
  const flate = (tekst, klasse, merke, ekstra) => '<div class="kmk-kort ' + (klasse || "") + '"><div class="kmk-innhold ' + stor(tekst) + '">' + (ekstra || "") + "<span>" + esc(tekst) + "</span></div>" + (merke ? '<span class="kmk-merke">' + esc(merke) + "</span>" : "") + "</div>";
  const tom = '<div class="kmk-kort kmk-tomkort"></div>';

  function seedBland(a) { // stabil blanding så forhåndsvisning og utskrift blir like
    let s = 2166136261 ^ (nokkel * 7919 + a.length);
    const r = () => { s ^= s << 13; s ^= s >>> 17; s ^= s << 5; return ((s >>> 0) % 100000) / 100000; };
    a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a;
  }

  function sider() {
    const [C, R] = STR[$("kmk-str").value] || STR.middels;
    const merke = $("kmk-merke").value.trim(), farge = $("kmk-farge").checked ? " kmk-farge" : "";
    let par = kort.slice(); if ($("kmk-bland").checked) par = seedBland(par);
    const en = tema && tema.sprak === "en";
    const side = (celler, c, r, klasse, tekst) => '<div class="kmk-side"><p class="kmk-sidetekst">' + esc(tekst) + '</p><div class="kmk-rutenett ' + (klasse || "") + '" style="grid-template-columns:repeat(' + c + ',minmax(0,1fr));grid-template-rows:repeat(' + r + ',minmax(0,1fr))">' + celler.join("") + "</div></div>";
    const ut = [];
    if (type === "tosidig") {
      const per = C * R;
      for (let i = 0, s = 1; i < par.length; i += per, s++) {
        const bit = par.slice(i, i + per);
        const for_ = Array.from({ length: per }, (_, j) => bit[j] ? flate(bit[j][0], "kmk-forside" + farge, merke) : tom);
        const bak = [];
        for (let r = 0; r < R; r++) for (let c = C - 1; c >= 0; c--) { const p = bit[r * C + c]; bak.push(p ? flate(p[1], "kmk-bakside", "") : tom); }
        ut.push(side(for_, C, R, "", "Ark " + s + " – forsider"), side(bak, C, R, "", "Ark " + s + " – baksider (speilvendt for tosidig utskrift)"));
      }
    } else if (type === "brett") {
      const r2 = Math.max(1, Math.floor(R / 2)), per = C * r2;
      for (let i = 0, s = 1; i < par.length; i += per, s++) {
        const bit = par.slice(i, i + per);
        ut.push(side(Array.from({ length: per }, (_, j) => bit[j] ? '<div class="kmk-brett">' + flate(bit[j][0], "kmk-forside" + farge, merke) + flate(bit[j][1], "kmk-bakside kmk-snudd", "") + "</div>" : '<div class="kmk-brett kmk-tomkort"></div>'), C, r2, "kmk-brettgrid", "Ark " + s + " – klipp langs den stiplede kanten og brett langs midtstreken"));
      }
    } else if (type === "memory") {
      const alle = []; par.forEach(p => { alle.push(flate(p[0], "kmk-forside" + farge, merke)); alle.push(flate(p[1], "kmk-bakside kmk-par", merke)); });
      const blandet = seedBland(alle), per = C * R;
      for (let i = 0, s = 1; i < blandet.length; i += per, s++) ut.push(side(Array.from({ length: per }, (_, j) => blandet[i + j] || tom), C, R, "", "Ark " + s + " – " + par.length + " par"));
    } else if (type === "jeghar") {
      const n = par.length, per = C * R;
      const jeg = en ? "I have" : "Jeg har", hvem = en ? "Who has" : "Hvem har";
      const celler = par.map((p, i) => '<div class="kmk-kort kmk-jeghar">' + (i === 0 ? '<span class="kmk-start">' + (en ? "START" : "START") + "</span>" : "") + '<div class="kmk-jh"><small>' + jeg + ":</small><b class=\"" + stor(p[0]) + "\">" + esc(p[0]) + '</b></div><div class="kmk-jh kmk-jh2"><small>' + hvem + ":</small><span class=\"" + stor(par[(i + 1) % n][1]) + "\">" + esc(par[(i + 1) % n][1]) + "</span></div>" + (merke ? '<span class="kmk-merke">' + esc(merke) + "</span>" : "") + "</div>");
      for (let i = 0, s = 1; i < celler.length; i += per, s++) ut.push(side(Array.from({ length: per }, (_, j) => celler[i + j] || tom), C, R, "kmk-jhgrid", "Ark " + s));
      // Fasit til læreren: rekkefølgen
      ut.push('<div class="kmk-side kmk-fasit"><h2>' + (en ? "Answer key – the order of the cards" : "Fasit – rekkefølgen på kortene") + "</h2><p>" + (en ? "The game starts with the START card and ends when the question on the last card is answered by the START card." : "Spillet starter med START-kortet og er ferdig når spørsmålet på det siste kortet besvares av START-kortet.") + "</p><ol>" + par.map((p, i) => "<li><b>" + esc(p[0]) + "</b> → " + esc(par[(i + 1) % n][1]) + "</li>").join("") + "</ol></div>");
    }
    return ut.join("");
  }

  let vent = null;
  function tegn() {
    clearTimeout(vent);
    vent = setTimeout(() => {
      kort = les().filter(p => p[0] || p[1]);
      const tomme = kort.filter(p => !p[1]).length;
      const n = kort.length;
      let info = n ? n + " kort" + (n >= MAKS ? " (maks " + MAKS + ")" : "") + "." : "Ingen kort ennå.";
      if (tomme && type !== "jeghar") info += " " + tomme + " linje" + (tomme > 1 ? "r" : "") + " mangler bakside (skriv «|» mellom forside og bakside).";
      if (type === "jeghar" && n && n < 3) info += " «Jeg har – hvem har?» trenger minst tre kort.";
      if (type === "jeghar" && n >= 3) info += " Del ut ett kort per elev – har dere flere elever enn kort, kan noen jobbe to og to.";
      $("kmk-info").textContent = info;
      $("kmk-tips").textContent = type === "tosidig" ? "Skriv ut tosidig og vend på langsiden. Baksidene er speilvendt, så hvert svar havner bak riktig kort." : type === "brett" ? "Brett hvert kort langs midtstreken, så får du forside og bakside – uten tosidig utskrift." : type === "memory" ? "Forsidene har farge, baksidene er hvite, så elevene ser hvilken type kort de har." : type === "jeghar" ? "Siste ark er en fasit med rekkefølgen – den er bare til deg." : "";
      $("kmk-forhand").innerHTML = n && !(type === "jeghar" && n < 3) ? sider() : '<p class="rv-merk kmk-tomtekst">Kortene vises her.</p>';
    }, 120);
  }

  const CSS =
    ".kmk-side{box-sizing:border-box;background:#fff;color:#111;font-family:system-ui,-apple-system,'Segoe UI',sans-serif;aspect-ratio:190/277;container-type:inline-size;display:flex;flex-direction:column}" +
    ".kmk-sidetekst{font-size:2.2cqw;color:#555;margin:0 0 1cqw;text-align:center}" +
    ".kmk-rutenett{flex:1;display:grid;min-height:0;border-top:1px dashed #888;border-left:1px dashed #888}" +
    ".kmk-kort,.kmk-brett{border-right:1px dashed #888;border-bottom:1px dashed #888;position:relative;min-width:0;min-height:0;overflow:hidden;box-sizing:border-box}" +
    ".kmk-kort{display:flex;padding:3.2cqw 2.6cqw}.kmk-innhold{margin:auto;text-align:center;line-height:1.25;overflow-wrap:anywhere;hyphens:auto}" +
    ".kmk-forside .kmk-innhold{font-weight:700}.kmk-farge{background:#eaf2f7}.kmk-farge::before{content:'';position:absolute;left:0;right:0;top:0;height:1.4cqw;background:#2a6f97}" +
    ".kmk-par{background:#fff}.kmk-xl{font-size:4.6cqw}.kmk-l{font-size:3.7cqw}.kmk-m{font-size:3cqw}.kmk-s{font-size:2.5cqw}.kmk-xs{font-size:2.1cqw}" +
    ".kmk-merke{position:absolute;right:1.6cqw;bottom:1.1cqw;font-size:1.6cqw;color:#666;font-weight:400}" +
    ".kmk-brett{display:grid;grid-template-rows:1fr 1fr}.kmk-brett>.kmk-kort{border-right:0}.kmk-brett>.kmk-kort:first-child{border-bottom:1.5px solid #2a6f97}.kmk-brett>.kmk-kort:last-child{border-bottom:0}.kmk-snudd{transform:rotate(180deg)}" +
    ".kmk-jeghar{flex-direction:column;justify-content:space-around;gap:1cqw;padding:2.6cqw 2.4cqw}.kmk-jh{text-align:center;line-height:1.25;overflow-wrap:anywhere;hyphens:auto}.kmk-jh2 .kmk-xl,.kmk-jh2 .kmk-l{font-size:3cqw}.kmk-jh2 .kmk-m{font-size:2.6cqw}.kmk-jh b.kmk-xl{font-size:4.2cqw}.kmk-jh small{display:block;font-size:1.9cqw;color:#2a6f97;font-weight:700;text-transform:uppercase;letter-spacing:.05em}" +
    ".kmk-jh b{display:block}.kmk-jh2{border-top:1.5px solid #2a6f97;padding-top:1.2cqw}.kmk-jh2 small{color:#a34c17}.kmk-jh2 span{display:block}" +
    ".kmk-start{position:absolute;left:1.4cqw;top:1.2cqw;background:#22694a;color:#fff;font-size:1.6cqw;font-weight:700;padding:.3cqw 1cqw;border-radius:1cqw}" +
    ".kmk-tomkort{background:repeating-linear-gradient(45deg,#fff 0 1cqw,#f3f3f3 1cqw 2cqw)}" +
    ".kmk-fasit{padding:4cqw;font-size:2.3cqw;display:block;aspect-ratio:auto;min-height:0}.kmk-fasit h2{font-size:3.6cqw;margin:0 0 1cqw}.kmk-fasit ol{columns:2;column-gap:4cqw;padding-left:4cqw}.kmk-fasit li{margin-bottom:.6cqw;break-inside:avoid}";

  document.addEventListener("DOMContentLoaded", side);
})();
