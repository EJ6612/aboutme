// Sets the page's colour theme from whichever logo is in the header.
// To add a logo: add its file name and theme here, then give the theme
// an --accent colour in styles/newstyles.css (:root[data-theme="..."]).
const LOGO_THEMES = {
  "signature_new_logo_retro.png": "green",
  "signature_new_logo_retro_blue.png": "blue",
};

const logo = document.querySelector(".logo img");
if (logo) {
  const file = logo.getAttribute("src").split("/").pop();
  const theme = LOGO_THEMES[file];
  if (theme) document.documentElement.dataset.theme = theme;
}
