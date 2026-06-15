function triggerMenuAnimation(popupSelector = "#menu-popup", open = true, duration = 420) {
  const el = document.querySelector(popupSelector);
  if (!el) return;
  if (open) el.classList.remove("hidden");
  const cls = open ? "menu-open-anim" : "menu-close-anim";
  el.style.setProperty(open ? "--menu-open-dur" : "--menu-close-dur", duration + "ms");
  el.classList.remove("menu-open-anim", "menu-close-anim");
  void el.offsetWidth;
  el.classList.add(cls);
  setTimeout(() => {
    el.classList.remove(cls);
    if (!open) el.classList.add("hidden");
  }, duration + 20);
}