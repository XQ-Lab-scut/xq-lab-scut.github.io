document.querySelectorAll(".student-interests").forEach((section, index) => {
  const text = section.querySelector("[data-interest-text]");
  const button = section.querySelector("[data-interest-toggle]");

  section.dataset.collapsible = "";
  text.id = `student-interests-${index + 1}`;
  button.setAttribute("aria-controls", text.id);

  const updateButton = () => {
    if (!section.hasAttribute("data-expanded")) {
      button.hidden = text.scrollHeight <= text.clientHeight + 1;
    }
  };

  button.addEventListener("click", () => {
    const expanded = section.toggleAttribute("data-expanded");
    button.setAttribute("aria-expanded", String(expanded));
    button.textContent = expanded ? button.dataset.less : button.dataset.more;
    updateButton();
  });

  new ResizeObserver(updateButton).observe(text);
  updateButton();
});
