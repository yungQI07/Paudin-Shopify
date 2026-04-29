(function () {
  function initCollection(root) {
    if (!root || root.dataset.pkCollectionInit === "true") return;
    root.dataset.pkCollectionInit = "true";

    var openBtn = root.querySelector("[data-filter-open]");
    var closeBtn = root.querySelector("[data-filter-close]");
    var backdrop = root.querySelector("[data-filter-backdrop]");
    var panel = root.querySelector("[data-filters-panel]");

    if (!openBtn || !panel) return;

    function openFilters() {
      root.classList.add("is-filters-open");
      openBtn.setAttribute("aria-expanded", "true");
      if (backdrop) backdrop.hidden = false;
      document.body.style.overflow = "hidden";
    }

    function closeFilters() {
      root.classList.remove("is-filters-open");
      openBtn.setAttribute("aria-expanded", "false");
      if (backdrop) backdrop.hidden = true;
      document.body.style.overflow = "";
    }

    openBtn.addEventListener("click", openFilters);
    if (closeBtn) closeBtn.addEventListener("click", closeFilters);
    if (backdrop) backdrop.addEventListener("click", closeFilters);

    panel.addEventListener("submit", function () {
      closeFilters();
    });
  }

  function initAll() {
    document.querySelectorAll("[data-pk-collection]").forEach(initCollection);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initAll);
  } else {
    initAll();
  }

  document.addEventListener("shopify:section:load", function (event) {
    initCollection(event.target && event.target.querySelector("[data-pk-collection]"));
  });
})();
