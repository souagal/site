/* ==========================================================
   Site da Gal | player com prévia
   Toca os primeiros minutos do vídeo (data-preview, em segundos).
   Depois pausa e mostra "Continuar no YouTube".
   Usa a API oficial do YouTube; ela só carrega quando a pessoa
   chega perto do player (passa o mouse, foca ou clica).
   ========================================================== */

(function () {
  "use strict";

  var root = document.getElementById("player");
  if (!root) return;

  var VIDEO_ID = root.getAttribute("data-video-id");
  var LIMIT = Number(root.getAttribute("data-preview")) || 180;
  var WATCH_URL = "https://www.youtube.com/watch?v=" + VIDEO_ID;

  var poster = root.querySelector(".player-poster");
  var surface = root.querySelector(".player-surface");
  var bar = root.querySelector(".player-bar");
  var btnPlay = root.querySelector(".pbtn-play");
  var btnMute = root.querySelector(".pbtn-mute");
  var btnFs = root.querySelector(".pbtn-fs");
  var seek = root.querySelector(".pseek");
  var timeEl = root.querySelector(".ptime");
  var endBox = root.querySelector(".player-end");
  var endLink = root.querySelector(".player-end-cta");
  var replayBtn = root.querySelector(".player-end-replay");
  var minEl = root.querySelector(".player-min");

  var yt = null;
  var ready = false;
  var loading = false;
  var failed = false;      // API ou vídeo não carregaram: o clique abre o YouTube
  var wantPlay = false;    // clicou em play antes do player ficar pronto
  var playing = false;
  var finished = false;
  var scrubbing = false;
  var timer = null;

  function t(key) {
    return window.galI18n ? window.galI18n.t(key) : key;
  }

  function fmt(sec) {
    sec = Math.max(0, Math.floor(sec));
    var s = sec % 60;
    return Math.floor(sec / 60) + ":" + (s < 10 ? "0" : "") + s;
  }

  /* ---------- Interface ---------- */

  function isFullscreen() {
    return document.fullscreenElement === root || document.webkitFullscreenElement === root;
  }

  function refreshLabels() {
    var muted = !!(yt && ready && yt.isMuted && yt.isMuted());
    var fs = isFullscreen();

    btnPlay.setAttribute("aria-label", t(playing ? "player.pause" : "player.play"));
    btnPlay.classList.toggle("is-playing", playing);

    btnMute.setAttribute("aria-label", t(muted ? "player.unmute" : "player.mute"));
    btnMute.classList.toggle("is-muted", muted);

    btnFs.setAttribute("aria-label", t(fs ? "player.exitfs" : "player.fullscreen"));
    root.classList.toggle("is-fs", fs);
  }

  function updateTime(sec) {
    var clamped = Math.min(sec, LIMIT);
    seek.value = clamped;
    seek.style.setProperty("--pct", (clamped / LIMIT) * 100 + "%");
    timeEl.textContent = fmt(clamped) + " / " + fmt(LIMIT);
    seek.setAttribute("aria-valuetext", timeEl.textContent);
  }

  /* ---------- API do YouTube ---------- */

  function loadApi(done, fail) {
    if (window.YT && window.YT.Player) { done(); return; }

    var previous = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = function () {
      if (typeof previous === "function") previous();
      done();
    };

    var script = document.createElement("script");
    script.src = "https://www.youtube.com/iframe_api";
    script.async = true;
    script.onerror = fail;
    document.head.appendChild(script);
  }

  function createPlayer() {
    var vars = {
      controls: 0,
      disablekb: 1,
      fs: 0,
      iv_load_policy: 3,
      rel: 0,
      playsinline: 1,
      modestbranding: 1
    };
    // "origin" só vale em http(s)
    if (/^https?:$/.test(location.protocol)) vars.origin = location.origin;

    yt = new window.YT.Player("player-frame", {
      host: "https://www.youtube-nocookie.com",
      videoId: VIDEO_ID,
      playerVars: vars,
      events: { onReady: onReady, onStateChange: onState, onError: onError }
    });
  }

  function prepare() {
    if (yt || loading || failed) return;
    loading = true;
    loadApi(createPlayer, function () { giveUp(); });
  }

  function giveUp() {
    failed = true;
    loading = false;
    wantPlay = false;
    root.classList.remove("is-loading");
  }

  function onReady() {
    ready = true;
    loading = false;
    refreshLabels();
    if (wantPlay) { wantPlay = false; yt.playVideo(); }
  }

  function onError() {
    giveUp();
  }

  function onState(e) {
    var state = e.data;

    if (state === 1) {                       // tocando
      playing = true;
      root.classList.add("is-started");
      root.classList.remove("is-loading");
      bar.hidden = false;
      startTimer();
    } else if (state === 2) {                // pausado
      playing = false;
      stopTimer();
    } else if (state === 0) {                // terminou antes do limite
      playing = false;
      stopTimer();
      finishPreview();
    }
    refreshLabels();
  }

  /* ---------- Controle da prévia ---------- */

  function startTimer() {
    if (timer) return;
    timer = setInterval(tick, 200);
  }

  function stopTimer() {
    clearInterval(timer);
    timer = null;
  }

  function tick() {
    if (!yt || !ready) return;
    var now = yt.getCurrentTime();
    if (now >= LIMIT) { finishPreview(); return; }
    if (!scrubbing) updateTime(now);
  }

  function finishPreview() {
    if (finished) return;
    finished = true;
    stopTimer();
    try { yt.pauseVideo(); } catch (err) { /* sem player: segue */ }

    playing = false;
    updateTime(LIMIT);
    root.classList.add("is-finished");
    bar.hidden = true;
    endBox.hidden = false;
    refreshLabels();
    endLink.focus({ preventScroll: true });
  }

  function replay() {
    finished = false;
    root.classList.remove("is-finished");
    endBox.hidden = true;
    bar.hidden = false;
    updateTime(0);
    yt.seekTo(0, true);
    yt.playVideo();
    btnPlay.focus({ preventScroll: true });
  }

  function togglePlay() {
    if (!yt || !ready || finished) return;
    if (playing) yt.pauseVideo(); else yt.playVideo();
  }

  /* ---------- Eventos ---------- */

  poster.addEventListener("click", function () {
    if (failed) { window.open(WATCH_URL, "_blank", "noopener"); return; }
    if (yt && ready) { yt.playVideo(); return; }
    wantPlay = true;
    root.classList.add("is-loading");
    prepare();
  });

  // começa a carregar quando a pessoa chega perto
  ["pointerover", "focusin", "touchstart"].forEach(function (name) {
    root.addEventListener(name, prepare, { once: true, passive: true });
  });

  surface.addEventListener("click", togglePlay);
  btnPlay.addEventListener("click", togglePlay);
  replayBtn.addEventListener("click", replay);

  btnMute.addEventListener("click", function () {
    if (!yt || !ready) return;
    if (yt.isMuted()) yt.unMute(); else yt.mute();
    refreshLabels();
  });

  seek.addEventListener("input", function () {
    scrubbing = true;
    updateTime(Number(seek.value));
  });

  seek.addEventListener("change", function () {
    scrubbing = false;
    var target = Number(seek.value);
    if (target >= LIMIT) { finishPreview(); return; }
    if (yt && ready) yt.seekTo(target, true);
  });

  if (root.requestFullscreen || root.webkitRequestFullscreen) {
    btnFs.addEventListener("click", function () {
      if (isFullscreen()) {
        (document.exitFullscreen || document.webkitExitFullscreen).call(document);
      } else {
        (root.requestFullscreen || root.webkitRequestFullscreen).call(root);
      }
    });
    document.addEventListener("fullscreenchange", refreshLabels);
    document.addEventListener("webkitfullscreenchange", refreshLabels);
  } else {
    btnFs.hidden = true; // ex.: iPhone não deixa pôr uma área própria em tela cheia
  }

  document.addEventListener("gal:lang", refreshLabels);

  /* ---------- Início ---------- */

  seek.max = LIMIT;
  endLink.href = WATCH_URL + "&t=" + LIMIT + "s";
  minEl.textContent = Math.max(1, Math.round(LIMIT / 60));
  updateTime(0);
  refreshLabels();
})();