/* =========================================================
   Nkoseta B Products — site scripts
   (mobile menu, product filter, enquiry form, footer year)
   ========================================================= */

(function () {
  "use strict";

  // Business details used by the enquiry form
  var EMAIL = "blessing30maseko@gmail.com";

  // ---------- Footer year ----------
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // ---------- Mobile menu ----------
  var toggle = document.getElementById("menu-toggle");
  var mobileNav = document.getElementById("mobile-navigation");
  if (toggle && mobileNav) {
    function setMenu(open) {
      mobileNav.classList.toggle("open", open);
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
    }
    toggle.addEventListener("click", function () {
      setMenu(toggle.getAttribute("aria-expanded") !== "true");
    });
    mobileNav.addEventListener("click", function (e) {
      if (e.target.closest("a")) setMenu(false);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") setMenu(false);
    });
    window.addEventListener("resize", function () {
      if (window.innerWidth >= 1024) setMenu(false);
    });
  }

  // ---------- Product filter (products page) ----------
  var filterBar = document.getElementById("filter-bar");
  if (filterBar) {
    var cards = document.querySelectorAll("#product-grid .product-card");
    filterBar.addEventListener("click", function (e) {
      var btn = e.target.closest("button[data-filter]");
      if (!btn) return;
      var wanted = btn.getAttribute("data-filter");
      filterBar.querySelectorAll("button").forEach(function (b) {
        b.setAttribute("aria-pressed", String(b === btn));
      });
      cards.forEach(function (card) {
        card.hidden = !(wanted === "all" || card.getAttribute("data-category") === wanted);
      });
    });
  }

  // ---------- Enquiry form (contact page) ----------
  var form = document.getElementById("enquiry-form");
  if (form) {
    var status = document.getElementById("form-status");
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      form.classList.add("was-validated");
      if (!form.reportValidity()) return;

      var data = new FormData(form);
      var get = function (k) { return String(data.get(k) || "").trim(); };
      var body = [
        "Hello Nkoseta B Products. I would like to make an enquiry.",
        "Full name: " + get("fullName"),
        "Phone number: " + get("phone"),
        "Product of interest: " + get("product"),
        "Quantity: " + get("quantity"),
        "Message: " + get("message")
      ].join("\n");

      var subject = "Product enquiry \u2014 Nkoseta B Products";
      window.location.href =
        "mailto:" + EMAIL +
        "?subject=" + encodeURIComponent(subject) +
        "&body=" + encodeURIComponent(body);

      if (status) status.classList.add("show");
    });
    form.addEventListener("change", function () {
      if (status) status.classList.remove("show");
    });
  }
})();
