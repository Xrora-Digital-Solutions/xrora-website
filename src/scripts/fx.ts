/**
 * Effetti leggeri: profondità dell'hero, stelle cadenti, luce che segue il
 * mouse, cometa sull'arco, pulsanti magnetici. Tutto si spegne con
 * "riduci movimento" e i dispositivi touch non fanno i calcoli del mouse.
 */
const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const finePointer = window.matchMedia(
  "(hover: hover) and (pointer: fine)",
).matches;
const isNight = () => document.documentElement.classList.contains("dark");

function heroDepth() {
  const hero = document.querySelector<HTMLElement>(".oz-hero");
  if (!hero || reduce) return;
  let mx = 0;
  let my = 0;
  let tx = 0;
  let ty = 0;
  let frame = 0;
  const loop = () => {
    tx += (mx - tx) * 0.08;
    ty += (my - ty) * 0.08;
    hero.style.setProperty("--mx", tx.toFixed(3));
    hero.style.setProperty("--my", ty.toFixed(3));
    const sy = Math.min(1, Math.max(0, window.scrollY / hero.offsetHeight));
    hero.style.setProperty("--sy", sy.toFixed(3));
    frame =
      Math.abs(mx - tx) > 0.001 || Math.abs(my - ty) > 0.001
        ? requestAnimationFrame(loop)
        : 0;
  };
  const kick = () => {
    if (!frame) frame = requestAnimationFrame(loop);
  };
  if (finePointer) {
    hero.addEventListener("pointermove", (e) => {
      const r = hero.getBoundingClientRect();
      mx = ((e.clientX - r.left) / r.width) * 2 - 1;
      my = ((e.clientY - r.top) / r.height) * 2 - 1;
      kick();
    });
    hero.addEventListener("pointerleave", () => {
      mx = 0;
      my = 0;
      kick();
    });
  }
  window.addEventListener("scroll", kick, { passive: true });
  kick();
}

function shootingStars() {
  const sky = document.querySelector<HTMLElement>(".oz-hero .oz-sky");
  if (!sky || reduce) return;
  let visible = true;
  new IntersectionObserver(([e]) => (visible = e.isIntersecting)).observe(sky);
  const spawn = () => {
    if (visible && isNight() && !document.hidden) {
      const s = document.createElement("span");
      s.className = "oz-shoot";
      s.style.left = `${10 + Math.random() * 70}%`;
      s.style.top = `${4 + Math.random() * 26}%`;
      s.style.setProperty("--len", `${120 + Math.random() * 140}px`);
      s.addEventListener("animationend", () => s.remove());
      sky.appendChild(s);
    }
    window.setTimeout(spawn, 3500 + Math.random() * 5500);
  };
  window.setTimeout(spawn, 1800);
}

function spotlight() {
  if (!finePointer) return;
  const sel = ".oz-deal-card, .oz-form-panel, .oz-dd-panel, .oz-mv-panel";
  document.addEventListener(
    "pointermove",
    (e) => {
      const el = (e.target as Element | null)?.closest<HTMLElement>(sel);
      if (!el) return;
      const r = el.getBoundingClientRect();
      el.style.setProperty("--spot-x", `${e.clientX - r.left}px`);
      el.style.setProperty("--spot-y", `${e.clientY - r.top}px`);
    },
    { passive: true },
  );
}

function comet() {
  const sky = document.querySelector<HTMLElement>(".oz-arc-sky");
  if (!sky || reduce) return;
  const dot = document.createElement("span");
  dot.className = "oz-comet";
  dot.setAttribute("aria-hidden", "true");
  sky.appendChild(dot);
  let visible = false;
  let start = 0;
  const dur = 7000;
  new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    if (visible) requestAnimationFrame(step);
  }).observe(sky);
  const step = (now: number) => {
    if (!visible) return;
    if (!start) start = now;
    const t = ((now - start) % dur) / dur;
    // Stessa curva dell'arco: M0 260 Q500 -40 1000 260 (viewBox 1000×300).
    const y = (1 - t) ** 2 * 260 + 2 * t * (1 - t) * -40 + t ** 2 * 260;
    const dy = 2 * (1 - t) * (-40 - 260) + 2 * t * (260 + 40);
    const w = sky.clientWidth;
    const h = sky.clientHeight;
    const angle = Math.atan2((dy / 300) * h, (1000 / 1000) * w);
    dot.style.transform = `translate(${t * w}px, ${(y / 300) * h}px) rotate(${angle}rad)`;
    dot.style.opacity = String(Math.sin(t * Math.PI));
    requestAnimationFrame(step);
  };
}

function magnetic() {
  if (!finePointer || reduce) return;
  document
    .querySelectorAll<HTMLElement>(
      ".oz-hero .oz-btn, .oz-hz-btn, .oz-header-cta, [data-magnetic]",
    )
    .forEach((btn) => {
      btn.addEventListener("pointermove", (e) => {
        const r = btn.getBoundingClientRect();
        const x = (e.clientX - (r.left + r.width / 2)) * 0.25;
        const y = (e.clientY - (r.top + r.height / 2)) * 0.35;
        btn.style.transform = `translate(${x}px, ${y}px)`;
      });
      btn.addEventListener("pointerleave", () => {
        btn.style.transform = "";
      });
    });
}

export function initFx() {
  heroDepth();
  shootingStars();
  spotlight();
  comet();
  magnetic();
}
