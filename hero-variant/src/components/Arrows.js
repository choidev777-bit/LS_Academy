// UI component adapted from the public Swarm AI demo.
import * as JSX from "react/jsx-runtime";
import * as React from "react";
export let ArrowsUI;
var t = JSX,
  i = React;
function r(e, r, n) {
  let a = (0, i.forwardRef)(({
    size: i = 24,
    strokeWidth: r = 2,
    color: a = "currentColor",
    className: s,
    ...o
  }, l) => (0, t.jsx)("svg", {
    ref: l,
    xmlns: "http://www.w3.org/2000/svg",
    width: i,
    height: i,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: a,
    strokeWidth: r,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    className: ["lucide", `lucide-${e}`, s].filter(Boolean).join(" "),
    "aria-hidden": "true",
    ...o,
    children: n
  }));
  return a.displayName = r, a;
}
let n = r("arrow-right", "ArrowRight", (0, t.jsxs)(t.Fragment, {
  children: [(0, t.jsx)("path", {
    d: "M5 12h14"
  }), (0, t.jsx)("path", {
    d: "m12 5 7 7-7 7"
  })]
}));
r("arrow-up", "ArrowUp", (0, t.jsxs)(t.Fragment, {
  children: [(0, t.jsx)("path", {
    d: "m5 12 7-7 7 7"
  }), (0, t.jsx)("path", {
    d: "M12 19V5"
  })]
}));
let a = r("copy", "Copy", (0, t.jsxs)(t.Fragment, {
  children: [(0, t.jsx)("rect", {
    width: "14",
    height: "14",
    x: "8",
    y: "8",
    rx: "2",
    ry: "2"
  }), (0, t.jsx)("path", {
    d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"
  })]
}));
ArrowsUI = {
  "G": n,
  "A": a
};
