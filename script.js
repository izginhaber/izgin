(() => {
  "use strict";
  const slider = document.querySelector(".headline-slider");
  if (!slider) return;
  const track = slider.querySelector(".headline-track");
  const slides = Array.from(slider.querySelectorAll(".headline-slide"));
  const dots = Array.from(slider.querySelectorAll(".headline-dot"));
  const counter = slider.querySelector(".headline-counter");
  const format = n => String(n).padStart(2, "0");
  let index = 0, startX = 0, startY = 0, suppressClick = false;
  function show(next) {
    index = (next + slides.length) % slides.length;
    track.style.transform = "translateX(-" + (index * 100) + "%)";
    slides.forEach((slide, i) => {
      slide.setAttribute("aria-hidden", String(i !== index));
      slide.querySelector("a").tabIndex = i === index ? 0 : -1;
      if (i !== index) slide.setAttribute("inert", ""); else slide.removeAttribute("inert");
    });
    dots.forEach((dot, i) => {
      dot.classList.toggle("is-active", i === index);
      if (i === index) dot.setAttribute("aria-current", "true"); else dot.removeAttribute("aria-current");
    });
    counter.textContent = format(index + 1) + " / " + format(slides.length);
  }
  slider.querySelector(".headline-prev").addEventListener("click", () => show(index - 1));
  slider.querySelector(".headline-next").addEventListener("click", () => show(index + 1));
  dots.forEach((dot, i) => dot.addEventListener("click", () => show(i)));
  slider.addEventListener("keydown", e => {
    if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
      e.preventDefault();
      if (document.activeElement.closest(".headline-slide")) slider.focus();
      show(index + (e.key === "ArrowRight" ? 1 : -1));
    }
  });
  slider.addEventListener("touchstart", e => {
    startX = e.touches[0].clientX; startY = e.touches[0].clientY; suppressClick = false;
  }, {passive:true});
  slider.addEventListener("touchend", e => {
    const dx = e.changedTouches[0].clientX - startX;
    const dy = e.changedTouches[0].clientY - startY;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) {
      suppressClick = true; show(index + (dx < 0 ? 1 : -1));
    }
  }, {passive:true});
  slider.addEventListener("click", e => {
    if (suppressClick && e.target.closest(".headline-slide")) { e.preventDefault(); suppressClick = false; }
  }, true);
  show(0);
})();
