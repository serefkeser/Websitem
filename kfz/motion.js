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


  /* Hero image: assembles from pieces, breaks apart on hover / scroll */
  const heroMedia = document.querySelector(".hero-media");
  const heroWrap = heroMedia && heroMedia.querySelector(".img-wrap");
  const heroImg = heroWrap && heroWrap.querySelector("img");
  if (heroImg && !reduce) {
    const COLS = window.innerWidth < 700 ? 6 : 9;
    const ROWS = window.innerWidth < 700 ? 5 : 7;
    heroMedia.classList.add("is-shatter");
    const grid = document.createElement("div");
    grid.className = "shatter-grid";
    grid.setAttribute("aria-hidden", "true");
    grid.style.gridTemplateColumns = `repeat(${COLS}, 1fr)`;
    grid.style.gridTemplateRows = `repeat(${ROWS}, 1fr)`;
    const src = heroImg.currentSrc || heroImg.src;
    const tiles = [];
    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        const t = document.createElement("div");
        t.className = "shatter-tile";
        t.style.backgroundImage = `url("${src}")`;
        t.style.backgroundSize = `${COLS * 100}% ${ROWS * 100}%`;
        t.style.backgroundPosition = `${(c / (COLS - 1)) * 100}% ${(r / (ROWS - 1)) * 100}%`;
        const cx = (c + 0.5) / COLS - 0.5, cy = (r + 0.5) / ROWS - 0.5;
        const rand = () => Math.random() * 2 - 1;
        tiles.push({ el: t, cx, cy, rx: rand(), ry: rand(), rr: rand() });
        // start scattered
        t.style.transform = `translate(${cx * 260 + rand() * 120}px, ${cy * 260 + rand() * 120}px) rotate(${rand() * 70}deg) scale(.4)`;
        t.style.transitionDelay = `${300 + (Math.abs(cx) + Math.abs(cy)) * 500 + Math.random() * 250}ms`;
        grid.appendChild(t);
      }
    }
    heroWrap.appendChild(grid);

    let mouse = null, scrollK = 0, live = false;
    const layout = () => {
      tiles.forEach((p) => {
        let x = 0, y = 0, rot = 0, s = 1;
        if (scrollK > 0) {
          x += (p.cx * 420 + p.rx * 60) * scrollK;
          y += (p.cy * 420 + p.ry * 60 - 80) * scrollK;
          rot += p.rr * 50 * scrollK;
          s -= 0.25 * scrollK;
        }
        if (mouse) {
          const dx = p.cx - mouse.x, dy = p.cy - mouse.y;
          const d = Math.hypot(dx, dy) || 0.001;
          const f = Math.max(0, 1 - d / 0.45);
          x += (dx / d) * 46 * f + p.rx * 8 * f;
          y += (dy / d) * 46 * f + p.ry * 8 * f;
          rot += p.rr * 14 * f;
          s -= 0.12 * f;
        }
        p.el.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) rotate(${rot.toFixed(1)}deg) scale(${s.toFixed(3)})`;
        p.el.style.opacity = String(Math.max(0, 1 - scrollK * 0.9));
      });
    };
    const assemble = () => {
      requestAnimationFrame(() => requestAnimationFrame(() => {
        tiles.forEach((p) => { p.el.style.transform = "none"; p.el.style.opacity = "1"; });
        setTimeout(() => {
          tiles.forEach((p) => (p.el.style.transitionDelay = "0ms"));
          grid.classList.add("is-live");
          live = true;
          layout();
        }, 2000);
      }));
    };
    if (heroImg.complete) assemble(); else heroImg.addEventListener("load", assemble, { once: true });

    if (window.matchMedia("(hover: hover)").matches) {
      heroMedia.addEventListener("mousemove", (e) => {
        if (!live) return;
        const r = heroWrap.getBoundingClientRect();
        mouse = { x: (e.clientX - r.left) / r.width - 0.5, y: (e.clientY - r.top) / r.height - 0.5 };
        layout();
      });
      heroMedia.addEventListener("mouseleave", () => { mouse = null; if (live) layout(); });
    }
    let sTick = false;
    window.addEventListener("scroll", () => {
      if (sTick) return; sTick = true;
      requestAnimationFrame(() => {
        const r = heroMedia.getBoundingClientRect();
        const k = Math.min(1, Math.max(0, -r.top / (r.height * 0.9)));
        scrollK = k * k;
        if (live) layout();
        sTick = false;
      });
    }, { passive: true });
  }
})();
