// Projects carousel on the home page.
// The slides sit in a horizontal scroll-snap track, so swiping and trackpad
// scrolling work natively; this script adds the arrows, dots and keyboard
// control, and keeps the dots in sync with whatever is in view.
// data-start on .project-carousel picks the first slide shown (0-based).

document.querySelectorAll(".project-carousel").forEach((root) => {
  const track = root.querySelector(".carousel-track");
  const slides = [...track.querySelectorAll(".project-slide")];
  const dotsWrap = root.querySelector(".carousel-dots");
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)");
  if (!slides.length) return;

  // One dot per slide, labelled with the slide's own heading
  const dots = slides.map((slide, i) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = "carousel-dot";
    dot.setAttribute("aria-label", slide.querySelector("h2")?.textContent.trim() || String(i + 1));
    dot.addEventListener("click", () => goTo(i));
    dotsWrap.append(dot);
    return dot;
  });

  let current = 0;

  function setCurrent(i) {
    current = i;
    dots.forEach((dot, j) => dot.setAttribute("aria-current", j === i ? "true" : "false"));
  }

  function goTo(i, instant = false) {
    const index = (i + slides.length) % slides.length; // wraps at both ends
    track.scrollTo({
      left: slides[index].offsetLeft,
      behavior: instant || reduceMotion.matches ? "auto" : "smooth",
    });
    setCurrent(index);
  }

  root.querySelector(".carousel-prev")?.addEventListener("click", () => goTo(current - 1));
  root.querySelector(".carousel-next")?.addEventListener("click", () => goTo(current + 1));

  track.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") { e.preventDefault(); goTo(current - 1); }
    if (e.key === "ArrowRight") { e.preventDefault(); goTo(current + 1); }
  });

  // Keep the dots in sync when the user swipes or scrolls directly
  let frame = 0;
  track.addEventListener("scroll", () => {
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => {
      const i = Math.round(track.scrollLeft / track.clientWidth);
      if (i !== current && slides[i]) setCurrent(i);
    });
  }, { passive: true });

  // Stay on the same slide when the layout width changes
  new ResizeObserver(() => goTo(current, true)).observe(track);

  goTo(Number(root.dataset.start) || 0, true);
});
