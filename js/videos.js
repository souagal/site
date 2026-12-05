/* ==========================================================
   Site da Gal | Vídeos
   - lista de vídeos (edite o VIDEOS logo abaixo)
   - filtros por tag, ordenação e busca
   - textos desta página nos 4 idiomas (acompanha o globo do main.js)
   ========================================================== */

(function () {
  "use strict";

  var DEFAULT_THUMB = "assets/capa-video.svg";
  var DAY = 86400000;

  /* só para os exemplos: data de "n dias atrás" (formato AAAA-MM-DD) */
  function daysAgo(n) {
    return new Date(Date.now() - n * DAY).toISOString().slice(0, 10);
  }

  /* ----------------------------------------------------------
     SEUS VÍDEOS: é só copiar/colar um bloco { ... } por vídeo.
       title  título que aparece no card
       url    link do vídeo (YouTube etc.)
       thumb  capinha do vídeo; vazio ("") usa a capa padrão (assets/capa-video.svg)
       views  número de visualizações; null mostra "???"
       date   data de publicação "AAAA-MM-DD"; null mostra "há ?"
       tags   lista de tags para o filtro (minúsculas)
     ---------------------------------------------------------- */
  var VIDEOS = [
    { title: "Exemplo de título de vídeo na área de vídeos", url: "#", thumb: "", views: 1280,   date: daysAgo(1),   tags: ["exemplo", "jogos"] },
    { title: "Exemplo de título de vídeo na área de vídeos", url: "#", thumb: "", views: 940,    date: daysAgo(4),   tags: ["exemplo", "tutorial"] },
    { title: "Exemplo de título de vídeo na área de vídeos", url: "#", thumb: "", views: 15200,  date: daysAgo(15),  tags: ["exemplo", "jogos"] },
    { title: "Exemplo de título de vídeo na área de vídeos", url: "#", thumb: "", views: 3100,   date: daysAgo(38),  tags: ["exemplo", "bastidores"] },
    { title: "Exemplo de título de vídeo na área de vídeos", url: "#", thumb: "", views: 87,     date: daysAgo(2),   tags: ["exemplo"] },
    { title: "Exemplo de título de vídeo na área de vídeos", url: "#", thumb: "", views: 2400,   date: daysAgo(6),   tags: ["exemplo", "tutorial"] },
    { title: "Exemplo de título de vídeo na área de vídeos", url: "#", thumb: "", views: 560,    date: daysAgo(22),  tags: ["exemplo", "bastidores"] },
    { title: "Exemplo de título de vídeo na área de vídeos", url: "#", thumb: "", views: 78000,  date: daysAgo(95),  tags: ["exemplo", "jogos"] },
    { title: "Exemplo de título de vídeo na área de vídeos", url: "#", thumb: "", views: 1,      date: daysAgo(0),   tags: ["exemplo"] },
    { title: "Exemplo de título de vídeo na área de vídeos", url: "#", thumb: "", views: null,   date: null,         tags: ["exemplo"] }
  ];

  /* ---------- Textos ---------- */

  var texts = {
    "pt-BR": {
      "title": "Gal | Vídeos",
      "title.h1": "VÍDEOS",
      "filters": "Filtros",
      "search.label": "Pesquisar vídeos",
      "search.placeholder": "Pesquisar...",
      "search.submit": "Pesquisar",
      "sort.title": "Ordenar por",
      "sort.recent": "Mais recentes",
      "sort.old": "Mais antigos",
      "sort.views": "Mais vistos",
      "tags.title": "Tags",
      "clear": "Limpar filtros",
      "chip.remove": "Remover filtro",
      "empty": "Nenhum vídeo encontrado.",
      "count": "{n} vídeo(s) encontrado(s)",
      "ago": "há {t}",
      "today": "hoje",
      "view": ["visualização", "visualizações"],
      "units": { day: ["dia", "dias"], week: ["semana", "semanas"], month: ["mês", "meses"], year: ["ano", "anos"] }
    },
    "en": {
      "title": "Gal | Videos",
      "title.h1": "VIDEOS",
      "filters": "Filters",
      "search.label": "Search videos",
      "search.placeholder": "Search...",
      "search.submit": "Search",
      "sort.title": "Sort by",
      "sort.recent": "Newest",
      "sort.old": "Oldest",
      "sort.views": "Most viewed",
      "tags.title": "Tags",
      "clear": "Clear filters",
      "chip.remove": "Remove filter",
      "empty": "No videos found.",
      "count": "{n} video(s) found",
      "ago": "{t} ago",
      "today": "today",
      "view": ["view", "views"],
      "units": { day: ["day", "days"], week: ["week", "weeks"], month: ["month", "months"], year: ["year", "years"] }
    },
    "es": {
      "title": "Gal | Videos",
      "title.h1": "VÍDEOS",
      "filters": "Filtros",
      "search.label": "Buscar videos",
      "search.placeholder": "Buscar...",
      "search.submit": "Buscar",
      "sort.title": "Ordenar por",
      "sort.recent": "Más recientes",
      "sort.old": "Más antiguos",
      "sort.views": "Más vistos",
      "tags.title": "Etiquetas",
      "clear": "Quitar filtros",
      "chip.remove": "Quitar filtro",
      "empty": "No se encontraron videos.",
      "count": "{n} video(s) encontrado(s)",
      "ago": "hace {t}",
      "today": "hoy",
      "view": ["visualización", "visualizaciones"],
      "units": { day: ["día", "días"], week: ["semana", "semanas"], month: ["mes", "meses"], year: ["año", "años"] }
    },
    "gl": {
      "title": "Gal | Vídeos",
      "title.h1": "VÍDEOS",
      "filters": "Filtros",
      "search.label": "Buscar vídeos",
      "search.placeholder": "Buscar...",
      "search.submit": "Buscar",
      "sort.title": "Ordenar por",
      "sort.recent": "Máis recentes",
      "sort.old": "Máis antigos",
      "sort.views": "Máis vistos",
      "tags.title": "Etiquetas",
      "clear": "Limpar filtros",
      "chip.remove": "Quitar filtro",
      "empty": "Non se atoparon vídeos.",
      "count": "{n} vídeo(s) atopado(s)",
      "ago": "hai {t}",
      "today": "hoxe",
      "view": ["visualización", "visualizacións"],
      "units": { day: ["día", "días"], week: ["semana", "semanas"], month: ["mes", "meses"], year: ["ano", "anos"] }
    }
  };

  /* ---------- Elementos ---------- */

  var gridEl = document.getElementById("vid-grid");
  var emptyEl = document.getElementById("vid-empty");
  var statusEl = document.getElementById("vid-status");
  var chipsEl = document.getElementById("vid-chips");
  var tagListEl = document.getElementById("vid-taglist");
  var filtersBtn = document.getElementById("vid-filters-btn");
  var panelEl = document.getElementById("vid-panel");
  var clearBtn = document.getElementById("vid-clear");
  var searchForm = document.getElementById("vid-search-form");
  var searchInput = document.getElementById("vid-search");

  var state = { query: "", tags: [], sort: "recent" };

  function currentLang() {
    var lang = document.documentElement.lang;
    return texts[lang] ? lang : "pt-BR";
  }

  function dict() { return texts[currentLang()]; }

  /* ---------- Formatação ---------- */

  function timeAgo(dateStr, d) {
    var ms = Date.parse(dateStr);
    if (!dateStr || isNaN(ms)) return d.ago.replace("{t}", "?");

    var days = Math.floor((Date.now() - ms) / DAY);
    if (days < 1) return d.today;

    var n, unit;
    if (days < 7) { n = days; unit = "day"; }
    else if (days < 30) { n = Math.floor(days / 7); unit = "week"; }
    else if (days < 365) { n = Math.floor(days / 30); unit = "month"; }
    else { n = Math.floor(days / 365); unit = "year"; }

    var label = d.units[unit][n === 1 ? 0 : 1];
    return d.ago.replace("{t}", n + " " + label);
  }

  function formatViews(n, d, lang) {
    if (typeof n !== "number" || isNaN(n)) return "??? " + d.view[1];

    var text;
    try {
      text = new Intl.NumberFormat(lang, { notation: "compact", maximumFractionDigits: 1 }).format(n);
    } catch (e) {
      text = String(n);
    }
    return text + " " + d.view[n === 1 ? 0 : 1];
  }

  function normalize(str) {
    return String(str).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  }

  /* ---------- Filtrar e ordenar ---------- */

  function allTags() {
    var seen = {};
    var list = [];
    VIDEOS.forEach(function (v) {
      (v.tags || []).forEach(function (t) {
        if (!seen[t]) { seen[t] = true; list.push(t); }
      });
    });
    return list.sort();
  }

  function dateValue(v) {
    var ms = Date.parse(v.date);
    return isNaN(ms) ? null : ms;
  }

  function visibleVideos() {
    var q = normalize(state.query.trim());

    var list = VIDEOS.map(function (v, i) { return { v: v, i: i }; }).filter(function (item) {
      var v = item.v;
      if (q && normalize(v.title).indexOf(q) === -1) return false;
      return state.tags.every(function (t) { return (v.tags || []).indexOf(t) !== -1; });
    });

    list.sort(function (a, b) {
      var da = dateValue(a.v), db = dateValue(b.v);
      var diff = 0;

      if (state.sort === "recent") diff = (db === null ? -Infinity : db) - (da === null ? -Infinity : da);
      else if (state.sort === "old") diff = (da === null ? Infinity : da) - (db === null ? Infinity : db);
      else diff = (typeof b.v.views === "number" ? b.v.views : -1) - (typeof a.v.views === "number" ? a.v.views : -1);

      if (isNaN(diff) || diff === 0) return a.i - b.i;
      return diff;
    });

    return list.map(function (item) { return item.v; });
  }

  /* ---------- Desenhar ---------- */

  function renderCard(v, d, lang) {
    var li = document.createElement("li");
    var a = document.createElement("a");
    a.className = "vid-card";
    a.href = v.url || "#";
    if (/^https?:/i.test(a.href) && a.hostname !== location.hostname) {
      a.target = "_blank";
      a.rel = "noopener noreferrer";
    }

    var thumb = document.createElement("span");
    thumb.className = "vid-thumb";
    var img = document.createElement("img");
    img.src = v.thumb || DEFAULT_THUMB;
    img.alt = "";
    img.loading = "lazy";
    img.width = 1920;
    img.height = 1080;
    img.addEventListener("error", function () {
      if (img.getAttribute("src") !== DEFAULT_THUMB) img.src = DEFAULT_THUMB;
    });
    thumb.appendChild(img);

    var name = document.createElement("span");
    name.className = "vid-name";
    name.textContent = v.title;

    var meta = document.createElement("span");
    meta.className = "vid-meta";
    meta.textContent = formatViews(v.views, d, lang) + " • " + timeAgo(v.date, d);

    a.appendChild(thumb);
    a.appendChild(name);
    a.appendChild(meta);
    li.appendChild(a);
    return li;
  }

  function renderGrid() {
    var d = dict();
    var lang = currentLang();
    var list = visibleVideos();

    gridEl.textContent = "";
    list.forEach(function (v) { gridEl.appendChild(renderCard(v, d, lang)); });

    emptyEl.hidden = list.length > 0;
    emptyEl.textContent = list.length ? "" : d.empty;
    statusEl.textContent = d.count.replace("{n}", list.length);
  }

  function renderChips() {
    var d = dict();
    chipsEl.textContent = "";

    state.tags.forEach(function (tag) {
      var li = document.createElement("li");
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "vid-chip";
      btn.setAttribute("aria-label", d["chip.remove"] + ": " + tag);

      var x = document.createElement("span");
      x.setAttribute("aria-hidden", "true");
      x.textContent = "×";
      btn.appendChild(x);
      btn.appendChild(document.createTextNode(tag));

      btn.addEventListener("click", function () { toggleTag(tag); });
      li.appendChild(btn);
      chipsEl.appendChild(li);
    });
  }

  function renderTagButtons() {
    tagListEl.textContent = "";

    allTags().forEach(function (tag) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "vid-tag";
      btn.textContent = tag;
      btn.setAttribute("aria-pressed", state.tags.indexOf(tag) !== -1 ? "true" : "false");
      btn.addEventListener("click", function () { toggleTag(tag); });
      tagListEl.appendChild(btn);
    });
  }

  function renderAll() {
    renderTagButtons();
    renderChips();
    renderGrid();
  }

  function toggleTag(tag) {
    var i = state.tags.indexOf(tag);
    if (i === -1) state.tags.push(tag);
    else state.tags.splice(i, 1);
    renderAll();
  }

  /* textos fixos da página, no idioma atual */
  function applyTexts() {
    var d = dict();

    document.title = d["title"];

    document.querySelectorAll("[data-vid]").forEach(function (el) {
      var key = el.getAttribute("data-vid");
      if (d[key] !== undefined) el.textContent = d[key];
    });
    document.querySelectorAll("[data-vid-aria]").forEach(function (el) {
      var key = el.getAttribute("data-vid-aria");
      if (d[key] !== undefined) el.setAttribute("aria-label", d[key]);
    });
    document.querySelectorAll("[data-vid-placeholder]").forEach(function (el) {
      var key = el.getAttribute("data-vid-placeholder");
      if (d[key] !== undefined) el.setAttribute("placeholder", d[key]);
    });

    renderAll();
  }

  /* ---------- Painel de filtros ---------- */

  function openPanel() {
    panelEl.hidden = false;
    filtersBtn.setAttribute("aria-expanded", "true");
  }

  function closePanel() {
    panelEl.hidden = true;
    filtersBtn.setAttribute("aria-expanded", "false");
  }

  filtersBtn.addEventListener("click", function () {
    if (panelEl.hidden) openPanel(); else closePanel();
  });

  document.addEventListener("click", function (e) {
    if (panelEl.hidden) return;
    if (panelEl.contains(e.target) || filtersBtn.contains(e.target)) return;
    closePanel();
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && !panelEl.hidden) {
      closePanel();
      filtersBtn.focus();
    }
  });

  panelEl.querySelectorAll('input[name="vid-sort"]').forEach(function (radio) {
    radio.addEventListener("change", function () {
      if (radio.checked) {
        state.sort = radio.value;
        renderGrid();
      }
    });
  });

  clearBtn.addEventListener("click", function () {
    state.tags = [];
    state.sort = "recent";
    state.query = "";
    searchInput.value = "";
    panelEl.querySelector('input[name="vid-sort"][value="recent"]').checked = true;
    renderAll();
  });

  /* ---------- Busca ---------- */

  searchInput.addEventListener("input", function () {
    state.query = searchInput.value;
    renderGrid();
  });

  searchForm.addEventListener("submit", function (e) {
    e.preventDefault();
    state.query = searchInput.value;
    renderGrid();
  });

  /* o main.js troca o atributo lang do <html> quando muda o idioma:
     acompanhamos isso pra traduzir (e refazer datas e números) */
  new MutationObserver(applyTexts).observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["lang"]
  });

  applyTexts();
})();