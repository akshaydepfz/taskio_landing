(function () {
  if (document.body.getAttribute("data-page") !== "home") return;

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function markRevealed(nodes) {
    nodes.forEach((el) => el.classList.add("is-revealed"));
  }

  function isInView(el) {
    const rect = el.getBoundingClientRect();
    return rect.top < window.innerHeight * 0.9 && rect.bottom > 0;
  }

  document.querySelectorAll("main section").forEach((section, idx) => {
    if (idx === 0) return;
    const inner = section.querySelector(":scope > .max-w-7xl");
    if (!inner || inner.hasAttribute("data-reveal")) return;
    inner.setAttribute("data-reveal", "");
    inner.style.setProperty("--reveal-delay", `${Math.min(idx * 0.04, 0.28)}s`);
  });

  document
    .querySelectorAll(
      "main a.group.flex.flex-col.rounded-xl, main .home-motion-card"
    )
    .forEach((card, i) => {
      card.setAttribute("data-reveal", "");
      card.classList.add("motion-card");
      card.style.setProperty("--reveal-delay", `${(i % 8) * 0.055}s`);
    });

  const revealNodes = document.querySelectorAll("[data-reveal]");

  if (reduced) {
    markRevealed(revealNodes);
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-revealed");
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.1, rootMargin: "0px 0px -5% 0px" }
  );

  revealNodes.forEach((el) => {
    if (el.classList.contains("is-revealed")) return;
    if (isInView(el)) {
      el.classList.add("is-revealed");
      return;
    }
    observer.observe(el);
  });

  const progressBar = document.getElementById("scroll-progress-bar");
  if (progressBar) {
    let ticking = false;
    const updateProgress = () => {
      const doc = document.documentElement;
      const scrollTop = doc.scrollTop || document.body.scrollTop;
      const height = doc.scrollHeight - doc.clientHeight;
      const pct = height > 0 ? Math.min(100, (scrollTop / height) * 100) : 0;
      progressBar.style.width = `${pct}%`;
      ticking = false;
    };

    window.addEventListener(
      "scroll",
      () => {
        if (ticking) return;
        ticking = true;
        requestAnimationFrame(updateProgress);
      },
      { passive: true }
    );
    updateProgress();
  }

})();