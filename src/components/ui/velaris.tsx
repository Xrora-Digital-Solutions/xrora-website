import { useEffect, useRef } from "react";

const vertexShader = `
attribute vec2 position;
varying vec2 vUv;
void main() {
  vUv = position * 0.5 + 0.5;
  gl_Position = vec4(position, 0.0, 1.0);
}`;

// The field is built from long, deformed curtains. Noise only bends and
// breaks their edges; it never becomes the light shape by itself.
const fragmentShader = `
precision mediump float;
varying vec2 vUv;
uniform vec2 u_resolution;
uniform float u_time;
uniform vec3 u_bg;
uniform vec3 u_green;
uniform vec3 u_teal;
uniform vec3 u_cyan;
uniform vec3 u_violet;

vec3 permute(vec3 x) { return mod(((x * 34.0) + 1.0) * x, 289.0); }
float snoise(vec2 v) {
  const vec4 C = vec4(0.211324865405187, 0.366025403784439, -0.577350269189626, 0.024390243902439);
  vec2 i = floor(v + dot(v, C.yy));
  vec2 x0 = v - i + dot(i, C.xx);
  vec2 i1 = x0.x > x0.y ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
  vec4 x12 = x0.xyxy + C.xxzz;
  x12.xy -= i1;
  i = mod(i, 289.0);
  vec3 p = permute(permute(i.y + vec3(0.0, i1.y, 1.0)) + i.x + vec3(0.0, i1.x, 1.0));
  vec3 m = max(0.5 - vec3(dot(x0,x0), dot(x12.xy,x12.xy), dot(x12.zw,x12.zw)), 0.0);
  m *= m; m *= m;
  vec3 x = 2.0 * fract(p * C.www) - 1.0;
  vec3 h = abs(x) - 0.5;
  vec3 ox = floor(x + 0.5);
  vec3 a0 = x - ox;
  m *= 1.79284291400159 - 0.85373472095314 * (a0*a0 + h*h);
  vec3 g;
  g.x = a0.x * x0.x + h.x * x0.y;
  g.yz = a0.yz * x12.xz + h.yz * x12.yw;
  return 130.0 * dot(m, g);
}
float curtain(float x, float y, float anchor, float phase, float width) {
  float drift = u_time * 0.035;
  float warp = snoise(vec2(anchor * 2.3 + phase, y * 1.2 - drift)) * 0.075
             + snoise(vec2(anchor * 5.1 - phase, y * 2.3 + drift * 0.7)) * 0.022;
  float waviness = sin(y * 5.2 + phase + drift) * 0.10
                 + sin(y * 11.0 - phase * 1.8 - drift * 0.7) * 0.035;
  float center = anchor + waviness + warp;
  float d = abs(x - center);
  float core = exp(-pow(d / width, 2.0));
  float veil = exp(-pow(d / (width * 2.8), 2.0));
  float vertical = smoothstep(0.02, 0.18, y) * (1.0 - smoothstep(0.55, 0.92, y));
  float folds = 0.78 + 0.22 * sin(y * 12.0 + anchor * 4.0 + phase + drift);
  return (core * 0.72 + veil * 0.28) * vertical * folds;
}
void main() {
  vec2 uv = vUv;
  float aspect = u_resolution.x / max(u_resolution.y, 1.0);
  vec2 p = uv - 0.5;
  p.x *= aspect;
  float x = p.x / max(aspect * 0.5, 0.001);
  float y = uv.y;
  float time = u_time * 0.035;

  vec3 color = u_bg;
  // Broad translucent veils sit behind narrow, brighter folded rays.
  float veilA = curtain(x, y, -0.46, 0.4, 0.24) * 0.62
              + curtain(x, y, 0.18, 2.2, 0.22) * 0.56
              + curtain(x, y, 0.76, 4.1, 0.20) * 0.48;
  float veilB = curtain(x, y, -0.08, 1.7, 0.18) * 0.46
              + curtain(x, y, 0.54, 3.0, 0.17) * 0.40;
  float raysA = curtain(x, y, -0.68, 0.8, 0.042) * 0.56
              + curtain(x, y, -0.30, 2.8, 0.035) * 0.48
              + curtain(x, y, 0.08, 4.6, 0.044) * 0.46
              + curtain(x, y, 0.42, 1.2, 0.034) * 0.50
              + curtain(x, y, 0.84, 3.7, 0.040) * 0.42;
  float raysB = curtain(x, y, -0.52, 3.4, 0.026) * 0.32
              + curtain(x, y, 0.26, 5.2, 0.025) * 0.30
              + curtain(x, y, 0.67, 2.1, 0.022) * 0.27;
  color += u_teal * veilA * 0.90;
  color += u_green * veilB * 0.78;
  color += u_green * raysA * (0.82 + 0.08 * sin(time + x * 4.0));
  color += u_cyan * raysB * 0.55;
  // Violet and blue only tint the high, faint edge of the curtains.
  float highEdge = smoothstep(0.55, 0.98, y) * (veilA + raysB) * 0.12;
  color += mix(u_violet, u_cyan, 0.62) * highEdge;

  float edge = smoothstep(0.0, 0.16, uv.x) * (1.0 - smoothstep(0.84, 1.0, uv.x));
  float topFade = smoothstep(0.0, 0.13, y);
  color = mix(u_bg, color, edge * (0.94 + topFade * 0.06));
  float grain = fract(sin(dot(gl_FragCoord.xy + u_time, vec2(12.9898, 78.233))) * 43758.5453);
  color += (grain - 0.5) * 0.006;
  gl_FragColor = vec4(color, 1.0);
}`;

function compileShader(
  gl: WebGLRenderingContext,
  type: number,
  source: string,
) {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    console.error(
      "Velaris shader compile failed:",
      gl.getShaderInfoLog(shader),
    );
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

export default function Velaris() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    // Astro wraps hydrated React islands in <astro-island>; that wrapper has
    // no layout size. Measure the actual hero layer or WebGL renders at 1×1.
    const host = canvas?.closest<HTMLElement>(".hero-art");
    if (!canvas || !host) return;

    const gl = canvas.getContext("webgl", {
      alpha: false,
      antialias: false,
      powerPreference: "low-power",
    });
    if (!gl) return;

    const vertex = compileShader(gl, gl.VERTEX_SHADER, vertexShader);
    const fragment = compileShader(gl, gl.FRAGMENT_SHADER, fragmentShader);
    if (!vertex || !fragment) {
      if (vertex) gl.deleteShader(vertex);
      if (fragment) gl.deleteShader(fragment);
      return;
    }
    const program = gl.createProgram();
    if (!program) {
      gl.deleteShader(vertex);
      gl.deleteShader(fragment);
      return;
    }
    gl.attachShader(program, vertex);
    gl.attachShader(program, fragment);
    gl.linkProgram(program);
    gl.deleteShader(vertex);
    gl.deleteShader(fragment);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      console.error(
        "Velaris program link failed:",
        gl.getProgramInfoLog(program),
      );
      gl.deleteProgram(program);
      return;
    }

    const buffer = gl.createBuffer();
    if (!buffer) {
      gl.deleteProgram(program);
      return;
    }
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
      gl.STATIC_DRAW,
    );
    gl.useProgram(program);
    const position = gl.getAttribLocation(program, "position");
    gl.enableVertexAttribArray(position);
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);

    const uniforms = {
      resolution: gl.getUniformLocation(program, "u_resolution"),
      time: gl.getUniformLocation(program, "u_time"),
    };
    gl.uniform3f(gl.getUniformLocation(program, "u_bg"), 0.012, 0.03, 0.042);
    gl.uniform3f(gl.getUniformLocation(program, "u_green"), 0.13, 0.58, 0.34);
    gl.uniform3f(gl.getUniformLocation(program, "u_teal"), 0.07, 0.43, 0.42);
    gl.uniform3f(gl.getUniformLocation(program, "u_cyan"), 0.11, 0.47, 0.6);
    gl.uniform3f(gl.getUniformLocation(program, "u_violet"), 0.12, 0.1, 0.26);

    let frame = 0;
    let inView = false;
    let contextLost = false;
    let disposed = false;
    const start = performance.now();
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const width = Math.min(
        Math.max(1, Math.floor(host.clientWidth * dpr)),
        1800,
      );
      const height = Math.min(
        Math.max(1, Math.floor(host.clientHeight * dpr)),
        1000,
      );
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
        gl.viewport(0, 0, width, height);
      }
    };
    const draw = (now: number) => {
      frame = 0;
      if (
        disposed ||
        contextLost ||
        !inView ||
        document.hidden ||
        motionQuery.matches
      )
        return;
      resize();
      gl.uniform2f(uniforms.resolution, canvas.width, canvas.height);
      gl.uniform1f(uniforms.time, (now - start) / 1000);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      if (!gl.getError()) canvas.dataset.ready = "true";
      frame = requestAnimationFrame(draw);
    };
    const startLoop = () => {
      if (
        !frame &&
        inView &&
        !document.hidden &&
        !motionQuery.matches &&
        !contextLost
      )
        frame = requestAnimationFrame(draw);
    };
    const stopLoop = () => {
      if (frame) cancelAnimationFrame(frame);
      frame = 0;
    };
    const observer = new IntersectionObserver(
      ([entry]) => {
        inView = Boolean(entry?.isIntersecting);
        if (inView) startLoop();
        else stopLoop();
      },
      { threshold: 0.01 },
    );
    const resizeObserver = new ResizeObserver(resize);
    const onVisibility = () => (document.hidden ? stopLoop() : startLoop());
    const onMotion = () => {
      if (motionQuery.matches) {
        stopLoop();
        delete canvas.dataset.ready;
      } else startLoop();
    };
    const onLost = (event: Event) => {
      event.preventDefault();
      contextLost = true;
      stopLoop();
      delete canvas.dataset.ready;
      canvas.dataset.contextLost = "true";
    };
    const onRestored = () => {
      // Rebuilding GPU resources is deferred to a fresh React mount; CSS remains visible.
      canvas.dataset.contextLost = "true";
    };

    observer.observe(host);
    resizeObserver.observe(host);
    window.addEventListener("resize", resize, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);
    motionQuery.addEventListener("change", onMotion);
    canvas.addEventListener("webglcontextlost", onLost);
    canvas.addEventListener("webglcontextrestored", onRestored);
    resize();
    startLoop();

    return () => {
      disposed = true;
      stopLoop();
      observer.disconnect();
      resizeObserver.disconnect();
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", onVisibility);
      motionQuery.removeEventListener("change", onMotion);
      canvas.removeEventListener("webglcontextlost", onLost);
      canvas.removeEventListener("webglcontextrestored", onRestored);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
    };
  }, []);

  return (
    <canvas ref={canvasRef} aria-hidden="true" className="velaris-canvas" />
  );
}
