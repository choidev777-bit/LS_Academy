// UI component adapted from the public Swarm AI demo.
import { useMode } from "../theme";
import * as JSX from "react/jsx-runtime";
import * as React from "react";
import * as Motion from "motion/react";
import { AnimatePresence } from "motion/react";
const PresenceAPI = { f: AnimatePresence };
import { motion } from "motion/react";
const MotionAPI = { f: motion };
import { SpringsUI } from "./Springs.js";
import { TapUI } from "./Tap.js";
import { ControlIconsUI } from "./Controls.js";
import { ControlStylesUI } from "./Controls.js";
import { ControlContextUI } from "./Controls.js";
import { ControlPaletteUI } from "./Controls.js";
export let FAQUI;
var t = JSX,
  i = React;
Motion;
var r = PresenceAPI,
  n = MotionAPI,
  a = SpringsUI,
  s = TapUI;
let o = new WeakMap(),
  l = new WeakMap(),
  u = (e, t) => {
    let i = t * Math.PI / 180;
    return `${(50 + e * Math.cos(i)).toFixed(1)}% ${(50 + e * Math.sin(i)).toFixed(1)}%`;
  };
function h({
  seed: e,
  hue: i,
  size: r = 32,
  quiet: n = !1,
  className: a = "",
  style: s
}) {
  let o = function (e) {
      let t = 0x811c9dc5;
      for (let i = 0; i < e.length; i++) t = Math.imul(t ^ e.charCodeAt(i), 0x1000193);
      return t >>> 0;
    }(e),
    l = i ?? o % 360,
    c = o % 360,
    d = e => (n ? .32 * e : e).toFixed(3);
  return (0, t.jsxs)("span", {
    "aria-hidden": !0,
    className: `relative block shrink-0 overflow-hidden rounded-full ${a}`,
    style: {
      width: r,
      height: r,
      ...s
    },
    children: [(0, t.jsx)("span", {
      className: "absolute -inset-[18%] block",
      style: {
        background: `radial-gradient(circle at 46% 42%, oklch(0.84 ${d(.15)} ${l}) 0%, transparent 60%), radial-gradient(circle at ${u(50, c + 165)}, oklch(0.84 ${d(.15)} ${(l + 160 + o % 40) % 360}) 0%, transparent 40%), radial-gradient(circle at ${u(50, c + 45)}, oklch(${n ? .66 : .7} ${d(.19)} ${(l + 30 + (o >> 6) % 30) % 360}) 0%, transparent 42%), radial-gradient(circle at ${u(52, c - 65)}, oklch(0.88 ${d(.1)} ${(l + 190 + (o >> 11) % 40) % 360}) 0%, transparent 28%), oklch(${n ? .72 : .78} ${d(.15)} ${l})`,
        filter: `blur(${Math.max(1.5, .1 * r)}px)`
      }
    }), (0, t.jsx)("span", {
      className: "absolute inset-0 block rounded-full",
      style: {
        background: "radial-gradient(circle at 34% 26%, rgb(255 255 255 / 0.42) 0%, rgb(255 255 255 / 0.12) 26%, transparent 46%)",
        boxShadow: `inset 0 ${-(.1 * r)}px ${.22 * r}px oklch(0.4 0.12 ${l} / 0.2), inset 0 0 0 0.5px rgb(0 0 0 / 0.07)`
      }
    })]
  });
}
var c = ControlIconsUI,
  d = ControlStylesUI,
  p = ControlContextUI;
function f({
  label: e,
  options: r,
  at: o,
  onPick: l,
  handlers: u
}) {
  let h = (0, i.useId)(),
    c = (0, i.useRef)([]);
  return (0, t.jsx)("div", {
    role: "radiogroup",
    "aria-label": e,
    className: "flex w-fit rounded-full bg-[color-mix(in_oklch,var(--ink)_5%,transparent)] p-0.5",
    ...u,
    onKeyDown: e => {
      let t = "ArrowRight" === e.key || "ArrowDown" === e.key ? 1 : "ArrowLeft" === e.key || "ArrowUp" === e.key ? -1 : 0;
      if (!t) return;
      e.preventDefault();
      let i = (o + t + r.length) % r.length;
      l(i), c.current[i]?.focus();
    },
    children: r.map((e, i) => (0, t.jsxs)("button", {
      ref: e => {
        c.current[i] = e;
      },
      type: "button",
      role: "radio",
      "aria-checked": i === o,
      "aria-label": e.name,
      tabIndex: i === o ? 0 : -1,
      onClick: () => ((0, s.f)(), l(i)),
      className: "ring-focus relative h-7 min-w-9 pointer-coarse:h-9 shrink-0 whitespace-nowrap rounded-full px-2.5 text-caption font-medium",
      children: [i === o && (0, t.jsx)(n.f.span, {
        layoutId: h,
        transition: a.y.move,
        className: "absolute inset-0 rounded-full bg-surface shadow-raised"
      }), (0, t.jsx)("span", {
        className: `relative z-[1] transition-colors ease-detent ${i === o ? "text-ink" : "text-ink-3 hover:text-ink-2"}`,
        children: e.label
      })]
    }, e.id))
  });
}
var m = ControlPaletteUI;
let g = [{
    id: "does",
    topic: "Product",
    q: "What does Detent actually do on its own?",
    a: "It answers from your help center and past tickets, and it can take the actions you allow, like refunds, replacements or trial extensions. Anything that moves money or changes an account waits for a person to approve it."
  }, {
    id: "setup",
    topic: "Product",
    q: "How long does setup take?",
    a: "Most teams are live in an afternoon. Connect your help desk, point it at your help center, then run it over a day of past tickets to see what it would have said before it talks to anyone."
  }, {
    id: "unsure",
    topic: "Product",
    q: "What happens when it doesn’t know?",
    a: "It says so, and hands the conversation to a person with a summary of what the customer needs and what’s been tried. It never guesses at policy."
  }, {
    id: "languages",
    topic: "Product",
    q: "Which languages does it speak?",
    a: "More than 40. It replies in the language the customer wrote in, in the tone you’ve set, with nothing to set up per language."
  }, {
    id: "conversation",
    topic: "Pricing",
    q: "What counts as a conversation?",
    a: "One customer thread, however many messages it takes. Follow-ups on the same issue within 24 hours are part of the same conversation."
  }, {
    id: "cap",
    topic: "Pricing",
    q: "Can I set a spending cap?",
    a: "Yes. Set a monthly cap and Detent hands everything to your team once it’s reached, so a busy month never surprises you."
  }, {
    id: "free",
    topic: "Pricing",
    q: "Is there a free plan?",
    a: "Starter is free for 500 conversations a month, with everything except custom actions. No card needed."
  }, {
    id: "training",
    topic: "Security",
    q: "Do you train on our data?",
    a: "No. Your tickets and docs are used to answer your customers and nothing else. They’re never used to train models, ours or anyone’s."
  }, {
    id: "where",
    topic: "Security",
    q: "Where is our data stored?",
    a: "In the US or the EU, your choice, encrypted at rest and in transit. Enterprise plans can keep it in a dedicated region."
  }, {
    id: "approvers",
    topic: "Security",
    q: "Who can approve actions?",
    a: "Anyone you give the Approver role. Every approval is logged with who, what and when, and you can require two people for amounts over a limit."
  }],
  v = "text-[18px] font-medium leading-[26px] tracking-[-0.015em]",
  x = "text-[15px] leading-[24px]";
function _({
  autoplay: e = !1,
  accent: r,
  product: o = "Detent",
  eyebrow: l = "Questions",
  title: u = ["Everything you’d ask", "before you start."],
  subline: v = "Search, or browse by topic. If it isn’t here, ask the team.",
  questions: x,
  multiple: y = !1,
  contact: M = {
    title: "Still stuck?",
    line: "Ask the team and a person will answer.",
    action: "Talk to a person"
  },
  onAsk: w,
  onContact: S,
  onFeedback: E,
  heading: T,
  layoutClassName: A = "max-w-[1120px] px-5 py-14 @3xl:px-8 @3xl:py-20",
  className: C = ""
}) {
  let R = (0, i.useMemo)(() => x ?? g.map(e => ({
      ...e,
      q: e.q.replaceAll("Detent", o),
      a: e.a.replaceAll("Detent", o)
    })), [x, o]),
    N = (0, i.useRef)({
      onAsk: w,
      onContact: S,
      onFeedback: E
    });
  (0, i.useLayoutEffect)(() => {
    N.current = {
      onAsk: w,
      onContact: S,
      onFeedback: E
    };
  });
  let P = (0, i.useRef)(!e),
    L = ["All", ...R.map(e => e.topic).filter((e, t, i) => i.indexOf(e) === t)],
    [D, I] = (0, i.useState)(0),
    [U, k] = (0, i.useState)(""),
    [F, O] = (0, i.useState)([]),
    [B, z] = (0, i.useState)({}),
    j = U.toLowerCase().split(/\s+/).filter(Boolean),
    G = R.filter(e => (0 === D || e.topic === L[D]) && j.every(t => `${e.q} ${e.a}`.toLowerCase().includes(t))),
    H = (0, p.I)(async e => {
      let t = async t => {
          for (let i of t) k(e => e + i), await e(80);
        },
        i = async t => {
          for (let i = 0; i < t; i++) k(e => e.slice(0, -1)), await e(35);
        };
      await e(1300), O([R[0].id]), await e(2800), O([]), await e(600), await t("approve"), await e(1600);
      let r = R.find(e => e.q.toLowerCase().includes("approve"));
      r && (O([r.id]), await e(3e3), O([])), await e(500), await i(7), await e(900), I(L.length - 1), await e(1300);
      let n = R.find(e => e.topic === L[L.length - 1]);
      n && (O([n.id]), await e(3e3), O([])), await e(600), I(0), await e(1800);
    }, e, () => P.current = !0);
  return (0, t.jsx)("div", {
    className: `pro-app @container h-full w-full overflow-y-auto overflow-x-hidden bg-surface text-ink [scrollbar-width:thin] ${C}`,
    style: (0, m.f)(r),
    onPointerDownCapture: H.onPointerDownCapture,
    onPointerUpCapture: H.onPointerUpCapture,
    onKeyDownCapture: H.onKeyDownCapture,
    children: (0, t.jsxs)("section", {
      className: `mx-auto grid gap-10 ${A} @4xl:grid-cols-[minmax(0,360px)_minmax(0,1fr)] @4xl:gap-16`,
      children: [(0, t.jsxs)("div", {
        className: "@4xl:sticky @4xl:top-12 @4xl:self-start",
        children: [T ?? (0, t.jsxs)(t.Fragment, {
          children: [(0, t.jsx)("p", {
            className: "text-footnote font-medium text-[var(--dt-accent-ink)]",
            children: l
          }), (0, t.jsxs)("h2", {
            className: "mt-3 text-[clamp(28px,4cqi,40px)] font-normal leading-[1.08] tracking-[-0.04em] text-ink",
            children: [u[0], (0, t.jsx)("span", {
              className: "block text-[color-mix(in_oklch,var(--ink)_42%,transparent)]",
              children: u[1]
            })]
          })]
        }), (0, t.jsx)("p", {
          className: "mt-4 text-[15px] leading-[23px] text-ink-2",
          children: v
        }), (0, t.jsxs)("label", {
          className: "mt-7 flex h-11 items-center gap-2.5 rounded-full bg-surface pl-4 pr-1.5 shadow-raised transition-shadow ease-detent focus-within:shadow-[var(--elev-raised),0_0_0_3px_color-mix(in_oklch,var(--dt-accent)_22%,transparent)]",
          children: [(0, t.jsx)(c.v, {
            size: 16,
            className: "shrink-0 text-ink-3"
          }), (0, t.jsx)("input", {
            value: U,
            onChange: e => k(e.target.value),
            onKeyDown: e => "Escape" === e.key && k(""),
            placeholder: "Search questions",
            "aria-label": "Search questions",
            className: "h-full min-w-0 flex-1 bg-transparent text-callout text-ink outline-none placeholder:text-ink-3"
          }), (0, t.jsx)("button", {
            type: "button",
            "aria-label": "Clear search",
            tabIndex: U ? 0 : -1,
            onClick: () => k(""),
            className: `ring-focus grid size-8 shrink-0 place-items-center rounded-full text-ink-3 transition-opacity ease-detent hover:bg-surface-2 hover:text-ink ${U ? "" : "pointer-events-none opacity-0"}`,
            children: (0, t.jsx)(c.K, {
              size: 14
            })
          })]
        }), (0, t.jsx)("p", {
          "aria-live": "polite",
          className: "mt-2.5 h-5 px-4 text-caption text-ink-3",
          children: j.length ? G.length ? `${G.length} ${1 === G.length ? "answer" : "answers"} for “${U.trim()}”` : `Nothing for “${U.trim()}” yet` : `${R.length} questions`
        }), M && (0, t.jsxs)("div", {
          className: "mt-8 flex items-start gap-3 rounded-[16px] bg-[var(--dt-card)] p-4 shadow-[0_0_0_1px_var(--line)]",
          children: [(0, t.jsx)(h, {
            seed: M.name ?? o,
            hue: 150,
            size: 32
          }), (0, t.jsxs)("div", {
            className: "min-w-0 flex-1",
            children: [(0, t.jsx)("p", {
              className: "text-callout font-medium text-ink",
              children: M.title
            }), (0, t.jsx)("p", {
              className: "mt-0.5 text-footnote text-ink-2",
              children: M.line
            }), (0, t.jsx)(n.f.button, {
              type: "button",
              whileTap: a.X,
              onClick: () => ((0, s.f)(), N.current.onContact?.()),
              className: `${d.f.secondary} mt-3`,
              children: M.action
            })]
          })]
        })]
      }), (0, t.jsxs)("div", {
        className: "min-w-0",
        children: [(0, t.jsx)(f, {
          label: "Topic",
          options: L.map(e => ({
            id: e,
            label: e
          })),
          at: D,
          onPick: I
        }), (0, t.jsx)(b, {
          all: R,
          multiple: y,
          items: G,
          words: j,
          open: F,
          onToggle: e => O(t => t.includes(e) ? t.filter(t => t !== e) : y ? [...t, e] : [e]),
          helped: B,
          onHelped: (e, t) => {
            z(i => ({
              ...i,
              [e]: t
            })), P.current && N.current.onFeedback?.(e, t);
          },
          query: U.trim(),
          onAsk: () => N.current.onAsk?.(U.trim())
        })]
      })]
    })
  });
}
function y(e, i) {
  if (!i.length) return e;
  let r = RegExp(`(${i.map(e => e.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})`, "gi");
  return (0, t.jsx)("span", {
    children: e.split(r).map((e, i) => i % 2 ? (0, t.jsx)("mark", {
      className: "-mx-[2px] rounded-[3px] bg-[color-mix(in_oklch,var(--dt-accent)_20%,transparent)] px-[2px] text-inherit",
      children: e
    }, i) : e)
  }, i.join(" "));
}
function b({
  all: e,
  multiple: u,
  items: h,
  words: p,
  open: f,
  onToggle: m,
  helped: g,
  onHelped: _,
  query: S,
  onAsk: E
}) {
  let T = (0, i.useId)(),
    A = (0, i.useRef)(null),
    C = (0, i.useRef)(null);
  !function (e, t = 0, r) {
    let n = (0, i.useRef)(r);
    (0, i.useLayoutEffect)(() => {
      n.current = r;
    });
    let a = (0, i.useCallback)(() => {
      let i = e.current;
      if (!i) return;
      let r = getComputedStyle(i);
      "static" === r.position && (i.style.position = "relative");
      let [a, s, u, h] = ["top", "right", "bottom", "left"].map(e => parseFloat(r.getPropertyValue(`padding-${e}`))),
        c = a + u + parseFloat(r.borderTopWidth) + parseFloat(r.borderBottomWidth),
        d = 0;
      for (let e of Array.from(i.children)) {
        Object.assign(e.style, {
          position: "absolute",
          top: `${a}px`,
          left: `${h}px`,
          right: `${s}px`,
          translate: `0 ${d}px`
        });
        let i = getComputedStyle(e),
          r = parseFloat(i.marginTop) || 0;
        o.set(e, a + d + r), d += r + parseFloat(i.height) + (parseFloat(i.marginBottom) || 0) + t;
      }
      let p = i.style.height;
      if (i.style.height = `${Math.max(0, d - t) + ("border-box" === r.boxSizing ? c : 0)}px`, i.style.height !== p) {
        n.current?.();
        for (let e = i.parentElement; e; e = e.parentElement) {
          let t = l.get(e);
          if (t) return t();
        }
      }
    }, [e, t]);
    (0, i.useLayoutEffect)(a), (0, i.useLayoutEffect)(() => {
      let t = e.current;
      if (!t) return;
      l.set(t, a);
      let i = new ResizeObserver(a),
        r = () => {
          for (let e of (i.disconnect(), Array.from(t.children))) i.observe(e);
        },
        n = new MutationObserver(() => {
          r(), a();
        });
      return r(), n.observe(t, {
        childList: !0
      }), () => {
        l.delete(t), i.disconnect(), n.disconnect();
      };
    }, [e, a]);
  }(A, 0, () => {
    C.current && A.current && (C.current.style.minHeight = `${A.current.offsetHeight}px`);
  });
  let R = e.reduce((e, t) => t.a.length > e.a.length ? t : e, e[0]);
  return (0, t.jsxs)("div", {
    ref: C,
    className: "relative mt-6",
    children: [!u && (0, t.jsx)("div", {
      "aria-hidden": !0,
      inert: !0,
      className: "invisible",
      children: e.map(e => (0, t.jsx)(M, {
        q: e.q,
        a: e.id === R?.id ? e.a : null
      }, e.id))
    }), (0, t.jsx)("div", {
      ref: A,
      className: `shadow-[inset_0_1px_0_var(--line)] ${u ? "" : "absolute inset-x-0 top-0"}`,
      onKeyDown: e => {
        let t = Array.from(A.current?.querySelectorAll("[data-q]") ?? []),
          i = t.indexOf(e.target);
        if (i < 0) return;
        let r = {
          ArrowDown: i + 1,
          ArrowUp: i - 1,
          Home: 0,
          End: t.length - 1
        }[e.key];
        void 0 !== r && (e.preventDefault(), t[(r + t.length) % t.length]?.focus());
      },
      children: (0, t.jsxs)(r.f, {
        initial: !1,
        children: [h.map(e => {
          let i = f.includes(e.id),
            o = p.every(t => e.q.toLowerCase().includes(t)),
            l = p.length && !o ? function (e, t) {
              let i = e.toLowerCase(),
                r = Math.min(...t.map(e => i.indexOf(e)).filter(e => e >= 0));
              if (!Number.isFinite(r)) return null;
              let n = Math.max(e.lastIndexOf(". ", r), e.lastIndexOf("? ", r)),
                a = n >= 0 && r - n < 64 ? n + 2 : Math.max(0, r - 34);
              a > 0 && a !== n + 2 && (a = e.indexOf(" ", a) + 1);
              let s = Math.min(e.length, r + 70);
              return s < e.length && (s = e.lastIndexOf(" ", s)), `${a > 0 ? "…" : ""}${e.slice(a, s)}${s < e.length ? "…" : ""}`;
            }(e.a, p) : null;
          return (0, t.jsx)(n.f.div, {
            className: "overflow-hidden",
            initial: {
              height: 0,
              opacity: 0
            },
            animate: {
              height: "auto",
              opacity: 1
            },
            exit: {
              height: 0,
              opacity: 0
            },
            transition: {
              duration: .32,
              ease: a.J.out
            },
            children: (0, t.jsxs)("div", {
              className: "shadow-[inset_0_-1px_0_var(--line)]",
              children: [(0, t.jsx)("h3", {
                children: (0, t.jsxs)("button", {
                  type: "button",
                  "data-q": !0,
                  id: `${T}-q-${e.id}`,
                  "aria-expanded": i,
                  "aria-controls": `${T}-a-${e.id}`,
                  onClick: () => ((0, s.f)(), m(e.id)),
                  className: "ring-focus group flex w-full items-start gap-4 rounded-[6px] py-5 text-left",
                  children: [(0, t.jsxs)("span", {
                    className: "min-w-0 flex-1",
                    children: [(0, t.jsx)("span", {
                      className: `block ${v} text-ink`,
                      children: y(e.q, p)
                    }), (0, t.jsx)(r.f, {
                      initial: !1,
                      children: l && !i && (0, t.jsx)(n.f.span, {
                        className: "block overflow-hidden",
                        initial: {
                          height: 0,
                          opacity: 0
                        },
                        animate: {
                          height: "auto",
                          opacity: 1
                        },
                        exit: {
                          height: 0,
                          opacity: 0
                        },
                        transition: {
                          duration: .24,
                          ease: a.J.out
                        },
                        children: (0, t.jsx)("span", {
                          className: "block pt-1 text-footnote leading-[19px] text-ink-3",
                          children: y(l, p)
                        })
                      }, "line")
                    })]
                  }), (0, t.jsx)("span", {
                    className: "mt-px grid size-6 shrink-0 place-items-center rounded-[7px] supports-[corner-shape:squircle]:rounded-full supports-[corner-shape:squircle]:[corner-shape:squircle] bg-[color-mix(in_oklch,var(--ink)_5%,transparent)] text-ink-2 transition-colors ease-detent group-hover:bg-[color-mix(in_oklch,var(--ink)_9%,transparent)] group-hover:text-ink",
                    children: (0, t.jsx)(n.f.span, {
                      className: "grid place-items-center",
                      initial: !1,
                      animate: {
                        rotate: 45 * !!i
                      },
                      transition: a.y.snappy,
                      children: (0, t.jsx)(c.V, {
                        size: 14
                      })
                    })
                  })]
                })
              }), (0, t.jsx)(r.f, {
                initial: !1,
                children: i && (0, t.jsx)(n.f.div, {
                  id: `${T}-a-${e.id}`,
                  role: "region",
                  "aria-labelledby": `${T}-q-${e.id}`,
                  className: "overflow-hidden",
                  initial: {
                    height: 0,
                    opacity: 0
                  },
                  animate: {
                    height: "auto",
                    opacity: 1
                  },
                  exit: {
                    height: 0,
                    opacity: 0
                  },
                  transition: {
                    duration: .34,
                    ease: a.J.out
                  },
                  children: (0, t.jsxs)("div", {
                    className: "pb-5 pr-10",
                    children: [(0, t.jsx)("p", {
                      className: `max-w-[62ch] ${x} text-ink-2`,
                      children: y(e.a, p)
                    }), (0, t.jsx)(w, {
                      value: g[e.id],
                      onPick: t => _(e.id, t)
                    })]
                  })
                }, "a")
              })]
            })
          }, e.id);
        }), !h.length && (0, t.jsx)(n.f.div, {
          className: "overflow-hidden",
          initial: {
            height: 0,
            opacity: 0
          },
          animate: {
            height: "auto",
            opacity: 1
          },
          exit: {
            height: 0,
            opacity: 0
          },
          transition: {
            duration: .32,
            ease: a.J.out
          },
          children: (0, t.jsxs)("div", {
            className: "flex flex-col items-start gap-3 py-8",
            children: [(0, t.jsx)("p", {
              className: "text-callout text-ink-2",
              children: S ? `Nothing about “${S}” yet. The team can answer it directly.` : "Nothing in this topic yet."
            }), S && (0, t.jsx)(n.f.button, {
              type: "button",
              whileTap: a.X,
              onClick: () => ((0, s.f)(), E()),
              className: d.f.primary,
              children: "Ask the team"
            })]
          })
        }, "none")]
      })
    })]
  });
}
function M({
  q: e,
  a: i
}) {
  return (0, t.jsxs)("div", {
    className: "shadow-[inset_0_-1px_0_var(--line)]",
    children: [(0, t.jsxs)("div", {
      className: "flex items-start gap-4 py-5",
      children: [(0, t.jsx)("span", {
        className: `min-w-0 flex-1 ${v}`,
        children: e
      }), (0, t.jsx)("span", {
        className: "mt-px size-6 shrink-0"
      })]
    }), i && (0, t.jsxs)("div", {
      className: "pb-5 pr-10",
      children: [(0, t.jsx)("p", {
        className: `max-w-[62ch] ${x}`,
        children: i
      }), (0, t.jsx)("div", {
        className: "mt-4 h-7"
      })]
    })]
  });
}
function w({
  value: e,
  onPick: i
}) {
  let r = void 0 !== e;
  return (0, t.jsxs)("div", {
    className: "mt-4 grid h-7 text-footnote",
    children: [(0, t.jsxs)("span", {
      className: `col-start-1 row-start-1 flex items-center gap-1 transition-opacity ease-detent duration-200 ${r ? "pointer-events-none opacity-0" : ""}`,
      children: [(0, t.jsx)("span", {
        className: "mr-1.5 text-ink-3",
        children: "Did this help?"
      }), [!0, !1].map(e => (0, t.jsx)("button", {
        type: "button",
        tabIndex: r ? -1 : 0,
        onClick: () => ((0, s.f)(), i(e)),
        className: `${d.f.ghost} h-7 px-2`,
        children: e ? "Yes" : "No"
      }, String(e)))]
    }), (0, t.jsx)("span", {
      className: `pointer-events-none col-start-1 row-start-1 flex items-center text-ink-3 transition-opacity ease-detent duration-200 ${r ? "" : "opacity-0"}`,
      children: e ? "Glad it did. Thanks for saying." : "Thanks. We’ll make this one clearer."
    })]
  });
}
let S = [{
    id: "what",
    topic: "Product",
    q: "What does Swarm actually do on its own?",
    a: "A swarm of agents watches your cloud, endpoints, identities and code. They triage alerts, contain threats and propose fixes. Anything outside the guardrails you set waits for a person to approve it."
  }, {
    id: "replace",
    topic: "Product",
    q: "Does Swarm replace our SOC team?",
    a: "No. It takes the repetitive triage and containment work off your analysts and hands them a summary of what happened, what it did and what still needs a decision."
  }, {
    id: "approve",
    topic: "Product",
    q: "Which actions need a person to approve them?",
    a: "You decide. Guardrails are written as policy as code: each action can run automatically, run and notify, or wait for approval, scoped by asset, environment and severity."
  }, {
    id: "setup",
    topic: "Deployment",
    q: "How long does setup take?",
    a: "Connect a cloud account and Swarm starts mapping your attack surface right away. Each further connector, like your identity provider or code host, is added from the dashboard."
  }, {
    id: "integrations",
    topic: "Deployment",
    q: "Which tools does it integrate with?",
    a: "Every plan includes the full integrations catalogue: cloud providers, identity, endpoint, code hosts and ticketing, including Slack, Jira and PagerDuty for alerts and hand-offs."
  }, {
    id: "hosting",
    topic: "Deployment",
    q: "Can we host Swarm ourselves?",
    a: "Enterprise plans can run in a dedicated or self-hosted tenancy, so your data and the agents stay inside your own environment."
  }, {
    id: "data",
    topic: "Security",
    q: "Where is our data stored?",
    a: "Data is encrypted at rest and in transit, and you choose EU or US data residency when your workspace is created."
  }, {
    id: "compliance",
    topic: "Security",
    q: "Which compliance standards do you meet?",
    a: "Swarm is SOC 2 Type II audited and GDPR compliant. Enterprise plans add SSO, SCIM and a full audit log of every action the agents take."
  }, {
    id: "assets",
    topic: "Pricing",
    q: "What counts as a protected asset?",
    a: "Anything Swarm monitors and can act on: a cloud account’s resources, an endpoint, an identity or a code repository. Plans follow the assets you actually protect."
  }, {
    id: "overage",
    topic: "Pricing",
    q: "What happens if we go over our plan?",
    a: "Starter is free up to 50 assets. Pro includes 1,000 assets for $490 a month, then $0.40 per asset. Above 5,000 assets, Enterprise pricing applies."
  }],
  E = "font-['Inter_Tight',sans-serif]",
  T = () => window.location.assign("#");
FAQUI = {
  "default": function () {
    return (0, t.jsx)("section", {
      id: "faq",
      "data-theme": useMode(),
      className: "border-t border-white/10 text-white antialiased [--app-root:transparent]",
      style: {
        background: "linear-gradient(to bottom, rgb(11 67 162 / 0) 70%, rgb(11 67 162 / 0.04) 74%, rgb(11 67 162 / 0.14) 78%, rgb(11 67 162 / 0.3) 82%, rgb(11 67 162 / 0.5) 86%, rgb(11 67 162 / 0.7) 90%, rgb(11 67 162 / 0.86) 94%, rgb(11 67 162 / 0.96) 97.5%, rgb(11 67 162) 100%) no-repeat, #010101"
      },
      children: (0, t.jsx)(_, {
        product: "Swarm",
        heading: (0, t.jsxs)("div", {
          className: "flex flex-col gap-[18px]",
          children: [(0, t.jsx)("span", {
            className: "self-start rounded-[4px] bg-[#0b43a2] px-2 py-1 font-['Geist_Mono',monospace] text-sm uppercase leading-none text-white",
            children: "FAQ"
          }), (0, t.jsxs)("h2", {
            className: `${E} text-4xl leading-[1.08] tracking-[-0.02em] text-white sm:text-5xl`,
            children: ["Questions,", (0, t.jsx)("br", {}), "answered."]
          })]
        }),
        layoutClassName: "relative max-w-[1710px] px-[var(--edge)] pt-16 pb-16 @4xl:before:absolute @4xl:before:inset-y-0 @4xl:before:left-[calc(var(--edge)+360px+var(--spacing)*8)] @4xl:before:w-px @4xl:before:bg-white/[0.12]",
        subline: "Search, or browse by topic. If it isn’t here, an engineer will answer.",
        questions: S,
        contact: !1,
        onAsk: T,
        accent: "#2C4CFD",
        className: `${E} [&_label]:rounded-[10px] supports-[corner-shape:squircle]:[&_label]:rounded-[18px] supports-[corner-shape:squircle]:[&_label]:[corner-shape:squircle] [&_[role=radio]]:h-[36px] [&_[role=radio]]:px-[14px] [&_[role=radio]]:text-[14px] [&_[role=radio]>.absolute]:bg-[#2C4CFD] [&_[role=radio]>.absolute]:shadow-none [&_[role=radio][aria-checked=true]>span:last-child]:text-white [&_[role=radiogroup]]:rounded-[10px] [&_[role=radio]]:rounded-[8px] [&_[role=radio]>.absolute]:rounded-[8px] supports-[corner-shape:squircle]:[&_[role=radiogroup]]:rounded-[16px] supports-[corner-shape:squircle]:[&_[role=radiogroup]]:[corner-shape:squircle] supports-[corner-shape:squircle]:[&_[role=radio]]:rounded-[14px] supports-[corner-shape:squircle]:[&_[role=radio]]:[corner-shape:squircle] supports-[corner-shape:squircle]:[&_[role=radio]>.absolute]:rounded-[14px] supports-[corner-shape:squircle]:[&_[role=radio]>.absolute]:[corner-shape:squircle] overflow-x-clip! overflow-y-visible! [&>section>div:first-child]:@4xl:top-16`
      })
    });
  }
};
