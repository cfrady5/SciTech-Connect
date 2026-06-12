/* ==========================================================================
   DoW SciTechCONNECT — main.js
   --------------------------------------------------------------------------
   Shared chrome (header/footer), navigation behavior, and the data-driven
   renderers for each page. Pages declare themselves via:

     <body data-page="home">

   and main.js runs the matching initializer. All content comes from
   assets/js/data.js (window.STC_DATA) so it can later be swapped for
   Wix CMS queries with minimal template changes.
   ========================================================================== */

(function () {
  "use strict";

  const DATA = window.STC_DATA;
  if (!DATA) return;

  const { ROUTES } = DATA;
  const SVG_NS = "http://www.w3.org/2000/svg";

  /* ---------- tiny DOM helpers ---------- */
  function el(tag, attrs, children) {
    const node = document.createElement(tag);
    if (attrs) {
      Object.entries(attrs).forEach(([k, v]) => {
        if (k === "text") node.textContent = v;
        else if (k === "html") node.innerHTML = v;
        else node.setAttribute(k, v);
      });
    }
    (children || []).forEach((c) => node.appendChild(c));
    return node;
  }

  function svgEl(tag, attrs) {
    const node = document.createElementNS(SVG_NS, tag);
    if (attrs) {
      Object.entries(attrs).forEach(([k, v]) => node.setAttribute(k, String(v)));
    }
    return node;
  }

  /* ========================================================================
     Shared header
     ===================================================================== */
  function renderHeader() {
    const header = document.getElementById("site-header");
    if (!header) return;

    const currentPage = document.body.dataset.page || "";

    const linkItems = DATA.navItems
      .map(
        (item) => `
        <li><a href="${item.href}" ${item.id === currentPage ? 'aria-current="page"' : ""}>${item.label}</a></li>`
      )
      .join("");

    header.innerHTML = `
      <nav class="container nav-inner" aria-label="Primary">
        <a class="nav-brand" href="index.html">
          <img src="assets/img/logo-placeholder.svg" alt="" width="34" height="34" />
          <span><span class="brand-prefix">DoW</span>SciTechCONNECT</span>
        </a>
        <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="nav-menu" aria-label="Open menu">
          <span class="bar"></span><span class="bar"></span><span class="bar"></span>
        </button>
        <ul class="nav-links" id="nav-menu">
          ${linkItems}
          <li class="nav-cta"><a class="btn btn--light btn--sm" href="login.html" ${currentPage === "login" ? 'aria-current="page"' : ""}>Login / Sign Up</a></li>
        </ul>
      </nav>`;

    // Mobile menu
    const toggle = header.querySelector(".nav-toggle");
    const menu = header.querySelector(".nav-links");
    toggle.addEventListener("click", () => {
      const open = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!open));
      toggle.setAttribute("aria-label", open ? "Open menu" : "Close menu");
      menu.classList.toggle("is-open", !open);
      header.classList.toggle("menu-open", !open);
    });

    // Close the menu with Escape (keyboard accessibility)
    menu.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && menu.classList.contains("is-open")) {
        toggle.click();
        toggle.focus();
      }
    });

    // Transparent-at-top → solid-on-scroll
    const onScroll = () => {
      const atTop = window.scrollY < 24;
      header.classList.toggle("is-top", atTop);
      header.classList.toggle("is-scrolled", !atTop);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* ========================================================================
     Shared footer
     ===================================================================== */
  function renderFooter() {
    const footer = document.getElementById("site-footer");
    if (!footer) return;

    footer.innerHTML = `
      <div class="container">
        <div class="footer-grid">
          <div>
            <p class="footer-brand">
              <img src="assets/img/logo-placeholder.svg" alt="" width="30" height="30" />
              <span>DoW SciTechCONNECT</span>
            </p>
            <p>The central hub connecting HBCUs, Tribal Colleges, universities, and innovators to Department of War science and technology opportunities.</p>
          </div>
          <div>
            <h4>Quick Links</h4>
            <ul>
              <li><a href="${ROUTES.gettingStarted}">Getting Started</a></li>
              <li><a href="${ROUTES.faq}">FAQ</a></li>
              <li><a href="${ROUTES.privacy}">Privacy Policy</a></li>
              <li><a href="${ROUTES.accessibility}">Accessibility Statement</a></li>
            </ul>
          </div>
          <div>
            <h4>Connect</h4>
            <ul>
              <li><a href="${ROUTES.linkedin}" rel="noopener">LinkedIn</a></li>
              <li><a href="${ROUTES.email}">Email SciTechCONNECT</a></li>
              <li><a href="${ROUTES.contact}">Contact Us</a></li>
            </ul>
          </div>
          <div>
            <h4>Applied Research Institute</h4>
            <address class="footer-address">
              2719 E. 10th Street, Room 114<br />
              Bloomington, IN 47408<br />
              Phone: <a href="tel:+18127584338">(812) 758-4338</a>
            </address>
          </div>
        </div>
        <div class="footer-bottom">
          <span>An official partner of the Department of War Innovation Ecosystem.</span>
          <span>&copy; <span id="footer-year"></span> SciTechCONNECT · Applied Research Institute</span>
        </div>
      </div>`;

    const yearEl = footer.querySelector("#footer-year");
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());
  }

  /* ========================================================================
     Accordions (SBIR phases, FAQs) — accessible expand/collapse
     ===================================================================== */
  function buildAccordion(container, items) {
    container.classList.add("accordion");
    items.forEach((item, i) => {
      const panelId = `${container.id || "acc"}-panel-${i}`;
      const trigger = el("button", {
        class: "accordion-trigger",
        type: "button",
        "aria-expanded": "false",
        "aria-controls": panelId,
      });
      trigger.innerHTML = `
        <span>${item.title || item.q}</span>
        ${item.meta ? `<span class="acc-meta">${item.meta}</span>` : ""}
        <svg class="acc-chevron" viewBox="0 0 20 20" fill="none" aria-hidden="true">
          <path d="M5 8l5 5 5-5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>`;

      const panel = el("div", { class: "accordion-panel", id: panelId, role: "region" });
      panel.appendChild(
        el("div", { class: "accordion-panel-inner", text: item.body || item.a })
      );

      trigger.addEventListener("click", () => {
        const expanded = trigger.getAttribute("aria-expanded") === "true";
        trigger.setAttribute("aria-expanded", String(!expanded));
        panel.style.maxHeight = expanded ? "0" : panel.scrollHeight + "px";
      });

      container.appendChild(el("div", { class: "accordion-item" }, [trigger, panel]));
    });
  }

  function initAccordions() {
    const sbirBox = document.getElementById("sbir-accordion");
    if (sbirBox) buildAccordion(sbirBox, DATA.sbirPhases);

    const faqBox = document.getElementById("faq-accordion");
    if (faqBox) buildAccordion(faqBox, DATA.faqs);
  }

  /* ========================================================================
     Configurable CTA links — any element with data-route="key" gets its
     href from ROUTES. This is how login URLs, scheduling links, etc. are
     wired without touching markup.
     ===================================================================== */
  function applyRoutes() {
    document.querySelectorAll("[data-route]").forEach((node) => {
      const key = node.dataset.route;
      if (ROUTES[key]) node.setAttribute("href", ROUTES[key]);
    });
  }

  /* ========================================================================
     Homepage — hero network graphic (desktop SVG + mobile list)
     ===================================================================== */
  function renderHeroNetwork() {
    const mount = document.getElementById("hero-network");
    if (!mount) return;

    const net = DATA.heroNetwork;
    const W = 560;
    const H = 520;
    const cx = W / 2;
    const cy = H / 2;
    const R1 = 132; // primary ring
    const R2 = 232; // secondary ring

    const svg = svgEl("svg", {
      viewBox: `0 0 ${W} ${H}`,
      role: "img",
      "aria-label":
        "Network diagram: DoW SciTechCONNECT at the center, connected to Learn, Bridge, Fund, Submit, and Network, surrounded by critical technology and funding areas.",
    });

    const linesGroup = svgEl("g", { class: "net-lines" });
    const nodesGroup = svgEl("g");
    svg.appendChild(linesGroup);
    svg.appendChild(nodesGroup);

    const pos = (radius, angleDeg) => {
      const a = ((angleDeg - 90) * Math.PI) / 180;
      return { x: cx + radius * Math.cos(a), y: cy + radius * Math.sin(a) };
    };

    // Primary nodes evenly around the center
    const primaryPos = net.primary.map((p, i) =>
      Object.assign({ node: p }, pos(R1, (360 / net.primary.length) * i))
    );

    primaryPos.forEach((p) => {
      linesGroup.appendChild(
        svgEl("line", { class: "net-line", x1: cx, y1: cy, x2: p.x, y2: p.y })
      );
    });

    // Secondary nodes on the outer ring, each linked to the nearest primary
    const secondaryPos = net.secondary.map((label, i) => {
      const angle = (360 / net.secondary.length) * i + 14;
      return Object.assign({ label, angle }, pos(R2, angle));
    });

    secondaryPos.forEach((s) => {
      let nearest = primaryPos[0];
      let best = Infinity;
      primaryPos.forEach((p) => {
        const d = (p.x - s.x) ** 2 + (p.y - s.y) ** 2;
        if (d < best) {
          best = d;
          nearest = p;
        }
      });
      linesGroup.appendChild(
        svgEl("line", {
          class: "net-line net-line--secondary",
          x1: nearest.x, y1: nearest.y, x2: s.x, y2: s.y,
        })
      );
    });

    // Center node
    const center = svgEl("g", { class: "net-node net-node--center" });
    center.appendChild(svgEl("circle", { class: "net-node-circle", cx, cy, r: 52 }));
    const centerLabel = svgEl("text", { x: cx, y: cy - 4, "text-anchor": "middle", "font-size": 13 });
    centerLabel.textContent = "DoW SciTech";
    const centerLabel2 = svgEl("text", { x: cx, y: cy + 14, "text-anchor": "middle", "font-size": 13 });
    centerLabel2.textContent = "CONNECT";
    center.appendChild(centerLabel);
    center.appendChild(centerLabel2);
    nodesGroup.appendChild(center);

    // Primary nodes
    primaryPos.forEach((p) => {
      const g = svgEl("g", { class: "net-node" });
      g.appendChild(svgEl("circle", { class: "net-node-circle", cx: p.x, cy: p.y, r: 34 }));
      const t = svgEl("text", { x: p.x, y: p.y + 4, "text-anchor": "middle", "font-size": 12 });
      t.textContent = p.node.label;
      g.appendChild(t);
      nodesGroup.appendChild(g);
    });

    // Secondary nodes (dot + label outside the ring)
    secondaryPos.forEach((s) => {
      const g = svgEl("g", { class: "net-node net-node--secondary" });
      g.appendChild(svgEl("circle", { class: "net-node-circle", cx: s.x, cy: s.y, r: 5 }));
      const out = pos(R2 + 22, s.angle);
      const anchor = out.x > cx + 10 ? "start" : out.x < cx - 10 ? "end" : "middle";
      const t = svgEl("text", {
        x: out.x, y: out.y + 3, "text-anchor": anchor, "font-size": 10.5,
      });
      t.textContent = s.label;
      g.appendChild(t);
      nodesGroup.appendChild(g);
    });

    mount.appendChild(svg);

    // Mobile fallback: stacked cards of the primary journey nodes
    const list = el("ul", { class: "hero-network-list" });
    net.primary.forEach((p) => {
      const li = el("li");
      li.appendChild(el("span", { class: "net-li-title", text: p.label }));
      li.appendChild(el("span", { class: "net-li-tags", text: p.tags }));
      list.appendChild(li);
    });
    mount.appendChild(list);

    // Subtle draw-in of network lines on load (skipped for reduced motion —
    // animations.js owns the animation behavior)
    if (window.STC_ANIMATIONS) window.STC_ANIMATIONS.animateNetworkLines(svg);
  }

  /* ========================================================================
     Homepage — roadmap + logo carousel
     ===================================================================== */
  function renderRoadmap() {
    const mount = document.getElementById("roadmap");
    if (!mount) return;

    DATA.roadmapPhases.forEach((phase, i) => {
      const stop = el("div", { class: "roadmap-stop", tabindex: "0" });
      stop.appendChild(el("div", { class: "roadmap-dot", text: String(i + 1) }));
      stop.appendChild(el("h4", { text: phase.label }));
      stop.appendChild(el("p", { class: "roadmap-tags", text: phase.tags.join(" · ") }));
      mount.appendChild(stop);
    });
  }

  function renderLogoCarousel() {
    const mount = document.getElementById("logo-carousel");
    if (!mount) return;

    const track = el("div", { class: "logo-track" });
    // Duplicate the tile list so the CSS loop is seamless
    const tiles = DATA.partnerLogoTiles.concat(DATA.partnerLogoTiles);
    tiles.forEach((label, i) => {
      const tile = el("div", { class: "logo-tile", text: label });
      if (i >= DATA.partnerLogoTiles.length) tile.setAttribute("aria-hidden", "true");
      track.appendChild(tile);
    });
    mount.appendChild(track);
  }

  /* ========================================================================
     Marketplace cards (resources.html + journey.html)
     ===================================================================== */
  function renderMarketplaces() {
    document.querySelectorAll("[data-marketplace-grid]").forEach((mount) => {
      const compact = mount.dataset.marketplaceGrid === "compact";
      DATA.marketplaceCards.forEach((mk) => {
        const card = el("article", { class: "card marketplace-card" });
        card.appendChild(el("span", { class: "mk-badge", "aria-hidden": "true", text: mk.icon }));
        card.appendChild(el("h3", { text: mk.name }));
        card.appendChild(el("p", { class: "mk-bestfor", text: mk.bestFor }));
        if (!compact) {
          card.appendChild(el("p", { text: mk.description }));
          const fit = el("p", { class: "mk-readiness" });
          fit.innerHTML = `<strong>Readiness fit:</strong> ${mk.readinessLevel}`;
          card.appendChild(fit);
        }
        card.appendChild(
          el("a", { class: "btn btn--secondary btn--sm", href: mk.link, text: "Explore" })
        );
        mount.appendChild(card);
      });
    });
  }

  /* ========================================================================
     Funding opportunities + search/filter (resources.html)
     ===================================================================== */
  function renderFunding() {
    const mount = document.getElementById("funding-grid");
    if (!mount) return;

    const search = document.getElementById("funding-search");
    const filter = document.getElementById("funding-filter");

    // Populate the focus-area filter from the data
    const areas = [...new Set(DATA.fundingOpportunities.map((o) => o.focusArea))];
    areas.forEach((area) => {
      filter.appendChild(el("option", { value: area, text: area }));
    });

    function draw() {
      const term = (search.value || "").toLowerCase();
      const area = filter.value;
      mount.innerHTML = "";

      const matches = DATA.fundingOpportunities.filter((o) => {
        const inArea = !area || o.focusArea === area;
        const inTerm =
          !term ||
          [o.title, o.sponsor, o.focusArea, o.eligibility]
            .join(" ")
            .toLowerCase()
            .includes(term);
        return inArea && inTerm;
      });

      if (!matches.length) {
        mount.appendChild(
          el("p", { class: "results-empty", text: "No opportunities match your search. Try clearing a filter." })
        );
        return;
      }

      matches.forEach((o) => {
        const card = el("article", { class: "card opportunity-card" });
        card.appendChild(el("span", { class: "tag tag--green", text: o.status }));
        card.appendChild(el("h3", { text: o.title }));
        const meta = el("dl", { class: "opp-meta" });
        [
          ["Sponsor", o.sponsor],
          ["Focus area", o.focusArea],
          ["Eligibility", o.eligibility],
          ["Amount", o.amount],
        ].forEach(([k, v]) => {
          meta.appendChild(el("dt", { text: k }));
          meta.appendChild(el("dd", { text: v }));
        });
        meta.appendChild(el("dt", { text: "Deadline" }));
        meta.appendChild(el("dd", { class: "opp-deadline", text: o.deadline }));
        card.appendChild(meta);
        card.appendChild(
          el("a", { class: "btn btn--secondary btn--sm", href: o.link, text: "View Details" })
        );
        mount.appendChild(card);
      });
    }

    search.addEventListener("input", draw);
    filter.addEventListener("change", draw);
    draw();
  }

  /* ========================================================================
     Resource category cards + events (resources.html)
     ===================================================================== */
  const RESOURCE_ICONS = {
    book: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>',
    fund: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v10M9.5 9.5c0-1 1.1-1.8 2.5-1.8s2.5.8 2.5 1.8-1.1 1.7-2.5 1.7-2.5.7-2.5 1.8 1.1 1.8 2.5 1.8 2.5-.8 2.5-1.8"/></svg>',
    market: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 9l1.5-5h15L21 9M3 9v11h18V9M3 9h18M9 20v-6h6v6"/></svg>',
    calendar: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 11h18"/></svg>',
  };

  function renderResourceCategories() {
    const mount = document.getElementById("resource-categories");
    if (!mount) return;

    DATA.resourceCategories.forEach((cat) => {
      const card = el("article", { class: "card" });
      card.appendChild(el("span", { class: "card-icon", html: RESOURCE_ICONS[cat.icon] || "" }));
      card.appendChild(el("h3", { text: cat.title }));
      card.appendChild(el("p", { text: cat.description }));
      card.appendChild(el("a", { class: "text-link", href: cat.link, text: cat.linkLabel + " →" }));
      mount.appendChild(card);
    });
  }

  function renderEvents() {
    const mount = document.getElementById("events-grid");
    if (!mount) return;

    DATA.events.forEach((ev) => {
      const card = el("article", { class: "card" });
      card.appendChild(el("span", { class: "tag", text: ev.audience }));
      card.appendChild(el("h3", { text: ev.title }));
      card.appendChild(
        el("p", { class: "mk-readiness", text: `${ev.date} · ${ev.time} · ${ev.location}` })
      );
      card.appendChild(el("p", { text: ev.description }));
      card.appendChild(
        el("a", { class: "btn btn--secondary btn--sm", href: ev.registrationLink, text: "Register / Learn More" })
      );
      mount.appendChild(card);
    });
  }

  /* ========================================================================
     Network page — interactive ecosystem map + detail panel
     ===================================================================== */
  function renderEcosystem() {
    const mapMount = document.getElementById("ecosystem-map");
    const panelMount = document.getElementById("ecosystem-panel");
    if (!mapMount || !panelMount) return;

    const W = 720;
    const H = 600;
    const cx = W / 2;
    const cy = H / 2;

    const catById = {};
    DATA.networkCategories.forEach((c) => (catById[c.id] = c));

    const svg = svgEl("svg", {
      viewBox: `0 0 ${W} ${H}`,
      role: "group",
      "aria-label": "Interactive map of the SciTechCONNECT ecosystem. Select a node to see details.",
    });
    const lines = svgEl("g");
    const nodes = svgEl("g");
    svg.appendChild(lines);
    svg.appendChild(nodes);

    // Faint orbital rings
    [110, 190, 262].forEach((r) => {
      svg.insertBefore(
        svgEl("circle", {
          cx, cy, r,
          fill: "none",
          stroke: "rgba(56, 182, 255, 0.1)",
          "stroke-dasharray": "3 6",
        }),
        lines
      );
    });

    // Group nodes by category, give each category an arc segment
    const byCat = {};
    DATA.networkNodes.forEach((n) => {
      (byCat[n.category] = byCat[n.category] || []).push(n);
    });

    const catIds = DATA.networkCategories.map((c) => c.id);
    const arcPer = 360 / catIds.length;

    const placed = [];
    catIds.forEach((catId, ci) => {
      const group = byCat[catId] || [];
      const arcStart = arcPer * ci + 8;
      const arcSpan = arcPer - 16;
      group.forEach((node, ni) => {
        const angle =
          arcStart + (group.length === 1 ? arcSpan / 2 : (arcSpan / (group.length - 1)) * ni);
        // Alternate radii within a category so labels don't collide
        const radius = group.length > 3 ? (ni % 2 === 0 ? 190 : 262) : 190;
        const a = ((angle - 90) * Math.PI) / 180;
        placed.push({
          node,
          x: cx + radius * Math.cos(a),
          y: cy + radius * Math.sin(a),
          color: catById[catId].color,
        });
      });
    });

    function showNode(node) {
      const cat = catById[node.category];
      panelMount.innerHTML = "";
      const card = el("div", { class: "card" });
      card.appendChild(
        el("p", { class: "eco-category", text: cat.label })
      );
      card.querySelector(".eco-category").style.color = cat.color === "#F2C14E" ? "#9a7a1d" : "#265CAA";
      card.appendChild(el("h3", { text: node.name }));
      card.appendChild(el("p", { text: node.description }));
      const next = el("div", { class: "eco-next" });
      next.appendChild(el("strong", { text: "Suggested next step" }));
      next.appendChild(document.createTextNode(node.nextStep));
      card.appendChild(next);
      if (node.ctaLabel) {
        card.appendChild(
          el("a", { class: "btn btn--primary btn--sm", href: node.ctaHref, text: node.ctaLabel })
        );
      }
      panelMount.appendChild(card);

      nodes.querySelectorAll(".eco-node").forEach((g) => {
        g.classList.toggle("is-active", g.dataset.nodeId === node.id);
      });
    }

    // Connector lines first (under the nodes)
    placed.forEach((p) => {
      lines.appendChild(
        svgEl("line", { class: "eco-line", x1: cx, y1: cy, x2: p.x, y2: p.y })
      );
    });

    // Central node
    const center = svgEl("g", { class: "eco-node net-node--center" });
    center.appendChild(
      svgEl("circle", { cx, cy, r: 56, fill: "#004AAD", stroke: "#FFFFFF", "stroke-width": 2 })
    );
    const cText1 = svgEl("text", { x: cx, y: cy - 4, "text-anchor": "middle", "font-size": 13 });
    cText1.textContent = "DoW SciTech";
    const cText2 = svgEl("text", { x: cx, y: cy + 14, "text-anchor": "middle", "font-size": 13 });
    cText2.textContent = "CONNECT";
    center.appendChild(cText1);
    center.appendChild(cText2);
    nodes.appendChild(center);

    // Category nodes — keyboard accessible (tab + Enter/Space)
    placed.forEach((p) => {
      const g = svgEl("g", {
        class: "eco-node",
        tabindex: "0",
        role: "button",
        "aria-label": `${p.node.name} — ${catById[p.node.category].label}`,
      });
      g.dataset.nodeId = p.node.id;
      g.appendChild(
        svgEl("circle", {
          cx: p.x, cy: p.y, r: 26,
          fill: "rgba(20, 38, 94, 0.9)",
          stroke: p.color,
          "stroke-width": 1.6,
        })
      );
      const label = svgEl("text", {
        x: p.x,
        y: p.y + (p.node.name.length > 14 ? 40 : 38),
        "text-anchor": "middle",
        "font-size": 10.5,
      });
      label.textContent = p.node.name;
      g.appendChild(label);

      const activate = () => showNode(p.node);
      g.addEventListener("click", activate);
      g.addEventListener("mouseenter", activate);
      g.addEventListener("focus", activate);
      g.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          activate();
        }
      });
      nodes.appendChild(g);
    });

    mapMount.appendChild(svg);

    // Legend
    const legend = el("ul", { class: "eco-legend" });
    DATA.networkCategories.forEach((c) => {
      const li = el("li");
      const swatch = el("span", { class: "legend-swatch", "aria-hidden": "true" });
      swatch.style.background = c.color;
      li.appendChild(swatch);
      li.appendChild(document.createTextNode(c.label));
      legend.appendChild(li);
    });
    mapMount.appendChild(legend);

    // Show the first node by default so the panel is never empty
    showNode(DATA.networkNodes[0]);

    if (window.STC_ANIMATIONS) window.STC_ANIMATIONS.animateNetworkLines(svg);
  }

  /* ========================================================================
     Network page — partner directory (searchable/filterable, CMS-ready)
     ===================================================================== */
  function renderPartnerDirectory() {
    const mount = document.getElementById("partner-grid");
    if (!mount) return;

    const search = document.getElementById("partner-search");
    const filter = document.getElementById("partner-filter");

    const types = [...new Set(DATA.partnerCards.map((p) => p.institutionType))];
    types.forEach((t) => filter.appendChild(el("option", { value: t, text: t })));

    function draw() {
      const term = (search.value || "").toLowerCase();
      const type = filter.value;
      mount.innerHTML = "";

      const matches = DATA.partnerCards.filter((p) => {
        const inType = !type || p.institutionType === type;
        const inTerm =
          !term ||
          [p.name, p.institutionType, p.location, p.description]
            .join(" ")
            .toLowerCase()
            .includes(term);
        return inType && inTerm;
      });

      if (!matches.length) {
        mount.appendChild(
          el("p", { class: "results-empty", text: "No partners match your search yet." })
        );
        return;
      }

      matches.forEach((p) => {
        const card = el("article", { class: "card partner-card" });
        // Placeholder initials stand in for partner logos until assets are supplied
        card.appendChild(el("span", { class: "partner-logo", "aria-hidden": "true", text: p.initials }));
        card.appendChild(el("h3", { text: p.name }));
        card.appendChild(
          el("p", { class: "partner-meta", text: `${p.institutionType} · ${p.location}` })
        );
        card.appendChild(el("p", { text: p.description }));
        mount.appendChild(card);
      });
    }

    search.addEventListener("input", draw);
    filter.addEventListener("change", draw);
    draw();
  }

  /* ========================================================================
     Smooth in-page anchor scrolling (respects reduced motion via CSS)
     ===================================================================== */
  function initAnchorScroll() {
    document.addEventListener("click", (e) => {
      const link = e.target.closest('a[href^="#"]');
      if (!link) return;
      const href = link.getAttribute("href");
      // Bare "#" links are unconfigured ROUTES placeholders — leave them alone
      if (href === "#") return;
      const target = document.querySelector(href);
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      target.setAttribute("tabindex", "-1");
      target.focus({ preventScroll: true });
    });
  }

  /* ========================================================================
     Boot
     ===================================================================== */
  document.addEventListener("DOMContentLoaded", () => {
    renderHeader();
    renderFooter();
    applyRoutes();
    initAccordions();
    initAnchorScroll();

    // Page-specific renderers (no-ops when their mount points are absent)
    renderHeroNetwork();
    renderRoadmap();
    renderLogoCarousel();
    renderMarketplaces();
    renderFunding();
    renderResourceCategories();
    renderEvents();
    renderEcosystem();
    renderPartnerDirectory();

    if (window.STC_ANIMATIONS) window.STC_ANIMATIONS.initReveal();
  });
})();
