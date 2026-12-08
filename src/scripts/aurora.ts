/**
 * Aurora boreale disegnata con WebGL dietro le montagne dell'hero.
 * Se WebGL non è disponibile resta l'aurora in CSS (.oz-aurora).
 */

const FRAGMENT = `
precision mediump float;
uniform vec2 uRes;
uniform float uTime;
uniform float uIntro;

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
             mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
}
float fbm(vec2 p) {
  float v = 0.0, a = 0.5;
  for (int i = 0; i < 4; i++) { v += a * noise(p); p = p * 2.03 + vec2(1.7, 9.2); a *= 0.5; }
  return v;
}

void main() {
  vec2 uv = gl_FragCoord.xy / uRes;
  float x0 = uv.x * uRes.x / uRes.y;
  float t = uTime;
  vec3 col = vec3(0.0);
  for (int i = 0; i < 3; i++) {
    float fi = float(i);
    float x = x0 * (0.8 + fi * 0.2) + fi * 3.1;
    float base = 0.32 + fi * 0.09
      + 0.26 * (fbm(vec2(x * 0.5 + t * 0.03, fi * 1.3)) - 0.5)
      + 0.03 * sin(x * 1.5 + t * 0.25 + fi);
    float d = uv.y - base;
    float shape = d > 0.0 ? exp(-d * (2.4 + fi * 0.8)) : exp(d * 30.0);
    float rays = pow(noise(vec2(x * 24.0 + fbm(vec2(x * 2.5, t * 0.07)) * 6.0, t * 0.2 + fi * 5.0)), 1.5) * 1.05 + 0.2;
    float strength = smoothstep(0.3, 0.75, fbm(vec2(x * 0.75 - t * 0.04, fi * 4.0)));
    vec3 c = mix(vec3(0.15, 1.0, 0.6), vec3(0.2, 0.8, 1.0), smoothstep(0.0, 0.14, d));
    c = mix(c, vec3(0.62, 0.38, 1.0), smoothstep(0.12, 0.36, d));
    c = mix(c, vec3(1.0, 0.35, 0.7), smoothstep(0.3, 0.55, d) * 0.45);
    col += c * shape * rays * strength * (1.0 - fi * 0.18);
  }
  col = 1.0 - exp(-col * 1.25 * uIntro);
  gl_FragColor = vec4(col, 1.0);
}
`;

export function startAurora(canvas: HTMLCanvasElement, hero: HTMLElement) {
  const gl = canvas.getContext("webgl", {
    antialias: false,
    alpha: false,
    premultipliedAlpha: false,
  });
  if (!gl) return;

  const shader = (type: number, src: string) => {
    const s = gl.createShader(type);
    if (!s) throw new Error("shader");
    gl.shaderSource(s, src);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
      throw new Error(gl.getShaderInfoLog(s) ?? "shader");
    }
    return s;
  };

  let program: WebGLProgram;
  try {
    const p = gl.createProgram();
    if (!p) return;
    gl.attachShader(
      p,
      shader(
        gl.VERTEX_SHADER,
        "attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}",
      ),
    );
    gl.attachShader(p, shader(gl.FRAGMENT_SHADER, FRAGMENT));
    gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) return;
    program = p;
  } catch {
    return;
  }

  gl.useProgram(program);
  const buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(
    gl.ARRAY_BUFFER,
    new Float32Array([-1, -1, 3, -1, -1, 3]),
    gl.STATIC_DRAW,
  );
  const loc = gl.getAttribLocation(program, "a");
  gl.enableVertexAttribArray(loc);
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  const uRes = gl.getUniformLocation(program, "uRes");
  const uTime = gl.getUniformLocation(program, "uTime");
  const uIntro = gl.getUniformLocation(program, "uIntro");

  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let width = 0;
  let height = 0;
  const resize = () => {
    const scale = Math.min(window.devicePixelRatio || 1, 2) * 0.5;
    width = Math.max(2, Math.round(canvas.clientWidth * scale));
    height = Math.max(2, Math.round(canvas.clientHeight * scale));
    canvas.width = width;
    canvas.height = height;
    gl.viewport(0, 0, width, height);
  };
  resize();
  new ResizeObserver(resize).observe(canvas);

  hero.classList.add("oz-has-gl");

  // Con il tema chiaro l'hero diventa giorno: l'aurora si ferma.
  const root = document.documentElement;
  const isNight = () => root.classList.contains("dark");

  const start = performance.now();
  let visible = true;
  let running = false;

  const draw = (now: number) => {
    const t = (now - start) / 1000;
    gl.uniform2f(uRes, width, height);
    gl.uniform1f(uTime, reduce ? 14 : t + 14);
    gl.uniform1f(uIntro, reduce ? 1 : Math.min(1, t / 2.5));
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };

  const loop = () => {
    if (running) return;
    running = true;
    const frame = (now: number) => {
      if (!visible || document.hidden || !isNight()) {
        running = false;
        return;
      }
      draw(now);
      if (reduce) {
        running = false;
        return;
      }
      requestAnimationFrame(frame);
    };
    requestAnimationFrame(frame);
  };

  new IntersectionObserver(([entry]) => {
    visible = entry?.isIntersecting ?? true;
    if (visible) loop();
  }).observe(hero);
  new MutationObserver(() => {
    if (isNight()) loop();
  }).observe(root, { attributes: true, attributeFilter: ["class"] });
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) loop();
  });
  loop();
}
