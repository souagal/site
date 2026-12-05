/* Site da Gal | Encruzilhada: capa e jogo (pt-BR e galego, acompanhando o globo do cabeçalho).
   As fases vêm do Apps Script ligado à planilha (ver Code.gs). Uma fase por dia. */
(function () {
  "use strict";

  /* URL do app da web do Apps Script (Implantar > App da Web), a que termina em /exec */
  var API = "https://script.google.com/macros/s/AKfycbyhy7aa7pr2c-G5xa_iI7q89hBA5XZEM1aQyrHeujj6QMIlFwk4Vh3wWAW2ESO4BUk/exec";

  var UI = {
    "pt-BR": {
      title: "Gal | Encruzilhada", play: "Jogar", how: "Como jogar?", avail: "Disponível em:",
      h: "Horizontal", v: "Vertical", close: "Fechar", retry: "Tentar de novo", grid: "Grade da cruzadinha",
      check: "Checar", share: "Compartilhar", giveup: "Desistir",
      mAuto: "Auto", mCell: "Célula", mWord: "Palavra", mBoard: "Tabuleiro",
      pause: "Pausar", resume: "Continuar",
      helpTitle: "Como jogar",
      help: [
        "Preencha a grade com as respostas das dicas. A fase muda uma vez por dia.",
        "Clique numa casa e digite. Clique de novo, ou use Enter ou Espaço, para alternar entre horizontal e vertical.",
        "As setas movem pela grade e o Backspace apaga.",
        "Em Checar você confere a casa, a palavra ou o tabuleiro todo. No modo Auto, as letras erradas ficam vermelhas na hora.",
        "O cronômetro pode ser pausado. Em Desistir a resposta aparece, e Compartilhar chama os amigos para o desafio."
      ],
      loading: "Carregando a fase de hoje…",
      error: "Não foi possível carregar a fase de hoje. Confira a conexão e tente de novo.",
      errCheck: "Não foi possível verificar agora. Tente de novo.",
      phase: "Fase {n}", onlyPt: "Hoje esta fase só existe em português.",
      checking: "Conferindo…", wrong: "Há letras erradas, marcadas em vermelho.",
      okSoFar: "Tudo certo até aqui.", missing: "Ainda faltam {n} letras.", missing1: "Ainda falta 1 letra.",
      cellOk: "Esta letra está certa.", cellBad: "Esta letra está errada.", cellEmpty: "Esta casa está vazia.",
      wordOk: "Palavra correta.", wordPart: "Tudo certo até aqui nesta palavra.",
      wordBad: "Há letras erradas nesta palavra.", wordEmpty: "Esta palavra ainda está vazia.",
      bnWinT: "Você completou!", bnWinS: "Tempo: {t}. Volte amanhã para a próxima fase!",
      giveupAsk: "Desistir da fase de hoje? A resposta aparece na grade e você não poderá jogar de novo hoje.",
      bnDqT: "Você desistiu.", bnDqS: "A resposta está na grade. Volte amanhã para a próxima fase!",
      errReveal: "Não foi possível mostrar a resposta agora. Tente de novo.",
      paused: "Jogo pausado.",
      shareDone: "Resolvi a Encruzilhada de hoje (fase {fase}) em {t}! Consegue mais rápido?",
      shareOpen: "Já tentou a Encruzilhada de hoje? Venha jogar!",
      copied: "Link copiado!",
      cellAria: "Linha {r}, coluna {c}", numLabel: "número {n}"
    },
    gl: {
      title: "Gal | Encruzilhada", play: "Xogar", how: "Como xogar?", avail: "Dispoñible en:",
      h: "Horizontal", v: "Vertical", close: "Pechar", retry: "Tentar de novo", grid: "Grade das palabras cruzadas",
      check: "Comprobar", share: "Compartir", giveup: "Desistir",
      mAuto: "Auto", mCell: "Casa", mWord: "Palabra", mBoard: "Taboleiro",
      pause: "Pausar", resume: "Continuar",
      helpTitle: "Como xogar",
      help: [
        "Enche a grade coas respostas das pistas. A fase cambia unha vez ao día.",
        "Fai clic nunha casa e escribe. Fai clic outra vez, ou usa Enter ou Espazo, para alternar entre horizontal e vertical.",
        "As frechas móvense pola grade e Retroceso borra.",
        "En Comprobar confirmas a casa, a palabra ou o taboleiro enteiro. No modo Auto, as letras erradas ponse en vermello ao momento.",
        "O cronómetro pódese pausar. En Desistir aparece a resposta, e Compartir chama os amigos ao desafío."
      ],
      loading: "Cargando a fase de hoxe…",
      error: "Non se puido cargar a fase de hoxe. Comproba a conexión e téntao de novo.",
      errCheck: "Agora non se puido verificar. Téntao de novo.",
      phase: "Fase {n}", onlyPt: "Hoxe esta fase só existe en portugués.",
      checking: "Comprobando…", wrong: "Hai letras erradas, marcadas en vermello.",
      okSoFar: "Todo correcto ata aquí.", missing: "Aínda faltan {n} letras.", missing1: "Aínda falta 1 letra.",
      cellOk: "Esta letra está ben.", cellBad: "Esta letra está mal.", cellEmpty: "Esta casa está baleira.",
      wordOk: "Palabra correcta.", wordPart: "Todo correcto ata aquí nesta palabra.",
      wordBad: "Hai letras erradas nesta palabra.", wordEmpty: "Esta palabra aínda está baleira.",
      bnWinT: "Completaches!", bnWinS: "Tempo: {t}. Volve mañá para a seguinte fase!",
      giveupAsk: "Desistir da fase de hoxe? A resposta aparece na grade e non poderás xogar de novo hoxe.",
      bnDqT: "Desistiches.", bnDqS: "A resposta está na grade. Volve mañá para a seguinte fase!",
      errReveal: "Agora non se puido amosar a resposta. Téntao de novo.",
      paused: "Xogo en pausa.",
      shareDone: "Resolvín a Encruzilhada de hoxe (fase {fase}) en {t}! Consegues máis rápido?",
      shareOpen: "Xa probaches a Encruzilhada de hoxe? Ven xogar!",
      copied: "Ligazón copiada!",
      cellAria: "Fila {r}, columna {c}", numLabel: "número {n}"
    }
  };

  var $ = function (id) { return document.getElementById(id); };
  var el = {
    start: $("cz-start"), game: $("cz-game"), play: $("cz-play"), how: $("cz-how"),
    help: $("cz-help"), helpList: $("cz-help-list"), helpClose: $("cz-help-close"),
    board: $("cz-board"), listH: $("cz-list-h"), listV: $("cz-list-v"), status: $("cz-status"),
    timer: $("cz-timer"), time: $("cz-time"),
    banner: $("cz-banner"), bnT: $("cz-banner-t"), bnS: $("cz-banner-s"), bnShare: $("cz-banner-share"), bnX: $("cz-banner-x"),
    check: $("cz-check"), pop: $("cz-pop"), auto: $("cz-auto"), share: $("cz-share"), giveup: $("cz-giveup")
  };

  var dados = null;      /* resposta da API (fase do dia) */
  var promessa = null;   /* pedido em andamento */
  var jogo = null;       /* estado do jogo na tela */
  var auto = lerAuto();  /* modo Auto do Checar */
  var timerAuto = null;

  /* ?fase=3&chave=... (só funciona se a chave bater com CHAVE_TESTE no Code.gs) */
  var extra = {};
  try {
    var qs = new URLSearchParams(location.search);
    if (qs.get("fase") && qs.get("chave")) { extra.fase = qs.get("fase"); extra.chave = qs.get("chave"); }
  } catch (e) { /* sem URLSearchParams: ignora */ }

  function lerAuto() { try { return localStorage.getItem("gal-cz-auto") === "1"; } catch (e) { return false; } }
  function salvarAuto() { try { localStorage.setItem("gal-cz-auto", auto ? "1" : "0"); } catch (e) { /* ignora */ } }

  /* ---------- textos ---------- */

  /* o jogo só existe em pt-BR e galego: nos outros idiomas fica em português */
  function lang() { return document.documentElement.lang === "gl" ? "gl" : "pt-BR"; }

  function t(key, v) {
    var s = UI[lang()][key];
    if (s == null) s = UI["pt-BR"][key];
    if (typeof s !== "string" || v == null) return s;
    if (typeof v !== "object") v = { n: v };
    return s.replace(/\{(\w+)\}/g, function (m, k) { return v[k] != null ? v[k] : m; });
  }

  function applyTexts() {
    var d = UI[lang()];
    document.title = d.title;
    document.querySelectorAll("[data-cz]").forEach(function (e) {
      var v = d[e.getAttribute("data-cz")];
      if (typeof v === "string") e.textContent = v;
    });
    el.helpList.innerHTML = "";
    d.help.forEach(function (txt) {
      var li = document.createElement("li");
      li.textContent = txt;
      el.helpList.appendChild(li);
    });
    el.board.setAttribute("aria-label", d.grid);
    rotuloPausa();
  }

  function setStatus(txt, tipo) {
    el.status.textContent = txt || "";
    if (tipo) el.status.setAttribute("data-tipo", tipo); else el.status.removeAttribute("data-tipo");
  }

  function statusPadrao() {
    var s = t("phase", dados.fase);
    if (jogo && jogo.lang !== lang()) s += " · " + t("onlyPt");
    return s;
  }

  /* ---------- banner de fim de jogo ---------- */

  function mostrarBanner(tipo) {
    el.bnT.textContent = tipo === "ok" ? t("bnWinT") : t("bnDqT");
    el.bnS.textContent = tipo === "ok" ? t("bnWinS", { t: fmt(jogo.seg) }) : t("bnDqS");
    el.banner.setAttribute("data-tipo", tipo);
    el.bnX.setAttribute("aria-label", t("close"));
    el.banner.hidden = false;
  }

  function esconderBanner() { el.banner.hidden = true; }

  /* ---------- cronômetro ---------- */

  function pad(n) { return n < 10 ? "0" + n : "" + n; }

  function fmt(s) {
    var h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), x = s % 60;
    return h ? h + ":" + pad(m) + ":" + pad(x) : m + ":" + pad(x);
  }

  function mostrarTempo() { el.time.textContent = fmt(jogo ? jogo.seg : 0); }

  function rotuloPausa() {
    var pausado = !!(jogo && jogo.pausado);
    el.timer.setAttribute("aria-pressed", pausado ? "true" : "false");
    el.timer.setAttribute("aria-label", pausado ? t("resume") : t("pause"));
  }

  /* conta só com a aba visível, o jogo aberto e sem pausa */
  setInterval(function () {
    if (!jogo || jogo.pausado || jogo.fim || document.hidden || el.game.hidden) return;
    jogo.seg++;
    mostrarTempo();
    if (jogo.seg % 5 === 0) salvar();
  }, 1000);

  el.timer.addEventListener("click", function () {
    if (!jogo || jogo.fim) return;
    jogo.pausado = !jogo.pausado;
    el.board.classList.toggle("is-paused", jogo.pausado);
    rotuloPausa();
    if (jogo.pausado) {
      if (document.activeElement && document.activeElement.blur) document.activeElement.blur();
      setStatus(t("paused"));
    } else {
      setStatus(statusPadrao());
      if (jogo.sel) jogo.cel[jogo.sel.r][jogo.sel.c].inp.focus({ preventScroll: true });
    }
  });

  document.addEventListener("visibilitychange", function () { if (document.hidden && jogo) salvar(); });
  window.addEventListener("pagehide", function () { if (jogo) salvar(); });

  /* ---------- API ---------- */

  function pedir(params) {
    if (!API || API.indexOf("COLE_AQUI") === 0) return Promise.reject(new Error("API não configurada"));
    var todos = {}, q = [];
    Object.keys(params).forEach(function (k) { todos[k] = params[k]; });
    Object.keys(extra).forEach(function (k) { todos[k] = extra[k]; });
    Object.keys(todos).forEach(function (k) { q.push(encodeURIComponent(k) + "=" + encodeURIComponent(todos[k])); });
    return fetch(API + (API.indexOf("?") > -1 ? "&" : "?") + q.join("&"))
      .then(function (r) { if (!r.ok) throw new Error("HTTP " + r.status); return r.json(); })
      .then(function (j) { if (j && j.erro) throw new Error(j.erro); return j; });
  }

  function carregar() {
    if (promessa) return promessa;
    promessa = pedir({ acao: "fase" }).then(
      function (d) { dados = d; limparAntigos(d.data); return d; },
      function (e) { promessa = null; throw e; }
    );
    return promessa;
  }

  /* ---------- progresso salvo (um por dia e idioma) ---------- */

  function limparAntigos(data) {
    try {
      var velhas = [];
      for (var i = 0; i < localStorage.length; i++) {
        var k = localStorage.key(i);
        if (k && k.indexOf("gal-cz:") === 0 && k.indexOf("gal-cz:" + data + ":") !== 0) velhas.push(k);
      }
      velhas.forEach(function (k) { localStorage.removeItem(k); });
    } catch (e) { /* storage indisponível */ }
  }

  function salvar() {
    if (!jogo) return;
    try {
      localStorage.setItem(jogo.chave, JSON.stringify({ g: grade(), ok: jogo.resolvido, dq: jogo.desistiu, t: jogo.seg }));
    } catch (e) { /* ignora */ }
  }

  function restaurar() {
    try {
      var s = JSON.parse(localStorage.getItem(jogo.chave) || "null");
      if (!s || typeof s.g !== "string" || s.g.length !== jogo.n * jogo.n) return;
      for (var r = 0; r < jogo.n; r++) {
        for (var c = 0; c < jogo.n; c++) {
          var ch = s.g.charAt(r * jogo.n + c);
          if (jogo.cel[r][c] && /^[A-Z]$/.test(ch)) { jogo.letras[r][c] = ch; jogo.cel[r][c].inp.value = ch; }
        }
      }
      if (typeof s.t === "number" && s.t >= 0) jogo.seg = Math.floor(s.t);
      if (s.ok) finalizar(); else if (s.dq) encerrarDesistencia();
    } catch (e) { /* ignora */ }
  }

  /* n*n caracteres: letra, "_" (vazia) ou "-" (casa preta) */
  function grade() {
    var s = "";
    for (var r = 0; r < jogo.n; r++) {
      for (var c = 0; c < jogo.n; c++) s += jogo.cel[r][c] ? (jogo.letras[r][c] || "_") : "-";
    }
    return s;
  }

  /* ---------- montagem ---------- */

  function mensagem(txt, comRetry) {
    jogo = null;
    esconderBanner();
    el.board.innerHTML = "";
    el.board.classList.remove("is-paused");
    el.board.style.removeProperty("--n");
    el.listH.innerHTML = "";
    el.listV.innerHTML = "";
    estadoBotoes();
    mostrarTempo();
    rotuloPausa();
    setStatus("");
    var p = document.createElement("p");
    p.className = "cz-msg";
    p.textContent = txt;
    if (comRetry) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "cz-btn is-fill";
      b.textContent = t("retry");
      b.addEventListener("click", abrirJogo);
      p.appendChild(b);
    }
    el.board.appendChild(p);
  }

  /* botões do topo: ligados só com uma fase na tela e o jogo em andamento */
  function estadoBotoes() {
    var temJogo = !!jogo, fim = !!(jogo && jogo.fim);
    el.check.disabled = !temJogo || fim;
    el.giveup.disabled = !temJogo || fim;
    el.timer.disabled = !temJogo || fim;
    el.share.disabled = !temJogo;
    if (el.check.disabled) fecharMenu();
  }

  function montar() {
    if (jogo) salvar();   /* guarda o tempo antes de refazer (troca de idioma) */
    var lg = lang();
    var usado = dados.idiomas[lg] ? lg : (dados.idiomas["pt-BR"] ? "pt-BR" : Object.keys(dados.idiomas)[0]);
    var p = dados.idiomas[usado], n = p.tamanho, r, c;

    jogo = {
      lang: usado, p: p, n: n, brancas: 0,
      letras: [], mapaH: [], mapaV: [], cel: [],
      sel: null, dir: "H", ultimo: -1,
      erradas: {}, resolvido: false, desistiu: false, fim: false,
      verificando: false, refazer: false, pausado: false, seg: 0,
      chave: "gal-cz:" + dados.data + ":" + usado
    };
    for (r = 0; r < n; r++) {
      jogo.letras.push([]); jogo.mapaH.push([]); jogo.mapaV.push([]); jogo.cel.push([]);
      for (c = 0; c < n; c++) { jogo.letras[r].push(""); jogo.mapaH[r].push(null); jogo.mapaV[r].push(null); jogo.cel[r].push(null); }
    }
    p.horizontais.forEach(function (w) { for (var k = 0; k < w.tam; k++) jogo.mapaH[w.r][w.c + k] = w; });
    p.verticais.forEach(function (w) { for (var k = 0; k < w.tam; k++) jogo.mapaV[w.r + k][w.c] = w; });

    el.board.classList.remove("is-paused");
    esconderBanner();
    desenharGrade();
    desenharPistas();
    restaurar();

    /* seleção inicial: começo da dica de menor número */
    var h0 = p.horizontais[0], v0 = p.verticais[0], ini = h0, dir = "H";
    if (!h0 || (v0 && v0.n < h0.n)) { ini = v0; dir = "V"; }
    jogo.sel = { r: ini.r, c: ini.c };
    jogo.dir = dir;

    estadoBotoes();
    rotuloPausa();
    mostrarTempo();
    setStatus(jogo.fim ? "" : statusPadrao());
    pintar();

    /* no computador já deixa pronto para digitar; no celular não abre o teclado sozinho */
    if (!jogo.fim && window.matchMedia && matchMedia("(hover: hover) and (pointer: fine)").matches) {
      jogo.cel[ini.r][ini.c].inp.focus({ preventScroll: true });
    }
  }

  function desenharGrade() {
    var n = jogo.n, p = jogo.p;
    el.board.innerHTML = "";
    el.board.style.setProperty("--n", n);
    for (var r = 0; r < n; r++) {
      for (var c = 0; c < n; c++) {
        var box = document.createElement("div");
        box.className = "cz-cell";
        if (p.grade[r].charAt(c) === "#") {
          box.className += " is-block";
          box.setAttribute("aria-hidden", "true");
        } else {
          jogo.brancas++;
          var rotulo = t("cellAria", { r: r + 1, c: c + 1 });
          if (p.numeros[r][c]) {
            var num = document.createElement("span");
            num.className = "cz-num";
            num.textContent = p.numeros[r][c];
            box.appendChild(num);
            rotulo += ", " + t("numLabel", p.numeros[r][c]);
          }
          var inp = document.createElement("input");
          inp.className = "cz-inp";
          inp.type = "text";
          inp.maxLength = 2;               /* 2 para a letra nova poder entrar sobre a antiga */
          inp.autocomplete = "off";
          inp.autocapitalize = "characters";
          inp.spellcheck = false;
          inp.setAttribute("autocorrect", "off");
          inp.setAttribute("aria-label", rotulo);
          inp.dataset.r = r;
          inp.dataset.c = c;
          box.appendChild(inp);
          jogo.cel[r][c] = { box: box, inp: inp };
        }
        el.board.appendChild(box);
      }
    }
  }

  function desenharPistas() {
    lista(el.listH, jogo.p.horizontais, "H");
    lista(el.listV, jogo.p.verticais, "V");

    function lista(ol, itens, dir) {
      ol.innerHTML = "";
      itens.forEach(function (w) {
        var li = document.createElement("li");
        var b = document.createElement("button");
        b.type = "button";
        b.className = "cz-clue";
        b.dataset.dir = dir;
        b.dataset.n = w.n;
        var n = document.createElement("span");
        n.className = "cz-clue-n";
        n.textContent = w.n + ".";
        var tx = document.createElement("span");
        tx.textContent = w.texto;
        b.appendChild(n);
        b.appendChild(tx);
        b.addEventListener("click", function () {
          if (!jogo || jogo.pausado) return;
          jogo.dir = dir;
          jogo.ultimo = -1;
          focusar(w.r, w.c);
        });
        li.appendChild(b);
        ol.appendChild(li);
      });
    }
  }

  /* ---------- seleção e pintura ---------- */

  function palavraDir(dir) {
    if (!jogo || !jogo.sel) return null;
    return (dir === "H" ? jogo.mapaH : jogo.mapaV)[jogo.sel.r][jogo.sel.c];
  }
  function palavraAtual() { return palavraDir(jogo.dir); }

  /* se não há palavra nessa direção, usa a outra */
  function ajustarDir() {
    if (!palavraAtual()) jogo.dir = jogo.dir === "H" ? "V" : "H";
  }

  function alternar() {
    var outro = jogo.dir === "H" ? "V" : "H";
    if (palavraDir(outro)) { jogo.dir = outro; pintar(); }
  }

  function focusar(r, c) {
    jogo.sel = { r: r, c: c };
    ajustarDir();
    jogo.cel[r][c].inp.focus({ preventScroll: true });
    pintar();
  }

  /* chaves "r,c" das casas de uma palavra */
  function chavesDaPalavra(w, dir) {
    var ks = [];
    if (!w) return ks;
    for (var k = 0; k < w.tam; k++) ks.push((dir === "H" ? w.r : w.r + k) + "," + (dir === "H" ? w.c + k : w.c));
    return ks;
  }

  function pintar() {
    if (!jogo) return;
    var palavra = jogo.fim ? null : palavraAtual();
    var outra = jogo.fim ? null : palavraDir(jogo.dir === "H" ? "V" : "H");
    var noPalavra = {}, noCruza = {};
    chavesDaPalavra(palavra, jogo.dir).forEach(function (k) { noPalavra[k] = true; });
    chavesDaPalavra(outra, jogo.dir === "H" ? "V" : "H").forEach(function (k) { noCruza[k] = true; });
    for (var r = 0; r < jogo.n; r++) {
      for (var c = 0; c < jogo.n; c++) {
        var cel = jogo.cel[r][c];
        if (!cel) continue;
        var id = r + "," + c;
        cel.box.classList.toggle("is-sel", !jogo.fim && !!jogo.sel && jogo.sel.r === r && jogo.sel.c === c);
        cel.box.classList.toggle("is-word", !!noPalavra[id]);
        cel.box.classList.toggle("is-cross", !!noCruza[id] && !noPalavra[id]);
        cel.box.classList.toggle("is-wrong", !!jogo.erradas[id]);
        cel.box.classList.toggle("is-ok", jogo.resolvido);
      }
    }
    document.querySelectorAll(".cz-clue").forEach(function (b) {
      b.classList.toggle("is-active", !!palavra && b.dataset.dir === jogo.dir && +b.dataset.n === palavra.n);
    });
  }

  /* ---------- digitação ---------- */

  function alvo(e) {
    var t0 = e.target;
    if (!t0 || !t0.classList || !t0.classList.contains("cz-inp")) return null;
    return { r: +t0.dataset.r, c: +t0.dataset.c };
  }

  function limpar(s) {
    return String(s).normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^A-Za-z]/g, "").toUpperCase().slice(-1);
  }

  function vizinhaNaPalavra(w, passo) {
    var i = (jogo.dir === "H" ? jogo.sel.c - w.c : jogo.sel.r - w.r) + passo;
    if (i < 0 || i >= w.tam) return null;
    return jogo.dir === "H" ? { r: w.r, c: w.c + i } : { r: w.r + i, c: w.c };
  }

  function avancar() {
    var w = palavraAtual();
    if (!w) return;
    var v = vizinhaNaPalavra(w, 1);
    if (v) focusar(v.r, v.c);
  }

  function recuar() {
    if (jogo.fim) return;
    var w = palavraAtual();
    if (!w) return;
    var v = vizinhaNaPalavra(w, -1);
    if (!v) return;
    jogo.letras[v.r][v.c] = "";
    jogo.cel[v.r][v.c].inp.value = "";
    delete jogo.erradas[v.r + "," + v.c];
    salvar();
    focusar(v.r, v.c);
  }

  function mover(dr, dc, dir) {
    var r = jogo.sel.r + dr, c = jogo.sel.c + dc;
    while (r >= 0 && r < jogo.n && c >= 0 && c < jogo.n) {
      if (jogo.cel[r][c]) { jogo.dir = dir; jogo.ultimo = -1; focusar(r, c); return; }
      r += dr; c += dc;
    }
  }

  function vazias() {
    var s = 0;
    for (var r = 0; r < jogo.n; r++) for (var c = 0; c < jogo.n; c++) if (jogo.cel[r][c] && !jogo.letras[r][c]) s++;
    return s;
  }

  function faltamTxt(n) { return n === 1 ? t("missing1") : t("missing", n); }

  /* ---------- conferência (feita pelo Apps Script) ---------- */

  /* casas que o Checar vai olhar: "cel" (a selecionada), "pal" (a palavra) ou "tab" (todas) */
  function chavesEscopo(esc) {
    var ks = [];
    if (esc === "cel") {
      if (jogo.sel) ks.push(jogo.sel.r + "," + jogo.sel.c);
    } else if (esc === "pal") {
      ks = chavesDaPalavra(palavraAtual(), jogo.dir);
    } else {
      for (var r = 0; r < jogo.n; r++) for (var c = 0; c < jogo.n; c++) if (jogo.cel[r][c]) ks.push(r + "," + c);
    }
    return ks;
  }

  function letraDe(k) {
    var p = k.split(",");
    return jogo.letras[+p[0]][+p[1]];
  }

  function conferir(esc, silencioso) {
    if (!jogo || jogo.fim) return;
    if (jogo.verificando) { if (silencioso) jogo.refazer = true; return; }
    var atual = jogo, ks = chavesEscopo(esc);
    atual.verificando = true;
    if (!silencioso) setStatus(t("checking"));
    pedir({ acao: "verificar", idioma: atual.lang, g: grade() }).then(function (r) {
      if (jogo !== atual) return;
      atual.verificando = false;
      var erro = {};
      r.erradas.forEach(function (x) { erro[x[0] + "," + x[1]] = true; });
      ks.forEach(function (k) { if (erro[k]) atual.erradas[k] = true; else delete atual.erradas[k]; });
      if (r.resolvido) {
        finalizar();
      } else if (!silencioso) {
        var cheias = ks.filter(function (k) { return !!letraDe(k); }).length;
        var ruins = ks.filter(function (k) { return !!erro[k]; }).length;
        if (esc === "cel") {
          setStatus(!cheias ? t("cellEmpty") : ruins ? t("cellBad") : t("cellOk"), ruins ? "erro" : "");
        } else if (esc === "pal") {
          setStatus(!cheias ? t("wordEmpty") : ruins ? t("wordBad") : cheias === ks.length ? t("wordOk") : t("wordPart"), ruins ? "erro" : "");
        } else if (ruins) {
          setStatus(t("wrong"), "erro");
        } else if (r.faltam >= atual.brancas) {
          setStatus(faltamTxt(r.faltam));
        } else {
          setStatus(t("okSoFar") + " " + faltamTxt(r.faltam));
        }
      }
      pintar();
      if (atual.refazer && !atual.fim) { atual.refazer = false; conferir("tab", true); }
    }).catch(function () {
      if (jogo !== atual) return;
      atual.verificando = false;
      atual.refazer = false;
      if (!silencioso) setStatus(t("errCheck"), "erro");
    });
  }

  function agendarAuto() {
    clearTimeout(timerAuto);
    timerAuto = setTimeout(function () { conferir("tab", true); }, 250);
  }

  function travarCampos() {
    for (var r = 0; r < jogo.n; r++) for (var c = 0; c < jogo.n; c++) if (jogo.cel[r][c]) jogo.cel[r][c].inp.readOnly = true;
  }

  function finalizar() {
    jogo.resolvido = true;
    jogo.fim = true;
    jogo.erradas = {};
    travarCampos();
    estadoBotoes();
    setStatus("");
    mostrarBanner("ok");
    salvar();
    pintar();
  }

  function encerrarDesistencia() {
    jogo.desistiu = true;
    jogo.fim = true;
    jogo.erradas = {};
    travarCampos();
    estadoBotoes();
    setStatus("");
    mostrarBanner("dq");
    salvar();
    pintar();
  }

  function desistir() {
    if (!jogo || jogo.fim) return;
    if (!window.confirm(t("giveupAsk"))) return;
    var atual = jogo;
    pedir({ acao: "revelar", idioma: atual.lang }).then(function (r) {
      if (jogo !== atual || !r.grade) return;
      for (var i = 0; i < atual.n; i++) {
        for (var j = 0; j < atual.n; j++) {
          var ch = r.grade[i].charAt(j);
          if (atual.cel[i][j] && /^[A-Z]$/.test(ch)) { atual.letras[i][j] = ch; atual.cel[i][j].inp.value = ch; }
        }
      }
      encerrarDesistencia();
    }).catch(function () {
      if (jogo === atual) setStatus(t("errReveal"), "erro");
    });
  }

  /* ---------- compartilhar o desafio do dia ---------- */

  function compartilhar() {
    if (!jogo) return;
    var url = location.href.split(/[?#]/)[0];
    var texto = jogo.resolvido ? t("shareDone", { fase: dados.fase, t: fmt(jogo.seg) }) : t("shareOpen");
    if (navigator.share) {
      navigator.share({ title: UI[lang()].title, text: texto, url: url }).catch(function () { /* cancelou */ });
      return;
    }
    var tudo = texto + " " + url;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(tudo).then(function () { setStatus(t("copied"), "ok"); }, function () { window.prompt("", tudo); });
    } else {
      window.prompt("", tudo);
    }
  }

  /* ---------- menu do Checar ---------- */

  function menuAberto() { return !el.pop.hidden; }

  function abrirMenu() {
    if (el.check.disabled) return;
    el.pop.hidden = false;
    el.check.setAttribute("aria-expanded", "true");
  }

  function fecharMenu() {
    el.pop.hidden = true;
    el.check.setAttribute("aria-expanded", "false");
  }

  function pintarAuto() { el.auto.setAttribute("aria-checked", auto ? "true" : "false"); }

  el.check.addEventListener("click", function () { if (menuAberto()) fecharMenu(); else abrirMenu(); });

  el.auto.addEventListener("click", function () {
    auto = !auto;
    salvarAuto();
    pintarAuto();
    if (auto && jogo && !jogo.fim) conferir("tab", true);
  });

  el.pop.querySelectorAll("[data-esc]").forEach(function (b) {
    b.addEventListener("click", function () {
      fecharMenu();
      conferir(b.getAttribute("data-esc"), false);
      if (jogo && jogo.sel && !jogo.fim) jogo.cel[jogo.sel.r][jogo.sel.c].inp.focus({ preventScroll: true });
    });
  });

  document.addEventListener("click", function (e) {
    if (menuAberto() && !e.target.closest(".cz-menuwrap")) fecharMenu();
  });
  document.addEventListener("keydown", function (e) {
    if (e.key !== "Escape") return;
    if (menuAberto()) { fecharMenu(); el.check.focus(); } else if (!el.banner.hidden) esconderBanner();
  });

  el.share.addEventListener("click", compartilhar);
  el.bnShare.addEventListener("click", compartilhar);
  el.bnX.addEventListener("click", esconderBanner);
  el.giveup.addEventListener("click", desistir);

  /* ---------- eventos da grade ---------- */

  el.board.addEventListener("focusin", function (e) {
    var rc = alvo(e);
    if (!rc || !jogo) return;
    jogo.sel = rc;
    ajustarDir();
    pintar();
    try { e.target.select(); } catch (err) { /* ignora */ }
  });

  el.board.addEventListener("click", function (e) {
    var rc = alvo(e);
    if (!rc || !jogo) return;
    var k = rc.r * jogo.n + rc.c;
    if (jogo.ultimo === k) alternar();   /* segundo clique na mesma casa troca a direção */
    jogo.ultimo = k;
  });

  el.board.addEventListener("input", function (e) {
    var rc = alvo(e);
    if (!rc || !jogo || jogo.fim) return;
    var v = limpar(e.target.value);
    e.target.value = v;
    jogo.letras[rc.r][rc.c] = v;
    delete jogo.erradas[rc.r + "," + rc.c];
    if (el.status.getAttribute("data-tipo") === "erro") setStatus(statusPadrao());
    salvar();
    pintar();
    if (v) {
      avancar();
      if (vazias() === 0) conferir("tab", false);
      else if (auto) agendarAuto();
    }
  });

  el.board.addEventListener("keydown", function (e) {
    var rc = alvo(e);
    if (!rc || !jogo || e.ctrlKey || e.metaKey || e.altKey) return;
    switch (e.key) {
      case "ArrowLeft":  e.preventDefault(); mover(0, -1, "H"); break;
      case "ArrowRight": e.preventDefault(); mover(0, 1, "H"); break;
      case "ArrowUp":    e.preventDefault(); mover(-1, 0, "V"); break;
      case "ArrowDown":  e.preventDefault(); mover(1, 0, "V"); break;
      case "Enter":
      case " ":          e.preventDefault(); alternar(); break;
      case "Backspace":  if (!e.target.value) { e.preventDefault(); recuar(); } break;
    }
  });

  function abrirJogo() {
    el.start.hidden = true;
    el.game.hidden = false;
    if (dados) { montar(); return; }
    mensagem(t("loading"));
    carregar().then(function () {
      if (!el.game.hidden) montar();
    }).catch(function (e) {
      if (window.console) console.warn("Encruzilhada:", e.message);
      if (!el.game.hidden) mensagem(t("error"), true);
    });
  }

  el.play.addEventListener("click", abrirJogo);

  el.how.addEventListener("click", function () {
    if (typeof el.help.showModal === "function") el.help.showModal(); else el.help.setAttribute("open", "");
  });
  el.helpClose.addEventListener("click", function () {
    if (typeof el.help.close === "function") el.help.close(); else el.help.removeAttribute("open");
  });
  el.help.addEventListener("click", function (e) {
    if (e.target === el.help && typeof el.help.close === "function") el.help.close();
  });

  /* o main.js troca o atributo lang do <html> quando muda o idioma */
  new MutationObserver(function () {
    applyTexts();
    if (dados && !el.game.hidden) montar();
  }).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });

  pintarAuto();
  applyTexts();
  estadoBotoes();

  /* já busca a fase de hoje enquanto a pessoa está na capa */
  carregar().catch(function (e) { if (window.console) console.warn("Encruzilhada:", e.message); });
})();