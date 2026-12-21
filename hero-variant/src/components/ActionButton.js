// UI component adapted from the public Swarm AI demo.
import * as JSX from "react/jsx-runtime";
export let ActionButtonUI;
var t = JSX;
ActionButtonUI = {
  "f": ({
    label: e = "Arrow-Dots",
    href: n = "#",
    variant: r = "primary",
    className: o = ""
  }) => (0, t.jsxs)("a", {
    href: n,
    className: `button05 button05--${r} ${o}`,
    children: [(0, t.jsx)("span", {
      className: "button05_bg"
    }), (0, t.jsxs)("span", {
      "data-text": e,
      className: "button05_inner",
      children: [(0, t.jsx)("span", {
        className: "button05_text",
        children: e
      }), (0, t.jsx)("span", {
        className: "button05_icon-wrap",
        "aria-hidden": !0,
        children: [3, 2, 1, 0].map(e => (0, t.jsx)("span", {
          className: "button05_icon",
          style: {
            "--index-parent": e
          },
          children: [2, 1, 0, 1, 2].map((e, n) => (0, t.jsx)("span", {
            className: "button05_dot",
            style: {
              "--index": e
            }
          }, `dot-${n}`))
        }, `icon-${e}`))
      })]
    })]
  })
};
