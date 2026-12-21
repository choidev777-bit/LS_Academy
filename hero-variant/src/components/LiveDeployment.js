// UI component adapted from the public Swarm AI demo.
import * as JSX from "react/jsx-runtime";
import * as React from "react";
export let LiveDeploymentUI;
var t = JSX,
  i = React;
let r = [{
    label: "Signal ingested",
    meta: "edge-sensor · eu-west-2"
  }, {
    label: "Threat classified",
    meta: "LLM phishing · 0.98"
  }, {
    label: "Swarm dispatched",
    meta: "64 agents"
  }, {
    label: "Threat contained",
    meta: "38 ms"
  }],
  n = ["agent-0412 deployed → eu-west-2", "prompt-injection blocked · gateway-03", "deepfake voice flagged · finance-desk", "agent-1187 deployed → us-east-1", "token exfil attempt contained · ci-runner", "model drift alert cleared · fraud-v4", "agent-0739 deployed → ap-south-1", "credential stuffing throttled · sso"],
  a = "(prefers-reduced-motion: reduce)";
function s(e) {
  let t = window.matchMedia(a);
  return t.addEventListener("change", e), () => t.removeEventListener("change", e);
}
function o() {
  return (0, i.useSyncExternalStore)(s, () => window.matchMedia(a).matches, () => !1);
}
let l = () => () => {};
function u() {
  return new Date().toLocaleTimeString("en-GB", {
    hour12: !1
  });
}
let h = "shadow-[0_1px_2px_rgb(0_0_0/0.3),0_0_0_1px_#1f2027]";
function c({
  title: e,
  aside: i,
  label: r,
  children: n
}) {
  return (0, t.jsxs)("div", {
    "aria-label": r,
    className: `pointer-events-none flex w-full flex-col rounded-2xl bg-[#121318]/90 p-0.5 font-['Inter_Tight',sans-serif] text-white antialiased backdrop-blur-md sm:w-[320px] ${h}`,
    children: [(0, t.jsxs)("div", {
      className: "flex items-center justify-between gap-4 p-3",
      children: [(0, t.jsx)("span", {
        className: "flex min-w-0 items-center gap-2 truncate text-base font-semibold leading-none",
        children: e
      }), i && (0, t.jsx)("span", {
        className: "shrink-0 text-xs leading-none text-[#6c6f78]",
        children: i
      })]
    }), (0, t.jsx)("div", {
      className: `rounded-[14px] bg-[#0b0c10] p-4 text-xs text-[#a6a9b2] ${h}`,
      children: n
    })]
  });
}
LiveDeploymentUI = {
  "EventStreamCard": function () {
    let e = o(),
      r = (0, i.useSyncExternalStore)(l, () => !0, () => !1),
      [a, s] = (0, i.useState)(() => {
        let e = u();
        return {
          next: 4,
          rows: Array.from({
            length: 4
          }, (t, i) => ({
            id: i,
            time: e,
            text: n[i % n.length]
          })).reverse()
        };
      });
    (0, i.useEffect)(() => {
      if (e) return;
      let t = setInterval(() => {
        let e = u();
        s(t => ({
          next: t.next + 1,
          rows: [{
            id: t.next,
            time: e,
            text: n[t.next % n.length]
          }, ...t.rows].slice(0, 4)
        }));
      }, 1600);
      return () => clearInterval(t);
    }, [e]);
    let h = r ? a.rows : [];
    return (0, t.jsx)(c, {
      label: "Illustration: swarm event stream",
      title: "Event stream",
      aside: "All regions",
      children: (0, t.jsx)("ul", {
        className: "flex min-h-[88px] flex-col gap-1.5",
        children: h.map((e, i) => (0, t.jsxs)("li", {
          className: "flex gap-2 truncate transition-opacity duration-500 animate-[swarm-feed-in_400ms_ease-out] motion-reduce:animate-none",
          style: {
            opacity: 1 - .22 * i
          },
          children: [(0, t.jsx)("span", {
            className: "shrink-0 font-['Geist_Mono',monospace] text-[#6c6f78]",
            children: e.time
          }), (0, t.jsx)("span", {
            className: "truncate text-white/85",
            children: e.text
          })]
        }, e.id))
      })
    });
  },
  "PipelineCard": function () {
    let e = o(),
      [n, a] = (0, i.useState)(-1);
    (0, i.useEffect)(() => {
      if (e) return;
      let t = setInterval(() => a(e => e + 1), 1100);
      return () => clearInterval(t);
    }, [e]);
    let s = r.length + 1,
      l = e || n < 0 ? r.length : n % s,
      u = 32570 + (n < 0 ? 0 : Math.floor(n / s)),
      h = l >= r.length,
      d = Math.min(l, r.length - 1) / (r.length - 1);
    return (0, t.jsx)(c, {
      label: "Illustration: live swarm deployment pipeline",
      title: (0, t.jsxs)(t.Fragment, {
        children: [(0, t.jsxs)("span", {
          className: "relative flex size-2",
          children: [(0, t.jsx)("span", {
            className: "absolute inline-flex size-full animate-ping rounded-full bg-[#2C4CFD] opacity-75 motion-reduce:hidden"
          }), (0, t.jsx)("span", {
            className: "relative inline-flex size-2 rounded-full bg-[#2C4CFD]"
          })]
        }), "Live deployment"]
      }),
      aside: (0, t.jsxs)("span", {
        className: "font-['Geist_Mono',monospace]",
        children: ["RUN-", u.toString(16).toUpperCase()]
      }),
      children: (0, t.jsxs)("ol", {
        className: "relative flex flex-col gap-3",
        children: [(0, t.jsx)("span", {
          className: "absolute bottom-2 left-[5px] top-2 w-px bg-[#2c2e35]"
        }), (0, t.jsx)("span", {
          className: "absolute left-[5px] top-2 w-px bg-[#2C4CFD] transition-[height] duration-700 ease-out",
          style: {
            height: `calc((100% - 1rem) * ${d})`
          }
        }), r.map((e, i) => {
          let r = i < l || h ? "done" : i === l ? "active" : "pending";
          return (0, t.jsxs)("li", {
            className: "relative flex items-start gap-3",
            children: [(0, t.jsx)("span", {
              className: ["mt-[3px] size-[11px] shrink-0 rounded-full border transition-colors duration-300", "done" === r && "border-[#2C4CFD] bg-[#2C4CFD]", "active" === r && "border-[#2C4CFD] bg-[#0b0c10] shadow-[0_0_10px_#2C4CFD]", "pending" === r && "border-[#34363e] bg-[#0b0c10]"].filter(Boolean).join(" ")
            }), (0, t.jsxs)("span", {
              className: "flex min-w-0 flex-1 flex-col gap-0.5",
              children: [(0, t.jsx)("span", {
                className: "pending" === r ? "text-sm text-[#6c6f78]" : "text-sm text-white",
                children: e.label
              }), (0, t.jsx)("span", {
                className: "truncate font-['Geist_Mono',monospace] text-[11px] text-[#6c6f78]",
                children: e.meta
              })]
            }), (0, t.jsx)("span", {
              className: ["rounded-full px-2 py-0.5 text-[11px] leading-none transition-opacity duration-300", "done" === r ? "bg-[#2C4CFD]/15 text-[#9fc7ff]" : "bg-[#1a1b21] text-[#a6a9b2]", "pending" === r && "opacity-0"].filter(Boolean).join(" "),
              children: "active" === r ? "running" : "ok"
            })]
          }, e.label);
        })]
      })
    });
  }
};
