function startActivityViewer(photos, viewer) {
  if (typeof viewer.showModal !== "function") return;

  const links = [...photos.querySelectorAll("a")];
  const image = viewer.querySelector("img");
  const position = viewer.querySelector("[data-viewer-position]");
  let current = 0;

  function show(index) {
    current = (index + links.length) % links.length;
    const link = links[current];
    image.alt = link.querySelector("img").alt;
    image.src = link.href;
    position.textContent = `${current + 1} / ${links.length}`;
  }

  links.forEach((link, index) => {
    link.addEventListener("click", event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      show(index);
      viewer.showModal();
    });
  });
  viewer.querySelector("[data-viewer-prev]")?.addEventListener("click", () => show(current - 1));
  viewer.querySelector("[data-viewer-next]")?.addEventListener("click", () => show(current + 1));
  viewer.addEventListener("keydown", event => {
    const direction = { ArrowLeft: -1, ArrowUp: -1, ArrowRight: 1, ArrowDown: 1 }[event.key];
    if (direction && links.length > 1) {
      event.preventDefault();
      show(current + direction);
    }
  });
}

function startActivityGallery() {
  const gallery = document.getElementById("activities");
  if (!gallery) return;

  const photos = gallery.querySelector("#activity-photos");
  const viewer = gallery.querySelector("[data-activity-viewer]");
  if (viewer) startActivityViewer(photos, viewer);
  const [first, second] = photos.children;
  if (!second) return;

  const controls = gallery.querySelector("[data-activity-controls]");
  const toggle = controls.querySelector("[data-activity-toggle]");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let paused = reducedMotion.matches;
  let visible = false;
  let hovered = false;

  function move(direction) {
    const limit = photos.scrollWidth - photos.clientWidth;
    if (limit <= 1) return;

    const step = second.getBoundingClientRect().left - first.getBoundingClientRect().left;
    const current = Math.round(photos.scrollLeft / step);
    const last = Math.round(limit / step);
    const target = current + direction;
    const wraps = target > last || target < 0;
    const left = target > last ? 0 : Math.min(limit, target < 0 ? limit : target * step);
    photos.scrollTo({ left, behavior: wraps || reducedMotion.matches ? "instant" : "smooth" });
  }

  function setPaused(value) {
    paused = value;
    toggle.textContent = paused ? toggle.dataset.start : toggle.dataset.pause;
  }

  function updateControls() {
    const scrollable = photos.scrollWidth - photos.clientWidth > 1;
    controls.hidden = !scrollable;
    photos.tabIndex = scrollable ? 0 : -1;
  }

  controls.querySelector("[data-activity-prev]").addEventListener("click", () => move(-1));
  controls.querySelector("[data-activity-next]").addEventListener("click", () => move(1));
  toggle.addEventListener("click", () => setPaused(!paused));
  reducedMotion.addEventListener("change", () => {
    if (reducedMotion.matches) setPaused(true);
  });
  gallery.addEventListener("pointerenter", event => { hovered = event.pointerType === "mouse"; });
  gallery.addEventListener("pointerleave", () => { hovered = false; });
  new ResizeObserver(updateControls).observe(photos);
  new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; }).observe(photos);
  setPaused(paused);
  updateControls();

  window.setInterval(() => {
    if (!paused && visible && !document.hidden && !hovered && !viewer?.open && !gallery.matches(":focus-within")) move(1);
  }, 4500);
}

startActivityGallery();
