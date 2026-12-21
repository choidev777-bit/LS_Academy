// UI component adapted from the public Swarm AI demo.
export let NumbersUI;
let t = new Map();
function i(e, i) {
  let r = `${e}|${JSON.stringify(i)}`,
    n = t.get(r);
  return n || (n = new Intl.NumberFormat(e, i), t.set(r, n)), n;
}
let r = new Map();
NumbersUI = {
  "$": function (e, {
    locale: t = "en-US",
    currency: r = "USD",
    signDisplay: n = "auto",
    maximumFractionDigits: a = 1,
    minimumFractionDigits: s
  } = {}) {
    return i(t, {
      style: "currency",
      currency: r,
      notation: "compact",
      signDisplay: n,
      maximumFractionDigits: Math.max(a, s ?? 0),
      ...(void 0 !== s ? {
        minimumFractionDigits: s
      } : {})
    }).format(e);
  },
  "q": function (e, {
    locale: t = "en-US",
    currency: r = "USD",
    signDisplay: n = "auto",
    maximumFractionDigits: a,
    useGrouping: s
  } = {}) {
    return i(t, {
      style: "currency",
      currency: r,
      signDisplay: n,
      ...(void 0 !== a ? {
        maximumFractionDigits: a,
        minimumFractionDigits: Math.min(a, 2)
      } : {}),
      ...(!1 === s ? {
        useGrouping: !1
      } : {})
    }).format(e);
  },
  "d": function (e, {
    locale: t = "en-US",
    signDisplay: r = "auto",
    notation: n = "standard",
    maximumFractionDigits: a = +("compact" === n),
    minimumFractionDigits: s
  } = {}) {
    return i(t, {
      signDisplay: r,
      notation: n,
      maximumFractionDigits: Math.max(a, s ?? 0),
      ...(void 0 !== s ? {
        minimumFractionDigits: s
      } : {})
    }).format(e);
  },
  "Z": function (e, {
    locale: t = "en-US",
    signDisplay: r = "auto",
    maximumFractionDigits: n = 2,
    minimumFractionDigits: a
  } = {}) {
    return i(t, {
      style: "percent",
      signDisplay: r,
      maximumFractionDigits: Math.max(n, a ?? 0),
      ...(void 0 !== a ? {
        minimumFractionDigits: a
      } : {})
    }).format(e / 100);
  },
  "P": function (e, t, i = "en-US") {
    let n = `${i}|${JSON.stringify(t)}`,
      a = r.get(n);
    return a || (a = new Intl.DateTimeFormat(i, {
      ...t,
      timeZone: "UTC"
    }), r.set(n, a)), a.format(e);
  },
  "i": function (e) {
    let t = e.reduce((e, t) => e + t, 0);
    if (!(t > 0)) return e.map(() => 0);
    let i = e.map(e => e / t * 100),
      r = i.map(Math.floor),
      n = 100 - r.reduce((e, t) => e + t, 0);
    for (let {
      i: e
    } of i.map((e, t) => ({
      i: t,
      rest: e - r[t]
    })).sort((e, t) => t.rest - e.rest)) {
      if (n-- <= 0) break;
      r[e]++;
    }
    return r;
  }
};
