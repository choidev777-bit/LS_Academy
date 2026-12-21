// UI component adapted from the public Swarm AI demo.
import * as JSX from "react/jsx-runtime";
import { ClassesUI } from "./Classes.js";
import * as React from "react";
export let TimelineUI, SpringsUI, MathUtilsUI, AnimateUI, AnimationUtilsUI, DrawUI, TextSplitterUI, AnimationUI, ChartWrapperUI, AnimationsUI, ResizeUI;
let t,
  i,
  r,
  n,
  a = window,
  s = document,
  o = {
    replace: 0,
    none: 1,
    blend: 2
  },
  l = Symbol(),
  u = Symbol(),
  h = Symbol(),
  c = Symbol(),
  d = Symbol(),
  p = [],
  f = ((r = new Map()).set("x", "translateX"), r.set("y", "translateY"), r.set("z", "translateZ"), r),
  m = ["perspective", "translateX", "translateY", "translateZ", "rotate", "rotateX", "rotateY", "rotateZ", "scale", "scaleX", "scaleY", "scaleZ", "skew", "skewX", "skewY"],
  g = m.reduce((e, t) => ({
    ...e,
    [t]: t + "("
  }), {}),
  v = () => {},
  x = /\)\s*[-.\d]/,
  _ = /(^#([\da-f]{3}){1,2}$)|(^#([\da-f]{4}){1,2}$)/i,
  y = /rgb\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*\)/i,
  b = /rgba\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*,\s*(-?\d+|-?\d*.\d+)\s*\)/i,
  M = /hsl\(\s*(-?\d+|-?\d*.\d+)\s*,\s*(-?\d+|-?\d*.\d+)%\s*,\s*(-?\d+|-?\d*.\d+)%\s*\)/i,
  w = /hsla\(\s*(-?\d+|-?\d*.\d+)\s*,\s*(-?\d+|-?\d*.\d+)%\s*,\s*(-?\d+|-?\d*.\d+)%\s*,\s*(-?\d+|-?\d*.\d+)\s*\)/i,
  S = /[-+]?\d*\.?\d+(?:e[-+]?\d)?/gi,
  E = /^([-+]?\d*\.?\d+(?:e[-+]?\d+)?)([a-z]+|%)$/i,
  T = /([a-z])([A-Z])/g,
  A = /(\*=|\+=|-=)/,
  C = /var\(\s*(--[\w-]+)(?:\s*,\s*([^)]+))?\s*\)/,
  R = {
    id: null,
    keyframes: null,
    playbackEase: null,
    playbackRate: 1,
    frameRate: 240,
    loop: 0,
    reversed: !1,
    alternate: !1,
    autoplay: !0,
    persist: !1,
    duration: 1e3,
    delay: 0,
    loopDelay: 0,
    ease: "out(2)",
    composition: o.replace,
    modifier: e => e,
    onBegin: v,
    onBeforeUpdate: v,
    onUpdate: v,
    onLoop: v,
    onPause: v,
    onComplete: v,
    onRender: v
  },
  N = {
    defaults: R,
    precision: 4,
    timeScale: 1,
    tickThreshold: 200,
    editor: null
  },
  P = {
    version: "4.5.0",
    engine: null
  };
a.AnimeJS || (a.AnimeJS = []), a.AnimeJS.push(P);
let L = e => e.replace(T, "$1-$2").toLowerCase(),
  D = (e, t) => 0 === e.indexOf(t),
  I = Date.now,
  U = Array.isArray,
  k = e => e && e.constructor === Object,
  F = e => "number" == typeof e && !isNaN(e),
  O = e => "string" == typeof e,
  B = e => "function" == typeof e,
  z = e => void 0 === e,
  j = e => z(e) || null === e,
  G = e => e instanceof SVGElement,
  H = e => !N.defaults.hasOwnProperty(e),
  V = ["opacity", "rotate", "overflow", "color"],
  W = e => O(e) ? parseFloat(e) : e,
  X = Math.pow,
  $ = Math.sqrt,
  q = Math.sin,
  Y = Math.cos,
  Z = Math.abs,
  K = Math.exp,
  J = Math.ceil,
  Q = Math.floor,
  ee = Math.asin,
  et = Math.atan2,
  ei = Math.PI,
  er = Math.round,
  en = (e, t, i) => e < t ? t : e > i ? i : e,
  ea = (e, t) => {
    if (t < 0) return e;
    if (!t) return er(e);
    let i = 10 ** t;
    return er(e * i) / i;
  },
  es = (e, t, i) => 1 === i ? t : 0 === i ? e : e + (t - e) * i,
  eo = e => 1 / 0 === e ? 1e12 : -1 / 0 === e ? -1e12 : e,
  el = e => e <= 1e-11 ? 1e-11 : eo(ea(e, 11)),
  eu = e => U(e) ? [...e] : e,
  eh = (e, t) => {
    let i = {
      ...e
    };
    for (let r in t) {
      let n = e[r];
      i[r] = z(n) ? t[r] : n;
    }
    return i;
  },
  ec = (e, t, i, r = "_prev", n = "_next") => {
    let a = e._head,
      s = n;
    for (i && (a = e._tail, s = r); a;) {
      let e = a[s];
      t(a), a = e;
    }
  },
  ed = (e, t, i = "_prev", r = "_next") => {
    let n = t[i],
      a = t[r];
    n ? n[r] = a : e._head = a, a ? a[i] = n : e._tail = n, t[i] = null, t[r] = null;
  },
  ep = (e, t, i, r = "_prev", n = "_next") => {
    let a = e._tail;
    for (; a && i && i(a, t);) a = a[r];
    let s = a ? a[n] : e._head;
    a ? a[n] = t : e._head = t, s ? s[r] = t : e._tail = t, t[r] = a, t[n] = s;
  },
  ef = e => {
    let t = "";
    for (let i = 0, r = m.length; i < r; i++) {
      let r = m[i],
        n = e[r];
      if (void 0 !== n) {
        if ("translateX" === r) {
          let r = e.translateY;
          if (void 0 !== r) {
            let a = e.translateZ;
            void 0 !== a ? (t += `translate3d(${n},${r},${a}) `, i += 2) : (t += `translate(${n},${r}) `, i += 1);
            continue;
          }
        }
        if ("scaleX" === r && void 0 === e.scale) {
          let r = e.scaleY;
          if (void 0 !== r) {
            let a = e.scaleZ;
            void 0 !== a ? (t += `scale3d(${n},${r},${a}) `, i += 2) : (t += `scale(${n},${r}) `, i += 1);
            continue;
          }
        }
        t += `${g[r]}${n}) `;
      }
      "rotateZ" === r && void 0 !== e.rotate3d && (t += `rotate3d(${e.rotate3d}) `);
    }
    return void 0 !== e.matrix && (t += `matrix(${e.matrix}) `), void 0 !== e.matrix3d && (t += `matrix3d(${e.matrix3d}) `), t;
  },
  em = [];
function eg(e, t) {
  if (!e) return null;
  let i = em.length;
  n: for (let r = 0; r < i; r++) {
    let i = em[r];
    if (i.detect && !i.detect(e)) continue;
    let n = i.targetAdapters;
    for (let i = 0, r = n.length; i < r; i++) {
      let r = n[i];
      if (r.detect(e)) {
        let i = r.props[t];
        if (i && (!i.gate || i.gate(e))) return i;
        break n;
      }
    }
  }
  for (let r = 0; r < i; r++) {
    let i = em[r];
    if (i.detect && !i.detect(e)) continue;
    let n = i.propertyResolvers;
    for (let i = 0, r = n.length; i < r; i++) {
      let r = n[i](e, t);
      if (r) return r;
    }
  }
  return null;
}
let ev = (e, t, i) => (i < 0 && (i += 1), i > 1 && (i -= 1), i < 1 / 6 ? e + (t - e) * 6 * i : i < .5 ? t : i < 2 / 3 ? e + (t - e) * (2 / 3 - i) * 6 : e),
  ex = (e, t) => z(e) ? t : e,
  e_ = (e, t) => {
    let i = e.match(C),
      r = t[u] ? t : document.documentElement,
      n = getComputedStyle(r)?.getPropertyValue(i[1]);
    return (!n || "" === n.trim()) && i[2] && (n = i[2].trim()), n || 0;
  },
  ey = (e, t, i, r, n, a) => {
    if (B(e)) {
      if (!n) {
        let n = e(t, i, r, a);
        return isNaN(+n) ? n || 0 : +n;
      }
      let s = () => {
        let n = e(t, i, r, a);
        return isNaN(+n) ? n || 0 : +n;
      };
      return n.func = s, s();
    }
    if (O(e) && D(e, "var(")) {
      if (!n) return e_(e, t);
      let i = () => e_(e, t);
      return n.func = i, i();
    }
    return e;
  },
  eb = (e, t) => e[u] ? e[h] && ((e, t) => {
    if (V.includes(t)) return !1;
    if (e.getAttribute(t) || t in e) {
      if ("scale" === t) {
        let t = e.parentNode;
        return t && "filter" === t.tagName;
      }
      return !0;
    }
  })(e, t) ? 1 : m.includes(t) || f.get(t) ? 3 : D(t, "--") ? 4 : t in e.style ? 2 : t in e ? 0 : 1 : 0,
  eM = (e, t, i) => {
    let r = e.style[t];
    r && i && (i[t] = r);
    let n = r || getComputedStyle(e[d] || e).getPropertyValue(t);
    return "auto" === n ? "0" : n;
  },
  ew = (e, t, i, r) => {
    let n = z(i) ? eb(e, t) : i,
      a = eg(e, t);
    if (a) {
      let i = a.get(e);
      return i && r && (r[t] = i), null == i ? 0 : i;
    }
    if (0 === n) {
      let i = e[t];
      return i && r && (r[t] = i), i || 0;
    }
    if (1 === n) {
      let i = e.getAttribute(t);
      return i && r && (r[t] = i), i;
    }
    return 3 === n ? ((e, t, i) => {
      let r = e.style.transform;
      if (r) {
        let n,
          a = e[c],
          s = 0,
          o = r.length;
        for (; s < o;) {
          for (; s < o && 32 === r.charCodeAt(s);) s++;
          if (s >= o) break;
          let e = s;
          for (; s < o && 40 !== r.charCodeAt(s);) s++;
          if (s >= o) break;
          let t = r.substring(e, s),
            i = 1,
            l = s + 1,
            u = -1,
            h = -1;
          for (s++; s < o && i > 0;) {
            let e = r.charCodeAt(s);
            40 === e ? i++ : 41 === e ? i-- : 44 === e && 1 === i && (-1 === u ? u = s : -1 === h && (h = s)), s++;
          }
          let c = s - 1;
          "translate" === t || "translate3d" === t ? (-1 === u ? a.translateX = r.substring(l, c).trim() : (a.translateX = r.substring(l, u).trim(), -1 === h ? a.translateY = r.substring(u + 1, c).trim() : (a.translateY = r.substring(u + 1, h).trim(), a.translateZ = r.substring(h + 1, c).trim())), n = r.substring(l, c)) : "scale" === t || "scale3d" === t ? -1 === u ? a.scale = r.substring(l, c).trim() : (a.scaleX = r.substring(l, u).trim(), -1 === h ? a.scaleY = r.substring(u + 1, c).trim() : (a.scaleY = r.substring(u + 1, h).trim(), a.scaleZ = r.substring(h + 1, c).trim())) : a[t] = r.substring(l, c);
        }
        if ("translate3d" === t && n) return i && (i[t] = n), n;
        let l = a[t];
        if (!z(l)) return i && (i[t] = l), l;
      }
      return "translate3d" === t ? "0px, 0px, 0px" : "rotate3d" === t ? "0, 0, 0, 0deg" : D(t, "scale") ? "1" : D(t, "rotate") || D(t, "skew") ? "0deg" : "0px";
    })(e, t, r) : 4 === n ? eM(e, t, r).trimStart() : eM(e, t, r);
  },
  eS = (e, t, i) => "-" === i ? e - t : "+" === i ? e + t : e * t,
  eE = () => ({
    t: 0,
    n: 0,
    u: null,
    o: null,
    d: null,
    s: null
  }),
  eT = (e, t) => {
    if (t.t = 0, t.n = 0, t.u = null, t.o = null, t.d = null, t.s = null, !e) return t;
    let i = +e;
    if (!isNaN(i)) return t.n = i, t;
    let r = e;
    "=" === r[1] && (t.o = r[0], r = r.slice(2));
    let n = !r.includes(" ") && E.exec(r);
    if (n) return t.t = 1, t.n = +n[1], t.u = n[2], t;
    if (t.o) return t.n = +r, t;
    if ((e => _.test(e) || (D(e, "rgb") || D(e, "hsl")) && (")" === e[e.length - 1] || !x.test(e)))(r)) return t.t = 2, t.d = (e => {
      let t, i, r, n;
      return D(e, "rgb") ? (i = z((t = y.exec(e) || b.exec(e))[4]) ? 1 : +t[4], [+t[1], +t[2], +t[3], i]) : _.test(e) ? (n = 4 === (r = e.length) || 5 === r, [+("0x" + e[1] + e[n ? 1 : 2]), +("0x" + e[n ? 2 : 3] + e[n ? 2 : 4]), +("0x" + e[n ? 3 : 5] + e[n ? 3 : 6]), 5 === r || 9 === r ? +(("0x" + e[n ? 4 : 7] + e[n ? 4 : 8]) / 255).toFixed(3) : 1]) : D(e, "hsl") ? (e => {
        let t,
          i,
          r,
          n = M.exec(e) || w.exec(e),
          a = n[1] / 360,
          s = n[2] / 100,
          o = n[3] / 100,
          l = z(n[4]) ? 1 : +n[4];
        if (0 === s) t = i = r = o;else {
          let e = o < .5 ? o * (1 + s) : o + s - o * s,
            n = 2 * o - e;
          t = ea(255 * ev(n, e, a + 1 / 3), 0), i = ea(255 * ev(n, e, a), 0), r = ea(255 * ev(n, e, a - 1 / 3), 0);
        }
        return [t, i, r, l];
      })(e) : [0, 0, 0, 1];
    })(r), t;
    {
      let e = r.match(S);
      return t.t = 3, t.d = e ? e.map(Number) : [], t.s = r.split(S) || [], t;
    }
  },
  eA = (e, t) => (t.t = e._valueType, t.n = e._toNumber, t.u = e._unit, t.o = null, t.d = eu(e._toNumbers), t.s = eu(e._strings), t),
  eC = eE(),
  eR = (e, t, i) => {
    let r = e._modifier,
      n = e._fromNumbers,
      a = e._toNumbers,
      s = e._strings,
      o = s[0];
    for (let l = 0, u = a.length; l < u; l++) {
      let u = r(ea(es(n[l], a[l], t), i)),
        h = s[l + 1];
      o += `${h ? u + h : u}`, e._numbers[l] = u;
    }
    return o;
  },
  eN = (e, t, i, r, n) => {
    let a = e.parent,
      s = e.duration,
      l = e.completed,
      u = e.iterationDuration,
      h = e.iterationCount,
      d = e._currentIteration,
      p = e._loopDelay,
      f = e._reversed,
      m = e._alternate,
      g = e._hasChildren,
      v = e._delay,
      x = e._currentTime,
      _ = v + u,
      y = t - v,
      b = en(x, -v, s),
      M = en(y, -v, s),
      w = y - x,
      S = M > 0,
      E = M >= s,
      T = s <= 1e-11,
      A = 2 === n,
      C = 0,
      R = y,
      P = 0;
    if (h > 1) {
      let t = u + (E ? 0 : p),
        i = ~~(M / t);
      e._currentIteration = en(i, 0, h), E && e._currentIteration--, C = e._currentIteration % 2, R = M - i * t || 0;
    }
    let L = f ^ (m && C),
      D = e._ease,
      I = E ? L ? 0 : s : L ? u - R : R;
    D && (I = u * D(I / u) || 0);
    let U = (a ? a.backwards : y < x) ? !L : !!L;
    if (e._currentTime = y, e._iterationTime = I, e.backwards = U, S && !e.began ? (e.began = !0, i || a && (U || !a.began) || e.onBegin(e)) : y <= 0 && (e.began = !1), i || g || !S || e._currentIteration === d || e.onLoop(e), A || 1 === n && (t >= (a && v > 0 ? 0 : v) && t <= _ || t <= v && b > v || t >= _ && b !== s) || I >= _ && b !== s || I <= v && b > 0 && !E || t <= b && b === s && l || E && !l && T) {
      if (S && (e.computeDeltaTime(b), i || e.onBeforeUpdate(e)), !g) {
        let t,
          n,
          s,
          l,
          u = A || (U ? -1 * w : w) >= N.tickThreshold,
          h = ea(e._offset + (a ? a._offset : 0) + v + I, 12),
          d = e._head,
          p = 0;
        for (; d;) {
          let e = d._composition,
            i = d._currentTime,
            a = d._changeDuration,
            f = d._absoluteStartTime + d._changeDuration,
            m = d._nextRep,
            g = d._prevRep,
            v = e !== o.none,
            x = g ? g._absoluteStartTime + g._changeDuration : 0,
            _ = g && g.parent !== d.parent,
            y = !m || m._isOverridden ? f : m.parent === d.parent ? f + m._delay : m._absoluteStartTime < m._absoluteUpdateStartTime ? m._absoluteStartTime : m._absoluteUpdateStartTime;
          if ((u || (i !== a || h <= y || g && !_ && (!m || m.parent !== d.parent)) && (0 !== i || h >= d._absoluteStartTime || _ && !d._hasFromValue && !g._isOverridden && h >= x || m && !m._isOverridden && m.parent === d.parent && 0 !== m._currentTime && I < m._startTime)) && (!g || _ || I >= d._startTime) && (!v || !d._isOverridden && (!d._isOverlapped || h <= f) && (!m || m._isOverridden || h <= y) && (!g || g._isOverridden || (_ ? h >= d._absoluteStartTime || !d._hasFromValue && h >= x : h >= x + d._delay)))) {
            let i,
              u,
              h = d._currentTime = en(I - d._startTime, 0, a),
              f = d._ease(h / d._updateDuration),
              m = d._modifier,
              g = d._valueType,
              x = d._tweenType,
              _ = 0 === x,
              y = 0 === g,
              b = y && _ || 0 === f || 1 === f ? -1 : N.precision;
            if (y) i = u = m(ea(es(d._fromNumber, d._toNumber, f), b));else if (1 === g) u = m(ea(es(d._fromNumber, d._toNumber, f), b)), i = `${u}${d._unit}`;else if (2 === g) {
              let e = d._numbers,
                t = d._fromNumbers,
                n = d._toNumbers,
                a = 1 - f,
                s = t[0],
                o = t[1],
                l = t[2],
                u = n[0],
                h = n[1],
                c = n[2];
              e[0] = m(Math.sqrt(s * s * a + u * u * f)), e[1] = m(Math.sqrt(o * o * a + h * h * f)), e[2] = m(Math.sqrt(l * l * a + c * c * f)), e[3] = m(es(t[3], n[3], f)), (!d._setter || r) && (i = `rgba(${ea(e[0], 0)},${ea(e[1], 0)},${ea(e[2], 0)},${e[3]})`);
            } else 3 === g && (i = eR(d, f, b));
            if (v && (d._number = u), r || e === o.blend) d._value = i;else {
              let e = d.property;
              t = d.target, d._setter ? d._setter(t, u, d) : _ ? t[e] = i : 1 === x ? t.setAttribute(e, i) : (n = t.style, 3 === x ? (t !== s && (s = t, l = t[c]), l[e] = i, p = 1) : 2 === x ? n[e] = i : 4 === x && n.setProperty(e, i)), S && (P = 1);
            }
          } else i && g && !_ && I < d._startTime && (d._currentTime = 0);
          p && d._renderTransforms && (n.transform = ef(l), p = 0), d = d._next;
        }
        !i && P && e.onRender(e);
      }
      !i && S && e.onUpdate(e);
    }
    return a && T ? !i && (a.began && !U && y > 0 && !l || U && y <= 1e-11 && l) && (e.onComplete(e), e.completed = !U) : S && E ? 1 / 0 === h ? e._startTime += e.duration : e._currentIteration >= h - 1 && (e.paused = !0, !l && !g && (e.completed = !0, i || a && (U || !a.began) || (e.onComplete(e), e._resolve(e)))) : e.completed = !1, P;
  },
  eP = (e, t, i, r, n) => {
    let a = e._currentIteration;
    if (eN(e, t, i, r, n), e._hasChildren) {
      let s = e.backwards,
        o = r ? t : e._iterationTime,
        l = I(),
        u = 0,
        h = !0;
      if (!r && e._currentIteration !== a) {
        let t = e.iterationDuration;
        ec(e, e => {
          if (s) {
            let r = e.duration,
              n = e._offset + e._delay;
            i || !(r <= 1e-11) || n && n + r !== t || e.onComplete(e);
          } else e.completed || e.backwards || !(e._currentTime < e.iterationDuration) || eN(e, t, i, 1, 2), e.began = !1, e.completed = !1;
        }), i || e.onLoop(e);
      }
      ec(e, t => {
        let a = ea((o - t._offset) * t._speed, 12);
        if (s && a > t._delay + t.duration) return;
        let c = t._fps < e._fps ? t.requestTick(l) : n;
        u += eN(t, a, i, r, c), !t.completed && h && (h = !1);
      }, s), !i && u && e.onRender(e), (h || s) && e._currentTime >= e.duration && (e.paused = !0, !e.completed && (e.completed = !0, i || (e.onComplete(e), e._resolve(e))));
    }
  },
  eL = {},
  eD = (e, t, i) => {
    if (3 === i) return f.get(e) || e;
    if (!(2 === i || 1 === i && G(t) && e in t.style)) return e;
    {
      let t = eL[e];
      if (t) return t;
      {
        let t = e ? L(e) : e;
        return eL[e] = t, t;
      }
    }
  },
  eI = (e, t = !1) => (e._hasChildren ? ec(e, e => eI(e, t), !0) : (e.pause(), ec(e, i => {
    let r = i.property,
      n = i.target,
      a = i._tweenType,
      s = i._inlineValue,
      o = j(s) || "" === s;
    if (i._setter) {
      if (!t && !o) {
        if (eT(s, eC), eC.d) {
          let e = eC.d,
            t = i._numbers;
          for (let i = 0, r = e.length; i < r; i++) t[i] = e[i];
        } else i._number = eC.n;
        i._setter(i.target, i._number, i);
      }
    } else if (0 === a) t || o || (n[r] = s);else if (n[u]) if (1 === a) t || (o ? n.removeAttribute(r) : n.setAttribute(r, s));else {
      let e = n.style;
      if (3 === a) {
        let t = n[c];
        o ? delete t[r] : t[r] = s, i._renderTransforms && (Object.keys(t).length ? e.transform = ef(t) : e.removeProperty("transform"));
      } else o ? e.removeProperty(L(r)) : e[r] = s;
    }
    n[u] && e._tail === i && e.targets.forEach(e => {
      e.getAttribute && "" === e.getAttribute("style") && e.removeAttribute("style");
    });
  })), e);
class eU {
  constructor(e = 0) {
    this.deltaTime = 0, this._currentTime = e, this._lastTickTime = e, this._startTime = e, this._lastTime = e, this._frameDuration = 1e3 / 240, this._fps = 240, this._speed = 1, this._hasChildren = !1, this._head = null, this._tail = null;
  }
  get fps() {
    return this._fps;
  }
  set fps(e) {
    let t = +e,
      i = t < 1e-11 ? 1e-11 : t;
    i > R.frameRate && (R.frameRate = i), this._fps = i, this._frameDuration = 1e3 / i;
  }
  get speed() {
    return this._speed;
  }
  set speed(e) {
    let t = +e;
    this._speed = t < 1e-11 ? 1e-11 : t;
  }
  requestTick(e) {
    let t = this._frameDuration,
      i = e - this._lastTickTime,
      r = .25 * t;
    return i + (r < 4 ? r : 4) < t ? 0 : (this._lastTickTime = i >= t ? e - i % t : e, 1);
  }
  computeDeltaTime(e) {
    let t = e - this._lastTime;
    return this.deltaTime = t, this._lastTime = e, t;
  }
}
let ek = {
    animation: null,
    update: v
  },
  eF = requestAnimationFrame,
  eO = cancelAnimationFrame,
  eB = (P.engine = n = new class e extends eU {
    constructor(e) {
      super(e), this.useDefaultMainLoop = !0, this.pauseOnDocumentHidden = !0, this.defaults = R, this.paused = !0, this.reqId = 0;
    }
    update() {
      let e = this._currentTime = I();
      if (this.requestTick(e)) {
        this.computeDeltaTime(e);
        let t = this._speed,
          i = this._fps,
          r = this._head;
        for (; r;) {
          let n = r._next;
          r.paused ? (ed(this, r), this._hasChildren = !!this._tail, r._running = !1, r.completed && !r._cancelled && r.cancel()) : eP(r, (e - r._startTime) * r._speed * t, 0, 0, r._fps < i ? r.requestTick(e) : 1), r = n;
        }
        ek.update();
      }
    }
    wake() {
      return this.useDefaultMainLoop && !this.reqId && (this.requestTick(I()), this.reqId = eF(ez)), this;
    }
    pause() {
      if (this.reqId) return this.paused = !0, ej();
    }
    resume() {
      if (this.paused) return this.paused = !1, ec(this, e => e.resetTime()), this.wake();
    }
    get speed() {
      return this._speed * (1 === N.timeScale ? 1 : 1e3);
    }
    set speed(e) {
      let t = e * N.timeScale;
      this._speed !== t && (this._speed = t, ec(this, e => e.speed = e._speed));
    }
    get timeUnit() {
      return 1 === N.timeScale ? "ms" : "s";
    }
    set timeUnit(e) {
      let t = "s" === e,
        i = t ? .001 : 1;
      if (N.timeScale !== i) {
        N.timeScale = i, N.tickThreshold = 200 * i;
        let e = t ? .001 : 1e3;
        this.defaults.duration *= e, this._speed *= e;
      }
    }
    get precision() {
      return N.precision;
    }
    set precision(e) {
      N.precision = e;
    }
  }(I()), s.addEventListener("visibilitychange", () => {
    n.pauseOnDocumentHidden && (s.hidden ? n.pause() : n.resume());
  }), n),
  ez = () => {
    eB._head ? (eB.reqId = eF(ez), eB.update()) : eB.reqId = 0;
  },
  ej = () => (eO(eB.reqId), eB.reqId = 0, eB),
  eG = {
    _rep: new WeakMap(),
    _add: new Map()
  },
  eH = (e, t, i = "_rep") => {
    let r = eG[i],
      n = r.get(e);
    return n || (n = {}, r.set(e, n)), n[t] ? n[t] : n[t] = {
      _head: null,
      _tail: null
    };
  },
  eV = (e, t) => e._isOverridden || e._absoluteStartTime > t._absoluteStartTime,
  eW = e => {
    e._isOverlapped = 1, e._isOverridden = 1, e._changeDuration = 1e-11, e._currentTime = 1e-11;
  },
  eX = (e, t) => {
    let i = e._composition;
    if (i === o.replace) {
      let i = e._absoluteStartTime;
      ep(t, e, eV, "_prevRep", "_nextRep");
      let r = e._prevRep;
      if (r) {
        let t = r.parent,
          n = r._absoluteEndTime;
        if (e.parent.id !== t.id && t.iterationCount > 1 && n + (t.duration - t.iterationDuration) > i) {
          eW(r);
          let e = r._prevRep;
          for (; e && e.parent.id === t.id;) eW(e), e = e._prevRep;
        }
        let a = e._absoluteUpdateStartTime;
        if (n > a) {
          let e = r._startTime,
            t = ea(a - (n - (e + r._updateDuration)) - e, 12);
          r._changeDuration = t, r._currentTime = t, r._isOverlapped = 1, t < 1e-11 && eW(r);
        }
        let s = e.parent.parent;
        if (!s || s !== t.parent) {
          let e = !0;
          if (ec(t, t => {
            t._isOverlapped || (e = !1);
          }), e) {
            let e = t.parent;
            if (e) {
              let i = !0;
              ec(e, e => {
                e !== t && ec(e, e => {
                  e._isOverlapped || (i = !1);
                });
              }), i && e.cancel();
            } else t.cancel();
          }
        }
      }
    } else if (i === o.blend) {
      var r;
      let t,
        i = eH(e.target, e.property, "_add"),
        n = (r = eG._add, (t = ek.animation) || (ek.animation = t = {
          duration: 1e-11,
          computeDeltaTime: v,
          _offset: 0,
          _delay: 0,
          _head: null,
          _tail: null
        }, ek.update = () => {
          r.forEach(e => {
            for (let t in e) {
              let i = e[t],
                r = i._head;
              if (r) {
                let e = r._valueType,
                  t = 3 === e || 2 === e ? eu(r._fromNumbers) : null,
                  n = r._fromNumber,
                  a = i._tail;
                for (; a && a !== r;) {
                  if (t) for (let e = 0, i = a._numbers.length; e < i; e++) t[e] += a._numbers[e];else n += a._number;
                  a = a._prevAdd;
                }
                r._toNumber = n, r._toNumbers = t;
              }
            }
          }), eN(t, 1, 1, 0, 2);
        }), t),
        a = i._head;
      a || ((a = {
        ...e
      })._composition = o.replace, a._updateDuration = 1e-11, a._startTime = 0, a._numbers = eu(e._fromNumbers), a._number = 0, a._next = null, a._prev = null, ep(i, a), ep(n, a));
      let s = e._toNumber;
      if (e._fromNumber = a._fromNumber - s, e._toNumber = 0, e._numbers = eu(e._fromNumbers), e._number = 0, a._fromNumber = s, e._toNumbers.length) {
        let t = eu(e._toNumbers);
        t.forEach((t, i) => {
          e._fromNumbers[i] = a._fromNumbers[i] - t, e._toNumbers[i] = 0;
        }), a._fromNumbers = t;
      }
      ep(i, e, null, "_prevAdd", "_nextAdd");
    }
    return e;
  },
  e$ = e => {
    let t = e._composition;
    if (t !== o.none) {
      let i = e.target,
        r = e.property;
      if (ed(eG._rep.get(i)[r], e, "_prevRep", "_nextRep"), t === o.blend) {
        let t = eG._add,
          n = t.get(i);
        if (!n) return;
        let a = n[r],
          s = ek.animation;
        ed(a, e, "_prevAdd", "_nextAdd");
        let o = a._head;
        if (o && o === a._tail) {
          ed(a, o, "_prevAdd", "_nextAdd"), ed(s, o);
          let e = !0;
          for (let t in n) if (n[t]._head) {
            e = !1;
            break;
          }
          e && t.delete(i);
        }
      }
    }
    return e;
  },
  eq = (e, t, i) => {
    let r = !1;
    return ec(t, n => {
      let a = n.target;
      if (e.includes(a)) {
        let e = n.property,
          s = eD(i, a, n._tweenType);
        (!s || s && s === e) && (n.parent._tail === n && 3 === n._tweenType && n._prev && 3 === n._prev._tweenType && (n._prev._renderTransforms = 1), ed(t, n), e$(n), r = !0);
      }
    }, !0), r;
  },
  eY = (e, t, i) => {
    let r,
      n = t || eB;
    if (n._hasChildren) {
      let t = 0;
      ec(n, a => {
        if (!a._hasChildren) if ((r = eq(e, a, i)) && !a._head) a.cancel(), ed(n, a);else {
          let e = a._offset + a._delay + a.duration;
          e > t && (t = e);
        }
        a._head ? eY(e, a, i) : a._hasChildren = !1;
      }, !0), z(n.iterationDuration) || (n.iterationDuration = t);
    } else r = eq(e, n, i);
    r && !n._head && (n._hasChildren = !1, n.cancel && n.cancel());
  },
  eZ = e => (e.paused = !0, e.began = !1, e.completed = !1, e),
  eK = e => (e._cancelled && (e._hasChildren ? ec(e, eK) : ec(e, e => {
    e._composition !== o.none && eX(e, eH(e.target, e.property));
  }), e._cancelled = 0), e),
  eJ = 0,
  eQ = (e, t) => e._priority > t._priority;
class e0 extends eU {
  constructor(e = {}, t = null, i = 0) {
    super(0), ++eJ;
    let {
      id: r,
      delay: n,
      duration: a,
      reversed: s,
      alternate: o,
      loop: l,
      loopDelay: u,
      autoplay: h,
      frameRate: c,
      playbackRate: d,
      priority: p,
      onComplete: f,
      onLoop: m,
      onPause: g,
      onBegin: x,
      onBeforeUpdate: _,
      onUpdate: y
    } = e;
    let b = t ? 0 : eB._lastTickTime,
      M = t ? t.defaults : N.defaults,
      w = B(n) || z(n) ? M.delay : +n,
      S = B(a) || z(a) ? 1 / 0 : +a,
      E = ex(l, M.loop),
      T = ex(u, M.loopDelay),
      A = !0 === E || 1 / 0 === E || E < 0 ? 1 / 0 : E + 1,
      C = 0;
    t ? C = i : (eB.reqId || eB.requestTick(I()), C = (eB._lastTickTime - eB._startTime) * N.timeScale), this.id = z(r) ? eJ : r, this.parent = t, this.duration = eo((S + T) * A - T) || 1e-11, this.backwards = !1, this.paused = !0, this.began = !1, this.completed = !1, this.onBegin = x || M.onBegin, this.onBeforeUpdate = _ || M.onBeforeUpdate, this.onUpdate = y || M.onUpdate, this.onLoop = m || M.onLoop, this.onPause = g || M.onPause, this.onComplete = f || M.onComplete, this.iterationDuration = S, this.iterationCount = A, this._autoplay = !t && ex(h, M.autoplay), this._offset = C, this._delay = w, this._loopDelay = T, this._iterationTime = 0, this._currentIteration = 0, this._resolve = v, this._running = !1, this._reversed = +ex(s, M.reversed), this._reverse = this._reversed, this._cancelled = 0, this._alternate = ex(o, M.alternate), this._prev = null, this._next = null, this._lastTickTime = b, this._startTime = b, this._lastTime = b, this._fps = ex(c, M.frameRate), this._speed = ex(d, M.playbackRate), this._priority = +ex(p, 1);
  }
  get cancelled() {
    return !!this._cancelled;
  }
  set cancelled(e) {
    e ? this.cancel() : this.reset(!0).play();
  }
  get currentTime() {
    return en(ea(this._currentTime, N.precision), -this._delay, this.duration);
  }
  set currentTime(e) {
    let t = this.paused;
    this.pause().seek(+e), t || this.resume();
  }
  get iterationCurrentTime() {
    return en(ea(this._iterationTime, N.precision), 0, this.iterationDuration);
  }
  set iterationCurrentTime(e) {
    this.currentTime = this.iterationDuration * this._currentIteration + e;
  }
  get progress() {
    return en(ea(this._currentTime / this.duration, 10), 0, 1);
  }
  set progress(e) {
    this.currentTime = this.duration * e;
  }
  get iterationProgress() {
    return en(ea(this._iterationTime / this.iterationDuration, 10), 0, 1);
  }
  set iterationProgress(e) {
    let t = this.iterationDuration;
    this.currentTime = t * this._currentIteration + t * e;
  }
  get currentIteration() {
    return this._currentIteration;
  }
  set currentIteration(e) {
    this.currentTime = this.iterationDuration * en(+e, 0, this.iterationCount - 1);
  }
  get reversed() {
    return !!this._reversed;
  }
  set reversed(e) {
    e ? this.reverse() : this.play();
  }
  get speed() {
    return super.speed;
  }
  set speed(e) {
    super.speed = e, this.resetTime();
  }
  reset(e = !1) {
    return eK(this), this._reversed && !this._reverse && (this.reversed = !1), this._iterationTime = this.iterationDuration, eP(this, 0, 1, ~~e, 2), eZ(this), this._hasChildren && ec(this, eZ), this;
  }
  init(e = !1) {
    this.fps = this._fps, this.speed = this._speed, !e && this._hasChildren && eP(this, this.duration, 1, ~~e, 2), this.reset(e);
    let t = this._autoplay;
    return !0 === t ? this.resume() : t && !z(t.linked) && t.link(this), this;
  }
  resetTime() {
    let e = 1 / (this._speed * eB._speed);
    return this._startTime = I() - (this._currentTime + this._delay) * e, this;
  }
  pause() {
    return this.paused || (this.paused = !0, this.onPause(this)), this;
  }
  resume() {
    return this.paused && (this.paused = !1, this.duration <= 1e-11 && !this._hasChildren ? eP(this, 1e-11, 0, 0, 2) : (this._running || (ep(eB, this, eQ), eB._hasChildren = !0, this._running = !0), this.resetTime(), this._startTime -= 12, eB.wake())), this;
  }
  restart() {
    return this.reset().resume();
  }
  seek(e, t = 0, i = 0) {
    eK(this), this.completed = !1;
    let r = this.paused;
    return this.paused = !0, eP(this, e + this._delay, ~~t, ~~i, 1), r ? this : this.resume();
  }
  alternate() {
    let e = this._reversed,
      t = this.iterationCount,
      i = this.iterationDuration,
      r = 1 / 0 === t ? Q(1e12 / i) : t;
    return this._reversed = +(this._alternate && !(r % 2) ? e : !e), 1 / 0 === t ? this.iterationProgress = this._reversed ? 1 - this.iterationProgress : this.iterationProgress : this.seek(i * r - this._currentTime), this.resetTime(), this;
  }
  play() {
    return this._reversed && this.alternate(), this.resume();
  }
  reverse() {
    return this._reversed || this.alternate(), this.resume();
  }
  cancel() {
    return this._hasChildren ? ec(this, e => e.cancel(), !0) : ec(this, e$), this._cancelled = 1, this.pause();
  }
  stretch(e) {
    let t = this.duration,
      i = el(e);
    if (t === i) return this;
    let r = e / t,
      n = e <= 1e-11;
    return this.duration = n ? 1e-11 : i, this.iterationDuration = n ? 1e-11 : el(this.iterationDuration * r), this._offset *= r, this._delay *= r, this._loopDelay *= r, this;
  }
  revert() {
    eP(this, 0, 1, 0, 1);
    let e = this._autoplay;
    return e && e.linked && e.linked === this && e.revert(), this.cancel();
  }
  complete(e = 0) {
    return this.seek(this.duration, e).cancel();
  }
  then(e = v) {
    let t = this.then,
      i = () => {
        this.then = null, e(this), this.then = t, this._resolve = v;
      };
    return new Promise(e => (this._resolve = () => e(i()), this.completed && this._resolve(), this));
  }
}
function e1(e) {
  let t = O(e) ? s.querySelectorAll(e) : e;
  if (t instanceof NodeList || t instanceof HTMLCollection) return t;
}
function e2(e) {
  if (j(e)) return [];
  if (U(e)) {
    let t = e.flat(1 / 0),
      i = [];
    for (let e = 0, r = t.length; e < r; e++) {
      let r = t[e];
      if (!j(r)) {
        let e = e1(r);
        if (e) for (let t = 0, r = e.length; t < r; t++) {
          let r = e[t];
          if (!j(r)) {
            let e = !1;
            for (let t = 0, n = i.length; t < n; t++) if (i[t] === r) {
              e = !0;
              break;
            }
            e || i.push(r);
          }
        } else {
          let e = !1;
          for (let t = 0, n = i.length; t < n; t++) if (i[t] === r) {
            e = !0;
            break;
          }
          e || i.push(r);
        }
      }
    }
    return i;
  }
  let t = e1(e);
  return t ? Array.from(t) : [e];
}
function e3(e) {
  let t = e2(e),
    i = t.length;
  for (let e = 0; e < i; e++) {
    let i = t[e];
    if (!i[l]) {
      i[l] = !0;
      let e = G(i);
      (i.nodeType || e) && (i[u] = !0, i[h] = e, i[c] = {});
    }
  }
  return t;
}
let e5 = {
    deg: 1,
    rad: 180 / ei,
    turn: 360
  },
  e4 = {},
  e6 = (e, t, i, r = !1) => {
    let n = t.u,
      a = t.n;
    if (1 === t.t && n === i) return t;
    let o = a + n + i,
      l = e4[o];
    if (z(l) || r) {
      let r;
      if (n in e5) r = a * e5[n] / e5[i];else {
        let t = e.cloneNode(),
          o = e.parentNode,
          l = o && o !== s ? o : s.body;
        l.appendChild(t);
        let u = t.style;
        u.width = 100 + n;
        let h = t.offsetWidth || 100;
        u.width = 100 + i;
        let c = t.offsetWidth || 100;
        l.removeChild(t), r = h / c * a;
      }
      t.n = r, e4[o] = r;
    } else t.n = l;
    return t.t, t.u = i, t;
  },
  e8 = e => e,
  e9 = (e = 1.68) => t => X(t, +e),
  e7 = {
    in: e => t => e(t),
    out: e => t => 1 - e(1 - t),
    inOut: e => t => t < .5 ? e(2 * t) / 2 : 1 - e(-2 * t + 2) / 2,
    outIn: e => t => t < .5 ? (1 - e(1 - 2 * t)) / 2 : (e(2 * t - 1) + 1) / 2
  },
  te = ei / 2,
  tt = 2 * ei,
  ti = {
    "": e9,
    Quad: e9(2),
    Cubic: e9(3),
    Quart: e9(4),
    Quint: e9(5),
    Sine: e => 1 - Y(e * te),
    Circ: e => 1 - $(1 - e * e),
    Expo: e => e ? X(2, 10 * e - 10) : 0,
    Bounce: e => {
      let t,
        i = 4;
      for (; e < ((t = X(2, --i)) - 1) / 11;);
      return 1 / X(4, 3 - i) - 7.5625 * X((3 * t - 2) / 22 - e, 2);
    },
    Back: (e = 1.7) => t => (+e + 1) * t * t * t - e * t * t,
    Elastic: (e = 1, t = .3) => {
      let i = en(+e, 1, 10),
        r = en(+t, 1e-11, 2),
        n = r / tt * ee(1 / i),
        a = tt / r;
      return e => 0 === e || 1 === e ? e : -i * X(2, -10 * (1 - e)) * q((1 - e - n) * a);
    }
  },
  tr = (() => {
    let e = {
      linear: e8,
      none: e8
    };
    for (let t in e7) for (let i in ti) {
      let r = ti[i],
        n = e7[t];
      e[t + i] = "" === i || "Back" === i || "Elastic" === i ? (e, t) => n(r(e, t)) : n(r);
    }
    return e;
  })(),
  tn = {
    linear: e8,
    none: e8
  },
  ta = ["steps(", "irregular(", "linear(", "cubicBezier("],
  ts = e => {
    if (O(e)) {
      for (let t = 0, i = ta.length; t < i; t++) if (D(e, ta[t])) return console.warn(`String syntax for \`ease: "${e}"\` has been removed from the core and replaced by importing and passing the easing function directly: \`ease: ${e}\``), e8;
    }
    return B(e) ? e : O(e) ? (e => {
      if (tn[e]) return tn[e];
      if (-1 >= e.indexOf("(")) {
        let t = e7[e] || e.includes("Back") || e.includes("Elastic") ? tr[e]() : tr[e];
        return t ? tn[e] = t : e8;
      }
      {
        let t = e.slice(0, -1).split("("),
          i = tr[t[0]];
        return i ? tn[e] = i(...t[1].split(",")) : e8;
      }
    })(e) : e8;
  },
  to = eE(),
  tl = eE(),
  tu = {},
  th = {
    func: null
  },
  tc = {
    func: null
  },
  td = [null],
  tp = [null, null],
  tf = {
    to: null
  },
  tm = 0,
  tg = 0;
class tv extends e0 {
  constructor(e, r, n, a, s = !1, l = 0, u) {
    super(r, n, a), this._head, this._tail, ++tg;
    let h = e3(e),
      c = h.length,
      d = r.keyframes,
      f = d ? eh(((e, t) => {
        let i = {};
        if (U(e)) {
          let t = [].concat(...e.map(e => Object.keys(e))).filter(H);
          for (let r = 0, n = t.length; r < n; r++) {
            let n = t[r],
              a = e.map(e => {
                let t = {};
                for (let i in e) {
                  let r = e[i];
                  H(i) ? i === n && (t.to = r) : t[i] = r;
                }
                return t;
              });
            i[n] = a;
          }
        } else {
          let r = ex(t.duration, N.defaults.duration);
          for (let t in Object.keys(e).map(t => ({
            o: parseFloat(t) / 100,
            p: e[t]
          })).sort((e, t) => e.o - t.o).forEach(e => {
            let t = e.o,
              n = e.p;
            for (let e in n) if (H(e)) {
              let a = i[e];
              a || (a = i[e] = []);
              let s = t * r,
                o = a.length,
                l = a[o - 1],
                u = {
                  to: n[e]
                },
                h = 0;
              for (let e = 0; e < o; e++) h += a[e].duration;
              1 === o && (u.from = l.to), n.ease && (u.ease = n.ease), u.duration = s - (o ? h : 0), a.push(u);
            }
            return e;
          }), i) {
            let e,
              r = i[t];
            for (let t = 0, i = r.length; t < i; t++) {
              let i = r[t],
                n = i.ease;
              i.ease = e || void 0, e = n;
            }
            r[0].duration || r.shift();
          }
        }
        return i;
      })(d, r), r) : r,
      {
        id: m,
        delay: g,
        duration: v,
        ease: x,
        playbackEase: _,
        modifier: y,
        composition: b,
        onRender: M
      } = f,
      w = n ? n.defaults : N.defaults,
      S = ex(x, w.ease),
      E = ex(_, w.playbackEase),
      T = E ? ts(E) : null,
      A = !z(S.ease),
      C = A ? S.ease : ex(x, T ? "linear" : w.ease),
      R = A ? S.settlingDuration : ex(v, w.duration),
      P = ex(g, w.delay),
      L = y || w.modifier,
      D = z(b) && c >= 1e3 ? o.none : z(b) ? w.composition : b,
      I = this._offset + (n ? n._offset : 0);
    A && (S.parent = this);
    let G = 0 / 0,
      V = 0 / 0,
      W = 0,
      X = 0;
    for (let e = 0; e < c; e++) {
      let r = h[e],
        a = l || e,
        c = u || h,
        d = 0 / 0,
        m = 0 / 0;
      for (let e in f) if (H(e)) {
        let l = eb(r, e),
          u = eg(r, e),
          h = eD(e, r, l),
          g = f[e],
          v = U(g);
        if (s && !v && (tp[0] = g, tp[1] = g, g = tp), v) {
          let e = g.length,
            i = !k(g[0]);
          2 === e && i ? (tf.to = g, td[0] = tf, t = td) : e > 2 && i ? (t = [], g.forEach((e, i) => {
            i ? 1 === i ? (tp[1] = e, t.push(tp)) : t.push(e) : tp[0] = e;
          })) : t = g;
        } else td[0] = g, t = td;
        let x = null,
          _ = null,
          y = 0 / 0,
          b = 0,
          M = 0;
        for (let e = t.length; M < e; M++) {
          let s,
            d = t[M];
          k(d) ? i = d : (tf.to = d, i = tf), th.func = null, tc.func = null;
          let f = ey(ex(i.composition, D), r, a, c, null, null),
            m = F(f) ? f : o[f];
          x || m === o.none || (x = eH(r, h));
          let g = x ? x._tail : null,
            v = n && g && g.parent.parent === n ? g : _,
            w = ey(i.to, r, a, c, th, v);
          k(w) && !z(w.to) ? (i = w, s = w.to) : s = w;
          let S = ey(i.from, r, a, c, tc, v),
            E = i.ease || C,
            T = ey(E, r, a, c, null, v),
            A = B(T) || O(T) ? T : E,
            N = !z(A) && !z(A.ease),
            G = N ? A.ease : A,
            H = N ? A.settlingDuration : ey(ex(i.duration, e > 1 ? ey(R, r, a, c, null, v) / e : R), r, a, c, null, v),
            V = ey(ex(i.delay, M ? 0 : P), r, a, c, null, v),
            $ = i.modifier || L,
            q = !z(S),
            Y = !z(s),
            Z = U(s),
            K = Z || q && Y,
            J = _ ? b : 0,
            Q = _ ? b + V : V,
            ee = ea(I + Q, 12),
            et = ea(I + J, 12);
          !X && (q || Z) && (X = 1);
          let ei = _;
          if (m !== o.none) {
            let e = x._head;
            for (; e && e._absoluteStartTime <= ee;) if (e._isOverridden || (ei = e), (e = e._nextRep) && e._absoluteStartTime >= ee) for (; e;) eW(e), e = e._nextRep;
          }
          if (K) {
            eT(Z ? ey(s[0], r, a, c, tc, v) : S, to), eT(Z ? ey(s[1], r, a, c, th, v) : s, tl);
            let e = ew(r, h, l, tu);
            0 === to.t && (ei ? 1 === ei._valueType && (to.t = 1, to.u = ei._unit) : (eT(e, eC), 1 === eC.t && (to.t = 1, to.u = eC.u)));
          } else Y ? eT(s, tl) : _ ? eA(_, tl) : eT(n && ei && ei.parent.parent === n ? ei._value : ew(r, h, l, tu), tl), q ? eT(S, to) : _ ? eA(_, to) : eT(n && ei && ei.parent.parent === n ? ei._value : ew(r, h, l, tu), to);
          if (to.o && (to.n = eS(ei ? ei._toNumber : eT(ew(r, h, l, tu), eC).n, to.n, to.o)), tl.o && (tl.n = eS(to.n, tl.n, tl.o)), to.t !== tl.t) {
            if (3 === to.t || 3 === tl.t) {
              let e = 3 === to.t ? to : tl,
                t = 3 === to.t ? tl : to;
              t.t = 3, t.s = eu(e.s), t.d = e.d.map(() => t.n);
            } else if (1 === to.t || 1 === tl.t) {
              let e = 1 === to.t ? to : tl,
                t = 1 === to.t ? tl : to;
              t.t = 1, t.u = e.u;
            } else if (2 === to.t || 2 === tl.t) {
              let e = 2 === to.t ? to : tl,
                t = 2 === to.t ? tl : to;
              t.t = 2, t.d = e.d.map(() => 0);
            }
          }
          if (to.u !== tl.u) {
            let e = tl.u ? to : tl;
            e = e6(r, e, tl.u ? tl.u : to.u, !1);
          }
          if (tl.d && to.d && tl.d.length !== to.d.length) {
            let e = to.d.length > tl.d.length ? to : tl,
              t = e === to ? tl : to;
            t.d = e.d.map((e, i) => z(t.d[i]) ? 0 : t.d[i]), t.s = eu(e.s);
          }
          let er = ea(+H || 1e-11, 12),
            en = tu[h];
          j(en) || (tu[h] = null);
          let es = u ? u.set : null;
          b = ea(Q + er, 12);
          let eo = to.d,
            el = tl.d,
            eh = tl.s,
            ec = {
              parent: this,
              id: tm++,
              property: h,
              target: r,
              _value: null,
              _toFunc: th.func,
              _fromFunc: tc.func,
              _ease: ts(G),
              _fromNumbers: eo ? eu(eo) : p,
              _toNumbers: el ? eu(el) : p,
              _strings: eh ? eu(eh) : p,
              _fromNumber: to.n,
              _toNumber: tl.n,
              _numbers: eo ? eu(eo) : p,
              _number: to.n,
              _unit: tl.u,
              _modifier: $,
              _currentTime: 0,
              _startTime: Q,
              _delay: +V,
              _updateDuration: er,
              _changeDuration: er,
              _absoluteStartTime: ee,
              _absoluteUpdateStartTime: et,
              _absoluteEndTime: ea(I + b, 12),
              _hasFromValue: q || Z ? 1 : 0,
              _tweenType: l,
              _setter: es,
              _valueType: tl.t,
              _composition: m,
              _isOverlapped: 0,
              _isOverridden: 0,
              _renderTransforms: 0,
              _inlineValue: en,
              _prevRep: null,
              _nextRep: null,
              _prevAdd: null,
              _nextAdd: null,
              _prev: null,
              _next: null
            };
          m !== o.none && eX(ec, x);
          let ed = ec._valueType;
          if (3 === ed) ec._value = eR(ec, 1, -1);else if (1 === ed) ec._value = `${$(ec._toNumber)}${ec._unit}`;else if (2 === ed) {
            let e = tl.d;
            ec._value = `rgba(${ea(e[0], 0)},${ea(e[1], 0)},${ea(e[2], 0)},${e[3]})`;
          } else ec._value = $(ec._toNumber);
          isNaN(y) && (y = ec._startTime), _ = ec, W++, ep(this, ec);
        }
        (isNaN(V) || y < V) && (V = y), (isNaN(G) || b > G) && (G = b), 3 === l && (d = W - M, m = W);
      }
      if (!isNaN(d)) {
        let e = 0;
        ec(this, t => {
          e >= d && e < m && (t._renderTransforms = 1, t._composition === o.blend && ec(ek.animation, e => {
            e.id === t.id && (e._renderTransforms = 1);
          })), e++;
        });
      }
    }
    c || console.warn("No target found. Make sure the element you're trying to animate is accessible before creating your animation."), V ? (ec(this, e => {
      e._startTime - e._delay || (e._delay -= V), e._startTime -= V;
    }), G -= V) : V = 0, G || (G = 1e-11, this.iterationCount = 0), this.targets = h, this.id = z(m) ? tg : m, this.duration = 1e-11 === G ? 1e-11 : eo((G + this._loopDelay) * this.iterationCount - this._loopDelay) || 1e-11, this.onRender = M || w.onRender, this._ease = T, this._delay = V, this.iterationDuration = G, !this._autoplay && X && this.onRender(this);
  }
  stretch(e) {
    let t = this.duration;
    if (t === el(e)) return this;
    let i = e / t;
    return ec(this, e => {
      e._updateDuration = el(e._updateDuration * i), e._changeDuration = el(e._changeDuration * i), e._currentTime *= i, e._delay *= i, e._startTime *= i, e._absoluteStartTime *= i, e._absoluteUpdateStartTime *= i, e._absoluteEndTime *= i;
    }), super.stretch(e);
  }
  refresh() {
    return ec(this, e => {
      let t = e._toFunc,
        i = e._fromFunc;
      (t || i) && (i ? (eT(i(), to), to.u !== e._unit && e.target[u] && e6(e.target, to, e._unit, !0), e._fromNumbers = eu(to.d), e._fromNumber = to.n) : t && (eT(ew(e.target, e.property, e._tweenType), eC), e._fromNumbers = eu(eC.d), e._fromNumber = eC.n), t && (eT(t(), tl), e._toNumbers = eu(tl.d), e._strings = eu(tl.s), e._toNumber = tl.o ? eS(e._fromNumber, tl.n, tl.o) : tl.n));
    }), 1e-11 === this.duration && this.restart(), this;
  }
  revert() {
    return super.revert(), eI(this);
  }
  then(e) {
    return super.then(e);
  }
}
let tx = (e, t) => N.editor ? N.editor.addAnimation(e, t) : new tv(e, t, null, 0, !1).init();
TimelineUI = {
  "G": tv,
  "H": tx
};
let t_ = (e, t) => {
  let i = e.iterationDuration;
  if (1e-11 === i && (i = 0), z(t)) return i;
  if (F(+t)) return +t;
  let r = e ? e.labels : null,
    n = !j(r),
    a = ((e, t) => {
      if (D(t, "<")) {
        let i = "<" === t[1],
          r = e._tail,
          n = r ? r._offset + r._delay : 0;
        return i ? n : n + r.duration;
      }
    })(e, t),
    s = !z(a),
    o = A.exec(t);
  if (!o) return s ? a : n ? z(r[t]) ? i : r[t] : i;
  {
    let e = o[0],
      l = t.split(e),
      u = n && l[0] ? r[l[0]] : i;
    return eS(s ? a : n ? u : i, +l[1], e[0]);
  }
};
function ty(e, t, i, r, n, a) {
  let s = F(e.duration) && e.duration <= 1e-11 ? i - 1e-11 : i;
  t.composition && eP(t, s, 1, 1, 1);
  let o = r ? new tv(r, e, t, s, !1, n, a) : new e0(e, t, s);
  return t.composition && o.init(!0), ep(t, o), ec(t, e => {
    let i = e._offset + e._delay + e.duration;
    i > t.iterationDuration && (t.iterationDuration = i);
  }), t.duration = eo((t.iterationDuration + t._loopDelay) * t.iterationCount - t._loopDelay) || 1e-11, t;
}
let tb = 0;
class tM extends e0 {
  constructor(e = {}) {
    super(e, null, 0), ++tb, this.id = z(e.id) ? tb : e.id, this.duration = 0, this.labels = {};
    let t = e.defaults,
      i = N.defaults;
    this.defaults = t ? eh(t, i) : i, this.composition = ex(e.composition, !0), this.onRender = e.onRender || i.onRender;
    let r = ex(e.playbackEase, i.playbackEase);
    this._ease = r ? ts(r) : null, this.iterationDuration = 0;
  }
  add(e, t, i) {
    let r = k(t),
      n = k(e);
    if (r || n) {
      if (this._hasChildren = !0, r) {
        let r = N.editor && N.editor.addTimelineChild,
          n = i && "Stagger" === i.type && N.editor,
          a = B(i) ? i : null;
        if (a || n) {
          let n = e2(e),
            s = this.duration,
            o = this.iterationDuration,
            l = t.id,
            u = 0,
            h = n.length,
            c = r ? r(e, t, this.id, i, h) : null,
            d = a || N.editor.resolveStagger(i.defaultValue);
          n.forEach(e => {
            let i = {
              ...(c || t)
            };
            this.duration = s, this.iterationDuration = o, z(l) || (i.id = l + "-" + u), ty(i, this, t_(this, d(e, u, n, null, this)), e, u, n), u++;
          });
        } else ty(r ? r(e, t, this.id, i) : t, this, t_(this, i && i.type ? i.defaultValue : i), e);
      } else ty(e, this, t_(this, t));
      return this.composition && this.init(!0), this;
    }
  }
  sync(e, t) {
    if (z(e) || e && z(e.pause)) return this;
    e.pause();
    let i = +(e.effect ? e.effect.getTiming().duration : e.duration);
    z(e) || z(e.persist) || (e.persist = !0);
    let r = N.editor,
      n = r && r.addTimelineChild;
    r && r.addTimelineSync && (t = r.addTimelineSync(e, t, this.id), r.addTimelineChild = null);
    let a = this.add(e, {
      currentTime: [0, i],
      duration: i,
      delay: 0,
      ease: "linear",
      playbackEase: "linear"
    }, t);
    return r && (r.addTimelineChild = n), a;
  }
  set(e, t, i) {
    return z(t) ? this : (t.duration = 1e-11, t.composition = o.replace, this.add(e, t, i));
  }
  call(e, t) {
    return z(e) || e && !B(e) ? this : (N.editor && N.editor.addTimelineCall && (t = N.editor.addTimelineCall(e, t, this.id)), this.add({
      duration: 0,
      delay: 0,
      onComplete: () => e(this)
    }, t));
  }
  label(e, t) {
    return z(e) || e && !O(e) || (N.editor && N.editor.addTimelineLabel && (t = N.editor.addTimelineLabel(e, t, this.id)), this.labels[e] = t_(this, t)), this;
  }
  remove(e, t) {
    return eY(e2(e), this, t), this;
  }
  stretch(e) {
    let t = this.duration;
    if (t === el(e)) return this;
    let i = e / t,
      r = this.labels;
    for (let e in ec(this, e => e.stretch(e.duration * i)), r) r[e] *= i;
    return super.stretch(e);
  }
  refresh() {
    return ec(this, e => {
      e.refresh && e.refresh();
    }), this;
  }
  revert() {
    return super.revert(), ec(this, e => e.revert, !0), eI(this);
  }
  then(e) {
    return super.then(e);
  }
}
class tw {
  constructor(e = {}) {
    let t = !z(e.bounce) || !z(e.duration);
    this.timeStep = .02, this.restThreshold = 5e-4, this.restDuration = 200, this.maxDuration = 6e4, this.maxRestSteps = this.restDuration / this.timeStep / 1e3, this.maxIterations = this.maxDuration / this.timeStep / 1e3, this.bn = en(ex(e.bounce, .5), -1, 1), this.pd = en(ex(e.duration, 628), 10 * N.timeScale, 1e4 * N.timeScale), this.m = en(ex(e.mass, 1), 1, 1e4), this.s = en(ex(e.stiffness, 100), 1e-11, 1e4), this.d = en(ex(e.damping, 10), 1e-11, 1e4), this.v = en(ex(e.velocity, 0), -1e4, 1e4), this.w0 = 0, this.zeta = 0, this.wd = 0, this.b = 0, this.completed = !1, this.solverDuration = 0, this.settlingDuration = 0, this.parent = null, this.onComplete = e.onComplete || v, t && this.calculateSDFromBD(), this.compute(), this.ease = e => {
      let t = e * this.settlingDuration,
        i = this.completed,
        r = this.pd;
      return t >= r && !i && (this.completed = !0, this.onComplete(this.parent)), t < r && i && (this.completed = !1), 0 === e || 1 === e ? e : this.solve(e * this.solverDuration);
    };
  }
  solve(e) {
    let {
        zeta: t,
        w0: i,
        wd: r,
        b: n
      } = this,
      a = e;
    return 1 - (a = t < 1 ? K(-a * t * i) * (+Y(r * a) + n * q(r * a)) : 1 === t ? (1 + n * a) * K(-a * i) : ((1 + n) * K((-t * i + r) * a) + (1 - n) * K((-t * i - r) * a)) / 2);
  }
  calculateSDFromBD() {
    let e = 1 === N.timeScale ? this.pd / 1e3 : this.pd;
    this.m = 1, this.v = 0, this.s = X(2 * ei / e, 2), this.bn >= 0 ? this.d = (1 - this.bn) * 4 * ei / e : this.d = 4 * ei / (e * (1 + this.bn)), this.s = ea(en(this.s, 1e-11, 1e4), 3), this.d = ea(en(this.d, 1e-11, 300), 3);
  }
  calculateBDFromSD() {
    let e = 2 * ei / $(this.s);
    this.pd = e * (1 === N.timeScale ? 1e3 : 1), this.d / (2 * $(this.s)) <= 1 ? this.bn = 1 - this.d * e / (4 * ei) : this.bn = 4 * ei / (this.d * e) - 1, this.bn = ea(en(this.bn, -1, 1), 3), this.pd = ea(en(this.pd, 10 * N.timeScale, 1e4 * N.timeScale), 3);
  }
  compute() {
    let {
        maxRestSteps: e,
        maxIterations: t,
        restThreshold: i,
        timeStep: r,
        m: n,
        d: a,
        s,
        v: o
      } = this,
      l = this.w0 = en($(s / n), 1e-11, 1e3),
      u = this.zeta = a / (2 * $(s * n));
    u < 1 ? (this.wd = l * $(1 - u * u), this.b = (u * l + -o) / this.wd) : 1 === u ? (this.wd = 0, this.b = -o + l) : (this.wd = l * $(u * u - 1), this.b = (u * l + -o) / this.wd);
    let h = 0,
      c = 0,
      d = 0;
    for (; c <= e && d <= t;) Z(1 - this.solve(h)) < i ? c++ : c = 0, this.solverDuration = h, h += r, d++;
    this.settlingDuration = ea(1e3 * this.solverDuration, 0) * N.timeScale;
  }
  get bounce() {
    return this.bn;
  }
  set bounce(e) {
    this.bn = en(ex(e, 1), -1, 1), this.calculateSDFromBD(), this.compute();
  }
  get duration() {
    return this.pd;
  }
  set duration(e) {
    this.pd = en(ex(e, 1), 10 * N.timeScale, 1e4 * N.timeScale), this.calculateSDFromBD(), this.compute();
  }
  get stiffness() {
    return this.s;
  }
  set stiffness(e) {
    this.s = en(ex(e, 100), 1e-11, 1e4), this.calculateBDFromSD(), this.compute();
  }
  get damping() {
    return this.d;
  }
  set damping(e) {
    this.d = en(ex(e, 10), 1e-11, 1e4), this.calculateBDFromSD(), this.compute();
  }
  get mass() {
    return this.m;
  }
  set mass(e) {
    this.m = en(ex(e, 1), 1, 1e4), this.compute();
  }
  get velocity() {
    return this.v;
  }
  set velocity(e) {
    this.v = en(ex(e, 0), -1e4, 1e4), this.compute();
  }
}
let tS = {
    _head: null,
    _tail: null
  },
  tE = (e, t, i) => {
    let r,
      n = tS._head;
    for (; n;) {
      let a = n._next,
        s = n.$el === e,
        o = !t || n.property === t,
        l = !i || n.parent === i;
      if (s && o && l) {
        r = n.animation;
        try {
          r.commitStyles();
        } catch {}
        r.cancel(), ed(tS, n);
        let e = n.parent;
        e && (e._completed++, e.animations.length === e._completed && (e.completed = !0, e.paused = !0, e.muteCallbacks || (e.onComplete(e), e._resolve(e))));
      }
      n = a;
    }
    return r;
  },
  tT = e => {
    let t;
    return (...i) => {
      let r, n, a, s, o;
      t && (r = t.currentIteration, n = t.iterationProgress, a = t.reversed, s = t._alternate, o = t._startTime, t.revert());
      let l = e(...i);
      return l && !B(l) && l.revert && (t = l), z(n) || (t.currentIteration = r, t.iterationProgress = (s && r % 2 ? !a : a) ? 1 - n : n, t._startTime = o), l || v;
    };
  },
  tA = (e, t, i) => (((1 - 3 * i + 3 * t) * e + (3 * i - 6 * t)) * e + 3 * t) * e,
  tC = (...e) => {
    let t = e.length;
    if (!t) return e8;
    let i = t - 1,
      r = e[0],
      n = e[i],
      a = [0],
      s = [W(r)];
    for (let t = 1; t < i; t++) {
      let r = e[t],
        n = O(r) ? r.trim().split(" ") : [r],
        o = n[0],
        l = n[1];
      a.push(z(l) ? t / i : W(l) / 100), s.push(W(o));
    }
    return s.push(W(n)), a.push(1), function (e) {
      for (let t = 1, i = a.length; t < i; t++) {
        let i = a[t];
        if (e <= i) {
          let r = a[t - 1],
            n = s[t - 1];
          return n + (s[t] - n) * (e - r) / (i - r);
        }
      }
      return s[s.length - 1];
    };
  };
SpringsUI = {
  "Spring": tw,
  "createSpring": e => (console.warn("createSpring() is deprecated use spring() instead"), new tw(e)),
  "cubicBezier": (e = .5, t = 0, i = .5, r = 1) => e === t && i === r ? e8 : n => 0 === n || 1 === n ? n : tA(((e, t, i) => {
    let r = 0,
      n = 1,
      a,
      s,
      o = 0;
    do (a = tA(s = r + (n - r) / 2, t, i) - e) > 0 ? n = s : r = s; while (Z(a) > 1e-7 && ++o < 100);
    return s;
  })(n, e, i), t, r),
  "eases": tr,
  "irregular": (e = 10, t = 1) => {
    let i = [0],
      r = e - 1;
    for (let e = 1; e < r; e++) {
      let n = i[e - 1],
        a = e / r,
        s = a + ((e + 1) / r - a) * Math.random(),
        o = a * (1 - t) + s * t;
      i.push(en(o, n, 1));
    }
    return i.push(1), tC(...i);
  },
  "linear": tC,
  "spring": e => new tw(e),
  "steps": (e = 10, t) => {
    let i = t ? J : Q;
    return t => i(en(t, 0, 1) * e) * (1 / e);
  }
}, SpringsUI, MathUtilsUI = {
  "clamp": en,
  "damp": (e, t, i, r) => r ? 1 === r ? t : es(e, t, 1 - Math.exp(-r * i * .1)) : e,
  "degToRad": e => e * Math.PI / 180,
  "lerp": es,
  "mapRange": (e, t, i, r, n) => r + (e - t) / (i - t) * (n - r),
  "padEnd": (e, t, i) => `${e}`.padEnd(t, i),
  "padStart": (e, t, i) => `${e}`.padStart(t, i),
  "radToDeg": e => 180 * e / Math.PI,
  "round": ea,
  "roundPad": (e, t) => (+e).toFixed(t),
  "snap": (e, t) => U(t) ? t.reduce((t, i) => Z(i - e) < Z(t - e) ? i : t) : t ? er(e / t) * t : e,
  "wrap": (e, t, i) => ((e - t) % (i - t) + (i - t)) % (i - t) + t
};
var tR = MathUtilsUI;
let tN = {},
  tP = e => (...t) => {
    let i = e(...t);
    return new Proxy(v, {
      apply: (e, t, [r]) => i(r),
      get: (e, t) => {
        if (tN[t]) return tP((...e) => {
          let r = tN[t](...e);
          return e => r(i(e));
        });
      }
    });
  },
  tL = (e, t, i = 0) => {
    let r = (...e) => (e.length < t.length ? tP(((e, t = 0) => (...i) => t ? t => e(...i, t) : t => e(t, ...i))(t, i)) : t)(...e);
    return tN[e] || (tN[e] = r), r;
  },
  tD = tL("roundPad", tR.roundPad),
  tI = tL("padStart", tR.padStart),
  tU = tL("padEnd", tR.padEnd),
  tk = tL("wrap", tR.wrap),
  tF = tL("mapRange", tR.mapRange),
  tO = tL("degToRad", tR.degToRad),
  tB = tL("radToDeg", tR.radToDeg),
  tz = tL("snap", tR.snap),
  tj = tL("clamp", tR.clamp),
  tG = tL("round", tR.round),
  tH = tL("lerp", tR.lerp, 1),
  tV = tL("damp", tR.damp, 1),
  tW = (e = 0, t = 1, i = 0) => {
    let r = 10 ** i;
    return Math.floor((Math.random() * (t - e + 1 / r) + e) * r) / r;
  },
  tX = 0,
  t$ = (e, t = 0, i = 1, r = 0) => {
    let n = void 0 === e ? tX++ : e;
    return (e = t, a = i, s = r) => {
      n += 0x6d2b79f5, n = Math.imul(n ^ n >>> 15, 1 | n);
      let o = 10 ** s;
      return Math.floor(((((n ^= n + Math.imul(n ^ n >>> 7, 61 | n)) ^ n >>> 14) >>> 0) / 0x100000000 * (a - e + 1 / o) + e) * o) / o;
    };
  },
  tq = (e, t = tW) => {
    let i = e.length,
      r,
      n;
    for (; i;) n = t(0, --i), r = e[i], e[i] = e[n], e[n] = r;
    return e;
  },
  tY = (e, t = {}) => {
    let i,
      r = [],
      n = 0,
      a = null,
      s = t.from,
      o = t.reversed,
      l = t.ease,
      u = !z(l),
      h = u && !z(l.ease) ? l.ease : u ? ts(l) : null,
      c = t.grid,
      d = !0 === c,
      p = t.axis,
      f = t.total,
      m = z(s) || 0 === s || "first" === s,
      g = "center" === s,
      v = "last" === s,
      x = "random" === s,
      _ = U(s),
      y = U(e),
      b = t.use,
      M = y ? W(e[0]) : W(e),
      w = y ? W(e[1]) : 0,
      S = E.exec((y ? e[1] : e) + ""),
      T = t.start || 0 + (y ? M : 0),
      A = t.seed,
      C = z(A) || !1 === A ? tW : t$(!0 === A ? 0 : A),
      R = t.jitter,
      N = !z(R),
      P = U(R),
      L = P ? R[0] : R || 0,
      D = P ? R[1] : R || 0,
      I = m ? 0 : F(s) ? s : 0;
    return (e, l, u, m, E) => {
      let [A] = e3(e),
        R = z(f) ? u.length : f,
        P = !z(b) && (B(b) ? b(A, l, R) : ew(A, b)),
        U = F(P) || O(P) && F(+P) ? +P : l,
        k = U >= 0 && U < R ? U : l;
      if (g && (I = (R - 1) / 2), v && (I = R - 1), !r.length) {
        if (d) {
          let e = !0,
            t = !1,
            i = 1 / 0,
            n = 1 / 0,
            a = 1 / 0,
            o = -1 / 0,
            l = -1 / 0,
            h = -1 / 0,
            c = [],
            d = [],
            f = [];
          for (let r = 0; r < R; r++) {
            let s = u[r],
              p = 0,
              m = 0,
              g = 0,
              v = !1;
            if (s && B(s.getBoundingClientRect)) {
              let e = s.getBoundingClientRect();
              p = e.left + e.width / 2, m = e.top + e.height / 2, v = !0;
            } else s && F(s.x) && F(s.y) && (p = s.x, m = s.y, F(s.z) && (g = s.z, t = !0), v = !0);
            if (!v) {
              e = !1;
              break;
            }
            c.push(p), d.push(m), f.push(g), p < i && (i = p), m < n && (n = m), g < a && (a = g), p > o && (o = p), m > l && (l = m), g > h && (h = g);
          }
          if (e) {
            let e = c[0],
              u = d[0],
              m = f[0];
            _ ? (e = i + s[0] * (o - i), u = n + s[1] * (l - n), m = t ? a + (s.length >= 3 ? s[2] : .5) * (h - a) : 0) : g ? (e = (i + o) / 2, u = (n + l) / 2, m = (a + h) / 2) : v ? (e = c[R - 1], u = d[R - 1], m = f[R - 1]) : F(s) && (e = c[s], u = d[s], m = f[s]);
            for (let i = 0; i < R; i++) {
              let n = e - c[i],
                a = u - d[i],
                s = m - f[i],
                o = $(n * n + a * a + (t ? s * s : 0));
              "x" === p && (o = -n), "y" === p && (o = -a), "z" === p && (o = -s), r.push(o);
            }
            let x = 1 / 0;
            for (let e = 0; e < R; e++) {
              let t = Z(r[e]);
              t > 0 && t < x && (x = t);
            }
            if (x > 0 && x < 1 / 0) for (let e = 0; e < R; e++) r[e] = r[e] / x;
          } else for (let e = 0; e < R; e++) r.push(Z(I - e));
        } else for (let e = 0; e < R; e++) if (c) {
          let t,
            i,
            n,
            a = c.length,
            o = c[0] * c[1];
          _ ? (t = s[0] * (c[0] - 1), i = s[1] * (c[1] - 1), n = 3 === a ? (s.length >= 3 ? s[2] : .5) * (c[2] - 1) : 0) : g ? (t = (c[0] - 1) / 2, i = (c[1] - 1) / 2, n = 3 === a ? (c[2] - 1) / 2 : 0) : (t = I % c[0], i = Q(I / c[0]) % c[1], n = 3 === a ? Q(I / o) : 0);
          let l = e % c[0],
            u = Q(e / c[0]) % c[1],
            h = 3 === a ? Q(e / o) : 0,
            d = t - l,
            f = i - u,
            m = n - h,
            v = $(d * d + f * f + (3 === a ? m * m : 0));
          "x" === p && (v = -d), "y" === p && (v = -f), "z" === p && (v = -m), r.push(v);
        } else r.push(Z(I - e));
        n = r[0];
        for (let e = 1; e < R; e++) r[e] > n && (n = r[e]);
        if (h || o) for (let e = 0; e < R; e++) {
          let t = r[e];
          h && (t = h(t / n) * n), o && (t = p ? -t : Z(n - t)), r[e] = t;
        }
        if (N) {
          a = Array(R);
          for (let e = 0; e < R; e++) a[e] = C(-1, 1, 4);
        }
        x && (r = tq(r, C));
      }
      let j = y ? (w - M) / n : M;
      z(i) && (i = E ? t_(E, z(t.start) ? E.iterationDuration : T) : T);
      let G = i + (j * ea(r[k], 2) || 0);
      if (N) {
        let e = n ? r[k] / n : 0;
        G += a[k] * (L + (D - L) * e);
      }
      return t.modifier && (G = t.modifier(G)), S && (G = `${G}${S[2]}`), G;
    };
  };
AnimateUI = {
  "f": tY
}, AnimationUtilsUI = {
  "$": e3,
  "addChild": ep,
  "clamp": tj,
  "cleanInlineStyles": e => eI(e, !0),
  "createSeededRandom": t$,
  "damp": tV,
  "degToRad": tO,
  "forEachChildren": ec,
  "get": function (e, t, i) {
    let r = e3(e);
    if (!r.length) return;
    let [n] = r,
      a = eb(n, t),
      s = eD(t, n, a),
      o = ew(n, s);
    if (z(i)) return o;
    if (eT(o, eC), 0 === eC.t || 1 === eC.t) if (!1 === i) return eC.n;else {
      let e = e6(n, eC, i, !1);
      return `${ea(e.n, N.precision)}${e.u}`;
    }
  },
  "keepTime": tT,
  "lerp": tH,
  "mapRange": tF,
  "padEnd": tU,
  "padStart": tI,
  "radToDeg": tB,
  "random": tW,
  "randomPick": e => e[tW(0, e.length - 1)],
  "remove": (e, t, i) => {
    let r = e2(e);
    for (let e = 0, n = r.length; e < n; e++) tE(r[e], i, t && t.controlAnimation && t);
    return eY(r, t, i), r;
  },
  "removeChild": ed,
  "round": tG,
  "roundPad": tD,
  "set": (e, t) => {
    if (!z(t)) return N.editor && N.editor.addSet ? N.editor.addSet(e, t) : (t.duration = 1e-11, t.composition = ex(t.composition, o.none), new tv(e, t, null, 0, !0).resume());
  },
  "shuffle": tq,
  "snap": tz,
  "stagger": tY,
  "sync": (e = v) => new e0({
    duration: +N.timeScale,
    onComplete: e
  }, null, 0).resume(),
  "wrap": tk
}, AnimationUtilsUI;
let tZ = e => {
    let t = e2(e)[0];
    return t && G(t) ? t : console.warn(`${e} is not a valid SVGGeometryElement`);
  },
  tK = (e, t, i, r, n) => {
    let a = i + r,
      s = n ? Math.max(0, Math.min(a, t)) : (a % t + t) % t;
    return e.getPointAtLength(s);
  },
  tJ = (e, t, i = 0) => r => {
    let n = +e.getTotalLength(),
      a = r[h],
      s = e.getCTM(),
      o = 0 === i;
    return {
      from: 0,
      to: n,
      modifier: r => {
        let l = r + i * n;
        if ("a" === t) {
          let t = tK(e, n, l, -1, o),
            i = tK(e, n, l, 1, o);
          return 180 * et(i.y - t.y, i.x - t.x) / ei;
        }
        {
          let i = tK(e, n, l, 0, o);
          return "x" === t ? a || !s ? i.x : i.x * s.a + i.y * s.c + s.e : a || !s ? i.y : i.x * s.b + i.y * s.d + s.f;
        }
      }
    };
  };
DrawUI = {
  "createDrawable": (e, t = 0, i = 0) => e2(e).map(e => {
    let r, n, a, s, o;
    return n = (r = getComputedStyle(e)).strokeLinecap, a = "non-scaling-stroke" === r.vectorEffect ? e : null, s = n, o = new Proxy(e, {
      get(e, t) {
        let i = e[t];
        return t === d ? e : "setAttribute" === t ? (...t) => {
          if ("draw" === t[0]) {
            let i = t[1].split(" "),
              r = +i[0],
              o = +i[1],
              l = (e => {
                let t = 1;
                if (e && e.getCTM) {
                  let i = e.getCTM();
                  i && (t = ($(i.a * i.a + i.b * i.b) + $(i.c * i.c + i.d * i.d)) / 2);
                }
                return t;
              })(a),
              u = -(1e3 * r) * l,
              h = 1e3 * o * l + u,
              c = 1e3 * l + (0 === r && 1 === o || 1 === r && 0 === o ? 0 : 10 * l) - h;
            if ("butt" !== n) {
              let t = r === o ? "butt" : n;
              s !== t && (e.style.strokeLinecap = `${t}`, s = t);
            }
            e.setAttribute("stroke-dashoffset", `${u}`), e.setAttribute("stroke-dasharray", `${h} ${c}`);
          }
          return Reflect.apply(i, e, t);
        } : B(i) ? (...t) => Reflect.apply(i, e, t) : i;
      }
    }), "1000" !== e.getAttribute("pathLength") && (e.setAttribute("pathLength", "1000"), o.setAttribute("draw", `${t} ${i}`)), o;
  }),
  "createMotionPath": (e, t = 0) => {
    let i = tZ(e);
    if (i) return {
      translateX: tJ(i, "x", t),
      translateY: tJ(i, "y", t),
      rotate: tJ(i, "a", t)
    };
  },
  "morphTo": (e, t = .33) => (i, r, n, a) => {
    if (!(i.tagName || "").toLowerCase().match(/^(path|polygon|polyline)$/)) throw Error(`Can't morph a <${i.tagName}> SVG element. Use <path>, <polygon> or <polyline>.`);
    let s = tZ(e);
    if (!s) throw Error("Can't morph to an invalid target. 'path2' must resolve to an existing <path>, <polygon> or <polyline> SVG element.");
    if (!(s.tagName || "").toLowerCase().match(/^(path|polygon|polyline)$/)) throw Error(`Can't morph a <${s.tagName}> SVG element. Use <path>, <polygon> or <polyline>.`);
    let o = "path" === i.tagName,
      l = o ? " " : ",",
      u = a ? a._value : null;
    u && i.setAttribute(o ? "d" : "points", u);
    let h = "",
      c = "";
    if (t) {
      let e = i.getTotalLength(),
        r = s.getTotalLength(),
        n = Math.max(Math.ceil(e * t), Math.ceil(r * t));
      for (let t = 0; t < n; t++) {
        let a = t / (n - 1),
          u = i.getPointAtLength(e * a),
          d = s.getPointAtLength(r * a),
          p = o ? 0 === t ? "M" : "L" : "";
        h += p + ea(u.x, 3) + l + u.y + " ", c += p + ea(d.x, 3) + l + d.y + " ";
      }
    } else h = i.getAttribute(o ? "d" : "points"), c = s.getAttribute(o ? "d" : "points");
    return [h, c];
  }
}, DrawUI;
let tQ = "u" > typeof Intl && Intl.Segmenter,
  t0 = /\{value\}/g,
  t1 = /\{i\}/g,
  t2 = /(\s+)/,
  t3 = /^\s+$/,
  t5 = "line",
  t4 = "word",
  t6 = "char",
  t8 = "data-line",
  t9 = null,
  t7 = null,
  ie = null,
  it = e => e.isWordLike || " " === e.segment || F(+e.segment),
  ii = e => e.setAttribute("aria-hidden", "true"),
  ir = (e, t) => [...e.querySelectorAll(`[data-${t}]:not([data-${t}] [data-${t}])`)],
  ia = {
    line: "#00D672",
    word: "#FF4B4B",
    char: "#5A87FF"
  },
  is = e => {
    if (!e.childElementCount && !e.textContent.trim()) {
      let t = e.parentElement;
      e.remove(), t && is(t);
    }
  },
  io = (e, t, i) => {
    let r = e.getAttribute(t8);
    if (null !== r && +r !== t || "BR" === e.tagName) {
      i.add(e);
      let t = e.previousSibling,
        r = e.nextSibling;
      t && 3 === t.nodeType && t3.test(t.textContent) && i.add(t), r && 3 === r.nodeType && t3.test(r.textContent) && i.add(r);
    }
    let n = e.childElementCount;
    for (; n--;) io(e.children[n], t, i);
    return i;
  },
  il = (e, t = {}) => {
    let i = "";
    t || (t = {});
    let r = O(t.class) ? ` class="${t.class}"` : "",
      n = ex(t.clone, !1),
      a = ex(t.wrap, !1),
      s = a ? !0 === a ? "clip" : a : !!n && "clip";
    return a && (i += `<span${s ? ` style="overflow:${s};"` : ""}>`), i += `<span${r}${n ? ' style="position:relative;"' : ""} data-${e}="{i}">`, n ? i += `<span>{value}</span><span inert style="position:absolute;top:${"top" === n ? "-100%" : "bottom" === n ? "100%" : "0"};left:${"left" === n ? "-100%" : "right" === n ? "100%" : "0"};white-space:nowrap;">{value}</span>` : i += "{value}", i += "</span>", a && (i += "</span>"), i;
  },
  iu = (e, t, i, r, n, a, s, o, l) => {
    let u = n === t5,
      h = n === t6,
      c = `_${n}_`,
      d = B(e) ? e(i) : e,
      p = u ? "block" : "inline-block";
    ie.innerHTML = d.replace(t0, `<i class="${c}"></i>`).replace(t1, `${h ? l : u ? s : o}`);
    let f = ie.content,
      m = f.firstElementChild,
      g = f.querySelector(`[data-${n}]`) || m,
      v = f.querySelectorAll(`i.${c}`),
      x = v.length;
    if (x) {
      m.style.display = p, g.style.display = p, g.setAttribute(t8, `${s}`), !u && (g.setAttribute("data-word", `${o}`), h && g.setAttribute("data-char", `${l}`));
      let e = x;
      for (; e--;) {
        let t = v[e],
          r = t.parentElement;
        r.style.display = p, u ? r.innerHTML = i.innerHTML : r.replaceChild(i.cloneNode(!0), t);
      }
      t.push(g), r.appendChild(f);
    } else console.warn('The expression "{value}" is missing from the provided template.');
    return a && (m.style.outline = `1px dotted ${ia[n]}`), m;
  };
class ih {
  constructor(e, t = {}) {
    t9 || (t9 = tQ ? new tQ([], {
      granularity: t4
    }) : {
      segment: e => {
        let t = [],
          i = e.split(t2);
        for (let e = 0, r = i.length; e < r; e++) {
          let r = i[e];
          t.push({
            segment: r,
            isWordLike: !t3.test(r)
          });
        }
        return t;
      }
    }), t7 || (t7 = tQ ? new tQ([], {
      granularity: "grapheme"
    }) : {
      segment: e => [...e].map(e => ({
        segment: e
      }))
    }), ie || (ie = s.createElement("template"));
    let {
        words: i,
        chars: r,
        lines: n,
        accessible: a,
        includeSpaces: o,
        debug: l
      } = t,
      u = (e = U(e) ? e[0] : e) && e.nodeType ? e : (e1(e) || [])[0],
      h = !0 === n ? {} : n,
      c = !0 === i || z(i) ? {} : i,
      d = !0 === r ? {} : r;
    this.debug = ex(l, !1), this.includeSpaces = ex(o, !1), this.accessible = ex(a, !0), this.linesOnly = h && !c && !d, this.lineTemplate = k(h) ? il(t5, h) : h, this.wordTemplate = k(c) || this.linesOnly ? il(t4, c) : c, this.charTemplate = k(d) ? il(t6, d) : d, this.$target = u, this.html = u && u.innerHTML, this.lines = [], this.words = [], this.chars = [], this.effects = [], this.effectsCleanups = [], this.cache = null, this.ready = !1, this.width = 0, this.resizeTimeout = null;
    let p = () => this.html && (h || c || d) && this.split();
    this.resizeObserver = new ResizeObserver(() => {
      clearTimeout(this.resizeTimeout), this.resizeTimeout = setTimeout(() => {
        let e = u.offsetWidth;
        e !== this.width && (this.width = e, p());
      }, 150);
    }), this.lineTemplate && !this.ready ? s.fonts.ready.then(p) : p(), u ? this.resizeObserver.observe(u) : console.warn("No Text Splitter target found.");
  }
  addEffect(e) {
    if (!B(e)) return console.warn("Effect must return a function."), this;
    let t = tT(e);
    return this.effects.push(t), this.ready && (this.effectsCleanups[this.effects.length - 1] = t(this)), this;
  }
  revert() {
    return clearTimeout(this.resizeTimeout), this.lines.length = this.words.length = this.chars.length = 0, this.resizeObserver.disconnect(), this.effectsCleanups.forEach(e => B(e) ? e(this) : e.revert && e.revert()), this.$target.innerHTML = this.html, this;
  }
  splitNode(e) {
    let t = this.wordTemplate,
      i = this.charTemplate,
      r = this.includeSpaces,
      n = this.debug,
      a = e.nodeType;
    if (3 === a) {
      let a = e.nodeValue;
      if (a.trim()) {
        let o = [],
          l = this.words,
          u = this.chars,
          h = t9.segment(a),
          c = s.createDocumentFragment(),
          d = null;
        for (let e of h) {
          let t = e.segment,
            i = it(e);
          if (!d || i && d && it(d)) o.push(t);else {
            let e = o.length - 1,
              i = o[e];
            t2.test(i) || t2.test(t) ? o.push(t) : o[e] += t;
          }
          d = e;
        }
        for (let e = 0, a = o.length; e < a; e++) {
          let a = o[e];
          if (a.trim()) {
            let h = o[e + 1],
              d = r && h && !h.trim(),
              p = i ? t7.segment(a) : null,
              f = i ? s.createDocumentFragment() : s.createTextNode(d ? a + " " : a);
            if (i) {
              let e = [...p];
              for (let t = 0, r = e.length; t < r; t++) {
                let a = e[t],
                  o = t === r - 1 && d ? a.segment + " " : a.segment;
                iu(i, u, s.createTextNode(o), f, t6, n, -1, l.length, u.length);
              }
            }
            t ? iu(t, l, f, c, t4, n, -1, l.length, u.length) : i ? c.appendChild(f) : c.appendChild(s.createTextNode(a)), d && e++;
          } else {
            if (e && r) continue;
            c.appendChild(s.createTextNode(a));
          }
        }
        e.parentNode.replaceChild(c, e);
      }
    } else if (1 === a) {
      let t = [...e.childNodes];
      for (let e = 0, i = t.length; e < i; e++) this.splitNode(t[e]);
    }
  }
  split(e = !1) {
    let t = this.$target,
      i = !!this.cache && !e,
      r = this.lineTemplate,
      n = this.wordTemplate,
      a = this.charTemplate,
      o = "loading" !== s.fonts.status,
      l = r && o;
    this.ready = !r || o, (l || e) && this.effectsCleanups.forEach(e => B(e) && e(this)), i || (e && (t.innerHTML = this.html, this.words.length = this.chars.length = 0), this.splitNode(t), this.cache = t.innerHTML), l && (i && (t.innerHTML = this.cache), this.lines.length = 0, n && (this.words = ir(t, t4))), a && (l || n) && (this.chars = ir(t, t6));
    let u = this.words.length ? this.words : this.chars,
      h,
      c = 0;
    for (let e = 0, t = u.length; e < t; e++) {
      let t = u[e],
        {
          top: i,
          height: r
        } = t.getBoundingClientRect();
      !z(h) && i - h > .5 * r && c++, t.setAttribute(t8, `${c}`);
      let n = t.querySelectorAll(`[${t8}]`),
        a = n.length;
      for (; a--;) n[a].setAttribute(t8, `${c}`);
      h = i;
    }
    if (l) {
      let e = s.createDocumentFragment(),
        i = new Set(),
        o = [];
      for (let e = 0; e < c + 1; e++) {
        let r = t.cloneNode(!0);
        io(r, e, new Set()).forEach(e => {
          let t = e.parentNode;
          t && (1 === e.nodeType && i.add(t), t.removeChild(e));
        }), o.push(r);
      }
      i.forEach(is);
      for (let t = 0, i = o.length; t < i; t++) iu(r, this.lines, o[t], e, t5, this.debug, t);
      t.innerHTML = "", t.appendChild(e), n && (this.words = ir(t, t4)), a && (this.chars = ir(t, t6));
    }
    if (this.linesOnly) {
      let e = this.words,
        t = e.length;
      for (; t--;) {
        let i = e[t];
        i.replaceWith(i.textContent);
      }
      e.length = 0;
    }
    if (this.accessible && (l || !i)) {
      let e = s.createElement("span");
      e.style.cssText = "position:absolute;overflow:hidden;clip:rect(0 0 0 0);clip-path:inset(50%);width:1px;height:1px;white-space:nowrap;", e.innerHTML = this.html, t.insertBefore(e, t.firstChild), this.lines.forEach(ii), this.words.forEach(ii), this.chars.forEach(ii);
    }
    return this.width = t.offsetWidth, (l || e) && this.effects.forEach((e, t) => this.effectsCleanups[t] = e(this)), this;
  }
  refresh() {
    this.split(!0);
  }
}
let ic = e => {
    let t = "";
    for (let i = 0, r = e.length; i < r; i++) if (i + 2 < r && "-" === e[i + 1] && e.charCodeAt(i) < e.charCodeAt(i + 2)) {
      let r = e.charCodeAt(i),
        n = e.charCodeAt(i + 2);
      for (let e = r; e <= n; e++) t += String.fromCharCode(e);
      i += 2;
    } else t += e[i];
    return t;
  },
  id = {
    lowercase: "a-z",
    uppercase: "A-Z",
    numbers: "0-9",
    symbols: "!%#_|*+=",
    braille: "⠀-⣿",
    blocks: "▀-▟",
    shades: "░-▓"
  },
  ip = new WeakMap();
TextSplitterUI = {
  "TextSplitter": ih,
  "scrambleText": (e = {}) => {
    e || (e = {});
    let t = e.chars,
      i = ts(e.ease || "linear"),
      r = e.text,
      n = e.from,
      a = e.reversed || !1,
      s = e.perturbation || 0,
      o = e.cursor,
      l = !0 === o ? "_" : "number" == typeof o ? String.fromCharCode(o) : "string" == typeof o ? o : "",
      u = l.length,
      h = e.seed || 0,
      c = void 0 === e.override || e.override,
      d = e.revealRate || 60,
      p = 1e3 * N.timeScale / d,
      f = e.settleDuration || 300 * N.timeScale,
      m = e.settleRate || 30,
      g = e.duration,
      x = e.revealDelay,
      _ = e.delay,
      y = e.onChange || v;
    return (e, o, d, v) => {
      let b = "function" == typeof t ? t(e, o, d) : t || "a-zA-Z0-9!%#_",
        M = ic(id[b] || b),
        w = M.length - 1,
        S = "function" == typeof g ? g(e, o, d) : g,
        E = "function" == typeof x ? x(e, o, d) : x || 0,
        T = "function" == typeof _ ? _(e, o, d) : _ || 0,
        A = h ? t$(h) : t$();
      ip.has(e) || ip.set(e, e.textContent);
      let C = v ? v._value : e.textContent,
        R = void 0 !== r ? "function" == typeof r ? r(e, o, d) : r : v ? v._value : ip.get(e),
        P = " " === R || "&nbsp;" === R ? " " : R,
        L = " " === C ? 0 : C.length,
        D = P.length,
        I = !0 === c ? M : "string" == typeof c && c.length > 0 ? ic(id[c] || c) : null,
        U = I ? I.length - 1 : 0,
        k = " " === c ? " " : null,
        F = "" === c ? D : Math.max(L, D),
        O = S > 0 ? S : (F - 1) * p + f,
        B = ea((O + E) / N.timeScale, 0) * N.timeScale,
        z = E > 0 ? ea(E / B, 12) : 0,
        j = void 0 === n || "auto" === n ? D < L ? "right" : "left" : n,
        G = new Int32Array(F);
      if ("random" === j) {
        for (let e = 0; e < F; e++) G[e] = e;
        for (let e = F - 1; e > 0; e--) {
          let t = A(0, e),
            i = G[e];
          G[e] = G[t], G[t] = i;
        }
      } else {
        let e = "right" === j ? ("" !== c && L ? L : F) - 1 : "center" === j ? (("" !== c && L ? L : F) - 1) / 2 : "number" == typeof j ? j : 0,
          t = Math.abs,
          i = Array(F);
        for (let e = 0; e < F; e++) i[e] = e;
        i.sort((i, r) => t(i - e) - t(r - e));
        for (let e = 0; e < F; e++) G[i[e]] = e;
      }
      if (a) {
        let e = F - 1;
        for (let t = 0; t < F; t++) G[t] = e - G[t];
      }
      let H = ea(f / O, 12),
        V = ea((1 - H) / F, 12),
        W = u * V,
        X = ea(1e3 * N.timeScale / (m * B), 12),
        $ = new Float32Array(F),
        q = new Float32Array(F),
        Y = s > 0 ? s * H : 0;
      for (let e = 0; e < F; e++) {
        let t = Y > 0 ? (A(0, 2e3) - 1e3) / 1e3 * Y : 0,
          i = Y > 0 ? (A(0, 2e3) - 1e3) / 1e3 * Y : 0;
        $[e] = G[e] * V + t, q[e] = Math.ceil(($[e] + H + i) / X) * X;
      }
      if (D < F && "left" !== j && "right" !== j && "random" !== j) {
        let e = 0;
        for (let t = D; t < F; t++) q[t] > e && (e = q[t]);
        let t = Array(D);
        for (let e = 0; e < D; e++) t[e] = e;
        t.sort((e, t) => G[e] - G[t]);
        let i = (1 - e) / D;
        for (let r = 0; r < D; r++) {
          let n = e + r * i;
          n > q[t[r]] && (q[t[r]] = n);
        }
      }
      let Z = Array(F);
      for (let e = 0; e < F; e++) Z[e] = M[A(0, w)];
      let K = I ? I === M ? Z : Array(F) : null;
      if (K && K !== Z) for (let e = 0; e < F; e++) K[e] = k || I[A(0, I.length - 1)];
      let J = C;
      if (!v) {
        if ("" === c) J = "";else if (I) {
          J = "";
          for (let e = 0; e < L; e++) J += " " === C[e] ? " " : K[e];
        }
      }
      let Q = -1,
        ee = -1,
        et = "",
        ei = "" !== c,
        er = !!I,
        en = u > 0;
      return {
        from: 0,
        to: 1,
        duration: B,
        delay: T,
        ease: "linear",
        modifier: e => {
          if (e === Q) return et;
          if (Q = e, T > 0 && e <= 0) return et = C, C;
          if (e <= 0) return et = J, J;
          if (e >= 1) return et = P, P;
          et = "";
          let t = e / X | 0,
            r = t !== ee;
          r && (ee = t);
          let n = z > 0 ? (e - z) / (1 - z) : e,
            a = n > 0 ? i(n) : 0;
          for (let e = 0; e < F; e++) {
            let t = $[e];
            if (a >= q[e]) {
              e < D && (et += P[e]);
              continue;
            }
            if (a <= 0 || a < t) {
              ei && e < L && (er ? " " === C[e] ? et += " " : (r && (K[e] = k || I[A(0, U)]), et += K[e]) : et += C[e]);
              continue;
            }
            e < D && " " === P[e] || e < L && " " === C[e] ? et += " " : en && a - t < W ? et += l[u - 1 - ((a - t) / V | 0)] : (r && (Z[e] = M[A(0, w)]), et += Z[e]);
          }
          return r && y(et, a), et;
        }
      };
    };
  },
  "split": (e, t) => (console.warn("text.split() is deprecated, import splitText() directly, or text.splitText()"), new ih(e, t)),
  "splitText": (e, t) => new ih(e, t)
}, TextSplitterUI, AnimationUI = {};
var im = JSX,
  ig = ClassesUI;
ChartWrapperUI = {
  "f": function ({
    className: e,
    ...t
  }) {
    return (0, im.jsx)("div", {
      "data-slot": "chart-card",
      "data-charts": "",
      className: (0, ig.f)("relative flex flex-col gap-6 overflow-hidden rounded-3xl bg-surface-white p-5 font-rounded text-fg-loud antialiased", e),
      ...t
    });
  }
};
var iv = React;
let ix = "(prefers-reduced-motion: reduce)";
function i_(e) {
  let t = window.matchMedia(ix);
  return t.addEventListener("change", e), () => t.removeEventListener("change", e);
}
function iy() {
  return (0, iv.useSyncExternalStore)(i_, () => window.matchMedia(ix).matches, () => !1);
}
let ib = iv.useLayoutEffect;
AnimationsUI = {
  "S": function (...e) {
    return t => {
      for (let i of t.targets) if (i instanceof HTMLElement || i instanceof SVGElement) for (let t of e) i.style.removeProperty(t);
    };
  },
  "x": function (e, t, {
    amount: i = .25
  } = {}) {
    let r = iy(),
      n = (0, iv.useRef)(t);
    ib(() => {
      n.current = t;
    }), ib(() => {
      var t;
      let a,
        s = e.current;
      if (!s || r) return;
      let o = (t = {
          autoplay: !1
        }, N.editor ? N.editor.addTimeline(t) : new tM(t).init()),
        l = n.current(o);
      return o.seek(o.duration, !0).seek(0, !0), "u" < typeof IntersectionObserver ? o.play() : (a = new IntersectionObserver(e => {
        e.some(e => e.isIntersecting) && (a?.disconnect(), o.play());
      }, {
        threshold: i
      })).observe(s), () => {
        a?.disconnect(), o.revert(), l?.();
      };
    }, [e, r, i]);
  },
  "X": function (e, t, i, {
    enabled: r = !0,
    duration: n = 600
  } = {}) {
    let a = iy(),
      s = (0, iv.useRef)(t),
      o = (0, iv.useRef)(null),
      l = r && !a;
    ib(() => {
      l || (o.current?.cancel(), o.current = null);
    }, [l]), ib(() => {
      let r = s.current;
      s.current = t;
      let a = e.current;
      if (!a || !l || r === t) return;
      o.current?.cancel();
      let u = {
        n: r
      };
      o.current = tx(u, {
        n: t,
        duration: n,
        ease: "outExpo",
        onUpdate: () => {
          a.textContent = i(u.n);
        },
        onComplete: () => {
          a.textContent = i(t);
        }
      });
    }, [t, l]), (0, iv.useEffect)(() => () => {
      o.current?.cancel();
    }, []);
  },
  "u": ib,
  "p": iy
}, ResizeUI = {
  "f": function (e) {
    let [t, i] = (0, iv.useState)(e);
    return [(0, iv.useCallback)(e => {
      if (!e || "u" < typeof ResizeObserver) return;
      let t = new ResizeObserver(([e]) => {
        let t = e.contentBoxSize?.[0],
          r = t ? t.inlineSize : e.contentRect.width,
          n = t ? t.blockSize : e.contentRect.height;
        i(e => e.width === r && e.height === n ? e : {
          width: r,
          height: n
        });
      });
      return t.observe(e), () => t.disconnect();
    }, []), t];
  }
};
