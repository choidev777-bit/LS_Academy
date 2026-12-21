// UI component adapted from the public Swarm AI demo.
import * as JSX from "react/jsx-runtime";
import * as React from "react";
import * as Motion from "motion/react";
import { useInView } from "motion/react";
const ViewportAPI = { f: useInView };
export let UsageUI;
var t = JSX,
  i = React;
Motion;
var r = ViewportAPI;
function n({
  className: e = "",
  amount: a = .35,
  children: s
}) {
  let o = (0, i.useRef)(null),
    l = (0, r.f)(o, {
      once: !0,
      amount: a
    });
  return (0, t.jsx)("div", {
    ref: o,
    className: e,
    "data-inview": l ? "" : void 0,
    children: s
  });
}
let a = "font-['Geist_Mono',monospace]",
  s = [.25, .6796875],
  o = e => `calc(var(--pad) + (100% - 2 * var(--pad)) * ${e})`,
  l = [{
    color: "#ffffff",
    opacity: .3
  }, {
    color: "#2c4cfd",
    opacity: 1
  }, {
    color: "#ffffff",
    opacity: .6
  }];
UsageUI = {
  "UsageGraphic": function () {
    var e, r;
    let u,
      h,
      c,
      d,
      p,
      f,
      m,
      g,
      v = "pricing-usage",
      x = (0, i.useRef)(null),
      [_, y] = (0, i.useState)(null);
    (0, i.useLayoutEffect)(() => {
      let e = x.current;
      if (!e) return;
      let t = () => {
        let t = parseFloat(getComputedStyle(e).getPropertyValue("--pad")) || 0;
        y(i => i && i.w === e.clientWidth && i.pad === t ? i : {
          w: e.clientWidth,
          pad: t
        });
      };
      t();
      let i = new ResizeObserver(t);
      return i.observe(e), () => i.disconnect();
    }, []);
    let b = _ && _.w > 0 ? (e = _.w, r = _.pad, u = .1640625 * e, h = t => u / 210 * (178.8 - 170.5 * Math.pow(t / e, 1.54)), c = Array.from({
      length: 97
    }, (t, i) => {
      let r = i / 96 * e;
      return `${i ? "L" : "M"}${r.toFixed(1)} ${h(r).toFixed(1)}`;
    }).join(""), d = e - 2 * r, f = [[2, (p = s.map(e => r + d * e))[0] - 1], [p[0] + 2, p[1] - 1], [p[1] + 2, e - 2]], m = 6 * Math.floor((u - 5) / 6) + 5, g = 0, {
      h: u,
      curve: c,
      tiers: f.map(([e, t], i) => {
        let r = Math.max(2, Math.round((t - e + 6 - 5) / 6)),
          n = (t - e - 5) / (r - 1);
        g += r;
        let a = Array.from({
          length: r
        }, (t, i) => {
          let r = e + i * n,
            a = 6 * Math.ceil((h(r + 2.5) + 2) / 6);
          return `L${r.toFixed(2)} ${a}L${(r + n).toFixed(2)} ${a}`;
        }).join("");
        return {
          ...l[i],
          from: e,
          to: t,
          pitch: n,
          clip: `M${e} ${m}${a}L${t + 1} ${m}Z`
        };
      }),
      cols: g
    }) : null;
    return (0, t.jsx)(n, {
      className: "-mx-[var(--pad)]",
      amount: .5,
      children: (0, t.jsxs)("div", {
        ref: x,
        className: "relative w-full",
        style: {
          aspectRatio: "" + 1 / .1640625
        },
        children: [b && _ && (0, t.jsxs)("svg", {
          viewBox: `0 0 ${_.w} ${b.h}`,
          className: "absolute inset-0 block size-full",
          fill: "none",
          children: [(0, t.jsxs)("defs", {
            children: [b.tiers.map((e, i) => (0, t.jsx)("pattern", {
              id: `${v}-dots-${i}`,
              x: e.from,
              width: e.pitch,
              height: 6,
              patternUnits: "userSpaceOnUse",
              children: (0, t.jsx)("circle", {
                cx: 2.5,
                cy: 2.5,
                r: 2.5,
                fill: e.color,
                fillOpacity: e.opacity
              })
            }, i)), b.tiers.map((e, i) => (0, t.jsx)("clipPath", {
              id: `${v}-below-${i}`,
              children: (0, t.jsx)("path", {
                d: e.clip
              })
            }, i)), (0, t.jsx)("mask", {
              id: `${v}-reveal`,
              maskUnits: "userSpaceOnUse",
              x: 0,
              y: 0,
              width: _.w,
              height: b.h,
              children: (0, t.jsx)("rect", {
                className: "usage-reveal",
                width: _.w,
                height: b.h,
                fill: "#fff",
                style: {
                  "--cols": b.cols,
                  "--to": 1
                }
              })
            })]
          }), (0, t.jsx)("g", {
            mask: `url(#${v}-reveal)`,
            children: b.tiers.map((e, i) => (0, t.jsx)("rect", {
              x: e.from,
              width: e.to - e.from + 1,
              height: b.h,
              fill: `url(#${v}-dots-${i})`,
              clipPath: `url(#${v}-below-${i})`
            }, i))
          }), (0, t.jsx)("path", {
            d: b.curve,
            stroke: "#ffffff",
            strokeOpacity: .4
          })]
        }), s.map(e => (0, t.jsx)("span", {
          "aria-hidden": !0,
          "data-slot": "usage-split",
          className: "absolute -top-10 bottom-0 w-px",
          style: {
            left: o(e),
            background: "repeating-linear-gradient(to bottom, rgb(255 255 255 / 0.35) 0 2px, transparent 2px 6px)"
          }
        }, e)), (0, t.jsx)("span", {
          className: `${a} absolute top-0.5 left-[var(--pad)] hidden text-[10.5px] leading-none tracking-[0.06em] text-white/35 sm:block`,
          children: "PROTECTED ASSETS →"
        }), [{
          f: s[0],
          label: "50 ASSETS"
        }, {
          f: s[1],
          label: "5,000 ASSETS"
        }].map(e => (0, t.jsx)("span", {
          className: `${a} absolute top-0.5 hidden text-[10.5px] leading-none tracking-[0.06em] text-white/70 sm:block`,
          style: {
            left: `calc(${o(e.f).slice(5, -1)} + 10px)`
          },
          children: e.label
        }, e.label))]
      })
    });
  }
};
