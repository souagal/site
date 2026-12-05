/* ==========================================================
   Site da Gal | página inicial
   - tradução (pt-BR, en, es, gl) pelo globo do cabeçalho
   - menu no celular
   - links do cabeçalho: imagem se existir, texto se não
   ========================================================== */

(function () {
  "use strict";

  var DEFAULT_LANG = "pt-BR";
  var STORAGE_KEY = "gal-lang";
  var currentLang = DEFAULT_LANG;

  var translations = {
    "pt-BR": {
      "meta.title": "Gal | Vídeos, portfólio e sala de jogos",
      "meta.description": "Eu sou a Gal. Aqui você encontra todos os conteúdos do meu canal, avisos e conteúdos exclusivos.",
      "nav.menu": "Abrir menu",
      "nav.home": "Início",
      "nav.support": "Apoio",
      "nav.portfolio": "Portfólio",
      "nav.videos": "Vídeos",
      "nav.posts": "Posts",
      "nav.games": "Sala de jogos",
      "hero.hi": "Sou a",
      "hero.lead": "Aqui você encontra todos os conteúdos do meu canal, avisos, conteúdos exclusivos e formas de me apoiar diretamente",
      "lang.title": "Idioma",
      "footer.rights": "Todos os direitos reservados.",
      "meta.title.portfolio": "Portfólio | Gal",
      "meta.description.portfolio": "Portfólio da Gal: vídeo editado, Instagram e artes.",
      "portfolio.title": "Portfólio",
      "portfolio.intro": "Um pouco do que já criei: vídeo editado, projetos e artes.",
      "card.video.title": "Vídeo editado",
      "card.video.text": "Assista a uma prévia aqui e continue o vídeo completo no YouTube.",
      "card.video.cta": "Assistir no YouTube",
      "card.insta.text": "Siga o perfil no Instagram.",
      "card.insta.cta": "Abrir Instagram",
      "gallery.title": "Artes",
      "lightbox.close": "Fechar",
      "lightbox.prev": "Anterior",
      "lightbox.next": "Próxima",
      "player.watch": "Assistir à prévia",
      "player.play": "Reproduzir",
      "player.pause": "Pausar",
      "player.mute": "Silenciar",
      "player.unmute": "Ativar som",
      "player.fullscreen": "Tela cheia",
      "player.exitfs": "Sair da tela cheia",
      "player.progress": "Progresso da prévia",
      "player.badge": "Prévia",
      "player.end.title": "Quer ver o resto?",
      "player.end.text": "Essa foi só a prévia. O vídeo completo está no YouTube.",
      "player.end.cta": "Continuar no YouTube",
      "player.end.replay": "Rever a prévia"
    },
    "en": {
      "meta.title": "Gal | Videos, portfolio and game room",
      "meta.description": "I'm Gal. Here you'll find all the content from my channel, announcements and exclusive content.",
      "nav.menu": "Open menu",
      "nav.home": "Home",
      "nav.support": "Support",
      "nav.portfolio": "Portfolio",
      "nav.videos": "Videos",
      "nav.posts": "Posts",
      "nav.games": "Game room",
      "hero.hi": "I'm",
      "hero.lead": "Here you'll find all the content from my channel, announcements, exclusive content and ways to support me directly",
      "lang.title": "Language",
      "footer.rights": "All rights reserved.",
      "meta.title.portfolio": "Portfolio | Gal",
      "meta.description.portfolio": "Gal's portfolio: edited video, Instagram and artwork.",
      "portfolio.title": "Portfolio",
      "portfolio.intro": "A bit of what I've made: edited video, projects and artwork.",
      "card.video.title": "Edited video",
      "card.video.text": "Watch a preview here and keep going on YouTube.",
      "card.video.cta": "Watch on YouTube",
      "card.insta.text": "Follow the profile on Instagram.",
      "card.insta.cta": "Open Instagram",
      "gallery.title": "Artwork",
      "lightbox.close": "Close",
      "lightbox.prev": "Previous",
      "lightbox.next": "Next",
      "player.watch": "Watch the preview",
      "player.play": "Play",
      "player.pause": "Pause",
      "player.mute": "Mute",
      "player.unmute": "Unmute",
      "player.fullscreen": "Fullscreen",
      "player.exitfs": "Exit fullscreen",
      "player.progress": "Preview progress",
      "player.badge": "Preview",
      "player.end.title": "Want to see the rest?",
      "player.end.text": "That was just the preview. The full video is on YouTube.",
      "player.end.cta": "Continue on YouTube",
      "player.end.replay": "Replay preview"
    },
    "es": {
      "meta.title": "Gal | Videos, portafolio y sala de juegos",
      "meta.description": "Soy Gal. Aquí encontrarás todo el contenido de mi canal, avisos y contenido exclusivo.",
      "nav.menu": "Abrir menú",
      "nav.home": "Inicio",
      "nav.support": "Apoyo",
      "nav.portfolio": "Portafolio",
      "nav.videos": "Videos",
      "nav.posts": "Posts",
      "nav.games": "Sala de juegos",
      "hero.hi": "Soy",
      "hero.lead": "Aquí encontrarás todo el contenido de mi canal, avisos, contenido exclusivo y formas de apoyarme directamente",
      "lang.title": "Idioma",
      "footer.rights": "Todos los derechos reservados.",
      "meta.title.portfolio": "Portafolio | Gal",
      "meta.description.portfolio": "Portafolio de Gal: video editado, Instagram y artes.",
      "portfolio.title": "Portafolio",
      "portfolio.intro": "Un poco de lo que he creado: video editado, proyectos y artes.",
      "card.video.title": "Video editado",
      "card.video.text": "Mira una vista previa aquí y continúa en YouTube.",
      "card.video.cta": "Ver en YouTube",
      "card.insta.text": "Sigue el perfil en Instagram.",
      "card.insta.cta": "Abrir Instagram",
      "gallery.title": "Artes",
      "lightbox.close": "Cerrar",
      "lightbox.prev": "Anterior",
      "lightbox.next": "Siguiente",
      "player.watch": "Ver la vista previa",
      "player.play": "Reproducir",
      "player.pause": "Pausar",
      "player.mute": "Silenciar",
      "player.unmute": "Activar sonido",
      "player.fullscreen": "Pantalla completa",
      "player.exitfs": "Salir de pantalla completa",
      "player.progress": "Progreso de la vista previa",
      "player.badge": "Vista previa",
      "player.end.title": "¿Quieres ver el resto?",
      "player.end.text": "Esto fue solo la vista previa. El video completo está en YouTube.",
      "player.end.cta": "Continuar en YouTube",
      "player.end.replay": "Ver la vista previa otra vez"
    },
    "gl": {
      "meta.title": "Gal | Vídeos, portfolio e sala de xogos",
      "meta.description": "Son a Gal. Aquí atoparás todos os contidos da miña canle, avisos e contido exclusivo.",
      "nav.menu": "Abrir menú",
      "nav.home": "Inicio",
      "nav.support": "Apoio",
      "nav.portfolio": "Portfolio",
      "nav.videos": "Vídeos",
      "nav.posts": "Posts",
      "nav.games": "Sala de xogos",
      "hero.hi": "Son a",
      "hero.lead": "Aquí atoparás todos os contidos da miña canle, avisos, contido exclusivo e formas de apoiarme directamente",
      "lang.title": "Idioma",
      "footer.rights": "Todos os dereitos reservados.",
      "meta.title.portfolio": "Portfolio | Gal",
      "meta.description.portfolio": "Portfolio da Gal: vídeo editado, Instagram e artes.",
      "portfolio.title": "Portfolio",
      "portfolio.intro": "Un pouco do que xa creei: vídeo editado, proxectos e artes.",
      "card.video.title": "Vídeo editado",
      "card.video.text": "Mira unha vista previa aquí e continúa en YouTube.",
      "card.video.cta": "Ver en YouTube",
      "card.insta.text": "Segue o perfil en Instagram.",
      "card.insta.cta": "Abrir Instagram",
      "gallery.title": "Artes",
      "lightbox.close": "Pechar",
      "lightbox.prev": "Anterior",
      "lightbox.next": "Seguinte",
      "player.watch": "Ver a vista previa",
      "player.play": "Reproducir",
      "player.pause": "Pausar",
      "player.mute": "Silenciar",
      "player.unmute": "Activar o son",
      "player.fullscreen": "Pantalla completa",
      "player.exitfs": "Saír da pantalla completa",
      "player.progress": "Progreso da vista previa",
      "player.badge": "Vista previa",
      "player.end.title": "Queres ver o resto?",
      "player.end.text": "Isto foi só a vista previa. O vídeo completo está en YouTube.",
      "player.end.cta": "Continuar en YouTube",
      "player.end.replay": "Ver a vista previa outra vez"
    }
  };

  /* ---------- Tradução ---------- */

  // outros scripts (ex.: player.js) pedem textos por aqui e ouvem "gal:lang"
  window.galI18n = {
    t: function (key) {
      var d = translations[currentLang] || {};
      return d[key] !== undefined ? d[key] : (translations[DEFAULT_LANG][key] || key);
    }
  };

  function readStoredLang() {
    try { return localStorage.getItem(STORAGE_KEY); } catch (e) { return null; }
  }

  function storeLang(lang) {
    try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) { /* sem armazenamento: segue sem salvar */ }
  }

  function detectLang() {
    var stored = readStoredLang();
    if (stored && translations[stored]) return stored;

    var browser = (navigator.language || "").toLowerCase();
    if (browser.indexOf("pt") === 0) return "pt-BR";
    if (browser.indexOf("es") === 0) return "es";
    if (browser.indexOf("gl") === 0) return "gl";
    if (browser.indexOf("en") === 0) return "en";
    return DEFAULT_LANG;
  }

  function applyAttr(selector, dataAttr, attr, dict) {
    document.querySelectorAll(selector).forEach(function (el) {
      var key = el.getAttribute(dataAttr);
      if (dict[key] !== undefined) el.setAttribute(attr, dict[key]);
    });
  }

  function setLang(lang) {
    var dict = translations[lang];
    if (!dict) return;
    currentLang = lang;

    document.documentElement.lang = lang;
    var titleKey = document.body.getAttribute("data-title-key") || "meta.title";
    document.title = dict[titleKey] || dict["meta.title"];

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      if (dict[key] !== undefined) el.textContent = dict[key];
    });

    applyAttr("[data-i18n-aria]", "data-i18n-aria", "aria-label", dict);
    applyAttr("[data-i18n-alt]", "data-i18n-alt", "alt", dict);
    applyAttr("[data-i18n-content]", "data-i18n-content", "content", dict);

    updateLangMenu(lang);
    storeLang(lang);
    document.dispatchEvent(new CustomEvent("gal:lang", { detail: { lang: lang } }));
  }

  /* ---------- Globo de idiomas ---------- */

  var langToggle = document.querySelector(".lang-toggle");
  var langMenu = document.getElementById("lang-menu");

  function openLangMenu() {
    langMenu.hidden = false;
    langToggle.setAttribute("aria-expanded", "true");
  }

  function closeLangMenu() {
    langMenu.hidden = true;
    langToggle.setAttribute("aria-expanded", "false");
  }

  function updateLangMenu(lang) {
    langMenu.querySelectorAll(".lang-option").forEach(function (opt) {
      if (opt.getAttribute("data-lang") === lang) opt.setAttribute("aria-current", "true");
      else opt.removeAttribute("aria-current");
    });
  }

  langToggle.addEventListener("click", function () {
    if (langMenu.hidden) openLangMenu(); else closeLangMenu();
  });

  langMenu.addEventListener("click", function (e) {
    var opt = e.target.closest(".lang-option");
    if (!opt) return;
    setLang(opt.getAttribute("data-lang"));
    closeLangMenu();
    langToggle.focus();
  });

  document.addEventListener("click", function (e) {
    if (!e.target.closest(".lang-switch")) closeLangMenu();
  });

  /* ---------- Menu no celular ---------- */

  var menuToggle = document.querySelector(".menu-toggle");
  var nav = document.getElementById("main-nav");

  function closeMenu() {
    nav.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
  }

  menuToggle.addEventListener("click", function () {
    var open = nav.classList.toggle("is-open");
    menuToggle.setAttribute("aria-expanded", String(open));
  });

  nav.addEventListener("click", function (e) {
    if (e.target.closest("a")) closeMenu();
  });

  document.addEventListener("keydown", function (e) {
    if (e.key !== "Escape") return;
    if (!langMenu.hidden) {
      closeLangMenu();
      langToggle.focus();
    }
    closeMenu();
  });

  /* ---------- Links do cabeçalho: imagem se existir, texto se não ---------- */

  function useImageIfLoaded(img) {
    if (img.complete && img.naturalWidth > 0) img.closest("a").classList.add("has-img");
  }

  document.querySelectorAll(".nav-img").forEach(function (img) {
    img.addEventListener("load", function () { useImageIfLoaded(img); });
    useImageIfLoaded(img); // caso a imagem já tenha carregado antes do script
  });

  /* ---------- Início ---------- */

  document.getElementById("year").textContent = new Date().getFullYear();
  setLang(detectLang());
})();