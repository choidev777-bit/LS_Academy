// UI component adapted from the public Swarm AI demo.
import * as JSX from "react/jsx-runtime";
import * as React from "react";
export let ScrollHandoffUI;
var t = JSX,
  i = React;
ScrollHandoffUI = {
  "ScrollHandoff": function ({
    className: e = "",
    children: r
  }) {
    let n = (0, i.useRef)(null);
    return (0, i.useEffect)(() => {
      let e = n.current;
      if (!e) return;
      let t = e.closest('[role="img"]') ?? e,
        i = i => {
          if (i.ctrlKey || Math.abs(i.deltaX) > Math.abs(i.deltaY)) return;
          let r = window.innerHeight,
            n = 1 === i.deltaMode ? 16 : 2 === i.deltaMode ? r : 1,
            a = i.deltaY * n;
          if (!a) return;
          let s = e.scrollHeight - e.clientHeight;
          if (s < 1) return;
          let o = t.getBoundingClientRect();
          if (o.bottom <= 0 || o.top >= r) return;
          i.preventDefault();
          let l = window.scrollY,
            u = l + o.top - Math.max(0, (r - o.height) / 2),
            h = a > 0,
            c = Math.abs(a),
            d = 0,
            p = h ? u - l : l - u;
          p > .5 && (d = Math.min(c, p), c -= d);
          let f = 0;
          c > 0 && 1 > Math.abs(l + (h ? d : -d) - u) && (f = Math.min(c, Math.max(0, h ? s - e.scrollTop : e.scrollTop)), c -= f), d += c, f && (e.scrollTop += h ? f : -f), d && window.scrollTo({
            top: l + (h ? d : -d),
            behavior: "instant"
          });
        };
      return window.addEventListener("wheel", i, {
        passive: !1
      }), () => window.removeEventListener("wheel", i);
    }, []), (0, t.jsx)("div", {
      ref: n,
      className: e,
      children: r
    });
  }
};
