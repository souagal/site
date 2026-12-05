/* ==========================================================
   Site da Gal | página Portfólio
   Ampliar as artes (caixa de imagem) com setas e teclado.
   ========================================================== */

(function () {
  "use strict";

  var arts = Array.prototype.slice.call(document.querySelectorAll(".art"));
  var box = document.getElementById("lightbox");
  var img = document.getElementById("lightbox-img");
  var caption = document.getElementById("lightbox-caption");
  var current = 0;

  if (!arts.length || !box) return;

  var canModal = typeof box.showModal === "function";

  function show(index) {
    current = (index + arts.length) % arts.length;
    var art = arts[current];
    var name = art.getAttribute("data-name");

    img.src = art.getAttribute("data-full");
    img.alt = name;
    caption.textContent = name + "  ·  " + (current + 1) + " / " + arts.length;
  }

  function open(index) {
    if (!canModal) {
      // navegador sem <dialog>: abre a imagem numa nova aba
      window.open(arts[index].getAttribute("data-full"), "_blank", "noopener");
      return;
    }
    show(index);
    box.showModal();
  }

  arts.forEach(function (art, i) {
    art.addEventListener("click", function () { open(i); });
  });

  box.querySelector(".lb-close").addEventListener("click", function () { box.close(); });
  box.querySelector(".lb-prev").addEventListener("click", function () { show(current - 1); });
  box.querySelector(".lb-next").addEventListener("click", function () { show(current + 1); });

  // clicar fora da imagem fecha
  box.addEventListener("click", function (e) {
    if (e.target === box) box.close();
  });

  box.addEventListener("keydown", function (e) {
    if (e.key === "ArrowLeft") { e.preventDefault(); show(current - 1); }
    if (e.key === "ArrowRight") { e.preventDefault(); show(current + 1); }
  });
})();