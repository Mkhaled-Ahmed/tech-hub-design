const navItems = [
  {
    label: "Home",
    href: "index.html",
  },
  {
    label: "Pages",
    href: "about.html",
    items: [
      ["About Us", "about.html"],
      ["Solutions", "solutions.html"],
      ["Technologies & AI", "technologies-ai.html"],
      ["Industries", "industries.html"],
      ["Insights", "insights.html"],
      ["Support", "support.html"],
      ["Privacy Policy", "privacy-policy.html"],
      ["Legal", "legal.html"]
    ]
  },
  {
    label: "Portfolio",
    href: "projects.html",
    items: [
      ["Projects", "projects.html"],
      ["Case Studies", "insights.html#case-studies"],
      ["Client Showcase", "index.html#clients-showcase"],
      ["Partner Milestones", "projects.html#success-stories"]
    ]
  },
  {
    label: "Service",
    href: "services.html",
    items: [
      ["All Services", "services.html"],
      ["IT Consulting", "services.html#consulting"],
      ["Cloud Infrastructure", "services.html#cloud"],
      ["Managed IT", "services.html#managed"],
      ["Outsourcing", "services.html#outsourcing"],
      ["AI Enablement", "technologies-ai.html#ai"]
    ]
  },
  {
    label: "Jobs",
    href: "careers.html",
    items: [
      ["Job Openings", "careers.html#job-openings"],
      ["Tech-Hub Academy", "careers.html#academy"],
      ["Contact HR", "contact.html#contact-form"]
    ]
  },
  {
    label: "Contact",
    href: "contact.html"
  }
];

const footerGroups = [
  {
    title: "Quick Links",
    links: [
      ["About Us", "about.html"],
      ["Solutions", "solutions.html"],
      ["Services", "services.html"],
      ["Projects", "projects.html"],
      ["Insights", "insights.html"],
      ["Careers", "careers.html"],
      ["Support", "support.html"],
      ["Legal", "legal.html"]
    ]
  },
  {
    title: "Services",
    links: [
      ["IT Consulting", "services.html#consulting"],
      ["Cloud Infrastructure", "services.html#cloud"],
      ["Managed IT", "services.html#managed"],
      ["Outsourcing", "services.html#outsourcing"],
      ["AI Enablement", "technologies-ai.html#ai"]
    ]
  },
  {
    title: "Solutions",
    links: [
      ["Courier Management", "solutions.html#courier"],
      ["Procure to Pay P2P", "solutions.html#p2p"],
      ["Enterprise Integration", "solutions.html#integration"],
      ["Banking Programs", "industries.html#banking"],
      ["Privacy Policy", "privacy-policy.html"]
    ]
  }
];

function currentPage() {
  const page = window.location.pathname.split("/").pop();
  return page || "index.html";
}

function ensureShellStyles() {
  if (document.getElementById("techhub-shared-shell-css")) return;

  const style = document.createElement("style");
  style.id = "techhub-shared-shell-css";

  style.textContent = `
    body {
      overflow-x: hidden;
    }

    .container-shell {
      width: min(1240px, calc(100% - 40px));
      margin-inline: auto;
    }

    .th-navbar-shell {
      width: min(1420px, calc(100% - 40px));
      margin-inline: auto;
    }

    /* =========================
       Premium Compact Navbar
    ========================= */

    #siteHeader {
      position: sticky;
      top: 0;
      z-index: 1000;
      color: #ffffff;
      background:
        linear-gradient(90deg, rgba(0, 43, 34, .98), rgba(5, 68, 55, .94)),
        url("https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1800&q=80") center right / cover no-repeat;
      border-bottom: 1px solid rgba(201, 242, 105, .18);
      box-shadow: 0 18px 42px rgba(0, 32, 26, .12);
      overflow: visible;
    }

    #siteHeader::before {
      content: "";
      position: absolute;
      inset: 0;
      pointer-events: none;
      background:
        linear-gradient(90deg, rgba(0, 27, 22, .82), rgba(0, 27, 22, .18) 58%, rgba(0, 27, 22, .42)),
        linear-gradient(90deg, transparent, rgba(255, 255, 255, .045), transparent);
    }

    #siteHeader.is-scrolled {
      box-shadow: 0 18px 42px rgba(0, 32, 26, .28);
    }

    #siteHeader .th-navbar-shell {
      position: relative;
      z-index: 1;
      min-height: 82px;
      display: grid;
      grid-template-columns: auto minmax(180px, 235px) minmax(440px, 1fr) auto;
      align-items: center;
      gap: 24px;
    }

    .th-brand {
      display: inline-flex;
      align-items: center;
      gap: 12px;
      color: #ffffff;
      text-decoration: none;
      min-width: max-content;
    }

    .th-brand-mark {
      position: relative;
      width: 38px;
      height: 46px;
      flex: 0 0 auto;
      display: grid;
      place-items: center;
    }

    .th-brand-mark::before,
    .th-brand-mark::after {
      content: "";
      position: absolute;
      width: 22px;
      height: 22px;
      border: 6px solid #c9f269;
      border-radius: 5px;
    }

    .th-brand-mark::before {
      left: 0;
      bottom: 5px;
      border-right-color: transparent;
      border-top-color: transparent;
    }

    .th-brand-mark::after {
      right: 0;
      top: 4px;
      border-left-color: transparent;
      border-bottom-color: transparent;
    }

    .th-brand-dot {
      width: 14px;
      height: 14px;
      border-radius: 3px;
      background: #ffffff;
      box-shadow: 0 0 0 1px rgba(255, 255, 255, .16);
      z-index: 1;
      transform: translate(-2px, 2px);
    }

    .th-brand-word {
      color: #ffffff;
      font-size: 30px;
      line-height: 1;
      font-weight: 900;
      letter-spacing: -.055em;
      white-space: nowrap;
    }

    .th-brand-word span {
      color: #c9f269;
    }

    .th-search {
      display: flex;
      align-items: center;
      gap: 10px;
      min-width: 0;
      height: 44px;
      padding: 0 14px;
      border: 1px solid rgba(255, 255, 255, .13);
      border-radius: 999px;
      background: rgba(255, 255, 255, .08);
      color: rgba(255, 255, 255, .86);
    }

    .th-search i {
      width: 21px;
      height: 21px;
      flex: 0 0 auto;
      stroke-width: 2.35;
    }

    .th-search input {
      width: 100%;
      min-width: 0;
      border: 0;
      outline: 0;
      background: transparent;
      color: #ffffff;
      font-size: 14px;
      font-weight: 600;
    }

    .th-search input::placeholder {
      color: rgba(255, 255, 255, .58);
    }

    .th-search:focus-within {
      border-color: rgba(201, 242, 105, .55);
      background: rgba(255, 255, 255, .11);
    }

    .th-search:focus-within i,
    .th-search:focus-within input::placeholder {
      color: #c9f269;
    }

    #siteHeader .th-desktop-nav {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: clamp(16px, 1.45vw, 28px);
      min-width: 0;
    }

    #siteHeader .nav-link {
      position: relative;
      display: inline-flex;
      align-items: center;
      gap: 6px;
      border: 0;
      background: transparent;
      padding: 12px 0;
      color: rgba(255, 255, 255, .94);
      text-decoration: none;
      white-space: nowrap;
      font-size: 15px;
      line-height: 1;
      font-weight: 850;
      letter-spacing: -.01em;
      cursor: pointer;
      transition: color .2s ease;
    }

    #siteHeader .nav-link::after {
      content: "";
      position: absolute;
      left: 0;
      bottom: 4px;
      width: 0;
      height: 2px;
      border-radius: 999px;
      background: #c9f269;
      transition: width .2s ease;
    }

    #siteHeader .nav-link i {
      width: 15px;
      height: 15px;
      stroke-width: 2.5;
      transition: transform .18s ease;
    }

    #siteHeader .nav-link:hover,
    #siteHeader .nav-link.active,
    #siteHeader .dropdown:hover > .nav-link,
    #siteHeader .dropdown.is-open > .nav-link {
      color: #c9f269;
    }

    #siteHeader .nav-link:hover::after,
    #siteHeader .nav-link.active::after,
    #siteHeader .dropdown:hover > .nav-link::after,
    #siteHeader .dropdown.is-open > .nav-link::after {
      width: 100%;
    }

    #siteHeader .dropdown:hover > .nav-link i,
    #siteHeader .dropdown.is-open > .nav-link i {
      transform: translateX(2px);
    }

    #siteHeader .dropdown {
      position: relative;
    }

    #siteHeader .dropdown-panel {
      position: absolute;
      left: 50%;
      top: calc(100% + 18px);
      z-index: 50;
      display: grid;
      gap: 4px;
      width: max-content;
      min-width: 250px;
      max-width: 320px;
      padding: 10px;
      border: 1px solid rgba(229, 234, 221, .95);
      border-radius: 12px;
      background: #ffffff;
      box-shadow: 0 28px 70px rgba(0, 24, 20, .28);
      opacity: 0;
      visibility: hidden;
      pointer-events: none;
      transform: translate(-50%, 10px);
      transition: opacity .18s ease, visibility .18s ease, transform .18s ease;
    }

    #siteHeader .dropdown-panel::before {
      content: "";
      position: absolute;
      left: 0;
      right: 0;
      top: -18px;
      height: 18px;
    }

    #siteHeader .dropdown-panel a {
      display: flex;
      align-items: center;
      gap: 10px;
      min-height: 40px;
      padding: 0 12px;
      border-radius: 8px;
      color: #173a32;
      text-decoration: none;
      font-size: 13px;
      font-weight: 850;
      transition: background .18s ease, color .18s ease, transform .18s ease;
    }

    #siteHeader .dropdown-panel a:hover {
      background: #f3f7ea;
      color: #4f7d0c;
      transform: translateX(2px);
    }

    #siteHeader .dropdown-panel i {
      width: 15px;
      height: 15px;
      color: #8fbd21;
      flex: 0 0 auto;
    }

    #siteHeader .dropdown.is-open .dropdown-panel,
    #siteHeader .dropdown:hover .dropdown-panel,
    #siteHeader .dropdown:focus-within .dropdown-panel {
      display: grid !important;
      opacity: 1 !important;
      visibility: visible !important;
      transform: translate(-50%, 0) !important;
      pointer-events: auto !important;
    }

    .th-actions {
      display: flex;
      align-items: center;
      justify-content: flex-end;
      gap: 18px;
      min-width: max-content;
    }

    .th-header-cta {
      display: inline-flex;
      align-items: center;
      gap: 10px;
      color: #ffffff;
      text-decoration: none;
      min-width: auto;
    }

    .th-cta-icon {
      width: 46px;
      height: 46px;
      border-radius: 50%;
      display: grid;
      place-items: center;
      background: #c9f269;
      color: #063a31;
      flex: 0 0 auto;
      box-shadow: 0 18px 36px rgba(201, 242, 105, .22);
      transition: transform .2s ease, box-shadow .2s ease;
    }

    .th-header-cta:hover .th-cta-icon {
      transform: translateY(-2px);
      box-shadow: 0 22px 44px rgba(201, 242, 105, .32);
    }

    .th-cta-icon i {
      width: 21px;
      height: 21px;
      stroke-width: 2.1;
    }

    .th-cta-copy {
      display: grid;
      gap: 6px;
      align-content: center;
    }

    .th-cta-label {
      font-size: 16px;
      line-height: 1;
      font-weight: 900;
      letter-spacing: -.02em;
    }

    .th-cta-zigzag {
      width: 84px;
      height: 9px;
      color: rgba(255, 255, 255, .78);
    }

    .th-lang {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      min-height: 46px;
      padding-left: 18px;
      border-left: 1px solid rgba(255, 255, 255, .16);
      color: #ffffff;
      font-size: 14px;
      font-weight: 850;
      white-space: nowrap;
    }

    .th-lang-flag {
      width: 21px;
      height: 14px;
      border-radius: 1px;
      box-shadow: 0 0 0 1px rgba(255, 255, 255, .22);
      background:
        linear-gradient(33deg, transparent 43%, #fff 44%, #fff 50%, #c8102e 51%, #c8102e 55%, #fff 56%, #fff 61%, transparent 62%),
        linear-gradient(147deg, transparent 43%, #fff 44%, #fff 50%, #c8102e 51%, #c8102e 55%, #fff 56%, #fff 61%, transparent 62%),
        linear-gradient(90deg, transparent 40%, #fff 40%, #fff 60%, transparent 60%),
        linear-gradient(0deg, transparent 34%, #fff 34%, #fff 66%, transparent 66%),
        linear-gradient(90deg, transparent 45%, #c8102e 45%, #c8102e 55%, transparent 55%),
        linear-gradient(0deg, transparent 41%, #c8102e 41%, #c8102e 59%, transparent 59%),
        #012169;
      flex: 0 0 auto;
    }

    .th-grid-button {
      width: 46px;
      height: 46px;
      border: 0;
      border-radius: 50%;
      display: none;
      place-items: center;
      background: #ffffff;
      color: #24483f;
      box-shadow: 0 16px 34px rgba(0, 24, 20, .14);
      cursor: pointer;
      transition: background .2s ease, transform .2s ease;
    }

    .th-grid-button i {
      width: 23px;
      height: 23px;
      stroke-width: 2.3;
    }

    .th-grid-button:hover,
    .th-grid-button[aria-expanded="true"] {
      background: #c9f269;
      transform: translateY(-1px);
    }

    #mobileMenu.mobile-menu {
      position: relative;
      z-index: 1;
      max-height: 0;
      overflow: hidden;
      border-top: 1px solid transparent;
      background: rgba(0, 43, 34, .98);
      transition: max-height .26s ease, border-color .26s ease;
    }

    #mobileMenu.mobile-menu.is-open,
    #mobileMenu.mobile-menu.open {
      max-height: 90vh;
      overflow-y: auto;
      border-color: rgba(255, 255, 255, .12);
      display: block;
    }

    .th-mobile-inner {
      width: min(1120px, calc(100% - 32px));
      margin-inline: auto;
      display: grid;
      gap: 6px;
      padding: 18px 0 22px;
    }

    .th-mobile-item {
      display: flex;
      align-items: center;
      justify-content: space-between;
      min-height: 44px;
      padding: 0 12px;
      border-radius: 8px;
      color: rgba(255, 255, 255, .9);
      text-decoration: none;
      font-size: 15px;
      font-weight: 850;
    }

    .th-mobile-item:hover,
    .th-mobile-item.is-active {
      background: rgba(255, 255, 255, .08);
      color: #c9f269;
    }

    .th-mobile-item i {
      width: 16px;
      height: 16px;
      flex: 0 0 auto;
    }

    .th-mobile-sublinks {
      display: grid;
      gap: 2px;
      margin: 0 0 6px 14px;
      padding-left: 14px;
      border-left: 1px solid rgba(255, 255, 255, .14);
    }

    .th-mobile-sublinks a {
      color: rgba(255, 255, 255, .62);
      text-decoration: none;
      font-size: 13px;
      font-weight: 700;
      padding: 6px 0;
    }

    .th-mobile-sublinks a:hover {
      color: #c9f269;
    }

    /* =========================
       Shared Components
    ========================= */

    .btn-primary {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 9px;
      min-height: 46px;
      padding: 0 24px;
      border-radius: 999px;
      background: #002b22;
      color: #ffffff;
      font-size: 14px;
      font-weight: 900;
      white-space: nowrap;
      border: 0;
      box-shadow: 0 16px 28px rgba(0,43,34,.12);
      text-decoration: none;
    }

    .btn-primary:hover {
      transform: translateY(-2px);
      background: #064636;
      box-shadow: 0 20px 35px rgba(0,43,34,.18);
    }

    [data-component="site-footer"] .dark-pattern {
      background:
        radial-gradient(circle at 16% 12%, rgba(201,242,105,.16), transparent 26%),
        radial-gradient(circle at 92% 82%, rgba(201,242,105,.13), transparent 30%),
        #06152d;
      color: #ffffff;
      position: relative;
      overflow: hidden;
    }

    [data-component="site-footer"] a {
      text-decoration: none;
    }

    #backToTop {
      opacity: 0;
      pointer-events: none;
      transform: translateY(8px);
      transition: opacity .2s ease, transform .2s ease;
    }

    #backToTop.is-visible {
      opacity: 1;
      pointer-events: auto;
      transform: translateY(0);
    }

    .field-error {
      border-color: #ef4444 !important;
      box-shadow: 0 0 0 3px rgba(239,68,68,.12);
    }

    /* =========================
       Responsive
    ========================= */

    @media (max-width: 1380px) {
      #siteHeader .th-navbar-shell {
        grid-template-columns: auto minmax(400px, 1fr) auto;
      }

      .th-search {
        display: none;
      }

      #siteHeader .th-desktop-nav {
        gap: 18px;
      }

      #siteHeader .nav-link {
        font-size: 14px;
      }

      .th-header-cta {
        gap: 8px;
      }

      .th-cta-icon {
        width: 42px;
        height: 42px;
      }

      .th-cta-label {
        font-size: 15px;
      }

      .th-cta-zigzag {
        width: 72px;
      }
    }

    @media (max-width: 1180px) {
      #siteHeader .th-navbar-shell {
        grid-template-columns: 1fr auto;
        min-height: 74px;
        width: min(100% - 28px, 1420px);
      }

      #siteHeader .th-desktop-nav,
      .th-header-cta,
      .th-lang {
        display: none;
      }

      .th-grid-button {
        display: grid;
      }

      .th-brand-word {
        font-size: 28px;
      }

      .th-brand-mark {
        width: 36px;
        height: 43px;
      }
    }

    @media (max-width: 767px) {
      .container-shell {
        width: min(100% - 28px, 1240px);
      }

      .th-navbar-shell {
        width: min(100% - 24px, 1420px);
      }

      #siteHeader .th-navbar-shell {
        min-height: 70px;
      }

      .th-brand {
        gap: 10px;
      }

      .th-brand-word {
        font-size: 24px;
      }

      .th-brand-mark {
        width: 32px;
        height: 38px;
      }

      .th-brand-mark::before,
      .th-brand-mark::after {
        width: 19px;
        height: 19px;
        border-width: 5px;
      }

      .th-brand-dot {
        width: 12px;
        height: 12px;
      }

      .th-grid-button {
        width: 42px;
        height: 42px;
      }
    }
  `;

  document.head.appendChild(style);
}

function ensureLayoutMounts() {
  const body = document.body;
  const main = document.querySelector("main");

  if (!document.querySelector('[data-component="site-header"]')) {
    if (main) {
      let node = body.firstElementChild;

      while (node && node !== main) {
        const next = node.nextElementSibling;

        if (!["SCRIPT", "STYLE", "LINK"].includes(node.tagName)) {
          node.remove();
        }

        node = next;
      }
    } else {
      document.querySelector("body > header")?.remove();
      document.querySelector("body > .topbar")?.remove();
    }

    const headerMount = document.createElement("div");
    headerMount.dataset.component = "site-header";
    body.insertBefore(headerMount, main || body.firstChild);
  }

  if (!document.querySelector('[data-component="site-footer"]')) {
    document.querySelectorAll("body > footer").forEach((footer) => footer.remove());
    document.querySelectorAll("main > footer, main > section.footer, main > section.footer-grid").forEach((footer) => footer.remove());

    const footerMount = document.createElement("div");
    footerMount.dataset.component = "site-footer";

    if (main) {
      main.insertAdjacentElement("afterend", footerMount);
    } else {
      body.appendChild(footerMount);
    }
  }
}

function isActive(item) {
  const page = currentPage();
  const itemPage = item.href.split("#")[0];

  if (itemPage === page) return true;

  return (item.items || []).some((entry) => {
    const entryPage = entry[1].split("#")[0];
    return entryPage === page && entryPage !== "index.html";
  });
}

function renderHeader() {
  const target = document.querySelector('[data-component="site-header"]');
  if (!target) return;

  const desktopLinks = navItems.map((item) => {
    const activeClass = isActive(item) ? " active" : "";

    if (!item.items) {
      return `<a class="nav-link${activeClass}" href="${item.href}">${item.label}</a>`;
    }

    const icon = item.label === "Home" ? "chevron-down" : "chevron-right";

    const links = item.items.map(([label, href]) => `
      <a href="${href}">
        <i data-lucide="chevron-right"></i>
        <span>${label}</span>
      </a>
    `).join("");

    return `
      <div class="dropdown">
        <button class="nav-link${activeClass}" data-dropdown-button type="button" aria-expanded="false">
          ${item.label}
          <i data-lucide="${icon}"></i>
        </button>

        <div class="dropdown-panel">
          <a href="${item.href}">
            <i data-lucide="arrow-up-right"></i>
            <span>View ${item.label}</span>
          </a>
          ${links}
        </div>
      </div>
    `;
  }).join("");

  const mobileLinks = navItems.map((item) => {
    const activeClass = isActive(item) ? " is-active" : "";

    const subItems = item.items ? `
      <div class="th-mobile-sublinks">
        ${item.items.map(([label, href]) => `<a href="${href}">${label}</a>`).join("")}
      </div>
    ` : "";

    return `
      <div>
        <a href="${item.href}" class="th-mobile-item${activeClass}">
          ${item.label}
          <i data-lucide="chevron-right"></i>
        </a>
        ${subItems}
      </div>
    `;
  }).join("");

  target.innerHTML = `
    <header id="siteHeader">
      <div class="th-navbar-shell">
        <a href="index.html" class="th-brand" aria-label="Tech Hub home">
          <span class="th-brand-mark" aria-hidden="true">
            <span class="th-brand-dot"></span>
          </span>
          <span class="th-brand-word">Tech<span>Hub</span></span>
        </a>

        <form class="th-search" role="search" aria-label="Site search" onsubmit="event.preventDefault()">
          <i data-lucide="search"></i>
          <input type="search" placeholder="Search..." aria-label="Search">
        </form>

        <nav class="th-desktop-nav" aria-label="Primary navigation">
          ${desktopLinks}
        </nav>

        <div class="th-actions">
          <a href="contact.html" class="th-header-cta">
            <span class="th-cta-icon">
              <i data-lucide="message-square"></i>
            </span>

            <span class="th-cta-copy">
              <span class="th-cta-label">Get Started</span>
              <svg class="th-cta-zigzag" viewBox="0 0 124 12" fill="none" aria-hidden="true" focusable="false">
                <path d="M1 10 L9 2 L17 10 L25 2 L33 10 L41 2 L49 10 L57 2 L65 10 L73 2 L81 10 L89 2 L97 10 L105 2 L113 10 L123 1" stroke="currentColor" stroke-width="2"/>
              </svg>
            </span>
          </a>

          <span class="th-lang" aria-label="Language: English">
            <span class="th-lang-flag" aria-hidden="true"></span>
            <span>En</span>
          </span>

          <button id="mobileMenuToggle" class="th-grid-button" type="button" aria-expanded="false" aria-controls="mobileMenu" aria-label="Open menu">
            <i data-lucide="layout-grid"></i>
          </button>
        </div>
      </div>

      <div id="mobileMenu" class="mobile-menu">
        <div class="th-mobile-inner">
          ${mobileLinks}
        </div>
      </div>
    </header>
  `;
}

function renderFooter() {
  const target = document.querySelector('[data-component="site-footer"]');
  if (!target) return;

  const linkGroups = footerGroups.map((group) => `
    <div>
      <h3 class="text-sm font-extrabold uppercase text-white">${group.title}</h3>
      <ul class="mt-5 space-y-3">
        ${group.links.map(([label, href]) => `
          <li>
            <a class="text-sm text-white/68 hover:text-cyan-300" href="${href}">${label}</a>
          </li>
        `).join("")}
      </ul>
    </div>
  `).join("");

  target.innerHTML = `
    <footer class="dark-pattern bg-[#06152d] text-white">
      <div class="container-shell relative z-10 grid gap-10 py-16 lg:grid-cols-[1.25fr_2fr_1.15fr]">
        <div>
          <a href="index.html" class="flex items-center gap-3">
            <span class="flex h-11 w-11 items-center justify-center rounded-lg bg-white text-[#06152d]">
              <i data-lucide="network" class="h-6 w-6 text-blue-600"></i>
            </span>
            <span>
              <span class="block text-xl font-black">Tech Hub</span>
              <span class="block text-xs font-bold uppercase text-cyan-200">Enterprise Solutions</span>
            </span>
          </a>

          <p class="mt-6 max-w-sm text-sm leading-7 text-white/70">
            Tech Hub is an IBM Platinum Partner in Egypt and a Red Hat Advanced Business Partner,
            delivering AI, cloud, integration, automation, managed services, and outsourcing across Egypt, MEA, and GCC markets.
          </p>

          <div class="mt-6 flex gap-3">
            <a class="flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 text-white/75 hover:border-cyan-300 hover:text-cyan-300" href="#" aria-label="Social profile">
              <i data-lucide="share-2" class="h-4 w-4"></i>
            </a>
            <a class="flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 text-white/75 hover:border-cyan-300 hover:text-cyan-300" href="#" aria-label="Updates feed">
              <i data-lucide="rss" class="h-4 w-4"></i>
            </a>
            <a class="flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 text-white/75 hover:border-cyan-300 hover:text-cyan-300" href="#" aria-label="Video channel">
              <i data-lucide="circle-play" class="h-4 w-4"></i>
            </a>
          </div>
        </div>

        <div class="grid gap-8 sm:grid-cols-3">
          ${linkGroups}
        </div>

        <div>
          <h3 class="text-sm font-extrabold uppercase text-white">Newsletter</h3>
          <p class="mt-5 text-sm leading-7 text-white/70">
            Receive enterprise technology insights and Tech Hub updates.
          </p>

          <form class="mt-5 flex gap-2" data-newsletter-form>
            <label class="sr-only" for="footerEmail">Email address</label>
            <input id="footerEmail" class="min-w-0 flex-1 rounded-lg border border-white/15 bg-white/10 px-4 py-3 text-sm text-white placeholder:text-white/45 focus:border-cyan-300 focus:outline-none" type="email" placeholder="Email address">

            <button class="flex h-12 w-12 items-center justify-center rounded-lg bg-blue-600 text-white hover:bg-cyan-500" type="submit" aria-label="Subscribe">
              <i data-lucide="send" class="h-4 w-4"></i>
            </button>
          </form>

          <div class="mt-6 space-y-3 text-sm text-white/70">
            <p class="flex items-center gap-2">
              <i data-lucide="mail" class="h-4 w-4 text-cyan-300"></i>
              info@tech-hub.tech
            </p>

            <p class="flex items-center gap-2">
              <i data-lucide="phone" class="h-4 w-4 text-cyan-300"></i>
              02 25165746 - 01015000461
            </p>

            <p class="flex items-center gap-2">
              <i data-lucide="map-pin" class="h-4 w-4 text-cyan-300"></i>
              3 Road 262 New Maadi, Gazeyer Sqr, Cairo
            </p>
          </div>
        </div>
      </div>

      <div class="relative z-10 border-t border-white/10">
        <div class="container-shell flex flex-col gap-3 py-6 text-sm text-white/60 md:flex-row md:items-center md:justify-between">
          <p>Copyright <span id="year"></span> Tech Hub. All rights reserved.</p>

          <div class="flex gap-5">
            <a href="privacy-policy.html" class="hover:text-cyan-300">Privacy Policy</a>
            <a href="legal.html" class="hover:text-cyan-300">Legal</a>
            <a href="support.html" class="hover:text-cyan-300">Support</a>
            <a href="contact.html" class="hover:text-cyan-300">Contact</a>
          </div>
        </div>
      </div>
    </footer>

    <button id="backToTop" class="fixed bottom-6 right-6 z-50 flex h-12 w-12 items-center justify-center rounded-lg bg-blue-600 text-white shadow-xl shadow-blue-900/20 hover:bg-cyan-500" type="button" aria-label="Back to top">
      <i data-lucide="arrow-up" class="h-5 w-5"></i>
    </button>
  `;
}

function initStickyHeader() {
  const header = document.getElementById("siteHeader");
  if (!header) return;

  const update = () => {
    header.classList.toggle("is-scrolled", window.scrollY > 8);
  };

  update();
  window.addEventListener("scroll", update, { passive: true });
}

function initMobileMenu() {
  const button = document.getElementById("mobileMenuToggle");
  const menu = document.getElementById("mobileMenu");

  if (!button || !menu) return;

  button.addEventListener("click", () => {
    const isOpen = menu.classList.toggle("is-open");

    button.setAttribute("aria-expanded", String(isOpen));
    button.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
    button.innerHTML = `<i data-lucide="${isOpen ? "x" : "layout-grid"}"></i>`;

    if (window.lucide) {
      window.lucide.createIcons();
    }
  });
}

function initDropdowns() {
  function setDropdownState(dropdown, isOpen) {
    if (!dropdown) return;

    const button = dropdown.querySelector("[data-dropdown-button]");
    const panel = dropdown.querySelector(".dropdown-panel");

    dropdown.classList.toggle("is-open", isOpen);
    button?.setAttribute("aria-expanded", String(isOpen));

    if (!panel) return;

    if (isOpen) {
      panel.style.display = "grid";
      panel.style.opacity = "1";
      panel.style.visibility = "visible";
      panel.style.pointerEvents = "auto";
      panel.style.transform = "translate(-50%, 0)";
    } else {
      panel.style.display = "";
      panel.style.opacity = "";
      panel.style.visibility = "";
      panel.style.pointerEvents = "";
      panel.style.transform = "";
    }
  }

  document.querySelectorAll("[data-dropdown-button]").forEach((button) => {
    button.addEventListener("click", (event) => {
      event.stopPropagation();

      const dropdown = button.closest(".dropdown");

      document.querySelectorAll(".dropdown.is-open").forEach((open) => {
        if (open !== dropdown) {
          setDropdownState(open, false);
        }
      });

      setDropdownState(dropdown, !dropdown.classList.contains("is-open"));
    });
  });

  document.addEventListener("click", (event) => {
    if (event.target.closest("#siteHeader .dropdown")) return;

    document.querySelectorAll(".dropdown.is-open").forEach((dropdown) => {
      setDropdownState(dropdown, false);
    });
  });
}

function initCounters() {
  const counters = document.querySelectorAll("[data-counter]");
  if (!counters.length) return;

  const runCounter = (el) => {
    if (el.dataset.done) return;

    el.dataset.done = "true";

    const target = Number(el.dataset.counter || 0);
    const suffix = el.dataset.suffix || "";
    const duration = 1200;
    const startTime = performance.now();

    const tick = (now) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);

      el.textContent = `${Math.round(target * eased)}${suffix}`;

      if (progress < 1) {
        requestAnimationFrame(tick);
      }
    };

    requestAnimationFrame(tick);
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        runCounter(entry.target);
      }
    });
  }, { threshold: 0.35 });

  counters.forEach((counter) => observer.observe(counter));
}

function initReveal() {
  const items = document.querySelectorAll(".reveal");
  if (!items.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  items.forEach((item) => observer.observe(item));
}

function initTabs() {
  document.querySelectorAll("[data-tabs]").forEach((tabs) => {
    const buttons = tabs.querySelectorAll("[data-tab-target]");
    const panels = tabs.querySelectorAll("[data-tab-panel]");

    buttons.forEach((button) => {
      button.addEventListener("click", () => {
        const key = button.dataset.tabTarget;

        buttons.forEach((btn) => {
          btn.classList.toggle("is-active", btn === button);
        });

        panels.forEach((panel) => {
          panel.classList.toggle("is-active", panel.dataset.tabPanel === key);
        });
      });
    });
  });
}

function initAccordion() {
  document.querySelectorAll("[data-accordion]").forEach((accordion) => {
    accordion.querySelectorAll("[data-accordion-trigger]").forEach((trigger) => {
      trigger.addEventListener("click", () => {
        const item = trigger.closest(".accordion-item");
        const single = accordion.dataset.accordion === "single";

        if (single) {
          accordion.querySelectorAll(".accordion-item.is-open").forEach((open) => {
            if (open !== item) {
              open.classList.remove("is-open");
            }
          });
        }

        item.classList.toggle("is-open");
      });
    });
  });
}

function initForms() {
  document.querySelectorAll("[data-validate-form]").forEach((form) => {
    const message = form.querySelector("[data-form-message]");

    form.addEventListener("submit", (event) => {
      event.preventDefault();

      let valid = true;

      form.querySelectorAll("[required]").forEach((field) => {
        const isEmail = field.type === "email";
        const value = field.value.trim();

        const ok = value && (!isEmail || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value));

        field.classList.toggle("field-error", !ok);
        valid = valid && ok;
      });

      if (message) {
        message.textContent = valid
          ? "Thank you. Your inquiry has been captured for the Tech Hub team."
          : "Please complete the required fields with valid information.";

        message.className = `mt-4 rounded-lg px-4 py-3 text-sm font-bold ${
          valid ? "bg-emerald-50 text-emerald-700" : "bg-red-50 text-red-700"
        }`;
      }

      if (valid) {
        form.reset();
      }
    });
  });

  document.querySelectorAll("[data-newsletter-form]").forEach((form) => {
    form.addEventListener("submit", (event) => {
      event.preventDefault();

      const input = form.querySelector("input");

      if (input) {
        input.value = "";
      }
    });
  });
}

function initBackToTop() {
  const button = document.getElementById("backToTop");
  if (!button) return;

  const update = () => {
    button.classList.toggle("is-visible", window.scrollY > 500);
  };

  update();

  window.addEventListener("scroll", update, { passive: true });

  button.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

function initSmoothHashLinks() {
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (event) => {
      const target = document.querySelector(link.getAttribute("href"));
      if (!target) return;

      event.preventDefault();

      target.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    });
  });
}

function initPage() {
  ensureShellStyles();
  ensureLayoutMounts();
  renderHeader();
  renderFooter();

  initStickyHeader();
  initMobileMenu();
  initDropdowns();
  initCounters();
  initReveal();
  initTabs();
  initAccordion();
  initForms();
  initBackToTop();
  initSmoothHashLinks();

  const year = document.getElementById("year");

  if (year) {
    year.textContent = new Date().getFullYear();
  }

  if (window.lucide) {
    window.lucide.createIcons();
  }
}

document.addEventListener("DOMContentLoaded", initPage);