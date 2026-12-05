/* ==========================================================
   Site da Gal | Sala de jogos
   Textos desta página nos 4 idiomas (acompanha o globo do main.js).
   Para trocar um texto, edite o idioma desejado abaixo.
   Os textos com data-jg-html aceitam <strong> (para o "GAL" em negrito).
   ========================================================== */

(function () {
  "use strict";

  var DEFAULT_LANG = "pt-BR";

  var texts = {
    "pt-BR": {
      "title": "Gal | Sala de jogos",
      "heading": "Sala de jogos",
      "available": "Disponível em:",
      "game1.name": "Encruzilhada",
      "game1.desc": "Teste seu conhecimento com as Palavras-cruzadas da <strong>GAL</strong>",
      "game2.name": "Em breve",
      "game2.desc": "Ansiosos por um jogo novo? Em breve, mais jogos na <strong>GAL</strong>"
    },
    "en": {
      "title": "Gal | Game room",
      "heading": "Game room",
      "available": "Available in:",
      "game1.name": "Crossroads",
      "game1.desc": "Test your knowledge with the <strong>GAL</strong> crosswords",
      "game2.name": "Coming soon",
      "game2.desc": "Eager for a new game? More games coming soon to <strong>GAL</strong>"
    },
    "es": {
      "title": "Gal | Sala de juegos",
      "heading": "Sala de juegos",
      "available": "Disponible en:",
      "game1.name": "Encrucijada",
      "game1.desc": "Pon a prueba tus conocimientos con los crucigramas de <strong>GAL</strong>",
      "game2.name": "Próximamente",
      "game2.desc": "¿Ansiosos por un juego nuevo? Pronto, más juegos en <strong>GAL</strong>"
    },
    "gl": {
      "title": "Gal | Sala de xogos",
      "heading": "Sala de xogos",
      "available": "Dispoñible en:",
      "game1.name": "Encrucillada",
      "game1.desc": "Proba os teus coñecementos cos crebacabezas de verbas cruzadas da <strong>GAL</strong>",
      "game2.name": "Moi pronto",
      "game2.desc": "Ansiosos por un xogo novo? Moi pronto, máis xogos na <strong>GAL</strong>"
    }
  };

  var els = document.querySelectorAll("[data-jg]");

  function apply(lang) {
    var dict = texts[lang] || texts[DEFAULT_LANG];
    document.title = dict["title"];

    els.forEach(function (el) {
      var key = el.getAttribute("data-jg");
      if (dict[key] === undefined) return;
      // innerHTML só nos textos acima (escritos aqui, nunca vindos de fora)
      if (el.hasAttribute("data-jg-html")) el.innerHTML = dict[key];
      else el.textContent = dict[key];
    });
  }

  document.addEventListener("gal:lang", function (e) { apply(e.detail.lang); });
  apply(document.documentElement.lang); // main.js já definiu o idioma antes deste script
})();
