(() => {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* Hero title: word-by-word entrance (re-applied after DE/TR switch) */
  const h1 = document.querySelector(".hero h1");
  let splitting = false;
  const splitTitle = () => {
    if (!h1 || splitting || h1.querySelector(".w")) return;
    splitting = true;
    const words = h1.textContent.trim().split(/\s+/);
    h1.textContent = "";
    words.forEach((word, i) => {
      const s = document.createElement("span");
      s.className = "w" + (i === words.length - 1 ? " accent" : "");
      s.style.animationDelay = reduce ? "0ms" : 120 + i * 90 + "ms";
      s.textContent = word;
      h1.appendChild(s);
      if (i < words.length - 1) h1.appendChild(document.createTextNode(" "));
    });
    splitting = false;
  };
  splitTitle();
  if (h1) new MutationObserver(() => splitTitle()).observe(h1, { childList: true });

  /* Scroll reveal with stagger */
  const groups = [
    [".philosophy-inner > *", "rv"],
    [".section-header, .peak-header, .reviews-top", "rv"],
    [".ledger-row", "rv rv-left", 90],
    [".sticky-card", "rv rv-right"],
    [".peak-showcase", "rv rv-zoom"],
    [".pillar", "rv", 110],
    [".review-item", "rv", 90],
    [".reviews-footer", "rv"],
    [".booking-section .container > *", "rv", 120],
    [".contact-section .container > *", "rv", 120],
  ];
  const targets = [];
  groups.forEach(([sel, cls, step]) => {
    document.querySelectorAll(sel).forEach((el, i) => {
      if (el.classList.contains("rv")) return;
      cls.split(" ").forEach((c) => el.classList.add(c));
      if (step) el.style.setProperty("--d", Math.min(i, 6) * step + "ms");
      targets.push(el);
    });
  });
  if (reduce || !("IntersectionObserver" in window)) {
    targets.forEach((el) => el.classList.add("in"));
  } else {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    targets.forEach((el) => io.observe(el));
  }

  /* Rating count-up 0,0 → 5,0 */
  const score = document.querySelector(".rating-score");
  if (score && !reduce && "IntersectionObserver" in window) {
    const final = 5.0;
    score.textContent = "0,0";
    const io2 = new IntersectionObserver((entries) => {
      if (!entries[0].isIntersecting) return;
      io2.disconnect();
      const t0 = performance.now();
      const tick = (t) => {
        const p = Math.min(1, (t - t0) / 1400);
        const v = final * (1 - Math.pow(1 - p, 3));
        score.textContent = v.toFixed(1).replace(".", ",");
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }, { threshold: 0.6 });
    io2.observe(score);
  }

  /* Scroll-linked: progress bar, header shadow, spinning gear, parallax */
  const bar = document.querySelector(".scroll-progress");
  const header = document.querySelector(".site-header");
  const gear = document.querySelector(".brand-emblem .kfz-gear");
  const peakImg = document.querySelector(".peak-showcase img");
  let ticking = false;
  const onScroll = () => {
    const y = window.scrollY;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    if (bar) bar.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
    if (header) header.classList.toggle("is-scrolled", y > 8);
    if (!reduce) {
      if (gear) gear.style.transform = `rotate(${y * 0.25}deg)`;
      if (peakImg) {
        const r = peakImg.parentElement.getBoundingClientRect();
        if (r.bottom > 0 && r.top < window.innerHeight) {
          const k = (r.top + r.height / 2 - window.innerHeight / 2) / window.innerHeight;
          peakImg.style.transform = `scale(1.12) translateY(${(k * -40).toFixed(1)}px)`;
        }
      }
    }
    ticking = false;
  };
  window.addEventListener("scroll", () => {
    if (!ticking) { ticking = true; requestAnimationFrame(onScroll); }
  }, { passive: true });
  onScroll();

  /* Subtle 3D tilt on hero image (desktop pointer only) */
  const media = document.querySelector(".hero-media");
  if (media && !reduce && window.matchMedia("(hover: hover)").matches) {
    media.style.transition = "transform 300ms ease";
    media.addEventListener("mousemove", (e) => {
      const r = media.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      media.style.transform = `perspective(900px) rotateY(${x * 5}deg) rotateX(${-y * 5}deg)`;
    });
    media.addEventListener("mouseleave", () => { media.style.transform = ""; });
  }
})();
