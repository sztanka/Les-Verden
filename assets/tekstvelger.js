/* =========================================================
   Les verden – felles tekstvelger for Markeringstusjen og Korlesing.
   Velg en ferdig tekst (fra Finn beviset, data/bevis.js), lim inn
   en egen tekst, eller åpne en tekst som læreren har delt som lenke
   (#t=…). Teksten ligger i selve lenken – ingenting lagres.
   Tekstobjekt: { tittel, sp: "nb"|"en", avsnitt: [streng, …] }
   ========================================================= */
(function () {
  const LV = window.LV = window.LV || {};
  const esc = s => LV.esc(String(s == null ? "" : s));
  const b64 = u8 => { let bin = ""; for (let i = 0; i < u8.length; i += 8000) bin += String.fromCharCode.apply(null, u8.subarray(i, i + 8000)); return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, ""); };
  const fraB64 = s => Uint8Array.from(atob(s.replace(/-/g, "+").replace(/_/g, "/")), c => c.charCodeAt(0));

  async function pakk(obj) {
    const raw = new TextEncoder().encode(JSON.stringify(obj));
    if (window.CompressionStream) {
      const st = new Blob([raw]).stream().pipeThrough(new CompressionStream("deflate-raw"));
      return "z" + b64(new Uint8Array(await new Response(st).arrayBuffer()));
    }
    return "u" + b64(raw);
  }
  async function pakkUt(s) {
    const u8 = fraB64(s.slice(1));
    const t = s[0] === "z" ? await new Response(new Blob([u8]).stream().pipeThrough(new DecompressionStream("deflate-raw"))).text() : new TextDecoder().decode(u8);
    const o = JSON.parse(t);
    return rens({ tittel: o.t, sp: o.sp, avsnitt: o.a });
  }
  function rens(o) {
    return { tittel: String(o.tittel || "Tekst").slice(0, 120), sp: o.sp === "en" ? "en" : "nb", avsnitt: (Array.isArray(o.avsnitt) ? o.avsnitt : []).map(a => String(a).replace(/\s+/g, " ").trim()).filter(Boolean).slice(0, 80).map(a => a.slice(0, 4000)) };
  }
  const fraRaa = (tittel, sp, raa) => rens({ tittel: tittel || "Min tekst", sp: sp, avsnitt: String(raa).replace(/\r/g, "").split(/\n\s*\n/) });
  function ferdige() {
    return (LV.bevis || []).map(b => ({ id: b.id, ikon: b.ikon, trinn: b.trinn, tittel: b.tittel, sp: b.sp, ingress: b.ingress, avsnitt: b.tekst.map(a => a.join(" ")) }));
  }
  async function fraAdresse() {
    const q = new URLSearchParams(location.search);
    if (location.hash.startsWith("#t=")) return pakkUt(location.hash.slice(3));
    if (q.get("tekst")) { const f = ferdige().find(x => x.id === q.get("tekst")); if (f) return f; }
    return null;
  }

  // Tegner velgeren i elementet «rot». o: { side: "markering.html", knapp: "Start", velg: tekst => … }
  function velger(rot, o) {
    const id = "tv" + Math.random().toString(36).slice(2, 6);
    rot.innerHTML = '<h2 id="' + id + '-h">Velg en tekst</h2><ul class="fo-liste tv-ferdige">' + ferdige().map(t =>
      '<li><button type="button" class="fo-kort tv-kort" data-tekst="' + t.id + '" style="--fo-a:var(--' + (t.sp === "en" ? "engelsk" : "samfunnsfag") + ')"><span class="fo-kort-topp"><span class="fo-ikon" aria-hidden="true">' + t.ikon + "</span><span>" + (t.sp === "en" ? "Engelsk" : "Samfunnsfag") + " · " + t.trinn + '. trinn</span></span><strong' + (t.sp === "en" ? ' lang="en"' : "") + ">" + esc(t.tittel) + "</strong><span" + (t.sp === "en" ? ' lang="en"' : "") + ">" + esc(t.ingress) + "</span></button></li>").join("") + "</ul>" +
      '<details class="tv-egen"' + (o.aapen ? " open" : "") + '><summary>📋 Bruk din egen tekst</summary>' +
      '<div class="tv-skjema"><label for="' + id + '-t">Tittel</label><input type="text" id="' + id + '-t" class="cs-felt" maxlength="120">' +
      '<span id="' + id + '-sl">Språk</span><span class="kk-segment" role="group" aria-labelledby="' + id + '-sl"><button type="button" data-tvsp="nb" aria-pressed="true">Norsk</button><button type="button" data-tvsp="en" aria-pressed="false">Engelsk</button></span>' +
      '<label for="' + id + '-x">Tekst – lag tomme linjer mellom avsnittene</label><textarea id="' + id + '-x" class="cs-felt" rows="8"></textarea>' +
      '<div class="mu-knapper"><button type="button" class="knapp hoved" data-tv="bruk">' + esc(o.knapp || "Bruk teksten") + '</button><button type="button" class="knapp" data-tv="lenke">🔗 Kopier lenke til elevene</button></div>' +
      '<p class="kk-melding" role="status" id="' + id + '-m"></p>' +
      '<p class="tv-merk">Teksten ligger i selve lenken. Ingenting lagres på nettstedet. Bruk bare tekster du har lov til å dele med elevene.</p></div></details>';
    let sp = "nb";
    rot.onclick = async e => {
      const k = e.target.closest("[data-tekst]");
      if (k) { const t = ferdige().find(x => x.id === k.dataset.tekst); if (t) o.velg(t); return; }
      const s = e.target.closest("[data-tvsp]");
      if (s) { sp = s.dataset.tvsp; rot.querySelectorAll("[data-tvsp]").forEach(x => x.setAttribute("aria-pressed", x === s)); return; }
      const b = e.target.closest("[data-tv]"); if (!b) return;
      const t = fraRaa(document.getElementById(id + "-t").value.trim(), sp, document.getElementById(id + "-x").value), m = document.getElementById(id + "-m");
      if (!t.avsnitt.length) { m.textContent = "Lim inn en tekst først."; return; }
      if (b.dataset.tv === "bruk") { o.velg(t); return; }
      const url = location.origin + location.pathname.replace(/[^/]*$/, "") + o.side + "#t=" + await pakk({ t: t.tittel, sp: t.sp, a: t.avsnitt });
      try { await navigator.clipboard.writeText(url); m.textContent = "Lenken er kopiert (" + url.length + " tegn). Lim den inn der elevene finner den."; }
      catch (x) { m.textContent = "Kunne ikke kopiere automatisk. Kopier lenken: " + url; }
    };
  }
  LV.tekstvelger = { velger: velger, fraAdresse: fraAdresse, pakk: pakk, ferdige: ferdige };
})();
