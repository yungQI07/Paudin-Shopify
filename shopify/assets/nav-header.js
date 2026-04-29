(function () {
  function initNav(root) {
    if (!root || root.dataset.pkNavInit === "true") return;
    root.dataset.pkNavInit = "true";

    var toggle = root.querySelector("[data-nav-toggle]");
    var mobileMenu = root.querySelector("[data-mobile-menu]");

    if (!toggle || !mobileMenu) return;

    toggle.addEventListener("click", function () {
      var isOpen = toggle.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
      mobileMenu.hidden = !isOpen;
    });
  }

  function initAll() {
    document.querySelectorAll("[data-pk-nav]").forEach(initNav);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initAll);
  } else {
    initAll();
  }

  document.addEventListener("shopify:section:load", function (event) {
    initNav(event.target && event.target.querySelector("[data-pk-nav]"));
  });
})();
