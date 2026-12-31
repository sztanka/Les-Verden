/* =========================================================
   Les verden – Quizduellen: buzzeren på elevens enhet (rom.html)
   Velg avatar → stor buzzer. Svaralternativer vises bare for den
   som buzzet først. Med ?vert=PIN i lenken blir enheten i stedet
   programlederens fjernkontroll (fasit + Riktig/Feil).
   ========================================================= */
(function () {
  const LV = window.LV;
  const esc = s => LV.esc(String(s == null ? "" : s));
  const FORMER = ["▲", "◆", "●", "■"];
  let lydCtx = null, minAvatar = "", erVert = false, sisteSporsmal = null, tastFn = null;

  function pip(f, varighet) {
    try {
      lydCtx = lydCtx || new (window.AudioContext || window.webkitAudioContext)();
      if (lydCtx.state === "suspended") lydCtx.resume();
      const o = lydCtx.createOscillator(), g = lydCtx.createGain(), t = lydCtx.currentTime;
      o.type = "square"; o.frequency.value = f; g.gain.setValueAtTime(0.08, t); g.gain.exponentialRampToValueAtTime(0.0001, t + varighet);
      o.connect(g).connect(lydCtx.destination); o.start(t); o.stop(t + varighet + 0.02);
    } catch (e) { /* ingen lyd */ }
  }
  const vibrer = ms => { try { if (navigator.vibrate) navigator.vibrate(ms); } catch (e) { /* ignorer */ } };
  const topp = (kat, verdi, dobbel) => '<p class="qdk-topp">' + esc(kat || "") + (verdi ? " · <strong>" + (dobbel ? "🎁 " : "") + verdi + " poeng</strong>" : "") + "</p>";
  const meg = () => minAvatar ? '<p class="qdk-meg" aria-hidden="true">' + minAvatar + "</p>" : "";
  function settTast(fn) { if (tastFn) document.removeEventListener("keydown", tastFn); tastFn = fn; if (fn) document.addEventListener("keydown", fn); }

  function buzzer(el, send, aktiv, tekst) {
    el.innerHTML = (sisteSporsmal ? topp(sisteSporsmal.kat, sisteSporsmal.verdi, sisteSporsmal.dobbel) + '<p class="qdk-sporsmal"' + (sisteSporsmal.en ? ' lang="en"' : "") + ">" + esc(sisteSporsmal.s) + "</p>" : "") +
      '<button type="button" class="qdk-buzzer' + (aktiv ? " qdk-klar" : "") + '" id="qdk-buzz"' + (aktiv ? "" : " disabled") + '><span>' + (aktiv ? "BUZZ!" : "⏳") + "</span></button>" +
      '<p class="qdk-status" role="status">' + esc(tekst) + "</p>" + meg();
    if (!aktiv) { settTast(null); return; }
    let sendt = false;
    const trykk = e => { if (e) e.preventDefault(); if (sendt) return; sendt = true; send({ t: "buzz" }); pip(220, 0.25); vibrer(80); const b = el.querySelector("#qdk-buzz"); if (b) { b.disabled = true; b.classList.add("qdk-trykket"); } };
    el.querySelector("#qdk-buzz").addEventListener("pointerdown", trykk);
    el.querySelector("#qdk-buzz").addEventListener("keydown", e => { if (e.key === "Enter") trykk(e); });
    settTast(e => { if (e.key === " ") trykk(e); });
  }

  // ---------- Programlederens fjernkontroll ----------
  function vertsvisning(d, el, send) {
    const knapp = (id, tekst, kl, av) => '<button type="button" class="qdk-v ' + (kl || "") + '" data-v="' + id + '"' + (av ? " disabled" : "") + ">" + tekst + "</button>";
    let html = '<p class="qdk-vert-merke">🎙️ Programleder</p>';
    if (d.fase === "brett") {
      html += "<p>" + (d.velger ? "<strong>" + esc(d.velger) + "</strong> velger neste rute." : "Velg en rute:") + "</p>" +
        '<div class="qdk-minibrett" style="--kol:' + d.brett.length + '">' + d.brett.map(k => '<div class="qdk-minikat">' + esc(k.navn) + "</div>").join("") +
        Array.from({ length: Math.max(...d.brett.map(k => k.ruter.length)) }, (_, r) => d.brett.map((k, ki) => { const x = k.ruter[r]; return x ? '<button type="button" class="qdk-minirute" data-k="' + ki + '" data-r="' + r + '"' + (x.brukt ? " disabled" : "") + ">" + (x.brukt ? "" : x.verdi) + "</button>" : "<span></span>"; }).join("")).join("") + "</div>" +
        knapp("avslutt", "🏆 Avslutt og kår vinneren", "", false);
    } else {
      html += topp(d.kat, d.verdi) + '<p class="qdk-sporsmal">' + esc(d.s) + '</p><p class="qdk-fasit">Fasit: <strong>' + esc(d.fasit) + "</strong></p>" +
        (d.valg ? '<p class="qdk-merk">Svaralternativer – dømmes automatisk.</p>' : "") +
        '<p class="qdk-status">' + (d.fase === "lese" ? "Spillerne leser …" : d.fase === "apen" ? "🛎️ Buzzerne er åpne" : d.fase === "buzzet" ? "<strong>" + esc(d.buzzer) + "</strong> buzzet først!" : d.fase === "pause" ? "Feil – åpner igjen …" : "Svaret vises") + "</p>" +
        '<div class="qdk-vknapper">' + knapp("riktig", "✔ Riktig", "qdk-v-riktig", d.fase !== "buzzet" || d.auto) + knapp("feil", "✘ Feil", "qdk-v-feil", d.fase !== "buzzet" || d.auto) + "</div>" +
        (d.fase === "ferdig" ? knapp("brett", "Tilbake til brettet →", "qdk-v-hoved") : knapp("vis", "Vis svaret for alle", ""));
    }
    html += '<ol class="qdk-stilling">' + d.poeng.map(p => "<li>" + p.avatar + " " + esc(p.navn) + " <strong>" + p.poeng + "</strong></li>").join("") + "</ol>";
    el.innerHTML = html;
    el.querySelectorAll("[data-v]").forEach(b => b.addEventListener("click", () => {
      const v = b.dataset.v;
      if (v === "riktig" || v === "feil") send({ t: "v-dom", riktig: v === "riktig" });
      else if (v === "vis") send({ t: "v-vis" });
      else if (v === "brett") send({ t: "v-brett" });
      else if (v === "avslutt" && confirm("Avslutte runden og kåre vinneren?")) send({ t: "v-avslutt" });
      vibrer(30);
    }));
    el.querySelectorAll(".qdk-minirute").forEach(b => b.addEventListener("click", () => send({ t: "v-rute", k: +b.dataset.k, r: +b.dataset.r })));
  }

  LV.romKlient = LV.romKlient || {};
  LV.romKlient.quizduell = {
    start(el, send) {
      const pin = LV.param && LV.param("vert");
      erVert = !!pin; minAvatar = ""; sisteSporsmal = null;
      if (erVert) { send({ t: "vert", pin }); el.innerHTML = '<p class="qdk-status">Kobler til som programleder …</p>'; return; }
      el.innerHTML = '<p class="qdk-status">Kobler til Quizduellen …</p>';
    },
    melding(d, el, send) {
      if (d.t === "vert-ok") { erVert = true; el.innerHTML = '<p class="qdk-status">✅ Du styrer spillet herfra.</p>'; return; }
      if (d.t === "vert-feil") { erVert = false; el.innerHTML = '<p class="qdk-status">✘ Feil vertskode.</p>'; return; }
      if (d.t === "vert-tilstand") { vertsvisning(d, el, send); return; }
      if (erVert) return;
      if (d.t === "velg-avatar") {
        el.innerHTML = '<p class="rk-stor">🛎️ Quizduellen</p><p>Velg din avatar:</p><div class="qdk-avatarer">' + d.avatarer.map(a => '<button type="button" data-a="' + a + '">' + a + "</button>").join("") + "</div>";
        el.querySelectorAll(".qdk-avatarer button").forEach(b => b.addEventListener("click", () => { minAvatar = b.dataset.a; send({ t: "avatar", a: b.dataset.a }); pip(880, 0.1); }));
        return;
      }
      if (d.t === "valgt") { minAvatar = d.avatar; buzzer(el, send, false, "Du er med! Se på tavla – spillet starter snart."); return; }
      if (d.t === "brett") { sisteSporsmal = null; buzzer(el, send, false, (d.velger ? "Du svarte riktig – du velger neste rute! " : "") + "Du har " + d.poeng + " poeng. Vent på neste spørsmål …"); return; }
      if (d.t === "sporsmal") { sisteSporsmal = d; buzzer(el, send, false, "Les spørsmålet … gjør deg klar!"); return; }
      if (d.t === "apen") { pip(1320, 0.12); buzzer(el, send, true, "Trykk på buzzeren – eller mellomrom!"); return; }
      if (d.t === "sperret") { buzzer(el, send, false, "🔒 Du har svart på dette spørsmålet – nå får de andre prøve."); return; }
      if (d.t === "buzzet") {
        settTast(null);
        if (!d.deg) { buzzer(el, send, false, d.avatar + " " + d.navn + " var først …"); return; }
        vibrer([60, 40, 60]);
        if (d.valg) {
          el.innerHTML = topp(sisteSporsmal && sisteSporsmal.kat, d.gevinst) + '<p class="rk-stor">Du var først! Velg svar:</p><div class="rk-valg"' + (sisteSporsmal && sisteSporsmal.en ? ' lang="en"' : "") + ">" +
            d.valg.map((v, i) => v == null ? "" : '<button type="button" class="rk-alt kq-alt-' + i + '" data-pos="' + i + '"><span class="rk-form" aria-hidden="true">' + FORMER[i] + "</span><span>" + esc(v) + "</span></button>").join("") + "</div>";
          el.querySelectorAll(".rk-alt").forEach(b => b.addEventListener("click", () => { send({ t: "svar", pos: +b.dataset.pos }); el.querySelectorAll(".rk-alt").forEach(x => { x.disabled = true; x.classList.toggle("valgt", x === b); }); }));
        } else el.innerHTML = '<p class="rk-stor">🎤 Du var først!</p><p class="qdk-status">Svar høyt nå. Verdt <strong>' + d.gevinst + " poeng</strong>.</p>" + meg();
        return;
      }
      if (d.t === "resultat") {
        settTast(null);
        if (d.annen) { el.innerHTML = '<div class="rk-fasit"><p class="rk-stor">' + (d.ingen ? "Ingen fikk poeng" : "✔ " + esc(d.navn) + " svarte riktig") + '</p><p>Svar: <strong>' + esc(d.fasit) + "</strong></p><p>Du har " + d.total + " poeng.</p></div>" + meg(); return; }
        if (d.riktig) { vibrer(200); el.innerHTML = '<div class="rk-fasit rk-riktig"><p class="rk-stor">✔ Riktig!</p><p>+' + d.poeng + " poeng</p><p>Du har " + d.total + " poeng.</p></div>" + meg(); return; }
        el.innerHTML = '<div class="rk-fasit rk-feil"><p class="rk-stor">✘ Feil</p>' + (d.poeng ? "<p>" + d.poeng + " poeng</p>" : "") + "<p>De andre får prøve. Du har " + d.total + " poeng.</p></div>" + meg();
        return;
      }
      if (d.t === "slutt") {
        settTast(null);
        el.innerHTML = '<p class="rk-stor">🏁 Ferdig!</p><p class="qdk-meg">' + minAvatar + "</p><p>Du fikk <strong>" + d.total + " poeng</strong> og kom på <strong>" + d.plass + ". plass</strong> av " + d.av + ".</p>" + (d.plass <= 3 ? '<p class="rk-stor">' + ["🥇", "🥈", "🥉"][d.plass - 1] + "</p>" : "");
      }
    }
  };
})();
