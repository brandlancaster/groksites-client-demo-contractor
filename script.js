(function () {
  "use strict";

  // Mobile nav
  var header = document.querySelector(".site-header");
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");
  if (toggle && nav) {
    function closeNav() {
      toggle.setAttribute("aria-expanded", "false");
      nav.classList.remove("is-open");
      document.body.classList.remove("nav-open");
    }
    function openNav() {
      toggle.setAttribute("aria-expanded", "true");
      nav.classList.add("is-open");
      document.body.classList.add("nav-open");
    }
    toggle.addEventListener("click", function () {
      if (toggle.getAttribute("aria-expanded") === "true") closeNav();
      else openNav();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeNav();
    });
    nav.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", closeNav);
    });
    document.addEventListener("click", function (e) {
      if (!header) return;
      if (toggle.getAttribute("aria-expanded") === "true" && !header.contains(e.target)) {
        closeNav();
      }
    });
  }

  // Before / after compare sliders
  document.querySelectorAll("[data-compare]").forEach(function (el) {
    var range = el.querySelector("input[type=range]");
    if (!range) return;
    function set(v) {
      el.style.setProperty("--pos", v + "%");
      range.setAttribute("aria-valuenow", String(v));
    }
    range.addEventListener("input", function () { set(range.value); });
    set(range.value || 50);
  });

  // Sample quote / contact form (no backend)
  var form = document.getElementById("quote-form");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var msg = document.getElementById("form-msg");
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }
      var name = (form.querySelector("#name") || {}).value || "";
      name = String(name).replace(/[<>&"]/g, "");
      msg.innerHTML =
        "<strong>Thanks" + (name ? ", " + name : "") +
        " — this is a sample confirmation.</strong><br>The form isn’t connected, so nothing was sent. On a live site, this request would go to the Bowerholt office.";
      msg.classList.add("show");
      msg.setAttribute("role", "status");
      msg.tabIndex = -1;
      msg.focus();
    });
  }

  // Footer year
  var y = document.getElementById("year");
  if (y) y.textContent = String(new Date().getFullYear());
})();
