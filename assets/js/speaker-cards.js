document.querySelectorAll(".speaker-card").forEach(card => {
  const front = card.querySelector(".speaker-front");
  const back = card.querySelector(".speaker-back");
  const show = front.querySelector("button");
  const close = back.querySelector("button");
  const abstract = back.querySelector("p");

  function flip(open, moveFocus = false) {
    card.dataset.flip = open ? "back" : "front";
    front.inert = open;
    back.inert = !open;
    if (open) abstract.scrollTop = 0;
    if (moveFocus) (open ? abstract : show).focus({ preventScroll: true });
  }

  flip(false);
  show.hidden = close.hidden = false;
  show.addEventListener("click", event => flip(true, event.detail === 0));
  close.addEventListener("click", event => flip(false, event.detail === 0));

  card.addEventListener("keydown", event => {
    if (event.key === "Escape" && !back.inert) flip(false, true);
  });
});
