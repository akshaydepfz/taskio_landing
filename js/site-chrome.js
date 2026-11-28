(function () {
  const TAASKIO_APP = "https://app.taaskio.com";

  const PAGES = {
    home: { href: "index.html", label: "Home" },
    services: { href: "services.html", label: "Services" },
    "how-it-works": { href: "how-it-works.html", label: "How It Works" },
    customers: { href: "customers.html", label: "For Customers" },
    professionals: { href: "professionals.html", label: "For Professionals" },
    "smart-assist": { href: "smart-assist.html", label: "Smart Assist" },
    "trust-safety": { href: "trust-safety.html", label: "Trust & Safety" },
    "family-care": { href: "family-care.html", label: "Family Care" },
    cities: { href: "cities.html", label: "Cities" },
    about: { href: "about.html", label: "About Us" },
    business: { href: "business.html", label: "Business" },
    partner: { href: "partner.html", label: "Become a Partner" },
    careers: { href: "careers.html", label: "Careers" },
    news: { href: "news.html", label: "News" },
    contact: { href: "contact.html", label: "Contact" },
    faq: { href: "faq.html", label: "FAQ" },
  };

  const PRIMARY_NAV = ["home", "services", "how-it-works", "customers", "professionals", "about", "contact"];

  const MEGA_SERVICES = [
    ["Home & Property", "Plumbing, electrical, deep repair"],
    ["Farm & Agriculture", "Harvesting, machinery, drone spraying"],
    ["Construction", "Masonry, plastering, repairs"],
    ["Healthcare", "Home nurses, eldercare, physio"],
    ["Beauty & Wellness", "Salon at home, grooming"],
    ["Emergency", "24/7 handyman, lockout"],
    ["Transport", "Movers, packing assistance"],
    ["Education", "Tutors, skill training"],
  ];

  function navLink(id, extraClass) {
    const p = PAGES[id];
    if (!p) return "";
    const active = currentPage === id ? "bg-primary-container text-on-primary-container font-semibold rounded-lg" : "text-on-surface-variant hover:text-on-surface";
    return `<a class="px-3 py-2 text-sm transition-colors ${active} ${extraClass || ""}" href="${p.href}">${p.label}</a>`;
  }

  const currentPage = document.body.getAttribute("data-page") || "home";

  function renderHeader() {
    const megaItems = MEGA_SERVICES.map(
      ([title, sub]) =>
        `<a class="p-2.5 rounded-lg hover:bg-surface-container transition-colors js-go-app" href="${TAASKIO_APP}"><div class="font-medium text-on-surface">${title}</div><div class="text-[11px] text-on-surface-variant mt-0.5">${sub}</div></a>`
    ).join("");

    const desktopNav = PRIMARY_NAV.map((id) => {
      if (id === "services") {
        return `<div class="relative group">
          <a class="px-3 py-2 text-sm ${currentPage === "services" ? "bg-primary-container text-on-primary-container font-semibold rounded-lg" : "text-on-surface-variant hover:text-on-surface"} inline-flex items-center gap-1 transition-colors" href="services.html">Services<span class="material-symbols-outlined text-[16px]">expand_more</span></a>
          <div class="absolute left-1/2 -translate-x-1/2 top-full mt-2 w-[min(760px,90vw)] bg-surface-container-lowest rounded-xl shadow-2xl p-6 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
            <div class="flex items-center justify-between pb-3 mb-4 bg-surface-container-low px-4 py-2 rounded-lg">
              <span class="text-xs font-semibold text-primary uppercase tracking-wider">30+ service categories</span>
              <a class="text-xs text-primary font-bold hover:underline js-go-app" href="${TAASKIO_APP}">View all →</a>
            </div>
            <div class="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">${megaItems}</div>
          </div>
        </div>`;
      }
      return navLink(id);
    }).join("");

    const mobileLinks = Object.entries(PAGES)
      .map(([id, p]) => {
        const bold = id === currentPage ? "font-bold text-primary" : "text-on-surface";
        return `<a class="mobile-nav-link block rounded-lg px-3 py-2.5 text-sm font-semibold ${bold} hover:bg-surface-container-low hover:text-primary transition-colors" href="${p.href}">${p.label}</a>`;
      })
      .join("");

    return `<header class="fixed top-0 left-0 right-0 w-full z-50 bg-surface-container-lowest/95 backdrop-blur-xl shadow-ref">
      <div class="h-16 lg:h-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 flex items-center justify-between gap-4">
        <a class="flex items-center gap-3 shrink-0 group" href="index.html">
          <img alt="Taaskio" class="h-9 sm:h-10 lg:h-11 w-auto object-contain group-hover:scale-[1.02] transition-transform" src="logo.png"/>
        </a>
        <nav class="hidden xl:flex items-center gap-1" aria-label="Primary">${desktopNav}</nav>
        <div class="hidden xl:flex items-center gap-2 shrink-0">
          <a class="js-open-pro-form text-xs font-semibold text-primary hover:text-on-surface transition-colors px-2 py-1.5" href="partner.html">Join as Professional</a>
          <a class="inline-flex items-center gap-1.5 rounded-lg bg-primary text-on-primary text-xs font-bold px-4 py-2 shadow-ref hover:bg-primary-container transition-all js-go-app" href="${TAASKIO_APP}">
            <span class="material-symbols-outlined text-[16px]">download</span> Book a Service
          </a>
        </div>
        <button aria-controls="mobile-menu" aria-expanded="false" aria-label="Toggle navigation menu" class="xl:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg text-on-surface hover:bg-surface-container transition-colors" id="mobile-menu-btn" type="button">
          <span class="material-symbols-outlined text-[24px]" id="mobile-menu-icon">menu</span>
        </button>
      </div>
      <nav class="hidden xl:hidden border-t border-outline-variant/30 bg-surface-container-lowest max-h-[70vh] overflow-y-auto" id="mobile-menu">
        <div class="px-4 py-4 flex flex-col gap-1 max-w-7xl mx-auto">${mobileLinks}
          <div class="mt-2 pt-3 border-t border-outline-variant/30 flex flex-col gap-2">
            <a class="js-open-pro-form text-center py-2.5 text-sm font-semibold text-primary" href="partner.html">Join as Professional</a>
            <a class="text-center py-2.5 text-sm font-semibold bg-primary text-on-primary rounded-full js-go-app" href="${TAASKIO_APP}">Book a Service</a>
          </div>
        </div>
      </nav>
    </header>`;
  }

  function renderFooter() {
    return `<footer class="w-full bg-inverse-surface text-inverse-on-surface pt-16 pb-12 shadow-ref">
      <div class="max-w-7xl mx-auto px-6 lg:px-12">
        <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 pb-12">
          <div class="col-span-2 space-y-4">
            <a href="index.html"><img alt="Taaskio" class="h-10 w-auto object-contain" src="logo.png"/></a>
            <p class="text-xs font-bold tracking-widest text-inverse-primary uppercase">CONNECT • EMPOWER • GROW</p>
            <p class="text-sm text-inverse-on-surface/80 leading-relaxed max-w-sm">Connecting verified skilled workers across rural and urban India with dignity, transparency, and safety.</p>
          </div>
          <div>
            <h4 class="text-xs font-bold uppercase tracking-wider mb-4">Platform</h4>
            <ul class="space-y-2 text-xs text-inverse-on-surface/70">
              <li><a class="hover:text-inverse-primary transition-colors" href="services.html">Services</a></li>
              <li><a class="hover:text-inverse-primary transition-colors" href="how-it-works.html">How It Works</a></li>
              <li><a class="hover:text-inverse-primary transition-colors" href="smart-assist.html">Smart Assist</a></li>
              <li><a class="hover:text-inverse-primary transition-colors" href="cities.html">Cities</a></li>
            </ul>
          </div>
          <div>
            <h4 class="text-xs font-bold uppercase tracking-wider mb-4">People</h4>
            <ul class="space-y-2 text-xs text-inverse-on-surface/70">
              <li><a class="hover:text-inverse-primary transition-colors" href="customers.html">For Customers</a></li>
              <li><a class="hover:text-inverse-primary transition-colors" href="professionals.html">For Professionals</a></li>
              <li><a class="hover:text-inverse-primary transition-colors" href="partner.html">Become a Partner</a></li>
              <li><a class="hover:text-inverse-primary transition-colors" href="family-care.html">Family Care</a></li>
            </ul>
          </div>
          <div>
            <h4 class="text-xs font-bold uppercase tracking-wider mb-4">Company</h4>
            <ul class="space-y-2 text-xs text-inverse-on-surface/70">
              <li><a class="hover:text-inverse-primary transition-colors" href="about.html">About &amp; Founder</a></li>
              <li><a class="hover:text-inverse-primary transition-colors" href="business.html">Business</a></li>
              <li><a class="hover:text-inverse-primary transition-colors" href="careers.html">Careers</a></li>
              <li><a class="hover:text-inverse-primary transition-colors" href="news.html">News &amp; Impact</a></li>
            </ul>
          </div>
          <div>
            <h4 class="text-xs font-bold uppercase tracking-wider mb-4">Help</h4>
            <ul class="space-y-2 text-xs text-inverse-on-surface/70">
              <li><a class="hover:text-inverse-primary transition-colors" href="trust-safety.html">Trust &amp; Safety</a></li>
              <li><a class="hover:text-inverse-primary transition-colors" href="faq.html">FAQ</a></li>
              <li><a class="hover:text-inverse-primary transition-colors" href="contact.html">Contact</a></li>
              <li><a class="hover:text-inverse-primary transition-colors" href="privacy-policy.html">Privacy Policy</a></li>
            </ul>
          </div>
        </div>
        <div class="pt-8 border-t border-outline-variant/20 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-inverse-on-surface/60">
          <p>© 2025 Taaskio Technologies India Private Limited. All rights reserved.</p>
          <p class="flex items-center gap-1.5 font-semibold text-inverse-primary"><span>🇮🇳</span> Made with pride for Bharat &amp; India</p>
        </div>
      </div>
    </footer>`;
  }

  const headerEl = document.getElementById("site-header");
  const footerEl = document.getElementById("site-footer");
  if (headerEl) headerEl.innerHTML = renderHeader();
  if (footerEl) footerEl.innerHTML = renderFooter();
})();