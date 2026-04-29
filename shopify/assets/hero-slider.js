(function () {
  function initHero(sectionEl) {
    if (!sectionEl || sectionEl.dataset.pkHeroInit === "true") return;
    sectionEl.dataset.pkHeroInit = "true";

    var slides = Array.prototype.slice.call(sectionEl.querySelectorAll("[data-slide]"));
    var dots = Array.prototype.slice.call(sectionEl.querySelectorAll("[data-dot]"));
    var prevBtn = sectionEl.querySelector("[data-prev]");
    var nextBtn = sectionEl.querySelector("[data-next]");
    var total = slides.length;
    var current = 0;
    var timer = null;
    var autoplayEnabled = sectionEl.getAttribute("data-autoplay") === "true";
    var intervalMs = parseInt(sectionEl.getAttribute("data-interval"), 10) || 4000;

    if (total <= 1) return;

    function render() {
      slides.forEach(function (slide, index) {
        slide.classList.toggle("is-active", index === current);
      });
      dots.forEach(function (dot, index) {
        var isActive = index === current;
        dot.classList.toggle("is-active", isActive);
        dot.setAttribute("aria-current", isActive ? "true" : "false");
      });
    }

    function goTo(index) {
      current = (index + total) % total;
      render();
      restartAuto();
    }

    function next() {
      goTo(current + 1);
    }

    function prev() {
      goTo(current - 1);
    }

    function stopAuto() {
      if (timer) {
        window.clearInterval(timer);
        timer = null;
      }
    }

    function startAuto() {
      if (!autoplayEnabled) return;
      stopAuto();
      timer = window.setInterval(next, intervalMs);
    }

    function restartAuto() {
      if (!autoplayEnabled) return;
      startAuto();
    }

    if (nextBtn) nextBtn.addEventListener("click", next);
    if (prevBtn) prevBtn.addEventListener("click", prev);
    dots.forEach(function (dot) {
      dot.addEventListener("click", function () {
        goTo(parseInt(dot.getAttribute("data-index"), 10) || 0);
      });
    });

    render();
    startAuto();
  }

  function initAllHeroes() {
    var sections = document.querySelectorAll("[data-pk-hero]");
    sections.forEach(initHero);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initAllHeroes);
  } else {
    initAllHeroes();
  }

  document.addEventListener("shopify:section:load", function (event) {
    initHero(event.target && event.target.querySelector("[data-pk-hero]"));
  });
})();
