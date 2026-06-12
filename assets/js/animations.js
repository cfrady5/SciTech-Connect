/* ==========================================================================
   DoW SciTechCONNECT — animations.js
   --------------------------------------------------------------------------
   Subtle, professional motion only:
     • fade-up on scroll (.reveal elements)
     • soft draw-in of network lines in SVG graphics
   Everything respects prefers-reduced-motion.
   ========================================================================== */

(function () {
  "use strict";

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* Fade-up on scroll for any element with class="reveal" */
  function initReveal() {
    const targets = document.querySelectorAll(".reveal");
    if (!targets.length) return;

    if (reducedMotion || !("IntersectionObserver" in window)) {
      targets.forEach((t) => t.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    targets.forEach((t) => observer.observe(t));
  }

  /* Draw network lines in softly on load (used by hero + ecosystem SVGs).
     Lines get a dash animation from 0 → full length, staggered slightly. */
  function animateNetworkLines(svg) {
    if (reducedMotion || !svg) return;

    svg.querySelectorAll("line").forEach((line, i) => {
      const x1 = parseFloat(line.getAttribute("x1"));
      const y1 = parseFloat(line.getAttribute("y1"));
      const x2 = parseFloat(line.getAttribute("x2"));
      const y2 = parseFloat(line.getAttribute("y2"));
      const length = Math.hypot(x2 - x1, y2 - y1);

      line.style.strokeDasharray = String(length);
      line.style.strokeDashoffset = String(length);
      line.style.transition = `stroke-dashoffset 0.9s cubic-bezier(0.22, 0.61, 0.36, 1) ${0.04 * i}s`;

      // Force a layout pass so the transition runs from the dashed state
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          line.style.strokeDashoffset = "0";
        });
      });
    });
  }

  window.STC_ANIMATIONS = { initReveal, animateNetworkLines };
})();
