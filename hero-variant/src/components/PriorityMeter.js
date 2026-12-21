// UI component adapted from the public Swarm AI demo.
import * as JSX from "react/jsx-runtime";
import { AnimationUI } from "./Animation.js";
import { AnimateUI } from "./Animation.js";
import * as React from "react";
import { ChartWrapperUI } from "./Animation.js";
import { AnimationsUI } from "./Animation.js";
import { ResizeUI } from "./Animation.js";
import { NumbersUI } from "./Numbers.js";
import { ClassesUI } from "./Classes.js";
export let PriorityMeterUI;
var t = JSX;
AnimationUI;
var i = AnimateUI,
  r = React,
  n = ChartWrapperUI,
  a = AnimationsUI,
  s = ResizeUI,
  o = NumbersUI,
  l = ClassesUI;
let u = e => Math.round(1e3 * e) / 1e3;
function h(e, t) {
  let i = Math.max(0, Math.floor((e - 4) / 6)),
    r = t >= 1 ? 0 : Math.min(i, Math.max(1, Math.round((1 - Math.max(0, t)) * e / 6)));
  return e - 6 * r;
}
function c(e) {
  let t = u(e - 2);
  if (t <= 0) return "";
  let i = u(Math.min(3, t / 2));
  return `M ${i} 3 H ${t} V 21 H ${i} A ${i} ${i} 0 0 1 0 ${21 - i} V ${3 + i} A ${i} ${i} 0 0 1 ${i} 3 Z`;
}
PriorityMeterUI = {
  "PriorityMeter": function ({
    value: e,
    label: d,
    className: p,
    ...f
  }) {
    let [m, g] = (0, s.f)({
        width: 260,
        height: 24
      }),
      v = g.width || 260,
      x = r.useMemo(() => Array.from({
        length: Math.max(0, Math.floor((v - 4) / 6))
      }, (e, t) => v - 6 * t - 4), [v]),
      _ = h(v, e / 100),
      y = r.useCallback(e => (0, o.Z)(e, {
        minimumFractionDigits: 1,
        maximumFractionDigits: 1
      }), []),
      b = y(e),
      M = r.useRef(null),
      w = r.useRef(null),
      S = r.useRef(null),
      E = r.useRef(null),
      T = r.useRef({
        end: _,
        width: v,
        value: e,
        text: b
      });
    (0, a.u)(() => {
      T.current = {
        end: _,
        width: v,
        value: e,
        text: b
      };
    });
    let A = e => Array.from(M.current?.querySelectorAll(e) ?? []),
      C = e => {
        S.current?.setAttribute("d", c(e)), E.current?.setAttribute("x", String(u(e - 4)));
      },
      R = r.useRef(null);
    return (0, a.u)(() => {
      let e = R.current;
      if (e && e.t < 1) {
        let t = h(v, 0);
        C(t + (_ - t) * e.t);
        return;
      }
      C(_);
    }, [_, v]), (0, a.X)(w, e, y, {
      duration: 750
    }), (0, a.x)(M, e => {
      let t = {
        t: 0
      };
      R.current = t;
      let r = () => {
        let {
            end: e,
            width: i,
            value: r
          } = T.current,
          n = h(i, 0);
        C(n + (e - n) * t.t), w.current && (w.current.textContent = y(r * t.t));
      };
      return r(), e.add(A('[data-slot="priority-meter-tick"]'), {
        opacity: {
          from: 0
        },
        scaleY: {
          from: .3
        },
        duration: 450,
        ease: "outQuad",
        delay: (0, i.f)(5)
      }, 0).add(A('[data-slot="priority-meter-fill"]'), {
        opacity: {
          from: 0
        },
        duration: 200,
        ease: "linear"
      }, 300).add(t, {
        t: [0, 1],
        duration: 1100,
        ease: "inOutQuart",
        onUpdate: r
      }, 300), E.current && e.add(E.current, {
        scaleY: [{
          to: 1.28,
          duration: 160,
          ease: "outQuad"
        }, {
          to: 1,
          duration: 520,
          ease: "outBack(2.4)"
        }]
      }, 1280), () => {
        R.current === t && (R.current = null), t.t = 1, C(T.current.end), w.current && (w.current.textContent = T.current.text);
      };
    }), (0, t.jsxs)(n.f, {
      ref: M,
      className: (0, l.f)("w-full gap-2.5 overflow-visible rounded-none bg-transparent p-0", p),
      ...f,
      children: [(0, t.jsxs)("div", {
        className: "flex items-baseline justify-between gap-3 font-[Inter_Tight,sans-serif] text-xs leading-none",
        children: [(0, t.jsx)("span", {
          className: "text-[#6c6f78]",
          children: d
        }), (0, t.jsx)("span", {
          ref: w,
          className: "text-white",
          children: b
        })]
      }), (0, t.jsx)("div", {
        ref: m,
        role: "meter",
        "aria-label": d,
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": Math.round(10 * Math.min(Math.max(e, 0), 100)) / 10,
        "aria-valuetext": `${b} ${d.toLowerCase()}`,
        className: "relative",
        style: {
          height: 24
        },
        children: (0, t.jsxs)("svg", {
          "aria-hidden": !0,
          className: "pointer-events-none absolute inset-0 size-full overflow-visible",
          children: [x.map((e, i) => (0, t.jsx)("rect", {
            "data-slot": "priority-meter-tick",
            x: e,
            y: 3,
            width: 4,
            height: 18,
            className: "origin-bottom fill-(--border-white) [transform-box:fill-box]"
          }, i)), (0, t.jsxs)("g", {
            "data-slot": "priority-meter-fill",
            className: "fill-primary-blue-500",
            children: [(0, t.jsx)("path", {
              ref: S,
              d: c(_)
            }), (0, t.jsx)("rect", {
              ref: E,
              x: u(_ - 4),
              y: 0,
              width: 4,
              height: 24,
              className: "origin-center fill-primary-blue-400 [transform-box:fill-box]"
            })]
          })]
        })
      })]
    });
  }
};
