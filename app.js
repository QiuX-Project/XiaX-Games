// XiaX Games — FlowOS-style 120 FPS Fluid Glass Animations & Interactive Gallery
document.addEventListener("selectstart", (e) => e.preventDefault());
document.addEventListener("dragstart", (e) => e.preventDefault());

// 1. Scroll Progress Bar
const progressBar = document.createElement("div");
progressBar.className = "flow-progress-bar";
document.body.appendChild(progressBar);

const siteHeader = document.querySelector(".site-header");
let targetScrollPct = 0;
let currentScrollPct = 0;

function updateScrollTargets() {
  const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
  targetScrollPct = (window.scrollY / maxScroll) * 100;
  if (siteHeader) {
    siteHeader.classList.toggle("scrolled", window.scrollY > 24);
  }
}
window.addEventListener("scroll", updateScrollTargets, { passive: true });
updateScrollTargets();

// 2. Hero Immediate Spring Entrance + Scroll-Reveal Choreography
const heroCopy = document.querySelector(".hero-copy");
const heroVisual = document.querySelector(".hero-visual");
if (heroCopy) {
  heroCopy.classList.add("flow-reveal");
  setTimeout(() => heroCopy.classList.add("is-visible"), 80);
}
if (heroVisual) {
  heroVisual.classList.add("flow-reveal");
  heroVisual.style.transitionDelay = "140ms";
  setTimeout(() => heroVisual.classList.add("is-visible"), 160);
}

const revealTargets = document.querySelectorAll(
  ".section-head, .feature-card, .showcase-card, .metric-item, .xegi-web-item, .xegi-web-desc, .download-box, .xialink-grid > div, .xage-grid > div"
);

revealTargets.forEach((el, idx) => {
  el.classList.add("flow-reveal");
  el.style.transitionDelay = `${(idx % 4) * 65}ms`;
});

const io = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        io.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.06, rootMargin: "0px 0px -20px 0px" }
);
revealTargets.forEach((el) => io.observe(el));

// 3. FlowOS Liquid-Glass 3D Tilt & Specular Cursor Light (120 FPS Lerp Loop)
const cardSelectors = ".launcher-mockup, .feature-card, .showcase-card, .metric-item, .xegi-web-item, .download-box";
const flowCards = Array.from(document.querySelectorAll(cardSelectors)).map((el) => {
  el.classList.add("flow-card");
  return {
    el,
    rx: 0,
    ry: 0,
    trx: 0,
    try: 0,
    hovered: false,
  };
});

flowCards.forEach((item) => {
  item.el.addEventListener("pointermove", (e) => {
    const rect = item.el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / Math.max(1, rect.width);
    const py = (e.clientY - rect.top) / Math.max(1, rect.height);
    item.el.style.setProperty("--mx", `${(px * 100).toFixed(1)}%`);
    item.el.style.setProperty("--my", `${(py * 100).toFixed(1)}%`);
    item.trx = (0.5 - py) * 6.0;
    item.try = (px - 0.5) * 7.0;
    item.hovered = true;
  });

  item.el.addEventListener("pointerleave", () => {
    item.trx = 0;
    item.try = 0;
    item.hovered = false;
  });
});

// Subtle Ambient Orb Cursor Parallax
let orbTx = 0, orbTy = 0, orbCx = 0, orbCy = 0;
window.addEventListener("pointermove", (e) => {
  orbTx = (e.clientX / Math.max(1, window.innerWidth) - 0.5) * 36;
  orbTy = (e.clientY / Math.max(1, window.innerHeight) - 0.5) * 36;
}, { passive: true });
const orb1 = document.querySelector(".orb-1");
const orb2 = document.querySelector(".orb-2");

function flowLoop() {
  currentScrollPct += (targetScrollPct - currentScrollPct) * 0.18;
  progressBar.style.width = `${currentScrollPct.toFixed(2)}%`;

  orbCx += (orbTx - orbCx) * 0.08;
  orbCy += (orbTy - orbCy) * 0.08;
  if (orb1) orb1.style.transform = `translate3d(${orbCx.toFixed(1)}px, ${orbCy.toFixed(1)}px, 0)`;
  if (orb2) orb2.style.transform = `translate3d(${(-orbCx).toFixed(1)}px, ${(-orbCy).toFixed(1)}px, 0)`;

  for (let i = 0; i < flowCards.length; i++) {
    const c = flowCards[i];
    if (c.hovered || Math.abs(c.rx) > 0.02 || Math.abs(c.ry) > 0.02) {
      c.rx += (c.trx - c.rx) * 0.14;
      c.ry += (c.try - c.ry) * 0.14;
      c.el.style.transform = `perspective(900px) rotateX(${c.rx.toFixed(2)}deg) rotateY(${c.ry.toFixed(2)}deg) translate3d(0, ${c.hovered ? -4 : 0}px, 0)`;
    }
  }
  requestAnimationFrame(flowLoop);
}
requestAnimationFrame(flowLoop);

// 4. Interactive Showcase Gallery with Smooth Fade
document.querySelectorAll(".thumb-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const mainImg = document.getElementById("showcaseMainImg");
    if (mainImg && btn.dataset.src) {
      mainImg.style.opacity = "0";
      mainImg.style.transform = "scale(0.98)";
      setTimeout(() => {
        mainImg.src = btn.dataset.src;
        mainImg.style.opacity = "1";
        mainImg.style.transform = "scale(1)";
      }, 150);
    }
    document.querySelectorAll(".thumb-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
  });
});
