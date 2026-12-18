/* ==========================================================
   Site header (shared by every page)

   To use on a page, in <head>:
     <link rel="stylesheet" href="/styles/header.css" />
     <script src="/scripts/header.js"></script>     (no defer: it must run before <body>)
   and as the first thing in <body>:
     <site-header></site-header>

   The logo follows the visitor's light/dark setting, like the accent
   colour in styles/root.css (--accent): blue in light, green in dark.
   ========================================================== */

// Logo for each colour mode (swapped by <picture>, no JavaScript needed)
const SITE_LOGOS = {
  light: "/images/signatures/signature_new_logo_retro_blue.png",
  dark: "/images/signatures/signature_new_logo_retro.png",
};

// Links either side of the logo. icon: a single-colour image, used as a mask
// so it takes the link's text colour (see .sh-icon in header.css).
const NAV_LINKS = {
  left: [
    { href: "/projects/", label: "Projects", icon: "/images/topnav-icons/projects_retro.png" },
  ],
  right: [
    { href: "/contact/", label: "Contact", icon: "/images/topnav-icons/contact_retro.png" },
  ],
};

// "/projects/index.html" and "/projects" both become "/projects/"
function normalizePath(path) {
  path = path.replace(/index\.html$/, "");
  return path.endsWith("/") ? path : path + "/";
}

// Header flickers on only for the first page opened in this browser tab.
// Runs before the page is drawn, so later pages never show a flicker at all.
// sessionStorage lasts until the tab is closed; if it's blocked, the flicker just plays.
{
  let firstPageInTab = true;
  try {
    firstPageInTab = !sessionStorage.getItem("sh-intro-played");
    sessionStorage.setItem("sh-intro-played", "1");
  } catch (e) { /* storage unavailable: treat as first page */ }
  if (firstPageInTab) document.documentElement.classList.add("sh-intro");
}

// <site-header>: renders the bar when the element is added to the page.
// Marks the link for the current page with aria-current="page".
class SiteHeader extends HTMLElement {
  connectedCallback() {
    if (this.hasAttribute("data-rendered")) return;
    this.setAttribute("data-rendered", "");
    this.setAttribute("role", "banner");

    const here = normalizePath(location.pathname);
    const current = (href) => (normalizePath(href) === here ? ' aria-current="page"' : "");

    const link = ({ href, label, icon }) => `
      <a class="sh-link" href="${href}"${current(href)}>
        <span class="sh-icon" style="--icon: url('${icon}')" aria-hidden="true"></span>
        <span class="sh-text">${label}</span>
      </a>`;

    this.innerHTML = `
      <nav class="sh-bar" aria-label="Main">
        <div class="sh-side sh-left">${NAV_LINKS.left.map(link).join("")}</div>
        <a class="sh-logo" href="/" aria-label="Home"${current("/")}>
          <picture>
            <source srcset="${SITE_LOGOS.dark}" media="(prefers-color-scheme: dark)" />
            <img src="${SITE_LOGOS.light}" alt="Logo" />
          </picture>
        </a>
        <div class="sh-side sh-right">${NAV_LINKS.right.map(link).join("")}</div>
      </nav>`;
  }
}

customElements.define("site-header", SiteHeader);

// Desktop header shrinks once the page is scrolled a little (styles in header.css)
{
  const markScrolled = () => document.documentElement.classList.toggle("sh-scrolled", window.scrollY > 40);
  window.addEventListener("scroll", markScrolled, { passive: true });
  markScrolled();
}
