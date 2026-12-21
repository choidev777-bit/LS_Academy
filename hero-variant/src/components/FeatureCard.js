// UI component adapted from the public Swarm AI demo.
import * as JSX from "react/jsx-runtime";
import * as React from "react";
import { GraphicsUI } from "./Graphics.js";
import { RendererUI } from "./Graphics.js";
import { CameraUI } from "./Graphics.js";
import { MeshUI } from "./Graphics.js";
import { GeometryUI } from "./Graphics.js";
import { ProgramUI } from "./Graphics.js";
import { TextureUI } from "./Graphics.js";
import { TriangleUI } from "./Graphics.js";
export let FeatureCardUI;
var t = JSX,
  i = React;
GraphicsUI;
var r = RendererUI,
  n = CameraUI,
  a = MeshUI,
  s = GeometryUI,
  o = ProgramUI,
  l = TextureUI,
  u = TriangleUI;
let h = "●○•·",
  c = `#version 300 es
in vec2 uv;
in vec2 position;
out vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position, 0., 1.);
}`,
  d = `#version 300 es
precision mediump float;
uniform float uFrequency;
uniform float uTime;
uniform float uSpeed;
uniform float uValue;
uniform vec2 uResolution;
in vec2 vUv;
out vec4 fragColor;

vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec4 mod289(vec4 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec4 permute(vec4 x) { return mod289(((x * 34.0) + 1.0) * x); }
vec4 taylorInvSqrt(vec4 r) { return 1.79284291400159 - 0.85373472095314 * r; }

float snoise(vec3 v) {
  const vec2  C = vec2(1.0/6.0, 1.0/3.0) ;
  const vec4  D = vec4(0.0, 0.5, 1.0, 2.0);
  vec3 i  = floor(v + dot(v, C.yyy));
  vec3 x0 = v - i + dot(i, C.xxx);
  vec3 g = step(x0.yzx, x0.xyz);
  vec3 l = 1.0 - g;
  vec3 i1 = min( g.xyz, l.zxy );
  vec3 i2 = max( g.xyz, l.zxy );
  vec3 x1 = x0 - i1 + C.xxx;
  vec3 x2 = x0 - i2 + C.yyy;
  vec3 x3 = x0 - D.yyy;
  i = mod289(i);
  vec4 p = permute( permute( permute(
             i.z + vec4(0.0, i1.z, i2.z, 1.0 ))
           + i.y + vec4(0.0, i1.y, i2.y, 1.0 ))
           + i.x + vec4(0.0, i1.x, i2.x, 1.0 ));
  float n_ = 0.142857142857;
  vec3  ns = n_ * D.wyz - D.xzx;
  vec4 j = p - 49.0 * floor(p * ns.z * ns.z);
  vec4 x_ = floor(j * ns.z);
  vec4 y_ = floor(j - 7.0 * x_ );
  vec4 x = x_ *ns.x + ns.yyyy;
  vec4 y = y_ *ns.x + ns.yyyy;
  vec4 h = 1.0 - abs(x) - abs(y);
  vec4 b0 = vec4( x.xy, y.xy );
  vec4 b1 = vec4( x.zw, y.zw );
  vec4 s0 = floor(b0)*2.0 + 1.0;
  vec4 s1 = floor(b1)*2.0 + 1.0;
  vec4 sh = -step(h, vec4(0.0));
  vec4 a0 = b0.xzyw + s0.xzyw*sh.xxyy ;
  vec4 a1 = b1.xzyw + s1.xzyw*sh.zzww ;
  vec3 p0 = vec3(a0.xy,h.x);
  vec3 p1 = vec3(a0.zw,h.y);
  vec3 p2 = vec3(a1.xy,h.z);
  vec3 p3 = vec3(a1.zw,h.w);
  vec4 norm = taylorInvSqrt(vec4(dot(p0,p0), dot(p1,p1), dot(p2,p2), dot(p3,p3)));
  p0 *= norm.x;
  p1 *= norm.y;
  p2 *= norm.z;
  p3 *= norm.w;
  vec4 m = max(0.6 - vec4(dot(x0,x0), dot(x1,x1), dot(x2,x2), dot(x3,x3)), 0.0);
  m = m * m;
  return 42.0 * dot( m*m, vec4( dot(p0,x0), dot(p1,x1), dot(p2,x2), dot(p3,x3) ) );
}

vec3 hsv2rgb(vec3 c) {
  vec4 K = vec4(1.0, 2.0 / 3.0, 1.0 / 3.0, 3.0);
  vec3 p = abs(fract(c.xxx + K.xyz) * 6.0 - K.www);
  return c.z * mix(K.xxx, clamp(p - K.xxx, 0.0, 1.0), c.y);
}

void main() {
  vec2 uv = vUv;
  float aspect = uResolution.x / max(uResolution.y, 1.0);
  uv = (uv - 0.5) * vec2(aspect, 1.0) + 0.5;
  float hue = abs(snoise(vec3(uv * uFrequency, uTime * uSpeed)));
  vec3 rainbowColor = hsv2rgb(vec3(hue, 1.0, uValue));
  fragColor = vec4(rainbowColor, 1.0);
}`,
  p = `#version 300 es
in vec2 uv;
in vec2 position;
out vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position, 0., 1.);
}`,
  f = `#version 300 es
precision highp float;
uniform vec2 uResolution;
uniform sampler2D uTexture;
uniform int uPaletteCount;
uniform vec3 uPalette[10];
uniform float uPaletteA[10];
uniform float uCellSize;
uniform float uGamma;
uniform float uPaletteBias;
uniform int uUseGlyphAtlas;
uniform sampler2D uGlyphAtlas;
uniform ivec2 uGlyphGrid;
uniform int uCharCount;
out vec4 fragColor;

void main() {
  vec2 pix = gl_FragCoord.xy;
  float cell = max(uCellSize, 1.0);

  vec2 cellIdx = floor(pix / cell);
  vec2 cellCenter = (cellIdx + 0.5) * cell;
  vec3 col = texture(uTexture, cellCenter / uResolution.xy).rgb;
  float gray = 0.3 * col.r + 0.59 * col.g + 0.11 * col.b;
  gray = pow(clamp(gray, 0.0001, 1.0), uGamma);

  float mark = 0.0;
  if (uUseGlyphAtlas == 1 && uCharCount > 0 && uGlyphGrid.x > 0 && uGlyphGrid.y > 0) {
    float g = clamp(gray + uPaletteBias, 0.0, 1.0);
    int idx = int(clamp(floor(g * float(uCharCount - 1) + 0.5), 0.0, float(uCharCount - 1)));
    vec2 cellUV = fract(pix / cell);
    vec2 grid = vec2(uGlyphGrid);
    vec2 tileSize = 1.0 / grid;
    float colIdx = float(idx % uGlyphGrid.x);
    float rowIdx = floor(float(idx) / float(uGlyphGrid.x));
    vec2 atlasUV = (vec2(colIdx, rowIdx) + cellUV) * tileSize;
    vec3 glyphSample = texture(uGlyphAtlas, atlasUV).rgb;
    mark = dot(glyphSample, vec3(0.299, 0.587, 0.114));
  } else {
    vec2 cellUV = fract(pix / cell) - 0.5;
    float dist = length(cellUV);
    float radius = clamp(gray + uPaletteBias, 0.0, 1.0) * 0.5;
    float aa = fwidth(dist) + 1e-4;
    mark = 1.0 - smoothstep(radius - aa, radius + aa, dist);
  }

  float g2 = clamp(gray + uPaletteBias, 0.0, 1.0);
  int cnt = max(uPaletteCount, 1);
  vec3 dotCol;
  float dotOpacity;
  if (cnt <= 1) {
    dotCol = uPalette[0];
    dotOpacity = uPaletteA[0];
  } else {
    float scaled = g2 * float(cnt - 1);
    int i0 = int(floor(scaled));
    i0 = clamp(i0, 0, cnt - 2);
    float f = scaled - float(i0);
    dotCol = mix(uPalette[i0], uPalette[i0 + 1], f);
    dotOpacity = mix(uPaletteA[i0], uPaletteA[i0 + 1], f);
  }
  fragColor = vec4(dotCol, mark * dotOpacity);
}`;
function m(e, t, i, r, n) {
  return i === t ? r : r + (e - t) / (i - t) * (n - r);
}
function g(e) {
  return m(e, 1, 10, .3, 6);
}
function v(e) {
  return m(e, 1, 100, 6, 60);
}
function x(e) {
  return m(e, 1, 20, .5, 8);
}
function _(e, t, i) {
  return {
    family: e,
    weight: t,
    sizePx: i
  };
}
function y(e, t, i, r, n, a) {
  let s = Math.max(1, t.length),
    o = Math.ceil(Math.sqrt(s)),
    l = Math.ceil(s / o),
    h = Math.max(8, n + 2 * a),
    c = Math.min(window.devicePixelRatio || 1, 2),
    d = document.createElement("canvas");
  d.width = o * h * c, d.height = l * h * c;
  let p = d.getContext("2d");
  p.scale(c, c), p.clearRect(0, 0, d.width, d.height), p.fillStyle = "#000", p.fillRect(0, 0, d.width / c, d.height / c), p.fillStyle = "#fff", p.textAlign = "center", p.textBaseline = "middle", p.font = `${r} ${n}px ${i}`;
  for (let e = 0; e < s; e++) {
    let i = e % o * h + h / 2,
      r = Math.floor(e / o) * h + h / 2;
    p.fillText(t[e], i, r);
  }
  return {
    texture: new u.f(e, {
      image: d,
      wrapS: e.CLAMP_TO_EDGE,
      wrapT: e.CLAMP_TO_EDGE,
      generateMipmaps: !1,
      flipY: !0
    }),
    cols: o,
    rows: l,
    cellPx: h,
    count: s
  };
}
let b = ["#FFFFFF", "#E07000", "#000000"];
function M({
  frequency: e = 1,
  speed: m = 6,
  bgColor: w = "#000000",
  colors: S,
  cellSize: E = 20,
  gamma: T = 4,
  paletteBias: A = 10,
  style: C,
  useGlyphAtlas: R = !1,
  characters: N = h,
  fontFamily: P = "monospace",
  fontWeight: L = 400,
  fontSizePx: D = 42
}) {
  let I,
    U = !0 === R,
    k = Array.isArray(S) && S.length > 0 ? S : b,
    F = Math.min(10, Math.max(1, k.length)),
    O = function (e) {
      let t = [],
        i = [];
      for (let r = 0; r < 10; r++) {
        let n = e[r];
        if (null != n) {
          let [e, r, a, s] = function (e) {
            let {
              r: t,
              g: i,
              b: r,
              a: n
            } = function (e) {
              if (!e) return {
                r: 0,
                g: 0,
                b: 0,
                a: 1
              };
              let t = e.trim(),
                i = t.match(/rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)\s*(?:,\s*([\d.]+)\s*)?\)/i);
              if (i) {
                let e = Math.max(0, Math.min(255, parseFloat(i[1]))) / 255,
                  t = Math.max(0, Math.min(255, parseFloat(i[2]))) / 255;
                return {
                  r: e,
                  g: t,
                  b: Math.max(0, Math.min(255, parseFloat(i[3]))) / 255,
                  a: void 0 !== i[4] ? Math.max(0, Math.min(1, parseFloat(i[4]))) : 1
                };
              }
              let r = t.replace(/^#/, "");
              return 8 === r.length ? {
                r: parseInt(r.slice(0, 2), 16) / 255,
                g: parseInt(r.slice(2, 4), 16) / 255,
                b: parseInt(r.slice(4, 6), 16) / 255,
                a: parseInt(r.slice(6, 8), 16) / 255
              } : 6 === r.length ? {
                r: parseInt(r.slice(0, 2), 16) / 255,
                g: parseInt(r.slice(2, 4), 16) / 255,
                b: parseInt(r.slice(4, 6), 16) / 255,
                a: 1
              } : 4 === r.length ? {
                r: parseInt(r[0] + r[0], 16) / 255,
                g: parseInt(r[1] + r[1], 16) / 255,
                b: parseInt(r[2] + r[2], 16) / 255,
                a: parseInt(r[3] + r[3], 16) / 255
              } : 3 === r.length ? {
                r: parseInt(r[0] + r[0], 16) / 255,
                g: parseInt(r[1] + r[1], 16) / 255,
                b: parseInt(r[2] + r[2], 16) / 255,
                a: 1
              } : {
                r: 0,
                g: 0,
                b: 0,
                a: 1
              };
            }(e);
            return [t, i, r, n];
          }(n);
          t.push([e, r, a]), i.push(s);
        } else t.push([0, 0, 0]), i.push(0);
      }
      return {
        rgb: t,
        alpha: i
      };
    }(k),
    B = k.slice(0, 10).join("|"),
    z = (I = Array.from("string" == typeof N ? N : "").filter(e => !/\s/.test(e)).join("")).length > 0 ? I : h,
    j = (0, i.useRef)(null),
    G = (0, i.useRef)(null),
    H = (0, i.useRef)(null),
    V = (0, i.useRef)(null),
    W = (0, i.useRef)(null),
    X = (0, i.useRef)(null),
    $ = (0, i.useRef)(null),
    q = (0, i.useRef)(null),
    Y = (0, i.useRef)(null),
    Z = (0, i.useRef)(null),
    K = (0, i.useRef)(0),
    J = (0, i.useRef)(!0),
    Q = (0, i.useRef)(null),
    ee = (0, i.useRef)(null),
    et = (0, i.useRef)(null),
    ei = () => {
      let e = V.current,
        t = W.current,
        i = X.current,
        r = $.current,
        n = q.current,
        a = Y.current,
        s = H.current;
      e && t && i && r && n && a && s && (e.render({
        scene: i,
        camera: t,
        target: n
      }), s.uniforms.uResolution.value = [a.canvas.width, a.canvas.height], e.render({
        scene: r,
        camera: t
      }));
    };
  return (0, i.useEffect)(() => {
    let t = null,
      i = null,
      h = j.current;
    if (!h) return;
    const canvas = document.createElement("canvas");
    const options = {alpha: true, premultipliedAlpha: false, antialias: false};
    if (!(canvas.getContext("webgl2", options) || canvas.getContext("webgl", options))) {
      h.classList.add("static-feature");
      return;
    }
    let b = new r.f({
        canvas,
        dpr: Math.min(window.devicePixelRatio || 1, 2),
        alpha: !0,
        premultipliedAlpha: !1
      }),
      M = b.gl;
    h.appendChild(M.canvas), V.current = b, Y.current = M;
    let w = new n.f(M, {
      near: .1,
      far: 100
    });
    w.position.set(0, 0, 3), W.current = w;
    let S = !1,
      C = () => {
        S || (S = !0, requestAnimationFrame(() => {
          let e, t;
          S = !1, e = h.clientWidth || window.innerWidth, t = h.clientHeight || window.innerHeight, b.setSize(e, t), w.perspective({
            aspect: M.canvas.width / M.canvas.height
          }), q.current && q.current.setSize && q.current.setSize(M.canvas.width, M.canvas.height), G.current && (G.current.uniforms.uResolution.value = [M.canvas.width, M.canvas.height]), J.current || ei();
        }));
      };
    t = C, window.addEventListener("resize", C), void 0 !== window.ResizeObserver && (i = new window.ResizeObserver(C)).observe(h), C();
    let R = new o.f(M, {
      vertex: c,
      fragment: d,
      uniforms: {
        uTime: {
          value: 0
        },
        uFrequency: {
          value: g(e)
        },
        uSpeed: {
          value: .05 * m
        },
        uValue: {
          value: 1
        },
        uResolution: {
          value: [M.canvas.width, M.canvas.height]
        }
      }
    });
    G.current = R;
    let N = new a.f(M, {
      geometry: new s.f(M, {
        width: 2,
        height: 2
      }),
      program: R
    });
    X.current = N;
    let I = new l.f(M);
    q.current = I;
    let k = new u.f(M, {
      width: 1,
      height: 1,
      generateMipmaps: !1,
      flipY: !1
    });
    et.current = k;
    let B = new o.f(M, {
      vertex: p,
      fragment: f,
      uniforms: {
        uResolution: {
          value: [M.canvas.width, M.canvas.height]
        },
        uTexture: {
          value: I.texture
        },
        uPaletteCount: {
          value: F
        },
        uPalette: {
          value: O.rgb
        },
        uPaletteA: {
          value: O.alpha
        },
        uCellSize: {
          value: v(E)
        },
        uGamma: {
          value: x(T)
        },
        uPaletteBias: {
          value: .05 * A
        },
        uUseGlyphAtlas: {
          value: +!!U
        },
        uGlyphAtlas: {
          value: k
        },
        uGlyphGrid: {
          value: [0, 0]
        },
        uCharCount: {
          value: 0
        }
      }
    });
    H.current = B;
    let er = new a.f(M, {
      geometry: new s.f(M, {
        width: 2,
        height: 2
      }),
      program: B
    });
    if ($.current = er, U) {
      try {
        let e = _(P, L, D),
          t = `${e.weight} ${e.sizePx}px ${e.family}`;
        document.fonts && document.fonts.load && document.fonts.load(t).catch(() => {});
      } catch {}
      let e = _(P, L, D),
        t = y(M, z, e.family, e.weight, e.sizePx, 2);
      Q.current = t.texture, ee.current = {
        cols: t.cols,
        rows: t.rows,
        count: t.count
      }, B.uniforms.uGlyphAtlas.value = t.texture, B.uniforms.uGlyphGrid.value = [t.cols, t.rows], B.uniforms.uCharCount.value = t.count, B.uniforms.uUseGlyphAtlas.value = 1;
    }
    let en = 1e3 / 30,
      ea = e => {
        if (!J.current) {
          Z.current = null;
          return;
        }
        if (e - K.current < en) {
          Z.current = requestAnimationFrame(ea);
          return;
        }
        K.current = e, R.uniforms.uTime.value = .001 * e, b.render({
          scene: N,
          camera: w,
          target: I
        }), B.uniforms.uResolution.value = [M.canvas.width, M.canvas.height], R.uniforms.uResolution.value = [M.canvas.width, M.canvas.height], b.render({
          scene: er,
          camera: w
        }), Z.current = requestAnimationFrame(ea);
      };
    return ei(), J.current = !0, null == Z.current && (K.current = 0, Z.current = requestAnimationFrame(ea)), () => {
      if (Z.current && cancelAnimationFrame(Z.current), t && window.removeEventListener("resize", t), i) {
        try {
          i.disconnect();
        } catch {}
        i = null;
      }
      if (Q.current) {
        try {
          let e = Q.current;
          "function" == typeof e.destroy ? e.destroy() : "function" == typeof e.delete && e.delete();
        } catch {}
        Q.current = null, ee.current = null;
      }
      if (et.current) {
        try {
          let e = et.current;
          "function" == typeof e.destroy ? e.destroy() : "function" == typeof e.delete && e.delete();
        } catch {}
        et.current = null;
      }
      M && M.canvas && M.canvas.parentElement === h && h.removeChild(M.canvas), G.current = null, H.current = null, V.current = null, W.current = null, X.current = null, $.current = null, q.current = null, Y.current = null, Z.current = null;
    };
  }, []), (0, i.useEffect)(() => {
    let t = G.current;
    t && (t.uniforms.uFrequency.value = g(e), t.uniforms.uSpeed.value = .05 * m);
    let i = H.current;
    if (i) if (i.uniforms.uPaletteCount.value = F, i.uniforms.uPalette.value = O.rgb, i.uniforms.uPaletteA.value = O.alpha, i.uniforms.uCellSize.value = v(E), i.uniforms.uGamma.value = x(T), i.uniforms.uPaletteBias.value = .05 * A, U && Y.current) {
      if (Q.current) {
        try {
          let e = Q.current;
          "function" == typeof e.destroy ? e.destroy() : "function" == typeof e.delete && e.delete();
        } catch {}
        Q.current = null, ee.current = null;
      }
      try {
        let e = Y.current,
          t = _(P, L, D),
          r = y(e, z, t.family, t.weight, t.sizePx, 2);
        Q.current = r.texture, ee.current = {
          cols: r.cols,
          rows: r.rows,
          count: r.count
        }, i.uniforms.uGlyphAtlas.value = r.texture, i.uniforms.uGlyphGrid.value = [r.cols, r.rows], i.uniforms.uCharCount.value = r.count, i.uniforms.uUseGlyphAtlas.value = 1;
      } catch {
        i.uniforms.uUseGlyphAtlas.value = 0, i.uniforms.uCharCount.value = 0, et.current && (i.uniforms.uGlyphAtlas.value = et.current);
      }
    } else i.uniforms.uUseGlyphAtlas.value = 0, i.uniforms.uCharCount.value = 0, et.current && (i.uniforms.uGlyphAtlas.value = et.current);
    if (V.current && Y.current) {
      let e = Y.current;
      t && (t.uniforms.uResolution.value = [e.canvas.width, e.canvas.height]), i && (i.uniforms.uResolution.value = [e.canvas.width, e.canvas.height]);
    }
    J.current || ei();
  }, [!0, e, m, F, w, B, E, T, A, R, N, P, L, D]), (0, i.useEffect)(() => {
    J.current = !0, V.current && null == Z.current && (K.current = 0, Z.current = requestAnimationFrame(function e(t) {
      let i = G.current,
        r = H.current,
        n = V.current,
        a = W.current,
        s = X.current,
        o = $.current,
        l = q.current,
        u = Y.current;
      if (!J.current || !i || !r || !n || !a || !s || !o || !l || !u) {
        Z.current = null;
        return;
      }
      if (t - K.current < 1e3 / 30) {
        Z.current = requestAnimationFrame(e);
        return;
      }
      K.current = t, i.uniforms.uTime.value = .001 * t, n.render({
        scene: s,
        camera: a,
        target: l
      }), r.uniforms.uResolution.value = [u.canvas.width, u.canvas.height], n.render({
        scene: o,
        camera: a
      }), Z.current = requestAnimationFrame(e);
    }));
  }, [!0]), (0, t.jsxs)("div", {
    style: {
      position: "relative",
      width: "100%",
      height: "100%",
      background: w,
      lineHeight: 0,
      minWidth: 0,
      minHeight: 0,
      overflow: "hidden",
      ...C
    },
    children: [(0, t.jsx)("div", {
      style: {
        width: "600px",
        height: "400px",
        minWidth: "600px",
        minHeight: "400px",
        visibility: "hidden",
        position: "absolute",
        pointerEvents: "none"
      }
    }), (0, t.jsx)("div", {
      ref: j,
      style: {
        position: "absolute",
        inset: 0
      }
    })]
  });
}
let w = {
  gamma: 4,
  speed: 6,
  colors: ["#FFFFFF", "#E07000", "#000000"],
  bgColor: "#000000",
  cellSize: 20,
  frequency: 1,
  characters: "",
  paletteBias: 10,
  useGlyphAtlas: !1
};
function S(e) {
  return (0, t.jsx)(M, {
    ...w,
    ...e
  });
}
FeatureCardUI = {
  "default": function ({
    className: e = "",
    children: r
  }) {
    let [n, a] = (0, i.useState)(!1),
      [s, o] = (0, i.useState)(!1),
      [l, u] = (0, i.useState)(!1),
      h = (0, i.useRef)(!1),
      c = (0, i.useRef)(null);
    (0, i.useEffect)(() => (h.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches, () => {
      c.current && clearTimeout(c.current);
    }), []);
    let d = () => {
        h.current || (c.current && clearTimeout(c.current), a(!0), o(!0), requestAnimationFrame(() => requestAnimationFrame(() => u(!0))));
      },
      p = () => {
        a(!1), u(!1), c.current && clearTimeout(c.current), c.current = setTimeout(() => o(!1), 400);
      };
    return (0, t.jsxs)("article", {
      className: `relative isolate overflow-hidden ${e}`,
      onPointerEnter: e => "mouse" === e.pointerType && d(),
      onPointerLeave: p,
      onFocus: d,
      onBlur: p,
      "data-active": n || void 0,
      children: [s && (0, t.jsxs)("div", {
        "aria-hidden": !0,
        className: "pointer-events-none absolute inset-0 -z-10 transition-opacity ease-out",
        style: {
          opacity: +!!l,
          transitionDuration: "400ms"
        },
        children: [(0, t.jsx)(S, {
          colors: ["#FFFFFF", "#2C4CFD", "#000000"],
          bgColor: "#010101",
          cellSize: 3
        }), (0, t.jsx)("div", {
          className: "absolute inset-0 bg-[linear-gradient(to_top,rgba(1,1,1,0.85)_0%,rgba(1,1,1,0.6)_40%,rgba(1,1,1,0)_80%)]"
        })]
      }), r]
    });
  }
};
