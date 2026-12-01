/* =========================================================
   Les verden – felles hjelpefunksjoner for lærerark
   Brukes av Vikarmappe, Ukebrev og Forventningsplakat.
   - LV.ark.lagre(filnavn, data): laster ned et utkast som .json-fil
   - LV.ark.apne(type, ferdig): åpner et utkast fra fil (velges av brukeren)
   - LV.ark.skrivUt(tittel, html, css): åpner et utskriftsvindu
   - LV.ark.kopier(knapp, tekst, html): kopierer til utklippstavla
   Ingenting lagres i nettleseren. Utkastet ligger bare i filen
   brukeren selv laster ned.
   ========================================================= */
(function () {
  const LV = window.LV;
  const MERKE = "les-verden-ark";

  function lagre(filnavn, type, data) {
    const blob = new Blob([JSON.stringify({ merke: MERKE, type: type, lagret: new Date().toISOString(), data: data }, null, 1)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = filnavn.replace(/[^\wæøåÆØÅ .-]+/g, "").trim().replace(/\s+/g, "-") + ".json";
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  }

  function apne(type, ferdig, feil) {
    const inp = document.createElement("input");
    inp.type = "file"; inp.accept = ".json,application/json";
    inp.addEventListener("change", () => {
      const f = inp.files && inp.files[0]; if (!f) return;
      if (f.size > 500000) { feil && feil("Filen er for stor."); return; }
      const r = new FileReader();
      r.onload = () => {
        try {
          const o = JSON.parse(r.result);
          if (!o || o.merke !== MERKE || o.type !== type) throw new Error("feil type");
          ferdig(o.data || {});
        } catch (e) { feil && feil("Filen er ikke et utkast fra denne siden."); }
      };
      r.readAsText(f);
    });
    inp.click();
  }

  function skrivUt(tittel, html, css) {
    const w = window.open("", "_blank");
    if (!w) return false;
    w.document.write('<!doctype html><html lang="nb"><head><meta charset="utf-8"><title>' + LV.esc(tittel) + "</title><style>" +
      "body{font-family:system-ui,-apple-system,'Segoe UI',sans-serif;margin:1.4cm 1.6cm;font-size:11pt;line-height:1.45;color:#111}" +
      "h1{font-size:18pt;margin:0 0 .3rem}h2{font-size:13pt;margin:1.1rem 0 .35rem;break-after:avoid}h3{font-size:11.5pt;margin:.8rem 0 .25rem}" +
      "p{margin:.25rem 0 .5rem}ul,ol{margin:.2rem 0 .6rem;padding-left:1.3rem}li{margin-bottom:.15rem}section{break-inside:avoid}" +
      "@page{margin:1.2cm}" + (css || "") + "</style></head><body>" + html + "<script>window.onload=function(){setTimeout(function(){print()},300)}<\/script></body></html>");
    w.document.close();
    return true;
  }

  async function kopier(knapp, tekst, html) {
    const opprinnelig = knapp.dataset.tekst || (knapp.dataset.tekst = knapp.textContent);
    try {
      if (html && window.ClipboardItem) await navigator.clipboard.write([new ClipboardItem({ "text/html": new Blob([html], { type: "text/html" }), "text/plain": new Blob([tekst], { type: "text/plain" }) })]);
      else await navigator.clipboard.writeText(tekst);
      knapp.textContent = "✔ Kopiert";
    } catch (e) { knapp.textContent = "Kunne ikke kopiere"; }
    setTimeout(() => { knapp.textContent = opprinnelig; }, 1800);
  }

  // Lenke til en side på Les verden (full adresse, til QR-koder og utskrift)
  const lenke = rel => new URL(rel, location.href).href;

  // ISO-ukenummer
  function uke(d) {
    d = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));
    const dag = d.getUTCDay() || 7;
    d.setUTCDate(d.getUTCDate() + 4 - dag);
    const start = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
    return { uke: Math.ceil(((d - start) / 86400000 + 1) / 7), ar: d.getUTCFullYear() };
  }
  // Mandag i en gitt ISO-uke
  function mandag(ukeNr, ar) {
    const jan4 = new Date(Date.UTC(ar, 0, 4));
    const m = new Date(jan4); m.setUTCDate(jan4.getUTCDate() - ((jan4.getUTCDay() || 7) - 1) + (ukeNr - 1) * 7);
    return m;
  }

  LV.ark = { lagre, apne, skrivUt, kopier, lenke, uke, mandag };
})();
