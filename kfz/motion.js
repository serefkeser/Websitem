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


  /* Hero: exploded view cut out of the brake photo */
  const heroMedia = document.querySelector(".hero-media");
  const heroWrap = heroMedia && heroMedia.querySelector(".img-wrap");
  const heroImg = heroWrap && heroWrap.querySelector("img");
  if (heroImg) {
    heroMedia.classList.add("is-exploded");
    const SRC = heroImg.getAttribute("src");
    const E = (cx, cy, rx, ry) => `M${cx - rx},${cy} a${rx},${ry} 0 1 0 ${2 * rx},0 a${rx},${ry} 0 1 0 ${-2 * rx},0Z`;
    // [id, clip path, dx, dy, scale, de, tr, anchor(x,y), label(x,y)]
    const parts = [
      ["disc", E(768, 381, 146, 264) + E(702, 383, 80, 140), 120, -18, 1, "Bremsscheibe", "Fren diski", [880, 210], [1010, 120]],
      ["caliper", "M590,168 L642,164 L652,200 L628,240 L628,520 L602,548 L560,532 L538,440 L544,300 L556,228Z", -110, -150, 1.04, "Bremssattel", "Fren kaliperi", [590, 300], [330, 70]],
      ["hat", E(702, 383, 80, 140) + E(687, 388, 46, 60), -40, 6, 1.05, "Radnabe", "Porya", [705, 520], [760, 760]],
      ["hub", E(687, 388, 46, 60), -150, -40, 1.1, "Radlager & Achse", "Rulman & aks", [600, 360], [540, 660]],
      ["wrench", "M0,377 L169,430 L312,391 L430,397 L534,377 L573,349 L651,364 L683,377 L683,417 L612,417 L579,456 L579,547 L521,579 L430,677 L430,729 L351,794 L260,833 L182,864 L0,864Z", -240, 200, 1.06, "Drehmomentschlüssel", "Tork anahtarı", [560, 380], [230, 470]],
    ];
    const NS = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(NS, "svg");
    svg.setAttribute("viewBox", "0 0 1152 864");
    svg.setAttribute("preserveAspectRatio", "xMidYMid slice");
    svg.setAttribute("class", "xv");
    svg.setAttribute("aria-hidden", "true");
    let html = `<defs><filter id="xv-sh" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="14" stdDeviation="14" flood-color="#000" flood-opacity=".55"/></filter>
      <filter id="xv-blur"><feGaussianBlur stdDeviation="0"/></filter>`;
    const HANDS = parts[4][1];
    parts.forEach((p) => (html += `<mask id="xv-c-${p[0]}" maskUnits="userSpaceOnUse" x="0" y="0" width="1152" height="864"><path fill="#fff" fill-rule="evenodd" d="${p[1]}"/>${p[0] === "wrench" ? "" : `<path fill="#000" d="${HANDS}"/>`}</mask>`));
    html += `</defs><image class="xv-base" href="${SRC}" width="1152" height="864" filter="url(#xv-blur)"/><rect class="xv-shade" width="1152" height="864"/>`;
    parts.forEach((p) => (html += `<g class="xv-part" data-id="${p[0]}"><g class="xv-in">${p[0] === "disc" ? `<path class="xv-hole" d="${E(702, 383, 80, 140)}"/>` : ""}<image href="${SRC}" width="1152" height="864" mask="url(#xv-c-${p[0]})"/><path class="xv-edge" fill-rule="evenodd" d="${p[1]}"/></g></g>`));
    parts.forEach((p) => (html += `<g class="xv-label" data-id="${p[0]}"><line/><circle r="6"/><text></text></g>`));
    svg.innerHTML = html;
    heroWrap.appendChild(svg);
    const blur = svg.querySelector("#xv-blur feGaussianBlur");
    const shade = svg.querySelector(".xv-shade");
    const els = {};
    parts.forEach((p) => (els[p[0]] = { g: svg.querySelector(`.xv-part[data-id="${p[0]}"]`), in: svg.querySelector(`.xv-part[data-id="${p[0]}"] .xv-in`), L: svg.querySelector(`.xv-label[data-id="${p[0]}"]`) }));

    const setLang = () => {
      const tr = document.documentElement.lang === "tr";
      parts.forEach((p) => (els[p[0]].L.querySelector("text").textContent = tr ? p[6] : p[5]));
    };
    setLang();
    new MutationObserver(setLang).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });

    const ease = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
    const clamp = (x) => Math.max(0, Math.min(1, x));
    const render = (t) => {
      blur.setAttribute("stdDeviation", (t * 6).toFixed(2));
      shade.style.opacity = (t * 0.62).toFixed(3);
      parts.forEach((p, i) => {
        const e = ease(clamp(t * 1.4 - i * 0.08));
        const o = els[p[0]];
        const dx = p[2] * e, dy = p[3] * e, sc = 1 + (p[4] - 1) * e;
        const [ax0, ay0] = p[7];
        o.g.setAttribute("transform", `translate(${dx.toFixed(1)},${dy.toFixed(1)})`);
        o.in.setAttribute("transform", `translate(${ax0},${ay0}) scale(${sc.toFixed(3)}) translate(${-ax0},${-ay0})`);
        o.g.style.filter = e > 0.02 ? "url(#xv-sh)" : "none";
        o.g.classList.toggle("is-out", e > 0.5);
        const le = clamp((t - 0.8) / 0.2);
        const ax = ax0 + dx, ay = ay0 + dy, [lx, ly] = p[8];
        o.L.style.opacity = le.toFixed(2);
        const ln = o.L.querySelector("line");
        ln.setAttribute("x1", ax); ln.setAttribute("y1", ay);
        ln.setAttribute("x2", (ax + (lx - ax) * le).toFixed(1)); ln.setAttribute("y2", (ay + (ly - ay) * le).toFixed(1));
        const c = o.L.querySelector("circle"); c.setAttribute("cx", ax); c.setAttribute("cy", ay);
        const tx = o.L.querySelector("text");
        tx.setAttribute("x", lx); tx.setAttribute("y", ly + (ly < ay ? -12 : 30)); tx.setAttribute("text-anchor", "middle");
      });
    };
    if (reduce) { render(1); return; }
    const HOLD0 = 1600, OUT = 2400, HOLD1 = 3800, IN = 1900, CYCLE = HOLD0 + OUT + HOLD1 + IN;
    let hover = false, start = performance.now(), last = 0;
    const frame = (now) => {
      const ms = (now - start) % CYCLE;
      let t = ms < HOLD0 ? 0 : ms < HOLD0 + OUT ? (ms - HOLD0) / OUT : ms < HOLD0 + OUT + HOLD1 ? 1 : 1 - (ms - HOLD0 - OUT - HOLD1) / IN;
      if (hover) { t = Math.min(1, last + 0.02); start = now - (HOLD0 + OUT + 10); }
      if (Math.abs(t - last) > 0.0005 || t === 0 || t === 1) render(t);
      last = t;
      requestAnimationFrame(frame);
    };
    heroMedia.addEventListener("mouseenter", () => (hover = true));
    heroMedia.addEventListener("mouseleave", () => (hover = false));
    requestAnimationFrame(frame);
  }

})();
