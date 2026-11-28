(function () {
  const TAASKIO_APP = "https://app.taaskio.com";

  const BOOK_CTA_RE =
    /\b(book\s+(a\s+)?service|book\s+professional|book\s+verified|book\s+inspection|book\s+in\s+this\s+hub|book\s+service|book\s+now|hire\s+skilled|explore\s+(our\s+|all\s+)?services|view\s+specialist|download\s+taaskio\s+app|get\s+android)\b/i;

  const IGNORE_SELECTOR =
    ".js-open-pro-form, .pro-modal a, .pro-modal button, [data-pro-close], #mobile-menu-btn, .mobile-nav-link";

  function shouldGoToApp(el) {
    if (!el || el.closest(IGNORE_SELECTOR)) return false;
    if (el.classList.contains("js-go-app") || el.getAttribute("data-go-app") !== null) return true;

    const dataPath = el.getAttribute("data-path") || "";
    if (/^(services|02-explore-all-16-services)$/i.test(dataPath)) return true;

    if (el.tagName === "A") {
      const href = el.getAttribute("href") || "";
      if (href === TAASKIO_APP || href.startsWith("https://app.taaskio.com")) return false;
      if (/^book:/i.test(href)) return false;
      if (href === "services.html" && el.getAttribute("data-path")) return true;
    }

    if (el.tagName === "BUTTON" || el.tagName === "A") {
      const label = (el.textContent || "").replace(/\s+/g, " ").trim();
      if (BOOK_CTA_RE.test(label)) return true;
    }

    if (el.getAttribute("onclick")?.includes("openCategoryDrawer")) return true;

    return false;
  }

  function goToApp() {
    window.location.href = TAASKIO_APP;
  }

  document.addEventListener(
    "click",
    (event) => {
      const el = event.target.closest("a, button");
      if (!el || !shouldGoToApp(el)) return;
      event.preventDefault();
      event.stopPropagation();
      goToApp();
    },
    true
  );

  document.querySelectorAll('button[onclick*="openCategoryDrawer"]').forEach((btn) => {
    btn.removeAttribute("onclick");
    btn.classList.add("js-go-app");
  });
})();