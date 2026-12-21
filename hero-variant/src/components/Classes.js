// UI component adapted from the public Swarm AI demo.
export let ClassesUI;
var t;
let i,
  r,
  n,
  a,
  s,
  o = (e = new Map(), t = null, i) => ({
    nextPart: e,
    validators: t,
    classGroupId: i
  }),
  l = [],
  u = (e, t, i) => {
    if (0 == e.length - t) return i.classGroupId;
    let r = e[t],
      n = i.nextPart.get(r);
    if (n) {
      let i = u(e, t + 1, n);
      if (i) return i;
    }
    let a = i.validators;
    if (null === a) return;
    let s = 0 === t ? e.join("-") : e.slice(t).join("-"),
      o = a.length;
    for (let e = 0; e < o; e++) {
      let t = a[e];
      if (t.validator(s)) return t.classGroupId;
    }
  },
  h = (e, t) => {
    let i = o();
    for (let r in e) c(e[r], i, r, t);
    return i;
  },
  c = (e, t, i, r) => {
    let n = e.length;
    for (let a = 0; a < n; a++) d(e[a], t, i, r);
  },
  d = (e, t, i, r) => {
    "string" == typeof e ? p(e, t, i) : "function" == typeof e ? f(e, t, i, r) : m(e, t, i, r);
  },
  p = (e, t, i) => {
    ("" === e ? t : g(t, e)).classGroupId = i;
  },
  f = (e, t, i, r) => {
    v(e) ? c(e(r), t, i, r) : (null === t.validators && (t.validators = []), t.validators.push({
      classGroupId: i,
      validator: e
    }));
  },
  m = (e, t, i, r) => {
    let n = Object.entries(e),
      a = n.length;
    for (let e = 0; e < a; e++) {
      let [a, s] = n[e];
      c(s, g(t, a), i, r);
    }
  },
  g = (e, t) => {
    let i = e,
      r = t.split("-"),
      n = r.length;
    for (let e = 0; e < n; e++) {
      let t = r[e],
        n = i.nextPart.get(t);
      n || (n = o(), i.nextPart.set(t, n)), i = n;
    }
    return i;
  },
  v = e => "isThemeGetter" in e && !0 === e.isThemeGetter,
  x = [],
  _ = (e, t, i, r, n) => ({
    modifiers: e,
    hasImportantModifier: t,
    baseClassName: i,
    maybePostfixModifierPosition: r,
    isExternal: n
  }),
  y = /\s+/,
  b = e => {
    let t;
    if ("string" == typeof e) return e;
    let i = "";
    for (let r = 0; r < e.length; r++) e[r] && (t = b(e[r])) && (i && (i += " "), i += t);
    return i;
  },
  M = [],
  w = e => {
    let t = t => t[e] || M;
    return t.isThemeGetter = !0, t.themeKey = e, t;
  },
  S = /^\[(?:(\w[\w-]*):)?(.+)\]$/i,
  E = /^\((?:(\w[\w-]*):)?(.+)\)$/i,
  T = /^\d+(?:\.\d+)?\/\d+(?:\.\d+)?$/,
  A = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/,
  C = /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|Q|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^--spacing\(.+\)|^0$/,
  R = /^[+-]?(?:\d*\.)?\d+(?:[eE][+-]?\d+)?(?:r?ic|r(?:cap|ch|ex))$/,
  N = /^(rgba?|hsla?|hwb|(ok)?(lab|lch)|color-mix|color|light-dark|contrast-color|device-cmyk|--alpha)\(.+\)$/i,
  P = /^(?:_*[+-]?(?:\d|\.\d)|[\w-]+\(|_*(?:inherit|initial|revert(?:-layer)?|unset)_*$)/i,
  L = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/,
  D = /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/,
  I = e => T.test(e),
  U = e => !!e && !Number.isNaN(Number(e)),
  k = e => !!e && Number.isInteger(Number(e)),
  F = e => e.endsWith("%") && U(e.slice(0, -1)),
  O = e => A.test(e),
  B = () => !0,
  z = e => (C.test(e) || R.test(e)) && !N.test(e),
  j = e => P.test(e) && !N.test(e),
  G = () => !1,
  H = e => L.test(e),
  V = e => D.test(e),
  W = e => !q(e) && !er(e),
  X = e => e.startsWith("@container") && ("/" === e[10] && void 0 !== e[11] || "s" === e[11] && void 0 !== e[16] && e.startsWith("-size/", 10) || "n" === e[11] && void 0 !== e[18] && e.startsWith("-normal/", 10)),
  $ = e => ed(e, eg, G),
  q = e => S.test(e),
  Y = e => ed(e, ev, z),
  Z = e => ed(e, ex, j),
  K = e => ed(e, e_, U),
  J = e => ed(e, eb, B),
  Q = e => ed(e, ey, G),
  ee = e => ed(e, ef, G),
  et = e => ed(e, em, V),
  ei = e => ed(e, eM, H),
  er = e => E.test(e),
  en = e => ep(e, ev),
  ea = e => ep(e, ex, !0),
  es = e => ep(e, ey),
  eo = e => ep(e, ef),
  el = e => ep(e, eg),
  eu = e => ep(e, em),
  eh = e => ep(e, eM, !0),
  ec = e => ep(e, eb, !0),
  ed = (e, t, i) => {
    let r = S.exec(e);
    return !!r && (r[1] ? t(r[1]) : i(r[2]));
  },
  ep = (e, t, i = !1) => {
    let r = E.exec(e);
    return !!r && (r[1] ? t(r[1]) : i);
  },
  ef = e => "position" === e || "percentage" === e,
  em = e => "image" === e || "url" === e,
  eg = e => "length" === e || "size" === e || "bg-size" === e,
  ev = e => "length" === e,
  ex = e => "color" !== e,
  e_ = e => "number" === e,
  ey = e => "family-name" === e,
  eb = e => "number" === e || "weight" === e,
  eM = e => "shadow" === e,
  ew = (t = () => {
    let e = w("color"),
      t = w("font"),
      i = w("text"),
      r = w("font-weight"),
      n = w("tracking"),
      a = w("leading"),
      s = w("breakpoint"),
      o = w("container"),
      l = w("spacing"),
      u = w("radius"),
      h = w("shadow"),
      c = w("inset-shadow"),
      d = w("text-shadow"),
      p = w("drop-shadow"),
      f = w("blur"),
      m = w("perspective"),
      g = w("aspect"),
      v = w("ease"),
      x = w("animate"),
      _ = () => ["auto", "avoid", "all", "avoid-page", "page", "left", "right", "column"],
      y = () => ["center", "top", "bottom", "left", "right", "top-left", "left-top", "top-right", "right-top", "bottom-right", "right-bottom", "bottom-left", "left-bottom"],
      b = () => [...y(), er, q],
      M = () => ["auto", "hidden", "clip", "visible", "scroll"],
      S = () => ["auto", "contain", "none"],
      E = () => [er, q, l],
      T = () => [I, "full", "auto", ...E()],
      A = () => [k, "none", "subgrid", er, q],
      C = () => ["auto", {
        span: ["full", k, er, q]
      }, k, er, q],
      R = () => [k, "auto", er, q],
      N = () => ["auto", "min", "max", "fr", U, er, q],
      P = () => ["start", "end", "center", "between", "around", "evenly", "stretch", "baseline", "center-safe", "end-safe"],
      L = () => ["start", "end", "center", "stretch", "center-safe", "end-safe"],
      D = () => ["auto", ...E()],
      z = () => [I, "auto", "full", "dvw", "dvh", "lvw", "lvh", "svw", "svh", "min", "max", "fit", ...E()],
      j = () => [o, I, "screen", "full", "dvw", "lvw", "svw", "min", "max", "fit", ...E()],
      G = () => [I, "screen", "full", "lh", "dvh", "lvh", "svh", "min", "max", "fit", ...E()],
      H = () => [e, er, q],
      V = () => [...y(), eo, ee, {
        position: [er, q]
      }],
      ed = () => ["no-repeat", {
        repeat: ["", "x", "y", "space", "round"]
      }],
      ep = () => ["auto", "cover", "contain", el, $, {
        size: [er, q]
      }],
      ef = () => [F, en, Y],
      em = () => ["", "none", "full", u, er, q],
      eg = () => ["", U, en, Y],
      ev = () => ["solid", "dashed", "dotted", "double"],
      ex = () => ["normal", "multiply", "screen", "overlay", "darken", "lighten", "color-dodge", "color-burn", "hard-light", "soft-light", "difference", "exclusion", "hue", "saturation", "color", "luminosity"],
      e_ = () => [U, F, ea, Z],
      ey = () => ["", "none", f, er, q],
      eb = () => ["none", U, er, q],
      eM = () => ["none", U, er, q],
      ew = () => [U, er, q],
      eS = () => [I, "full", ...E()];
    return {
      cacheSize: 500,
      theme: {
        animate: ["spin", "ping", "pulse", "bounce"],
        aspect: ["video"],
        blur: [O],
        breakpoint: [O],
        color: [B],
        container: [O],
        "drop-shadow": [O],
        ease: ["in", "out", "in-out"],
        font: [W],
        "font-weight": ["thin", "extralight", "light", "normal", "medium", "semibold", "bold", "extrabold", "black"],
        "inset-shadow": [O],
        leading: ["none", "tight", "snug", "normal", "relaxed", "loose"],
        perspective: ["dramatic", "near", "normal", "midrange", "distant", "none"],
        radius: [O],
        shadow: [O],
        spacing: ["px", U],
        text: [O],
        "text-shadow": [O],
        tracking: ["tighter", "tight", "normal", "wide", "wider", "widest"]
      },
      classGroups: {
        aspect: [{
          aspect: ["auto", "square", I, q, er, g]
        }],
        container: ["container"],
        "container-type": [{
          "@container": ["", "normal", "size", er, q]
        }],
        "container-named": [X],
        columns: [{
          columns: [U, "auto", q, er, o]
        }],
        "break-after": [{
          "break-after": _()
        }],
        "break-before": [{
          "break-before": _()
        }],
        "break-inside": [{
          "break-inside": ["auto", "avoid", "avoid-page", "avoid-column"]
        }],
        "box-decoration": [{
          "box-decoration": ["slice", "clone"]
        }],
        box: [{
          box: ["border", "content"]
        }],
        display: ["block", "inline-block", "inline", "flex", "inline-flex", "table", "inline-table", "table-caption", "table-cell", "table-column", "table-column-group", "table-footer-group", "table-header-group", "table-row-group", "table-row", "flow-root", "grid", "inline-grid", "contents", "list-item", "hidden"],
        sr: ["sr-only"],
        "not-sr": ["not-sr-only"],
        float: [{
          float: ["right", "left", "none", "start", "end"]
        }],
        clear: [{
          clear: ["left", "right", "both", "none", "start", "end"]
        }],
        isolation: ["isolate", "isolation-auto"],
        contain: [{
          contain: ["none", "content", "strict", er, q]
        }],
        "contain-size": [{
          contain: ["size", "inline-size"]
        }],
        "contain-layout": ["contain-layout"],
        "contain-paint": ["contain-paint"],
        "contain-style": ["contain-style"],
        "object-fit": [{
          object: ["contain", "cover", "fill", "none", "scale-down"]
        }],
        "object-position": [{
          object: b()
        }],
        overflow: [{
          overflow: M()
        }],
        "overflow-x": [{
          "overflow-x": M()
        }],
        "overflow-y": [{
          "overflow-y": M()
        }],
        overscroll: [{
          overscroll: S()
        }],
        "overscroll-x": [{
          "overscroll-x": S()
        }],
        "overscroll-y": [{
          "overscroll-y": S()
        }],
        position: ["static", "fixed", "absolute", "relative", "sticky"],
        inset: [{
          inset: T()
        }],
        "inset-x": [{
          "inset-x": T()
        }],
        "inset-y": [{
          "inset-y": T()
        }],
        start: [{
          "inset-s": T(),
          start: T()
        }],
        end: [{
          "inset-e": T(),
          end: T()
        }],
        "inset-bs": [{
          "inset-bs": T()
        }],
        "inset-be": [{
          "inset-be": T()
        }],
        top: [{
          top: T()
        }],
        right: [{
          right: T()
        }],
        bottom: [{
          bottom: T()
        }],
        left: [{
          left: T()
        }],
        visibility: ["visible", "invisible", "collapse"],
        z: [{
          z: [k, "auto", er, q]
        }],
        basis: [{
          basis: [I, "full", "auto", o, ...E()]
        }],
        "flex-direction": [{
          flex: ["row", "row-reverse", "col", "col-reverse"]
        }],
        "flex-wrap": [{
          flex: ["nowrap", "wrap", "wrap-reverse"]
        }],
        flex: [{
          flex: [U, I, "auto", "initial", "none", er, q]
        }],
        grow: [{
          grow: ["", U, er, q]
        }],
        shrink: [{
          shrink: ["", U, er, q]
        }],
        order: [{
          order: [k, "first", "last", "none", er, q]
        }],
        "grid-cols": [{
          "grid-cols": A()
        }],
        "col-start-end": [{
          col: C()
        }],
        "col-start": [{
          "col-start": R()
        }],
        "col-end": [{
          "col-end": R()
        }],
        "grid-rows": [{
          "grid-rows": A()
        }],
        "row-start-end": [{
          row: C()
        }],
        "row-start": [{
          "row-start": R()
        }],
        "row-end": [{
          "row-end": R()
        }],
        "grid-flow": [{
          "grid-flow": ["row", "col", "dense", "row-dense", "col-dense"]
        }],
        "auto-cols": [{
          "auto-cols": N()
        }],
        "auto-rows": [{
          "auto-rows": N()
        }],
        gap: [{
          gap: E()
        }],
        "gap-x": [{
          "gap-x": E()
        }],
        "gap-y": [{
          "gap-y": E()
        }],
        "justify-content": [{
          justify: [...P(), "normal"]
        }],
        "justify-items": [{
          "justify-items": [...L(), "normal"]
        }],
        "justify-self": [{
          "justify-self": ["auto", ...L()]
        }],
        "align-content": [{
          content: ["normal", ...P()]
        }],
        "align-items": [{
          items: [...L(), {
            baseline: ["", "last"]
          }]
        }],
        "align-self": [{
          self: ["auto", ...L(), {
            baseline: ["", "last"]
          }]
        }],
        "place-content": [{
          "place-content": P()
        }],
        "place-items": [{
          "place-items": [...L(), "baseline"]
        }],
        "place-self": [{
          "place-self": ["auto", ...L()]
        }],
        p: [{
          p: E()
        }],
        px: [{
          px: E()
        }],
        py: [{
          py: E()
        }],
        ps: [{
          ps: E()
        }],
        pe: [{
          pe: E()
        }],
        pbs: [{
          pbs: E()
        }],
        pbe: [{
          pbe: E()
        }],
        pt: [{
          pt: E()
        }],
        pr: [{
          pr: E()
        }],
        pb: [{
          pb: E()
        }],
        pl: [{
          pl: E()
        }],
        m: [{
          m: D()
        }],
        mx: [{
          mx: D()
        }],
        my: [{
          my: D()
        }],
        ms: [{
          ms: D()
        }],
        me: [{
          me: D()
        }],
        mbs: [{
          mbs: D()
        }],
        mbe: [{
          mbe: D()
        }],
        mt: [{
          mt: D()
        }],
        mr: [{
          mr: D()
        }],
        mb: [{
          mb: D()
        }],
        ml: [{
          ml: D()
        }],
        "space-x": [{
          "space-x": E()
        }],
        "space-x-reverse": ["space-x-reverse"],
        "space-y": [{
          "space-y": E()
        }],
        "space-y-reverse": ["space-y-reverse"],
        size: [{
          size: z()
        }],
        "inline-size": [{
          inline: ["auto", ...j()]
        }],
        "min-inline-size": [{
          "min-inline": ["auto", ...j()]
        }],
        "max-inline-size": [{
          "max-inline": ["none", ...j()]
        }],
        "block-size": [{
          block: ["auto", ...G()]
        }],
        "min-block-size": [{
          "min-block": ["auto", ...G()]
        }],
        "max-block-size": [{
          "max-block": ["none", ...G()]
        }],
        w: [{
          w: [o, "screen", ...z()]
        }],
        "min-w": [{
          "min-w": [o, "screen", "none", ...z()]
        }],
        "max-w": [{
          "max-w": [o, "screen", "none", "prose", {
            screen: [s]
          }, ...z()]
        }],
        h: [{
          h: ["screen", "lh", ...z()]
        }],
        "min-h": [{
          "min-h": ["screen", "lh", "none", ...z()]
        }],
        "max-h": [{
          "max-h": ["screen", "lh", "none", ...z()]
        }],
        "font-size": [{
          text: ["base", i, en, Y]
        }],
        "font-smoothing": ["antialiased", "subpixel-antialiased"],
        "font-style": ["italic", "not-italic"],
        "font-weight": [{
          font: [r, ec, J]
        }],
        "font-stretch": [{
          "font-stretch": ["ultra-condensed", "extra-condensed", "condensed", "semi-condensed", "normal", "semi-expanded", "expanded", "extra-expanded", "ultra-expanded", F, er, q]
        }],
        "font-family": [{
          font: [es, Q, t]
        }],
        "font-features": [{
          "font-features": [er, q]
        }],
        "fvn-normal": ["normal-nums"],
        "fvn-ordinal": ["ordinal"],
        "fvn-slashed-zero": ["slashed-zero"],
        "fvn-figure": ["lining-nums", "oldstyle-nums"],
        "fvn-spacing": ["proportional-nums", "tabular-nums"],
        "fvn-fraction": ["diagonal-fractions", "stacked-fractions"],
        tracking: [{
          tracking: [n, er, q]
        }],
        "line-clamp": [{
          "line-clamp": [U, "none", er, q]
        }],
        leading: [{
          leading: ["none", a, ...E()]
        }],
        "list-image": [{
          "list-image": ["none", er, q]
        }],
        "list-style-position": [{
          list: ["inside", "outside"]
        }],
        "list-style-type": [{
          list: ["disc", "decimal", "none", er, q]
        }],
        "text-alignment": [{
          text: ["left", "center", "right", "justify", "start", "end"]
        }],
        "placeholder-color": [{
          placeholder: H()
        }],
        "text-color": [{
          text: H()
        }],
        "text-decoration": ["underline", "overline", "line-through", "no-underline"],
        "text-decoration-style": [{
          decoration: [...ev(), "wavy"]
        }],
        "text-decoration-thickness": [{
          decoration: [U, "from-font", "auto", en, eo, Y]
        }],
        "text-decoration-color": [{
          decoration: H()
        }],
        "underline-offset": [{
          "underline-offset": [U, "auto", er, q]
        }],
        "text-transform": ["uppercase", "lowercase", "capitalize", "normal-case"],
        "text-overflow": ["text-ellipsis", "text-clip"],
        truncate: ["truncate"],
        "text-wrap": [{
          text: ["wrap", "nowrap", "balance", "pretty"]
        }],
        indent: [{
          indent: E()
        }],
        "tab-size": [{
          tab: [k, er, q]
        }],
        "vertical-align": [{
          align: ["baseline", "top", "middle", "bottom", "text-top", "text-bottom", "sub", "super", er, q]
        }],
        whitespace: [{
          whitespace: ["normal", "nowrap", "pre", "pre-line", "pre-wrap", "break-spaces"]
        }],
        break: [{
          break: ["normal", "words", "all", "keep"]
        }],
        wrap: [{
          wrap: ["break-word", "anywhere", "normal"]
        }],
        hyphens: [{
          hyphens: ["none", "manual", "auto"]
        }],
        content: [{
          content: ["none", er, q]
        }],
        "bg-attachment": [{
          bg: ["fixed", "local", "scroll"]
        }],
        "bg-clip": [{
          "bg-clip": ["border", "padding", "content", "text"]
        }],
        "bg-origin": [{
          "bg-origin": ["border", "padding", "content"]
        }],
        "bg-position": [{
          bg: V()
        }],
        "bg-repeat": [{
          bg: ed()
        }],
        "bg-size": [{
          bg: ep()
        }],
        "bg-image": [{
          bg: ["none", {
            linear: [{
              to: ["t", "tr", "r", "br", "b", "bl", "l", "tl"]
            }, k, er, q],
            radial: ["", er, q],
            conic: ["", k, er, q]
          }, eu, et]
        }],
        "bg-color": [{
          bg: H()
        }],
        "gradient-from-pos": [{
          from: ef()
        }],
        "gradient-via-pos": [{
          via: ef()
        }],
        "gradient-to-pos": [{
          to: ef()
        }],
        "gradient-from": [{
          from: H()
        }],
        "gradient-via": [{
          via: H()
        }],
        "gradient-to": [{
          to: H()
        }],
        rounded: [{
          rounded: em()
        }],
        "rounded-s": [{
          "rounded-s": em()
        }],
        "rounded-e": [{
          "rounded-e": em()
        }],
        "rounded-t": [{
          "rounded-t": em()
        }],
        "rounded-r": [{
          "rounded-r": em()
        }],
        "rounded-b": [{
          "rounded-b": em()
        }],
        "rounded-l": [{
          "rounded-l": em()
        }],
        "rounded-ss": [{
          "rounded-ss": em()
        }],
        "rounded-se": [{
          "rounded-se": em()
        }],
        "rounded-ee": [{
          "rounded-ee": em()
        }],
        "rounded-es": [{
          "rounded-es": em()
        }],
        "rounded-tl": [{
          "rounded-tl": em()
        }],
        "rounded-tr": [{
          "rounded-tr": em()
        }],
        "rounded-br": [{
          "rounded-br": em()
        }],
        "rounded-bl": [{
          "rounded-bl": em()
        }],
        "border-w": [{
          border: eg()
        }],
        "border-w-x": [{
          "border-x": eg()
        }],
        "border-w-y": [{
          "border-y": eg()
        }],
        "border-w-s": [{
          "border-s": eg()
        }],
        "border-w-e": [{
          "border-e": eg()
        }],
        "border-w-bs": [{
          "border-bs": eg()
        }],
        "border-w-be": [{
          "border-be": eg()
        }],
        "border-w-t": [{
          "border-t": eg()
        }],
        "border-w-r": [{
          "border-r": eg()
        }],
        "border-w-b": [{
          "border-b": eg()
        }],
        "border-w-l": [{
          "border-l": eg()
        }],
        "divide-x": [{
          "divide-x": eg()
        }],
        "divide-x-reverse": ["divide-x-reverse"],
        "divide-y": [{
          "divide-y": eg()
        }],
        "divide-y-reverse": ["divide-y-reverse"],
        "border-style": [{
          border: [...ev(), "hidden", "none"]
        }],
        "divide-style": [{
          divide: [...ev(), "hidden", "none"]
        }],
        "border-color": [{
          border: H()
        }],
        "border-color-x": [{
          "border-x": H()
        }],
        "border-color-y": [{
          "border-y": H()
        }],
        "border-color-s": [{
          "border-s": H()
        }],
        "border-color-e": [{
          "border-e": H()
        }],
        "border-color-bs": [{
          "border-bs": H()
        }],
        "border-color-be": [{
          "border-be": H()
        }],
        "border-color-t": [{
          "border-t": H()
        }],
        "border-color-r": [{
          "border-r": H()
        }],
        "border-color-b": [{
          "border-b": H()
        }],
        "border-color-l": [{
          "border-l": H()
        }],
        "divide-color": [{
          divide: H()
        }],
        "outline-style": [{
          outline: [...ev(), "none", "hidden"]
        }],
        "outline-offset": [{
          "outline-offset": [U, er, q]
        }],
        "outline-w": [{
          outline: ["", U, en, Y]
        }],
        "outline-color": [{
          outline: H()
        }],
        shadow: [{
          shadow: ["", "inner", "none", h, eh, ei]
        }],
        "shadow-color": [{
          shadow: H()
        }],
        "inset-shadow": [{
          "inset-shadow": ["none", c, eh, ei]
        }],
        "inset-shadow-color": [{
          "inset-shadow": H()
        }],
        "ring-w": [{
          ring: eg()
        }],
        "ring-w-inset": ["ring-inset"],
        "ring-color": [{
          ring: H()
        }],
        "ring-offset-w": [{
          "ring-offset": [U, Y]
        }],
        "ring-offset-color": [{
          "ring-offset": H()
        }],
        "inset-ring-w": [{
          "inset-ring": eg()
        }],
        "inset-ring-color": [{
          "inset-ring": H()
        }],
        "text-shadow": [{
          "text-shadow": ["none", d, eh, ei]
        }],
        "text-shadow-color": [{
          "text-shadow": H()
        }],
        opacity: [{
          opacity: [U, er, q]
        }],
        "mix-blend": [{
          "mix-blend": [...ex(), "plus-darker", "plus-lighter"]
        }],
        "bg-blend": [{
          "bg-blend": ex()
        }],
        "mask-clip": [{
          "mask-clip": ["border", "padding", "content", "fill", "stroke", "view"]
        }, "mask-no-clip"],
        "mask-composite": [{
          mask: ["add", "subtract", "intersect", "exclude"]
        }],
        "mask-image-linear-pos": [{
          "mask-linear": [U, er, q]
        }],
        "mask-image-linear-from-pos": [{
          "mask-linear-from": e_()
        }],
        "mask-image-linear-to-pos": [{
          "mask-linear-to": e_()
        }],
        "mask-image-linear-from-color": [{
          "mask-linear-from": H()
        }],
        "mask-image-linear-to-color": [{
          "mask-linear-to": H()
        }],
        "mask-image-t-from-pos": [{
          "mask-t-from": e_()
        }],
        "mask-image-t-to-pos": [{
          "mask-t-to": e_()
        }],
        "mask-image-t-from-color": [{
          "mask-t-from": H()
        }],
        "mask-image-t-to-color": [{
          "mask-t-to": H()
        }],
        "mask-image-r-from-pos": [{
          "mask-r-from": e_()
        }],
        "mask-image-r-to-pos": [{
          "mask-r-to": e_()
        }],
        "mask-image-r-from-color": [{
          "mask-r-from": H()
        }],
        "mask-image-r-to-color": [{
          "mask-r-to": H()
        }],
        "mask-image-b-from-pos": [{
          "mask-b-from": e_()
        }],
        "mask-image-b-to-pos": [{
          "mask-b-to": e_()
        }],
        "mask-image-b-from-color": [{
          "mask-b-from": H()
        }],
        "mask-image-b-to-color": [{
          "mask-b-to": H()
        }],
        "mask-image-l-from-pos": [{
          "mask-l-from": e_()
        }],
        "mask-image-l-to-pos": [{
          "mask-l-to": e_()
        }],
        "mask-image-l-from-color": [{
          "mask-l-from": H()
        }],
        "mask-image-l-to-color": [{
          "mask-l-to": H()
        }],
        "mask-image-x-from-pos": [{
          "mask-x-from": e_()
        }],
        "mask-image-x-to-pos": [{
          "mask-x-to": e_()
        }],
        "mask-image-x-from-color": [{
          "mask-x-from": H()
        }],
        "mask-image-x-to-color": [{
          "mask-x-to": H()
        }],
        "mask-image-y-from-pos": [{
          "mask-y-from": e_()
        }],
        "mask-image-y-to-pos": [{
          "mask-y-to": e_()
        }],
        "mask-image-y-from-color": [{
          "mask-y-from": H()
        }],
        "mask-image-y-to-color": [{
          "mask-y-to": H()
        }],
        "mask-image-radial": [{
          "mask-radial": [er, q]
        }],
        "mask-image-radial-from-pos": [{
          "mask-radial-from": e_()
        }],
        "mask-image-radial-to-pos": [{
          "mask-radial-to": e_()
        }],
        "mask-image-radial-from-color": [{
          "mask-radial-from": H()
        }],
        "mask-image-radial-to-color": [{
          "mask-radial-to": H()
        }],
        "mask-image-radial-shape": [{
          mask: ["circle", "ellipse"]
        }],
        "mask-image-radial-size": [{
          "mask-radial": [{
            closest: ["side", "corner"],
            farthest: ["side", "corner"]
          }]
        }],
        "mask-image-radial-pos": [{
          "mask-radial-at": b()
        }],
        "mask-image-conic-pos": [{
          "mask-conic": [U, er, q]
        }],
        "mask-image-conic-from-pos": [{
          "mask-conic-from": e_()
        }],
        "mask-image-conic-to-pos": [{
          "mask-conic-to": e_()
        }],
        "mask-image-conic-from-color": [{
          "mask-conic-from": H()
        }],
        "mask-image-conic-to-color": [{
          "mask-conic-to": H()
        }],
        "mask-mode": [{
          mask: ["alpha", "luminance", "match"]
        }],
        "mask-origin": [{
          "mask-origin": ["border", "padding", "content", "fill", "stroke", "view"]
        }],
        "mask-position": [{
          mask: V()
        }],
        "mask-repeat": [{
          mask: ed()
        }],
        "mask-size": [{
          mask: ep()
        }],
        "mask-type": [{
          "mask-type": ["alpha", "luminance"]
        }],
        "mask-image": [{
          mask: ["none", er, q]
        }],
        filter: [{
          filter: ["", "none", er, q]
        }],
        blur: [{
          blur: ey()
        }],
        brightness: [{
          brightness: [U, er, q]
        }],
        contrast: [{
          contrast: [U, er, q]
        }],
        "drop-shadow": [{
          "drop-shadow": ["", "none", p, eh, ei]
        }],
        "drop-shadow-color": [{
          "drop-shadow": H()
        }],
        grayscale: [{
          grayscale: ["", U, er, q]
        }],
        "hue-rotate": [{
          "hue-rotate": [U, er, q]
        }],
        invert: [{
          invert: ["", U, er, q]
        }],
        saturate: [{
          saturate: [U, er, q]
        }],
        sepia: [{
          sepia: ["", U, er, q]
        }],
        "backdrop-filter": [{
          "backdrop-filter": ["", "none", er, q]
        }],
        "backdrop-blur": [{
          "backdrop-blur": ey()
        }],
        "backdrop-brightness": [{
          "backdrop-brightness": [U, er, q]
        }],
        "backdrop-contrast": [{
          "backdrop-contrast": [U, er, q]
        }],
        "backdrop-grayscale": [{
          "backdrop-grayscale": ["", U, er, q]
        }],
        "backdrop-hue-rotate": [{
          "backdrop-hue-rotate": [U, er, q]
        }],
        "backdrop-invert": [{
          "backdrop-invert": ["", U, er, q]
        }],
        "backdrop-opacity": [{
          "backdrop-opacity": [U, er, q]
        }],
        "backdrop-saturate": [{
          "backdrop-saturate": [U, er, q]
        }],
        "backdrop-sepia": [{
          "backdrop-sepia": ["", U, er, q]
        }],
        "border-collapse": [{
          border: ["collapse", "separate"]
        }],
        "border-spacing": [{
          "border-spacing": E()
        }],
        "border-spacing-x": [{
          "border-spacing-x": E()
        }],
        "border-spacing-y": [{
          "border-spacing-y": E()
        }],
        "table-layout": [{
          table: ["auto", "fixed"]
        }],
        caption: [{
          caption: ["top", "bottom"]
        }],
        transition: [{
          transition: ["", "all", "colors", "opacity", "shadow", "transform", "none", er, q]
        }],
        "transition-behavior": [{
          transition: ["normal", "discrete"]
        }],
        duration: [{
          duration: [U, "initial", er, q]
        }],
        ease: [{
          ease: ["linear", "initial", v, er, q]
        }],
        delay: [{
          delay: [U, er, q]
        }],
        animate: [{
          animate: ["none", x, er, q]
        }],
        backface: [{
          backface: ["hidden", "visible"]
        }],
        perspective: [{
          perspective: [m, er, q]
        }],
        "perspective-origin": [{
          "perspective-origin": b()
        }],
        rotate: [{
          rotate: eb()
        }],
        "rotate-x": [{
          "rotate-x": eb()
        }],
        "rotate-y": [{
          "rotate-y": eb()
        }],
        "rotate-z": [{
          "rotate-z": eb()
        }],
        scale: [{
          scale: eM()
        }],
        "scale-x": [{
          "scale-x": eM()
        }],
        "scale-y": [{
          "scale-y": eM()
        }],
        "scale-z": [{
          "scale-z": eM()
        }],
        "scale-3d": ["scale-3d"],
        skew: [{
          skew: ew()
        }],
        "skew-x": [{
          "skew-x": ew()
        }],
        "skew-y": [{
          "skew-y": ew()
        }],
        transform: [{
          transform: [er, q, "", "none", "gpu", "cpu"]
        }],
        "transform-origin": [{
          origin: b()
        }],
        "transform-style": [{
          transform: ["3d", "flat"]
        }],
        "transform-box": [{
          transform: ["content", "border", "fill", "stroke", "view"]
        }],
        translate: [{
          translate: eS()
        }],
        "translate-x": [{
          "translate-x": eS()
        }],
        "translate-y": [{
          "translate-y": eS()
        }],
        "translate-z": [{
          "translate-z": eS()
        }],
        "translate-none": ["translate-none"],
        "translate-3d": ["translate-3d"],
        zoom: [{
          zoom: [k, er, q]
        }],
        accent: [{
          accent: H()
        }],
        appearance: [{
          appearance: ["none", "auto"]
        }],
        "caret-color": [{
          caret: H()
        }],
        "color-scheme": [{
          scheme: ["normal", "dark", "light", "light-dark", "only-dark", "only-light"]
        }],
        cursor: [{
          cursor: ["auto", "default", "pointer", "wait", "text", "move", "help", "not-allowed", "none", "context-menu", "progress", "cell", "crosshair", "vertical-text", "alias", "copy", "no-drop", "grab", "grabbing", "all-scroll", "col-resize", "row-resize", "n-resize", "e-resize", "s-resize", "w-resize", "ne-resize", "nw-resize", "se-resize", "sw-resize", "ew-resize", "ns-resize", "nesw-resize", "nwse-resize", "zoom-in", "zoom-out", er, q]
        }],
        "field-sizing": [{
          "field-sizing": ["fixed", "content"]
        }],
        "pointer-events": [{
          "pointer-events": ["auto", "none"]
        }],
        resize: [{
          resize: ["none", "", "y", "x"]
        }],
        "scroll-behavior": [{
          scroll: ["auto", "smooth"]
        }],
        "scrollbar-thumb-color": [{
          "scrollbar-thumb": H()
        }],
        "scrollbar-track-color": [{
          "scrollbar-track": H()
        }],
        "scrollbar-gutter": [{
          "scrollbar-gutter": ["auto", "stable", "both"]
        }],
        "scrollbar-w": [{
          scrollbar: ["auto", "thin", "none"]
        }],
        "scroll-m": [{
          "scroll-m": E()
        }],
        "scroll-mx": [{
          "scroll-mx": E()
        }],
        "scroll-my": [{
          "scroll-my": E()
        }],
        "scroll-ms": [{
          "scroll-ms": E()
        }],
        "scroll-me": [{
          "scroll-me": E()
        }],
        "scroll-mbs": [{
          "scroll-mbs": E()
        }],
        "scroll-mbe": [{
          "scroll-mbe": E()
        }],
        "scroll-mt": [{
          "scroll-mt": E()
        }],
        "scroll-mr": [{
          "scroll-mr": E()
        }],
        "scroll-mb": [{
          "scroll-mb": E()
        }],
        "scroll-ml": [{
          "scroll-ml": E()
        }],
        "scroll-p": [{
          "scroll-p": E()
        }],
        "scroll-px": [{
          "scroll-px": E()
        }],
        "scroll-py": [{
          "scroll-py": E()
        }],
        "scroll-ps": [{
          "scroll-ps": E()
        }],
        "scroll-pe": [{
          "scroll-pe": E()
        }],
        "scroll-pbs": [{
          "scroll-pbs": E()
        }],
        "scroll-pbe": [{
          "scroll-pbe": E()
        }],
        "scroll-pt": [{
          "scroll-pt": E()
        }],
        "scroll-pr": [{
          "scroll-pr": E()
        }],
        "scroll-pb": [{
          "scroll-pb": E()
        }],
        "scroll-pl": [{
          "scroll-pl": E()
        }],
        "snap-align": [{
          snap: ["start", "end", "center", "align-none"]
        }],
        "snap-stop": [{
          snap: ["normal", "always"]
        }],
        "snap-type": [{
          snap: ["none", "x", "y", "both"]
        }],
        "snap-strictness": [{
          snap: ["mandatory", "proximity"]
        }],
        touch: [{
          touch: ["auto", "none", "manipulation"]
        }],
        "touch-x": [{
          "touch-pan": ["x", "left", "right"]
        }],
        "touch-y": [{
          "touch-pan": ["y", "up", "down"]
        }],
        "touch-pz": ["touch-pinch-zoom"],
        select: [{
          select: ["none", "text", "all", "auto"]
        }],
        "will-change": [{
          "will-change": ["auto", "scroll", "contents", "transform", er, q]
        }],
        fill: [{
          fill: ["none", ...H()]
        }],
        "stroke-w": [{
          stroke: [U, en, Y, K]
        }],
        stroke: [{
          stroke: ["none", ...H()]
        }],
        "forced-color-adjust": [{
          "forced-color-adjust": ["auto", "none"]
        }]
      },
      conflictingClassGroups: {
        "container-named": ["container-type"],
        overflow: ["overflow-x", "overflow-y"],
        overscroll: ["overscroll-x", "overscroll-y"],
        inset: ["inset-x", "inset-y", "inset-bs", "inset-be", "start", "end", "top", "right", "bottom", "left"],
        "inset-x": ["start", "end", "right", "left"],
        "inset-y": ["inset-bs", "inset-be", "top", "bottom"],
        flex: ["basis", "grow", "shrink"],
        gap: ["gap-x", "gap-y"],
        "place-content": ["align-content", "justify-content"],
        "place-items": ["align-items", "justify-items"],
        "place-self": ["align-self", "justify-self"],
        p: ["px", "py", "ps", "pe", "pbs", "pbe", "pt", "pr", "pb", "pl"],
        px: ["ps", "pe", "pr", "pl"],
        py: ["pbs", "pbe", "pt", "pb"],
        m: ["mx", "my", "ms", "me", "mbs", "mbe", "mt", "mr", "mb", "ml"],
        mx: ["ms", "me", "mr", "ml"],
        my: ["mbs", "mbe", "mt", "mb"],
        size: ["w", "h"],
        "font-size": ["leading"],
        "fvn-normal": ["fvn-ordinal", "fvn-slashed-zero", "fvn-figure", "fvn-spacing", "fvn-fraction"],
        "fvn-ordinal": ["fvn-normal"],
        "fvn-slashed-zero": ["fvn-normal"],
        "fvn-figure": ["fvn-normal"],
        "fvn-spacing": ["fvn-normal"],
        "fvn-fraction": ["fvn-normal"],
        "line-clamp": ["display", "overflow"],
        truncate: ["text-overflow", "overflow", "overflow-x", "overflow-y", "whitespace"],
        sr: ["not-sr", "position", "size", "w", "h", "p", "px", "py", "ps", "pe", "pbs", "pbe", "pt", "pr", "pb", "pl", "m", "mx", "my", "ms", "me", "mbs", "mbe", "mt", "mr", "mb", "ml", "overflow", "overflow-x", "overflow-y", "whitespace"],
        "not-sr": ["sr"],
        rounded: ["rounded-s", "rounded-e", "rounded-t", "rounded-r", "rounded-b", "rounded-l", "rounded-ss", "rounded-se", "rounded-ee", "rounded-es", "rounded-tl", "rounded-tr", "rounded-br", "rounded-bl"],
        "rounded-s": ["rounded-ss", "rounded-es"],
        "rounded-e": ["rounded-se", "rounded-ee"],
        "rounded-t": ["rounded-tl", "rounded-tr"],
        "rounded-r": ["rounded-tr", "rounded-br"],
        "rounded-b": ["rounded-br", "rounded-bl"],
        "rounded-l": ["rounded-tl", "rounded-bl"],
        "border-spacing": ["border-spacing-x", "border-spacing-y"],
        "border-w": ["border-w-x", "border-w-y", "border-w-s", "border-w-e", "border-w-bs", "border-w-be", "border-w-t", "border-w-r", "border-w-b", "border-w-l"],
        "border-w-x": ["border-w-s", "border-w-e", "border-w-r", "border-w-l"],
        "border-w-y": ["border-w-bs", "border-w-be", "border-w-t", "border-w-b"],
        "border-color": ["border-color-x", "border-color-y", "border-color-s", "border-color-e", "border-color-bs", "border-color-be", "border-color-t", "border-color-r", "border-color-b", "border-color-l"],
        "border-color-x": ["border-color-s", "border-color-e", "border-color-r", "border-color-l"],
        "border-color-y": ["border-color-bs", "border-color-be", "border-color-t", "border-color-b"],
        "mask-image-x-from-pos": ["mask-image-r-from-pos", "mask-image-l-from-pos"],
        "mask-image-x-to-pos": ["mask-image-r-to-pos", "mask-image-l-to-pos"],
        "mask-image-x-from-color": ["mask-image-r-from-color", "mask-image-l-from-color"],
        "mask-image-x-to-color": ["mask-image-r-to-color", "mask-image-l-to-color"],
        "mask-image-y-from-pos": ["mask-image-t-from-pos", "mask-image-b-from-pos"],
        "mask-image-y-to-pos": ["mask-image-t-to-pos", "mask-image-b-to-pos"],
        "mask-image-y-from-color": ["mask-image-t-from-color", "mask-image-b-from-color"],
        "mask-image-y-to-color": ["mask-image-t-to-color", "mask-image-b-to-color"],
        translate: ["translate-x", "translate-y", "translate-none"],
        "translate-none": ["translate", "translate-x", "translate-y", "translate-z", "translate-3d"],
        "translate-x": ["translate-none"],
        "translate-y": ["translate-none"],
        "translate-z": ["translate-none"],
        "translate-3d": ["translate-none"],
        "scroll-m": ["scroll-mx", "scroll-my", "scroll-ms", "scroll-me", "scroll-mbs", "scroll-mbe", "scroll-mt", "scroll-mr", "scroll-mb", "scroll-ml"],
        "scroll-mx": ["scroll-ms", "scroll-me", "scroll-mr", "scroll-ml"],
        "scroll-my": ["scroll-mbs", "scroll-mbe", "scroll-mt", "scroll-mb"],
        "scroll-p": ["scroll-px", "scroll-py", "scroll-ps", "scroll-pe", "scroll-pbs", "scroll-pbe", "scroll-pt", "scroll-pr", "scroll-pb", "scroll-pl"],
        "scroll-px": ["scroll-ps", "scroll-pe", "scroll-pr", "scroll-pl"],
        "scroll-py": ["scroll-pbs", "scroll-pbe", "scroll-pt", "scroll-pb"],
        contain: ["contain-size", "contain-layout", "contain-paint", "contain-style"],
        "contain-size": ["contain"],
        "contain-layout": ["contain"],
        "contain-paint": ["contain"],
        "contain-style": ["contain"],
        touch: ["touch-x", "touch-y", "touch-pz"],
        "touch-x": ["touch"],
        "touch-y": ["touch"],
        "touch-pz": ["touch"]
      },
      conflictingClassGroupModifiers: {
        "font-size": ["leading"]
      },
      postfixLookupClassGroups: ["container-type"],
      orderSensitiveModifiers: ["*", "**", "after", "backdrop", "before", "details-content", "file", "first-letter", "first-line", "marker", "placeholder", "selection"]
    };
  }, s = e => {
    let t = r(e);
    if (t) return t;
    let a = ((e, t) => {
      let {
          parseClassName: i,
          getClassGroupId: r,
          getConflictingClassGroupIds: n,
          sortModifiers: a,
          postfixLookupClassGroupIds: s
        } = t,
        o = [],
        l = e.trim().split(y),
        u = "";
      for (let e = l.length - 1; e >= 0; e -= 1) {
        let t,
          h = l[e],
          {
            isExternal: c,
            modifiers: d,
            hasImportantModifier: p,
            baseClassName: f,
            maybePostfixModifierPosition: m
          } = i(h);
        if (c) {
          u = h + (u.length > 0 ? " " + u : u);
          continue;
        }
        let g = !!m;
        if (g) {
          let e = (t = r(f.substring(0, m))) && s[t] ? r(f) : void 0;
          e && e !== t && (t = e, g = !1);
        } else t = r(f);
        if (!t) {
          if (!g || !(t = r(f))) {
            u = h + (u.length > 0 ? " " + u : u);
            continue;
          }
          g = !1;
        }
        let v = 0 === d.length ? "" : 1 === d.length ? d[0] : a(d).join(":"),
          x = p ? v + "!" : v,
          _ = x + t;
        if (o.indexOf(_) > -1) continue;
        o.push(_);
        let y = n(t, g);
        for (let e = 0; e < y.length; ++e) {
          let t = y[e];
          o.push(x + t);
        }
        u = h + (u.length > 0 ? " " + u : u);
      }
      return u;
    })(e, i);
    return n(e, a), a;
  }, a = e => {
    var o;
    let c;
    return r = (i = {
      cache: (e => {
        if (e < 1) return {
          get: () => void 0,
          set: () => {}
        };
        let t = 0,
          i = Object.create(null),
          r = Object.create(null),
          n = (n, a) => {
            i[n] = a, ++t > e && (t = 0, r = i, i = Object.create(null));
          };
        return {
          get(e) {
            let t = i[e];
            return void 0 !== t ? t : void 0 !== (t = r[e]) ? (n(e, t), t) : void 0;
          },
          set(e, t) {
            e in i ? i[e] = t : n(e, t);
          }
        };
      })((o = [].reduce((e, t) => t(e), t())).cacheSize),
      parseClassName: (e => {
        let {
            prefix: t,
            experimentalParseClassName: i
          } = e,
          r = e => {
            let t,
              i = [],
              r = 0,
              n = 0,
              a = 0,
              s = e.length;
            for (let o = 0; o < s; o++) {
              let l = e[o];
              if (0 === r && 0 === n) {
                if (":" === l) {
                  i.push(e.slice(a, o)), a = o + 1;
                  continue;
                }
                if ("/" === l) {
                  t = o;
                  continue;
                }
              }
              if ("[" === l) r++;else if ("]" === l) r--;else if ("(" === l) n++;else if (")" === l) n--;else if ("\\" === l) o++;else if ('"' === l || "'" === l) for (; ++o < s;) {
                let t = e[o];
                if ("\\" === t) o++;else if (t === l) break;
              }
            }
            let o = 0 === i.length ? e : e.slice(a),
              l = o,
              u = !1;
            o.endsWith("!") ? (l = o.slice(0, -1), u = !0) : o.startsWith("!") && (l = o.slice(1), u = !0);
            let h = u && o.startsWith("!") ? 1 : 0;
            return _(i, u, l, t && t > a ? t - a - h : void 0);
          };
        if (t) {
          let e = t + ":",
            i = r;
          r = t => t.startsWith(e) ? i(t.slice(e.length)) : _(x, !1, t, void 0, !0);
        }
        if (i) {
          let e = r;
          r = t => i({
            className: t,
            parseClassName: e
          });
        }
        return r;
      })(o),
      sortModifiers: (c = new Map(), o.orderSensitiveModifiers.forEach((e, t) => {
        c.set(e, 1e6 + t);
      }), e => {
        let t = [],
          i = [];
        for (let r = 0; r < e.length; r++) {
          let n = e[r],
            a = "[" === n[0],
            s = c.has(n);
          a || s ? (i.length > 0 && (i.sort(), t.push(...i), i = []), t.push(n)) : i.push(n);
        }
        return i.length > 0 && (i.sort(), t.push(...i)), t;
      }),
      postfixLookupClassGroupIds: (e => {
        let t = Object.create(null),
          i = e.postfixLookupClassGroups;
        if (i) for (let e = 0; e < i.length; e++) t[i[e]] = !0;
        return t;
      })(o),
      ...(e => {
        let t = (e => {
            let {
              theme: t,
              classGroups: i
            } = e;
            return h(i, t);
          })(e),
          {
            conflictingClassGroups: i,
            conflictingClassGroupModifiers: r
          } = e;
        return {
          getClassGroupId: e => {
            if (e.startsWith("[") && e.endsWith("]")) {
              var i;
              let t, r, n;
              return -1 === (i = e).slice(1, -1).indexOf(":") ? void 0 : (r = (t = i.slice(1, -1)).indexOf(":"), (n = t.slice(0, r)) ? "arbitrary.." + n : void 0);
            }
            let r = e.split("-"),
              n = +("" === r[0] && r.length > 1);
            return u(r, n, t);
          },
          getConflictingClassGroupIds: (e, t) => {
            if (t) {
              let t = r[e],
                n = i[e];
              if (t) {
                if (n) {
                  let e = Array(n.length + t.length);
                  for (let t = 0; t < n.length; t++) e[t] = n[t];
                  for (let i = 0; i < t.length; i++) e[n.length + i] = t[i];
                  return e;
                }
                return t;
              }
              return n || l;
            }
            return i[e] || l;
          }
        };
      })(o)
    }).cache.get, n = i.cache.set, a = s, s(e);
  }, (...e) => a(((...e) => {
    let t,
      i,
      r = 0,
      n = "";
    for (; r < e.length;) (t = e[r++]) && (i = b(t)) && (n && (n += " "), n += i);
    return n;
  })(...e)));
ClassesUI = {
  "f": function (...e) {
    return ew(function () {
      for (var e, t, i = 0, r = "", n = arguments.length; i < n; i++) (e = arguments[i]) && (t = function e(t) {
        var i,
          r,
          n = "";
        if ("string" == typeof t || "number" == typeof t) n += t;else if ("object" == typeof t) if (Array.isArray(t)) {
          var a = t.length;
          for (i = 0; i < a; i++) t[i] && (r = e(t[i])) && (n && (n += " "), n += r);
        } else for (r in t) t[r] && (n && (n += " "), n += r);
        return n;
      }(e)) && (r && (r += " "), r += t);
      return r;
    }(e));
  }
};
