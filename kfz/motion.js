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


  /* Exploded views cut out of photos */
  const E = (cx, cy, rx, ry) => `M${cx - rx},${cy} a${rx},${ry} 0 1 0 ${2 * rx},0 a${rx},${ry} 0 1 0 ${-2 * rx},0Z`;
  const explode = (media, cfg) => {
    const wrap = media && media.querySelector(".img-wrap");
    const img = wrap && wrap.querySelector("img");
    if (!img) return;
    media.classList.add("is-exploded");
    const SRC = img.getAttribute("src");
    const uid = cfg.id;
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("viewBox", "0 0 1152 864");
    svg.setAttribute("preserveAspectRatio", "xMidYMid slice");
    svg.setAttribute("class", "xv");
    svg.setAttribute("aria-hidden", "true");
    svg.style.setProperty("--xv-font", cfg.font + "px");
    const P = cfg.parts;
    let html = `<defs><filter id="${uid}-sh" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="14" stdDeviation="14" flood-color="#000" flood-opacity=".55"/></filter><filter id="${uid}-blur"><feGaussianBlur stdDeviation="0"/></filter>`;
    P.forEach((p) => {
      const cut = (p.minus || []).map((id) => `<path fill="#000" fill-rule="evenodd" d="${P.find((q) => q.id === id).d}"/>`).join("");
      html += `<mask id="${uid}-m-${p.id}" maskUnits="userSpaceOnUse" x="0" y="0" width="1152" height="864"><path fill="#fff" fill-rule="evenodd" d="${p.d}"/>${cut}</mask>`;
    });
    html += `</defs><image href="${SRC}" width="1152" height="864" filter="url(#${uid}-blur)"/><rect class="xv-shade" width="1152" height="864"/>`;
    P.forEach((p) => (html += `<g class="xv-part" data-id="${p.id}"><g class="xv-in">${p.hole ? `<path class="xv-hole" d="${p.hole}"/>` : ""}<image href="${SRC}" width="1152" height="864" mask="url(#${uid}-m-${p.id})"/><path class="xv-edge" fill-rule="evenodd" d="${p.d}"/></g></g>`));
    P.forEach((p) => (html += `<g class="xv-label" data-id="${p.id}"><line/><circle r="6"/><text></text></g>`));
    svg.innerHTML = html;
    wrap.appendChild(svg);
    const blur = svg.querySelector("feGaussianBlur"), shade = svg.querySelector(".xv-shade");
    const els = {};
    P.forEach((p) => (els[p.id] = { g: svg.querySelector(`.xv-part[data-id="${p.id}"]`), L: svg.querySelector(`.xv-label[data-id="${p.id}"]`) }));
    els.ins = {};
    P.forEach((p) => (els[p.id].in = els[p.id].g.querySelector(".xv-in")));
    const setLang = () => {
      const tr = document.documentElement.lang === "tr";
      P.forEach((p) => (els[p.id].L.querySelector("text").textContent = tr ? p.tr : p.de));
    };
    setLang();
    new MutationObserver(setLang).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
    const ease = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
    const clamp = (x) => Math.max(0, Math.min(1, x));
    const render = (t) => {
      blur.setAttribute("stdDeviation", (t * 6).toFixed(2));
      if (cfg.zoom) {
        const z = ease(clamp(t * 1.2)), Z = cfg.zoom;
        svg.setAttribute("viewBox", [Z[0] * z, Z[1] * z, 1152 + (Z[2] - 1152) * z, 864 + (Z[3] - 864) * z].map((v) => v.toFixed(1)).join(" "));
      }
      shade.style.opacity = (t * 0.62).toFixed(3);
      P.forEach((p, i) => {
        const e = ease(clamp(t * 1.4 - i * (0.4 / P.length)));
        const o = els[p.id];
        const dx = p.move[0] * e, dy = p.move[1] * e, sc = 1 + ((p.scale || 1) - 1) * e;
        const [ax0, ay0] = p.at;
        o.g.setAttribute("transform", `translate(${dx.toFixed(1)},${dy.toFixed(1)})`);
        o.in.setAttribute("transform", `translate(${ax0},${ay0}) scale(${sc.toFixed(3)}) rotate(${((p.rot || 0) * e).toFixed(2)}) translate(${-ax0},${-ay0})`);
        o.g.style.filter = e > 0.02 ? `url(#${uid}-sh)` : "none";
        o.g.classList.toggle("is-out", e > 0.5);
        const le = clamp((t - 0.8) / 0.2);
        const ax = ax0 + dx, ay = ay0 + dy, [lx, ly] = p.label;
        o.L.style.opacity = le.toFixed(2);
        const ln = o.L.querySelector("line");
        ln.setAttribute("x1", ax); ln.setAttribute("y1", ay);
        ln.setAttribute("x2", (ax + (lx - ax) * le).toFixed(1)); ln.setAttribute("y2", (ay + (ly - ay) * le).toFixed(1));
        const c = o.L.querySelector("circle"); c.setAttribute("cx", ax); c.setAttribute("cy", ay);
        const tx = o.L.querySelector("text");
        tx.setAttribute("x", lx); tx.setAttribute("y", ly + (ly < ay ? -12 : cfg.font));
        tx.setAttribute("text-anchor", "middle");
      });
    };
    if (reduce) { render(1); return; }
    const HOLD0 = 1600, OUT = 2400, HOLD1 = 3800, IN = 1900, CYCLE = HOLD0 + OUT + HOLD1 + IN;
    let hover = false, visible = true, start = performance.now() - (cfg.offset || 0), last = -1;
    const frame = (now) => {
      requestAnimationFrame(frame);
      if (!visible) return;
      const ms = (now - start) % CYCLE;
      let t = ms < HOLD0 ? 0 : ms < HOLD0 + OUT ? (ms - HOLD0) / OUT : ms < HOLD0 + OUT + HOLD1 ? 1 : 1 - (ms - HOLD0 - OUT - HOLD1) / IN;
      if (hover) { t = Math.min(1, Math.max(0, last) + 0.02); start = now - (HOLD0 + OUT + 10); }
      if (Math.abs(t - last) > 0.0005) render(t);
      last = t;
    };
    media.addEventListener("mouseenter", () => (hover = true));
    media.addEventListener("mouseleave", () => (hover = false));
    if ("IntersectionObserver" in window) new IntersectionObserver((en) => (visible = en[0].isIntersecting)).observe(media);
    render(0);
    requestAnimationFrame(frame);
  };

  // Top photo: the car — body panels, glass, lights and wheels
  explode(document.querySelector(".hero-media"), {
    id: "xcar", font: 26, zoom: [200, 266, 800, 600],
    parts: [
      { id: "hood", d: "M342.0,534.0 L382.0,504.0 L427.0,491.5 L487.0,481.5 L542.0,481.5 L622.0,486.5 L667.0,491.5 L632.0,534.0 L602.0,546.5 L492.0,556.5 L417.0,551.5 L362.0,549.0Z", minus: ["wind", "lights"], move: [0, -110], scale: 1.02, at: [480, 510], label: [300, 372], de: "Motorhaube", tr: "Motor kaputu" },
      { id: "door", d: "M684.5,486.5 L747.0,486.5 L757.0,509.0 L762.0,549.0 L757.0,594.0 L687.0,606.5 L674.5,599.0 L667.0,534.0 L672.0,504.0Z", minus: ["side"], move: [130, 30], scale: 1.05, at: [715, 560], label: [950, 500], de: "Tür", tr: "Kapı" },
      { id: "wind", d: "M482.0,479.0 L512.0,429.0 L572.0,421.5 L682.0,424.0 L684.5,484.0 L627.0,481.5 L542.0,479.0Z", move: [-40, -105], scale: 1.03, at: [560, 445], label: [440, 310], de: "Windschutzscheibe", tr: "Ön cam" },
      { id: "side", d: "M689.5,424.0 L727.0,421.5 L767.0,434.0 L797.0,469.0 L792.0,481.5 L742.0,481.5 L692.0,486.5Z", move: [40, -105], scale: 1.03, at: [745, 450], label: [880, 310], de: "Seitenscheiben", tr: "Yan camlar" },
      { id: "bumper", d: "M327.0,569.0 L364.5,551.5 L487.0,556.5 L492.0,579.0 L572.0,581.5 L602.0,584.0 L607.0,619.0 L587.0,656.5 L512.0,661.5 L432.0,656.5 L357.0,644.0 L327.0,624.0Z", minus: ["lights", "fw"], move: [-110, 70], scale: 1.06, at: [450, 625], label: [320, 800], de: "Stoßfänger", tr: "Tampon" },
      { id: "lights", d: "M484.5,556.5 L542.0,549.0 L597.0,545.0 L587.0,569.0 L552.0,579.0 L492.0,576.5Z M337.0,536.5 L364.5,549.0 L362.0,566.5 L337.0,564.0Z", move: [-150, 0], scale: 1.12, at: [540, 565], label: [300, 500], de: "Scheinwerfer", tr: "Farlar" },
      { id: "fw", d: E(636, 618, 31, 63), move: [80, 110], scale: 1.08, rot: 8, at: [636, 660], label: [600, 815], de: "Reifen & Felge", tr: "Lastik & jant" },
      { id: "rw", d: E(795, 565, 23, 48), move: [100, 80], scale: 1.06, at: [800, 600], label: [920, 790], de: "Hinterrad", tr: "Arka teker" },
    ],
  });

  // Services photo: brake disc with torque wrench
  const BR_HANDS = "M0,377 L169,430 L312,391 L430,397 L534,377 L573,349 L651,364 L683,377 L683,417 L612,417 L579,456 L579,547 L521,579 L430,677 L430,729 L351,794 L260,833 L182,864 L0,864Z";
  explode(document.querySelector(".sticky-card"), {
    id: "xbrake", font: 40, offset: 2500,
    parts: [
      { id: "disc", d: E(768, 381, 146, 264) + E(702, 383, 80, 140), hole: E(702, 383, 80, 140), minus: ["wrench"], move: [120, -18], at: [880, 210], label: [920, 110], de: "Bremsscheibe", tr: "Fren diski" },
      { id: "caliper", d: "M590,168 L642,164 L652,200 L628,240 L628,520 L602,548 L560,532 L538,440 L544,300 L556,228Z", minus: ["wrench"], move: [-110, -150], scale: 1.04, at: [590, 300], label: [330, 70], de: "Bremssattel", tr: "Fren kaliperi" },
      { id: "hat", d: E(702, 383, 80, 140) + E(687, 388, 46, 60), minus: ["wrench"], move: [-40, 6], scale: 1.05, at: [705, 520], label: [760, 780], de: "Radnabe", tr: "Porya" },
      { id: "hub", d: E(687, 388, 46, 60), minus: ["wrench"], move: [-150, -40], scale: 1.1, at: [600, 360], label: [540, 690], de: "Radlager & Achse", tr: "Rulman & aks" },
      { id: "wrench", d: BR_HANDS, move: [-240, 200], scale: 1.06, at: [560, 380], label: [330, 470], de: "Drehmomentschlüssel", tr: "Tork anahtarı" },
    ],
  });


  /* Classics photo: red car comes down from the lift, then both race away */
  (() => {
    const fig = document.querySelector(".peak-showcase");
    const img = fig && fig.querySelector("img");
    if (!img || reduce) return;
    fig.classList.add("is-race");
    const SRC = img.getAttribute("src"), PLATE = "assets/classics-empty.jpg";
    const W = "M163,460 L161,504 L173,551 L194,570 L221,569 L254,579 L279,607 L292,630 L300,634 L341,627 L351,605 L368,609 L561,604 L612,589 L664,532 L654,487 L638,455 L596,439 L511,413 L476,371 L421,349 L298,351 L241,364 L197,400Z", R = "M617,417 L646,457 L654,462 L693,470 L727,467 L748,462 L854,462 L884,492 L903,494 L951,490 L966,460 L1005,462 L1021,482 L1030,487 L1074,486 L1090,467 L1106,441 L1152,438 L1164,435 L1177,408 L1177,403 L1161,373 L1131,341 L1072,329 L999,324 L957,305 L901,286 L799,286 L735,302 L654,335 L621,373Z", POSTS = "M693,148 L733,148 L734,520 L752,562 L672,562 L690,520Z M967,185 L1004,185 L1005,520 L1024,527 L956,527 L966,500Z";
    const glow = (x, y, r) => `<circle class="rc-glow" cx="${x}" cy="${y}" r="${r}" fill="url(#rc-g)"/>`;
    let lines = "";
    for (let i = 0; i < 14; i++) { const y = 330 + Math.random() * 380, w = 120 + Math.random() * 260; lines += `<rect x="${Math.random() * 1344}" y="${y.toFixed(0)}" width="${w.toFixed(0)}" height="${(1 + Math.random() * 2.5).toFixed(1)}" rx="1.5"/>`; }
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("viewBox", "0 0 1344 756");
    svg.setAttribute("preserveAspectRatio", "xMidYMid slice");
    svg.setAttribute("class", "rc");
    svg.setAttribute("aria-hidden", "true");
    svg.innerHTML = `<defs>
        <radialGradient id="rc-g"><stop offset="0" stop-color="#fff" stop-opacity="1"/><stop offset=".35" stop-color="#fff6d8" stop-opacity=".75"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
        <filter id="rc-bg" x="-10%" y="0" width="120%" height="100%"><feGaussianBlur stdDeviation="0 0"/></filter>
        <filter id="rc-bw" x="-40%" y="-10%" width="180%" height="120%"><feGaussianBlur stdDeviation="0 0"/></filter>
        <filter id="rc-br" x="-40%" y="-10%" width="180%" height="120%"><feGaussianBlur stdDeviation="0 0"/></filter>
        <clipPath id="rc-cw"><path d="${W}"/></clipPath><clipPath id="rc-cr"><path d="${R}"/></clipPath><clipPath id="rc-cp"><path d="${POSTS}"/></clipPath>
      </defs>
      <image href="${PLATE}" width="1344" height="756" filter="url(#rc-bg)"/>
      <g class="rc-red"><g filter="url(#rc-br)"><image href="${SRC}" width="1344" height="756" clip-path="url(#rc-cr)"/></g>${glow(988, 375, 46)}${glow(1120, 368, 40)}</g>
      <image href="${SRC}" width="1344" height="756" clip-path="url(#rc-cp)"/>
      <g class="rc-white"><g filter="url(#rc-bw)"><image href="${SRC}" width="1344" height="756" clip-path="url(#rc-cw)"/></g>${glow(398, 497, 52)}${glow(622, 482, 46)}</g>
      <g class="rc-lines" fill="#fff">${lines}</g>
      <image class="rc-orig" href="${SRC}" width="1344" height="756"/>`;
    fig.appendChild(svg);
    const q = (s) => svg.querySelector(s);
    const red = q(".rc-red"), white = q(".rc-white"), linesG = q(".rc-lines"), orig = q(".rc-orig");
    const bgB = q("#rc-bg feGaussianBlur"), bwB = q("#rc-bw feGaussianBlur"), brB = q("#rc-br feGaussianBlur");
    const glows = svg.querySelectorAll(".rc-glow");
    const clamp = (x) => Math.max(0, Math.min(1, x));
    const io = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
    const T = { hold: 1500, down: 1900, wait: 900, go: 1500, back: 600, rest: 900 };
    const CYCLE = T.hold + T.down + T.wait + T.go + T.back + T.rest;
    let visible = true, start = performance.now();
    if ("IntersectionObserver" in window) new IntersectionObserver((en) => {
      const v = en[0].isIntersecting;
      if (v && !visible) start = performance.now();
      visible = v;
    }, { threshold: 0.25 }).observe(fig);
    const frame = (now) => {
      requestAnimationFrame(frame);
      if (!visible) return;
      let ms = (now - start) % CYCLE;
      const down = io(clamp((ms - T.hold) / T.down));
      const bounce = down >= 1 ? Math.sin(clamp((ms - T.hold - T.down) / 350) * Math.PI) * -5 : 0;
      const wStart = T.hold + T.down;
      const flash = ms > wStart && ms < wStart + T.wait ? (Math.sin(((ms - wStart) / T.wait) * Math.PI * 4) > 0 ? 1 : 0.25) : 0;
      const shake = 0;
      const gStart = wStart + T.wait;
      const g = clamp((ms - gStart) / T.go), gw = Math.pow(g, 2.6), gr = Math.pow(clamp((ms - gStart - 150) / T.go), 2.6);
      const back = clamp((ms - gStart - T.go) / T.back);
      // red: down from the lift (+82px) then away to the right
      red.setAttribute("transform", `translate(${(gr * 1250 + shake).toFixed(1)},${(down * 82 + bounce).toFixed(1)})`);
      // white: away to the front-right, growing as it comes closer
      const s = 1 + gw * 0.45;
      white.setAttribute("transform", `translate(${(gw * 1150 + shake).toFixed(1)},${(gw * 170).toFixed(1)}) translate(410,500) scale(${s.toFixed(3)}) translate(-410,-500)`);
      bwB.setAttribute("stdDeviation", `${(gw * 40).toFixed(1)} 0`);
      brB.setAttribute("stdDeviation", `${(gr * 40).toFixed(1)} 0`);
      bgB.setAttribute("stdDeviation", `${(g > 0 ? Math.min(1, g * 3) * 10 : 0).toFixed(1)} 0`);
      glows.forEach((el) => (el.style.opacity = (g > 0 ? 1 : flash).toString()));
      linesG.style.opacity = (Math.sin(g * Math.PI) * 0.8).toFixed(2);
      linesG.setAttribute("transform", `translate(${(-g * 900).toFixed(0)},0)`);
      orig.style.opacity = ms < T.hold ? 1 : back > 0 ? io(back).toFixed(3) : 0;
    };
    requestAnimationFrame(frame);
  })();

})();
