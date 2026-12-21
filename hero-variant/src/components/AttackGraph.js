// UI component adapted from the public Swarm AI demo.
import * as JSX from "react/jsx-runtime";
import { IconPathsUI } from "./Icons.js";
import { IconComponentUI } from "./Icons.js";
import * as React from "react";
export let AttackGraphUI;
var t = JSX,
  i = IconPathsUI,
  r = IconComponentUI,
  n = React;
let a = "font-['Geist_Mono',monospace]",
  s = "#e5484d",
  o = "#f08a3c",
  l = "var(--graph-surface, #0b0c10)",
  u = {
    neutral: {
      ring: "var(--graph-ring, #2a2c34)",
      icon: "var(--graph-icon, #a6a9b2)",
      edge: "var(--graph-edge, #3a3d46)",
      edgeWidth: 1.5
    },
    critical: {
      ring: "rgba(229, 72, 77, 0.55)",
      icon: s,
      edge: s,
      edgeWidth: 2
    },
    high: {
      ring: "rgba(240, 138, 60, 0.55)",
      icon: o,
      edge: o,
      edgeWidth: 2
    }
  },
  h = {
    blue: "bg-[#0d1440] text-[#8197fe]",
    red: "bg-[#2a110b] text-[#d47d67]"
  },
  c = [{
    label: "Critical",
    color: s
  }, {
    label: "High",
    color: o
  }, {
    label: "Other",
    color: "#6c6f78"
  }],
  d = [{
    label: "Entry",
    x: 88
  }, {
    label: "Foothold",
    x: 252
  }, {
    label: "Pivot",
    x: 416
  }, {
    label: "Data",
    x: 580
  }],
  p = [{
    id: "s3",
    label: "prod-exports",
    icon: i.Y,
    tone: "neutral",
    col: 0,
    top: 93,
    width: 124,
    badge: {
      n: 1,
      color: "blue"
    }
  }, {
    id: "vpn",
    label: "vpn-legacy",
    icon: i.z,
    tone: "critical",
    col: 0,
    top: 193,
    width: 112,
    badge: {
      n: 2,
      color: "red"
    }
  }, {
    id: "key",
    label: "OpenAI key",
    icon: i.u,
    tone: "high",
    col: 0,
    top: 293,
    width: 114,
    badge: {
      n: 1,
      color: "blue"
    }
  }, {
    id: "runner",
    label: "build-runner",
    icon: i.Z,
    tone: "neutral",
    col: 1,
    top: 93,
    width: 124,
    badge: {
      n: 2,
      color: "red"
    }
  }, {
    id: "staging",
    label: "staging-api-07",
    icon: i.n,
    tone: "critical",
    col: 1,
    top: 193,
    width: 138,
    badge: {
      n: 3,
      color: "red"
    }
  }, {
    id: "agent",
    label: "Finance agent",
    icon: i.C,
    tone: "high",
    col: 1,
    top: 293,
    width: 128,
    badge: {
      n: 2,
      color: "red"
    }
  }, {
    id: "secrets",
    label: "CI secrets",
    icon: i.j,
    tone: "neutral",
    col: 2,
    top: 93,
    width: 108,
    badge: {
      n: 1,
      color: "blue"
    }
  }, {
    id: "svc",
    label: "svc-deploy",
    icon: i.s,
    tone: "critical",
    col: 2,
    top: 193,
    width: 112,
    badge: {
      n: 2,
      color: "red"
    }
  }, {
    id: "stripe",
    label: "Stripe API",
    icon: i.O,
    tone: "high",
    col: 2,
    top: 293,
    width: 108,
    badge: {
      n: 2,
      color: "red"
    }
  }, {
    id: "pii",
    label: "Customer PII",
    icon: i.k,
    tone: "critical",
    col: 3,
    top: 143,
    width: 124,
    crown: !0
  }, {
    id: "ledger",
    label: "Payments ledger",
    icon: i.m,
    tone: "high",
    col: 3,
    top: 243,
    width: 146,
    crown: !0
  }],
  f = {
    neutral: "",
    critical: "#ff9a9d",
    high: "#ffc58f"
  },
  m = ["vpn", "staging", "svc", "pii"],
  g = "5 of 23 paths reach crown-jewel data",
  v = Object.fromEntries(p.map(e => [e.id, e])),
  x = e => d[e.col].x - e.width / 2,
  _ = [["s3", "runner", "neutral"], ["vpn", "staging", "critical"], ["key", "agent", "high"], ["runner", "secrets", "neutral"], ["staging", "svc", "critical"], ["staging", "secrets", "neutral"], ["agent", "stripe", "high"], ["secrets", "pii", "neutral"], ["svc", "pii", "critical"], ["stripe", "ledger", "high"], ["svc", "ledger", "neutral"]].map(([e, t, i]) => {
    let r = v[e],
      n = v[t];
    return {
      key: `${e}>${t}`,
      tone: i,
      hop: r.col,
      from: [x(r) + r.width, r.top + 17],
      to: [x(n), n.top + 17]
    };
  }),
  y = [...new Map(_.filter(e => "critical" === e.tone).flatMap(e => [e.from, e.to]).map(e => [e.join(), e])).values()];
function b([e, t], [i, r]) {
  if (t === r) return `M${e} ${t} L${i} ${r}`;
  let n = (e + i) / 2;
  return `M${e} ${t} C${n} ${t} ${n} ${r} ${i} ${r}`;
}
function M() {
  return (0, t.jsxs)("svg", {
    className: "absolute inset-0 block overflow-visible",
    width: 668,
    height: 412,
    viewBox: "0 0 668 412",
    fill: "none",
    "aria-hidden": !0,
    children: [(0, t.jsx)("defs", {
      children: (0, t.jsxs)("pattern", {
        id: "swarm-attack-graph-dots",
        x: -6,
        y: -6,
        width: 12,
        height: 24,
        patternUnits: "userSpaceOnUse",
        children: [(0, t.jsx)("circle", {
          cx: 6,
          cy: 6,
          r: .68,
          fill: "#ffffff",
          fillOpacity: .09
        }), (0, t.jsx)("circle", {
          cx: 0,
          cy: 18,
          r: .68,
          fill: "#ffffff",
          fillOpacity: .09
        }), (0, t.jsx)("circle", {
          cx: 12,
          cy: 18,
          r: .68,
          fill: "#ffffff",
          fillOpacity: .09
        })]
      })
    }), (0, t.jsx)("rect", {
      x: -1,
      y: -1,
      width: 670,
      height: 414,
      fill: "url(#swarm-attack-graph-dots)"
    }), _.map(e => (0, t.jsx)("path", {
      d: b(e.from, e.to),
      stroke: u[e.tone].edge,
      strokeWidth: u[e.tone].edgeWidth,
      strokeLinecap: "round"
    }, e.key)), _.filter(e => "neutral" !== e.tone).map(e => (0, t.jsx)("path", {
      className: "swarm-path-pulse",
      d: b(e.from, e.to),
      pathLength: 1,
      stroke: f[e.tone],
      strokeWidth: u[e.tone].edgeWidth + .5,
      strokeLinecap: "round",
      style: {
        "--hop": e.hop,
        filter: `drop-shadow(0 0 3px ${u[e.tone].edge})`
      }
    }, `${e.key}-pulse`)), y.map(([e, i]) => (0, t.jsx)("circle", {
      cx: e,
      cy: i,
      r: 4.5,
      fill: l,
      stroke: s,
      strokeWidth: 4
    }, `${e},${i}`))]
  });
}
function w({
  node: e
}) {
  let n = u[e.tone],
    a = x(e);
  return (0, t.jsxs)(t.Fragment, {
    children: [(0, t.jsxs)("div", {
      className: "absolute flex items-center gap-1.5 rounded-[10px] bg-[#121318] px-[11px]",
      style: {
        left: a,
        top: e.top,
        width: e.width,
        height: 34,
        boxShadow: `inset 0 0 0 1px ${n.ring}`
      },
      children: [(0, t.jsx)(r.f, {
        icon: e.icon,
        size: 14,
        strokeWidth: 1.75,
        className: "shrink-0",
        style: {
          color: n.icon
        },
        "aria-hidden": !0
      }), (0, t.jsx)("span", {
        className: "text-[13px] leading-[17px] font-medium whitespace-nowrap text-[#ededed]",
        children: e.label
      })]
    }), e.badge && (0, t.jsx)("span", {
      className: `absolute flex h-5 min-w-[21px] -translate-x-1/2 items-center justify-center rounded-full px-1.5 text-xs leading-4 font-medium ${h[e.badge.color]}`,
      style: {
        left: a + e.width - 4,
        top: e.top - 10
      },
      children: e.badge.n
    }), e.crown && (0, t.jsx)("span", {
      className: "absolute flex size-[18px] items-center justify-center rounded-full bg-[#e3a044]/15",
      style: {
        left: a + e.width - 13,
        top: e.top - 9
      },
      children: (0, t.jsx)(r.f, {
        icon: i.E,
        size: 11,
        strokeWidth: 1.75,
        style: {
          color: "#e3a044"
        },
        "aria-hidden": !0
      })
    })]
  });
}
function S({
  icon: e
}) {
  return (0, t.jsx)("span", {
    className: "flex size-7 items-center justify-center rounded-[10px] bg-[#121318] text-[#a6a9b2] shadow-[inset_0_0_0_1px_#1f2027,0_2.5px_2.5px_rgb(0_0_0/0.2),inset_0_1px_1px_rgb(255_255_255/0.06)]",
    children: (0, t.jsx)(r.f, {
      icon: e,
      size: 16,
      strokeWidth: 1.75,
      "aria-hidden": !0
    })
  });
}
function E() {
  let e = v.pii,
    r = x(e) + e.width / 2;
  return (0, t.jsxs)("div", {
    className: "relative overflow-hidden rounded-lg shadow-[inset_0_0_0_1px_#1f2027] font-['Inter_Tight',sans-serif]",
    style: {
      width: 668,
      height: 412,
      background: l
    },
    children: [(0, t.jsx)(M, {}), d.map(e => (0, t.jsx)("span", {
      className: `absolute top-[46px] -translate-x-1/2 ${a} text-[11px] leading-4 uppercase tracking-wide text-[#6c6f78]`,
      style: {
        left: e.x
      },
      children: e.label
    }, e.label)), p.map(e => (0, t.jsx)(w, {
      node: e
    }, e.id)), (0, t.jsxs)("span", {
      className: "absolute flex h-5 -translate-x-1/2 items-center rounded-md bg-[#1a1b21] px-[7px] text-[11px] leading-[14px] font-medium whitespace-nowrap text-white shadow-[inset_0_0_0_1px_#2a2c34,0_2px_6px_rgb(0_0_0/0.4)]",
      style: {
        left: r,
        top: e.top - 36
      },
      children: ["AP-07 · risk 94", (0, t.jsx)("svg", {
        className: "absolute top-full left-1/2 -translate-x-1/2",
        width: 8,
        height: 4,
        viewBox: "0 0 8 4",
        "aria-hidden": !0,
        children: (0, t.jsx)("path", {
          d: "M0 0 L8 0 L4 4 Z",
          fill: "#1a1b21"
        })
      })]
    }), (0, t.jsxs)("span", {
      className: "absolute top-[380px] left-4 flex items-center gap-1.5 text-[13px] leading-[17px] font-medium text-[#a6a9b2]",
      children: [(0, t.jsx)("span", {
        className: "size-1.5 rounded-full",
        style: {
          background: s
        }
      }), g]
    }), (0, t.jsxs)("span", {
      className: "absolute top-[370px] left-[590px] flex gap-1.5",
      children: [(0, t.jsx)(S, {
        icon: i.a
      }), (0, t.jsx)(S, {
        icon: i.v
      })]
    })]
  });
}
function T() {
  let e = (0, n.useRef)(null),
    [i, r] = (0, n.useState)(null);
  (0, n.useEffect)(() => {
    let t = e.current;
    if (!t) return;
    let i = new ResizeObserver(([e]) => r(e.contentRect.width));
    return i.observe(t), () => i.disconnect();
  }, []);
  let a = i ? Math.min(1, i / 668) : 1;
  return (0, t.jsx)("div", {
    ref: e,
    className: "relative hidden w-full sm:block",
    style: {
      height: 412 * a,
      visibility: i ? "visible" : "hidden"
    },
    children: (0, t.jsx)("div", {
      className: "absolute top-0 origin-top-left",
      style: {
        left: i ? Math.max(0, (i - 668 * a) / 2) : 0,
        transform: `scale(${a})`
      },
      children: (0, t.jsx)(E, {})
    })
  });
}
function A() {
  return (0, t.jsxs)("ol", {
    className: "flex flex-col sm:hidden",
    children: [m.map((e, i) => {
      let n = v[e];
      return (0, t.jsxs)("li", {
        className: "flex gap-3",
        children: [(0, t.jsxs)("span", {
          className: "flex w-[34px] flex-col items-center",
          children: [(0, t.jsx)("span", {
            className: "flex size-[34px] shrink-0 items-center justify-center rounded-[10px] bg-[#121318]",
            style: {
              boxShadow: `inset 0 0 0 1px ${u[n.tone].ring}`
            },
            children: (0, t.jsx)(r.f, {
              icon: n.icon,
              size: 14,
              strokeWidth: 1.75,
              style: {
                color: u[n.tone].icon
              },
              "aria-hidden": !0
            })
          }), i < m.length - 1 && (0, t.jsx)("span", {
            className: "min-h-3 w-0.5 flex-1",
            style: {
              background: s
            }
          })]
        }), (0, t.jsxs)("span", {
          className: "flex flex-1 items-center justify-between gap-2 pt-2 pb-3",
          children: [(0, t.jsx)("span", {
            className: "text-[13px] text-[#ededed]",
            children: n.label
          }), (0, t.jsx)("span", {
            className: `${a} text-[11px] uppercase text-[#6c6f78]`,
            children: d[n.col].label
          })]
        })]
      }, e);
    }), (0, t.jsxs)("li", {
      className: "flex items-center gap-1.5 pt-1 text-xs text-[#a6a9b2]",
      children: [(0, t.jsx)("span", {
        className: "size-1.5 rounded-full",
        style: {
          background: s
        }
      }), g]
    })]
  });
}
AttackGraphUI = {
  "AttackGraphCard": function ({
    className: e = "",
    flush: i = !1
  }) {
    return (0, t.jsxs)("div", {
      className: `flex flex-col ${i ? "bg-[#0b0c10]" : "rounded-xl bg-[#101115] ring-1 ring-[#1f2027] ring-inset"} ${e}`,
      children: [(0, t.jsxs)("div", {
        className: "flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-b border-[#1f2027] px-4 py-2.5 sm:px-5",
        children: [(0, t.jsx)("span", {
          className: "text-sm text-white",
          children: "Attack graph"
        }), (0, t.jsx)("span", {
          className: "flex items-center gap-3.5",
          children: c.map(e => (0, t.jsxs)("span", {
            className: "flex items-center gap-1.5 text-xs text-[#a6a9b2]",
            children: [(0, t.jsx)("span", {
              className: "size-2.5 rounded-[2px]",
              style: {
                background: e.color
              }
            }), e.label]
          }, e.label))
        })]
      }), (0, t.jsxs)("div", {
        className: "flex flex-1 flex-col justify-center p-3",
        children: [(0, t.jsx)(T, {}), (0, t.jsx)("div", {
          className: "p-1 sm:hidden",
          children: (0, t.jsx)(A, {})
        })]
      })]
    });
  }
};
