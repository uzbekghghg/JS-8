document.addEventListener("click", (e) => {
  const el = e.target;

  if (!el.classList.contains("color")) return;
  const color = getComputedStyle(el).background;
  if (el.classList.contains("paint")) {
    document.querySelectorAll(".box").forEach(b => {
      b.style.background = color;
    });
  }

  if (el.classList.contains("bg")) {
    document.body.style.background = color;
  }
});