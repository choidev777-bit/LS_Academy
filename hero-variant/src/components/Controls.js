// UI component adapted from the public Swarm AI demo.
import * as JSX from "react/jsx-runtime";
import * as React from "react";
import * as Motion from "motion/react";
export let ControlIconsUI, ControlStylesUI, ControlContextUI, ControlPaletteUI;
var t = JSX,
  n = React;
function r({
  size: e = 18,
  children: n,
  ...o
}) {
  return (0, t.jsx)("svg", {
    width: e,
    height: e,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.5,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": !0,
    ...o,
    children: n
  });
}
ControlIconsUI = {
  "l": e => (0, t.jsx)(r, {
    ...e,
    children: (0, t.jsx)("path", {
      d: "M5 12.5l4.5 4.5L19 7.5"
    })
  }),
  "K": e => (0, t.jsx)(r, {
    ...e,
    children: (0, t.jsx)("path", {
      d: "M6.5 6.5l11 11M17.5 6.5l-11 11"
    })
  }),
  "V": e => (0, t.jsx)(r, {
    ...e,
    children: (0, t.jsx)("path", {
      d: "M12 5.5v13M5.5 12h13"
    })
  }),
  "v": e => (0, t.jsxs)(r, {
    ...e,
    children: [(0, t.jsx)("circle", {
      cx: "11",
      cy: "11",
      r: "6.25"
    }), (0, t.jsx)("path", {
      d: "m15.75 15.75 3.75 3.75"
    })]
  })
}, Motion, ControlStylesUI = {
  "f": {
    primary: "ring-focus inline-flex h-8 pointer-coarse:h-9 items-center justify-center gap-1.5 rounded-[7px] bg-ink px-3 text-footnote font-medium text-surface shadow-[inset_0_1px_0_rgb(255_255_255/0.14),0_1px_2px_rgb(0_0_0/0.18)] transition-opacity ease-detent hover:opacity-90 disabled:opacity-40",
    secondary: "lit ring-focus inline-flex h-8 pointer-coarse:h-9 items-center justify-center gap-1.5 rounded-[7px] bg-[color-mix(in_oklch,var(--ink)_5.5%,transparent)] px-3 text-footnote font-medium text-ink transition-colors ease-detent hover:bg-[color-mix(in_oklch,var(--ink)_9%,transparent)] disabled:text-ink-3",
    ghost: "ring-focus inline-flex h-8 pointer-coarse:h-9 items-center justify-center gap-1.5 rounded-[7px] px-2.5 text-footnote font-medium text-ink-2 transition-colors ease-detent hover:bg-surface-2 hover:text-ink"
  }
}, new WeakMap();
let o = null,
  i = e => ({
    onPointerDownCapture: t => {
      t?.pointerType === "touch" ? o = [t.clientX, t.clientY] : e();
    },
    onPointerUpCapture: t => {
      if (t?.pointerType !== "touch" || !o) return;
      let n = Math.hypot(t.clientX - o[0], t.clientY - o[1]) > 10;
      o = null, (n || t.target.closest?.('button,a,input,textarea,select,label,[role="button"],[role="tab"],[role="option"],[role="slider"],[role="switch"],[contenteditable],[draggable]')) && e();
    }
  }),
  s = Symbol("stop"),
  a = (0, n.createContext)(!0);
ControlContextUI = {
  "s": a,
  "I": function (e, t = !1, r) {
    let o = (0, n.useContext)(a),
      c = (0, n.useRef)(!t),
      u = (0, n.useRef)(e);
    (0, n.useLayoutEffect)(() => {
      u.current = e;
    });
    let [l, p] = (0, n.useState)(o);
    o && !l && p(!0);
    let d = (0, n.useRef)(o),
      h = (0, n.useRef)([]);
    (0, n.useLayoutEffect)(() => {
      if (d.current = o, !o) return;
      let e = h.current;
      h.current = [], e.forEach(e => e());
    }, [o]), (0, n.useEffect)(() => {
      if (!t || !l) return;
      let e = !0,
        n = t => new Promise((n, r) => {
          let o = () => !e || c.current ? r(s) : d.current ? n() : h.current.push(o);
          setTimeout(o, t);
        });
      return (async () => {
        for (let e = 0;; e++) await u.current(n, e);
      })().catch(() => {}), () => {
        e = !1;
      };
    }, [t, l]);
    let f = () => {
      c.current || r?.(), c.current = !0;
    };
    return {
      onPointerDownCapture: e => i(f).onPointerDownCapture(e),
      onPointerUpCapture: e => i(f).onPointerUpCapture(e),
      onKeyDownCapture: f,
      touched: c
    };
  }
}, ControlPaletteUI = {
  "f": function (e) {
    if (e) return {
      "--dt-accent": e,
      "--dt-accent-ink": `light-dark(color-mix(in oklch, ${e} 82%, black), color-mix(in oklch, ${e} 60%, white))`
    };
  }
};
