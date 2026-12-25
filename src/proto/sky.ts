/**
 * Cielo del prototipo: aurora in WebGL che segue mouse e inclinazione del
 * telefono, montagne su più piani e alba che arriva in fondo a ogni pagina.
 * Il colore dell'aurora cambia con l'attributo data-sky del body.
 */
type Palette = [number, number, number][];

const PALETTES: Record<string, Palette> = {
  // Colori del logo: verde acqua e viola notte, resi luminosi per il cielo.
  mint: [
    [0.3, 0.92, 0.72],
    [0.48, 0.38, 0.95],
    [0.25, 0.7, 0.8],
  ],
  cyan: [
    [0.25, 0.75, 0.85],
    [0.3, 0.92, 0.72],
    [0.48, 0.38, 0.95],
  ],
  violet: [
    [0.52, 0.4, 1],
    [0.3, 0.92, 0.72],
    [0.75, 0.45, 0.95],
  ],
};

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const smooth = (a: number, b: number, v: number) => {
  const t = clamp((v - a) / (b - a));
  return t * t * (3 - 2 * t);
};

const FS = `precision mediump float;
#ifndef OCT
#define OCT 5
#endif
uniform vec2 r;uniform float t;uniform float dawn;uniform vec2 m;uniform float k;uniform float day;uniform float calm;
uniform vec3 c1;uniform vec3 c2;uniform vec3 c3;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<OCT;i++){v+=a*n(p);p*=2.03;a*=.5;}return v;}
vec3 curtain(vec2 uv,float off,float sp,vec3 col,float hgt){
 float x=uv.x*1.3+off+t*sp*.6;
 float wave=(fbm(vec2(x*1.1,t*sp))-.5)*.5+(m.x-.5)*.16*(1.-uv.y);
 float d=uv.y-(hgt+wave);
 float edge=exp(-d*d*140.);
 float rays=pow(fbm(vec2(x*14.,t*sp*2.2)),3.)*2.6;
 float tall=smoothstep(-.01,.04,d)*exp(-max(d,0.)*5.5);
 float fold=.55+.45*sin(x*6.+fbm(vec2(x*2.,t*.05))*6.);
 return col*(edge*.55+tall*rays)*fold;
}
void main(){
 vec2 uv=gl_FragCoord.xy/r; vec2 q=vec2(uv.x*r.x/r.y,uv.y);
 // Tema scuro: notte che diventa alba. Tema chiaro: giorno che diventa sera.
 float dw=dawn*(1.-day);
 float ev=dawn*day;
 vec3 sky=mix(mix(vec3(.03,.05,.08),vec3(.03,.02,.07),smoothstep(.2,1.,uv.y)),
              mix(vec3(.98,.62,.42),vec3(.07,.12,.28),smoothstep(.25,.95,uv.y)),dw);
 vec2 cell=floor(q*420.);
 float st=step(.9965,h(cell))*smoothstep(.35,.9,uv.y)*(.6+.4*sin(t*2.+h(cell)*40.));
 sky+=st*(1.-dw)*.9*(1.-calm*.7);
 vec3 a=curtain(q,0.,.05,c1,.52)+curtain(q,3.7,.035,c2,.60)*.7+curtain(q,8.1,.028,c3,.70)*.6;
 a*=k*(1.-dw*.85)*smoothstep(.32,.5,uv.y)*smoothstep(1.05,.78,uv.y);
 // Mentre si legge l'aurora si quieta: resta un cielo scuro e pulito.
 a*=1.-calm*.82;
 vec3 col=sky+a*.7;
 col+=vec3(.12,.3,.3)*exp(-pow((uv.y-.34)*7.,2.))*(.35*(1.-calm*.75)+dw*.6);
 vec3 night=1.-exp(-col*1.35);
 vec3 light=mix(vec3(.97,.96,.93),vec3(.74,.85,.94),smoothstep(.3,1.,uv.y));
 // Il sole: alto all'inizio, scende verso le montagne mentre arriva la sera.
 vec2 sp=vec2(.78*r.x/r.y,.80-ev*.42);
 float sd=length(q-sp);
 // Sole caldo: disco dorato, alone arancio chiaro intorno.
 vec3 disc=mix(vec3(1.,.72,.28),vec3(1.,.86,.5),smoothstep(.04,0.,sd));
 light=mix(light,disc,smoothstep(.045,.038,sd));
 light=mix(light,vec3(1.,.8,.48),exp(-sd*sd*55.)*.45);
 light=mix(light,vec3(.99,.9,.75),exp(-sd*sd*8.)*.25);
 light=mix(light,light*vec3(1.,.82,.7),ev*.6);
 gl_FragColor=vec4(mix(night,light,day*(1.-ev)),1.);
}`;

export function initSky() {
  const root = document.documentElement;
  const body = document.body;
  const canvas = document.getElementById("sky") as HTMLCanvasElement | null;
  const ridges = document.querySelector<HTMLElement>(".pt-ridges");
  if (!canvas || !ridges) return;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const palette = PALETTES[body.dataset.sky ?? "mint"] ?? PALETTES.mint!;
  // Quanto si sta leggendo: 0 in cima, 1 dopo un po' di scorrimento.
  let calm = 0;
  // Fuori dalla home il cielo è fermo e più tenue: richiama la home senza
  // ripeterla, e non lavora mentre si legge.
  const still = body.hasAttribute("data-still");
  const intensity = Number(body.dataset.skyK ?? "1") * (still ? 0.55 : 1);
  const isDay = () => (root.dataset.theme === "light" ? 1 : 0);

  // Telefoni e PC poco potenti: meno dettaglio nell'aurora, niente vetro
  // sfocato. Se poi la pagina scatta comunque, si scala ancora (vedi sotto).
  const nav = navigator as Navigator & { deviceMemory?: number };
  const weak =
    (nav.hardwareConcurrency ?? 8) <= 4 || (nav.deviceMemory ?? 8) <= 4;
  const lite = () => root.classList.add("pt-lite");
  if (weak) lite();
  let scale = weak ? 0.38 : 0.6;
  let resize = () => {};

  const gl = canvas.getContext("webgl", {
    antialias: false,
    alpha: false,
    powerPreference: "low-power",
  });
  let draw: ((t: number, dawn: number, mx: number, my: number) => void) | null =
    null;

  if (gl) {
    const sh = (type: number, src: string) => {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, src);
      gl.compileShader(s);
      return s;
    };
    const prog = gl.createProgram()!;
    gl.attachShader(
      prog,
      sh(
        gl.VERTEX_SHADER,
        "attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}",
      ),
    );
    gl.attachShader(
      prog,
      sh(
        gl.FRAGMENT_SHADER,
        FS.replace("\n", `\n#define OCT ${weak ? 3 : 5}\n`),
      ),
    );
    gl.linkProgram(prog);
    if (gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      gl.useProgram(prog);
      gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
      gl.bufferData(
        gl.ARRAY_BUFFER,
        new Float32Array([-1, -1, 3, -1, -1, 3]),
        gl.STATIC_DRAW,
      );
      const loc = gl.getAttribLocation(prog, "p");
      gl.enableVertexAttribArray(loc);
      gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
      const u = (n: string) => gl.getUniformLocation(prog, n);
      const [uR, uT, uD, uM, uK, uDay, uCalm] = [
        "r",
        "t",
        "dawn",
        "m",
        "k",
        "day",
        "calm",
      ].map(u);
      ["c1", "c2", "c3"].forEach((n, i) => gl.uniform3fv(u(n), palette[i]!));
      gl.uniform1f(uK, intensity);
      resize = () => {
        const s =
          Math.min(devicePixelRatio || 1, 1.5) *
          (innerWidth < 760 ? Math.min(scale, 0.5) : scale);
        canvas.width = Math.round(innerWidth * s);
        canvas.height = Math.round(innerHeight * s);
        gl.viewport(0, 0, canvas.width, canvas.height);
        gl.uniform2f(uR, canvas.width, canvas.height);
      };
      resize();
      addEventListener("resize", resize);
      draw = (t, dawn, mx, my) => {
        gl.uniform1f(uT, t);
        gl.uniform1f(uD, dawn);
        gl.uniform2f(uM, mx, my);
        gl.uniform1f(uDay, isDay());
        gl.uniform1f(uCalm, calm);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
      };
    }
  }
  if (!draw) canvas.classList.add("pt-sky-fallback");

  // Montagne generate con un seme fisso: sempre uguali su ogni pagina.
  // Spostamento del punto medio: creste frastagliate come montagne vere,
  // più nitide sui piani vicini. I colori vengono dal CSS (tema chiaro/scuro).
  const layers = [
    { amp: 0.62, base: 0.5, rough: 0.6, depth: 0.12, seed: 3 },
    { amp: 0.55, base: 0.59, rough: 0.6, depth: 0.25, seed: 7 },
    { amp: 0.46, base: 0.68, rough: 0.58, depth: 0.42, seed: 11 },
    { amp: 0.34, base: 0.77, rough: 0.56, depth: 0.62, seed: 19 },
    { amp: 0.22, base: 0.86, rough: 0.54, depth: 0.9, seed: 23 },
  ];
  const rand = (seed: number) => () =>
    (seed = (seed * 16807) % 2147483647) / 2147483647;
  const ridgeEls = layers.map((L, li) => {
    const r = rand(L.seed * 977);
    const N = 256;
    const h = new Array<number>(N + 1);
    h[0] = L.base - r() * L.amp * 0.5;
    h[N] = L.base - r() * L.amp * 0.5;
    for (let size = N, a = L.amp; size > 1; size /= 2, a *= L.rough) {
      for (let i = size / 2; i < N; i += size) {
        h[i] = (h[i - size / 2]! + h[i + size / 2]!) / 2 + (r() - 0.5) * a;
      }
    }
    let d = "M0 100";
    for (let i = 0; i <= N; i++) {
      const up = L.base - h[i]!;
      const peak = up > 0 ? L.base - up * (1 + up * 2.2) : h[i]!;
      const y = clamp(peak, L.base - L.amp * 0.9, L.base + 0.08) * 100;
      d += ` L${((i / N) * 100).toFixed(2)} ${y.toFixed(2)}`;
    }
    d += " L100 100 Z";
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("viewBox", "0 0 100 100");
    svg.setAttribute("preserveAspectRatio", "none");
    svg.classList.add(`pt-ridge-${li + 1}`);
    svg.innerHTML = `<path d="${d}" stroke-width=".3" vector-effect="non-scaling-stroke"/>`;
    ridges.append(svg);
    return { svg, depth: L.depth };
  });

  const pointer = { x: 0.5, y: 0.5, tx: 0.5, ty: 0.5 };
  addEventListener(
    "pointermove",
    (e) => {
      pointer.tx = e.clientX / innerWidth;
      pointer.ty = e.clientY / innerHeight;
    },
    { passive: true },
  );
  addEventListener(
    "deviceorientation",
    (e) => {
      if (e.gamma == null || e.beta == null) return;
      pointer.tx = clamp(0.5 + e.gamma / 60);
      pointer.ty = clamp(0.5 + (e.beta - 45) / 90);
    },
    { passive: true },
  );

  let p = 0;
  let dawn = 0;
  let lastP = "";
  let lastD = "";
  const onScroll = () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    p = max > 0 ? clamp(scrollY / max) : 0;
    // L'alba arriva negli ultimi tre quarti di schermo, quando compare il piede
    // della pagina: così non illumina i testi che si stanno ancora leggendo.
    // In cima alla pagina l'alba non c'è mai, anche nelle pagine corte.
    const moved = clamp(scrollY / (innerHeight * 0.5));
    dawn = max > 0 ? smooth(innerHeight * 0.75, 0, max - scrollY) * moved : 0;
    // Tema chiaro: il viaggio dal sole all'aurora è solo della home; le altre
    // pagine restano di giorno.
    if (still && isDay()) dawn = 0;
    calm = clamp(scrollY / (innerHeight * 0.7)) * (1 - dawn);
    const ps = p.toFixed(3);
    const ds = dawn.toFixed(3);
    if (ps !== lastP) root.style.setProperty("--p", (lastP = ps));
    if (ds !== lastD) root.style.setProperty("--dawn", (lastD = ds));
    root.classList.toggle("is-scrolled", scrollY > 24);
  };
  addEventListener("scroll", onScroll, { passive: true });
  addEventListener("resize", onScroll);
  addEventListener("xr-theme", onScroll);
  onScroll();

  let visible = true;
  const t0 = performance.now();
  // L'aurora si muove piano: 30 immagini al secondo bastano e dimezzano il lavoro.
  let every = 1000 / 30;
  let lastDraw = -1e9;
  const last = new Map<Element, string>();
  // Controllo automatico: se i primi secondi scattano, si alleggerisce.
  let prev = 0;
  let slow = 0;
  let count = 0;
  let step = 0;
  const frame = (now: number) => {
    if (!visible) return;
    if (prev && step < 2) {
      count++;
      if (now - prev > 26) slow++;
      if (count >= 90) {
        if (slow > 30) {
          step++;
          lite();
          scale = step === 1 ? 0.32 : 0.25;
          every = step === 1 ? 1000 / 24 : 1000 / 12;
          resize();
        } else step = 2;
        count = slow = 0;
      }
    }
    prev = now;
    pointer.x += (pointer.tx - pointer.x) * 0.05;
    pointer.y += (pointer.ty - pointer.y) * 0.05;
    if (reduce || now - lastDraw >= every) {
      lastDraw = now;
      draw?.(reduce ? 20 : (now - t0) / 1000, dawn, pointer.x, pointer.y);
    }
    for (const { svg, depth } of ridgeEls) {
      const mx = (pointer.x - 0.5) * -40 * depth;
      // Si scende nella valle: le creste vicine salgono e si allargano.
      const sy = p * 160 * depth - dawn * 60 * depth;
      const sc = 1 + p * 0.25 * depth;
      const tr = `translate3d(${mx.toFixed(1)}px,${sy.toFixed(1)}px,0) scale(${sc.toFixed(3)})`;
      // Si riscrive solo se cambia, così il browser non ridisegna per niente.
      if (last.get(svg) !== tr) {
        last.set(svg, tr);
        svg.style.transform = tr;
      }
    }
    if (!reduce) requestAnimationFrame(frame);
  };
  if (still) {
    // Cielo fermo: si ridisegna solo quando cambia qualcosa (alba, tema, misure).
    let queued = false;
    let lastDawn = -1;
    const redraw = () => {
      queued = false;
      const key = dawn + calm * 7;
      if (Math.abs(key - lastDawn) < 0.01 && lastDawn >= 0) return;
      lastDawn = key;
      draw?.(20, dawn, 0.5, 0.5);
    };
    const queue = () => {
      if (!queued) {
        queued = true;
        requestAnimationFrame(redraw);
      }
    };
    addEventListener("scroll", queue, { passive: true });
    const force = () => {
      lastDawn = -1;
      queue();
    };
    addEventListener("resize", force);
    addEventListener("xr-theme", force);
    force();
    return;
  }
  addEventListener("xr-theme", () => {
    lastDraw = -1e9;
  });
  document.addEventListener("visibilitychange", () => {
    visible = !document.hidden;
    if (visible) requestAnimationFrame(frame);
  });
  if (reduce) {
    addEventListener("scroll", () => requestAnimationFrame(frame), {
      passive: true,
    });
  }
  requestAnimationFrame(frame);
}

/** Ogni elemento entra una sola volta, anche nelle griglie a colonna singola. */
export function initRise() {
  const items = document.querySelectorAll<HTMLElement>("[data-rise]");
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  if (motion.matches || !("IntersectionObserver" in window)) {
    items.forEach((el) => el.classList.add("is-in"));
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      const rows = new Map<Element, number>();
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const el = entry.target as HTMLElement;
        io.unobserve(el);
        if (!el.classList.contains("rise-pending")) continue;
        const parent = el.parentElement ?? el;
        const index = rows.get(parent) ?? 0;
        rows.set(parent, index + 1);
        el.style.setProperty("--rise-delay", Math.min(index, 3) * 100 + "ms");
        el.classList.remove("rise-pending");
        el.classList.add("rise-enter", "is-in");
        const finish = (event: AnimationEvent) => {
          if (event.target !== el || event.animationName !== "pt-scroll-rise")
            return;
          el.classList.remove("rise-enter");
          el.removeEventListener("animationend", finish);
          el.removeEventListener("animationcancel", finish);
        };
        el.addEventListener("animationend", finish);
        el.addEventListener("animationcancel", finish);
      }
    },
    { rootMargin: "0px 0px -48px 0px" },
  );

  // Evita di nascondere la parte già visibile al caricamento o al ritorno.
  const fold = window.innerHeight - 48;
  const pending = new Set(
    [...items].filter(
      (el) =>
        !el.getClientRects().length || el.getBoundingClientRect().top >= fold,
    ),
  );
  items.forEach((el) => {
    if (!pending.has(el)) {
      el.classList.add("is-in");
      return;
    }
    el.classList.add("rise-pending");
    io.observe(el);
  });
  const showAll = () => {
    io.disconnect();
    items.forEach((el) => {
      el.classList.remove("rise-pending", "rise-enter");
      el.classList.add("is-in");
    });
  };
  motion.addEventListener("change", showAll, { once: true });
  window.addEventListener("beforeprint", showAll, { once: true });
}

/** Pulsanti che si avvicinano un poco al mouse. */
export function initMagnet() {
  if (
    !matchMedia("(pointer: fine)").matches ||
    matchMedia("(prefers-reduced-motion: reduce)").matches
  )
    return;
  document.querySelectorAll<HTMLElement>("[data-magnet]").forEach((b) => {
    b.addEventListener("pointermove", (e) => {
      const r = b.getBoundingClientRect();
      b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.25}px,${(e.clientY - r.top - r.height / 2) * 0.35}px)`;
    });
    b.addEventListener("pointerleave", () => (b.style.transform = ""));
  });
}
