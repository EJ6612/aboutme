/* ==========================================================
   Site header (shared by every page)

   To use on a page, in <head>:
     <link rel="stylesheet" href="/styles/header.css" />
     <script src="/scripts/header.js"></script>     (no defer: it must run before <body>)
   and as the first thing in <body>:
     <site-header></site-header>

   The logo picks the colour theme. Change DEFAULT_LOGO to switch it
   site-wide, or override one page with <site-header logo="blue">.
   To add a logo: add it to SITE_LOGOS, then give its name an --accent
   colour in styles/header.css (:root[data-theme="..."]).
   ========================================================== */

const SITE_LOGOS = {
  green: "/images/signatures/signature_new_logo_retro.png",
  blue: "/images/signatures/signature_new_logo_retro_blue.png",
};

const DEFAULT_LOGO = "green";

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

class SiteHeader extends HTMLElement {
  connectedCallback() {
    if (this.hasAttribute("data-rendered")) return;
    this.setAttribute("data-rendered", "");
    this.setAttribute("role", "banner");

    const requested = this.getAttribute("logo");
    const logo = requested in SITE_LOGOS ? requested : DEFAULT_LOGO;
    document.documentElement.dataset.theme = logo;

    const here = normalizePath(location.pathname);
    const current = (href) => (normalizePath(href) === here ? ' aria-current="page"' : "");

    const link = ({ href, label, icon }) => `
      <a class="sh-link" href="${href}"${current(href)}>
        <span class="sh-icon" style="--icon: url('${icon}')" aria-hidden="true"></span>
        <span class="sh-text">${label}</span>
      </a>`;

    this.innerHTML = `
      <nav class="sh-bar">
        <div class="sh-side sh-left">${NAV_LINKS.left.map(link).join("")}</div>
        <a class="sh-logo" href="/" aria-label="Home"${current("/")}>
          <img src="${SITE_LOGOS[logo]}" alt="Logo" />
        </a>
        <div class="sh-side sh-right">${NAV_LINKS.right.map(link).join("")}</div>
      </nav>`;
  }
}

customElements.define("site-header", SiteHeader);
