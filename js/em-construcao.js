/* ==========================================================
   Site da Gal | página em obras
   - textos desta página nos 4 idiomas (acompanha o globo do main.js)
   - contagem regressiva e volta automática pro index
   - botão "Ficar aqui" cancela a volta
   ========================================================== */

(function () {
  "use strict";

  var HOME = "index.html";
  var SECONDS = 10;

  var texts = {
    "pt-BR": {
      "title": "Gal | Página em obras",
      "title.small": "Página em",
      "title.big": "OBRAS",
      "lead": "Essa página ainda não está terminada, ou não foi liberada para o público geral!",
      "count": "Voltando ao início em {s}s...",
      "btn.home": "Voltar ao início",
      "btn.stay": "Ficar aqui",
      "status": "Tudo bem, você fica por aqui. A volta automática foi cancelada."
    },
    "en": {
      "title": "Gal | Page under work",
      "title.small": "Page under",
      "title.big": "WORKS",
      "lead": "This page isn't finished yet, or hasn't been released to the general public!",
      "count": "Going back to the home page in {s}s...",
      "btn.home": "Back to home",
      "btn.stay": "Stay here",
      "status": "All good, you can stay. The automatic redirect was cancelled."
    },
    "es": {
      "title": "Gal | Página en obras",
      "title.small": "Página en",
      "title.big": "OBRAS",
      "lead": "¡Esta página todavía no está terminada o no se ha publicado para el público en general!",
      "count": "Volviendo al inicio en {s}s...",
      "btn.home": "Volver al inicio",
      "btn.stay": "Quedarme aquí",
      "status": "Todo bien, puedes quedarte. Se canceló la vuelta automática."
    },
    "gl": {
      "title": "Gal | Páxina en obras",
      "title.small": "Páxina en",
      "title.big": "OBRAS",
      "lead": "Esta páxina aínda non está rematada, ou non foi liberada para o público xeral!",
      "count": "Volvendo ao inicio en {s}s...",
      "btn.home": "Volver ao inicio",
      "btn.stay": "Quedar aquí",
      "status": "Todo ben, podes quedar. Cancelouse a volta automática."
    }
  };

  var countEl = document.getElementById("cons-count");
  var barEl = document.getElementById("cons-bar");
  var stayBtn = document.getElementById("cons-stay");
  var statusEl = document.getElementById("cons-status");

  var remaining = SECONDS;
  var timer = null;
  var cancelled = false;

  function currentDict() {
    var lang = document.documentElement.lang;
    return texts[lang] || texts["pt-BR"];
  }

  function renderCount() {
    countEl.textContent = currentDict().count.replace("{s}", remaining);
  }

  /* aplica os textos no idioma atual */
  function applyTexts() {
    var dict = currentDict();

    document.title = dict.title;

    document.querySelectorAll("[data-cons]").forEach(function (el) {
      var key = el.getAttribute("data-cons");
      if (dict[key] !== undefined) el.textContent = dict[key];
    });

    if (cancelled) {
      statusEl.textContent = dict.status;
    } else {
      renderCount();
    }
  }

  /* contagem regressiva */
  function tick() {
    remaining -= 1;
    barEl.style.transform = "scaleX(" + Math.max(remaining, 0) / SECONDS + ")";
    renderCount();

    if (remaining <= 0) {
      clearInterval(timer);
      window.location.href = HOME;
    }
  }

  function startCountdown() {
    renderCount();
    /* começa a encolher a barra no próximo frame, pra animação rodar */
    requestAnimationFrame(function () {
      barEl.style.transform = "scaleX(" + (SECONDS - 1) / SECONDS + ")";
    });
    timer = setInterval(tick, 1000);
  }

  function cancelCountdown() {
    cancelled = true;
    clearInterval(timer);
    countEl.hidden = true;
    barEl.parentNode.hidden = true;
    stayBtn.hidden = true;
    statusEl.textContent = currentDict().status;
  }

  stayBtn.addEventListener("click", cancelCountdown);

  /* o main.js troca o atributo lang do <html> quando muda o idioma:
     acompanhamos isso pra traduzir os textos desta página também */
  new MutationObserver(applyTexts).observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["lang"]
  });

  applyTexts();
  startCountdown();
})();