"use client";

import React, { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

const COLORS = ["#2B0508", "#D92332", "#FF6A00"] as const;

const FALLBACK = `
  radial-gradient(at 18% 22%, #D9233244 0px, transparent 52%),
  radial-gradient(at 82% 18%, #FF6A0044 0px, transparent 48%),
  radial-gradient(at 55% 78%, #D9233228 0px, transparent 55%),
  radial-gradient(at 12% 72%, #FF6A0028 0px, transparent 50%),
  linear-gradient(145deg, #2B0508 0%, #8F101A 45%, #FF6A00 100%)
`.replace(/\s+/g, " ");

const VERT = /* glsl */ `
attribute vec2 aPos;
void main() {
  gl_Position = vec4(aPos, 0.0, 1.0);
}
`;

const FRAG = /* glsl */ `
precision highp float;

uniform vec2  uRes;
uniform float uTime;
uniform vec2  uPointer;
uniform float uHover;
uniform vec3  uC[3];

float hash(vec2 p) {
  vec3 q = fract(vec3(p.xyx) * 0.1031);
  q += dot(q, q.yzx + 33.33);
  return fract((q.x + q.y) * q.z);
}

vec2 grad(vec2 p) {
  float a = hash(p) * 6.2831853;
  return vec2(cos(a), sin(a));
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  float a = dot(grad(i), f);
  float b = dot(grad(i + vec2(1.0, 0.0)), f - vec2(1.0, 0.0));
  float c = dot(grad(i + vec2(0.0, 1.0)), f - vec2(0.0, 1.0));
  float d = dot(grad(i + vec2(1.0, 1.0)), f - vec2(1.0, 1.0));
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

float fbm(vec2 p) {
  float amp = 0.5;
  float s = 0.0;
  float norm = 0.0;
  for (int i = 0; i < 5; i++) {
    s += amp * noise(p);
    norm += amp;
    p = mat2(1.6, 1.2, -1.2, 1.6) * p + 7.3;
    amp *= 0.5;
  }
  return s / norm;
}

void addBlob(inout vec3 acc, inout float ws, vec2 q, float t, vec2 ptr, float pull, float fi, vec3 color) {
  float speed = 0.18 + 0.05 * fi + uHover * 0.08;
  vec2 center = vec2(
    sin(t * speed + fi * 2.399),
    cos(t * (speed * 0.85) + fi * 1.713)
  );
  center *= vec2(0.72 * uRes.x / max(uRes.y, 1.0), 0.58);
  center = mix(center, ptr, pull * (0.25 + 0.12 * fi));

  float d = length(q - center);
  float w = 1.0 / pow(d * d + 0.045, 1.55);
  acc += color * w;
  ws += w;
}

vec3 oklabToSrgb(vec3 c) {
  float l = c.x + 0.3963377774 * c.y + 0.2158037573 * c.z;
  float m = c.x - 0.1055613458 * c.y - 0.0638541728 * c.z;
  float s = c.x - 0.0894841775 * c.y - 1.2914855480 * c.z;
  l = l * l * l;
  m = m * m * m;
  s = s * s * s;
  vec3 lin = vec3(
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.7076147010 * s
  );
  lin = clamp(lin, 0.0, 1.0);
  vec3 lo = lin * 12.92;
  vec3 hi = 1.055 * pow(lin, vec3(1.0 / 2.4)) - 0.055;
  return mix(lo, hi, step(vec3(0.0031308), lin));
}

vec3 shade(vec2 p, float t) {
  float n1 = fbm(p * 1.15 + vec2(t * 0.09, -t * 0.07));
  float n2 = fbm(p * 1.15 + vec2(5.2, 1.3) + vec2(-t * 0.08, t * 0.06));
  vec2 q = p + 0.42 * vec2(n1, n2);

  vec2 ptr = (uPointer - 0.5) * vec2(uRes.x / uRes.y, 1.0);
  float pull = uHover * 0.55;
  q += pull * 0.35 * (ptr - q) / (length(ptr - q) + 0.45);

  vec3 acc = vec3(0.0);
  float ws = 0.0;
  addBlob(acc, ws, q, t, ptr, pull, 0.0, uC[0]);
  addBlob(acc, ws, q, t, ptr, pull, 1.0, uC[1]);
  addBlob(acc, ws, q, t, ptr, pull, 2.0, uC[2]);

  vec3 mesh = acc / max(ws, 1e-4);

  float veil = 0.5 + 0.5 * fbm(q * 2.4 + t * 0.04);
  mesh = mix(mesh, uC[0], 0.18 * (1.0 - veil));

  float r = length(p * vec2(0.85, 1.0));
  float vig = 1.0 - smoothstep(0.15, 1.35, r);
  mesh = mix(uC[0], mesh, 0.55 + 0.45 * vig);

  return mesh;
}

void main() {
  vec2 uv = gl_FragCoord.xy / uRes;
  vec2 p = (uv - 0.5) * vec2(uRes.x / uRes.y, 1.0);

  vec3 lab = shade(p, uTime);
  vec3 col = oklabToSrgb(lab);

  float luma = dot(col, vec3(0.2126, 0.7152, 0.0722));
  col += (hash(gl_FragCoord.xy * 1.37 + 3.1) - 0.5) * 0.045 * luma * (1.0 - luma);
  col += (hash(gl_FragCoord.xy) + hash(gl_FragCoord.xy + 17.17) - 1.0) / 255.0;

  gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}
`;

function hexToOklab(hex: string): [number, number, number] {
    const n = parseInt(hex.slice(1), 16);
    const lin = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((c) => {
        const v = c / 255;
        return v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
    });
    const [r, g, b] = lin;
    const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
    const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
    const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
    return [
        0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s,
        1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s,
        0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s,
    ];
}

function mountMeshDrift(
    canvas: HTMLCanvasElement,
    trackEl: HTMLElement,
    onFail: () => void
): () => void {
    const gl = canvas.getContext("webgl", {
        antialias: false,
        alpha: false,
        depth: false,
        stencil: false,
        powerPreference: "low-power",
    });

    if (!gl) {
        onFail();
        return () => { };
    }

    const shaders: WebGLShader[] = [];
    const compile = (type: number, src: string) => {
        const sh = gl.createShader(type)!;
        gl.shaderSource(sh, src);
        gl.compileShader(sh);
        if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
            const info = gl.getShaderInfoLog(sh);
            gl.deleteShader(sh);
            const stage = type === gl.VERTEX_SHADER ? "vertex" : "fragment";
            throw new Error(info || `${stage} shader compile error`);
        }
        shaders.push(sh);
        return sh;
    };

    const prog = gl.createProgram()!;
    try {
        gl.attachShader(prog, compile(gl.VERTEX_SHADER, VERT));
        gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, FRAG));
        gl.bindAttribLocation(prog, 0, "aPos");
        gl.linkProgram(prog);
        if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
            throw new Error(gl.getProgramInfoLog(prog) || "program link error");
        }
    } catch (err) {
        console.error("[MeshDriftShader]", err);
        shaders.forEach((shader) => gl.deleteShader(shader));
        gl.deleteProgram(prog);
        onFail();
        return () => { };
    }
    shaders.forEach((shader) => gl.deleteShader(shader));

    gl.useProgram(prog);
    const buffer = gl.createBuffer();
    if (!buffer) {
        gl.deleteProgram(prog);
        onFail();
        return () => { };
    }
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);

    const u = (name: string) => gl.getUniformLocation(prog, name);

    const labs = new Float32Array(9);
    COLORS.forEach((hex, i) => labs.set(hexToOklab(hex), i * 3));
    gl.uniform3fv(u("uC"), labs);

    const uRes = u("uRes");
    const uTime = u("uTime");
    const uPointer = u("uPointer");
    const uHover = u("uHover");

    const reduced =
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    let time = 4.2;
    let last = 0;
    let slow = 0;
    let raf = 0;
    let visible = true;
    let dead = false;

    const pointer = { x: 0.5, y: 0.5, tx: 0.5, ty: 0.5, hover: 0, thover: 0 };

    const resize = () => {
        const w = canvas.clientWidth || 1;
        const h = canvas.clientHeight || 1;
        const k = Math.min(dpr, Math.sqrt(1.6e6 / (w * h)));
        canvas.width = Math.max(2, Math.round(w * k));
        canvas.height = Math.max(2, Math.round(h * k));
        gl.viewport(0, 0, canvas.width, canvas.height);
        gl.uniform2f(uRes, canvas.width, canvas.height);
    };

    const draw = () => {
        if (dead) return;
        gl.uniform1f(uTime, time);
        gl.uniform2f(uPointer, pointer.x, pointer.y);
        gl.uniform1f(uHover, pointer.hover);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
    };

    const tick = (now: number) => {
        raf = 0;
        const dt = last ? Math.min(now - last, 50) : 16;
        last = now;

        pointer.x += (pointer.tx - pointer.x) * 0.07;
        pointer.y += (pointer.ty - pointer.y) * 0.07;
        pointer.hover += (pointer.thover - pointer.hover) * 0.08;

        const speed = 0.42 + pointer.hover * 0.35;
        time += (dt / 1000) * speed;

        slow = slow * 0.92 + (dt > 26 ? 0.08 : 0);
        if (slow > 0.5 && dpr > 0.5) {
            dpr *= 0.85;
            slow = 0;
            resize();
        }

        draw();
        if (visible && !document.hidden && !dead && !reduced) {
            raf = requestAnimationFrame(tick);
        }
    };

    const wake = () => {
        if (reduced || dead) return;
        if (!raf && visible && !document.hidden) {
            last = 0;
            raf = requestAnimationFrame(tick);
        }
    };

    const onPointerMove = (e: PointerEvent) => {
        const rect = trackEl.getBoundingClientRect();
        if (rect.width <= 0 || rect.height <= 0) return;
        pointer.tx = (e.clientX - rect.left) / rect.width;
        pointer.ty = 1.0 - (e.clientY - rect.top) / rect.height;
        pointer.thover = 1;
        wake();
    };

    const onPointerLeave = () => {
        pointer.thover = 0;
    };

    resize();
    draw();

    const ro = new ResizeObserver(() => {
        resize();
        draw();
    });
    ro.observe(canvas);

    const io = new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        wake();
    });
    io.observe(canvas);

    document.addEventListener("visibilitychange", wake);
    trackEl.addEventListener("pointermove", onPointerMove, { passive: true });
    trackEl.addEventListener("pointerleave", onPointerLeave);

    const onLost = (e: Event) => {
        e.preventDefault();
        dead = true;
        onFail();
    };
    canvas.addEventListener("webglcontextlost", onLost);

    if (!reduced) wake();

    return () => {
        dead = true;
        cancelAnimationFrame(raf);
        ro.disconnect();
        io.disconnect();
        document.removeEventListener("visibilitychange", wake);
        trackEl.removeEventListener("pointermove", onPointerMove);
        trackEl.removeEventListener("pointerleave", onPointerLeave);
        canvas.removeEventListener("webglcontextlost", onLost);
        gl.useProgram(null);
        gl.bindBuffer(gl.ARRAY_BUFFER, null);
        gl.deleteProgram(prog);
        gl.deleteBuffer(buffer);
    };
}

interface MeshDriftShaderProps {
    className?: string;
    trackRef?: React.RefObject<HTMLElement | null>;
}

export function MeshDriftShader({ className, trackRef }: MeshDriftShaderProps) {
    const hostRef = useRef<HTMLDivElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [failed, setFailed] = useState(false);

    useEffect(() => {
        if (!hostRef.current || !canvasRef.current) return;
        const trackEl = trackRef?.current ?? hostRef.current;
        return mountMeshDrift(canvasRef.current, trackEl, () => setFailed(true));
    }, [trackRef]);

    return (
        <div
            ref={hostRef}
            aria-hidden="true"
            className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}
            style={{ backgroundColor: COLORS[0], backgroundImage: FALLBACK }}
        >
            {!failed && (
                <canvas
                    ref={canvasRef}
                    className="absolute inset-0 block h-full w-full"
                />
            )}
            <div className="absolute inset-0 bg-gradient-to-b from-bg/55 via-bg/30 to-bg/70" />
        </div>
    );
}
