"use strict";
(() => {
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const root = document.documentElement;
  const model = document.querySelector("#portrait-model");
  if (model) {
    let rx = 0,
      ry = 0,
      dragging = false,
      pid = null,
      lastX = 0,
      lastY = 0,
      distance = 0,
      hovering = false;
    const apply = (x = rx, y = ry) => {
      model.style.setProperty("--rx", x + "deg");
      model.style.setProperty("--ry", y + "deg");
    };
    const settled = () => {
      model.classList.remove("dragging");
      model.style.setProperty("--shine", "0");
      apply();
    };
    model.addEventListener("pointerdown", (e) => {
      if (e.button !== 0 && e.pointerType === "mouse") return;
      dragging = true;
      pid = e.pointerId;
      lastX = e.clientX;
      lastY = e.clientY;
      distance = 0;
      model.classList.add("dragging");
      model.setPointerCapture(pid);
      model.style.setProperty("--shine", ".75");
      apply();
    });
    model.addEventListener("pointermove", (e) => {
      if (dragging && e.pointerId === pid) {
        const dx = e.clientX - lastX,
          dy = e.clientY - lastY;
        ry += dx * 0.65;
        rx -= dy * 0.65;
        distance += Math.abs(dx) + Math.abs(dy);
        lastX = e.clientX;
        lastY = e.clientY;
        apply();
        return;
      }
      if (e.pointerType !== "mouse" || reduced.matches || dragging) return;
      const r = model.getBoundingClientRect();
      if (!r.width || !r.height) return;
      const x = (e.clientX - r.left) / r.width - 0.5,
        y = (e.clientY - r.top) / r.height - 0.5;
      hovering = true;
      apply(rx - y * 12, ry + x * 15);
      model.style.setProperty("--shine", ".6");
    });
    const end = (e) => {
      if (!dragging || e.pointerId !== pid) return;
      dragging = false;
      pid = null;
      settled();
    };
    model.addEventListener("pointerup", end);
    model.addEventListener("pointercancel", end);
    model.addEventListener("lostpointercapture", end);
    model.addEventListener("pointerleave", () => {
      if (!dragging && hovering) {
        hovering = false;
        settled();
      }
    });
    model.addEventListener("keydown", (e) => {
      const actions = {
        ArrowLeft: () => (ry -= 15),
        ArrowRight: () => (ry += 15),
        ArrowUp: () => (rx -= 15),
        ArrowDown: () => (rx += 15),
        Home: () => {
          rx = 0;
          ry = 0;
        },
      };
      if (!actions[e.key]) return;
      e.preventDefault();
      actions[e.key]();
      apply();
    });
    document.querySelector("#portrait-flip").addEventListener("click", () => {
      rx = Math.round(rx / 360) * 360;
      ry = Math.round(ry / 180) * 180 + 180;
      apply();
    });
    document.querySelector("#portrait-reset").addEventListener("click", () => {
      rx = Math.round(rx / 360) * 360;
      ry = Math.round(ry / 360) * 360;
      apply();
    });
  }
  const progress = document.querySelector(".scroll-progress span"),
    timeline = document.querySelector(".timeline");
  let requested = false;
  function scrollFrame() {
    requested = false;
    const top = window.scrollY || root.scrollTop,
      total = root.scrollHeight - window.innerHeight;
    progress?.style.setProperty(
      "transform",
      "scaleX(" + Math.max(0, Math.min(1, total ? top / total : 0)) + ")",
    );
    if (timeline) {
      const rect = timeline.getBoundingClientRect();
      const pct = Math.max(
        0,
        Math.min(
          1,
          (window.innerHeight * 0.72 - rect.top) / Math.max(rect.height, 1),
        ),
      );
      timeline.style.setProperty("--timeline", reduced.matches ? 1 : pct);
    }
  }
  function onScroll() {
    if (!requested) {
      requested = true;
      requestAnimationFrame(scrollFrame);
    }
  }
  addEventListener("scroll", onScroll, { passive: true });
  addEventListener("resize", onScroll, { passive: true });
  scrollFrame();
  if (!("IntersectionObserver" in window) || reduced.matches) {
    return;
  }
  root.classList.add("motion-ready");
  document
    .querySelectorAll(".hero-copy>*")
    .forEach((e, i) =>
      e.style.setProperty("--intro", Math.min(i, 6) * 95 + "ms"),
    );
  // Keep observing each element. Reset only after it has left the viewport,
  // so either scroll direction replays the entrance without edge flicker.
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        e.target.classList.toggle("in-view", e.isIntersecting);
      });
    },
    { threshold: [0, 0.07], rootMargin: "0px 0px 25px 0px" },
  );
  const hero = document.querySelector(".hero");
  const heroObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) =>
        e.target.classList.toggle("hero-in-view", e.isIntersecting),
      );
    },
    { threshold: 0, rootMargin: "0px" },
  );
  if (hero) heroObserver.observe(hero);
  function reveal(el, i = 0, side = 0) {
    if (el.classList.contains("reveal")) return;
    el.style.setProperty("--from-x", side * 34 + "px");
    el.style.setProperty("--delay", Math.min(i, 4) * 100 + "ms");
    el.classList.add("reveal");
    observer.observe(el);
  }
  document
    .querySelectorAll(".section-head,.lab-copy,.scene-frame,.contact-inner>div")
    .forEach((e, i) => reveal(e, 0, i % 2 ? 1 : -1));
  document
    .querySelectorAll(
      ".about-text>p,.principles article,.timeline article,.skill-card,.ticker-inner>span",
    )
    .forEach((e, i) => reveal(e, i % 3, i % 2 ? 1 : -1));
  function setupCards() {
    document.querySelectorAll(".project-card").forEach((e, i) => {
      reveal(e, i % 3, i % 3 === 0 ? -1 : i % 3 === 2 ? 1 : 0);
      if (e.dataset.motionCard) return;
      e.dataset.motionCard = "1";
      e.addEventListener("pointermove", (event) => {
        if (event.pointerType !== "mouse" || reduced.matches) return;
        const r = e.getBoundingClientRect();
        e.style.setProperty(
          "--card-rx",
          -((event.clientY - r.top) / r.height - 0.5) * 6 + "deg",
        );
        e.style.setProperty(
          "--card-ry",
          ((event.clientX - r.left) / r.width - 0.5) * 7 + "deg",
        );
      });
      e.addEventListener("pointerleave", () => {
        e.style.setProperty("--card-rx", "0deg");
        e.style.setProperty("--card-ry", "0deg");
      });
      const art = e.querySelector(".project-art");
      if (!art) return;
      art.addEventListener("pointermove", (event) => {
        const r = art.getBoundingClientRect();
        art.style.setProperty(
          "--ax",
          ((event.clientX - r.left) / r.width - 0.5) * 24 + "px",
        );
        art.style.setProperty(
          "--ay",
          ((event.clientY - r.top) / r.height - 0.5) * 18 + "px",
        );
      });
      art.addEventListener("pointerleave", () => {
        art.style.setProperty("--ax", "0px");
        art.style.setProperty("--ay", "0px");
      });
    });
  }
  setupCards();
  const grid = document.querySelector("#projects");
  new MutationObserver((records) => {
    records.forEach((record) =>
      record.removedNodes.forEach((node) => {
        if (node.nodeType === 1) {
          observer.unobserve(node);
          node
            .querySelectorAll(".reveal")
            .forEach((el) => observer.unobserve(el));
        }
      }),
    );
    setupCards();
    grid.classList.remove("filter-swap");
    requestAnimationFrame(() => grid.classList.add("filter-swap"));
  }).observe(grid, { childList: true });
  document.querySelectorAll(".skill-card").forEach((e) =>
    e.addEventListener("pointermove", (event) => {
      const r = e.getBoundingClientRect();
      e.style.setProperty(
        "--mx",
        ((event.clientX - r.left) / r.width) * 100 + "%",
      );
      e.style.setProperty(
        "--my",
        ((event.clientY - r.top) / r.height) * 100 + "%",
      );
    }),
  );
  reduced.addEventListener("change", () => {
    if (reduced.matches) {
      root.classList.remove("motion-ready");
      document
        .querySelectorAll(".reveal")
        .forEach((e) => e.classList.add("in-view"));
    }
    onScroll();
  });
})();
