// Neon theme: adds the background layers and the scroll reveal.
// Styles are in /styles/neon.css. Load with defer on every page.
//
// Scroll reveal: give any element class="reveal" and it fades up the first
// time it scrolls into view.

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
  const REVEAL_MS = 700; // matches the .reveal transition in neon.css
  const items = document.querySelectorAll(".reveal");

  // Once an item has faded in, remove the reveal class and its stagger delay.
  // Otherwise the reveal transition (and delay) would keep overriding the
  // item's own hover transition, making hover effects lag or jump.
  const finish = (el) => {
    el.classList.remove("reveal", "in");
    el.style.transitionDelay = "";
  };

  // Older browsers without IntersectionObserver: just show everything
  if (!("IntersectionObserver" in window)) {
    items.forEach(finish);
    return;
  }

  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      el.classList.add("in");
      io.unobserve(el);
      setTimeout(() => finish(el), REVEAL_MS + parseFloat(el.style.transitionDelay || 0) + 100);
    });
  }, { threshold: 0.15 });

  items.forEach((el, i) => {
    el.style.transitionDelay = (i % 3) * 90 + "ms";  // small stagger for items side by side
    io.observe(el);
  });
})();
