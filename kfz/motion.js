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


  /* Hero: exploded view of a wheel & brake assembly (like a watch diagram) */
  const heroMedia = document.querySelector(".hero-media");
  const heroWrap = heroMedia && heroMedia.querySelector(".img-wrap");
  if (heroWrap) {
    heroMedia.classList.add("is-exploded");
    const NS = "http://www.w3.org/2000/svg";
    const K = 0.32, CY = 262;
    const pt = (cx, R, a) => [cx + K * R * Math.cos(a), CY + R * Math.sin(a)];
    const ell = (cx, R, cls) => `<ellipse class="${cls}" cx="${cx}" cy="${CY}" rx="${(K * R).toFixed(1)}" ry="${R}"/>`;
    const ellPath = (cx, R) => { const rx = K * R; return `M${cx},${CY - R} A${rx},${R} 0 1 0 ${cx},${CY + R} A${rx},${R} 0 1 0 ${cx},${CY - R}Z`; };
    // cylinder seen from the left: body behind, face in front (optional hole)
    const cyl = (R, d, bodyCls, faceCls, hole) => {
      const rx = K * R;
      let body = `M0,${CY - R} L${d},${CY - R} A${rx},${R} 0 0 1 ${d},${CY + R} L0,${CY + R} A${rx},${R} 0 0 1 0,${CY - R}Z`;
      let face = ellPath(0, R);
      if (hole) { body += ellPath(0, hole); face += ellPath(0, hole); }
      return `<path class="${bodyCls}" fill-rule="evenodd" d="${body}"/><path class="${faceCls}" fill-rule="evenodd" d="${face}"/>`;
    };
    const tire = () => {
      let s = cyl(150, 52, "p-tire-body", "p-tire-face", 106);
      for (let i = 0; i < 14; i++) { const y = CY - 140 + i * 20; s += `<line class="p-tread" x1="${K * 150 * Math.cos(Math.asin((y - CY) / 150))}" y1="${y}" x2="${52 + K * 150 * Math.cos(Math.asin((y - CY) / 150))}" y2="${y}"/>`; }
      s += ell(0, 128, "p-line-soft");
      return s;
    };
    const rim = () => {
      let s = cyl(104, 40, "p-rim-body", "p-rim-lip", 92);
      for (let i = 0; i < 5; i++) {
        const a = -Math.PI / 2 + i * 2 * Math.PI / 5;
        const p = [pt(0, 34, a - 0.32), pt(0, 92, a - 0.13), pt(0, 92, a + 0.13), pt(0, 34, a + 0.32)];
        s += `<path class="p-spoke" d="M${p.map((q) => q.map((v) => v.toFixed(1)).join(",")).join(" L")}Z"/>`;
      }
      s += ell(0, 36, "p-rim-center") + ell(0, 14, "p-dark");
      for (let i = 0; i < 5; i++) { const q = pt(0, 25, -Math.PI / 2 + i * 2 * Math.PI / 5 + 0.63); s += `<ellipse class="p-dark" cx="${q[0]}" cy="${q[1]}" rx="${K * 4.5}" ry="4.5"/>`; }
      return s;
    };
    const bolts = () => {
      let s = "";
      for (let i = 0; i < 5; i++) {
        const q = pt(0, 25, -Math.PI / 2 + i * 2 * Math.PI / 5 + 0.63);
        s += `<g transform="translate(${q[0].toFixed(1)},${(q[1] - CY).toFixed(1)})">` + cyl(4, 30, "p-steel-body", "p-steel-face") + cyl(7, 8, "p-steel-body", "p-steel-face") + `</g>`;
      }
      return s;
    };
    const disc = () => {
      let s = cyl(90, 12, "p-disc-body", "p-disc-face", 0);
      s += ell(0, 72, "p-line-soft");
      for (let r = 50; r <= 82; r += 10) for (let i = 0; i < 12; i++) { const q = pt(0, r, i * Math.PI / 6 + r / 30); s += `<ellipse class="p-dark-soft" cx="${q[0]}" cy="${q[1]}" rx="${K * 2.4}" ry="2.4"/>`; }
      s += `<g transform="translate(-12,0)">` + cyl(40, 12, "p-disc-body", "p-disc-hat", 0) + ell(0, 15, "p-dark") + `</g>`;
      return s;
    };
    const pads = () => `<rect class="p-pad" x="-6" y="${CY - 112}" width="7" height="44" rx="2"/><rect class="p-pad" x="16" y="${CY - 112}" width="7" height="44" rx="2"/><rect class="p-pad-plate" x="-9" y="${CY - 114}" width="4" height="48" rx="1"/><rect class="p-pad-plate" x="22" y="${CY - 114}" width="4" height="48" rx="1"/>`;
    const caliper = () => `<path class="p-caliper" d="M-16,${CY - 120} q0,-10 10,-10 h34 q10,0 10,10 v58 q0,10 -10,10 h-6 v-14 h-22 v14 h-6 q-10,0 -10,-10z"/><circle class="p-caliper-pin" cx="-4" cy="${CY - 112}" r="3"/><circle class="p-caliper-pin" cx="-4" cy="${CY - 74}" r="3"/><text class="p-caliper-text" x="12" y="${CY - 92}" text-anchor="middle">S</text>`;
    const hub = () => {
      let s = cyl(42, 30, "p-steel-body", "p-steel-face", 0) + ell(0, 16, "p-dark");
      for (let i = 0; i < 5; i++) { const q = pt(0, 25, -Math.PI / 2 + i * 2 * Math.PI / 5 + 0.63); s += `<g transform="translate(${(q[0] - 18).toFixed(1)},${(q[1] - CY).toFixed(1)})">` + cyl(3.2, 18, "p-steel-body", "p-stud") + `</g>`; }
      return s;
    };
    const knuckle = () => `<path class="p-knuckle" d="M-6,${CY - 96} q14,-8 26,0 l8,58 q30,14 30,40 q0,26 -30,40 l-6,52 q-12,10 -26,0 l4,-58 q-24,-12 -24,-34 q0,-24 24,-38z"/>` + ell(10, 30, "p-dark");
    const strut = () => {
      let s = `<rect class="p-steel-body" x="-9" y="${CY - 250}" width="18" height="120" rx="3"/><rect class="p-steel-face" x="-5" y="${CY - 280}" width="10" height="40"/><rect class="p-steel-body" x="-22" y="${CY - 262}" width="44" height="8" rx="3"/><rect class="p-steel-body" x="-20" y="${CY - 150}" width="40" height="8" rx="3"/>`;
      let d = `M-20,${CY - 254}`;
      for (let i = 0; i < 9; i++) { const y = CY - 254 + i * 11.5; d += ` Q0,${y + 3} 20,${y + 5.7} Q0,${y + 8.6} -20,${y + 11.5}`; }
      return `<g transform="translate(0,62)">` + s + `<path class="p-spring" d="${d}"/></g>`;
    };
    const shaft = () => {
      let s = cyl(13, 70, "p-steel-body", "p-steel-face", 0);
      for (let i = 0; i < 5; i++) s += `<g transform="translate(${8 + i * 7},0)">` + ell(0, 20 - i * 1.5, "p-boot") + `</g>`;
      return s;
    };
    // [id, draw, assembled x, exploded x, exploded dy, label de, label tr, label side]
    const parts = [
      ["shaft", shaft, 352, 586, 0, "Antriebswelle", "Aks mili", "b"],
      ["knuckle", knuckle, 330, 520, 0, "Achsschenkel", "Dingil taşıyıcı", "b"],
      ["strut", strut, 338, 536, -26, "Federbein", "Amortisör & yay", "r"],
      ["hub", hub, 322, 462, 0, "Radnabe", "Porya", "t"],
      ["disc", disc, 312, 394, 0, "Bremsscheibe", "Fren diski", "b"],
      ["pads", pads, 304, 300, -40, "Bremsbeläge", "Fren balataları", "t"],
      ["caliper", caliper, 304, 350, -34, "Bremssattel", "Fren kaliperi", "t"],
      ["rim", rim, 298, 232, 0, "Felge", "Jant", "b"],
      ["bolts", bolts, 294, 48, 0, "Radschrauben", "Bijon cıvataları", "b"],
      ["tire", tire, 286, 126, 0, "Reifen", "Lastik", "t"],
    ];
    const svg = document.createElementNS(NS, "svg");
    svg.setAttribute("viewBox", "0 0 640 480");
    svg.setAttribute("class", "xv");
    svg.setAttribute("role", "img");
    svg.setAttribute("aria-label", "Explosionszeichnung: Rad, Bremse und Radaufhängung");
    let html = `<defs><pattern id="xv-grid" width="24" height="24" patternUnits="userSpaceOnUse"><path d="M24 0H0V24" fill="none" stroke="rgba(255,255,255,.06)"/></pattern>
      <linearGradient id="xv-steel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e7eaee"/><stop offset=".5" stop-color="#9aa1ab"/><stop offset="1" stop-color="#5d646e"/></linearGradient>
      <linearGradient id="xv-disc" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#c9ced5"/><stop offset=".55" stop-color="#7d848e"/><stop offset="1" stop-color="#4d535c"/></linearGradient></defs>
      <rect width="640" height="480" fill="url(#xv-grid)"/>
      <line class="xv-axis" x1="10" y1="${CY}" x2="632" y2="${CY}"/>`;
    parts.forEach((p) => { html += `<g class="xv-part" data-id="${p[0]}">${p[1]()}</g>`; });
    parts.forEach((p) => { html += `<g class="xv-label" data-id="${p[0]}"><line/><circle r="2.5"/><text></text></g>`; });
    html += `<text class="xv-title" x="18" y="30">EXPLOSIONSZEICHNUNG · RAD &amp; BREMSE</text>`;
    svg.innerHTML = html;
    heroWrap.appendChild(svg);
    const titleEl = svg.querySelector(".xv-title");

    const partEls = {}, labelEls = {};
    svg.querySelectorAll(".xv-part").forEach((g) => (partEls[g.dataset.id] = g));
    svg.querySelectorAll(".xv-label").forEach((g) => (labelEls[g.dataset.id] = g));
    // label anchor offsets relative to part origin
    const anchor = { shaft: [40, 13], knuckle: [16, 92], strut: [10, -208], hub: [10, -42], disc: [0, 90], pads: [8, -114], caliper: [12, -130], rim: [10, 104], bolts: [12, 30], tire: [20, -150] };
    const labelPos = { shaft: [578, 356], knuckle: [520, 420], strut: [585, 58], hub: [462, 150], disc: [392, 400], pads: [262, 70], caliper: [370, 60], rim: [232, 410], bolts: [56, 330], tire: [120, 82] };

    const setLang = () => {
      const tr = document.documentElement.lang === "tr";
      parts.forEach((p) => (labelEls[p[0]].querySelector("text").textContent = tr ? p[6] : p[5]));
      titleEl.textContent = tr ? "PATLATILMIŞ GÖRÜNÜM · TEKERLEK & FREN" : "EXPLOSIONSZEICHNUNG · RAD & BREMSE";
    };
    setLang();
    new MutationObserver(setLang).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });

    const ease = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
    const clamp = (x) => Math.max(0, Math.min(1, x));
    const render = (t) => {
      parts.forEach((p, i) => {
        const e = ease(clamp(t * 1.5 - (parts.length - 1 - i) * 0.05));
        const x = p[2] + (p[3] - p[2]) * e, dy = p[4] * e;
        partEls[p[0]].setAttribute("transform", `translate(${x.toFixed(1)},${dy.toFixed(1)})`);
        const L = labelEls[p[0]], le = clamp((t - 0.82) / 0.18);
        const ax = x + anchor[p[0]][0], ay = CY + anchor[p[0]][1] + dy;
        const [lx, ly] = labelPos[p[0]];
        L.style.opacity = le.toFixed(2);
        const ln = L.querySelector("line");
        ln.setAttribute("x1", ax.toFixed(1)); ln.setAttribute("y1", ay.toFixed(1));
        ln.setAttribute("x2", (ax + (lx - ax) * le).toFixed(1)); ln.setAttribute("y2", (ay + (ly - ay) * le).toFixed(1));
        L.querySelector("circle").setAttribute("cx", ax.toFixed(1)); L.querySelector("circle").setAttribute("cy", ay.toFixed(1));
        const tx = L.querySelector("text");
        tx.setAttribute("x", lx); tx.setAttribute("y", ly + (ly < CY ? -6 : 14)); tx.setAttribute("text-anchor", "middle");
      });
    };

    if (reduce) { render(1); return; }
    // loop: assembled → explode → hold → assemble
    const HOLD0 = 1400, OUT = 2600, HOLD1 = 4200, IN = 2000, CYCLE = HOLD0 + OUT + HOLD1 + IN;
    let hover = false, start = performance.now(), last = 0;
    const frame = (now) => {
      let ms = (now - start) % CYCLE, t;
      if (ms < HOLD0) t = 0;
      else if (ms < HOLD0 + OUT) t = (ms - HOLD0) / OUT;
      else if (ms < HOLD0 + OUT + HOLD1) t = 1;
      else t = 1 - (ms - HOLD0 - OUT - HOLD1) / IN;
      if (hover) { t = Math.min(1, last + 0.02); start = now - (HOLD0 + OUT + 10); }
      last = t;
      render(t);
      requestAnimationFrame(frame);
    };
    heroMedia.addEventListener("mouseenter", () => (hover = true));
    heroMedia.addEventListener("mouseleave", () => (hover = false));
    requestAnimationFrame(frame);
  }

})();
