/**
 * Parola che cambia con un breve effetto di lettere mescolate.
 * Con la riduzione del movimento resta ferma sulla prima parola.
 */
const CHARS = "abcdefghilmnopqrstuvz";

export function initScramble() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  document.querySelectorAll<HTMLElement>("[data-scramble]").forEach((el) => {
    const words = (el.dataset.scramble ?? "").split("|").filter(Boolean);
    if (words.length < 2) return;
    let index = 0;
    const swap = () => {
      index = (index + 1) % words.length;
      const target = words[index]!;
      let frame = 0;
      const total = 18;
      const tick = () => {
        frame++;
        const done = Math.floor((frame / total) * target.length);
        el.textContent = target
          .split("")
          .map((c, i) =>
            i < done || c === " "
              ? c
              : CHARS[Math.floor(Math.random() * CHARS.length)],
          )
          .join("");
        if (frame < total) requestAnimationFrame(tick);
        else el.textContent = target;
      };
      requestAnimationFrame(tick);
    };
    window.setInterval(swap, 2800);
  });
}
