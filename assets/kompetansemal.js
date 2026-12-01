/* =========================================================
   Les verden – Kompetansemålkart (kompetansemal.html)
   Viser alle kompetansemålene etter 10. trinn i samfunnsfag og
   engelsk (LK20, gjelder fra 1.8.2026) som et kart:
   - fliser som viser hvor mye innhold hvert mål har (ser hull raskt)
   - hvert mål med full ordlyd og innholdet sortert på trinn
   - utskrift og kopiering som tabell (til årsplan / fagplan)
   Koblingene er forslag fra Les verden (data/kompetansemal.js).
   kompetansemal.html?fag=engelsk&vis=alt&trinn=9&mal=e5
   Ingenting lagres.
   ========================================================= */
(function () {
  const LV = window.LV;
  const $ = id => document.getElementById(id);
  const esc = s => LV.esc(String(s == null ? "" : s));
  const S = { fag: "samfunnsfag", vis: "tema", trinn: "", hull: false, q: "" };
  let R = [];

  function niva(n) { return n === 0 ? 0 : n <= 2 ? 1 : n <= 5 ? 2 : 3; }
  const NIVA = ["Ikke dekket", "Lite (1–2)", "Noe (3–5)", "Godt dekket (6+)"];

  function side() {
    document.title = "Kompetansemålkart – " + (LV.config ? LV.config.navn : "Les verden");
    if (!LV.kompetansemal || !LV.planRessurser) { $("innhold").innerHTML = '<p class="melding">Fant ikke kompetansemålene.</p>'; return; }
    R = LV.planRessurser.lag();
    const p = new URLSearchParams(location.search);
    if (p.get("fag") === "engelsk") S.fag = "engelsk";
    if (p.get("vis") === "alt") S.vis = "alt";
    if (/^(8|9|10)$/.test(p.get("trinn") || "")) S.trinn = p.get("trinn");
    $("innhold").innerHTML = '<nav class="brodsmuler" aria-label="Brødsmuler"><a href="index.html">Forside</a> › <a href="laerer.html">For lærere</a> › Kompetansemålkart</nav>' +
      '<header class="sidehode"><p class="overlinje">For lærere · planlegge</p><h1>🗺️ Kompetansemålkart</h1><p class="ingress">Alle kompetansemålene etter 10. trinn i samfunnsfag og engelsk, med innholdet på Les verden som passer til hvert mål. Fargene viser hvor godt hvert mål er dekket, så du ser raskt hvor det er hull. Koblingene er forslag – du vurderer selv hvilke mål du arbeider med.</p></header>' +
      '<div class="pm-faner lk-faner" role="tablist" aria-label="Fag">' + ["samfunnsfag", "engelsk"].map(f => '<button type="button" role="tab" class="pm-fane" id="lk-fane-' + f + '" data-fag="' + f + '" aria-selected="' + (S.fag === f) + '" aria-controls="lk-innhold"' + (S.fag === f ? "" : ' tabindex="-1"') + ">" + (f === "engelsk" ? "🇬🇧 Engelsk" : "🌍 Samfunnsfag") + "</button>").join("") + "</div>" +
      '<div id="lk-innhold" role="tabpanel" aria-labelledby="lk-fane-' + S.fag + '">' +
      '<div class="lk-filter">' +
      '<label class="cs-felt" for="lk-vis">Vis<select id="lk-vis"><option value="tema">Bare temaer</option><option value="alt">Alt innhold (temaer, tekster, filmer, verktøy)</option></select></label>' +
      '<label class="cs-felt" for="lk-trinn">Trinn<select id="lk-trinn"><option value="">Alle trinn</option><option value="8">8. trinn</option><option value="9">9. trinn</option><option value="10">10. trinn</option></select></label>' +
      '<label class="cs-felt" for="lk-q">Søk i målene<input type="search" id="lk-q" placeholder="For eksempel konflikt eller uttale"></label>' +
      '<label class="cs-avkryss lk-hull"><input type="checkbox" id="lk-hullvalg"> Bare mål med lite innhold</label></div>' +
      '<p class="rv-merk" id="lk-plan"></p>' +
      '<section aria-labelledby="lk-h-kart"><h2 id="lk-h-kart">Kartet</h2><ul class="lk-forklaring" aria-label="Fargeforklaring">' + NIVA.map((n, i) => '<li><span class="lk-prikk lk-n' + i + '" aria-hidden="true"></span>' + n + "</li>").join("") + '</ul><ul class="lk-kart" id="lk-kart"></ul><p class="rv-merk lk-status" id="lk-status" role="status"></p></section>' +
      '<section aria-labelledby="lk-h-mal"><div class="lk-malhode"><h2 id="lk-h-mal">Målene</h2><p class="mu-knapper"><button type="button" class="knapp liten" id="lk-apne">Åpne alle</button><button type="button" class="knapp liten" id="lk-lukk">Lukk alle</button><button type="button" class="knapp liten" id="lk-skriv">🖨️ Skriv ut tabell</button><button type="button" class="knapp liten" id="lk-kopier">📋 Kopier som tabell</button><button type="button" class="knapp liten" id="lk-lenke">🔗 Kopier lenke</button></p></div>' +
      '<div id="lk-mal"></div></section></div>';

    $("lk-vis").value = S.vis; $("lk-trinn").value = S.trinn;
    document.querySelector(".lk-faner").addEventListener("click", e => { const b = e.target.closest("[data-fag]"); if (b) velgFag(b.dataset.fag); });
    document.querySelector(".lk-faner").addEventListener("keydown", e => { if (/^Arrow(Left|Right)$/.test(e.key)) { e.preventDefault(); const n = S.fag === "engelsk" ? "samfunnsfag" : "engelsk"; velgFag(n); $("lk-fane-" + n).focus(); } });
    $("lk-vis").addEventListener("change", () => { S.vis = $("lk-vis").value; tegn(); });
    $("lk-trinn").addEventListener("change", () => { S.trinn = $("lk-trinn").value; tegn(); });
    $("lk-q").addEventListener("input", () => { S.q = $("lk-q").value.trim().toLowerCase(); tegn(); });
    $("lk-hullvalg").addEventListener("change", () => { S.hull = $("lk-hullvalg").checked; tegn(); });
    $("lk-apne").addEventListener("click", () => document.querySelectorAll(".lk-maldel").forEach(d => { d.open = true; }));
    $("lk-lukk").addEventListener("click", () => document.querySelectorAll(".lk-maldel").forEach(d => { d.open = false; }));
    $("lk-skriv").addEventListener("click", () => { if (!LV.ark.skrivUt("Kompetansemål – " + K().navn, tabell(true), "@page{size:A4 landscape;margin:1cm}table{border-collapse:collapse;width:100%;font-size:9pt}th,td{border:1px solid #888;padding:3px 5px;vertical-align:top;text-align:left}th{background:#eef3f6}td ul{margin:0;padding-left:1em}tr{break-inside:avoid}.lk-t-mal{width:30%}")) $("lk-status").textContent = "Tillat sprettoppvinduer for å skrive ut."; });
    $("lk-kopier").addEventListener("click", e => LV.ark.kopier(e.currentTarget, tabellTekst(), tabell(false)));
    $("lk-lenke").addEventListener("click", e => LV.ark.kopier(e.currentTarget, LV.ark.lenke(adresse())));
    tegn();
    const m = p.get("mal");
    if (m && $("mal-" + m)) { $("mal-" + m).open = true; setTimeout(() => $("mal-" + m).scrollIntoView(), 50); }
  }

  const K = () => LV.kompetansemal[S.fag];
  function adresse() {
    const p = new URLSearchParams();
    if (S.fag === "engelsk") p.set("fag", "engelsk");
    if (S.vis === "alt") p.set("vis", "alt");
    if (S.trinn) p.set("trinn", S.trinn);
    return "kompetansemal.html" + (p.toString() ? "?" + p : "");
  }
  function velgFag(f) {
    S.fag = f;
    document.querySelectorAll(".lk-faner [data-fag]").forEach(b => { const a = b.dataset.fag === f; b.setAttribute("aria-selected", a); b.tabIndex = a ? 0 : -1; });
    $("lk-innhold").setAttribute("aria-labelledby", "lk-fane-" + f);
    tegn();
  }

  // Innholdet som hører til et mål, delt på trinn
  function innhold(malId) {
    return R.filter(r => r.mal.includes(malId) && (S.vis === "alt" || r.type === "tema") && (!S.trinn || r.trinn.includes(+S.trinn)));
  }
  function perTrinn(liste) {
    const ut = { 8: [], 9: [], 10: [], alle: [] };
    liste.forEach(r => { if (r.trinn.length >= 3) ut.alle.push(r); else r.trinn.forEach(t => ut[t] && ut[t].push(r)); });
    return ut;
  }
  function synligeMal() {
    return K().mal.map(m => ({ m: m, r: innhold(m.id) })).filter(x => (!S.hull || x.r.length <= 2) && (!S.q || (x.m.tekst + " " + x.m.kort + " " + x.m.id).toLowerCase().includes(S.q)));
  }

  function tegn() {
    history.replaceState(null, "", adresse());
    const k = K(), synlige = synligeMal(), T = LV.planRessurser.typer;
    $("lk-plan").innerHTML = "Læreplan i " + esc(k.navn.toLowerCase()) + " (" + esc(k.kode) + "), gjelder fra " + esc(k.gjelder) + '. <a href="' + esc(k.url) + '" target="_blank" rel="noopener">Se læreplanen hos Udir ↗</a>';
    const hull = k.mal.filter(m => innhold(m.id).length === 0).length;
    $("lk-kart").innerHTML = synlige.map(({ m, r }) => '<li><a class="lk-flis lk-n' + niva(r.length) + '" href="#mal-' + m.id + '" data-mal="' + m.id + '"><span class="lk-id">' + m.id.toUpperCase() + '</span><span class="lk-kort">' + esc(m.kort) + '</span><span class="lk-tall">' + r.length + '<span class="skjult-visuelt"> ressurser – ' + NIVA[niva(r.length)].toLowerCase() + "</span></span></a></li>").join("") || '<li class="rv-merk">Ingen mål passer søket.</li>';
    $("lk-kart").onclick = e => { const a = e.target.closest("[data-mal]"); if (!a) return; e.preventDefault(); const d = $("mal-" + a.dataset.mal); d.open = true; d.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" }); d.querySelector("summary").focus(); };
    $("lk-mal").innerHTML = synlige.map(({ m, r }) => {
      const pt = perTrinn(r), kol = S.trinn ? [S.trinn, "alle"] : ["8", "9", "10", "alle"];
      return '<details class="lk-maldel" id="mal-' + m.id + '"><summary><span class="lk-prikk lk-n' + niva(r.length) + '" aria-hidden="true"></span><span class="lk-id">' + m.id.toUpperCase() + '</span> <strong>' + esc(m.kort) + '</strong><span class="lk-sum">' + ["8", "9", "10"].filter(t => !S.trinn || t === S.trinn).map(t => t + ".: " + pt[t].length).join(" · ") + (pt.alle.length ? " · alle: " + pt.alle.length : "") + "</span></summary>" +
        '<div class="lk-malinnhold"><p class="lk-ordlyd">«' + esc(m.tekst) + "»</p>" +
        (r.length ? '<div class="lk-trinn">' + kol.filter(t => pt[t].length).map(t => '<div><h3>' + (t === "alle" ? "Alle trinn" : t + ". trinn") + '</h3><ul>' + pt[t].map(x => '<li><a href="' + esc(x.url) + '"' + (x.en ? ' lang="en"' : "") + '><span aria-hidden="true">' + T[x.type].ikon + "</span> " + esc(x.tittel) + "</a></li>").join("") + "</ul></div>").join("") + "</div>"
          : '<p class="lk-ingen">Ingen ' + (S.vis === "tema" ? "temaer" : "ressurser") + (S.trinn ? " på " + S.trinn + ". trinn" : "") + " er koblet til dette målet ennå." + (S.vis === "tema" ? ' Prøv «Alt innhold».' : "") + "</p>") +
        '<p class="lk-videre"><a href="planlegger.html?modus=finn&amp;fag=' + S.fag + "&amp;mal=" + m.id + (S.trinn ? "&amp;trinn=" + S.trinn : "") + '">Finn og sett sammen innhold i Planleggeren →</a></p></div></details>';
    }).join("");
    const trinnHull = S.trinn ? [] : k.mal.filter(m => { const pt = perTrinn(innhold(m.id)); return !pt.alle.length && ["8", "9", "10"].some(t => !pt[t].length); });
    $("lk-status").textContent = (hull ? hull + " av " + k.mal.length + " mål har ingen " + (S.vis === "tema" ? "temaer" : "ressurser") + (S.trinn ? " på " + S.trinn + ". trinn" : "") + "." : "Alle " + k.mal.length + " målene har innhold" + (S.trinn ? " på " + S.trinn + ". trinn" : "") + ".") +
      (trinnHull.length ? " " + trinnHull.length + " mål mangler innhold på minst ett trinn: " + trinnHull.map(m => m.id.toUpperCase()).join(", ") + "." : "");
  }

  function tabell(medTittel) {
    const kol = S.trinn ? [S.trinn] : ["8", "9", "10"], alt = S.vis === "alt";
    return (medTittel ? "<h1>Kompetansemål i " + esc(K().navn.toLowerCase()) + " – innhold på Les verden</h1><p>" + esc(K().kode) + ", gjelder fra " + esc(K().gjelder) + ". Koblingene er forslag." + (S.vis === "tema" ? " Bare temaer." : "") + "</p>" : "") +
      '<table><thead><tr><th class="lk-t-mal">Kompetansemål</th>' + kol.map(t => "<th>" + t + ". trinn</th>").join("") + (alt ? "<th>Alle trinn</th>" : "") + "</tr></thead><tbody>" +
      synligeMal().map(({ m, r }) => { const pt = perTrinn(r); return "<tr><td><b>" + m.id.toUpperCase() + " " + esc(m.kort) + "</b><br>" + esc(m.tekst) + "</td>" + kol.concat(alt ? ["alle"] : []).map(t => "<td>" + (pt[t].length ? "<ul>" + pt[t].map(x => "<li>" + esc(x.tittel) + "</li>").join("") + "</ul>" : "–") + "</td>").join("") + "</tr>"; }).join("") + "</tbody></table>";
  }
  function tabellTekst() {
    const kol = S.trinn ? [S.trinn] : ["8", "9", "10"], alt = S.vis === "alt";
    return ["Kompetansemål"].concat(kol.map(t => t + ". trinn"), alt ? ["Alle trinn"] : []).join("\t") + "\n" +
      synligeMal().map(({ m, r }) => { const pt = perTrinn(r); return [m.id.toUpperCase() + " " + m.kort + ": " + m.tekst].concat(kol.concat(alt ? ["alle"] : []).map(t => pt[t].map(x => x.tittel).join("; ") || "–")).join("\t"); }).join("\n");
  }

  document.addEventListener("DOMContentLoaded", side);
})();
