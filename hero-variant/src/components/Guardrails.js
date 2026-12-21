// UI component adapted from the public Swarm AI demo.
import * as JSX from "react/jsx-runtime";
import * as React from "react";
import * as Motion from "motion/react";
import { AnimatePresence } from "motion/react";
const PresenceAPI = { f: AnimatePresence };
import { motion } from "motion/react";
const MotionAPI = { f: motion };
import { useReducedMotion } from "motion/react";
const ReducedMotionAPI = { f: useReducedMotion };
import { ArrowsUI } from "./Arrows.js";
export let GuardrailsUI;
var t = JSX,
  i = React;
Motion;
var r = PresenceAPI,
  n = MotionAPI,
  a = ReducedMotionAPI,
  s = ArrowsUI;
let o = {
    type: "spring",
    stiffness: 420,
    damping: 34
  },
  l = () => () => {},
  u = "import export from const let var function return await async new if else for while do of in class extends default type interface as satisfies true false null undefined try catch finally throw typeof instanceof void yield switch case break continue this",
  h = {
    ts: new Set(u.split(" ")),
    tsx: new Set(u.split(" ")),
    js: new Set(u.split(" ")),
    jsx: new Set(u.split(" ")),
    json: new Set(["true", "false", "null"]),
    python: new Set("import from def return if elif else for while in not and or is class with as try except finally raise None True False await async lambda pass yield global break continue".split(" ")),
    go: new Set("package import func return if else for range var const type struct interface map chan go defer nil true false switch case break continue select".split(" ")),
    bash: new Set("curl export echo if then else fi for do done in while case esac npm npx pnpm".split(" ")),
    yaml: new Set("auto approve never true false null yes no".split(" ")),
    text: new Set()
  },
  c = new Set(["ts", "tsx", "js", "jsx", "go"]),
  d = new Set(["python", "bash", "yaml"]),
  p = {
    kw: "text-[#8197fe]",
    str: "text-[#9fc7ff]",
    com: "text-fg-subtle",
    plain: ""
  };
function f({
  tabs: e,
  code: u = "",
  language: m = "ts",
  highlight: g,
  title: v,
  value: x,
  defaultValue: _,
  onValueChange: y,
  lineNumbers: b = !0,
  wrap: M = !1,
  maxHeight: w,
  copyLabel: S = "Copy code",
  copiedLabel: E = "Copied",
  onCopy: T,
  className: A = ""
}) {
  let C,
    R = (C = (0, a.f)(), (0, i.useSyncExternalStore)(l, () => !0, () => !1) && !!C),
    N = (0, i.useId)(),
    P = (0, i.useMemo)(() => e?.length ? e : [{
      id: "code",
      label: v ?? "",
      language: m,
      code: u,
      highlight: g
    }], [e, v, m, u, g]),
    [L, D] = (0, i.useState)(_ ?? P[0]?.id),
    I = x ?? L,
    U = P.find(e => e.id === I) ?? P[0],
    k = (0, i.useMemo)(() => function (e, t) {
      let i = [],
        r = h[t],
        n = "",
        a = (e, t) => {
          n && i.push({
            k: "plain",
            v: n
          }), n = "", i.push({
            k: e,
            v: t
          });
        },
        s = t => {
          let i = e.indexOf("\n", t);
          return i < 0 ? e.length : i;
        },
        o = 0;
      for (; "text" !== t && o < e.length;) {
        let i = e[o];
        if (c.has(t) && e.startsWith("//", o)) {
          let t = s(o);
          a("com", e.slice(o, t)), o = t;
        } else if (c.has(t) && e.startsWith("/*", o)) {
          let t = e.indexOf("*/", o + 2),
            i = t < 0 ? e.length : t + 2;
          a("com", e.slice(o, i)), o = i;
        } else if (d.has(t) && "#" === i && (0 === o || /\s/.test(e[o - 1]))) {
          let t = s(o);
          a("com", e.slice(o, t)), o = t;
        } else if ('"' === i || "'" === i || "`" === i && c.has(t)) {
          let t = o + 1;
          for (; t < e.length && e[t] !== i && ("`" === i || "\n" !== e[t]);) t += "\\" === e[t] ? 2 : 1;
          let r = e[t] === i ? t + 1 : t;
          a("str", e.slice(o, r)), o = r;
        } else if (/[A-Za-z_$]/.test(i)) {
          let t = o + 1;
          for (; t < e.length && /[\w$]/.test(e[t]);) t += 1;
          let i = e.slice(o, t);
          r.has(i) && ":" !== e[t] ? a("kw", i) : n += i, o = t;
        } else n += i, o += 1;
      }
      "text" === t && (n = e), n && i.push({
        k: "plain",
        v: n
      });
      let l = [[]];
      for (let e of i) e.v.split("\n").forEach((t, i) => {
        i > 0 && l.push([]), t && l[l.length - 1].push({
          k: e.k,
          v: t
        });
      });
      return l;
    }(U.code.replace(/\n$/, ""), U.language), [U]),
    F = new Set(U.highlight ?? []),
    [O, B] = (0, i.useState)(!1),
    [z, j] = (0, i.useState)(!1),
    [G, H] = (0, i.useState)(0),
    V = (0, i.useRef)([]),
    W = (0, i.useRef)(null),
    [X, $] = (0, i.useState)("auto"),
    [q, Y] = (0, i.useState)(!1),
    Z = e => Y(e.scrollWidth - e.clientWidth - e.scrollLeft > 1);
  (0, i.useEffect)(() => {
    let e = W.current;
    if (!e) return;
    let t = new ResizeObserver(() => $(e.offsetHeight));
    return t.observe(e), () => t.disconnect();
  }, []), (0, i.useEffect)(() => {
    let e = W.current?.querySelector(`pre[data-tab="${CSS.escape(U.id)}"]`);
    if (!e) return;
    let t = new ResizeObserver(() => Z(e));
    return t.observe(e), () => t.disconnect();
  }, [U.id]), (0, i.useEffect)(() => {
    if (!O) return;
    let e = setTimeout(() => B(!1), 1600);
    return () => clearTimeout(e);
  }, [O, G]);
  let K = e => {
      void 0 === x && D(e), y?.(e);
    },
    J = async () => {
      try {
        await navigator.clipboard.writeText(U.code), j(!1), B(!0), H(e => e + 1);
      } catch {
        B(!1), j(!0);
      }
      T?.(U.code);
    },
    Q = P.length > 1,
    ee = Math.max(2, String(k.length).length);
  return (0, t.jsxs)("div", {
    className: `@container w-full max-w-[640px] rounded-[20px] bg-surface p-1.5 shadow-[var(--shadow-card)] ${A}`,
    children: [(0, t.jsxs)("div", {
      className: "flex items-center gap-3 pb-1.5",
      children: [Q ? (0, t.jsx)("div", {
        role: "tablist",
        "aria-label": "Language",
        className: "isolate flex min-w-0 items-center gap-0.5 overflow-x-auto rounded-full bg-subtle p-0.5",
        children: P.map((e, i) => {
          let r = e.id === U.id;
          return (0, t.jsxs)("button", {
            ref: e => {
              V.current[i] = e;
            },
            type: "button",
            role: "tab",
            id: `${N}-tab-${e.id}`,
            "aria-selected": r,
            "aria-controls": `${N}-panel`,
            tabIndex: r ? 0 : -1,
            onClick: () => K(e.id),
            onKeyDown: e => ((e, t) => {
              let i = -1;
              if ("ArrowRight" === e.key) i = (t + 1) % P.length;else if ("ArrowLeft" === e.key) i = (t - 1 + P.length) % P.length;else if ("Home" === e.key) i = 0;else {
                if ("End" !== e.key) return;
                i = P.length - 1;
              }
              e.preventDefault(), K(P[i].id), V.current[i]?.focus();
            })(e, i),
            className: `relative h-8 shrink-0 whitespace-nowrap rounded-full px-3.5 text-[13px] font-medium leading-5 transition-colors @max-[26rem]:px-3 ${r ? "text-fg" : "text-fg-muted hover:text-fg"} outline-none after:pointer-events-none after:absolute after:inset-0 after:rounded-full after:content-[''] focus-visible:after:ring-2 focus-visible:after:ring-inset focus-visible:after:ring-[var(--select)]`,
            children: [r && (0, t.jsx)(n.f.span, {
              layoutId: `${N}-indicator`,
              className: "absolute inset-0 rounded-full bg-raised shadow-[var(--shadow-btn-secondary)]",
              transition: R ? {
                duration: 0
              } : o
            }), (0, t.jsx)("span", {
              className: "relative z-10",
              children: e.label
            })]
          }, e.id);
        })
      }) : (0, t.jsx)("span", {
        className: "min-w-0 truncate pl-3 text-[13px] font-medium leading-5 text-fg",
        children: U.label || U.language
      }), (0, t.jsxs)(n.f.button, {
        type: "button",
        whileTap: R ? void 0 : {
          scale: .97
        },
        onClick: J,
        "aria-label": O ? E : S,
        className: "ml-auto inline-flex h-7 shrink-0 items-center justify-center gap-1 whitespace-nowrap rounded-full bg-raised pl-2 pr-2.5 text-xs font-medium leading-4 text-fg shadow-[var(--shadow-btn-secondary)] relative after:pointer-events-none after:absolute after:inset-0 after:rounded-[inherit] after:shadow-[inset_0_0_0_1px_color-mix(in_srgb,var(--fg)_18%,transparent)] @max-[26rem]:w-7 @max-[26rem]:px-0 outline-none focus-visible:ring-2 focus-visible:ring-[var(--select)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--surface)]",
        children: [(0, t.jsx)("span", {
          className: "relative grid size-3.5 place-items-center [&>*]:col-start-1 [&>*]:row-start-1",
          children: (0, t.jsx)(r.f, {
            mode: "popLayout",
            initial: !1,
            children: O ? (0, t.jsx)(n.f.svg, {
              width: "14",
              height: "14",
              viewBox: "0 0 24 24",
              fill: "none",
              "aria-hidden": !0,
              initial: {
                opacity: 0
              },
              animate: {
                opacity: 1
              },
              exit: {
                opacity: 0
              },
              children: (0, t.jsx)(n.f.path, {
                d: "M4 12l5 5L20 6",
                stroke: "currentColor",
                strokeWidth: "1.75",
                strokeLinecap: "round",
                strokeLinejoin: "round",
                initial: !R && {
                  pathLength: 0
                },
                animate: {
                  pathLength: 1
                },
                transition: {
                  duration: .28
                }
              })
            }, "check") : (0, t.jsx)(n.f.span, {
              className: "grid place-items-center",
              initial: R ? {
                opacity: 0
              } : {
                opacity: 0,
                scale: .6
              },
              animate: {
                opacity: 1,
                scale: 1
              },
              exit: {
                opacity: 0
              },
              children: (0, t.jsx)(s.A, {
                size: 14,
                strokeWidth: 1.5,
                "aria-hidden": !0
              })
            }, "copy")
          })
        }), (0, t.jsx)("span", {
          className: "@max-[26rem]:sr-only",
          children: O ? E : S
        })]
      }), (0, t.jsx)("span", {
        role: "status",
        "aria-live": "polite",
        className: "sr-only",
        children: O ? E : z ? "Couldn't copy. Select the code to copy it." : ""
      })]
    }), (0, t.jsx)(n.f.div, {
      id: `${N}-panel`,
      role: Q ? "tabpanel" : void 0,
      "aria-labelledby": Q ? `${N}-tab-${U.id}` : void 0,
      className: "overflow-hidden rounded-[14px] bg-subtle",
      initial: !1,
      animate: {
        height: X
      },
      transition: R ? {
        duration: 0
      } : {
        type: "spring",
        stiffness: 380,
        damping: 38
      },
      children: (0, t.jsx)("div", {
        ref: W,
        children: (0, t.jsx)(r.f, {
          mode: "popLayout",
          initial: !1,
          children: (0, t.jsx)(n.f.pre, {
            "data-tab": U.id,
            tabIndex: 0,
            onScroll: e => Z(e.currentTarget),
            "aria-label": `${U.label || U.language} code`,
            initial: R ? {
              opacity: 0
            } : {
              opacity: 0,
              y: 4
            },
            animate: {
              opacity: 1,
              y: 0
            },
            exit: {
              opacity: 0,
              transition: {
                duration: .1
              }
            },
            transition: {
              duration: .2
            },
            style: {
              maxHeight: w,
              ...(q && !M ? {
                maskImage: "linear-gradient(to right, #000 calc(100% - 48px), transparent)",
                WebkitMaskImage: "linear-gradient(to right, #000 calc(100% - 48px), transparent)"
              } : null)
            },
            className: `overflow-auto py-3 font-mono text-[13px] leading-[22px] text-fg outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--select)] ${M ? "whitespace-pre-wrap break-words" : "whitespace-pre"}`,
            children: (0, t.jsx)("code", {
              className: `block ${M ? "" : "min-w-max"}`,
              children: k.map((e, i) => {
                let r = F.has(i + 1);
                return (0, t.jsxs)("span", {
                  className: `relative flex pr-4 transition-colors duration-300 motion-reduce:transition-none ${r ? "bg-[var(--select)]/[0.14]" : ""} ${b ? "" : "pl-4"}`,
                  "data-highlighted": r || void 0,
                  children: [r && (0, t.jsx)("span", {
                    "aria-hidden": !0,
                    className: "absolute inset-y-0 left-0 w-[2px] bg-[var(--select)]"
                  }), b && (0, t.jsx)("span", {
                    "aria-hidden": !0,
                    className: `shrink-0 select-none pl-3 pr-4 text-right tabular-nums ${r ? "text-fg" : "text-fg-subtle"}`,
                    style: {
                      width: `calc(${ee}ch + 1.75rem + 2px)`
                    },
                    children: i + 1
                  }), (0, t.jsx)("span", {
                    className: M ? "min-w-0 flex-1" : "",
                    children: 0 === e.length ? "​" : e.map((e, i) => "plain" === e.k ? e.v : (0, t.jsx)("span", {
                      className: p[e.k],
                      children: e.v
                    }, i))
                  })]
                }, i);
              })
            })
          }, U.id)
        })
      })
    })]
  });
}
let m = "font-['Inter_Tight',sans-serif]",
  g = ["# What Swarm may do on its own, and what waits for you", "respond:", "  okta:", "    suspend_session: approve     # a person confirms", '    approvers: ["@secops-leads"]', "  cloudflare:", "    add_waf_rule: auto", "    max_rules_per_hour: 5", "    rule_ttl: 24h", "  github:", "    open_fix_pr: auto", "    merge: never", "scope:", '  exclude: [prod-payments, "tag:legal-hold"]', "notify: pagerduty://secops-oncall", "audit: s3://swarm-audit/decisions/"],
  v = [{
    title: "A person approves anything that locks someone out",
    body: "Swarm can find the compromised session in seconds, but suspending it waits for one click from your team.",
    lines: [3, 5]
  }, {
    title: "Edge rules go in on their own, within a budget",
    body: "Swarm blocks confirmed attacks at the edge by itself, and never adds more than five rules an hour.",
    lines: [6, 9]
  }, {
    title: "Swarm fixes code but never merges it",
    body: "Leaked keys and risky dependencies come back as pull requests. Your reviewers decide what ships.",
    lines: [10, 12]
  }, {
    title: "Some systems are never touched",
    body: "Payments and anything on legal hold stay out of scope, whatever Swarm finds there.",
    lines: [13, 14]
  }],
  x = {
    "--surface": "#121318",
    "--raised": "#1a1b21",
    "--subtle": "#0b0c10",
    "--fg": "#ededed",
    "--fg-muted": "#a6a9b2",
    "--fg-subtle": "#6c6f78",
    "--select": "#2C4CFD",
    "--shadow-card": "0 0 0 1px rgb(255 255 255 / 0.1)",
    "--shadow-btn-secondary": "inset 0 0.5px 0.5px rgb(255 255 255 / 0.14), inset 0 1px 3px rgb(255 255 255 / 0.06), inset 0 -4px 12px -4px rgb(255 255 255 / 0.08)",
    "--font-mono": "'Geist Mono', ui-monospace, monospace"
  };
GuardrailsUI = {
  "default": function () {
    let [e, r] = (0, i.useState)(0),
      [n, a] = (0, i.useState)(!1),
      s = (0, i.useRef)(null);
    (0, i.useEffect)(() => {
      let e;
      if (n || !s.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      let t = new IntersectionObserver(([t]) => {
        clearInterval(e), t.isIntersecting && (e = setInterval(() => r(e => (e + 1) % v.length), 4500));
      });
      return t.observe(s.current), () => {
        t.disconnect(), clearInterval(e);
      };
    }, [n]);
    let o = e => {
        a(!0), r(e);
      },
      [l, u] = v[e].lines,
      h = Array.from({
        length: u - l + 1
      }, (e, t) => l + t);
    return (0, t.jsxs)("div", {
      ref: s,
      className: "grid grid-cols-[minmax(0,1fr)] gap-px bg-white/10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]",
      children: [(0, t.jsx)("ol", {
        className: "flex min-w-0 flex-col bg-[#010101] pr-[var(--pad)] py-10 lg:py-14",
        children: v.map((i, r) => {
          let n = r === e;
          return (0, t.jsx)("li", {
            children: (0, t.jsxs)("button", {
              type: "button",
              "aria-pressed": n,
              onMouseEnter: () => o(r),
              onFocus: () => o(r),
              onClick: () => o(r),
              className: `group relative z-[4] flex w-full gap-4 border-l-2 py-5 pr-2 pl-5 text-left outline-none transition-colors duration-300 focus-visible:bg-white/[0.03] motion-reduce:transition-none ${n ? "border-[#2C4CFD]" : "border-transparent hover:border-white/25"}`,
              children: [(0, t.jsx)("span", {
                className: `font-['Geist_Mono',monospace] pt-1 text-xs leading-none ${n ? "text-[#8197fe]" : "text-white/35"}`,
                children: String(r + 1).padStart(2, "0")
              }), (0, t.jsxs)("span", {
                className: "flex flex-col gap-2",
                children: [(0, t.jsx)("span", {
                  className: `${m} text-lg leading-snug tracking-[-0.01em] transition-colors duration-300 ${n ? "text-white" : "text-white/55"}`,
                  children: i.title
                }), (0, t.jsx)("span", {
                  className: `${m} text-sm leading-relaxed transition-colors duration-300 ${n ? "text-white/60" : "text-white/35"}`,
                  children: i.body
                })]
              })]
            })
          }, i.title);
        })
      }), (0, t.jsx)("div", {
        className: "order-first flex min-w-0 items-center bg-[#010101] px-[var(--pad)] py-10 lg:order-none lg:py-14",
        children: (0, t.jsx)("div", {
          className: `flex w-full flex-col items-center gap-3 ${m}`,
          style: x,
          children: (0, t.jsx)(f, {
            title: "swarm.policy.yaml",
            language: "yaml",
            code: g.join("\n"),
            highlight: h,
            className: "max-w-none!"
          })
        })
      })]
    });
  }
};
