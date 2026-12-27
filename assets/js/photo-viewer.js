(() => {
  const viewer = document.querySelector("dialog.photo-viewer");
  if (typeof viewer?.showModal !== "function") return;

  const image = viewer.querySelector("img");
  for (const link of document.querySelectorAll("a[data-zoom]")) {
    link.setAttribute("aria-haspopup", "dialog");
    link.addEventListener("click", event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;

      event.preventDefault();
      image.alt = link.querySelector("img").alt || link.getAttribute("aria-label") || "";
      image.src = link.href;
      link.focus({ preventScroll: true });
      viewer.showModal();
    });
  }

  viewer.addEventListener("click", event => {
    if (event.target === viewer || event.target === image) viewer.close();
  });
})();
