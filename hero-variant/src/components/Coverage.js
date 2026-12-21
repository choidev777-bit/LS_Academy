// UI component adapted from the public Swarm AI demo.
import * as JSX from "react/jsx-runtime";
import { AnimationUI } from "./Animation.js";
import { TimelineUI } from "./Animation.js";
import { ChartToolsUI } from "./ChartTools.js";
import * as React from "react";
import { ChartWrapperUI } from "./Animation.js";
import { AnimationsUI } from "./Animation.js";
import { ResizeUI } from "./Animation.js";
import { ClassesUI } from "./Classes.js";
export let CoverageUI;
var t = JSX;
AnimationUI;
var i = TimelineUI,
  r = ChartToolsUI,
  n = React,
  a = ChartWrapperUI,
  s = AnimationsUI,
  o = ResizeUI,
  l = ClassesUI;
let u = (296 + 284.16) / 2,
  h = e => Math.round(1e3 * e) / 1e3,
  c = e => e * Math.PI / 180,
  d = (e, t, i) => Math.min(Math.max(e, t), i),
  p = (e, t, i, r) => `${h(e + i * Math.cos(c(r)))} ${h(t + i * Math.sin(c(r)))}`,
  f = e => 180 + 180 * d(e, 0, 1);
function m(e, t, i, r, n, a, s = 0) {
  if (!(a - n > .001)) return "";
  let o = Math.max(0, Math.min(s, (r - i) / 2 - .01, c(a - n) * i * .45));
  if (o < .01) return `M ${p(e, t, r, n)} A ${r} ${r} 0 ${+(a - n > 180)} 1 ${p(e, t, r, a)} L ${p(e, t, i, a)} A ${i} ${i} 0 ${+(a - n > 180)} 0 ${p(e, t, i, n)} Z`;
  let l = 180 * Math.asin(o / (r - o)) / Math.PI,
    u = 180 * Math.asin(o / (i + o)) / Math.PI,
    h = Math.sqrt((r - o) ** 2 - o * o),
    d = Math.sqrt((i + o) ** 2 - o * o);
  return `M ${p(e, t, d, n)} L ${p(e, t, h, n)} A ${o} ${o} 0 0 1 ${p(e, t, r, n + l)} A ${r} ${r} 0 ${+(a - n - 2 * l > 180)} 1 ${p(e, t, r, a - l)} A ${o} ${o} 0 0 1 ${p(e, t, h, a)} L ${p(e, t, d, a)} A ${o} ${o} 0 0 1 ${p(e, t, i, a - u)} A ${i} ${i} 0 ${+(a - n - 2 * u > 180)} 0 ${p(e, t, i, n + u)} A ${o} ${o} 0 0 1 ${p(e, t, d, n)} Z`;
}
function g(e) {
  if (!(e - 180.131 > .001)) return "";
  let t = (296 - 284.16) / 2,
    i = Math.max(180.131, e - (296 - 284.16) / 2 / u * 180 / Math.PI),
    r = +(i - 180.131 > 180);
  return `M ${p(360, 361, 296, 180.131)} A 296 296 0 ${r} 1 ${p(360, 361, 296, i)} A ${t} ${t} 0 0 1 ${p(360, 361, 284.16, i)} A 284.16 284.16 0 ${r} 0 ${p(360, 361, 284.16, 180.131)} Z`;
}
function v(e) {
  let t = 360 + u * Math.cos(c(180.131)),
    i = 361 + u * Math.sin(c(180.131)),
    r = e => [360 + u * Math.cos(c(e)) - t, 361 + u * Math.sin(c(e)) - i],
    [n, a] = r(286.1902),
    [s, o] = r(e),
    l = Math.hypot(s, o) / (Math.hypot(n, a) || 1),
    d = (Math.atan2(o, s) - Math.atan2(a, n)) * 180 / Math.PI;
  return `translate(${h(t)} ${h(i)}) rotate(${h(d)}) scale(${h(l)}) translate(${h(-t)} ${h(-i)})`;
}
function x(e, t = 1) {
  let i = e => 180 + (Math.min(e, 360) - 180) * t;
  return {
    fill: i(e + 4.5195),
    arc: i(e + 3.4795),
    line: i(e + 1.6274)
  };
}
CoverageUI = {
  "ConnectorCoverageGauge": function ({
    title: e = "Recommended connectors",
    data: _,
    target: y,
    className: b,
    ...M
  }) {
    let w = _.length,
      S = e => y > 0 ? e / y : 0,
      E = f(S(w)),
      T = _.map((e, t) => f(S(t + 1))),
      A = x(E, +!!w),
      C = e => `${Math.round(e)}/${y}`,
      R = C(w),
      [N, P] = (0, o.f)({
        width: 240,
        height: 121
      }),
      L = P.width || 240,
      D = L / 720,
      [I, U] = n.useState(null),
      k = null !== I && I < w ? I : null,
      [F, O] = n.useState(w ? w - 1 : null);
    null !== k && k !== F && O(k);
    let B = null !== F && F < w ? F : null,
      [z, j] = (0, o.f)({
        width: 70,
        height: 38
      }),
      G = j.width + 20,
      H = j.height + 12,
      V = null !== B ? T[B] : null,
      W = (B === w - 1 ? 12 : 10) * D,
      X = null !== V ? (360 + u * Math.cos(c(V))) * D : 0,
      $ = null !== V ? (361 + u * Math.sin(c(V))) * D : 0,
      q = $ - W - 10 - H < 0,
      Y = Math.round(d(X - G / 2, 0, Math.max(0, L - G))),
      Z = Math.round(q ? $ + W + 10 : $ - W - 10 - H),
      K = null !== B && _[B] ? {
        label: _[B].label,
        value: `${B + 1} of ${y} connected`
      } : void 0,
      J = (0, s.p)(),
      Q = n.useRef(null),
      ee = n.useRef(null),
      et = n.useRef(null),
      ei = n.useRef(null),
      er = n.useRef(null),
      en = n.useRef(null),
      ea = n.useRef(null),
      es = n.useRef(null),
      eo = n.useRef(null),
      el = n.useId().replace(/[^\w-]/g, ""),
      eu = e => Array.from(Q.current?.querySelectorAll(e) ?? []),
      eh = n.useRef({
        latestAngle: E,
        n: w,
        countText: R,
        angles: T
      });
    (0, s.u)(() => {
      eh.current = {
        latestAngle: E,
        n: w,
        countText: R,
        angles: T
      };
    });
    let ec = e => {
        ee.current?.setAttribute("d", m(360, 360, 231.2, 340, 180, e.fill, 8));
        let t = m(360, 360, 356.4, 360, Math.max(180, e.arc - 93.2246), e.arc);
        Q.current?.querySelectorAll('[data-slot="connector-gauge-arc"]').forEach(e => e.setAttribute("d", t)), et.current?.setAttribute("d", g(e.line)), ei.current?.setAttribute("gradientTransform", `rotate(${h(e.fill - 284.5628 - 4.5195)} 360 360)`), er.current?.setAttribute("gradientTransform", `rotate(${h(e.arc - 284.5628 - 3.4795)} 360 360)`), en.current?.setAttribute("gradientTransform", v(e.line));
      },
      ed = (e, t) => eu('[data-slot="connector-gauge-point"]').forEach((i, r) => {
        let n = e[r];
        void 0 !== n && (i.setAttribute("transform", `translate(${p(360, 361, u, n)})`), i.setAttribute("visibility", n <= t + .01 || r === e.length - 1 ? "visible" : "hidden"));
      });
    (0, s.X)(es, w, C, {
      duration: 750
    });
    let ep = n.useRef(null),
      ef = () => {
        let e = ea.current;
        e && !ep.current && (ep.current = (0, i.H)(e, {
          scale: [1, 1.9],
          opacity: [.35, 0],
          duration: 1800,
          ease: "outQuad",
          loop: !0,
          loopDelay: 1400
        }));
      };
    n.useEffect(() => () => {
      ep.current?.cancel(), ep.current = null;
    }, []), (0, s.u)(() => {
      J && (ep.current?.revert(), ep.current = null);
    }, [J]);
    let em = e => {
      let {
          latestAngle: t,
          n: i,
          angles: r
        } = eh.current,
        n = x(t, e);
      ec(n), ed(r, n.line), es.current && (es.current.textContent = C(i * e));
    };
    (0, s.x)(Q, e => {
      let t = {
          t: 0
        },
        i = e => e < .5 ? 4 * e * e * e : 1 - (-2 * e + 2) ** 3 / 2;
      em(0), e.add(eu('[data-slot="connector-gauge-track"]'), {
        opacity: {
          from: 0
        },
        duration: 700,
        ease: "outQuad"
      }, 0).add(t, {
        t: [0, 1],
        duration: 1500,
        ease: "linear",
        onUpdate: () => em(i(t.t))
      }, 200);
      let r = eu('[data-slot="connector-gauge-dot"]'),
        {
          latestAngle: n,
          angles: a
        } = eh.current,
        s = n + 1.6274;
      return r.forEach((t, n) => {
        let o = n === r.length - 1,
          l = ((a[n] ?? 180) - 180) / Math.max(.001, s - 180),
          u = 0,
          h = 1;
        for (let e = 0; e < 20; e++) {
          let e = (u + h) / 2;
          i(e) < l ? u = e : h = e;
        }
        let c = 200 + (o ? 1350 : 1500 * h);
        e.add(t, {
          scale: {
            from: 0
          },
          opacity: {
            from: 0
          },
          duration: o ? 700 : 500,
          ease: o ? "outBack(2.4)" : "outBack(2)"
        }, c);
      }), e.call(ef, 2100), () => {
        let {
            latestAngle: e,
            countText: t,
            angles: i
          } = eh.current,
          r = x(e);
        ec(r), ed(i, r.line), es.current && (es.current.textContent = t);
      };
    });
    let eg = n.useRef({
        tipLeft: Y,
        tipTop: Z,
        shown: null !== k
      }),
      ev = n.useRef(null);
    (0, s.u)(() => {
      let e = eg.current,
        t = null !== k;
      eg.current = {
        tipLeft: Y,
        tipTop: Z,
        shown: t
      };
      let n = eo.current;
      if (n && !J) {
        if (e.shown !== t) {
          ev.current?.cancel();
          let e = "" === n.style.opacity ? +!t : Number(n.style.opacity);
          ev.current = t ? (0, i.H)(n, {
            opacity: [e, 1],
            scale: [.94, 1],
            translateY: [q ? -4 : 4, 0],
            duration: 260,
            ease: "outBack(1.6)",
            onComplete: (0, s.S)("opacity", "transform")
          }) : (0, i.H)(n, {
            opacity: [e, 0],
            duration: 160,
            ease: "outQuad",
            onComplete: (0, s.S)("opacity", "transform")
          });
          return;
        }
        t && (e.tipLeft !== Y || e.tipTop !== Z) && (0, i.H)(n, {
          translateX: [e.tipLeft - Y + r.f.get(n, "translateX", !1), 0],
          translateY: [e.tipTop - Z + r.f.get(n, "translateY", !1), 0],
          duration: 400,
          ease: "outExpo",
          onComplete: (0, s.S)("transform")
        });
      }
    }, [Y, Z, k, J]);
    let ex = n.useRef(k);
    (0, s.u)(() => {
      let e = ex.current;
      if (ex.current = k, J || e === k) return;
      let t = eu('[data-slot="connector-gauge-dot"]'),
        n = eu('[data-slot="connector-gauge-focus"]');
      null !== e && t[e] && ((0, i.H)(t[e], {
        scale: [r.f.get(t[e], "scale", !1) || 1.3, 1],
        duration: 300,
        ease: "outQuad",
        onComplete: (0, s.S)("transform")
      }), n[e] && (0, i.H)(n[e], {
        opacity: [Number(r.f.get(n[e], "opacity", !1)) || 0, 0],
        duration: 250,
        ease: "outQuad",
        onComplete: (0, s.S)("opacity")
      })), null !== k && t[k] && ((0, i.H)(t[k], {
        scale: [1, 1.3],
        duration: 400,
        ease: "outBack(2.4)"
      }), n[k] && (0, i.H)(n[k], {
        opacity: [0, 1],
        duration: 300,
        ease: "outQuad"
      }));
    }, [k, J]);
    let e_ = e => {
        let t = e.currentTarget.getBoundingClientRect(),
          i = (e.clientX - t.left) / D,
          r = 180 * Math.atan2((e.clientY - t.top) / D - 361, i - 360) / Math.PI;
        r < 0 && (r += 360), r < 180 && (r = r < 90 ? 360 : 180);
        let n = 0;
        for (let e = 1; e < w; e++) Math.abs(T[e] - r) < Math.abs(T[n] - r) && (n = e);
        return w ? n : null;
      },
      ey = k ?? w - 1;
    return (0, t.jsx)(a.f, {
      ref: Q,
      role: "group",
      "aria-label": e,
      className: (0, l.f)("w-full gap-0 overflow-visible rounded-none bg-transparent p-0", b),
      ...M,
      children: (0, t.jsxs)("div", {
        ref: N,
        "data-slot": "connector-gauge",
        className: "relative",
        style: {
          height: 362 * D
        },
        children: [(0, t.jsxs)("svg", {
          "aria-hidden": !0,
          viewBox: "0 0 720 362",
          className: "pointer-events-none absolute inset-0 size-full overflow-visible",
          children: [(0, t.jsxs)("defs", {
            children: [(0, t.jsxs)("linearGradient", {
              ref: ei,
              id: `${el}-band`,
              gradientUnits: "userSpaceOnUse",
              x1: 73.9067,
              y1: 360,
              x2: 449.907,
              y2: 96,
              gradientTransform: `rotate(${h(A.fill - 284.5628 - 4.5195)} 360 360)`,
              children: [(0, t.jsx)("stop", {
                offset: "0",
                style: {
                  stopColor: "var(--primary-blue-50)"
                }
              }), (0, t.jsx)("stop", {
                offset: "0.228391",
                style: {
                  stopColor: "var(--primary-blue-50)"
                }
              }), (0, t.jsx)("stop", {
                offset: "1",
                style: {
                  stopColor: "var(--primary-blue-500)"
                }
              })]
            }), (0, t.jsxs)("linearGradient", {
              ref: er,
              id: `${el}-arc`,
              gradientUnits: "userSpaceOnUse",
              x1: 20.0283,
              y1: 243.5,
              x2: 360.028,
              y2: 0,
              gradientTransform: `rotate(${h(A.arc - 284.5628 - 3.4795)} 360 360)`,
              children: [(0, t.jsx)("stop", {
                offset: "0",
                style: {
                  stopColor: "var(--primary-blue-50)",
                  stopOpacity: 0
                }
              }), (0, t.jsx)("stop", {
                offset: "0.358169",
                style: {
                  stopColor: "var(--primary-blue-50)"
                }
              }), (0, t.jsx)("stop", {
                offset: "1",
                style: {
                  stopColor: "var(--primary-blue-400)"
                }
              })]
            }), (0, t.jsxs)("linearGradient", {
              ref: en,
              id: `${el}-line`,
              gradientUnits: "userSpaceOnUse",
              x1: 111.0116,
              y1: 361,
              x2: 438.3528,
              y2: 131.1647,
              gradientTransform: v(A.line),
              children: [(0, t.jsx)("stop", {
                offset: "0.00935918",
                style: {
                  stopColor: "var(--primary-blue-400)"
                }
              }), (0, t.jsx)("stop", {
                offset: "0.236927",
                style: {
                  stopColor: "var(--primary-blue-50)"
                }
              }), (0, t.jsx)("stop", {
                offset: "0.459042",
                style: {
                  stopColor: "var(--primary-blue-50)"
                }
              }), (0, t.jsx)("stop", {
                offset: "0.616252",
                style: {
                  stopColor: "var(--primary-purple-100)",
                  stopOpacity: .24
                }
              }), (0, t.jsx)("stop", {
                offset: "1",
                style: {
                  stopColor: "var(--primary-purple-500)"
                }
              })]
            }), (0, t.jsxs)("filter", {
              id: `${el}-glow`,
              x: "-10%",
              y: "-10%",
              width: "120%",
              height: "120%",
              colorInterpolationFilters: "sRGB",
              children: [(0, t.jsx)("feOffset", {
                in: "SourceAlpha",
                dy: "2"
              }), (0, t.jsx)("feGaussianBlur", {
                stdDeviation: "3.6"
              }), (0, t.jsx)("feComposite", {
                in2: "SourceAlpha",
                operator: "out",
                result: "shadow"
              }), (0, t.jsx)("feFlood", {
                style: {
                  floodColor: "var(--primary-blue-400)",
                  floodOpacity: .4
                }
              }), (0, t.jsx)("feComposite", {
                in2: "shadow",
                operator: "in"
              })]
            })]
          }), (0, t.jsx)("g", {
            "data-slot": "connector-gauge-track",
            className: "fill-(--border-white)",
            children: (0, t.jsx)("path", {
              d: m(360, 360, 356.4, 360, 180, 360)
            })
          }), (0, t.jsx)("path", {
            "data-slot": "connector-gauge-arc",
            d: m(360, 360, 356.4, 360, Math.max(180, A.arc - 93.2246), A.arc),
            filter: `url(#${el}-glow)`
          }), (0, t.jsx)("path", {
            "data-slot": "connector-gauge-arc",
            d: m(360, 360, 356.4, 360, Math.max(180, A.arc - 93.2246), A.arc),
            fill: `url(#${el}-arc)`
          }), (0, t.jsx)("g", {
            "data-slot": "connector-gauge-track",
            className: "fill-(--border-white)",
            children: (0, t.jsx)("path", {
              d: m(360, 360, 231.2, 340, 180, 360, 8)
            })
          }), (0, t.jsx)("path", {
            ref: ee,
            d: m(360, 360, 231.2, 340, 180, A.fill, 8),
            fill: `url(#${el}-band)`
          }), (0, t.jsx)("path", {
            ref: et,
            d: g(A.line),
            fill: `url(#${el}-line)`
          }), _.map((e, i) => {
            let r = i === w - 1,
              n = (i + 1) / w < .5 ? "blue" : "purple",
              a = r ? 12 : 10;
            return (0, t.jsxs)("g", {
              "data-slot": "connector-gauge-point",
              transform: `translate(${p(360, 361, u, T[i])})`,
              children: [(0, t.jsx)("circle", {
                "data-slot": "connector-gauge-focus",
                r: a + 6,
                className: (0, l.f)("opacity-0", r || "purple" === n ? "fill-primary-purple-500/20" : "fill-primary-blue-500/20")
              }), r && (0, t.jsx)("circle", {
                ref: ea,
                r: a,
                className: "origin-center fill-primary-purple-500 opacity-0 [transform-box:fill-box]"
              }), (0, t.jsx)("g", {
                "data-slot": "connector-gauge-dot",
                className: "origin-center [transform-box:fill-box]",
                children: r ? (0, t.jsxs)(t.Fragment, {
                  children: [(0, t.jsx)("circle", {
                    r: a,
                    className: "fill-primary-purple-500"
                  }), (0, t.jsx)("circle", {
                    r: a - 4,
                    className: "fill-surface-white"
                  })]
                }) : (0, t.jsxs)(t.Fragment, {
                  children: [(0, t.jsx)("circle", {
                    r: a,
                    className: "blue" === n ? "fill-primary-blue-400" : "fill-primary-purple-400"
                  }), (0, t.jsx)("circle", {
                    r: a - 2,
                    className: "blue" === n ? "fill-primary-blue-500" : "fill-primary-purple-500"
                  })]
                })
              })]
            }, `${i}-${e.label}`);
          })]
        }), (0, t.jsx)("div", {
          role: "slider",
          tabIndex: w ? 0 : -1,
          "aria-label": `${e}, connected`,
          "aria-orientation": "horizontal",
          "aria-valuemin": 0,
          "aria-valuemax": Math.max(0, w - 1),
          "aria-valuenow": ey,
          "aria-valuetext": _[ey] ? `${_[ey].label}: ${ey + 1} of ${y} connected` : void 0,
          "data-slot": "connector-gauge-scrubber",
          onPointerMove: e => U(e_(e)),
          onPointerDown: e => U(e_(e)),
          onPointerLeave: e => {
            "mouse" === e.pointerType && U(null);
          },
          onFocus: e => {
            e.currentTarget.matches(":focus-visible") && null === I && U(w - 1);
          },
          onBlur: () => U(null),
          onKeyDown: e => {
            if (!w) return;
            if ("Escape" === e.key) return void U(null);
            let t = k ?? w - 1,
              i = {
                ArrowRight: t + 1,
                ArrowUp: t + 1,
                ArrowLeft: t - 1,
                ArrowDown: t - 1,
                Home: 0,
                End: w - 1
              }[e.key];
            void 0 !== i && (e.preventDefault(), U(d(i, 0, w - 1)));
          },
          className: "absolute inset-0 cursor-pointer touch-pan-y rounded-t-[360px] outline-none focus-visible:ring-2 focus-visible:ring-primary-blue-500/40"
        }), (0, t.jsx)("p", {
          ref: es,
          "data-slot": "connector-gauge-value",
          className: "pointer-events-none absolute inset-x-0 bottom-0 text-center font-[Inter_Tight,sans-serif] text-3xl leading-none text-white",
          children: R
        }), K && (0, t.jsxs)("div", {
          ref: eo,
          "aria-hidden": !0,
          "data-slot": "connector-gauge-tooltip",
          className: (0, l.f)("pointer-events-none absolute z-10 flex flex-col items-start gap-1.5 overflow-hidden rounded-[8px] bg-surface-popup px-2.5 py-1.5 whitespace-nowrap", "shadow-[0_0_0_1px_var(--border-sub),0_2px_4px_rgb(0_0_0/0.3),0_4px_16px_rgb(0_0_0/0.4)]", null === k && "opacity-0"),
          style: {
            left: Y,
            top: Z
          },
          children: [(0, t.jsx)("span", {
            className: "typo-label-01-regular hug-w text-fg-soft",
            children: K.label
          }), (0, t.jsx)("span", {
            className: "typo-label-02-medium hug-w text-fg-loud",
            children: K.value
          })]
        }), K && (0, t.jsxs)("span", {
          ref: z,
          "aria-hidden": !0,
          className: "pointer-events-none invisible absolute top-0 left-0 flex flex-col items-start gap-1.5 whitespace-nowrap",
          children: [(0, t.jsx)("span", {
            className: "typo-label-01-regular hug-w text-fg-soft",
            children: K.label
          }), (0, t.jsx)("span", {
            className: "typo-label-02-medium hug-w text-fg-loud",
            children: K.value
          })]
        })]
      })
    });
  }
};
