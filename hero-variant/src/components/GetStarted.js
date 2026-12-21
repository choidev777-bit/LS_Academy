// UI component adapted from the public Swarm AI demo.
import * as JSX from "react/jsx-runtime";
import { ActionButtonUI } from "./ActionButton.js";
import * as React from "react";
import * as Motion from "motion/react";
import { useInView } from "motion/react";
const ViewportAPI = { f: useInView };
export let GetStartedUI;
var t = JSX,
  i = ActionButtonUI,
  r = React;
Motion;
var n = ViewportAPI;
let a = `
precision highp float;

attribute vec3 a_p;

uniform vec2  uRes;
uniform float uYaw, uRoll, uPitch, uSize;
// Swarm: the bead cloth's lit band and bloom. uPass 0 draws the beads, 1 the additive halos round the lit ones.
uniform float uTime, uPass, uBloom, uBandI;

varying float v_depth;
// Swarm: the bead cloth's lighting (bead-cloth-lift.tsx), per bead from the dome's own normal
varying float vShade;
varying float vRim;
varying float vGlow;

float hash(vec3 r) { return fract(sin(dot(r, vec3(12.9898, 78.233, 37.719))) * 43758.5453); }

void main(){
  // Swarm: the lit band, as the bead cloth's: a ring of beads round the crest (a latitude of the sphere-local
  // position, so it turns and sways with the dome), lit in clumps that drift round it, each bead flickering on its
  // own phase, with about a third of the ring left dark so it reads as broken rather than drawn.
  float hk = hash(a_p);
  float hk2 = hash(a_p.zxy + 1.7);
  float lat = acos(clamp(a_p.y / 25.0, -1.0, 1.0));
  float lon = atan(a_p.z, a_p.x);
  // 0.62 rad from the crest: at the front of the dome that projects halfway down its visible part
  float band = 1.0 - smoothstep(0.3, 1.0, abs(lat - 0.62) / 0.07);
  float clump = 0.7 + 0.3 * sin(lon * 22.0 + hk * 3.0 + uTime * 0.7);
  float flick = 1.0 + 0.4 * sin(uTime * 6.2832 * 2.5 + hk2 * 6.2832);
  float alive = smoothstep(0.27, 0.43, 0.5 + 0.5 * sin(lon * 3.0 + 1.1)) * smoothstep(0.1, 0.2, hk2);
  vGlow = band * uBandI * clump * flick * alive;

  // a_p is SPHERE-LOCAL — the Y_DROP is applied AFTER the rotations, so every
  // rotation turns the dome about its own centre. Baking the drop into the
  // vertex data put the axis 20 units above the dome instead, and the roll then
  // walked the whole cap around a radius-20 circle and off the side of the frame.
  // yaw about y, then roll about z — the source's rotation.y / rotation.z order
  float cy = cos(uYaw), sy = sin(uYaw);
  vec3 p = vec3(a_p.x * cy + a_p.z * sy, a_p.y, -a_p.x * sy + a_p.z * cy);
  float cz = cos(uRoll), sz = sin(uRoll);
  p = vec3(p.x * cz - p.y * sz, p.x * sz + p.y * cz, p.z);
  // The pointer TILTS the bowl: the rim swings toward the cursor and the cap opens
  // or closes. A dome is a camera framing, so re-aiming it is the gesture;
  // brightening points under the cursor would light a shape that has no per-point
  // state to light.
  float cp = cos(uPitch), sp = sin(uPitch);
  p = vec3(p.x, p.y * cp - p.z * sp, p.y * sp + p.z * cp);

  vec3 view = vec3(p.x, p.y + -20.0 - 5.0, p.z - 30.0);
  float w = max(-view.z, 0.05);
  float ar = uRes.x / max(uRes.y, 1.0);

  // The sphere's normal is its rotated local position; the bead cloth's key light and rim, in view space.
  vec3 N = normalize(p);
  vec3 L = normalize(vec3(-0.35, 0.9, 0.45));
  vec3 V = normalize(-view);
  vShade = 0.22 + 0.78 * max(dot(N, L), 0.0);
  vRim = pow(1.0 - abs(dot(N, V)), 3.0);

  // Depth attenuation, as PointsMaterial does it: size * (halfHeight / -viewZ).
  float size = uSize * (uRes.y * 0.5) / w;
  // the bloom pass: only the lit beads, drawn larger (and a hair nearer, so the halo is not lost to its own bead)
  if (uPass > 0.5) size *= uBloom;
  gl_PointSize = max(1.0, size);
  v_depth = w;
  // a real depth (near 5, far 60) so the beads occlude one another, as the cloth's do
  float zn = clamp((w - 5.0) / 55.0, 0.0, 1.0) * 2.0 - 1.0;
  gl_Position = vec4((1.732051 / ar) * view.x, 1.732051 * view.y, zn * w, w);
  if (uPass > 0.5) {
    gl_Position.z -= 0.002 * w;
    if (vGlow < 0.02) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); gl_PointSize = 1.0; }
  }
}
`,
  s = `
precision highp float; // matches the vertex shader: the two share uPass

uniform vec3  uColor;   // highlight (the bead cloth's highlightColor)
uniform vec3  uCloth;   // bead body (the bead cloth's clothColor)
uniform vec3  uGlowC;   // the lit band (the bead cloth's glowColor)
uniform vec3  uCore;    // the band's hot cores (the bead cloth's coreColor)
uniform float uPass, uBloomA;

varying float v_depth;
varying float vShade;
varying float vRim;
varying float vGlow;

void main(){
  // Swarm: each point is an opaque, lit bead, shaded as bead-cloth-lift.tsx shades its own (its first pass):
  // a sphere normal across the sprite, a diffuse key, a tight specular and the surface's rim light.
  vec2 pc = gl_PointCoord * 2.0 - 1.0;
  float r2 = dot(pc, pc);
  if (r2 > 1.0) discard;
  float g = vGlow;
  if (uPass > 0.5) {
    // the bloom: a soft additive halo round each lit bead
    float a = exp(-r2 * 3.5) * min(g, 2.0) * uBloomA;
    gl_FragColor = vec4(uGlowC * a, a);
    return;
  }
  vec3 sn = vec3(pc.x, -pc.y, sqrt(1.0 - r2));
  vec3 ld = normalize(vec3(-0.3, 0.6, 0.75));
  float sd = max(dot(sn, ld), 0.0);
  float sp = pow(max(dot(reflect(-ld, sn), vec3(0.0, 0.0, 1.0)), 0.0), 18.0);
  vec3 c = uCloth * vShade * (0.35 + 0.8 * sd) + uColor * (sp * 0.4 * vShade + vRim * 0.3 * sd);
  c = mix(c, uGlowC * (0.7 + 0.6 * sd), clamp(g, 0.0, 1.0) * 0.9);
  c += uCore * smoothstep(0.7, 1.5, g) * (1.0 - r2);
  gl_FragColor = vec4(c, 1.0);
}
`;
function o(e, t, i) {
  let r = e.createShader(t);
  return r ? (e.shaderSource(r, i), e.compileShader(r), e.getShaderParameter(r, e.COMPILE_STATUS)) ? r : (console.error("StructureFlow shader:", e.getShaderInfoLog(r)), e.deleteShader(r), null) : null;
}
function l(e, t) {
  if (!e) return t;
  let i = String(e).trim();
  if ("#" === i.charAt(0)) {
    let e = i.slice(1);
    if ((3 === e.length || 4 === e.length) && (e = e[0] + e[0] + e[1] + e[1] + e[2] + e[2]), e.length >= 6) {
      let t = parseInt(e.slice(0, 2), 16),
        i = parseInt(e.slice(2, 4), 16),
        r = parseInt(e.slice(4, 6), 16);
      if (!isNaN(t) && !isNaN(i) && !isNaN(r)) return [t / 255, i / 255, r / 255];
    }
    return t;
  }
  let r = i.match(/[\d.]+/g);
  return r && r.length >= 3 ? [Math.min(255, parseFloat(r[0])) / 255, Math.min(255, parseFloat(r[1])) / 255, Math.min(255, parseFloat(r[2])) / 255] : t;
}
function u(e, t) {
  return "number" == typeof e && isFinite(e) ? e : t;
}
function h(e, t, i) {
  return e < t ? t : e > i ? i : e;
}
let c = {
  fadeStart: 20,
  fadeEnd: 50,
  brightness: 300
};
function d(e) {
  let {
      style: i,
      background: n = "#050505",
      baseColor: d = "#F5FF00",
      clothColor: p = "#000D2B",
      glowColor: f = "#1F5CFF",
      coreColor: m = "#CFE6FF",
      density: g = 15e3,
      dotSize: v = 256,
      speed: x = 100,
      hover: _ = 200,
      dome: y,
      width: b,
      height: M
    } = e,
    w = {
      ...c,
      ...(y || {})
    },
    S = (0, r.useRef)(null),
    E = (0, r.useRef)({
      tx: 0,
      ty: 0,
      x: 0,
      y: 0
    }),
    T = (0, r.useRef)({
      w: 0,
      h: 0
    });
  T.current = {
    w: u(b, 0),
    h: u(M, 0)
  };
  let A = (0, r.useRef)({});
  A.current = {
    base: d,
    cloth: p,
    glow: f,
    core: m,
    density: Math.round(h(u(g, 15e3), 500, 4e4)),
    dotSize: h(u(v, 100), 20, 400) / 100,
    speed: h(u(x, 50), 0, 100) / 50,
    hover: h(u(_, 100), 0, 200) / 100,
    brightness: h(u(w.brightness, 100), 0, 300) / 100
  };
  let C = Math.round(h(u(w.fadeStart, 20), 0, 100)),
    R = Math.round(h(u(w.fadeEnd, 50), 0, 100)),
    N = `linear-gradient(to bottom, transparent ${Math.min(C, R)}%, black ${Math.max(C, R)}%, black 100%)`;
  return (0, r.useEffect)(() => {
    let e = S.current;
    if (!e) return;
    let t = e.getContext("webgl", {
      alpha: !0,
      antialias: !1,
      depth: !0,
      premultipliedAlpha: !0
    });
    if (!t) {
      e.closest(".cta-dome").classList.add("static-dome");
      return;
    }
    let i = o(t, t.VERTEX_SHADER, a),
      r = o(t, t.FRAGMENT_SHADER, s);
    if (!i || !r) return;
    let n = t.createProgram();
    if (!n) return;
    if (t.attachShader(n, i), t.attachShader(n, r), t.linkProgram(n), !t.getProgramParameter(n, t.LINK_STATUS)) return void console.error("StructureFlow link:", t.getProgramInfoLog(n));
    t.useProgram(n);
    let u = {},
      c = e => (e in u || (u[e] = t.getUniformLocation(n, e)), u[e]),
      d = t.createBuffer(),
      p = t.getAttribLocation(n, "a_p"),
      f = 0,
      m = 0,
      g = performance.now(),
      v = 0,
      x = 0,
      _ = -1,
      y = 0,
      b = i => {
        let r = Math.min(.05, (i - g) / 1e3);
        g = i, y += r;
        let n = A.current,
          a = n.speed;
        v = (v + .048 * r * a) % 6.2831853;
        let s = .2 * Math.sin(x = (x + .06 * r * a) % 6.2831853),
          o = E.current,
          u = 1 - Math.exp(-(3.5 * r));
        o.x += (o.tx - o.x) * u, o.y += (o.ty - o.y) * u;
        let h = Math.min(window.devicePixelRatio || 1, 2),
          M = T.current.w || e.clientWidth || 1200,
          w = T.current.h || e.clientHeight || 800,
          S = Math.max(1, Math.round(M * h)),
          C = Math.max(1, Math.round(w * h));
        (e.width !== S || e.height !== C) && (e.width = S, e.height = C), t.viewport(0, 0, S, C);
        let R = n.density;
        R !== _ && ((e => {
          let i,
            r = (i = 0x13527d9, function () {
              let e = i += 0x6d2b79f5;
              return e = Math.imul(e ^ e >>> 15, 1 | e), (((e ^= e + Math.imul(e ^ e >>> 7, 61 | e)) ^ e >>> 14) >>> 0) / 0x100000000;
            }),
            n = new Float32Array(3 * e);
          for (let t = 0; t < e; t++) {
            let e = r() * Math.PI * 2,
              i = Math.acos(2 * r() - 1),
              a = Math.sin(i);
            n[3 * t] = 25 * a * Math.cos(e), n[3 * t + 1] = 25 * Math.cos(i), n[3 * t + 2] = 25 * a * Math.sin(e);
          }
          t.bindBuffer(t.ARRAY_BUFFER, d), t.bufferData(t.ARRAY_BUFFER, n, t.STATIC_DRAW), t.enableVertexAttribArray(p), t.vertexAttribPointer(p, 3, t.FLOAT, !1, 0, 0), f = e;
        })(R), _ = R), t.clearColor(0, 0, 0, 0), t.clearDepth(1), t.clear(t.COLOR_BUFFER_BIT | t.DEPTH_BUFFER_BIT), t.enable(t.DEPTH_TEST), t.depthFunc(t.LEQUAL), t.disable(t.BLEND), t.uniform2f(c("uRes"), S, C);
        let N = n.hover;
        t.uniform1f(c("uYaw"), v), t.uniform1f(c("uRoll"), s + .55 * o.x * N), t.uniform1f(c("uPitch"), -(.55 * o.y) * N), t.uniform1f(c("uSize"), .13 * n.dotSize), t.uniform1f(c("uBright"), .4 * n.brightness);
        let P = l(n.base, [1, 1, 1]);
        t.uniform3f(c("uColor"), P[0], P[1], P[2]);
        let L = l(n.cloth, [0, .051, .169]);
        t.uniform3f(c("uCloth"), L[0], L[1], L[2]);
        let D = l(n.glow, [.122, .361, 1]);
        t.uniform3f(c("uGlowC"), D[0], D[1], D[2]);
        let I = l(n.core, [.812, .902, 1]);
        t.uniform3f(c("uCore"), I[0], I[1], I[2]), t.uniform1f(c("uTime"), y), t.uniform1f(c("uBandI"), 1.2), t.uniform1f(c("uBloom"), 3), t.uniform1f(c("uBloomA"), .15), t.uniform1f(c("uPass"), 0), t.drawArrays(t.POINTS, 0, f), t.enable(t.BLEND), t.blendFunc(t.ONE, t.ONE), t.depthMask(!1), t.uniform1f(c("uPass"), 1), t.drawArrays(t.POINTS, 0, f), t.depthMask(!0), t.disable(t.BLEND), m = requestAnimationFrame(b);
      },
      M = t => {
        let i = e.getBoundingClientRect();
        i.width <= 0 || i.height <= 0 || (E.current.tx = h((t.clientX - i.left) / i.width, 0, 1) - .5, E.current.ty = h((t.clientY - i.top) / i.height, 0, 1) - .5);
      },
      w = () => {
        E.current.tx = 0, E.current.ty = 0;
      };
    return e.addEventListener("pointermove", M), e.addEventListener("pointerenter", M), e.addEventListener("pointerleave", w), m = requestAnimationFrame(b), () => {
      cancelAnimationFrame(m), e.removeEventListener("pointermove", M), e.removeEventListener("pointerenter", M), e.removeEventListener("pointerleave", w);
    };
  }, []), (0, t.jsx)("div", {
    style: {
      position: "relative",
      overflow: "hidden",
      background: n,
      isolation: "isolate",
      minWidth: 1200,
      minHeight: 800,
      width: "number" == typeof b && b > 0 ? b : "100%",
      height: "number" == typeof M && M > 0 ? M : "100%",
      ...i
    },
    children: (0, t.jsx)("canvas", {
      ref: S,
      style: {
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        display: "block",
        WebkitMaskImage: N,
        maskImage: N
      }
    })
  });
}
let p = {
  dome: {
    fadeEnd: 50,
    fadeStart: 20,
    brightness: 300
  }
};
function f(e) {
  return (0, t.jsx)(d, {
    ...p,
    ...e
  });
}
let m = "absolute inset-y-0 left-1/2 w-full max-w-[1710px] -translate-x-1/2";
function g() {
  let e = (0, r.useRef)(null),
    i = (0, n.f)(e, {
      margin: "400px 0px"
    }),
    a = (0, n.f)(e, {
      once: !0,
      amount: .33
    });
  return (0, t.jsx)("div", {
    ref: e,
    "aria-hidden": !0,
    className: `${m} z-[5]`,
    children: (0, t.jsx)("div", {
      className: "cta-dome absolute inset-y-0 right-[var(--rail)] left-[var(--rail)]",
      "data-shown": a || void 0,
      children: i && (0, t.jsx)(f, {
        background: "transparent",
        baseColor: "#0055FF",
        clothColor: "#06215C",
        density: 4e4,
        style: {
          minWidth: 0,
          minHeight: 0
        }
      })
    })
  });
}
let v = () => (0, t.jsxs)("section", {
  id: "cta",
  "aria-labelledby": "cta-title",
  className: "relative isolate flex min-h-dvh w-full flex-col overflow-hidden bg-[#010101] text-white antialiased [--section-h:clamp(832px,100dvh,1141px)]",
  children: [(0, t.jsx)("div", {
    className: `${m} bg-[#010101]`
  }), (0, t.jsx)("div", {
    "aria-hidden": !0,
    className: "pointer-events-none absolute inset-0",
    style: {
      background: "linear-gradient(to bottom, rgb(11 67 162) 0%, rgb(11 67 162 / 0.992) 10%, rgb(11 67 162 / 0.967) 20%, rgb(11 67 162 / 0.927) 30%, rgb(11 67 162 / 0.873) 40%, rgb(11 67 162 / 0.806) 50%, rgb(11 67 162 / 0.73) 60%, rgb(11 67 162 / 0.646) 70%, rgb(11 67 162 / 0.556) 80%, rgb(11 67 162 / 0.465) 90%, rgb(11 67 162 / 0.376) 100%)"
    }
  }), (0, t.jsx)("div", {
    "aria-hidden": !0,
    className: "pointer-events-none absolute inset-x-0 top-0 z-[6] h-px bg-white/10"
  }), (0, t.jsx)(g, {}), (0, t.jsx)("div", {
    className: "pointer-events-none relative z-10 mx-auto flex w-full max-w-[1710px] flex-col min-h-[874px] ipad:min-h-[1133px] desktop-sm:min-h-[var(--section-h)]",
    children: (0, t.jsx)("div", {
      className: "mx-[var(--rail)] flex flex-1 flex-col",
      children: (0, t.jsxs)("header", {
        className: "pointer-events-auto flex flex-col items-center gap-[24px] px-[var(--pad)] pt-[48px] text-center ipad:pt-[72px] desktop-sm:gap-[32px] desktop-sm:pt-[100px]",
        children: [(0, t.jsxs)("div", {
          className: "flex flex-col items-center gap-[18px]",
          children: [(0, t.jsx)("span", {
            className: "rounded-[4px] bg-[#2C4CFD] px-2 py-1 font-['Geist_Mono',monospace] text-sm uppercase leading-none text-white",
            children: "Get started"
          }), (0, t.jsx)("h2", {
            id: "cta-title",
            className: "max-w-[300px] font-tight text-4xl leading-[1.08] tracking-[-0.02em] text-white sm:max-w-[560px] sm:text-5xl",
            children: "Put a swarm on your attack surface."
          })]
        }), (0, t.jsxs)("div", {
          className: "flex shrink-0 flex-wrap items-center justify-center gap-3",
          children: [(0, t.jsx)(i.f, {
            label: "Request a demo"
          }), (0, t.jsx)(i.f, {
            label: "Talk to an engineer",
            variant: "secondary"
          })]
        })]
      })
    })
  })]
});
GetStartedUI = {
  "default": () => (0, t.jsx)(v, {})
};
