"use strict";
const projects = [
  {
    name: "MicroGuard-12",
    category: "hardware",
    subtitle: "Programmable 12 V electronic fuse",
    status: "CAD design complete",
    art: "▣",
    label: "CAD-DERIVED PCB • 60 × 40 MM",
    preview: "projects/microguard-12/board-preview.png",
    showcase: "projects/microguard-12/index.html",
    report: "projects/microguard-12/index.html#report",
    desc: "A four-layer power protection module with a programmable eFuse, controlled startup, voltage protection and hardware-driven LED status. Explore the actual PCB design in an interactive 3D walkthrough.",
    tags: ["KiCad", "Power electronics", "3D visualization"],
    details:
      "MicroGuard-12 is a 12 V DC electronic protection module built around the TPS259470L eFuse. The design combines undervoltage and overvoltage qualification, calculated 3.58 A active current limiting, controlled startup, input surge protection, an auxiliary 3.3 V supply and hardware-driven status indication.",
    work: [
      "Designed the schematic and a 60 × 40 mm, four-layer PCB with 38 electrical component placements.",
      "Calculated voltage thresholds, soft-start timing and output discharge through the 2.2 kΩ bleed resistor.",
      "Completed CAD design and prepared manufacturing exports and a detailed engineering report.",
      "Created an interactive Three.js showcase with component inspection, animated layer separation and seven illustrative operating states.",
    ],
    note: "Rev B passed the recorded ERC and DRC checks. The calculated current limit is 3.58 A. Continuous operation still requires thermal testing.",
  },
  {
    name: "VOLTIS-1",
    category: "hardware",
    subtitle: "Intelligent PCB performance analyzer",
    status: "CAD design complete",
    art: "⌁",
    label: "CAD-DERIVED PCB • 220 × 160 MM",
    preview: "projects/voltis-1/board-preview.png",
    showcase: "projects/voltis-1/index.html",
    report: "projects/voltis-1/index.html#report",
    desc: "Where does a converter lose power? Explore a four-layer PCB analyzer, then vary the input and output readings in a virtual lab to see how efficiency changes.",
    tags: ["KiCad", "Instrumentation", "Power electronics"],
    details:
      "VOLTIS-1 combines a programmable DC source at Port A with an electronic load at Port B. Voltage and current sensing at both ends of the board under test makes it possible to calculate power loss and conversion efficiency.",
    work: [
      "Designed ten schematic sections and routed 485 component footprints on a 220 × 160 mm board.",
      "Combined simultaneous voltage and current sampling with hardware interlocks and thermal monitoring.",
      "Built an interactive board explorer and a virtual lab with a load protection curve and CSV export.",
    ],
    note: "Revision 0.5bu passed the recorded KiCad electrical and layout checks. The virtual lab uses calculated examples. Prototype testing and calibration remain pending.",
  },
  {
    name: "MIDAS",
    category: "ai",
    subtitle: "Mathematical intelligence for digital asset systems",
    status: "In development",
    art: "ƒ(x)",
    label: "MATH • COMPUTATION",
    desc: "A Python project exploring financial mathematics, statistics and structured mathematical decision-making.",
    tags: ["Python", "Statistics", "Mathematics"],
    details:
      "MIDAS is an independent mathematical computing initiative exploring how quantitative operations, financial calculations and testing can support decision-making.",
    work: [
      "Developed foundational arithmetic and mathematical operations.",
      "Built and tested financial and descriptive statistics modules.",
      "Documented design rationale, assumptions and development progress.",
    ],
    note: "Experimental software in development; no validated trading performance or promised financial returns.",
  },
  {
    name: "AEGIS",
    category: "ai",
    subtitle: "Modular artificial intelligence system",
    status: "In development",
    art: "⟐",
    label: "REASON • LEARN",
    desc: "A local AI architecture concept combining reasoning, knowledge retrieval and experience records.",
    tags: ["Python", "Local AI", "Architecture"],
    details:
      "AEGIS explores a modular approach to artificial intelligence with a local reasoning engine and distinct knowledge and experience memory systems.",
    work: [
      "Explored local language model integration and a memory-first workflow.",
      "Designed structured knowledge and experience memory concepts.",
      "Defined a modular architecture with manual training and user-reviewed changes.",
    ],
    note: "An exploratory development project, not an autonomous production-ready assistant.",
  },
  {
    name: "VSimuCAD",
    category: "software",
    subtitle: "Engineering simulation software",
    status: "In development",
    art: "∿",
    label: "MODEL • SIMULATE",
    desc: "A software concept for computational circuit modelling and intuitive electrical-system visualization.",
    tags: ["Python", "Circuit modelling", "Vue.js concept"],
    details:
      "VSimuCAD aims to combine engineering calculations with an interactive software environment for understanding circuit behaviour.",
    work: [
      "Created foundational component models and calculation functions.",
      "Explored electrical component geometry and inductance calculations.",
      "Planned interactive visualizations for electrical current and system behaviour.",
    ],
    note: "Foundational development; the interactive visualization and full simulation environment remain goals.",
  },
];
const education = [
  {
    level: "2024 – Present • Undergraduate",
    name: "Strathmore University",
    description:
      "Bachelor of Science in Electrical and Electronics Engineering",
    detail:
      "Enrolled in 2024. Currently developing a foundation in electronic systems, mathematics, computation and practical engineering.",
  },
  {
    level: "Certificate",
    name: "Strathmore University",
    description: "Certificate in Software Engineering",
    detail:
      "Complementing my engineering studies with a foundation in software development.",
  },
  {
    level: "2020 – 2023 • Secondary school",
    name: "Sunshine Secondary School",
    description: "High school education",
    detail: "",
  },
  {
    level: "2011 – 2019 • Primary school",
    name: "Moi Educational Centre",
    description: "Primary education",
    detail: "",
  },
  {
    level: "2008 – 2010 • Kindergarten",
    name: "Msingi Bora Kindergarten",
    description: "Early childhood education",
    detail: "",
  },
];
const projectsEl = document.getElementById("projects"),
  dialog = document.getElementById("project-dialog");
function tags(list) {
  return (
    '<div class="tags">' +
    list.map((t) => "<span>" + t + "</span>").join("") +
    "</div>"
  );
}
function projectVisual(p) {
  if (p.preview)
    return (
      '<div class="project-art hardware microguard-art"><img class="board-preview" src="' +
      p.preview +
      '" alt="CAD rendering of the ' +
      p.name +
      ' circuit board" loading="lazy" decoding="async">' +
      '<span class="art-label">' +
      p.label +
      "</span></div>"
    );
  return (
    '<div class="project-art ' +
    p.category +
    '" aria-hidden="true"><span class="art-icon">' +
    p.art +
    '</span><span class="art-line"></span><span class="art-label">' +
    p.label +
    "</span></div>"
  );
}
function projectActions(p) {
  const details =
    '<button class="details" data-project="' +
    p.name +
    '">View project details</button>';
  if (!p.showcase) return details;
  return (
    '<div class="project-actions"><a class="showcase-link" href="' +
    p.showcase +
    '">Explore 3D showcase <span aria-hidden="true">→</span></a>' +
    details +
    "</div>"
  );
}
function showProjects(filter = "all") {
  projectsEl.innerHTML = projects
    .filter(
      (p) =>
        filter === "all" ||
        p.category === filter ||
        (filter === "software" && p.category === "ai"),
    )
    .map(
      (p) =>
        '<article class="project-card' +
        (p.showcase ? " has-showcase" : "") +
        '">' +
        projectVisual(p) +
        '<div class="project-content"><span class="project-status ' +
        (p.status === "PCB design" || p.status === "CAD design complete"
          ? "design"
          : "") +
        '">' +
        p.status +
        "</span><h3>" +
        p.name +
        '</h3><p class="subtitle">' +
        p.subtitle +
        "</p><p>" +
        p.desc +
        "</p>" +
        tags(p.tags) +
        projectActions(p) +
        "</div></article>",
    )
    .join("");
}
showProjects();
document.querySelector(".filters").addEventListener("click", (e) => {
  const b = e.target.closest(".filter");
  if (!b) return;
  document.querySelectorAll(".filter").forEach((x) => {
    x.classList.toggle("active", x === b);
    x.setAttribute("aria-pressed", String(x === b));
  });
  showProjects(b.dataset.filter);
});
let lastFocus = null;
projectsEl.addEventListener("click", (e) => {
  const b = e.target.closest("[data-project]");
  if (!b) return;
  let p = projects.find((x) => x.name === b.dataset.project);
  lastFocus = b;
  document.getElementById("dialog-body").innerHTML =
    '<p class="eyebrow">' +
    p.status +
    '</p><h2 id="dialog-title">' +
    p.name +
    "</h2><p>" +
    p.subtitle +
    "</p>" +
    tags(p.tags) +
    "<h3>Overview</h3><p>" +
    p.details +
    "</p><h3>Development work</h3><ul>" +
    p.work.map((x) => "<li>" + x + "</li>").join("") +
    '</ul><p class="dialog-note">' +
    p.note +
    "</p>" +
    (p.showcase
      ? '<div class="dialog-project-actions"><a class="showcase-link" href="' +
        p.showcase +
        '">Explore interactive 3D showcase <span aria-hidden="true">→</span></a>' +
        '<a class="report-link" href="' +
        p.report +
        '" target="_blank" rel="noopener">Read technical report (PDF) <span aria-hidden="true">↗</span></a></div>'
      : "");
  dialog.showModal();
});
dialog
  .querySelector(".dialog-close")
  .addEventListener("click", () => dialog.close());
dialog.addEventListener("click", (e) => {
  if (e.target === dialog) dialog.close();
});
dialog.addEventListener("close", () => lastFocus?.focus());
document.getElementById("timeline").innerHTML = education
  .map(
    (e) =>
      "<article><small>" +
      e.level +
      "</small><h3>" +
      e.name +
      "</h3><p><strong>" +
      e.description +
      "</strong></p><p>" +
      e.detail +
      "</p></article>",
  )
  .join("");
const toggle = document.querySelector(".menu-toggle"),
  nav = document.querySelector("nav");
toggle.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  toggle.setAttribute("aria-expanded", String(open));
});
nav.addEventListener("click", (e) => {
  if (e.target.closest("a")) {
    nav.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
  }
});
document.getElementById("year").textContent = new Date().getFullYear();
document.getElementById("copy-email").addEventListener("click", async () => {
  const status = document.getElementById("copy-status");
  try {
    await navigator.clipboard.writeText("sean.uyoga@gmail.com");
    status.textContent = "Email copied.";
  } catch {
    const el = document.createElement("textarea");
    el.value = "sean.uyoga@gmail.com";
    el.style.position = "fixed";
    el.style.opacity = "0";
    document.body.append(el);
    el.select();
    const copied = document.execCommand("copy");
    el.remove();
    status.textContent = copied
      ? "Email copied."
      : "Copy manually: sean.uyoga@gmail.com";
  }
});
const canvas = document.getElementById("scene"),
  fallback = document.getElementById("scene-fallback"),
  motion = document.getElementById("motion");
function initScene() {
  if (!window.THREE) throw new Error("Three.js not loaded");
  const T = THREE,
    renderer = new T.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.setClearColor(0, 0);
  const scene = new T.Scene(),
    camera = new T.PerspectiveCamera(46, 1, 0.1, 100);
  camera.position.set(5, 4.5, 7);
  camera.lookAt(0, 0, 0);
  scene.add(new T.AmbientLight(0xadcddd, 2.0));
  const light = new T.DirectionalLight(0x88f0ff, 3);
  light.position.set(4, 6, 5);
  scene.add(light);
  const group = new T.Group();
  scene.add(group);
  const board = new T.Mesh(
    new T.BoxGeometry(4.3, 0.17, 4.3),
    new T.MeshStandardMaterial({
      color: 0x123047,
      metalness: 0.65,
      roughness: 0.4,
    }),
  );
  group.add(board);
  const edges = new T.LineSegments(
    new T.EdgesGeometry(board.geometry),
    new T.LineBasicMaterial({
      color: 0x59e6f0,
      transparent: true,
      opacity: 0.65,
    }),
  );
  group.add(edges);
  const core = new T.Mesh(
    new T.BoxGeometry(1.33, 0.35, 1.33),
    new T.MeshStandardMaterial({
      color: 0x12202f,
      metalness: 0.85,
      roughness: 0.28,
      emissive: 0x144657,
      emissiveIntensity: 0.6,
    }),
  );
  core.position.y = 0.27;
  group.add(core);
  const coreEdges = new T.LineSegments(
    new T.EdgesGeometry(core.geometry),
    new T.LineBasicMaterial({ color: 0x82f4ee }),
  );
  coreEdges.position.copy(core.position);
  group.add(coreEdges);
  const material = new T.LineBasicMaterial({
    color: 0x40c9de,
    transparent: true,
    opacity: 0.75,
  });
  let paths = [],
    nodes = [],
    dataMeshes = [];
  for (let i = 0; i < 16; i++) {
    let side = Math.floor(i / 4),
      offset = ((i % 4) - 1.5) * 0.28;
    let a, b, c;
    if (side === 0) {
      a = [offset, 0.13, 0.67];
      b = [offset, 0.13, 1.38];
      c = [offset * 2.5, 0.13, 1.86];
    }
    if (side === 1) {
      a = [offset, 0.13, -0.67];
      b = [offset, 0.13, -1.38];
      c = [offset * 2.5, 0.13, -1.86];
    }
    if (side === 2) {
      a = [0.67, 0.13, offset];
      b = [1.38, 0.13, offset];
      c = [1.86, 0.13, offset * 2.5];
    }
    if (side === 3) {
      a = [-0.67, 0.13, offset];
      b = [-1.38, 0.13, offset];
      c = [-1.86, 0.13, offset * 2.5];
    }
    let points = [a, b, c].map((p) => new T.Vector3(...p));
    let curve = new T.CatmullRomCurve3(points, false, "centripetal");
    paths.push(curve);
    group.add(
      new T.Line(
        new T.BufferGeometry().setFromPoints(curve.getPoints(25)),
        material,
      ),
    );
    let node = new T.Mesh(
      new T.SphereGeometry(0.075, 12, 12),
      new T.MeshBasicMaterial({ color: 0x7ff6e2 }),
    );
    node.position.copy(points[2]);
    group.add(node);
    nodes.push(node);
    let pulse = new T.Mesh(
      new T.SphereGeometry(0.044, 10, 10),
      new T.MeshBasicMaterial({ color: 0xffffff }),
    );
    group.add(pulse);
    dataMeshes.push(pulse);
  }
  const rings = new T.Group();
  for (let i = 0; i < 3; i++) {
    let ring = new T.Mesh(
      new T.TorusGeometry(1.02 + i * 0.2, 0.009, 8, 100),
      new T.MeshBasicMaterial({
        color: 0x81dfee,
        transparent: true,
        opacity: 0.55 - i * 0.1,
      }),
    );
    ring.rotation.x = Math.PI / 2;
    ring.position.y = 0.78 + i * 0.45;
    rings.add(ring);
  }
  group.add(rings);
  const cube = new T.Mesh(
    new T.IcosahedronGeometry(0.66, 1),
    new T.MeshBasicMaterial({
      color: 0x50d8ed,
      wireframe: true,
      transparent: true,
      opacity: 0.8,
    }),
  );
  cube.position.y = 1.37;
  group.add(cube);
  const particles = new T.Group();
  for (let i = 0; i < 25; i++) {
    let p = new T.Mesh(
      new T.SphereGeometry(0.035, 8, 8),
      new T.MeshBasicMaterial({
        color: 0x8cf7e4,
        transparent: true,
        opacity: 0.8,
      }),
    );
    let phi = i * 2.399963;
    let r = 1.3 + (i % 5) * 0.17;
    p.position.set(Math.cos(phi) * r, 0.5 + (i % 7) * 0.25, Math.sin(phi) * r);
    particles.add(p);
  }
  group.add(particles);
  const resize = () => {
    const w = canvas.clientWidth,
      h = canvas.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.render(scene, camera);
  };
  new ResizeObserver(resize).observe(canvas);
  resize();
  let paused = matchMedia("(prefers-reduced-motion: reduce)").matches,
    dragging = false,
    lastX = 0,
    lastY = 0,
    view = "systems",
    frame = 0;
  motion.textContent = paused ? "Resume motion" : "Pause motion";
  motion.setAttribute("aria-pressed", String(paused));
  motion.onclick = () => {
    paused = !paused;
    motion.textContent = paused ? "Resume motion" : "Pause motion";
    motion.setAttribute("aria-pressed", String(paused));
  };
  canvas.addEventListener("pointerdown", (e) => {
    dragging = true;
    lastX = e.clientX;
    lastY = e.clientY;
    canvas.setPointerCapture(e.pointerId);
  });
  canvas.addEventListener("pointermove", (e) => {
    if (!dragging) return;
    group.rotation.y += (e.clientX - lastX) * 0.008;
    group.rotation.x = Math.max(
      -0.8,
      Math.min(0.8, group.rotation.x + (e.clientY - lastY) * 0.006),
    );
    lastX = e.clientX;
    lastY = e.clientY;
  });
  const stop = () => (dragging = false);
  canvas.addEventListener("pointerup", stop);
  canvas.addEventListener("pointercancel", stop);
  canvas.addEventListener("keydown", (e) => {
    if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(e.key))
      return;
    e.preventDefault();
    if (e.key === "ArrowLeft") group.rotation.y -= 0.12;
    if (e.key === "ArrowRight") group.rotation.y += 0.12;
    if (e.key === "ArrowUp") group.rotation.x -= 0.1;
    if (e.key === "ArrowDown") group.rotation.x += 0.1;
  });
  document.querySelector(".scene-controls").addEventListener("click", (e) => {
    const b = e.target.closest(".scene-btn");
    if (!b) return;
    view = b.dataset.view;
    document.querySelectorAll(".scene-btn").forEach((x) => {
      x.classList.toggle("active", x === b);
      x.setAttribute("aria-pressed", String(x === b));
    });
    document.getElementById("scene-label").textContent =
      view.toUpperCase() + " VIEW";
    rings.visible = view !== "hardware";
    cube.visible = view !== "hardware";
    particles.visible = view !== "hardware";
    board.material.opacity = view === "software" ? 0.18 : 1;
    board.material.transparent = view === "software";
    edges.visible = view !== "software";
  });
  renderer.setAnimationLoop(() => {
    if (!paused) {
      frame += 0.008;
      if (!dragging) group.rotation.y += 0.003;
      cube.rotation.y += 0.007;
      cube.rotation.x += 0.003;
      particles.rotation.y -= 0.002;
      dataMeshes.forEach((p, i) =>
        p.position.copy(paths[i].getPoint((frame * 0.8 + i * 0.075) % 1)),
      );
    }
    renderer.render(scene, camera);
  });
}
function initFallback() {
  const backup = canvas.cloneNode(true);
  canvas.replaceWith(backup);
  const ctx = backup.getContext("2d");
  if (!ctx) throw new Error("Canvas unavailable");
  let angle = 0.55,
    tilt = 0.65,
    t = 0,
    view = "systems",
    paused = matchMedia("(prefers-reduced-motion: reduce)").matches,
    drag = false,
    px = 0,
    py = 0;
  let w = 0,
    h = 0,
    dpr = 1;
  function resize() {
    dpr = Math.min(devicePixelRatio, 2);
    w = backup.clientWidth;
    h = backup.clientHeight;
    backup.width = w * dpr;
    backup.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  new ResizeObserver(resize).observe(backup);
  resize();
  function project(x, y, z) {
    const ca = Math.cos(angle),
      sa = Math.sin(angle),
      ct = Math.cos(tilt),
      st = Math.sin(tilt);
    const a = x * ca - z * sa,
      b = x * sa + z * ca;
    const yy = y * ct - b * st,
      zz = y * st + b * ct,
      sc = Math.min(w, h) * 0.16 * (8 / (8 + zz));
    return [w * 0.5 + a * sc, h * 0.56 - yy * sc];
  }
  function lines(points, color, width = 1, closed = false, fill = null) {
    ctx.beginPath();
    points.forEach((p, i) => {
      let q = project(...p);
      i ? ctx.lineTo(...q) : ctx.moveTo(...q);
    });
    if (closed) ctx.closePath();
    if (fill) {
      ctx.fillStyle = fill;
      ctx.fill();
    }
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.stroke();
  }
  function point(p, r, color, glow = false) {
    let [x, y] = project(...p);
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fillStyle = color;
    if (glow) {
      ctx.shadowColor = color;
      ctx.shadowBlur = 10;
    }
    ctx.fill();
    ctx.shadowBlur = 0;
  }
  const paths = [];
  for (let i = 0; i < 16; i++) {
    let k = Math.floor(i / 4),
      o = ((i % 4) - 1.5) * 0.27;
    paths.push(
      k === 0
        ? [
            [o, 0, 0.62],
            [o, 0, 1.36],
            [o * 2.4, 0, 1.95],
          ]
        : k === 1
          ? [
              [o, 0, -0.62],
              [o, 0, -1.36],
              [o * 2.4, 0, -1.95],
            ]
          : k === 2
            ? [
                [0.62, 0, o],
                [1.36, 0, o],
                [1.95, 0, o * 2.4],
              ]
            : [
                [-0.62, 0, o],
                [-1.36, 0, o],
                [-1.95, 0, o * 2.4],
              ],
    );
  }
  function box(x, z, s, y, color) {
    const c = [
      [-s, y, -s],
      [s, y, -s],
      [s, y, s],
      [-s, y, s],
    ].map((p) => [p[0] + x, p[1], p[2] + z]);
    lines(c, color, 1.5, true, "#123449");
  }
  function render() {
    if (!paused) {
      t += 0.011;
      if (!drag) angle += 0.003;
    }
    ctx.clearRect(0, 0, w, h);
    if (view !== "software") {
      lines(
        [
          [-2, -0.1, -2],
          [2, -0.1, -2],
          [2, -0.1, 2],
          [-2, -0.1, 2],
        ],
        "#62d9ec",
        1.6,
        true,
        "#123045",
      );
      for (let i = -2; i <= 2; i += 0.5) {
        lines(
          [
            [i, -0.09, -2],
            [i, -0.09, 2],
          ],
          "#244e63",
          0.7,
        );
        lines(
          [
            [-2, -0.09, i],
            [2, -0.09, i],
          ],
          "#244e63",
          0.7,
        );
      }
      box(0, 0, 0.61, 0.17, "#9ff2ed");
    }
    paths.forEach((p, i) => {
      lines(p, "#3d91ad", 1.5);
      point(p[2], 3, "#70f2e0", true);
      let f = (t + i * 0.083) % 1,
        n = f < 0.5 ? 0 : 1,
        frac = (f * 2) % 1;
      point(
        p[n].map((v, j) => v + (p[n + 1][j] - v) * frac),
        2.4,
        "#efffff",
        true,
      );
    });
    if (view !== "hardware") {
      for (let r = 0; r < 3; r++) {
        let ring = [];
        for (let k = 0; k <= 72; k++) {
          let a = (k / 72) * Math.PI * 2;
          ring.push([
            Math.cos(a) * (1.0 + r * 0.22),
            0.55 + r * 0.42,
            Math.sin(a) * (1.0 + r * 0.22),
          ]);
        }
        lines(ring, "#51b9d399", 1.1);
      }
      let rad = 0.67,
        top = [0, 2.12, 0],
        bottom = [0, 0.7, 0],
        eq = [];
      for (let k = 0; k < 6; k++) {
        let a = (k / 6) * Math.PI * 2 + t * 0.4;
        eq.push([Math.cos(a) * rad, 1.4, Math.sin(a) * rad]);
      }
      lines(eq, "#80f1e4", 1.6, true);
      eq.forEach((p) => {
        lines([p, top], "#80f1e4", 1.2);
        lines([p, bottom], "#48accb", 1.2);
        point(p, 2.5, "#a7f9f4", true);
      });
    }
    requestAnimationFrame(render);
  }
  motion.textContent = paused ? "Resume motion" : "Pause motion";
  motion.setAttribute("aria-pressed", String(paused));
  motion.onclick = () => {
    paused = !paused;
    motion.textContent = paused ? "Resume motion" : "Pause motion";
    motion.setAttribute("aria-pressed", String(paused));
  };
  backup.addEventListener("pointerdown", (e) => {
    drag = true;
    px = e.clientX;
    py = e.clientY;
    backup.setPointerCapture(e.pointerId);
  });
  backup.addEventListener("pointermove", (e) => {
    if (drag) {
      angle += (e.clientX - px) * 0.009;
      tilt = Math.max(0.15, Math.min(1.3, tilt + (e.clientY - py) * 0.008));
      px = e.clientX;
      py = e.clientY;
    }
  });
  backup.addEventListener("pointerup", () => (drag = false));
  backup.addEventListener("pointercancel", () => (drag = false));
  backup.addEventListener("keydown", (e) => {
    if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(e.key))
      return;
    e.preventDefault();
    if (e.key === "ArrowLeft") angle -= 0.12;
    if (e.key === "ArrowRight") angle += 0.12;
    if (e.key === "ArrowUp") tilt = Math.max(0.15, tilt - 0.1);
    if (e.key === "ArrowDown") tilt = Math.min(1.3, tilt + 0.1);
  });
  document.querySelector(".scene-controls").addEventListener("click", (e) => {
    const b = e.target.closest(".scene-btn");
    if (!b) return;
    view = b.dataset.view;
    document.querySelectorAll(".scene-btn").forEach((x) => {
      x.classList.toggle("active", x === b);
      x.setAttribute("aria-pressed", String(x === b));
    });
    document.getElementById("scene-label").textContent =
      view.toUpperCase() + " VIEW";
  });
  render();
}
try {
  initScene();
} catch (e) {
  try {
    initFallback();
  } catch {
    fallback.hidden = false;
    document.querySelector("#scene").style.display = "none";
    motion.disabled = true;
    document.querySelectorAll(".scene-btn").forEach((b) => (b.disabled = true));
  }
}
