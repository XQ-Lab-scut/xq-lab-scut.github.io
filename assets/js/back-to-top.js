(() => {
  const button = document.getElementById("back-to-top");
  const header = document.querySelector(".site-header");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  function updateVisibility() {
    button.hidden = window.scrollY < 160;
  }

  window.addEventListener("scroll", updateVisibility, { passive: true });
  window.addEventListener("pageshow", updateVisibility);
  button.addEventListener("click", () => {
    header.focus({ preventScroll: true });
    window.scrollTo({ top: 0, behavior: reducedMotion.matches ? "instant" : "smooth" });
  });
  updateVisibility();
})();
