import { useEffect, useRef } from "react";

const vertexShader = `
attribute vec2 position;
varying vec2 vUv;
void main() {
  vUv = position * 0.5 + 0.5;
  gl_Position = vec4(position, 0.0, 1.0);
}`;

const fragmentShader = `
precision mediump float;
varying vec2 vUv;
uniform vec2 u_resolution;
uniform float u_time;
uniform vec2 u_pointer;
uniform vec3 u_bg;
uniform vec3 u_green;
uniform vec3 u_teal;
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
void main() {
  vec2 uv = vUv;
  float ratio = u_resolution.x / max(u_resolution.y, 1.0);
  vec2 p = uv - 0.5;
  p.x *= ratio;
  float t = u_time * 0.1;
  vec2 drift = (u_pointer - 0.5) * 0.12;
  float n1 = snoise(p * 0.4 + vec2(t * 0.2, -t * 0.3) + drift);
  float n2 = snoise(p * 0.55 + vec2(-t * 0.15, t * 0.25) + n1 * 0.25 + drift * 0.55);
  float n3 = snoise(p * 0.75 + vec2(t * 0.1, -t * 0.2) + n2 * 0.2);
  float dist = length(p) * 1.5;
  float vignette = 1.0 - smoothstep(0.3, 1.2, dist);
  float greenField = smoothstep(-0.2, 0.5, n1) * 0.85;
  float tealField = smoothstep(-0.1, 0.6, n2) * 0.5;
  vec3 color = mix(u_bg, u_green, greenField);
  color = mix(color, u_teal, tealField * 0.4);
  color *= 0.74 + vignette * 0.26;
  float grain = fract(sin(dot(gl_FragCoord.xy + u_time, vec2(12.9898, 78.233))) * 43758.5453);
  color += (grain - 0.5) * 0.018;
  color += max(n3, 0.0) * 0.018;
  gl_FragColor = vec4(color, 1.0);
}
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
    const host = canvas?.parentElement;
    if (!canvas || !host) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motionQuery.matches) return;

    const gl = canvas.getContext("webgl", {
      alpha: true,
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
    if (!program) return;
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
    const resolution = gl.getUniformLocation(program, "u_resolution");
    const time = gl.getUniformLocation(program, "u_time");
    const pointerLocation = gl.getUniformLocation(program, "u_pointer");
    const bg = gl.getUniformLocation(program, "u_bg");
    const green = gl.getUniformLocation(program, "u_green");
    const teal = gl.getUniformLocation(program, "u_teal");
    const pointer = { x: 0.76, y: 0.52 };
    gl.uniform3f(bg, 0.018, 0.055, 0.036);
    gl.uniform3f(green, 0.055, 0.48, 0.19);
    gl.uniform3f(teal, 0.025, 0.24, 0.12);

    let frame = 0;
    let visible = true;
    let lost = false;
    let disposed = false;
    const start = performance.now();
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const width = Math.min(Math.floor(host.clientWidth * dpr), 1800);
      const height = Math.min(Math.floor(host.clientHeight * dpr), 900);
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
        gl.viewport(0, 0, width, height);
      }
    };
    const draw = (now: number) => {
      if (disposed || lost || !visible || document.hidden) return;
      resize();
      gl.uniform2f(resolution, canvas.width, canvas.height);
      gl.uniform1f(time, (now - start) / 1000);
      gl.uniform2f(pointerLocation, pointer.x, pointer.y);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      if (!canvas.dataset.ready && !gl.getError())
        canvas.dataset.ready = "true";
      frame = requestAnimationFrame(draw);
    };
    const startLoop = () => {
      if (!frame && visible && !document.hidden && !lost)
        frame = requestAnimationFrame(draw);
    };
    const stopLoop = () => {
      cancelAnimationFrame(frame);
      frame = 0;
    };
    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = Boolean(entry?.isIntersecting);
        visible ? startLoop() : stopLoop();
      },
      { threshold: 0.01 },
    );
    const onVisibility = () => (document.hidden ? stopLoop() : startLoop());
    const onMotion = () => {
      if (motionQuery.matches) {
        stopLoop();
        delete canvas.dataset.ready;
      } else startLoop();
    };
    const updatePointer = (event: PointerEvent) => {
      const rect = host.getBoundingClientRect();
      if (
        event.clientX < rect.left ||
        event.clientX > rect.right ||
        event.clientY < rect.top ||
        event.clientY > rect.bottom
      )
        return;
      pointer.x = Math.min(
        1,
        Math.max(0, (event.clientX - rect.left) / rect.width),
      );
      pointer.y =
        1 - Math.min(1, Math.max(0, (event.clientY - rect.top) / rect.height));
    };
    const onLost = (event: Event) => {
      event.preventDefault();
      lost = true;
      stopLoop();
      delete canvas.dataset.ready;
      canvas.dataset.contextLost = "true";
    };
    // Do not reuse invalid GPU handles after restoration; the CSS aurora remains visible.
    const onRestored = () => {
      lost = true;
      canvas.dataset.contextLost = "true";
    };
    observer.observe(host);
    document.addEventListener("pointermove", updatePointer, { passive: true });
    document.addEventListener("pointerdown", updatePointer, { passive: true });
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
      document.removeEventListener("pointermove", updatePointer);
      document.removeEventListener("pointerdown", updatePointer);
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
