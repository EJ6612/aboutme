// Inserts the shared footer (/footer.html) into <div id="footer"></div>.
// Load at the end of <body> on every page.
//
// cache: "no-cache" makes the browser check for a newer footer.html on each
// visit (a cheap 304 when unchanged), so after a deploy an old cached footer
// can't end up mixed with newer stylesheets.
(() => {
  const placeholder = document.getElementById("footer");
  if (!placeholder) return;

  fetch("/footer.html", { cache: "no-cache" })
    .then((response) => {
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      return response.text();
    })
    .then((html) => {
      placeholder.innerHTML = html;
    })
    .catch((error) => {
      console.error("Couldn't load the footer:", error);
    });
})();
