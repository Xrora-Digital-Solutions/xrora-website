/**
 * Effetti delle pagine Aree e Chi siamo: schede degli esempi, bordo luminoso
 * che segue il mouse e leggera inclinazione delle scene. Con la riduzione del
 * movimento restano solo le schede.
 */
const reduce = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const fine = () => window.matchMedia("(pointer: fine)").matches;

function tabs() {
  document.querySelectorAll<HTMLElement>("[data-ex]").forEach((root) => {
    const list = [...root.querySelectorAll<HTMLButtonElement>('[role="tab"]')];
    const select = (i: number, focus = false) => {
      list.forEach((tab, j) => {
        const on = i === j;
        tab.setAttribute("aria-selected", String(on));
        tab.tabIndex = on ? 0 : -1;
        const panel = document.getElementById(
          tab.getAttribute("aria-controls") ?? "",
        );
        if (panel) panel.hidden = !on;
      });
      if (focus) list[i]?.focus();
    };
    list.forEach((tab, i) => {
      tab.addEventListener("click", () => select(i));
      tab.addEventListener("keydown", (e) => {
        const n = list.length;
        if (e.key === "ArrowDown" || e.key === "ArrowRight") {
          e.preventDefault();
          select((i + 1) % n, true);
        } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
          e.preventDefault();
          select((i - 1 + n) % n, true);
        }
      });
    });
  });
}

function glow() {
  if (!fine() || reduce()) return;
  document.querySelectorAll<HTMLElement>("[data-glow]").forEach((el) => {
    el.addEventListener("pointermove", (e) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty("--gx", `${e.clientX - r.left}px`);
      el.style.setProperty("--gy", `${e.clientY - r.top}px`);
    });
  });
}

function tilt() {
  if (!fine() || reduce()) return;
  document.querySelectorAll<HTMLElement>("[data-tilt]").forEach((el) => {
    const host = el.parentElement ?? el;
    host.addEventListener("pointermove", (e) => {
      const r = host.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      el.style.setProperty("--rx", `${(-y * 8).toFixed(2)}deg`);
      el.style.setProperty("--ry", `${(x * 10).toFixed(2)}deg`);
    });
    host.addEventListener("pointerleave", () => {
      el.style.removeProperty("--rx");
      el.style.removeProperty("--ry");
    });
  });
}

export function initAreaFx() {
  tabs();
  glow();
  tilt();
}
