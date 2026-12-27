(() => {
  const menuButton = document.getElementById("menu-button");
  const navigation = document.getElementById("nav-links");
  const header = menuButton.closest(".site-header");
  const mobile = window.matchMedia("(max-width: 900px)");
  const submenus = navigation.querySelectorAll(".nav-submenu");
  const languageSwitch = header.querySelector(".language-switch");
  const alternate = languageSwitch.getAttribute("href");
  function syncLanguageLink() {
    languageSwitch.href = alternate + location.search + location.hash;
  }
  syncLanguageLink();
  window.addEventListener("hashchange", syncLanguageLink);
  window.addEventListener("pageshow", syncLanguageLink);
  languageSwitch.addEventListener("click", syncLanguageLink);

  let activeLink = null;
  let closeTimer;

  function showSubmenu(link) {
    clearTimeout(closeTimer);
    if (activeLink === link) return;
    activeLink?.setAttribute("aria-expanded", "false");
    activeLink = link;
    activeLink?.setAttribute("aria-expanded", "true");
  }

  function syncSubmenus() {
    showSubmenu(null);
    for (const menu of submenus) {
      const link = menu.previousElementSibling;
      if (mobile.matches) {
        link.removeAttribute("aria-controls");
        link.removeAttribute("aria-expanded");
      } else {
        link.setAttribute("aria-controls", menu.id);
        link.setAttribute("aria-expanded", "false");
      }
    }
  }

  for (const menu of submenus) {
    const item = menu.parentElement;
    const link = menu.previousElementSibling;
    item.addEventListener("pointerenter", event => {
      if (!mobile.matches && event.pointerType === "mouse") showSubmenu(link);
    });
    item.addEventListener("pointerleave", () => {
      if (activeLink !== link || menu.contains(document.activeElement)) return;
      closeTimer = setTimeout(() => showSubmenu(null), 130);
    });
    item.addEventListener("focusout", event => {
      if (activeLink === link && !item.contains(event.relatedTarget)) showSubmenu(null);
    });
    link.addEventListener("focus", () => {
      if (!mobile.matches && link.matches(":focus-visible")) showSubmenu(link);
    });
    link.addEventListener("keydown", event => {
      if (mobile.matches || event.key !== "ArrowDown") return;
      event.preventDefault();
      showSubmenu(link);
      menu.querySelector("a")?.focus();
    });
  }

  function isOpen() {
    return menuButton.getAttribute("aria-expanded") === "true";
  }

  function setOpen(open) {
    navigation.classList.toggle("open", open);
    menuButton.setAttribute("aria-expanded", String(open));
    menuButton.setAttribute("aria-label", open ? menuButton.dataset.close : menuButton.dataset.open);
  }

  menuButton.addEventListener("click", () => setOpen(!isOpen()));
  navigation.addEventListener("click", event => {
    if (event.target.closest("a")) {
      showSubmenu(null);
      setOpen(false);
    }
  });
  document.addEventListener("keydown", event => {
    if (event.key !== "Escape") return;
    if (activeLink) {
      if (activeLink.parentElement.contains(document.activeElement)) activeLink.focus();
      showSubmenu(null);
    }
    if (isOpen()) {
      setOpen(false);
      menuButton.focus();
    }
  });
  document.addEventListener("click", event => {
    if (!navigation.contains(event.target)) showSubmenu(null);
    if (isOpen() && !header.contains(event.target)) setOpen(false);
  });
  mobile.addEventListener("change", () => {
    setOpen(false);
    syncSubmenus();
  });
  syncSubmenus();
  header.setAttribute("data-menu-ready", "");
})();
