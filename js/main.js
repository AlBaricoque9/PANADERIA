/* Fleca i Pastisseria Alarcón: interacciones ligeras, sin dependencias. */

(function () {
  "use strict";

  var reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Menú móvil ---------- */
  var toggle = document.getElementById("navToggle");
  var menu = document.getElementById("navMenu");

  if (toggle && menu) {
    toggle.addEventListener("click", function () {
      var open = menu.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
    });

    menu.addEventListener("click", function (event) {
      if (event.target.tagName === "A" && menu.classList.contains("is-open")) {
        menu.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.setAttribute("aria-label", "Abrir menú");
      }
    });
  }

  /* ---------- Aparición de secciones al hacer scroll ---------- */
  var revealEls = document.querySelectorAll(".reveal");

  if (reducedMotion || !("IntersectionObserver" in window)) {
    revealEls.forEach(function (el) {
      el.classList.add("is-visible");
    });
  } else {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2, rootMargin: "0px 0px -40px 0px" }
    );

    revealEls.forEach(function (el) {
      observer.observe(el);
    });
  }

  /* ---------- La baguette: rebote elástico y migas al hacer clic ---------- */
  var baguette = document.getElementById("baguette");

  if (baguette && !reducedMotion) {
    var scene = baguette.parentElement;

    baguette.addEventListener("click", function () {
      if (baguette.classList.contains("is-boinging")) return;

      baguette.classList.add("is-boinging");

      for (var i = 0; i < 7; i++) {
        var crumb = document.createElement("span");
        crumb.className = "crumb";
        var angle = (Math.PI * 2 * i) / 7 + Math.random() * 0.6;
        var distance = 90 + Math.random() * 70;
        crumb.style.setProperty("--dx", Math.cos(angle) * distance + "px");
        crumb.style.setProperty("--dy", Math.sin(angle) * distance - 40 + "px");
        scene.appendChild(crumb);
        crumb.addEventListener("animationend", function () {
          this.remove();
        });
      }

      baguette.addEventListener(
        "animationend",
        function () {
          baguette.classList.remove("is-boinging");
        },
        { once: true }
      );
    });
  }

  /* ---------- Año del footer ---------- */
  var year = document.getElementById("year");
  if (year) {
    year.textContent = String(new Date().getFullYear());
  }
})();
