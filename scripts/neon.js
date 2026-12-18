// Neon theme: adds the background layers and the scroll reveal.
// Styles are in /styles/neon.css. Load with defer.

(() => {
  const html = document.documentElement;
  html.classList.add("neon-js"); // lets the CSS hide .reveal items until they're revealed

  // Background layers: horizon grid (behind the page) and CRT scanlines (on top, click-through)
  const layer = (className) => {
    const el = document.createElement("div");
    el.className = className;
    el.setAttribute("aria-hidden", "true");
    return el;
  };
  document.body.prepend(layer("neon-horizon"), layer("neon-crt"));

  // Fade items up as they scroll into view
  const items = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    items.forEach((el) => el.classList.add("in"));
    return;
  }

  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in");
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  items.forEach((el, i) => {
    el.style.transitionDelay = (i % 3) * 90 + "ms";  // small stagger for items side by side
    io.observe(el);
  });
})();
