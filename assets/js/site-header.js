(() => {
  // Keep old bookmarks working after sections move to a different page.
  function followLegacyLink() {
    const target = document.getElementById(location.hash.slice(1));
    if (target?.matches("a.legacy-link")) location.replace(target.href);
  }
  followLegacyLink();
  window.addEventListener("hashchange", followLegacyLink);

  const menuButton = document.getElementById("menu-button");
  const navigation = document.getElementById("nav-links");
  const header = menuButton.closest(".site-header");
  const mobile = window.matchMedia("(max-width: 960px)");
  const submenus = navigation.querySelectorAll(".nav-submenu");
  const languageSwitch = header.querySelector(".language-switch");
  const alternate = languageSwitch.getAttribute("href");
  function syncLanguageLink() {
    languageSwitch.href = alternate + location.search + location.hash;
  }
  syncLanguageLink();
  window.addEventListener("hashchange", syncLanguageLink);
  window.addEventListener("pageshow", syncLanguageLink);
  window.addEventListener("filterschange", syncLanguageLink);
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

  for (const menu of submenus) {
    const item = menu.parentElement;
    const trigger = menu.previousElementSibling;
    let pinned = false;
    item.addEventListener("pointerenter", event => {
      if (!mobile.matches && event.pointerType === "mouse" && activeLink !== trigger) {
        pinned = false;
        showSubmenu(trigger);
      }
    });
    item.addEventListener("pointerleave", () => {
      if (mobile.matches || activeLink !== trigger || pinned || menu.contains(document.activeElement)) return;
      closeTimer = setTimeout(() => showSubmenu(null), 150);
    });
    item.addEventListener("focusout", event => {
      if (activeLink === trigger && !item.contains(event.relatedTarget)) showSubmenu(null);
    });
    trigger.addEventListener("click", () => {
      pinned = activeLink !== trigger || !pinned;
      showSubmenu(pinned ? trigger : null);
    });
    item.addEventListener("keydown", event => {
      if (event.key !== "ArrowDown" || menu.contains(event.target)) return;
      event.preventDefault();
      pinned = true;
      showSubmenu(trigger);
      menu.querySelector("a")?.focus();
    });
  }

  function isOpen() {
    return menuButton.getAttribute("aria-expanded") === "true";
  }

  function setOpen(open) {
    if (!open) showSubmenu(null);
    navigation.classList.toggle("open", open);
    menuButton.setAttribute("aria-expanded", String(open));
    menuButton.setAttribute("aria-label", open ? menuButton.dataset.close : menuButton.dataset.open);
  }

  menuButton.addEventListener("click", event => {
    setOpen(!isOpen());
    if (isOpen() && event.detail === 0) navigation.querySelector("a")?.focus();
  });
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
      return;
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
  });
  header.addEventListener("focusout", event => {
    if (event.relatedTarget && !header.contains(event.relatedTarget)) setOpen(false);
  });
  header.setAttribute("data-menu-ready", "");
})();
