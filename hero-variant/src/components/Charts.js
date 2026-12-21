// UI component adapted from the public Swarm AI demo.
import * as JSX from "react/jsx-runtime";
import { AnimationUI } from "./Animation.js";
import { TimelineUI } from "./Animation.js";
import { AnimateUI } from "./Animation.js";
import { ChartToolsUI } from "./ChartTools.js";
import * as React from "react";
import { ClassesUI } from "./Classes.js";
import { ChartWrapperUI } from "./Animation.js";
import { TabRefsUI } from "./Tabs.js";
import { PortalUI } from "./Tabs.js";
import { TabGroupUI } from "./Tabs.js";
import { FocusUI } from "./Tabs.js";
import { TabStateUI } from "./Tabs.js";
import { DirectionUI } from "./Tabs.js";
import { AnimationsUI } from "./Animation.js";
import { ResizeUI } from "./Animation.js";
import { NumbersUI } from "./Numbers.js";
import { AnimationUtilsUI } from "./Animation.js";
import { IconPathsUI } from "./Icons.js";
import { IconComponentUI } from "./Icons.js";
export let ChartsUI;
let t, i, r, n, a, s, o, l, u, h, c, d, p, f, m, g, v, x, _, y, b;
var M = JSX;
AnimationUI;
var w = TimelineUI,
  S = AnimateUI,
  E = ChartToolsUI,
  T = React,
  A = ClassesUI;
function C({
  variant: e = "secondary",
  corner: t = "default",
  size: i = "default",
  type: r = "button",
  className: n,
  children: a,
  ...s
}) {
  let o = "primary" === e;
  return (0, M.jsxs)("button", {
    type: r,
    "data-slot": "chart-button",
    "data-variant": e,
    className: (0, A.f)("relative inline-flex shrink-0 cursor-pointer items-center justify-center gap-1 typo-label-03-medium whitespace-nowrap outline-none select-none", "transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-primary-blue-500/40 disabled:pointer-events-none disabled:opacity-50", "[&_svg]:size-4 [&_svg]:shrink-0", o ? ["bg-(--chart-button-accent) px-3 py-2.5 text-fg-white [--chart-button-accent:var(--primary-blue-500)] [&_svg]:text-fg-white", "shadow-[0_3px_6px_rgb(0_0_0/0.2),0_0_0_1px_var(--chart-button-accent),inset_0_0_6px_2px_rgb(255_255_255/0.32)]", "hover:bg-[color-mix(in_srgb,var(--chart-button-accent),#171717_8%)] data-[state=open]:bg-[color-mix(in_srgb,var(--chart-button-accent),#171717_8%)]"] : ["bg-surface-white p-2.5 text-fg-loud [&_svg]:text-icon-soft", "shadow-[0_1px_2px_rgb(40_40_40/0.08),0_0_0_1px_var(--border-soft)]", "hover:bg-[color-mix(in_srgb,var(--surface-white),#000_12%)] data-[state=open]:bg-[color-mix(in_srgb,var(--surface-white),#000_12%)]"], "rounded" === t ? "rounded-full" : "rounded-xl", "icon" === i && "size-9 p-0", n),
    ...s,
    children: [o && (0, M.jsx)("span", {
      "aria-hidden": !0,
      className: "pointer-events-none absolute inset-0 rounded-[inherit] border border-transparent [background:linear-gradient(rgb(255_255_255/0.16),rgb(255_255_255/0.08))_border-box] [mask:linear-gradient(#000_0_0)_padding-box_exclude,linear-gradient(#000_0_0)]"
    }), T.Children.map(a, e => "string" == typeof e || "number" == typeof e ? (0, M.jsx)("span", {
      "data-slot": "chart-button-label",
      className: "hug-w px-0.5",
      children: e
    }) : e)]
  });
}
var R = ChartWrapperUI;
function N(e) {
  return (0, M.jsx)("svg", {
    width: "24",
    height: "24",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": !0,
    "data-slot": "icon",
    ...e,
    children: (0, M.jsx)("path", {
      d: "M13 12C13 12.5523 12.5523 13 12 13C11.4477 13 11 12.5523 11 12C11 11.4477 11.4477 11 12 11C12.5523 11 13 11.4477 13 12ZM20 12C20 12.5523 19.5523 13 19 13C18.4477 13 18 12.5523 18 12C18 11.4477 18.4477 11 19 11C19.5523 11 20 11.4477 20 12ZM6 12C6 12.5523 5.55228 13 5 13C4.44772 13 4 12.5523 4 12C4 11.4477 4.44772 11 5 11C5.55228 11 6 11.4477 6 12Z"
    })
  });
}
function P(e) {
  return (0, M.jsx)("svg", {
    width: "12",
    height: "12",
    viewBox: "0 0 12 12",
    fill: "currentColor",
    "aria-hidden": !0,
    "data-slot": "icon",
    ...e,
    children: (0, M.jsx)("path", {
      fillRule: "evenodd",
      clipRule: "evenodd",
      d: "M6 11.5C9.03756 11.5 11.5 9.03757 11.5 6C11.5 2.96243 9.03757 0.500001 6 0.5C2.96243 0.5 0.5 2.96243 0.5 6C0.499999 9.03757 2.96243 11.5 6 11.5ZM6 8.5C5.72386 8.5 5.5 8.27614 5.5 8V5.20711L4.35355 6.35355C4.15829 6.54882 3.84171 6.54882 3.64645 6.35355C3.45118 6.15829 3.45118 5.84171 3.64645 5.64645L5.64645 3.64645C5.84171 3.45118 6.15829 3.45118 6.35355 3.64645L8.35355 5.64645C8.54882 5.84171 8.54882 6.15829 8.35355 6.35355C8.15829 6.54882 7.84171 6.54882 7.64645 6.35355L6.5 5.20711V8C6.5 8.27614 6.27614 8.5 6 8.5Z"
    })
  });
}
function L(e) {
  return (0, M.jsx)("svg", {
    width: "12",
    height: "12",
    viewBox: "0 0 12 12",
    fill: "currentColor",
    "aria-hidden": !0,
    "data-slot": "icon",
    ...e,
    children: (0, M.jsx)("path", {
      fillRule: "evenodd",
      clipRule: "evenodd",
      d: "M6 0.5C9.03756 0.5 11.5 2.96243 11.5 6C11.5 9.03757 9.03757 11.5 6 11.5C2.96243 11.5 0.5 9.03757 0.5 6C0.499999 2.96243 2.96243 0.5 6 0.5ZM6 3.5C5.72386 3.5 5.5 3.72386 5.5 4V6.79289L4.35355 5.64645C4.15829 5.45118 3.84171 5.45118 3.64645 5.64645C3.45118 5.84171 3.45118 6.15829 3.64645 6.35355L5.64645 8.35355C5.84171 8.54882 6.15829 8.54882 6.35355 8.35355L8.35355 6.35355C8.54882 6.15829 8.54882 5.84171 8.35355 5.64645C8.15829 5.45118 7.84171 5.45118 7.64645 5.64645L6.5 6.79289V4C6.5 3.72386 6.27614 3.5 6 3.5Z"
    })
  });
}
function D(e) {
  return (0, M.jsx)("svg", {
    width: "16",
    height: "16",
    viewBox: "0 0 16 16",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.33333,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": !0,
    "data-slot": "icon",
    ...e,
    children: (0, M.jsx)("path", {
      d: "M4.66699 11.3334L11.3337 4.66675M11.3337 11.3334V4.66675H4.66699"
    })
  });
}
function I(e) {
  let t = `chart-insight-icon-${T.useId().replace(/[^\w-]/g, "")}`;
  return (0, M.jsxs)("svg", {
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    "aria-hidden": !0,
    "data-slot": "icon",
    ...e,
    children: [(0, M.jsx)("g", {
      filter: `url(#${t})`,
      children: (0, M.jsx)("path", {
        fill: "currentColor",
        d: "M5.31223 3.17833C5.66107 2.15749 7.07157 2.12658 7.48515 3.08558L7.52015 3.17891L7.9909 4.55558C8.09878 4.8713 8.27312 5.16021 8.50215 5.40282C8.73118 5.64544 9.00958 5.83612 9.31857 5.96199L9.44515 6.00924L10.8218 6.47941C11.8427 6.82824 11.8736 8.23874 10.9151 8.65233L10.8218 8.68733L9.44515 9.15808C9.12932 9.26589 8.8403 9.44019 8.59758 9.66923C8.35486 9.89826 8.16409 10.1767 8.03815 10.4857L7.9909 10.6117L7.52073 11.989C7.1719 13.0098 5.7614 13.0407 5.3484 12.0823L5.31223 11.989L4.84207 10.6123C4.73425 10.2965 4.55995 10.0075 4.33092 9.76475C4.10188 9.52203 3.82345 9.33127 3.5144 9.20533L3.3884 9.15808L2.01173 8.68791C0.990317 8.33908 0.9594 6.92858 1.9184 6.51558L2.01173 6.47941L3.3884 6.00924C3.70412 5.90136 3.99303 5.72702 4.23565 5.49799C4.47826 5.26896 4.66894 4.99056 4.79482 4.68158L4.84207 4.55558L5.31223 3.17833ZM11.0831 1.16699C11.1923 1.16699 11.2992 1.1976 11.3918 1.25535C11.4844 1.3131 11.559 1.39566 11.607 1.49366L11.635 1.56191L11.8391 2.16041L12.4382 2.36458C12.5476 2.40173 12.6435 2.47052 12.7137 2.56222C12.7839 2.65392 12.8254 2.7644 12.8327 2.87967C12.8401 2.99494 12.8131 3.1098 12.7551 3.2097C12.6971 3.3096 12.6108 3.39004 12.5071 3.44083L12.4382 3.46883L11.8397 3.67299L11.6356 4.27208C11.5983 4.38141 11.5295 4.47723 11.4378 4.5474C11.346 4.61758 11.2355 4.65894 11.1203 4.66625C11.005 4.67356 10.8902 4.64649 10.7903 4.58846C10.6904 4.53044 10.6101 4.44408 10.5593 4.34033L10.5313 4.27208L10.3272 3.67358L9.72807 3.46941C9.6187 3.43225 9.52283 3.36347 9.4526 3.27177C9.38237 3.18007 9.34094 3.06958 9.33357 2.95431C9.3262 2.83905 9.35321 2.72418 9.41119 2.62428C9.46916 2.52438 9.55549 2.44394 9.65923 2.39316L9.72807 2.36516L10.3266 2.16099L10.5307 1.56191C10.5701 1.44666 10.6445 1.34661 10.7436 1.27578C10.8426 1.20496 10.9614 1.16692 11.0831 1.16699Z"
      })
    }), (0, M.jsx)("defs", {
      children: (0, M.jsxs)("filter", {
        id: t,
        x: "1.22168",
        y: "1.16699",
        width: "11.6123",
        height: "18.6118",
        filterUnits: "userSpaceOnUse",
        colorInterpolationFilters: "sRGB",
        children: [(0, M.jsx)("feFlood", {
          floodOpacity: "0",
          result: "BackgroundImageFix"
        }), (0, M.jsx)("feBlend", {
          mode: "normal",
          in: "SourceGraphic",
          in2: "BackgroundImageFix",
          result: "shape"
        }), (0, M.jsx)("feColorMatrix", {
          in: "SourceAlpha",
          type: "matrix",
          values: "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0",
          result: "hardAlpha"
        }), (0, M.jsx)("feOffset", {
          dy: "7"
        }), (0, M.jsx)("feGaussianBlur", {
          stdDeviation: "3.5"
        }), (0, M.jsx)("feComposite", {
          in2: "hardAlpha",
          operator: "arithmetic",
          k2: "-1",
          k3: "1"
        }), (0, M.jsx)("feColorMatrix", {
          type: "matrix",
          values: "0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.6 0"
        }), (0, M.jsx)("feBlend", {
          mode: "soft-light",
          in2: "shape"
        })]
      })
    })]
  });
}
var U = TabRefsUI,
  k = PortalUI,
  F = TabGroupUI,
  O = FocusUI,
  B = TabStateUI,
  z = Object.defineProperty,
  j = T.forwardRef(z(function (e, t) {
    let {
        pressed: i,
        defaultPressed: r,
        onPressedChange: n,
        ...a
      } = e,
      [s, o] = (0, O.f)({
        prop: i,
        onChange: n,
        defaultProp: r ?? !1,
        caller: "Toggle"
      });
    return (0, M.jsx)(k.f.button, {
      type: "button",
      "aria-pressed": s,
      "data-state": s ? "on" : "off",
      "data-disabled": e.disabled ? "" : void 0,
      ...a,
      ref: t,
      onClick: (0, B.f)(e.onClick, () => {
        e.disabled || o(!s);
      })
    });
  }, "name", {
    value: "Toggle",
    configurable: !0
  })),
  G = DirectionUI,
  H = Object.defineProperty,
  V = (e, t) => H(e, "name", {
    value: t,
    configurable: !0
  }),
  W = "ToggleGroup",
  X = "single",
  $ = "multiple",
  [q, Y] = (0, U.f)(W, [F.B]),
  Z = (0, F.B)(),
  K = T.forwardRef(V(function (e, t) {
    let {
      type: i,
      ...r
    } = e;
    if (i === X) return (0, M.jsx)(ee, {
      role: "radiogroup",
      ...r,
      ref: t
    });
    if (i === $) return (0, M.jsx)(et, {
      role: "toolbar",
      ...r,
      ref: t
    });
    throw Error(`Missing prop \`type\` expected on \`${W}\``);
  }, "ToggleGroup")),
  [J, Q] = q(W),
  ee = T.forwardRef(V(function (e, t) {
    let {
        value: i,
        defaultValue: r,
        onValueChange: n = V(() => {}, "onValueChange"),
        ...a
      } = e,
      [s, o] = (0, O.f)({
        prop: i,
        defaultProp: r ?? "",
        onChange: n,
        caller: W
      });
    return (0, M.jsx)(J, {
      scope: e.__scopeToggleGroup,
      type: X,
      value: T.useMemo(() => s ? [s] : [], [s]),
      onItemActivate: o,
      onItemDeactivate: T.useCallback(() => o(""), [o]),
      children: (0, M.jsx)(en, {
        ...a,
        ref: t
      })
    });
  }, "ToggleGroupImplSingle")),
  et = T.forwardRef(V(function (e, t) {
    let {
        value: i,
        defaultValue: r,
        onValueChange: n = V(() => {}, "onValueChange"),
        ...a
      } = e,
      [s, o] = (0, O.f)({
        prop: i,
        defaultProp: r ?? [],
        onChange: n,
        caller: W
      }),
      l = T.useCallback(e => o((t = []) => [...t, e]), [o]),
      u = T.useCallback(e => o((t = []) => t.filter(t => t !== e)), [o]);
    return (0, M.jsx)(J, {
      scope: e.__scopeToggleGroup,
      type: $,
      value: s,
      onItemActivate: l,
      onItemDeactivate: u,
      children: (0, M.jsx)(en, {
        ...a,
        ref: t
      })
    });
  }, "ToggleGroupImplMultiple")),
  [ei, er] = q(W),
  en = T.forwardRef(V(function (e, t) {
    let {
        __scopeToggleGroup: i,
        disabled: r = !1,
        rovingFocus: n = !0,
        orientation: a,
        dir: s,
        loop: o = !0,
        ...l
      } = e,
      u = Z(i),
      h = (0, G.f)(s),
      c = {
        dir: h,
        ...l
      };
    return (0, M.jsx)(ei, {
      scope: i,
      rovingFocus: n,
      disabled: r,
      children: n ? (0, M.jsx)(F.F, {
        asChild: !0,
        ...u,
        orientation: a,
        dir: h,
        loop: o,
        children: (0, M.jsx)(k.f.div, {
          ...c,
          ref: t
        })
      }) : (0, M.jsx)(k.f.div, {
        ...c,
        ref: t
      })
    });
  }, "ToggleGroupImpl")),
  ea = "ToggleGroupItem",
  es = T.forwardRef(V(function (e, t) {
    let i = Q(ea, e.__scopeToggleGroup),
      r = er(ea, e.__scopeToggleGroup),
      n = Z(e.__scopeToggleGroup),
      a = i.value.includes(e.value),
      s = r.disabled || e.disabled,
      o = {
        ...e,
        pressed: a,
        disabled: s
      },
      l = T.useRef(null);
    return r.rovingFocus ? (0, M.jsx)(F.M, {
      asChild: !0,
      ...n,
      focusable: !s,
      active: a,
      ref: l,
      children: (0, M.jsx)(eo, {
        ...o,
        ref: t
      })
    }) : (0, M.jsx)(eo, {
      ...o,
      ref: t
    });
  }, "ToggleGroupItem")),
  eo = T.forwardRef(V(function (e, t) {
    let {
        __scopeToggleGroup: i,
        value: r,
        ...n
      } = e,
      a = Q(ea, i),
      s = {
        role: "radio",
        "aria-checked": e.pressed,
        "aria-pressed": void 0
      },
      o = a.type === X ? s : void 0;
    return (0, M.jsx)(j, {
      ...o,
      ...n,
      ref: t,
      onPressedChange: e => {
        e ? a.onItemActivate(r) : a.onItemDeactivate(r);
      }
    });
  }, "ToggleGroupItemImpl")),
  el = AnimationsUI;
function eu({
  value: e,
  defaultValue: t,
  onChange: i
}) {
  let [r, n] = (0, T.useState)(t),
    a = void 0 !== e;
  return [a ? e : r, (0, T.useCallback)(e => {
    a || n(e), i?.(e);
  }, [a, i])];
}
let eh = "rounded-[10px] supports-[corner-shape:squircle]:rounded-[16px] supports-[corner-shape:squircle]:[corner-shape:squircle] [&_[data-slot=chart-segmented-control-item]]:rounded-[8px] [&_[data-slot=chart-segmented-control-thumb]]:rounded-[8px] supports-[corner-shape:squircle]:[&_[data-slot=chart-segmented-control-item]]:rounded-[14px] supports-[corner-shape:squircle]:[&_[data-slot=chart-segmented-control-item]]:[corner-shape:squircle] supports-[corner-shape:squircle]:[&_[data-slot=chart-segmented-control-thumb]]:rounded-[14px] supports-[corner-shape:squircle]:[&_[data-slot=chart-segmented-control-thumb]]:[corner-shape:squircle]";
function ec({
  items: e,
  value: t,
  defaultValue: i,
  onValueChange: r,
  variant: n = "default",
  size: a = "text",
  className: s,
  ...o
}) {
  let [l, u] = eu({
      value: t,
      defaultValue: i ?? e[0]?.value ?? "",
      onChange: r
    }),
    h = e.findIndex(e => e.value === l),
    c = Math.max(e.length, 1),
    d = "fit" === a,
    p = T.useRef(null),
    f = T.useRef(null),
    m = T.useRef(h),
    g = (0, el.p)();
  (0, el.u)(() => {
    let e = m.current;
    if (m.current = h, g || e === h || e < 0 || h < 0) return;
    if (d) {
      let t = Array.from(p.current?.querySelectorAll('[data-slot="chart-segmented-control-item"]') ?? []),
        i = t[e],
        r = t[h],
        n = r?.querySelector('[data-slot="chart-segmented-control-thumb"]');
      if (!i || !r || !n) return;
      (0, w.H)(n, {
        translateX: [i.offsetLeft - r.offsetLeft, 0],
        width: [i.offsetWidth, r.offsetWidth],
        duration: 550,
        ease: "outExpo",
        onComplete: (0, el.S)("transform", "width")
      });
      return;
    }
    let t = f.current;
    if (!t) return;
    let i = E.f.get(t, "translateX", !1);
    (0, w.H)(t, {
      translateX: [(e - h) * t.offsetWidth + i, 0],
      duration: 550,
      ease: "outExpo",
      onComplete: (0, el.S)("transform")
    });
  }, [h, g, d]);
  let v = "rounded" === n;
  return (0, M.jsxs)(K, {
    ref: p,
    type: "single",
    value: l,
    onValueChange: e => e && u(e),
    "data-slot": "chart-segmented-control",
    "data-variant": n,
    className: (0, A.f)("relative flex items-center p-px", v ? "rounded-full bg-surface-base" : "rounded-[14px] bg-surface-disable", ("icon" === a || d) && "w-fit", s),
    ...o,
    children: [!d && h >= 0 && (0, M.jsx)("span", {
      ref: f,
      "aria-hidden": !0,
      "data-slot": "chart-segmented-control-thumb",
      className: (0, A.f)("pointer-events-none absolute inset-y-px bg-surface-white shadow-[0_1px_2px_rgb(40_40_40/0.08),0_0_0_1px_var(--border-soft)]", v ? "rounded-full" : "rounded-xl"),
      style: {
        left: `calc(1px + ${h} * (100% - 2px) / ${c})`,
        width: `calc((100% - 2px) / ${c})`
      }
    }), e.map(e => (0, M.jsx)(es, {
      value: e.value,
      "aria-label": e["aria-label"],
      disabled: e.disabled,
      "data-slot": "chart-segmented-control-item",
      className: (0, A.f)("group/segment relative flex items-center justify-center rounded-xl py-[9px] whitespace-nowrap outline-none transition-colors duration-200", "typo-label-03-medium data-[state=on]:typo-label-03-semibold data-[state=on]:text-fg-loud", "focus-visible:ring-2 focus-visible:ring-primary-orange-500/40 disabled:pointer-events-none disabled:opacity-50", v ? "text-fg-normal data-[state=off]:hover:text-fg-loud" : "text-fg-soft data-[state=off]:hover:text-fg-normal", "icon" === a ? "w-14 px-5" : d ? "shrink-0 px-4" : "min-w-0 flex-1 px-4", d && (v ? "rounded-full" : "rounded-xl")),
      children: d ? (0, M.jsxs)(M.Fragment, {
        children: [(0, M.jsx)("span", {
          "aria-hidden": !0,
          "data-slot": "chart-segmented-control-thumb",
          className: (0, A.f)("pointer-events-none absolute inset-y-0 left-0 w-full bg-surface-white opacity-0 shadow-[0_1px_2px_rgb(40_40_40/0.08),0_0_0_1px_var(--border-soft)] group-data-[state=on]/segment:opacity-100", v ? "rounded-full" : "rounded-xl")
        }), (0, M.jsx)("span", {
          className: "hug-w relative flex items-center",
          children: e.label
        })]
      }) : e.label
    }, e.value))]
  });
}
function ed({
  className: e,
  ...t
}) {
  let i = `chart-swatch-stroke-${T.useId().replace(/[^\w-]/g, "")}`;
  return (0, M.jsx)("span", {
    "aria-hidden": !0,
    "data-slot": "chart-swatch",
    className: (0, A.f)("relative inline-block h-1.5 w-4 shrink-0 rounded-[2px] bg-primary-blue-500", "shadow-[0_2px_4px_rgb(9_9_11/0.16),0_1px_2px_rgb(9_9_11/0.08),inset_0_1px_20px_rgb(255_255_255/0.16)]", e),
    ...t,
    children: (0, M.jsxs)("svg", {
      className: "pointer-events-none absolute inset-0 size-full overflow-visible",
      children: [(0, M.jsx)("defs", {
        children: (0, M.jsxs)("linearGradient", {
          id: i,
          x1: "0",
          y1: "0",
          x2: "0",
          y2: "1",
          children: [(0, M.jsx)("stop", {
            offset: "0",
            stopColor: "#fff",
            stopOpacity: .26
          }), (0, M.jsx)("stop", {
            offset: "0.4",
            stopColor: "#fff",
            stopOpacity: .0624
          })]
        })
      }), (0, M.jsx)("rect", {
        x: "0.25",
        y: "0.25",
        rx: "1.75",
        fill: "none",
        stroke: `url(#${i})`,
        strokeWidth: .5,
        style: {
          width: "calc(100% - 0.5px)",
          height: "calc(100% - 0.5px)"
        }
      })]
    })
  });
}
var ep = ResizeUI,
  ef = NumbersUI;
let em = [1, 1.2, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10],
  eg = e => Math.round(1e3 * e) / 1e3;
function ev(e) {
  let t = e >>> 0;
  return () => {
    let e = Math.imul((t = t + 0x6d2b79f5 >>> 0) ^ t >>> 15, 1 | t);
    return (((e = e + Math.imul(e ^ e >>> 7, 61 | e) ^ e) ^ e >>> 14) >>> 0) / 0x100000000;
  };
}
let ex = "focus-visible:ring-primary-blue-500/40",
  e_ = {
    blue: {
      swatch: "bg-primary-blue-400",
      to: "var(--primary-blue-500)",
      from: 0,
      end: 1
    },
    orange: {
      swatch: "bg-primary-orange-400",
      to: "var(--primary-orange-500)",
      from: .0019,
      end: 1.551
    },
    purple: {
      swatch: "bg-primary-purple-400",
      to: "var(--primary-purple-500)",
      from: 0,
      end: 1
    },
    green: {
      swatch: "bg-primary-green-400",
      to: "var(--primary-green-500)",
      from: 0,
      end: 1
    },
    yellow: {
      swatch: "bg-primary-yellow-400",
      to: "var(--primary-yellow-500)",
      from: 0,
      end: 1
    }
  },
  ey = [{
    key: "funds",
    label: "Mutual Funds",
    color: "blue"
  }, {
    key: "stocks",
    label: "Stocks",
    color: "orange"
  }],
  eb = e => Math.round(100 * e) / 100,
  eM = e => (0, ef.P)(e, {
    month: "short",
    day: "numeric"
  }),
  ew = [{
    value: "week",
    label: "Week",
    ticks: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
    bars: [[372.93, 95.4], [503.02, 312.22], [424.96, 312.22], [572.4, 95.4], [702.5, 208.15], [936.67, 95.4], [450.98, 346.91], [416.29, 199.47], [624.44, 95.4], [234.16, 95.4], [104.07, 95.4], [260.18, 95.4], [424.96, 95.4], [242.84, 95.4], [398.95, 95.4], [728.52, 95.4], [581.07, 95.4], [242.84, 95.4], [104.07, 95.4], [130.09, 95.4], [286.2, 95.4], [407.62, 95.4], [95.4, 234.16], [173.46, 95.4], [320.89, 95.4], [121.42, 95.4], [320.89, 95.4], [121.42, 95.4], [477, 95.4], [121.42, 95.4], [34.69, 95.4], [199.47, 95.4], [104.07, 95.4], [95.4, 95.4], [242.84, 95.4], [338.24, 95.4], [121.42, 95.4], [234.16, 95.4], [78.05, 95.4]].map(([e, t]) => ({
      values: {
        funds: e,
        stocks: t
      }
    })),
    insight: "High market activity driven by tech stocks."
  }, {
    value: "month",
    label: "Month",
    ticks: ["Week 1", "Week 2", "Week 3", "Week 4"],
    bars: (t = ev(19), i = Date.UTC(2026, 8, 27), Array.from({
      length: 28
    }, (e, r) => {
      let n = r % 7,
        a = 0 === n || 6 === n,
        s = (a ? 620 : 1650) * (.8 + .55 * r / 27) * (.55 + .9 * t()),
        o = (a ? 260 : 820) * (.45 + 1.1 * t()) * (.12 > t() ? 2.1 : 1);
      return {
        label: eM(i + 864e5 * r),
        values: {
          funds: eb(s),
          stocks: eb(o)
        }
      };
    })),
    insight: "Fund contributions picked up in the last two weeks."
  }, {
    value: "year",
    label: "Year",
    ticks: ["Nov", "Dec", "Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct"],
    bars: (r = ev(61), n = Date.UTC(2025, 9, 26), a = 0, Array.from({
      length: 52
    }, (e, t) => {
      let i = 9200 * Math.exp(a = .8 * a + (r() - .5) * .35) * (.7 + .6 * r()),
        s = .22 + .3 * Math.max(0, Math.min(1, (t - 18) / 30)),
        o = n + 7 * t * 864e5;
      return {
        label: `${eM(o)} – ${eM(o + 5184e5)}`,
        values: {
          funds: eb(i * (1 - s)),
          stocks: eb(i * s * (.6 + .8 * r()))
        }
      };
    })),
    insight: "Stocks took a growing share since the spring."
  }],
  eS = e => Math.round(1e3 * e) / 1e3;
function eE(e, t) {
  let i = 0;
  return e.map(e => {
    if (e > 0) {
      let r = i,
        n = t(i += e);
      return {
        top: n,
        bottom: Math.max(n, t(r) - (r > 0))
      };
    }
    let r = t(i);
    return {
      top: r,
      bottom: r
    };
  });
}
function eT(e, t) {
  t.segments.forEach((i, r) => {
    let n = e[r];
    n && (n.setAttribute("x", String(eS(t.x))), n.setAttribute("width", String(eS(Math.max(0, t.w)))), n.setAttribute("y", String(eS(i.top))), n.setAttribute("height", String(eS(Math.max(0, i.bottom - i.top)))));
  });
}
function eA({
  row: e,
  money: t,
  counting: i
}) {
  let r = T.useRef(null);
  return (0, el.X)(r, e.value, t, {
    enabled: !!i,
    duration: 450
  }), (0, M.jsxs)("span", {
    className: (0, A.f)("flex items-center gap-1.5 transition-opacity duration-300", e.hidden && "opacity-40"),
    children: [(0, M.jsx)(ed, {
      className: (0, A.f)("h-3.5 w-1", e_[e.color].swatch)
    }), (0, M.jsx)("span", {
      ref: r,
      className: "typo-label-02-medium hug-w text-fg-loud",
      children: t(e.value)
    }), (0, M.jsx)("span", {
      className: "typo-label-01-regular hug-w text-fg-soft",
      children: e.label
    })]
  });
}
function eC({
  title: e,
  rows: t,
  money: i,
  counting: r
}) {
  return (0, M.jsxs)(M.Fragment, {
    children: [(0, M.jsx)("span", {
      className: "typo-label-01-regular hug-w text-fg-soft",
      children: e
    }), t.map(e => (0, M.jsx)(eA, {
      row: e,
      money: i,
      counting: r
    }, e.key))]
  });
}
function eR({
  series: e,
  total: t,
  hidden: i,
  onToggle: r,
  format: n
}) {
  let a = T.useRef(null);
  return (0, el.X)(a, t, n, {
    duration: 900
  }), (0, M.jsxs)("button", {
    type: "button",
    "aria-pressed": !i,
    "data-slot": "asset-overview-bar-chart-stat",
    onClick: r,
    className: (0, A.f)("group/stat flex min-w-0 cursor-pointer flex-col items-start gap-2 rounded-lg text-left outline-none transition-opacity duration-300 focus-visible:ring-2", ex, i && "opacity-40"),
    children: [(0, M.jsxs)("span", {
      className: "flex max-w-full items-center gap-2",
      children: [(0, M.jsx)(ed, {
        "data-slot": "asset-overview-bar-chart-stat-swatch",
        className: (0, A.f)("origin-left shadow-none", e_[e.color ?? "blue"].swatch)
      }), (0, M.jsx)("span", {
        className: "typo-label-02-medium -my-0.5 min-w-0 truncate py-0.5 text-fg-normal transition-colors duration-200 group-hover/stat:text-fg-loud",
        children: e.label
      })]
    }), (0, M.jsx)("span", {
      ref: a,
      "data-slot": "asset-overview-bar-chart-stat-total",
      className: "typo-heading-03-semibold hug-w whitespace-nowrap text-fg-loud",
      children: n(t)
    })]
  });
}
function eN({
  title: e = "Asset Overview",
  series: t = ey,
  periods: i = ew,
  period: r,
  defaultPeriod: n,
  onPeriodChange: a,
  hiddenSeries: s,
  defaultHiddenSeries: o,
  onHiddenSeriesChange: l,
  insightLabel: u = "Insights:",
  seeInsightLabel: h = "See insight",
  onSeeInsightClick: c,
  onMoreClick: d,
  locale: p = "en-US",
  currency: f = "USD",
  formatValue: m,
  className: g,
  ...v
}) {
  let [x, _] = eu({
      value: r,
      defaultValue: n ?? i[0]?.value ?? "",
      onChange: a
    }),
    [y, b] = eu({
      value: s,
      defaultValue: o ?? [],
      onChange: l
    }),
    P = i.find(e => e.value === x) ?? i[0],
    L = T.useMemo(() => P?.bars ?? [], [P]),
    U = P?.ticks ?? [],
    k = L.length,
    [F, O] = (0, ep.f)({
      width: 374,
      height: 119
    }),
    B = O.width || 374,
    {
      y: z,
      barWidth: j,
      pitch: G,
      stacks: H
    } = T.useMemo(() => {
      let e, i, r, n, a, s, o, l;
      return e = (e, i = !1) => t.map(t => i || !y.includes(t.key) ? Math.max(0, e.values[t.key] ?? 0) : 0), (r = (i = t => Math.max(0, ...L.map(i => e(i, t).reduce((e, t) => e + t, 0))))(!1)) > 0 || (r = i(!0)), n = e => r > 0 ? 119 - Math.min(e, r) / r * 119 : 119, o = (s = eS((a = L.length) ? Math.max(0, (B - 2 * (a - 1)) / a) : 0)) + 2, l = L.map((t, i) => {
        let r = e(t);
        return {
          x: eS(i * o),
          w: s,
          values: r,
          segments: eE(r, n)
        };
      }), {
        y: n,
        barWidth: s,
        pitch: o,
        stacks: l
      };
    }, [L, t, y, B]),
    V = `${P?.value}|${H.map(e => `${e.x},${e.w}:${e.segments.map(e => `${eS(e.top)},${eS(e.bottom)}`).join(",")}`).join(";")}`,
    [W, X] = T.useState(null),
    [$, q] = T.useState(null),
    Y = e => {
      X(e), null !== e && q(e);
    },
    Z = null !== W && W < k ? W : null,
    K = null !== $ && $ < k ? $ : null,
    J = T.useCallback(e => m ? m(e) : (0, ef.q)(e, {
      locale: p,
      currency: f
    }), [m, p, f]),
    Q = T.useCallback(e => m ? m(e) : (0, ef.q)(e, {
      locale: p,
      currency: f,
      maximumFractionDigits: 0
    }), [m, p, f]),
    ee = t.map(e => P?.totals?.[e.key] ?? L.reduce((t, i) => t + Math.max(0, i.values[e.key] ?? 0), 0)),
    et = U.length,
    ei = Math.max(0, ...U.map(e => e.length)),
    er = et ? (B + 2) / et : B,
    en = et > 1 ? Math.max(1, Math.ceil((7.5 * ei + 8) / er)) : 1,
    ea = e => et && k ? Math.min(et - 1, Math.floor((e + .5) / k * et)) : -1,
    es = null !== Z ? ea(Z) : -1,
    eo = e => L[e]?.label ?? U[ea(e)] ?? "",
    ed = null !== K && L[K] ? t.map(e => ({
      key: e.key,
      label: e.label,
      color: e.color ?? "blue",
      value: Math.max(0, L[K].values[e.key] ?? 0),
      hidden: y.includes(e.key)
    })) : [],
    em = null !== K ? eo(K) : "",
    [eg, ev] = (0, ep.f)({
      width: 112,
      height: 62
    }),
    eb = ev.width + 24,
    eM = ev.height + 16,
    eA = null !== K ? H[K] : void 0,
    eP = eA ? Math.min(...eA.segments.map(e => e.top), 119) : 0,
    eL = !!eA && eA.x + j + 8 + eb > B,
    eD = eA ? Math.round(eL ? Math.max(0, eA.x - 8 - eb) : eA.x + j + 8) : 0,
    eI = Math.round(Math.max(0, Math.min(eP, 119 - eM))),
    eU = null !== Z,
    ek = (0, el.p)(),
    eF = T.useRef(null),
    eO = T.useRef(null),
    eB = T.useRef(null),
    ez = T.useId().replace(/[^\w-]/g, ""),
    ej = T.useRef({
      stacks: H,
      y: z,
      totals: ee
    });
  (0, el.u)(() => {
    ej.current = {
      stacks: H,
      y: z,
      totals: ee
    };
  });
  let eG = e => Array.from(eF.current?.querySelectorAll(e) ?? []),
    eH = () => Array.from(eF.current?.querySelectorAll('[data-slot="asset-overview-bar-chart-bar"]') ?? []).map(e => Array.from(e.querySelectorAll('[data-slot="asset-overview-bar-chart-segment"]'))),
    eV = T.useRef(null),
    eW = (e, t, i) => {
      let {
          stacks: r,
          y: n
        } = ej.current,
        a = r[t];
      if (!a) return;
      let s = 1 - .24 * Math.max(0, a.values.length - 1),
        o = a.values.map((e, t) => e * (1 - (1 - Math.min(1, Math.max(0, (i - .24 * t) / s))) ** 3));
      eT(e, {
        ...a,
        segments: eE(o, n)
      });
    };
  (0, el.x)(eF, e => {
    let t = (t, i, r) => {
        t.length && e.add(t, i, r);
      },
      i = eH(),
      r = eG('[data-slot="asset-overview-bar-chart-stat-total"]'),
      n = i.map(() => ({
        t: 0
      }));
    eV.current = n;
    let a = e => eW(i[e] ?? [], e, n[e].t);
    i.forEach((e, t) => a(t));
    let s = {
        t: 0
      },
      o = () => r.forEach((e, t) => e.textContent = Q((ej.current.totals[t] ?? 0) * s.t));
    o(), e.add(s, {
      t: [0, 1],
      duration: 1400,
      ease: "outExpo",
      onUpdate: o
    }, 0);
    let l = (0, el.S)("opacity", "transform");
    t(eG('[data-slot="asset-overview-bar-chart-stat-swatch"]'), {
      scaleX: {
        from: 0
      },
      duration: 700,
      ease: "outExpo",
      delay: (0, S.f)(90),
      onComplete: l
    }, 0), t(eG('[data-slot="asset-overview-bar-chart-tick"] > span'), {
      opacity: {
        from: 0
      },
      translateY: {
        from: 4
      },
      duration: 600,
      ease: "outQuad",
      delay: (0, S.f)(50),
      onComplete: l
    }, 250), n.forEach((t, i) => e.add(t, {
      t: [0, 1],
      duration: 950,
      ease: "linear",
      onUpdate: () => a(i)
    }, 220 + 18 * i));
    let u = 220 + 18 * i.length * .6;
    return t(eG('[data-slot="asset-overview-bar-chart-insight"]'), {
      opacity: {
        from: 0
      },
      translateY: {
        from: 10
      },
      duration: 700,
      ease: "outExpo",
      onComplete: l
    }, u), t(eG('[data-slot="asset-overview-bar-chart-insight-icon"]'), {
      scale: {
        from: 0
      },
      rotate: {
        from: -90
      },
      duration: 800,
      ease: "outBack(2.2)",
      onComplete: l
    }, u + 120), t(eG('[data-slot="asset-overview-bar-chart-action"]'), {
      opacity: {
        from: 0
      },
      translateY: {
        from: 10
      },
      duration: 700,
      ease: "outExpo",
      onComplete: l
    }, u + 150), () => {
      eV.current === n && (eV.current = null), ej.current.stacks.forEach((e, t) => eT(i[t] ?? [], e)), r.forEach((e, t) => e.textContent = Q(ej.current.totals[t] ?? 0));
    };
  });
  let eX = T.useRef(H),
    e$ = T.useRef({
      key: V,
      width: B
    }),
    eq = T.useRef(null);
  (0, el.u)(() => {
    let e = e$.current;
    if (e$.current = {
      key: V,
      width: B
    }, e.key === V) return;
    let t = eH(),
      i = !!eq.current;
    eq.current?.cancel(), eq.current = null;
    let r = eV.current;
    if (r?.some(e => e.t < 1)) {
      eX.current = H, t.forEach((e, t) => eW(e, t, r[t]?.t ?? 1));
      return;
    }
    let n = e => {
      eX.current = e, e.forEach((e, i) => eT(t[i] ?? [], e));
    };
    if (ek || e.width !== B && !i) return void n(H);
    let a = eX.current,
      s = H.map((e, t) => {
        if (!a.length) return {
          ...e,
          segments: e.segments.map(() => ({
            top: 119,
            bottom: 119
          }))
        };
        let i = a.length === H.length ? t : Math.min(a.length - 1, Math.max(0, Math.round((t + .5) * a.length / H.length - .5)));
        return a[i];
      }),
      o = {
        t: 0
      },
      l = 650 + 6 * H.length,
      u = () => n(H.map((e, t) => {
        var i, r;
        let n, a;
        return i = s[t], r = (n = Math.min(1, Math.max(0, (o.t * l - 6 * t) / 650))) >= 1 ? 1 : 1 - 2 ** (-10 * n), {
          x: (a = (e, t) => e + (t - e) * r)(i.x, e.x),
          w: a(i.w, e.w),
          segments: e.segments.map((e, t) => ({
            top: a(i.segments[t]?.top ?? 119, e.top),
            bottom: a(i.segments[t]?.bottom ?? 119, e.bottom)
          }))
        };
      }));
    u(), eq.current = (0, w.H)(o, {
      t: 1,
      duration: l,
      ease: "linear",
      onUpdate: u,
      onComplete: () => {
        eq.current = null, n(H);
      }
    });
  }, [V, ek]), T.useEffect(() => () => {
    eq.current?.cancel();
  }, []);
  let eY = `${P?.value}|${U.join(";")}|${P?.insight ?? ""}`,
    eZ = T.useRef(eY);
  (0, el.u)(() => {
    let e = eZ.current;
    eZ.current = eY, e !== eY && !ek && ((0, w.H)(eG('[data-slot="asset-overview-bar-chart-tick"] > span'), {
      opacity: [0, 1],
      translateY: [4, 0],
      duration: 450,
      delay: (0, S.f)(35),
      ease: "outQuad",
      onComplete: (0, el.S)("opacity", "transform")
    }), eB.current && (0, w.H)(eB.current, {
      opacity: [0, 1],
      translateX: [-6, 0],
      duration: 500,
      ease: "outQuad",
      onComplete: (0, el.S)("opacity", "transform")
    }));
  }, [eY, ek]);
  let eK = T.useRef({
    tipLeft: eD,
    tipTop: eI,
    flipped: eL,
    on: eU
  });
  (0, el.u)(() => {
    let e = eK.current;
    eK.current = {
      tipLeft: eD,
      tipTop: eI,
      flipped: eL,
      on: eU
    };
    let t = eO.current;
    t && !ek && eU && e.on && (e.flipped !== eL ? (0, w.H)(t, {
      scale: [.94, 1],
      duration: 250,
      ease: "outQuad",
      onComplete: (0, el.S)("transform")
    }) : (e.tipLeft !== eD || e.tipTop !== eI) && (0, w.H)(t, {
      translateX: [e.tipLeft - eD + E.f.get(t, "translateX", !1), 0],
      translateY: [e.tipTop - eI + E.f.get(t, "translateY", !1), 0],
      duration: 350,
      ease: "outExpo",
      onComplete: (0, el.S)("transform")
    }));
  }, [eD, eI, eL, eU, ek]);
  let eJ = e => {
      let t = e.currentTarget,
        i = t.getBoundingClientRect(),
        r = i.width / (t.offsetWidth || i.width || 1) || 1;
      return Math.min(k - 1, Math.max(0, Math.floor(((e.clientX - i.left) / r + 1) / (G || 1))));
    },
    eQ = Z ?? Math.max(0, k - 1);
  return (0, M.jsxs)(R.f, {
    ref: eF,
    role: "group",
    "aria-label": e,
    className: (0, A.f)("w-full gap-0 rounded-2xl bg-surface-disable p-0.5 shadow-[0_1px_2px_rgb(40_40_40/0.08),0_0_0_1px_var(--border-soft)]", g),
    ...v,
    children: [(0, M.jsxs)("div", {
      className: "flex items-center justify-between gap-4 p-3",
      children: [(0, M.jsx)("p", {
        className: "typo-heading-01-semibold -my-0.5 min-w-0 flex-1 truncate py-0.5 text-fg-loud",
        children: e
      }), (0, M.jsx)(C, {
        size: "icon",
        "aria-label": "More options",
        onClick: d,
        className: ex,
        children: (0, M.jsx)(N, {})
      })]
    }), (0, M.jsxs)("div", {
      "data-slot": "asset-overview-bar-chart-panel",
      className: "flex flex-col gap-6 overflow-hidden rounded-[14px] bg-surface-white p-4 shadow-[0_1px_2px_rgb(40_40_40/0.08),0_0_0_1px_var(--border-soft)]",
      children: [i.length > 1 && (0, M.jsx)(ec, {
        "aria-label": "Period",
        variant: "rounded",
        items: i.map(e => ({
          value: e.value,
          label: e.label
        })),
        value: P?.value,
        onValueChange: e => {
          X(null), _(e);
        },
        className: `[&_[data-slot=chart-segmented-control-item]]:focus-visible:ring-primary-blue-500/40 ${eh}`
      }), (0, M.jsx)("div", {
        role: "group",
        "aria-label": "Series",
        className: "grid grid-cols-[repeat(auto-fit,minmax(120px,1fr))] items-start gap-x-6 gap-y-4",
        children: t.map((e, t) => (0, M.jsx)(eR, {
          series: e,
          total: ee[t],
          hidden: y.includes(e.key),
          onToggle: () => {
            let t;
            return t = e.key, b(y.includes(t) ? y.filter(e => e !== t) : [...y, t]);
          },
          format: Q
        }, e.key))
      }), (0, M.jsxs)("div", {
        className: "flex flex-col gap-6",
        children: [(0, M.jsxs)("div", {
          className: "flex flex-col gap-3",
          children: [(0, M.jsxs)("div", {
            className: "flex flex-col gap-1",
            children: [(0, M.jsxs)("div", {
              ref: F,
              "data-slot": "asset-overview-bar-chart-plot",
              className: "relative",
              style: {
                height: 119
              },
              children: [(0, M.jsxs)("svg", {
                "aria-hidden": !0,
                className: "pointer-events-none absolute inset-0 size-full overflow-visible",
                children: [(0, M.jsx)("defs", {
                  children: Object.keys(e_).map(e => (0, M.jsxs)("linearGradient", {
                    id: `${ez}-${e}`,
                    x1: "0",
                    y1: e_[e].from,
                    x2: "0",
                    y2: e_[e].end,
                    children: [(0, M.jsx)("stop", {
                      offset: "0",
                      style: {
                        stopColor: "var(--surface-white)"
                      }
                    }), (0, M.jsx)("stop", {
                      offset: "1",
                      style: {
                        stopColor: e_[e].to
                      }
                    })]
                  }, e))
                }), H.map((e, i) => (0, M.jsx)("g", {
                  "data-slot": "asset-overview-bar-chart-bar",
                  className: (0, A.f)("transition-opacity duration-200 motion-reduce:transition-none", null !== Z && i !== Z && "opacity-35"),
                  children: e.segments.map((i, r) => (0, M.jsx)("rect", {
                    "data-slot": "asset-overview-bar-chart-segment",
                    x: e.x,
                    y: eS(i.top),
                    width: e.w,
                    height: eS(Math.max(0, i.bottom - i.top)),
                    rx: 1,
                    fill: `url(#${ez}-${t[r]?.color ?? "blue"})`
                  }, t[r]?.key ?? r))
                }, i))]
              }), (0, M.jsx)("div", {
                role: "slider",
                tabIndex: k ? 0 : -1,
                "aria-label": `${e} by ${P?.label.toLowerCase() ?? "period"}`,
                "aria-orientation": "horizontal",
                "aria-valuemin": 0,
                "aria-valuemax": Math.max(0, k - 1),
                "aria-valuenow": eQ,
                "aria-valuetext": L[eQ] ? `${eo(eQ)}: ${t.filter(e => !y.includes(e.key)).map(e => `${e.label} ${J(Math.max(0, L[eQ].values[e.key] ?? 0))}`).join(", ")}` : void 0,
                "data-slot": "asset-overview-bar-chart-scrubber",
                onPointerMove: e => Y(eJ(e)),
                onPointerDown: e => Y(eJ(e)),
                onPointerLeave: e => {
                  "mouse" === e.pointerType && X(null);
                },
                onFocus: e => {
                  e.currentTarget.matches(":focus-visible") && null === W && Y(eQ);
                },
                onBlur: () => X(null),
                onKeyDown: e => {
                  if (!k) return;
                  if ("Escape" === e.key) return void X(null);
                  let t = Z ?? k - 1,
                    i = Math.max(1, Math.round(k / Math.max(1, et))),
                    r = {
                      ArrowRight: t + 1,
                      ArrowUp: t + 1,
                      ArrowLeft: t - 1,
                      ArrowDown: t - 1,
                      PageUp: t + i,
                      PageDown: t - i,
                      Home: 0,
                      End: k - 1
                    }[e.key];
                  void 0 !== r && (e.preventDefault(), Y(Math.min(k - 1, Math.max(0, r))));
                },
                className: (0, A.f)("absolute inset-0 cursor-pointer touch-pan-y rounded-lg outline-none focus-visible:ring-2", ex)
              }), null !== K && (0, M.jsx)("div", {
                ref: eO,
                "aria-hidden": !0,
                "data-slot": "asset-overview-bar-chart-tooltip",
                className: (0, A.f)("pointer-events-none absolute z-10 flex flex-col items-start gap-1.5 rounded-[8px] bg-surface-popup px-2.5 py-1.5 whitespace-nowrap transition-opacity duration-200 motion-reduce:transition-none", "shadow-[0_0_0_1px_var(--border-sub),0_2px_4px_rgb(0_0_0/0.3),0_4px_16px_rgb(0_0_0/0.4)]", !eU && "opacity-0"),
                style: {
                  left: eD,
                  top: eI
                },
                children: (0, M.jsx)(eC, {
                  title: em,
                  rows: ed,
                  money: J,
                  counting: !0
                })
              }), null !== K && (0, M.jsx)("span", {
                ref: eg,
                "aria-hidden": !0,
                className: "pointer-events-none invisible absolute top-0 left-0 flex flex-col items-start gap-1.5 whitespace-nowrap",
                children: (0, M.jsx)(eC, {
                  title: em,
                  rows: ed,
                  money: J
                })
              })]
            }), (0, M.jsx)("div", {
              "aria-hidden": !0,
              className: "flex gap-[2px]",
              children: U.map((e, t) => (0, M.jsx)("span", {
                "data-slot": "asset-overview-bar-chart-tick",
                className: "flex min-w-0 flex-1 justify-center px-1 py-2",
                children: (0, M.jsx)("span", {
                  className: (0, A.f)("typo-label-02-regular hug-w block whitespace-nowrap transition-colors duration-200", t === es ? "text-fg-loud" : "text-fg-soft", t % en != 0 && "invisible"),
                  children: e
                })
              }, `${t}-${e}`))
            })]
          }), P?.insight && (0, M.jsxs)("div", {
            "data-slot": "asset-overview-bar-chart-insight",
            className: "flex flex-col items-start gap-1.5 rounded-xl border-[1.5px] border-transparent p-[11px]",
            style: {
              background: "linear-gradient(rgb(44 76 253 / 0.04), rgb(44 76 253 / 0.04)) padding-box, linear-gradient(#0b0c10, #0b0c10) padding-box, linear-gradient(in oklab 160deg, color-mix(in oklab, #2c4cfd, #fff 70%) 0%, color-mix(in oklab, #2c4cfd, #000 15%) 26%, color-mix(in oklab, #2c4cfd, #fff 55%) 48%, color-mix(in oklab, #2c4cfd, #000 40%) 72%, color-mix(in oklab, #2c4cfd, #fff 35%) 100%) border-box"
            },
            children: [(0, M.jsxs)("span", {
              className: "flex shrink-0 items-center gap-1.5",
              children: [(0, M.jsx)("span", {
                "data-slot": "asset-overview-bar-chart-insight-icon",
                className: "flex size-3.5 shrink-0 text-primary-blue-500",
                children: (0, M.jsx)(I, {})
              }), (0, M.jsx)("span", {
                className: "typo-label-01-semibold hug-w whitespace-nowrap text-fg-loud",
                children: u
              })]
            }), (0, M.jsx)("p", {
              ref: eB,
              "aria-live": "polite",
              className: "typo-label-01-medium min-w-0 leading-[14px] text-fg-normal",
              children: P.insight
            })]
          })]
        }), h && (0, M.jsxs)(C, {
          "data-slot": "asset-overview-bar-chart-action",
          onClick: c,
          className: (0, A.f)("w-full text-fg-normal", ex),
          children: [h, (0, M.jsx)(D, {})]
        })]
      })]
    })]
  });
}
var eP = AnimationUtilsUI,
  eP = eP;
let eL = {
  14: {
    size: "size-3.5",
    corners: "rounded-[4.667px]",
    shadow: "shadow-[0_7.2px_14.4px_-3.6px_rgb(38_45_58/0.2),0_0_0_1.167px_var(--swatch-ring),inset_0_-3.6px_7.2px_-3.6px_rgb(0_0_0/0.05)]",
    rect: {
      x: "0.583",
      y: "0.583",
      rx: "4.083"
    },
    stroke: 1.167,
    style: {
      width: "calc(100% - 1.167px)",
      height: "calc(100% - 1.167px)"
    }
  },
  10: {
    size: "size-2.5",
    corners: "rounded-[3px]",
    shadow: "shadow-[0_5.142px_10.284px_-2.571px_rgb(38_45_58/0.2),0_0_0_0.714px_var(--swatch-ring),inset_0_-2.571px_5.142px_-2.571px_rgb(0_0_0/0.05)]",
    rect: {
      x: "0.357",
      y: "0.357",
      width: "9.286",
      height: "9.286",
      rx: "2.643"
    },
    stroke: .714,
    style: void 0
  }
};
function eD({
  size: e = 14,
  className: t,
  ...i
}) {
  let r = eL[e],
    n = `chart-legend-swatch-${T.useId().replace(/[^\w-]/g, "")}`;
  return (0, M.jsx)("span", {
    "aria-hidden": !0,
    "data-slot": "chart-legend-swatch",
    className: (0, A.f)("relative inline-block", r.size, "shrink-0 overflow-hidden", r.corners, "bg-primary-blue-500 [--swatch-ring:transparent] transition-[background-color,box-shadow] duration-200", r.shadow, t),
    ...i,
    children: (0, M.jsxs)("svg", {
      className: "pointer-events-none absolute inset-0 size-full overflow-visible",
      children: [(0, M.jsx)("defs", {
        children: (0, M.jsxs)("linearGradient", {
          id: n,
          x1: "0",
          y1: "0",
          x2: "0",
          y2: "1",
          children: [(0, M.jsx)("stop", {
            offset: "0",
            stopColor: "#fff",
            stopOpacity: .24
          }), (0, M.jsx)("stop", {
            offset: "1",
            stopColor: "#fff",
            stopOpacity: 0
          })]
        })
      }), (0, M.jsx)("rect", {
        ...r.rect,
        fill: "none",
        stroke: `url(#${n})`,
        strokeWidth: r.stroke,
        style: r.style
      })]
    })
  });
}
function eI({
  value: e,
  format: t
}) {
  let i = T.useRef(null);
  return (0, el.X)(i, e, t, {
    duration: 450
  }), (0, M.jsx)("span", {
    ref: i,
    "data-slot": "chart-trends-tooltip-value",
    "data-value": e,
    className: "typo-label-02-medium hug-w whitespace-nowrap text-fg-loud",
    children: t(e)
  });
}
function eU({
  date: e,
  rows: t,
  format: i,
  counting: r = !1
}) {
  return (0, M.jsxs)(M.Fragment, {
    children: [(0, M.jsx)("span", {
      "data-slot": "chart-trends-tooltip-date",
      className: "typo-label-01-regular hug-w whitespace-nowrap text-fg-soft",
      children: e
    }), (0, M.jsx)("span", {
      "data-slot": "chart-trends-tooltip-rows",
      className: "grid grid-cols-[auto_minmax(72px,max-content)_max-content] items-center gap-x-1.5 gap-y-1.5",
      children: t.map(e => (0, M.jsxs)(T.Fragment, {
        children: [(0, M.jsx)(eD, {
          size: 10,
          className: e.swatch
        }), (0, M.jsx)("span", {
          className: "typo-label-01-regular hug-w whitespace-nowrap text-fg-soft",
          children: e.label
        }), r ? (0, M.jsx)(eI, {
          value: e.value,
          format: i
        }) : (0, M.jsx)("span", {
          className: "typo-label-02-medium hug-w whitespace-nowrap",
          children: i(e.value)
        })]
      }, e.id))
    })]
  });
}
let ek = function (e = 4, t = 4) {
    let i = Math.max(1, Math.round(222 / (e + t))),
      r = 222 / (i * (e + t));
    return {
      strokeDasharray: `${eg(e * r)} ${eg(t * r)}`,
      strokeDashoffset: eg(e * r / 2)
    };
  }(),
  eF = "focus-visible:ring-primary-blue-500/40",
  eO = '[data-slot="financial-trends-chart-cell"]',
  eB = ["fill-surface-disable", "fill-surface-soft", "fill-primary-blue-500"],
  ez = ["--surface-disable", "--surface-soft", "--primary-blue-500"],
  ej = [{
    key: "inflow",
    state: 1,
    swatch: "bg-surface-soft [--swatch-ring:#e5e5e5]"
  }, {
    key: "outflow",
    state: 2,
    swatch: "bg-primary-blue-500 [--swatch-ring:var(--primary-blue-500)]"
  }],
  eG = e => Math.round(1e3 * e) / 1e3,
  eH = e => Math.round(100 * e) / 100,
  eV = e => new Date(e).toISOString().slice(0, 10),
  eW = [[7131.05, 4730.36], [7779.92, 7781.33], [10486.38, 8143.39], [7159.23, 4763.25], [7853.71, 7643.31], [10802.98, 11480.31], [10929.29, 8021.33], [7640.45, 7669.19], [14040.92, 7800.37], [7508.88, 11427.73], [11183.46, 11040.61], [10958.57, 14312.22], [10777.78, 17830.62], [10387.8, 11459.12], [17267.43, 7949.65], [17346.24, 11464.44], [14383.6, 17806.84], [20868.62, 14367.64], [27872.05, 11047.27], [20433.86, 21409.93], [20736.35, 14724.46], [10657.46, 11441.37], [7577.04, 7718.41], [10843.78, 7923.06], [14102.56, 11191.09], [14394.38, 14403.21], [14208.64, 11083.6], [14236.11, 7830.53], [10714.62, 4812.25], [10913.84, 4604.15], [11095.33, 11125.92], [11107.43, 14408.78]],
  eX = Date.UTC(2026, 0, 1),
  e$ = Array.from({
    length: eW.length + 1
  }, (e, t) => Math.floor(365 * t / eW.length));
function eq(e, t) {
  let i = t.reduce((e, t) => e + t, 0) || 1,
    r = t.map(t => eH(e * t / i));
  return r[r.length - 1] = eH(e - r.slice(0, -1).reduce((e, t) => e + t, 0)), r;
}
let eY = (s = ev(2026), o = [], eW.forEach(([e, t], i) => {
    let r = e$[i + 1] - e$[i],
      n = eq(e, Array.from({
        length: r
      }, () => .6 + .8 * s())),
      a = eq(t, Array.from({
        length: r
      }, () => .6 + .8 * s()));
    for (let e = 0; e < r; e++) o.push({
      time: eX + (e$[i] + e) * 864e5,
      inflow: n[e],
      outflow: a[e]
    });
  }), o),
  eZ = [.06, .4, .4, .14],
  eK = [.1, .32, .36, .22],
  eJ = (l = ev(1221), u = eY.filter(e => e.time >= Date.UTC(2026, 11, 1)), [{
    value: "week",
    label: "Week",
    data: eY.filter(e => e.time >= Date.UTC(2026, 11, 21) && e.time < Date.UTC(2026, 11, 28)).flatMap(e => {
      let t = eq(e.inflow, eZ.map(e => e * (.8 + .4 * l()))),
        i = eq(e.outflow, eK.map(e => e * (.8 + .4 * l())));
      return t.map((t, r) => ({
        date: new Date(e.time + 6 * r * 36e5).toISOString().replace(".000Z", "Z"),
        inflow: t,
        outflow: i[r]
      }));
    })
  }, {
    value: "month",
    label: "Month",
    data: u.map(e => ({
      date: eV(e.time),
      inflow: e.inflow,
      outflow: e.outflow
    }))
  }, {
    value: "year",
    label: "Year",
    data: eW.map(([e, t], i) => ({
      date: eV(eX + 864e5 * e$[i]),
      end: eV(eX + 864e5 * e$[i + 1]),
      inflow: e,
      outflow: t
    }))
  }]);
function eQ(e) {
  return Date.parse(/^\d{4}-\d{2}-\d{2}$/.test(e) ? `${e}T00:00:00Z` : e);
}
function e0(e) {
  let t = e.map(e => eQ(e.date));
  return e.map((i, r) => {
    let n = t[r],
      a = i.end ? eQ(i.end) : 0 / 0,
      s = n + 864e5;
    if (r < e.length - 1) s = t[r + 1];else if (r > 0) {
      var o;
      let e,
        i,
        a,
        l = (o = t[r - 1], e = new Date(o), i = new Date(n), (a = e => 1 === e.getUTCDate() && 0 === e.getUTCHours() && 0 === e.getUTCMinutes())(e) && a(i) ? (i.getUTCFullYear() - e.getUTCFullYear()) * 12 + i.getUTCMonth() - e.getUTCMonth() : 0),
        u = new Date(n);
      s = l > 0 ? Date.UTC(u.getUTCFullYear(), u.getUTCMonth() + l, 1) : n + (n - t[r - 1]);
    }
    let l = Number.isFinite(a) && a > n ? a : s > n ? s : n + 864e5;
    return {
      start: n,
      end: l
    };
  });
}
let e1 = (e, t) => t < e.outflow ? 2 : +(t < e.total),
  e2 = new Map();
function e3(e, t) {
  let i = `${e}|${JSON.stringify(t)}`,
    r = e2.get(i);
  return r || (r = new Intl.DateTimeFormat(e, {
    ...t,
    timeZone: "UTC"
  }), e2.set(i, r)), r;
}
function e5({
  title: e = "Financial Trends",
  totalLabel: t = "Total net cash flow",
  inflowLabel: i = "Cash inflow",
  outflowLabel: r = "Cash outflow",
  periods: n,
  period: a,
  defaultPeriod: s,
  onPeriodChange: o,
  index: l,
  defaultIndex: u,
  onIndexChange: h,
  hiddenSeries: c,
  defaultHiddenSeries: d = [],
  onHiddenSeriesChange: p,
  formatSpan: f,
  onMoreClick: m,
  locale: g = "en-US",
  currency: v = "USD",
  formatValue: x,
  formatTick: _,
  totalOf: y,
  className: b,
  ...P
}) {
  let L,
    D = n ?? eJ,
    [I, U] = eu({
      value: a,
      defaultValue: s ?? (n ? D[0]?.value : "year") ?? "",
      onChange: o
    }),
    k = D.find(e => e.value === I) ?? D[0],
    F = T.useMemo(() => k?.data ?? [], [k]),
    O = F.length,
    B = T.useMemo(() => e0(F), [F]),
    [z, j] = eu({
      value: l,
      defaultValue: u ?? (n ? Math.max(0, O - 1) : 12),
      onChange: e => {
        F[e] && h?.(e, F[e]);
      }
    }),
    [G, H] = eu({
      value: c,
      defaultValue: d,
      onChange: p
    }),
    [V, W] = T.useState(null),
    [X, $] = (0, ep.f)({
      width: 477,
      height: 222
    }),
    q = $.width || 477,
    {
      ticks: Y,
      columns: Z,
      cellWidth: K,
      pitch: J,
      xs: Q
    } = T.useMemo(() => {
      let e, t, i, r, n, a, s, o, l, u;
      return e = !G.includes("inflow"), t = !G.includes("outflow"), n = ((r = function (e, t = 6) {
        let i = Math.max(1, t - 1);
        if (!(e > 0)) return Array.from({
          length: i + 1
        }, (e, t) => t);
        let r = e / i,
          n = 10 ** Math.floor(Math.log10(r)),
          a = (em.find(e => e * n >= r * (1 - 1e-9)) ?? 10) * n;
        return Array.from({
          length: i + 1
        }, (e, t) => Number((t * a).toPrecision(12)));
      }(Math.max(0, ...(i = F.map(i => ({
        inflow: e ? Math.max(0, i.inflow) : 0,
        outflow: t ? Math.max(0, i.outflow) : 0
      }))).map(e => e.inflow + e.outflow)), 6))[r.length - 1] || 1) / 15, a = i.map(e => {
        let t = Math.min(15, Math.round(e.outflow / n));
        return {
          outflow: t,
          total: Math.min(15, Math.max(t, Math.round((e.outflow + e.inflow) / n)))
        };
      }), o = eG((s = F.length) ? Math.max(1, Math.min(12, (q - (s - 1) * 3) / s)) : 12), l = s > 1 ? (q - o) / (s - 1) : 0, u = F.map((e, t) => eG(s > 1 ? t * l : (q - o) / 2)), {
        ticks: r,
        columns: a,
        cellWidth: o,
        pitch: l,
        xs: u
      };
    }, [F, G, q]),
    ee = T.useMemo(() => function (e, t, i, r, n, a) {
      let s = e.length;
      if (!s) return [];
      let o = s > 1 ? r : n,
        l = r => {
          let n = e.findIndex(e => r < e.end);
          n < 0 && (n = s - 1);
          let {
            start: a,
            end: l
          } = e[n];
          return t[n] + i / 2 - o / 2 + Math.min(Math.max((r - a) / (l - a || 1), 0), 1) * o;
        },
        u = e[0].start,
        h = e[s - 1].end,
        c = [];
      if (h - u >= 5184e6) {
        let e = e3(a, {
            month: "short"
          }),
          t = new Date(u);
        for (let i = 12 * t.getUTCFullYear() + t.getUTCMonth();; i++) {
          let t = Date.UTC(Math.floor(i / 12), i % 12, 1),
            r = Date.UTC(Math.floor((i + 1) / 12), (i + 1) % 12, 1);
          if (t >= h) break;
          let n = Math.max(t, u),
            a = Math.min(r, h);
          a - n >= (r - t) / 2 && c.push({
            key: `m${i}`,
            x: l((n + a) / 2),
            text: e.format(t)
          });
        }
      } else {
        let e = Math.ceil((h - u) / 864e5),
          t = e <= 8,
          i = e3(a, t ? {
            weekday: "short"
          } : {
            month: "short",
            day: "numeric"
          }),
          r = (l(u + 864e5 * e) - l(u)) / e || 1,
          n = t ? 3 : 6,
          s = t ? 1 : [1, 2, 3, 5, 7, 10, 14].find(e => e * r >= 7.5 * n + 10) ?? 14,
          o = Date.UTC(new Date(u).getUTCFullYear(), new Date(u).getUTCMonth(), new Date(u).getUTCDate());
        for (let e = 0; o + 864e5 * e < h; e += s) {
          let t = o + 864e5 * e,
            r = Math.max(t, u),
            n = Math.min(t + 864e5, h);
          n > r && c.push({
            key: `d${t}`,
            x: l((r + n) / 2),
            text: i.format(t)
          });
        }
      }
      let d = [],
        p = -1 / 0;
      for (let e of c) {
        let t = 7.5 * e.text.length / 2,
          i = Math.min(Math.max(e.x, t), n - t);
        i - t < p + 10 || (d.push({
          ...e,
          x: eG(i)
        }), p = i + t);
      }
      return d;
    }(B, Q, K, J, q, g), [B, Q, K, J, q, g]),
    et = `${I}|${Z.map(e => `${e.outflow},${e.total}`).join(";")}`,
    ei = Y.join(";"),
    er = ee.map(e => e.text).join(";"),
    [en, ea] = T.useState(null),
    es = O ? Math.min(Math.max(Math.round(z), 0), O - 1) : -1,
    eo = null !== en && en < O ? en : es,
    ed = F[eo],
    eg = eo >= 0 ? eG(Q[eo] + K / 2) : 0,
    ev = T.useCallback(e => x ? x(e) : (0, ef.q)(e, {
      locale: g,
      currency: v
    }), [x, g, v]),
    ex = e => B[e] ? f ? f(B[e].start, B[e].end) : function (e, t, i) {
      let r = new Date(e),
        n = new Date(t),
        a = e => 0 === e.getUTCHours() && 0 === e.getUTCMinutes(),
        s = e => a(e) && 1 === e.getUTCDate(),
        o = (n.getUTCFullYear() - r.getUTCFullYear()) * 12 + n.getUTCMonth() - r.getUTCMonth();
      if (s(r) && s(n) && 1 === o) return e3(i, {
        month: "long",
        year: "numeric"
      }).format(e);
      if (t - e < 864e5) {
        let r = e3(i, {
          hour: "numeric"
        });
        return `${e3(i, {
          weekday: "short",
          month: "short",
          day: "numeric"
        }).format(e)}, ${r.format(e)} – ${r.format(t)}`;
      }
      return a(r) && t - e == 864e5 ? e3(i, {
        weekday: "short",
        month: "short",
        day: "numeric",
        year: "numeric"
      }).format(e) : e3(i, {
        month: "short",
        day: "numeric",
        year: "numeric"
      }).formatRange(e, a(n) ? t - 864e5 : t - 1);
    }(B[e].start, B[e].end, g) : "",
    e_ = y ? y(F) : F.reduce((e, t) => e + t.inflow - t.outflow, 0),
    ey = e => "inflow" === e ? i : r,
    eb = ej.filter(e => !G.includes(e.key)),
    eM = ed ? {
      date: ex(eo),
      rows: eb.map(e => ({
        id: e.key,
        label: ey(e.key),
        value: ed[e.key],
        swatch: e.swatch
      }))
    } : null,
    [ew, eS] = (0, ep.f)({
      width: 212,
      height: 88
    }),
    eE = eS.width + 8,
    eT = eS.height + 8,
    eA = eg + 10 + eE > q,
    eC = Math.round(eA ? Math.max(0, eg - 10 - eE) : eg + 10),
    eR = eo >= 0 ? Math.round(Math.min(Math.max(((L = Z[eo]?.total ?? 0) > 0 ? 222 - 15 * L + 3 : 222) - 18, 0), Math.max(0, 222 - eT))) : 0,
    eN = (0, el.p)(),
    eL = T.useRef(null),
    eI = T.useRef(null),
    eH = T.useRef(null),
    eV = T.useRef(null),
    eW = T.useId().replace(/[^\w-]/g, ""),
    eX = ev(e_),
    e$ = T.useRef({
      total: e_,
      totalText: eX
    });
  (0, el.u)(() => {
    e$.current = {
      total: e_,
      totalText: eX
    };
  });
  let eq = e => Array.from(eL.current?.querySelectorAll(e) ?? []),
    eY = e => (eL.current ? getComputedStyle(eL.current).getPropertyValue(ez[e]).trim() : "") || "#f7f7f7";
  (0, el.X)(eI, e_, ev, {
    duration: 900
  }), (0, el.x)(eL, e => {
    let t = eI.current,
      i = eq('[data-slot="financial-trends-chart-tooltip"] [data-slot="chart-trends-tooltip-value"]'),
      r = {
        total: 0,
        tip: 0
      },
      n = () => {
        t && (t.textContent = ev(e$.current.total * r.total)), i.forEach(e => e.textContent = ev(Number(e.dataset.value) * r.tip));
      };
    n();
    let a = eq(eO),
      s = a.filter(e => "0" !== e.dataset.state),
      o = eY(0),
      l = Math.max(1, O),
      u = 560 + Math.min(Math.max(0, ...s.map(e => 26 * Number(e.dataset.col) + 24 * Number(e.dataset.k))), 1100) + 200;
    e.add(eq('[data-slot="financial-trends-chart-heading"]'), {
      opacity: {
        from: 0
      },
      translateY: {
        from: 6
      },
      duration: 600,
      ease: "outQuad"
    }, 0).add(eq('[data-slot="chart-button"]'), {
      opacity: {
        from: 0
      },
      scale: {
        from: .8
      },
      duration: 600,
      ease: "outBack(1.7)"
    }, 60).add(eq('[data-slot="financial-trends-chart-panel"]'), {
      opacity: {
        from: 0
      },
      translateY: {
        from: 10
      },
      duration: 800,
      ease: "outExpo"
    }, 80).add(eq('[data-slot="financial-trends-chart-total-label"]'), {
      opacity: {
        from: 0
      },
      translateY: {
        from: 4
      },
      duration: 500,
      ease: "outQuad"
    }, 160).add(r, {
      total: [0, 1],
      duration: 1500,
      ease: "outExpo",
      onUpdate: n
    }, 180).add(eq('[data-slot="chart-segmented-control"]'), {
      opacity: {
        from: 0
      },
      translateX: {
        from: 8
      },
      duration: 600,
      ease: "outQuad"
    }, 220).add(eq('[data-slot="financial-trends-chart-legend-item"]'), {
      opacity: {
        from: 0
      },
      translateX: {
        from: -6
      },
      duration: 500,
      ease: "outQuad",
      delay: (0, S.f)(80),
      onComplete: (0, el.S)("opacity", "transform")
    }, 280).add(eq('[data-slot="financial-trends-chart-tick"]'), {
      opacity: {
        from: 0
      },
      translateY: {
        from: 4
      },
      duration: 500,
      ease: "outQuad",
      delay: (0, S.f)(50, {
        from: "last"
      })
    }, 320);
    let h = a.map(e => (Number(e.dataset.col) * (32 / l) + Number(e.dataset.k)) * 9);
    a.length && e.add(a, {
      opacity: {
        from: 0
      },
      duration: 320,
      ease: "outQuad",
      delay: (e, t) => h[t ?? 0] ?? 0,
      onComplete: (0, el.S)("opacity")
    }, 300);
    let c = s.map(e => Math.min(26 * Number(e.dataset.col) + 24 * Number(e.dataset.k), 1100));
    return s.length && e.add(s, {
      fill: {
        from: o
      },
      duration: 300,
      ease: "outQuad",
      delay: (e, t) => c[t ?? 0] ?? 0,
      onComplete: (0, el.S)("fill")
    }, 560), e.add(eq('[data-slot="financial-trends-chart-axis-label"] > span'), {
      opacity: {
        from: 0
      },
      translateY: {
        from: 4
      },
      duration: 500,
      ease: "outQuad",
      delay: (0, S.f)(40)
    }, 760), eH.current && e.add(eH.current, {
      scaleY: {
        from: 0
      },
      duration: 700,
      ease: "outExpo"
    }, u), eV.current && e.add(eV.current, {
      opacity: {
        from: 0
      },
      translateY: {
        from: 6
      },
      scale: {
        from: .94
      },
      duration: 500,
      ease: "outBack(1.6)"
    }, u + 250), i.length && e.add(r, {
      tip: [0, 1],
      duration: 900,
      ease: "outExpo",
      onUpdate: n
    }, u + 250), () => {
      t && (t.textContent = e$.current.totalText), i.forEach(e => e.textContent = ev(Number(e.dataset.value)));
    };
  });
  let eZ = T.useRef({
      key: et,
      xs: Q,
      states: Z.map(e => Array.from({
        length: 15
      }, (t, i) => e1(e, i))),
      width: q
    }),
    eK = T.useRef([]);
  (0, el.u)(() => {
    let e = eZ.current,
      t = Z.map(e => Array.from({
        length: 15
      }, (t, i) => e1(e, i)));
    if (eZ.current = {
      key: et,
      xs: Q,
      states: t,
      width: q
    }, e.key === et || eN) return;
    if (eK.current.forEach(e => e.cancel()), eK.current = [], e.width === q) for (let t of eq('[data-slot="financial-trends-chart-column"]')) {
      let i = Number(t.dataset.col),
        r = e.xs[i];
      if (void 0 === r) {
        eK.current.push((0, w.H)(t, {
          opacity: [0, 1],
          duration: 400,
          ease: "outQuad",
          onComplete: (0, el.S)("opacity")
        }));
        continue;
      }
      let n = r - Q[i] + E.f.get(t, "translateX", !1);
      Math.abs(n) > .01 && eK.current.push((0, w.H)(t, {
        translateX: [n, 0],
        duration: 600,
        delay: 6 * i,
        ease: "outExpo",
        onComplete: (0, el.S)("transform")
      }));
    }
    let i = [0, 1, 2].map(eY);
    for (let r of eq(eO)) {
      let n = Number(r.dataset.col),
        a = Number(r.dataset.k),
        s = t[n]?.[a] ?? 0,
        o = e.states[n]?.[a] ?? 0,
        l = r.style.fill || i[o];
      if (!r.style.fill && o === s) continue;
      let u = 10 * n + (s > 0 ? a : 14 - a) * 22;
      eP.set(r, {
        fill: l
      }), eK.current.push((0, w.H)(r, {
        fill: [l, i[s]],
        duration: 320,
        delay: u,
        ease: "outQuad",
        onComplete: (0, el.S)("fill")
      }));
    }
  }, [et, q, eN]), T.useEffect(() => () => {
    eK.current.forEach(e => e.cancel());
  }, []);
  let eQ = T.useRef({
    markerX: eg,
    tipLeft: eC,
    tipTop: eR,
    flipped: eA,
    width: q
  });
  (0, el.u)(() => {
    let e = eQ.current;
    if (eQ.current = {
      markerX: eg,
      tipLeft: eC,
      tipTop: eR,
      flipped: eA,
      width: q
    }, eN || e.width !== q) return;
    let t = eH.current;
    t && e.markerX !== eg && (0, w.H)(t, {
      translateX: [e.markerX - eg + E.f.get(t, "translateX", !1), 0],
      duration: 450,
      ease: "outExpo",
      onComplete: (0, el.S)("transform")
    });
    let i = eV.current;
    i && (e.flipped !== eA ? (0, w.H)(i, {
      opacity: [0, 1],
      scale: [.94, 1],
      duration: 300,
      ease: "outQuad",
      onComplete: (0, el.S)("opacity", "transform")
    }) : (e.tipLeft !== eC || e.tipTop !== eR) && (0, w.H)(i, {
      translateX: [e.tipLeft - eC + E.f.get(i, "translateX", !1), 0],
      translateY: [e.tipTop - eR + E.f.get(i, "translateY", !1), 0],
      duration: 450,
      ease: "outExpo",
      onComplete: (0, el.S)("transform")
    }));
  }, [eg, eC, eR, eA, q, eN]);
  let e2 = T.useRef({
    ticksKey: ei,
    labelsKey: er
  });
  (0, el.u)(() => {
    let e = e2.current;
    if (e2.current = {
      ticksKey: ei,
      labelsKey: er
    }, eN) return;
    let t = eq('[data-slot="financial-trends-chart-tick"]'),
      i = eq('[data-slot="financial-trends-chart-axis-label"] > span');
    e.ticksKey !== ei && t.length && (0, w.H)(t, {
      opacity: [0, 1],
      translateY: [4, 0],
      duration: 450,
      delay: (0, S.f)(35, {
        from: "last"
      }),
      ease: "outQuad",
      onComplete: (0, el.S)("opacity", "transform")
    }), e.labelsKey !== er && i.length && (0, w.H)(i, {
      opacity: [0, 1],
      translateY: [4, 0],
      duration: 450,
      delay: (0, S.f)(30),
      ease: "outQuad",
      onComplete: (0, el.S)("opacity", "transform")
    });
  }, [ei, er, eN]);
  let e4 = e => {
      O && j(Math.min(Math.max(e, 0), O - 1));
    },
    e6 = e => {
      let t = e.currentTarget,
        i = t.getBoundingClientRect(),
        r = i.width / (t.offsetWidth || i.width || 1) || 1,
        n = (e.clientX - i.left) / r;
      return O > 1 && J > 0 ? Math.min(O - 1, Math.max(0, Math.round((n - K / 2) / J))) : 0;
    },
    e8 = e => _ ? _(e) : (0, ef.$)(e, {
      locale: g,
      currency: v,
      maximumFractionDigits: 2
    });
  return (0, M.jsxs)(R.f, {
    ref: eL,
    role: "group",
    "aria-label": e,
    className: (0, A.f)("w-full gap-0 rounded-2xl bg-surface-disable p-0.5 shadow-[0_1px_2px_rgb(40_40_40/0.08),0_0_0_1px_var(--border-soft)]", b),
    ...P,
    children: [(0, M.jsxs)("div", {
      className: "flex items-center justify-between gap-4 p-3",
      children: [(0, M.jsx)("p", {
        "data-slot": "financial-trends-chart-heading",
        className: "typo-heading-01-semibold -my-0.5 min-w-0 truncate py-0.5 text-fg-loud",
        children: e
      }), (0, M.jsx)(C, {
        size: "icon",
        "aria-label": "More options",
        onClick: m,
        children: (0, M.jsx)(N, {})
      })]
    }), (0, M.jsxs)("div", {
      "data-slot": "financial-trends-chart-panel",
      className: "flex flex-col gap-6 overflow-hidden rounded-[14px] bg-surface-white p-4 shadow-[0_1px_2px_rgb(40_40_40/0.08),0_0_0_1px_var(--border-soft)]",
      children: [(0, M.jsxs)("div", {
        className: "flex flex-wrap items-center gap-x-6 gap-y-4",
        children: [(0, M.jsxs)("div", {
          className: "flex min-w-0 flex-[1_0_auto] flex-col items-start gap-3",
          children: [(0, M.jsx)("p", {
            "data-slot": "financial-trends-chart-total-label",
            className: "typo-label-02-medium hug-w -my-0.5 max-w-full truncate py-0.5 text-fg-soft",
            children: t
          }), (0, M.jsx)("p", {
            ref: eI,
            className: "typo-heading-03-semibold hug-w whitespace-nowrap text-fg-loud",
            children: eX
          })]
        }), D.length > 1 && (0, M.jsx)(ec, {
          "aria-label": "Period",
          variant: "rounded",
          size: "fit",
          value: k?.value,
          onValueChange: e => {
            if (e === I) return;
            let t = D.find(t => t.value === e);
            if (!t) return;
            let i = B[es]?.start,
              r = e0(t.data),
              n = void 0 !== i ? r.findIndex(e => i >= e.start && i < e.end) : -1;
            ea(null), j(n >= 0 ? n : Math.max(0, r.length - 1)), U(e);
          },
          items: D.map(e => ({
            value: e.value,
            label: e.label
          })),
          className: `shrink-0 [&_[data-slot=chart-segmented-control-item]]:focus-visible:ring-primary-blue-500/40 ${eh}`
        })]
      }), (0, M.jsx)("div", {
        role: "group",
        "aria-label": "Series",
        className: "flex flex-wrap items-center gap-3 py-1",
        children: ej.map(e => {
          let t = G.includes(e.key);
          return (0, M.jsxs)("button", {
            type: "button",
            "data-slot": "financial-trends-chart-legend-item",
            "aria-pressed": !t,
            onClick: t => ((e, t) => {
              if (G.includes(e)) return void H(G.filter(t => t !== e));
              if (eb.length <= 1) {
                eN || (0, w.H)(t, {
                  translateX: [0, -4, 4, -3, 3, 0],
                  duration: 400,
                  ease: "outQuad",
                  onComplete: (0, el.S)("transform")
                });
                return;
              }
              W(null), H([...G, e]);
            })(e.key, t.currentTarget),
            onPointerEnter: () => !t && W(e.key),
            onPointerLeave: () => W(null),
            onFocus: i => {
              !t && i.currentTarget.matches(":focus-visible") && W(e.key);
            },
            onBlur: () => W(null),
            className: (0, A.f)("flex cursor-pointer items-center gap-1.5 rounded-md outline-none transition-opacity duration-200 focus-visible:ring-2", eF, t && "opacity-40"),
            children: [(0, M.jsx)(eD, {
              size: 10,
              className: e.swatch
            }), (0, M.jsx)("span", {
              className: "typo-label-02-medium hug-w whitespace-nowrap text-fg-normal",
              children: ey(e.key)
            })]
          }, e.key);
        })
      }), (0, M.jsxs)("div", {
        className: "flex items-start gap-3",
        children: [(0, M.jsxs)("div", {
          "aria-hidden": !0,
          className: "relative hug-w min-w-[35px] shrink-0",
          style: {
            height: 222
          },
          children: [Y.map((e, t) => (0, M.jsx)("span", {
            "data-slot": "financial-trends-chart-tick",
            className: "typo-label-02-regular absolute left-0 whitespace-nowrap text-fg-soft",
            style: {
              top: Math.round(Math.min(Math.max(222 - t * (15 / Math.max(1, Y.length - 1)) * 15 + 1.5 - 7, 0), 208))
            },
            children: e8(e)
          }, e)), (0, M.jsx)("span", {
            className: "typo-label-02-regular invisible block whitespace-nowrap",
            children: e8(Y[Y.length - 1] ?? 0)
          })]
        }), (0, M.jsxs)("div", {
          className: "flex min-w-0 flex-1 flex-col gap-4",
          children: [(0, M.jsxs)("div", {
            ref: X,
            "data-slot": "financial-trends-chart-plot",
            className: "relative",
            style: {
              height: 222
            },
            children: [(0, M.jsxs)("svg", {
              "aria-hidden": !0,
              className: "pointer-events-none absolute inset-0 size-full overflow-visible",
              children: [(0, M.jsx)("defs", {
                children: (0, M.jsxs)("linearGradient", {
                  id: `${eW}-marker`,
                  gradientUnits: "userSpaceOnUse",
                  x1: "0",
                  y1: "0",
                  x2: "0",
                  y2: 222,
                  children: [(0, M.jsx)("stop", {
                    offset: "0",
                    style: {
                      stopColor: "var(--fg-loud)",
                      stopOpacity: .02
                    }
                  }), (0, M.jsx)("stop", {
                    offset: "0.5",
                    style: {
                      stopColor: "var(--fg-loud)",
                      stopOpacity: 1
                    }
                  }), (0, M.jsx)("stop", {
                    offset: "1",
                    style: {
                      stopColor: "var(--fg-loud)",
                      stopOpacity: .02
                    }
                  })]
                })
              }), Z.map((e, t) => (0, M.jsx)("g", {
                transform: `translate(${Q[t]} 0)`,
                children: (0, M.jsx)("g", {
                  "data-slot": "financial-trends-chart-column",
                  "data-col": t,
                  children: Array.from({
                    length: 15
                  }, (i, r) => {
                    let n = e1(e, r),
                      a = 2 === n ? "outflow" : 1 === n ? "inflow" : null;
                    return (0, M.jsx)("rect", {
                      "data-slot": "financial-trends-chart-cell",
                      "data-col": t,
                      "data-k": r,
                      "data-state": n,
                      x: 0,
                      y: 222 - (r + 1) * 15 + 3,
                      width: K,
                      height: 12,
                      rx: Math.min(3, K / 4),
                      className: (0, A.f)(eB[n], "transition-opacity duration-200", V && a && a !== V && "opacity-35")
                    }, r);
                  })
                })
              }, t)), ed && (0, M.jsx)("g", {
                transform: `translate(${eg} 0)`,
                children: (0, M.jsx)("g", {
                  ref: eH,
                  "data-slot": "financial-trends-chart-marker",
                  className: "origin-top [transform-box:fill-box]",
                  children: (0, M.jsx)("line", {
                    x1: 0,
                    x2: 0,
                    y1: 0,
                    y2: 222,
                    stroke: `url(#${eW}-marker)`,
                    strokeWidth: 1,
                    ...ek
                  })
                })
              })]
            }), eM && (0, M.jsx)("div", {
              ref: eV,
              "aria-hidden": !0,
              "data-slot": "financial-trends-chart-tooltip",
              className: (0, A.f)("pointer-events-none absolute z-10 flex flex-col gap-1.5 overflow-hidden rounded-[8px] bg-surface-popup px-2.5 py-1.5 whitespace-nowrap", "shadow-[0_0_0_1px_var(--border-sub),0_2px_4px_rgb(0_0_0/0.3),0_4px_16px_rgb(0_0_0/0.4)]"),
              style: {
                left: eC,
                top: eR
              },
              children: (0, M.jsx)(eU, {
                date: eM.date,
                rows: eM.rows,
                format: ev,
                counting: !0
              })
            }), eM && (0, M.jsx)("span", {
              ref: ew,
              "aria-hidden": !0,
              className: "pointer-events-none invisible absolute top-0 left-0 flex flex-col gap-1.5 whitespace-nowrap",
              children: (0, M.jsx)(eU, {
                date: eM.date,
                rows: eM.rows,
                format: ev
              })
            }), (0, M.jsx)("div", {
              role: "slider",
              tabIndex: O ? 0 : -1,
              "aria-label": `${e}: by column`,
              "aria-orientation": "horizontal",
              "aria-valuemin": 1,
              "aria-valuemax": Math.max(1, O),
              "aria-valuenow": es + 1,
              "aria-valuetext": F[es] ? `${ex(es)}: ${i.toLowerCase()} ${ev(F[es].inflow)}, ${r.toLowerCase()} ${ev(F[es].outflow)}` : "",
              "data-slot": "financial-trends-chart-scrubber",
              onPointerMove: e => ea(e6(e)),
              onPointerLeave: () => ea(null),
              onPointerUp: e => {
                0 === e.button && e4(e6(e));
              },
              onKeyDown: e => {
                let t = Math.max(1, Math.round(O / 8)),
                  i = {
                    ArrowRight: es + 1,
                    ArrowUp: es + 1,
                    ArrowLeft: es - 1,
                    ArrowDown: es - 1,
                    PageUp: es + t,
                    PageDown: es - t,
                    Home: 0,
                    End: O - 1
                  }[e.key];
                void 0 !== i && O && (e.preventDefault(), ea(null), e4(i));
              },
              className: (0, A.f)("absolute -inset-1 cursor-pointer touch-pan-y rounded-lg outline-none focus-visible:ring-2", eF)
            })]
          }), (0, M.jsx)("div", {
            "aria-hidden": !0,
            className: "relative h-3.5",
            children: ee.map(e => (0, M.jsx)("span", {
              "data-slot": "financial-trends-chart-axis-label",
              className: "absolute top-0",
              style: {
                left: e.x
              },
              children: (0, M.jsx)("span", {
                className: "typo-label-02-regular block -translate-x-1/2 whitespace-nowrap text-fg-soft",
                children: e.text
              })
            }, e.key))
          })]
        })]
      })]
    })]
  });
}
var eP = eP,
  e4 = IconPathsUI,
  e6 = IconComponentUI;
function e8({
  value: e,
  format: t,
  valueRef: i,
  valueClassName: r,
  upIsGood: n = !0,
  className: a,
  ...s
}) {
  let o = e < 0;
  return (0, M.jsxs)("span", {
    "data-slot": "chart-change-badge",
    className: (0, A.f)("flex shrink-0 items-center gap-1 rounded-full px-2.5 py-1.5 transition-colors duration-300 motion-reduce:transition-none", (n ? o : !o) ? "bg-error-50 text-error-500" : "bg-primary-green-50 text-primary-green-500", a),
    ...s,
    children: [(0, M.jsx)(o ? L : P, {
      className: "shrink-0"
    }), (0, M.jsx)("span", {
      className: "sr-only",
      children: o ? "Down" : "Up"
    }), (0, M.jsx)("span", {
      ref: i,
      className: (0, A.f)("typo-label-01-medium hug-w", r),
      children: t(e)
    })]
  });
}
let e9 = 937 / 108,
  e7 = "opacity-35",
  te = ["purple", "blue", "orange", "green", "yellow"],
  tt = {
    purple: ["fill-primary-purple-100", "fill-primary-purple-200", "fill-primary-purple-300", "fill-primary-purple-400", "fill-primary-purple-500"],
    blue: ["fill-primary-blue-100", "fill-primary-blue-200", "fill-primary-blue-300", "fill-primary-blue-400", "fill-primary-blue-500"],
    orange: ["fill-primary-orange-100", "fill-primary-orange-200", "fill-primary-orange-300", "fill-primary-orange-400", "fill-primary-orange-500"],
    green: ["fill-primary-green-100", "fill-primary-green-200", "fill-primary-green-300", "fill-primary-green-400", "fill-primary-green-500"],
    yellow: ["fill-primary-yellow-100", "fill-primary-yellow-100", "fill-primary-yellow-300", "fill-primary-yellow-400", "fill-primary-yellow-500"]
  },
  ti = [{
    key: "rent-utilities",
    label: "Rent & Utilities",
    color: "purple",
    items: [{
      label: "Rent",
      amount: 820
    }, {
      label: "Utilities",
      amount: 585.3
    }, {
      label: "Repairs",
      amount: 644.7
    }]
  }, {
    key: "groceries",
    label: "Groceries",
    color: "blue",
    items: [{
      label: "Supermarket",
      amount: 582.1
    }, {
      label: "Fresh market",
      amount: 465.4
    }, {
      label: "Delivery",
      amount: 464.9
    }]
  }, {
    key: "subscription",
    label: "Subscription",
    color: "orange",
    items: [{
      label: "Software",
      amount: 463.6
    }, {
      label: "Gym membership",
      amount: 348.1
    }, {
      label: "Online courses",
      amount: 463.2
    }]
  }, {
    key: "saving-account",
    label: "Saving account",
    color: "green",
    items: [{
      label: "Emergency fund",
      amount: 470
    }, {
      label: "Holiday fund",
      amount: 470
    }, {
      label: "Retirement",
      amount: 587.51
    }]
  }],
  tr = e => Math.round(1e3 * e) / 1e3;
function tn(e, t) {
  let i = e.map(e => Math.max(0, e)),
    r = i.reduce((e, t) => e + t, 0),
    n = [0],
    a = 0;
  for (let e of i) a += e, n.push(r > 0 ? Math.round(a / r * t) : Math.round(n.length / i.length * t));
  if (n[n.length - 1] = t, i.filter(e => e > 0).length <= t) {
    for (let e = 0; e < i.length; e++) if (i[e] > 0 && !(n[e + 1] > n[e])) if (n[e + 1] < t) for (let t = e + 1; t < n.length - 1 && n[t] <= n[t - 1]; t++) n[t] = n[t - 1] + 1;else for (let t = e; t > 0 && n[t] >= n[t + 1]; t--) n[t] = n[t + 1] - 1;
  }
  return n;
}
function ta(e) {
  return Math.max(0, e.amount ?? (e.items ?? []).reduce((e, t) => e + Math.max(0, t.amount), 0));
}
function ts({
  label: e,
  value: t,
  change: i,
  changeLabel: r,
  money: n,
  whole: a,
  slot: s,
  upIsGood: o = !0
}) {
  let l = T.useRef(null),
    u = T.useRef(null);
  return (0, el.X)(l, t, n, {
    duration: 900
  }), (0, el.X)(u, i ?? 0, a, {
    duration: 700
  }), (0, M.jsxs)("div", {
    "data-slot": "category-breakdown-chart-figure",
    className: "flex min-w-[200px] flex-1 flex-col gap-2.5",
    children: [(0, M.jsx)("p", {
      className: "typo-label-03-medium -my-0.5 truncate py-0.5 text-fg-soft",
      children: e
    }), (0, M.jsxs)("div", {
      className: "flex flex-wrap items-center gap-x-3 gap-y-2",
      children: [(0, M.jsx)("p", {
        ref: l,
        "data-slot": `category-breakdown-chart-${s}`,
        className: "typo-heading-02-semibold hug-w whitespace-nowrap text-fg-loud",
        children: n(t)
      }), void 0 !== i && (0, M.jsxs)("div", {
        className: "flex h-6 items-center gap-2 whitespace-nowrap",
        children: [(0, M.jsx)(e8, {
          value: i,
          format: a,
          valueRef: u,
          upIsGood: o
        }), (0, M.jsx)("span", {
          "data-slot": "category-breakdown-chart-change-label",
          className: "typo-label-02-medium hug-w text-fg-soft",
          children: r
        })]
      })]
    })]
  });
}
function to({
  label: e,
  share: t,
  format: i,
  dim: r,
  hidden: n,
  left: a,
  maxWidth: s
}) {
  let o = T.useRef(null);
  return (0, el.X)(o, t, i, {
    duration: 700
  }), (0, M.jsxs)("span", {
    "aria-hidden": !0,
    "data-slot": "category-breakdown-chart-label",
    className: (0, A.f)("pointer-events-none absolute top-2 flex flex-col items-start gap-1 transition-opacity duration-300 motion-reduce:transition-none", n ? "opacity-0" : r && e7),
    style: {
      left: a,
      maxWidth: s
    },
    children: [(0, M.jsx)("span", {
      className: "typo-label-01-medium -my-0.5 max-w-full truncate py-0.5 text-fg-soft",
      children: e
    }), (0, M.jsx)("span", {
      ref: o,
      "data-slot": "category-breakdown-chart-share",
      className: "typo-label-02-medium hug-w whitespace-nowrap text-fg-loud",
      children: i(t)
    })]
  });
}
function tl({
  title: e = "Category Breakdown",
  revenueLabel: t = "Total revenue",
  revenue: i = 18645.16,
  previousRevenue: r = 17008.43,
  expensesLabel: n = "Monthly expenses",
  previousExpenses: a = 6021.37,
  changeLabel: s = "This month",
  categories: o = ti,
  category: l,
  defaultCategory: u = null,
  onCategoryChange: h,
  manageLabel: c = "Manage balance",
  onManageClick: d,
  locale: p = "en-US",
  currency: f = "USD",
  formatValue: m,
  revenueUpIsGood: g = !0,
  expensesUpIsGood: v = !0,
  className: x,
  ..._
}) {
  let y,
    b,
    C,
    N,
    P,
    L,
    [D, I] = (0, ep.f)({
      width: 940,
      height: 92
    }),
    U = I.width || 940,
    k = JSON.stringify(o.map(e => [e.key, e.label, e.amount, e.color, e.items?.map(e => [e.label, e.amount])])),
    {
      ticks: F,
      parts: O,
      bounds: B,
      pitch: z
    } = (y = Math.max(2, Math.round((U - 3) / e9) + 1), b = (U - 3) / (y - 1), N = tn(C = o.map(ta), y), P = [], L = [], o.forEach((e, t) => {
      var i;
      let r,
        n = N[t],
        a = N[t + 1],
        s = e.color ?? te[t % te.length],
        o = e.items?.length ? e.items : null,
        l = tn(o ? o.map(e => e.amount) : [1, 1, 1], a - n),
        u = (i = o ? o.length : 3, r = tt[s], i <= 1 ? [r[4]] : 2 === i ? [r[2], r[4]] : Array.from({
          length: i
        }, (e, t) => r[Math.round(4 * t / (i - 1))]));
      o || L.push({
        category: t,
        part: 0,
        start: n,
        end: a,
        label: e.label,
        amount: C[t]
      }), l.slice(0, -1).forEach((e, i) => {
        let r = l[i + 1];
        o && L.push({
          category: t,
          part: i,
          start: n + e,
          end: n + r,
          label: o[i].label,
          amount: Math.max(0, o[i].amount)
        });
        for (let a = n + e; a < n + r; a++) P.push({
          x: tr(a * b),
          category: t,
          part: o ? i : 0,
          shade: u[i],
          marker: a === n
        });
      });
    }), {
      count: y,
      pitch: b,
      ticks: P,
      parts: L,
      bounds: N
    }),
    j = o.map(ta),
    G = j.reduce((e, t) => e + t, 0),
    H = (0, ef.i)(j),
    [V, W] = eu({
      value: l,
      defaultValue: u,
      onChange: h
    }),
    X = o.findIndex(e => e.key === V),
    [$, q] = T.useState({
      part: -1,
      on: !1
    }),
    Y = e => q(t => null === e ? {
      ...t,
      on: !1
    } : {
      part: e,
      on: !0
    }),
    Z = $.part >= 0 && $.part < O.length ? $.part : null,
    K = $.on ? Z : null,
    J = null !== K ? O[K].category : X >= 0 ? X : null,
    Q = T.useCallback(e => m ? m(e) : (0, ef.q)(e, {
      locale: p,
      currency: f
    }), [m, p, f]),
    ee = T.useCallback(e => m ? m(Math.abs(e)) : (0, ef.q)(Math.abs(e), {
      locale: p,
      currency: f,
      maximumFractionDigits: 0
    }), [m, p, f]),
    et = T.useCallback(e => (0, ef.Z)(e, {
      locale: p,
      maximumFractionDigits: 0
    }), [p]),
    ei = T.useCallback(e => (0, ef.Z)(e, {
      locale: p,
      maximumFractionDigits: 1
    }), [p]),
    er = null !== Z ? O[Z] : void 0,
    en = er ? o[er.category] : void 0,
    ea = er && en ? {
      date: en.items?.length ? `${en.label} \xb7 ${er.label}` : en.label,
      value: Q(er.amount),
      share: `${ei(G > 0 ? er.amount / G * 100 : 0)} of ${n.toLowerCase()}`
    } : void 0,
    [es, eo] = (0, ep.f)({
      width: 150,
      height: 60
    }),
    eh = eo.width + 20,
    ec = eo.height + 12,
    ed = Math.round(Math.min(Math.max((er ? (er.start + er.end - 1) / 2 * z + 1.5 : 0) - eh / 2, 0), Math.max(0, U - eh))),
    em = o.map((e, t) => {
      let i = Math.round(B[t] * z + 11),
        r = Math.max(0, Math.floor((t < o.length - 1 ? B[t + 1] * z : U + 8) - 8 - i));
      return {
        left: i,
        maxWidth: r,
        hidden: B[t + 1] <= B[t] || r < 28
      };
    }),
    eg = (0, el.p)(),
    ev = T.useRef(null),
    ex = T.useRef(null),
    e_ = T.useRef(null),
    ey = e => Array.from(ev.current?.querySelectorAll(e) ?? []),
    eb = T.useRef({
      revenue: i,
      expenses: G,
      shares: H
    });
  (0, el.u)(() => {
    eb.current = {
      revenue: i,
      expenses: G,
      shares: H
    };
  }), (0, el.X)(e_, er?.amount ?? 0, Q, {
    duration: 400
  }), (0, el.x)(ev, e => {
    let t = {
        t: 0
      },
      i = ey('[data-slot="category-breakdown-chart-revenue"], [data-slot="category-breakdown-chart-expenses"]'),
      r = ey('[data-slot="category-breakdown-chart-share"]'),
      n = () => {
        let {
          revenue: e,
          expenses: n,
          shares: a
        } = eb.current;
        i.forEach((i, r) => i.textContent = Q((0 === r ? e : n) * t.t)), r.forEach((e, i) => e.textContent = et((a[i] ?? 0) * t.t));
      };
    n();
    let a = ey('[data-slot="category-breakdown-chart-tick"]'),
      s = a.filter(e => e.hasAttribute("data-marker")),
      o = a.filter(e => !e.hasAttribute("data-marker")),
      l = e => 300 + 6 * Number(e.getAttribute("data-index")),
      u = ey('[data-slot="category-breakdown-chart-label"]');
    e.add(t, {
      t: [0, 1],
      duration: 1600,
      ease: "outExpo",
      onUpdate: n
    }, 0).add(ey('[data-slot="chart-change-badge"]'), {
      opacity: {
        from: 0
      },
      scale: {
        from: .6
      },
      duration: 600,
      ease: "outBack(2)",
      delay: (0, S.f)(120)
    }, 250).add(ey('[data-slot="category-breakdown-chart-change-label"]'), {
      opacity: {
        from: 0
      },
      translateX: {
        from: -4
      },
      duration: 500,
      ease: "outQuad",
      delay: (0, S.f)(120)
    }, 350).add(ey('[data-slot="category-breakdown-chart-divider"]'), {
      scaleX: {
        from: 0
      },
      duration: 900,
      ease: "outExpo"
    }, 150);
    let h = ey('[data-slot="category-breakdown-chart-manage"]');
    return h.length && e.add(h, {
      opacity: {
        from: 0
      },
      translateY: {
        from: 4
      },
      duration: 500,
      ease: "outQuad",
      onComplete: (0, el.S)("opacity", "transform")
    }, 200), o.forEach(t => e.add(t, {
      scaleY: {
        from: 0
      },
      duration: 700,
      ease: "outExpo"
    }, l(t))), s.forEach(t => {
      e.add(t, {
        scaleY: {
          from: 0
        },
        duration: 900,
        ease: "outBack(1.4)"
      }, l(t));
      let i = u[Number(t.getAttribute("data-category"))];
      i && e.add(i, {
        opacity: {
          from: 0
        },
        translateX: {
          from: -6
        },
        duration: 500,
        ease: "outQuad",
        onComplete: (0, el.S)("opacity", "transform")
      }, l(t) + 120);
    }), () => {
      t.t = 1, n();
    };
  });
  let eM = T.useRef({
    key: k,
    width: U,
    markers: F.map(e => e.marker),
    lefts: em.map(e => e.left)
  });
  (0, el.u)(() => {
    let e = eM.current,
      t = F.map(e => e.marker),
      i = em.map(e => e.left);
    eM.current = {
      key: k,
      width: U,
      markers: t,
      lefts: i
    }, eg || e.key === k || e.width !== U || e.markers.length !== t.length || (ey('[data-slot="category-breakdown-chart-tick"]').forEach((i, r) => {
      if (e.markers[r] === t[r]) return;
      let n = e.markers[r] ? 92 / 44 : 44 / 92,
        a = i.querySelector('[data-slot="category-breakdown-chart-lift"]');
      a && (eP.set(a, {
        scaleY: n
      }), (0, w.H)(a, {
        scaleY: [n, 1],
        duration: 650,
        ease: t[r] ? "outBack(1.6)" : "outExpo",
        onComplete: (0, el.S)("transform")
      }));
    }), ey('[data-slot="category-breakdown-chart-label"]').forEach((t, r) => {
      let n = (e.lefts[r] ?? i[r]) - i[r];
      n && (0, w.H)(t, {
        translateX: [n + Number(E.f.get(t, "translateX", !1)), 0],
        duration: 700,
        ease: "outExpo",
        onComplete: (0, el.S)("transform")
      });
    }));
  }, [k, U, eg]);
  let ew = T.useRef([]),
    eS = T.useRef(null),
    eE = null !== K ? {
      start: O[K].start,
      end: O[K].end
    } : null,
    eT = eE ? `${eE.start}-${eE.end}` : "";
  (0, el.u)(() => {
    let e = eS.current;
    eS.current = eE;
    let t = ey('[data-slot="category-breakdown-chart-lift"]'),
      i = e => e ? t.slice(e.start, e.end).filter((t, i) => !F[e.start + i]?.marker) : [],
      r = i(eE),
      n = i(e).filter(e => !r.includes(e));
    for (let e of ew.current) e.pause();
    ew.current = [];
    let a = 54 / 44;
    if (eg) {
      n.length && eP.set(n, {
        scaleY: 1
      }), r.length && eP.set(r, {
        scaleY: a
      });
      return;
    }
    n.length && ew.current.push((0, w.H)(n, {
      scaleY: 1,
      duration: 300,
      ease: "outQuad"
    })), r.length && ew.current.push((0, w.H)(r, {
      scaleY: a,
      duration: 450,
      ease: "outBack(2)",
      delay: (0, S.f)(18, {
        from: "center"
      })
    }));
  }, [eT, eg]);
  let eA = T.useRef({
    shown: null !== K,
    left: ed,
    width: U
  });
  (0, el.u)(() => {
    let e = eA.current,
      t = null !== K;
    eA.current = {
      shown: t,
      left: ed,
      width: U
    };
    let i = ex.current;
    if (i && !eg) {
      if (e.shown !== t) {
        let e = "" === i.style.opacity ? +!t : Number(i.style.opacity);
        (0, w.H)(i, {
          opacity: [e, +!!t],
          scale: t ? [.94, 1] : [1, .97],
          translateY: t ? [4, 0] : [0, 2],
          duration: t ? 320 : 180,
          ease: t ? "outBack(1.6)" : "outQuad",
          onComplete: (0, el.S)("opacity", "transform")
        });
        return;
      }
      t && e.left !== ed && e.width === U && (0, w.H)(i, {
        translateX: [e.left - ed + Number(E.f.get(i, "translateX", !1)), 0],
        duration: 380,
        ease: "outExpo",
        onComplete: (0, el.S)("transform")
      });
    }
  }, [K, ed, U, eg]);
  let eC = e => {
      let t = e.currentTarget,
        i = t.getBoundingClientRect(),
        r = i.width / (t.offsetWidth || i.width || 1) || 1,
        n = (e.clientX - i.left) / r,
        a = z > 0 ? Math.min(F.length - 1, Math.max(0, Math.round((n - 1.5) / z))) : 0;
      return Math.max(0, O.findIndex(e => a >= e.start && a < e.end));
    },
    eR = Math.max(0, O.findIndex(e => e.category === (X >= 0 ? X : 0))),
    eN = e => {
      if (null === e || !O[e]) return;
      let t = o[O[e].category]?.key ?? null;
      W(t === V ? null : t);
    };
  return (0, M.jsxs)(R.f, {
    ref: ev,
    role: "group",
    "aria-label": e,
    className: (0, A.f)("w-full", x),
    ..._,
    children: [(0, M.jsxs)("div", {
      className: "flex flex-wrap items-center gap-x-6 gap-y-4",
      children: [(0, M.jsx)(ts, {
        label: t,
        value: i,
        change: void 0 !== r ? i - r : void 0,
        changeLabel: s,
        money: Q,
        whole: ee,
        slot: "revenue",
        upIsGood: g
      }), (0, M.jsx)(ts, {
        label: n,
        value: G,
        change: void 0 !== a ? G - a : void 0,
        changeLabel: s,
        money: Q,
        whole: ee,
        slot: "expenses",
        upIsGood: v
      }), c && (0, M.jsx)("span", {
        "data-slot": "category-breakdown-chart-manage",
        className: "flex shrink-0 p-px",
        children: (0, M.jsxs)("button", {
          type: "button",
          onClick: d,
          className: "inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-md py-2 pl-1.5 text-xs leading-none text-white/85 outline-none transition-colors hover:text-white focus-visible:ring-2 focus-visible:ring-[#2C4CFD]",
          children: [c, (0, M.jsx)(e6.f, {
            icon: e4.h,
            size: 14
          })]
        })
      })]
    }), (0, M.jsx)("div", {
      "aria-hidden": !0,
      "data-slot": "category-breakdown-chart-divider",
      className: "h-px origin-left bg-border-soft"
    }), (0, M.jsxs)("div", {
      ref: D,
      role: "slider",
      tabIndex: 0,
      "aria-label": `${n} by category`,
      "aria-orientation": "horizontal",
      "aria-valuemin": 1,
      "aria-valuemax": Math.max(1, O.length),
      "aria-valuenow": (K ?? eR) + 1,
      "aria-valuetext": (e => {
        let t = O[e],
          i = t ? o[t.category] : void 0;
        if (!t || !i) return "";
        let r = i.items?.length ? `${i.label}, ${t.label}` : i.label;
        return `${r}: ${Q(t.amount)}, ${ei(G > 0 ? t.amount / G * 100 : 0)} of ${n.toLowerCase()}`;
      })(K ?? eR),
      "data-slot": "category-breakdown-chart-meter",
      onPointerMove: e => Y(eC(e)),
      onPointerLeave: () => Y(null),
      onPointerDown: e => Y(eC(e)),
      onPointerUp: e => {
        0 === e.button && eN(eC(e));
      },
      onFocus: e => {
        e.currentTarget.matches(":focus-visible") && Y(eR);
      },
      onBlur: () => Y(null),
      onKeyDown: e => {
        let t = K ?? eR,
          i = {
            ArrowRight: t + 1,
            ArrowUp: t + 1,
            ArrowLeft: t - 1,
            ArrowDown: t - 1,
            Home: 0,
            End: O.length - 1
          }[e.key];
        if ("Escape" === e.key) {
          Y(null), null !== V && W(null);
          return;
        }
        if ("Enter" === e.key || " " === e.key) {
          e.preventDefault(), Y(t), eN(t);
          return;
        }
        void 0 !== i && O.length && (e.preventDefault(), Y(Math.min(O.length - 1, Math.max(0, i))));
      },
      className: (0, A.f)("relative shrink-0 cursor-pointer touch-pan-y rounded-md outline-none focus-visible:ring-2", "focus-visible:ring-primary-blue-500/40"),
      style: {
        height: 92
      },
      children: [(0, M.jsx)("svg", {
        "aria-hidden": !0,
        className: "pointer-events-none absolute inset-0 size-full overflow-visible",
        children: F.map((e, t) => {
          let i = e.marker ? 92 : 44,
            r = 92 - i;
          return (0, M.jsx)("g", {
            "data-slot": "category-breakdown-chart-tick",
            "data-index": t,
            "data-category": e.category,
            "data-marker": e.marker || void 0,
            className: (0, A.f)("origin-bottom transition-opacity duration-300 motion-reduce:transition-none [transform-box:fill-box]", null !== J && e.category !== J && e7),
            children: (0, M.jsxs)("g", {
              "data-slot": "category-breakdown-chart-lift",
              className: "origin-bottom [transform-box:fill-box]",
              children: [(0, M.jsx)("rect", {
                x: tr(e.x - 1),
                y: r - 1,
                width: 5,
                height: i + 2,
                rx: 2.5,
                className: (0, A.f)("transition-[fill] duration-500 motion-reduce:transition-none", e.shade)
              }), (0, M.jsx)("rect", {
                x: e.x,
                y: r,
                width: 3,
                height: i,
                rx: 1.5,
                fill: "#fff",
                fillOpacity: .19
              })]
            })
          }, t);
        })
      }), o.map((e, t) => (0, M.jsx)(to, {
        label: e.label,
        share: H[t] ?? 0,
        format: et,
        dim: null !== J && J !== t,
        hidden: em[t].hidden,
        left: em[t].left,
        maxWidth: em[t].maxWidth
      }, e.key)), ea && (0, M.jsxs)("div", {
        ref: ex,
        "aria-hidden": !0,
        "data-slot": "category-breakdown-chart-tooltip",
        className: (0, A.f)("pointer-events-none absolute z-10 flex flex-col items-start gap-1.5 overflow-hidden rounded-[8px] bg-surface-popup px-2.5 py-1.5 whitespace-nowrap", "shadow-[0_0_0_1px_var(--border-sub),0_2px_4px_rgb(0_0_0/0.3),0_4px_16px_rgb(0_0_0/0.4)]", null !== K ? "opacity-100" : "opacity-0"),
        style: {
          left: ed,
          top: 30 - ec
        },
        children: [(0, M.jsx)("span", {
          className: "typo-label-01-regular hug-w text-fg-soft",
          children: ea.date
        }), (0, M.jsx)("span", {
          ref: e_,
          className: "typo-label-02-medium hug-w text-fg-loud",
          children: ea.value
        }), (0, M.jsx)("span", {
          className: "typo-label-01-regular hug-w text-fg-soft",
          children: ea.share
        })]
      }), ea && (0, M.jsxs)("span", {
        ref: es,
        "aria-hidden": !0,
        className: "pointer-events-none invisible absolute top-0 left-0 flex flex-col items-start gap-1.5 whitespace-nowrap",
        children: [(0, M.jsx)("span", {
          className: "typo-label-01-regular hug-w text-fg-soft",
          children: ea.date
        }), (0, M.jsx)("span", {
          className: "typo-label-02-medium hug-w text-fg-loud",
          children: ea.value
        }), (0, M.jsx)("span", {
          className: "typo-label-01-regular hug-w text-fg-soft",
          children: ea.share
        })]
      })]
    })]
  });
}
let tu = "en-US",
  th = Date.UTC(2026, 11, 8),
  tc = e => (0, ef.d)(Math.round(e), {
    locale: tu
  }),
  td = e => (0, ef.d)(e, {
    locale: tu,
    notation: "compact"
  }),
  tp = e => new Date(e).toISOString().slice(0, 10),
  tf = e => new Intl.DateTimeFormat(tu, {
    month: "short",
    day: "numeric",
    timeZone: "UTC"
  }).format(e),
  tm = [.14, .27, .34, .25],
  tg = (h = ev(4242), Array.from({
    length: 365
  }, (e, t) => {
    let i,
      r,
      n,
      a = th - (365 - t) * 864e5;
    return {
      time: a,
      ...{
        blocked: Math.round((1400 + 900 * (i = Math.min(1, Math.max(0, (a - (th - 31536e6)) / 31536e6)))) * (n = 0 === (r = new Date(a).getUTCDay()) || 6 === r ? .72 : 1) * (.75 + .5 * h()) * (.06 > h() ? 1.7 : 1)),
        cleared: Math.round((520 - 140 * i) * n * (.7 + .6 * h()))
      }
    };
  })),
  tv = (e, t, i, r) => ({
    date: e,
    ...(r ? {
      end: r
    } : {}),
    outflow: t,
    inflow: i
  }),
  tx = (c = ev(77), d = tg.slice(-7).flatMap(e => tm.map((t, i) => {
    let r = .85 + .3 * c();
    return tv(new Date(e.time + 6 * i * 36e5).toISOString().replace(".000Z", "Z"), Math.round(e.blocked * t * r), Math.round(e.cleared * t * (.85 + .3 * c())));
  })), p = tg.slice(-30).map(e => tv(tp(e.time), e.blocked, e.cleared)), [{
    value: "week",
    label: "Week",
    data: d
  }, {
    value: "month",
    label: "Month",
    data: p
  }, {
    value: "year",
    label: "Year",
    data: (f = Array.from({
      length: 33
    }, (e, t) => Math.floor(365 * t / 32))).slice(0, -1).map((e, t) => {
      let i = tg.slice(e, f[t + 1]);
      return tv(tp(i[0].time), i.reduce((e, t) => e + t.blocked, 0), i.reduce((e, t) => e + t.cleared, 0), tp(i[i.length - 1].time + 864e5));
    })
  }]),
  t_ = [{
    key: "ai",
    label: "AI-driven",
    color: "blue"
  }, {
    key: "conventional",
    label: "Conventional",
    color: "orange"
  }];
function ty(e, t, i) {
  let r = e * (.6 + .8 * i());
  return {
    ai: Math.round(r * t * (.85 + .3 * i())),
    conventional: Math.max(1, Math.round(r * (1 - t) * (.8 + .4 * i())))
  };
}
let tb = ["night", "morning", "afternoon", "evening"],
  tM = (m = ev(1312), g = Date.UTC(2026, 10, 30), v = Array.from({
    length: 28
  }, (e, t) => {
    let i = Math.floor(t / 4);
    return {
      label: `${tf(g + 864e5 * i)}, ${tb[t % 4]}`,
      values: ty(14 * (i >= 5 ? .6 : 1) * (2 === i || 3 === i ? 1.45 : 1) * (4 * tm[t % 4]), .62, m)
    };
  }), x = th - 24192e5, _ = Array.from({
    length: 28
  }, (e, t) => {
    let i = new Date(x + 864e5 * t).getUTCDay();
    return {
      label: tf(x + 864e5 * t),
      values: ty(48 * (0 === i || 6 === i ? .6 : 1) * (.85 + .3 * t / 27), .6, m)
    };
  }), y = th - 314496e5, b = 0, [{
    value: "week",
    label: "Week",
    ticks: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    bars: v,
    insight: "Mid-week spike in AI-written phishing, contained automatically."
  }, {
    value: "month",
    label: "Month",
    ticks: ["Week 1", "Week 2", "Week 3", "Week 4"],
    bars: _,
    insight: "Incidents up 18% on the previous four weeks."
  }, {
    value: "year",
    label: "Year",
    ticks: ["Dec", "Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov"],
    bars: Array.from({
      length: 52
    }, (e, t) => {
      b = .8 * b + (m() - .5) * .3;
      let i = y + 7 * t * 864e5;
      return {
        label: `${tf(i)} – ${tf(i + 5184e5)}`,
        values: ty(260 * Math.exp(b), .3 + .32 * t / 51, m)
      };
    }),
    insight: "AI-driven attacks now make up most incidents."
  }]),
  tw = [{
    key: "on-premise",
    label: "On-premise",
    color: "blue",
    items: [{
      label: "Servers",
      amount: 4980
    }, {
      label: "Workstations",
      amount: 5310
    }, {
      label: "Network devices",
      amount: 2190
    }]
  }, {
    key: "cloud",
    label: "Cloud",
    color: "orange",
    items: [{
      label: "Compute",
      amount: 4120
    }, {
      label: "Storage",
      amount: 2865
    }, {
      label: "Serverless",
      amount: 2230
    }]
  }, {
    key: "identities",
    label: "Identities",
    color: "purple",
    items: [{
      label: "Employees",
      amount: 7240
    }, {
      label: "Service accounts",
      amount: 2930
    }, {
      label: "Admins",
      amount: 45
    }]
  }, {
    key: "ai",
    label: "AI",
    color: "yellow",
    items: [{
      label: "Hosted models",
      amount: 760
    }, {
      label: "Agents",
      amount: 642
    }, {
      label: "Third-party APIs",
      amount: 405
    }]
  }];
ChartsUI = {
  "AttackSurfaceChart": function () {
    return (0, M.jsx)(tl, {
      title: "Your attack surface by category",
      className: "rounded-none bg-transparent p-0 shadow-none",
      revenueLabel: "Exposures closed",
      revenue: 4812,
      previousRevenue: 3960,
      expensesLabel: "Total attack surface",
      previousExpenses: 31195,
      changeLabel: "vs last quarter",
      expensesUpIsGood: !1,
      categories: tw,
      manageLabel: "",
      locale: tu,
      formatValue: tc
    });
  },
  "IncidentsChart": function () {
    return (0, M.jsx)(eN, {
      className: "w-full",
      title: "Incidents",
      series: t_,
      periods: tM,
      defaultPeriod: "week",
      insightLabel: "Insight:",
      seeInsightLabel: "",
      locale: tu,
      formatValue: tc
    });
  },
  "ThreatActivityChart": function () {
    return (0, M.jsx)(e5, {
      className: "w-full",
      title: "Threat activity",
      totalLabel: "Threats blocked",
      outflowLabel: "Blocked",
      inflowLabel: "Cleared",
      periods: tx,
      defaultPeriod: "month",
      locale: tu,
      formatValue: tc,
      formatTick: td,
      totalOf: e => e.reduce((e, t) => e + t.outflow, 0)
    });
  }
};
