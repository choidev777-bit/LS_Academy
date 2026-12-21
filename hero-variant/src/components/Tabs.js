// UI component adapted from the public Swarm AI demo.
import * as React from "react";
import * as JSX from "react/jsx-runtime";
import * as ReactDOM from "react-dom";
export let TabStateUI, TabRefsUI, TabPropsUI, SlotUI, PortalUI, FocusUI, DirectionUI, TabGroupUI;
var t = !!window.document && !!window.document.createElement,
  i = Object.defineProperty,
  r = (e, t) => i(e, "name", {
    value: t,
    configurable: !0
  });
function n(e, t, {
  checkForDefaultPrevented: i = !0
} = {}) {
  return r(function (r) {
    if (e?.(r), !1 === i || !r || !r.defaultPrevented) return t?.(r);
  }, "handleEvent");
}
function a(e) {
  if (!t) throw Error("Cannot access document outside of the DOM");
  return e?.ownerDocument ?? document;
}
function s(e) {
  return "IFRAME" === e.tagName;
}
r(n, "composeEventHandlers"), r(function (e) {
  if (!t) throw Error("Cannot access window outside of the DOM");
  return e?.ownerDocument?.defaultView ?? window;
}, "getOwnerWindow"), r(a, "getOwnerDocument"), r(function e(t, i = !1) {
  let {
    activeElement: r
  } = a(t);
  if (!r?.nodeName) return null;
  if (s(r) && r.contentDocument) return e(r.contentDocument.body, i);
  if (i) {
    let e = r.getAttribute("aria-activedescendant");
    if (e) {
      let t = a(r).getElementById(e);
      if (t) return t;
    }
  }
  return r;
}, "getActiveElement"), r(s, "isFrame"), TabStateUI = {
  "f": n
};
var o = React,
  l = JSX,
  u = Object.defineProperty,
  h = (e, t) => u(e, "name", {
    value: t,
    configurable: !0
  });
function c(e, t = []) {
  let i = [];
  function r(t, r) {
    let n = o.createContext(r);
    n.displayName = t + "Context";
    let a = i.length;
    i = [...i, r];
    let s = h(t => {
      let {
          scope: i,
          children: r,
          ...s
        } = t,
        u = i?.[e]?.[a] || n,
        h = o.useMemo(() => s, Object.values(s));
      return (0, l.jsx)(u.Provider, {
        value: h,
        children: r
      });
    }, "Provider");
    function u(i, s, l = {}) {
      let {
          optional: h = !1
        } = l,
        c = s?.[e]?.[a] || n,
        d = o.useContext(c);
      if (d) return d;
      if (void 0 !== r) return r;
      if (!h) throw Error(`\`${i}\` must be used within \`${t}\``);
    }
    return s.displayName = t + "Provider", h(u, "useContext"), [s, u];
  }
  h(r, "createContext");
  let n = h(() => {
    let t = i.map(e => o.createContext(e));
    return h(function (i) {
      let r = i?.[e] || t;
      return o.useMemo(() => ({
        [`__scope${e}`]: {
          ...i,
          [e]: r
        }
      }), [i, r]);
    }, "useScope");
  }, "createScope");
  return n.scopeName = e, [r, d(n, ...t)];
}
function d(...e) {
  let t = e[0];
  if (1 === e.length) return t;
  let i = h(() => {
    let i = e.map(e => ({
      useScope: e(),
      scopeName: e.scopeName
    }));
    return h(function (e) {
      let r = i.reduce((t, {
        useScope: i,
        scopeName: r
      }) => {
        let n = i(e)[`__scope${r}`];
        return {
          ...t,
          ...n
        };
      }, {});
      return o.useMemo(() => ({
        [`__scope${t.scopeName}`]: r
      }), [r]);
    }, "useComposedScopes");
  }, "createScope");
  return i.scopeName = t.scopeName, i;
}
h(function (e, t) {
  let i = o.createContext(t);
  i.displayName = e + "Context";
  let r = h(e => {
    let {
        children: t,
        ...r
      } = e,
      n = o.useMemo(() => r, Object.values(r));
    return (0, l.jsx)(i.Provider, {
      value: n,
      children: t
    });
  }, "Provider");
  function n(r, a = {}) {
    let {
        optional: s = !1
      } = a,
      l = o.useContext(i);
    if (l) return l;
    if (void 0 !== t) return t;
    if (!s) throw Error(`\`${r}\` must be used within \`${e}\``);
  }
  return r.displayName = e + "Provider", h(n, "useContext"), [r, n];
}, "createContext"), h(c, "createContextScope"), h(d, "composeContextScopes"), TabRefsUI = {
  "f": c
};
var p = Object.defineProperty,
  f = (e, t) => p(e, "name", {
    value: t,
    configurable: !0
  });
function m(e, t) {
  if ("function" == typeof e) return e(t);
  null != e && (e.current = t);
}
function g(...e) {
  return t => {
    let i = !1,
      r = e.map(e => {
        let r = m(e, t);
        return i || "function" != typeof r || (i = !0), r;
      });
    if (i) return () => {
      for (let t = 0; t < r.length; t++) {
        let i = r[t];
        "function" == typeof i ? i() : m(e[t], null);
      }
    };
  };
}
function v(...e) {
  return o.useCallback(g(...e), e);
}
f(m, "setRef"), f(g, "composeRefs"), f(v, "useComposedRefs");
var x = Object.defineProperty,
  _ = (e, t) => x(e, "name", {
    value: t,
    configurable: !0
  });
function y(e) {
  return "object" == typeof e && null !== e && "then" in e;
}
_(function (e) {
  return !(!e || "[object Function]" !== {}.toString.call(e));
}, "isFunction"), _(y, "isPromiseLike");
var b = Object.defineProperty,
  M = (e, t) => b(e, "name", {
    value: t,
    configurable: !0
  }),
  w = o[" use ".trim().toString()],
  S = Symbol.for("react.lazy");
function E(e) {
  return null != e && "object" == typeof e && "$$typeof" in e && e.$$typeof === S && "_payload" in e && y(e._payload);
}
function T(e) {
  let t = e;
  for (; E(t) && "function" == typeof w;) t = w(t._payload);
  return t;
}
M(E, "isLazyComponent"), M(T, "useUnwrappedLazy");
var A = Object.defineProperty,
  C = (e, t) => A(e, "name", {
    value: t,
    configurable: !0
  }),
  R = o[" use ".trim().toString()];
function N(e) {
  let t = o.forwardRef((t, i) => {
    let {
        children: r,
        ...n
      } = t,
      a = null,
      s = !1,
      l = [];
    r = T(r), o.Children.forEach(r, e => {
      if (U(e)) {
        s = !0;
        let t = "child" in e.props ? e.props.child : e.props.children;
        for (; E(t) && "function" == typeof R;) t = R(t._payload);
        a = L(e, t), l.push(a?.props?.children);
      } else l.push(e);
    }), a ? a = o.cloneElement(a, void 0, l) : !s && 1 === o.Children.count(r) && o.isValidElement(r) && (a = r);
    let u = a ? I(a) : void 0,
      h = v(i, u);
    if (!a) {
      if (r || 0 === r) throw Error(s ? O(e) : F(e));
      return r;
    }
    let c = D(n, a.props ?? {});
    return a.type !== o.Fragment && (c.ref = i ? h : u), o.cloneElement(a, c);
  });
  return t.displayName = `${e}.Slot`, t;
}
C(N, "createSlot");
var P = Symbol.for("radix.slottable");
C(function (e) {
  let t = C(e => "child" in e ? e.children(e.child) : e.children, "Slottable");
  return t.displayName = `${e}.Slottable`, t.__radixId = P, t;
}, "createSlottable");
var L = C((e, t) => "child" in e.props ? o.isValidElement(t) ? o.cloneElement(t, void 0, e.props.children(t.props.children)) : null : o.isValidElement(t) ? t : null, "getSlottableElementFromSlottable");
function D(e, t) {
  let i = {
    ...t
  };
  for (let r in t) {
    let n = e[r],
      a = t[r];
    /^on[A-Z]/.test(r) ? n && a ? i[r] = (...e) => {
      let t = a(...e);
      return n(...e), t;
    } : n && (i[r] = n) : "style" === r ? i[r] = {
      ...n,
      ...a
    } : "className" === r ? i[r] = [n, a].filter(Boolean).join(" ") : "aria-describedby" === r && (i[r] = k(a, n));
  }
  return {
    ...e,
    ...i
  };
}
function I(e) {
  let t = Object.getOwnPropertyDescriptor(e.props, "ref")?.get,
    i = t && "isReactWarning" in t && t.isReactWarning;
  return i ? e.ref : (i = (t = Object.getOwnPropertyDescriptor(e, "ref")?.get) && "isReactWarning" in t && t.isReactWarning) ? e.props.ref : e.props.ref || e.ref;
}
function U(e) {
  return o.isValidElement(e) && "function" == typeof e.type && "__radixId" in e.type && e.type.__radixId === P;
}
function k(...e) {
  let t = new Set();
  for (let i of e) if ("string" == typeof i) for (let e of String(i).trim().split(/\s+/)) e && t.add(e);
  return t.size > 0 ? Array.from(t).join(" ") : void 0;
}
C(D, "mergeProps"), C(I, "getElementRef"), C(U, "isSlottable"), C(k, "concatAriaDescribedby");
var F = C(e => `${e} failed to slot onto its children. Expected a single React element child or \`Slottable\`.`, "createSlotError"),
  O = C(e => `${e} failed to slot onto its \`Slottable\`. Expected \`Slottable\` to receive a single React element child.`, "createSlottableError"),
  B = globalThis?.document ? o.useLayoutEffect : () => {};
TabPropsUI = {
  "f": B
};
var z = Object.defineProperty,
  j = (e, t) => z(e, "name", {
    value: t,
    configurable: !0
  });
function G(e) {
  let t = e + "CollectionProvider",
    [i, r] = c(t),
    [n, a] = i(t, {
      collectionRef: {
        current: null
      },
      itemMap: new Map()
    }),
    s = j(e => {
      let {
          scope: t,
          children: i
        } = e,
        r = o.useRef(null),
        a = o.useRef(new Map()).current;
      return (0, l.jsx)(n, {
        scope: t,
        itemMap: a,
        collectionRef: r,
        children: i
      });
    }, "CollectionProvider");
  s.displayName = t;
  let u = e + "CollectionSlot",
    h = N(u),
    d = o.forwardRef((e, t) => {
      let {
          scope: i,
          children: r
        } = e,
        n = v(t, a(u, i).collectionRef);
      return (0, l.jsx)(h, {
        ref: n,
        children: r
      });
    });
  d.displayName = u;
  let p = e + "CollectionItemSlot",
    f = "data-radix-collection-item",
    m = N(p),
    g = o.forwardRef((e, t) => {
      let {
          scope: i,
          children: r,
          ...n
        } = e,
        s = o.useRef(null),
        u = v(t, s),
        h = a(p, i);
      return o.useEffect(() => (h.itemMap.set(s, {
        ref: s,
        ...n
      }), () => void h.itemMap.delete(s))), (0, l.jsx)(m, {
        ...{
          [f]: ""
        },
        ref: u,
        children: r
      });
    });
  function x(t) {
    let i = a(e + "CollectionConsumer", t);
    return o.useCallback(() => {
      let e = i.collectionRef.current;
      if (!e) return [];
      let t = Array.from(e.querySelectorAll(`[${f}]`));
      return Array.from(i.itemMap.values()).sort((e, i) => t.indexOf(e.ref.current) - t.indexOf(i.ref.current));
    }, [i.collectionRef, i.itemMap]);
  }
  return g.displayName = p, j(x, "useCollection"), [{
    Provider: s,
    Slot: d,
    ItemSlot: g
  }, x, r];
}
j(G, "createCollection");
var H = new WeakMap(),
  V = class e extends Map {
    static {
      j(this, "OrderedDict");
    }
    #e;
    constructor(e) {
      super(e), this.#e = [...super.keys()], H.set(this, !0);
    }
    set(e, t) {
      return H.get(this) && !this.has(e) && this.#e.push(e), super.set(e, t), this;
    }
    insert(e, t, i) {
      let r = this.has(t),
        n = r ? this.size : this.size + 1,
        a = $(e),
        s = a >= 0 ? Math.min(a, n - 1) : Math.max(n + a, 0);
      if (r ? this.#e.indexOf(t) === s : s === this.size) return this.set(t, i), this;
      let o = this.#e.filter(e => e !== t);
      o.splice(s, 0, t);
      let l = o.map(e => [e, e === t ? i : this.get(e)]);
      for (let [e, t] of (this.clear(), l)) this.set(e, t);
      return this;
    }
    with(t, i, r) {
      let n = new e(this);
      return n.insert(t, i, r), n;
    }
    before(e) {
      let t = this.#e.indexOf(e) - 1;
      if (!(t < 0)) return this.entryAt(t);
    }
    setBefore(e, t, i) {
      let r = this.#e.indexOf(e);
      if (-1 === r) return this;
      let n = this.#e.indexOf(t);
      return this.insert(-1 !== n && n < r ? r - 1 : r, t, i);
    }
    after(e) {
      let t = this.#e.indexOf(e);
      if (-1 !== (t = -1 === t || t === this.size - 1 ? -1 : t + 1)) return this.entryAt(t);
    }
    setAfter(e, t, i) {
      let r = this.#e.indexOf(e);
      if (-1 === r) return this;
      let n = this.#e.indexOf(t);
      return this.insert(-1 !== n && n <= r ? r : r + 1, t, i);
    }
    first() {
      return this.entryAt(0);
    }
    last() {
      return this.entryAt(-1);
    }
    clear() {
      return this.#e = [], super.clear();
    }
    delete(e) {
      let t = super.delete(e);
      return t && this.#e.splice(this.#e.indexOf(e), 1), t;
    }
    deleteAt(e) {
      let t = this.keyAt(e);
      return void 0 !== t && this.delete(t);
    }
    at(e) {
      let t = W(this.#e, e);
      if (void 0 !== t) return this.get(t);
    }
    entryAt(e) {
      let t = W(this.#e, e);
      if (void 0 !== t) return [t, this.get(t)];
    }
    indexOf(e) {
      return this.#e.indexOf(e);
    }
    keyAt(e) {
      return W(this.#e, e);
    }
    from(e, t) {
      let i = this.indexOf(e);
      if (-1 === i) return;
      let r = i + t;
      return r < 0 && (r = 0), r >= this.size && (r = this.size - 1), this.at(r);
    }
    keyFrom(e, t) {
      let i = this.indexOf(e);
      if (-1 === i) return;
      let r = i + t;
      return r < 0 && (r = 0), r >= this.size && (r = this.size - 1), this.keyAt(r);
    }
    find(e, t) {
      let i = 0;
      for (let r of this) {
        if (Reflect.apply(e, t, [r, i, this])) return r;
        i++;
      }
    }
    findIndex(e, t) {
      let i = 0;
      for (let r of this) {
        if (Reflect.apply(e, t, [r, i, this])) return i;
        i++;
      }
      return -1;
    }
    filter(t, i) {
      let r = [],
        n = 0;
      for (let e of this) Reflect.apply(t, i, [e, n, this]) && r.push(e), n++;
      return new e(r);
    }
    map(t, i) {
      let r = [],
        n = 0;
      for (let e of this) r.push([e[0], Reflect.apply(t, i, [e, n, this])]), n++;
      return new e(r);
    }
    reduce(...e) {
      let [t, i] = e,
        r = e.length > 1;
      if (!r && 0 === this.size) throw TypeError("Reduce of empty OrderedDict with no initial value");
      let n = 0,
        a = i;
      for (let e of this) a = 0 !== n || r ? Reflect.apply(t, this, [a, e, n, this]) : e, n++;
      return a;
    }
    reduceRight(...e) {
      let [t, i] = e,
        r = e.length > 1;
      if (!r && 0 === this.size) throw TypeError("Reduce of empty OrderedDict with no initial value");
      let n = i;
      for (let e = this.size - 1; e >= 0; e--) {
        let i = this.entryAt(e);
        n = e !== this.size - 1 || r ? Reflect.apply(t, this, [n, i, e, this]) : i;
      }
      return n;
    }
    sort(e) {
      if ("function" != typeof e) throw TypeError("OrderedDict.sort requires a compare function");
      let t = [...this.entries()].sort(e);
      for (let [e, i] of (this.clear(), t)) this.set(e, i);
      return this;
    }
    toSorted(t) {
      if ("function" != typeof t) throw TypeError("OrderedDict.toSorted requires a compare function");
      return new e([...this.entries()].sort(t));
    }
    toReversed() {
      let t = new e();
      for (let e = this.size - 1; e >= 0; e--) {
        let i = this.keyAt(e),
          r = this.get(i);
        t.set(i, r);
      }
      return t;
    }
    toSpliced(...t) {
      let i = [...this.entries()];
      return i.splice(...t), new e(i);
    }
    slice(t, i) {
      let r = new e();
      for (let e of this.#e.slice(t, i)) r.set(e, this.get(e));
      return r;
    }
    every(e, t) {
      let i = 0;
      for (let r of this) {
        if (!Reflect.apply(e, t, [r, i, this])) return !1;
        i++;
      }
      return !0;
    }
    some(e, t) {
      let i = 0;
      for (let r of this) {
        if (Reflect.apply(e, t, [r, i, this])) return !0;
        i++;
      }
      return !1;
    }
  };
function W(e, t) {
  if ("at" in Array.prototype) return Array.prototype.at.call(e, t);
  let i = X(e, t);
  return -1 === i ? void 0 : e[i];
}
function X(e, t) {
  let i = e.length,
    r = $(t),
    n = r >= 0 ? r : i + r;
  return n < 0 || n >= i ? -1 : n;
}
function $(e) {
  return e != e || 0 === e ? 0 : Math.trunc(e);
}
function q(e, t) {
  if (e === t) return !0;
  if ("object" != typeof e || "object" != typeof t || null == e || null == t) return !1;
  let i = Object.keys(e),
    r = Object.keys(t);
  if (i.length !== r.length) return !1;
  for (let r of i) if (!Object.prototype.hasOwnProperty.call(t, r) || e[r] !== t[r]) return !1;
  return !0;
}
function Y(e, t) {
  return !!(t.compareDocumentPosition(e) & Node.DOCUMENT_POSITION_PRECEDING);
}
function Z(e) {
  let t;
  for (let i of e.keys()) {
    if (t) {
      let e = t.compareDocumentPosition(i);
      if (!(e & Node.DOCUMENT_POSITION_DISCONNECTED) && e & Node.DOCUMENT_POSITION_PRECEDING) return !1;
    }
    t = i;
  }
  return !0;
}
function K(e, t) {
  return e[1].element && t[1].element ? Y(e[1].element, t[1].element) ? -1 : 1 : 0;
}
function J(e) {
  return new MutationObserver(t => {
    for (let i of t) if ("childList" === i.type) return void e();
  });
}
j(W, "at"), j(X, "toSafeIndex"), j($, "toSafeInteger"), j(function (e) {
  let t = e + "CollectionProvider",
    [i, r] = c(t),
    [n, a] = i(t);
  n.displayName = e + "CollectionStableContextProvider";
  let [s, u] = i(t);
  s.displayName = e + "CollectionStatefulContextProvider";
  let h = j(({
    state: e,
    ...t
  }) => e ? (0, l.jsx)(p, {
    ...t,
    state: e
  }) : (0, l.jsx)(d, {
    ...t
  }), "CollectionProvider");
  h.displayName = t;
  let d = j(e => {
    let t = b();
    return (0, l.jsx)(p, {
      ...e,
      state: t
    });
  }, "CollectionInit");
  d.displayName = e + "CollectionInit";
  let p = j(e => {
    let {
        scope: t,
        children: i,
        state: r
      } = e,
      a = o.useRef(null),
      [u, h] = o.useState(null),
      c = v(a, h),
      [d, p] = r,
      f = o.useRef(new V()),
      m = o.useCallback(() => {
        let e = f.current;
        return Z(e) || e.sort(K), e;
      }, []);
    return o.useEffect(() => {
      if (!u) return;
      let e = J(() => {
        p(e => {
          let t = e.toSorted(K);
          return t.some(([t], i) => e.keyAt(i) !== t) ? t : e;
        });
      });
      return e.observe(u, {
        childList: !0,
        subtree: !0
      }), () => {
        e.disconnect();
      };
    }, [u, p]), (0, l.jsx)(n, {
      scope: t,
      collectionElementRef: c,
      collectionElementRefObject: a,
      getCollection: m,
      setCollection: p,
      registryRef: f,
      children: (0, l.jsx)(s, {
        scope: t,
        collectionElement: u,
        collection: d,
        children: i
      })
    });
  }, "CollectionProviderImpl");
  p.displayName = e + "CollectionProviderImpl";
  let f = e + "CollectionSlot",
    m = N(f),
    g = o.forwardRef((e, t) => {
      let {
          scope: i,
          children: r
        } = e,
        n = v(t, a(f, i).collectionElementRef);
      return (0, l.jsx)(m, {
        ref: n,
        children: r
      });
    });
  g.displayName = f;
  let x = e + "CollectionItemSlot",
    _ = N(x),
    y = o.forwardRef((e, t) => {
      let {
          scope: i,
          children: r,
          ...n
        } = e,
        s = o.useRef(null),
        {
          setCollection: u,
          registryRef: h
        } = a(x, i),
        c = o.useRef(n);
      q(c.current, n) || (c.current = n);
      let d = c.current,
        p = v(t, o.useCallback(e => {
          let t = h.current;
          e ? t.set(e, {
            ...c.current,
            element: e
          }) : s.current && t.delete(s.current);
        }, [h]), s);
      B(() => {
        let e = s.current,
          t = h.current;
        e && t.has(e) && t.set(e, {
          ...d,
          element: e
        });
      }, [d, h]);
      let f = o.useRef(null);
      return o.useEffect(() => {
        let e = s.current,
          t = f.current;
        ((t?.element ?? null) !== e || e && t?.itemData !== d) && (f.current = e ? {
          element: e,
          itemData: d
        } : null, u(i => {
          let r = new V(i);
          return t && t.element !== e && r.delete(t.element), e && r.set(e, {
            ...d,
            element: e
          }), r.sort(K);
        }));
      }), o.useEffect(() => () => {
        let e = f.current;
        f.current = null, e && u(t => {
          if (!t.has(e.element)) return t;
          let i = new V(t);
          return i.delete(e.element), i;
        });
      }, [u]), (0, l.jsx)(_, {
        "data-radix-collection-item": "",
        ref: p,
        children: r
      });
    });
  function b() {
    return o.useState(new V());
  }
  function M(t) {
    let {
      collection: i
    } = u(e + "CollectionConsumer", t);
    return i;
  }
  function w(t) {
    let {
      getCollection: i
    } = a(e + "CollectionConsumer", t);
    return i;
  }
  return y.displayName = x, j(b, "useInitCollection"), j(M, "useCollection"), j(w, "useGetCollection"), [{
    Provider: h,
    Slot: g,
    ItemSlot: y
  }, {
    createCollectionScope: r,
    useCollection: M,
    useGetCollection: w,
    useInitCollection: b
  }];
}, "createCollection"), j(q, "shallowEqual"), j(Y, "isElementPreceding"), j(Z, "isInDocumentOrder"), j(K, "sortByDocumentPosition"), j(J, "getChildListObserver");
var Q = Object.defineProperty,
  ee = o[" useId ".trim().toString()] || (() => void 0),
  et = 0;
function ei(e) {
  let [t, i] = o.useState(ee());
  return B(() => {
    e || i(e => e ?? String(et++));
  }, [e]), e || (t ? `radix-${t}` : "");
}
Q(ei, "name", {
  value: "useId",
  configurable: !0
}), SlotUI = {
  "f": ei
};
var er = ReactDOM,
  en = Object.defineProperty,
  ea = ["a", "button", "div", "form", "h2", "h3", "img", "input", "label", "li", "nav", "ol", "p", "select", "span", "svg", "ul"].reduce((e, t) => {
    let i = N(`Primitive.${t}`),
      r = o.forwardRef((e, r) => {
        let {
          asChild: n,
          ...a
        } = e;
        return window[Symbol.for("radix-ui")] = !0, (0, l.jsx)(n ? i : t, {
          ...a,
          ref: r
        });
      });
    return r.displayName = `Primitive.${t}`, {
      ...e,
      [t]: r
    };
  }, {});
en(function (e, t) {
  e && er.flushSync(() => e.dispatchEvent(t));
}, "name", {
  value: "dispatchDiscreteCustomEvent",
  configurable: !0
}), PortalUI = {
  "f": ea
};
var es = Object.defineProperty,
  eo = o[" useInsertionEffect ".trim().toString()];
function el(e) {
  let t = o.useRef(e);
  return "function" == typeof eo ? eo(() => {
    t.current = e;
  }) : B(() => {
    t.current = e;
  }), o.useMemo(() => (...e) => t.current?.(...e), []);
}
es(el, "name", {
  value: "useCallbackRef",
  configurable: !0
});
var eu = Object.defineProperty;
eu(function (e, t) {}, "name", {
  value: "warning",
  configurable: !0
});
var eh = Object.defineProperty,
  ec = o[" useEffectEvent ".trim().toString()],
  ed = o[" useInsertionEffect ".trim().toString()];
function ep(e) {
  if ("function" == typeof ec) return ec(e);
  let t = o.useRef(() => {
    throw Error("Cannot call an event handler while rendering.");
  });
  return "function" == typeof ed ? ed(() => {
    t.current = e;
  }) : B(() => {
    t.current = e;
  }), o.useMemo(() => (...e) => t.current?.(...e), []);
}
eh(ep, "name", {
  value: "useEffectEvent",
  configurable: !0
});
var ef = Object.defineProperty,
  em = (e, t) => ef(e, "name", {
    value: t,
    configurable: !0
  }),
  eg = o[" useInsertionEffect ".trim().toString()] || B;
function ev({
  prop: e,
  defaultProp: t,
  onChange: i = em(() => {}, "onChange"),
  caller: r
}) {
  let [n, a, s] = ex({
      defaultProp: t,
      onChange: i
    }),
    l = void 0 !== e,
    u = l ? e : n;
  return [u, o.useCallback(t => {
    if (l) {
      let i = e_(t) ? t(e) : t;
      i !== e && s.current?.(i);
    } else a(t);
  }, [l, e, a, s])];
}
function ex({
  defaultProp: e,
  onChange: t
}) {
  let [i, r] = o.useState(e),
    n = o.useRef(i),
    a = o.useRef(t);
  return eg(() => {
    a.current = t;
  }, [t]), o.useEffect(() => {
    n.current !== i && (a.current?.(i), n.current = i);
  }, [i, n]), [i, r, a];
}
function e_(e) {
  return "function" == typeof e;
}
em(ev, "useControllableState"), em(ex, "useUncontrolledState"), em(e_, "isFunction");
var ey = Symbol("RADIX:SYNC_STATE");
em(function (e, t, i, r) {
  let {
      prop: n,
      defaultProp: a,
      onChange: s,
      caller: l
    } = t,
    u = void 0 !== n,
    h = ep(s),
    c = [{
      ...i,
      state: a
    }];
  r && c.push(r);
  let [d, p] = o.useReducer((t, i) => {
      if (i.type === ey) return {
        ...t,
        state: i.state
      };
      let r = e(t, i);
      return u && !Object.is(r.state, t.state) && h(r.state), r;
    }, ...c),
    f = d.state,
    m = o.useRef(f);
  o.useEffect(() => {
    m.current !== f && (m.current = f, u || h(f));
  }, [f, m, u]);
  let g = o.useMemo(() => void 0 !== n ? {
    ...d,
    state: n
  } : d, [d, n]);
  return o.useEffect(() => {
    u && !Object.is(n, d.state) && p({
      type: ey,
      state: n
    });
  }, [n, d.state, u]), [g, p];
}, "useControllableStateReducer"), FocusUI = {
  "f": ev
};
var eb = Object.defineProperty,
  eM = o.createContext(void 0);
function ew(e) {
  let t = o.useContext(eM);
  return e || t || "ltr";
}
eb(ew, "name", {
  value: "useDirection",
  configurable: !0
}), DirectionUI = {
  "f": ew
};
var eS = Object.defineProperty,
  eE = (e, t) => eS(e, "name", {
    value: t,
    configurable: !0
  }),
  eT = !1;
function eA() {
  let [e, t] = o.useState(eT);
  return o.useEffect(() => {
    eT || (eT = !0, t(!0));
  }, []), e;
}
eE(eA, "useIsHydrated");
var eC = o[" useSyncExternalStore ".trim().toString()];
function eR() {
  return () => {};
}
function eN() {
  return eC(eR, () => !0, () => !1);
}
eE(eR, "subscribe"), eE(eN, "useIsHydratedModern");
var eP = "function" == typeof eC ? eN : eA,
  eL = Object.defineProperty,
  eD = (e, t) => eL(e, "name", {
    value: t,
    configurable: !0
  }),
  eI = "rovingFocusGroup.onEntryFocus",
  eU = {
    bubbles: !1,
    cancelable: !0
  },
  ek = "RovingFocusGroup",
  [eF, eO, eB] = G(ek),
  [ez, ej] = c(ek, [eB]),
  [eG, eH] = ez(ek),
  eV = o.forwardRef(eD(function (e, t) {
    return (0, l.jsx)(eF.Provider, {
      scope: e.__scopeRovingFocusGroup,
      children: (0, l.jsx)(eF.Slot, {
        scope: e.__scopeRovingFocusGroup,
        children: (0, l.jsx)(eW, {
          ...e,
          ref: t
        })
      })
    });
  }, "RovingFocusGroup")),
  eW = o.forwardRef(eD(function (e, t) {
    let {
        __scopeRovingFocusGroup: i,
        orientation: r,
        loop: a = !1,
        dir: s,
        currentTabStopId: u,
        defaultCurrentTabStopId: h,
        onCurrentTabStopIdChange: c,
        onEntryFocus: d,
        preventScrollOnEntryFocus: p = !1,
        ...f
      } = e,
      m = o.useRef(null),
      g = v(t, m),
      x = ew(s),
      [_, y] = ev({
        prop: u,
        defaultProp: h ?? null,
        onChange: c,
        caller: ek
      }),
      [b, M] = o.useState(!1),
      w = el(d),
      S = eO(i),
      E = o.useRef(!1),
      [T, A] = o.useState(0);
    return o.useEffect(() => {
      let e = m.current;
      if (e) return e.addEventListener(eI, w), () => e.removeEventListener(eI, w);
    }, [w]), (0, l.jsx)(eG, {
      scope: i,
      orientation: r,
      dir: x,
      loop: a,
      currentTabStopId: _,
      onItemFocus: o.useCallback(e => y(e), [y]),
      onItemShiftTab: o.useCallback(() => M(!0), []),
      onFocusableItemAdd: o.useCallback(() => A(e => e + 1), []),
      onFocusableItemRemove: o.useCallback(() => A(e => e - 1), []),
      children: (0, l.jsx)(ea.div, {
        tabIndex: b || 0 === T ? -1 : 0,
        "data-orientation": r,
        ...f,
        ref: g,
        style: {
          outline: "none",
          ...e.style
        },
        onMouseDown: n(e.onMouseDown, () => {
          E.current = !0;
        }),
        onFocus: n(e.onFocus, e => {
          let t = !E.current;
          if (e.target === e.currentTarget && t && !b) {
            let t = new CustomEvent(eI, eU);
            if (e.currentTarget.dispatchEvent(t), !t.defaultPrevented) {
              let e = S().filter(e => e.focusable);
              eZ([e.find(e => e.active), e.find(e => e.id === _), ...e].filter(Boolean).map(e => e.ref.current), p);
            }
          }
          E.current = !1;
        }),
        onBlur: n(e.onBlur, () => M(!1))
      })
    });
  }, "RovingFocusGroupImpl")),
  eX = o.forwardRef(eD(function (e, t) {
    let {
        __scopeRovingFocusGroup: i,
        focusable: r = !0,
        active: a = !1,
        tabStopId: s,
        children: u,
        ...h
      } = e,
      c = ei(),
      d = s || c,
      p = eH("RovingFocusGroupItem", i),
      f = p.currentTabStopId === d,
      m = eO(i),
      {
        onFocusableItemAdd: g,
        onFocusableItemRemove: v,
        currentTabStopId: x
      } = p,
      _ = eP();
    return B(() => {
      if (_ && r) return g(), () => v();
    }, [_, r, g, v]), o.useEffect(() => {
      if (!_ && r) return g(), () => v();
    }, [_, r, g, v]), (0, l.jsx)(eF.ItemSlot, {
      scope: i,
      id: d,
      focusable: r,
      active: a,
      children: (0, l.jsx)(ea.span, {
        tabIndex: f ? 0 : -1,
        "data-orientation": p.orientation,
        ...h,
        ref: t,
        onMouseDown: n(e.onMouseDown, e => {
          r ? p.onItemFocus(d) : e.preventDefault();
        }),
        onFocus: n(e.onFocus, () => p.onItemFocus(d)),
        onKeyDown: n(e.onKeyDown, e => {
          if ("Tab" === e.key && e.shiftKey) return void p.onItemShiftTab();
          if (e.target !== e.currentTarget) return;
          let t = eY(e, p.orientation, p.dir);
          if (void 0 !== t) {
            if (e.metaKey || e.ctrlKey || e.altKey || e.shiftKey) return;
            e.preventDefault();
            let i = m().filter(e => e.focusable).map(e => e.ref.current);
            if ("last" === t) i.reverse();else if ("prev" === t || "next" === t) {
              "prev" === t && i.reverse();
              let r = i.indexOf(e.currentTarget);
              i = p.loop ? eK(i, r + 1) : i.slice(r + 1);
            }
            setTimeout(() => eZ(i));
          }
        }),
        children: "function" == typeof u ? u({
          isCurrentTabStop: f,
          hasTabStop: null != x
        }) : u
      })
    });
  }, "RovingFocusGroupItem")),
  e$ = {
    ArrowLeft: "prev",
    ArrowUp: "prev",
    ArrowRight: "next",
    ArrowDown: "next",
    PageUp: "first",
    Home: "first",
    PageDown: "last",
    End: "last"
  };
function eq(e, t) {
  return "rtl" !== t ? e : "ArrowLeft" === e ? "ArrowRight" : "ArrowRight" === e ? "ArrowLeft" : e;
}
function eY(e, t, i) {
  let r = eq(e.key, i);
  if (!("vertical" === t && ["ArrowLeft", "ArrowRight"].includes(r)) && !("horizontal" === t && ["ArrowUp", "ArrowDown"].includes(r))) return e$[r];
}
function eZ(e, t = !1) {
  let i = document.activeElement;
  for (let r of e) if (r === i || (r.focus({
    preventScroll: t
  }), document.activeElement !== i)) return;
}
function eK(e, t) {
  return e.map((i, r) => e[(t + r) % e.length]);
}
eD(eq, "getDirectionAwareKey"), eD(eY, "getFocusIntent"), eD(eZ, "focusFirst"), eD(eK, "wrapArray"), TabGroupUI = {
  "M": eX,
  "F": eV,
  "B": ej
};
