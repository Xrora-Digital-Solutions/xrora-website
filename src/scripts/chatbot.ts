/**
 * Assistente del sito: cerca parole chiave nel messaggio e risponde con i
 * contenuti del sito. Nessun dato lascia il browser. La conversazione segue
 * chi passa da una pagina all'altra del sito (sessionStorage), ma riparte da
 * zero se si ricarica la pagina o si preme "Nuova conversazione".
 */
interface Link {
  label: string;
  href: string;
}
interface Intent {
  id: string;
  keywords: string[];
  answer: string;
  links?: Link[];
}
interface Data {
  base: string;
  hello: string;
  fallback: string;
  intents: Intent[];
  humanLinks: Link[];
  whatsapp: string | null;
  email: string | null;
}
interface Msg {
  from: "bot" | "me";
  text: string;
  links?: Link[];
}

const KEY = "xrora-bot";

const norm = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9 ]/g, " ")
    .replace(/\s+/g, " ")
    .trim();

function match(text: string, intents: Intent[]): Intent | null {
  const t = ` ${norm(text)} `;
  let best: Intent | null = null;
  let score = 0;
  for (const intent of intents) {
    let s = 0;
    for (const k of intent.keywords) {
      if (t.includes(k.includes(" ") ? k : ` ${k}`)) s += k.length;
    }
    if (s > score) {
      score = s;
      best = intent;
    }
  }
  return best;
}

function load(): Msg[] {
  try {
    return JSON.parse(sessionStorage.getItem(KEY) ?? "[]") as Msg[];
  } catch {
    return [];
  }
}
function clear() {
  try {
    sessionStorage.removeItem(KEY);
  } catch {
    /* niente da cancellare */
  }
}
/** true se la pagina è stata ricaricata (F5, ricarica forzata). */
function reloaded() {
  const nav = performance.getEntriesByType("navigation")[0] as
    PerformanceNavigationTiming | undefined;
  return nav?.type === "reload";
}
function save(msgs: Msg[]) {
  try {
    sessionStorage.setItem(KEY, JSON.stringify(msgs.slice(-40)));
  } catch {
    /* non disponibile: la chat resta in memoria */
  }
}

export function initBot() {
  const root = document.querySelector<HTMLElement>("[data-bot]");
  const raw = root?.querySelector("[data-bot-data]")?.textContent;
  if (!root || !raw) return;
  const data = JSON.parse(raw) as Data;
  const panel = root.querySelector<HTMLElement>(".oz-bot-panel")!;
  const toggle = root.querySelector<HTMLButtonElement>("[data-bot-toggle]")!;
  const log = root.querySelector<HTMLElement>("[data-bot-log]")!;
  const form = root.querySelector<HTMLFormElement>("[data-bot-form]")!;
  const input = form.querySelector<HTMLInputElement>("input")!;
  const chips = root.querySelector<HTMLElement>("[data-bot-chips]")!;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (reloaded()) clear();
  let msgs = load();
  // Elimina i vecchi link precompilati che contenevano la domanda.
  if (msgs.some((m) => m.links?.some((l) => /[?&](text|body)=/.test(l.href)))) {
    clear();
    msgs = [];
  }
  let timer: number | undefined;

  const href = (h: string) =>
    h.startsWith("/") ? `${data.base.replace(/\/$/, "")}${h}` : h;

  const render = (m: Msg) => {
    const row = document.createElement("div");
    row.className = `oz-bot-msg oz-bot-${m.from}`;
    const bubble = document.createElement("p");
    bubble.textContent = m.text;
    row.append(bubble);
    if (m.links?.length) {
      const wrap = document.createElement("div");
      wrap.className = "oz-bot-links";
      for (const l of m.links) {
        const a = document.createElement("a");
        a.href = href(l.href);
        a.textContent = l.label;
        if (!l.href.startsWith("/")) {
          a.target = "_blank";
          a.rel = "noopener noreferrer";
        }
        wrap.append(a);
      }
      row.append(wrap);
    }
    log.append(row);
    log.scrollTop = log.scrollHeight;
  };

  const push = (m: Msg) => {
    if (msgs.length >= 40) {
      msgs.shift();
      log.firstElementChild?.remove();
    }
    msgs.push(m);
    save(msgs);
    render(m);
  };

  const typing = () => {
    const t = document.createElement("div");
    t.className = "oz-bot-msg oz-bot-bot oz-bot-typing";
    t.setAttribute("aria-hidden", "true");
    t.innerHTML = "<p><i></i><i></i><i></i></p>";
    log.append(t);
    log.scrollTop = log.scrollHeight;
    return t;
  };

  const reply = (question: string): Msg => {
    const hit = match(question, data.intents);
    if (hit) return { from: "bot", text: hit.answer, links: hit.links };
    const links: Link[] = [];
    if (data.whatsapp) {
      links.push({
        label: "Chiedilo su WhatsApp",
        href: data.whatsapp,
      });
    }
    if (data.email) {
      links.push({
        label: "Chiedilo per email",
        href: `mailto:${data.email}?subject=${encodeURIComponent("Domanda dal sito")}`,
      });
    }
    return { from: "bot", text: data.fallback, links };
  };

  const ask = (text: string) => {
    const q = text.trim();
    if (!q || timer !== undefined) return;
    chips.hidden = true;
    push({ from: "me", text: q });
    const dots = typing();
    timer = window.setTimeout(
      () => {
        dots.remove();
        push(reply(q));
        timer = undefined;
      },
      reduce ? 0 : 650 + Math.min(q.length * 12, 600),
    );
  };

  const open = (state: boolean) => {
    panel.hidden = !state;
    toggle.setAttribute("aria-expanded", String(state));
    root.classList.toggle("is-open", state);
    if (state) {
      if (!log.childElementCount) {
        if (!msgs.length) push({ from: "bot", text: data.hello });
        else msgs.forEach(render);
        chips.hidden = msgs.some((m) => m.from === "me");
      }
      input.focus();
    } else {
      toggle.focus();
    }
  };

  // Nuova conversazione: cancella tutto e riparte dal saluto.
  const restart = () => {
    window.clearTimeout(timer);
    timer = undefined;
    msgs = [];
    clear();
    log.replaceChildren();
    push({ from: "bot", text: data.hello });
    chips.hidden = false;
    input.value = "";
    input.focus();
  };

  window.addEventListener("pageshow", (event) => {
    if (!event.persisted) return;
    window.clearTimeout(timer);
    timer = undefined;
    msgs = load();
    input.value = "";
    log.replaceChildren();
    if (!panel.hidden) open(true);
  });

  toggle.addEventListener("click", () => open(Boolean(panel.hidden)));
  root.querySelector("[data-bot-reset]")?.addEventListener("click", restart);
  root
    .querySelector("[data-bot-close]")
    ?.addEventListener("click", () => open(false));
  root.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !panel.hidden) open(false);
  });
  chips.querySelectorAll<HTMLButtonElement>("[data-bot-ask]").forEach((b) => {
    b.addEventListener("click", () => ask(b.dataset.botAsk ?? ""));
  });
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    ask(input.value);
    input.value = "";
  });
}
