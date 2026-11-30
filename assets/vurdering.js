/* =========================================================
   Les verden – Vurderingsverkstedet (vurdering.html)
   1) Kjennetegnsbygger: velg oppgavetype, få kriterier på tre nivåer,
      rediger fritt, legg til læringsmål fra et tema, kopier til Word
      eller skriv ut (også med kolonne for egenvurdering).
   2) Kommentarbank: klikk sammen en underveisvurdering med «Dette får
      du til», «Dette kan du jobbe videre med» og «Neste steg».
   vurdering.html#kommentarer åpner kommentarbanken. Ingenting lagres.
   ========================================================= */
(function () {
  const LV = window.LV;
  const $ = id => document.getElementById(id);
  const esc = s => LV.esc(String(s == null ? "" : s));
  const V = () => LV.vurdering;
  let type = null, rader = [], maal = [], endret = false, sprakK = "nb";

  function side() {
    document.title = "Vurderingsverkstedet – " + (LV.config ? LV.config.navn : "Les verden");
    $("innhold").innerHTML = '<nav class="brodsmuler" aria-label="Brødsmuler"><a href="index.html">Forside</a> › <a href="laerer.html">For lærere</a> › Vurderingsverkstedet</nav>' +
      '<header class="sidehode"><p class="overlinje">For lærere · vurdering</p><h1>✅ Vurderingsverkstedet</h1><p class="ingress">Lag kjennetegn på måloppnåelse på et øyeblikk, og klikk sammen gode underveisvurderinger fra en kommentarbank. Alt er forslag du kan endre – og ingenting lagres.</p></header>' +
      '<div class="vv-faner" role="tablist" aria-label="Verktøy"><button type="button" role="tab" id="vv-f1" aria-controls="vv-p1" aria-selected="true">📋 Kjennetegn</button><button type="button" role="tab" id="vv-f2" aria-controls="vv-p2" aria-selected="false" tabindex="-1">💬 Kommentarbank</button></div>' +
      '<section role="tabpanel" id="vv-p1" aria-labelledby="vv-f1"></section><section role="tabpanel" id="vv-p2" aria-labelledby="vv-f2" hidden></section>';
    const faner = [$("vv-f1"), $("vv-f2")];
    const velg = (f, fokus) => { faner.forEach(x => { const p = x === f; x.setAttribute("aria-selected", p); x.tabIndex = p ? 0 : -1; $(x.getAttribute("aria-controls")).hidden = !p; }); if (fokus) f.focus(); try { history.replaceState(null, "", f.id === "vv-f2" ? "#kommentarer" : location.pathname + location.search); } catch (e) { /* ignorer */ } };
    faner.forEach((f, i) => { f.addEventListener("click", () => velg(f)); f.addEventListener("keydown", e => { if (/Arrow(Left|Right)/.test(e.key)) velg(faner[1 - i], true); }); });
    byggKjennetegn(); byggKommentarer();
    if (location.hash === "#kommentarer") velg($("vv-f2"));
  }

  // ---------- 1. Kjennetegn ----------
  function byggKjennetegn() {
    const typer = V().kjennetegn;
    const grupper = [["samfunnsfag", "Samfunnsfag"], ["engelsk", "Engelsk"]];
    $("vv-p1").innerHTML = '<div class="vv-oppsett"><label class="cs-felt" for="vv-type">Oppgavetype<select id="vv-type">' + grupper.map(([f, n]) => '<optgroup label="' + n + '">' + typer.filter(t => t.fag === f).map(t => '<option value="' + t.id + '">' + esc(t.navn) + "</option>").join("") + "</optgroup>").join("") + "</select></label>" +
      '<label class="cs-felt" for="vv-tema">Hent læringsmål fra et tema (valgfritt)<select id="vv-tema"><option value="">– Ingen –</option></select></label>' +
      '<label class="cs-felt" for="vv-niva">Nivåer<select id="vv-niva"></select></label>' +
      '<label class="cs-felt vv-bred" for="vv-tittel">Overskrift<input type="text" id="vv-tittel" maxlength="120"></label>' +
      '<label class="cs-avkryss"><input type="checkbox" id="vv-egen"> Legg til kolonne for elevens egenvurdering</label></div>' +
      '<div id="vv-maal"></div>' +
      '<p class="rv-merk">Trykk i en rute for å skrive om teksten. Fjern avkrysningen for kriterier du ikke vil ha med.</p>' +
      '<div class="sg-tabell-wrap" tabindex="0" role="region" aria-label="Kjennetegn"><table class="vv-tabell" id="vv-tabell"></table></div>' +
      '<p class="mu-knapper"><button type="button" class="knapp" id="vv-nyrad">＋ Legg til kriterium</button><button type="button" class="knapp hoved" id="vv-word">📋 Kopier til Word</button><button type="button" class="knapp" id="vv-tekst">📄 Kopier som tekst</button><button type="button" class="knapp" id="vv-skriv">🖨️ Skriv ut</button></p><p class="rv-merk" id="vv-status" role="status"></p>' +
      '<details class="vv-om"><summary>Om kjennetegn på måloppnåelse</summary><p>Kjennetegn beskriver hva som skiller lav, middels og høy kompetanse i en bestemt oppgave. Del dem med elevene <em>før</em> de begynner, så vet de hva som er viktig – og bruk dem i tilbakemeldingen etterpå. La gjerne elevene være med og formulere kjennetegnene, og bruk egenvurderingskolonnen før innlevering.</p></details>';
    $("vv-type").addEventListener("change", () => { if (endret && !confirm("Bytte oppgavetype? Endringene du har gjort i tabellen, forsvinner.")) { $("vv-type").value = type.id; return; } velgType($("vv-type").value); });
    $("vv-tema").addEventListener("change", hentMaal);
    $("vv-niva").addEventListener("change", tegnTabell);
    $("vv-egen").addEventListener("change", tegnTabell);
    $("vv-nyrad").addEventListener("click", () => { rader.push({ k: type.sprak === "en" ? "New criterion" : "Nytt kriterium", c: ["", "", ""], med: true }); endret = true; tegnTabell(); const c = document.querySelectorAll('#vv-tabell [data-r="' + (rader.length - 1) + '"][data-c="k"]')[0]; if (c) { c.focus(); document.getSelection().selectAllChildren(c); } });
    $("vv-tabell").addEventListener("input", e => { const c = e.target.closest("[data-r]"); if (!c) return; const r = rader[c.dataset.r]; if (c.dataset.c === "k") r.k = c.innerText.trim(); else r.c[+c.dataset.c] = c.innerText.trim(); endret = true; });
    $("vv-tabell").addEventListener("change", e => { const i = e.target.dataset.med; if (i != null) { rader[i].med = e.target.checked; e.target.closest("tr").classList.toggle("vv-av", !e.target.checked); } });
    $("vv-tabell").addEventListener("click", e => { const b = e.target.closest("[data-slett]"); if (b) { rader.splice(+b.dataset.slett, 1); endret = true; tegnTabell(); } });
    $("vv-maal").addEventListener("change", e => { const i = e.target.dataset.m; if (i != null) maal[i].med = e.target.checked; });
    $("vv-word").addEventListener("click", kopierWord);
    $("vv-tekst").addEventListener("click", kopierTekst);
    $("vv-skriv").addEventListener("click", skrivUt);
    velgType(typer[0].id);
  }
  function velgType(id) {
    type = V().kjennetegn.find(t => t.id === id); endret = false; maal = [];
    rader = type.kriterier.map(([k, a, b, c]) => ({ k, c: [a, b, c], med: true }));
    const en = type.sprak === "en";
    $("vv-niva").innerHTML = V().nivaaer[type.sprak].map((n, i) => '<option value="' + i + '">' + esc(n[0]) + "</option>").join("");
    $("vv-tittel").value = (en ? "Assessment criteria – " : "Kjennetegn på måloppnåelse – ") + type.navn.toLowerCase();
    $("vv-tema").innerHTML = '<option value="">' + (en ? "– None –" : "– Ingen –") + "</option>" + (LV.temaer || []).filter(t => t.fag === type.fag).sort((a, b) => a.trinn - b.trinn || a.tittel.localeCompare(b.tittel, "nb")).map(t => '<option value="' + esc(t.id) + '">' + t.trinn + ". trinn – " + esc(t.tittel) + "</option>").join("");
    $("vv-maal").innerHTML = "";
    tegnTabell();
  }
  async function hentMaal() {
    const id = $("vv-tema").value; maal = [];
    if (!id) { $("vv-maal").innerHTML = ""; return; }
    try { LV.tema = null; await LV.lastSkript("data/temaer/" + encodeURIComponent(id) + ".js"); } catch (e) { $("vv-maal").innerHTML = '<p class="rv-feil">Fant ikke temaet.</p>'; return; }
    const t = LV.tema, en = type.sprak === "en";
    maal = (t.maal || []).map(m => ({ t: m, med: true }));
    const tittel = $("vv-tittel");
    if (/ – /.test(tittel.value)) tittel.value = tittel.value.split(" – ")[0] + " – " + t.tittel;
    $("vv-maal").innerHTML = maal.length ? '<fieldset class="vv-maalliste"><legend>' + (en ? "Learning goals – " : "Læringsmål – ") + esc(t.tittel) + "</legend>" + maal.map((m, i) => '<label><input type="checkbox" data-m="' + i + '" checked> ' + esc(m.t) + "</label>").join("") + "</fieldset>" : "";
  }
  const nivaNavn = () => V().nivaaer[type.sprak][+$("vv-niva").value || 0][1];
  function tegnTabell() {
    const en = type.sprak === "en", egen = $("vv-egen").checked, n = nivaNavn();
    $("vv-tabell").setAttribute("lang", en ? "en" : "nb");
    $("vv-tabell").innerHTML = '<caption class="skjult-visuelt">Kjennetegn</caption><thead><tr><th scope="col" class="vv-med"><span class="skjult-visuelt">Ta med</span></th><th scope="col">' + (en ? "Criterion" : "Kriterium") + "</th>" + n.map(x => '<th scope="col">' + esc(x) + "</th>").join("") + (egen ? '<th scope="col">' + (en ? "My assessment" : "Min vurdering") + "</th>" : "") + '<th scope="col"><span class="skjult-visuelt">Slett</span></th></tr></thead><tbody>' +
      rader.map((r, i) => '<tr' + (r.med ? "" : ' class="vv-av"') + '><td class="vv-med"><input type="checkbox" data-med="' + i + '"' + (r.med ? " checked" : "") + ' aria-label="Ta med ' + esc(r.k) + '"></td><th scope="row" contenteditable="true" data-r="' + i + '" data-c="k">' + esc(r.k) + "</th>" + r.c.map((c, j) => '<td contenteditable="true" data-r="' + i + '" data-c="' + j + '" aria-label="' + esc(r.k + ", " + n[j]) + '">' + esc(c) + "</td>").join("") + (egen ? '<td class="vv-egen"></td>' : "") + '<td><button type="button" class="ts-x vv-slett" data-slett="' + i + '" aria-label="Slett ' + esc(r.k) + '">×</button></td></tr>').join("") + "</tbody>";
  }
  function htmlTabell() {
    const en = type.sprak === "en", egen = $("vv-egen").checked, n = nivaNavn(), td = 'style="border:1px solid #888;padding:6px;vertical-align:top"';
    const mal = maal.filter(m => m.med);
    return "<h2>" + esc($("vv-tittel").value) + "</h2>" + (mal.length ? "<p><strong>" + (en ? "Learning goals" : "Læringsmål") + ":</strong></p><ul>" + mal.map(m => "<li>" + esc(m.t) + "</li>").join("") + "</ul>" : "") +
      '<table style="border-collapse:collapse;width:100%"><tr><th ' + td + ">" + (en ? "Criterion" : "Kriterium") + "</th>" + n.map(x => "<th " + td + ">" + esc(x) + "</th>").join("") + (egen ? "<th " + td + ">" + (en ? "My assessment" : "Min vurdering") + "</th>" : "") + "</tr>" +
      rader.filter(r => r.med).map(r => "<tr><th " + td + ">" + esc(r.k) + "</th>" + r.c.map(c => "<td " + td + ">" + esc(c) + "</td>").join("") + (egen ? "<td " + td + "></td>" : "") + "</tr>").join("") + "</table>";
  }
  function tekst() {
    const en = type.sprak === "en", n = nivaNavn(), mal = maal.filter(m => m.med);
    return $("vv-tittel").value + "\n\n" + (mal.length ? (en ? "Learning goals:\n" : "Læringsmål:\n") + mal.map(m => "• " + m.t).join("\n") + "\n\n" : "") + rader.filter(r => r.med).map(r => r.k.toUpperCase() + "\n" + r.c.map((c, j) => n[j] + ": " + c).join("\n")).join("\n\n");
  }
  const status = t => { $("vv-status").textContent = t; setTimeout(() => { $("vv-status").textContent = ""; }, 2500); };
  async function kopierWord() {
    try { await navigator.clipboard.write([new ClipboardItem({ "text/html": new Blob([htmlTabell()], { type: "text/html" }), "text/plain": new Blob([tekst()], { type: "text/plain" }) })]); status("✔ Kopiert – lim inn i Word, OneNote eller Google Docs."); }
    catch (e) { try { await navigator.clipboard.writeText(tekst()); status("✔ Kopiert som tekst (nettleseren tillot ikke tabell)."); } catch (x) { status("Kunne ikke kopiere."); } }
  }
  async function kopierTekst() { try { await navigator.clipboard.writeText(tekst()); status("✔ Kopiert."); } catch (e) { status("Kunne ikke kopiere."); } }
  function skrivUt() {
    const w = window.open("", "_blank"); if (!w) { status("Tillat sprettoppvinduer for å skrive ut."); return; }
    w.document.write('<!doctype html><html lang="' + (type.sprak === "en" ? "en" : "nb") + '"><head><meta charset="utf-8"><title>' + esc($("vv-tittel").value) + '</title><style>body{font-family:system-ui,sans-serif;margin:1.5cm;font-size:11pt}h2{font-size:15pt}th{background:#f0f0f0;text-align:left}@page{size:A4 landscape}</style></head><body>' + htmlTabell() + "<script>print()<\/script></body></html>");
    w.document.close();
  }

  // ---------- 2. Kommentarbank ----------
  function byggKommentarer() {
    $("vv-p2").innerHTML = '<div class="vv-kopp"><fieldset class="gt-modus"><legend>Språk</legend><label><input type="radio" name="vv-sprak" value="nb" checked> Norsk (samfunnsfag)</label><label><input type="radio" name="vv-sprak" value="en"> English</label></fieldset><p class="rv-merk">Trykk på en formulering for å legge den til i tilbakemeldingen. Du kan skrive om alt etterpå.</p></div>' +
      '<div class="vv-komm"><div id="vv-bank" class="vv-bank"></div><aside class="vv-skriv" aria-labelledby="vv-sh"><h2 id="vv-sh">Tilbakemeldingen</h2>' +
      '<label class="cs-felt" for="vv-k-fa"><span id="vv-l-fa">✅ Dette får du til</span><textarea id="vv-k-fa" rows="4"></textarea></label>' +
      '<label class="cs-felt" for="vv-k-jobb"><span id="vv-l-jobb">🔧 Dette kan du jobbe videre med</span><textarea id="vv-k-jobb" rows="4"></textarea></label>' +
      '<label class="cs-felt" for="vv-k-neste"><span id="vv-l-neste">👣 Neste steg</span><textarea id="vv-k-neste" rows="3"></textarea></label>' +
      '<p class="mu-knapper"><button type="button" class="knapp hoved" id="vv-kkopier">📋 Kopier</button><button type="button" class="knapp" id="vv-ktom">🗑️ Tøm</button></p><p class="rv-merk" id="vv-kstatus" role="status"></p>' +
      '<p class="rv-merk">Tips: To–tre ting eleven får til, én–to ting å jobbe med og ett konkret neste steg er ofte nok. Skriv gjerne inn et eksempel fra elevens tekst.</p></aside></div>';
    document.querySelectorAll('input[name="vv-sprak"]').forEach(r => r.addEventListener("change", () => { sprakK = r.value; tegnBank(); }));
    $("vv-bank").addEventListener("click", e => {
      const b = e.target.closest("[data-felt]"); if (!b) return;
      const f = $("vv-k-" + b.dataset.felt); f.value = (f.value.trim() ? f.value.replace(/\s*$/, "") + "\n" : "") + "• " + b.dataset.t;
      b.classList.add("vv-brukt"); b.setAttribute("aria-pressed", "true");
    });
    $("vv-kkopier").addEventListener("click", async () => {
      const en = sprakK === "en", d = [[en ? "What you do well" : "Dette får du til", "fa"], [en ? "What you can work on" : "Dette kan du jobbe videre med", "jobb"], [en ? "Next step" : "Neste steg", "neste"]];
      const t = d.filter(([, k]) => $("vv-k-" + k).value.trim()).map(([n, k]) => n + ":\n" + $("vv-k-" + k).value.trim()).join("\n\n");
      try { await navigator.clipboard.writeText(t); $("vv-kstatus").textContent = "✔ Kopiert"; } catch (e) { $("vv-kstatus").textContent = "Kunne ikke kopiere – merk teksten og kopier selv."; }
      setTimeout(() => { $("vv-kstatus").textContent = ""; }, 2000);
    });
    $("vv-ktom").addEventListener("click", () => { ["fa", "jobb", "neste"].forEach(k => { $("vv-k-" + k).value = ""; }); document.querySelectorAll(".vv-brukt").forEach(b => { b.classList.remove("vv-brukt"); b.setAttribute("aria-pressed", "false"); }); });
    tegnBank();
  }
  function tegnBank() {
    const en = sprakK === "en";
    $("vv-sh").textContent = en ? "Feedback" : "Tilbakemeldingen";
    $("vv-l-fa").textContent = "✅ " + (en ? "What you do well" : "Dette får du til");
    $("vv-l-jobb").textContent = "🔧 " + (en ? "What you can work on" : "Dette kan du jobbe videre med");
    $("vv-l-neste").textContent = "👣 " + (en ? "Next step" : "Neste steg");
    ["fa", "jobb", "neste"].forEach(k => $("vv-k-" + k).setAttribute("lang", en ? "en" : "nb"));
    const knapp = (t, f) => '<button type="button" class="vv-frase vv-' + f + '" data-felt="' + f + '" data-t="' + esc(t) + '" aria-pressed="false">' + esc(t) + "</button>";
    $("vv-bank").setAttribute("lang", en ? "en" : "nb");
    $("vv-bank").innerHTML = V().kommentarer[sprakK].map((k, i) => '<details class="vv-kat"' + (i === 0 ? " open" : "") + '><summary><span aria-hidden="true">' + k.ikon + "</span> " + esc(k.navn) + "</summary>" +
      '<div class="vv-kol"><h3>✅ ' + (en ? "Does well" : "Får til") + "</h3>" + k.fa.map(t => knapp(t, "fa")).join("") + "</div>" +
      '<div class="vv-kol"><h3>🔧 ' + (en ? "Work on" : "Jobbe videre med") + "</h3>" + k.jobb.map(t => knapp(t, "jobb")).join("") + "</div>" +
      '<div class="vv-kol"><h3>👣 ' + (en ? "Next step" : "Neste steg") + "</h3>" + k.neste.map(t => knapp(t, "neste")).join("") + "</div></details>").join("");
  }

  document.addEventListener("DOMContentLoaded", side);
})();
