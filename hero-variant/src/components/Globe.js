// UI component adapted from the public Swarm AI demo.
import * as JSX from "react/jsx-runtime";
import * as React from "react";
export let GlobeUI;
let t, i, r, n, a;
var s = JSX,
  o = React;
let l = "srgb",
  u = "srgb-linear",
  h = "linear",
  c = "srgb",
  d = "300 es";
function p(e) {
  return document.createElementNS("http://www.w3.org/1999/xhtml", e);
}
Int8Array, Uint8Array, Uint8ClampedArray, Int16Array, Uint16Array, Int32Array, Uint32Array, Float32Array, Float64Array;
let f = {};
function m(...e) {
  console.log("THREE." + e.shift(), ...e);
}
function g(e) {
  let t = e[0];
  if ("string" == typeof t && t.startsWith("TSL:")) {
    let t = e[1];
    t && t.isStackTrace ? e[0] += " " + t.getLocation() : e[1] = 'Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.';
  }
  return e;
}
function v(...e) {
  let t = "THREE." + (e = g(e)).shift();
  {
    let i = e[0];
    i && i.isStackTrace ? console.warn(i.getError(t)) : console.warn(t, ...e);
  }
}
function x(...e) {
  let t = "THREE." + (e = g(e)).shift();
  {
    let i = e[0];
    i && i.isStackTrace ? console.error(i.getError(t)) : console.error(t, ...e);
  }
}
function _(...e) {
  let t = e.join(" ");
  t in f || (f[t] = !0, v(...e));
}
let y = {
  0: 0,
  2: 6,
  4: 4,
  3: 5,
  1: 1,
  6: 2,
  7: 7,
  5: 3
};
class b {
  addEventListener(e, t) {
    void 0 === this._listeners && (this._listeners = {});
    let i = this._listeners;
    void 0 === i[e] && (i[e] = []), -1 === i[e].indexOf(t) && i[e].push(t);
  }
  hasEventListener(e, t) {
    let i = this._listeners;
    return void 0 !== i && void 0 !== i[e] && -1 !== i[e].indexOf(t);
  }
  removeEventListener(e, t) {
    let i = this._listeners;
    if (void 0 === i) return;
    let r = i[e];
    if (void 0 !== r) {
      let e = r.indexOf(t);
      -1 !== e && r.splice(e, 1);
    }
  }
  dispatchEvent(e) {
    let t = this._listeners;
    if (void 0 === t) return;
    let i = t[e.type];
    if (void 0 !== i) {
      e.target = this;
      let t = i.slice(0);
      for (let i = 0, r = t.length; i < r; i++) t[i].call(this, e);
      e.target = null;
    }
  }
}
let M = ["00", "01", "02", "03", "04", "05", "06", "07", "08", "09", "0a", "0b", "0c", "0d", "0e", "0f", "10", "11", "12", "13", "14", "15", "16", "17", "18", "19", "1a", "1b", "1c", "1d", "1e", "1f", "20", "21", "22", "23", "24", "25", "26", "27", "28", "29", "2a", "2b", "2c", "2d", "2e", "2f", "30", "31", "32", "33", "34", "35", "36", "37", "38", "39", "3a", "3b", "3c", "3d", "3e", "3f", "40", "41", "42", "43", "44", "45", "46", "47", "48", "49", "4a", "4b", "4c", "4d", "4e", "4f", "50", "51", "52", "53", "54", "55", "56", "57", "58", "59", "5a", "5b", "5c", "5d", "5e", "5f", "60", "61", "62", "63", "64", "65", "66", "67", "68", "69", "6a", "6b", "6c", "6d", "6e", "6f", "70", "71", "72", "73", "74", "75", "76", "77", "78", "79", "7a", "7b", "7c", "7d", "7e", "7f", "80", "81", "82", "83", "84", "85", "86", "87", "88", "89", "8a", "8b", "8c", "8d", "8e", "8f", "90", "91", "92", "93", "94", "95", "96", "97", "98", "99", "9a", "9b", "9c", "9d", "9e", "9f", "a0", "a1", "a2", "a3", "a4", "a5", "a6", "a7", "a8", "a9", "aa", "ab", "ac", "ad", "ae", "af", "b0", "b1", "b2", "b3", "b4", "b5", "b6", "b7", "b8", "b9", "ba", "bb", "bc", "bd", "be", "bf", "c0", "c1", "c2", "c3", "c4", "c5", "c6", "c7", "c8", "c9", "ca", "cb", "cc", "cd", "ce", "cf", "d0", "d1", "d2", "d3", "d4", "d5", "d6", "d7", "d8", "d9", "da", "db", "dc", "dd", "de", "df", "e0", "e1", "e2", "e3", "e4", "e5", "e6", "e7", "e8", "e9", "ea", "eb", "ec", "ed", "ee", "ef", "f0", "f1", "f2", "f3", "f4", "f5", "f6", "f7", "f8", "f9", "fa", "fb", "fc", "fd", "fe", "ff"],
  w = Math.PI / 180,
  S = 180 / Math.PI;
function E() {
  let e = 0xffffffff * Math.random() | 0,
    t = 0xffffffff * Math.random() | 0,
    i = 0xffffffff * Math.random() | 0,
    r = 0xffffffff * Math.random() | 0;
  return (M[255 & e] + M[e >> 8 & 255] + M[e >> 16 & 255] + M[e >> 24 & 255] + "-" + M[255 & t] + M[t >> 8 & 255] + "-" + M[t >> 16 & 15 | 64] + M[t >> 24 & 255] + "-" + M[63 & i | 128] + M[i >> 8 & 255] + "-" + M[i >> 16 & 255] + M[i >> 24 & 255] + M[255 & r] + M[r >> 8 & 255] + M[r >> 16 & 255] + M[r >> 24 & 255]).toLowerCase();
}
function T(e, t, i) {
  return Math.max(t, Math.min(i, e));
}
function A(e) {
  switch (e.constructor) {
    case Uint32Array:
      return 0xffffffff;
    case Uint16Array:
      return 65535;
    case Uint8Array:
    case Uint8ClampedArray:
      return 255;
    case Int32Array:
      return 0x7fffffff;
    case Int16Array:
      return 32767;
    case Int8Array:
      return 127;
    default:
      return;
  }
}
class C {
  static {
    this.prototype.isVector2 = !0;
  }
  constructor(e = 0, t = 0) {
    this.x = e, this.y = t;
  }
  get width() {
    return this.x;
  }
  set width(e) {
    this.x = e;
  }
  get height() {
    return this.y;
  }
  set height(e) {
    this.y = e;
  }
  set(e, t) {
    return this.x = e, this.y = t, this;
  }
  setScalar(e) {
    return this.x = e, this.y = e, this;
  }
  setX(e) {
    return this.x = e, this;
  }
  setY(e) {
    return this.y = e, this;
  }
  setComponent(e, t) {
    switch (e) {
      case 0:
        this.x = t;
        break;
      case 1:
        this.y = t;
        break;
      default:
        throw Error("THREE.Vector2: index is out of range: " + e);
    }
    return this;
  }
  getComponent(e) {
    switch (e) {
      case 0:
        return this.x;
      case 1:
        return this.y;
      default:
        throw Error("THREE.Vector2: index is out of range: " + e);
    }
  }
  clone() {
    return new this.constructor(this.x, this.y);
  }
  copy(e) {
    return this.x = e.x, this.y = e.y, this;
  }
  add(e) {
    return this.x += e.x, this.y += e.y, this;
  }
  addScalar(e) {
    return this.x += e, this.y += e, this;
  }
  addVectors(e, t) {
    return this.x = e.x + t.x, this.y = e.y + t.y, this;
  }
  addScaledVector(e, t) {
    return this.x += e.x * t, this.y += e.y * t, this;
  }
  sub(e) {
    return this.x -= e.x, this.y -= e.y, this;
  }
  subScalar(e) {
    return this.x -= e, this.y -= e, this;
  }
  subVectors(e, t) {
    return this.x = e.x - t.x, this.y = e.y - t.y, this;
  }
  multiply(e) {
    return this.x *= e.x, this.y *= e.y, this;
  }
  multiplyScalar(e) {
    return this.x *= e, this.y *= e, this;
  }
  divide(e) {
    return this.x /= e.x, this.y /= e.y, this;
  }
  divideScalar(e) {
    return this.multiplyScalar(1 / e);
  }
  applyMatrix3(e) {
    let t = this.x,
      i = this.y,
      r = e.elements;
    return this.x = r[0] * t + r[3] * i + r[6], this.y = r[1] * t + r[4] * i + r[7], this;
  }
  min(e) {
    return this.x = Math.min(this.x, e.x), this.y = Math.min(this.y, e.y), this;
  }
  max(e) {
    return this.x = Math.max(this.x, e.x), this.y = Math.max(this.y, e.y), this;
  }
  clamp(e, t) {
    return this.x = T(this.x, e.x, t.x), this.y = T(this.y, e.y, t.y), this;
  }
  clampScalar(e, t) {
    return this.x = T(this.x, e, t), this.y = T(this.y, e, t), this;
  }
  clampLength(e, t) {
    let i = this.length();
    return this.divideScalar(i || 1).multiplyScalar(T(i, e, t));
  }
  floor() {
    return this.x = Math.floor(this.x), this.y = Math.floor(this.y), this;
  }
  ceil() {
    return this.x = Math.ceil(this.x), this.y = Math.ceil(this.y), this;
  }
  round() {
    return this.x = Math.round(this.x), this.y = Math.round(this.y), this;
  }
  roundToZero() {
    return this.x = Math.trunc(this.x), this.y = Math.trunc(this.y), this;
  }
  negate() {
    return this.x = -this.x, this.y = -this.y, this;
  }
  dot(e) {
    return this.x * e.x + this.y * e.y;
  }
  cross(e) {
    return this.x * e.y - this.y * e.x;
  }
  lengthSq() {
    return this.x * this.x + this.y * this.y;
  }
  length() {
    return Math.sqrt(this.x * this.x + this.y * this.y);
  }
  manhattanLength() {
    return Math.abs(this.x) + Math.abs(this.y);
  }
  normalize() {
    return this.divideScalar(this.length() || 1);
  }
  angle() {
    return Math.atan2(-this.y, -this.x) + Math.PI;
  }
  angleTo(e) {
    let t = Math.sqrt(this.lengthSq() * e.lengthSq());
    return 0 === t ? Math.PI / 2 : Math.acos(T(this.dot(e) / t, -1, 1));
  }
  distanceTo(e) {
    return Math.sqrt(this.distanceToSquared(e));
  }
  distanceToSquared(e) {
    let t = this.x - e.x,
      i = this.y - e.y;
    return t * t + i * i;
  }
  manhattanDistanceTo(e) {
    return Math.abs(this.x - e.x) + Math.abs(this.y - e.y);
  }
  setLength(e) {
    return this.normalize().multiplyScalar(e);
  }
  lerp(e, t) {
    return this.x += (e.x - this.x) * t, this.y += (e.y - this.y) * t, this;
  }
  lerpVectors(e, t, i) {
    return this.x = e.x + (t.x - e.x) * i, this.y = e.y + (t.y - e.y) * i, this;
  }
  equals(e) {
    return e.x === this.x && e.y === this.y;
  }
  fromArray(e, t = 0) {
    return this.x = e[t], this.y = e[t + 1], this;
  }
  toArray(e = [], t = 0) {
    return e[t] = this.x, e[t + 1] = this.y, e;
  }
  fromBufferAttribute(e, t) {
    return this.x = e.getX(t), this.y = e.getY(t), this;
  }
  rotateAround(e, t) {
    let i = Math.cos(t),
      r = Math.sin(t),
      n = this.x - e.x,
      a = this.y - e.y;
    return this.x = n * i - a * r + e.x, this.y = n * r + a * i + e.y, this;
  }
  random() {
    return this.x = Math.random(), this.y = Math.random(), this;
  }
  *[Symbol.iterator]() {
    yield this.x, yield this.y;
  }
}
class R {
  constructor(e = 0, t = 0, i = 0, r = 1) {
    this.isQuaternion = !0, this._x = e, this._y = t, this._z = i, this._w = r;
  }
  static slerpFlat(e, t, i, r, n, a, s) {
    let o = i[r + 0],
      l = i[r + 1],
      u = i[r + 2],
      h = i[r + 3],
      c = n[a + 0],
      d = n[a + 1],
      p = n[a + 2],
      f = n[a + 3];
    if (h !== f || o !== c || l !== d || u !== p) {
      let e = o * c + l * d + u * p + h * f;
      e < 0 && (c = -c, d = -d, p = -p, f = -f, e = -e);
      let t = 1 - s;
      if (e < .9995) {
        let i = Math.acos(e),
          r = Math.sin(i);
        o = o * (t = Math.sin(t * i) / r) + c * (s = Math.sin(s * i) / r), l = l * t + d * s, u = u * t + p * s, h = h * t + f * s;
      } else {
        let e = 1 / Math.sqrt((o = o * t + c * s) * o + (l = l * t + d * s) * l + (u = u * t + p * s) * u + (h = h * t + f * s) * h);
        o *= e, l *= e, u *= e, h *= e;
      }
    }
    e[t] = o, e[t + 1] = l, e[t + 2] = u, e[t + 3] = h;
  }
  static multiplyQuaternionsFlat(e, t, i, r, n, a) {
    let s = i[r],
      o = i[r + 1],
      l = i[r + 2],
      u = i[r + 3],
      h = n[a],
      c = n[a + 1],
      d = n[a + 2],
      p = n[a + 3];
    return e[t] = s * p + u * h + o * d - l * c, e[t + 1] = o * p + u * c + l * h - s * d, e[t + 2] = l * p + u * d + s * c - o * h, e[t + 3] = u * p - s * h - o * c - l * d, e;
  }
  get x() {
    return this._x;
  }
  set x(e) {
    this._x = e, this._onChangeCallback();
  }
  get y() {
    return this._y;
  }
  set y(e) {
    this._y = e, this._onChangeCallback();
  }
  get z() {
    return this._z;
  }
  set z(e) {
    this._z = e, this._onChangeCallback();
  }
  get w() {
    return this._w;
  }
  set w(e) {
    this._w = e, this._onChangeCallback();
  }
  set(e, t, i, r) {
    return this._x = e, this._y = t, this._z = i, this._w = r, this._onChangeCallback(), this;
  }
  clone() {
    return new this.constructor(this._x, this._y, this._z, this._w);
  }
  copy(e) {
    return this._x = e.x, this._y = e.y, this._z = e.z, this._w = e.w, this._onChangeCallback(), this;
  }
  setFromEuler(e, t = !0) {
    let i = e._x,
      r = e._y,
      n = e._z,
      a = e._order,
      s = Math.cos,
      o = Math.sin,
      l = s(i / 2),
      u = s(r / 2),
      h = s(n / 2),
      c = o(i / 2),
      d = o(r / 2),
      p = o(n / 2);
    switch (a) {
      case "XYZ":
        this._x = c * u * h + l * d * p, this._y = l * d * h - c * u * p, this._z = l * u * p + c * d * h, this._w = l * u * h - c * d * p;
        break;
      case "YXZ":
        this._x = c * u * h + l * d * p, this._y = l * d * h - c * u * p, this._z = l * u * p - c * d * h, this._w = l * u * h + c * d * p;
        break;
      case "ZXY":
        this._x = c * u * h - l * d * p, this._y = l * d * h + c * u * p, this._z = l * u * p + c * d * h, this._w = l * u * h - c * d * p;
        break;
      case "ZYX":
        this._x = c * u * h - l * d * p, this._y = l * d * h + c * u * p, this._z = l * u * p - c * d * h, this._w = l * u * h + c * d * p;
        break;
      case "YZX":
        this._x = c * u * h + l * d * p, this._y = l * d * h + c * u * p, this._z = l * u * p - c * d * h, this._w = l * u * h - c * d * p;
        break;
      case "XZY":
        this._x = c * u * h - l * d * p, this._y = l * d * h - c * u * p, this._z = l * u * p + c * d * h, this._w = l * u * h + c * d * p;
        break;
      default:
        v("Quaternion: .setFromEuler() encountered an unknown order: " + a);
    }
    return !0 === t && this._onChangeCallback(), this;
  }
  setFromAxisAngle(e, t) {
    let i = t / 2,
      r = Math.sin(i);
    return this._x = e.x * r, this._y = e.y * r, this._z = e.z * r, this._w = Math.cos(i), this._onChangeCallback(), this;
  }
  setFromRotationMatrix(e) {
    let t = e.elements,
      i = t[0],
      r = t[4],
      n = t[8],
      a = t[1],
      s = t[5],
      o = t[9],
      l = t[2],
      u = t[6],
      h = t[10],
      c = i + s + h;
    if (c > 0) {
      let e = .5 / Math.sqrt(c + 1);
      this._w = .25 / e, this._x = (u - o) * e, this._y = (n - l) * e, this._z = (a - r) * e;
    } else if (i > s && i > h) {
      let e = 2 * Math.sqrt(1 + i - s - h);
      this._w = (u - o) / e, this._x = .25 * e, this._y = (r + a) / e, this._z = (n + l) / e;
    } else if (s > h) {
      let e = 2 * Math.sqrt(1 + s - i - h);
      this._w = (n - l) / e, this._x = (r + a) / e, this._y = .25 * e, this._z = (o + u) / e;
    } else {
      let e = 2 * Math.sqrt(1 + h - i - s);
      this._w = (a - r) / e, this._x = (n + l) / e, this._y = (o + u) / e, this._z = .25 * e;
    }
    return this._onChangeCallback(), this;
  }
  setFromUnitVectors(e, t) {
    let i = e.dot(t) + 1;
    return i < 1e-8 ? (i = 0, Math.abs(e.x) > Math.abs(e.z) ? (this._x = -e.y, this._y = e.x, this._z = 0) : (this._x = 0, this._y = -e.z, this._z = e.y)) : (this._x = e.y * t.z - e.z * t.y, this._y = e.z * t.x - e.x * t.z, this._z = e.x * t.y - e.y * t.x), this._w = i, this.normalize();
  }
  angleTo(e) {
    return 2 * Math.acos(Math.abs(T(this.dot(e), -1, 1)));
  }
  rotateTowards(e, t) {
    let i = this.angleTo(e);
    if (0 === i) return this;
    let r = Math.min(1, t / i);
    return this.slerp(e, r), this;
  }
  identity() {
    return this.set(0, 0, 0, 1);
  }
  invert() {
    return this.conjugate();
  }
  conjugate() {
    return this._x *= -1, this._y *= -1, this._z *= -1, this._onChangeCallback(), this;
  }
  dot(e) {
    return this._x * e._x + this._y * e._y + this._z * e._z + this._w * e._w;
  }
  lengthSq() {
    return this._x * this._x + this._y * this._y + this._z * this._z + this._w * this._w;
  }
  length() {
    return Math.sqrt(this._x * this._x + this._y * this._y + this._z * this._z + this._w * this._w);
  }
  normalize() {
    let e = this.length();
    return 0 === e ? (this._x = 0, this._y = 0, this._z = 0, this._w = 1) : (e = 1 / e, this._x = this._x * e, this._y = this._y * e, this._z = this._z * e, this._w = this._w * e), this._onChangeCallback(), this;
  }
  multiply(e) {
    return this.multiplyQuaternions(this, e);
  }
  premultiply(e) {
    return this.multiplyQuaternions(e, this);
  }
  multiplyQuaternions(e, t) {
    let i = e._x,
      r = e._y,
      n = e._z,
      a = e._w,
      s = t._x,
      o = t._y,
      l = t._z,
      u = t._w;
    return this._x = i * u + a * s + r * l - n * o, this._y = r * u + a * o + n * s - i * l, this._z = n * u + a * l + i * o - r * s, this._w = a * u - i * s - r * o - n * l, this._onChangeCallback(), this;
  }
  slerp(e, t) {
    let i = e._x,
      r = e._y,
      n = e._z,
      a = e._w,
      s = this.dot(e);
    s < 0 && (i = -i, r = -r, n = -n, a = -a, s = -s);
    let o = 1 - t;
    if (s < .9995) {
      let e = Math.acos(s),
        l = Math.sin(e);
      o = Math.sin(o * e) / l, t = Math.sin(t * e) / l, this._x = this._x * o + i * t, this._y = this._y * o + r * t, this._z = this._z * o + n * t, this._w = this._w * o + a * t, this._onChangeCallback();
    } else this._x = this._x * o + i * t, this._y = this._y * o + r * t, this._z = this._z * o + n * t, this._w = this._w * o + a * t, this.normalize();
    return this;
  }
  slerpQuaternions(e, t, i) {
    return this.copy(e).slerp(t, i);
  }
  random() {
    let e = 2 * Math.PI * Math.random(),
      t = 2 * Math.PI * Math.random(),
      i = Math.random(),
      r = Math.sqrt(1 - i),
      n = Math.sqrt(i);
    return this.set(r * Math.sin(e), r * Math.cos(e), n * Math.sin(t), n * Math.cos(t));
  }
  equals(e) {
    return e._x === this._x && e._y === this._y && e._z === this._z && e._w === this._w;
  }
  fromArray(e, t = 0) {
    return this._x = e[t], this._y = e[t + 1], this._z = e[t + 2], this._w = e[t + 3], this._onChangeCallback(), this;
  }
  toArray(e = [], t = 0) {
    return e[t] = this._x, e[t + 1] = this._y, e[t + 2] = this._z, e[t + 3] = this._w, e;
  }
  fromBufferAttribute(e, t) {
    return this._x = e.getX(t), this._y = e.getY(t), this._z = e.getZ(t), this._w = e.getW(t), this._onChangeCallback(), this;
  }
  toJSON() {
    return this.toArray();
  }
  _onChange(e) {
    return this._onChangeCallback = e, this;
  }
  _onChangeCallback() {}
  *[Symbol.iterator]() {
    yield this._x, yield this._y, yield this._z, yield this._w;
  }
}
class N {
  static {
    this.prototype.isVector3 = !0;
  }
  constructor(e = 0, t = 0, i = 0) {
    this.x = e, this.y = t, this.z = i;
  }
  set(e, t, i) {
    return void 0 === i && (i = this.z), this.x = e, this.y = t, this.z = i, this;
  }
  setScalar(e) {
    return this.x = e, this.y = e, this.z = e, this;
  }
  setX(e) {
    return this.x = e, this;
  }
  setY(e) {
    return this.y = e, this;
  }
  setZ(e) {
    return this.z = e, this;
  }
  setComponent(e, t) {
    switch (e) {
      case 0:
        this.x = t;
        break;
      case 1:
        this.y = t;
        break;
      case 2:
        this.z = t;
        break;
      default:
        throw Error("THREE.Vector3: index is out of range: " + e);
    }
    return this;
  }
  getComponent(e) {
    switch (e) {
      case 0:
        return this.x;
      case 1:
        return this.y;
      case 2:
        return this.z;
      default:
        throw Error("THREE.Vector3: index is out of range: " + e);
    }
  }
  clone() {
    return new this.constructor(this.x, this.y, this.z);
  }
  copy(e) {
    return this.x = e.x, this.y = e.y, this.z = e.z, this;
  }
  add(e) {
    return this.x += e.x, this.y += e.y, this.z += e.z, this;
  }
  addScalar(e) {
    return this.x += e, this.y += e, this.z += e, this;
  }
  addVectors(e, t) {
    return this.x = e.x + t.x, this.y = e.y + t.y, this.z = e.z + t.z, this;
  }
  addScaledVector(e, t) {
    return this.x += e.x * t, this.y += e.y * t, this.z += e.z * t, this;
  }
  sub(e) {
    return this.x -= e.x, this.y -= e.y, this.z -= e.z, this;
  }
  subScalar(e) {
    return this.x -= e, this.y -= e, this.z -= e, this;
  }
  subVectors(e, t) {
    return this.x = e.x - t.x, this.y = e.y - t.y, this.z = e.z - t.z, this;
  }
  multiply(e) {
    return this.x *= e.x, this.y *= e.y, this.z *= e.z, this;
  }
  multiplyScalar(e) {
    return this.x *= e, this.y *= e, this.z *= e, this;
  }
  multiplyVectors(e, t) {
    return this.x = e.x * t.x, this.y = e.y * t.y, this.z = e.z * t.z, this;
  }
  applyEuler(e) {
    return this.applyQuaternion(L.setFromEuler(e));
  }
  applyAxisAngle(e, t) {
    return this.applyQuaternion(L.setFromAxisAngle(e, t));
  }
  applyMatrix3(e) {
    let t = this.x,
      i = this.y,
      r = this.z,
      n = e.elements;
    return this.x = n[0] * t + n[3] * i + n[6] * r, this.y = n[1] * t + n[4] * i + n[7] * r, this.z = n[2] * t + n[5] * i + n[8] * r, this;
  }
  applyNormalMatrix(e) {
    return this.applyMatrix3(e).normalize();
  }
  applyMatrix4(e) {
    let t = this.x,
      i = this.y,
      r = this.z,
      n = e.elements,
      a = 1 / (n[3] * t + n[7] * i + n[11] * r + n[15]);
    return this.x = (n[0] * t + n[4] * i + n[8] * r + n[12]) * a, this.y = (n[1] * t + n[5] * i + n[9] * r + n[13]) * a, this.z = (n[2] * t + n[6] * i + n[10] * r + n[14]) * a, this;
  }
  applyQuaternion(e) {
    let t = this.x,
      i = this.y,
      r = this.z,
      n = e.x,
      a = e.y,
      s = e.z,
      o = e.w,
      l = 2 * (a * r - s * i),
      u = 2 * (s * t - n * r),
      h = 2 * (n * i - a * t);
    return this.x = t + o * l + a * h - s * u, this.y = i + o * u + s * l - n * h, this.z = r + o * h + n * u - a * l, this;
  }
  project(e) {
    return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix);
  }
  unproject(e) {
    return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld);
  }
  transformDirection(e) {
    let t = this.x,
      i = this.y,
      r = this.z,
      n = e.elements;
    return this.x = n[0] * t + n[4] * i + n[8] * r, this.y = n[1] * t + n[5] * i + n[9] * r, this.z = n[2] * t + n[6] * i + n[10] * r, this.normalize();
  }
  divide(e) {
    return this.x /= e.x, this.y /= e.y, this.z /= e.z, this;
  }
  divideScalar(e) {
    return this.multiplyScalar(1 / e);
  }
  min(e) {
    return this.x = Math.min(this.x, e.x), this.y = Math.min(this.y, e.y), this.z = Math.min(this.z, e.z), this;
  }
  max(e) {
    return this.x = Math.max(this.x, e.x), this.y = Math.max(this.y, e.y), this.z = Math.max(this.z, e.z), this;
  }
  clamp(e, t) {
    return this.x = T(this.x, e.x, t.x), this.y = T(this.y, e.y, t.y), this.z = T(this.z, e.z, t.z), this;
  }
  clampScalar(e, t) {
    return this.x = T(this.x, e, t), this.y = T(this.y, e, t), this.z = T(this.z, e, t), this;
  }
  clampLength(e, t) {
    let i = this.length();
    return this.divideScalar(i || 1).multiplyScalar(T(i, e, t));
  }
  floor() {
    return this.x = Math.floor(this.x), this.y = Math.floor(this.y), this.z = Math.floor(this.z), this;
  }
  ceil() {
    return this.x = Math.ceil(this.x), this.y = Math.ceil(this.y), this.z = Math.ceil(this.z), this;
  }
  round() {
    return this.x = Math.round(this.x), this.y = Math.round(this.y), this.z = Math.round(this.z), this;
  }
  roundToZero() {
    return this.x = Math.trunc(this.x), this.y = Math.trunc(this.y), this.z = Math.trunc(this.z), this;
  }
  negate() {
    return this.x = -this.x, this.y = -this.y, this.z = -this.z, this;
  }
  dot(e) {
    return this.x * e.x + this.y * e.y + this.z * e.z;
  }
  lengthSq() {
    return this.x * this.x + this.y * this.y + this.z * this.z;
  }
  length() {
    return Math.sqrt(this.x * this.x + this.y * this.y + this.z * this.z);
  }
  manhattanLength() {
    return Math.abs(this.x) + Math.abs(this.y) + Math.abs(this.z);
  }
  normalize() {
    return this.divideScalar(this.length() || 1);
  }
  setLength(e) {
    return this.normalize().multiplyScalar(e);
  }
  lerp(e, t) {
    return this.x += (e.x - this.x) * t, this.y += (e.y - this.y) * t, this.z += (e.z - this.z) * t, this;
  }
  lerpVectors(e, t, i) {
    return this.x = e.x + (t.x - e.x) * i, this.y = e.y + (t.y - e.y) * i, this.z = e.z + (t.z - e.z) * i, this;
  }
  cross(e) {
    return this.crossVectors(this, e);
  }
  crossVectors(e, t) {
    let i = e.x,
      r = e.y,
      n = e.z,
      a = t.x,
      s = t.y,
      o = t.z;
    return this.x = r * o - n * s, this.y = n * a - i * o, this.z = i * s - r * a, this;
  }
  projectOnVector(e) {
    let t = e.lengthSq();
    if (0 === t) return this.set(0, 0, 0);
    let i = e.dot(this) / t;
    return this.copy(e).multiplyScalar(i);
  }
  projectOnPlane(e) {
    return P.copy(this).projectOnVector(e), this.sub(P);
  }
  reflect(e) {
    return this.sub(P.copy(e).multiplyScalar(2 * this.dot(e)));
  }
  angleTo(e) {
    let t = Math.sqrt(this.lengthSq() * e.lengthSq());
    return 0 === t ? Math.PI / 2 : Math.acos(T(this.dot(e) / t, -1, 1));
  }
  distanceTo(e) {
    return Math.sqrt(this.distanceToSquared(e));
  }
  distanceToSquared(e) {
    let t = this.x - e.x,
      i = this.y - e.y,
      r = this.z - e.z;
    return t * t + i * i + r * r;
  }
  manhattanDistanceTo(e) {
    return Math.abs(this.x - e.x) + Math.abs(this.y - e.y) + Math.abs(this.z - e.z);
  }
  setFromSpherical(e) {
    return this.setFromSphericalCoords(e.radius, e.phi, e.theta);
  }
  setFromSphericalCoords(e, t, i) {
    let r = Math.sin(t) * e;
    return this.x = r * Math.sin(i), this.y = Math.cos(t) * e, this.z = r * Math.cos(i), this;
  }
  setFromCylindrical(e) {
    return this.setFromCylindricalCoords(e.radius, e.theta, e.y);
  }
  setFromCylindricalCoords(e, t, i) {
    return this.x = e * Math.sin(t), this.y = i, this.z = e * Math.cos(t), this;
  }
  setFromMatrixPosition(e) {
    let t = e.elements;
    return this.x = t[12], this.y = t[13], this.z = t[14], this;
  }
  setFromMatrixScale(e) {
    let t = this.setFromMatrixColumn(e, 0).length(),
      i = this.setFromMatrixColumn(e, 1).length(),
      r = this.setFromMatrixColumn(e, 2).length();
    return this.x = t, this.y = i, this.z = r, this;
  }
  setFromMatrixColumn(e, t) {
    return this.fromArray(e.elements, 4 * t);
  }
  setFromMatrix3Column(e, t) {
    return this.fromArray(e.elements, 3 * t);
  }
  setFromEuler(e) {
    return this.x = e._x, this.y = e._y, this.z = e._z, this;
  }
  setFromColor(e) {
    return this.x = e.r, this.y = e.g, this.z = e.b, this;
  }
  equals(e) {
    return e.x === this.x && e.y === this.y && e.z === this.z;
  }
  fromArray(e, t = 0) {
    return this.x = e[t], this.y = e[t + 1], this.z = e[t + 2], this;
  }
  toArray(e = [], t = 0) {
    return e[t] = this.x, e[t + 1] = this.y, e[t + 2] = this.z, e;
  }
  fromBufferAttribute(e, t) {
    return this.x = e.getX(t), this.y = e.getY(t), this.z = e.getZ(t), this;
  }
  random() {
    return this.x = Math.random(), this.y = Math.random(), this.z = Math.random(), this;
  }
  randomDirection() {
    let e = Math.random() * Math.PI * 2,
      t = 2 * Math.random() - 1,
      i = Math.sqrt(1 - t * t);
    return this.x = i * Math.cos(e), this.y = t, this.z = i * Math.sin(e), this;
  }
  *[Symbol.iterator]() {
    yield this.x, yield this.y, yield this.z;
  }
}
let P = new N(),
  L = new R();
class D {
  static {
    this.prototype.isMatrix3 = !0;
  }
  constructor(e, t, i, r, n, a, s, o, l) {
    this.elements = [1, 0, 0, 0, 1, 0, 0, 0, 1], void 0 !== e && this.set(e, t, i, r, n, a, s, o, l);
  }
  set(e, t, i, r, n, a, s, o, l) {
    let u = this.elements;
    return u[0] = e, u[1] = r, u[2] = s, u[3] = t, u[4] = n, u[5] = o, u[6] = i, u[7] = a, u[8] = l, this;
  }
  identity() {
    return this.set(1, 0, 0, 0, 1, 0, 0, 0, 1), this;
  }
  copy(e) {
    let t = this.elements,
      i = e.elements;
    return t[0] = i[0], t[1] = i[1], t[2] = i[2], t[3] = i[3], t[4] = i[4], t[5] = i[5], t[6] = i[6], t[7] = i[7], t[8] = i[8], this;
  }
  extractBasis(e, t, i) {
    return e.setFromMatrix3Column(this, 0), t.setFromMatrix3Column(this, 1), i.setFromMatrix3Column(this, 2), this;
  }
  setFromMatrix4(e) {
    let t = e.elements;
    return this.set(t[0], t[4], t[8], t[1], t[5], t[9], t[2], t[6], t[10]), this;
  }
  multiply(e) {
    return this.multiplyMatrices(this, e);
  }
  premultiply(e) {
    return this.multiplyMatrices(e, this);
  }
  multiplyMatrices(e, t) {
    let i = e.elements,
      r = t.elements,
      n = this.elements,
      a = i[0],
      s = i[3],
      o = i[6],
      l = i[1],
      u = i[4],
      h = i[7],
      c = i[2],
      d = i[5],
      p = i[8],
      f = r[0],
      m = r[3],
      g = r[6],
      v = r[1],
      x = r[4],
      _ = r[7],
      y = r[2],
      b = r[5],
      M = r[8];
    return n[0] = a * f + s * v + o * y, n[3] = a * m + s * x + o * b, n[6] = a * g + s * _ + o * M, n[1] = l * f + u * v + h * y, n[4] = l * m + u * x + h * b, n[7] = l * g + u * _ + h * M, n[2] = c * f + d * v + p * y, n[5] = c * m + d * x + p * b, n[8] = c * g + d * _ + p * M, this;
  }
  multiplyScalar(e) {
    let t = this.elements;
    return t[0] *= e, t[3] *= e, t[6] *= e, t[1] *= e, t[4] *= e, t[7] *= e, t[2] *= e, t[5] *= e, t[8] *= e, this;
  }
  determinant() {
    let e = this.elements,
      t = e[0],
      i = e[1],
      r = e[2],
      n = e[3],
      a = e[4],
      s = e[5],
      o = e[6],
      l = e[7],
      u = e[8];
    return t * a * u - t * s * l - i * n * u + i * s * o + r * n * l - r * a * o;
  }
  invert() {
    let e = this.elements,
      t = e[0],
      i = e[1],
      r = e[2],
      n = e[3],
      a = e[4],
      s = e[5],
      o = e[6],
      l = e[7],
      u = e[8],
      h = u * a - s * l,
      c = s * o - u * n,
      d = l * n - a * o,
      p = t * h + i * c + r * d;
    if (0 === p) return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0);
    let f = 1 / p;
    return e[0] = h * f, e[1] = (r * l - u * i) * f, e[2] = (s * i - r * a) * f, e[3] = c * f, e[4] = (u * t - r * o) * f, e[5] = (r * n - s * t) * f, e[6] = d * f, e[7] = (i * o - l * t) * f, e[8] = (a * t - i * n) * f, this;
  }
  transpose() {
    let e,
      t = this.elements;
    return e = t[1], t[1] = t[3], t[3] = e, e = t[2], t[2] = t[6], t[6] = e, e = t[5], t[5] = t[7], t[7] = e, this;
  }
  getNormalMatrix(e) {
    return this.setFromMatrix4(e).invert().transpose();
  }
  transposeIntoArray(e) {
    let t = this.elements;
    return e[0] = t[0], e[1] = t[3], e[2] = t[6], e[3] = t[1], e[4] = t[4], e[5] = t[7], e[6] = t[2], e[7] = t[5], e[8] = t[8], this;
  }
  setUvTransform(e, t, i, r, n, a, s) {
    let o = Math.cos(n),
      l = Math.sin(n);
    return this.set(i * o, i * l, -i * (o * a + l * s) + a + e, -r * l, r * o, -r * (-l * a + o * s) + s + t, 0, 0, 1), this;
  }
  scale(e, t) {
    return _("Matrix3: .scale() is deprecated. Use .makeScale() instead."), this.premultiply(I.makeScale(e, t)), this;
  }
  rotate(e) {
    return _("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."), this.premultiply(I.makeRotation(-e)), this;
  }
  translate(e, t) {
    return _("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."), this.premultiply(I.makeTranslation(e, t)), this;
  }
  makeTranslation(e, t) {
    return e.isVector2 ? this.set(1, 0, e.x, 0, 1, e.y, 0, 0, 1) : this.set(1, 0, e, 0, 1, t, 0, 0, 1), this;
  }
  makeRotation(e) {
    let t = Math.cos(e),
      i = Math.sin(e);
    return this.set(t, -i, 0, i, t, 0, 0, 0, 1), this;
  }
  makeScale(e, t) {
    return this.set(e, 0, 0, 0, t, 0, 0, 0, 1), this;
  }
  equals(e) {
    let t = this.elements,
      i = e.elements;
    for (let e = 0; e < 9; e++) if (t[e] !== i[e]) return !1;
    return !0;
  }
  fromArray(e, t = 0) {
    for (let i = 0; i < 9; i++) this.elements[i] = e[i + t];
    return this;
  }
  toArray(e = [], t = 0) {
    let i = this.elements;
    return e[t] = i[0], e[t + 1] = i[1], e[t + 2] = i[2], e[t + 3] = i[3], e[t + 4] = i[4], e[t + 5] = i[5], e[t + 6] = i[6], e[t + 7] = i[7], e[t + 8] = i[8], e;
  }
  clone() {
    return new this.constructor().fromArray(this.elements);
  }
}
let I = new D(),
  U = new D().set(.4123908, .3575843, .1804808, .212639, .7151687, .0721923, .0193308, .1191948, .9505322),
  k = new D().set(3.2409699, -1.5373832, -.4986108, -.9692436, 1.8759675, .0415551, .0556301, -.203977, 1.0569715),
  F = (r = [.64, .33, .3, .6, .15, .06], n = [.2126, .7152, .0722], a = [.3127, .329], (i = {
    enabled: !0,
    workingColorSpace: u,
    spaces: {},
    convert: function (e, t, i) {
      return !1 !== this.enabled && t !== i && t && i && (this.spaces[t].transfer === c && (e.r = O(e.r), e.g = O(e.g), e.b = O(e.b)), this.spaces[t].primaries !== this.spaces[i].primaries && (e.applyMatrix3(this.spaces[t].toXYZ), e.applyMatrix3(this.spaces[i].fromXYZ)), this.spaces[i].transfer === c && (e.r = B(e.r), e.g = B(e.g), e.b = B(e.b))), e;
    },
    workingToColorSpace: function (e, t) {
      return this.convert(e, this.workingColorSpace, t);
    },
    colorSpaceToWorking: function (e, t) {
      return this.convert(e, t, this.workingColorSpace);
    },
    getPrimaries: function (e) {
      return this.spaces[e].primaries;
    },
    getTransfer: function (e) {
      return "" === e ? h : this.spaces[e].transfer;
    },
    getToneMappingMode: function (e) {
      return this.spaces[e].outputColorSpaceConfig.toneMappingMode || "standard";
    },
    getLuminanceCoefficients: function (e, t = this.workingColorSpace) {
      return e.fromArray(this.spaces[t].luminanceCoefficients);
    },
    define: function (e) {
      Object.assign(this.spaces, e);
    },
    _getMatrix: function (e, t, i) {
      return e.copy(this.spaces[i].fromXYZ).multiply(this.spaces[t].toXYZ);
    },
    _getDrawingBufferColorSpace: function (e) {
      return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace;
    },
    _getUnpackColorSpace: function (e = this.workingColorSpace) {
      return this.spaces[e].workingColorSpaceConfig.unpackColorSpace;
    }
  }).define({
    [u]: {
      primaries: r,
      whitePoint: a,
      transfer: h,
      toXYZ: U,
      fromXYZ: k,
      luminanceCoefficients: n,
      workingColorSpaceConfig: {
        unpackColorSpace: l
      },
      outputColorSpaceConfig: {
        drawingBufferColorSpace: l
      }
    },
    [l]: {
      primaries: r,
      whitePoint: a,
      transfer: c,
      toXYZ: U,
      fromXYZ: k,
      luminanceCoefficients: n,
      outputColorSpaceConfig: {
        drawingBufferColorSpace: l
      }
    }
  }), i);
function O(e) {
  return e < .04045 ? .0773993808 * e : Math.pow(.9478672986 * e + .0521327014, 2.4);
}
function B(e) {
  return e < .0031308 ? 12.92 * e : 1.055 * Math.pow(e, .41666) - .055;
}
class z {
  static getDataURL(e, i = "image/png") {
    let r;
    if (/^data:/i.test(e.src) || "u" < typeof HTMLCanvasElement) return e.src;
    if (e instanceof HTMLCanvasElement) r = e;else {
      void 0 === t && (t = p("canvas")), t.width = e.width, t.height = e.height;
      let i = t.getContext("2d");
      e instanceof ImageData ? i.putImageData(e, 0, 0) : i.drawImage(e, 0, 0, e.width, e.height), r = t;
    }
    return r.toDataURL(i);
  }
  static sRGBToLinear(e) {
    if ("u" > typeof HTMLImageElement && e instanceof HTMLImageElement || "u" > typeof HTMLCanvasElement && e instanceof HTMLCanvasElement || "u" > typeof ImageBitmap && e instanceof ImageBitmap) {
      let t = p("canvas");
      t.width = e.width, t.height = e.height;
      let i = t.getContext("2d");
      i.drawImage(e, 0, 0, e.width, e.height);
      let r = i.getImageData(0, 0, e.width, e.height),
        n = r.data;
      for (let e = 0; e < n.length; e++) n[e] = 255 * O(n[e] / 255);
      return i.putImageData(r, 0, 0), t;
    }
    if (!e.data) return v("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."), e;
    {
      let t = e.data.slice(0);
      for (let e = 0; e < t.length; e++) t instanceof Uint8Array || t instanceof Uint8ClampedArray ? t[e] = Math.floor(255 * O(t[e] / 255)) : t[e] = O(t[e]);
      return {
        data: t,
        width: e.width,
        height: e.height
      };
    }
  }
}
let j = 0;
class G {
  constructor(e = null) {
    this.isTextureSource = !0, Object.defineProperty(this, "id", {
      value: j++
    }), this.uuid = E(), this.data = e, this.dataReady = !0, this.version = 0;
  }
  getSize(e) {
    let t = this.data;
    return "u" > typeof HTMLVideoElement && t instanceof HTMLVideoElement ? e.set(t.videoWidth, t.videoHeight, 0) : "u" > typeof VideoFrame && t instanceof VideoFrame ? e.set(t.displayWidth, t.displayHeight, 0) : null !== t ? e.set(t.width || 0, t.height || 0, t.depth || 0) : e.set(0, 0, 0), e;
  }
  set needsUpdate(e) {
    !0 === e && this.version++;
  }
  toJSON(e) {
    let t = void 0 === e || "string" == typeof e;
    if (!t && void 0 !== e.images[this.uuid]) return e.images[this.uuid];
    let i = {
        uuid: this.uuid,
        url: ""
      },
      r = this.data;
    if (null !== r) {
      let e;
      if (Array.isArray(r)) {
        e = [];
        for (let t = 0, i = r.length; t < i; t++) r[t].isDataTexture ? e.push(H(r[t].image)) : e.push(H(r[t]));
      } else e = H(r);
      i.url = e;
    }
    return t || (e.images[this.uuid] = i), i;
  }
}
function H(e) {
  return "u" > typeof HTMLImageElement && e instanceof HTMLImageElement || "u" > typeof HTMLCanvasElement && e instanceof HTMLCanvasElement || "u" > typeof ImageBitmap && e instanceof ImageBitmap ? z.getDataURL(e) : e.data ? {
    data: Array.from(e.data),
    width: e.width,
    height: e.height,
    type: e.data.constructor.name
  } : (v("Texture: Unable to serialize Texture."), {});
}
let V = 0,
  W = new N();
class X extends b {
  constructor(e = X.DEFAULT_IMAGE, t = X.DEFAULT_MAPPING, i = 1001, r = 1001, n = 1006, a = 1008, s = 1023, o = 1009, l = X.DEFAULT_ANISOTROPY, u = "") {
    super(), this.isTexture = !0, Object.defineProperty(this, "id", {
      value: V++
    }), this.uuid = E(), this.name = "", this.source = new G(e), this.mipmaps = [], this.mapping = t, this.channel = 0, this.wrapS = i, this.wrapT = r, this.magFilter = n, this.minFilter = a, this.anisotropy = l, this.format = s, this.internalFormat = null, this.type = o, this.offset = new C(0, 0), this.repeat = new C(1, 1), this.center = new C(0, 0), this.rotation = 0, this.matrixAutoUpdate = !0, this.matrix = new D(), this.generateMipmaps = !0, this.mipmapsAutoUpdate = !0, this.premultiplyAlpha = !1, this.flipY = !0, this.unpackAlignment = 4, this.colorSpace = u, this.userData = {}, this.updateRanges = [], this.version = 0, this.onUpdate = null, this.renderTarget = null, this.isRenderTargetTexture = !1, this.isArrayTexture = !!e && !!e.depth && e.depth > 1, this.pmremVersion = 0, this.isPMREMTexture = !1, this.normalized = !1;
  }
  get width() {
    return this.source.getSize(W).x;
  }
  get height() {
    return this.source.getSize(W).y;
  }
  get depth() {
    return this.source.getSize(W).z;
  }
  get image() {
    return this.source.data;
  }
  set image(e) {
    this.source.data = e;
  }
  updateMatrix() {
    this.matrix.setUvTransform(this.offset.x, this.offset.y, this.repeat.x, this.repeat.y, this.rotation, this.center.x, this.center.y);
  }
  addUpdateRange(e, t) {
    this.updateRanges.push({
      start: e,
      count: t
    });
  }
  clearUpdateRanges() {
    this.updateRanges.length = 0;
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(e) {
    return this.name = e.name, this.source = e.source, this.mipmaps = e.mipmaps.slice(0), this.mapping = e.mapping, this.channel = e.channel, this.wrapS = e.wrapS, this.wrapT = e.wrapT, this.magFilter = e.magFilter, this.minFilter = e.minFilter, this.anisotropy = e.anisotropy, this.format = e.format, this.internalFormat = e.internalFormat, this.type = e.type, this.normalized = e.normalized, this.offset.copy(e.offset), this.repeat.copy(e.repeat), this.center.copy(e.center), this.rotation = e.rotation, this.matrixAutoUpdate = e.matrixAutoUpdate, this.matrix.copy(e.matrix), this.generateMipmaps = e.generateMipmaps, this.mipmapsAutoUpdate = e.mipmapsAutoUpdate, this.premultiplyAlpha = e.premultiplyAlpha, this.flipY = e.flipY, this.unpackAlignment = e.unpackAlignment, this.colorSpace = e.colorSpace, this.renderTarget = e.renderTarget, this.isRenderTargetTexture = e.isRenderTargetTexture, this.isPMREMTexture = e.isPMREMTexture, this.isArrayTexture = e.isArrayTexture, this.userData = JSON.parse(JSON.stringify(e.userData)), this.needsUpdate = !0, this;
  }
  setValues(e) {
    for (let t in e) {
      let i = e[t];
      if (void 0 === i) {
        v(`Texture.setValues(): parameter '${t}' has value of undefined.`);
        continue;
      }
      let r = this[t];
      if (void 0 === r) {
        v(`Texture.setValues(): property '${t}' does not exist.`);
        continue;
      }
      r && i && r.isVector2 && i.isVector2 || r && i && r.isVector3 && i.isVector3 || r && i && r.isMatrix3 && i.isMatrix3 ? r.copy(i) : this[t] = i;
    }
  }
  toJSON(e) {
    let t = void 0 === e || "string" == typeof e;
    if (!t && void 0 !== e.textures[this.uuid]) return e.textures[this.uuid];
    let i = {
      metadata: {
        version: 4.7,
        type: "Texture",
        generator: "Texture.toJSON"
      },
      uuid: this.uuid,
      name: this.name,
      image: this.source.toJSON(e).uuid,
      mapping: this.mapping,
      channel: this.channel,
      repeat: [this.repeat.x, this.repeat.y],
      offset: [this.offset.x, this.offset.y],
      center: [this.center.x, this.center.y],
      rotation: this.rotation,
      wrap: [this.wrapS, this.wrapT],
      format: this.format,
      internalFormat: this.internalFormat,
      type: this.type,
      normalized: this.normalized,
      colorSpace: this.colorSpace,
      minFilter: this.minFilter,
      magFilter: this.magFilter,
      anisotropy: this.anisotropy,
      flipY: this.flipY,
      generateMipmaps: this.generateMipmaps,
      mipmapsAutoUpdate: this.mipmapsAutoUpdate,
      premultiplyAlpha: this.premultiplyAlpha,
      unpackAlignment: this.unpackAlignment
    };
    return Object.keys(this.userData).length > 0 && (i.userData = this.userData), t || (e.textures[this.uuid] = i), i;
  }
  dispose() {
    this.dispatchEvent({
      type: "dispose"
    });
  }
  transformUv(e) {
    if (300 !== this.mapping) return e;
    if (e.applyMatrix3(this.matrix), e.x < 0 || e.x > 1) switch (this.wrapS) {
      case 1e3:
        e.x = e.x - Math.floor(e.x);
        break;
      case 1001:
        e.x = e.x < 0 ? 0 : 1;
        break;
      case 1002:
        1 === Math.abs(Math.floor(e.x) % 2) ? e.x = Math.ceil(e.x) - e.x : e.x = e.x - Math.floor(e.x);
    }
    if (e.y < 0 || e.y > 1) switch (this.wrapT) {
      case 1e3:
        e.y = e.y - Math.floor(e.y);
        break;
      case 1001:
        e.y = e.y < 0 ? 0 : 1;
        break;
      case 1002:
        1 === Math.abs(Math.floor(e.y) % 2) ? e.y = Math.ceil(e.y) - e.y : e.y = e.y - Math.floor(e.y);
    }
    return this.flipY && (e.y = 1 - e.y), e;
  }
  set needsUpdate(e) {
    !0 === e && (this.version++, this.source.needsUpdate = !0);
  }
  set needsPMREMUpdate(e) {
    !0 === e && this.pmremVersion++;
  }
}
X.DEFAULT_IMAGE = null, X.DEFAULT_MAPPING = 300, X.DEFAULT_ANISOTROPY = 1;
class $ {
  static {
    this.prototype.isVector4 = !0;
  }
  constructor(e = 0, t = 0, i = 0, r = 1) {
    this.x = e, this.y = t, this.z = i, this.w = r;
  }
  get width() {
    return this.z;
  }
  set width(e) {
    this.z = e;
  }
  get height() {
    return this.w;
  }
  set height(e) {
    this.w = e;
  }
  set(e, t, i, r) {
    return this.x = e, this.y = t, this.z = i, this.w = r, this;
  }
  setScalar(e) {
    return this.x = e, this.y = e, this.z = e, this.w = e, this;
  }
  setX(e) {
    return this.x = e, this;
  }
  setY(e) {
    return this.y = e, this;
  }
  setZ(e) {
    return this.z = e, this;
  }
  setW(e) {
    return this.w = e, this;
  }
  setComponent(e, t) {
    switch (e) {
      case 0:
        this.x = t;
        break;
      case 1:
        this.y = t;
        break;
      case 2:
        this.z = t;
        break;
      case 3:
        this.w = t;
        break;
      default:
        throw Error("THREE.Vector4: index is out of range: " + e);
    }
    return this;
  }
  getComponent(e) {
    switch (e) {
      case 0:
        return this.x;
      case 1:
        return this.y;
      case 2:
        return this.z;
      case 3:
        return this.w;
      default:
        throw Error("THREE.Vector4: index is out of range: " + e);
    }
  }
  clone() {
    return new this.constructor(this.x, this.y, this.z, this.w);
  }
  copy(e) {
    return this.x = e.x, this.y = e.y, this.z = e.z, this.w = void 0 !== e.w ? e.w : 1, this;
  }
  add(e) {
    return this.x += e.x, this.y += e.y, this.z += e.z, this.w += e.w, this;
  }
  addScalar(e) {
    return this.x += e, this.y += e, this.z += e, this.w += e, this;
  }
  addVectors(e, t) {
    return this.x = e.x + t.x, this.y = e.y + t.y, this.z = e.z + t.z, this.w = e.w + t.w, this;
  }
  addScaledVector(e, t) {
    return this.x += e.x * t, this.y += e.y * t, this.z += e.z * t, this.w += e.w * t, this;
  }
  sub(e) {
    return this.x -= e.x, this.y -= e.y, this.z -= e.z, this.w -= e.w, this;
  }
  subScalar(e) {
    return this.x -= e, this.y -= e, this.z -= e, this.w -= e, this;
  }
  subVectors(e, t) {
    return this.x = e.x - t.x, this.y = e.y - t.y, this.z = e.z - t.z, this.w = e.w - t.w, this;
  }
  multiply(e) {
    return this.x *= e.x, this.y *= e.y, this.z *= e.z, this.w *= e.w, this;
  }
  multiplyScalar(e) {
    return this.x *= e, this.y *= e, this.z *= e, this.w *= e, this;
  }
  applyMatrix4(e) {
    let t = this.x,
      i = this.y,
      r = this.z,
      n = this.w,
      a = e.elements;
    return this.x = a[0] * t + a[4] * i + a[8] * r + a[12] * n, this.y = a[1] * t + a[5] * i + a[9] * r + a[13] * n, this.z = a[2] * t + a[6] * i + a[10] * r + a[14] * n, this.w = a[3] * t + a[7] * i + a[11] * r + a[15] * n, this;
  }
  divide(e) {
    return this.x /= e.x, this.y /= e.y, this.z /= e.z, this.w /= e.w, this;
  }
  divideScalar(e) {
    return this.multiplyScalar(1 / e);
  }
  setAxisAngleFromQuaternion(e) {
    this.w = 2 * Math.acos(e.w);
    let t = Math.sqrt(1 - e.w * e.w);
    return t < 1e-4 ? (this.x = 1, this.y = 0, this.z = 0) : (this.x = e.x / t, this.y = e.y / t, this.z = e.z / t), this;
  }
  setAxisAngleFromRotationMatrix(e) {
    let t,
      i,
      r,
      n,
      a = e.elements,
      s = a[0],
      o = a[4],
      l = a[8],
      u = a[1],
      h = a[5],
      c = a[9],
      d = a[2],
      p = a[6],
      f = a[10];
    if (.01 > Math.abs(o - u) && .01 > Math.abs(l - d) && .01 > Math.abs(c - p)) {
      if (.1 > Math.abs(o + u) && .1 > Math.abs(l + d) && .1 > Math.abs(c + p) && .1 > Math.abs(s + h + f - 3)) return this.set(1, 0, 0, 0), this;
      t = Math.PI;
      let e = (s + 1) / 2,
        a = (h + 1) / 2,
        m = (f + 1) / 2,
        g = (o + u) / 4,
        v = (l + d) / 4,
        x = (c + p) / 4;
      return e > a && e > m ? e < .01 ? (i = 0, r = .707106781, n = .707106781) : (r = g / (i = Math.sqrt(e)), n = v / i) : a > m ? a < .01 ? (i = .707106781, r = 0, n = .707106781) : (i = g / (r = Math.sqrt(a)), n = x / r) : m < .01 ? (i = .707106781, r = .707106781, n = 0) : (i = v / (n = Math.sqrt(m)), r = x / n), this.set(i, r, n, t), this;
    }
    let m = Math.sqrt((p - c) * (p - c) + (l - d) * (l - d) + (u - o) * (u - o));
    return .001 > Math.abs(m) && (m = 1), this.x = (p - c) / m, this.y = (l - d) / m, this.z = (u - o) / m, this.w = Math.acos((s + h + f - 1) / 2), this;
  }
  setFromMatrixPosition(e) {
    let t = e.elements;
    return this.x = t[12], this.y = t[13], this.z = t[14], this.w = t[15], this;
  }
  min(e) {
    return this.x = Math.min(this.x, e.x), this.y = Math.min(this.y, e.y), this.z = Math.min(this.z, e.z), this.w = Math.min(this.w, e.w), this;
  }
  max(e) {
    return this.x = Math.max(this.x, e.x), this.y = Math.max(this.y, e.y), this.z = Math.max(this.z, e.z), this.w = Math.max(this.w, e.w), this;
  }
  clamp(e, t) {
    return this.x = T(this.x, e.x, t.x), this.y = T(this.y, e.y, t.y), this.z = T(this.z, e.z, t.z), this.w = T(this.w, e.w, t.w), this;
  }
  clampScalar(e, t) {
    return this.x = T(this.x, e, t), this.y = T(this.y, e, t), this.z = T(this.z, e, t), this.w = T(this.w, e, t), this;
  }
  clampLength(e, t) {
    let i = this.length();
    return this.divideScalar(i || 1).multiplyScalar(T(i, e, t));
  }
  floor() {
    return this.x = Math.floor(this.x), this.y = Math.floor(this.y), this.z = Math.floor(this.z), this.w = Math.floor(this.w), this;
  }
  ceil() {
    return this.x = Math.ceil(this.x), this.y = Math.ceil(this.y), this.z = Math.ceil(this.z), this.w = Math.ceil(this.w), this;
  }
  round() {
    return this.x = Math.round(this.x), this.y = Math.round(this.y), this.z = Math.round(this.z), this.w = Math.round(this.w), this;
  }
  roundToZero() {
    return this.x = Math.trunc(this.x), this.y = Math.trunc(this.y), this.z = Math.trunc(this.z), this.w = Math.trunc(this.w), this;
  }
  negate() {
    return this.x = -this.x, this.y = -this.y, this.z = -this.z, this.w = -this.w, this;
  }
  dot(e) {
    return this.x * e.x + this.y * e.y + this.z * e.z + this.w * e.w;
  }
  lengthSq() {
    return this.x * this.x + this.y * this.y + this.z * this.z + this.w * this.w;
  }
  length() {
    return Math.sqrt(this.x * this.x + this.y * this.y + this.z * this.z + this.w * this.w);
  }
  manhattanLength() {
    return Math.abs(this.x) + Math.abs(this.y) + Math.abs(this.z) + Math.abs(this.w);
  }
  normalize() {
    return this.divideScalar(this.length() || 1);
  }
  setLength(e) {
    return this.normalize().multiplyScalar(e);
  }
  lerp(e, t) {
    return this.x += (e.x - this.x) * t, this.y += (e.y - this.y) * t, this.z += (e.z - this.z) * t, this.w += (e.w - this.w) * t, this;
  }
  lerpVectors(e, t, i) {
    return this.x = e.x + (t.x - e.x) * i, this.y = e.y + (t.y - e.y) * i, this.z = e.z + (t.z - e.z) * i, this.w = e.w + (t.w - e.w) * i, this;
  }
  equals(e) {
    return e.x === this.x && e.y === this.y && e.z === this.z && e.w === this.w;
  }
  fromArray(e, t = 0) {
    return this.x = e[t], this.y = e[t + 1], this.z = e[t + 2], this.w = e[t + 3], this;
  }
  toArray(e = [], t = 0) {
    return e[t] = this.x, e[t + 1] = this.y, e[t + 2] = this.z, e[t + 3] = this.w, e;
  }
  fromBufferAttribute(e, t) {
    return this.x = e.getX(t), this.y = e.getY(t), this.z = e.getZ(t), this.w = e.getW(t), this;
  }
  random() {
    return this.x = Math.random(), this.y = Math.random(), this.z = Math.random(), this.w = Math.random(), this;
  }
  *[Symbol.iterator]() {
    yield this.x, yield this.y, yield this.z, yield this.w;
  }
}
class q extends b {
  constructor(e = 1, t = 1, i = {}) {
    super(), i = Object.assign({
      generateMipmaps: !1,
      internalFormat: null,
      minFilter: 1006,
      depthBuffer: !0,
      stencilBuffer: !1,
      resolveColorBuffer: !0,
      resolveDepthBuffer: !0,
      resolveStencilBuffer: !0,
      storeMultisampledColorBuffer: !0,
      storeMultisampledDepthBuffer: !0,
      storeMultisampledStencilBuffer: !0,
      depthTexture: null,
      samples: 0,
      count: 1,
      depth: 1,
      multiview: !1,
      useArrayDepthTexture: !1
    }, i), this.isRenderTarget = !0, this.width = e, this.height = t, this.depth = i.depth, this.scissor = new $(0, 0, e, t), this.scissorTest = !1, this.viewport = new $(0, 0, e, t), this.textures = [];
    let r = i.count;
    for (let n = 0; n < r; n++) this.textures[n] = new X({
      width: e,
      height: t,
      depth: i.depth
    }), this.textures[n].isRenderTargetTexture = !0, this.textures[n].renderTarget = this;
    this._setTextureOptions(i), this.depthBuffer = i.depthBuffer, this.stencilBuffer = i.stencilBuffer, this.resolveColorBuffer = i.resolveColorBuffer, this.resolveDepthBuffer = i.resolveDepthBuffer, this.resolveStencilBuffer = i.resolveStencilBuffer, this.storeMultisampledColorBuffer = i.storeMultisampledColorBuffer, this.storeMultisampledDepthBuffer = i.storeMultisampledDepthBuffer, this.storeMultisampledStencilBuffer = i.storeMultisampledStencilBuffer, this._depthTexture = null, this.depthTexture = i.depthTexture, this.samples = i.samples, this.multiview = i.multiview, this.useArrayDepthTexture = i.useArrayDepthTexture;
  }
  _setTextureOptions(e = {}) {
    let t = {
      minFilter: 1006,
      generateMipmaps: !1,
      flipY: !1,
      internalFormat: null
    };
    void 0 !== e.mapping && (t.mapping = e.mapping), void 0 !== e.wrapS && (t.wrapS = e.wrapS), void 0 !== e.wrapT && (t.wrapT = e.wrapT), void 0 !== e.wrapR && (t.wrapR = e.wrapR), void 0 !== e.magFilter && (t.magFilter = e.magFilter), void 0 !== e.minFilter && (t.minFilter = e.minFilter), void 0 !== e.format && (t.format = e.format), void 0 !== e.type && (t.type = e.type), void 0 !== e.anisotropy && (t.anisotropy = e.anisotropy), void 0 !== e.colorSpace && (t.colorSpace = e.colorSpace), void 0 !== e.flipY && (t.flipY = e.flipY), void 0 !== e.generateMipmaps && (t.generateMipmaps = e.generateMipmaps), void 0 !== e.mipmapsAutoUpdate && (t.mipmapsAutoUpdate = e.mipmapsAutoUpdate), void 0 !== e.internalFormat && (t.internalFormat = e.internalFormat);
    for (let e = 0; e < this.textures.length; e++) this.textures[e].setValues(t);
  }
  get texture() {
    return this.textures[0];
  }
  set texture(e) {
    this.textures[0] = e;
  }
  set depthTexture(e) {
    null !== this._depthTexture && this._depthTexture.renderTarget === this && (this._depthTexture.renderTarget = null), null !== e && null === e.renderTarget && (e.renderTarget = this), this._depthTexture = e;
  }
  get depthTexture() {
    return this._depthTexture;
  }
  setSize(e, t, i = 1) {
    if (this.width !== e || this.height !== t || this.depth !== i) {
      this.width = e, this.height = t, this.depth = i;
      for (let r = 0, n = this.textures.length; r < n; r++) this.textures[r].image.width = e, this.textures[r].image.height = t, this.textures[r].image.depth = i, !0 !== this.textures[r].isData3DTexture && (this.textures[r].isArrayTexture = this.textures[r].image.depth > 1);
      this.dispose();
    }
    this.viewport.set(0, 0, e, t), this.scissor.set(0, 0, e, t);
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(e) {
    this.width = e.width, this.height = e.height, this.depth = e.depth, this.scissor.copy(e.scissor), this.scissorTest = e.scissorTest, this.viewport.copy(e.viewport), this.textures.length = 0;
    for (let t = 0, i = e.textures.length; t < i; t++) {
      this.textures[t] = e.textures[t].clone(), this.textures[t].isRenderTargetTexture = !0, this.textures[t].renderTarget = this;
      let i = Object.assign({}, e.textures[t].image);
      this.textures[t].source = new G(i);
    }
    if (this.depthBuffer = e.depthBuffer, this.stencilBuffer = e.stencilBuffer, this.resolveColorBuffer = e.resolveColorBuffer, this.resolveDepthBuffer = e.resolveDepthBuffer, this.resolveStencilBuffer = e.resolveStencilBuffer, this.storeMultisampledColorBuffer = e.storeMultisampledColorBuffer, this.storeMultisampledDepthBuffer = e.storeMultisampledDepthBuffer, this.storeMultisampledStencilBuffer = e.storeMultisampledStencilBuffer, null !== e.depthTexture) {
      if (e.depthTexture.renderTarget === e) {
        let t = e.depthTexture.clone();
        t.renderTarget = null, this.depthTexture = t;
      } else this.depthTexture = e.depthTexture;
    } else this.depthTexture = null;
    return this.samples = e.samples, this.multiview = e.multiview, this.useArrayDepthTexture = e.useArrayDepthTexture, this;
  }
  dispose() {
    this.dispatchEvent({
      type: "dispose"
    });
  }
}
class Y extends q {
  constructor(e = 1, t = 1, i = {}) {
    super(e, t, i), this.isWebGLRenderTarget = !0;
  }
}
class Z extends X {
  constructor(e = null, t = 1, i = 1, r = 1) {
    super(null), this.isDataArrayTexture = !0, this.image = {
      data: e,
      width: t,
      height: i,
      depth: r
    }, this.magFilter = 1003, this.minFilter = 1003, this.wrapR = 1001, this.generateMipmaps = !1, this.flipY = !1, this.unpackAlignment = 1, this.layerUpdates = new Set();
  }
  copy(e) {
    return super.copy(e), this.wrapR = e.wrapR, this;
  }
  addLayerUpdate(e) {
    this.layerUpdates.add(e);
  }
  clearLayerUpdates() {
    this.layerUpdates.clear();
  }
}
class K {
  static {
    this.prototype.isMatrix4 = !0;
  }
  constructor(e, t, i, r, n, a, s, o, l, u, h, c, d, p, f, m) {
    this.elements = [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1], void 0 !== e && this.set(e, t, i, r, n, a, s, o, l, u, h, c, d, p, f, m);
  }
  set(e, t, i, r, n, a, s, o, l, u, h, c, d, p, f, m) {
    let g = this.elements;
    return g[0] = e, g[4] = t, g[8] = i, g[12] = r, g[1] = n, g[5] = a, g[9] = s, g[13] = o, g[2] = l, g[6] = u, g[10] = h, g[14] = c, g[3] = d, g[7] = p, g[11] = f, g[15] = m, this;
  }
  identity() {
    return this.set(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1), this;
  }
  clone() {
    return new K().fromArray(this.elements);
  }
  copy(e) {
    let t = this.elements,
      i = e.elements;
    return t[0] = i[0], t[1] = i[1], t[2] = i[2], t[3] = i[3], t[4] = i[4], t[5] = i[5], t[6] = i[6], t[7] = i[7], t[8] = i[8], t[9] = i[9], t[10] = i[10], t[11] = i[11], t[12] = i[12], t[13] = i[13], t[14] = i[14], t[15] = i[15], this;
  }
  copyPosition(e) {
    let t = this.elements,
      i = e.elements;
    return t[12] = i[12], t[13] = i[13], t[14] = i[14], this;
  }
  setFromMatrix3(e) {
    let t = e.elements;
    return this.set(t[0], t[3], t[6], 0, t[1], t[4], t[7], 0, t[2], t[5], t[8], 0, 0, 0, 0, 1), this;
  }
  extractBasis(e, t, i) {
    return 0 === this.determinantAffine() ? (e.set(1, 0, 0), t.set(0, 1, 0), i.set(0, 0, 1)) : (e.setFromMatrixColumn(this, 0), t.setFromMatrixColumn(this, 1), i.setFromMatrixColumn(this, 2)), this;
  }
  makeBasis(e, t, i) {
    return this.set(e.x, t.x, i.x, 0, e.y, t.y, i.y, 0, e.z, t.z, i.z, 0, 0, 0, 0, 1), this;
  }
  extractRotation(e) {
    if (0 === e.determinantAffine()) return this.identity();
    let t = this.elements,
      i = e.elements,
      r = 1 / J.setFromMatrixColumn(e, 0).length(),
      n = 1 / J.setFromMatrixColumn(e, 1).length(),
      a = 1 / J.setFromMatrixColumn(e, 2).length();
    return t[0] = i[0] * r, t[1] = i[1] * r, t[2] = i[2] * r, t[3] = 0, t[4] = i[4] * n, t[5] = i[5] * n, t[6] = i[6] * n, t[7] = 0, t[8] = i[8] * a, t[9] = i[9] * a, t[10] = i[10] * a, t[11] = 0, t[12] = 0, t[13] = 0, t[14] = 0, t[15] = 1, this;
  }
  makeRotationFromEuler(e) {
    let t = this.elements,
      i = e.x,
      r = e.y,
      n = e.z,
      a = Math.cos(i),
      s = Math.sin(i),
      o = Math.cos(r),
      l = Math.sin(r),
      u = Math.cos(n),
      h = Math.sin(n);
    if ("XYZ" === e.order) {
      let e = a * u,
        i = a * h,
        r = s * u,
        n = s * h;
      t[0] = o * u, t[4] = -o * h, t[8] = l, t[1] = i + r * l, t[5] = e - n * l, t[9] = -s * o, t[2] = n - e * l, t[6] = r + i * l, t[10] = a * o;
    } else if ("YXZ" === e.order) {
      let e = o * u,
        i = o * h,
        r = l * u,
        n = l * h;
      t[0] = e + n * s, t[4] = r * s - i, t[8] = a * l, t[1] = a * h, t[5] = a * u, t[9] = -s, t[2] = i * s - r, t[6] = n + e * s, t[10] = a * o;
    } else if ("ZXY" === e.order) {
      let e = o * u,
        i = o * h,
        r = l * u,
        n = l * h;
      t[0] = e - n * s, t[4] = -a * h, t[8] = r + i * s, t[1] = i + r * s, t[5] = a * u, t[9] = n - e * s, t[2] = -a * l, t[6] = s, t[10] = a * o;
    } else if ("ZYX" === e.order) {
      let e = a * u,
        i = a * h,
        r = s * u,
        n = s * h;
      t[0] = o * u, t[4] = r * l - i, t[8] = e * l + n, t[1] = o * h, t[5] = n * l + e, t[9] = i * l - r, t[2] = -l, t[6] = s * o, t[10] = a * o;
    } else if ("YZX" === e.order) {
      let e = a * o,
        i = a * l,
        r = s * o,
        n = s * l;
      t[0] = o * u, t[4] = n - e * h, t[8] = r * h + i, t[1] = h, t[5] = a * u, t[9] = -s * u, t[2] = -l * u, t[6] = i * h + r, t[10] = e - n * h;
    } else if ("XZY" === e.order) {
      let e = a * o,
        i = a * l,
        r = s * o,
        n = s * l;
      t[0] = o * u, t[4] = -h, t[8] = l * u, t[1] = e * h + n, t[5] = a * u, t[9] = i * h - r, t[2] = r * h - i, t[6] = s * u, t[10] = n * h + e;
    }
    return t[3] = 0, t[7] = 0, t[11] = 0, t[12] = 0, t[13] = 0, t[14] = 0, t[15] = 1, this;
  }
  makeRotationFromQuaternion(e) {
    return this.compose(ee, e, et);
  }
  lookAt(e, t, i) {
    let r = this.elements;
    return en.subVectors(e, t), 0 === en.lengthSq() && (en.z = 1), en.normalize(), ei.crossVectors(i, en), 0 === ei.lengthSq() && (1 === Math.abs(i.z) ? en.x += 1e-4 : en.z += 1e-4, en.normalize(), ei.crossVectors(i, en)), ei.normalize(), er.crossVectors(en, ei), r[0] = ei.x, r[4] = er.x, r[8] = en.x, r[1] = ei.y, r[5] = er.y, r[9] = en.y, r[2] = ei.z, r[6] = er.z, r[10] = en.z, this;
  }
  multiply(e) {
    return this.multiplyMatrices(this, e);
  }
  premultiply(e) {
    return this.multiplyMatrices(e, this);
  }
  multiplyMatrices(e, t) {
    let i = e.elements,
      r = t.elements,
      n = this.elements,
      a = i[0],
      s = i[4],
      o = i[8],
      l = i[12],
      u = i[1],
      h = i[5],
      c = i[9],
      d = i[13],
      p = i[2],
      f = i[6],
      m = i[10],
      g = i[14],
      v = i[3],
      x = i[7],
      _ = i[11],
      y = i[15],
      b = r[0],
      M = r[4],
      w = r[8],
      S = r[12],
      E = r[1],
      T = r[5],
      A = r[9],
      C = r[13],
      R = r[2],
      N = r[6],
      P = r[10],
      L = r[14],
      D = r[3],
      I = r[7],
      U = r[11],
      k = r[15];
    return n[0] = a * b + s * E + o * R + l * D, n[4] = a * M + s * T + o * N + l * I, n[8] = a * w + s * A + o * P + l * U, n[12] = a * S + s * C + o * L + l * k, n[1] = u * b + h * E + c * R + d * D, n[5] = u * M + h * T + c * N + d * I, n[9] = u * w + h * A + c * P + d * U, n[13] = u * S + h * C + c * L + d * k, n[2] = p * b + f * E + m * R + g * D, n[6] = p * M + f * T + m * N + g * I, n[10] = p * w + f * A + m * P + g * U, n[14] = p * S + f * C + m * L + g * k, n[3] = v * b + x * E + _ * R + y * D, n[7] = v * M + x * T + _ * N + y * I, n[11] = v * w + x * A + _ * P + y * U, n[15] = v * S + x * C + _ * L + y * k, this;
  }
  multiplyScalar(e) {
    let t = this.elements;
    return t[0] *= e, t[4] *= e, t[8] *= e, t[12] *= e, t[1] *= e, t[5] *= e, t[9] *= e, t[13] *= e, t[2] *= e, t[6] *= e, t[10] *= e, t[14] *= e, t[3] *= e, t[7] *= e, t[11] *= e, t[15] *= e, this;
  }
  determinant() {
    let e = this.elements,
      t = e[0],
      i = e[4],
      r = e[8],
      n = e[12],
      a = e[1],
      s = e[5],
      o = e[9],
      l = e[13],
      u = e[2],
      h = e[6],
      c = e[10],
      d = e[14],
      p = e[3],
      f = e[7],
      m = e[11],
      g = e[15],
      v = o * d - l * c,
      x = s * d - l * h,
      _ = s * c - o * h,
      y = a * d - l * u,
      b = a * c - o * u,
      M = a * h - s * u;
    return t * (f * v - m * x + g * _) - i * (p * v - m * y + g * b) + r * (p * x - f * y + g * M) - n * (p * _ - f * b + m * M);
  }
  determinantAffine() {
    let e = this.elements,
      t = e[0],
      i = e[4],
      r = e[8],
      n = e[1],
      a = e[5],
      s = e[9],
      o = e[2],
      l = e[6],
      u = e[10];
    return t * (a * u - s * l) - i * (n * u - s * o) + r * (n * l - a * o);
  }
  transpose() {
    let e,
      t = this.elements;
    return e = t[1], t[1] = t[4], t[4] = e, e = t[2], t[2] = t[8], t[8] = e, e = t[6], t[6] = t[9], t[9] = e, e = t[3], t[3] = t[12], t[12] = e, e = t[7], t[7] = t[13], t[13] = e, e = t[11], t[11] = t[14], t[14] = e, this;
  }
  setPosition(e, t, i) {
    let r = this.elements;
    return e.isVector3 ? (r[12] = e.x, r[13] = e.y, r[14] = e.z) : (r[12] = e, r[13] = t, r[14] = i), this;
  }
  invert() {
    let e = this.elements,
      t = e[0],
      i = e[1],
      r = e[2],
      n = e[3],
      a = e[4],
      s = e[5],
      o = e[6],
      l = e[7],
      u = e[8],
      h = e[9],
      c = e[10],
      d = e[11],
      p = e[12],
      f = e[13],
      m = e[14],
      g = e[15],
      v = t * s - i * a,
      x = t * o - r * a,
      _ = t * l - n * a,
      y = i * o - r * s,
      b = i * l - n * s,
      M = r * l - n * o,
      w = u * f - h * p,
      S = u * m - c * p,
      E = u * g - d * p,
      T = h * m - c * f,
      A = h * g - d * f,
      C = c * g - d * m,
      R = v * C - x * A + _ * T + y * E - b * S + M * w;
    if (0 === R) return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
    let N = 1 / R;
    return e[0] = (s * C - o * A + l * T) * N, e[1] = (r * A - i * C - n * T) * N, e[2] = (f * M - m * b + g * y) * N, e[3] = (c * b - h * M - d * y) * N, e[4] = (o * E - a * C - l * S) * N, e[5] = (t * C - r * E + n * S) * N, e[6] = (m * _ - p * M - g * x) * N, e[7] = (u * M - c * _ + d * x) * N, e[8] = (a * A - s * E + l * w) * N, e[9] = (i * E - t * A - n * w) * N, e[10] = (p * b - f * _ + g * v) * N, e[11] = (h * _ - u * b - d * v) * N, e[12] = (s * S - a * T - o * w) * N, e[13] = (t * T - i * S + r * w) * N, e[14] = (f * x - p * y - m * v) * N, e[15] = (u * y - h * x + c * v) * N, this;
  }
  scale(e) {
    let t = this.elements,
      i = e.x,
      r = e.y,
      n = e.z;
    return t[0] *= i, t[4] *= r, t[8] *= n, t[1] *= i, t[5] *= r, t[9] *= n, t[2] *= i, t[6] *= r, t[10] *= n, t[3] *= i, t[7] *= r, t[11] *= n, this;
  }
  getMaxScaleOnAxis() {
    let e = this.elements;
    return Math.sqrt(Math.max(e[0] * e[0] + e[1] * e[1] + e[2] * e[2], e[4] * e[4] + e[5] * e[5] + e[6] * e[6], e[8] * e[8] + e[9] * e[9] + e[10] * e[10]));
  }
  makeTranslation(e, t, i) {
    return e.isVector3 ? this.set(1, 0, 0, e.x, 0, 1, 0, e.y, 0, 0, 1, e.z, 0, 0, 0, 1) : this.set(1, 0, 0, e, 0, 1, 0, t, 0, 0, 1, i, 0, 0, 0, 1), this;
  }
  makeRotationX(e) {
    let t = Math.cos(e),
      i = Math.sin(e);
    return this.set(1, 0, 0, 0, 0, t, -i, 0, 0, i, t, 0, 0, 0, 0, 1), this;
  }
  makeRotationY(e) {
    let t = Math.cos(e),
      i = Math.sin(e);
    return this.set(t, 0, i, 0, 0, 1, 0, 0, -i, 0, t, 0, 0, 0, 0, 1), this;
  }
  makeRotationZ(e) {
    let t = Math.cos(e),
      i = Math.sin(e);
    return this.set(t, -i, 0, 0, i, t, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1), this;
  }
  makeRotationAxis(e, t) {
    let i = Math.cos(t),
      r = Math.sin(t),
      n = 1 - i,
      a = e.x,
      s = e.y,
      o = e.z,
      l = n * a,
      u = n * s;
    return this.set(l * a + i, l * s - r * o, l * o + r * s, 0, l * s + r * o, u * s + i, u * o - r * a, 0, l * o - r * s, u * o + r * a, n * o * o + i, 0, 0, 0, 0, 1), this;
  }
  makeScale(e, t, i) {
    return this.set(e, 0, 0, 0, 0, t, 0, 0, 0, 0, i, 0, 0, 0, 0, 1), this;
  }
  makeShear(e, t, i, r, n, a) {
    return this.set(1, i, n, 0, e, 1, a, 0, t, r, 1, 0, 0, 0, 0, 1), this;
  }
  compose(e, t, i) {
    let r = this.elements,
      n = t._x,
      a = t._y,
      s = t._z,
      o = t._w,
      l = n + n,
      u = a + a,
      h = s + s,
      c = n * l,
      d = n * u,
      p = n * h,
      f = a * u,
      m = a * h,
      g = s * h,
      v = o * l,
      x = o * u,
      _ = o * h,
      y = i.x,
      b = i.y,
      M = i.z;
    return r[0] = (1 - (f + g)) * y, r[1] = (d + _) * y, r[2] = (p - x) * y, r[3] = 0, r[4] = (d - _) * b, r[5] = (1 - (c + g)) * b, r[6] = (m + v) * b, r[7] = 0, r[8] = (p + x) * M, r[9] = (m - v) * M, r[10] = (1 - (c + f)) * M, r[11] = 0, r[12] = e.x, r[13] = e.y, r[14] = e.z, r[15] = 1, this;
  }
  decompose(e, t, i) {
    let r = this.elements;
    e.x = r[12], e.y = r[13], e.z = r[14];
    let n = this.determinantAffine();
    if (0 === n) return i.set(1, 1, 1), t.identity(), this;
    let a = J.set(r[0], r[1], r[2]).length(),
      s = J.set(r[4], r[5], r[6]).length(),
      o = J.set(r[8], r[9], r[10]).length();
    n < 0 && (a = -a), Q.copy(this);
    let l = 1 / a,
      u = 1 / s,
      h = 1 / o;
    return Q.elements[0] *= l, Q.elements[1] *= l, Q.elements[2] *= l, Q.elements[4] *= u, Q.elements[5] *= u, Q.elements[6] *= u, Q.elements[8] *= h, Q.elements[9] *= h, Q.elements[10] *= h, t.setFromRotationMatrix(Q), i.x = a, i.y = s, i.z = o, this;
  }
  makePerspective(e, t, i, r, n, a, s = 2e3, o = !1) {
    let l,
      u,
      h = this.elements;
    if (o) l = n / (a - n), u = a * n / (a - n);else if (2e3 === s) l = -(a + n) / (a - n), u = -2 * a * n / (a - n);else if (2001 === s) l = -a / (a - n), u = -a * n / (a - n);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: " + s);
    return h[0] = 2 * n / (t - e), h[4] = 0, h[8] = (t + e) / (t - e), h[12] = 0, h[1] = 0, h[5] = 2 * n / (i - r), h[9] = (i + r) / (i - r), h[13] = 0, h[2] = 0, h[6] = 0, h[10] = l, h[14] = u, h[3] = 0, h[7] = 0, h[11] = -1, h[15] = 0, this;
  }
  makeOrthographic(e, t, i, r, n, a, s = 2e3, o = !1) {
    let l,
      u,
      h = this.elements;
    if (o) l = 1 / (a - n), u = a / (a - n);else if (2e3 === s) l = -2 / (a - n), u = -(a + n) / (a - n);else if (2001 === s) l = -1 / (a - n), u = -n / (a - n);else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: " + s);
    return h[0] = 2 / (t - e), h[4] = 0, h[8] = 0, h[12] = -(t + e) / (t - e), h[1] = 0, h[5] = 2 / (i - r), h[9] = 0, h[13] = -(i + r) / (i - r), h[2] = 0, h[6] = 0, h[10] = l, h[14] = u, h[3] = 0, h[7] = 0, h[11] = 0, h[15] = 1, this;
  }
  equals(e) {
    let t = this.elements,
      i = e.elements;
    for (let e = 0; e < 16; e++) if (t[e] !== i[e]) return !1;
    return !0;
  }
  fromArray(e, t = 0) {
    for (let i = 0; i < 16; i++) this.elements[i] = e[i + t];
    return this;
  }
  toArray(e = [], t = 0) {
    let i = this.elements;
    return e[t] = i[0], e[t + 1] = i[1], e[t + 2] = i[2], e[t + 3] = i[3], e[t + 4] = i[4], e[t + 5] = i[5], e[t + 6] = i[6], e[t + 7] = i[7], e[t + 8] = i[8], e[t + 9] = i[9], e[t + 10] = i[10], e[t + 11] = i[11], e[t + 12] = i[12], e[t + 13] = i[13], e[t + 14] = i[14], e[t + 15] = i[15], e;
  }
}
let J = new N(),
  Q = new K(),
  ee = new N(0, 0, 0),
  et = new N(1, 1, 1),
  ei = new N(),
  er = new N(),
  en = new N(),
  ea = new K(),
  es = new R();
class eo {
  constructor(e = 0, t = 0, i = 0, r = eo.DEFAULT_ORDER) {
    this.isEuler = !0, this._x = e, this._y = t, this._z = i, this._order = r;
  }
  get x() {
    return this._x;
  }
  set x(e) {
    this._x = e, this._onChangeCallback();
  }
  get y() {
    return this._y;
  }
  set y(e) {
    this._y = e, this._onChangeCallback();
  }
  get z() {
    return this._z;
  }
  set z(e) {
    this._z = e, this._onChangeCallback();
  }
  get order() {
    return this._order;
  }
  set order(e) {
    this._order = e, this._onChangeCallback();
  }
  set(e, t, i, r = this._order) {
    return this._x = e, this._y = t, this._z = i, this._order = r, this._onChangeCallback(), this;
  }
  clone() {
    return new this.constructor(this._x, this._y, this._z, this._order);
  }
  copy(e) {
    return this._x = e._x, this._y = e._y, this._z = e._z, this._order = e._order, this._onChangeCallback(), this;
  }
  setFromRotationMatrix(e, t = this._order, i = !0) {
    let r = e.elements,
      n = r[0],
      a = r[4],
      s = r[8],
      o = r[1],
      l = r[5],
      u = r[9],
      h = r[2],
      c = r[6],
      d = r[10];
    switch (t) {
      case "XYZ":
        this._y = Math.asin(T(s, -1, 1)), .9999999 > Math.abs(s) ? (this._x = Math.atan2(-u, d), this._z = Math.atan2(-a, n)) : (this._x = Math.atan2(c, l), this._z = 0);
        break;
      case "YXZ":
        this._x = Math.asin(-T(u, -1, 1)), .9999999 > Math.abs(u) ? (this._y = Math.atan2(s, d), this._z = Math.atan2(o, l)) : (this._y = Math.atan2(-h, n), this._z = 0);
        break;
      case "ZXY":
        this._x = Math.asin(T(c, -1, 1)), .9999999 > Math.abs(c) ? (this._y = Math.atan2(-h, d), this._z = Math.atan2(-a, l)) : (this._y = 0, this._z = Math.atan2(o, n));
        break;
      case "ZYX":
        this._y = Math.asin(-T(h, -1, 1)), .9999999 > Math.abs(h) ? (this._x = Math.atan2(c, d), this._z = Math.atan2(o, n)) : (this._x = 0, this._z = Math.atan2(-a, l));
        break;
      case "YZX":
        this._z = Math.asin(T(o, -1, 1)), .9999999 > Math.abs(o) ? (this._x = Math.atan2(-u, l), this._y = Math.atan2(-h, n)) : (this._x = 0, this._y = Math.atan2(s, d));
        break;
      case "XZY":
        this._z = Math.asin(-T(a, -1, 1)), .9999999 > Math.abs(a) ? (this._x = Math.atan2(c, l), this._y = Math.atan2(s, n)) : (this._x = Math.atan2(-u, d), this._y = 0);
        break;
      default:
        v("Euler: .setFromRotationMatrix() encountered an unknown order: " + t);
    }
    return this._order = t, !0 === i && this._onChangeCallback(), this;
  }
  setFromQuaternion(e, t, i) {
    return ea.makeRotationFromQuaternion(e), this.setFromRotationMatrix(ea, t, i);
  }
  setFromVector3(e, t = this._order) {
    return this.set(e.x, e.y, e.z, t);
  }
  reorder(e) {
    return es.setFromEuler(this), this.setFromQuaternion(es, e);
  }
  equals(e) {
    return e._x === this._x && e._y === this._y && e._z === this._z && e._order === this._order;
  }
  fromArray(e) {
    return this._x = e[0], this._y = e[1], this._z = e[2], void 0 !== e[3] && (this._order = e[3]), this._onChangeCallback(), this;
  }
  toArray(e = [], t = 0) {
    return e[t] = this._x, e[t + 1] = this._y, e[t + 2] = this._z, e[t + 3] = this._order, e;
  }
  _onChange(e) {
    return this._onChangeCallback = e, this;
  }
  _onChangeCallback() {}
  *[Symbol.iterator]() {
    yield this._x, yield this._y, yield this._z, yield this._order;
  }
}
eo.DEFAULT_ORDER = "XYZ";
class el {
  constructor() {
    this.mask = 1;
  }
  set(e) {
    this.mask = 1 << e >>> 0;
  }
  enable(e) {
    this.mask |= 1 << e;
  }
  enableAll() {
    this.mask = -1;
  }
  toggle(e) {
    this.mask ^= 1 << e;
  }
  disable(e) {
    this.mask &= ~(1 << e);
  }
  disableAll() {
    this.mask = 0;
  }
  test(e) {
    return (this.mask & e.mask) != 0;
  }
  isEnabled(e) {
    return (this.mask & 1 << e) != 0;
  }
}
let eu = 0,
  eh = new N(),
  ec = new R(),
  ed = new K(),
  ep = new N(),
  ef = new N(),
  em = new N(),
  eg = new R(),
  ev = new N(1, 0, 0),
  ex = new N(0, 1, 0),
  e_ = new N(0, 0, 1),
  ey = {
    type: "added"
  },
  eb = {
    type: "removed"
  },
  eM = {
    type: "childadded",
    child: null
  },
  ew = {
    type: "childremoved",
    child: null
  };
class eS extends b {
  constructor() {
    super(), this.isObject3D = !0, Object.defineProperty(this, "id", {
      value: eu++
    }), this.uuid = E(), this.name = "", this.type = "Object3D", this.parent = null, this.children = [], this.up = eS.DEFAULT_UP.clone();
    let e = new N(),
      t = new eo(),
      i = new R(),
      r = new N(1, 1, 1);
    t._onChange(function () {
      i.setFromEuler(t, !1);
    }), i._onChange(function () {
      t.setFromQuaternion(i, void 0, !1);
    }), Object.defineProperties(this, {
      position: {
        configurable: !0,
        enumerable: !0,
        value: e
      },
      rotation: {
        configurable: !0,
        enumerable: !0,
        value: t
      },
      quaternion: {
        configurable: !0,
        enumerable: !0,
        value: i
      },
      scale: {
        configurable: !0,
        enumerable: !0,
        value: r
      },
      modelViewMatrix: {
        value: new K()
      },
      normalMatrix: {
        value: new D()
      }
    }), this.matrix = new K(), this.matrixWorld = new K(), this.matrixAutoUpdate = eS.DEFAULT_MATRIX_AUTO_UPDATE, this.matrixWorldAutoUpdate = eS.DEFAULT_MATRIX_WORLD_AUTO_UPDATE, this.matrixWorldNeedsUpdate = !1, this.layers = new el(), this.visible = !0, this.castShadow = !1, this.receiveShadow = !1, this.frustumCulled = !0, this.renderOrder = 0, this.animations = [], this.customDepthMaterial = void 0, this.customDistanceMaterial = void 0, this.static = !1, this.userData = {}, this.pivot = null;
  }
  onBeforeShadow() {}
  onAfterShadow() {}
  onBeforeRender() {}
  onAfterRender() {}
  applyMatrix4(e) {
    this.matrixAutoUpdate && this.updateMatrix(), this.matrix.premultiply(e), this.matrix.decompose(this.position, this.quaternion, this.scale), null !== this.pivot && this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot);
  }
  applyQuaternion(e) {
    return this.quaternion.premultiply(e), this;
  }
  setRotationFromAxisAngle(e, t) {
    this.quaternion.setFromAxisAngle(e, t);
  }
  setRotationFromEuler(e) {
    this.quaternion.setFromEuler(e, !0);
  }
  setRotationFromMatrix(e) {
    this.quaternion.setFromRotationMatrix(e);
  }
  setRotationFromQuaternion(e) {
    this.quaternion.copy(e);
  }
  rotateOnAxis(e, t) {
    return ec.setFromAxisAngle(e, t), this.quaternion.multiply(ec), this;
  }
  rotateOnWorldAxis(e, t) {
    return ec.setFromAxisAngle(e, t), this.quaternion.premultiply(ec), this;
  }
  rotateX(e) {
    return this.rotateOnAxis(ev, e);
  }
  rotateY(e) {
    return this.rotateOnAxis(ex, e);
  }
  rotateZ(e) {
    return this.rotateOnAxis(e_, e);
  }
  translateOnAxis(e, t) {
    return eh.copy(e).applyQuaternion(this.quaternion), this.position.add(eh.multiplyScalar(t)), this;
  }
  translateX(e) {
    return this.translateOnAxis(ev, e);
  }
  translateY(e) {
    return this.translateOnAxis(ex, e);
  }
  translateZ(e) {
    return this.translateOnAxis(e_, e);
  }
  localToWorld(e) {
    return this.updateWorldMatrix(!0, !1), e.applyMatrix4(this.matrixWorld);
  }
  worldToLocal(e) {
    return this.updateWorldMatrix(!0, !1), e.applyMatrix4(ed.copy(this.matrixWorld).invert());
  }
  lookAt(e, t, i) {
    e.isVector3 ? ep.copy(e) : ep.set(e, t, i);
    let r = this.parent;
    this.updateWorldMatrix(!0, !1), ef.setFromMatrixPosition(this.matrixWorld), this.isCamera || this.isLight ? ed.lookAt(ef, ep, this.up) : ed.lookAt(ep, ef, this.up), this.quaternion.setFromRotationMatrix(ed), r && (ed.extractRotation(r.matrixWorld), ec.setFromRotationMatrix(ed), this.quaternion.premultiply(ec.invert()));
  }
  add(e) {
    if (arguments.length > 1) {
      for (let e = 0; e < arguments.length; e++) this.add(arguments[e]);
      return this;
    }
    return e === this ? x("Object3D.add: object can't be added as a child of itself.", e) : e && e.isObject3D ? (e.removeFromParent(), e.parent = this, this.children.push(e), e.dispatchEvent(ey), eM.child = e, this.dispatchEvent(eM), eM.child = null) : x("Object3D.add: object not an instance of THREE.Object3D.", e), this;
  }
  remove(e) {
    if (arguments.length > 1) {
      for (let e = 0; e < arguments.length; e++) this.remove(arguments[e]);
      return this;
    }
    let t = this.children.indexOf(e);
    return -1 !== t && (e.parent = null, this.children.splice(t, 1), e.dispatchEvent(eb), ew.child = e, this.dispatchEvent(ew), ew.child = null), this;
  }
  removeFromParent() {
    let e = this.parent;
    return null !== e && e.remove(this), this;
  }
  clear() {
    return this.remove(...this.children);
  }
  attach(e) {
    return this.updateWorldMatrix(!0, !1), ed.copy(this.matrixWorld).invert(), null !== e.parent && (e.parent.updateWorldMatrix(!0, !1), ed.multiply(e.parent.matrixWorld)), e.applyMatrix4(ed), e.removeFromParent(), e.parent = this, this.children.push(e), e.updateWorldMatrix(!1, !0), e.dispatchEvent(ey), eM.child = e, this.dispatchEvent(eM), eM.child = null, this;
  }
  getObjectById(e) {
    return this.getObjectByProperty("id", e);
  }
  getObjectByName(e) {
    return this.getObjectByProperty("name", e);
  }
  getObjectByProperty(e, t) {
    if (this[e] === t) return this;
    for (let i = 0, r = this.children.length; i < r; i++) {
      let r = this.children[i].getObjectByProperty(e, t);
      if (void 0 !== r) return r;
    }
  }
  getObjectsByProperty(e, t, i = []) {
    this[e] === t && i.push(this);
    let r = this.children;
    for (let n = 0, a = r.length; n < a; n++) r[n].getObjectsByProperty(e, t, i);
    return i;
  }
  getWorldPosition(e) {
    return this.updateWorldMatrix(!0, !1), e.setFromMatrixPosition(this.matrixWorld);
  }
  getWorldQuaternion(e) {
    return this.updateWorldMatrix(!0, !1), this.matrixWorld.decompose(ef, e, em), e;
  }
  getWorldScale(e) {
    return this.updateWorldMatrix(!0, !1), this.matrixWorld.decompose(ef, eg, e), e;
  }
  getWorldDirection(e) {
    this.updateWorldMatrix(!0, !1);
    let t = this.matrixWorld.elements;
    return e.set(t[8], t[9], t[10]).normalize();
  }
  raycast() {}
  intersectsFrustum() {
    return !0;
  }
  traverse(e) {
    e(this);
    let t = this.children;
    for (let i = 0, r = t.length; i < r; i++) t[i].traverse(e);
  }
  traverseVisible(e) {
    if (!1 === this.visible) return;
    e(this);
    let t = this.children;
    for (let i = 0, r = t.length; i < r; i++) t[i].traverseVisible(e);
  }
  traverseAncestors(e) {
    let t = this.parent;
    null !== t && (e(t), t.traverseAncestors(e));
  }
  updateMatrix() {
    this.matrix.compose(this.position, this.quaternion, this.scale);
    let e = this.pivot;
    if (null !== e) {
      let t = e.x,
        i = e.y,
        r = e.z,
        n = this.matrix.elements;
      n[12] += t - n[0] * t - n[4] * i - n[8] * r, n[13] += i - n[1] * t - n[5] * i - n[9] * r, n[14] += r - n[2] * t - n[6] * i - n[10] * r;
    }
    this.matrixWorldNeedsUpdate = !0;
  }
  updateMatrixWorld(e) {
    this.matrixAutoUpdate && this.updateMatrix(), (this.matrixWorldNeedsUpdate || e) && (!0 === this.matrixWorldAutoUpdate && (null === this.parent ? this.matrixWorld.copy(this.matrix) : this.matrixWorld.multiplyMatrices(this.parent.matrixWorld, this.matrix)), this.matrixWorldNeedsUpdate = !1, e = !0);
    let t = this.children;
    for (let i = 0, r = t.length; i < r; i++) t[i].updateMatrixWorld(e);
  }
  updateWorldMatrix(e, t, i = !1) {
    let r = this.parent;
    if (!0 === e && null !== r && r.updateWorldMatrix(!0, !1), this.matrixAutoUpdate && this.updateMatrix(), (this.matrixWorldNeedsUpdate || i) && (!0 === this.matrixWorldAutoUpdate && (null === this.parent ? this.matrixWorld.copy(this.matrix) : this.matrixWorld.multiplyMatrices(this.parent.matrixWorld, this.matrix)), this.matrixWorldNeedsUpdate = !1, i = !0), !0 === t) {
      let e = this.children;
      for (let t = 0, r = e.length; t < r; t++) e[t].updateWorldMatrix(!1, !0, i);
    }
  }
  toJSON(e) {
    let t = void 0 === e || "string" == typeof e,
      i = {};
    t && (e = {
      geometries: {},
      materials: {},
      textures: {},
      images: {},
      shapes: {},
      skeletons: {},
      animations: {},
      nodes: {}
    }, i.metadata = {
      version: 4.7,
      type: "Object",
      generator: "Object3D.toJSON"
    });
    let r = {};
    function n(t, i) {
      return void 0 === t[i.uuid] && (t[i.uuid] = i.toJSON(e)), i.uuid;
    }
    if (r.uuid = this.uuid, r.type = this.type, r.name = this.name, r.castShadow = this.castShadow, r.receiveShadow = this.receiveShadow, r.visible = this.visible, r.frustumCulled = this.frustumCulled, r.renderOrder = this.renderOrder, r.static = this.static, r.matrixAutoUpdate = this.matrixAutoUpdate, Object.keys(this.userData).length > 0 && (r.userData = this.userData), r.layers = this.layers.mask, r.matrix = this.matrix.toArray(), r.up = this.up.toArray(), null !== this.pivot && (r.pivot = this.pivot.toArray()), void 0 !== this.morphTargetDictionary && (r.morphTargetDictionary = Object.assign({}, this.morphTargetDictionary)), void 0 !== this.morphTargetInfluences && (r.morphTargetInfluences = this.morphTargetInfluences.slice()), this.isInstancedMesh && (r.type = "InstancedMesh", r.count = this.count, r.instanceMatrix = this.instanceMatrix.toJSON(), null !== this.instanceColor && (r.instanceColor = this.instanceColor.toJSON())), this.isBatchedMesh && (r.type = "BatchedMesh", r.perObjectFrustumCulled = this.perObjectFrustumCulled, r.sortObjects = this.sortObjects, r.drawRanges = this._drawRanges, r.reservedRanges = this._reservedRanges, r.geometryInfo = this._geometryInfo.map(e => ({
      ...e,
      boundingBox: e.boundingBox ? e.boundingBox.toJSON() : void 0,
      boundingSphere: e.boundingSphere ? e.boundingSphere.toJSON() : void 0
    })), r.instanceInfo = this._instanceInfo.map(e => ({
      ...e
    })), r.availableInstanceIds = this._availableInstanceIds.slice(), r.availableGeometryIds = this._availableGeometryIds.slice(), r.nextIndexStart = this._nextIndexStart, r.nextVertexStart = this._nextVertexStart, r.geometryCount = this._geometryCount, r.maxInstanceCount = this._maxInstanceCount, r.maxVertexCount = this._maxVertexCount, r.maxIndexCount = this._maxIndexCount, r.geometryInitialized = this._geometryInitialized, r.matricesTexture = this._matricesTexture.toJSON(e), r.indirectTexture = this._indirectTexture.toJSON(e), null !== this._colorsTexture && (r.colorsTexture = this._colorsTexture.toJSON(e)), null !== this.boundingSphere && (r.boundingSphere = this.boundingSphere.toJSON()), null !== this.boundingBox && (r.boundingBox = this.boundingBox.toJSON())), this.isScene) this.background && (this.background.isColor ? r.background = this.background.toJSON() : this.background.isTexture && (r.background = this.background.toJSON(e).uuid)), this.environment && this.environment.isTexture && !0 !== this.environment.isRenderTargetTexture && (r.environment = this.environment.toJSON(e).uuid);else if (this.isMesh || this.isLine || this.isPoints) {
      r.geometry = n(e.geometries, this.geometry);
      let t = this.geometry.parameters;
      if (void 0 !== t && void 0 !== t.shapes) {
        let i = t.shapes;
        if (Array.isArray(i)) for (let t = 0, r = i.length; t < r; t++) {
          let r = i[t];
          n(e.shapes, r);
        } else n(e.shapes, i);
      }
    }
    if (this.isSkinnedMesh && (r.bindMode = this.bindMode, r.bindMatrix = this.bindMatrix.toArray(), void 0 !== this.skeleton && (n(e.skeletons, this.skeleton), r.skeleton = this.skeleton.uuid)), void 0 !== this.material) if (Array.isArray(this.material)) {
      let t = [];
      for (let i = 0, r = this.material.length; i < r; i++) t.push(n(e.materials, this.material[i]));
      r.material = t;
    } else r.material = n(e.materials, this.material);
    if (this.children.length > 0) {
      r.children = [];
      for (let t = 0; t < this.children.length; t++) r.children.push(this.children[t].toJSON(e).object);
    }
    if (this.animations.length > 0) {
      r.animations = [];
      for (let t = 0; t < this.animations.length; t++) {
        let i = this.animations[t];
        r.animations.push(n(e.animations, i));
      }
    }
    if (t) {
      let t = a(e.geometries),
        r = a(e.materials),
        n = a(e.textures),
        s = a(e.images),
        o = a(e.shapes),
        l = a(e.skeletons),
        u = a(e.animations),
        h = a(e.nodes);
      t.length > 0 && (i.geometries = t), r.length > 0 && (i.materials = r), n.length > 0 && (i.textures = n), s.length > 0 && (i.images = s), o.length > 0 && (i.shapes = o), l.length > 0 && (i.skeletons = l), u.length > 0 && (i.animations = u), h.length > 0 && (i.nodes = h);
    }
    return i.object = r, i;
    function a(e) {
      let t = [];
      for (let i in e) {
        let r = e[i];
        delete r.metadata, t.push(r);
      }
      return t;
    }
  }
  clone(e) {
    return new this.constructor().copy(this, e);
  }
  copy(e, t = !0) {
    if (this.name = e.name, this.up.copy(e.up), this.position.copy(e.position), this.rotation.order = e.rotation.order, this.quaternion.copy(e.quaternion), this.scale.copy(e.scale), this.pivot = null !== e.pivot ? e.pivot.clone() : null, this.matrix.copy(e.matrix), this.matrixWorld.copy(e.matrixWorld), this.matrixAutoUpdate = e.matrixAutoUpdate, this.matrixWorldAutoUpdate = e.matrixWorldAutoUpdate, this.matrixWorldNeedsUpdate = e.matrixWorldNeedsUpdate, this.layers.mask = e.layers.mask, this.visible = e.visible, this.castShadow = e.castShadow, this.receiveShadow = e.receiveShadow, this.frustumCulled = e.frustumCulled, this.renderOrder = e.renderOrder, this.static = e.static, this.animations = e.animations.slice(), this.userData = JSON.parse(JSON.stringify(e.userData)), !0 === t) for (let t = 0; t < e.children.length; t++) {
      let i = e.children[t];
      this.add(i.clone());
    }
    return this;
  }
  dispose() {
    this.dispatchEvent({
      type: "dispose"
    });
  }
}
eS.DEFAULT_UP = new N(0, 1, 0), eS.DEFAULT_MATRIX_AUTO_UPDATE = !0, eS.DEFAULT_MATRIX_WORLD_AUTO_UPDATE = !0;
class eE extends eS {
  constructor() {
    super(), this.isGroup = !0, this.type = "Group";
  }
}
let eT = {
  type: "move"
};
class eA {
  constructor() {
    this._targetRay = null, this._grip = null, this._hand = null;
  }
  getHandSpace() {
    return null === this._hand && (this._hand = new eE(), this._hand.matrixAutoUpdate = !1, this._hand.visible = !1, this._hand.joints = {}, this._hand.inputState = {
      pinching: !1
    }), this._hand;
  }
  getTargetRaySpace() {
    return null === this._targetRay && (this._targetRay = new eE(), this._targetRay.matrixAutoUpdate = !1, this._targetRay.visible = !1, this._targetRay.hasLinearVelocity = !1, this._targetRay.linearVelocity = new N(), this._targetRay.hasAngularVelocity = !1, this._targetRay.angularVelocity = new N()), this._targetRay;
  }
  getGripSpace() {
    return null === this._grip && (this._grip = new eE(), this._grip.matrixAutoUpdate = !1, this._grip.visible = !1, this._grip.hasLinearVelocity = !1, this._grip.linearVelocity = new N(), this._grip.hasAngularVelocity = !1, this._grip.angularVelocity = new N(), this._grip.eventsEnabled = !1), this._grip;
  }
  dispatchEvent(e) {
    return null !== this._targetRay && this._targetRay.dispatchEvent(e), null !== this._grip && this._grip.dispatchEvent(e), null !== this._hand && this._hand.dispatchEvent(e), this;
  }
  connect(e) {
    if (e && e.hand) {
      let t = this._hand;
      if (t) for (let i of e.hand.values()) this._getHandJoint(t, i);
    }
    return this.dispatchEvent({
      type: "connected",
      data: e
    }), this;
  }
  disconnect(e) {
    return this.dispatchEvent({
      type: "disconnected",
      data: e
    }), null !== this._targetRay && (this._targetRay.visible = !1), null !== this._grip && (this._grip.visible = !1), null !== this._hand && (this._hand.visible = !1), this;
  }
  update(e, t, i) {
    let r = null,
      n = null,
      a = null,
      s = this._targetRay,
      o = this._grip,
      l = this._hand;
    if (e && "visible-blurred" !== t.session.visibilityState) {
      if (l && e.hand) {
        for (let r of (a = !0, e.hand.values())) {
          let e = t.getJointPose(r, i),
            n = this._getHandJoint(l, r);
          null !== e && (n.matrix.fromArray(e.transform.matrix), n.matrix.decompose(n.position, n.quaternion, n.scale), n.matrixWorldNeedsUpdate = !0, n.jointRadius = e.radius), n.visible = null !== e;
        }
        let r = l.joints["index-finger-tip"],
          n = l.joints["thumb-tip"],
          s = r.position.distanceTo(n.position);
        l.inputState.pinching && s > .025 ? (l.inputState.pinching = !1, this.dispatchEvent({
          type: "pinchend",
          handedness: e.handedness,
          target: this
        })) : !l.inputState.pinching && s <= .015 && (l.inputState.pinching = !0, this.dispatchEvent({
          type: "pinchstart",
          handedness: e.handedness,
          target: this
        }));
      } else null !== o && e.gripSpace && null !== (n = t.getPose(e.gripSpace, i)) && (o.matrix.fromArray(n.transform.matrix), o.matrix.decompose(o.position, o.quaternion, o.scale), o.matrixWorldNeedsUpdate = !0, n.linearVelocity ? (o.hasLinearVelocity = !0, o.linearVelocity.copy(n.linearVelocity)) : o.hasLinearVelocity = !1, n.angularVelocity ? (o.hasAngularVelocity = !0, o.angularVelocity.copy(n.angularVelocity)) : o.hasAngularVelocity = !1, o.eventsEnabled && o.dispatchEvent({
        type: "gripUpdated",
        data: e,
        target: this
      }));
      null !== s && (null === (r = t.getPose(e.targetRaySpace, i)) && null !== n && (r = n), null !== r && (s.matrix.fromArray(r.transform.matrix), s.matrix.decompose(s.position, s.quaternion, s.scale), s.matrixWorldNeedsUpdate = !0, r.linearVelocity ? (s.hasLinearVelocity = !0, s.linearVelocity.copy(r.linearVelocity)) : s.hasLinearVelocity = !1, r.angularVelocity ? (s.hasAngularVelocity = !0, s.angularVelocity.copy(r.angularVelocity)) : s.hasAngularVelocity = !1, this.dispatchEvent(eT)));
    }
    return null !== s && (s.visible = null !== r), null !== o && (o.visible = null !== n), null !== l && (l.visible = null !== a), this;
  }
  _getHandJoint(e, t) {
    if (void 0 === e.joints[t.jointName]) {
      let i = new eE();
      i.matrixAutoUpdate = !1, i.visible = !1, e.joints[t.jointName] = i, e.add(i);
    }
    return e.joints[t.jointName];
  }
}
let eC = {
    aliceblue: 0xf0f8ff,
    antiquewhite: 0xfaebd7,
    aqua: 65535,
    aquamarine: 8388564,
    azure: 0xf0ffff,
    beige: 0xf5f5dc,
    bisque: 0xffe4c4,
    black: 0,
    blanchedalmond: 0xffebcd,
    blue: 255,
    blueviolet: 9055202,
    brown: 0xa52a2a,
    burlywood: 0xdeb887,
    cadetblue: 6266528,
    chartreuse: 8388352,
    chocolate: 0xd2691e,
    coral: 0xff7f50,
    cornflowerblue: 6591981,
    cornsilk: 0xfff8dc,
    crimson: 0xdc143c,
    cyan: 65535,
    darkblue: 139,
    darkcyan: 35723,
    darkgoldenrod: 0xb8860b,
    darkgray: 0xa9a9a9,
    darkgreen: 25600,
    darkgrey: 0xa9a9a9,
    darkkhaki: 0xbdb76b,
    darkmagenta: 9109643,
    darkolivegreen: 5597999,
    darkorange: 0xff8c00,
    darkorchid: 0x9932cc,
    darkred: 9109504,
    darksalmon: 0xe9967a,
    darkseagreen: 9419919,
    darkslateblue: 4734347,
    darkslategray: 3100495,
    darkslategrey: 3100495,
    darkturquoise: 52945,
    darkviolet: 9699539,
    deeppink: 0xff1493,
    deepskyblue: 49151,
    dimgray: 6908265,
    dimgrey: 6908265,
    dodgerblue: 2003199,
    firebrick: 0xb22222,
    floralwhite: 0xfffaf0,
    forestgreen: 2263842,
    fuchsia: 0xff00ff,
    gainsboro: 0xdcdcdc,
    ghostwhite: 0xf8f8ff,
    gold: 0xffd700,
    goldenrod: 0xdaa520,
    gray: 8421504,
    green: 32768,
    greenyellow: 0xadff2f,
    grey: 8421504,
    honeydew: 0xf0fff0,
    hotpink: 0xff69b4,
    indianred: 0xcd5c5c,
    indigo: 4915330,
    ivory: 0xfffff0,
    khaki: 0xf0e68c,
    lavender: 0xe6e6fa,
    lavenderblush: 0xfff0f5,
    lawngreen: 8190976,
    lemonchiffon: 0xfffacd,
    lightblue: 0xadd8e6,
    lightcoral: 0xf08080,
    lightcyan: 0xe0ffff,
    lightgoldenrodyellow: 0xfafad2,
    lightgray: 0xd3d3d3,
    lightgreen: 9498256,
    lightgrey: 0xd3d3d3,
    lightpink: 0xffb6c1,
    lightsalmon: 0xffa07a,
    lightseagreen: 2142890,
    lightskyblue: 8900346,
    lightslategray: 7833753,
    lightslategrey: 7833753,
    lightsteelblue: 0xb0c4de,
    lightyellow: 0xffffe0,
    lime: 65280,
    limegreen: 3329330,
    linen: 0xfaf0e6,
    magenta: 0xff00ff,
    maroon: 8388608,
    mediumaquamarine: 6737322,
    mediumblue: 205,
    mediumorchid: 0xba55d3,
    mediumpurple: 9662683,
    mediumseagreen: 3978097,
    mediumslateblue: 8087790,
    mediumspringgreen: 64154,
    mediumturquoise: 4772300,
    mediumvioletred: 0xc71585,
    midnightblue: 1644912,
    mintcream: 0xf5fffa,
    mistyrose: 0xffe4e1,
    moccasin: 0xffe4b5,
    navajowhite: 0xffdead,
    navy: 128,
    oldlace: 0xfdf5e6,
    olive: 8421376,
    olivedrab: 7048739,
    orange: 0xffa500,
    orangered: 0xff4500,
    orchid: 0xda70d6,
    palegoldenrod: 0xeee8aa,
    palegreen: 0x98fb98,
    paleturquoise: 0xafeeee,
    palevioletred: 0xdb7093,
    papayawhip: 0xffefd5,
    peachpuff: 0xffdab9,
    peru: 0xcd853f,
    pink: 0xffc0cb,
    plum: 0xdda0dd,
    powderblue: 0xb0e0e6,
    purple: 8388736,
    rebeccapurple: 6697881,
    red: 0xff0000,
    rosybrown: 0xbc8f8f,
    royalblue: 4286945,
    saddlebrown: 9127187,
    salmon: 0xfa8072,
    sandybrown: 0xf4a460,
    seagreen: 3050327,
    seashell: 0xfff5ee,
    sienna: 0xa0522d,
    silver: 0xc0c0c0,
    skyblue: 8900331,
    slateblue: 6970061,
    slategray: 7372944,
    slategrey: 7372944,
    snow: 0xfffafa,
    springgreen: 65407,
    steelblue: 4620980,
    tan: 0xd2b48c,
    teal: 32896,
    thistle: 0xd8bfd8,
    tomato: 0xff6347,
    turquoise: 4251856,
    violet: 0xee82ee,
    wheat: 0xf5deb3,
    white: 0xffffff,
    whitesmoke: 0xf5f5f5,
    yellow: 0xffff00,
    yellowgreen: 0x9acd32
  },
  eR = {
    h: 0,
    s: 0,
    l: 0
  },
  eN = {
    h: 0,
    s: 0,
    l: 0
  };
function eP(e, t, i) {
  return (i < 0 && (i += 1), i > 1 && (i -= 1), i < 1 / 6) ? e + (t - e) * 6 * i : i < .5 ? t : i < 2 / 3 ? e + (t - e) * 6 * (2 / 3 - i) : e;
}
class eL {
  constructor(e, t, i) {
    return this.isColor = !0, this.r = 1, this.g = 1, this.b = 1, this.set(e, t, i);
  }
  set(e, t, i) {
    return void 0 === t && void 0 === i ? e && e.isColor ? this.copy(e) : "number" == typeof e ? this.setHex(e) : "string" == typeof e && this.setStyle(e) : this.setRGB(e, t, i), this;
  }
  setScalar(e) {
    return this.r = e, this.g = e, this.b = e, this;
  }
  setHex(e, t = l) {
    return e = Math.floor(e), this.r = (e >> 16 & 255) / 255, this.g = (e >> 8 & 255) / 255, this.b = (255 & e) / 255, F.colorSpaceToWorking(this, t), this;
  }
  setRGB(e, t, i, r = F.workingColorSpace) {
    return this.r = e, this.g = t, this.b = i, F.colorSpaceToWorking(this, r), this;
  }
  setHSL(e, t, i, r = F.workingColorSpace) {
    if (e = (e % 1 + 1) % 1, t = T(t, 0, 1), i = T(i, 0, 1), 0 === t) this.r = this.g = this.b = i;else {
      let r = i <= .5 ? i * (1 + t) : i + t - i * t,
        n = 2 * i - r;
      this.r = eP(n, r, e + 1 / 3), this.g = eP(n, r, e), this.b = eP(n, r, e - 1 / 3);
    }
    return F.colorSpaceToWorking(this, r), this;
  }
  setStyle(e, t = l) {
    let i;
    function r(t) {
      void 0 !== t && 1 > parseFloat(t) && v("Color: Alpha component of " + e + " will be ignored.");
    }
    if (i = /^(\w+)\(([^\)]*)\)/.exec(e)) {
      let n,
        a = i[1],
        s = i[2];
      switch (a) {
        case "rgb":
        case "rgba":
          if (n = /^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(s)) return r(n[4]), this.setRGB(Math.min(255, parseInt(n[1], 10)) / 255, Math.min(255, parseInt(n[2], 10)) / 255, Math.min(255, parseInt(n[3], 10)) / 255, t);
          if (n = /^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(s)) return r(n[4]), this.setRGB(Math.min(100, parseFloat(n[1])) / 100, Math.min(100, parseFloat(n[2])) / 100, Math.min(100, parseFloat(n[3])) / 100, t);
          break;
        case "hsl":
        case "hsla":
          if (n = /^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(s)) return r(n[4]), this.setHSL(parseFloat(n[1]) / 360, parseFloat(n[2]) / 100, parseFloat(n[3]) / 100, t);
          break;
        default:
          v("Color: Unknown color model " + e);
      }
    } else if (i = /^\#([A-Fa-f\d]+)$/.exec(e)) {
      let r = i[1],
        n = r.length;
      if (3 === n) return this.setRGB(parseInt(r.charAt(0), 16) / 15, parseInt(r.charAt(1), 16) / 15, parseInt(r.charAt(2), 16) / 15, t);
      if (6 === n) return this.setHex(parseInt(r, 16), t);
      v("Color: Invalid hex color " + e);
    } else if (e && e.length > 0) return this.setColorName(e, t);
    return this;
  }
  setColorName(e, t = l) {
    let i = eC[e.toLowerCase()];
    return void 0 !== i ? this.setHex(i, t) : v("Color: Unknown color " + e), this;
  }
  clone() {
    return new this.constructor(this.r, this.g, this.b);
  }
  copy(e) {
    return this.r = e.r, this.g = e.g, this.b = e.b, this;
  }
  copySRGBToLinear(e) {
    return this.r = O(e.r), this.g = O(e.g), this.b = O(e.b), this;
  }
  copyLinearToSRGB(e) {
    return this.r = B(e.r), this.g = B(e.g), this.b = B(e.b), this;
  }
  convertSRGBToLinear() {
    return this.copySRGBToLinear(this), this;
  }
  convertLinearToSRGB() {
    return this.copyLinearToSRGB(this), this;
  }
  getHex(e = l) {
    return F.workingToColorSpace(eD.copy(this), e), 65536 * Math.round(T(255 * eD.r, 0, 255)) + 256 * Math.round(T(255 * eD.g, 0, 255)) + Math.round(T(255 * eD.b, 0, 255));
  }
  getHexString(e = l) {
    return ("000000" + this.getHex(e).toString(16)).slice(-6);
  }
  getHSL(e, t = F.workingColorSpace) {
    let i, r;
    F.workingToColorSpace(eD.copy(this), t);
    let n = eD.r,
      a = eD.g,
      s = eD.b,
      o = Math.max(n, a, s),
      l = Math.min(n, a, s),
      u = (l + o) / 2;
    if (l === o) i = 0, r = 0;else {
      let e = o - l;
      switch (r = u <= .5 ? e / (o + l) : e / (2 - o - l), o) {
        case n:
          i = (a - s) / e + 6 * (a < s);
          break;
        case a:
          i = (s - n) / e + 2;
          break;
        case s:
          i = (n - a) / e + 4;
      }
      i /= 6;
    }
    return e.h = i, e.s = r, e.l = u, e;
  }
  getRGB(e, t = F.workingColorSpace) {
    return F.workingToColorSpace(eD.copy(this), t), e.r = eD.r, e.g = eD.g, e.b = eD.b, e;
  }
  getStyle(e = l) {
    F.workingToColorSpace(eD.copy(this), e);
    let t = eD.r,
      i = eD.g,
      r = eD.b;
    return e !== l ? `color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})` : `rgb(${Math.round(255 * t)},${Math.round(255 * i)},${Math.round(255 * r)})`;
  }
  offsetHSL(e, t, i) {
    return this.getHSL(eR), this.setHSL(eR.h + e, eR.s + t, eR.l + i);
  }
  add(e) {
    return this.r += e.r, this.g += e.g, this.b += e.b, this;
  }
  addColors(e, t) {
    return this.r = e.r + t.r, this.g = e.g + t.g, this.b = e.b + t.b, this;
  }
  addScalar(e) {
    return this.r += e, this.g += e, this.b += e, this;
  }
  sub(e) {
    return this.r = Math.max(0, this.r - e.r), this.g = Math.max(0, this.g - e.g), this.b = Math.max(0, this.b - e.b), this;
  }
  multiply(e) {
    return this.r *= e.r, this.g *= e.g, this.b *= e.b, this;
  }
  multiplyScalar(e) {
    return this.r *= e, this.g *= e, this.b *= e, this;
  }
  lerp(e, t) {
    return this.r += (e.r - this.r) * t, this.g += (e.g - this.g) * t, this.b += (e.b - this.b) * t, this;
  }
  lerpColors(e, t, i) {
    return this.r = e.r + (t.r - e.r) * i, this.g = e.g + (t.g - e.g) * i, this.b = e.b + (t.b - e.b) * i, this;
  }
  lerpHSL(e, t) {
    var i, r, n;
    this.getHSL(eR), e.getHSL(eN);
    let a = (i = eR.h, (1 - t) * i + t * eN.h),
      s = (r = eR.s, (1 - t) * r + t * eN.s),
      o = (n = eR.l, (1 - t) * n + t * eN.l);
    return this.setHSL(a, s, o), this;
  }
  setFromVector3(e) {
    return this.r = e.x, this.g = e.y, this.b = e.z, this;
  }
  applyMatrix3(e) {
    let t = this.r,
      i = this.g,
      r = this.b,
      n = e.elements;
    return this.r = n[0] * t + n[3] * i + n[6] * r, this.g = n[1] * t + n[4] * i + n[7] * r, this.b = n[2] * t + n[5] * i + n[8] * r, this;
  }
  equals(e) {
    return e.r === this.r && e.g === this.g && e.b === this.b;
  }
  fromArray(e, t = 0) {
    return this.r = e[t], this.g = e[t + 1], this.b = e[t + 2], this;
  }
  toArray(e = [], t = 0) {
    return e[t] = this.r, e[t + 1] = this.g, e[t + 2] = this.b, e;
  }
  fromBufferAttribute(e, t) {
    return this.r = e.getX(t), this.g = e.getY(t), this.b = e.getZ(t), this;
  }
  toJSON() {
    return this.getHex();
  }
  *[Symbol.iterator]() {
    yield this.r, yield this.g, yield this.b;
  }
}
let eD = new eL();
eL.NAMES = eC;
class eI extends eS {
  constructor() {
    super(), this.isScene = !0, this.type = "Scene", this.background = null, this.environment = null, this.fog = null, this.backgroundBlurriness = 0, this.backgroundIntensity = 1, this.backgroundRotation = new eo(), this.environmentIntensity = 1, this.environmentRotation = new eo(), this.overrideMaterial = null, "u" > typeof __THREE_DEVTOOLS__ && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe", {
      detail: this
    }));
  }
  copy(e, t) {
    return super.copy(e, t), this.background = null !== e.background ? e.background.clone() : null, this.environment = null !== e.environment ? e.environment.clone() : null, this.fog = null !== e.fog ? e.fog.clone() : null, this.backgroundBlurriness = e.backgroundBlurriness, this.backgroundIntensity = e.backgroundIntensity, this.backgroundRotation.copy(e.backgroundRotation), this.environmentIntensity = e.environmentIntensity, this.environmentRotation.copy(e.environmentRotation), this.overrideMaterial = null !== e.overrideMaterial ? e.overrideMaterial.clone() : null, this.matrixAutoUpdate = e.matrixAutoUpdate, this;
  }
  toJSON(e) {
    let t = super.toJSON(e);
    return null !== this.fog && (t.object.fog = this.fog.toJSON()), t.object.backgroundBlurriness = this.backgroundBlurriness, t.object.backgroundIntensity = this.backgroundIntensity, t.object.backgroundRotation = this.backgroundRotation.toArray(), t.object.environmentIntensity = this.environmentIntensity, t.object.environmentRotation = this.environmentRotation.toArray(), t;
  }
}
let eU = new N(),
  ek = new N(),
  eF = new N(),
  eO = new N(),
  eB = new N(),
  ez = new N(),
  ej = new N(),
  eG = new N(),
  eH = new N(),
  eV = new N(),
  eW = new $(),
  eX = new $(),
  e$ = new $();
class eq {
  constructor(e = new N(), t = new N(), i = new N()) {
    this.a = e, this.b = t, this.c = i;
  }
  static getNormal(e, t, i, r) {
    r.subVectors(i, t), eU.subVectors(e, t), r.cross(eU);
    let n = r.lengthSq();
    return n > 0 ? r.multiplyScalar(1 / Math.sqrt(n)) : r.set(0, 0, 0);
  }
  static getBarycoord(e, t, i, r, n) {
    eU.subVectors(r, t), ek.subVectors(i, t), eF.subVectors(e, t);
    let a = eU.dot(eU),
      s = eU.dot(ek),
      o = eU.dot(eF),
      l = ek.dot(ek),
      u = ek.dot(eF),
      h = a * l - s * s;
    if (0 === h) return n.set(0, 0, 0), null;
    let c = 1 / h,
      d = (l * o - s * u) * c,
      p = (a * u - s * o) * c;
    return n.set(1 - d - p, p, d);
  }
  static containsPoint(e, t, i, r) {
    return null !== this.getBarycoord(e, t, i, r, eO) && eO.x >= 0 && eO.y >= 0 && eO.x + eO.y <= 1;
  }
  static getInterpolation(e, t, i, r, n, a, s, o) {
    return null === this.getBarycoord(e, t, i, r, eO) ? (o.x = 0, o.y = 0, "z" in o && (o.z = 0), "w" in o && (o.w = 0), null) : (o.setScalar(0), o.addScaledVector(n, eO.x), o.addScaledVector(a, eO.y), o.addScaledVector(s, eO.z), o);
  }
  static getInterpolatedAttribute(e, t, i, r, n, a) {
    return eW.setScalar(0), eX.setScalar(0), e$.setScalar(0), eW.fromBufferAttribute(e, t), eX.fromBufferAttribute(e, i), e$.fromBufferAttribute(e, r), a.setScalar(0), a.addScaledVector(eW, n.x), a.addScaledVector(eX, n.y), a.addScaledVector(e$, n.z), a;
  }
  static isFrontFacing(e, t, i, r) {
    return eU.subVectors(i, t), ek.subVectors(e, t), 0 > eU.cross(ek).dot(r);
  }
  set(e, t, i) {
    return this.a.copy(e), this.b.copy(t), this.c.copy(i), this;
  }
  setFromPointsAndIndices(e, t, i, r) {
    return this.a.copy(e[t]), this.b.copy(e[i]), this.c.copy(e[r]), this;
  }
  setFromAttributeAndIndices(e, t, i, r) {
    return this.a.fromBufferAttribute(e, t), this.b.fromBufferAttribute(e, i), this.c.fromBufferAttribute(e, r), this;
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(e) {
    return this.a.copy(e.a), this.b.copy(e.b), this.c.copy(e.c), this;
  }
  getArea() {
    return eU.subVectors(this.c, this.b), ek.subVectors(this.a, this.b), .5 * eU.cross(ek).length();
  }
  getMidpoint(e) {
    return e.addVectors(this.a, this.b).add(this.c).multiplyScalar(1 / 3);
  }
  getNormal(e) {
    return eq.getNormal(this.a, this.b, this.c, e);
  }
  getPlane(e) {
    return e.setFromCoplanarPoints(this.a, this.b, this.c);
  }
  getBarycoord(e, t) {
    return eq.getBarycoord(e, this.a, this.b, this.c, t);
  }
  getInterpolation(e, t, i, r, n) {
    return eq.getInterpolation(e, this.a, this.b, this.c, t, i, r, n);
  }
  containsPoint(e) {
    return eq.containsPoint(e, this.a, this.b, this.c);
  }
  isFrontFacing(e) {
    return eq.isFrontFacing(this.a, this.b, this.c, e);
  }
  intersectsBox(e) {
    return e.intersectsTriangle(this);
  }
  closestPointToPoint(e, t) {
    let i,
      r,
      n = this.a,
      a = this.b,
      s = this.c;
    eB.subVectors(a, n), ez.subVectors(s, n), eG.subVectors(e, n);
    let o = eB.dot(eG),
      l = ez.dot(eG);
    if (o <= 0 && l <= 0) return t.copy(n);
    eH.subVectors(e, a);
    let u = eB.dot(eH),
      h = ez.dot(eH);
    if (u >= 0 && h <= u) return t.copy(a);
    let c = o * h - u * l;
    if (c <= 0 && o >= 0 && u <= 0 && o - u > 0) return i = o / (o - u), t.copy(n).addScaledVector(eB, i);
    eV.subVectors(e, s);
    let d = eB.dot(eV),
      p = ez.dot(eV);
    if (p >= 0 && d <= p) return t.copy(s);
    let f = d * l - o * p;
    if (f <= 0 && l >= 0 && p <= 0) return r = l / (l - p), t.copy(n).addScaledVector(ez, r);
    let m = u * p - d * h;
    if (m <= 0 && h - u >= 0 && d - p >= 0) return ej.subVectors(s, a), r = (h - u) / (h - u + (d - p)), t.copy(a).addScaledVector(ej, r);
    let g = 1 / (m + f + c);
    return i = f * g, r = c * g, t.copy(n).addScaledVector(eB, i).addScaledVector(ez, r);
  }
  equals(e) {
    return e.a.equals(this.a) && e.b.equals(this.b) && e.c.equals(this.c);
  }
}
class eY {
  constructor(e = new N(1 / 0, 1 / 0, 1 / 0), t = new N(-1 / 0, -1 / 0, -1 / 0)) {
    this.isBox3 = !0, this.min = e, this.max = t;
  }
  set(e, t) {
    return this.min.copy(e), this.max.copy(t), this;
  }
  setFromArray(e) {
    this.makeEmpty();
    for (let t = 0, i = e.length; t < i; t += 3) this.expandByPoint(eK.fromArray(e, t));
    return this;
  }
  setFromBufferAttribute(e) {
    this.makeEmpty();
    for (let t = 0, i = e.count; t < i; t++) this.expandByPoint(eK.fromBufferAttribute(e, t));
    return this;
  }
  setFromPoints(e) {
    this.makeEmpty();
    for (let t = 0, i = e.length; t < i; t++) this.expandByPoint(e[t]);
    return this;
  }
  setFromCenterAndSize(e, t) {
    let i = eK.copy(t).multiplyScalar(.5);
    return this.min.copy(e).sub(i), this.max.copy(e).add(i), this;
  }
  setFromObject(e, t = !1) {
    return this.makeEmpty(), this.expandByObject(e, t);
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(e) {
    return this.min.copy(e.min), this.max.copy(e.max), this;
  }
  makeEmpty() {
    return this.min.x = this.min.y = this.min.z = 1 / 0, this.max.x = this.max.y = this.max.z = -1 / 0, this;
  }
  isEmpty() {
    return this.max.x < this.min.x || this.max.y < this.min.y || this.max.z < this.min.z;
  }
  getCenter(e) {
    return this.isEmpty() ? e.set(0, 0, 0) : e.addVectors(this.min, this.max).multiplyScalar(.5);
  }
  getSize(e) {
    return this.isEmpty() ? e.set(0, 0, 0) : e.subVectors(this.max, this.min);
  }
  expandByPoint(e) {
    return this.min.min(e), this.max.max(e), this;
  }
  expandByVector(e) {
    return this.min.sub(e), this.max.add(e), this;
  }
  expandByScalar(e) {
    return this.min.addScalar(-e), this.max.addScalar(e), this;
  }
  expandByObject(e, t = !1) {
    e.updateWorldMatrix(!1, !1);
    let i = e.geometry;
    if (void 0 !== i) {
      let r = i.getAttribute("position");
      if (!0 === t && void 0 !== r && !0 !== e.isInstancedMesh && !0 !== e.isBatchedMesh) for (let t = 0, i = r.count; t < i; t++) !0 === e.isMesh ? e.getVertexPosition(t, eK) : eK.fromBufferAttribute(r, t), eK.applyMatrix4(e.matrixWorld), this.expandByPoint(eK);else void 0 !== e.boundingBox ? (null === e.boundingBox && e.computeBoundingBox(), eJ.copy(e.boundingBox)) : (null === i.boundingBox && i.computeBoundingBox(), eJ.copy(i.boundingBox)), eJ.applyMatrix4(e.matrixWorld), this.union(eJ);
    }
    let r = e.children;
    for (let e = 0, i = r.length; e < i; e++) this.expandByObject(r[e], t);
    return this;
  }
  containsPoint(e) {
    return e.x >= this.min.x && e.x <= this.max.x && e.y >= this.min.y && e.y <= this.max.y && e.z >= this.min.z && e.z <= this.max.z;
  }
  containsBox(e) {
    return this.min.x <= e.min.x && e.max.x <= this.max.x && this.min.y <= e.min.y && e.max.y <= this.max.y && this.min.z <= e.min.z && e.max.z <= this.max.z;
  }
  getParameter(e, t) {
    return t.set((e.x - this.min.x) / (this.max.x - this.min.x), (e.y - this.min.y) / (this.max.y - this.min.y), (e.z - this.min.z) / (this.max.z - this.min.z));
  }
  intersectsBox(e) {
    return e.max.x >= this.min.x && e.min.x <= this.max.x && e.max.y >= this.min.y && e.min.y <= this.max.y && e.max.z >= this.min.z && e.min.z <= this.max.z;
  }
  intersectsSphere(e) {
    return this.clampPoint(e.center, eK), eK.distanceToSquared(e.center) <= e.radius * e.radius;
  }
  intersectsPlane(e) {
    let t, i;
    return e.normal.x > 0 ? (t = e.normal.x * this.min.x, i = e.normal.x * this.max.x) : (t = e.normal.x * this.max.x, i = e.normal.x * this.min.x), e.normal.y > 0 ? (t += e.normal.y * this.min.y, i += e.normal.y * this.max.y) : (t += e.normal.y * this.max.y, i += e.normal.y * this.min.y), e.normal.z > 0 ? (t += e.normal.z * this.min.z, i += e.normal.z * this.max.z) : (t += e.normal.z * this.max.z, i += e.normal.z * this.min.z), t <= -e.constant && i >= -e.constant;
  }
  intersectsTriangle(e) {
    if (this.isEmpty()) return !1;
    this.getCenter(e4), e6.subVectors(this.max, e4), eQ.subVectors(e.a, e4), e0.subVectors(e.b, e4), e1.subVectors(e.c, e4), e2.subVectors(e0, eQ), e3.subVectors(e1, e0), e5.subVectors(eQ, e1);
    let t = [0, -e2.z, e2.y, 0, -e3.z, e3.y, 0, -e5.z, e5.y, e2.z, 0, -e2.x, e3.z, 0, -e3.x, e5.z, 0, -e5.x, -e2.y, e2.x, 0, -e3.y, e3.x, 0, -e5.y, e5.x, 0];
    return !!e7(t, eQ, e0, e1, e6) && !!e7(t = [1, 0, 0, 0, 1, 0, 0, 0, 1], eQ, e0, e1, e6) && (e8.crossVectors(e2, e3), e7(t = [e8.x, e8.y, e8.z], eQ, e0, e1, e6));
  }
  clampPoint(e, t) {
    return t.copy(e).clamp(this.min, this.max);
  }
  distanceToPoint(e) {
    return this.clampPoint(e, eK).distanceTo(e);
  }
  getBoundingSphere(e) {
    return this.isEmpty() ? e.makeEmpty() : (this.getCenter(e.center), e.radius = .5 * this.getSize(eK).length()), e;
  }
  intersect(e) {
    return this.min.max(e.min), this.max.min(e.max), this.isEmpty() && this.makeEmpty(), this;
  }
  union(e) {
    return this.min.min(e.min), this.max.max(e.max), this;
  }
  applyMatrix4(e) {
    return this.isEmpty() || (eZ[0].set(this.min.x, this.min.y, this.min.z).applyMatrix4(e), eZ[1].set(this.min.x, this.min.y, this.max.z).applyMatrix4(e), eZ[2].set(this.min.x, this.max.y, this.min.z).applyMatrix4(e), eZ[3].set(this.min.x, this.max.y, this.max.z).applyMatrix4(e), eZ[4].set(this.max.x, this.min.y, this.min.z).applyMatrix4(e), eZ[5].set(this.max.x, this.min.y, this.max.z).applyMatrix4(e), eZ[6].set(this.max.x, this.max.y, this.min.z).applyMatrix4(e), eZ[7].set(this.max.x, this.max.y, this.max.z).applyMatrix4(e), this.setFromPoints(eZ)), this;
  }
  translate(e) {
    return this.min.add(e), this.max.add(e), this;
  }
  equals(e) {
    return e.min.equals(this.min) && e.max.equals(this.max);
  }
  toJSON() {
    return {
      min: this.min.toArray(),
      max: this.max.toArray()
    };
  }
  fromJSON(e) {
    return this.min.fromArray(e.min), this.max.fromArray(e.max), this;
  }
}
let eZ = [new N(), new N(), new N(), new N(), new N(), new N(), new N(), new N()],
  eK = new N(),
  eJ = new eY(),
  eQ = new N(),
  e0 = new N(),
  e1 = new N(),
  e2 = new N(),
  e3 = new N(),
  e5 = new N(),
  e4 = new N(),
  e6 = new N(),
  e8 = new N(),
  e9 = new N();
function e7(e, t, i, r, n) {
  for (let a = 0, s = e.length - 3; a <= s; a += 3) {
    e9.fromArray(e, a);
    let s = n.x * Math.abs(e9.x) + n.y * Math.abs(e9.y) + n.z * Math.abs(e9.z),
      o = t.dot(e9),
      l = i.dot(e9),
      u = r.dot(e9);
    if (Math.max(-Math.max(o, l, u), Math.min(o, l, u)) > s) return !1;
  }
  return !0;
}
let te = new N(),
  tt = new C(),
  ti = 0;
class tr extends b {
  constructor(e, t, i = !1) {
    if (super(), Array.isArray(e)) throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");
    this.isBufferAttribute = !0, Object.defineProperty(this, "id", {
      value: ti++
    }), this.name = "", this.array = e, this.itemSize = t, this.count = void 0 !== e ? e.length / t : 0, this.normalized = i, this.usage = 35044, this.updateRanges = [], this.gpuType = 1015, this.version = 0, this._normalizationScale = void 0 !== e ? A(e) : void 0;
  }
  onUploadCallback() {}
  set needsUpdate(e) {
    !0 === e && this.version++;
  }
  setUsage(e) {
    return this.usage = e, this;
  }
  addUpdateRange(e, t) {
    this.updateRanges.push({
      start: e,
      count: t
    });
  }
  clearUpdateRanges() {
    this.updateRanges.length = 0;
  }
  copy(e) {
    return this.name = e.name, this.array = new e.array.constructor(e.array), this.itemSize = e.itemSize, this.count = e.count, this.normalized = e.normalized, this.usage = e.usage, this.gpuType = e.gpuType, this._normalizationScale = e._normalizationScale, this;
  }
  copyAt(e, t, i) {
    e *= this.itemSize, i *= t.itemSize;
    for (let r = 0, n = this.itemSize; r < n; r++) this.array[e + r] = t.array[i + r];
    return this;
  }
  copyArray(e) {
    return this.array.set(e), this;
  }
  applyMatrix3(e) {
    if (2 === this.itemSize) for (let t = 0, i = this.count; t < i; t++) tt.fromBufferAttribute(this, t), tt.applyMatrix3(e), this.setXY(t, tt.x, tt.y);else if (3 === this.itemSize) for (let t = 0, i = this.count; t < i; t++) te.fromBufferAttribute(this, t), te.applyMatrix3(e), this.setXYZ(t, te.x, te.y, te.z);
    return this;
  }
  applyMatrix4(e) {
    for (let t = 0, i = this.count; t < i; t++) te.fromBufferAttribute(this, t), te.applyMatrix4(e), this.setXYZ(t, te.x, te.y, te.z);
    return this;
  }
  applyNormalMatrix(e) {
    for (let t = 0, i = this.count; t < i; t++) te.fromBufferAttribute(this, t), te.applyNormalMatrix(e), this.setXYZ(t, te.x, te.y, te.z);
    return this;
  }
  transformDirection(e) {
    for (let t = 0, i = this.count; t < i; t++) te.fromBufferAttribute(this, t), te.transformDirection(e), this.setXYZ(t, te.x, te.y, te.z);
    return this;
  }
  set(e, t = 0) {
    return this.array.set(e, t), this;
  }
  getComponent(e, t) {
    let i = this.array[e * this.itemSize + t];
    return this.normalized && (i = this._denormalize(i)), i;
  }
  setComponent(e, t, i) {
    return this.normalized && (i = this._normalize(i)), this.array[e * this.itemSize + t] = i, this;
  }
  getX(e) {
    let t = this.array[e * this.itemSize];
    return this.normalized && (t = this._denormalize(t)), t;
  }
  setX(e, t) {
    return this.normalized && (t = this._normalize(t)), this.array[e * this.itemSize] = t, this;
  }
  getY(e) {
    let t = this.array[e * this.itemSize + 1];
    return this.normalized && (t = this._denormalize(t)), t;
  }
  setY(e, t) {
    return this.normalized && (t = this._normalize(t)), this.array[e * this.itemSize + 1] = t, this;
  }
  getZ(e) {
    let t = this.array[e * this.itemSize + 2];
    return this.normalized && (t = this._denormalize(t)), t;
  }
  setZ(e, t) {
    return this.normalized && (t = this._normalize(t)), this.array[e * this.itemSize + 2] = t, this;
  }
  getW(e) {
    let t = this.array[e * this.itemSize + 3];
    return this.normalized && (t = this._denormalize(t)), t;
  }
  setW(e, t) {
    return this.normalized && (t = this._normalize(t)), this.array[e * this.itemSize + 3] = t, this;
  }
  setXY(e, t, i) {
    return e *= this.itemSize, this.normalized && (t = this._normalize(t), i = this._normalize(i)), this.array[e + 0] = t, this.array[e + 1] = i, this;
  }
  setXYZ(e, t, i, r) {
    return e *= this.itemSize, this.normalized && (t = this._normalize(t), i = this._normalize(i), r = this._normalize(r)), this.array[e + 0] = t, this.array[e + 1] = i, this.array[e + 2] = r, this;
  }
  setXYZW(e, t, i, r, n) {
    return e *= this.itemSize, this.normalized && (t = this._normalize(t), i = this._normalize(i), r = this._normalize(r), n = this._normalize(n)), this.array[e + 0] = t, this.array[e + 1] = i, this.array[e + 2] = r, this.array[e + 3] = n, this;
  }
  onUpload(e) {
    return this.onUploadCallback = e, this;
  }
  clone() {
    return new this.constructor(this.array, this.itemSize).copy(this);
  }
  toJSON() {
    let e = {
      itemSize: this.itemSize,
      type: this.array.constructor.name,
      array: Array.from(this.array),
      normalized: this.normalized
    };
    return e.name = this.name, e.usage = this.usage, e.gpuType = this.gpuType, e;
  }
  dispose() {
    this.dispatchEvent({
      type: "dispose"
    });
  }
  _denormalize(e) {
    let t = this._normalizationScale;
    return void 0 !== t ? Math.max(e / t, -1) : function (e, t) {
      if (t.constructor === Float32Array) return e;
      let i = A(t);
      if (void 0 === i) throw Error("THREE.MathUtils: Invalid component type.");
      return Math.max(e / i, -1);
    }(e, this.array);
  }
  _normalize(e) {
    let t = this._normalizationScale;
    return void 0 !== t ? Math.round(e * t) : function (e, t) {
      if (t.constructor === Float32Array) return e;
      let i = A(t);
      if (void 0 === i) throw Error("THREE.MathUtils: Invalid component type.");
      return Math.round(e * i);
    }(e, this.array);
  }
}
class tn extends tr {
  constructor(e, t, i) {
    super(new Uint16Array(e), t, i);
  }
}
class ta extends tr {
  constructor(e, t, i) {
    super(new Uint32Array(e), t, i);
  }
}
class ts extends tr {
  constructor(e, t, i) {
    super(new Float32Array(e), t, i);
  }
}
let to = new eY(),
  tl = new N(),
  tu = new N();
class th {
  constructor(e = new N(), t = -1) {
    this.isSphere = !0, this.center = e, this.radius = t;
  }
  set(e, t) {
    return this.center.copy(e), this.radius = t, this;
  }
  setFromPoints(e, t) {
    let i = this.center;
    void 0 !== t ? i.copy(t) : to.setFromPoints(e).getCenter(i);
    let r = 0;
    for (let t = 0, n = e.length; t < n; t++) r = Math.max(r, i.distanceToSquared(e[t]));
    return this.radius = Math.sqrt(r), this;
  }
  copy(e) {
    return this.center.copy(e.center), this.radius = e.radius, this;
  }
  isEmpty() {
    return this.radius < 0;
  }
  makeEmpty() {
    return this.center.set(0, 0, 0), this.radius = -1, this;
  }
  containsPoint(e) {
    return e.distanceToSquared(this.center) <= this.radius * this.radius;
  }
  distanceToPoint(e) {
    return e.distanceTo(this.center) - this.radius;
  }
  intersectsSphere(e) {
    let t = this.radius + e.radius;
    return e.center.distanceToSquared(this.center) <= t * t;
  }
  intersectsBox(e) {
    return e.intersectsSphere(this);
  }
  intersectsPlane(e) {
    return Math.abs(e.distanceToPoint(this.center)) <= this.radius;
  }
  clampPoint(e, t) {
    let i = this.center.distanceToSquared(e);
    return t.copy(e), i > this.radius * this.radius && (t.sub(this.center).normalize(), t.multiplyScalar(this.radius).add(this.center)), t;
  }
  getBoundingBox(e) {
    return this.isEmpty() ? e.makeEmpty() : (e.set(this.center, this.center), e.expandByScalar(this.radius)), e;
  }
  applyMatrix4(e) {
    return this.center.applyMatrix4(e), this.radius = this.radius * e.getMaxScaleOnAxis(), this;
  }
  translate(e) {
    return this.center.add(e), this;
  }
  expandByPoint(e) {
    if (this.isEmpty()) return this.center.copy(e), this.radius = 0, this;
    tl.subVectors(e, this.center);
    let t = tl.lengthSq();
    if (t > this.radius * this.radius) {
      let e = Math.sqrt(t),
        i = (e - this.radius) * .5;
      this.center.addScaledVector(tl, i / e), this.radius += i;
    }
    return this;
  }
  union(e) {
    return e.isEmpty() || (this.isEmpty() ? this.copy(e) : !0 === this.center.equals(e.center) ? this.radius = Math.max(this.radius, e.radius) : (tu.subVectors(e.center, this.center).setLength(e.radius), this.expandByPoint(tl.copy(e.center).add(tu)), this.expandByPoint(tl.copy(e.center).sub(tu)))), this;
  }
  equals(e) {
    return e.center.equals(this.center) && e.radius === this.radius;
  }
  clone() {
    return new this.constructor().copy(this);
  }
  toJSON() {
    return {
      radius: this.radius,
      center: this.center.toArray()
    };
  }
  fromJSON(e) {
    return this.radius = e.radius, this.center.fromArray(e.center), this;
  }
}
let tc = 0,
  td = new K(),
  tp = new eS(),
  tf = new N(),
  tm = new eY(),
  tg = new eY(),
  tv = new N();
class tx extends b {
  constructor() {
    super(), this.isBufferGeometry = !0, Object.defineProperty(this, "id", {
      value: tc++
    }), this.uuid = E(), this.name = "", this.type = "BufferGeometry", this.index = null, this.indirect = null, this.indirectOffset = 0, this.attributes = {}, this.morphAttributes = {}, this.morphTargetsRelative = !1, this.groups = [], this.boundingBox = null, this.boundingSphere = null, this.drawRange = {
      start: 0,
      count: 1 / 0
    }, this.userData = {}, this._transformed = !1;
  }
  getIndex() {
    return this.index;
  }
  setIndex(e) {
    return Array.isArray(e) ? this.index = new (!function (e) {
      for (let t = e.length - 1; t >= 0; --t) if (e[t] >= 65535) return !0;
      return !1;
    }(e) ? tn : ta)(e, 1) : this.index = e, this;
  }
  setIndirect(e, t = 0) {
    return this.indirect = e, this.indirectOffset = t, this;
  }
  getIndirect() {
    return this.indirect;
  }
  getAttribute(e) {
    return this.attributes[e];
  }
  setAttribute(e, t) {
    return this.attributes[e] = t, this;
  }
  deleteAttribute(e) {
    return delete this.attributes[e], this;
  }
  hasAttribute(e) {
    return void 0 !== this.attributes[e];
  }
  addGroup(e, t, i = 0) {
    this.groups.push({
      start: e,
      count: t,
      materialIndex: i
    });
  }
  clearGroups() {
    this.groups = [];
  }
  setDrawRange(e, t) {
    this.drawRange.start = e, this.drawRange.count = t;
  }
  applyMatrix4(e) {
    let t = this.attributes.position;
    void 0 !== t && (t.applyMatrix4(e), t.needsUpdate = !0);
    let i = this.attributes.normal;
    if (void 0 !== i) {
      let t = new D().getNormalMatrix(e);
      i.applyNormalMatrix(t), i.needsUpdate = !0;
    }
    let r = this.attributes.tangent;
    return void 0 !== r && (r.transformDirection(e), r.needsUpdate = !0), null !== this.boundingBox && this.computeBoundingBox(), null !== this.boundingSphere && this.computeBoundingSphere(), this._transformed = !0, this;
  }
  applyQuaternion(e) {
    return td.makeRotationFromQuaternion(e), this.applyMatrix4(td), this;
  }
  rotateX(e) {
    return td.makeRotationX(e), this.applyMatrix4(td), this;
  }
  rotateY(e) {
    return td.makeRotationY(e), this.applyMatrix4(td), this;
  }
  rotateZ(e) {
    return td.makeRotationZ(e), this.applyMatrix4(td), this;
  }
  translate(e, t, i) {
    return td.makeTranslation(e, t, i), this.applyMatrix4(td), this;
  }
  scale(e, t, i) {
    return td.makeScale(e, t, i), this.applyMatrix4(td), this;
  }
  lookAt(e) {
    return tp.lookAt(e), tp.updateMatrix(), this.applyMatrix4(tp.matrix), this;
  }
  center() {
    return this.computeBoundingBox(), this.boundingBox.getCenter(tf).negate(), this.translate(tf.x, tf.y, tf.z), this;
  }
  setFromPoints(e) {
    let t = this.getAttribute("position");
    if (void 0 === t) {
      let t = [];
      for (let i = 0, r = e.length; i < r; i++) {
        let r = e[i];
        t.push(r.x, r.y, r.z || 0);
      }
      this.setAttribute("position", new ts(t, 3));
    } else {
      let i = Math.min(e.length, t.count);
      for (let r = 0; r < i; r++) {
        let i = e[r];
        t.setXYZ(r, i.x, i.y, i.z || 0);
      }
      e.length > t.count && v("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."), t.needsUpdate = !0;
    }
    return this;
  }
  computeBoundingBox() {
    null === this.boundingBox && (this.boundingBox = new eY());
    let e = this.attributes.position,
      t = this.morphAttributes.position;
    if (e && e.isGLBufferAttribute) {
      x("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.", this), this.boundingBox.set(new N(-1 / 0, -1 / 0, -1 / 0), new N(1 / 0, 1 / 0, 1 / 0));
      return;
    }
    if (void 0 !== e) {
      if (this.boundingBox.setFromBufferAttribute(e), t) for (let e = 0, i = t.length; e < i; e++) {
        let i = t[e];
        tm.setFromBufferAttribute(i), this.morphTargetsRelative ? (tv.addVectors(this.boundingBox.min, tm.min), this.boundingBox.expandByPoint(tv), tv.addVectors(this.boundingBox.max, tm.max), this.boundingBox.expandByPoint(tv)) : (this.boundingBox.expandByPoint(tm.min), this.boundingBox.expandByPoint(tm.max));
      }
    } else this.boundingBox.makeEmpty();
    (isNaN(this.boundingBox.min.x) || isNaN(this.boundingBox.min.y) || isNaN(this.boundingBox.min.z)) && x('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.', this);
  }
  computeBoundingSphere() {
    null === this.boundingSphere && (this.boundingSphere = new th());
    let e = this.attributes.position,
      t = this.morphAttributes.position;
    if (e && e.isGLBufferAttribute) {
      x("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.", this), this.boundingSphere.set(new N(), 1 / 0);
      return;
    }
    if (e) {
      let i = this.boundingSphere.center;
      if (tm.setFromBufferAttribute(e), t) for (let e = 0, i = t.length; e < i; e++) {
        let i = t[e];
        tg.setFromBufferAttribute(i), this.morphTargetsRelative ? (tv.addVectors(tm.min, tg.min), tm.expandByPoint(tv), tv.addVectors(tm.max, tg.max), tm.expandByPoint(tv)) : (tm.expandByPoint(tg.min), tm.expandByPoint(tg.max));
      }
      tm.getCenter(i);
      let r = 0;
      for (let t = 0, n = e.count; t < n; t++) tv.fromBufferAttribute(e, t), r = Math.max(r, i.distanceToSquared(tv));
      if (t) for (let n = 0, a = t.length; n < a; n++) {
        let a = t[n],
          s = this.morphTargetsRelative;
        for (let t = 0, n = a.count; t < n; t++) tv.fromBufferAttribute(a, t), s && (tf.fromBufferAttribute(e, t), tv.add(tf)), r = Math.max(r, i.distanceToSquared(tv));
      }
      this.boundingSphere.radius = Math.sqrt(r), isNaN(this.boundingSphere.radius) && x('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.', this);
    }
  }
  computeTangents() {
    let e = this.index,
      t = this.attributes;
    if (null === e || void 0 === t.position || void 0 === t.normal || void 0 === t.uv) return void x("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");
    let i = t.position,
      r = t.normal,
      n = t.uv,
      a = this.getAttribute("tangent");
    (void 0 === a || a.count !== i.count) && (a = new tr(new Float32Array(4 * i.count), 4), this.setAttribute("tangent", a));
    let s = [],
      o = [],
      l = new Uint8Array(i.count);
    for (let e = 0; e < i.count; e++) s[e] = new N(), o[e] = new N();
    let u = new N(),
      h = new N(),
      c = new N(),
      d = new C(),
      p = new C(),
      f = new C(),
      m = new N(),
      g = new N(),
      v = this.groups;
    0 === v.length && (v = [{
      start: 0,
      count: e.count
    }]);
    for (let t = 0, r = v.length; t < r; ++t) {
      let r = v[t],
        a = r.start,
        x = r.count;
      for (let t = a, r = a + x; t < r; t += 3) !function (e, t, r) {
        l[e] = l[t] = l[r] = 1, u.fromBufferAttribute(i, e), h.fromBufferAttribute(i, t), c.fromBufferAttribute(i, r), d.fromBufferAttribute(n, e), p.fromBufferAttribute(n, t), f.fromBufferAttribute(n, r), h.sub(u), c.sub(u), p.sub(d), f.sub(d);
        let a = 1 / (p.x * f.y - f.x * p.y);
        isFinite(a) && (m.copy(h).multiplyScalar(f.y).addScaledVector(c, -p.y).multiplyScalar(a), g.copy(c).multiplyScalar(p.x).addScaledVector(h, -f.x).multiplyScalar(a), s[e].add(m), s[t].add(m), s[r].add(m), o[e].add(g), o[t].add(g), o[r].add(g));
      }(e.getX(t + 0), e.getX(t + 1), e.getX(t + 2));
    }
    let _ = new N(),
      y = new N(),
      b = new N(),
      M = new N();
    for (let e = 0, t = i.count; e < t; ++e) l[e] && function (e) {
      b.fromBufferAttribute(r, e), M.copy(b);
      let t = s[e];
      _.copy(t), _.sub(b.multiplyScalar(b.dot(t))).normalize(), y.crossVectors(M, t);
      let i = y.dot(o[e]);
      a.setXYZW(e, _.x, _.y, _.z, i < 0 ? -1 : 1);
    }(e);
    this._transformed = !0;
  }
  computeVertexNormals() {
    let e = this.index,
      t = this.getAttribute("position");
    if (void 0 !== t) {
      let i = this.getAttribute("normal");
      if (void 0 === i || i.count !== t.count) i = new tr(new Float32Array(3 * t.count), 3), this.setAttribute("normal", i);else for (let e = 0, t = i.count; e < t; e++) i.setXYZ(e, 0, 0, 0);
      let r = new N(),
        n = new N(),
        a = new N(),
        s = new N(),
        o = new N(),
        l = new N(),
        u = new N(),
        h = new N();
      if (e) for (let c = 0, d = e.count; c < d; c += 3) {
        let d = e.getX(c + 0),
          p = e.getX(c + 1),
          f = e.getX(c + 2);
        r.fromBufferAttribute(t, d), n.fromBufferAttribute(t, p), a.fromBufferAttribute(t, f), u.subVectors(a, n), h.subVectors(r, n), u.cross(h), s.fromBufferAttribute(i, d), o.fromBufferAttribute(i, p), l.fromBufferAttribute(i, f), s.add(u), o.add(u), l.add(u), i.setXYZ(d, s.x, s.y, s.z), i.setXYZ(p, o.x, o.y, o.z), i.setXYZ(f, l.x, l.y, l.z);
      } else for (let e = 0, s = t.count; e < s; e += 3) r.fromBufferAttribute(t, e + 0), n.fromBufferAttribute(t, e + 1), a.fromBufferAttribute(t, e + 2), u.subVectors(a, n), h.subVectors(r, n), u.cross(h), i.setXYZ(e + 0, u.x, u.y, u.z), i.setXYZ(e + 1, u.x, u.y, u.z), i.setXYZ(e + 2, u.x, u.y, u.z);
      this.normalizeNormals(), i.needsUpdate = !0;
    }
  }
  normalizeNormals() {
    let e = this.attributes.normal;
    for (let t = 0, i = e.count; t < i; t++) tv.fromBufferAttribute(e, t), tv.normalize(), e.setXYZ(t, tv.x, tv.y, tv.z);
  }
  toNonIndexed() {
    function e(e, t) {
      let i = e.array,
        r = e.itemSize,
        n = e.normalized,
        a = new i.constructor(t.length * r),
        s = 0,
        o = 0;
      for (let n = 0, l = t.length; n < l; n++) {
        s = e.isInterleavedBufferAttribute ? t[n] * e.data.stride + e.offset : t[n] * r;
        for (let e = 0; e < r; e++) a[o++] = i[s++];
      }
      return new tr(a, r, n);
    }
    if (null === this.index) return v("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."), this;
    let t = new tx(),
      i = this.index.array,
      r = this.attributes;
    for (let n in r) {
      let a = e(r[n], i);
      t.setAttribute(n, a);
    }
    let n = this.morphAttributes;
    for (let r in n) {
      let a = [],
        s = n[r];
      for (let t = 0, r = s.length; t < r; t++) {
        let r = e(s[t], i);
        a.push(r);
      }
      t.morphAttributes[r] = a;
    }
    t.morphTargetsRelative = this.morphTargetsRelative;
    let a = this.groups;
    for (let e = 0, i = a.length; e < i; e++) {
      let i = a[e];
      t.addGroup(i.start, i.count, i.materialIndex);
    }
    return t;
  }
  toJSON() {
    let e = {
      metadata: {
        version: 4.7,
        type: "BufferGeometry",
        generator: "BufferGeometry.toJSON"
      }
    };
    if (e.uuid = this.uuid, e.type = void 0 !== this.parameters && !0 === this._transformed ? "BufferGeometry" : this.type, e.name = this.name, Object.keys(this.userData).length > 0 && (e.userData = this.userData), void 0 !== this.parameters && !0 !== this._transformed) {
      let t = this.parameters;
      for (let i in t) void 0 !== t[i] && (e[i] = t[i]);
      return e;
    }
    e.data = {
      attributes: {}
    };
    let t = this.index;
    null !== t && (e.data.index = {
      type: t.array.constructor.name,
      array: Array.prototype.slice.call(t.array)
    });
    let i = this.attributes;
    for (let t in i) {
      let r = i[t];
      e.data.attributes[t] = r.toJSON(e.data);
    }
    let r = {},
      n = !1;
    for (let t in this.morphAttributes) {
      let i = this.morphAttributes[t],
        a = [];
      for (let t = 0, r = i.length; t < r; t++) {
        let r = i[t];
        a.push(r.toJSON(e.data));
      }
      a.length > 0 && (r[t] = a, n = !0);
    }
    n && (e.data.morphAttributes = r, e.data.morphTargetsRelative = this.morphTargetsRelative);
    let a = this.groups;
    a.length > 0 && (e.data.groups = JSON.parse(JSON.stringify(a)));
    let s = this.boundingSphere;
    return null !== s && (e.data.boundingSphere = s.toJSON()), e;
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(e) {
    this.index = null, this.attributes = {}, this.morphAttributes = {}, this.groups = [], this.boundingBox = null, this.boundingSphere = null;
    let t = {};
    this.name = e.name;
    let i = e.index;
    null !== i && this.setIndex(i.clone());
    let r = e.attributes;
    for (let e in r) {
      let i = r[e];
      this.setAttribute(e, i.clone(t));
    }
    let n = e.morphAttributes;
    for (let e in n) {
      let i = [],
        r = n[e];
      for (let e = 0, n = r.length; e < n; e++) i.push(r[e].clone(t));
      this.morphAttributes[e] = i;
    }
    this.morphTargetsRelative = e.morphTargetsRelative;
    let a = e.groups;
    for (let e = 0, t = a.length; e < t; e++) {
      let t = a[e];
      this.addGroup(t.start, t.count, t.materialIndex);
    }
    let s = e.boundingBox;
    null !== s && (this.boundingBox = s.clone());
    let o = e.boundingSphere;
    return null !== o && (this.boundingSphere = o.clone()), this.drawRange.start = e.drawRange.start, this.drawRange.count = e.drawRange.count, this.userData = e.userData, this._transformed = e._transformed, this;
  }
  dispose() {
    this.dispatchEvent({
      type: "dispose"
    });
  }
}
let t_ = new N(),
  ty = new N(),
  tb = new D();
class tM {
  constructor(e = new N(1, 0, 0), t = 0) {
    this.isPlane = !0, this.normal = e, this.constant = t;
  }
  set(e, t) {
    return this.normal.copy(e), this.constant = t, this;
  }
  setComponents(e, t, i, r) {
    return this.normal.set(e, t, i), this.constant = r, this;
  }
  setFromNormalAndCoplanarPoint(e, t) {
    return this.normal.copy(e), this.constant = -t.dot(this.normal), this;
  }
  setFromCoplanarPoints(e, t, i) {
    let r = t_.subVectors(i, t).cross(ty.subVectors(e, t)).normalize();
    return this.setFromNormalAndCoplanarPoint(r, e), this;
  }
  copy(e) {
    return this.normal.copy(e.normal), this.constant = e.constant, this;
  }
  normalize() {
    let e = 1 / this.normal.length();
    return this.normal.multiplyScalar(e), this.constant *= e, this;
  }
  negate() {
    return this.constant *= -1, this.normal.negate(), this;
  }
  distanceToPoint(e) {
    return this.normal.dot(e) + this.constant;
  }
  distanceToSphere(e) {
    return this.distanceToPoint(e.center) - e.radius;
  }
  projectPoint(e, t) {
    return t.copy(e).addScaledVector(this.normal, -this.distanceToPoint(e));
  }
  intersectLine(e, t, i = !0) {
    let r = e.delta(t_),
      n = this.normal.dot(r);
    if (0 === n) return 0 === this.distanceToPoint(e.start) ? t.copy(e.start) : null;
    let a = -(e.start.dot(this.normal) + this.constant) / n;
    return !0 === i && (a < 0 || a > 1) ? null : t.copy(e.start).addScaledVector(r, a);
  }
  intersectsLine(e) {
    let t = this.distanceToPoint(e.start),
      i = this.distanceToPoint(e.end);
    return t < 0 && i > 0 || i < 0 && t > 0;
  }
  intersectsBox(e) {
    return e.intersectsPlane(this);
  }
  intersectsSphere(e) {
    return e.intersectsPlane(this);
  }
  coplanarPoint(e) {
    return e.copy(this.normal).multiplyScalar(-this.constant);
  }
  applyMatrix4(e, t) {
    let i = t || tb.getNormalMatrix(e),
      r = this.coplanarPoint(t_).applyMatrix4(e),
      n = this.normal.applyMatrix3(i).normalize();
    return this.constant = -r.dot(n), this;
  }
  translate(e) {
    return this.constant -= e.dot(this.normal), this;
  }
  equals(e) {
    return e.normal.equals(this.normal) && e.constant === this.constant;
  }
  clone() {
    return new this.constructor().copy(this);
  }
  toJSON() {
    return {
      normal: this.normal.toArray(),
      constant: this.constant
    };
  }
  fromJSON(e) {
    return this.normal.fromArray(e.normal), this.constant = e.constant, this;
  }
}
let tw = 0;
class tS extends b {
  constructor() {
    super(), this.isMaterial = !0, Object.defineProperty(this, "id", {
      value: tw++
    }), this.uuid = E(), this.name = "", this.type = "Material", this.blending = 1, this.side = 0, this.vertexColors = !1, this.opacity = 1, this.transparent = !1, this.alphaHash = !1, this.blendSrc = 204, this.blendDst = 205, this.blendEquation = 100, this.blendSrcAlpha = null, this.blendDstAlpha = null, this.blendEquationAlpha = null, this.blendColor = new eL(0, 0, 0), this.blendAlpha = 0, this.depthFunc = 3, this.depthTest = !0, this.depthWrite = !0, this.stencilWriteMask = 255, this.stencilFunc = 519, this.stencilRef = 0, this.stencilFuncMask = 255, this.stencilFail = 7680, this.stencilZFail = 7680, this.stencilZPass = 7680, this.stencilWrite = !1, this.clippingPlanes = null, this.clipIntersection = !1, this.clipShadows = !1, this.shadowSide = null, this.colorWrite = !0, this.precision = null, this.polygonOffset = !1, this.polygonOffsetFactor = 0, this.polygonOffsetUnits = 0, this.dithering = !1, this.alphaToCoverage = !1, this.premultipliedAlpha = !1, this.forceSinglePass = !1, this.allowOverride = !0, this.visible = !0, this.toneMapped = !0, this.userData = {}, this.version = 0, this._alphaTest = 0;
  }
  get alphaTest() {
    return this._alphaTest;
  }
  set alphaTest(e) {
    this._alphaTest > 0 != e > 0 && this.version++, this._alphaTest = e;
  }
  onBeforeRender() {}
  onBeforeCompile() {}
  customProgramCacheKey() {
    return this.onBeforeCompile.toString();
  }
  setValues(e) {
    if (void 0 !== e) for (let t in e) {
      let i = e[t];
      if (void 0 === i) {
        v(`Material: parameter '${t}' has value of undefined.`);
        continue;
      }
      let r = this[t];
      if (void 0 === r) {
        v(`Material: '${t}' is not a property of THREE.${this.type}.`);
        continue;
      }
      r && r.isColor ? r.set(i) : r && r.isVector2 && i && i.isVector2 || r && r.isEuler && i && i.isEuler || r && r.isVector3 && i && i.isVector3 ? r.copy(i) : this[t] = i;
    }
  }
  toJSON(e) {
    let t = void 0 === e || "string" == typeof e;
    t && (e = {
      textures: {},
      images: {}
    });
    let i = {
      metadata: {
        version: 4.7,
        type: "Material",
        generator: "Material.toJSON"
      }
    };
    function r(e) {
      let t = [];
      for (let i in e) {
        let r = e[i];
        delete r.metadata, t.push(r);
      }
      return t;
    }
    if (i.uuid = this.uuid, i.type = this.type, i.blending = this.blending, i.side = this.side, i.shadowSide = this.shadowSide, i.vertexColors = this.vertexColors, i.opacity = this.opacity, i.transparent = this.transparent, i.blendSrc = this.blendSrc, i.blendDst = this.blendDst, i.blendEquation = this.blendEquation, i.blendSrcAlpha = this.blendSrcAlpha, i.blendDstAlpha = this.blendDstAlpha, i.blendEquationAlpha = this.blendEquationAlpha, i.blendColor = this.blendColor.getHex(), i.blendAlpha = this.blendAlpha, i.depthFunc = this.depthFunc, i.depthTest = this.depthTest, i.depthWrite = this.depthWrite, i.colorWrite = this.colorWrite, i.clipIntersection = this.clipIntersection, i.clipShadows = this.clipShadows, i.stencilWriteMask = this.stencilWriteMask, i.stencilFunc = this.stencilFunc, i.stencilRef = this.stencilRef, i.stencilFuncMask = this.stencilFuncMask, i.stencilFail = this.stencilFail, i.stencilZFail = this.stencilZFail, i.stencilZPass = this.stencilZPass, i.stencilWrite = this.stencilWrite, i.polygonOffset = this.polygonOffset, i.polygonOffsetFactor = this.polygonOffsetFactor, i.polygonOffsetUnits = this.polygonOffsetUnits, i.dithering = this.dithering, i.alphaTest = this.alphaTest, i.alphaHash = this.alphaHash, i.alphaToCoverage = this.alphaToCoverage, i.premultipliedAlpha = this.premultipliedAlpha, i.forceSinglePass = this.forceSinglePass, i.allowOverride = this.allowOverride, i.visible = this.visible, i.toneMapped = this.toneMapped, i.name = this.name, this.color && this.color.isColor && (i.color = this.color.getHex()), void 0 !== this.roughness && (i.roughness = this.roughness), void 0 !== this.metalness && (i.metalness = this.metalness), void 0 !== this.sheen && (i.sheen = this.sheen), this.sheenColor && this.sheenColor.isColor && (i.sheenColor = this.sheenColor.getHex()), void 0 !== this.sheenRoughness && (i.sheenRoughness = this.sheenRoughness), this.emissive && this.emissive.isColor && (i.emissive = this.emissive.getHex()), void 0 !== this.emissiveIntensity && (i.emissiveIntensity = this.emissiveIntensity), this.specular && this.specular.isColor && (i.specular = this.specular.getHex()), void 0 !== this.specularIntensity && (i.specularIntensity = this.specularIntensity), this.specularColor && this.specularColor.isColor && (i.specularColor = this.specularColor.getHex()), void 0 !== this.shininess && (i.shininess = this.shininess), void 0 !== this.clearcoat && (i.clearcoat = this.clearcoat), void 0 !== this.clearcoatRoughness && (i.clearcoatRoughness = this.clearcoatRoughness), void 0 !== this.diffuseRoughness && (i.diffuseRoughness = this.diffuseRoughness), this.diffuseRoughnessMap && this.diffuseRoughnessMap.isTexture && (i.diffuseRoughnessMap = this.diffuseRoughnessMap.toJSON(e).uuid), this.clearcoatMap && this.clearcoatMap.isTexture && (i.clearcoatMap = this.clearcoatMap.toJSON(e).uuid), this.clearcoatRoughnessMap && this.clearcoatRoughnessMap.isTexture && (i.clearcoatRoughnessMap = this.clearcoatRoughnessMap.toJSON(e).uuid), this.clearcoatNormalMap && this.clearcoatNormalMap.isTexture && (i.clearcoatNormalMap = this.clearcoatNormalMap.toJSON(e).uuid, i.clearcoatNormalScale = this.clearcoatNormalScale.toArray()), this.sheenColorMap && this.sheenColorMap.isTexture && (i.sheenColorMap = this.sheenColorMap.toJSON(e).uuid), this.sheenRoughnessMap && this.sheenRoughnessMap.isTexture && (i.sheenRoughnessMap = this.sheenRoughnessMap.toJSON(e).uuid), void 0 !== this.dispersion && (i.dispersion = this.dispersion), void 0 !== this.retroreflectivity && (i.retroreflectivity = this.retroreflectivity), void 0 !== this.iridescence && (i.iridescence = this.iridescence), void 0 !== this.iridescenceIOR && (i.iridescenceIOR = this.iridescenceIOR), void 0 !== this.iridescenceThicknessMinimum && (i.iridescenceThicknessMinimum = this.iridescenceThicknessMinimum), void 0 !== this.iridescenceThicknessMaximum && (i.iridescenceThicknessMaximum = this.iridescenceThicknessMaximum), this.iridescenceMap && this.iridescenceMap.isTexture && (i.iridescenceMap = this.iridescenceMap.toJSON(e).uuid), this.iridescenceThicknessMap && this.iridescenceThicknessMap.isTexture && (i.iridescenceThicknessMap = this.iridescenceThicknessMap.toJSON(e).uuid), void 0 !== this.anisotropy && (i.anisotropy = this.anisotropy), void 0 !== this.anisotropyRotation && (i.anisotropyRotation = this.anisotropyRotation), this.anisotropyMap && this.anisotropyMap.isTexture && (i.anisotropyMap = this.anisotropyMap.toJSON(e).uuid), this.map && this.map.isTexture && (i.map = this.map.toJSON(e).uuid), this.matcap && this.matcap.isTexture && (i.matcap = this.matcap.toJSON(e).uuid), this.alphaMap && this.alphaMap.isTexture && (i.alphaMap = this.alphaMap.toJSON(e).uuid), this.lightMap && this.lightMap.isTexture && (i.lightMap = this.lightMap.toJSON(e).uuid, i.lightMapIntensity = this.lightMapIntensity), this.aoMap && this.aoMap.isTexture && (i.aoMap = this.aoMap.toJSON(e).uuid, i.aoMapIntensity = this.aoMapIntensity), this.bumpMap && this.bumpMap.isTexture && (i.bumpMap = this.bumpMap.toJSON(e).uuid, i.bumpScale = this.bumpScale), this.normalMap && this.normalMap.isTexture && (i.normalMap = this.normalMap.toJSON(e).uuid, i.normalMapType = this.normalMapType, i.normalScale = this.normalScale.toArray()), this.displacementMap && this.displacementMap.isTexture && (i.displacementMap = this.displacementMap.toJSON(e).uuid, i.displacementScale = this.displacementScale, i.displacementBias = this.displacementBias), this.roughnessMap && this.roughnessMap.isTexture && (i.roughnessMap = this.roughnessMap.toJSON(e).uuid), this.metalnessMap && this.metalnessMap.isTexture && (i.metalnessMap = this.metalnessMap.toJSON(e).uuid), this.emissiveMap && this.emissiveMap.isTexture && (i.emissiveMap = this.emissiveMap.toJSON(e).uuid), this.specularMap && this.specularMap.isTexture && (i.specularMap = this.specularMap.toJSON(e).uuid), this.specularIntensityMap && this.specularIntensityMap.isTexture && (i.specularIntensityMap = this.specularIntensityMap.toJSON(e).uuid), this.specularColorMap && this.specularColorMap.isTexture && (i.specularColorMap = this.specularColorMap.toJSON(e).uuid), this.envMap && this.envMap.isTexture && (i.envMap = this.envMap.toJSON(e).uuid, void 0 !== this.combine && (i.combine = this.combine)), void 0 !== this.envMapRotation && (i.envMapRotation = this.envMapRotation.toArray()), void 0 !== this.envMapIntensity && (i.envMapIntensity = this.envMapIntensity), void 0 !== this.reflectivity && (i.reflectivity = this.reflectivity), void 0 !== this.refractionRatio && (i.refractionRatio = this.refractionRatio), this.gradientMap && this.gradientMap.isTexture && (i.gradientMap = this.gradientMap.toJSON(e).uuid), void 0 !== this.transmission && (i.transmission = this.transmission), this.transmissionMap && this.transmissionMap.isTexture && (i.transmissionMap = this.transmissionMap.toJSON(e).uuid), void 0 !== this.thickness && (i.thickness = this.thickness), this.thicknessMap && this.thicknessMap.isTexture && (i.thicknessMap = this.thicknessMap.toJSON(e).uuid), void 0 !== this.attenuationDistance && (i.attenuationDistance = this.attenuationDistance), void 0 !== this.attenuationColor && (i.attenuationColor = this.attenuationColor.getHex()), void 0 !== this.size && (i.size = this.size), void 0 !== this.sizeAttenuation && (i.sizeAttenuation = this.sizeAttenuation), Array.isArray(this.clippingPlanes) && this.clippingPlanes.length > 0 && (i.clippingPlanes = this.clippingPlanes.map(e => e.toJSON())), void 0 !== this.rotation && (i.rotation = this.rotation), void 0 !== this.depthPacking && (i.depthPacking = this.depthPacking), void 0 !== this.linewidth && (i.linewidth = this.linewidth), void 0 !== this.linecap && (i.linecap = this.linecap), void 0 !== this.linejoin && (i.linejoin = this.linejoin), void 0 !== this.dashSize && (i.dashSize = this.dashSize), void 0 !== this.gapSize && (i.gapSize = this.gapSize), void 0 !== this.scale && (i.scale = this.scale), void 0 !== this.wireframe && (i.wireframe = this.wireframe), void 0 !== this.wireframeLinewidth && (i.wireframeLinewidth = this.wireframeLinewidth), void 0 !== this.wireframeLinecap && (i.wireframeLinecap = this.wireframeLinecap), void 0 !== this.wireframeLinejoin && (i.wireframeLinejoin = this.wireframeLinejoin), void 0 !== this.flatShading && (i.flatShading = this.flatShading), void 0 !== this.fog && (i.fog = this.fog), Object.keys(this.userData).length > 0 && (i.userData = this.userData), t) {
      let t = r(e.textures),
        n = r(e.images);
      t.length > 0 && (i.textures = t), n.length > 0 && (i.images = n);
    }
    return i;
  }
  fromJSON(e, t) {
    if (void 0 !== e.uuid && (this.uuid = e.uuid), void 0 !== e.name && (this.name = e.name), void 0 !== e.color && void 0 !== this.color && this.color.setHex(e.color), void 0 !== e.roughness && (this.roughness = e.roughness), void 0 !== e.metalness && (this.metalness = e.metalness), void 0 !== e.sheen && (this.sheen = e.sheen), void 0 !== e.sheenColor && (this.sheenColor = new eL().setHex(e.sheenColor)), void 0 !== e.sheenRoughness && (this.sheenRoughness = e.sheenRoughness), void 0 !== e.emissive && void 0 !== this.emissive && this.emissive.setHex(e.emissive), void 0 !== e.specular && void 0 !== this.specular && this.specular.setHex(e.specular), void 0 !== e.specularIntensity && (this.specularIntensity = e.specularIntensity), void 0 !== e.specularColor && void 0 !== this.specularColor && this.specularColor.setHex(e.specularColor), void 0 !== e.shininess && (this.shininess = e.shininess), void 0 !== e.clearcoat && (this.clearcoat = e.clearcoat), void 0 !== e.clearcoatRoughness && (this.clearcoatRoughness = e.clearcoatRoughness), void 0 !== e.diffuseRoughness && (this.diffuseRoughness = e.diffuseRoughness), void 0 !== e.dispersion && (this.dispersion = e.dispersion), void 0 !== e.retroreflectivity && (this.retroreflectivity = e.retroreflectivity), void 0 !== e.iridescence && (this.iridescence = e.iridescence), void 0 !== e.iridescenceIOR && (this.iridescenceIOR = e.iridescenceIOR), void 0 !== e.iridescenceThicknessMinimum && (this.iridescenceThicknessMinimum = e.iridescenceThicknessMinimum), void 0 !== e.iridescenceThicknessMaximum && (this.iridescenceThicknessMaximum = e.iridescenceThicknessMaximum), void 0 !== e.iridescenceThicknessRange && (this.iridescenceThicknessMinimum = e.iridescenceThicknessRange[0], this.iridescenceThicknessMaximum = e.iridescenceThicknessRange[1]), void 0 !== e.transmission && (this.transmission = e.transmission), void 0 !== e.thickness && (this.thickness = e.thickness), void 0 !== e.attenuationDistance && (this.attenuationDistance = e.attenuationDistance), void 0 !== e.attenuationColor && void 0 !== this.attenuationColor && this.attenuationColor.setHex(e.attenuationColor), void 0 !== e.anisotropy && (this.anisotropy = e.anisotropy), void 0 !== e.anisotropyRotation && (this.anisotropyRotation = e.anisotropyRotation), void 0 !== e.fog && (this.fog = e.fog), void 0 !== e.flatShading && (this.flatShading = e.flatShading), void 0 !== e.blending && (this.blending = e.blending), void 0 !== e.combine && (this.combine = e.combine), void 0 !== e.side && (this.side = e.side), void 0 !== e.shadowSide && (this.shadowSide = e.shadowSide), void 0 !== e.opacity && (this.opacity = e.opacity), void 0 !== e.transparent && (this.transparent = e.transparent), void 0 !== e.alphaTest && (this.alphaTest = e.alphaTest), void 0 !== e.alphaHash && (this.alphaHash = e.alphaHash), void 0 !== e.depthFunc && (this.depthFunc = e.depthFunc), void 0 !== e.depthTest && (this.depthTest = e.depthTest), void 0 !== e.depthWrite && (this.depthWrite = e.depthWrite), void 0 !== e.colorWrite && (this.colorWrite = e.colorWrite), void 0 !== e.clippingPlanes && (this.clippingPlanes = e.clippingPlanes.map(e => new tM().fromJSON(e))), void 0 !== e.clipIntersection && (this.clipIntersection = e.clipIntersection), void 0 !== e.clipShadows && (this.clipShadows = e.clipShadows), void 0 !== e.depthPacking && (this.depthPacking = e.depthPacking), void 0 !== e.blendSrc && (this.blendSrc = e.blendSrc), void 0 !== e.blendDst && (this.blendDst = e.blendDst), void 0 !== e.blendEquation && (this.blendEquation = e.blendEquation), void 0 !== e.blendSrcAlpha && (this.blendSrcAlpha = e.blendSrcAlpha), void 0 !== e.blendDstAlpha && (this.blendDstAlpha = e.blendDstAlpha), void 0 !== e.blendEquationAlpha && (this.blendEquationAlpha = e.blendEquationAlpha), void 0 !== e.blendColor && void 0 !== this.blendColor && this.blendColor.setHex(e.blendColor), void 0 !== e.blendAlpha && (this.blendAlpha = e.blendAlpha), void 0 !== e.stencilWriteMask && (this.stencilWriteMask = e.stencilWriteMask), void 0 !== e.stencilFunc && (this.stencilFunc = e.stencilFunc), void 0 !== e.stencilRef && (this.stencilRef = e.stencilRef), void 0 !== e.stencilFuncMask && (this.stencilFuncMask = e.stencilFuncMask), void 0 !== e.stencilFail && (this.stencilFail = e.stencilFail), void 0 !== e.stencilZFail && (this.stencilZFail = e.stencilZFail), void 0 !== e.stencilZPass && (this.stencilZPass = e.stencilZPass), void 0 !== e.stencilWrite && (this.stencilWrite = e.stencilWrite), void 0 !== e.wireframe && (this.wireframe = e.wireframe), void 0 !== e.wireframeLinewidth && (this.wireframeLinewidth = e.wireframeLinewidth), void 0 !== e.wireframeLinecap && (this.wireframeLinecap = e.wireframeLinecap), void 0 !== e.wireframeLinejoin && (this.wireframeLinejoin = e.wireframeLinejoin), void 0 !== e.rotation && (this.rotation = e.rotation), void 0 !== e.linewidth && (this.linewidth = e.linewidth), void 0 !== e.linecap && (this.linecap = e.linecap), void 0 !== e.linejoin && (this.linejoin = e.linejoin), void 0 !== e.dashSize && (this.dashSize = e.dashSize), void 0 !== e.gapSize && (this.gapSize = e.gapSize), void 0 !== e.scale && (this.scale = e.scale), void 0 !== e.polygonOffset && (this.polygonOffset = e.polygonOffset), void 0 !== e.polygonOffsetFactor && (this.polygonOffsetFactor = e.polygonOffsetFactor), void 0 !== e.polygonOffsetUnits && (this.polygonOffsetUnits = e.polygonOffsetUnits), void 0 !== e.dithering && (this.dithering = e.dithering), void 0 !== e.alphaToCoverage && (this.alphaToCoverage = e.alphaToCoverage), void 0 !== e.premultipliedAlpha && (this.premultipliedAlpha = e.premultipliedAlpha), void 0 !== e.forceSinglePass && (this.forceSinglePass = e.forceSinglePass), void 0 !== e.allowOverride && (this.allowOverride = e.allowOverride), void 0 !== e.visible && (this.visible = e.visible), void 0 !== e.toneMapped && (this.toneMapped = e.toneMapped), void 0 !== e.userData && (this.userData = e.userData), void 0 !== e.vertexColors && ("number" == typeof e.vertexColors ? this.vertexColors = e.vertexColors > 0 : this.vertexColors = e.vertexColors), void 0 !== e.size && (this.size = e.size), void 0 !== e.sizeAttenuation && (this.sizeAttenuation = e.sizeAttenuation), void 0 !== e.map && (this.map = t[e.map] || null), void 0 !== e.matcap && (this.matcap = t[e.matcap] || null), void 0 !== e.alphaMap && (this.alphaMap = t[e.alphaMap] || null), void 0 !== e.bumpMap && (this.bumpMap = t[e.bumpMap] || null), void 0 !== e.bumpScale && (this.bumpScale = e.bumpScale), void 0 !== e.normalMap && (this.normalMap = t[e.normalMap] || null), void 0 !== e.normalMapType && (this.normalMapType = e.normalMapType), void 0 !== e.normalScale) {
      let t = e.normalScale;
      !1 === Array.isArray(t) && (t = [t, t]), this.normalScale = new C().fromArray(t);
    }
    return void 0 !== e.displacementMap && (this.displacementMap = t[e.displacementMap] || null), void 0 !== e.displacementScale && (this.displacementScale = e.displacementScale), void 0 !== e.displacementBias && (this.displacementBias = e.displacementBias), void 0 !== e.roughnessMap && (this.roughnessMap = t[e.roughnessMap] || null), void 0 !== e.metalnessMap && (this.metalnessMap = t[e.metalnessMap] || null), void 0 !== e.emissiveMap && (this.emissiveMap = t[e.emissiveMap] || null), void 0 !== e.emissiveIntensity && (this.emissiveIntensity = e.emissiveIntensity), void 0 !== e.specularMap && (this.specularMap = t[e.specularMap] || null), void 0 !== e.specularIntensityMap && (this.specularIntensityMap = t[e.specularIntensityMap] || null), void 0 !== e.specularColorMap && (this.specularColorMap = t[e.specularColorMap] || null), void 0 !== e.envMap && (this.envMap = t[e.envMap] || null), void 0 !== e.envMapRotation && this.envMapRotation.fromArray(e.envMapRotation), void 0 !== e.envMapIntensity && (this.envMapIntensity = e.envMapIntensity), void 0 !== e.reflectivity && (this.reflectivity = e.reflectivity), void 0 !== e.refractionRatio && (this.refractionRatio = e.refractionRatio), void 0 !== e.lightMap && (this.lightMap = t[e.lightMap] || null), void 0 !== e.lightMapIntensity && (this.lightMapIntensity = e.lightMapIntensity), void 0 !== e.aoMap && (this.aoMap = t[e.aoMap] || null), void 0 !== e.aoMapIntensity && (this.aoMapIntensity = e.aoMapIntensity), void 0 !== e.gradientMap && (this.gradientMap = t[e.gradientMap] || null), void 0 !== e.clearcoatMap && (this.clearcoatMap = t[e.clearcoatMap] || null), void 0 !== e.clearcoatRoughnessMap && (this.clearcoatRoughnessMap = t[e.clearcoatRoughnessMap] || null), void 0 !== e.clearcoatNormalMap && (this.clearcoatNormalMap = t[e.clearcoatNormalMap] || null), void 0 !== e.clearcoatNormalScale && (this.clearcoatNormalScale = new C().fromArray(e.clearcoatNormalScale)), void 0 !== e.diffuseRoughnessMap && (this.diffuseRoughnessMap = t[e.diffuseRoughnessMap] || null), void 0 !== e.iridescenceMap && (this.iridescenceMap = t[e.iridescenceMap] || null), void 0 !== e.iridescenceThicknessMap && (this.iridescenceThicknessMap = t[e.iridescenceThicknessMap] || null), void 0 !== e.transmissionMap && (this.transmissionMap = t[e.transmissionMap] || null), void 0 !== e.thicknessMap && (this.thicknessMap = t[e.thicknessMap] || null), void 0 !== e.anisotropyMap && (this.anisotropyMap = t[e.anisotropyMap] || null), void 0 !== e.sheenColorMap && (this.sheenColorMap = t[e.sheenColorMap] || null), void 0 !== e.sheenRoughnessMap && (this.sheenRoughnessMap = t[e.sheenRoughnessMap] || null), this;
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(e) {
    this.name = e.name, this.blending = e.blending, this.side = e.side, this.vertexColors = e.vertexColors, this.opacity = e.opacity, this.transparent = e.transparent, this.blendSrc = e.blendSrc, this.blendDst = e.blendDst, this.blendEquation = e.blendEquation, this.blendSrcAlpha = e.blendSrcAlpha, this.blendDstAlpha = e.blendDstAlpha, this.blendEquationAlpha = e.blendEquationAlpha, this.blendColor.copy(e.blendColor), this.blendAlpha = e.blendAlpha, this.depthFunc = e.depthFunc, this.depthTest = e.depthTest, this.depthWrite = e.depthWrite, this.stencilWriteMask = e.stencilWriteMask, this.stencilFunc = e.stencilFunc, this.stencilRef = e.stencilRef, this.stencilFuncMask = e.stencilFuncMask, this.stencilFail = e.stencilFail, this.stencilZFail = e.stencilZFail, this.stencilZPass = e.stencilZPass, this.stencilWrite = e.stencilWrite;
    let t = e.clippingPlanes,
      i = null;
    if (null !== t) {
      let e = t.length;
      i = Array(e);
      for (let r = 0; r !== e; ++r) i[r] = t[r].clone();
    }
    return this.clippingPlanes = i, this.clipIntersection = e.clipIntersection, this.clipShadows = e.clipShadows, this.shadowSide = e.shadowSide, this.colorWrite = e.colorWrite, this.precision = e.precision, this.polygonOffset = e.polygonOffset, this.polygonOffsetFactor = e.polygonOffsetFactor, this.polygonOffsetUnits = e.polygonOffsetUnits, this.dithering = e.dithering, this.alphaTest = e.alphaTest, this.alphaHash = e.alphaHash, this.alphaToCoverage = e.alphaToCoverage, this.premultipliedAlpha = e.premultipliedAlpha, this.forceSinglePass = e.forceSinglePass, this.allowOverride = e.allowOverride, this.visible = e.visible, this.toneMapped = e.toneMapped, this.userData = JSON.parse(JSON.stringify(e.userData)), this;
  }
  dispose() {
    this.dispatchEvent({
      type: "dispose"
    });
  }
  set needsUpdate(e) {
    !0 === e && this.version++;
  }
}
let tE = new N(),
  tT = new N(),
  tA = new N(),
  tC = new N();
class tR {
  constructor(e = new N(), t = new N(0, 0, -1)) {
    this.origin = e, this.direction = t;
  }
  set(e, t) {
    return this.origin.copy(e), this.direction.copy(t), this;
  }
  copy(e) {
    return this.origin.copy(e.origin), this.direction.copy(e.direction), this;
  }
  at(e, t) {
    return t.copy(this.origin).addScaledVector(this.direction, e);
  }
  lookAt(e) {
    return this.direction.copy(e).sub(this.origin).normalize(), this;
  }
  recast(e) {
    return this.origin.copy(this.at(e, tE)), this;
  }
  closestPointToPoint(e, t) {
    t.subVectors(e, this.origin);
    let i = t.dot(this.direction);
    return i < 0 ? t.copy(this.origin) : t.copy(this.origin).addScaledVector(this.direction, i);
  }
  distanceToPoint(e) {
    return Math.sqrt(this.distanceSqToPoint(e));
  }
  distanceSqToPoint(e) {
    let t = tE.subVectors(e, this.origin).dot(this.direction);
    return t < 0 ? this.origin.distanceToSquared(e) : (tE.copy(this.origin).addScaledVector(this.direction, t), tE.distanceToSquared(e));
  }
  distanceSqToSegment(e, t, i, r) {
    let n, a, s, o;
    tT.copy(e).add(t).multiplyScalar(.5), tA.copy(t).sub(e).normalize(), tC.copy(this.origin).sub(tT);
    let l = .5 * e.distanceTo(t),
      u = -this.direction.dot(tA),
      h = tC.dot(this.direction),
      c = -tC.dot(tA),
      d = tC.lengthSq(),
      p = Math.abs(1 - u * u);
    if (p > 0) {
      if (n = u * c - h, a = u * h - c, o = l * p, n >= 0) {
        if (a >= -o) {
          if (a <= o) {
            let e = 1 / p;
            n *= e, a *= e, s = n * (n + u * a + 2 * h) + a * (u * n + a + 2 * c) + d;
          } else s = -(n = Math.max(0, -(u * (a = l) + h))) * n + a * (a + 2 * c) + d;
        } else s = -(n = Math.max(0, -(u * (a = -l) + h))) * n + a * (a + 2 * c) + d;
      } else a <= -o ? (a = (n = Math.max(0, -(-u * l + h))) > 0 ? -l : Math.min(Math.max(-l, -c), l), s = -n * n + a * (a + 2 * c) + d) : a <= o ? (n = 0, s = (a = Math.min(Math.max(-l, -c), l)) * (a + 2 * c) + d) : (a = (n = Math.max(0, -(u * l + h))) > 0 ? l : Math.min(Math.max(-l, -c), l), s = -n * n + a * (a + 2 * c) + d);
    } else a = u > 0 ? -l : l, s = -(n = Math.max(0, -(u * a + h))) * n + a * (a + 2 * c) + d;
    return i && i.copy(this.origin).addScaledVector(this.direction, n), r && r.copy(tT).addScaledVector(tA, a), s;
  }
  intersectSphere(e, t) {
    if (e.radius < 0) return null;
    tE.subVectors(e.center, this.origin);
    let i = tE.dot(this.direction),
      r = tE.dot(tE) - i * i,
      n = e.radius * e.radius;
    if (r > n) return null;
    let a = Math.sqrt(n - r),
      s = i - a,
      o = i + a;
    return o < 0 ? null : s < 0 ? this.at(o, t) : this.at(s, t);
  }
  intersectsSphere(e) {
    return !(e.radius < 0) && this.distanceSqToPoint(e.center) <= e.radius * e.radius;
  }
  distanceToPlane(e) {
    let t = e.normal.dot(this.direction);
    if (0 === t) return 0 === e.distanceToPoint(this.origin) ? 0 : null;
    let i = -(this.origin.dot(e.normal) + e.constant) / t;
    return i >= 0 ? i : null;
  }
  intersectPlane(e, t) {
    let i = this.distanceToPlane(e);
    return null === i ? null : this.at(i, t);
  }
  intersectsPlane(e) {
    let t = e.distanceToPoint(this.origin);
    return !!(0 === t || e.normal.dot(this.direction) * t < 0);
  }
  intersectBox(e, t) {
    let i,
      r,
      n,
      a,
      s,
      o,
      l = 1 / this.direction.x,
      u = 1 / this.direction.y,
      h = 1 / this.direction.z,
      c = this.origin;
    return (l >= 0 ? (i = (e.min.x - c.x) * l, r = (e.max.x - c.x) * l) : (i = (e.max.x - c.x) * l, r = (e.min.x - c.x) * l), u >= 0 ? (n = (e.min.y - c.y) * u, a = (e.max.y - c.y) * u) : (n = (e.max.y - c.y) * u, a = (e.min.y - c.y) * u), i > a || n > r || ((n > i || isNaN(i)) && (i = n), (a < r || isNaN(r)) && (r = a), h >= 0 ? (s = (e.min.z - c.z) * h, o = (e.max.z - c.z) * h) : (s = (e.max.z - c.z) * h, o = (e.min.z - c.z) * h), i > o || s > r || ((s > i || i != i) && (i = s), (o < r || r != r) && (r = o), r < 0))) ? null : this.at(i >= 0 ? i : r, t);
  }
  intersectsBox(e) {
    return null !== this.intersectBox(e, tE);
  }
  intersectTriangle(e, t, i, r, n) {
    let a,
      s,
      o,
      l,
      u,
      h,
      c,
      d,
      p,
      f,
      m,
      g,
      v = this.origin,
      x = this.direction,
      _ = x.x,
      y = x.y,
      b = x.z,
      M = e.x - v.x,
      w = e.y - v.y,
      S = e.z - v.z,
      E = t.x - v.x,
      T = t.y - v.y,
      A = t.z - v.z,
      C = i.x - v.x,
      R = i.y - v.y,
      N = i.z - v.z,
      P = Math.abs(_),
      L = Math.abs(y),
      D = Math.abs(b);
    if (P >= L && P >= D ? (o = _, h = M, p = E, g = C, _ >= 0 ? (a = y, s = b, l = w, u = S, c = T, d = A, f = R, m = N) : (a = b, s = y, l = S, u = w, c = A, d = T, f = N, m = R)) : L >= D ? (o = y, h = w, p = T, g = R, y >= 0 ? (a = b, s = _, l = S, u = M, c = A, d = E, f = N, m = C) : (a = _, s = b, l = M, u = S, c = E, d = A, f = C, m = N)) : (o = b, h = S, p = A, g = N, b >= 0 ? (a = _, s = y, l = M, u = w, c = E, d = T, f = C, m = R) : (a = y, s = _, l = w, u = M, c = T, d = E, f = R, m = C)), 0 === o) return null;
    let I = a / o,
      U = s / o,
      k = 1 / o,
      F = l - I * h,
      O = u - U * h,
      B = c - I * p,
      z = d - U * p,
      j = f - I * g,
      G = m - U * g,
      H = j * z - G * B,
      V = F * G - O * j,
      W = B * O - z * F;
    if (r) {
      if (H < 0 || V < 0 || W < 0) return null;
    } else if ((H < 0 || V < 0 || W < 0) && (H > 0 || V > 0 || W > 0)) return null;
    let X = H + V + W;
    if (0 === X) return null;
    let $ = k * (H * h + V * p + W * g);
    return (X > 0 ? $ < 0 : $ > 0) ? null : this.at($ / X, n);
  }
  applyMatrix4(e) {
    return this.origin.applyMatrix4(e), this.direction.transformDirection(e), this;
  }
  equals(e) {
    return e.origin.equals(this.origin) && e.direction.equals(this.direction);
  }
  clone() {
    return new this.constructor().copy(this);
  }
}
class tN extends tS {
  constructor(e) {
    super(), this.isMeshBasicMaterial = !0, this.type = "MeshBasicMaterial", this.color = new eL(0xffffff), this.map = null, this.lightMap = null, this.lightMapIntensity = 1, this.aoMap = null, this.aoMapIntensity = 1, this.specularMap = null, this.alphaMap = null, this.envMap = null, this.envMapRotation = new eo(), this.combine = 0, this.reflectivity = 1, this.refractionRatio = .98, this.wireframe = !1, this.wireframeLinewidth = 1, this.wireframeLinecap = "round", this.wireframeLinejoin = "round", this.fog = !0, this.setValues(e);
  }
  copy(e) {
    return super.copy(e), this.color.copy(e.color), this.map = e.map, this.lightMap = e.lightMap, this.lightMapIntensity = e.lightMapIntensity, this.aoMap = e.aoMap, this.aoMapIntensity = e.aoMapIntensity, this.specularMap = e.specularMap, this.alphaMap = e.alphaMap, this.envMap = e.envMap, this.envMapRotation.copy(e.envMapRotation), this.combine = e.combine, this.reflectivity = e.reflectivity, this.refractionRatio = e.refractionRatio, this.wireframe = e.wireframe, this.wireframeLinewidth = e.wireframeLinewidth, this.wireframeLinecap = e.wireframeLinecap, this.wireframeLinejoin = e.wireframeLinejoin, this.fog = e.fog, this;
  }
}
let tP = new K(),
  tL = new tR(),
  tD = new th(),
  tI = new N(),
  tU = new N(),
  tk = new N(),
  tF = new N(),
  tO = new N(),
  tB = new N(),
  tz = new N(),
  tj = new N();
class tG extends eS {
  constructor(e = new tx(), t = new tN()) {
    super(), this.isMesh = !0, this.type = "Mesh", this.geometry = e, this.material = t, this.morphTargetDictionary = void 0, this.morphTargetInfluences = void 0, this.count = 1, this.updateMorphTargets();
  }
  copy(e, t) {
    return super.copy(e, t), void 0 !== e.morphTargetInfluences ? this.morphTargetInfluences = e.morphTargetInfluences.slice() : this.morphTargetInfluences = void 0, void 0 !== e.morphTargetDictionary ? this.morphTargetDictionary = Object.assign({}, e.morphTargetDictionary) : this.morphTargetDictionary = void 0, this.material = Array.isArray(e.material) ? e.material.slice() : e.material, this.geometry = e.geometry, this;
  }
  updateMorphTargets() {
    let e = this.geometry.morphAttributes,
      t = Object.keys(e);
    if (t.length > 0) {
      let i = e[t[0]];
      if (void 0 !== i) {
        this.morphTargetInfluences = [], this.morphTargetDictionary = {};
        for (let e = 0, t = i.length; e < t; e++) {
          let t = i[e].name || String(e);
          this.morphTargetInfluences.push(0), this.morphTargetDictionary[t] = e;
        }
      }
    }
  }
  getVertexPosition(e, t) {
    let i = this.geometry,
      r = i.attributes.position,
      n = i.morphAttributes.position,
      a = i.morphTargetsRelative;
    t.fromBufferAttribute(r, e);
    let s = this.morphTargetInfluences;
    if (n && s) {
      tB.set(0, 0, 0);
      for (let i = 0, r = n.length; i < r; i++) {
        let r = s[i],
          o = n[i];
        0 !== r && (tO.fromBufferAttribute(o, e), a ? tB.addScaledVector(tO, r) : tB.addScaledVector(tO.sub(t), r));
      }
      t.add(tB);
    }
    return t;
  }
  intersectsFrustum(e) {
    return e.intersectsObject(this);
  }
  raycast(e, t) {
    let i = this.geometry,
      r = this.material,
      n = this.matrixWorld;
    void 0 === r || (null === i.boundingSphere && i.computeBoundingSphere(), tD.copy(i.boundingSphere), tD.applyMatrix4(n), tL.copy(e.ray).recast(e.near), !1 === tD.containsPoint(tL.origin) && (null === tL.intersectSphere(tD, tI) || tL.origin.distanceToSquared(tI) > (e.far - e.near) ** 2) || (tP.copy(n).invert(), tL.copy(e.ray).applyMatrix4(tP), (null === i.boundingBox || !1 !== tL.intersectsBox(i.boundingBox)) && this._computeIntersections(e, t, tL)));
  }
  _computeIntersections(e, t, i) {
    let r,
      n = this.geometry,
      a = this.material,
      s = n.index,
      o = n.attributes.position,
      l = n.attributes.uv,
      u = n.attributes.uv1,
      h = n.attributes.normal,
      c = n.groups,
      d = n.drawRange;
    if (null !== s) {
      if (Array.isArray(a)) for (let n = 0, o = c.length; n < o; n++) {
        let o = c[n],
          p = a[o.materialIndex],
          f = Math.max(o.start, d.start),
          m = Math.min(s.count, Math.min(o.start + o.count, d.start + d.count));
        for (let n = f; n < m; n += 3) (r = tH(this, p, e, i, l, u, h, s.getX(n), s.getX(n + 1), s.getX(n + 2))) && (r.faceIndex = Math.floor(n / 3), r.face.materialIndex = o.materialIndex, t.push(r));
      } else {
        let n = Math.max(0, d.start),
          o = Math.min(s.count, d.start + d.count);
        for (let c = n; c < o; c += 3) (r = tH(this, a, e, i, l, u, h, s.getX(c), s.getX(c + 1), s.getX(c + 2))) && (r.faceIndex = Math.floor(c / 3), t.push(r));
      }
    } else if (void 0 !== o) if (Array.isArray(a)) for (let n = 0, s = c.length; n < s; n++) {
      let s = c[n],
        p = a[s.materialIndex],
        f = Math.max(s.start, d.start),
        m = Math.min(o.count, Math.min(s.start + s.count, d.start + d.count));
      for (let n = f; n < m; n += 3) (r = tH(this, p, e, i, l, u, h, n, n + 1, n + 2)) && (r.faceIndex = Math.floor(n / 3), r.face.materialIndex = s.materialIndex, t.push(r));
    } else {
      let n = Math.max(0, d.start),
        s = Math.min(o.count, d.start + d.count);
      for (let o = n; o < s; o += 3) (r = tH(this, a, e, i, l, u, h, o, o + 1, o + 2)) && (r.faceIndex = Math.floor(o / 3), t.push(r));
    }
  }
}
function tH(e, t, i, r, n, a, s, o, l, u) {
  e.getVertexPosition(o, tU), e.getVertexPosition(l, tk), e.getVertexPosition(u, tF);
  let h = function (e, t, i, r, n, a, s, o) {
    if (null === (1 === t.side ? r.intersectTriangle(s, a, n, !0, o) : r.intersectTriangle(n, a, s, 0 === t.side, o))) return null;
    tj.copy(o), tj.applyMatrix4(e.matrixWorld);
    let l = i.ray.origin.distanceTo(tj);
    return l < i.near || l > i.far ? null : {
      distance: l,
      point: tj.clone(),
      object: e
    };
  }(e, t, i, r, tU, tk, tF, tz);
  if (h) {
    let e = new N();
    eq.getBarycoord(tz, tU, tk, tF, e), n && (h.uv = eq.getInterpolatedAttribute(n, o, l, u, e, new C())), a && (h.uv1 = eq.getInterpolatedAttribute(a, o, l, u, e, new C())), s && (h.normal = eq.getInterpolatedAttribute(s, o, l, u, e, new N()), h.normal.dot(r.direction) > 0 && h.normal.multiplyScalar(-1));
    let t = {
      a: o,
      b: l,
      c: u,
      normal: new N(),
      materialIndex: 0
    };
    eq.getNormal(tU, tk, tF, t.normal), h.face = t, h.barycoord = e;
  }
  return h;
}
class tV extends X {
  constructor(e = null, t = 1, i = 1, r, n, a, s, o, l = 1003, u = 1003, h, c) {
    super(null, a, s, o, l, u, r, n, h, c), this.isDataTexture = !0, this.image = {
      data: e,
      width: t,
      height: i
    }, this.generateMipmaps = !1, this.flipY = !1, this.unpackAlignment = 1;
  }
}
let tW = new th(),
  tX = new C(.5, .5),
  t$ = new N();
class tq {
  constructor(e = new tM(), t = new tM(), i = new tM(), r = new tM(), n = new tM(), a = new tM()) {
    this.planes = [e, t, i, r, n, a];
  }
  set(e, t, i, r, n, a) {
    let s = this.planes;
    return s[0].copy(e), s[1].copy(t), s[2].copy(i), s[3].copy(r), s[4].copy(n), s[5].copy(a), this;
  }
  copy(e) {
    let t = this.planes;
    for (let i = 0; i < 6; i++) t[i].copy(e.planes[i]);
    return this;
  }
  setFromProjectionMatrix(e, t = 2e3, i = !1) {
    let r = this.planes,
      n = e.elements,
      a = n[0],
      s = n[1],
      o = n[2],
      l = n[3],
      u = n[4],
      h = n[5],
      c = n[6],
      d = n[7],
      p = n[8],
      f = n[9],
      m = n[10],
      g = n[11],
      v = n[12],
      x = n[13],
      _ = n[14],
      y = n[15];
    if (r[0].setComponents(l - a, d - u, g - p, y - v).normalize(), r[1].setComponents(l + a, d + u, g + p, y + v).normalize(), r[2].setComponents(l + s, d + h, g + f, y + x).normalize(), r[3].setComponents(l - s, d - h, g - f, y - x).normalize(), i) r[4].setComponents(o, c, m, _).normalize(), r[5].setComponents(l - o, d - c, g - m, y - _).normalize();else if (r[4].setComponents(l - o, d - c, g - m, y - _).normalize(), 2e3 === t) r[5].setComponents(l + o, d + c, g + m, y + _).normalize();else if (2001 === t) r[5].setComponents(o, c, m, _).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: " + t);
    return this;
  }
  intersectsObject(e) {
    if (void 0 !== e.boundingSphere) null === e.boundingSphere && e.computeBoundingSphere(), tW.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else {
      let t = e.geometry;
      null === t.boundingSphere && t.computeBoundingSphere(), tW.copy(t.boundingSphere).applyMatrix4(e.matrixWorld);
    }
    return this.intersectsSphere(tW);
  }
  intersectsSprite(e) {
    return tW.center.set(0, 0, 0), tW.radius = .7071067811865476 + tX.distanceTo(e.center), tW.applyMatrix4(e.matrixWorld), this.intersectsSphere(tW);
  }
  intersectsSphere(e) {
    let t = this.planes,
      i = e.center,
      r = -e.radius;
    for (let e = 0; e < 6; e++) if (t[e].distanceToPoint(i) < r) return !1;
    return !0;
  }
  intersectsBox(e) {
    let t = this.planes;
    for (let i = 0; i < 6; i++) {
      let r = t[i];
      if (t$.x = r.normal.x > 0 ? e.max.x : e.min.x, t$.y = r.normal.y > 0 ? e.max.y : e.min.y, t$.z = r.normal.z > 0 ? e.max.z : e.min.z, 0 > r.distanceToPoint(t$)) return !1;
    }
    return !0;
  }
  containsPoint(e) {
    let t = this.planes;
    for (let i = 0; i < 6; i++) if (0 > t[i].distanceToPoint(e)) return !1;
    return !0;
  }
  clone() {
    return new this.constructor().copy(this);
  }
}
let tY = new K();
class tZ {
  constructor() {
    this.coordinateSystem = 2e3, this._frustums = [], this._count = 0;
  }
  setFromArrayCamera(e) {
    let t = e.cameras,
      i = this._frustums;
    for (let e = 0; e < t.length; e++) {
      let r = t[e];
      tY.multiplyMatrices(r.projectionMatrix, r.matrixWorldInverse), void 0 === i[e] && (i[e] = new tq()), i[e].setFromProjectionMatrix(tY, r.coordinateSystem, r.reversedDepth);
    }
    return this._count = t.length, this;
  }
  getFrustum(e) {
    return this._frustums[e];
  }
  intersectsObject(e) {
    let t = this._frustums;
    for (let i = 0; i < this._count; i++) if (t[i].intersectsObject(e)) return !0;
    return !1;
  }
  intersectsSprite(e) {
    let t = this._frustums;
    for (let i = 0; i < this._count; i++) if (t[i].intersectsSprite(e)) return !0;
    return !1;
  }
  intersectsSphere(e) {
    let t = this._frustums;
    for (let i = 0; i < this._count; i++) if (t[i].intersectsSphere(e)) return !0;
    return !1;
  }
  intersectsBox(e) {
    let t = this._frustums;
    for (let i = 0; i < this._count; i++) if (t[i].intersectsBox(e)) return !0;
    return !1;
  }
  containsPoint(e) {
    let t = this._frustums;
    for (let i = 0; i < this._count; i++) if (t[i].containsPoint(e)) return !0;
    return !1;
  }
  copy(e) {
    this.coordinateSystem = e.coordinateSystem;
    let t = this._frustums,
      i = e._frustums;
    for (let r = 0; r < e._count; r++) void 0 === t[r] && (t[r] = new tq()), t[r].copy(i[r]);
    return this._count = e._count, this;
  }
  clone() {
    return new tZ().copy(this);
  }
}
class tK extends tS {
  constructor(e) {
    super(), this.isLineBasicMaterial = !0, this.type = "LineBasicMaterial", this.color = new eL(0xffffff), this.map = null, this.linewidth = 1, this.linecap = "round", this.linejoin = "round", this.fog = !0, this.setValues(e);
  }
  copy(e) {
    return super.copy(e), this.color.copy(e.color), this.map = e.map, this.linewidth = e.linewidth, this.linecap = e.linecap, this.linejoin = e.linejoin, this.fog = e.fog, this;
  }
}
let tJ = new N(),
  tQ = new N(),
  t0 = new K(),
  t1 = new tR(),
  t2 = new th(),
  t3 = new N(),
  t5 = new N();
class t4 extends eS {
  constructor(e = new tx(), t = new tK()) {
    super(), this.isLine = !0, this.type = "Line", this.geometry = e, this.material = t, this.morphTargetDictionary = void 0, this.morphTargetInfluences = void 0, this.updateMorphTargets();
  }
  copy(e, t) {
    return super.copy(e, t), void 0 !== e.morphTargetInfluences ? this.morphTargetInfluences = e.morphTargetInfluences.slice() : this.morphTargetInfluences = void 0, void 0 !== e.morphTargetDictionary ? this.morphTargetDictionary = Object.assign({}, e.morphTargetDictionary) : this.morphTargetDictionary = void 0, this.material = Array.isArray(e.material) ? e.material.slice() : e.material, this.geometry = e.geometry, this;
  }
  computeLineDistances() {
    let e = this.geometry;
    if (null === e.index) {
      let t = e.attributes.position,
        i = [0];
      for (let e = 1, r = t.count; e < r; e++) tJ.fromBufferAttribute(t, e - 1), tQ.fromBufferAttribute(t, e), i[e] = i[e - 1], i[e] += tJ.distanceTo(tQ);
      e.setAttribute("lineDistance", new ts(i, 1));
    } else v("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");
    return this;
  }
  intersectsFrustum(e) {
    return e.intersectsObject(this);
  }
  raycast(e, t) {
    let i = this.geometry,
      r = this.matrixWorld,
      n = e.params.Line.threshold,
      a = i.drawRange;
    if (null === i.boundingSphere && i.computeBoundingSphere(), t2.copy(i.boundingSphere), t2.applyMatrix4(r), t2.radius += n, !1 === e.ray.intersectsSphere(t2)) return;
    t0.copy(r).invert(), t1.copy(e.ray).applyMatrix4(t0);
    let s = n / ((this.scale.x + this.scale.y + this.scale.z) / 3),
      o = s * s,
      l = this.isLineSegments ? 2 : 1,
      u = i.index,
      h = i.attributes.position;
    if (null !== u) {
      let i = Math.max(0, a.start),
        r = Math.min(u.count, a.start + a.count);
      for (let n = i, a = r - 1; n < a; n += l) {
        let i = t6(this, e, t1, o, u.getX(n), u.getX(n + 1), n);
        i && t.push(i);
      }
      if (this.isLineLoop) {
        let n = t6(this, e, t1, o, u.getX(r - 1), u.getX(i), r - 1);
        n && t.push(n);
      }
    } else {
      let i = Math.max(0, a.start),
        r = Math.min(h.count, a.start + a.count);
      for (let n = i, a = r - 1; n < a; n += l) {
        let i = t6(this, e, t1, o, n, n + 1, n);
        i && t.push(i);
      }
      if (this.isLineLoop) {
        let n = t6(this, e, t1, o, r - 1, i, r - 1);
        n && t.push(n);
      }
    }
  }
  updateMorphTargets() {
    let e = this.geometry.morphAttributes,
      t = Object.keys(e);
    if (t.length > 0) {
      let i = e[t[0]];
      if (void 0 !== i) {
        this.morphTargetInfluences = [], this.morphTargetDictionary = {};
        for (let e = 0, t = i.length; e < t; e++) {
          let t = i[e].name || String(e);
          this.morphTargetInfluences.push(0), this.morphTargetDictionary[t] = e;
        }
      }
    }
  }
}
function t6(e, t, i, r, n, a, s) {
  let o = e.geometry.attributes.position;
  if (tJ.fromBufferAttribute(o, n), tQ.fromBufferAttribute(o, a), i.distanceSqToSegment(tJ, tQ, t3, t5) > r) return;
  t3.applyMatrix4(e.matrixWorld);
  let l = t.ray.origin.distanceTo(t3);
  if (!(l < t.near) && !(l > t.far)) return {
    distance: l,
    point: t5.clone().applyMatrix4(e.matrixWorld),
    index: s,
    face: null,
    faceIndex: null,
    barycoord: null,
    object: e
  };
}
let t8 = new N(),
  t9 = new N();
class t7 extends t4 {
  constructor(e, t) {
    super(e, t), this.isLineSegments = !0, this.type = "LineSegments";
  }
  computeLineDistances() {
    let e = this.geometry;
    if (null === e.index) {
      let t = e.attributes.position,
        i = [];
      for (let e = 0, r = t.count; e < r; e += 2) t8.fromBufferAttribute(t, e), t9.fromBufferAttribute(t, e + 1), i[e] = 0 === e ? 0 : i[e - 1], i[e + 1] = i[e] + t8.distanceTo(t9);
      e.setAttribute("lineDistance", new ts(i, 1));
    } else v("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");
    return this;
  }
}
class ie extends tS {
  constructor(e) {
    super(), this.isPointsMaterial = !0, this.type = "PointsMaterial", this.color = new eL(0xffffff), this.map = null, this.alphaMap = null, this.size = 1, this.sizeAttenuation = !0, this.fog = !0, this.setValues(e);
  }
  copy(e) {
    return super.copy(e), this.color.copy(e.color), this.map = e.map, this.alphaMap = e.alphaMap, this.size = e.size, this.sizeAttenuation = e.sizeAttenuation, this.fog = e.fog, this;
  }
}
let it = new K(),
  ii = new tR(),
  ir = new th(),
  ia = new N();
class is extends eS {
  constructor(e = new tx(), t = new ie()) {
    super(), this.isPoints = !0, this.type = "Points", this.geometry = e, this.material = t, this.morphTargetDictionary = void 0, this.morphTargetInfluences = void 0, this.updateMorphTargets();
  }
  copy(e, t) {
    return super.copy(e, t), void 0 !== e.morphTargetInfluences ? this.morphTargetInfluences = e.morphTargetInfluences.slice() : this.morphTargetInfluences = void 0, void 0 !== e.morphTargetDictionary ? this.morphTargetDictionary = Object.assign({}, e.morphTargetDictionary) : this.morphTargetDictionary = void 0, this.material = Array.isArray(e.material) ? e.material.slice() : e.material, this.geometry = e.geometry, this;
  }
  intersectsFrustum(e) {
    return e.intersectsObject(this);
  }
  raycast(e, t) {
    let i = this.geometry,
      r = this.matrixWorld,
      n = e.params.Points.threshold,
      a = i.drawRange;
    if (null === i.boundingSphere && i.computeBoundingSphere(), ir.copy(i.boundingSphere), ir.applyMatrix4(r), ir.radius += n, !1 === e.ray.intersectsSphere(ir)) return;
    it.copy(r).invert(), ii.copy(e.ray).applyMatrix4(it);
    let s = n / ((this.scale.x + this.scale.y + this.scale.z) / 3),
      o = s * s,
      l = i.index,
      u = i.attributes.position;
    if (null !== l) {
      let i = Math.max(0, a.start),
        n = Math.min(l.count, a.start + a.count);
      for (let a = i; a < n; a++) {
        let i = l.getX(a);
        ia.fromBufferAttribute(u, i), io(ia, i, o, r, e, t, this);
      }
    } else {
      let i = Math.max(0, a.start),
        n = Math.min(u.count, a.start + a.count);
      for (let a = i; a < n; a++) ia.fromBufferAttribute(u, a), io(ia, a, o, r, e, t, this);
    }
  }
  updateMorphTargets() {
    let e = this.geometry.morphAttributes,
      t = Object.keys(e);
    if (t.length > 0) {
      let i = e[t[0]];
      if (void 0 !== i) {
        this.morphTargetInfluences = [], this.morphTargetDictionary = {};
        for (let e = 0, t = i.length; e < t; e++) {
          let t = i[e].name || String(e);
          this.morphTargetInfluences.push(0), this.morphTargetDictionary[t] = e;
        }
      }
    }
  }
}
function io(e, t, i, r, n, a, s) {
  let o = ii.distanceSqToPoint(e);
  if (o < i) {
    let i = new N();
    ii.closestPointToPoint(e, i), i.applyMatrix4(r);
    let l = n.ray.origin.distanceTo(i);
    if (l < n.near || l > n.far) return;
    a.push({
      distance: l,
      distanceToRay: Math.sqrt(o),
      point: i,
      index: t,
      face: null,
      faceIndex: null,
      barycoord: null,
      object: s
    });
  }
}
class il extends X {
  constructor(e = [], t = 301, i, r, n, a, s, o, l, u) {
    super(e, t, i, r, n, a, s, o, l, u), this.isCubeTexture = !0, this.flipY = !1;
  }
  get images() {
    return this.image;
  }
  set images(e) {
    this.image = e;
  }
}
class iu extends X {
  constructor(e, t, i = 1014, r, n, a, s = 1003, o = 1003, l, u = 1026, h = 1) {
    if (1026 !== u && 1027 !== u) throw Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");
    super({
      width: e,
      height: t,
      depth: h
    }, r, n, a, s, o, u, i, l), this.isDepthTexture = !0, this.flipY = !1, this.generateMipmaps = !1, this.compareFunction = null;
  }
  copy(e) {
    return super.copy(e), this.source = new G(Object.assign({}, e.image)), this.compareFunction = e.compareFunction, this;
  }
  toJSON(e) {
    let t = super.toJSON(e);
    return t.compareFunction = this.compareFunction, t;
  }
}
class ih extends iu {
  constructor(e, t = 1014, i = 301, r, n, a = 1003, s = 1003, o, l = 1026) {
    let u = {
      width: e,
      height: e,
      depth: 1
    };
    super(e, e, t, i, r, n, a, s, o, l), this.image = [u, u, u, u, u, u], this.isCubeDepthTexture = !0, this.isCubeTexture = !0;
  }
  get images() {
    return this.image;
  }
  set images(e) {
    this.image = e;
  }
}
class ic extends X {
  constructor(e = null) {
    super(), this.sourceTexture = e, this.isExternalTexture = !0;
  }
  copy(e) {
    return super.copy(e), this.sourceTexture = e.sourceTexture, this;
  }
}
class id extends tx {
  constructor(e = 1, t = 1, i = 1, r = 1, n = 1, a = 1) {
    super(), this.type = "BoxGeometry", this.parameters = {
      width: e,
      height: t,
      depth: i,
      widthSegments: r,
      heightSegments: n,
      depthSegments: a
    };
    let s = this;
    r = Math.floor(r), n = Math.floor(n);
    let o = [],
      l = [],
      u = [],
      h = [],
      c = 0,
      d = 0;
    function p(e, t, i, r, n, a, p, f, m, g, v) {
      let x = a / m,
        _ = p / g,
        y = a / 2,
        b = p / 2,
        M = f / 2,
        w = m + 1,
        S = g + 1,
        E = 0,
        T = 0,
        A = new N();
      for (let a = 0; a < S; a++) {
        let s = a * _ - b;
        for (let o = 0; o < w; o++) {
          let c = o * x - y;
          A[e] = c * r, A[t] = s * n, A[i] = M, l.push(A.x, A.y, A.z), A[e] = 0, A[t] = 0, A[i] = f > 0 ? 1 : -1, u.push(A.x, A.y, A.z), h.push(o / m), h.push(1 - a / g), E += 1;
        }
      }
      for (let e = 0; e < g; e++) for (let t = 0; t < m; t++) {
        let i = c + t + w * e,
          r = c + t + w * (e + 1),
          n = c + (t + 1) + w * (e + 1),
          a = c + (t + 1) + w * e;
        o.push(i, r, a), o.push(r, n, a), T += 6;
      }
      s.addGroup(d, T, v), d += T, c += E;
    }
    p("z", "y", "x", -1, -1, i, t, e, a = Math.floor(a), n, 0), p("z", "y", "x", 1, -1, i, t, -e, a, n, 1), p("x", "z", "y", 1, 1, e, i, t, r, a, 2), p("x", "z", "y", 1, -1, e, i, -t, r, a, 3), p("x", "y", "z", 1, -1, e, t, i, r, n, 4), p("x", "y", "z", -1, -1, e, t, -i, r, n, 5), this.setIndex(o), this.setAttribute("position", new ts(l, 3)), this.setAttribute("normal", new ts(u, 3)), this.setAttribute("uv", new ts(h, 2));
  }
  copy(e) {
    return super.copy(e), this.parameters = Object.assign({}, e.parameters), this;
  }
  static fromJSON(e) {
    return new id(e.width, e.height, e.depth, e.widthSegments, e.heightSegments, e.depthSegments);
  }
}
class ip extends tx {
  constructor(e = [], t = [], i = 1, r = 0) {
    super(), this.type = "PolyhedronGeometry", this.parameters = {
      vertices: e,
      indices: t,
      radius: i,
      detail: r
    };
    let n = [],
      a = [];
    function s(e) {
      n.push(e.x, e.y, e.z);
    }
    function o(t, i) {
      let r = 3 * t;
      i.x = e[r + 0], i.y = e[r + 1], i.z = e[r + 2];
    }
    function l(e, t, i, r) {
      r < 0 && 1 === e.x && (a[t] = e.x - 1), 0 === i.x && 0 === i.z && (a[t] = r / 2 / Math.PI + .5);
    }
    function u(e) {
      return Math.atan2(e.z, -e.x);
    }
    (function (e) {
      let i = new N(),
        r = new N(),
        n = new N();
      for (let a = 0; a < t.length; a += 3) o(t[a + 0], i), o(t[a + 1], r), o(t[a + 2], n), function (e, t, i, r) {
        let n = r + 1,
          a = [];
        for (let r = 0; r <= n; r++) {
          a[r] = [];
          let s = e.clone().lerp(i, r / n),
            o = t.clone().lerp(i, r / n),
            l = n - r;
          for (let e = 0; e <= l; e++) 0 === e && r === n ? a[r][e] = s : a[r][e] = s.clone().lerp(o, e / l);
        }
        for (let e = 0; e < n; e++) for (let t = 0; t < 2 * (n - e) - 1; t++) {
          let i = Math.floor(t / 2);
          t % 2 == 0 ? (s(a[e][i + 1]), s(a[e + 1][i]), s(a[e][i])) : (s(a[e][i + 1]), s(a[e + 1][i + 1]), s(a[e + 1][i]));
        }
      }(i, r, n, e);
    })(r), function (e) {
      let t = new N();
      for (let i = 0; i < n.length; i += 3) t.x = n[i + 0], t.y = n[i + 1], t.z = n[i + 2], t.normalize().multiplyScalar(e), n[i + 0] = t.x, n[i + 1] = t.y, n[i + 2] = t.z;
    }(i), function () {
      let e = new N();
      for (let i = 0; i < n.length; i += 3) {
        var t;
        e.x = n[i + 0], e.y = n[i + 1], e.z = n[i + 2];
        let r = u(e) / 2 / Math.PI + .5,
          s = Math.atan2(-(t = e).y, Math.sqrt(t.x * t.x + t.z * t.z)) / Math.PI + .5;
        a.push(r, 1 - s);
      }
      (function () {
        let e = new N(),
          t = new N(),
          i = new N(),
          r = new N(),
          s = new C(),
          o = new C(),
          h = new C();
        for (let c = 0, d = 0; c < n.length; c += 9, d += 6) {
          e.set(n[c + 0], n[c + 1], n[c + 2]), t.set(n[c + 3], n[c + 4], n[c + 5]), i.set(n[c + 6], n[c + 7], n[c + 8]), s.set(a[d + 0], a[d + 1]), o.set(a[d + 2], a[d + 3]), h.set(a[d + 4], a[d + 5]), r.copy(e).add(t).add(i).divideScalar(3);
          let p = u(r);
          l(s, d + 0, e, p), l(o, d + 2, t, p), l(h, d + 4, i, p);
        }
      })(), function () {
        for (let e = 0; e < a.length; e += 6) {
          let t = a[e + 0],
            i = a[e + 2],
            r = a[e + 4],
            n = Math.max(t, i, r),
            s = Math.min(t, i, r);
          n > .9 && s < .1 && (t < .2 && (a[e + 0] += 1), i < .2 && (a[e + 2] += 1), r < .2 && (a[e + 4] += 1));
        }
      }();
    }(), this.setAttribute("position", new ts(n, 3)), this.setAttribute("normal", new ts(n.slice(), 3)), this.setAttribute("uv", new ts(a, 2)), 0 === r ? this.computeVertexNormals() : this.normalizeNormals();
  }
  copy(e) {
    return super.copy(e), this.parameters = Object.assign({}, e.parameters), this;
  }
  static fromJSON(e) {
    return new ip(e.vertices, e.indices, e.radius, e.detail);
  }
}
let im = new N(),
  ig = new N(),
  iv = new N(),
  ix = new eq();
class i_ extends tx {
  constructor(e = null, t = 1) {
    if (super(), this.type = "EdgesGeometry", this.parameters = {
      geometry: e,
      thresholdAngle: t
    }, null !== e) {
      let i = Math.cos(w * t),
        r = e.getIndex(),
        n = e.getAttribute("position"),
        a = r ? r.count : n.count,
        s = [0, 0, 0],
        o = ["a", "b", "c"],
        l = [,,,],
        u = new Map(),
        h = [];
      for (let e = 0; e < a; e += 3) {
        r ? (s[0] = r.getX(e), s[1] = r.getX(e + 1), s[2] = r.getX(e + 2)) : (s[0] = e, s[1] = e + 1, s[2] = e + 2);
        let {
          a: t,
          b: a,
          c
        } = ix;
        if (t.fromBufferAttribute(n, s[0]), a.fromBufferAttribute(n, s[1]), c.fromBufferAttribute(n, s[2]), ix.getNormal(iv), l[0] = `${Math.round(1e4 * t.x)},${Math.round(1e4 * t.y)},${Math.round(1e4 * t.z)}`, l[1] = `${Math.round(1e4 * a.x)},${Math.round(1e4 * a.y)},${Math.round(1e4 * a.z)}`, l[2] = `${Math.round(1e4 * c.x)},${Math.round(1e4 * c.y)},${Math.round(1e4 * c.z)}`, l[0] !== l[1] && l[1] !== l[2] && l[2] !== l[0]) for (let e = 0; e < 3; e++) {
          let t = (e + 1) % 3,
            r = l[e],
            n = l[t],
            a = ix[o[e]],
            c = ix[o[t]],
            d = `${r}_${n}`,
            p = `${n}_${r}`,
            f = u.get(p);
          f ? (iv.dot(f.normal) <= i && (h.push(a.x, a.y, a.z), h.push(c.x, c.y, c.z)), u.set(p, null)) : u.has(d) || u.set(d, {
            index0: s[e],
            index1: s[t],
            normal: iv.clone()
          });
        }
      }
      for (let e of u.values()) if (e) {
        let {
          index0: t,
          index1: i
        } = e;
        im.fromBufferAttribute(n, t), ig.fromBufferAttribute(n, i), h.push(im.x, im.y, im.z), h.push(ig.x, ig.y, ig.z);
      }
      this.setAttribute("position", new ts(h, 3));
    }
  }
  copy(e) {
    return super.copy(e), this.parameters = Object.assign({}, e.parameters), this;
  }
}
class iy {
  constructor() {
    this.type = "Curve", this.arcLengthDivisions = 200, this.needsUpdate = !1, this.cacheArcLengths = null;
  }
  getPoint() {
    v("Curve: .getPoint() not implemented.");
  }
  getPointAt(e, t) {
    let i = this.getUtoTmapping(e);
    return this.getPoint(i, t);
  }
  getPoints(e = 5) {
    let t = [];
    for (let i = 0; i <= e; i++) t.push(this.getPoint(i / e));
    return t;
  }
  getSpacedPoints(e = 5) {
    let t = [];
    for (let i = 0; i <= e; i++) t.push(this.getPointAt(i / e));
    return t;
  }
  getLength() {
    let e = this.getLengths();
    return e[e.length - 1];
  }
  getLengths(e = this.arcLengthDivisions) {
    if (this.cacheArcLengths && this.cacheArcLengths.length === e + 1 && !this.needsUpdate) return this.cacheArcLengths;
    this.needsUpdate = !1;
    let t = [],
      i,
      r = this.getPoint(0),
      n = 0;
    t.push(0);
    for (let a = 1; a <= e; a++) t.push(n += (i = this.getPoint(a / e)).distanceTo(r)), r = i;
    return this.cacheArcLengths = t, t;
  }
  updateArcLengths() {
    this.needsUpdate = !0, this.getLengths();
  }
  getUtoTmapping(e, t = null) {
    let i,
      r = this.getLengths(),
      n = 0,
      a = r.length;
    i = t || e * r[a - 1];
    let s = 0,
      o = a - 1,
      l;
    for (; s <= o;) if ((l = r[n = Math.floor(s + (o - s) / 2)] - i) < 0) s = n + 1;else if (l > 0) o = n - 1;else {
      o = n;
      break;
    }
    if (r[n = o] === i) return n / (a - 1);
    let u = r[n],
      h = r[n + 1];
    return (n + (i - u) / (h - u)) / (a - 1);
  }
  getTangent(e, t) {
    let i = e - 1e-4,
      r = e + 1e-4;
    i < 0 && (i = 0), r > 1 && (r = 1);
    let n = this.getPoint(i),
      a = this.getPoint(r),
      s = t || (n.isVector2 ? new C() : new N());
    return s.copy(a).sub(n).normalize(), s;
  }
  getTangentAt(e, t) {
    let i = this.getUtoTmapping(e);
    return this.getTangent(i, t);
  }
  computeFrenetFrames(e, t = !1) {
    let i = new N(),
      r = [],
      n = [],
      a = [],
      s = new N(),
      o = new K();
    for (let t = 0; t <= e; t++) {
      let i = t / e;
      r[t] = this.getTangentAt(i, new N());
    }
    n[0] = new N(), a[0] = new N();
    let l = Number.MAX_VALUE,
      u = Math.abs(r[0].x),
      h = Math.abs(r[0].y),
      c = Math.abs(r[0].z);
    u <= l && (l = u, i.set(1, 0, 0)), h <= l && (l = h, i.set(0, 1, 0)), c <= l && i.set(0, 0, 1), s.crossVectors(r[0], i).normalize(), n[0].crossVectors(r[0], s), a[0].crossVectors(r[0], n[0]);
    for (let t = 1; t <= e; t++) {
      if (n[t] = n[t - 1].clone(), a[t] = a[t - 1].clone(), s.crossVectors(r[t - 1], r[t]), s.length() > Number.EPSILON) {
        s.normalize();
        let e = Math.acos(T(r[t - 1].dot(r[t]), -1, 1));
        n[t].applyMatrix4(o.makeRotationAxis(s, e));
      }
      a[t].crossVectors(r[t], n[t]);
    }
    if (!0 === t) {
      let t = Math.acos(T(n[0].dot(n[e]), -1, 1));
      t /= e, r[0].dot(s.crossVectors(n[0], n[e])) > 0 && (t = -t);
      for (let i = 1; i <= e; i++) n[i].applyMatrix4(o.makeRotationAxis(r[i], t * i)), a[i].crossVectors(r[i], n[i]);
    }
    return {
      tangents: r,
      normals: n,
      binormals: a
    };
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(e) {
    return this.arcLengthDivisions = e.arcLengthDivisions, this.cacheArcLengths = null, this;
  }
  toJSON() {
    let e = {
      metadata: {
        version: 4.7,
        type: "Curve",
        generator: "Curve.toJSON"
      }
    };
    return e.arcLengthDivisions = this.arcLengthDivisions, e.type = this.type, e;
  }
  fromJSON(e) {
    return this.arcLengthDivisions = e.arcLengthDivisions, this.cacheArcLengths = null, this;
  }
}
class ib extends iy {
  constructor(e = 0, t = 0, i = 1, r = 1, n = 0, a = 2 * Math.PI, s = !1, o = 0) {
    super(), this.isEllipseCurve = !0, this.type = "EllipseCurve", this.aX = e, this.aY = t, this.xRadius = i, this.yRadius = r, this.aStartAngle = n, this.aEndAngle = a, this.aClockwise = s, this.aRotation = o;
  }
  getPoint(e, t = new C()) {
    let i = 2 * Math.PI,
      r = this.aEndAngle - this.aStartAngle,
      n = Math.abs(r) < Number.EPSILON;
    for (; r < 0;) r += i;
    for (; r > i;) r -= i;
    r < Number.EPSILON && (r = n ? 0 : i), !0 !== this.aClockwise || n || (r === i ? r = -i : r -= i);
    let a = this.aStartAngle + e * r,
      s = this.aX + this.xRadius * Math.cos(a),
      o = this.aY + this.yRadius * Math.sin(a);
    if (0 !== this.aRotation) {
      let e = Math.cos(this.aRotation),
        t = Math.sin(this.aRotation),
        i = s - this.aX,
        r = o - this.aY;
      s = i * e - r * t + this.aX, o = i * t + r * e + this.aY;
    }
    return t.set(s, o);
  }
  copy(e) {
    return super.copy(e), this.aX = e.aX, this.aY = e.aY, this.xRadius = e.xRadius, this.yRadius = e.yRadius, this.aStartAngle = e.aStartAngle, this.aEndAngle = e.aEndAngle, this.aClockwise = e.aClockwise, this.aRotation = e.aRotation, this;
  }
  toJSON() {
    let e = super.toJSON();
    return e.aX = this.aX, e.aY = this.aY, e.xRadius = this.xRadius, e.yRadius = this.yRadius, e.aStartAngle = this.aStartAngle, e.aEndAngle = this.aEndAngle, e.aClockwise = this.aClockwise, e.aRotation = this.aRotation, e;
  }
  fromJSON(e) {
    return super.fromJSON(e), this.aX = e.aX, this.aY = e.aY, this.xRadius = e.xRadius, this.yRadius = e.yRadius, this.aStartAngle = e.aStartAngle, this.aEndAngle = e.aEndAngle, this.aClockwise = e.aClockwise, this.aRotation = e.aRotation, this;
  }
}
function iM() {
  let e = 0,
    t = 0,
    i = 0,
    r = 0;
  function n(n, a, s, o) {
    e = n, t = s, i = -3 * n + 3 * a - 2 * s - o, r = 2 * n - 2 * a + s + o;
  }
  return {
    initCatmullRom: function (e, t, i, r, a) {
      n(t, i, a * (i - e), a * (r - t));
    },
    initNonuniformCatmullRom: function (e, t, i, r, a, s, o) {
      let l = (t - e) / a - (i - e) / (a + s) + (i - t) / s,
        u = (i - t) / s - (r - t) / (s + o) + (r - i) / o;
      n(t, i, l *= s, u *= s);
    },
    calc: function (n) {
      let a = n * n;
      return e + t * n + i * a + a * n * r;
    }
  };
}
let iw = new N(),
  iS = new N(),
  iE = new iM(),
  iT = new iM(),
  iA = new iM();
function iC(e, t, i, r, n) {
  let a = (r - t) * .5,
    s = (n - i) * .5,
    o = e * e;
  return e * o * (2 * i - 2 * r + a + s) + (-3 * i + 3 * r - 2 * a - s) * o + a * e + i;
}
function iR(e, t, i, r) {
  let n;
  return (n = 1 - e) * n * t + 2 * (1 - e) * e * i + e * e * r;
}
function iN(e, t, i, r, n) {
  let a, s;
  return (a = 1 - e) * a * a * t + 3 * (s = 1 - e) * s * e * i + 3 * (1 - e) * e * e * r + e * e * e * n;
}
class iP extends iy {
  constructor(e = new C(), t = new C(), i = new C(), r = new C()) {
    super(), this.isCubicBezierCurve = !0, this.type = "CubicBezierCurve", this.v0 = e, this.v1 = t, this.v2 = i, this.v3 = r;
  }
  getPoint(e, t = new C()) {
    let i = this.v0,
      r = this.v1,
      n = this.v2,
      a = this.v3;
    return t.set(iN(e, i.x, r.x, n.x, a.x), iN(e, i.y, r.y, n.y, a.y)), t;
  }
  copy(e) {
    return super.copy(e), this.v0.copy(e.v0), this.v1.copy(e.v1), this.v2.copy(e.v2), this.v3.copy(e.v3), this;
  }
  toJSON() {
    let e = super.toJSON();
    return e.v0 = this.v0.toArray(), e.v1 = this.v1.toArray(), e.v2 = this.v2.toArray(), e.v3 = this.v3.toArray(), e;
  }
  fromJSON(e) {
    return super.fromJSON(e), this.v0.fromArray(e.v0), this.v1.fromArray(e.v1), this.v2.fromArray(e.v2), this.v3.fromArray(e.v3), this;
  }
}
class iL extends iy {
  constructor(e = new C(), t = new C()) {
    super(), this.isLineCurve = !0, this.type = "LineCurve", this.v1 = e, this.v2 = t;
  }
  getPoint(e, t = new C()) {
    return 1 === e ? t.copy(this.v2) : (t.copy(this.v2).sub(this.v1), t.multiplyScalar(e).add(this.v1)), t;
  }
  getPointAt(e, t) {
    return this.getPoint(e, t);
  }
  getTangent(e, t = new C()) {
    return t.subVectors(this.v2, this.v1).normalize();
  }
  getTangentAt(e, t) {
    return this.getTangent(e, t);
  }
  copy(e) {
    return super.copy(e), this.v1.copy(e.v1), this.v2.copy(e.v2), this;
  }
  toJSON() {
    let e = super.toJSON();
    return e.v1 = this.v1.toArray(), e.v2 = this.v2.toArray(), e;
  }
  fromJSON(e) {
    return super.fromJSON(e), this.v1.fromArray(e.v1), this.v2.fromArray(e.v2), this;
  }
}
class iD extends iy {
  constructor(e = new C(), t = new C(), i = new C()) {
    super(), this.isQuadraticBezierCurve = !0, this.type = "QuadraticBezierCurve", this.v0 = e, this.v1 = t, this.v2 = i;
  }
  getPoint(e, t = new C()) {
    let i = this.v0,
      r = this.v1,
      n = this.v2;
    return t.set(iR(e, i.x, r.x, n.x), iR(e, i.y, r.y, n.y)), t;
  }
  copy(e) {
    return super.copy(e), this.v0.copy(e.v0), this.v1.copy(e.v1), this.v2.copy(e.v2), this;
  }
  toJSON() {
    let e = super.toJSON();
    return e.v0 = this.v0.toArray(), e.v1 = this.v1.toArray(), e.v2 = this.v2.toArray(), e;
  }
  fromJSON(e) {
    return super.fromJSON(e), this.v0.fromArray(e.v0), this.v1.fromArray(e.v1), this.v2.fromArray(e.v2), this;
  }
}
class iI extends iy {
  constructor(e = []) {
    super(), this.isSplineCurve = !0, this.type = "SplineCurve", this.points = e;
  }
  getPoint(e, t = new C()) {
    let i = this.points,
      r = (i.length - 1) * e,
      n = Math.floor(r),
      a = r - n,
      s = i[0 === n ? n : n - 1],
      o = i[n],
      l = i[n > i.length - 2 ? i.length - 1 : n + 1],
      u = i[n > i.length - 3 ? i.length - 1 : n + 2];
    return t.set(iC(a, s.x, o.x, l.x, u.x), iC(a, s.y, o.y, l.y, u.y)), t;
  }
  copy(e) {
    super.copy(e), this.points = [];
    for (let t = 0, i = e.points.length; t < i; t++) {
      let i = e.points[t];
      this.points.push(i.clone());
    }
    return this;
  }
  toJSON() {
    let e = super.toJSON();
    e.points = [];
    for (let t = 0, i = this.points.length; t < i; t++) {
      let i = this.points[t];
      e.points.push(i.toArray());
    }
    return e;
  }
  fromJSON(e) {
    super.fromJSON(e), this.points = [];
    for (let t = 0, i = e.points.length; t < i; t++) {
      let i = e.points[t];
      this.points.push(new C().fromArray(i));
    }
    return this;
  }
}
class iU extends ip {
  constructor(e = 1, t = 0) {
    let i = (1 + Math.sqrt(5)) / 2;
    super([-1, i, 0, 1, i, 0, -1, -i, 0, 1, -i, 0, 0, -1, i, 0, 1, i, 0, -1, -i, 0, 1, -i, i, 0, -1, i, 0, 1, -i, 0, -1, -i, 0, 1], [0, 11, 5, 0, 5, 1, 0, 1, 7, 0, 7, 10, 0, 10, 11, 1, 5, 9, 5, 11, 4, 11, 10, 2, 10, 7, 6, 7, 1, 8, 3, 9, 4, 3, 4, 2, 3, 2, 6, 3, 6, 8, 3, 8, 9, 4, 9, 5, 2, 4, 11, 6, 2, 10, 8, 6, 7, 9, 8, 1], e, t), this.type = "IcosahedronGeometry", this.parameters = {
      radius: e,
      detail: t
    };
  }
  static fromJSON(e) {
    return new iU(e.radius, e.detail);
  }
}
class ik extends tx {
  constructor(e = 1, t = 1, i = 1, r = 1) {
    super(), this.type = "PlaneGeometry", this.parameters = {
      width: e,
      height: t,
      widthSegments: i,
      heightSegments: r
    };
    let n = e / 2,
      a = t / 2,
      s = Math.floor(i),
      o = Math.floor(r),
      l = s + 1,
      u = o + 1,
      h = e / s,
      c = t / o,
      d = [],
      p = [],
      f = [],
      m = [];
    for (let e = 0; e < u; e++) {
      let t = e * c - a;
      for (let i = 0; i < l; i++) {
        let r = i * h - n;
        p.push(r, -t, 0), f.push(0, 0, 1), m.push(i / s), m.push(1 - e / o);
      }
    }
    for (let e = 0; e < o; e++) for (let t = 0; t < s; t++) {
      let i = t + l * e,
        r = t + l * (e + 1),
        n = t + 1 + l * (e + 1),
        a = t + 1 + l * e;
      d.push(i, r, a), d.push(r, n, a);
    }
    this.setIndex(d), this.setAttribute("position", new ts(p, 3)), this.setAttribute("normal", new ts(f, 3)), this.setAttribute("uv", new ts(m, 2));
  }
  copy(e) {
    return super.copy(e), this.parameters = Object.assign({}, e.parameters), this;
  }
  static fromJSON(e) {
    return new ik(e.width, e.height, e.widthSegments, e.heightSegments);
  }
}
function iF(e) {
  let t = {};
  for (let i in e) for (let r in t[i] = {}, e[i]) {
    let n = e[i][r];
    if (iB(n)) n.isRenderTargetTexture ? (v("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."), t[i][r] = null) : t[i][r] = n.clone();else if (Array.isArray(n)) {
      if (iB(n[0])) {
        let e = [];
        for (let t = 0, i = n.length; t < i; t++) e[t] = n[t].clone();
        t[i][r] = e;
      } else t[i][r] = n.slice();
    } else t[i][r] = n;
  }
  return t;
}
function iO(e) {
  let t = {};
  for (let i = 0; i < e.length; i++) {
    let r = iF(e[i]);
    for (let e in r) t[e] = r[e];
  }
  return t;
}
function iB(e) {
  return e && (e.isColor || e.isMatrix3 || e.isMatrix4 || e.isVector2 || e.isVector3 || e.isVector4 || e.isTexture || e.isQuaternion);
}
function iz(e) {
  let t = e.getRenderTarget();
  return null === t ? e.outputColorSpace : !0 === t.isXRRenderTarget ? t.texture.colorSpace : F.workingColorSpace;
}
class ij extends tS {
  constructor(e) {
    super(), this.isShaderMaterial = !0, this.type = "ShaderMaterial", this.defines = {}, this.uniforms = {}, this.uniformsGroups = [], this.vertexShader = "void main() {\n	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );\n}", this.fragmentShader = "void main() {\n	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );\n}", this.linewidth = 1, this.wireframe = !1, this.wireframeLinewidth = 1, this.fog = !1, this.lights = !1, this.clipping = !1, this.forceSinglePass = !0, this.extensions = {
      clipCullDistance: !1,
      multiDraw: !1
    }, this.defaultAttributeValues = {
      color: [1, 1, 1],
      uv: [0, 0],
      uv1: [0, 0]
    }, this.index0AttributeName = void 0, this.uniformsNeedUpdate = !1, this.glslVersion = null, void 0 !== e && this.setValues(e);
  }
  copy(e) {
    return super.copy(e), this.fragmentShader = e.fragmentShader, this.vertexShader = e.vertexShader, this.uniforms = iF(e.uniforms), this.uniformsGroups = function (e) {
      let t = [];
      for (let i = 0; i < e.length; i++) t.push(e[i].clone());
      return t;
    }(e.uniformsGroups), this.defines = Object.assign({}, e.defines), this.wireframe = e.wireframe, this.wireframeLinewidth = e.wireframeLinewidth, this.fog = e.fog, this.lights = e.lights, this.clipping = e.clipping, this.extensions = Object.assign({}, e.extensions), this.glslVersion = e.glslVersion, this.defaultAttributeValues = Object.assign({}, e.defaultAttributeValues), this.index0AttributeName = e.index0AttributeName, this.uniformsNeedUpdate = e.uniformsNeedUpdate, this;
  }
  toJSON(e) {
    let t = super.toJSON(e);
    for (let i in t.glslVersion = this.glslVersion, t.uniforms = {}, this.uniforms) {
      let r = this.uniforms[i].value;
      r && r.isTexture ? t.uniforms[i] = {
        type: "t",
        value: r.toJSON(e).uuid
      } : r && r.isColor ? t.uniforms[i] = {
        type: "c",
        value: r.getHex()
      } : r && r.isVector2 ? t.uniforms[i] = {
        type: "v2",
        value: r.toArray()
      } : r && r.isVector3 ? t.uniforms[i] = {
        type: "v3",
        value: r.toArray()
      } : r && r.isVector4 ? t.uniforms[i] = {
        type: "v4",
        value: r.toArray()
      } : r && r.isMatrix3 ? t.uniforms[i] = {
        type: "m3",
        value: r.toArray()
      } : r && r.isMatrix4 ? t.uniforms[i] = {
        type: "m4",
        value: r.toArray()
      } : t.uniforms[i] = {
        value: r
      };
    }
    Object.keys(this.defines).length > 0 && (t.defines = this.defines), t.vertexShader = this.vertexShader, t.fragmentShader = this.fragmentShader, t.lights = this.lights, t.clipping = this.clipping;
    let i = {};
    for (let e in this.extensions) !0 === this.extensions[e] && (i[e] = !0);
    return Object.keys(i).length > 0 && (t.extensions = i), t;
  }
  fromJSON(e, t) {
    if (super.fromJSON(e, t), void 0 !== e.uniforms) for (let i in e.uniforms) {
      let r = e.uniforms[i];
      switch (this.uniforms[i] = {}, r.type) {
        case "t":
          this.uniforms[i].value = t[r.value] || null;
          break;
        case "c":
          this.uniforms[i].value = new eL().setHex(r.value);
          break;
        case "v2":
          this.uniforms[i].value = new C().fromArray(r.value);
          break;
        case "v3":
          this.uniforms[i].value = new N().fromArray(r.value);
          break;
        case "v4":
          this.uniforms[i].value = new $().fromArray(r.value);
          break;
        case "m3":
          this.uniforms[i].value = new D().fromArray(r.value);
          break;
        case "m4":
          this.uniforms[i].value = new K().fromArray(r.value);
          break;
        default:
          this.uniforms[i].value = r.value;
      }
    }
    if (void 0 !== e.defines && (this.defines = e.defines), void 0 !== e.vertexShader && (this.vertexShader = e.vertexShader), void 0 !== e.fragmentShader && (this.fragmentShader = e.fragmentShader), void 0 !== e.glslVersion && (this.glslVersion = e.glslVersion), void 0 !== e.extensions) for (let t in e.extensions) this.extensions[t] = e.extensions[t];
    return void 0 !== e.lights && (this.lights = e.lights), void 0 !== e.clipping && (this.clipping = e.clipping), this;
  }
}
class iG extends ij {
  constructor(e) {
    super(e), this.isRawShaderMaterial = !0, this.type = "RawShaderMaterial";
  }
}
class iH extends tS {
  constructor(e) {
    super(), this.isMeshDepthMaterial = !0, this.type = "MeshDepthMaterial", this.depthPacking = 3200, this.map = null, this.alphaMap = null, this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0, this.wireframe = !1, this.wireframeLinewidth = 1, this.setValues(e);
  }
  copy(e) {
    return super.copy(e), this.depthPacking = e.depthPacking, this.map = e.map, this.alphaMap = e.alphaMap, this.displacementMap = e.displacementMap, this.displacementScale = e.displacementScale, this.displacementBias = e.displacementBias, this.wireframe = e.wireframe, this.wireframeLinewidth = e.wireframeLinewidth, this;
  }
}
class iV extends tS {
  constructor(e) {
    super(), this.isMeshDistanceMaterial = !0, this.type = "MeshDistanceMaterial", this.map = null, this.alphaMap = null, this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0, this.setValues(e);
  }
  copy(e) {
    return super.copy(e), this.map = e.map, this.alphaMap = e.alphaMap, this.displacementMap = e.displacementMap, this.displacementScale = e.displacementScale, this.displacementBias = e.displacementBias, this;
  }
}
function iW(e, t) {
  return e && e.constructor !== t ? "number" == typeof t.BYTES_PER_ELEMENT ? new t(e) : Array.prototype.slice.call(e) : e;
}
function iX(e) {
  return void 0 !== e && void 0 !== e.inTangents && void 0 !== e.outTangents;
}
class i$ {
  constructor(e, t, i, r) {
    this.parameterPositions = e, this._cachedIndex = 0, this.resultBuffer = void 0 !== r ? r : new t.constructor(i), this.sampleValues = t, this.valueSize = i, this.settings = null, this.DefaultSettings_ = {};
  }
  evaluate(e) {
    let t = this.parameterPositions,
      i = this._cachedIndex,
      r = t[i],
      n = t[i - 1];
    e: {
      t: {
        let a;
        i: {
          r: if (!(e < r)) {
            for (let a = i + 2;;) {
              if (void 0 === r) {
                if (e < n) break r;
                return i = t.length, this._cachedIndex = i, this.copySampleValue_(i - 1);
              }
              if (i === a) break;
              if (n = r, e < (r = t[++i])) break t;
            }
            a = t.length;
            break i;
          }
          if (!(e >= n)) {
            let s = t[1];
            e < s && (i = 2, n = s);
            for (let a = i - 2;;) {
              if (void 0 === n) return this._cachedIndex = 0, this.copySampleValue_(0);
              if (i === a) break;
              if (r = n, e >= (n = t[--i - 1])) break t;
            }
            a = i, i = 0;
            break i;
          }
          break e;
        }
        for (; i < a;) {
          let r = i + a >>> 1;
          e < t[r] ? a = r : i = r + 1;
        }
        if (r = t[i], void 0 === (n = t[i - 1])) return this._cachedIndex = 0, this.copySampleValue_(0);
        if (void 0 === r) return i = t.length, this._cachedIndex = i, this.copySampleValue_(i - 1);
      }
      this._cachedIndex = i, this.intervalChanged_(i, n, r);
    }
    return this.interpolate_(i, n, e, r);
  }
  getSettings_() {
    return this.settings || this.DefaultSettings_;
  }
  copySampleValue_(e) {
    let t = this.resultBuffer,
      i = this.sampleValues,
      r = this.valueSize,
      n = e * r;
    for (let e = 0; e !== r; ++e) t[e] = i[n + e];
    return t;
  }
  interpolate_() {
    throw Error("THREE.Interpolant: Call to abstract method.");
  }
  intervalChanged_() {}
}
class iq extends i$ {
  constructor(e, t, i, r) {
    super(e, t, i, r), this._weightPrev = -0, this._offsetPrev = -0, this._weightNext = -0, this._offsetNext = -0, this.DefaultSettings_ = {
      endingStart: 2400,
      endingEnd: 2400
    };
  }
  intervalChanged_(e, t, i) {
    let r = this.parameterPositions,
      n = e - 2,
      a = e + 1,
      s = r[n],
      o = r[a];
    if (void 0 === s) switch (this.getSettings_().endingStart) {
      case 2401:
        n = e, s = 2 * t - i;
        break;
      case 2402:
        n = r.length - 2, s = t + r[n] - r[n + 1];
        break;
      default:
        n = e, s = i;
    }
    if (void 0 === o) switch (this.getSettings_().endingEnd) {
      case 2401:
        a = e, o = 2 * i - t;
        break;
      case 2402:
        a = 1, o = i + r[1] - r[0];
        break;
      default:
        a = e - 1, o = t;
    }
    let l = (i - t) * .5,
      u = this.valueSize;
    this._weightPrev = l / (t - s), this._weightNext = l / (o - i), this._offsetPrev = n * u, this._offsetNext = a * u;
  }
  interpolate_(e, t, i, r) {
    let n = this.resultBuffer,
      a = this.sampleValues,
      s = this.valueSize,
      o = e * s,
      l = o - s,
      u = this._offsetPrev,
      h = this._offsetNext,
      c = this._weightPrev,
      d = this._weightNext,
      p = (i - t) / (r - t),
      f = p * p,
      m = f * p,
      g = -c * m + 2 * c * f - c * p,
      v = (1 + c) * m + (-1.5 - 2 * c) * f + (-.5 + c) * p + 1,
      x = (-1 - d) * m + (1.5 + d) * f + .5 * p,
      _ = d * m - d * f;
    for (let e = 0; e !== s; ++e) n[e] = g * a[u + e] + v * a[l + e] + x * a[o + e] + _ * a[h + e];
    return n;
  }
}
class iY extends i$ {
  constructor(e, t, i, r) {
    super(e, t, i, r);
  }
  interpolate_(e, t, i, r) {
    let n = this.resultBuffer,
      a = this.sampleValues,
      s = this.valueSize,
      o = e * s,
      l = o - s,
      u = (i - t) / (r - t),
      h = 1 - u;
    for (let e = 0; e !== s; ++e) n[e] = a[l + e] * h + a[o + e] * u;
    return n;
  }
}
class iZ extends i$ {
  constructor(e, t, i, r) {
    super(e, t, i, r);
  }
  interpolate_(e) {
    return this.copySampleValue_(e - 1);
  }
}
class iK extends i$ {
  interpolate_(e, t, i, r) {
    let n = this.resultBuffer,
      a = this.sampleValues,
      s = this.valueSize,
      o = e * s,
      l = o - s,
      u = this.inTangents,
      h = this.outTangents;
    if (!u || !h) {
      let e = (i - t) / (r - t),
        u = 1 - e;
      for (let t = 0; t !== s; ++t) n[t] = a[l + t] * u + a[o + t] * e;
      return n;
    }
    let c = 2 * s,
      d = e - 1;
    for (let p = 0; p !== s; ++p) {
      let s = a[l + p],
        f = a[o + p],
        m = d * c + 2 * p,
        g = h[m],
        v = h[m + 1],
        x = e * c + 2 * p,
        _ = u[x],
        y = u[x + 1],
        b = function (e, t, i, r, n) {
          let a = (e - t) / (n - t);
          for (let s = 0; s < 8; s++) {
            let s = iJ(a, t, i, r, n) - e;
            if (1e-10 > Math.abs(s)) break;
            let o = function (e, t, i, r, n) {
              let a = 1 - e;
              return 3 * a * a * (i - t) + 6 * a * e * (r - i) + 3 * e * e * (n - r);
            }(a, t, i, r, n);
            if (1e-10 > Math.abs(o)) break;
            a = Math.max(0, Math.min(1, a - s / o));
          }
          return a;
        }(i, t, g, _, r);
      n[p] = iJ(b, s, v, y, f);
    }
    return n;
  }
}
function iJ(e, t, i, r, n) {
  let a = 1 - e;
  return a * a * a * t + 3 * a * a * e * i + 3 * a * e * e * r + e * e * e * n;
}
class iQ {
  constructor(e, t, i, r) {
    if (void 0 === e) throw Error("THREE.KeyframeTrack: track name is undefined");
    if (void 0 === t || 0 === t.length) throw Error("THREE.KeyframeTrack: no keyframes in track named " + e);
    this.name = e, this.times = iW(t, this.TimeBufferType), this.values = iW(i, this.ValueBufferType), this.setInterpolation(r || this.DefaultInterpolation);
  }
  static toJSON(e) {
    let t,
      i = e.constructor;
    if (i.toJSON !== this.toJSON) t = i.toJSON(e);else {
      t = {
        name: e.name,
        times: iW(e.times, Array),
        values: iW(e.values, Array)
      };
      let i = e.getInterpolation();
      i !== e.DefaultInterpolation && (t.interpolation = i), iX(e.settings) && (t.settings = {
        inTangents: iW(e.settings.inTangents, Array),
        outTangents: iW(e.settings.outTangents, Array)
      });
    }
    return t.type = e.ValueTypeName, t;
  }
  InterpolantFactoryMethodDiscrete(e) {
    return new iZ(this.times, this.values, this.getValueSize(), e);
  }
  InterpolantFactoryMethodLinear(e) {
    return new iY(this.times, this.values, this.getValueSize(), e);
  }
  InterpolantFactoryMethodSmooth(e) {
    return new iq(this.times, this.values, this.getValueSize(), e);
  }
  InterpolantFactoryMethodBezier(e) {
    let t = new iK(this.times, this.values, this.getValueSize(), e);
    return this.settings && (t.inTangents = this.settings.inTangents, t.outTangents = this.settings.outTangents), t;
  }
  setInterpolation(e) {
    let t;
    switch (e) {
      case 2300:
        t = this.InterpolantFactoryMethodDiscrete;
        break;
      case 2301:
        t = this.InterpolantFactoryMethodLinear;
        break;
      case 2302:
        t = this.InterpolantFactoryMethodSmooth;
        break;
      case 2303:
        t = this.InterpolantFactoryMethodBezier;
    }
    if (void 0 === t) {
      let t = "unsupported interpolation for " + this.ValueTypeName + " keyframe track named " + this.name;
      if (void 0 === this.createInterpolant) if (e !== this.DefaultInterpolation) this.setInterpolation(this.DefaultInterpolation);else throw Error(t);
      return v("KeyframeTrack:", t), this;
    }
    return this.createInterpolant = t, this;
  }
  getInterpolation() {
    switch (this.createInterpolant) {
      case this.InterpolantFactoryMethodDiscrete:
        return 2300;
      case this.InterpolantFactoryMethodLinear:
        return 2301;
      case this.InterpolantFactoryMethodSmooth:
        return 2302;
      case this.InterpolantFactoryMethodBezier:
        return 2303;
    }
  }
  getValueSize() {
    return this.values.length / this.times.length;
  }
  shift(e) {
    if (0 !== e) {
      let t = this.times;
      for (let i = 0, r = t.length; i !== r; ++i) t[i] += e;
      iX(this.settings) && (i0(this.settings.inTangents, e), i0(this.settings.outTangents, e));
    }
    return this;
  }
  scale(e) {
    if (1 !== e) {
      let t = this.times;
      for (let i = 0, r = t.length; i !== r; ++i) t[i] *= e;
      iX(this.settings) && (i1(this.settings.inTangents, e), i1(this.settings.outTangents, e));
    }
    return this;
  }
  trim(e, t) {
    let i = this.times,
      r = i.length,
      n = 0,
      a = r - 1;
    for (; n !== r && i[n] < e;) ++n;
    for (; -1 !== a && i[a] > t;) --a;
    if (++a, 0 !== n || a !== r) {
      n >= a && (n = (a = Math.max(a, 1)) - 1);
      let e = this.getValueSize();
      this.times = i.slice(n, a), this.values = this.values.slice(n * e, a * e);
    }
    return this;
  }
  validate() {
    var e;
    let t = !0,
      i = this.getValueSize();
    i - Math.floor(i) != 0 && (x("KeyframeTrack: Invalid value size in track.", this), t = !1);
    let r = this.times,
      n = this.values,
      a = r.length;
    0 === a && (x("KeyframeTrack: Track is empty.", this), t = !1);
    let s = null;
    for (let e = 0; e !== a; e++) {
      let i = r[e];
      if ("number" == typeof i && isNaN(i)) {
        x("KeyframeTrack: Time is not a valid number.", this, e, i), t = !1;
        break;
      }
      if (null !== s && s > i) {
        x("KeyframeTrack: Out of order keys.", this, e, i, s), t = !1;
        break;
      }
      s = i;
    }
    if (void 0 !== n && ArrayBuffer.isView(e = n) && !(e instanceof DataView)) for (let e = 0, i = n.length; e !== i; ++e) {
      let i = n[e];
      if (isNaN(i)) {
        x("KeyframeTrack: Value is not a valid number.", this, e, i), t = !1;
        break;
      }
    }
    return t;
  }
  optimize() {
    let e = this.times.slice(),
      t = this.values.slice(),
      i = this.getValueSize(),
      r = 2302 === this.getInterpolation(),
      n = e.length - 1,
      a = 1;
    for (let s = 1; s < n; ++s) {
      let n = !1,
        o = e[s];
      if (o !== e[s + 1] && (1 !== s || o !== e[0])) if (r) n = !0;else {
        let e = s * i,
          r = e - i,
          a = e + i;
        for (let s = 0; s !== i; ++s) {
          let i = t[e + s];
          if (i !== t[r + s] || i !== t[a + s]) {
            n = !0;
            break;
          }
        }
      }
      if (n) {
        if (s !== a) {
          e[a] = e[s];
          let r = s * i,
            n = a * i;
          for (let e = 0; e !== i; ++e) t[n + e] = t[r + e];
        }
        ++a;
      }
    }
    if (n > 0) {
      e[a] = e[n];
      for (let e = n * i, r = a * i, s = 0; s !== i; ++s) t[r + s] = t[e + s];
      ++a;
    }
    return a !== e.length ? (this.times = e.slice(0, a), this.values = t.slice(0, a * i)) : (this.times = e, this.values = t), this;
  }
  clone() {
    let e = this.times.slice(),
      t = this.values.slice(),
      i = new this.constructor(this.name, e, t);
    return i.createInterpolant = this.createInterpolant, iX(this.settings) && (i.settings = {
      inTangents: this.settings.inTangents.slice(),
      outTangents: this.settings.outTangents.slice()
    }), i;
  }
}
function i0(e, t) {
  for (let i = 0, r = e.length; i !== r; i += 2) e[i] += t;
}
function i1(e, t) {
  for (let i = 0, r = e.length; i !== r; i += 2) e[i] *= t;
}
iQ.prototype.ValueTypeName = "", iQ.prototype.TimeBufferType = Float32Array, iQ.prototype.ValueBufferType = Float32Array, iQ.prototype.DefaultInterpolation = 2301;
class i2 extends iQ {
  constructor(e, t, i) {
    super(e, t, i);
  }
}
i2.prototype.ValueTypeName = "bool", i2.prototype.ValueBufferType = Array, i2.prototype.DefaultInterpolation = 2300, i2.prototype.InterpolantFactoryMethodLinear = void 0, i2.prototype.InterpolantFactoryMethodSmooth = void 0, class extends iQ {
  constructor(e, t, i, r) {
    super(e, t, i, r);
  }
}.prototype.ValueTypeName = "color", class extends iQ {
  constructor(e, t, i, r) {
    super(e, t, i, r);
  }
}.prototype.ValueTypeName = "number";
class i3 extends i$ {
  constructor(e, t, i, r) {
    super(e, t, i, r);
  }
  interpolate_(e, t, i, r) {
    let n = this.resultBuffer,
      a = this.sampleValues,
      s = this.valueSize,
      o = (i - t) / (r - t),
      l = e * s;
    for (let e = l + s; l !== e; l += 4) R.slerpFlat(n, 0, a, l - s, a, l, o);
    return n;
  }
}
class i5 extends iQ {
  constructor(e, t, i, r) {
    super(e, t, i, r);
  }
  InterpolantFactoryMethodLinear(e) {
    return new i3(this.times, this.values, this.getValueSize(), e);
  }
}
i5.prototype.ValueTypeName = "quaternion", i5.prototype.InterpolantFactoryMethodSmooth = void 0;
class i4 extends iQ {
  constructor(e, t, i) {
    super(e, t, i);
  }
}
i4.prototype.ValueTypeName = "string", i4.prototype.ValueBufferType = Array, i4.prototype.DefaultInterpolation = 2300, i4.prototype.InterpolantFactoryMethodLinear = void 0, i4.prototype.InterpolantFactoryMethodSmooth = void 0, class extends iQ {
  constructor(e, t, i, r) {
    super(e, t, i, r);
  }
}.prototype.ValueTypeName = "vector", new WeakMap();
let i6 = new N(),
  i8 = new R(),
  i9 = new N();
class i7 extends eS {
  constructor() {
    super(), this.isCamera = !0, this.type = "Camera", this.matrixWorldInverse = new K(), this.projectionMatrix = new K(), this.projectionMatrixInverse = new K(), this.coordinateSystem = 2e3, this._reversedDepth = !1;
  }
  get reversedDepth() {
    return this._reversedDepth;
  }
  copy(e, t) {
    return super.copy(e, t), this.matrixWorldInverse.copy(e.matrixWorldInverse), this.projectionMatrix.copy(e.projectionMatrix), this.projectionMatrixInverse.copy(e.projectionMatrixInverse), this.coordinateSystem = e.coordinateSystem, this;
  }
  getWorldDirection(e) {
    return super.getWorldDirection(e).negate();
  }
  updateMatrixWorld(e) {
    super.updateMatrixWorld(e), this.matrixWorld.decompose(i6, i8, i9), 1 === i9.x && 1 === i9.y && 1 === i9.z ? this.matrixWorldInverse.copy(this.matrixWorld).invert() : this.matrixWorldInverse.compose(i6, i8, i9.set(1, 1, 1)).invert();
  }
  updateWorldMatrix(e, t, i = !1) {
    super.updateWorldMatrix(e, t, i), this.matrixWorld.decompose(i6, i8, i9), 1 === i9.x && 1 === i9.y && 1 === i9.z ? this.matrixWorldInverse.copy(this.matrixWorld).invert() : this.matrixWorldInverse.compose(i6, i8, i9.set(1, 1, 1)).invert();
  }
  clone() {
    return new this.constructor().copy(this);
  }
}
let re = new N(),
  rt = new C(),
  ri = new C();
class rr extends i7 {
  constructor(e = 50, t = 1, i = .1, r = 2e3) {
    super(), this.isPerspectiveCamera = !0, this.type = "PerspectiveCamera", this.fov = e, this.zoom = 1, this.near = i, this.far = r, this.focus = 10, this.aspect = t, this.view = null, this.filmGauge = 35, this.filmOffset = 0, this.updateProjectionMatrix();
  }
  copy(e, t) {
    return super.copy(e, t), this.fov = e.fov, this.zoom = e.zoom, this.near = e.near, this.far = e.far, this.focus = e.focus, this.aspect = e.aspect, this.view = null === e.view ? null : Object.assign({}, e.view), this.filmGauge = e.filmGauge, this.filmOffset = e.filmOffset, this;
  }
  setFocalLength(e) {
    let t = .5 * this.getFilmHeight() / e;
    this.fov = 2 * S * Math.atan(t), this.updateProjectionMatrix();
  }
  getFocalLength() {
    let e = Math.tan(.5 * w * this.fov);
    return .5 * this.getFilmHeight() / e;
  }
  getEffectiveFOV() {
    return 2 * S * Math.atan(Math.tan(.5 * w * this.fov) / this.zoom);
  }
  getFilmWidth() {
    return this.filmGauge * Math.min(this.aspect, 1);
  }
  getFilmHeight() {
    return this.filmGauge / Math.max(this.aspect, 1);
  }
  getViewBounds(e, t, i) {
    re.set(-1, -1, .5).applyMatrix4(this.projectionMatrixInverse), t.set(re.x, re.y).multiplyScalar(-e / re.z), re.set(1, 1, .5).applyMatrix4(this.projectionMatrixInverse), i.set(re.x, re.y).multiplyScalar(-e / re.z);
  }
  getViewSize(e, t) {
    return this.getViewBounds(e, rt, ri), t.subVectors(ri, rt);
  }
  setViewOffset(e, t, i, r, n, a) {
    this.aspect = e / t, null === this.view && (this.view = {
      enabled: !0,
      fullWidth: 1,
      fullHeight: 1,
      offsetX: 0,
      offsetY: 0,
      width: 1,
      height: 1
    }), this.view.enabled = !0, this.view.fullWidth = e, this.view.fullHeight = t, this.view.offsetX = i, this.view.offsetY = r, this.view.width = n, this.view.height = a, this.updateProjectionMatrix();
  }
  clearViewOffset() {
    null !== this.view && (this.view.enabled = !1), this.updateProjectionMatrix();
  }
  updateProjectionMatrix() {
    let e = this.near,
      t = e * Math.tan(.5 * w * this.fov) / this.zoom,
      i = 2 * t,
      r = this.aspect * i,
      n = -.5 * r,
      a = this.view;
    if (null !== this.view && this.view.enabled) {
      let e = a.fullWidth,
        s = a.fullHeight;
      n += a.offsetX * r / e, t -= a.offsetY * i / s, r *= a.width / e, i *= a.height / s;
    }
    let s = this.filmOffset;
    0 !== s && (n += e * s / this.getFilmWidth()), this.projectionMatrix.makePerspective(n, n + r, t, t - i, e, this.far, this.coordinateSystem, this.reversedDepth), this.projectionMatrixInverse.copy(this.projectionMatrix).invert();
  }
  toJSON(e) {
    let t = super.toJSON(e);
    return t.object.fov = this.fov, t.object.zoom = this.zoom, t.object.near = this.near, t.object.far = this.far, t.object.focus = this.focus, t.object.aspect = this.aspect, null !== this.view && (t.object.view = Object.assign({}, this.view)), t.object.filmGauge = this.filmGauge, t.object.filmOffset = this.filmOffset, t;
  }
}
class rn extends i7 {
  constructor(e = -1, t = 1, i = 1, r = -1, n = .1, a = 2e3) {
    super(), this.isOrthographicCamera = !0, this.type = "OrthographicCamera", this.zoom = 1, this.view = null, this.left = e, this.right = t, this.top = i, this.bottom = r, this.near = n, this.far = a, this.updateProjectionMatrix();
  }
  copy(e, t) {
    return super.copy(e, t), this.left = e.left, this.right = e.right, this.top = e.top, this.bottom = e.bottom, this.near = e.near, this.far = e.far, this.zoom = e.zoom, this.view = null === e.view ? null : Object.assign({}, e.view), this;
  }
  setViewOffset(e, t, i, r, n, a) {
    null === this.view && (this.view = {
      enabled: !0,
      fullWidth: 1,
      fullHeight: 1,
      offsetX: 0,
      offsetY: 0,
      width: 1,
      height: 1
    }), this.view.enabled = !0, this.view.fullWidth = e, this.view.fullHeight = t, this.view.offsetX = i, this.view.offsetY = r, this.view.width = n, this.view.height = a, this.updateProjectionMatrix();
  }
  clearViewOffset() {
    null !== this.view && (this.view.enabled = !1), this.updateProjectionMatrix();
  }
  updateProjectionMatrix() {
    let e = (this.right - this.left) / (2 * this.zoom),
      t = (this.top - this.bottom) / (2 * this.zoom),
      i = (this.right + this.left) / 2,
      r = (this.top + this.bottom) / 2,
      n = i - e,
      a = i + e,
      s = r + t,
      o = r - t;
    if (null !== this.view && this.view.enabled) {
      let e = (this.right - this.left) / this.view.fullWidth / this.zoom,
        t = (this.top - this.bottom) / this.view.fullHeight / this.zoom;
      n += e * this.view.offsetX, a = n + e * this.view.width, s -= t * this.view.offsetY, o = s - t * this.view.height;
    }
    this.projectionMatrix.makeOrthographic(n, a, s, o, this.near, this.far, this.coordinateSystem, this.reversedDepth), this.projectionMatrixInverse.copy(this.projectionMatrix).invert();
  }
  toJSON(e) {
    let t = super.toJSON(e);
    return t.object.zoom = this.zoom, t.object.left = this.left, t.object.right = this.right, t.object.top = this.top, t.object.bottom = this.bottom, t.object.near = this.near, t.object.far = this.far, null !== this.view && (t.object.view = Object.assign({}, this.view)), t;
  }
}
new WeakMap();
class ra extends eS {
  constructor(e, t, i) {
    super(), this.type = "CubeCamera", this.renderTarget = i, this.coordinateSystem = null, this.activeMipmapLevel = 0;
    let r = new rr(-90, 1, e, t);
    r.layers = this.layers, this.add(r);
    let n = new rr(-90, 1, e, t);
    n.layers = this.layers, this.add(n);
    let a = new rr(-90, 1, e, t);
    a.layers = this.layers, this.add(a);
    let s = new rr(-90, 1, e, t);
    s.layers = this.layers, this.add(s);
    let o = new rr(-90, 1, e, t);
    o.layers = this.layers, this.add(o);
    let l = new rr(-90, 1, e, t);
    l.layers = this.layers, this.add(l);
  }
  updateCoordinateSystem() {
    let e = this.coordinateSystem,
      t = this.children.concat(),
      [i, r, n, a, s, o] = t;
    for (let e of t) this.remove(e);
    if (2e3 === e) i.up.set(0, 1, 0), i.lookAt(1, 0, 0), r.up.set(0, 1, 0), r.lookAt(-1, 0, 0), n.up.set(0, 0, -1), n.lookAt(0, 1, 0), a.up.set(0, 0, 1), a.lookAt(0, -1, 0), s.up.set(0, 1, 0), s.lookAt(0, 0, 1), o.up.set(0, 1, 0), o.lookAt(0, 0, -1);else if (2001 === e) i.up.set(0, -1, 0), i.lookAt(-1, 0, 0), r.up.set(0, -1, 0), r.lookAt(1, 0, 0), n.up.set(0, 0, 1), n.lookAt(0, 1, 0), a.up.set(0, 0, -1), a.lookAt(0, -1, 0), s.up.set(0, -1, 0), s.lookAt(0, 0, 1), o.up.set(0, -1, 0), o.lookAt(0, 0, -1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: " + e);
    for (let e of t) this.add(e), e.updateMatrixWorld();
  }
  update(e, t) {
    null === this.parent && this.updateMatrixWorld();
    let {
      renderTarget: i,
      activeMipmapLevel: r
    } = this;
    this.coordinateSystem !== e.coordinateSystem && (this.coordinateSystem = e.coordinateSystem, this.updateCoordinateSystem());
    let [n, a, s, o, l, u] = this.children,
      h = e.getRenderTarget(),
      c = e.getActiveCubeFace(),
      d = e.getActiveMipmapLevel(),
      p = e.xr.enabled;
    e.xr.enabled = !1;
    let f = i.texture.mipmapsAutoUpdate;
    i.texture.mipmapsAutoUpdate = !1;
    let m = !1;
    m = !0 === e.isWebGLRenderer ? e.state.buffers.depth.getReversed() : e.reversedDepthBuffer, e.setRenderTarget(i, 0, r), m && !1 === e.autoClear && e.clearDepth(), e.render(t, n), e.setRenderTarget(i, 1, r), m && !1 === e.autoClear && e.clearDepth(), e.render(t, a), e.setRenderTarget(i, 2, r), m && !1 === e.autoClear && e.clearDepth(), e.render(t, s), e.setRenderTarget(i, 3, r), m && !1 === e.autoClear && e.clearDepth(), e.render(t, o), e.setRenderTarget(i, 4, r), m && !1 === e.autoClear && e.clearDepth(), e.render(t, l), i.texture.mipmapsAutoUpdate = f, e.setRenderTarget(i, 5, r), m && !1 === e.autoClear && e.clearDepth(), e.render(t, u), e.setRenderTarget(h, c, d), e.xr.enabled = p, i.texture.needsPMREMUpdate = !0;
  }
}
class rs extends rr {
  constructor(e = []) {
    super(), this.isArrayCamera = !0, this.isMultiViewCamera = !1, this.cameras = e, this.perCameraFrustumCulled = !1;
  }
}
let ro = "\\[\\]\\.:\\/",
  rl = RegExp("[" + ro + "]", "g"),
  ru = "[^" + ro + "]",
  rh = "[^" + ro.replace("\\.", "") + "]",
  rc = RegExp("^" + /((?:WC+[\/:])*)/.source.replace("WC", ru) + /(WCOD+)?/.source.replace("WCOD", rh) + /(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC", ru) + /\.(WC+)(?:\[(.+)\])?/.source.replace("WC", ru) + "$"),
  rd = ["material", "materials", "bones", "map"];
class rp {
  constructor(e, t, i) {
    this.path = t, this.parsedPath = i || rp.parseTrackName(t), this.node = rp.findNode(e, this.parsedPath.nodeName), this.rootNode = e, this.getValue = this._getValue_unbound, this.setValue = this._setValue_unbound;
  }
  static create(e, t, i) {
    return e && e.isAnimationObjectGroup ? new rp.Composite(e, t, i) : new rp(e, t, i);
  }
  static sanitizeNodeName(e) {
    return e.replace(/\s/g, "_").replace(rl, "");
  }
  static parseTrackName(e) {
    let t = rc.exec(e);
    if (null === t) throw Error("THREE.PropertyBinding: Cannot parse trackName: " + e);
    let i = {
        nodeName: t[2],
        objectName: t[3],
        objectIndex: t[4],
        propertyName: t[5],
        propertyIndex: t[6]
      },
      r = i.nodeName && i.nodeName.lastIndexOf(".");
    if (void 0 !== r && -1 !== r) {
      let e = i.nodeName.substring(r + 1);
      -1 !== rd.indexOf(e) && (i.nodeName = i.nodeName.substring(0, r), i.objectName = e);
    }
    if (null === i.propertyName || 0 === i.propertyName.length) throw Error("THREE.PropertyBinding: can not parse propertyName from trackName: " + e);
    return i;
  }
  static findNode(e, t) {
    if (void 0 === t || "" === t || "." === t || -1 === t || t === e.name || t === e.uuid) return e;
    if (e.skeleton) {
      let i = e.skeleton.getBoneByName(t);
      if (void 0 !== i) return i;
    }
    if (e.children) {
      let i = function (e) {
          for (let r = 0; r < e.length; r++) {
            let n = e[r];
            if (n.name === t || n.uuid === t) return n;
            let a = i(n.children);
            if (a) return a;
          }
          return null;
        },
        r = i(e.children);
      if (r) return r;
    }
    return null;
  }
  _getValue_unavailable() {}
  _setValue_unavailable() {}
  _getValue_direct(e, t) {
    e[t] = this.targetObject[this.propertyName];
  }
  _getValue_array(e, t) {
    let i = this.resolvedProperty;
    for (let r = 0, n = i.length; r !== n; ++r) e[t++] = i[r];
  }
  _getValue_arrayElement(e, t) {
    e[t] = this.resolvedProperty[this.propertyIndex];
  }
  _getValue_toArray(e, t) {
    this.resolvedProperty.toArray(e, t);
  }
  _setValue_direct(e, t) {
    this.targetObject[this.propertyName] = e[t];
  }
  _setValue_direct_setNeedsUpdate(e, t) {
    this.targetObject[this.propertyName] = e[t], this.targetObject.needsUpdate = !0;
  }
  _setValue_direct_setMatrixWorldNeedsUpdate(e, t) {
    this.targetObject[this.propertyName] = e[t], this.targetObject.matrixWorldNeedsUpdate = !0;
  }
  _setValue_array(e, t) {
    let i = this.resolvedProperty;
    for (let r = 0, n = i.length; r !== n; ++r) i[r] = e[t++];
  }
  _setValue_array_setNeedsUpdate(e, t) {
    let i = this.resolvedProperty;
    for (let r = 0, n = i.length; r !== n; ++r) i[r] = e[t++];
    this.targetObject.needsUpdate = !0;
  }
  _setValue_array_setMatrixWorldNeedsUpdate(e, t) {
    let i = this.resolvedProperty;
    for (let r = 0, n = i.length; r !== n; ++r) i[r] = e[t++];
    this.targetObject.matrixWorldNeedsUpdate = !0;
  }
  _setValue_arrayElement(e, t) {
    this.resolvedProperty[this.propertyIndex] = e[t];
  }
  _setValue_arrayElement_setNeedsUpdate(e, t) {
    this.resolvedProperty[this.propertyIndex] = e[t], this.targetObject.needsUpdate = !0;
  }
  _setValue_arrayElement_setMatrixWorldNeedsUpdate(e, t) {
    this.resolvedProperty[this.propertyIndex] = e[t], this.targetObject.matrixWorldNeedsUpdate = !0;
  }
  _setValue_fromArray(e, t) {
    this.resolvedProperty.fromArray(e, t);
  }
  _setValue_fromArray_setNeedsUpdate(e, t) {
    this.resolvedProperty.fromArray(e, t), this.targetObject.needsUpdate = !0;
  }
  _setValue_fromArray_setMatrixWorldNeedsUpdate(e, t) {
    this.resolvedProperty.fromArray(e, t), this.targetObject.matrixWorldNeedsUpdate = !0;
  }
  _getValue_unbound(e, t) {
    this.bind(), this.getValue(e, t);
  }
  _setValue_unbound(e, t) {
    this.bind(), this.setValue(e, t);
  }
  bind() {
    let e = this.node,
      t = this.parsedPath,
      i = t.objectName,
      r = t.propertyName,
      n = t.propertyIndex;
    if (e || (e = rp.findNode(this.rootNode, t.nodeName), this.node = e), this.getValue = this._getValue_unavailable, this.setValue = this._setValue_unavailable, !e) return void v("PropertyBinding: No target node found for track: " + this.path + ".");
    if (i) {
      let r = t.objectIndex;
      switch (i) {
        case "materials":
          if (!e.material) return void x("PropertyBinding: Can not bind to material as node does not have a material.", this);
          if (!e.material.materials) return void x("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.", this);
          e = e.material.materials;
          break;
        case "bones":
          if (!e.skeleton) return void x("PropertyBinding: Can not bind to bones as node does not have a skeleton.", this);
          e = e.skeleton.bones;
          for (let t = 0; t < e.length; t++) if (e[t].name === r) {
            r = t;
            break;
          }
          break;
        case "map":
          if ("map" in e) {
            e = e.map;
            break;
          }
          if (!e.material) return void x("PropertyBinding: Can not bind to material as node does not have a material.", this);
          if (!e.material.map) return void x("PropertyBinding: Can not bind to material.map as node.material does not have a map.", this);
          e = e.material.map;
          break;
        default:
          if (void 0 === e[i]) return void x("PropertyBinding: Can not bind to objectName of node undefined.", this);
          e = e[i];
      }
      if (void 0 !== r) {
        if (void 0 === e[r]) return void x("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.", this, e);
        e = e[r];
      }
    }
    let a = e[r];
    if (void 0 === a) return void x("PropertyBinding: Trying to update property for track: " + t.nodeName + "." + r + " but it wasn't found.", e);
    let s = this.Versioning.None;
    this.targetObject = e, !0 === e.isMaterial ? s = this.Versioning.NeedsUpdate : !0 === e.isObject3D && (s = this.Versioning.MatrixWorldNeedsUpdate);
    let o = this.BindingType.Direct;
    if (void 0 !== n) {
      if ("morphTargetInfluences" === r) {
        if (!e.geometry) return void x("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.", this);
        if (!e.geometry.morphAttributes) return void x("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.", this);
        void 0 !== e.morphTargetDictionary[n] && (n = e.morphTargetDictionary[n]);
      }
      o = this.BindingType.ArrayElement, this.resolvedProperty = a, this.propertyIndex = n;
    } else void 0 !== a.fromArray && void 0 !== a.toArray ? (o = this.BindingType.HasFromToArray, this.resolvedProperty = a) : Array.isArray(a) ? (o = this.BindingType.EntireArray, this.resolvedProperty = a) : this.propertyName = r;
    this.getValue = this.GetterByBindingType[o], this.setValue = this.SetterByBindingTypeAndVersioning[o][s];
  }
  unbind() {
    this.node = null, this.getValue = this._getValue_unbound, this.setValue = this._setValue_unbound;
  }
}
rp.Composite = class {
  constructor(e, t, i) {
    let r = i || rp.parseTrackName(t);
    this._targetGroup = e, this._bindings = e.subscribe_(t, r);
  }
  getValue(e, t) {
    this.bind();
    let i = this._targetGroup.nCachedObjects_,
      r = this._bindings[i];
    void 0 !== r && r.getValue(e, t);
  }
  setValue(e, t) {
    let i = this._bindings;
    for (let r = this._targetGroup.nCachedObjects_, n = i.length; r !== n; ++r) i[r].setValue(e, t);
  }
  bind() {
    let e = this._bindings;
    for (let t = this._targetGroup.nCachedObjects_, i = e.length; t !== i; ++t) e[t].bind();
  }
  unbind() {
    let e = this._bindings;
    for (let t = this._targetGroup.nCachedObjects_, i = e.length; t !== i; ++t) e[t].unbind();
  }
}, rp.prototype.BindingType = {
  Direct: 0,
  EntireArray: 1,
  ArrayElement: 2,
  HasFromToArray: 3
}, rp.prototype.Versioning = {
  None: 0,
  NeedsUpdate: 1,
  MatrixWorldNeedsUpdate: 2
}, rp.prototype.GetterByBindingType = [rp.prototype._getValue_direct, rp.prototype._getValue_array, rp.prototype._getValue_arrayElement, rp.prototype._getValue_toArray], rp.prototype.SetterByBindingTypeAndVersioning = [[rp.prototype._setValue_direct, rp.prototype._setValue_direct_setNeedsUpdate, rp.prototype._setValue_direct_setMatrixWorldNeedsUpdate], [rp.prototype._setValue_array, rp.prototype._setValue_array_setNeedsUpdate, rp.prototype._setValue_array_setMatrixWorldNeedsUpdate], [rp.prototype._setValue_arrayElement, rp.prototype._setValue_arrayElement_setNeedsUpdate, rp.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate], [rp.prototype._setValue_fromArray, rp.prototype._setValue_fromArray_setNeedsUpdate, rp.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]], new Float32Array(1);
class rf {
  static {
    this.prototype.isMatrix2 = !0;
  }
  constructor(e, t, i, r) {
    this.elements = [1, 0, 0, 1], void 0 !== e && this.set(e, t, i, r);
  }
  identity() {
    return this.set(1, 0, 0, 1), this;
  }
  fromArray(e, t = 0) {
    for (let i = 0; i < 4; i++) this.elements[i] = e[i + t];
    return this;
  }
  set(e, t, i, r) {
    let n = this.elements;
    return n[0] = e, n[2] = t, n[1] = i, n[3] = r, this;
  }
}
function rm(e, t, i, r) {
  let n = function (e) {
    switch (e) {
      case 1009:
      case 1010:
        return {
          byteLength: 1,
          components: 1
        };
      case 1012:
      case 1011:
      case 1016:
        return {
          byteLength: 2,
          components: 1
        };
      case 1017:
      case 1018:
        return {
          byteLength: 2,
          components: 4
        };
      case 1014:
      case 1013:
      case 1015:
        return {
          byteLength: 4,
          components: 1
        };
      case 35902:
      case 35899:
        return {
          byteLength: 4,
          components: 3
        };
    }
    throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`);
  }(r);
  switch (i) {
    case 1021:
      return e * t;
    case 1028:
    case 1029:
      return e * t / n.components * n.byteLength;
    case 1030:
    case 1031:
      return e * t * 2 / n.components * n.byteLength;
    case 1022:
      return e * t * 3 / n.components * n.byteLength;
    case 1023:
    case 1033:
      return e * t * 4 / n.components * n.byteLength;
    case 33776:
    case 33777:
    case 36196:
    case 37492:
    case 37488:
    case 37489:
      return Math.floor((e + 3) / 4) * Math.floor((t + 3) / 4) * 8;
    case 33778:
    case 33779:
    case 37496:
    case 37490:
    case 37491:
    case 37808:
      return Math.floor((e + 3) / 4) * Math.floor((t + 3) / 4) * 16;
    case 35841:
    case 35843:
      return Math.max(e, 16) * Math.max(t, 8) / 4;
    case 35840:
    case 35842:
      return Math.max(e, 8) * Math.max(t, 8) / 2;
    case 37809:
      return Math.floor((e + 4) / 5) * Math.floor((t + 3) / 4) * 16;
    case 37810:
      return Math.floor((e + 4) / 5) * Math.floor((t + 4) / 5) * 16;
    case 37811:
      return Math.floor((e + 5) / 6) * Math.floor((t + 4) / 5) * 16;
    case 37812:
      return Math.floor((e + 5) / 6) * Math.floor((t + 5) / 6) * 16;
    case 37813:
      return Math.floor((e + 7) / 8) * Math.floor((t + 4) / 5) * 16;
    case 37814:
      return Math.floor((e + 7) / 8) * Math.floor((t + 5) / 6) * 16;
    case 37815:
      return Math.floor((e + 7) / 8) * Math.floor((t + 7) / 8) * 16;
    case 37816:
      return Math.floor((e + 9) / 10) * Math.floor((t + 4) / 5) * 16;
    case 37817:
      return Math.floor((e + 9) / 10) * Math.floor((t + 5) / 6) * 16;
    case 37818:
      return Math.floor((e + 9) / 10) * Math.floor((t + 7) / 8) * 16;
    case 37819:
      return Math.floor((e + 9) / 10) * Math.floor((t + 9) / 10) * 16;
    case 37820:
      return Math.floor((e + 11) / 12) * Math.floor((t + 9) / 10) * 16;
    case 37821:
      return Math.floor((e + 11) / 12) * Math.floor((t + 11) / 12) * 16;
    case 36492:
    case 36494:
    case 36495:
    case 36285:
    case 36286:
      return Math.ceil(e / 4) * Math.ceil(t / 4) * 16;
    case 36283:
    case 36284:
      return Math.ceil(e / 4) * Math.ceil(t / 4) * 8;
  }
  throw Error(`Unable to determine texture byte length for ${i} format.`);
}
function rg() {
  let e = null,
    t = !1,
    i = null,
    r = null;
  function n(t, a) {
    r = e.requestAnimationFrame(n), i(t, a);
  }
  return {
    start: function () {
      !0 === t || null === i || null !== e && (r = e.requestAnimationFrame(n), t = !0);
    },
    stop: function () {
      null !== e && e.cancelAnimationFrame(r), t = !1;
    },
    setAnimationLoop: function (e) {
      i = e;
    },
    setContext: function (t) {
      e = t;
    }
  };
}
function rv(e) {
  let t = new WeakMap();
  return {
    get: function (e) {
      return e.isInterleavedBufferAttribute && (e = e.data), t.get(e);
    },
    remove: function (i) {
      i.isInterleavedBufferAttribute && (i = i.data);
      let r = t.get(i);
      r && (e.deleteBuffer(r.buffer), t.delete(i));
    },
    update: function (i, r) {
      if (i.isInterleavedBufferAttribute && (i = i.data), i.isGLBufferAttribute) {
        let e = t.get(i);
        (!e || e.version < i.version) && t.set(i, {
          buffer: i.buffer,
          type: i.type,
          bytesPerElement: i.elementSize,
          version: i.version
        });
        return;
      }
      let n = t.get(i);
      if (void 0 === n) t.set(i, function (t, i) {
        let r,
          n = t.array,
          a = t.usage,
          s = n.byteLength,
          o = e.createBuffer();
        if (e.bindBuffer(i, o), e.bufferData(i, n, a), t.onUploadCallback(), n instanceof Float32Array) r = e.FLOAT;else if ("u" > typeof Float16Array && n instanceof Float16Array) r = e.HALF_FLOAT;else if (n instanceof Uint16Array) r = t.isFloat16BufferAttribute ? e.HALF_FLOAT : e.UNSIGNED_SHORT;else if (n instanceof Int16Array) r = e.SHORT;else if (n instanceof Uint32Array) r = e.UNSIGNED_INT;else if (n instanceof Int32Array) r = e.INT;else if (n instanceof Int8Array) r = e.BYTE;else if (n instanceof Uint8Array) r = e.UNSIGNED_BYTE;else if (n instanceof Uint8ClampedArray) r = e.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: " + n);
        return {
          buffer: o,
          type: r,
          bytesPerElement: n.BYTES_PER_ELEMENT,
          version: t.version,
          size: s
        };
      }(i, r));else if (n.version < i.version) {
        if (n.size !== i.array.byteLength) throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");
        !function (t, i, r) {
          let n = i.array,
            a = i.updateRanges;
          if (e.bindBuffer(r, t), 0 === a.length) e.bufferSubData(r, 0, n);else {
            a.sort((e, t) => e.start - t.start);
            let t = 0;
            for (let e = 1; e < a.length; e++) {
              let i = a[t],
                r = a[e];
              r.start <= i.start + i.count + 1 ? i.count = Math.max(i.count, r.start + r.count - i.start) : a[++t] = r;
            }
            a.length = t + 1;
            for (let t = 0, i = a.length; t < i; t++) {
              let i = a[t];
              e.bufferSubData(r, i.start * n.BYTES_PER_ELEMENT, n, i.start, i.count);
            }
            i.clearUpdateRanges();
          }
          i.onUploadCallback();
        }(n.buffer, i, r), n.version = i.version;
      }
    }
  };
}
"u" > typeof __THREE_DEVTOOLS__ && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register", {
  detail: {
    revision: "187"
  }
})), window.__THREE__ ? v("WARNING: Multiple instances of Three.js being imported.") : window.__THREE__ = "187";
let rx = {
    alphahash_fragment: "#ifdef USE_ALPHAHASH\n	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;\n#endif",
    alphahash_pars_fragment: "#ifdef USE_ALPHAHASH\n	const float ALPHA_HASH_SCALE = 0.05;\n	float hash2D( vec2 value ) {\n		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );\n	}\n	float hash3D( vec3 value ) {\n		return hash2D( vec2( hash2D( value.xy ), value.z ) );\n	}\n	float getAlphaHashThreshold( vec3 position ) {\n		float maxDeriv = max(\n			length( dFdx( position.xyz ) ),\n			length( dFdy( position.xyz ) )\n		);\n		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );\n		vec2 pixScales = vec2(\n			exp2( floor( log2( pixScale ) ) ),\n			exp2( ceil( log2( pixScale ) ) )\n		);\n		vec2 alpha = vec2(\n			hash3D( floor( pixScales.x * position.xyz ) ),\n			hash3D( floor( pixScales.y * position.xyz ) )\n		);\n		float lerpFactor = fract( log2( pixScale ) );\n		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;\n		float a = min( lerpFactor, 1.0 - lerpFactor );\n		vec3 cases = vec3(\n			x * x / ( 2.0 * a * ( 1.0 - a ) ),\n			( x - 0.5 * a ) / ( 1.0 - a ),\n			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )\n		);\n		float threshold = ( x < ( 1.0 - a ) )\n			? ( ( x < a ) ? cases.x : cases.y )\n			: cases.z;\n		return clamp( threshold , 1.0e-6, 1.0 );\n	}\n#endif",
    alphamap_fragment: "#ifdef USE_ALPHAMAP\n	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;\n#endif",
    alphamap_pars_fragment: "#ifdef USE_ALPHAMAP\n	uniform sampler2D alphaMap;\n#endif",
    alphatest_fragment: "#ifdef USE_ALPHATEST\n	#ifdef ALPHA_TO_COVERAGE\n	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );\n	if ( diffuseColor.a == 0.0 ) discard;\n	#else\n	if ( diffuseColor.a < alphaTest ) discard;\n	#endif\n#endif",
    alphatest_pars_fragment: "#ifdef USE_ALPHATEST\n	uniform float alphaTest;\n#endif",
    aomap_fragment: "#ifdef USE_AOMAP\n	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;\n	reflectedLight.indirectDiffuse *= ambientOcclusion;\n	#if defined( USE_CLEARCOAT ) \n		clearcoatSpecularIndirect *= ambientOcclusion;\n	#endif\n	#if defined( USE_SHEEN ) \n		sheenSpecularIndirect *= ambientOcclusion;\n	#endif\n	#if defined( USE_ENVMAP ) && defined( STANDARD )\n		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );\n		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );\n	#endif\n#endif",
    aomap_pars_fragment: "#ifdef USE_AOMAP\n	uniform sampler2D aoMap;\n	uniform float aoMapIntensity;\n#endif",
    batching_pars_vertex: "#ifdef USE_BATCHING\n	#if ! defined( GL_ANGLE_multi_draw )\n	#define gl_DrawID _gl_DrawID\n	uniform int _gl_DrawID;\n	#endif\n	uniform highp sampler2D batchingTexture;\n	uniform highp usampler2D batchingIdTexture;\n	mat4 getBatchingMatrix( const in float i ) {\n		int size = textureSize( batchingTexture, 0 ).x;\n		int j = int( i ) * 4;\n		int x = j % size;\n		int y = j / size;\n		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );\n		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );\n		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );\n		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );\n		return mat4( v1, v2, v3, v4 );\n	}\n	float getIndirectIndex( const in int i ) {\n		int size = textureSize( batchingIdTexture, 0 ).x;\n		int x = i % size;\n		int y = i / size;\n		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );\n	}\n#endif\n#ifdef USE_BATCHING_COLOR\n	uniform sampler2D batchingColorTexture;\n	vec4 getBatchingColor( const in float i ) {\n		int size = textureSize( batchingColorTexture, 0 ).x;\n		int j = int( i );\n		int x = j % size;\n		int y = j / size;\n		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );\n	}\n#endif",
    batching_vertex: "#ifdef USE_BATCHING\n	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );\n#endif",
    begin_vertex: "vec3 transformed = vec3( position );\n#ifdef USE_ALPHAHASH\n	vPosition = vec3( position );\n#endif",
    beginnormal_vertex: "vec3 objectNormal = vec3( normal );\n#ifdef USE_TANGENT\n	vec3 objectTangent = vec3( tangent.xyz );\n#endif",
    bsdfs: "float G_BlinnPhong_Implicit( ) {\n	return 0.25;\n}\nfloat D_BlinnPhong( const in float shininess, const in float dotNH ) {\n	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );\n}\nvec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {\n	vec3 halfDir = normalize( lightDir + viewDir );\n	float dotNH = saturate( dot( normal, halfDir ) );\n	float dotVH = saturate( dot( viewDir, halfDir ) );\n	vec3 F = F_Schlick( specularColor, 1.0, dotVH );\n	float G = G_BlinnPhong_Implicit( );\n	float D = D_BlinnPhong( shininess, dotNH );\n	return F * ( G * D );\n} // validated",
    iridescence_fragment: "#ifdef USE_IRIDESCENCE\n	const mat3 XYZ_TO_REC709 = mat3(\n		 3.2404542, -0.9692660,  0.0556434,\n		-1.5371385,  1.8760108, -0.2040259,\n		-0.4985314,  0.0415560,  1.0572252\n	);\n	vec3 Fresnel0ToIor( vec3 fresnel0 ) {\n		vec3 sqrtF0 = sqrt( fresnel0 );\n		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );\n	}\n	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {\n		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );\n	}\n	float IorToFresnel0( float transmittedIor, float incidentIor ) {\n		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));\n	}\n	vec3 evalSensitivity( float OPD, vec3 shift ) {\n		float phase = 2.0 * PI * OPD * 1.0e-9;\n		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );\n		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );\n		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );\n		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );\n		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );\n		xyz /= 1.0685e-7;\n		vec3 rgb = XYZ_TO_REC709 * xyz;\n		return rgb;\n	}\n	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {\n		vec3 I;\n		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );\n		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );\n		float cosTheta2Sq = 1.0 - sinTheta2Sq;\n		if ( cosTheta2Sq < 0.0 ) {\n			return vec3( 1.0 );\n		}\n		float cosTheta2 = sqrt( cosTheta2Sq );\n		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );\n		float R12 = F_Schlick( R0, 1.0, cosTheta1 );\n		float T121 = 1.0 - R12;\n		float phi12 = 0.0;\n		if ( iridescenceIOR < outsideIOR ) phi12 = PI;\n		float phi21 = PI - phi12;\n		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );\n		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );\n		vec3 phi23 = vec3( 0.0 );\n		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;\n		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;\n		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;\n		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;\n		vec3 phi = vec3( phi21 ) + phi23;\n		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );\n		vec3 r123 = sqrt( R123 );\n		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );\n		vec3 C0 = R12 + Rs;\n		I = C0;\n		vec3 Cm = Rs - T121;\n		for ( int m = 1; m <= 2; ++ m ) {\n			Cm *= r123;\n			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );\n			I += Cm * Sm;\n		}\n		return max( I, vec3( 0.0 ) );\n	}\n#endif",
    bumpmap_pars_fragment: "#ifdef USE_BUMPMAP\n	uniform sampler2D bumpMap;\n	uniform float bumpScale;\n	vec2 dHdxy_fwd() {\n		vec2 dSTdx = dFdx( vBumpMapUv );\n		vec2 dSTdy = dFdy( vBumpMapUv );\n		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;\n		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;\n		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;\n		return vec2( dBx, dBy );\n	}\n	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {\n		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );\n		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );\n		vec3 vN = surf_norm;\n		vec3 R1 = cross( vSigmaY, vN );\n		vec3 R2 = cross( vN, vSigmaX );\n		float fDet = dot( vSigmaX, R1 ) * faceDirection;\n		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );\n		return normalize( abs( fDet ) * surf_norm - vGrad );\n	}\n#endif",
    clipping_planes_fragment: "#if NUM_CLIPPING_PLANES > 0\n	vec4 plane;\n	#ifdef ALPHA_TO_COVERAGE\n		float distanceToPlane, distanceGradient;\n		float clipOpacity = 1.0;\n		#pragma unroll_loop_start\n		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {\n			plane = clippingPlanes[ i ];\n			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;\n			distanceGradient = fwidth( distanceToPlane ) / 2.0;\n			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );\n			if ( clipOpacity == 0.0 ) discard;\n		}\n		#pragma unroll_loop_end\n		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES\n			float unionClipOpacity = 1.0;\n			#pragma unroll_loop_start\n			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {\n				plane = clippingPlanes[ i ];\n				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;\n				distanceGradient = fwidth( distanceToPlane ) / 2.0;\n				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );\n			}\n			#pragma unroll_loop_end\n			clipOpacity *= 1.0 - unionClipOpacity;\n		#endif\n		diffuseColor.a *= clipOpacity;\n		if ( diffuseColor.a == 0.0 ) discard;\n	#else\n		#pragma unroll_loop_start\n		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {\n			plane = clippingPlanes[ i ];\n			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;\n		}\n		#pragma unroll_loop_end\n		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES\n			bool clipped = true;\n			#pragma unroll_loop_start\n			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {\n				plane = clippingPlanes[ i ];\n				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;\n			}\n			#pragma unroll_loop_end\n			if ( clipped ) discard;\n		#endif\n	#endif\n#endif",
    clipping_planes_pars_fragment: "#if NUM_CLIPPING_PLANES > 0\n	varying vec3 vClipPosition;\n	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];\n#endif",
    clipping_planes_pars_vertex: "#if NUM_CLIPPING_PLANES > 0\n	varying vec3 vClipPosition;\n#endif",
    clipping_planes_vertex: "#if NUM_CLIPPING_PLANES > 0\n	vClipPosition = - mvPosition.xyz;\n#endif",
    color_fragment: "#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )\n	diffuseColor *= vColor;\n#endif",
    color_pars_fragment: "#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )\n	varying vec4 vColor;\n#endif",
    color_pars_vertex: "#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )\n	varying vec4 vColor;\n#endif",
    color_vertex: "#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )\n	vColor = vec4( 1.0 );\n#endif\n#ifdef USE_COLOR_ALPHA\n	vColor *= color;\n#elif defined( USE_COLOR )\n	vColor.rgb *= color;\n#endif\n#ifdef USE_INSTANCING_COLOR\n	vColor.rgb *= instanceColor.rgb;\n#endif\n#ifdef USE_BATCHING_COLOR\n	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );\n#endif",
    common: "#define PI 3.141592653589793\n#define PI2 6.283185307179586\n#define PI_HALF 1.5707963267948966\n#define RECIPROCAL_PI 0.3183098861837907\n#define RECIPROCAL_PI2 0.15915494309189535\n#define EPSILON 1e-6\n#ifndef saturate\n#define saturate( a ) clamp( a, 0.0, 1.0 )\n#endif\n#define whiteComplement( a ) ( 1.0 - saturate( a ) )\nfloat pow2( const in float x ) { return x*x; }\nvec3 pow2( const in vec3 x ) { return x*x; }\nfloat pow3( const in float x ) { return x*x*x; }\nfloat pow4( const in float x ) { float x2 = x*x; return x2*x2; }\nfloat max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }\nfloat average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }\nhighp float rand( const in vec2 uv ) {\n	const highp float a = 12.9898, b = 78.233, c = 43758.5453;\n	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );\n	return fract( sin( sn ) * c );\n}\n#ifdef HIGH_PRECISION\n	float precisionSafeLength( vec3 v ) { return length( v ); }\n#else\n	float precisionSafeLength( vec3 v ) {\n		float maxComponent = max3( abs( v ) );\n		return length( v / maxComponent ) * maxComponent;\n	}\n#endif\nstruct IncidentLight {\n	vec3 color;\n	vec3 direction;\n	bool visible;\n};\nstruct ReflectedLight {\n	vec3 directDiffuse;\n	vec3 directSpecular;\n	vec3 indirectDiffuse;\n	vec3 indirectSpecular;\n};\n#ifdef USE_ALPHAHASH\n	varying vec3 vPosition;\n#endif\nvec3 transformDirection( in vec3 dir, in mat4 matrix ) {\n	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );\n}\n#define inverseTransformDirection transformDirectionByInverseViewMatrix\nvec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {\n	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );\n}\nvec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {\n	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );\n}\nbool isPerspectiveMatrix( mat4 m ) {\n	return m[ 2 ][ 3 ] == - 1.0;\n}\nvec2 equirectUv( in vec3 dir ) {\n	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;\n	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;\n	return vec2( u, v );\n}\nvec3 BRDF_Lambert( const in vec3 diffuseColor ) {\n	return RECIPROCAL_PI * diffuseColor;\n}\nvec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {\n	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );\n	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );\n}\nfloat F_Schlick( const in float f0, const in float f90, const in float dotVH ) {\n	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );\n	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );\n} // validated",
    defaultnormal_vertex: "vec3 transformedNormal = objectNormal;\n#ifdef USE_TANGENT\n	vec3 transformedTangent = objectTangent;\n#endif\n#ifdef USE_BATCHING\n	mat3 bm = mat3( batchingMatrix );\n	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );\n	transformedNormal = bm * transformedNormal;\n	#ifdef USE_TANGENT\n		transformedTangent = bm * transformedTangent;\n	#endif\n#endif\n#ifdef USE_INSTANCING\n	mat3 im = mat3( instanceMatrix );\n	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );\n	transformedNormal = im * transformedNormal;\n	#ifdef USE_TANGENT\n		transformedTangent = im * transformedTangent;\n	#endif\n#endif\ntransformedNormal = normalMatrix * transformedNormal;\n#ifdef FLIP_SIDED\n	transformedNormal = - transformedNormal;\n#endif\n#ifdef USE_TANGENT\n	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;\n#endif",
    displacementmap_pars_vertex: "#ifdef USE_DISPLACEMENTMAP\n	uniform sampler2D displacementMap;\n	uniform float displacementScale;\n	uniform float displacementBias;\n#endif",
    displacementmap_vertex: "#ifdef USE_DISPLACEMENTMAP\n	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );\n#endif",
    emissivemap_fragment: "#ifdef USE_EMISSIVEMAP\n	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );\n	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE\n		emissiveColor = sRGBTransferEOTF( emissiveColor );\n	#endif\n	totalEmissiveRadiance *= emissiveColor.rgb;\n#endif",
    emissivemap_pars_fragment: "#ifdef USE_EMISSIVEMAP\n	uniform sampler2D emissiveMap;\n#endif",
    colorspace_fragment: "gl_FragColor = linearToOutputTexel( gl_FragColor );",
    colorspace_pars_fragment: "vec4 LinearTransferOETF( in vec4 value ) {\n	return value;\n}\nvec4 sRGBTransferEOTF( in vec4 value ) {\n	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );\n}\nvec4 sRGBTransferOETF( in vec4 value ) {\n	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );\n}",
    envmap_fragment: "#ifdef USE_ENVMAP\n	#ifdef ENV_WORLDPOS\n		vec3 cameraToFrag;\n		if ( isOrthographic ) {\n			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );\n		} else {\n			cameraToFrag = normalize( vWorldPosition - cameraPosition );\n		}\n		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );\n		#ifdef ENVMAP_MODE_REFLECTION\n			vec3 reflectVec = reflect( cameraToFrag, worldNormal );\n		#else\n			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );\n		#endif\n	#else\n		vec3 reflectVec = vReflect;\n	#endif\n	#ifdef ENVMAP_TYPE_CUBE\n		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );\n		#ifdef ENVMAP_BLENDING_MULTIPLY\n			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );\n		#elif defined( ENVMAP_BLENDING_MIX )\n			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );\n		#elif defined( ENVMAP_BLENDING_ADD )\n			outgoingLight += envColor.xyz * specularStrength * reflectivity;\n		#endif\n	#endif\n#endif",
    envmap_common_pars_fragment: "#ifdef USE_ENVMAP\n	uniform float envMapIntensity;\n	uniform mat3 envMapRotation;\n	uniform samplerCube envMap;\n	#ifdef ENVMAP_TYPE_PMREM\n		float roughnessToMip( const in float roughness ) {\n			float r = clamp( roughness, 0.0, 1.0 );\n			return ENVMAP_MAX_LOD * r * ( 2.0 - r );\n		}\n	#endif\n#endif",
    envmap_pars_fragment: "#ifdef USE_ENVMAP\n	uniform float reflectivity;\n	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )\n		#define ENV_WORLDPOS\n	#endif\n	#ifdef ENV_WORLDPOS\n		varying vec3 vWorldPosition;\n		uniform float refractionRatio;\n	#else\n		varying vec3 vReflect;\n	#endif\n#endif",
    envmap_pars_vertex: "#ifdef USE_ENVMAP\n	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )\n		#define ENV_WORLDPOS\n	#endif\n	#ifdef ENV_WORLDPOS\n		\n		varying vec3 vWorldPosition;\n	#else\n		varying vec3 vReflect;\n		uniform float refractionRatio;\n	#endif\n#endif",
    envmap_physical_pars_fragment: "#ifdef USE_ENVMAP\n	vec3 getIBLIrradiance( const in vec3 normal ) {\n		#ifdef ENVMAP_TYPE_PMREM\n			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );\n			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );\n			return PI * envMapColor.rgb * envMapIntensity;\n		#else\n			return vec3( 0.0 );\n		#endif\n	}\n	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {\n		#ifdef ENVMAP_TYPE_PMREM\n			vec3 reflectVec = reflect( - viewDir, normal );\n			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );\n			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );\n			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );\n			return envMapColor.rgb * envMapIntensity;\n		#else\n			return vec3( 0.0 );\n		#endif\n	}\n	#ifdef USE_RETROREFLECTION\n		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {\n			#ifdef ENVMAP_TYPE_PMREM\n				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );\n				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );\n				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );\n				return envMapColor.rgb * envMapIntensity;\n			#else\n				return vec3( 0.0 );\n			#endif\n		}\n	#endif\n	#ifdef USE_ANISOTROPY\n		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {\n			#ifdef ENVMAP_TYPE_PMREM\n				vec3 bentNormal = cross( bitangent, viewDir );\n				bentNormal = normalize( cross( bentNormal, bitangent ) );\n				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );\n				return getIBLRadiance( viewDir, bentNormal, roughness );\n			#else\n				return vec3( 0.0 );\n			#endif\n		}\n		#ifdef USE_RETROREFLECTION\n			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {\n				#ifdef ENVMAP_TYPE_PMREM\n					vec3 bentNormal = cross( bitangent, viewDir );\n					bentNormal = normalize( cross( bentNormal, bitangent ) );\n					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );\n					return getIBLRetroRadiance( viewDir, bentNormal, roughness );\n				#else\n					return vec3( 0.0 );\n				#endif\n			}\n		#endif\n	#endif\n#endif",
    envmap_vertex: "#ifdef USE_ENVMAP\n	#ifdef ENV_WORLDPOS\n		vWorldPosition = worldPosition.xyz;\n	#else\n		vec3 cameraToVertex;\n		if ( isOrthographic ) {\n			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );\n		} else {\n			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );\n		}\n		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );\n		#ifdef ENVMAP_MODE_REFLECTION\n			vReflect = reflect( cameraToVertex, worldNormal );\n		#else\n			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );\n		#endif\n	#endif\n#endif",
    fog_vertex: "#ifdef USE_FOG\n	vFogDepth = - mvPosition.z;\n#endif",
    fog_pars_vertex: "#ifdef USE_FOG\n	varying float vFogDepth;\n#endif",
    fog_fragment: "#ifdef USE_FOG\n	#ifdef FOG_EXP2\n		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );\n	#else\n		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );\n	#endif\n	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );\n#endif",
    fog_pars_fragment: "#ifdef USE_FOG\n	uniform vec3 fogColor;\n	varying float vFogDepth;\n	#ifdef FOG_EXP2\n		uniform float fogDensity;\n	#else\n		uniform float fogNear;\n		uniform float fogFar;\n	#endif\n#endif",
    gradientmap_pars_fragment: "#ifdef USE_GRADIENTMAP\n	uniform sampler2D gradientMap;\n#endif\nvec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {\n	float dotNL = dot( normal, lightDirection );\n	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );\n	#ifdef USE_GRADIENTMAP\n		return vec3( texture2D( gradientMap, coord ).r );\n	#else\n		vec2 fw = fwidth( coord ) * 0.5;\n		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );\n	#endif\n}",
    lightmap_pars_fragment: "#ifdef USE_LIGHTMAP\n	uniform sampler2D lightMap;\n	uniform float lightMapIntensity;\n#endif",
    lights_lambert_fragment: "LambertMaterial material;\nmaterial.diffuseColor = diffuseColor.rgb;\nmaterial.specularStrength = specularStrength;",
    lights_lambert_pars_fragment: "varying vec3 vViewPosition;\nstruct LambertMaterial {\n	vec3 diffuseColor;\n	float specularStrength;\n};\nvoid RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {\n	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );\n	vec3 irradiance = dotNL * directLight.color;\n	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );\n}\nvoid RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {\n	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );\n}\n#define RE_Direct				RE_Direct_Lambert\n#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert",
    lights_pars_begin: "uniform bool receiveShadow;\nuniform vec3 ambientLightColor;\n#if defined( USE_LIGHT_PROBES )\n	uniform vec3 lightProbe[ 9 ];\n#endif\nvec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {\n	float x = normal.x, y = normal.y, z = normal.z;\n	vec3 result = shCoefficients[ 0 ] * 0.886227;\n	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;\n	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;\n	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;\n	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;\n	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;\n	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );\n	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;\n	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );\n	return result;\n}\nvec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {\n	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );\n	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );\n	return irradiance;\n}\nvec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {\n	vec3 irradiance = ambientLightColor;\n	return irradiance;\n}\nfloat getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {\n	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );\n	if ( cutoffDistance > 0.0 ) {\n		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );\n	}\n	return distanceFalloff;\n}\nfloat getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {\n	return smoothstep( coneCosine, penumbraCosine, angleCosine );\n}\n#if NUM_SUN_LIGHTS > 0\n	struct SunLight {\n		vec3 direction;\n		vec3 color;\n	};\n	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];\n	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {\n		light.color = sunLight.color;\n		light.direction = sunLight.direction;\n		light.visible = true;\n	}\n#endif\n#if NUM_DIR_LIGHTS > 0\n	struct DirectionalLight {\n		vec3 direction;\n		vec3 color;\n	};\n	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];\n	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {\n		light.color = directionalLight.color;\n		light.direction = directionalLight.direction;\n		light.visible = true;\n	}\n#endif\n#if NUM_POINT_LIGHTS > 0\n	struct PointLight {\n		vec3 position;\n		vec3 color;\n		float distance;\n		float decay;\n	};\n	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];\n	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {\n		vec3 lVector = pointLight.position - geometryPosition;\n		light.direction = normalize( lVector );\n		float lightDistance = length( lVector );\n		light.color = pointLight.color;\n		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );\n		light.visible = ( light.color != vec3( 0.0 ) );\n	}\n#endif\n#if NUM_SPOT_LIGHTS > 0\n	struct SpotLight {\n		vec3 position;\n		vec3 direction;\n		vec3 color;\n		float distance;\n		float decay;\n		float coneCos;\n		float penumbraCos;\n	};\n	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];\n	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {\n		vec3 lVector = spotLight.position - geometryPosition;\n		light.direction = normalize( lVector );\n		float angleCos = dot( light.direction, spotLight.direction );\n		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );\n		if ( spotAttenuation > 0.0 ) {\n			float lightDistance = length( lVector );\n			light.color = spotLight.color * spotAttenuation;\n			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );\n			light.visible = ( light.color != vec3( 0.0 ) );\n		} else {\n			light.color = vec3( 0.0 );\n			light.visible = false;\n		}\n	}\n#endif\n#if NUM_RECT_AREA_LIGHTS > 0\n	struct RectAreaLight {\n		vec3 color;\n		vec3 position;\n		vec3 halfWidth;\n		vec3 halfHeight;\n	};\n	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;\n	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];\n#endif\n#if NUM_HEMI_LIGHTS > 0\n	struct HemisphereLight {\n		vec3 direction;\n		vec3 skyColor;\n		vec3 groundColor;\n	};\n	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];\n	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {\n		float dotNL = dot( normal, hemiLight.direction );\n		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;\n		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );\n		return irradiance;\n	}\n#endif\n#include <lightprobes_pars_fragment>",
    lights_toon_fragment: "ToonMaterial material;\nmaterial.diffuseColor = diffuseColor.rgb;",
    lights_toon_pars_fragment: "varying vec3 vViewPosition;\nstruct ToonMaterial {\n	vec3 diffuseColor;\n};\nvoid RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {\n	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;\n	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );\n}\nvoid RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {\n	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );\n}\n#define RE_Direct				RE_Direct_Toon\n#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon",
    lights_phong_fragment: "BlinnPhongMaterial material;\nmaterial.diffuseColor = diffuseColor.rgb;\nmaterial.specularColor = specular;\nmaterial.specularShininess = shininess;\nmaterial.specularStrength = specularStrength;",
    lights_phong_pars_fragment: "varying vec3 vViewPosition;\nstruct BlinnPhongMaterial {\n	vec3 diffuseColor;\n	vec3 specularColor;\n	float specularShininess;\n	float specularStrength;\n};\nvoid RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {\n	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );\n	vec3 irradiance = dotNL * directLight.color;\n	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );\n	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;\n}\nvoid RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {\n	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );\n}\n#define RE_Direct				RE_Direct_BlinnPhong\n#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong",
    lights_physical_fragment: "PhysicalMaterial material;\nmaterial.diffuseColor = diffuseColor.rgb;\nmaterial.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );\nmaterial.metalness = metalnessFactor;\nvec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );\nfloat geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );\nmaterial.roughness = max( roughnessFactor, 0.045 );\nmaterial.roughness += geometryRoughness;\nmaterial.roughness = min( material.roughness, 1.0 );\n#ifdef USE_DIFFUSE_ROUGHNESS\n	float diffuseRoughnessFactor = diffuseRoughness;\n	#ifdef USE_DIFFUSE_ROUGHNESSMAP\n		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;\n	#endif\n	material.diffuseRoughness = saturate( diffuseRoughnessFactor );\n#endif\n#ifdef IOR\n	material.ior = ior;\n	#ifdef USE_SPECULAR\n		float specularIntensityFactor = specularIntensity;\n		vec3 specularColorFactor = specularColor;\n		#ifdef USE_SPECULAR_COLORMAP\n			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;\n		#endif\n		#ifdef USE_SPECULAR_INTENSITYMAP\n			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;\n		#endif\n		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );\n	#else\n		float specularIntensityFactor = 1.0;\n		vec3 specularColorFactor = vec3( 1.0 );\n		material.specularF90 = 1.0;\n	#endif\n	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;\n	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );\n#else\n	material.specularColor = vec3( 0.04 );\n	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );\n	material.specularF90 = 1.0;\n#endif\n#ifdef USE_CLEARCOAT\n	material.clearcoat = clearcoat;\n	material.clearcoatRoughness = clearcoatRoughness;\n	material.clearcoatF0 = vec3( 0.04 );\n	material.clearcoatF90 = 1.0;\n	#ifdef USE_CLEARCOATMAP\n		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;\n	#endif\n	#ifdef USE_CLEARCOAT_ROUGHNESSMAP\n		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;\n	#endif\n	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );\n	material.clearcoatRoughness += geometryRoughness;\n	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );\n#endif\n#ifdef USE_DISPERSION\n	material.dispersion = dispersion;\n#endif\n#ifdef USE_RETROREFLECTION\n	material.retroreflectivity = retroreflectivity;\n#endif\n#ifdef USE_IRIDESCENCE\n	material.iridescence = iridescence;\n	material.iridescenceIOR = iridescenceIOR;\n	#ifdef USE_IRIDESCENCEMAP\n		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;\n	#endif\n	#ifdef USE_IRIDESCENCE_THICKNESSMAP\n		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;\n	#else\n		material.iridescenceThickness = iridescenceThicknessMaximum;\n	#endif\n#endif\n#ifdef USE_SHEEN\n	material.sheenColor = sheenColor;\n	#ifdef USE_SHEEN_COLORMAP\n		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;\n	#endif\n	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );\n	#ifdef USE_SHEEN_ROUGHNESSMAP\n		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;\n	#endif\n#endif\n#ifdef USE_ANISOTROPY\n	#ifdef USE_ANISOTROPYMAP\n		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );\n		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;\n		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;\n	#else\n		vec2 anisotropyV = anisotropyVector;\n	#endif\n	material.anisotropy = length( anisotropyV );\n	if( material.anisotropy == 0.0 ) {\n		anisotropyV = vec2( 1.0, 0.0 );\n	} else {\n		anisotropyV /= material.anisotropy;\n		material.anisotropy = saturate( material.anisotropy );\n	}\n	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );\n	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;\n	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;\n#endif",
    lights_physical_pars_fragment: "uniform sampler2D dfgLUT;\nstruct PhysicalMaterial {\n	vec3 diffuseColor;\n	vec3 diffuseContribution;\n	vec3 specularColor;\n	vec3 specularColorBlended;\n	float roughness;\n	float metalness;\n	float specularF90;\n	float dispersion;\n	vec2 dfg;\n	vec3 multiScatteringCompensation;\n	#ifdef USE_DIFFUSE_ROUGHNESS\n		float diffuseRoughness;\n	#endif\n	#ifdef USE_RETROREFLECTION\n		float retroreflectivity;\n	#endif\n	#ifdef USE_CLEARCOAT\n		float clearcoat;\n		float clearcoatRoughness;\n		vec3 clearcoatF0;\n		float clearcoatF90;\n	#endif\n	#ifdef USE_IRIDESCENCE\n		float iridescence;\n		float iridescenceIOR;\n		float iridescenceThickness;\n		vec3 iridescenceFresnel;\n		vec3 iridescenceF0Dielectric;\n		vec3 iridescenceF0Metallic;\n	#endif\n	#ifdef USE_SHEEN\n		vec3 sheenColor;\n		float sheenRoughness;\n	#endif\n	#ifdef IOR\n		float ior;\n	#endif\n	#ifdef USE_TRANSMISSION\n		float transmission;\n		float transmissionAlpha;\n		float thickness;\n		float attenuationDistance;\n		vec3 attenuationColor;\n	#endif\n	#ifdef USE_ANISOTROPY\n		float anisotropy;\n		float alphaT;\n		vec3 anisotropyT;\n		vec3 anisotropyB;\n	#endif\n};\nvec3 clearcoatSpecularDirect = vec3( 0.0 );\nvec3 clearcoatSpecularIndirect = vec3( 0.0 );\nvec3 sheenSpecularDirect = vec3( 0.0 );\nvec3 sheenSpecularIndirect = vec3(0.0 );\nvec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {\n    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );\n    float x2 = x * x;\n    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );\n    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );\n}\n#ifdef USE_DIFFUSE_ROUGHNESS\n	const float EON_EPSILON = 1e-7;\n	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {\n		float muComp = 1.0 - mu;\n		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );\n		return A * ( 1.0 + roughness * gOverPi );\n	}\n	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {\n		vec3 rho = saturate( diffuseColor );\n		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );\n		float dotNL = saturate( dot( normal, lightDir ) );\n		float dotNV = saturate( dot( normal, viewDir ) );\n		float s = dot( lightDir, viewDir ) - dotNL * dotNV;\n		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;\n		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );\n		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );\n		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );\n		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );\n		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );\n		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );\n		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI\n			* max( EON_EPSILON, 1.0 - albedoV )\n			* max( EON_EPSILON, 1.0 - albedoL )\n			/ max( EON_EPSILON, 1.0 - averageAlbedo );\n		return singleScatter + multiScatter;\n	}\n	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {\n		vec3 rho = saturate( diffuseColor );\n		if ( roughness <= EON_EPSILON ) return rho;\n		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );\n		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );\n		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );\n		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );\n		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );\n	}\n#endif\nfloat V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {\n	float a2 = pow2( alpha );\n	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );\n	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );\n	return 0.5 / max( gv + gl, EPSILON );\n}\nfloat D_GGX( const in float alpha, const in float dotNH ) {\n	float a2 = pow2( alpha );\n	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;\n	return RECIPROCAL_PI * a2 / pow2( denom );\n}\n#ifdef USE_ANISOTROPY\n	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {\n		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );\n		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );\n		return 0.5 / max( gv + gl, EPSILON );\n	}\n	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {\n		float a2 = alphaT * alphaB;\n		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );\n		highp float v2 = dot( v, v );\n		float w2 = a2 / v2;\n		return RECIPROCAL_PI * a2 * pow2 ( w2 );\n	}\n#endif\n#ifdef USE_CLEARCOAT\n	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {\n		vec3 f0 = material.clearcoatF0;\n		float f90 = material.clearcoatF90;\n		float roughness = max( material.clearcoatRoughness, 0.045 );\n		float alpha = pow2( roughness );\n		vec3 halfDir = normalize( lightDir + viewDir );\n		float dotNL = saturate( dot( normal, lightDir ) );\n		float dotNV = saturate( dot( normal, viewDir ) );\n		float dotNH = saturate( dot( normal, halfDir ) );\n		float dotVH = saturate( dot( viewDir, halfDir ) );\n		vec3 F = F_Schlick( f0, f90, dotVH );\n		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );\n		float D = D_GGX( alpha, dotNH );\n		return F * ( V * D );\n	}\n#endif\nvec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {\n	vec3 f0 = material.specularColorBlended;\n	float f90 = material.specularF90;\n	float roughness = max( material.roughness, 0.045 );\n	float alpha = pow2( roughness );\n	vec3 halfDir = normalize( lightDir + viewDir );\n	float dotNL = saturate( dot( normal, lightDir ) );\n	float dotNV = saturate( dot( normal, viewDir ) );\n	float dotNH = saturate( dot( normal, halfDir ) );\n	float dotVH = saturate( dot( viewDir, halfDir ) );\n	vec3 F = F_Schlick( f0, f90, dotVH );\n	#ifdef USE_IRIDESCENCE\n		F = mix( F, material.iridescenceFresnel, material.iridescence );\n	#endif\n	#ifdef USE_ANISOTROPY\n		float dotTL = dot( material.anisotropyT, lightDir );\n		float dotTV = dot( material.anisotropyT, viewDir );\n		float dotTH = dot( material.anisotropyT, halfDir );\n		float dotBL = dot( material.anisotropyB, lightDir );\n		float dotBV = dot( material.anisotropyB, viewDir );\n		float dotBH = dot( material.anisotropyB, halfDir );\n		float alphaT = max( material.alphaT, alpha );\n		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );\n		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );\n	#else\n		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );\n		float D = D_GGX( alpha, dotNH );\n	#endif\n	return F * ( V * D );\n}\nvec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {\n	const float LUT_SIZE = 64.0;\n	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;\n	const float LUT_BIAS = 0.5 / LUT_SIZE;\n	float dotNV = saturate( dot( N, V ) );\n	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );\n	uv = uv * LUT_SCALE + LUT_BIAS;\n	return uv;\n}\nfloat LTC_ClippedSphereFormFactor( const in vec3 f ) {\n	float l = length( f );\n	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );\n}\nvec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {\n	float x = dot( v1, v2 );\n	float y = abs( x );\n	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;\n	float b = 3.4175940 + ( 4.1616724 + y ) * y;\n	float v = a / b;\n	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;\n	return cross( v1, v2 ) * theta_sintheta;\n}\nvec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {\n	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];\n	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];\n	vec3 lightNormal = cross( v1, v2 );\n	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );\n	vec3 T1, T2;\n	T1 = normalize( V - N * dot( V, N ) );\n	T2 = - cross( N, T1 );\n	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );\n	vec3 coords[ 4 ];\n	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );\n	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );\n	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );\n	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );\n	coords[ 0 ] = normalize( coords[ 0 ] );\n	coords[ 1 ] = normalize( coords[ 1 ] );\n	coords[ 2 ] = normalize( coords[ 2 ] );\n	coords[ 3 ] = normalize( coords[ 3 ] );\n	vec3 vectorFormFactor = vec3( 0.0 );\n	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );\n	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );\n	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );\n	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );\n	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );\n	return vec3( result );\n}\n#if defined( USE_SHEEN )\nfloat D_Charlie( float roughness, float dotNH ) {\n	float alpha = pow2( roughness );\n	float invAlpha = 1.0 / alpha;\n	float cos2h = dotNH * dotNH;\n	float sin2h = max( 1.0 - cos2h, 0.0078125 );\n	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );\n}\nfloat V_Neubelt( float dotNV, float dotNL ) {\n	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );\n}\nvec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {\n	vec3 halfDir = normalize( lightDir + viewDir );\n	float dotNL = saturate( dot( normal, lightDir ) );\n	float dotNV = saturate( dot( normal, viewDir ) );\n	float dotNH = saturate( dot( normal, halfDir ) );\n	float D = D_Charlie( sheenRoughness, dotNH );\n	float V = V_Neubelt( dotNV, dotNL );\n	return sheenColor * ( D * V );\n}\n#endif\nfloat IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {\n	float dotNV = saturate( dot( normal, viewDir ) );\n	float r2 = roughness * roughness;\n	float rInv = 1.0 / ( roughness + 0.1 );\n	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;\n	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;\n	float DG = exp( a * dotNV + b );\n	return saturate( DG );\n}\nvec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {\n	float dotNV = saturate( dot( normal, viewDir ) );\n	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;\n	return specularColor * fab.x + specularF90 * fab.y;\n}\n#ifdef USE_IRIDESCENCE\nvoid computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {\n#else\nvoid computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {\n#endif\n	#ifdef USE_IRIDESCENCE\n		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );\n	#else\n		vec3 Fr = specularColor;\n	#endif\n	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;\n	float Ess = fab.x + fab.y;\n	float Ems = 1.0 - Ess;\n	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );\n	singleScatter += FssEss;\n	multiScatter += Fms * Ems;\n}\n#if NUM_RECT_AREA_LIGHTS > 0\n	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {\n		vec3 normal = geometryNormal;\n		vec3 viewDir = geometryViewDir;\n		vec3 position = geometryPosition;\n		vec3 lightPos = rectAreaLight.position;\n		vec3 halfWidth = rectAreaLight.halfWidth;\n		vec3 halfHeight = rectAreaLight.halfHeight;\n		vec3 lightColor = rectAreaLight.color;\n		float roughness = material.roughness;\n		vec3 rectCoords[ 4 ];\n		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;\n		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;\n		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;\n		vec2 uv = LTC_Uv( normal, viewDir, roughness );\n		vec4 t1 = texture2D( ltc_1, uv );\n		vec4 t2 = texture2D( ltc_2, uv );\n		mat3 mInv = mat3(\n			vec3( t1.x, 0, t1.y ),\n			vec3(    0, 1,    0 ),\n			vec3( t1.z, 0, t1.w )\n		);\n		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );\n		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );\n		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );\n		#ifdef USE_CLEARCOAT\n			vec3 Ncc = geometryClearcoatNormal;\n			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );\n			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );\n			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );\n			mat3 mInvClearcoat = mat3(\n				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),\n				vec3(             0, 1,             0 ),\n				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )\n			);\n			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;\n			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );\n		#endif\n	}\n#endif\nvoid RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {\n	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );\n	vec3 irradiance = dotNL * directLight.color;\n	#ifdef USE_CLEARCOAT\n		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );\n		vec3 ccIrradiance = dotNLcc * directLight.color;\n		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );\n	#endif\n	#ifdef USE_SHEEN\n \n 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );\n \n 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );\n 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );\n \n 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );\n \n 		irradiance *= sheenEnergyComp;\n \n 	#endif\n	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );\n	#ifdef USE_RETROREFLECTION\n		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );\n		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );\n		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );\n	#endif\n	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;\n	vec3 halfDir = normalize( directLight.direction + geometryViewDir );\n	float dotVH = saturate( dot( geometryViewDir, halfDir ) );\n	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );\n	#ifdef USE_RETROREFLECTION\n		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );\n		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );\n		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );\n		F = mix( F, retroF, saturate( material.retroreflectivity ) );\n	#endif\n	#ifdef USE_DIFFUSE_ROUGHNESS\n		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );\n	#else\n		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );\n	#endif\n	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );\n}\nvoid RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {\n	vec3 singleScattering = vec3( 0.0 );\n	vec3 multiScattering = vec3( 0.0 );\n	#ifdef USE_IRIDESCENCE\n		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );\n	#else\n		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );\n	#endif\n	#ifdef USE_DIFFUSE_ROUGHNESS\n		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );\n		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );\n		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );\n	#else\n		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );\n	#endif\n	#ifdef USE_SHEEN\n		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );\n		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;\n		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;\n		diffuse *= sheenEnergyComp;\n	#endif\n	reflectedLight.indirectDiffuse += diffuse;\n}\nvoid RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {\n	#ifdef USE_CLEARCOAT\n		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );\n	#endif\n	#ifdef USE_SHEEN\n		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;\n 	#endif\n	vec3 singleScatteringDielectric = vec3( 0.0 );\n	vec3 multiScatteringDielectric = vec3( 0.0 );\n	vec3 singleScatteringMetallic = vec3( 0.0 );\n	vec3 multiScatteringMetallic = vec3( 0.0 );\n	#ifdef USE_IRIDESCENCE\n		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );\n		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );\n	#else\n		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );\n		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );\n	#endif\n	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );\n	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );\n	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;\n	#ifdef USE_DIFFUSE_ROUGHNESS\n		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );\n		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );\n	#else\n		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );\n	#endif\n	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;\n	vec3 indirectSpecular = radiance * singleScattering;\n	indirectSpecular += multiScattering * cosineWeightedIrradiance;\n	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;\n	#ifdef USE_SHEEN\n		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );\n		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;\n		indirectSpecular *= sheenEnergyComp;\n		indirectDiffuse *= sheenEnergyComp;\n	#endif\n	reflectedLight.indirectSpecular += indirectSpecular;\n	reflectedLight.indirectDiffuse += indirectDiffuse;\n}\n#define RE_Direct				RE_Direct_Physical\n#define RE_Direct_RectArea		RE_Direct_RectArea_Physical\n#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical\n#define RE_IndirectSpecular		RE_IndirectSpecular_Physical\nfloat computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {\n	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );\n}",
    lights_fragment_begin: "\nvec3 geometryPosition = - vViewPosition;\nvec3 geometryNormal = normal;\nvec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );\nvec3 geometryClearcoatNormal = vec3( 0.0 );\n#ifdef USE_CLEARCOAT\n	geometryClearcoatNormal = clearcoatNormal;\n#endif\n#ifdef USE_IRIDESCENCE\n	float dotNVi = saturate( dot( normal, geometryViewDir ) );\n	if ( material.iridescenceThickness == 0.0 ) {\n		material.iridescence = 0.0;\n	} else {\n		material.iridescence = saturate( material.iridescence );\n	}\n	if ( material.iridescence > 0.0 ) {\n		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );\n		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );\n		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );\n		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );\n		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );\n	}\n#endif\n#ifdef STANDARD\n	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );\n	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;\n	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )\n		float EssMs = material.dfg.x + material.dfg.y;\n		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );\n	#endif\n#endif\nIncidentLight directLight;\n#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )\n	PointLight pointLight;\n	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0\n	PointLightShadow pointLightShadow;\n	#endif\n	#pragma unroll_loop_start\n	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {\n		pointLight = pointLights[ i ];\n		getPointLightInfo( pointLight, geometryPosition, directLight );\n		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )\n		pointLightShadow = pointLightShadows[ i ];\n		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;\n		#endif\n		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );\n	}\n	#pragma unroll_loop_end\n#endif\n#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )\n	SpotLight spotLight;\n	vec4 spotColor;\n	vec3 spotLightCoord;\n	bool inSpotLightMap;\n	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0\n	SpotLightShadow spotLightShadow;\n	#endif\n	#pragma unroll_loop_start\n	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {\n		spotLight = spotLights[ i ];\n		getSpotLightInfo( spotLight, geometryPosition, directLight );\n		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )\n		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX\n		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )\n		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS\n		#else\n		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )\n		#endif\n		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )\n			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;\n			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );\n			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );\n			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;\n		#endif\n		#undef SPOT_LIGHT_MAP_INDEX\n		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )\n		spotLightShadow = spotLightShadows[ i ];\n		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;\n		#endif\n		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );\n	}\n	#pragma unroll_loop_end\n#endif\n#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )\n	SunLight sunLight;\n	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0\n	SunLightShadow sunLightShadow;\n	#endif\n	#pragma unroll_loop_start\n	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {\n		sunLight = sunLights[ i ];\n		getSunLightInfo( sunLight, directLight );\n		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )\n		sunLightShadow = sunLightShadows[ i ];\n		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;\n		#endif\n		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );\n	}\n	#pragma unroll_loop_end\n#endif\n#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )\n	DirectionalLight directionalLight;\n	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0\n	DirectionalLightShadow directionalLightShadow;\n	#endif\n	#pragma unroll_loop_start\n	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {\n		directionalLight = directionalLights[ i ];\n		getDirectionalLightInfo( directionalLight, directLight );\n		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )\n		directionalLightShadow = directionalLightShadows[ i ];\n		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;\n		#endif\n		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );\n	}\n	#pragma unroll_loop_end\n#endif\n#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )\n	RectAreaLight rectAreaLight;\n	#pragma unroll_loop_start\n	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {\n		rectAreaLight = rectAreaLights[ i ];\n		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );\n	}\n	#pragma unroll_loop_end\n#endif\n#if defined( RE_IndirectDiffuse )\n	vec3 iblIrradiance = vec3( 0.0 );\n	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );\n	#if defined( USE_LIGHT_PROBES )\n		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );\n	#endif\n	#if ( NUM_HEMI_LIGHTS > 0 )\n		#pragma unroll_loop_start\n		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {\n			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );\n		}\n		#pragma unroll_loop_end\n	#endif\n	#if NUM_LIGHT_PROBE_GRIDS > 0\n		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;\n		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );\n		int probeGrid = - 1;\n		#pragma unroll_loop_start\n		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {\n			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;\n		}\n		#pragma unroll_loop_end\n		#pragma unroll_loop_start\n		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {\n			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );\n		}\n		#pragma unroll_loop_end\n	#endif\n#endif\n#if defined( RE_IndirectSpecular )\n	vec3 radiance = vec3( 0.0 );\n	vec3 clearcoatRadiance = vec3( 0.0 );\n#endif",
    lights_fragment_maps: "#if defined( RE_IndirectDiffuse )\n	#ifdef USE_LIGHTMAP\n		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );\n		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;\n		irradiance += lightMapIrradiance;\n	#endif\n	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )\n		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )\n			iblIrradiance += getIBLIrradiance( geometryNormal );\n		#endif\n	#endif\n#endif\n#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )\n	#ifdef USE_ANISOTROPY\n		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );\n	#else\n		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );\n	#endif\n	#ifdef USE_RETROREFLECTION\n		#ifdef USE_ANISOTROPY\n			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );\n		#else\n			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );\n		#endif\n		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );\n	#endif\n	radiance += iblRadiance;\n	#ifdef USE_CLEARCOAT\n		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );\n	#endif\n#endif",
    lights_fragment_end: "#if defined( RE_IndirectDiffuse )\n	#if defined( LAMBERT ) || defined( PHONG )\n		irradiance += iblIrradiance;\n	#endif\n	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );\n#endif\n#if defined( RE_IndirectSpecular )\n	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );\n#endif",
    lightprobes_pars_fragment: "#if NUM_LIGHT_PROBE_GRIDS > 0\nuniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];\nuniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];\nuniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];\nuniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];\nbool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {\n	vec3 spacing = ( probesMax - probesMin ) / probesResolution;\n	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;\n	vec3 margin = spacing * 0.01;\n	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );\n}\nvec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {\n	vec3 res = probesResolution;\n	vec3 gridRange = probesMax - probesMin;\n	vec3 probeSpacing = gridRange / res;\n	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;\n	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );\n	float nz          = res.z;\n	float paddedSlices = nz + 2.0;\n	float atlasDepth  = 7.0 * paddedSlices;\n	float uvZBase     = uvw.z * nz + 1.0;\n	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );\n	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );\n	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );\n	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );\n	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );\n	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );\n	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );\n	vec3 c0 = s0.xyz;\n	vec3 c1 = vec3( s0.w, s1.xy );\n	vec3 c2 = vec3( s1.zw, s2.x );\n	vec3 c3 = s2.yzw;\n	vec3 c4 = s3.xyz;\n	vec3 c5 = vec3( s3.w, s4.xy );\n	vec3 c6 = vec3( s4.zw, s5.x );\n	vec3 c7 = s5.yzw;\n	vec3 c8 = s6.xyz;\n	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;\n	vec3 result = c0 * 0.886227;\n	result += c1 * 2.0 * 0.511664 * y;\n	result += c2 * 2.0 * 0.511664 * z;\n	result += c3 * 2.0 * 0.511664 * x;\n	result += c4 * 2.0 * 0.429043 * x * y;\n	result += c5 * 2.0 * 0.429043 * y * z;\n	result += c6 * ( 0.743125 * z * z - 0.247708 );\n	result += c7 * 2.0 * 0.429043 * x * z;\n	result += c8 * 0.429043 * ( x * x - y * y );\n	return max( result, vec3( 0.0 ) );\n}\n#endif",
    logdepthbuf_fragment: "#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )\n	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;\n#endif",
    logdepthbuf_pars_fragment: "#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )\n	uniform float logDepthBufFC;\n	varying float vFragDepth;\n	varying float vIsPerspective;\n#endif",
    logdepthbuf_pars_vertex: "#ifdef USE_LOGARITHMIC_DEPTH_BUFFER\n	varying float vFragDepth;\n	varying float vIsPerspective;\n#endif",
    logdepthbuf_vertex: "#ifdef USE_LOGARITHMIC_DEPTH_BUFFER\n	vFragDepth = 1.0 + gl_Position.w;\n	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );\n#endif",
    map_fragment: "#ifdef USE_MAP\n	vec4 sampledDiffuseColor = texture2D( map, vMapUv );\n	#ifdef DECODE_VIDEO_TEXTURE\n		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );\n	#endif\n	diffuseColor *= sampledDiffuseColor;\n#endif",
    map_pars_fragment: "#ifdef USE_MAP\n	uniform sampler2D map;\n#endif",
    map_particle_fragment: "#if defined( USE_MAP ) || defined( USE_ALPHAMAP )\n	#if defined( USE_POINTS_UV )\n		vec2 uv = vUv;\n	#else\n		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;\n	#endif\n#endif\n#ifdef USE_MAP\n	diffuseColor *= texture2D( map, uv );\n#endif\n#ifdef USE_ALPHAMAP\n	diffuseColor.a *= texture2D( alphaMap, uv ).g;\n#endif",
    map_particle_pars_fragment: "#if defined( USE_POINTS_UV )\n	varying vec2 vUv;\n#else\n	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )\n		uniform mat3 uvTransform;\n	#endif\n#endif\n#ifdef USE_MAP\n	uniform sampler2D map;\n#endif\n#ifdef USE_ALPHAMAP\n	uniform sampler2D alphaMap;\n#endif",
    metalnessmap_fragment: "float metalnessFactor = metalness;\n#ifdef USE_METALNESSMAP\n	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );\n	metalnessFactor *= texelMetalness.b;\n#endif",
    metalnessmap_pars_fragment: "#ifdef USE_METALNESSMAP\n	uniform sampler2D metalnessMap;\n#endif",
    morphinstance_vertex: "#ifdef USE_INSTANCING_MORPH\n	float morphTargetInfluences[ MORPHTARGETS_COUNT ];\n	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;\n	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {\n		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;\n	}\n#endif",
    morphcolor_vertex: "#if defined( USE_MORPHCOLORS )\n	#if defined( USE_COLOR_ALPHA )\n		vColor *= morphTargetBaseInfluence;\n	#elif defined( USE_COLOR )\n		vColor.rgb *= morphTargetBaseInfluence;\n	#endif\n	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {\n		#if defined( USE_COLOR_ALPHA )\n			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];\n		#elif defined( USE_COLOR )\n			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];\n		#endif\n	}\n#endif",
    morphnormal_vertex: "#ifdef USE_MORPHNORMALS\n	objectNormal *= morphTargetBaseInfluence;\n	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {\n		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];\n	}\n#endif",
    morphtarget_pars_vertex: "#ifdef USE_MORPHTARGETS\n	#ifndef USE_INSTANCING_MORPH\n		uniform float morphTargetBaseInfluence;\n		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];\n	#endif\n	uniform sampler2DArray morphTargetsTexture;\n	uniform ivec2 morphTargetsTextureSize;\n	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {\n		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;\n		int y = texelIndex / morphTargetsTextureSize.x;\n		int x = texelIndex - y * morphTargetsTextureSize.x;\n		ivec3 morphUV = ivec3( x, y, morphTargetIndex );\n		return texelFetch( morphTargetsTexture, morphUV, 0 );\n	}\n#endif",
    morphtarget_vertex: "#ifdef USE_MORPHTARGETS\n	transformed *= morphTargetBaseInfluence;\n	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {\n		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];\n	}\n#endif",
    normal_fragment_begin: "float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;\n#ifdef FLAT_SHADED\n	vec3 fdx = dFdx( vViewPosition );\n	vec3 fdy = dFdy( vViewPosition );\n	vec3 normal = normalize( cross( fdx, fdy ) );\n#else\n	vec3 normal = normalize( vNormal );\n	#ifdef DOUBLE_SIDED\n		normal *= faceDirection;\n	#endif\n#endif\n#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )\n	#ifdef USE_TANGENT\n		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );\n	#else\n		mat3 tbn = getTangentFrame( - vViewPosition, normal,\n		#if defined( USE_NORMALMAP )\n			vNormalMapUv\n		#elif defined( USE_CLEARCOAT_NORMALMAP )\n			vClearcoatNormalMapUv\n		#else\n			vUv\n		#endif\n		);\n	#endif\n	#ifdef DOUBLE_SIDED\n		tbn[0] *= faceDirection;\n		tbn[1] *= faceDirection;\n	#endif\n#endif\n#ifdef USE_CLEARCOAT_NORMALMAP\n	#ifdef USE_TANGENT\n		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );\n	#else\n		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );\n	#endif\n	#ifdef DOUBLE_SIDED\n		tbn2[0] *= faceDirection;\n		tbn2[1] *= faceDirection;\n	#endif\n#endif\nvec3 nonPerturbedNormal = normal;",
    normal_fragment_maps: "#ifdef USE_NORMALMAP_OBJECTSPACE\n	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;\n	#ifdef FLIP_SIDED\n		normal = - normal;\n	#endif\n	#ifdef DOUBLE_SIDED\n		normal = normal * faceDirection;\n	#endif\n	normal = normalize( normalMatrix * normal );\n#elif defined( USE_NORMALMAP_TANGENTSPACE )\n	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;\n	#if defined( USE_PACKED_NORMALMAP )\n		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );\n	#endif\n	mapN.xy *= normalScale;\n	normal = normalize( tbn * mapN );\n#elif defined( USE_BUMPMAP )\n	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );\n#endif",
    normal_pars_fragment: "#ifndef FLAT_SHADED\n	varying vec3 vNormal;\n	#ifdef USE_TANGENT\n		varying vec3 vTangent;\n		varying vec3 vBitangent;\n	#endif\n#endif",
    normal_pars_vertex: "#ifndef FLAT_SHADED\n	varying vec3 vNormal;\n	#ifdef USE_TANGENT\n		varying vec3 vTangent;\n		varying vec3 vBitangent;\n	#endif\n#endif",
    normal_vertex: "#ifndef FLAT_SHADED\n	vNormal = normalize( transformedNormal );\n	#ifdef USE_TANGENT\n		vTangent = normalize( transformedTangent );\n		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );\n		#ifdef FLIP_SIDED\n			vBitangent = - vBitangent;\n		#endif\n	#endif\n#endif",
    normalmap_pars_fragment: "#ifdef USE_NORMALMAP\n	uniform sampler2D normalMap;\n	uniform vec2 normalScale;\n#endif\n#ifdef USE_NORMALMAP_OBJECTSPACE\n	uniform mat3 normalMatrix;\n#endif\n#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )\n	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {\n		vec3 q0 = dFdx( eye_pos.xyz );\n		vec3 q1 = dFdy( eye_pos.xyz );\n		vec2 st0 = dFdx( uv.st );\n		vec2 st1 = dFdy( uv.st );\n		vec3 N = surf_norm;\n		vec3 q1perp = cross( q1, N );\n		vec3 q0perp = cross( N, q0 );\n		vec3 T = q1perp * st0.x + q0perp * st1.x;\n		vec3 B = q1perp * st0.y + q0perp * st1.y;\n		float det = max( dot( T, T ), dot( B, B ) );\n		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );\n		return mat3( T * scale, B * scale, N );\n	}\n#endif",
    clearcoat_normal_fragment_begin: "#ifdef USE_CLEARCOAT\n	vec3 clearcoatNormal = nonPerturbedNormal;\n#endif",
    clearcoat_normal_fragment_maps: "#ifdef USE_CLEARCOAT_NORMALMAP\n	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;\n	clearcoatMapN.xy *= clearcoatNormalScale;\n	clearcoatNormal = normalize( tbn2 * clearcoatMapN );\n#endif",
    clearcoat_pars_fragment: "#ifdef USE_CLEARCOATMAP\n	uniform sampler2D clearcoatMap;\n#endif\n#ifdef USE_CLEARCOAT_NORMALMAP\n	uniform sampler2D clearcoatNormalMap;\n	uniform vec2 clearcoatNormalScale;\n#endif\n#ifdef USE_CLEARCOAT_ROUGHNESSMAP\n	uniform sampler2D clearcoatRoughnessMap;\n#endif",
    iridescence_pars_fragment: "#ifdef USE_IRIDESCENCEMAP\n	uniform sampler2D iridescenceMap;\n#endif\n#ifdef USE_IRIDESCENCE_THICKNESSMAP\n	uniform sampler2D iridescenceThicknessMap;\n#endif",
    opaque_fragment: "#ifdef OPAQUE\ndiffuseColor.a = 1.0;\n#endif\n#ifdef USE_TRANSMISSION\ndiffuseColor.a *= material.transmissionAlpha;\n#endif\ngl_FragColor = vec4( outgoingLight, diffuseColor.a );",
    packing: "vec3 packNormalToRGB( const in vec3 normal ) {\n	return normalize( normal ) * 0.5 + 0.5;\n}\nvec3 unpackRGBToNormal( const in vec3 rgb ) {\n	return 2.0 * rgb.xyz - 1.0;\n}\nconst float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;\nconst float Inv255 = 1. / 255.;\nconst vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );\nconst vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );\nconst vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );\nconst vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );\nvec4 packDepthToRGBA( const in float v ) {\n	if( v <= 0.0 )\n		return vec4( 0., 0., 0., 0. );\n	if( v >= 1.0 )\n		return vec4( 1., 1., 1., 1. );\n	float vuf;\n	float af = modf( v * PackFactors.a, vuf );\n	float bf = modf( vuf * ShiftRight8, vuf );\n	float gf = modf( vuf * ShiftRight8, vuf );\n	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );\n}\nvec3 packDepthToRGB( const in float v ) {\n	if( v <= 0.0 )\n		return vec3( 0., 0., 0. );\n	if( v >= 1.0 )\n		return vec3( 1., 1., 1. );\n	float vuf;\n	float bf = modf( v * PackFactors.b, vuf );\n	float gf = modf( vuf * ShiftRight8, vuf );\n	return vec3( vuf * Inv255, gf * PackUpscale, bf );\n}\nvec2 packDepthToRG( const in float v ) {\n	if( v <= 0.0 )\n		return vec2( 0., 0. );\n	if( v >= 1.0 )\n		return vec2( 1., 1. );\n	float vuf;\n	float gf = modf( v * 256., vuf );\n	return vec2( vuf * Inv255, gf );\n}\nfloat unpackRGBAToDepth( const in vec4 v ) {\n	return dot( v, UnpackFactors4 );\n}\nfloat unpackRGBToDepth( const in vec3 v ) {\n	return dot( v, UnpackFactors3 );\n}\nfloat unpackRGToDepth( const in vec2 v ) {\n	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;\n}\nvec4 pack2HalfToRGBA( const in vec2 v ) {\n	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );\n	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );\n}\nvec2 unpackRGBATo2Half( const in vec4 v ) {\n	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );\n}\nfloat viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {\n	return ( viewZ + near ) / ( near - far );\n}\nfloat orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {\n	#ifdef USE_REVERSED_DEPTH_BUFFER\n	\n		return depth * ( far - near ) - far;\n	#else\n		return depth * ( near - far ) - near;\n	#endif\n}\nfloat viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {\n	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );\n}\nfloat perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {\n	\n	#ifdef USE_REVERSED_DEPTH_BUFFER\n		return ( near * far ) / ( ( near - far ) * depth - near );\n	#else\n		return ( near * far ) / ( ( far - near ) * depth - far );\n	#endif\n}",
    premultiplied_alpha_fragment: "#ifdef PREMULTIPLIED_ALPHA\n	gl_FragColor.rgb *= gl_FragColor.a;\n#endif",
    project_vertex: "vec4 mvPosition = vec4( transformed, 1.0 );\n#ifdef USE_BATCHING\n	mvPosition = batchingMatrix * mvPosition;\n#endif\n#ifdef USE_INSTANCING\n	mvPosition = instanceMatrix * mvPosition;\n#endif\nmvPosition = modelViewMatrix * mvPosition;\ngl_Position = projectionMatrix * mvPosition;",
    dithering_fragment: "#ifdef DITHERING\n	gl_FragColor.rgb = dithering( gl_FragColor.rgb );\n#endif",
    dithering_pars_fragment: "#ifdef DITHERING\n	vec3 dithering( vec3 color ) {\n		float grid_position = rand( gl_FragCoord.xy );\n		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );\n		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );\n		return color + dither_shift_RGB;\n	}\n#endif",
    roughnessmap_fragment: "float roughnessFactor = roughness;\n#ifdef USE_ROUGHNESSMAP\n	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );\n	roughnessFactor *= texelRoughness.g;\n#endif",
    roughnessmap_pars_fragment: "#ifdef USE_ROUGHNESSMAP\n	uniform sampler2D roughnessMap;\n#endif",
    shadowmap_pars_fragment: "#if NUM_SPOT_LIGHT_COORDS > 0\n	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];\n#endif\n#if NUM_SPOT_LIGHT_MAPS > 0\n	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];\n#endif\n#ifdef USE_SHADOWMAP\n	#if NUM_SUN_LIGHT_SHADOWS > 0\n		#define SUN_LIGHT_CASCADES 2\n		#if defined( SHADOWMAP_TYPE_PCF )\n			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];\n		#else\n			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];\n		#endif\n		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];\n		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];\n		varying vec4 vSunShadowWorldPosition;\n		varying vec3 vSunShadowWorldNormal;\n		struct SunLightShadow {\n			float shadowIntensity;\n			float shadowBias;\n			float shadowNormalBias;\n			float shadowRadius;\n			vec2 shadowMapSize;\n		};\n		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];\n	#endif\n	#if NUM_DIR_LIGHT_SHADOWS > 0\n		#if defined( SHADOWMAP_TYPE_PCF )\n			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];\n		#else\n			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];\n		#endif\n		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];\n		struct DirectionalLightShadow {\n			float shadowIntensity;\n			float shadowBias;\n			float shadowNormalBias;\n			float shadowRadius;\n			vec2 shadowMapSize;\n		};\n		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];\n	#endif\n	#if NUM_SPOT_LIGHT_SHADOWS > 0\n		#if defined( SHADOWMAP_TYPE_PCF )\n			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];\n		#else\n			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];\n		#endif\n		struct SpotLightShadow {\n			float shadowIntensity;\n			float shadowBias;\n			float shadowNormalBias;\n			float shadowRadius;\n			vec2 shadowMapSize;\n		};\n		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];\n	#endif\n	#if NUM_POINT_LIGHT_SHADOWS > 0\n		#if defined( SHADOWMAP_TYPE_PCF )\n			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];\n		#elif defined( SHADOWMAP_TYPE_BASIC )\n			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];\n		#endif\n		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];\n		struct PointLightShadow {\n			float shadowIntensity;\n			float shadowBias;\n			float shadowNormalBias;\n			float shadowRadius;\n			vec2 shadowMapSize;\n			float shadowCameraNear;\n			float shadowCameraFar;\n		};\n		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];\n	#endif\n	#if defined( SHADOWMAP_TYPE_PCF )\n		float interleavedGradientNoise( vec2 position ) {\n			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );\n		}\n		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {\n			const float goldenAngle = 2.399963229728653;\n			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );\n			float theta = float( sampleIndex ) * goldenAngle + phi;\n			return vec2( cos( theta ), sin( theta ) ) * r;\n		}\n	#endif\n	#if defined( SHADOWMAP_TYPE_PCF )\n		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {\n			float shadow = 1.0;\n			shadowCoord.xyz /= shadowCoord.w;\n			#ifdef USE_REVERSED_DEPTH_BUFFER\n				shadowCoord.z -= shadowBias;\n			#else\n				shadowCoord.z += shadowBias;\n			#endif\n			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;\n			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;\n			if ( frustumTest ) {\n				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;\n				vec2 radius = shadowRadius * texelSize;\n				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;\n				shadow = (\n					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +\n					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +\n					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +\n					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +\n					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )\n				) * 0.2;\n			}\n			return mix( 1.0, shadow, shadowIntensity );\n		}\n	#elif defined( SHADOWMAP_TYPE_VSM )\n		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {\n			float shadow = 1.0;\n			shadowCoord.xyz /= shadowCoord.w;\n			#ifdef USE_REVERSED_DEPTH_BUFFER\n				shadowCoord.z -= shadowBias;\n			#else\n				shadowCoord.z += shadowBias;\n			#endif\n			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;\n			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;\n			if ( frustumTest ) {\n				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;\n				float mean = distribution.x;\n				float variance = distribution.y * distribution.y;\n				#ifdef USE_REVERSED_DEPTH_BUFFER\n					float hard_shadow = step( mean, shadowCoord.z );\n				#else\n					float hard_shadow = step( shadowCoord.z, mean );\n				#endif\n				\n				if ( hard_shadow == 1.0 ) {\n					shadow = 1.0;\n				} else {\n					variance = max( variance, 0.0000001 );\n					float d = shadowCoord.z - mean;\n					float p_max = variance / ( variance + d * d );\n					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );\n					shadow = max( hard_shadow, p_max );\n				}\n			}\n			return mix( 1.0, shadow, shadowIntensity );\n		}\n	#else\n		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {\n			float shadow = 1.0;\n			shadowCoord.xyz /= shadowCoord.w;\n			#ifdef USE_REVERSED_DEPTH_BUFFER\n				shadowCoord.z -= shadowBias;\n			#else\n				shadowCoord.z += shadowBias;\n			#endif\n			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;\n			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;\n			if ( frustumTest ) {\n				float depth = texture2D( shadowMap, shadowCoord.xy ).r;\n				#ifdef USE_REVERSED_DEPTH_BUFFER\n					shadow = step( depth, shadowCoord.z );\n				#else\n					shadow = step( shadowCoord.z, depth );\n				#endif\n			}\n			return mix( 1.0, shadow, shadowIntensity );\n		}\n	#endif\n	#if NUM_SUN_LIGHT_SHADOWS > 0\n		float getSunShadow(\n			#if defined( SHADOWMAP_TYPE_PCF )\n				sampler2DShadow shadowMap,\n			#else\n				sampler2D shadowMap,\n			#endif\n			SunLightShadow sunLightShadow,\n			int shadowIndex\n		) {\n			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );\n			float viewDepth = vSunShadowWorldPosition.w;\n			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;\n			float shadow = 1.0;\n			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {\n				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];\n				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {\n					float cascadeShadow = getShadow(\n						shadowMap,\n						sunLightShadow.shadowMapSize,\n						sunLightShadow.shadowIntensity,\n						sunLightShadow.shadowBias,\n						sunLightShadow.shadowRadius,\n						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition\n					);\n					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );\n				}\n			}\n			return shadow;\n		}\n	#endif\n	#if NUM_POINT_LIGHT_SHADOWS > 0\n	#if defined( SHADOWMAP_TYPE_PCF )\n	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {\n		float shadow = 1.0;\n		vec3 lightToPosition = shadowCoord.xyz;\n		vec3 bd3D = normalize( lightToPosition );\n		vec3 absVec = abs( lightToPosition );\n		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );\n		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {\n			float lightDistance = length( lightToPosition );\n			float depthRange = shadowCameraFar - shadowCameraNear;\n			#ifdef USE_REVERSED_DEPTH_BUFFER\n				float depthA = - shadowCameraNear / depthRange - shadowBias;\n				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );\n			#else\n				float depthA = shadowCameraFar / depthRange + shadowBias;\n				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );\n			#endif\n			float texelSize = shadowRadius / shadowMapSize.x;\n			vec3 absDir = abs( bd3D );\n			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );\n			tangent = normalize( cross( bd3D, tangent ) );\n			vec3 bitangent = cross( bd3D, tangent );\n			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;\n			shadow = 0.0;\n			for ( int i = 0; i < 5; i ++ ) {\n				vec2 offset = vogelDiskSample( i, 5, phi );\n				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;\n				vec3 absDirection = abs( direction );\n				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );\n				shadow += texture( shadowMap, vec4( direction, dp ) );\n			}\n			shadow *= 0.2;\n		}\n		return mix( 1.0, shadow, shadowIntensity );\n	}\n	#elif defined( SHADOWMAP_TYPE_BASIC )\n	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {\n		float shadow = 1.0;\n		vec3 lightToPosition = shadowCoord.xyz;\n		vec3 absVec = abs( lightToPosition );\n		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );\n		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {\n			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );\n			dp += shadowBias;\n			vec3 bd3D = normalize( lightToPosition );\n			float depth = textureCube( shadowMap, bd3D ).r;\n			#ifdef USE_REVERSED_DEPTH_BUFFER\n				depth = 1.0 - depth;\n			#endif\n			shadow = step( dp, depth );\n		}\n		return mix( 1.0, shadow, shadowIntensity );\n	}\n	#endif\n	#endif\n#endif",
    shadowmap_pars_vertex: "#if NUM_SPOT_LIGHT_COORDS > 0\n	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];\n	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];\n#endif\n#ifdef USE_SHADOWMAP\n	#if NUM_SUN_LIGHT_SHADOWS > 0\n		varying vec4 vSunShadowWorldPosition;\n		varying vec3 vSunShadowWorldNormal;\n	#endif\n	#if NUM_DIR_LIGHT_SHADOWS > 0\n		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];\n		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];\n		struct DirectionalLightShadow {\n			float shadowIntensity;\n			float shadowBias;\n			float shadowNormalBias;\n			float shadowRadius;\n			vec2 shadowMapSize;\n		};\n		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];\n	#endif\n	#if NUM_SPOT_LIGHT_SHADOWS > 0\n		struct SpotLightShadow {\n			float shadowIntensity;\n			float shadowBias;\n			float shadowNormalBias;\n			float shadowRadius;\n			vec2 shadowMapSize;\n		};\n		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];\n	#endif\n	#if NUM_POINT_LIGHT_SHADOWS > 0\n		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];\n		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];\n		struct PointLightShadow {\n			float shadowIntensity;\n			float shadowBias;\n			float shadowNormalBias;\n			float shadowRadius;\n			vec2 shadowMapSize;\n			float shadowCameraNear;\n			float shadowCameraFar;\n		};\n		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];\n	#endif\n#endif",
    shadowmap_vertex: "#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )\n	#ifdef HAS_NORMAL\n		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );\n	#else\n		vec3 shadowWorldNormal = vec3( 0.0 );\n	#endif\n	vec4 shadowWorldPosition;\n#endif\n#if defined( USE_SHADOWMAP )\n	#if NUM_SUN_LIGHT_SHADOWS > 0\n		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );\n		vSunShadowWorldNormal = shadowWorldNormal;\n	#endif\n	#if NUM_DIR_LIGHT_SHADOWS > 0\n		#pragma unroll_loop_start\n		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {\n			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );\n			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;\n		}\n		#pragma unroll_loop_end\n	#endif\n	#if NUM_POINT_LIGHT_SHADOWS > 0\n		#pragma unroll_loop_start\n		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {\n			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );\n			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;\n		}\n		#pragma unroll_loop_end\n	#endif\n#endif\n#if NUM_SPOT_LIGHT_COORDS > 0\n	#pragma unroll_loop_start\n	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {\n		shadowWorldPosition = worldPosition;\n		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )\n			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;\n		#endif\n		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;\n	}\n	#pragma unroll_loop_end\n#endif",
    shadowmask_pars_fragment: "float getShadowMask() {\n	float shadow = 1.0;\n	#ifdef USE_SHADOWMAP\n	#if NUM_SUN_LIGHT_SHADOWS > 0\n	SunLightShadow sunLight;\n	#pragma unroll_loop_start\n	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {\n		sunLight = sunLightShadows[ i ];\n		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;\n	}\n	#pragma unroll_loop_end\n	#endif\n	#if NUM_DIR_LIGHT_SHADOWS > 0\n	DirectionalLightShadow directionalLight;\n	#pragma unroll_loop_start\n	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {\n		directionalLight = directionalLightShadows[ i ];\n		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;\n	}\n	#pragma unroll_loop_end\n	#endif\n	#if NUM_SPOT_LIGHT_SHADOWS > 0\n	SpotLightShadow spotLight;\n	#pragma unroll_loop_start\n	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {\n		spotLight = spotLightShadows[ i ];\n		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;\n	}\n	#pragma unroll_loop_end\n	#endif\n	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )\n	PointLightShadow pointLight;\n	#pragma unroll_loop_start\n	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {\n		pointLight = pointLightShadows[ i ];\n		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;\n	}\n	#pragma unroll_loop_end\n	#endif\n	#endif\n	return shadow;\n}",
    skinbase_vertex: "#ifdef USE_SKINNING\n	mat4 boneMatX = getBoneMatrix( skinIndex.x );\n	mat4 boneMatY = getBoneMatrix( skinIndex.y );\n	mat4 boneMatZ = getBoneMatrix( skinIndex.z );\n	mat4 boneMatW = getBoneMatrix( skinIndex.w );\n#endif",
    skinning_pars_vertex: "#ifdef USE_SKINNING\n	uniform mat4 bindMatrix;\n	uniform mat4 bindMatrixInverse;\n	uniform highp sampler2D boneTexture;\n	mat4 getBoneMatrix( const in float i ) {\n		int size = textureSize( boneTexture, 0 ).x;\n		int j = int( i ) * 4;\n		int x = j % size;\n		int y = j / size;\n		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );\n		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );\n		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );\n		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );\n		return mat4( v1, v2, v3, v4 );\n	}\n#endif",
    skinning_vertex: "#ifdef USE_SKINNING\n	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );\n	vec4 skinned = vec4( 0.0 );\n	skinned += boneMatX * skinVertex * skinWeight.x;\n	skinned += boneMatY * skinVertex * skinWeight.y;\n	skinned += boneMatZ * skinVertex * skinWeight.z;\n	skinned += boneMatW * skinVertex * skinWeight.w;\n	transformed = ( bindMatrixInverse * skinned ).xyz;\n#endif",
    skinnormal_vertex: "#ifdef USE_SKINNING\n	mat4 skinMatrix = mat4( 0.0 );\n	skinMatrix += skinWeight.x * boneMatX;\n	skinMatrix += skinWeight.y * boneMatY;\n	skinMatrix += skinWeight.z * boneMatZ;\n	skinMatrix += skinWeight.w * boneMatW;\n	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;\n	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;\n	#ifdef USE_TANGENT\n		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;\n	#endif\n#endif",
    specularmap_fragment: "float specularStrength;\n#ifdef USE_SPECULARMAP\n	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );\n	specularStrength = texelSpecular.r;\n#else\n	specularStrength = 1.0;\n#endif",
    specularmap_pars_fragment: "#ifdef USE_SPECULARMAP\n	uniform sampler2D specularMap;\n#endif",
    tonemapping_fragment: "#if defined( TONE_MAPPING )\n	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );\n#endif",
    tonemapping_pars_fragment: "#ifndef saturate\n#define saturate( a ) clamp( a, 0.0, 1.0 )\n#endif\nuniform float toneMappingExposure;\nvec3 LinearToneMapping( vec3 color ) {\n	return saturate( toneMappingExposure * color );\n}\nvec3 ReinhardToneMapping( vec3 color ) {\n	color *= toneMappingExposure;\n	return saturate( color / ( vec3( 1.0 ) + color ) );\n}\nvec3 CineonToneMapping( vec3 color ) {\n	color *= toneMappingExposure;\n	color = max( vec3( 0.0 ), color - 0.004 );\n	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );\n}\nvec3 RRTAndODTFit( vec3 v ) {\n	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;\n	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;\n	return a / b;\n}\nvec3 ACESFilmicToneMapping( vec3 color ) {\n	const mat3 ACESInputMat = mat3(\n		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),\n		vec3( 0.04823, 0.01566, 0.83777 )\n	);\n	const mat3 ACESOutputMat = mat3(\n		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),\n		vec3( -0.07367, -0.00605,  1.07602 )\n	);\n	color *= toneMappingExposure / 0.6;\n	color = ACESInputMat * color;\n	color = RRTAndODTFit( color );\n	color = ACESOutputMat * color;\n	return saturate( color );\n}\nconst mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(\n	vec3( 1.6605, - 0.1246, - 0.0182 ),\n	vec3( - 0.5876, 1.1329, - 0.1006 ),\n	vec3( - 0.0728, - 0.0083, 1.1187 )\n);\nconst mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(\n	vec3( 0.6274, 0.0691, 0.0164 ),\n	vec3( 0.3293, 0.9195, 0.0880 ),\n	vec3( 0.0433, 0.0113, 0.8956 )\n);\nvec3 agxDefaultContrastApprox( vec3 x ) {\n	vec3 x2 = x * x;\n	vec3 x4 = x2 * x2;\n	return + 15.5 * x4 * x2\n		- 40.14 * x4 * x\n		+ 31.96 * x4\n		- 6.868 * x2 * x\n		+ 0.4298 * x2\n		+ 0.1191 * x\n		- 0.00232;\n}\nvec3 AgXToneMapping( vec3 color ) {\n	const mat3 AgXInsetMatrix = mat3(\n		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),\n		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),\n		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )\n	);\n	const mat3 AgXOutsetMatrix = mat3(\n		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),\n		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),\n		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )\n	);\n	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;\n	color *= toneMappingExposure;\n	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;\n	color = AgXInsetMatrix * color;\n	color = max( color, 1e-10 );	color = log2( color );\n	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );\n	color = clamp( color, 0.0, 1.0 );\n	color = agxDefaultContrastApprox( color );\n	color = AgXOutsetMatrix * color;\n	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );\n	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;\n	color = clamp( color, 0.0, 1.0 );\n	return color;\n}\nvec3 NeutralToneMapping( vec3 color ) {\n	const float StartCompression = 0.8 - 0.04;\n	const float Desaturation = 0.15;\n	color *= toneMappingExposure;\n	float x = min( color.r, min( color.g, color.b ) );\n	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;\n	color -= offset;\n	float peak = max( color.r, max( color.g, color.b ) );\n	if ( peak < StartCompression ) return color;\n	float d = 1. - StartCompression;\n	float newPeak = 1. - d * d / ( peak + d - StartCompression );\n	color *= newPeak / peak;\n	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );\n	return mix( color, vec3( newPeak ), g );\n}\nvec3 CustomToneMapping( vec3 color ) { return color; }",
    transmission_fragment: "#ifdef USE_TRANSMISSION\n	material.transmission = transmission;\n	material.transmissionAlpha = 1.0;\n	material.thickness = thickness;\n	material.attenuationDistance = attenuationDistance;\n	material.attenuationColor = attenuationColor;\n	#ifdef USE_TRANSMISSIONMAP\n		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;\n	#endif\n	#ifdef USE_THICKNESSMAP\n		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;\n	#endif\n	vec3 pos = vWorldPosition;\n	vec3 v = normalize( cameraPosition - pos );\n	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );\n	vec4 transmitted = getIBLVolumeRefraction(\n		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,\n		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,\n		material.attenuationColor, material.attenuationDistance );\n	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );\n	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );\n#endif",
    transmission_pars_fragment: "#ifdef USE_TRANSMISSION\n	uniform float transmission;\n	uniform float thickness;\n	uniform float attenuationDistance;\n	uniform vec3 attenuationColor;\n	#ifdef USE_TRANSMISSIONMAP\n		uniform sampler2D transmissionMap;\n	#endif\n	#ifdef USE_THICKNESSMAP\n		uniform sampler2D thicknessMap;\n	#endif\n	uniform vec2 transmissionSamplerSize;\n	uniform sampler2D transmissionSamplerMap;\n	uniform mat4 modelMatrix;\n	uniform mat4 projectionMatrix;\n	varying vec3 vWorldPosition;\n	float w0( float a ) {\n		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );\n	}\n	float w1( float a ) {\n		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );\n	}\n	float w2( float a ){\n		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );\n	}\n	float w3( float a ) {\n		return ( 1.0 / 6.0 ) * ( a * a * a );\n	}\n	float g0( float a ) {\n		return w0( a ) + w1( a );\n	}\n	float g1( float a ) {\n		return w2( a ) + w3( a );\n	}\n	float h0( float a ) {\n		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );\n	}\n	float h1( float a ) {\n		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );\n	}\n	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {\n		uv = uv * texelSize.zw + 0.5;\n		vec2 iuv = floor( uv );\n		vec2 fuv = fract( uv );\n		float g0x = g0( fuv.x );\n		float g1x = g1( fuv.x );\n		float h0x = h0( fuv.x );\n		float h1x = h1( fuv.x );\n		float h0y = h0( fuv.y );\n		float h1y = h1( fuv.y );\n		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;\n		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;\n		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;\n		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;\n		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +\n			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );\n	}\n	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {\n		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );\n		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );\n		vec2 fLodSizeInv = 1.0 / fLodSize;\n		vec2 cLodSizeInv = 1.0 / cLodSize;\n		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );\n		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );\n		return mix( fSample, cSample, fract( lod ) );\n	}\n	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {\n		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );\n		vec3 modelScale;\n		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );\n		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );\n		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );\n		return normalize( refractionVector ) * thickness * modelScale;\n	}\n	float applyIorToRoughness( const in float roughness, const in float ior ) {\n		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );\n	}\n	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {\n		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );\n		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );\n	}\n	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {\n		if ( isinf( attenuationDistance ) ) {\n			return vec3( 1.0 );\n		} else {\n			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;\n			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;\n		}\n	}\n	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,\n		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,\n		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,\n		const in vec3 attenuationColor, const in float attenuationDistance ) {\n		vec4 transmittedLight;\n		vec3 transmittance;\n		#ifdef USE_DISPERSION\n			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;\n			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );\n			for ( int i = 0; i < 3; i ++ ) {\n				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );\n				vec3 refractedRayExit = position + transmissionRay;\n				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );\n				vec2 refractionCoords = ndcPos.xy / ndcPos.w;\n				refractionCoords += 1.0;\n				refractionCoords /= 2.0;\n				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );\n				transmittedLight[ i ] = transmissionSample[ i ];\n				transmittedLight.a += transmissionSample.a;\n				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];\n			}\n			transmittedLight.a /= 3.0;\n		#else\n			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );\n			vec3 refractedRayExit = position + transmissionRay;\n			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );\n			vec2 refractionCoords = ndcPos.xy / ndcPos.w;\n			refractionCoords += 1.0;\n			refractionCoords /= 2.0;\n			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );\n			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );\n		#endif\n		vec3 attenuatedColor = transmittance * transmittedLight.rgb;\n		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );\n		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;\n		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );\n	}\n#endif",
    uv_pars_fragment: "#if defined( USE_UV ) || defined( USE_ANISOTROPY )\n	varying vec2 vUv;\n#endif\n#ifdef USE_MAP\n	varying vec2 vMapUv;\n#endif\n#ifdef USE_ALPHAMAP\n	varying vec2 vAlphaMapUv;\n#endif\n#ifdef USE_LIGHTMAP\n	varying vec2 vLightMapUv;\n#endif\n#ifdef USE_AOMAP\n	varying vec2 vAoMapUv;\n#endif\n#ifdef USE_BUMPMAP\n	varying vec2 vBumpMapUv;\n#endif\n#ifdef USE_NORMALMAP\n	varying vec2 vNormalMapUv;\n#endif\n#ifdef USE_EMISSIVEMAP\n	varying vec2 vEmissiveMapUv;\n#endif\n#ifdef USE_METALNESSMAP\n	varying vec2 vMetalnessMapUv;\n#endif\n#ifdef USE_ROUGHNESSMAP\n	varying vec2 vRoughnessMapUv;\n#endif\n#ifdef USE_DIFFUSE_ROUGHNESSMAP\n	varying vec2 vDiffuseRoughnessMapUv;\n#endif\n#ifdef USE_ANISOTROPYMAP\n	varying vec2 vAnisotropyMapUv;\n#endif\n#ifdef USE_CLEARCOATMAP\n	varying vec2 vClearcoatMapUv;\n#endif\n#ifdef USE_CLEARCOAT_NORMALMAP\n	varying vec2 vClearcoatNormalMapUv;\n#endif\n#ifdef USE_CLEARCOAT_ROUGHNESSMAP\n	varying vec2 vClearcoatRoughnessMapUv;\n#endif\n#ifdef USE_IRIDESCENCEMAP\n	varying vec2 vIridescenceMapUv;\n#endif\n#ifdef USE_IRIDESCENCE_THICKNESSMAP\n	varying vec2 vIridescenceThicknessMapUv;\n#endif\n#ifdef USE_SHEEN_COLORMAP\n	varying vec2 vSheenColorMapUv;\n#endif\n#ifdef USE_SHEEN_ROUGHNESSMAP\n	varying vec2 vSheenRoughnessMapUv;\n#endif\n#ifdef USE_SPECULARMAP\n	varying vec2 vSpecularMapUv;\n#endif\n#ifdef USE_SPECULAR_COLORMAP\n	varying vec2 vSpecularColorMapUv;\n#endif\n#ifdef USE_SPECULAR_INTENSITYMAP\n	varying vec2 vSpecularIntensityMapUv;\n#endif\n#ifdef USE_TRANSMISSIONMAP\n	uniform mat3 transmissionMapTransform;\n	varying vec2 vTransmissionMapUv;\n#endif\n#ifdef USE_THICKNESSMAP\n	uniform mat3 thicknessMapTransform;\n	varying vec2 vThicknessMapUv;\n#endif",
    uv_pars_vertex: "#if defined( USE_UV ) || defined( USE_ANISOTROPY )\n	varying vec2 vUv;\n#endif\n#ifdef USE_MAP\n	uniform mat3 mapTransform;\n	varying vec2 vMapUv;\n#endif\n#ifdef USE_ALPHAMAP\n	uniform mat3 alphaMapTransform;\n	varying vec2 vAlphaMapUv;\n#endif\n#ifdef USE_LIGHTMAP\n	uniform mat3 lightMapTransform;\n	varying vec2 vLightMapUv;\n#endif\n#ifdef USE_AOMAP\n	uniform mat3 aoMapTransform;\n	varying vec2 vAoMapUv;\n#endif\n#ifdef USE_BUMPMAP\n	uniform mat3 bumpMapTransform;\n	varying vec2 vBumpMapUv;\n#endif\n#ifdef USE_NORMALMAP\n	uniform mat3 normalMapTransform;\n	varying vec2 vNormalMapUv;\n#endif\n#ifdef USE_DISPLACEMENTMAP\n	uniform mat3 displacementMapTransform;\n	varying vec2 vDisplacementMapUv;\n#endif\n#ifdef USE_EMISSIVEMAP\n	uniform mat3 emissiveMapTransform;\n	varying vec2 vEmissiveMapUv;\n#endif\n#ifdef USE_METALNESSMAP\n	uniform mat3 metalnessMapTransform;\n	varying vec2 vMetalnessMapUv;\n#endif\n#ifdef USE_ROUGHNESSMAP\n	uniform mat3 roughnessMapTransform;\n	varying vec2 vRoughnessMapUv;\n#endif\n#ifdef USE_DIFFUSE_ROUGHNESSMAP\n	uniform mat3 diffuseRoughnessMapTransform;\n	varying vec2 vDiffuseRoughnessMapUv;\n#endif\n#ifdef USE_ANISOTROPYMAP\n	uniform mat3 anisotropyMapTransform;\n	varying vec2 vAnisotropyMapUv;\n#endif\n#ifdef USE_CLEARCOATMAP\n	uniform mat3 clearcoatMapTransform;\n	varying vec2 vClearcoatMapUv;\n#endif\n#ifdef USE_CLEARCOAT_NORMALMAP\n	uniform mat3 clearcoatNormalMapTransform;\n	varying vec2 vClearcoatNormalMapUv;\n#endif\n#ifdef USE_CLEARCOAT_ROUGHNESSMAP\n	uniform mat3 clearcoatRoughnessMapTransform;\n	varying vec2 vClearcoatRoughnessMapUv;\n#endif\n#ifdef USE_SHEEN_COLORMAP\n	uniform mat3 sheenColorMapTransform;\n	varying vec2 vSheenColorMapUv;\n#endif\n#ifdef USE_SHEEN_ROUGHNESSMAP\n	uniform mat3 sheenRoughnessMapTransform;\n	varying vec2 vSheenRoughnessMapUv;\n#endif\n#ifdef USE_IRIDESCENCEMAP\n	uniform mat3 iridescenceMapTransform;\n	varying vec2 vIridescenceMapUv;\n#endif\n#ifdef USE_IRIDESCENCE_THICKNESSMAP\n	uniform mat3 iridescenceThicknessMapTransform;\n	varying vec2 vIridescenceThicknessMapUv;\n#endif\n#ifdef USE_SPECULARMAP\n	uniform mat3 specularMapTransform;\n	varying vec2 vSpecularMapUv;\n#endif\n#ifdef USE_SPECULAR_COLORMAP\n	uniform mat3 specularColorMapTransform;\n	varying vec2 vSpecularColorMapUv;\n#endif\n#ifdef USE_SPECULAR_INTENSITYMAP\n	uniform mat3 specularIntensityMapTransform;\n	varying vec2 vSpecularIntensityMapUv;\n#endif\n#ifdef USE_TRANSMISSIONMAP\n	uniform mat3 transmissionMapTransform;\n	varying vec2 vTransmissionMapUv;\n#endif\n#ifdef USE_THICKNESSMAP\n	uniform mat3 thicknessMapTransform;\n	varying vec2 vThicknessMapUv;\n#endif",
    uv_vertex: "#if defined( USE_UV ) || defined( USE_ANISOTROPY )\n	vUv = vec3( uv, 1 ).xy;\n#endif\n#ifdef USE_MAP\n	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_ALPHAMAP\n	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_LIGHTMAP\n	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_AOMAP\n	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_BUMPMAP\n	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_NORMALMAP\n	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_DISPLACEMENTMAP\n	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_EMISSIVEMAP\n	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_METALNESSMAP\n	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_ROUGHNESSMAP\n	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_DIFFUSE_ROUGHNESSMAP\n	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_ANISOTROPYMAP\n	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_CLEARCOATMAP\n	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_CLEARCOAT_NORMALMAP\n	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_CLEARCOAT_ROUGHNESSMAP\n	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_IRIDESCENCEMAP\n	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_IRIDESCENCE_THICKNESSMAP\n	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_SHEEN_COLORMAP\n	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_SHEEN_ROUGHNESSMAP\n	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_SPECULARMAP\n	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_SPECULAR_COLORMAP\n	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_SPECULAR_INTENSITYMAP\n	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_TRANSMISSIONMAP\n	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_THICKNESSMAP\n	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;\n#endif",
    worldpos_vertex: "#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0\n	vec4 worldPosition = vec4( transformed, 1.0 );\n	#ifdef USE_BATCHING\n		worldPosition = batchingMatrix * worldPosition;\n	#endif\n	#ifdef USE_INSTANCING\n		worldPosition = instanceMatrix * worldPosition;\n	#endif\n	worldPosition = modelMatrix * worldPosition;\n#endif",
    background_vert: "varying vec2 vUv;\nuniform mat3 uvTransform;\nvoid main() {\n	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;\n	gl_Position = vec4( position.xy, 1.0, 1.0 );\n}",
    background_frag: "uniform sampler2D t2D;\nuniform float backgroundIntensity;\nvarying vec2 vUv;\nvoid main() {\n	vec4 texColor = texture2D( t2D, vUv );\n	#ifdef DECODE_VIDEO_TEXTURE\n		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );\n	#endif\n	texColor.rgb *= backgroundIntensity;\n	gl_FragColor = texColor;\n	#include <tonemapping_fragment>\n	#include <colorspace_fragment>\n}",
    backgroundCube_vert: "varying vec3 vWorldDirection;\n#include <common>\nvoid main() {\n	vWorldDirection = transformDirection( position, modelMatrix );\n	#include <begin_vertex>\n	#include <project_vertex>\n	gl_Position.z = gl_Position.w;\n}",
    backgroundCube_frag: "uniform float backgroundBlurriness;\nuniform float backgroundIntensity;\nuniform mat3 backgroundRotation;\nvarying vec3 vWorldDirection;\n#include <envmap_common_pars_fragment>\nvoid main() {\n	#ifdef ENVMAP_TYPE_PMREM\n		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );\n	#else\n		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );\n	#endif\n	texColor.rgb *= backgroundIntensity;\n	gl_FragColor = texColor;\n	#include <tonemapping_fragment>\n	#include <colorspace_fragment>\n}",
    cube_vert: "varying vec3 vWorldDirection;\n#include <common>\nvoid main() {\n	vWorldDirection = transformDirection( position, modelMatrix );\n	#include <begin_vertex>\n	#include <project_vertex>\n	gl_Position.z = gl_Position.w;\n}",
    cube_frag: "uniform samplerCube tCube;\nuniform float tFlip;\nuniform float opacity;\nvarying vec3 vWorldDirection;\nvoid main() {\n	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );\n	gl_FragColor = texColor;\n	gl_FragColor.a *= opacity;\n	#include <tonemapping_fragment>\n	#include <colorspace_fragment>\n}",
    depth_vert: "#include <common>\n#include <batching_pars_vertex>\n#include <uv_pars_vertex>\n#include <displacementmap_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvarying vec2 vHighPrecisionZW;\nvoid main() {\n	#include <uv_vertex>\n	#include <batching_vertex>\n	#include <skinbase_vertex>\n	#include <morphinstance_vertex>\n	#ifdef USE_DISPLACEMENTMAP\n		#include <beginnormal_vertex>\n		#include <morphnormal_vertex>\n		#include <skinnormal_vertex>\n	#endif\n	#include <begin_vertex>\n	#include <morphtarget_vertex>\n	#include <skinning_vertex>\n	#include <displacementmap_vertex>\n	#include <project_vertex>\n	#include <logdepthbuf_vertex>\n	#include <clipping_planes_vertex>\n	vHighPrecisionZW = gl_Position.zw;\n}",
    depth_frag: "#if DEPTH_PACKING == 3200\n	uniform float opacity;\n#endif\n#include <common>\n#include <packing>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <alphatest_pars_fragment>\n#include <alphahash_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvarying vec2 vHighPrecisionZW;\nvoid main() {\n	vec4 diffuseColor = vec4( 1.0 );\n	#include <clipping_planes_fragment>\n	#if DEPTH_PACKING == 3200\n		diffuseColor.a = opacity;\n	#endif\n	#include <map_fragment>\n	#include <alphamap_fragment>\n	#include <alphatest_fragment>\n	#include <alphahash_fragment>\n	#include <logdepthbuf_fragment>\n	#ifdef USE_REVERSED_DEPTH_BUFFER\n		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];\n	#else\n		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;\n	#endif\n	#if DEPTH_PACKING == 3200\n		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );\n	#elif DEPTH_PACKING == 3201\n		gl_FragColor = packDepthToRGBA( fragCoordZ );\n	#elif DEPTH_PACKING == 3202\n		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );\n	#elif DEPTH_PACKING == 3203\n		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );\n	#endif\n}",
    distance_vert: "#define DISTANCE\nvarying vec3 vWorldPosition;\n#include <common>\n#include <batching_pars_vertex>\n#include <uv_pars_vertex>\n#include <displacementmap_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n	#include <uv_vertex>\n	#include <batching_vertex>\n	#include <skinbase_vertex>\n	#include <morphinstance_vertex>\n	#ifdef USE_DISPLACEMENTMAP\n		#include <beginnormal_vertex>\n		#include <morphnormal_vertex>\n		#include <skinnormal_vertex>\n	#endif\n	#include <begin_vertex>\n	#include <morphtarget_vertex>\n	#include <skinning_vertex>\n	#include <displacementmap_vertex>\n	#include <project_vertex>\n	#include <worldpos_vertex>\n	#include <clipping_planes_vertex>\n	vWorldPosition = worldPosition.xyz;\n}",
    distance_frag: "#define DISTANCE\nuniform vec3 referencePosition;\nuniform float nearDistance;\nuniform float farDistance;\nvarying vec3 vWorldPosition;\n#include <common>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <alphatest_pars_fragment>\n#include <alphahash_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n	vec4 diffuseColor = vec4( 1.0 );\n	#include <clipping_planes_fragment>\n	#include <map_fragment>\n	#include <alphamap_fragment>\n	#include <alphatest_fragment>\n	#include <alphahash_fragment>\n	float dist = length( vWorldPosition - referencePosition );\n	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );\n	dist = saturate( dist );\n	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );\n}",
    equirect_vert: "varying vec3 vWorldDirection;\n#include <common>\nvoid main() {\n	vWorldDirection = transformDirection( position, modelMatrix );\n	#include <begin_vertex>\n	#include <project_vertex>\n}",
    equirect_frag: "uniform sampler2D tEquirect;\nvarying vec3 vWorldDirection;\n#include <common>\nvoid main() {\n	vec3 direction = normalize( vWorldDirection );\n	vec2 sampleUV = equirectUv( direction );\n	gl_FragColor = texture2D( tEquirect, sampleUV );\n	#include <tonemapping_fragment>\n	#include <colorspace_fragment>\n}",
    linedashed_vert: "uniform float scale;\nattribute float lineDistance;\nvarying float vLineDistance;\n#include <common>\n#include <uv_pars_vertex>\n#include <color_pars_vertex>\n#include <fog_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n	vLineDistance = scale * lineDistance;\n	#include <uv_vertex>\n	#include <color_vertex>\n	#include <morphinstance_vertex>\n	#include <morphcolor_vertex>\n	#include <begin_vertex>\n	#include <morphtarget_vertex>\n	#include <project_vertex>\n	#include <logdepthbuf_vertex>\n	#include <clipping_planes_vertex>\n	#include <fog_vertex>\n}",
    linedashed_frag: "uniform vec3 diffuse;\nuniform float opacity;\nuniform float dashSize;\nuniform float totalSize;\nvarying float vLineDistance;\n#include <common>\n#include <color_pars_fragment>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <fog_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n	vec4 diffuseColor = vec4( diffuse, opacity );\n	#include <clipping_planes_fragment>\n	if ( mod( vLineDistance, totalSize ) > dashSize ) {\n		discard;\n	}\n	vec3 outgoingLight = vec3( 0.0 );\n	#include <logdepthbuf_fragment>\n	#include <map_fragment>\n	#include <color_fragment>\n	outgoingLight = diffuseColor.rgb;\n	#include <opaque_fragment>\n	#include <tonemapping_fragment>\n	#include <colorspace_fragment>\n	#include <fog_fragment>\n	#include <premultiplied_alpha_fragment>\n}",
    meshbasic_vert: "#include <common>\n#include <batching_pars_vertex>\n#include <uv_pars_vertex>\n#include <envmap_pars_vertex>\n#include <color_pars_vertex>\n#include <fog_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n	#include <uv_vertex>\n	#include <color_vertex>\n	#include <morphinstance_vertex>\n	#include <morphcolor_vertex>\n	#include <batching_vertex>\n	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )\n		#include <beginnormal_vertex>\n		#include <morphnormal_vertex>\n		#include <skinbase_vertex>\n		#include <skinnormal_vertex>\n		#include <defaultnormal_vertex>\n	#endif\n	#include <begin_vertex>\n	#include <morphtarget_vertex>\n	#include <skinning_vertex>\n	#include <project_vertex>\n	#include <logdepthbuf_vertex>\n	#include <clipping_planes_vertex>\n	#include <worldpos_vertex>\n	#include <envmap_vertex>\n	#include <fog_vertex>\n}",
    meshbasic_frag: "uniform vec3 diffuse;\nuniform float opacity;\n#ifndef FLAT_SHADED\n	varying vec3 vNormal;\n#endif\n#include <common>\n#include <dithering_pars_fragment>\n#include <color_pars_fragment>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <alphatest_pars_fragment>\n#include <alphahash_pars_fragment>\n#include <aomap_pars_fragment>\n#include <lightmap_pars_fragment>\n#include <envmap_common_pars_fragment>\n#include <envmap_pars_fragment>\n#include <fog_pars_fragment>\n#include <specularmap_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n	vec4 diffuseColor = vec4( diffuse, opacity );\n	#include <clipping_planes_fragment>\n	#include <logdepthbuf_fragment>\n	#include <map_fragment>\n	#include <color_fragment>\n	#include <alphamap_fragment>\n	#include <alphatest_fragment>\n	#include <alphahash_fragment>\n	#include <specularmap_fragment>\n	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );\n	#ifdef USE_LIGHTMAP\n		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );\n		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;\n	#else\n		reflectedLight.indirectDiffuse += vec3( 1.0 );\n	#endif\n	#include <aomap_fragment>\n	reflectedLight.indirectDiffuse *= diffuseColor.rgb;\n	vec3 outgoingLight = reflectedLight.indirectDiffuse;\n	#include <envmap_fragment>\n	#include <opaque_fragment>\n	#include <tonemapping_fragment>\n	#include <colorspace_fragment>\n	#include <fog_fragment>\n	#include <premultiplied_alpha_fragment>\n	#include <dithering_fragment>\n}",
    meshlambert_vert: "#define LAMBERT\nvarying vec3 vViewPosition;\n#include <common>\n#include <batching_pars_vertex>\n#include <uv_pars_vertex>\n#include <displacementmap_pars_vertex>\n#include <envmap_pars_vertex>\n#include <color_pars_vertex>\n#include <fog_pars_vertex>\n#include <normal_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <shadowmap_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n	#include <uv_vertex>\n	#include <color_vertex>\n	#include <morphinstance_vertex>\n	#include <morphcolor_vertex>\n	#include <batching_vertex>\n	#include <beginnormal_vertex>\n	#include <morphnormal_vertex>\n	#include <skinbase_vertex>\n	#include <skinnormal_vertex>\n	#include <defaultnormal_vertex>\n	#include <normal_vertex>\n	#include <begin_vertex>\n	#include <morphtarget_vertex>\n	#include <skinning_vertex>\n	#include <displacementmap_vertex>\n	#include <project_vertex>\n	#include <logdepthbuf_vertex>\n	#include <clipping_planes_vertex>\n	vViewPosition = - mvPosition.xyz;\n	#include <worldpos_vertex>\n	#include <envmap_vertex>\n	#include <shadowmap_vertex>\n	#include <fog_vertex>\n}",
    meshlambert_frag: "#define LAMBERT\nuniform vec3 diffuse;\nuniform vec3 emissive;\nuniform float opacity;\n#include <common>\n#include <dithering_pars_fragment>\n#include <color_pars_fragment>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <alphatest_pars_fragment>\n#include <alphahash_pars_fragment>\n#include <aomap_pars_fragment>\n#include <lightmap_pars_fragment>\n#include <emissivemap_pars_fragment>\n#include <envmap_common_pars_fragment>\n#include <envmap_pars_fragment>\n#include <envmap_physical_pars_fragment>\n#include <fog_pars_fragment>\n#include <bsdfs>\n#include <lights_pars_begin>\n#include <normal_pars_fragment>\n#include <lights_lambert_pars_fragment>\n#include <shadowmap_pars_fragment>\n#include <bumpmap_pars_fragment>\n#include <normalmap_pars_fragment>\n#include <specularmap_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n	vec4 diffuseColor = vec4( diffuse, opacity );\n	#include <clipping_planes_fragment>\n	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );\n	vec3 totalEmissiveRadiance = emissive;\n	#include <logdepthbuf_fragment>\n	#include <map_fragment>\n	#include <color_fragment>\n	#include <alphamap_fragment>\n	#include <alphatest_fragment>\n	#include <alphahash_fragment>\n	#include <specularmap_fragment>\n	#include <normal_fragment_begin>\n	#include <normal_fragment_maps>\n	#include <emissivemap_fragment>\n	#include <lights_lambert_fragment>\n	#include <lights_fragment_begin>\n	#include <lights_fragment_maps>\n	#include <lights_fragment_end>\n	#include <aomap_fragment>\n	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;\n	#include <envmap_fragment>\n	#include <opaque_fragment>\n	#include <tonemapping_fragment>\n	#include <colorspace_fragment>\n	#include <fog_fragment>\n	#include <premultiplied_alpha_fragment>\n	#include <dithering_fragment>\n}",
    meshmatcap_vert: "#define MATCAP\nvarying vec3 vViewPosition;\n#include <common>\n#include <batching_pars_vertex>\n#include <uv_pars_vertex>\n#include <color_pars_vertex>\n#include <displacementmap_pars_vertex>\n#include <fog_pars_vertex>\n#include <normal_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n	#include <uv_vertex>\n	#include <color_vertex>\n	#include <morphinstance_vertex>\n	#include <morphcolor_vertex>\n	#include <batching_vertex>\n	#include <beginnormal_vertex>\n	#include <morphnormal_vertex>\n	#include <skinbase_vertex>\n	#include <skinnormal_vertex>\n	#include <defaultnormal_vertex>\n	#include <normal_vertex>\n	#include <begin_vertex>\n	#include <morphtarget_vertex>\n	#include <skinning_vertex>\n	#include <displacementmap_vertex>\n	#include <project_vertex>\n	#include <logdepthbuf_vertex>\n	#include <clipping_planes_vertex>\n	#include <fog_vertex>\n	vViewPosition = - mvPosition.xyz;\n}",
    meshmatcap_frag: "#define MATCAP\nuniform vec3 diffuse;\nuniform float opacity;\nuniform sampler2D matcap;\nvarying vec3 vViewPosition;\n#include <common>\n#include <dithering_pars_fragment>\n#include <color_pars_fragment>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <alphatest_pars_fragment>\n#include <alphahash_pars_fragment>\n#include <fog_pars_fragment>\n#include <normal_pars_fragment>\n#include <bumpmap_pars_fragment>\n#include <normalmap_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n	vec4 diffuseColor = vec4( diffuse, opacity );\n	#include <clipping_planes_fragment>\n	#include <logdepthbuf_fragment>\n	#include <map_fragment>\n	#include <color_fragment>\n	#include <alphamap_fragment>\n	#include <alphatest_fragment>\n	#include <alphahash_fragment>\n	#include <normal_fragment_begin>\n	#include <normal_fragment_maps>\n	vec3 viewDir = normalize( vViewPosition );\n	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );\n	vec3 y = cross( viewDir, x );\n	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;\n	#ifdef USE_MATCAP\n		vec4 matcapColor = texture2D( matcap, uv );\n	#else\n		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );\n	#endif\n	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;\n	#include <opaque_fragment>\n	#include <tonemapping_fragment>\n	#include <colorspace_fragment>\n	#include <fog_fragment>\n	#include <premultiplied_alpha_fragment>\n	#include <dithering_fragment>\n}",
    meshnormal_vert: "#define NORMAL\n#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )\n	varying vec3 vViewPosition;\n#endif\n#include <common>\n#include <batching_pars_vertex>\n#include <uv_pars_vertex>\n#include <displacementmap_pars_vertex>\n#include <normal_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n	#include <uv_vertex>\n	#include <batching_vertex>\n	#include <beginnormal_vertex>\n	#include <morphinstance_vertex>\n	#include <morphnormal_vertex>\n	#include <skinbase_vertex>\n	#include <skinnormal_vertex>\n	#include <defaultnormal_vertex>\n	#include <normal_vertex>\n	#include <begin_vertex>\n	#include <morphtarget_vertex>\n	#include <skinning_vertex>\n	#include <displacementmap_vertex>\n	#include <project_vertex>\n	#include <logdepthbuf_vertex>\n	#include <clipping_planes_vertex>\n#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )\n	vViewPosition = - mvPosition.xyz;\n#endif\n}",
    meshnormal_frag: "#define NORMAL\nuniform float opacity;\n#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )\n	varying vec3 vViewPosition;\n#endif\n#include <uv_pars_fragment>\n#include <normal_pars_fragment>\n#include <bumpmap_pars_fragment>\n#include <normalmap_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );\n	#include <clipping_planes_fragment>\n	#include <logdepthbuf_fragment>\n	#include <normal_fragment_begin>\n	#include <normal_fragment_maps>\n	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );\n	#ifdef OPAQUE\n		gl_FragColor.a = 1.0;\n	#endif\n}",
    meshphong_vert: "#define PHONG\nvarying vec3 vViewPosition;\n#include <common>\n#include <batching_pars_vertex>\n#include <uv_pars_vertex>\n#include <displacementmap_pars_vertex>\n#include <envmap_pars_vertex>\n#include <color_pars_vertex>\n#include <fog_pars_vertex>\n#include <normal_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <shadowmap_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n	#include <uv_vertex>\n	#include <color_vertex>\n	#include <morphcolor_vertex>\n	#include <batching_vertex>\n	#include <beginnormal_vertex>\n	#include <morphinstance_vertex>\n	#include <morphnormal_vertex>\n	#include <skinbase_vertex>\n	#include <skinnormal_vertex>\n	#include <defaultnormal_vertex>\n	#include <normal_vertex>\n	#include <begin_vertex>\n	#include <morphtarget_vertex>\n	#include <skinning_vertex>\n	#include <displacementmap_vertex>\n	#include <project_vertex>\n	#include <logdepthbuf_vertex>\n	#include <clipping_planes_vertex>\n	vViewPosition = - mvPosition.xyz;\n	#include <worldpos_vertex>\n	#include <envmap_vertex>\n	#include <shadowmap_vertex>\n	#include <fog_vertex>\n}",
    meshphong_frag: "#define PHONG\nuniform vec3 diffuse;\nuniform vec3 emissive;\nuniform vec3 specular;\nuniform float shininess;\nuniform float opacity;\n#include <common>\n#include <dithering_pars_fragment>\n#include <color_pars_fragment>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <alphatest_pars_fragment>\n#include <alphahash_pars_fragment>\n#include <aomap_pars_fragment>\n#include <lightmap_pars_fragment>\n#include <emissivemap_pars_fragment>\n#include <envmap_common_pars_fragment>\n#include <envmap_pars_fragment>\n#include <envmap_physical_pars_fragment>\n#include <fog_pars_fragment>\n#include <bsdfs>\n#include <lights_pars_begin>\n#include <normal_pars_fragment>\n#include <lights_phong_pars_fragment>\n#include <shadowmap_pars_fragment>\n#include <bumpmap_pars_fragment>\n#include <normalmap_pars_fragment>\n#include <specularmap_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n	vec4 diffuseColor = vec4( diffuse, opacity );\n	#include <clipping_planes_fragment>\n	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );\n	vec3 totalEmissiveRadiance = emissive;\n	#include <logdepthbuf_fragment>\n	#include <map_fragment>\n	#include <color_fragment>\n	#include <alphamap_fragment>\n	#include <alphatest_fragment>\n	#include <alphahash_fragment>\n	#include <specularmap_fragment>\n	#include <normal_fragment_begin>\n	#include <normal_fragment_maps>\n	#include <emissivemap_fragment>\n	#include <lights_phong_fragment>\n	#include <lights_fragment_begin>\n	#include <lights_fragment_maps>\n	#include <lights_fragment_end>\n	#include <aomap_fragment>\n	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;\n	#include <envmap_fragment>\n	#include <opaque_fragment>\n	#include <tonemapping_fragment>\n	#include <colorspace_fragment>\n	#include <fog_fragment>\n	#include <premultiplied_alpha_fragment>\n	#include <dithering_fragment>\n}",
    meshphysical_vert: "#define STANDARD\nvarying vec3 vViewPosition;\n#ifdef USE_TRANSMISSION\n	varying vec3 vWorldPosition;\n#endif\n#include <common>\n#include <batching_pars_vertex>\n#include <uv_pars_vertex>\n#include <displacementmap_pars_vertex>\n#include <color_pars_vertex>\n#include <fog_pars_vertex>\n#include <normal_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <shadowmap_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n	#include <uv_vertex>\n	#include <color_vertex>\n	#include <morphinstance_vertex>\n	#include <morphcolor_vertex>\n	#include <batching_vertex>\n	#include <beginnormal_vertex>\n	#include <morphnormal_vertex>\n	#include <skinbase_vertex>\n	#include <skinnormal_vertex>\n	#include <defaultnormal_vertex>\n	#include <normal_vertex>\n	#include <begin_vertex>\n	#include <morphtarget_vertex>\n	#include <skinning_vertex>\n	#include <displacementmap_vertex>\n	#include <project_vertex>\n	#include <logdepthbuf_vertex>\n	#include <clipping_planes_vertex>\n	vViewPosition = - mvPosition.xyz;\n	#include <worldpos_vertex>\n	#include <shadowmap_vertex>\n	#include <fog_vertex>\n#ifdef USE_TRANSMISSION\n	vWorldPosition = worldPosition.xyz;\n#endif\n}",
    meshphysical_frag: "#define STANDARD\n#ifdef PHYSICAL\n	#define IOR\n	#define USE_SPECULAR\n#endif\nuniform vec3 diffuse;\nuniform vec3 emissive;\nuniform float roughness;\nuniform float metalness;\nuniform float opacity;\n#ifdef IOR\n	uniform float ior;\n#endif\n#ifdef USE_SPECULAR\n	uniform float specularIntensity;\n	uniform vec3 specularColor;\n	#ifdef USE_SPECULAR_COLORMAP\n		uniform sampler2D specularColorMap;\n	#endif\n	#ifdef USE_SPECULAR_INTENSITYMAP\n		uniform sampler2D specularIntensityMap;\n	#endif\n#endif\n#ifdef USE_CLEARCOAT\n	uniform float clearcoat;\n	uniform float clearcoatRoughness;\n#endif\n#ifdef USE_DIFFUSE_ROUGHNESS\n	uniform float diffuseRoughness;\n	#ifdef USE_DIFFUSE_ROUGHNESSMAP\n		uniform sampler2D diffuseRoughnessMap;\n	#endif\n#endif\n#ifdef USE_DISPERSION\n	uniform float dispersion;\n#endif\n#ifdef USE_RETROREFLECTION\n	uniform float retroreflectivity;\n#endif\n#ifdef USE_IRIDESCENCE\n	uniform float iridescence;\n	uniform float iridescenceIOR;\n	uniform float iridescenceThicknessMinimum;\n	uniform float iridescenceThicknessMaximum;\n#endif\n#ifdef USE_SHEEN\n	uniform vec3 sheenColor;\n	uniform float sheenRoughness;\n	#ifdef USE_SHEEN_COLORMAP\n		uniform sampler2D sheenColorMap;\n	#endif\n	#ifdef USE_SHEEN_ROUGHNESSMAP\n		uniform sampler2D sheenRoughnessMap;\n	#endif\n#endif\n#ifdef USE_ANISOTROPY\n	uniform vec2 anisotropyVector;\n	#ifdef USE_ANISOTROPYMAP\n		uniform sampler2D anisotropyMap;\n	#endif\n#endif\nvarying vec3 vViewPosition;\n#include <common>\n#include <dithering_pars_fragment>\n#include <color_pars_fragment>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <alphatest_pars_fragment>\n#include <alphahash_pars_fragment>\n#include <aomap_pars_fragment>\n#include <lightmap_pars_fragment>\n#include <emissivemap_pars_fragment>\n#include <iridescence_fragment>\n#include <envmap_common_pars_fragment>\n#include <envmap_physical_pars_fragment>\n#include <fog_pars_fragment>\n#include <lights_pars_begin>\n#include <normal_pars_fragment>\n#include <lights_physical_pars_fragment>\n#include <transmission_pars_fragment>\n#include <shadowmap_pars_fragment>\n#include <bumpmap_pars_fragment>\n#include <normalmap_pars_fragment>\n#include <clearcoat_pars_fragment>\n#include <iridescence_pars_fragment>\n#include <roughnessmap_pars_fragment>\n#include <metalnessmap_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n	vec4 diffuseColor = vec4( diffuse, opacity );\n	#include <clipping_planes_fragment>\n	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );\n	vec3 totalEmissiveRadiance = emissive;\n	#include <logdepthbuf_fragment>\n	#include <map_fragment>\n	#include <color_fragment>\n	#include <alphamap_fragment>\n	#include <alphatest_fragment>\n	#include <alphahash_fragment>\n	#include <roughnessmap_fragment>\n	#include <metalnessmap_fragment>\n	#include <normal_fragment_begin>\n	#include <normal_fragment_maps>\n	#include <clearcoat_normal_fragment_begin>\n	#include <clearcoat_normal_fragment_maps>\n	#include <emissivemap_fragment>\n	#include <lights_physical_fragment>\n	#include <lights_fragment_begin>\n	#include <lights_fragment_maps>\n	#include <lights_fragment_end>\n	#include <aomap_fragment>\n	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;\n	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;\n	#include <transmission_fragment>\n	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;\n	#ifdef USE_SHEEN\n \n		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;\n \n 	#endif\n	#ifdef USE_CLEARCOAT\n		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );\n		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );\n		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;\n	#endif\n	#include <opaque_fragment>\n	#include <tonemapping_fragment>\n	#include <colorspace_fragment>\n	#include <fog_fragment>\n	#include <premultiplied_alpha_fragment>\n	#include <dithering_fragment>\n}",
    meshtoon_vert: "#define TOON\nvarying vec3 vViewPosition;\n#include <common>\n#include <batching_pars_vertex>\n#include <uv_pars_vertex>\n#include <displacementmap_pars_vertex>\n#include <color_pars_vertex>\n#include <fog_pars_vertex>\n#include <normal_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <shadowmap_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n	#include <uv_vertex>\n	#include <color_vertex>\n	#include <morphinstance_vertex>\n	#include <morphcolor_vertex>\n	#include <batching_vertex>\n	#include <beginnormal_vertex>\n	#include <morphnormal_vertex>\n	#include <skinbase_vertex>\n	#include <skinnormal_vertex>\n	#include <defaultnormal_vertex>\n	#include <normal_vertex>\n	#include <begin_vertex>\n	#include <morphtarget_vertex>\n	#include <skinning_vertex>\n	#include <displacementmap_vertex>\n	#include <project_vertex>\n	#include <logdepthbuf_vertex>\n	#include <clipping_planes_vertex>\n	vViewPosition = - mvPosition.xyz;\n	#include <worldpos_vertex>\n	#include <shadowmap_vertex>\n	#include <fog_vertex>\n}",
    meshtoon_frag: "#define TOON\nuniform vec3 diffuse;\nuniform vec3 emissive;\nuniform float opacity;\n#include <common>\n#include <dithering_pars_fragment>\n#include <color_pars_fragment>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <alphatest_pars_fragment>\n#include <alphahash_pars_fragment>\n#include <aomap_pars_fragment>\n#include <lightmap_pars_fragment>\n#include <emissivemap_pars_fragment>\n#include <gradientmap_pars_fragment>\n#include <fog_pars_fragment>\n#include <bsdfs>\n#include <lights_pars_begin>\n#include <normal_pars_fragment>\n#include <lights_toon_pars_fragment>\n#include <shadowmap_pars_fragment>\n#include <bumpmap_pars_fragment>\n#include <normalmap_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n	vec4 diffuseColor = vec4( diffuse, opacity );\n	#include <clipping_planes_fragment>\n	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );\n	vec3 totalEmissiveRadiance = emissive;\n	#include <logdepthbuf_fragment>\n	#include <map_fragment>\n	#include <color_fragment>\n	#include <alphamap_fragment>\n	#include <alphatest_fragment>\n	#include <alphahash_fragment>\n	#include <normal_fragment_begin>\n	#include <normal_fragment_maps>\n	#include <emissivemap_fragment>\n	#include <lights_toon_fragment>\n	#include <lights_fragment_begin>\n	#include <lights_fragment_maps>\n	#include <lights_fragment_end>\n	#include <aomap_fragment>\n	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;\n	#include <opaque_fragment>\n	#include <tonemapping_fragment>\n	#include <colorspace_fragment>\n	#include <fog_fragment>\n	#include <premultiplied_alpha_fragment>\n	#include <dithering_fragment>\n}",
    points_vert: "uniform float size;\nuniform float scale;\n#include <common>\n#include <color_pars_vertex>\n#include <fog_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\n#ifdef USE_POINTS_UV\n	varying vec2 vUv;\n	uniform mat3 uvTransform;\n#endif\nvoid main() {\n	#ifdef USE_POINTS_UV\n		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;\n	#endif\n	#include <color_vertex>\n	#include <morphinstance_vertex>\n	#include <morphcolor_vertex>\n	#include <begin_vertex>\n	#include <morphtarget_vertex>\n	#include <project_vertex>\n	gl_PointSize = size;\n	#ifdef USE_SIZEATTENUATION\n		bool isPerspective = isPerspectiveMatrix( projectionMatrix );\n		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );\n	#endif\n	#include <logdepthbuf_vertex>\n	#include <clipping_planes_vertex>\n	#include <worldpos_vertex>\n	#include <fog_vertex>\n}",
    points_frag: "uniform vec3 diffuse;\nuniform float opacity;\n#include <common>\n#include <color_pars_fragment>\n#include <map_particle_pars_fragment>\n#include <alphatest_pars_fragment>\n#include <alphahash_pars_fragment>\n#include <fog_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n	vec4 diffuseColor = vec4( diffuse, opacity );\n	#include <clipping_planes_fragment>\n	vec3 outgoingLight = vec3( 0.0 );\n	#include <logdepthbuf_fragment>\n	#include <map_particle_fragment>\n	#include <color_fragment>\n	#include <alphatest_fragment>\n	#include <alphahash_fragment>\n	outgoingLight = diffuseColor.rgb;\n	#include <opaque_fragment>\n	#include <tonemapping_fragment>\n	#include <colorspace_fragment>\n	#include <fog_fragment>\n	#include <premultiplied_alpha_fragment>\n}",
    shadow_vert: "#include <common>\n#include <batching_pars_vertex>\n#include <fog_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <shadowmap_pars_vertex>\nvoid main() {\n	#include <batching_vertex>\n	#include <beginnormal_vertex>\n	#include <morphinstance_vertex>\n	#include <morphnormal_vertex>\n	#include <skinbase_vertex>\n	#include <skinnormal_vertex>\n	#include <defaultnormal_vertex>\n	#include <begin_vertex>\n	#include <morphtarget_vertex>\n	#include <skinning_vertex>\n	#include <project_vertex>\n	#include <logdepthbuf_vertex>\n	#include <worldpos_vertex>\n	#include <shadowmap_vertex>\n	#include <fog_vertex>\n}",
    shadow_frag: "uniform vec3 color;\nuniform float opacity;\n#include <common>\n#include <fog_pars_fragment>\n#include <bsdfs>\n#include <lights_pars_begin>\n#include <logdepthbuf_pars_fragment>\n#include <shadowmap_pars_fragment>\n#include <shadowmask_pars_fragment>\nvoid main() {\n	#include <logdepthbuf_fragment>\n	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );\n	#include <tonemapping_fragment>\n	#include <colorspace_fragment>\n	#include <fog_fragment>\n	#include <premultiplied_alpha_fragment>\n}",
    sprite_vert: "uniform float rotation;\nuniform vec2 center;\n#include <common>\n#include <uv_pars_vertex>\n#include <fog_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n	#include <uv_vertex>\n	vec4 mvPosition = modelViewMatrix[ 3 ];\n	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );\n	#ifndef USE_SIZEATTENUATION\n		bool isPerspective = isPerspectiveMatrix( projectionMatrix );\n		if ( isPerspective ) scale *= - mvPosition.z;\n	#endif\n	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;\n	vec2 rotatedPosition;\n	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;\n	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;\n	mvPosition.xy += rotatedPosition;\n	gl_Position = projectionMatrix * mvPosition;\n	#include <logdepthbuf_vertex>\n	#include <clipping_planes_vertex>\n	#include <fog_vertex>\n}",
    sprite_frag: "uniform vec3 diffuse;\nuniform float opacity;\n#include <common>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <alphatest_pars_fragment>\n#include <alphahash_pars_fragment>\n#include <fog_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n	vec4 diffuseColor = vec4( diffuse, opacity );\n	#include <clipping_planes_fragment>\n	vec3 outgoingLight = vec3( 0.0 );\n	#include <logdepthbuf_fragment>\n	#include <map_fragment>\n	#include <alphamap_fragment>\n	#include <alphatest_fragment>\n	#include <alphahash_fragment>\n	outgoingLight = diffuseColor.rgb;\n	#include <opaque_fragment>\n	#include <tonemapping_fragment>\n	#include <colorspace_fragment>\n	#include <fog_fragment>\n}"
  },
  r_ = {
    common: {
      diffuse: {
        value: new eL(0xffffff)
      },
      opacity: {
        value: 1
      },
      map: {
        value: null
      },
      mapTransform: {
        value: new D()
      },
      alphaMap: {
        value: null
      },
      alphaMapTransform: {
        value: new D()
      },
      alphaTest: {
        value: 0
      }
    },
    specularmap: {
      specularMap: {
        value: null
      },
      specularMapTransform: {
        value: new D()
      }
    },
    envmap: {
      envMap: {
        value: null
      },
      envMapRotation: {
        value: new D()
      },
      reflectivity: {
        value: 1
      },
      ior: {
        value: 1.5
      },
      refractionRatio: {
        value: .98
      },
      dfgLUT: {
        value: null
      }
    },
    aomap: {
      aoMap: {
        value: null
      },
      aoMapIntensity: {
        value: 1
      },
      aoMapTransform: {
        value: new D()
      }
    },
    lightmap: {
      lightMap: {
        value: null
      },
      lightMapIntensity: {
        value: 1
      },
      lightMapTransform: {
        value: new D()
      }
    },
    bumpmap: {
      bumpMap: {
        value: null
      },
      bumpMapTransform: {
        value: new D()
      },
      bumpScale: {
        value: 1
      }
    },
    normalmap: {
      normalMap: {
        value: null
      },
      normalMapTransform: {
        value: new D()
      },
      normalScale: {
        value: new C(1, 1)
      }
    },
    displacementmap: {
      displacementMap: {
        value: null
      },
      displacementMapTransform: {
        value: new D()
      },
      displacementScale: {
        value: 1
      },
      displacementBias: {
        value: 0
      }
    },
    emissivemap: {
      emissiveMap: {
        value: null
      },
      emissiveMapTransform: {
        value: new D()
      }
    },
    metalnessmap: {
      metalnessMap: {
        value: null
      },
      metalnessMapTransform: {
        value: new D()
      }
    },
    roughnessmap: {
      roughnessMap: {
        value: null
      },
      roughnessMapTransform: {
        value: new D()
      }
    },
    gradientmap: {
      gradientMap: {
        value: null
      }
    },
    fog: {
      fogDensity: {
        value: 25e-5
      },
      fogNear: {
        value: 1
      },
      fogFar: {
        value: 2e3
      },
      fogColor: {
        value: new eL(0xffffff)
      }
    },
    lights: {
      ambientLightColor: {
        value: []
      },
      lightProbe: {
        value: []
      },
      sunLights: {
        value: [],
        properties: {
          direction: {},
          color: {}
        }
      },
      sunLightShadows: {
        value: [],
        properties: {
          shadowIntensity: 1,
          shadowBias: {},
          shadowNormalBias: {},
          shadowRadius: {},
          shadowMapSize: {}
        }
      },
      sunShadowMatrix: {
        value: []
      },
      sunShadowCascade: {
        value: []
      },
      directionalLights: {
        value: [],
        properties: {
          direction: {},
          color: {}
        }
      },
      directionalLightShadows: {
        value: [],
        properties: {
          shadowIntensity: 1,
          shadowBias: {},
          shadowNormalBias: {},
          shadowRadius: {},
          shadowMapSize: {}
        }
      },
      directionalShadowMatrix: {
        value: []
      },
      spotLights: {
        value: [],
        properties: {
          color: {},
          position: {},
          direction: {},
          distance: {},
          coneCos: {},
          penumbraCos: {},
          decay: {}
        }
      },
      spotLightShadows: {
        value: [],
        properties: {
          shadowIntensity: 1,
          shadowBias: {},
          shadowNormalBias: {},
          shadowRadius: {},
          shadowMapSize: {}
        }
      },
      spotLightMap: {
        value: []
      },
      spotLightMatrix: {
        value: []
      },
      pointLights: {
        value: [],
        properties: {
          color: {},
          position: {},
          decay: {},
          distance: {}
        }
      },
      pointLightShadows: {
        value: [],
        properties: {
          shadowIntensity: 1,
          shadowBias: {},
          shadowNormalBias: {},
          shadowRadius: {},
          shadowMapSize: {},
          shadowCameraNear: {},
          shadowCameraFar: {}
        }
      },
      pointShadowMatrix: {
        value: []
      },
      hemisphereLights: {
        value: [],
        properties: {
          direction: {},
          skyColor: {},
          groundColor: {}
        }
      },
      rectAreaLights: {
        value: [],
        properties: {
          color: {},
          position: {},
          width: {},
          height: {}
        }
      },
      ltc_1: {
        value: null
      },
      ltc_2: {
        value: null
      },
      probesSH: {
        value: []
      },
      probesMin: {
        value: []
      },
      probesMax: {
        value: []
      },
      probesResolution: {
        value: []
      }
    },
    points: {
      diffuse: {
        value: new eL(0xffffff)
      },
      opacity: {
        value: 1
      },
      size: {
        value: 1
      },
      scale: {
        value: 1
      },
      map: {
        value: null
      },
      alphaMap: {
        value: null
      },
      alphaMapTransform: {
        value: new D()
      },
      alphaTest: {
        value: 0
      },
      uvTransform: {
        value: new D()
      }
    },
    sprite: {
      diffuse: {
        value: new eL(0xffffff)
      },
      opacity: {
        value: 1
      },
      center: {
        value: new C(.5, .5)
      },
      rotation: {
        value: 0
      },
      map: {
        value: null
      },
      mapTransform: {
        value: new D()
      },
      alphaMap: {
        value: null
      },
      alphaMapTransform: {
        value: new D()
      },
      alphaTest: {
        value: 0
      }
    }
  },
  ry = {
    basic: {
      uniforms: iO([r_.common, r_.specularmap, r_.envmap, r_.aomap, r_.lightmap, r_.fog]),
      vertexShader: rx.meshbasic_vert,
      fragmentShader: rx.meshbasic_frag
    },
    lambert: {
      uniforms: iO([r_.common, r_.specularmap, r_.envmap, r_.aomap, r_.lightmap, r_.emissivemap, r_.bumpmap, r_.normalmap, r_.displacementmap, r_.fog, r_.lights, {
        emissive: {
          value: new eL(0)
        },
        envMapIntensity: {
          value: 1
        }
      }]),
      vertexShader: rx.meshlambert_vert,
      fragmentShader: rx.meshlambert_frag
    },
    phong: {
      uniforms: iO([r_.common, r_.specularmap, r_.envmap, r_.aomap, r_.lightmap, r_.emissivemap, r_.bumpmap, r_.normalmap, r_.displacementmap, r_.fog, r_.lights, {
        emissive: {
          value: new eL(0)
        },
        specular: {
          value: new eL(1118481)
        },
        shininess: {
          value: 30
        },
        envMapIntensity: {
          value: 1
        }
      }]),
      vertexShader: rx.meshphong_vert,
      fragmentShader: rx.meshphong_frag
    },
    standard: {
      uniforms: iO([r_.common, r_.envmap, r_.aomap, r_.lightmap, r_.emissivemap, r_.bumpmap, r_.normalmap, r_.displacementmap, r_.roughnessmap, r_.metalnessmap, r_.fog, r_.lights, {
        emissive: {
          value: new eL(0)
        },
        roughness: {
          value: 1
        },
        metalness: {
          value: 0
        },
        envMapIntensity: {
          value: 1
        }
      }]),
      vertexShader: rx.meshphysical_vert,
      fragmentShader: rx.meshphysical_frag
    },
    toon: {
      uniforms: iO([r_.common, r_.aomap, r_.lightmap, r_.emissivemap, r_.bumpmap, r_.normalmap, r_.displacementmap, r_.gradientmap, r_.fog, r_.lights, {
        emissive: {
          value: new eL(0)
        }
      }]),
      vertexShader: rx.meshtoon_vert,
      fragmentShader: rx.meshtoon_frag
    },
    matcap: {
      uniforms: iO([r_.common, r_.bumpmap, r_.normalmap, r_.displacementmap, r_.fog, {
        matcap: {
          value: null
        }
      }]),
      vertexShader: rx.meshmatcap_vert,
      fragmentShader: rx.meshmatcap_frag
    },
    points: {
      uniforms: iO([r_.points, r_.fog]),
      vertexShader: rx.points_vert,
      fragmentShader: rx.points_frag
    },
    dashed: {
      uniforms: iO([r_.common, r_.fog, {
        scale: {
          value: 1
        },
        dashSize: {
          value: 1
        },
        totalSize: {
          value: 2
        }
      }]),
      vertexShader: rx.linedashed_vert,
      fragmentShader: rx.linedashed_frag
    },
    depth: {
      uniforms: iO([r_.common, r_.displacementmap]),
      vertexShader: rx.depth_vert,
      fragmentShader: rx.depth_frag
    },
    normal: {
      uniforms: iO([r_.common, r_.bumpmap, r_.normalmap, r_.displacementmap, {
        opacity: {
          value: 1
        }
      }]),
      vertexShader: rx.meshnormal_vert,
      fragmentShader: rx.meshnormal_frag
    },
    sprite: {
      uniforms: iO([r_.sprite, r_.fog]),
      vertexShader: rx.sprite_vert,
      fragmentShader: rx.sprite_frag
    },
    background: {
      uniforms: {
        uvTransform: {
          value: new D()
        },
        t2D: {
          value: null
        },
        backgroundIntensity: {
          value: 1
        }
      },
      vertexShader: rx.background_vert,
      fragmentShader: rx.background_frag
    },
    backgroundCube: {
      uniforms: {
        envMap: {
          value: null
        },
        backgroundBlurriness: {
          value: 0
        },
        backgroundIntensity: {
          value: 1
        },
        backgroundRotation: {
          value: new D()
        }
      },
      vertexShader: rx.backgroundCube_vert,
      fragmentShader: rx.backgroundCube_frag
    },
    cube: {
      uniforms: {
        tCube: {
          value: null
        },
        tFlip: {
          value: -1
        },
        opacity: {
          value: 1
        }
      },
      vertexShader: rx.cube_vert,
      fragmentShader: rx.cube_frag
    },
    equirect: {
      uniforms: {
        tEquirect: {
          value: null
        }
      },
      vertexShader: rx.equirect_vert,
      fragmentShader: rx.equirect_frag
    },
    distance: {
      uniforms: iO([r_.common, r_.displacementmap, {
        referencePosition: {
          value: new N()
        },
        nearDistance: {
          value: 1
        },
        farDistance: {
          value: 1e3
        }
      }]),
      vertexShader: rx.distance_vert,
      fragmentShader: rx.distance_frag
    },
    shadow: {
      uniforms: iO([r_.lights, r_.fog, {
        color: {
          value: new eL(0)
        },
        opacity: {
          value: 1
        }
      }]),
      vertexShader: rx.shadow_vert,
      fragmentShader: rx.shadow_frag
    }
  };
ry.physical = {
  uniforms: iO([ry.standard.uniforms, {
    clearcoat: {
      value: 0
    },
    clearcoatMap: {
      value: null
    },
    clearcoatMapTransform: {
      value: new D()
    },
    clearcoatNormalMap: {
      value: null
    },
    clearcoatNormalMapTransform: {
      value: new D()
    },
    clearcoatNormalScale: {
      value: new C(1, 1)
    },
    clearcoatRoughness: {
      value: 0
    },
    clearcoatRoughnessMap: {
      value: null
    },
    clearcoatRoughnessMapTransform: {
      value: new D()
    },
    diffuseRoughness: {
      value: 0
    },
    diffuseRoughnessMap: {
      value: null
    },
    diffuseRoughnessMapTransform: {
      value: new D()
    },
    dispersion: {
      value: 0
    },
    retroreflectivity: {
      value: 0
    },
    iridescence: {
      value: 0
    },
    iridescenceMap: {
      value: null
    },
    iridescenceMapTransform: {
      value: new D()
    },
    iridescenceIOR: {
      value: 1.3
    },
    iridescenceThicknessMinimum: {
      value: 100
    },
    iridescenceThicknessMaximum: {
      value: 400
    },
    iridescenceThicknessMap: {
      value: null
    },
    iridescenceThicknessMapTransform: {
      value: new D()
    },
    sheen: {
      value: 0
    },
    sheenColor: {
      value: new eL(0)
    },
    sheenColorMap: {
      value: null
    },
    sheenColorMapTransform: {
      value: new D()
    },
    sheenRoughness: {
      value: 1
    },
    sheenRoughnessMap: {
      value: null
    },
    sheenRoughnessMapTransform: {
      value: new D()
    },
    transmission: {
      value: 0
    },
    transmissionMap: {
      value: null
    },
    transmissionMapTransform: {
      value: new D()
    },
    transmissionSamplerSize: {
      value: new C()
    },
    transmissionSamplerMap: {
      value: null
    },
    thickness: {
      value: 0
    },
    thicknessMap: {
      value: null
    },
    thicknessMapTransform: {
      value: new D()
    },
    attenuationDistance: {
      value: 0
    },
    attenuationColor: {
      value: new eL(0)
    },
    specularColor: {
      value: new eL(1, 1, 1)
    },
    specularColorMap: {
      value: null
    },
    specularColorMapTransform: {
      value: new D()
    },
    specularIntensity: {
      value: 1
    },
    specularIntensityMap: {
      value: null
    },
    specularIntensityMapTransform: {
      value: new D()
    },
    anisotropyVector: {
      value: new C()
    },
    anisotropyMap: {
      value: null
    },
    anisotropyMapTransform: {
      value: new D()
    }
  }]),
  vertexShader: rx.meshphysical_vert,
  fragmentShader: rx.meshphysical_frag
};
let rb = {
    r: 0,
    b: 0,
    g: 0
  },
  rM = new K(),
  rw = new D();
function rS(e, t, i, r, n, a) {
  let s,
    o,
    l = new eL(0),
    u = +(!0 !== n),
    h = null,
    d = 0,
    p = null;
  function f(e) {
    let i = !0 === e.isScene ? e.background : null;
    if (i && i.isTexture) {
      let r = e.backgroundBlurriness > 0;
      i = t.get(i, r);
    }
    return i;
  }
  function m(t, r) {
    t.getRGB(rb, iz(e)), i.buffers.color.setClear(rb.r, rb.g, rb.b, r, a);
  }
  return {
    getClearColor: function () {
      return l;
    },
    setClearColor: function (e, t = 1) {
      l.set(e), m(l, u = t);
    },
    getClearAlpha: function () {
      return u;
    },
    setClearAlpha: function (e) {
      m(l, u = e);
    },
    render: function (t) {
      let r = !1,
        n = f(t);
      null === n ? m(l, u) : n && n.isColor && (m(n, 1), r = !0);
      let s = e.xr.getEnvironmentBlendMode();
      "additive" === s ? i.buffers.color.setClear(0, 0, 0, 1, a) : "alpha-blend" === s && i.buffers.color.setClear(0, 0, 0, 0, a), (e.autoClear || r) && (i.buffers.depth.setTest(!0), i.buffers.depth.setMask(!0), i.buffers.color.setMask(!0), e.clear(e.autoClearColor, e.autoClearDepth, e.autoClearStencil));
    },
    addToRenderList: function (t, i) {
      let n = f(i);
      n && n.isCubeTexture ? (void 0 === o && ((o = new tG(new id(1, 1, 1), new ij({
        name: "BackgroundCubeMaterial",
        uniforms: iF(ry.backgroundCube.uniforms),
        vertexShader: ry.backgroundCube.vertexShader,
        fragmentShader: ry.backgroundCube.fragmentShader,
        side: 1,
        depthTest: !1,
        depthWrite: !1,
        fog: !1,
        allowOverride: !1
      }))).geometry.deleteAttribute("normal"), o.geometry.deleteAttribute("uv"), o.onBeforeRender = function (e, t, i) {
        this.matrixWorld.copyPosition(i.matrixWorld);
      }, Object.defineProperty(o.material, "envMap", {
        get: function () {
          return this.uniforms.envMap.value;
        }
      }), r.update(o)), o.material.uniforms.envMap.value = n, o.material.uniforms.backgroundBlurriness.value = i.backgroundBlurriness, o.material.uniforms.backgroundIntensity.value = i.backgroundIntensity, o.material.uniforms.backgroundRotation.value.setFromMatrix4(rM.makeRotationFromEuler(i.backgroundRotation)).transpose(), !1 === n.isRenderTargetTexture && o.material.uniforms.backgroundRotation.value.premultiply(rw), o.material.toneMapped = F.getTransfer(n.colorSpace) !== c, (h !== n || d !== n.version || p !== e.toneMapping) && (o.material.needsUpdate = !0, h = n, d = n.version, p = e.toneMapping), o.layers.enableAll(), t.unshift(o, o.geometry, o.material, 0, 0, null)) : n && n.isTexture && (void 0 === s && ((s = new tG(new ik(2, 2), new ij({
        name: "BackgroundMaterial",
        uniforms: iF(ry.background.uniforms),
        vertexShader: ry.background.vertexShader,
        fragmentShader: ry.background.fragmentShader,
        side: 0,
        depthTest: !1,
        depthWrite: !1,
        fog: !1,
        allowOverride: !1
      }))).geometry.deleteAttribute("normal"), Object.defineProperty(s.material, "map", {
        get: function () {
          return this.uniforms.t2D.value;
        }
      }), r.update(s)), s.material.uniforms.t2D.value = n, s.material.uniforms.backgroundIntensity.value = i.backgroundIntensity, s.material.toneMapped = F.getTransfer(n.colorSpace) !== c, !0 === n.matrixAutoUpdate && n.updateMatrix(), s.material.uniforms.uvTransform.value.copy(n.matrix), (h !== n || d !== n.version || p !== e.toneMapping) && (s.material.needsUpdate = !0, h = n, d = n.version, p = e.toneMapping), s.layers.enableAll(), t.unshift(s, s.geometry, s.material, 0, 0, null));
    },
    dispose: function () {
      void 0 !== o && (o.geometry.dispose(), o.material.dispose(), o = void 0), void 0 !== s && (s.geometry.dispose(), s.material.dispose(), s = void 0);
    }
  };
}
function rE(e, t) {
  let i = e.getParameter(e.MAX_VERTEX_ATTRIBS),
    r = {},
    n = u(null),
    a = n,
    s = !1;
  function o(t) {
    return e.bindVertexArray(t);
  }
  function l(t) {
    return e.deleteVertexArray(t);
  }
  function u(e) {
    let t = [],
      r = [],
      n = [];
    for (let e = 0; e < i; e++) t[e] = 0, r[e] = 0, n[e] = 0;
    return {
      geometry: null,
      program: null,
      wireframe: !1,
      newAttributes: t,
      enabledAttributes: r,
      attributeDivisors: n,
      object: e,
      attributes: {},
      index: null
    };
  }
  function h() {
    let e = a.newAttributes;
    for (let t = 0, i = e.length; t < i; t++) e[t] = 0;
  }
  function c(e) {
    d(e, 0);
  }
  function d(t, i) {
    let r = a.newAttributes,
      n = a.enabledAttributes,
      s = a.attributeDivisors;
    r[t] = 1, 0 === n[t] && (e.enableVertexAttribArray(t), n[t] = 1), s[t] !== i && (e.vertexAttribDivisor(t, i), s[t] = i);
  }
  function p() {
    let t = a.newAttributes,
      i = a.enabledAttributes;
    for (let r = 0, n = i.length; r < n; r++) i[r] !== t[r] && (e.disableVertexAttribArray(r), i[r] = 0);
  }
  function f(t, i, r, n, a, s, o) {
    !0 === o ? e.vertexAttribIPointer(t, i, r, a, s) : e.vertexAttribPointer(t, i, r, n, a, s);
  }
  function m() {
    g(), s = !0, a !== n && o((a = n).object);
  }
  function g() {
    n.geometry = null, n.program = null, n.wireframe = !1;
  }
  return {
    setup: function (i, n, l, m, g) {
      var v, x, _;
      let y,
        b,
        M,
        w,
        S,
        E,
        T = !1,
        A = (v = i, x = m, _ = l, y = !0 === n.wireframe, void 0 === (b = r[x.id]) && (b = {}, r[x.id] = b), void 0 === (w = b[M = !0 === v.isInstancedMesh ? v.id : 0]) && (w = {}, b[M] = w), void 0 === (S = w[_.id]) && (S = {}, w[_.id] = S), void 0 === (E = S[y]) && (E = u(e.createVertexArray()), S[y] = E), E);
      a !== A && o((a = A).object), (T = function (e, t, i, r) {
        let n = a.attributes,
          s = t.attributes,
          o = 0,
          l = i.getAttributes();
        for (let t in l) if (l[t].location >= 0) {
          let i = n[t],
            r = s[t];
          if (void 0 === r && ("instanceMatrix" === t && e.instanceMatrix && (r = e.instanceMatrix), "instanceColor" === t && e.instanceColor && (r = e.instanceColor)), void 0 === i || i.attribute !== r || r && i.data !== r.data) return !0;
          o++;
        }
        return a.attributesNum !== o || a.index !== r;
      }(i, m, l, g)) && function (e, t, i, r) {
        let n = {},
          s = t.attributes,
          o = 0,
          l = i.getAttributes();
        for (let t in l) if (l[t].location >= 0) {
          let i = s[t];
          void 0 === i && ("instanceMatrix" === t && e.instanceMatrix && (i = e.instanceMatrix), "instanceColor" === t && e.instanceColor && (i = e.instanceColor));
          let r = {};
          r.attribute = i, i && i.data && (r.data = i.data), n[t] = r, o++;
        }
        a.attributes = n, a.attributesNum = o, a.index = r;
      }(i, m, l, g), null !== g && t.update(g, e.ELEMENT_ARRAY_BUFFER), (T || s) && (s = !1, function (i, r, n, a) {
        h();
        let s = a.attributes,
          o = n.getAttributes(),
          l = r.defaultAttributeValues;
        for (let r in o) {
          let n = o[r];
          if (n.location >= 0) {
            let o = s[r];
            if (void 0 === o && ("instanceMatrix" === r && i.instanceMatrix && (o = i.instanceMatrix), "instanceColor" === r && i.instanceColor && (o = i.instanceColor)), void 0 !== o) {
              let r = o.normalized,
                s = o.itemSize,
                l = t.get(o);
              if (void 0 === l) continue;
              let u = l.buffer,
                h = l.type,
                p = l.bytesPerElement,
                m = h === e.INT || h === e.UNSIGNED_INT || 1013 === o.gpuType;
              if (o.isInterleavedBufferAttribute) {
                let t = o.data,
                  l = !0 === t.isInterleavedBuffer ? t.stride : t.itemSize,
                  g = o.offset;
                if (t.isInstancedInterleavedBuffer || t.isInstancedBufferAttribute) {
                  for (let e = 0; e < n.locationSize; e++) d(n.location + e, t.meshPerAttribute);
                  !0 !== i.isInstancedMesh && void 0 === a._maxInstanceCount && (a._maxInstanceCount = t.meshPerAttribute * t.count);
                } else for (let e = 0; e < n.locationSize; e++) c(n.location + e);
                e.bindBuffer(e.ARRAY_BUFFER, u);
                for (let e = 0; e < n.locationSize; e++) f(n.location + e, s / n.locationSize, h, r, l * p, (g + s / n.locationSize * e) * p, m);
              } else {
                if (o.isInstancedBufferAttribute) {
                  for (let e = 0; e < n.locationSize; e++) d(n.location + e, o.meshPerAttribute);
                  !0 !== i.isInstancedMesh && void 0 === a._maxInstanceCount && (a._maxInstanceCount = o.meshPerAttribute * o.count);
                } else for (let e = 0; e < n.locationSize; e++) c(n.location + e);
                e.bindBuffer(e.ARRAY_BUFFER, u);
                for (let e = 0; e < n.locationSize; e++) f(n.location + e, s / n.locationSize, h, r, s * p, s / n.locationSize * e * p, m);
              }
            } else if (void 0 !== l) {
              let t = l[r];
              if (void 0 !== t) switch (t.length) {
                case 2:
                  e.vertexAttrib2fv(n.location, t);
                  break;
                case 3:
                  e.vertexAttrib3fv(n.location, t);
                  break;
                case 4:
                  e.vertexAttrib4fv(n.location, t);
                  break;
                default:
                  e.vertexAttrib1fv(n.location, t);
              }
            }
          }
        }
        p();
      }(i, n, l, m), null !== g && e.bindBuffer(e.ELEMENT_ARRAY_BUFFER, t.get(g).buffer));
    },
    reset: m,
    resetDefaultState: g,
    dispose: function () {
      for (let e in m(), r) {
        let t = r[e];
        for (let e in t) {
          let i = t[e];
          for (let e in i) {
            let t = i[e];
            for (let e in t) l(t[e].object), delete t[e];
            delete i[e];
          }
        }
        delete r[e];
      }
    },
    releaseStatesOfGeometry: function (e) {
      if (void 0 === r[e.id]) return;
      let t = r[e.id];
      for (let e in t) {
        let i = t[e];
        for (let e in i) {
          let t = i[e];
          for (let e in t) l(t[e].object), delete t[e];
          delete i[e];
        }
      }
      delete r[e.id];
    },
    releaseStatesOfObject: function (e) {
      for (let t in r) {
        let i = r[t],
          n = !0 === e.isInstancedMesh ? e.id : 0,
          a = i[n];
        if (void 0 !== a) {
          for (let e in a) {
            let t = a[e];
            for (let e in t) l(t[e].object), delete t[e];
            delete a[e];
          }
          delete i[n], 0 === Object.keys(i).length && delete r[t];
        }
      }
    },
    releaseStatesOfProgram: function (e) {
      for (let t in r) {
        let i = r[t];
        for (let t in i) {
          let r = i[t];
          if (void 0 === r[e.id]) continue;
          let n = r[e.id];
          for (let e in n) l(n[e].object), delete n[e];
          delete r[e.id];
        }
      }
    },
    initAttributes: h,
    enableAttribute: c,
    disableUnusedAttributes: p
  };
}
function rT(e, t, i) {
  let r;
  this.setMode = function (e) {
    r = e;
  }, this.render = function (t, n) {
    e.drawArrays(r, t, n), i.update(n, r, 1);
  }, this.renderInstances = function (t, n, a) {
    0 !== a && (e.drawArraysInstanced(r, t, n, a), i.update(n, r, a));
  }, this.renderMultiDraw = function (e, n, a) {
    if (0 === a) return;
    t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r, e, 0, n, 0, a);
    let s = 0;
    for (let e = 0; e < a; e++) s += n[e];
    i.update(s, r, 1);
  };
}
function rA(e, t, i, r) {
  let n;
  function a(t) {
    if ("highp" === t) {
      if (e.getShaderPrecisionFormat(e.VERTEX_SHADER, e.HIGH_FLOAT).precision > 0 && e.getShaderPrecisionFormat(e.FRAGMENT_SHADER, e.HIGH_FLOAT).precision > 0) return "highp";
      t = "mediump";
    }
    return "mediump" === t && e.getShaderPrecisionFormat(e.VERTEX_SHADER, e.MEDIUM_FLOAT).precision > 0 && e.getShaderPrecisionFormat(e.FRAGMENT_SHADER, e.MEDIUM_FLOAT).precision > 0 ? "mediump" : "lowp";
  }
  let s = void 0 !== i.precision ? i.precision : "highp",
    o = a(s);
  o !== s && (v("WebGLRenderer:", s, "not supported, using", o, "instead."), s = o);
  let l = !0 === i.reversedDepthBuffer && t.has("EXT_clip_control"),
    u = !0 === i.logarithmicDepthBuffer && !1 === l;
  return !0 === i.reversedDepthBuffer && !1 === l && v("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."), !0 === i.logarithmicDepthBuffer && !0 === l && v("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled."), {
    isWebGL2: !0,
    getMaxAnisotropy: function () {
      if (void 0 !== n) return n;
      if (!0 === t.has("EXT_texture_filter_anisotropic")) {
        let i = t.get("EXT_texture_filter_anisotropic");
        n = e.getParameter(i.MAX_TEXTURE_MAX_ANISOTROPY_EXT);
      } else n = 0;
      return n;
    },
    getMaxPrecision: a,
    textureFormatReadable: function (t) {
      return 1023 === t || r.convert(t) === e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT);
    },
    textureTypeReadable: function (i) {
      let n = 1016 === i && (t.has("EXT_color_buffer_half_float") || t.has("EXT_color_buffer_float"));
      return 1009 === i || 1015 === i || !!n || r.convert(i) === e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE);
    },
    precision: s,
    logarithmicDepthBuffer: u,
    reversedDepthBuffer: l,
    maxTextures: e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),
    maxVertexTextures: e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),
    maxTextureSize: e.getParameter(e.MAX_TEXTURE_SIZE),
    maxCubemapSize: e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),
    maxAttributes: e.getParameter(e.MAX_VERTEX_ATTRIBS),
    maxVertexUniforms: e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),
    maxVaryings: e.getParameter(e.MAX_VARYING_VECTORS),
    maxFragmentUniforms: e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),
    maxSamples: e.getParameter(e.MAX_SAMPLES),
    samples: e.getParameter(e.SAMPLES)
  };
}
function rC(e) {
  let t = this,
    i = null,
    r = 0,
    n = !1,
    a = !1,
    s = new tM(),
    o = new D(),
    l = {
      value: null,
      needsUpdate: !1
    };
  function u(e, i, r, n) {
    let a = null !== e ? e.length : 0,
      u = null;
    if (0 !== a) {
      if (u = l.value, !0 !== n || null === u) {
        let t = r + 4 * a,
          n = i.matrixWorldInverse;
        o.getNormalMatrix(n), (null === u || u.length < t) && (u = new Float32Array(t));
        for (let t = 0, i = r; t !== a; ++t, i += 4) s.copy(e[t]).applyMatrix4(n, o), s.normal.toArray(u, i), u[i + 3] = s.constant;
      }
      l.value = u, l.needsUpdate = !0;
    }
    return t.numPlanes = a, t.numIntersection = 0, u;
  }
  this.uniform = l, this.numPlanes = 0, this.numIntersection = 0, this.init = function (e, t) {
    let i = 0 !== e.length || t || 0 !== r || n;
    return n = t, r = e.length, i;
  }, this.beginShadows = function () {
    a = !0, u(null);
  }, this.endShadows = function () {
    a = !1;
  }, this.setGlobalState = function (e, t) {
    i = u(e, t, 0);
  }, this.setState = function (s, o, h) {
    let c = s.clippingPlanes,
      d = s.clipIntersection,
      p = s.clipShadows,
      f = e.get(s);
    if (n && null !== c && 0 !== c.length && (!a || p)) {
      let e = a ? 0 : r,
        t = 4 * e,
        n = f.clippingState || null;
      l.value = n, n = u(c, o, t, h);
      for (let e = 0; e !== t; ++e) n[e] = i[e];
      f.clippingState = n, this.numIntersection = d ? this.numPlanes : 0, this.numPlanes += e;
    } else a ? u(null) : (l.value !== i && (l.value = i, l.needsUpdate = r > 0), t.numPlanes = r, t.numIntersection = 0);
  };
}
rw.set(-1, 0, 0, 0, 1, 0, 0, 0, 1);
class rR extends Y {
  constructor(e = 1, t = {}) {
    super(e, e, t), this.isWebGLCubeRenderTarget = !0;
    let i = {
      width: e,
      height: e,
      depth: 1
    };
    this.texture = new il([i, i, i, i, i, i]), this._setTextureOptions(t), this.texture.isRenderTargetTexture = !0;
  }
  fromEquirectangularTexture(e, t) {
    this.texture.type = t.type, this.texture.colorSpace = t.colorSpace, this.texture.generateMipmaps = t.generateMipmaps, this.texture.minFilter = t.minFilter, this.texture.magFilter = t.magFilter;
    let i = {
        uniforms: {
          tEquirect: {
            value: null
          }
        },
        vertexShader: `

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,
        fragmentShader: `

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`
      },
      r = new id(5, 5, 5),
      n = new ij({
        name: "CubemapFromEquirect",
        uniforms: iF(i.uniforms),
        vertexShader: i.vertexShader,
        fragmentShader: i.fragmentShader,
        side: 1,
        blending: 0
      });
    n.uniforms.tEquirect.value = t;
    let a = new tG(r, n),
      s = t.minFilter;
    return 1008 === t.minFilter && (t.minFilter = 1006), new ra(1, 10, this).update(e, a), t.minFilter = s, a.geometry.dispose(), a.material.dispose(), this;
  }
  clear(e, t = !0, i = !0, r = !0) {
    let n = e.getRenderTarget();
    for (let n = 0; n < 6; n++) e.setRenderTarget(this, n), e.clear(t, i, r);
    e.setRenderTarget(n);
  }
}
let rN = new N(),
  rP = new eL();
class rL {
  constructor(e) {
    this._renderer = e, this._cubeSize = 0, this._sourceTarget = null, this._cubeCamera = new ra(1, 10, null), this._boxMesh = new tG(new id(5, 5, 5), null), this._cubemapMaterial = null, this._equirectMaterial = null, this._blurMaterial = null, this._ggxMaterial = null, this._integrationMaterial = null;
  }
  fromScene(e, t = 0, i = .1, r = 100, n = {}) {
    let {
        size: a = 256,
        position: s = rN
      } = n,
      o = this._renderer;
    this._setSize(a);
    let l = this._allocateTarget(),
      u = this._getSourceTarget(!0);
    t > 0 && (u.texture.mipmapsAutoUpdate = !1);
    let h = o.autoClear,
      c = o.autoClearColor,
      d = o.autoClearDepth,
      p = o.autoClearStencil,
      f = e.background;
    o.autoClear = !0, o.autoClearColor = !0, o.autoClearDepth = !0, o.autoClearStencil = !0, null === f && (e.background = o.getClearColor(rP));
    let m = new ra(i, r, u);
    return m.position.copy(s), m.update(o, e), o.autoClear = h, o.autoClearColor = c, o.autoClearDepth = d, o.autoClearStencil = p, e.background = f, t > 0 && (u.texture.mipmapsAutoUpdate = !0, this._blur(l, t)), this._applyPMREM(l), l;
  }
  fromEquirectangular(e, t = null) {
    return this._fromTexture(e, t);
  }
  fromCubemap(e, t = null) {
    return this._fromTexture(e, t);
  }
  compileCubemapShader() {
    null === this._cubemapMaterial && (this._cubemapMaterial = rk(), this._compileMaterial(this._cubemapMaterial));
  }
  compileEquirectangularShader() {
    null === this._equirectMaterial && (this._equirectMaterial = rU(), this._compileMaterial(this._equirectMaterial));
  }
  dispose() {
    null !== this._sourceTarget && this._sourceTarget.dispose(), null !== this._cubemapMaterial && this._cubemapMaterial.dispose(), null !== this._equirectMaterial && this._equirectMaterial.dispose(), null !== this._blurMaterial && this._blurMaterial.dispose(), null !== this._ggxMaterial && this._ggxMaterial.dispose(), null !== this._integrationMaterial && this._integrationMaterial.dispose(), this._boxMesh.geometry.dispose();
  }
  static lodToRoughness(e, t) {
    return t > 0 ? 1 - Math.sqrt(1 - e / t) : 0;
  }
  _setSize(e) {
    this._cubeSize = Math.max(256, Math.pow(2, Math.floor(Math.log(e) / Math.LN2)));
  }
  _fromTexture(e, t) {
    301 === e.mapping || 302 === e.mapping ? this._setSize(0 === e.image.length ? 256 : e.image[0].width || e.image[0].image.width) : this._setSize(e.image.width / 4);
    let i = t || this._allocateTarget();
    return this._textureToCubemap(e), this._applyPMREM(i), i;
  }
  _allocateTarget() {
    let e = this._cubeSize,
      t = rD(e, !1, !1),
      i = Math.log2(e) - 3;
    for (let r = 0; r <= i; r++) t.texture.mipmaps.push({
      width: e >> r,
      height: e >> r
    });
    return t.texture.name = "PMREM", t.texture.isPMREMTexture = !0, t;
  }
  _getSourceTarget(e = !1) {
    let t = this._cubeSize,
      i = this._sourceTarget;
    return (null === i || i.width !== t || e && !1 === i.depthBuffer) && (null !== i && i.dispose(), this._sourceTarget = rD(t, !0, e)), this._sourceTarget;
  }
  _compileMaterial(e) {
    this._boxMesh.material = e, this._renderer.compile(this._boxMesh, this._cubeCamera.children[0]);
  }
  _renderCube(e, t, i) {
    let r = this._boxMesh,
      n = this._cubeCamera;
    r.material = i, n.renderTarget = e, n.activeMipmapLevel = t;
    let a = e.width >> t;
    e.viewport.set(0, 0, a, a), n.update(this._renderer, r), e.viewport.set(0, 0, e.width, e.height);
  }
  _textureToCubemap(e) {
    let t;
    301 === e.mapping || 302 === e.mapping ? (null === this._cubemapMaterial && (this._cubemapMaterial = rk()), (t = this._cubemapMaterial).uniforms.flipEnvMap.value = !1 === e.isRenderTargetTexture ? -1 : 1) : (null === this._equirectMaterial && (this._equirectMaterial = rU()), t = this._equirectMaterial), t.uniforms.envMap.value = e, this._renderCube(this._getSourceTarget(), 0, t);
  }
  _applyPMREM(e) {
    null === this._ggxMaterial && (this._ggxMaterial = rI("PMREMGGXConvolution", {
      envMap: {
        value: null
      },
      roughness: {
        value: 0
      },
      lodBias: {
        value: 0
      }
    }, `

		#define GGX_SAMPLES 256u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`), this._integrationMaterial = rI("PMREMGGXIntegration", {
      envMap: {
        value: null
      },
      roughness: {
        value: 0
      },
      sourceLod: {
        value: 0
      },
      sourceSize: {
        value: 16
      }
    }, `

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`));
    let t = this._cubeSize,
      i = e.texture.mipmaps.length - 1,
      r = this._ggxMaterial.uniforms;
    r.envMap.value = this._sourceTarget.texture;
    let n = this._integrationMaterial.uniforms;
    n.envMap.value = this._sourceTarget.texture, n.sourceLod.value = Math.log2(t / 16);
    for (let a = 0; a <= i; a++) {
      let s = rL.lodToRoughness(a, i);
      if (a > i - 3) n.roughness.value = s, this._renderCube(e, a, this._integrationMaterial);else {
        let i = s > 0 ? Math.log2(t) + .5 * Math.log2(6 / (256 * Math.pow(s, 4))) + .5 : 0;
        r.roughness.value = s, r.lodBias.value = i, this._renderCube(e, a, this._ggxMaterial);
      }
    }
  }
  _blur(e, t) {
    null === this._blurMaterial && (this._blurMaterial = rI("PMREMSphericalGaussianBlur", {
      envMap: {
        value: null
      },
      sigma: {
        value: 0
      }
    }, `

		#define SAMPLES 20
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`));
    let i = this._blurMaterial,
      r = i.uniforms,
      n = this._sourceTarget;
    r.sigma.value = Math.min(t, Math.PI) / Math.SQRT2, r.envMap.value = n.texture, this._renderCube(e, 0, i), r.envMap.value = e.texture, this._renderCube(n, 0, i);
  }
}
function rD(e, t, i) {
  return new rR(e, {
    minFilter: 1008,
    generateMipmaps: t,
    type: 1016,
    colorSpace: u,
    depthBuffer: i
  });
}
function rI(e, t, i) {
  return new ij({
    name: e,
    uniforms: t,
    vertexShader: rx.cube_vert,
    fragmentShader: i,
    side: 1,
    blending: 0,
    depthTest: !1,
    depthWrite: !1
  });
}
function rU() {
  return rI("PMREMEquirectangularToCubemap", {
    envMap: {
      value: null
    }
  }, `

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`);
}
function rk() {
  return rI("PMREMCubemapToCubemap", {
    envMap: {
      value: null
    },
    flipEnvMap: {
      value: -1
    }
  }, `

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`);
}
function rF(e) {
  let t = new WeakMap(),
    i = new WeakMap(),
    r = null;
  function n(e, t) {
    return 303 === t ? e.mapping = 301 : 304 === t && (e.mapping = 302), e;
  }
  function a(e) {
    let i = e.target;
    i.removeEventListener("dispose", a);
    let r = t.get(i);
    void 0 !== r && (t.delete(i), r.dispose());
  }
  function s(e) {
    let t = e.target;
    t.removeEventListener("dispose", s);
    let r = i.get(t);
    void 0 !== r && (i.delete(t), r.dispose());
  }
  return {
    get: function (o, l = !1) {
      return null == o ? null : l ? function (t) {
        if (t && t.isTexture && !0 !== t.isPMREMTexture) {
          let n = t.mapping,
            a = 303 === n || 304 === n,
            o = 301 === n || 302 === n;
          if (a || o) {
            let n = i.get(t),
              l = void 0 !== n ? n.texture.pmremVersion : 0;
            if (t.isRenderTargetTexture && t.pmremVersion !== l) return null === r && (r = new rL(e)), (n = a ? r.fromEquirectangular(t, n) : r.fromCubemap(t, n)).texture.pmremVersion = t.pmremVersion, i.set(t, n), n.texture;
            {
              if (void 0 !== n) return n.texture;
              let l = t.image;
              return a && l && l.height > 0 || o && l && function (e) {
                let t = 0;
                for (let i = 0; i < 6; i++) void 0 !== e[i] && t++;
                return 6 === t;
              }(l) ? (null === r && (r = new rL(e)), (n = a ? r.fromEquirectangular(t) : r.fromCubemap(t)).texture.pmremVersion = t.pmremVersion, i.set(t, n), t.addEventListener("dispose", s), n.texture) : null;
            }
          }
        }
        return t;
      }(o) : function (i) {
        if (i && i.isTexture) {
          let r = i.mapping;
          if (303 === r || 304 === r) if (t.has(i)) return n(t.get(i).texture, i.mapping);else {
            let r = i.image;
            if (!r || !(r.height > 0)) return null;
            {
              let s = new rR(r.height);
              return s.fromEquirectangularTexture(e, i), t.set(i, s), i.addEventListener("dispose", a), n(s.texture, i.mapping);
            }
          }
        }
        return i;
      }(o);
    },
    dispose: function () {
      t = new WeakMap(), i = new WeakMap(), null !== r && (r.dispose(), r = null);
    }
  };
}
function rO(e) {
  let t = {};
  function i(i) {
    if (void 0 !== t[i]) return t[i];
    let r = e.getExtension(i);
    return t[i] = r, r;
  }
  return {
    has: function (e) {
      return null !== i(e);
    },
    init: function () {
      i("EXT_color_buffer_float"), i("WEBGL_clip_cull_distance"), i("OES_texture_float_linear"), i("EXT_color_buffer_half_float"), i("WEBGL_multisampled_render_to_texture"), i("WEBGL_render_shared_exponent");
    },
    get: function (e) {
      let t = i(e);
      return null === t && _("WebGLRenderer: " + e + " extension not supported."), t;
    }
  };
}
function rB(e, t, i, r) {
  let n = {},
    a = new WeakMap(),
    s = new FinalizationRegistry(e => delete n[e]);
  function o(e) {
    l(e.target);
  }
  function l(e) {
    for (let i in null !== e.index && t.remove(e.index), e.attributes) t.remove(e.attributes[i]);
    e.removeEventListener("dispose", o), delete n[e.id], s.unregister(e);
    let l = a.get(e);
    l && (t.remove(l), a.delete(e)), r.releaseStatesOfGeometry(e), !0 === e.isInstancedBufferGeometry && delete e._maxInstanceCount, i.memory.geometries--;
  }
  function u(e) {
    let i = e.index,
      r = e.attributes.position,
      n = 0;
    if (void 0 === r) return;
    let s = null !== i ? i.array.length : r.array.length / 3 - 1,
      o = new (r.count >= 65535 ? ta : tn)(6 * Math.ceil(s / 3), 1),
      l = o.array;
    if (null !== i) {
      let e = i.array;
      n = i.version;
      for (let t = 0, i = 0; t < s; t += 3) {
        let r = e[t + 0],
          n = e[t + 1],
          a = e[t + 2];
        l[i++] = r, l[i++] = n, l[i++] = n, l[i++] = a, l[i++] = a, l[i++] = r;
      }
    } else {
      n = r.version;
      for (let e = 0, t = 0; e < s; e += 3) {
        let i = e + 0,
          r = e + 1,
          n = e + 2;
        l[t++] = i, l[t++] = r, l[t++] = r, l[t++] = n, l[t++] = n, l[t++] = i;
      }
    }
    o.version = n;
    let u = a.get(e);
    u && t.remove(u), a.set(e, o);
  }
  return {
    get: function (e, t) {
      return void 0 !== n[t.id] || (t.addEventListener("dispose", o), n[t.id] = new WeakRef(t), s.register(t, t.id, t), i.memory.geometries++), t;
    },
    update: function (i) {
      let r = i.attributes;
      for (let i in r) t.update(r[i], e.ARRAY_BUFFER);
    },
    getWireframeAttribute: function (e) {
      let t = a.get(e);
      if (t) {
        let i = e.index;
        null !== i && t.version < i.version && u(e);
      } else u(e);
      return a.get(e);
    },
    dispose: function () {
      for (let e in n) {
        let t = n[e].deref();
        void 0 !== t && l(t);
      }
    }
  };
}
function rz(e, t, i) {
  let r, n, a;
  this.setMode = function (e) {
    r = e;
  }, this.setIndex = function (e) {
    n = e.type, a = e.bytesPerElement;
  }, this.render = function (t, s) {
    e.drawElements(r, s, n, t * a), i.update(s, r, 1);
  }, this.renderInstances = function (t, s, o) {
    0 !== o && (e.drawElementsInstanced(r, s, n, t * a, o), i.update(s, r, o));
  }, this.renderMultiDraw = function (e, a, s) {
    if (0 === s) return;
    t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r, a, 0, n, e, 0, s);
    let o = 0;
    for (let e = 0; e < s; e++) o += a[e];
    i.update(o, r, 1);
  };
}
function rj(e) {
  let t = {
    frame: 0,
    calls: 0,
    triangles: 0,
    points: 0,
    lines: 0
  };
  return {
    memory: {
      geometries: 0,
      textures: 0
    },
    render: t,
    programs: null,
    autoReset: !0,
    reset: function () {
      t.calls = 0, t.triangles = 0, t.points = 0, t.lines = 0;
    },
    update: function (i, r, n) {
      switch (t.calls++, r) {
        case e.TRIANGLES:
          t.triangles += i / 3 * n;
          break;
        case e.LINES:
          t.lines += i / 2 * n;
          break;
        case e.LINE_STRIP:
          t.lines += n * (i - 1);
          break;
        case e.LINE_LOOP:
          t.lines += n * i;
          break;
        case e.POINTS:
          t.points += n * i;
          break;
        default:
          x("WebGLInfo: Unknown draw mode:", r);
      }
    }
  };
}
function rG(e, t, i) {
  let r = new WeakMap(),
    n = new $();
  return {
    update: function (a, s, o) {
      let l = a.morphTargetInfluences,
        u = s.morphAttributes.position || s.morphAttributes.normal || s.morphAttributes.color,
        h = void 0 !== u ? u.length : 0,
        c = r.get(s);
      if (void 0 === c || c.count !== h) {
        void 0 !== c && c.texture.dispose();
        let e = void 0 !== s.morphAttributes.position,
          i = void 0 !== s.morphAttributes.normal,
          a = void 0 !== s.morphAttributes.color,
          o = s.morphAttributes.position || [],
          l = s.morphAttributes.normal || [],
          u = s.morphAttributes.color || [],
          d = 0;
        !0 === e && (d = 1), !0 === i && (d = 2), !0 === a && (d = 3);
        let p = s.attributes.position.count * d,
          f = 1;
        p > t.maxTextureSize && (f = Math.ceil(p / t.maxTextureSize), p = t.maxTextureSize);
        let m = new Float32Array(p * f * 4 * h),
          g = new Z(m, p, f, h);
        g.type = 1015, g.needsUpdate = !0;
        let v = 4 * d;
        for (let t = 0; t < h; t++) {
          let r = o[t],
            s = l[t],
            h = u[t],
            c = p * f * 4 * t;
          for (let t = 0; t < r.count; t++) {
            let o = t * v;
            !0 === e && (n.fromBufferAttribute(r, t), m[c + o + 0] = n.x, m[c + o + 1] = n.y, m[c + o + 2] = n.z, m[c + o + 3] = 0), !0 === i && (n.fromBufferAttribute(s, t), m[c + o + 4] = n.x, m[c + o + 5] = n.y, m[c + o + 6] = n.z, m[c + o + 7] = 0), !0 === a && (n.fromBufferAttribute(h, t), m[c + o + 8] = n.x, m[c + o + 9] = n.y, m[c + o + 10] = n.z, m[c + o + 11] = 4 === h.itemSize ? n.w : 1);
          }
        }
        c = {
          count: h,
          texture: g,
          size: new C(p, f)
        }, r.set(s, c), s.addEventListener("dispose", function e() {
          g.dispose(), r.delete(s), s.removeEventListener("dispose", e);
        });
      }
      if (!0 === a.isInstancedMesh && null !== a.morphTexture) o.getUniforms().setValue(e, "morphTexture", a.morphTexture, i);else {
        let t = 0;
        for (let e = 0; e < l.length; e++) t += l[e];
        let i = s.morphTargetsRelative ? 1 : 1 - t;
        o.getUniforms().setValue(e, "morphTargetBaseInfluence", i), o.getUniforms().setValue(e, "morphTargetInfluences", l);
      }
      o.getUniforms().setValue(e, "morphTargetsTexture", c.texture, i), o.getUniforms().setValue(e, "morphTargetsTextureSize", c.size);
    }
  };
}
function rH(e, t, i, r, n) {
  let a = new WeakMap();
  function s(e) {
    let t = e.target;
    t.removeEventListener("dispose", s), r.releaseStatesOfObject(t), i.remove(t.instanceMatrix), null !== t.instanceColor && i.remove(t.instanceColor);
  }
  return {
    update: function (r) {
      let o = n.render.frame,
        l = r.geometry,
        u = t.get(r, l);
      if (a.get(u) !== o && (t.update(u), a.set(u, o)), r.isInstancedMesh && (!1 === r.hasEventListener("dispose", s) && r.addEventListener("dispose", s), a.get(r) !== o && (i.update(r.instanceMatrix, e.ARRAY_BUFFER), null !== r.instanceColor && i.update(r.instanceColor, e.ARRAY_BUFFER), a.set(r, o))), r.isSkinnedMesh) {
        let e = r.skeleton;
        a.get(e) !== o && (e.update(), a.set(e, o));
      }
      return u;
    },
    dispose: function () {
      a = new WeakMap();
    }
  };
}
let rV = {
  1: "LINEAR_TONE_MAPPING",
  2: "REINHARD_TONE_MAPPING",
  3: "CINEON_TONE_MAPPING",
  4: "ACES_FILMIC_TONE_MAPPING",
  6: "AGX_TONE_MAPPING",
  7: "NEUTRAL_TONE_MAPPING",
  5: "CUSTOM_TONE_MAPPING"
};
function rW(e, t, i, r, n, a) {
  let s,
    o = new Y(t, i, {
      type: e,
      depthBuffer: n,
      stencilBuffer: a,
      samples: 4 * !!r,
      storeMultisampledDepthBuffer: !1,
      storeMultisampledStencilBuffer: !1,
      resolveDepthBuffer: !1,
      resolveStencilBuffer: !1
    }),
    l = null,
    u = null,
    h = null,
    d = new tx();
  d.setAttribute("position", new ts([-1, 3, 0, -1, -1, 0, 3, -1, 0], 3)), d.setAttribute("uv", new ts([0, 2, 0, 0, 2, 0], 2));
  let p = new iG({
      uniforms: {
        tDiffuse: {
          value: null
        }
      },
      vertexShader: `
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,
      fragmentShader: `
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,
      depthTest: !1,
      depthWrite: !1
    }),
    f = new tG(d, p),
    m = new rn(-1, 1, 1, -1, 0, 1),
    g = null,
    v = null,
    x = !1,
    _ = null,
    y = [],
    b = !1;
  this.setSize = function (e, t) {
    o.setSize(e, t), null !== l && l.setSize(e, t), null !== u && u.setSize(e, t);
    for (let i = 0; i < y.length; i++) {
      let r = y[i];
      r.setSize && r.setSize(e, t);
    }
  }, this.setEffects = function (e) {
    b = (y = e).length > 0 && !0 === y[0].isRenderPass;
    let t = o.width,
      i = o.height;
    y.length > 0 && null === l && (l = new Y(t, i, {
      type: 1016,
      depthBuffer: !1,
      stencilBuffer: !1
    }), u = new Y(t, i, {
      type: 1016,
      depthBuffer: !1,
      stencilBuffer: !1
    }));
    let r = !0 === n && y.some(e => !0 === e.needsDepthTexture);
    r !== (null !== o.depthTexture) && (!0 === r && null === h && (h = new iu(t, i), !0 === a && (h.format = 1027, h.type = 1020)), o.dispose(), o.depthTexture = r ? h : null, o.resolveDepthBuffer = r, o.storeMultisampledDepthBuffer = r);
    for (let e = 0; e < y.length; e++) {
      let n = y[e];
      n.setSize && n.setSize(t, i), r && !0 === n.needsDepthTexture && n.setDepthTexture && n.setDepthTexture(h);
    }
  }, this.begin = function (e, t) {
    if (x || 0 === e.toneMapping && 0 === y.length) return !1;
    if (_ = t, null !== t) {
      let e = t.width,
        i = t.height;
      (o.width !== e || o.height !== i) && this.setSize(e, i);
    }
    return !1 === b && e.setRenderTarget(o), s = e.toneMapping, e.toneMapping = 0, !0;
  }, this.hasRenderPass = function () {
    return b;
  }, this.end = function (e, t) {
    e.toneMapping = s, x = !0;
    let i = o,
      r = l;
    for (let n = 0; n < y.length; n++) {
      let a = y[n];
      !1 !== a.enabled && (a.render(e, r, i, t), !1 !== a.needsSwap && (i = r, r = r === l ? u : l));
    }
    if (g !== e.outputColorSpace || v !== e.toneMapping) {
      g = e.outputColorSpace, v = e.toneMapping, p.defines = {}, F.getTransfer(g) === c && (p.defines.SRGB_TRANSFER = "");
      let t = rV[v];
      t && (p.defines[t] = ""), p.needsUpdate = !0;
    }
    p.uniforms.tDiffuse.value = i.texture, e.setRenderTarget(_), e.render(f, m), _ = null, x = !1;
  }, this.isCompositing = function () {
    return x;
  }, this.dispose = function () {
    o.dispose(), null !== l && l.dispose(), null !== u && u.dispose(), d.dispose(), p.dispose();
  };
}
let rX = new X(),
  r$ = new iu(1, 1),
  rq = new ih(1),
  rY = new Z(),
  rZ = new class extends X {
    constructor(e = null, t = 1, i = 1, r = 1) {
      super(null), this.isData3DTexture = !0, this.image = {
        data: e,
        width: t,
        height: i,
        depth: r
      }, this.magFilter = 1003, this.minFilter = 1003, this.wrapR = 1001, this.generateMipmaps = !1, this.flipY = !1, this.unpackAlignment = 1;
    }
    copy(e) {
      return super.copy(e), this.wrapR = e.wrapR, this;
    }
  }(),
  rK = new il(),
  rJ = [],
  rQ = [],
  r0 = new Float32Array(16),
  r1 = new Float32Array(9),
  r2 = new Float32Array(4);
function r3(e, t, i) {
  let r = e[0];
  if (r <= 0 || r > 0) return e;
  let n = t * i,
    a = rJ[n];
  if (void 0 === a && (a = new Float32Array(n), rJ[n] = a), 0 !== t) {
    r.toArray(a, 0);
    for (let r = 1, n = 0; r !== t; ++r) n += i, e[r].toArray(a, n);
  }
  return a;
}
function r5(e, t) {
  if (e.length !== t.length) return !1;
  for (let i = 0, r = e.length; i < r; i++) if (e[i] !== t[i]) return !1;
  return !0;
}
function r4(e, t) {
  for (let i = 0, r = t.length; i < r; i++) e[i] = t[i];
}
function r6(e, t) {
  let i = rQ[t];
  void 0 === i && (i = new Int32Array(t), rQ[t] = i);
  for (let r = 0; r !== t; ++r) i[r] = e.allocateTextureUnit();
  return i;
}
function r8(e, t) {
  let i = this.cache;
  i[0] !== t && (e.uniform1f(this.addr, t), i[0] = t);
}
function r9(e, t) {
  let i = this.cache;
  if (void 0 !== t.x) (i[0] !== t.x || i[1] !== t.y) && (e.uniform2f(this.addr, t.x, t.y), i[0] = t.x, i[1] = t.y);else {
    if (r5(i, t)) return;
    e.uniform2fv(this.addr, t), r4(i, t);
  }
}
function r7(e, t) {
  let i = this.cache;
  if (void 0 !== t.x) (i[0] !== t.x || i[1] !== t.y || i[2] !== t.z) && (e.uniform3f(this.addr, t.x, t.y, t.z), i[0] = t.x, i[1] = t.y, i[2] = t.z);else if (void 0 !== t.r) (i[0] !== t.r || i[1] !== t.g || i[2] !== t.b) && (e.uniform3f(this.addr, t.r, t.g, t.b), i[0] = t.r, i[1] = t.g, i[2] = t.b);else {
    if (r5(i, t)) return;
    e.uniform3fv(this.addr, t), r4(i, t);
  }
}
function ne(e, t) {
  let i = this.cache;
  if (void 0 !== t.x) (i[0] !== t.x || i[1] !== t.y || i[2] !== t.z || i[3] !== t.w) && (e.uniform4f(this.addr, t.x, t.y, t.z, t.w), i[0] = t.x, i[1] = t.y, i[2] = t.z, i[3] = t.w);else {
    if (r5(i, t)) return;
    e.uniform4fv(this.addr, t), r4(i, t);
  }
}
function nt(e, t) {
  let i = this.cache,
    r = t.elements;
  if (void 0 === r) {
    if (r5(i, t)) return;
    e.uniformMatrix2fv(this.addr, !1, t), r4(i, t);
  } else {
    if (r5(i, r)) return;
    r2.set(r), e.uniformMatrix2fv(this.addr, !1, r2), r4(i, r);
  }
}
function ni(e, t) {
  let i = this.cache,
    r = t.elements;
  if (void 0 === r) {
    if (r5(i, t)) return;
    e.uniformMatrix3fv(this.addr, !1, t), r4(i, t);
  } else {
    if (r5(i, r)) return;
    r1.set(r), e.uniformMatrix3fv(this.addr, !1, r1), r4(i, r);
  }
}
function nr(e, t) {
  let i = this.cache,
    r = t.elements;
  if (void 0 === r) {
    if (r5(i, t)) return;
    e.uniformMatrix4fv(this.addr, !1, t), r4(i, t);
  } else {
    if (r5(i, r)) return;
    r0.set(r), e.uniformMatrix4fv(this.addr, !1, r0), r4(i, r);
  }
}
function nn(e, t) {
  let i = this.cache;
  i[0] !== t && (e.uniform1i(this.addr, t), i[0] = t);
}
function na(e, t) {
  let i = this.cache;
  if (void 0 !== t.x) (i[0] !== t.x || i[1] !== t.y) && (e.uniform2i(this.addr, t.x, t.y), i[0] = t.x, i[1] = t.y);else {
    if (r5(i, t)) return;
    e.uniform2iv(this.addr, t), r4(i, t);
  }
}
function ns(e, t) {
  let i = this.cache;
  if (void 0 !== t.x) (i[0] !== t.x || i[1] !== t.y || i[2] !== t.z) && (e.uniform3i(this.addr, t.x, t.y, t.z), i[0] = t.x, i[1] = t.y, i[2] = t.z);else {
    if (r5(i, t)) return;
    e.uniform3iv(this.addr, t), r4(i, t);
  }
}
function no(e, t) {
  let i = this.cache;
  if (void 0 !== t.x) (i[0] !== t.x || i[1] !== t.y || i[2] !== t.z || i[3] !== t.w) && (e.uniform4i(this.addr, t.x, t.y, t.z, t.w), i[0] = t.x, i[1] = t.y, i[2] = t.z, i[3] = t.w);else {
    if (r5(i, t)) return;
    e.uniform4iv(this.addr, t), r4(i, t);
  }
}
function nl(e, t) {
  let i = this.cache;
  i[0] !== t && (e.uniform1ui(this.addr, t), i[0] = t);
}
function nu(e, t) {
  let i = this.cache;
  if (void 0 !== t.x) (i[0] !== t.x || i[1] !== t.y) && (e.uniform2ui(this.addr, t.x, t.y), i[0] = t.x, i[1] = t.y);else {
    if (r5(i, t)) return;
    e.uniform2uiv(this.addr, t), r4(i, t);
  }
}
function nh(e, t) {
  let i = this.cache;
  if (void 0 !== t.x) (i[0] !== t.x || i[1] !== t.y || i[2] !== t.z) && (e.uniform3ui(this.addr, t.x, t.y, t.z), i[0] = t.x, i[1] = t.y, i[2] = t.z);else {
    if (r5(i, t)) return;
    e.uniform3uiv(this.addr, t), r4(i, t);
  }
}
function nc(e, t) {
  let i = this.cache;
  if (void 0 !== t.x) (i[0] !== t.x || i[1] !== t.y || i[2] !== t.z || i[3] !== t.w) && (e.uniform4ui(this.addr, t.x, t.y, t.z, t.w), i[0] = t.x, i[1] = t.y, i[2] = t.z, i[3] = t.w);else {
    if (r5(i, t)) return;
    e.uniform4uiv(this.addr, t), r4(i, t);
  }
}
function nd(e) {
  return 0 === e.version && (e.compareFunction = 519, e.needsUpdate = !0), e;
}
function np(e, t, i) {
  let r,
    n = this.cache,
    a = i.allocateTextureUnit();
  n[0] !== a && (e.uniform1i(this.addr, a), n[0] = a), r = this.type === e.SAMPLER_2D_SHADOW ? nd(r$) : rX, i.setTexture2D(t || r, a);
}
function nf(e, t, i) {
  let r = this.cache,
    n = i.allocateTextureUnit();
  r[0] !== n && (e.uniform1i(this.addr, n), r[0] = n), i.setTexture3D(t || rZ, n);
}
function nm(e, t, i) {
  let r,
    n = this.cache,
    a = i.allocateTextureUnit();
  n[0] !== a && (e.uniform1i(this.addr, a), n[0] = a), r = this.type === e.SAMPLER_CUBE_SHADOW ? nd(rq) : rK, i.setTextureCube(t || r, a);
}
function ng(e, t, i) {
  let r = this.cache,
    n = i.allocateTextureUnit();
  r[0] !== n && (e.uniform1i(this.addr, n), r[0] = n), i.setTexture2DArray(t || rY, n);
}
function nv(e, t) {
  e.uniform1fv(this.addr, t);
}
function nx(e, t) {
  let i = r3(t, this.size, 2);
  e.uniform2fv(this.addr, i);
}
function n_(e, t) {
  let i = r3(t, this.size, 3);
  e.uniform3fv(this.addr, i);
}
function ny(e, t) {
  let i = r3(t, this.size, 4);
  e.uniform4fv(this.addr, i);
}
function nb(e, t) {
  let i = r3(t, this.size, 4);
  e.uniformMatrix2fv(this.addr, !1, i);
}
function nM(e, t) {
  let i = r3(t, this.size, 9);
  e.uniformMatrix3fv(this.addr, !1, i);
}
function nw(e, t) {
  let i = r3(t, this.size, 16);
  e.uniformMatrix4fv(this.addr, !1, i);
}
function nS(e, t) {
  e.uniform1iv(this.addr, t);
}
function nE(e, t) {
  e.uniform2iv(this.addr, t);
}
function nT(e, t) {
  e.uniform3iv(this.addr, t);
}
function nA(e, t) {
  e.uniform4iv(this.addr, t);
}
function nC(e, t) {
  e.uniform1uiv(this.addr, t);
}
function nR(e, t) {
  e.uniform2uiv(this.addr, t);
}
function nN(e, t) {
  e.uniform3uiv(this.addr, t);
}
function nP(e, t) {
  e.uniform4uiv(this.addr, t);
}
function nL(e, t, i) {
  let r,
    n = this.cache,
    a = t.length,
    s = r6(i, a);
  r5(n, s) || (e.uniform1iv(this.addr, s), r4(n, s)), r = this.type === e.SAMPLER_2D_SHADOW ? nd(r$) : rX;
  for (let e = 0; e !== a; ++e) i.setTexture2D(t[e] || r, s[e]);
}
function nD(e, t, i) {
  let r = this.cache,
    n = t.length,
    a = r6(i, n);
  r5(r, a) || (e.uniform1iv(this.addr, a), r4(r, a));
  for (let e = 0; e !== n; ++e) i.setTexture3D(t[e] || rZ, a[e]);
}
function nI(e, t, i) {
  let r,
    n = this.cache,
    a = t.length,
    s = r6(i, a);
  r5(n, s) || (e.uniform1iv(this.addr, s), r4(n, s)), r = this.type === e.SAMPLER_CUBE_SHADOW ? nd(rq) : rK;
  for (let e = 0; e !== a; ++e) i.setTextureCube(t[e] || r, s[e]);
}
function nU(e, t, i) {
  let r = this.cache,
    n = t.length,
    a = r6(i, n);
  r5(r, a) || (e.uniform1iv(this.addr, a), r4(r, a));
  for (let e = 0; e !== n; ++e) i.setTexture2DArray(t[e] || rY, a[e]);
}
class nk {
  constructor(e, t, i) {
    this.id = e, this.addr = i, this.cache = [], this.type = t.type, this.setValue = function (e) {
      switch (e) {
        case 5126:
          return r8;
        case 35664:
          return r9;
        case 35665:
          return r7;
        case 35666:
          return ne;
        case 35674:
          return nt;
        case 35675:
          return ni;
        case 35676:
          return nr;
        case 5124:
        case 35670:
          return nn;
        case 35667:
        case 35671:
          return na;
        case 35668:
        case 35672:
          return ns;
        case 35669:
        case 35673:
          return no;
        case 5125:
          return nl;
        case 36294:
          return nu;
        case 36295:
          return nh;
        case 36296:
          return nc;
        case 35678:
        case 36198:
        case 36298:
        case 36306:
        case 35682:
          return np;
        case 35679:
        case 36299:
        case 36307:
          return nf;
        case 35680:
        case 36300:
        case 36308:
        case 36293:
          return nm;
        case 36289:
        case 36303:
        case 36311:
        case 36292:
          return ng;
      }
    }(t.type);
  }
}
class nF {
  constructor(e, t, i) {
    this.id = e, this.addr = i, this.cache = [], this.type = t.type, this.size = t.size, this.setValue = function (e) {
      switch (e) {
        case 5126:
          return nv;
        case 35664:
          return nx;
        case 35665:
          return n_;
        case 35666:
          return ny;
        case 35674:
          return nb;
        case 35675:
          return nM;
        case 35676:
          return nw;
        case 5124:
        case 35670:
          return nS;
        case 35667:
        case 35671:
          return nE;
        case 35668:
        case 35672:
          return nT;
        case 35669:
        case 35673:
          return nA;
        case 5125:
          return nC;
        case 36294:
          return nR;
        case 36295:
          return nN;
        case 36296:
          return nP;
        case 35678:
        case 36198:
        case 36298:
        case 36306:
        case 35682:
          return nL;
        case 35679:
        case 36299:
        case 36307:
          return nD;
        case 35680:
        case 36300:
        case 36308:
        case 36293:
          return nI;
        case 36289:
        case 36303:
        case 36311:
        case 36292:
          return nU;
      }
    }(t.type);
  }
}
class nO {
  constructor(e) {
    this.id = e, this.seq = [], this.map = {};
  }
  setValue(e, t, i) {
    let r = this.seq;
    for (let n = 0, a = r.length; n !== a; ++n) {
      let a = r[n];
      a.setValue(e, t[a.id], i);
    }
  }
}
let nB = /(\w+)(\])?(\[|\.)?/g;
function nz(e, t) {
  e.seq.push(t), e.map[t.id] = t;
}
class nj {
  constructor(e, t) {
    this.seq = [], this.map = {};
    let i = e.getProgramParameter(t, e.ACTIVE_UNIFORMS);
    for (let r = 0; r < i; ++r) {
      let i = e.getActiveUniform(t, r),
        n = e.getUniformLocation(t, i.name);
      !function (e, t, i) {
        let r = e.name,
          n = r.length;
        for (nB.lastIndex = 0;;) {
          let a = nB.exec(r),
            s = nB.lastIndex,
            o = a[1],
            l = "]" === a[2],
            u = a[3];
          if (l && (o |= 0), void 0 === u || "[" === u && s + 2 === n) {
            nz(i, void 0 === u ? new nk(o, e, t) : new nF(o, e, t));
            break;
          }
          {
            let e = i.map[o];
            void 0 === e && nz(i, e = new nO(o)), i = e;
          }
        }
      }(i, n, this);
    }
    let r = [],
      n = [];
    for (let t of this.seq) t.type === e.SAMPLER_2D_SHADOW || t.type === e.SAMPLER_CUBE_SHADOW || t.type === e.SAMPLER_2D_ARRAY_SHADOW ? r.push(t) : n.push(t);
    r.length > 0 && (this.seq = r.concat(n));
  }
  setValue(e, t, i, r) {
    let n = this.map[t];
    void 0 !== n && n.setValue(e, i, r);
  }
  setOptional(e, t, i) {
    let r = t[i];
    void 0 !== r && this.setValue(e, i, r);
  }
  static upload(e, t, i, r) {
    for (let n = 0, a = t.length; n !== a; ++n) {
      let a = t[n],
        s = i[a.id];
      !1 !== s.needsUpdate && a.setValue(e, s.value, r);
    }
  }
  static seqWithValue(e, t) {
    let i = [];
    for (let r = 0, n = e.length; r !== n; ++r) {
      let n = e[r];
      n.id in t && i.push(n);
    }
    return i;
  }
}
function nG(e, t, i) {
  let r = e.createShader(t);
  return e.shaderSource(r, i), e.compileShader(r), r;
}
let nH = 0,
  nV = new D();
function nW(e, t, i) {
  let r = e.getShaderParameter(t, e.COMPILE_STATUS),
    n = (e.getShaderInfoLog(t) || "").trim();
  if (r && "" === n) return "";
  let a = /ERROR: 0:(\d+)/.exec(n);
  if (!a) return n;
  {
    let r = parseInt(a[1]);
    return i.toUpperCase() + "\n\n" + n + "\n\n" + function (e, t) {
      let i = e.split("\n"),
        r = [],
        n = Math.max(t - 6, 0),
        a = Math.min(t + 6, i.length);
      for (let e = n; e < a; e++) {
        let n = e + 1;
        r.push(`${n === t ? ">" : " "} ${n}: ${i[e]}`);
      }
      return r.join("\n");
    }(e.getShaderSource(t), r);
  }
}
let nX = {
    1: "Linear",
    2: "Reinhard",
    3: "Cineon",
    4: "ACESFilmic",
    6: "AgX",
    7: "Neutral",
    5: "Custom"
  },
  n$ = new N();
function nq(e) {
  return "" !== e;
}
function nY(e, t) {
  let i = t.numSpotLightShadows + t.numSpotLightMaps - t.numSpotLightShadowsWithMaps;
  return e.replace(/NUM_SUN_LIGHTS/g, t.numSunLights).replace(/NUM_DIR_LIGHTS/g, t.numDirLights).replace(/NUM_SPOT_LIGHTS/g, t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g, t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g, i).replace(/NUM_RECT_AREA_LIGHTS/g, t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g, t.numPointLights).replace(/NUM_HEMI_LIGHTS/g, t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g, t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g, t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g, t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g, t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g, t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g, t.numLightProbeGrids);
}
function nZ(e, t) {
  return e.replace(/NUM_CLIPPING_PLANES/g, t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g, t.numClippingPlanes - t.numClipIntersection);
}
let nK = /^[ \t]*#include +<([\w\d./]+)>/gm;
function nJ(e) {
  return e.replace(nK, nQ);
}
function nQ(e, t) {
  let i = rx[t];
  if (void 0 === i) throw Error("THREE.WebGLProgram: Can not resolve #include <" + t + ">");
  return nJ(i);
}
let n0 = /#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;
function n1(e) {
  return e.replace(n0, n2);
}
function n2(e, t, i, r) {
  let n = "";
  for (let e = parseInt(t); e < parseInt(i); e++) n += r.replace(/\[\s*i\s*\]/g, "[ " + e + " ]").replace(/UNROLLED_LOOP_INDEX/g, e);
  return n;
}
function n3(e) {
  let t = `precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;
  return "highp" === e.precision ? t += "\n#define HIGH_PRECISION" : "mediump" === e.precision ? t += "\n#define MEDIUM_PRECISION" : "lowp" === e.precision && (t += "\n#define LOW_PRECISION"), t;
}
let n5 = {
    1: "SHADOWMAP_TYPE_PCF",
    3: "SHADOWMAP_TYPE_VSM"
  },
  n4 = {
    302: "ENVMAP_MODE_REFRACTION"
  },
  n6 = {
    0: "ENVMAP_BLENDING_MULTIPLY",
    1: "ENVMAP_BLENDING_MIX",
    2: "ENVMAP_BLENDING_ADD"
  };
function n8(e, t, i, r) {
  var n, a;
  let s,
    o,
    l,
    u,
    p = e.getContext(),
    f = i.defines,
    m = i.vertexShader,
    g = i.fragmentShader,
    _ = n5[i.shadowMapType] || "SHADOWMAP_TYPE_BASIC",
    y = !0 === i.envMapPMREM ? "ENVMAP_TYPE_PMREM" : "ENVMAP_TYPE_CUBE",
    b = !1 === i.envMap ? "ENVMAP_MODE_REFLECTION" : n4[i.envMapMode] || "ENVMAP_MODE_REFLECTION",
    M = !1 === i.envMap ? "ENVMAP_BLENDING_NONE" : n6[i.combine] || "ENVMAP_BLENDING_NONE",
    w = [i.extensionClipCullDistance ? "#extension GL_ANGLE_clip_cull_distance : require" : "", i.extensionMultiDraw ? "#extension GL_ANGLE_multi_draw : require" : ""].filter(nq).join("\n"),
    S = function (e) {
      let t = [];
      for (let i in e) {
        let r = e[i];
        !1 !== r && t.push("#define " + i + " " + r);
      }
      return t.join("\n");
    }(f),
    E = p.createProgram(),
    T = i.glslVersion ? "#version " + i.glslVersion + "\n" : "";
  if (i.isRawShaderMaterial) (s = ["#define SHADER_TYPE " + i.shaderType, "#define SHADER_NAME " + i.shaderName, S].filter(nq).join("\n")).length > 0 && (s += "\n"), (o = ["#define SHADER_TYPE " + i.shaderType, "#define SHADER_NAME " + i.shaderName, S].filter(nq).join("\n")).length > 0 && (o += "\n");else {
    let e, t, r, l, u;
    s = [n3(i), "#define SHADER_TYPE " + i.shaderType, "#define SHADER_NAME " + i.shaderName, S, i.extensionClipCullDistance ? "#define USE_CLIP_DISTANCE" : "", i.batching ? "#define USE_BATCHING" : "", i.batchingColor ? "#define USE_BATCHING_COLOR" : "", i.instancing ? "#define USE_INSTANCING" : "", i.instancingColor ? "#define USE_INSTANCING_COLOR" : "", i.instancingMorph ? "#define USE_INSTANCING_MORPH" : "", i.useFog && i.fog ? "#define USE_FOG" : "", i.useFog && i.fogExp2 ? "#define FOG_EXP2" : "", i.map ? "#define USE_MAP" : "", i.envMap ? "#define USE_ENVMAP" : "", i.envMap ? "#define " + b : "", i.lightMap ? "#define USE_LIGHTMAP" : "", i.aoMap ? "#define USE_AOMAP" : "", i.bumpMap ? "#define USE_BUMPMAP" : "", i.normalMap ? "#define USE_NORMALMAP" : "", i.normalMapObjectSpace ? "#define USE_NORMALMAP_OBJECTSPACE" : "", i.normalMapTangentSpace ? "#define USE_NORMALMAP_TANGENTSPACE" : "", i.displacementMap ? "#define USE_DISPLACEMENTMAP" : "", i.emissiveMap ? "#define USE_EMISSIVEMAP" : "", i.anisotropy ? "#define USE_ANISOTROPY" : "", i.anisotropyMap ? "#define USE_ANISOTROPYMAP" : "", i.clearcoatMap ? "#define USE_CLEARCOATMAP" : "", i.clearcoatRoughnessMap ? "#define USE_CLEARCOAT_ROUGHNESSMAP" : "", i.clearcoatNormalMap ? "#define USE_CLEARCOAT_NORMALMAP" : "", i.diffuseRoughnessMap ? "#define USE_DIFFUSE_ROUGHNESSMAP" : "", i.iridescenceMap ? "#define USE_IRIDESCENCEMAP" : "", i.iridescenceThicknessMap ? "#define USE_IRIDESCENCE_THICKNESSMAP" : "", i.specularMap ? "#define USE_SPECULARMAP" : "", i.specularColorMap ? "#define USE_SPECULAR_COLORMAP" : "", i.specularIntensityMap ? "#define USE_SPECULAR_INTENSITYMAP" : "", i.roughnessMap ? "#define USE_ROUGHNESSMAP" : "", i.metalnessMap ? "#define USE_METALNESSMAP" : "", i.alphaMap ? "#define USE_ALPHAMAP" : "", i.alphaHash ? "#define USE_ALPHAHASH" : "", i.transmission ? "#define USE_TRANSMISSION" : "", i.transmissionMap ? "#define USE_TRANSMISSIONMAP" : "", i.thicknessMap ? "#define USE_THICKNESSMAP" : "", i.sheenColorMap ? "#define USE_SHEEN_COLORMAP" : "", i.sheenRoughnessMap ? "#define USE_SHEEN_ROUGHNESSMAP" : "", i.mapUv ? "#define MAP_UV " + i.mapUv : "", i.alphaMapUv ? "#define ALPHAMAP_UV " + i.alphaMapUv : "", i.lightMapUv ? "#define LIGHTMAP_UV " + i.lightMapUv : "", i.aoMapUv ? "#define AOMAP_UV " + i.aoMapUv : "", i.emissiveMapUv ? "#define EMISSIVEMAP_UV " + i.emissiveMapUv : "", i.bumpMapUv ? "#define BUMPMAP_UV " + i.bumpMapUv : "", i.normalMapUv ? "#define NORMALMAP_UV " + i.normalMapUv : "", i.displacementMapUv ? "#define DISPLACEMENTMAP_UV " + i.displacementMapUv : "", i.metalnessMapUv ? "#define METALNESSMAP_UV " + i.metalnessMapUv : "", i.roughnessMapUv ? "#define ROUGHNESSMAP_UV " + i.roughnessMapUv : "", i.anisotropyMapUv ? "#define ANISOTROPYMAP_UV " + i.anisotropyMapUv : "", i.clearcoatMapUv ? "#define CLEARCOATMAP_UV " + i.clearcoatMapUv : "", i.clearcoatNormalMapUv ? "#define CLEARCOAT_NORMALMAP_UV " + i.clearcoatNormalMapUv : "", i.clearcoatRoughnessMapUv ? "#define CLEARCOAT_ROUGHNESSMAP_UV " + i.clearcoatRoughnessMapUv : "", i.diffuseRoughnessMapUv ? "#define DIFFUSE_ROUGHNESSMAP_UV " + i.diffuseRoughnessMapUv : "", i.iridescenceMapUv ? "#define IRIDESCENCEMAP_UV " + i.iridescenceMapUv : "", i.iridescenceThicknessMapUv ? "#define IRIDESCENCE_THICKNESSMAP_UV " + i.iridescenceThicknessMapUv : "", i.sheenColorMapUv ? "#define SHEEN_COLORMAP_UV " + i.sheenColorMapUv : "", i.sheenRoughnessMapUv ? "#define SHEEN_ROUGHNESSMAP_UV " + i.sheenRoughnessMapUv : "", i.specularMapUv ? "#define SPECULARMAP_UV " + i.specularMapUv : "", i.specularColorMapUv ? "#define SPECULAR_COLORMAP_UV " + i.specularColorMapUv : "", i.specularIntensityMapUv ? "#define SPECULAR_INTENSITYMAP_UV " + i.specularIntensityMapUv : "", i.transmissionMapUv ? "#define TRANSMISSIONMAP_UV " + i.transmissionMapUv : "", i.thicknessMapUv ? "#define THICKNESSMAP_UV " + i.thicknessMapUv : "", i.vertexTangents && !1 === i.flatShading ? "#define USE_TANGENT" : "", i.vertexNormals ? "#define HAS_NORMAL" : "", i.vertexColors ? "#define USE_COLOR" : "", i.vertexAlphas ? "#define USE_COLOR_ALPHA" : "", i.vertexUv1s ? "#define USE_UV1" : "", i.vertexUv2s ? "#define USE_UV2" : "", i.vertexUv3s ? "#define USE_UV3" : "", i.pointsUvs ? "#define USE_POINTS_UV" : "", i.flatShading ? "#define FLAT_SHADED" : "", i.skinning ? "#define USE_SKINNING" : "", i.morphTargets ? "#define USE_MORPHTARGETS" : "", i.morphNormals && !1 === i.flatShading ? "#define USE_MORPHNORMALS" : "", i.morphColors ? "#define USE_MORPHCOLORS" : "", i.morphTargetsCount > 0 ? "#define MORPHTARGETS_TEXTURE_STRIDE " + i.morphTextureStride : "", i.morphTargetsCount > 0 ? "#define MORPHTARGETS_COUNT " + i.morphTargetsCount : "", i.doubleSided ? "#define DOUBLE_SIDED" : "", i.flipSided ? "#define FLIP_SIDED" : "", i.shadowMapEnabled ? "#define USE_SHADOWMAP" : "", i.shadowMapEnabled ? "#define " + _ : "", i.sizeAttenuation ? "#define USE_SIZEATTENUATION" : "", i.numLightProbes > 0 ? "#define USE_LIGHT_PROBES" : "", i.logarithmicDepthBuffer ? "#define USE_LOGARITHMIC_DEPTH_BUFFER" : "", i.reversedDepthBuffer ? "#define USE_REVERSED_DEPTH_BUFFER" : "", "uniform mat4 modelMatrix;", "uniform mat4 modelViewMatrix;", "uniform mat4 projectionMatrix;", "uniform mat4 viewMatrix;", "uniform mat3 normalMatrix;", "uniform vec3 cameraPosition;", "uniform bool isOrthographic;", "#ifdef USE_INSTANCING", "	attribute mat4 instanceMatrix;", "#endif", "#ifdef USE_INSTANCING_COLOR", "	attribute vec3 instanceColor;", "#endif", "#ifdef USE_INSTANCING_MORPH", "	uniform sampler2D morphTexture;", "#endif", "attribute vec3 position;", "attribute vec3 normal;", "attribute vec2 uv;", "#ifdef USE_UV1", "	attribute vec2 uv1;", "#endif", "#ifdef USE_UV2", "	attribute vec2 uv2;", "#endif", "#ifdef USE_UV3", "	attribute vec2 uv3;", "#endif", "#ifdef USE_TANGENT", "	attribute vec4 tangent;", "#endif", "#if defined( USE_COLOR_ALPHA )", "	attribute vec4 color;", "#elif defined( USE_COLOR )", "	attribute vec3 color;", "#endif", "#ifdef USE_SKINNING", "	attribute vec4 skinIndex;", "	attribute vec4 skinWeight;", "#endif", "\n"].filter(nq).join("\n"), o = [n3(i), "#define SHADER_TYPE " + i.shaderType, "#define SHADER_NAME " + i.shaderName, S, i.useFog && i.fog ? "#define USE_FOG" : "", i.useFog && i.fogExp2 ? "#define FOG_EXP2" : "", i.alphaToCoverage ? "#define ALPHA_TO_COVERAGE" : "", i.map ? "#define USE_MAP" : "", i.matcap ? "#define USE_MATCAP" : "", i.envMap ? "#define USE_ENVMAP" : "", i.envMap ? "#define " + y : "", i.envMap ? "#define " + b : "", i.envMap ? "#define " + M : "", i.envMapPMREM ? "#define ENVMAP_MAX_LOD " + i.envMapMaxLod + ".0" : "", i.envMapPMREM ? "#define ENVMAP_SIZE " + i.envMapSize + ".0" : "", i.lightMap ? "#define USE_LIGHTMAP" : "", i.aoMap ? "#define USE_AOMAP" : "", i.bumpMap ? "#define USE_BUMPMAP" : "", i.normalMap ? "#define USE_NORMALMAP" : "", i.normalMapObjectSpace ? "#define USE_NORMALMAP_OBJECTSPACE" : "", i.normalMapTangentSpace ? "#define USE_NORMALMAP_TANGENTSPACE" : "", i.packedNormalMap ? "#define USE_PACKED_NORMALMAP" : "", i.emissiveMap ? "#define USE_EMISSIVEMAP" : "", i.anisotropy ? "#define USE_ANISOTROPY" : "", i.anisotropyMap ? "#define USE_ANISOTROPYMAP" : "", i.clearcoat ? "#define USE_CLEARCOAT" : "", i.clearcoatMap ? "#define USE_CLEARCOATMAP" : "", i.clearcoatRoughnessMap ? "#define USE_CLEARCOAT_ROUGHNESSMAP" : "", i.clearcoatNormalMap ? "#define USE_CLEARCOAT_NORMALMAP" : "", i.diffuseRoughness ? "#define USE_DIFFUSE_ROUGHNESS" : "", i.diffuseRoughnessMap ? "#define USE_DIFFUSE_ROUGHNESSMAP" : "", i.dispersion ? "#define USE_DISPERSION" : "", i.retroreflection ? "#define USE_RETROREFLECTION" : "", i.iridescence ? "#define USE_IRIDESCENCE" : "", i.iridescenceMap ? "#define USE_IRIDESCENCEMAP" : "", i.iridescenceThicknessMap ? "#define USE_IRIDESCENCE_THICKNESSMAP" : "", i.specularMap ? "#define USE_SPECULARMAP" : "", i.specularColorMap ? "#define USE_SPECULAR_COLORMAP" : "", i.specularIntensityMap ? "#define USE_SPECULAR_INTENSITYMAP" : "", i.roughnessMap ? "#define USE_ROUGHNESSMAP" : "", i.metalnessMap ? "#define USE_METALNESSMAP" : "", i.alphaMap ? "#define USE_ALPHAMAP" : "", i.alphaTest ? "#define USE_ALPHATEST" : "", i.alphaHash ? "#define USE_ALPHAHASH" : "", i.sheen ? "#define USE_SHEEN" : "", i.sheenColorMap ? "#define USE_SHEEN_COLORMAP" : "", i.sheenRoughnessMap ? "#define USE_SHEEN_ROUGHNESSMAP" : "", i.transmission ? "#define USE_TRANSMISSION" : "", i.transmissionMap ? "#define USE_TRANSMISSIONMAP" : "", i.thicknessMap ? "#define USE_THICKNESSMAP" : "", i.vertexTangents && !1 === i.flatShading ? "#define USE_TANGENT" : "", i.vertexColors || i.instancingColor ? "#define USE_COLOR" : "", i.vertexAlphas || i.batchingColor ? "#define USE_COLOR_ALPHA" : "", i.vertexUv1s ? "#define USE_UV1" : "", i.vertexUv2s ? "#define USE_UV2" : "", i.vertexUv3s ? "#define USE_UV3" : "", i.pointsUvs ? "#define USE_POINTS_UV" : "", i.gradientMap ? "#define USE_GRADIENTMAP" : "", i.flatShading ? "#define FLAT_SHADED" : "", i.doubleSided ? "#define DOUBLE_SIDED" : "", i.flipSided ? "#define FLIP_SIDED" : "", i.shadowMapEnabled ? "#define USE_SHADOWMAP" : "", i.shadowMapEnabled ? "#define " + _ : "", i.premultipliedAlpha ? "#define PREMULTIPLIED_ALPHA" : "", i.numLightProbes > 0 ? "#define USE_LIGHT_PROBES" : "", i.decodeVideoTexture ? "#define DECODE_VIDEO_TEXTURE" : "", i.decodeVideoTextureEmissive ? "#define DECODE_VIDEO_TEXTURE_EMISSIVE" : "", i.logarithmicDepthBuffer ? "#define USE_LOGARITHMIC_DEPTH_BUFFER" : "", i.reversedDepthBuffer ? "#define USE_REVERSED_DEPTH_BUFFER" : "", "uniform mat4 viewMatrix;", "uniform vec3 cameraPosition;", "uniform bool isOrthographic;", 0 !== i.toneMapping ? "#define TONE_MAPPING" : "", 0 !== i.toneMapping ? rx.tonemapping_pars_fragment : "", 0 !== i.toneMapping ? (n = "toneMapping", void 0 === (e = nX[a = i.toneMapping]) ? (v("WebGLProgram: Unsupported toneMapping:", a), "vec3 " + n + "( vec3 color ) { return LinearToneMapping( color ); }") : "vec3 " + n + "( vec3 color ) { return " + e + "ToneMapping( color ); }") : "", i.dithering ? "#define DITHERING" : "", i.opaque ? "#define OPAQUE" : "", rx.colorspace_pars_fragment, (t = function (e) {
      F._getMatrix(nV, F.workingColorSpace, e);
      let t = `mat3( ${nV.elements.map(e => e.toFixed(4))} )`;
      switch (F.getTransfer(e)) {
        case h:
          return [t, "LinearTransferOETF"];
        case c:
          return [t, "sRGBTransferOETF"];
        default:
          return v("WebGLProgram: Unsupported color space: ", e), [t, "LinearTransferOETF"];
      }
    }(i.outputColorSpace), `vec4 linearToOutputTexel( vec4 value ) {
	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );
}`), (F.getLuminanceCoefficients(n$), r = n$.x.toFixed(4), l = n$.y.toFixed(4), u = n$.z.toFixed(4), `float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( ${r}, ${l}, ${u} );
	return dot( weights, rgb );
}`), i.useDepthPacking ? "#define DEPTH_PACKING " + i.depthPacking : "", "\n"].filter(nq).join("\n");
  }
  m = nZ(m = nY(m = nJ(m), i), i), g = nZ(g = nY(g = nJ(g), i), i), m = n1(m), g = n1(g), !0 !== i.isRawShaderMaterial && (T = "#version 300 es\n", s = [w, "#define attribute in\n#define varying out\n#define texture2D texture"].join("\n") + "\n" + s, o = ["#define varying in", i.glslVersion === d ? "" : "layout(location = 0) out highp vec4 pc_fragColor;", i.glslVersion === d ? "" : "#define gl_FragColor pc_fragColor", "#define gl_FragDepthEXT gl_FragDepth\n#define texture2D texture\n#define textureCube texture\n#define texture2DProj textureProj\n#define texture2DLodEXT textureLod\n#define texture2DProjLodEXT textureProjLod\n#define textureCubeLodEXT textureLod\n#define texture2DGradEXT textureGrad\n#define texture2DProjGradEXT textureProjGrad\n#define textureCubeGradEXT textureGrad"].join("\n") + "\n" + o);
  let A = T + s + m,
    C = T + o + g,
    R = nG(p, p.VERTEX_SHADER, A),
    N = nG(p, p.FRAGMENT_SHADER, C);
  function P(t) {
    if (e.debug.checkShaderErrors) {
      let i = p.getProgramInfoLog(E) || "",
        r = p.getShaderInfoLog(R) || "",
        n = p.getShaderInfoLog(N) || "",
        a = i.trim(),
        l = r.trim(),
        u = n.trim(),
        h = !0,
        c = !0;
      if (!1 === p.getProgramParameter(E, p.LINK_STATUS)) {
        if (h = !1, "function" == typeof e.debug.onShaderError) e.debug.onShaderError(p, E, R, N);else {
          let e = nW(p, R, "vertex"),
            i = nW(p, N, "fragment");
          x("WebGLProgram: Shader Error " + p.getError() + " - VALIDATE_STATUS " + p.getProgramParameter(E, p.VALIDATE_STATUS) + "\n\nMaterial Name: " + t.name + "\nMaterial Type: " + t.type + "\n\nProgram Info Log: " + a + "\n" + e + "\n" + i);
        }
      } else "" !== a ? v("WebGLProgram: Program Info Log:", a) : ("" === l || "" === u) && (c = !1);
      c && (t.diagnostics = {
        runnable: h,
        programLog: a,
        vertexShader: {
          log: l,
          prefix: s
        },
        fragmentShader: {
          log: u,
          prefix: o
        }
      });
    }
    p.deleteShader(R), p.deleteShader(N), l = new nj(p, E), u = function (e, t) {
      let i = {},
        r = e.getProgramParameter(t, e.ACTIVE_ATTRIBUTES);
      for (let n = 0; n < r; n++) {
        let r = e.getActiveAttrib(t, n),
          a = r.name,
          s = 1;
        r.type === e.FLOAT_MAT2 && (s = 2), r.type === e.FLOAT_MAT3 && (s = 3), r.type === e.FLOAT_MAT4 && (s = 4), i[a] = {
          type: r.type,
          location: e.getAttribLocation(t, a),
          locationSize: s
        };
      }
      return i;
    }(p, E);
  }
  p.attachShader(E, R), p.attachShader(E, N), void 0 !== i.index0AttributeName ? p.bindAttribLocation(E, 0, i.index0AttributeName) : !0 === i.hasPositionAttribute && p.bindAttribLocation(E, 0, "position"), p.linkProgram(E), this.getUniforms = function () {
    return void 0 === l && P(this), l;
  }, this.getAttributes = function () {
    return void 0 === u && P(this), u;
  };
  let L = !1 === i.rendererExtensionParallelShaderCompile;
  return this.isReady = function () {
    return !1 === L && (L = p.getProgramParameter(E, 37297)), L;
  }, this.destroy = function () {
    r.releaseStatesOfProgram(this), p.deleteProgram(E), this.program = void 0;
  }, this.type = i.shaderType, this.name = i.shaderName, this.id = nH++, this.cacheKey = t, this.usedTimes = 1, this.program = E, this.vertexShader = R, this.fragmentShader = N, this;
}
let n9 = 0;
class n7 {
  constructor() {
    this.shaderCache = new Map(), this.materialCache = new Map();
  }
  update(e, t, i) {
    let r = this._getShaderCacheForMaterial(e);
    return !1 === r.has(t) && (r.add(t), t.usedTimes++), !1 === r.has(i) && (r.add(i), i.usedTimes++), this;
  }
  remove(e) {
    for (let t of this.materialCache.get(e)) t.usedTimes--, 0 === t.usedTimes && this.shaderCache.delete(t.code);
    return this.materialCache.delete(e), this;
  }
  getVertexShaderStage(e) {
    return this._getShaderStage(e.vertexShader);
  }
  getFragmentShaderStage(e) {
    return this._getShaderStage(e.fragmentShader);
  }
  dispose() {
    this.shaderCache.clear(), this.materialCache.clear();
  }
  _getShaderCacheForMaterial(e) {
    let t = this.materialCache,
      i = t.get(e);
    return void 0 === i && (i = new Set(), t.set(e, i)), i;
  }
  _getShaderStage(e) {
    let t = this.shaderCache,
      i = t.get(e);
    return void 0 === i && (i = new ae(e), t.set(e, i)), i;
  }
}
class ae {
  constructor(e) {
    this.id = n9++, this.code = e, this.usedTimes = 0;
  }
}
function at(e, t, i, r, n, a) {
  let s = new el(),
    o = new n7(),
    l = new Set(),
    u = [],
    h = new Map(),
    d = r.logarithmicDepthBuffer,
    p = {
      MeshDepthMaterial: "depth",
      MeshDistanceMaterial: "distance",
      MeshNormalMaterial: "normal",
      MeshBasicMaterial: "basic",
      MeshLambertMaterial: "lambert",
      MeshPhongMaterial: "phong",
      MeshToonMaterial: "toon",
      MeshStandardMaterial: "physical",
      MeshPhysicalMaterial: "physical",
      MeshMatcapMaterial: "matcap",
      LineBasicMaterial: "basic",
      LineDashedMaterial: "dashed",
      PointsMaterial: "points",
      ShadowMaterial: "shadow",
      SpriteMaterial: "sprite"
    };
  function f(e) {
    return (l.add(e), 0 === e) ? "uv" : `uv${e}`;
  }
  return {
    getParameters: function (n, s, u, h, m, g) {
      var x;
      let _,
        y,
        b,
        M,
        w = h.fog,
        S = m.geometry,
        E = n.isMeshStandardMaterial || n.isMeshLambertMaterial || n.isMeshPhongMaterial ? h.environment : null,
        T = n.isMeshStandardMaterial || n.isMeshLambertMaterial && !n.envMap || n.isMeshPhongMaterial && !n.envMap,
        A = t.get(n.envMap || E, T),
        C = p[n.type],
        R = r.precision;
      null !== n.precision && (R = r.getMaxPrecision(n.precision)) !== n.precision && v("WebGLProgram.getParameters:", n.precision, "not supported, using", R, "instead.");
      let N = S.morphAttributes.position || S.morphAttributes.normal || S.morphAttributes.color,
        P = void 0 !== N ? N.length : 0,
        L = 0;
      if (void 0 !== S.morphAttributes.position && (L = 1), void 0 !== S.morphAttributes.normal && (L = 2), void 0 !== S.morphAttributes.color && (L = 3), C) {
        let e = ry[C];
        _ = e.vertexShader, y = e.fragmentShader;
      } else {
        _ = n.vertexShader, y = n.fragmentShader;
        let e = o.getVertexShaderStage(n),
          t = o.getFragmentShaderStage(n);
        o.update(n, e, t), b = e.id, M = t.id;
      }
      let D = e.getRenderTarget(),
        I = e.state.buffers.depth.getReversed(),
        U = !0 === m.isInstancedMesh,
        k = !0 === m.isBatchedMesh,
        O = !!n.map,
        B = !!n.matcap,
        z = !!A,
        j = z && !0 === A.isPMREMTexture,
        G = !!n.aoMap,
        H = !!n.lightMap,
        V = !!n.bumpMap && !1 === n.wireframe,
        W = !!n.normalMap,
        X = !!n.displacementMap,
        $ = !!n.emissiveMap,
        q = !!n.metalnessMap,
        Y = !!n.roughnessMap,
        Z = n.anisotropy > 0,
        K = n.clearcoat > 0,
        J = n.diffuseRoughness > 0,
        Q = n.dispersion > 0,
        ee = n.retroreflectivity > 0,
        et = n.iridescence > 0,
        ei = n.sheen > 0,
        er = n.transmission > 0,
        en = Z && !!n.anisotropyMap,
        ea = K && !!n.clearcoatMap,
        es = K && !!n.clearcoatNormalMap,
        eo = K && !!n.clearcoatRoughnessMap,
        el = J && !!n.diffuseRoughnessMap,
        eu = et && !!n.iridescenceMap,
        eh = et && !!n.iridescenceThicknessMap,
        ec = ei && !!n.sheenColorMap,
        ed = ei && !!n.sheenRoughnessMap,
        ep = !!n.specularMap,
        ef = !!n.specularColorMap,
        em = !!n.specularIntensityMap,
        eg = er && !!n.transmissionMap,
        ev = er && !!n.thicknessMap,
        ex = !!n.gradientMap,
        e_ = !!n.alphaMap,
        ey = n.alphaTest > 0,
        eb = !!n.alphaHash,
        eM = !!n.extensions,
        ew = 0;
      n.toneMapped && (null === D || !0 === D.isXRRenderTarget) && (ew = e.toneMapping);
      let eS = j ? A.isCompressedCubeTexture ? A.image[0].mipmaps : A.mipmaps : null,
        eE = {
          shaderID: C,
          shaderType: n.type,
          shaderName: n.name,
          vertexShader: _,
          fragmentShader: y,
          defines: n.defines,
          customVertexShaderID: b,
          customFragmentShaderID: M,
          isRawShaderMaterial: !0 === n.isRawShaderMaterial,
          glslVersion: n.glslVersion,
          precision: R,
          batching: k,
          batchingColor: k && null !== m._colorsTexture,
          instancing: U,
          instancingColor: U && null !== m.instanceColor,
          instancingMorph: U && null !== m.morphTexture,
          outputColorSpace: null === D ? e.outputColorSpace : !0 === D.isXRRenderTarget ? D.texture.colorSpace : F.workingColorSpace,
          alphaToCoverage: !!n.alphaToCoverage,
          map: O,
          matcap: B,
          envMap: z,
          envMapMode: z && A.mapping,
          envMapPMREM: j,
          envMapMaxLod: j ? eS.length - 1 : null,
          envMapSize: j ? eS[0].width : null,
          aoMap: G,
          lightMap: H,
          bumpMap: V,
          normalMap: W,
          displacementMap: X,
          emissiveMap: $,
          normalMapObjectSpace: W && 1 === n.normalMapType,
          normalMapTangentSpace: W && 0 === n.normalMapType,
          packedNormalMap: W && 0 === n.normalMapType && (1030 === (x = n.normalMap.format) || 37490 === x || 36285 === x),
          metalnessMap: q,
          roughnessMap: Y,
          anisotropy: Z,
          anisotropyMap: en,
          clearcoat: K,
          clearcoatMap: ea,
          clearcoatNormalMap: es,
          clearcoatRoughnessMap: eo,
          diffuseRoughness: J,
          diffuseRoughnessMap: el,
          dispersion: Q,
          retroreflection: ee,
          iridescence: et,
          iridescenceMap: eu,
          iridescenceThicknessMap: eh,
          sheen: ei,
          sheenColorMap: ec,
          sheenRoughnessMap: ed,
          specularMap: ep,
          specularColorMap: ef,
          specularIntensityMap: em,
          transmission: er,
          transmissionMap: eg,
          thicknessMap: ev,
          gradientMap: ex,
          opaque: !1 === n.transparent && 1 === n.blending && !1 === n.alphaToCoverage,
          alphaMap: e_,
          alphaTest: ey,
          alphaHash: eb,
          combine: n.combine,
          mapUv: O && f(n.map.channel),
          aoMapUv: G && f(n.aoMap.channel),
          lightMapUv: H && f(n.lightMap.channel),
          bumpMapUv: V && f(n.bumpMap.channel),
          normalMapUv: W && f(n.normalMap.channel),
          displacementMapUv: X && f(n.displacementMap.channel),
          emissiveMapUv: $ && f(n.emissiveMap.channel),
          metalnessMapUv: q && f(n.metalnessMap.channel),
          roughnessMapUv: Y && f(n.roughnessMap.channel),
          anisotropyMapUv: en && f(n.anisotropyMap.channel),
          clearcoatMapUv: ea && f(n.clearcoatMap.channel),
          clearcoatNormalMapUv: es && f(n.clearcoatNormalMap.channel),
          clearcoatRoughnessMapUv: eo && f(n.clearcoatRoughnessMap.channel),
          diffuseRoughnessMapUv: el && f(n.diffuseRoughnessMap.channel),
          iridescenceMapUv: eu && f(n.iridescenceMap.channel),
          iridescenceThicknessMapUv: eh && f(n.iridescenceThicknessMap.channel),
          sheenColorMapUv: ec && f(n.sheenColorMap.channel),
          sheenRoughnessMapUv: ed && f(n.sheenRoughnessMap.channel),
          specularMapUv: ep && f(n.specularMap.channel),
          specularColorMapUv: ef && f(n.specularColorMap.channel),
          specularIntensityMapUv: em && f(n.specularIntensityMap.channel),
          transmissionMapUv: eg && f(n.transmissionMap.channel),
          thicknessMapUv: ev && f(n.thicknessMap.channel),
          alphaMapUv: e_ && f(n.alphaMap.channel),
          vertexTangents: !!S.attributes.tangent && (W || Z),
          vertexNormals: !!S.attributes.normal,
          vertexColors: n.vertexColors,
          vertexAlphas: !0 === n.vertexColors && !!S.attributes.color && 4 === S.attributes.color.itemSize,
          pointsUvs: !0 === m.isPoints && !!S.attributes.uv && (O || e_),
          fog: !!w,
          useFog: !0 === n.fog,
          fogExp2: !!w && w.isFogExp2,
          flatShading: !1 === n.wireframe && (!0 === n.flatShading || void 0 === S.attributes.normal && !1 === W && (n.isMeshLambertMaterial || n.isMeshPhongMaterial || n.isMeshStandardMaterial || n.isMeshPhysicalMaterial)),
          sizeAttenuation: !0 === n.sizeAttenuation,
          logarithmicDepthBuffer: d,
          reversedDepthBuffer: I,
          skinning: !0 === m.isSkinnedMesh,
          hasPositionAttribute: void 0 !== S.attributes.position,
          morphTargets: void 0 !== S.morphAttributes.position,
          morphNormals: void 0 !== S.morphAttributes.normal,
          morphColors: void 0 !== S.morphAttributes.color,
          morphTargetsCount: P,
          morphTextureStride: L,
          numSunLights: s.sun.length,
          numDirLights: s.directional.length,
          numPointLights: s.point.length,
          numSpotLights: s.spot.length,
          numSpotLightMaps: s.spotLightMap.length,
          numRectAreaLights: s.rectArea.length,
          numHemiLights: s.hemi.length,
          numSunLightShadows: s.sunShadowMap.length,
          numDirLightShadows: s.directionalShadowMap.length,
          numPointLightShadows: s.pointShadowMap.length,
          numSpotLightShadows: s.spotShadowMap.length,
          numSpotLightShadowsWithMaps: s.numSpotLightShadowsWithMaps,
          numLightProbes: s.numLightProbes,
          numLightProbeGrids: g.filter(e => null !== e.texture).length,
          numClippingPlanes: a.numPlanes,
          numClipIntersection: a.numIntersection,
          dithering: n.dithering,
          shadowMapEnabled: e.shadowMap.enabled && u.length > 0,
          shadowMapType: e.shadowMap.type,
          toneMapping: ew,
          decodeVideoTexture: O && !0 === n.map.isVideoTexture && F.getTransfer(n.map.colorSpace) === c,
          decodeVideoTextureEmissive: $ && !0 === n.emissiveMap.isVideoTexture && F.getTransfer(n.emissiveMap.colorSpace) === c,
          premultipliedAlpha: n.premultipliedAlpha,
          doubleSided: 2 === n.side,
          flipSided: 1 === n.side,
          useDepthPacking: n.depthPacking >= 0,
          depthPacking: n.depthPacking || 0,
          index0AttributeName: n.index0AttributeName,
          extensionClipCullDistance: eM && !0 === n.extensions.clipCullDistance && i.has("WEBGL_clip_cull_distance"),
          extensionMultiDraw: (eM && !0 === n.extensions.multiDraw || k) && i.has("WEBGL_multi_draw"),
          rendererExtensionParallelShaderCompile: i.has("KHR_parallel_shader_compile"),
          customProgramCacheKey: n.customProgramCacheKey()
        };
      return eE.vertexUv1s = l.has(1), eE.vertexUv2s = l.has(2), eE.vertexUv3s = l.has(3), l.clear(), eE;
    },
    getProgramCacheKey: function (t) {
      var i, r, n, a;
      let o = [];
      if (t.shaderID ? o.push(t.shaderID) : (o.push(t.customVertexShaderID), o.push(t.customFragmentShaderID)), void 0 !== t.defines) for (let e in t.defines) o.push(e), o.push(t.defines[e]);
      return !1 === t.isRawShaderMaterial && (i = o, r = t, i.push(r.precision), i.push(r.outputColorSpace), i.push(r.envMapMode), i.push(r.envMapPMREM), i.push(r.envMapMaxLod), i.push(r.envMapSize), i.push(r.mapUv), i.push(r.alphaMapUv), i.push(r.lightMapUv), i.push(r.aoMapUv), i.push(r.bumpMapUv), i.push(r.normalMapUv), i.push(r.displacementMapUv), i.push(r.emissiveMapUv), i.push(r.metalnessMapUv), i.push(r.roughnessMapUv), i.push(r.anisotropyMapUv), i.push(r.clearcoatMapUv), i.push(r.clearcoatNormalMapUv), i.push(r.clearcoatRoughnessMapUv), i.push(r.diffuseRoughnessMapUv), i.push(r.iridescenceMapUv), i.push(r.iridescenceThicknessMapUv), i.push(r.sheenColorMapUv), i.push(r.sheenRoughnessMapUv), i.push(r.specularMapUv), i.push(r.specularColorMapUv), i.push(r.specularIntensityMapUv), i.push(r.transmissionMapUv), i.push(r.thicknessMapUv), i.push(r.combine), i.push(r.fogExp2), i.push(r.sizeAttenuation), i.push(r.morphTargetsCount), i.push(r.numSunLights), i.push(r.numDirLights), i.push(r.numPointLights), i.push(r.numSpotLights), i.push(r.numSpotLightMaps), i.push(r.numHemiLights), i.push(r.numRectAreaLights), i.push(r.numSunLightShadows), i.push(r.numDirLightShadows), i.push(r.numPointLightShadows), i.push(r.numSpotLightShadows), i.push(r.numSpotLightShadowsWithMaps), i.push(r.numLightProbes), i.push(r.numLightProbeGrids), i.push(r.shadowMapType), i.push(r.toneMapping), i.push(r.numClippingPlanes), i.push(r.numClipIntersection), i.push(r.depthPacking), n = o, a = t, s.disableAll(), a.instancing && s.enable(0), a.instancingColor && s.enable(1), a.instancingMorph && s.enable(2), a.matcap && s.enable(3), a.envMap && s.enable(4), a.normalMapObjectSpace && s.enable(5), a.normalMapTangentSpace && s.enable(6), a.clearcoat && s.enable(7), a.iridescence && s.enable(8), a.alphaTest && s.enable(9), a.vertexColors && s.enable(10), a.vertexAlphas && s.enable(11), a.vertexUv1s && s.enable(12), a.vertexUv2s && s.enable(13), a.vertexUv3s && s.enable(14), a.vertexTangents && s.enable(15), a.anisotropy && s.enable(16), a.alphaHash && s.enable(17), a.batching && s.enable(18), a.dispersion && s.enable(19), a.retroreflection && s.enable(24), a.diffuseRoughness && s.enable(25), a.batchingColor && s.enable(20), a.gradientMap && s.enable(21), a.packedNormalMap && s.enable(22), a.vertexNormals && s.enable(23), n.push(s.mask), s.disableAll(), a.fog && s.enable(0), a.useFog && s.enable(1), a.flatShading && s.enable(2), a.logarithmicDepthBuffer && s.enable(3), a.reversedDepthBuffer && s.enable(4), a.skinning && s.enable(5), a.morphTargets && s.enable(6), a.morphNormals && s.enable(7), a.morphColors && s.enable(8), a.premultipliedAlpha && s.enable(9), a.shadowMapEnabled && s.enable(10), a.doubleSided && s.enable(11), a.flipSided && s.enable(12), a.useDepthPacking && s.enable(13), a.dithering && s.enable(14), a.transmission && s.enable(15), a.sheen && s.enable(16), a.opaque && s.enable(17), a.pointsUvs && s.enable(18), a.decodeVideoTexture && s.enable(19), a.decodeVideoTextureEmissive && s.enable(20), a.alphaToCoverage && s.enable(21), a.numLightProbeGrids > 0 && s.enable(22), a.hasPositionAttribute && s.enable(23), n.push(s.mask), o.push(e.outputColorSpace)), o.push(t.customProgramCacheKey), o.join();
    },
    getUniforms: function (e) {
      let t,
        i = p[e.type];
      return t = i ? iF(ry[i].uniforms) : e.uniforms;
    },
    acquireProgram: function (t, i) {
      let r = h.get(i);
      return void 0 !== r ? ++r.usedTimes : (r = new n8(e, i, t, n), u.push(r), h.set(i, r)), r;
    },
    releaseProgram: function (e) {
      if (0 == --e.usedTimes) {
        let t = u.indexOf(e);
        u[t] = u[u.length - 1], u.pop(), h.delete(e.cacheKey), e.destroy();
      }
    },
    releaseShaderCache: function (e) {
      o.remove(e);
    },
    programs: u,
    dispose: function () {
      o.dispose();
    }
  };
}
function ai() {
  let e = new WeakMap();
  return {
    has: function (t) {
      return e.has(t);
    },
    get: function (t) {
      let i = e.get(t);
      return void 0 === i && (i = {}, e.set(t, i)), i;
    },
    remove: function (t) {
      e.delete(t);
    },
    update: function (t, i, r) {
      e.get(t)[i] = r;
    },
    dispose: function () {
      e = new WeakMap();
    }
  };
}
function ar(e, t) {
  if (e.groupOrder !== t.groupOrder) return e.groupOrder - t.groupOrder;
  if (e.renderOrder !== t.renderOrder) return e.renderOrder - t.renderOrder;
  if (e.material.id !== t.material.id) return e.material.id - t.material.id;
  if (e.materialVariant !== t.materialVariant) return e.materialVariant - t.materialVariant;
  if (e.z !== t.z) return e.z - t.z;else return e.id - t.id;
}
function an(e, t) {
  return e.groupOrder !== t.groupOrder ? e.groupOrder - t.groupOrder : e.renderOrder !== t.renderOrder ? e.renderOrder - t.renderOrder : e.z !== t.z ? t.z - e.z : e.id - t.id;
}
function aa() {
  let e = [],
    t = 0,
    i = [],
    r = [],
    n = [];
  function a(e) {
    let t = 0;
    return e.isInstancedMesh && (t += 2), e.isSkinnedMesh && (t += 1), t;
  }
  function s(i, r, n, s, o, l) {
    let u = e[t];
    return void 0 === u ? (u = {
      id: i.id,
      object: i,
      geometry: r,
      material: n,
      materialVariant: a(i),
      groupOrder: s,
      renderOrder: i.renderOrder,
      z: o,
      group: l
    }, e[t] = u) : (u.id = i.id, u.object = i, u.geometry = r, u.material = n, u.materialVariant = a(i), u.groupOrder = s, u.renderOrder = i.renderOrder, u.z = o, u.group = l), t++, u;
  }
  return {
    opaque: i,
    transmissive: r,
    transparent: n,
    init: function () {
      t = 0, i.length = 0, r.length = 0, n.length = 0;
    },
    push: function (e, t, a, o, l, u, h) {
      !0 === h.reversedDepth && (l = -l);
      let c = s(e, t, a, o, l, u);
      a.transmission > 0 ? r.push(c) : !0 === a.transparent ? n.push(c) : i.push(c);
    },
    unshift: function (e, t, a, o, l, u) {
      let h = s(e, t, a, o, l, u);
      a.transmission > 0 ? r.unshift(h) : !0 === a.transparent ? n.unshift(h) : i.unshift(h);
    },
    finish: function () {
      for (let i = t, r = e.length; i < r; i++) {
        let t = e[i];
        if (null === t.id) break;
        t.id = null, t.object = null, t.geometry = null, t.material = null, t.group = null;
      }
    },
    sort: function (e, t) {
      i.length > 1 && i.sort(e || ar), r.length > 1 && r.sort(t || an), n.length > 1 && n.sort(t || an);
    }
  };
}
function as() {
  let e = new WeakMap();
  return {
    get: function (t, i) {
      let r,
        n = e.get(t);
      return void 0 === n ? (r = new aa(), e.set(t, [r])) : i >= n.length ? (r = new aa(), n.push(r)) : r = n[i], r;
    },
    dispose: function () {
      e = new WeakMap();
    }
  };
}
function ao() {
  let e = {};
  return {
    get: function (t) {
      let i;
      if (void 0 !== e[t.id]) return e[t.id];
      switch (t.type) {
        case "SunLight":
        case "DirectionalLight":
          i = {
            direction: new N(),
            color: new eL()
          };
          break;
        case "SpotLight":
          i = {
            position: new N(),
            direction: new N(),
            color: new eL(),
            distance: 0,
            coneCos: 0,
            penumbraCos: 0,
            decay: 0
          };
          break;
        case "PointLight":
          i = {
            position: new N(),
            color: new eL(),
            distance: 0,
            decay: 0
          };
          break;
        case "HemisphereLight":
          i = {
            direction: new N(),
            skyColor: new eL(),
            groundColor: new eL()
          };
          break;
        case "RectAreaLight":
          i = {
            color: new eL(),
            position: new N(),
            halfWidth: new N(),
            halfHeight: new N()
          };
      }
      return e[t.id] = i, i;
    }
  };
}
let al = 0;
function au(e, t) {
  return 2 * !!t.castShadow - 2 * !!e.castShadow + +!!t.map - !!e.map;
}
function ah(e) {
  let t,
    i = new ao(),
    r = (t = {}, {
      get: function (e) {
        let i;
        if (void 0 !== t[e.id]) return t[e.id];
        switch (e.type) {
          case "SunLight":
          case "DirectionalLight":
          case "SpotLight":
            i = {
              shadowIntensity: 1,
              shadowBias: 0,
              shadowNormalBias: 0,
              shadowRadius: 1,
              shadowMapSize: new C()
            };
            break;
          case "PointLight":
            i = {
              shadowIntensity: 1,
              shadowBias: 0,
              shadowNormalBias: 0,
              shadowRadius: 1,
              shadowMapSize: new C(),
              shadowCameraNear: 1,
              shadowCameraFar: 1e3
            };
        }
        return t[e.id] = i, i;
      }
    }),
    n = {
      version: 0,
      hash: {
        sunLength: -1,
        directionalLength: -1,
        pointLength: -1,
        spotLength: -1,
        rectAreaLength: -1,
        hemiLength: -1,
        numSunShadows: -1,
        numDirectionalShadows: -1,
        numPointShadows: -1,
        numSpotShadows: -1,
        numSpotMaps: -1,
        numLightProbes: -1
      },
      ambient: [0, 0, 0],
      probe: [],
      sun: [],
      sunShadow: [],
      sunShadowMap: [],
      sunShadowMatrix: [],
      sunShadowCascade: [],
      directional: [],
      directionalShadow: [],
      directionalShadowMap: [],
      directionalShadowMatrix: [],
      spot: [],
      spotLightMap: [],
      spotShadow: [],
      spotShadowMap: [],
      spotLightMatrix: [],
      rectArea: [],
      rectAreaLTC1: null,
      rectAreaLTC2: null,
      point: [],
      pointShadow: [],
      pointShadowMap: [],
      pointShadowMatrix: [],
      hemi: [],
      numSpotLightShadowsWithMaps: 0,
      numLightProbes: 0
    };
  for (let e = 0; e < 9; e++) n.probe.push(new N());
  let a = new N(),
    s = new K(),
    o = new K();
  return {
    setup: function (t) {
      let a = 0,
        s = 0,
        o = 0;
      for (let e = 0; e < 9; e++) n.probe[e].set(0, 0, 0);
      let l = 0,
        u = 0,
        h = 0,
        c = 0,
        d = 0,
        p = 0,
        f = 0,
        m = 0,
        g = 0,
        v = 0,
        x = 0,
        _ = 0,
        y = 0,
        b = 0;
      t.sort(au);
      for (let e = 0, M = t.length; e < M; e++) {
        let M = t[e],
          w = M.color,
          S = M.intensity,
          E = M.distance,
          T = null;
        if (M.shadow && M.shadow.map && (T = 1030 === M.shadow.map.texture.format ? M.shadow.map.texture : M.shadow.map.depthTexture || M.shadow.map.texture), M.isAmbientLight) a += w.r * S, s += w.g * S, o += w.b * S;else if (M.isLightProbe) {
          for (let e = 0; e < 9; e++) n.probe[e].addScaledVector(M.sh.coefficients[e], S);
          b++;
        } else if (M.isSunLight) {
          let e = i.get(M);
          if (e.color.copy(M.color).multiplyScalar(M.intensity), M.castShadow) {
            let e = M.shadow,
              t = r.get(M);
            t.shadowIntensity = e.intensity, t.shadowBias = e.bias, t.shadowNormalBias = e.normalBias, t.shadowRadius = e.radius, t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()), n.sunShadow[u] = t, n.sunShadowMap[u] = T;
            let i = e.getViewportCount();
            for (let t = 0; t < i; t++) n.sunShadowMatrix[h + t] = e.getMatrix(t), n.sunShadowCascade[h + t] = e._cascadeData[t];
            h += i, u++;
          }
          n.sun[l] = e, l++;
        } else if (M.isDirectionalLight) {
          let e = i.get(M);
          if (e.color.copy(M.color).multiplyScalar(M.intensity), M.castShadow) {
            let e = M.shadow,
              t = r.get(M);
            t.shadowIntensity = e.intensity, t.shadowBias = e.bias, t.shadowNormalBias = e.normalBias, t.shadowRadius = e.radius, t.shadowMapSize = e.mapSize, n.directionalShadow[c] = t, n.directionalShadowMap[c] = T, n.directionalShadowMatrix[c] = M.shadow.matrix, g++;
          }
          n.directional[c] = e, c++;
        } else if (M.isSpotLight) {
          let e = i.get(M);
          e.position.setFromMatrixPosition(M.matrixWorld), e.color.copy(w).multiplyScalar(S), e.distance = E, e.coneCos = Math.cos(M.angle), e.penumbraCos = Math.cos(M.angle * (1 - M.penumbra)), e.decay = M.decay, n.spot[p] = e;
          let t = M.shadow;
          if (M.map && (n.spotLightMap[_] = M.map, _++, t.updateMatrices(M), M.castShadow && y++), n.spotLightMatrix[p] = t.matrix, M.castShadow) {
            let e = r.get(M);
            e.shadowIntensity = t.intensity, e.shadowBias = t.bias, e.shadowNormalBias = t.normalBias, e.shadowRadius = t.radius, e.shadowMapSize = t.mapSize, n.spotShadow[p] = e, n.spotShadowMap[p] = T, x++;
          }
          p++;
        } else if (M.isRectAreaLight) {
          let e = i.get(M);
          e.color.copy(w).multiplyScalar(S), e.halfWidth.set(.5 * M.width, 0, 0), e.halfHeight.set(0, .5 * M.height, 0), n.rectArea[f] = e, f++;
        } else if (M.isPointLight) {
          let e = i.get(M);
          if (e.color.copy(M.color).multiplyScalar(M.intensity), e.distance = M.distance, e.decay = M.decay, M.castShadow) {
            let e = M.shadow,
              t = r.get(M);
            t.shadowIntensity = e.intensity, t.shadowBias = e.bias, t.shadowNormalBias = e.normalBias, t.shadowRadius = e.radius, t.shadowMapSize = e.mapSize, t.shadowCameraNear = e.camera.near, t.shadowCameraFar = e.camera.far, n.pointShadow[d] = t, n.pointShadowMap[d] = T, n.pointShadowMatrix[d] = M.shadow.matrix, v++;
          }
          n.point[d] = e, d++;
        } else if (M.isHemisphereLight) {
          let e = i.get(M);
          e.skyColor.copy(M.color).multiplyScalar(S), e.groundColor.copy(M.groundColor).multiplyScalar(S), n.hemi[m] = e, m++;
        }
      }
      f > 0 && (!0 === e.has("OES_texture_float_linear") ? (n.rectAreaLTC1 = r_.LTC_FLOAT_1, n.rectAreaLTC2 = r_.LTC_FLOAT_2) : (n.rectAreaLTC1 = r_.LTC_HALF_1, n.rectAreaLTC2 = r_.LTC_HALF_2)), n.ambient[0] = a, n.ambient[1] = s, n.ambient[2] = o;
      let M = n.hash;
      (M.sunLength !== l || M.directionalLength !== c || M.pointLength !== d || M.spotLength !== p || M.rectAreaLength !== f || M.hemiLength !== m || M.numSunShadows !== u || M.numDirectionalShadows !== g || M.numPointShadows !== v || M.numSpotShadows !== x || M.numSpotMaps !== _ || M.numLightProbes !== b) && (n.sun.length = l, n.directional.length = c, n.spot.length = p, n.rectArea.length = f, n.point.length = d, n.hemi.length = m, n.sunShadow.length = u, n.sunShadowMap.length = u, n.sunShadowMatrix.length = h, n.sunShadowCascade.length = h, n.directionalShadow.length = g, n.directionalShadowMap.length = g, n.directionalShadowMatrix.length = g, n.pointShadow.length = v, n.pointShadowMap.length = v, n.pointShadowMatrix.length = v, n.spotShadow.length = x, n.spotShadowMap.length = x, n.spotLightMatrix.length = x + _ - y, n.spotLightMap.length = _, n.numSpotLightShadowsWithMaps = y, n.numLightProbes = b, M.sunLength = l, M.directionalLength = c, M.pointLength = d, M.spotLength = p, M.rectAreaLength = f, M.hemiLength = m, M.numSunShadows = u, M.numDirectionalShadows = g, M.numPointShadows = v, M.numSpotShadows = x, M.numSpotMaps = _, M.numLightProbes = b, n.version = al++);
    },
    setupView: function (e, t) {
      let i = 0,
        r = 0,
        l = 0,
        u = 0,
        h = 0,
        c = 0,
        d = t.matrixWorldInverse;
      for (let t = 0, p = e.length; t < p; t++) {
        let p = e[t];
        if (p.isSunLight) {
          let e = n.sun[i];
          e.direction.setFromMatrixPosition(p.matrixWorld), e.direction.transformDirection(d), i++;
        } else if (p.isDirectionalLight) {
          let e = n.directional[r];
          e.direction.setFromMatrixPosition(p.matrixWorld), a.setFromMatrixPosition(p.target.matrixWorld), e.direction.sub(a), e.direction.transformDirection(d), r++;
        } else if (p.isSpotLight) {
          let e = n.spot[u];
          e.position.setFromMatrixPosition(p.matrixWorld), e.position.applyMatrix4(d), e.direction.setFromMatrixPosition(p.matrixWorld), a.setFromMatrixPosition(p.target.matrixWorld), e.direction.sub(a), e.direction.transformDirection(d), u++;
        } else if (p.isRectAreaLight) {
          let e = n.rectArea[h];
          e.position.setFromMatrixPosition(p.matrixWorld), e.position.applyMatrix4(d), o.identity(), s.copy(p.matrixWorld), s.premultiply(d), o.extractRotation(s), e.halfWidth.set(.5 * p.width, 0, 0), e.halfHeight.set(0, .5 * p.height, 0), e.halfWidth.applyMatrix4(o), e.halfHeight.applyMatrix4(o), h++;
        } else if (p.isPointLight) {
          let e = n.point[l];
          e.position.setFromMatrixPosition(p.matrixWorld), e.position.applyMatrix4(d), l++;
        } else if (p.isHemisphereLight) {
          let e = n.hemi[c];
          e.direction.setFromMatrixPosition(p.matrixWorld), e.direction.transformDirection(d), c++;
        }
      }
    },
    state: n
  };
}
function ac(e) {
  let t = new ah(e),
    i = [],
    r = [],
    n = [],
    a = {
      lightsArray: i,
      shadowsArray: r,
      lightProbeGridArray: n,
      camera: null,
      lights: t,
      transmissionRenderTarget: {},
      textureUnits: 0
    };
  return {
    init: function (e) {
      a.camera = e, i.length = 0, r.length = 0, n.length = 0;
    },
    state: a,
    setupLights: function () {
      t.setup(i), n.sort((e, t) => e.priority - t.priority || e.id - t.id);
    },
    setupLightsView: function (e) {
      t.setupView(i, e);
    },
    pushLight: function (e) {
      e.isLightProbeGrid ? n.push(e) : i.push(e);
    },
    pushShadow: function (e) {
      r.push(e);
    }
  };
}
function ad(e) {
  let t = new WeakMap();
  return {
    get: function (i, r = 0) {
      let n,
        a = t.get(i);
      return void 0 === a ? (n = new ac(e), t.set(i, [n])) : r >= a.length ? (n = new ac(e), a.push(n)) : n = a[r], n;
    },
    dispose: function () {
      t = new WeakMap();
    }
  };
}
let ap = [new N(1, 0, 0), new N(-1, 0, 0), new N(0, 1, 0), new N(0, -1, 0), new N(0, 0, 1), new N(0, 0, -1)],
  af = [new N(0, -1, 0), new N(0, -1, 0), new N(0, 0, 1), new N(0, 0, -1), new N(0, -1, 0), new N(0, -1, 0)],
  am = new K(),
  ag = new N(),
  av = new N();
function ax(e, t, i) {
  let r = new tq(),
    n = new C(),
    a = new C(),
    s = new $(),
    o = new iH(),
    l = new iV(),
    u = {},
    h = i.maxTextureSize,
    c = {
      0: 1,
      1: 0,
      2: 2
    },
    d = new ij({
      defines: {
        VSM_SAMPLES: 8
      },
      uniforms: {
        shadow_pass: {
          value: null
        },
        resolution: {
          value: new C()
        },
        radius: {
          value: 4
        }
      },
      vertexShader: "void main() {\n	gl_Position = vec4( position, 1.0 );\n}",
      fragmentShader: "uniform sampler2D shadow_pass;\nuniform vec2 resolution;\nuniform float radius;\nvoid main() {\n	const float samples = float( VSM_SAMPLES );\n	float mean = 0.0;\n	float squared_mean = 0.0;\n	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );\n	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;\n	for ( float i = 0.0; i < samples; i ++ ) {\n		float uvOffset = uvStart + i * uvStride;\n		#ifdef HORIZONTAL_PASS\n			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;\n			mean += distribution.x;\n			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;\n		#else\n			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;\n			mean += depth;\n			squared_mean += depth * depth;\n		#endif\n	}\n	mean = mean / samples;\n	squared_mean = squared_mean / samples;\n	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );\n	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );\n}"
    }),
    p = d.clone();
  p.defines.HORIZONTAL_PASS = 1;
  let f = new tx();
  f.setAttribute("position", new tr(new Float32Array([-1, -1, .5, 3, -1, .5, -1, 3, .5]), 3));
  let m = new tG(f, d),
    g = this;
  this.enabled = !1, this.autoUpdate = !0, this.needsUpdate = !1, this.type = 1;
  let x = this.type;
  function _(t, i, r, n) {
    let a = null,
      s = !0 === r.isPointLight ? t.customDistanceMaterial : t.customDepthMaterial;
    if (void 0 !== s) a = s;else if (a = !0 === r.isPointLight ? l : o, e.localClippingEnabled && !0 === i.clipShadows && Array.isArray(i.clippingPlanes) && 0 !== i.clippingPlanes.length || i.displacementMap && 0 !== i.displacementScale || i.alphaMap && i.alphaTest > 0 || i.map && i.alphaTest > 0 || !0 === i.alphaToCoverage) {
      let e = a.uuid,
        t = i.uuid,
        r = u[e];
      void 0 === r && (r = {}, u[e] = r);
      let n = r[t];
      void 0 === n && (n = a.clone(), r[t] = n, i.addEventListener("dispose", y)), a = n;
    }
    return a.visible = i.visible, a.wireframe = i.wireframe, 3 === n ? a.side = null !== i.shadowSide ? i.shadowSide : i.side : a.side = null !== i.shadowSide ? i.shadowSide : c[i.side], a.alphaMap = i.alphaMap, a.alphaTest = !0 === i.alphaToCoverage ? .5 : i.alphaTest, a.map = i.map, a.clipShadows = i.clipShadows, a.clippingPlanes = i.clippingPlanes, a.clipIntersection = i.clipIntersection, a.displacementMap = i.displacementMap, a.displacementScale = i.displacementScale, a.displacementBias = i.displacementBias, a.wireframeLinewidth = i.wireframeLinewidth, a.linewidth = i.linewidth, !0 === r.isPointLight && !0 === a.isMeshDistanceMaterial && (e.properties.get(a).light = r), a;
  }
  function y(e) {
    for (let t in e.target.removeEventListener("dispose", y), u) {
      let i = u[t],
        r = e.target.uuid;
      r in i && (i[r].dispose(), delete i[r]);
    }
  }
  this.render = function (i, o, l) {
    if (!1 === g.enabled || !1 === g.autoUpdate && !1 === g.needsUpdate || 0 === i.length) return;
    2 === this.type && (v("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."), this.type = 1);
    let u = e.getRenderTarget(),
      c = e.getActiveCubeFace(),
      f = e.getActiveMipmapLevel(),
      y = e.state;
    y.setBlending(0), !0 === y.buffers.depth.getReversed() ? y.buffers.color.setClear(0, 0, 0, 0) : y.buffers.color.setClear(1, 1, 1, 1), y.buffers.depth.setTest(!0), y.setScissorTest(!1);
    let b = x !== this.type;
    b && o.traverse(function (e) {
      e.material && (Array.isArray(e.material) ? e.material.forEach(e => e.needsUpdate = !0) : e.material.needsUpdate = !0);
    });
    for (let u = 0, c = i.length; u < c; u++) {
      let c = i[u],
        f = c.shadow;
      if (void 0 === f) {
        v("WebGLShadowMap:", c, "has no shadow.");
        continue;
      }
      if (!1 === f.autoUpdate && !1 === f.needsUpdate) continue;
      n.copy(f.mapSize);
      let g = f.getFrameExtents();
      n.multiply(g), a.copy(f.mapSize), (n.x > h || n.y > h) && (n.x > h && (a.x = Math.floor(h / g.x), n.x = a.x * g.x, f.mapSize.x = a.x), n.y > h && (a.y = Math.floor(h / g.y), n.y = a.y * g.y, f.mapSize.y = a.y));
      let x = e.state.buffers.depth.getReversed();
      if (f.camera._reversedDepth = x, null === f.map || !0 === b) {
        if (null !== f.map && (null !== f.map.depthTexture && (f.map.depthTexture.dispose(), f.map.depthTexture = null), f.map.dispose()), 3 === this.type) {
          if (c.isPointLight) {
            v("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");
            continue;
          }
          f.map = new Y(n.x, n.y, {
            format: 1030,
            type: 1016,
            minFilter: 1006,
            magFilter: 1006,
            generateMipmaps: !1
          }), f.map.texture.name = c.name + ".shadowMap", f.map.depthTexture = new iu(n.x, n.y, 1015), f.map.depthTexture.name = c.name + ".shadowMapDepth", f.map.depthTexture.format = 1026, f.map.depthTexture.compareFunction = null, f.map.depthTexture.minFilter = 1003, f.map.depthTexture.magFilter = 1003;
        } else c.isPointLight ? (f.map = new rR(n.x), f.map.depthTexture = new ih(n.x, 1014)) : (f.map = new Y(n.x, n.y), f.map.depthTexture = new iu(n.x, n.y, 1014)), f.map.depthTexture.name = c.name + ".shadowMap", f.map.depthTexture.format = 1026, 1 === this.type ? (f.map.depthTexture.compareFunction = x ? 518 : 515, f.map.depthTexture.minFilter = 1006, f.map.depthTexture.magFilter = 1006) : (f.map.depthTexture.compareFunction = null, f.map.depthTexture.minFilter = 1003, f.map.depthTexture.magFilter = 1003);
        f.camera.updateProjectionMatrix();
      }
      !0 !== f.map.isWebGLCubeRenderTarget && (f.map.width !== n.x || f.map.height !== n.y) && f.map.setSize(n.x, n.y);
      let M = f.map.isWebGLCubeRenderTarget ? 6 : f.getViewportCount();
      !0 !== c.isPointLight && f.updateMatrices(c, l);
      let w = (0xfffffffe & f.camera.layers.mask) != 0 ? f.camera.layers : l.layers;
      for (let i = 0; i < M; i++) {
        let n = f.getCamera(i);
        if (c.isPointLight) {
          let e = f.camera,
            t = f.matrix,
            r = c.distance || e.far;
          r !== e.far && (e.far = r, e.updateProjectionMatrix()), ag.setFromMatrixPosition(c.matrixWorld), e.position.copy(ag), av.copy(e.position), av.add(ap[i]), e.up.copy(af[i]), e.lookAt(av), e.updateMatrixWorld(), t.makeTranslation(-ag.x, -ag.y, -ag.z), am.multiplyMatrices(e.projectionMatrix, e.matrixWorldInverse), f._frustum.setFromProjectionMatrix(am, e.coordinateSystem, e.reversedDepth);
        }
        if (f.map.isWebGLCubeRenderTarget) e.setRenderTarget(f.map, i), e.clear();else {
          0 === i && (e.setRenderTarget(f.map), e.clear());
          let t = f.getViewport(i);
          s.set(a.x * t.x, a.y * t.y, a.x * t.z, a.y * t.w), y.viewport(s);
        }
        r = f.getFrustum(i), function i(n, a, s, o, l, u) {
          if (!1 === n.visible) return;
          if (n.layers.test(l) && (n.isMesh || n.isLine || n.isPoints) && (n.castShadow || n.receiveShadow && 3 === u) && (!n.frustumCulled || n.intersectsFrustum(r))) {
            n.modelViewMatrix.multiplyMatrices(s.matrixWorldInverse, n.matrixWorld);
            let i = t.update(n),
              r = n.material;
            if (Array.isArray(r)) {
              let t = i.groups;
              for (let l = 0, h = t.length; l < h; l++) {
                let h = t[l],
                  c = r[h.materialIndex];
                if (c && c.visible) {
                  let t = _(n, c, o, u);
                  n.onBeforeShadow(e, n, a, s, i, t, h), e.renderBufferDirect(s, null, i, t, n, h), n.onAfterShadow(e, n, a, s, i, t, h);
                }
              }
            } else if (r.visible) {
              let t = _(n, r, o, u);
              n.onBeforeShadow(e, n, a, s, i, t, null), e.renderBufferDirect(s, null, i, t, n, null), n.onAfterShadow(e, n, a, s, i, t, null);
            }
          }
          let h = n.children;
          for (let e = 0, t = h.length; e < t; e++) i(h[e], a, s, o, l, u);
        }(o, l, n, c, w, this.type);
      }
      !0 !== f.isPointLightShadow && 3 === this.type && function (i, r) {
        let a = t.update(m);
        d.defines.VSM_SAMPLES !== i.blurSamples && (d.defines.VSM_SAMPLES = i.blurSamples, p.defines.VSM_SAMPLES = i.blurSamples, d.needsUpdate = !0, p.needsUpdate = !0), null === i.mapPass ? i.mapPass = new Y(n.x, n.y, {
          format: 1030,
          type: 1016
        }) : (i.mapPass.width !== i.map.width || i.mapPass.height !== i.map.height) && i.mapPass.setSize(i.map.width, i.map.height), d.uniforms.shadow_pass.value = i.map.depthTexture, d.uniforms.resolution.value.set(i.map.width, i.map.height), d.uniforms.radius.value = i.radius, e.setRenderTarget(i.mapPass), e.clear(), e.renderBufferDirect(r, null, a, d, m, null), p.uniforms.shadow_pass.value = i.mapPass.texture, p.uniforms.resolution.value.set(i.map.width, i.map.height), p.uniforms.radius.value = i.radius, e.setRenderTarget(i.map), e.clear(), e.renderBufferDirect(r, null, a, p, m, null);
      }(f, l), f.needsUpdate = !1;
    }
    x = this.type, g.needsUpdate = !1, e.setRenderTarget(u, c, f);
  };
}
function a_(e, t) {
  let i = new function () {
      let t = !1,
        i = new $(),
        r = null,
        n = new $(0, 0, 0, 0);
      return {
        setMask: function (i) {
          r === i || t || (e.colorMask(i, i, i, i), r = i);
        },
        setLocked: function (e) {
          t = e;
        },
        setClear: function (t, r, a, s, o) {
          !0 === o && (t *= s, r *= s, a *= s), i.set(t, r, a, s), !1 === n.equals(i) && (e.clearColor(t, r, a, s), n.copy(i));
        },
        reset: function () {
          t = !1, r = null, n.set(-1, 0, 0, 0);
        }
      };
    }(),
    r = new function () {
      let i = !1,
        r = !1,
        n = null,
        a = null,
        s = null;
      return {
        setReversed: function (e) {
          if (r !== e) {
            let i = t.get("EXT_clip_control");
            e ? i.clipControlEXT(i.LOWER_LEFT_EXT, i.ZERO_TO_ONE_EXT) : i.clipControlEXT(i.LOWER_LEFT_EXT, i.NEGATIVE_ONE_TO_ONE_EXT), r = e;
            let n = s;
            s = null, this.setClear(n);
          }
        },
        getReversed: function () {
          return r;
        },
        setTest: function (t) {
          t ? G(e.DEPTH_TEST) : H(e.DEPTH_TEST);
        },
        setMask: function (t) {
          n === t || i || (e.depthMask(t), n = t);
        },
        setFunc: function (t) {
          if (r && (t = y[t]), a !== t) {
            switch (t) {
              case 0:
                e.depthFunc(e.NEVER);
                break;
              case 1:
                e.depthFunc(e.ALWAYS);
                break;
              case 2:
                e.depthFunc(e.LESS);
                break;
              case 3:
              default:
                e.depthFunc(e.LEQUAL);
                break;
              case 4:
                e.depthFunc(e.EQUAL);
                break;
              case 5:
                e.depthFunc(e.GEQUAL);
                break;
              case 6:
                e.depthFunc(e.GREATER);
                break;
              case 7:
                e.depthFunc(e.NOTEQUAL);
            }
            a = t;
          }
        },
        setLocked: function (e) {
          i = e;
        },
        setClear: function (t) {
          s !== t && (s = t, r && (t = 1 - t), e.clearDepth(t));
        },
        reset: function () {
          i = !1, n = null, a = null, s = null, r = !1;
        }
      };
    }(),
    n = new function () {
      let t = !1,
        i = null,
        r = null,
        n = null,
        a = null,
        s = null,
        o = null,
        l = null,
        u = null;
      return {
        setTest: function (i) {
          t || (i ? G(e.STENCIL_TEST) : H(e.STENCIL_TEST));
        },
        setMask: function (r) {
          i === r || t || (e.stencilMask(r), i = r);
        },
        setFunc: function (t, i, s) {
          (r !== t || n !== i || a !== s) && (e.stencilFunc(t, i, s), r = t, n = i, a = s);
        },
        setOp: function (t, i, r) {
          (s !== t || o !== i || l !== r) && (e.stencilOp(t, i, r), s = t, o = i, l = r);
        },
        setLocked: function (e) {
          t = e;
        },
        setClear: function (t) {
          u !== t && (e.clearStencil(t), u = t);
        },
        reset: function () {
          t = !1, i = null, r = null, n = null, a = null, s = null, o = null, l = null, u = null;
        }
      };
    }(),
    a = {},
    s = new WeakMap(),
    o = {},
    l = {},
    u = {},
    h = new WeakMap(),
    c = [],
    d = null,
    p = !1,
    f = null,
    m = null,
    g = null,
    v = null,
    _ = null,
    b = null,
    M = null,
    w = new eL(0, 0, 0),
    S = 0,
    E = !1,
    T = null,
    A = null,
    C = null,
    R = null,
    N = null,
    P = e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),
    L = !1,
    D = e.getParameter(e.VERSION);
  -1 !== D.indexOf("WebGL") ? L = parseFloat(/^WebGL (\d)/.exec(D)[1]) >= 1 : -1 !== D.indexOf("OpenGL ES") && (L = parseFloat(/^OpenGL ES (\d)/.exec(D)[1]) >= 2);
  let I = null,
    U = {},
    k = e.getParameter(e.SCISSOR_BOX),
    F = e.getParameter(e.VIEWPORT),
    O = new $().fromArray(k),
    B = new $().fromArray(F);
  function z(t, i, r, n) {
    let a = new Uint8Array(4),
      s = e.createTexture();
    e.bindTexture(t, s), e.texParameteri(t, e.TEXTURE_MIN_FILTER, e.NEAREST), e.texParameteri(t, e.TEXTURE_MAG_FILTER, e.NEAREST);
    for (let s = 0; s < r; s++) t === e.TEXTURE_3D || t === e.TEXTURE_2D_ARRAY ? e.texImage3D(i, 0, e.RGBA, 1, 1, n, 0, e.RGBA, e.UNSIGNED_BYTE, a) : e.texImage2D(i + s, 0, e.RGBA, 1, 1, 0, e.RGBA, e.UNSIGNED_BYTE, a);
    return s;
  }
  let j = {};
  function G(t) {
    !0 !== o[t] && (e.enable(t), o[t] = !0);
  }
  function H(t) {
    !1 !== o[t] && (e.disable(t), o[t] = !1);
  }
  j[e.TEXTURE_2D] = z(e.TEXTURE_2D, e.TEXTURE_2D, 1), j[e.TEXTURE_CUBE_MAP] = z(e.TEXTURE_CUBE_MAP, e.TEXTURE_CUBE_MAP_POSITIVE_X, 6), j[e.TEXTURE_2D_ARRAY] = z(e.TEXTURE_2D_ARRAY, e.TEXTURE_2D_ARRAY, 1, 1), j[e.TEXTURE_3D] = z(e.TEXTURE_3D, e.TEXTURE_3D, 1, 1), i.setClear(0, 0, 0, 1), r.setClear(1), n.setClear(0), G(e.DEPTH_TEST), r.setFunc(3), q(!1), Y(1), G(e.CULL_FACE), X(0);
  let V = {
    100: e.FUNC_ADD,
    101: e.FUNC_SUBTRACT,
    102: e.FUNC_REVERSE_SUBTRACT
  };
  V[103] = e.MIN, V[104] = e.MAX;
  let W = {
    200: e.ZERO,
    201: e.ONE,
    202: e.SRC_COLOR,
    204: e.SRC_ALPHA,
    210: e.SRC_ALPHA_SATURATE,
    208: e.DST_COLOR,
    206: e.DST_ALPHA,
    203: e.ONE_MINUS_SRC_COLOR,
    205: e.ONE_MINUS_SRC_ALPHA,
    209: e.ONE_MINUS_DST_COLOR,
    207: e.ONE_MINUS_DST_ALPHA,
    211: e.CONSTANT_COLOR,
    212: e.ONE_MINUS_CONSTANT_COLOR,
    213: e.CONSTANT_ALPHA,
    214: e.ONE_MINUS_CONSTANT_ALPHA
  };
  function X(t, i, r, n, a, s, o, l, u, h) {
    if (0 === t) {
      !0 === p && (H(e.BLEND), p = !1);
      return;
    }
    if (!1 === p && (G(e.BLEND), p = !0), 5 !== t) {
      if (t !== f || h !== E) {
        if ((100 !== m || 100 !== _) && (e.blendEquation(e.FUNC_ADD), m = 100, _ = 100), h) switch (t) {
          case 1:
            e.blendFuncSeparate(e.ONE, e.ONE_MINUS_SRC_ALPHA, e.ONE, e.ONE_MINUS_SRC_ALPHA);
            break;
          case 2:
            e.blendFunc(e.ONE, e.ONE);
            break;
          case 3:
            e.blendFuncSeparate(e.ZERO, e.ONE_MINUS_SRC_COLOR, e.ZERO, e.ONE);
            break;
          case 4:
            e.blendFuncSeparate(e.DST_COLOR, e.ONE_MINUS_SRC_ALPHA, e.ZERO, e.ONE);
            break;
          default:
            x("WebGLState: Invalid blending: ", t);
        } else switch (t) {
          case 1:
            e.blendFuncSeparate(e.SRC_ALPHA, e.ONE_MINUS_SRC_ALPHA, e.ONE, e.ONE_MINUS_SRC_ALPHA);
            break;
          case 2:
            e.blendFuncSeparate(e.SRC_ALPHA, e.ONE, e.ONE, e.ONE);
            break;
          case 3:
            x("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");
            break;
          case 4:
            x("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");
            break;
          default:
            x("WebGLState: Invalid blending: ", t);
        }
        g = null, v = null, b = null, M = null, w.set(0, 0, 0), S = 0, f = t, E = h;
      }
      return;
    }
    a = a || i, s = s || r, o = o || n, (i !== m || a !== _) && (e.blendEquationSeparate(V[i], V[a]), m = i, _ = a), (r !== g || n !== v || s !== b || o !== M) && (e.blendFuncSeparate(W[r], W[n], W[s], W[o]), g = r, v = n, b = s, M = o), (!1 === l.equals(w) || u !== S) && (e.blendColor(l.r, l.g, l.b, u), w.copy(l), S = u), f = t, E = !1;
  }
  function q(t) {
    T !== t && (t ? e.frontFace(e.CW) : e.frontFace(e.CCW), T = t);
  }
  function Y(t) {
    0 !== t ? (G(e.CULL_FACE), t !== A && (1 === t ? e.cullFace(e.BACK) : 2 === t ? e.cullFace(e.FRONT) : e.cullFace(e.FRONT_AND_BACK))) : H(e.CULL_FACE), A = t;
  }
  function Z(t, i, n) {
    t ? (G(e.POLYGON_OFFSET_FILL), (R !== i || N !== n) && (R = i, N = n, r.getReversed() && (i = -i, n = -n), e.polygonOffset(i, n))) : H(e.POLYGON_OFFSET_FILL);
  }
  return {
    buffers: {
      color: i,
      depth: r,
      stencil: n
    },
    enable: G,
    disable: H,
    bindFramebuffer: function (t, i) {
      return u[t] !== i && (e.bindFramebuffer(t, i), u[t] = i, t === e.DRAW_FRAMEBUFFER && (u[e.FRAMEBUFFER] = i), t === e.FRAMEBUFFER && (u[e.DRAW_FRAMEBUFFER] = i), !0);
    },
    drawBuffers: function (t, i) {
      let r = c,
        n = !1;
      if (t) {
        void 0 === (r = h.get(i)) && (r = [], h.set(i, r));
        let a = t.textures;
        if (r.length !== a.length || r[0] !== e.COLOR_ATTACHMENT0) {
          for (let t = 0, i = a.length; t < i; t++) r[t] = e.COLOR_ATTACHMENT0 + t;
          r.length = a.length, n = !0;
        }
      } else r[0] !== e.BACK && (r[0] = e.BACK, n = !0);
      n && e.drawBuffers(r);
    },
    useProgram: function (t) {
      return d !== t && (e.useProgram(t), d = t, !0);
    },
    setBlending: X,
    setMaterial: function (t, a) {
      2 === t.side ? H(e.CULL_FACE) : G(e.CULL_FACE);
      let s = 1 === t.side;
      a && (s = !s), q(s), 1 === t.blending && !1 === t.transparent ? X(0) : X(t.blending, t.blendEquation, t.blendSrc, t.blendDst, t.blendEquationAlpha, t.blendSrcAlpha, t.blendDstAlpha, t.blendColor, t.blendAlpha, t.premultipliedAlpha), r.setFunc(t.depthFunc), r.setTest(t.depthTest), r.setMask(t.depthWrite), i.setMask(t.colorWrite);
      let o = t.stencilWrite;
      n.setTest(o), o && (n.setMask(t.stencilWriteMask), n.setFunc(t.stencilFunc, t.stencilRef, t.stencilFuncMask), n.setOp(t.stencilFail, t.stencilZFail, t.stencilZPass)), Z(t.polygonOffset, t.polygonOffsetFactor, t.polygonOffsetUnits), !0 === t.alphaToCoverage ? G(e.SAMPLE_ALPHA_TO_COVERAGE) : H(e.SAMPLE_ALPHA_TO_COVERAGE);
    },
    setFlipSided: q,
    setCullFace: Y,
    setLineWidth: function (t) {
      t !== C && (L && e.lineWidth(t), C = t);
    },
    setPolygonOffset: Z,
    setScissorTest: function (t) {
      t ? G(e.SCISSOR_TEST) : H(e.SCISSOR_TEST);
    },
    activeTexture: function (t) {
      void 0 === t && (t = e.TEXTURE0 + P - 1), I !== t && (e.activeTexture(t), I = t);
    },
    bindTexture: function (t, i, r) {
      void 0 === r && (r = null === I ? e.TEXTURE0 + P - 1 : I);
      let n = U[r];
      void 0 === n && (n = {
        type: void 0,
        texture: void 0
      }, U[r] = n), (n.type !== t || n.texture !== i) && (I !== r && (e.activeTexture(r), I = r), e.bindTexture(t, i || j[t]), n.type = t, n.texture = i);
    },
    unbindTexture: function () {
      let t = U[I];
      void 0 !== t && void 0 !== t.type && (e.bindTexture(t.type, null), t.type = void 0, t.texture = void 0);
    },
    compressedTexImage2D: function () {
      try {
        e.compressedTexImage2D(...arguments);
      } catch (e) {
        x("WebGLState:", e);
      }
    },
    compressedTexImage3D: function () {
      try {
        e.compressedTexImage3D(...arguments);
      } catch (e) {
        x("WebGLState:", e);
      }
    },
    texImage2D: function () {
      try {
        e.texImage2D(...arguments);
      } catch (e) {
        x("WebGLState:", e);
      }
    },
    texImage3D: function () {
      try {
        e.texImage3D(...arguments);
      } catch (e) {
        x("WebGLState:", e);
      }
    },
    pixelStorei: function (t, i) {
      l[t] !== i && (e.pixelStorei(t, i), l[t] = i);
    },
    getParameter: function (t) {
      return void 0 !== l[t] ? l[t] : e.getParameter(t);
    },
    updateUBOMapping: function (t, i) {
      let r = s.get(i);
      void 0 === r && (r = new WeakMap(), s.set(i, r));
      let n = r.get(t);
      void 0 === n && (n = e.getUniformBlockIndex(i, t.name), e.uniformBlockBinding(i, n, n), r.set(t, n));
    },
    uniformBlockBinding: function (t, i, r) {
      let n = s.get(i).get(t);
      a[n] !== r && (e.bindBufferBase(e.UNIFORM_BUFFER, n, r), a[n] = r);
    },
    texStorage2D: function () {
      try {
        e.texStorage2D(...arguments);
      } catch (e) {
        x("WebGLState:", e);
      }
    },
    texStorage3D: function () {
      try {
        e.texStorage3D(...arguments);
      } catch (e) {
        x("WebGLState:", e);
      }
    },
    texSubImage2D: function () {
      try {
        e.texSubImage2D(...arguments);
      } catch (e) {
        x("WebGLState:", e);
      }
    },
    texSubImage3D: function () {
      try {
        e.texSubImage3D(...arguments);
      } catch (e) {
        x("WebGLState:", e);
      }
    },
    compressedTexSubImage2D: function () {
      try {
        e.compressedTexSubImage2D(...arguments);
      } catch (e) {
        x("WebGLState:", e);
      }
    },
    compressedTexSubImage3D: function () {
      try {
        e.compressedTexSubImage3D(...arguments);
      } catch (e) {
        x("WebGLState:", e);
      }
    },
    scissor: function (t) {
      !1 === O.equals(t) && (e.scissor(t.x, t.y, t.z, t.w), O.copy(t));
    },
    viewport: function (t) {
      !1 === B.equals(t) && (e.viewport(t.x, t.y, t.z, t.w), B.copy(t));
    },
    reset: function () {
      e.disable(e.BLEND), e.disable(e.CULL_FACE), e.disable(e.DEPTH_TEST), e.disable(e.POLYGON_OFFSET_FILL), e.disable(e.SCISSOR_TEST), e.disable(e.STENCIL_TEST), e.disable(e.SAMPLE_ALPHA_TO_COVERAGE), e.blendEquation(e.FUNC_ADD), e.blendFunc(e.ONE, e.ZERO), e.blendFuncSeparate(e.ONE, e.ZERO, e.ONE, e.ZERO), e.blendColor(0, 0, 0, 0), e.colorMask(!0, !0, !0, !0), e.clearColor(0, 0, 0, 0), e.depthMask(!0), e.depthFunc(e.LESS), r.setReversed(!1), e.clearDepth(1), e.stencilMask(0xffffffff), e.stencilFunc(e.ALWAYS, 0, 0xffffffff), e.stencilOp(e.KEEP, e.KEEP, e.KEEP), e.clearStencil(0), e.cullFace(e.BACK), e.frontFace(e.CCW), e.polygonOffset(0, 0), e.activeTexture(e.TEXTURE0), e.bindFramebuffer(e.FRAMEBUFFER, null), e.bindFramebuffer(e.DRAW_FRAMEBUFFER, null), e.bindFramebuffer(e.READ_FRAMEBUFFER, null), e.useProgram(null), e.lineWidth(1), e.scissor(0, 0, e.canvas.width, e.canvas.height), e.viewport(0, 0, e.canvas.width, e.canvas.height), e.pixelStorei(e.PACK_ALIGNMENT, 4), e.pixelStorei(e.UNPACK_ALIGNMENT, 4), e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL, !1), e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL, !1), e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL, e.BROWSER_DEFAULT_WEBGL), e.pixelStorei(e.PACK_ROW_LENGTH, 0), e.pixelStorei(e.PACK_SKIP_PIXELS, 0), e.pixelStorei(e.PACK_SKIP_ROWS, 0), e.pixelStorei(e.UNPACK_ROW_LENGTH, 0), e.pixelStorei(e.UNPACK_IMAGE_HEIGHT, 0), e.pixelStorei(e.UNPACK_SKIP_PIXELS, 0), e.pixelStorei(e.UNPACK_SKIP_ROWS, 0), e.pixelStorei(e.UNPACK_SKIP_IMAGES, 0), o = {}, l = {}, I = null, U = {}, u = {}, a = {}, h = new WeakMap(), c = [], d = null, p = !1, f = null, m = null, g = null, v = null, _ = null, b = null, M = null, w = new eL(0, 0, 0), S = 0, E = !1, T = null, A = null, C = null, R = null, N = null, O.set(0, 0, e.canvas.width, e.canvas.height), B.set(0, 0, e.canvas.width, e.canvas.height), i.reset(), r.reset(), n.reset();
    }
  };
}
function ay(e, t, i, r, n, a, s) {
  let o,
    l = t.has("WEBGL_multisampled_render_to_texture") ? t.get("WEBGL_multisampled_render_to_texture") : null,
    d = "u" > typeof navigator && /OculusBrowser/g.test(navigator.userAgent),
    f = new C(),
    m = new WeakMap(),
    g = new Set(),
    _ = new WeakMap(),
    y = new Set(),
    b = new FinalizationRegistry(e => y.delete(e)),
    M = !1;
  try {
    M = "u" > typeof OffscreenCanvas && null !== new OffscreenCanvas(1, 1).getContext("2d");
  } catch (e) {}
  function w(e, t) {
    return M ? new OffscreenCanvas(e, t) : p("canvas");
  }
  function S(e, t, i) {
    let r = 1,
      n = er(e);
    if ((n.width > i || n.height > i) && (r = i / Math.max(n.width, n.height)), r < 1) if ("u" > typeof HTMLImageElement && e instanceof HTMLImageElement || "u" > typeof HTMLCanvasElement && e instanceof HTMLCanvasElement || "u" > typeof ImageBitmap && e instanceof ImageBitmap || "u" > typeof VideoFrame && e instanceof VideoFrame) {
      let i = Math.floor(r * n.width),
        a = Math.floor(r * n.height);
      void 0 === o && (o = w(i, a));
      let s = t ? w(i, a) : o;
      return s.width = i, s.height = a, s.getContext("2d").drawImage(e, 0, 0, i, a), v("WebGLRenderer: Texture has been resized from (" + n.width + "x" + n.height + ") to (" + i + "x" + a + ")."), s;
    } else "data" in e && v("WebGLRenderer: Image in DataTexture is too big (" + n.width + "x" + n.height + ").");
    return e;
  }
  function E(e) {
    return e.generateMipmaps;
  }
  function T(t) {
    e.generateMipmap(t);
  }
  function A(i, r, n, a, s, o = !1) {
    let l;
    if (null !== i) {
      if (void 0 !== e[i]) return e[i];
      v("WebGLRenderer: Attempt to use non-existing WebGL internal format '" + i + "'");
    }
    a && ((l = t.get("EXT_texture_norm16")) || v("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));
    let u = r;
    if (r === e.RED && (n === e.FLOAT && (u = e.R32F), n === e.HALF_FLOAT && (u = e.R16F), n === e.UNSIGNED_BYTE && (u = e.R8), n === e.UNSIGNED_SHORT && l && (u = l.R16_EXT), n === e.SHORT && l && (u = l.R16_SNORM_EXT)), r === e.RED_INTEGER && (n === e.UNSIGNED_BYTE && (u = e.R8UI), n === e.UNSIGNED_SHORT && (u = e.R16UI), n === e.UNSIGNED_INT && (u = e.R32UI), n === e.BYTE && (u = e.R8I), n === e.SHORT && (u = e.R16I), n === e.INT && (u = e.R32I)), r === e.RG && (n === e.FLOAT && (u = e.RG32F), n === e.HALF_FLOAT && (u = e.RG16F), n === e.UNSIGNED_BYTE && (u = e.RG8), n === e.UNSIGNED_SHORT && l && (u = l.RG16_EXT), n === e.SHORT && l && (u = l.RG16_SNORM_EXT)), r === e.RG_INTEGER && (n === e.UNSIGNED_BYTE && (u = e.RG8UI), n === e.UNSIGNED_SHORT && (u = e.RG16UI), n === e.UNSIGNED_INT && (u = e.RG32UI), n === e.BYTE && (u = e.RG8I), n === e.SHORT && (u = e.RG16I), n === e.INT && (u = e.RG32I)), r === e.RGB_INTEGER && (n === e.UNSIGNED_BYTE && (u = e.RGB8UI), n === e.UNSIGNED_SHORT && (u = e.RGB16UI), n === e.UNSIGNED_INT && (u = e.RGB32UI), n === e.BYTE && (u = e.RGB8I), n === e.SHORT && (u = e.RGB16I), n === e.INT && (u = e.RGB32I)), r === e.RGBA_INTEGER && (n === e.UNSIGNED_BYTE && (u = e.RGBA8UI), n === e.UNSIGNED_SHORT && (u = e.RGBA16UI), n === e.UNSIGNED_INT && (u = e.RGBA32UI), n === e.BYTE && (u = e.RGBA8I), n === e.SHORT && (u = e.RGBA16I), n === e.INT && (u = e.RGBA32I)), r === e.RGB && (n === e.UNSIGNED_SHORT && l && (u = l.RGB16_EXT), n === e.SHORT && l && (u = l.RGB16_SNORM_EXT), n === e.UNSIGNED_INT_5_9_9_9_REV && (u = e.RGB9_E5), n === e.UNSIGNED_INT_10F_11F_11F_REV && (u = e.R11F_G11F_B10F)), r === e.RGBA) {
      let t = o ? h : F.getTransfer(s);
      n === e.FLOAT && (u = e.RGBA32F), n === e.HALF_FLOAT && (u = e.RGBA16F), n === e.UNSIGNED_BYTE && (u = t === c ? e.SRGB8_ALPHA8 : e.RGBA8), n === e.UNSIGNED_SHORT && l && (u = l.RGBA16_EXT), n === e.SHORT && l && (u = l.RGBA16_SNORM_EXT), n === e.UNSIGNED_SHORT_4_4_4_4 && (u = e.RGBA4), n === e.UNSIGNED_SHORT_5_5_5_1 && (u = e.RGB5_A1);
    }
    return (u === e.R16F || u === e.R32F || u === e.RG16F || u === e.RG32F || u === e.RGBA16F || u === e.RGBA32F) && t.get("EXT_color_buffer_float"), u;
  }
  function R(t, i) {
    let r;
    return t ? null === i || 1014 === i || 1020 === i ? r = e.DEPTH24_STENCIL8 : 1015 === i ? r = e.DEPTH32F_STENCIL8 : 1012 === i && (r = e.DEPTH24_STENCIL8, v("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")) : null === i || 1014 === i || 1020 === i ? r = e.DEPTH_COMPONENT24 : 1015 === i ? r = e.DEPTH_COMPONENT32F : 1012 === i && (r = e.DEPTH_COMPONENT16), r;
  }
  function N(e, t) {
    return !0 === E(e) || e.isFramebufferTexture && 1003 !== e.minFilter && 1006 !== e.minFilter ? Math.log2(Math.max(t.width, t.height)) + 1 : e.mipmaps.length > 0 ? e.mipmaps.length : e.isCompressedTexture && Array.isArray(e.image) ? t.mipmaps.length : 1;
  }
  function P(e) {
    let t = new WeakRef(e);
    r.get(e).__ref = t, y.add(t), b.register(e, t, t);
  }
  function L(e) {
    let t = r.get(e).__ref;
    void 0 !== t && (y.delete(t), b.unregister(t));
  }
  function D(e) {
    U(e.target);
  }
  function I(e) {
    k(e.target);
  }
  function U(e) {
    e.removeEventListener("dispose", D), L(e), function (e) {
      let t = r.get(e);
      if (void 0 === t.__webglInit) return;
      let i = e.source,
        n = _.get(i);
      if (n) {
        let r = n[t.__cacheKey];
        r.usedTimes--, 0 === r.usedTimes && O(e), 0 === Object.keys(n).length && _.delete(i);
      }
      r.remove(e);
    }(e), e.isVideoTexture && m.delete(e), e.isHTMLTexture && g.delete(e);
  }
  function k(t) {
    t.removeEventListener("dispose", I), L(t), function (t) {
      let i = r.get(t);
      i.__depthDisposeCallback && i.__depthDisposeCallback();
      let n = t.depthTexture;
      if (n && n.renderTarget === t && U(n), t.isWebGLCubeRenderTarget) for (let t = 0; t < 6; t++) {
        if (Array.isArray(i.__webglFramebuffer[t])) for (let r = 0; r < i.__webglFramebuffer[t].length; r++) e.deleteFramebuffer(i.__webglFramebuffer[t][r]);else e.deleteFramebuffer(i.__webglFramebuffer[t]);
        i.__webglDepthbuffer && e.deleteRenderbuffer(i.__webglDepthbuffer[t]);
      } else {
        if (Array.isArray(i.__webglFramebuffer)) for (let t = 0; t < i.__webglFramebuffer.length; t++) e.deleteFramebuffer(i.__webglFramebuffer[t]);else e.deleteFramebuffer(i.__webglFramebuffer);
        if (i.__webglDepthbuffer && e.deleteRenderbuffer(i.__webglDepthbuffer), i.__webglMultisampledFramebuffer && e.deleteFramebuffer(i.__webglMultisampledFramebuffer), i.__webglColorRenderbuffer) for (let t = 0; t < i.__webglColorRenderbuffer.length; t++) i.__webglColorRenderbuffer[t] && e.deleteRenderbuffer(i.__webglColorRenderbuffer[t]);
        i.__webglDepthRenderbuffer && e.deleteRenderbuffer(i.__webglDepthRenderbuffer);
      }
      let a = t.textures;
      for (let t = 0, i = a.length; t < i; t++) {
        let i = r.get(a[t]);
        i.__webglTexture && (e.deleteTexture(i.__webglTexture), s.memory.textures--), r.remove(a[t]);
      }
      r.remove(t);
    }(t);
  }
  function O(t) {
    let i = r.get(t);
    e.deleteTexture(i.__webglTexture);
    let n = t.source,
      a = _.get(n);
    delete a[i.__cacheKey], s.memory.textures--;
  }
  let B = 0;
  function z(t, n) {
    var a;
    let o,
      l = r.get(t);
    if (t.isVideoTexture && (a = t, o = s.render.frame, m.get(a) !== o && (m.set(a, o), a.update())), !1 === t.isRenderTargetTexture && !0 !== t.isExternalTexture && t.version > 0 && l.__version !== t.version) {
      let e = t.image;
      if (null === e) v("WebGLRenderer: Texture marked for update but no image data found.");else {
        if (!1 !== e.complete) return void q(l, t, n);
        v("WebGLRenderer: Texture marked for update but image is incomplete");
      }
    } else t.isExternalTexture && (l.__webglTexture = t.sourceTexture ? t.sourceTexture : null);
    i.bindTexture(e.TEXTURE_2D, l.__webglTexture, e.TEXTURE0 + n);
  }
  function j(t, s) {
    let o = r.get(t);
    t.version > 0 && o.__version !== t.version ? function (t, s, o) {
      if (6 !== s.image.length) return;
      let l = X(t, s),
        u = s.source;
      i.bindTexture(e.TEXTURE_CUBE_MAP, t.__webglTexture, e.TEXTURE0 + o);
      let h = r.get(u);
      if (u.version !== h.__version || !0 === l) {
        let t;
        i.activeTexture(e.TEXTURE0 + o);
        let r = F.getPrimaries(F.workingColorSpace),
          c = "" === s.colorSpace ? null : F.getPrimaries(s.colorSpace),
          d = "" === s.colorSpace || r === c ? e.NONE : e.BROWSER_DEFAULT_WEBGL;
        i.pixelStorei(e.UNPACK_FLIP_Y_WEBGL, s.flipY), i.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL, s.premultiplyAlpha), i.pixelStorei(e.UNPACK_ALIGNMENT, s.unpackAlignment), i.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL, d);
        let p = s.isCompressedTexture || s.image[0].isCompressedTexture,
          f = s.image[0] && s.image[0].isDataTexture,
          m = [];
        for (let e = 0; e < 6; e++) p || f ? m[e] = f ? s.image[e].image : s.image[e] : m[e] = S(s.image[e], !0, n.maxCubemapSize), m[e] = ei(s, m[e]);
        let g = m[0],
          x = a.convert(s.format, s.colorSpace),
          _ = a.convert(s.type),
          y = A(s.internalFormat, x, _, s.normalized, s.colorSpace),
          b = !0 !== s.isVideoTexture,
          M = void 0 === h.__version || !0 === l,
          w = u.dataReady,
          C = N(s, g);
        if (W(e.TEXTURE_CUBE_MAP, s), s.isDepthTexture) {
          if (y = R(1027 === s.format, s.type), M) if (b) i.texStorage2D(e.TEXTURE_CUBE_MAP, 1, y, g.width, g.height);else for (let t = 0; t < 6; t++) i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X + t, 0, y, g.width, g.height, 0, x, _, null);
        } else if (p) {
          b && M && i.texStorage2D(e.TEXTURE_CUBE_MAP, C, y, g.width, g.height);
          for (let r = 0; r < 6; r++) {
            t = m[r].mipmaps;
            for (let n = 0; n < t.length; n++) {
              let a = t[n];
              1023 !== s.format ? null !== x ? b ? w && i.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X + r, n, 0, 0, a.width, a.height, x, a.data) : i.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X + r, n, y, a.width, a.height, 0, a.data) : v("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()") : b ? w && i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X + r, n, 0, 0, a.width, a.height, x, _, a.data) : i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X + r, n, y, a.width, a.height, 0, x, _, a.data);
            }
          }
        } else {
          if (t = s.mipmaps, b && M) {
            t.length > 0 && C++;
            let r = er(m[0]);
            i.texStorage2D(e.TEXTURE_CUBE_MAP, C, y, r.width, r.height);
          }
          for (let r = 0; r < 6; r++) if (f) {
            b ? w && i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X + r, 0, 0, 0, m[r].width, m[r].height, x, _, m[r].data) : i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X + r, 0, y, m[r].width, m[r].height, 0, x, _, m[r].data);
            for (let n = 0; n < t.length; n++) {
              let a = t[n].image[r].image;
              b ? w && i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X + r, n + 1, 0, 0, a.width, a.height, x, _, a.data) : i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X + r, n + 1, y, a.width, a.height, 0, x, _, a.data);
            }
          } else {
            b ? w && i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X + r, 0, 0, 0, x, _, m[r]) : i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X + r, 0, y, x, _, m[r]);
            for (let n = 0; n < t.length; n++) {
              let a = t[n];
              b ? w && i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X + r, n + 1, 0, 0, x, _, a.image[r]) : i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X + r, n + 1, y, x, _, a.image[r]);
            }
          }
        }
        E(s) && !0 === s.mipmapsAutoUpdate && T(e.TEXTURE_CUBE_MAP), h.__version = u.version, s.onUpdate && s.onUpdate(s);
      }
      t.__version = s.version;
    }(o, t, s) : i.bindTexture(e.TEXTURE_CUBE_MAP, o.__webglTexture, e.TEXTURE0 + s);
  }
  let G = {
      1e3: e.REPEAT,
      1001: e.CLAMP_TO_EDGE,
      1002: e.MIRRORED_REPEAT
    },
    H = {
      1003: e.NEAREST,
      1004: e.NEAREST_MIPMAP_NEAREST,
      1005: e.NEAREST_MIPMAP_LINEAR,
      1006: e.LINEAR,
      1007: e.LINEAR_MIPMAP_NEAREST,
      1008: e.LINEAR_MIPMAP_LINEAR
    },
    V = {
      512: e.NEVER,
      519: e.ALWAYS,
      513: e.LESS,
      515: e.LEQUAL,
      514: e.EQUAL,
      518: e.GEQUAL,
      516: e.GREATER,
      517: e.NOTEQUAL
    };
  function W(i, a) {
    if ((1015 === a.type && !1 === t.has("OES_texture_float_linear") && (1006 === a.magFilter || 1007 === a.magFilter || 1005 === a.magFilter || 1008 === a.magFilter || 1006 === a.minFilter || 1007 === a.minFilter || 1005 === a.minFilter || 1008 === a.minFilter) && v("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."), e.texParameteri(i, e.TEXTURE_WRAP_S, G[a.wrapS]), e.texParameteri(i, e.TEXTURE_WRAP_T, G[a.wrapT]), (i === e.TEXTURE_3D || i === e.TEXTURE_2D_ARRAY) && e.texParameteri(i, e.TEXTURE_WRAP_R, G[a.wrapR]), e.texParameteri(i, e.TEXTURE_MAG_FILTER, H[a.magFilter]), e.texParameteri(i, e.TEXTURE_MIN_FILTER, H[a.minFilter]), a.compareFunction && (e.texParameteri(i, e.TEXTURE_COMPARE_MODE, e.COMPARE_REF_TO_TEXTURE), e.texParameteri(i, e.TEXTURE_COMPARE_FUNC, V[a.compareFunction])), !0 === t.has("EXT_texture_filter_anisotropic")) && 1003 !== a.magFilter && (1005 === a.minFilter || 1008 === a.minFilter) && (1015 !== a.type || !1 !== t.has("OES_texture_float_linear")) && (a.anisotropy > 1 || r.get(a).__currentAnisotropy)) {
      let s = t.get("EXT_texture_filter_anisotropic");
      e.texParameterf(i, s.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(a.anisotropy, n.getMaxAnisotropy())), r.get(a).__currentAnisotropy = a.anisotropy;
    }
  }
  function X(t, i) {
    let r,
      n = !1;
    void 0 === t.__webglInit && (t.__webglInit = !0, i.addEventListener("dispose", D), P(i));
    let a = i.source,
      o = _.get(a);
    void 0 === o && (o = {}, _.set(a, o));
    let l = ((r = []).push(i.wrapS), r.push(i.wrapT), r.push(i.wrapR || 0), r.push(i.magFilter), r.push(i.minFilter), r.push(i.anisotropy), r.push(i.internalFormat), r.push(i.format), r.push(i.type), r.push(i.generateMipmaps), r.push(i.mipmapsAutoUpdate), r.push(i.premultiplyAlpha), r.push(i.flipY), r.push(i.unpackAlignment), r.push(i.colorSpace), r.join());
    if (l !== t.__cacheKey) {
      void 0 === o[l] && (o[l] = {
        texture: e.createTexture(),
        usedTimes: 0
      }, s.memory.textures++, n = !0), o[l].usedTimes++;
      let r = o[t.__cacheKey];
      void 0 !== r && (o[t.__cacheKey].usedTimes--, 0 === r.usedTimes && O(i)), t.__cacheKey = l, t.__webglTexture = o[l].texture;
    }
    return n;
  }
  function $(e, t, i) {
    return Math.floor(Math.floor(e / i) / t);
  }
  function q(t, s, o) {
    let l = e.TEXTURE_2D;
    (s.isDataArrayTexture || s.isCompressedArrayTexture) && (l = e.TEXTURE_2D_ARRAY), s.isData3DTexture && (l = e.TEXTURE_3D);
    let u = X(t, s),
      h = s.source;
    i.bindTexture(l, t.__webglTexture, e.TEXTURE0 + o);
    let c = r.get(h);
    if (h.version !== c.__version || !0 === u) {
      let t;
      if (i.activeTexture(e.TEXTURE0 + o), !1 == ("u" > typeof ImageBitmap && s.image instanceof ImageBitmap)) {
        let t = F.getPrimaries(F.workingColorSpace),
          r = "" === s.colorSpace ? null : F.getPrimaries(s.colorSpace),
          n = "" === s.colorSpace || t === r ? e.NONE : e.BROWSER_DEFAULT_WEBGL;
        i.pixelStorei(e.UNPACK_FLIP_Y_WEBGL, s.flipY), i.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL, s.premultiplyAlpha), i.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL, n);
      }
      i.pixelStorei(e.UNPACK_ALIGNMENT, s.unpackAlignment);
      let r = S(s.image, !1, n.maxTextureSize);
      r = ei(s, r);
      let d = a.convert(s.format, s.colorSpace),
        p = a.convert(s.type),
        f = A(s.internalFormat, d, p, s.normalized, s.colorSpace, s.isVideoTexture);
      W(l, s);
      let m = s.mipmaps,
        x = !0 !== s.isVideoTexture,
        _ = void 0 === c.__version || !0 === u,
        y = h.dataReady,
        b = N(s, r);
      if (s.isDepthTexture) f = R(1027 === s.format, s.type), _ && (x ? i.texStorage2D(e.TEXTURE_2D, 1, f, r.width, r.height) : i.texImage2D(e.TEXTURE_2D, 0, f, r.width, r.height, 0, d, p, null));else if (s.isDataTexture) {
        if (m.length > 0) {
          x && _ && i.texStorage2D(e.TEXTURE_2D, b, f, m[0].width, m[0].height);
          for (let r = 0, n = m.length; r < n; r++) t = m[r], x ? y && i.texSubImage2D(e.TEXTURE_2D, r, 0, 0, t.width, t.height, d, p, t.data) : i.texImage2D(e.TEXTURE_2D, r, f, t.width, t.height, 0, d, p, t.data);
          s.generateMipmaps = !1;
        } else x ? (_ && i.texStorage2D(e.TEXTURE_2D, b, f, r.width, r.height), y && function (t, r, n, a) {
          let s = t.updateRanges;
          if (0 === s.length) i.texSubImage2D(e.TEXTURE_2D, 0, 0, 0, r.width, r.height, n, a, r.data);else {
            s.sort((e, t) => e.start - t.start);
            let o = 0;
            for (let e = 1; e < s.length; e++) {
              let t = s[o],
                i = s[e],
                n = t.start + t.count,
                a = $(i.start, r.width, 4),
                l = $(t.start, r.width, 4);
              i.start <= n + 1 && a === l && $(i.start + i.count - 1, r.width, 4) === a ? t.count = Math.max(t.count, i.start + i.count - t.start) : s[++o] = i;
            }
            s.length = o + 1;
            let l = i.getParameter(e.UNPACK_ROW_LENGTH),
              u = i.getParameter(e.UNPACK_SKIP_PIXELS),
              h = i.getParameter(e.UNPACK_SKIP_ROWS);
            i.pixelStorei(e.UNPACK_ROW_LENGTH, r.width);
            for (let t = 0, o = s.length; t < o; t++) {
              let o = s[t],
                l = Math.floor(o.start / 4),
                u = Math.ceil(o.count / 4),
                h = l % r.width,
                c = Math.floor(l / r.width);
              i.pixelStorei(e.UNPACK_SKIP_PIXELS, h), i.pixelStorei(e.UNPACK_SKIP_ROWS, c), i.texSubImage2D(e.TEXTURE_2D, 0, h, c, u, 1, n, a, r.data);
            }
            t.clearUpdateRanges(), i.pixelStorei(e.UNPACK_ROW_LENGTH, l), i.pixelStorei(e.UNPACK_SKIP_PIXELS, u), i.pixelStorei(e.UNPACK_SKIP_ROWS, h);
          }
        }(s, r, d, p)) : i.texImage2D(e.TEXTURE_2D, 0, f, r.width, r.height, 0, d, p, r.data);
      } else if (s.isCompressedTexture) {
        if (s.isCompressedArrayTexture) {
          x && _ && i.texStorage3D(e.TEXTURE_2D_ARRAY, b, f, m[0].width, m[0].height, r.depth);
          for (let n = 0, a = m.length; n < a; n++) if (t = m[n], 1023 !== s.format) {
            if (null !== d) {
              if (x) {
                if (y) if (s.layerUpdates.size > 0) {
                  let r = rm(t.width, t.height, s.format, s.type);
                  for (let a of s.layerUpdates) {
                    let s = t.data.subarray(a * r / t.data.BYTES_PER_ELEMENT, (a + 1) * r / t.data.BYTES_PER_ELEMENT);
                    i.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY, n, 0, 0, a, t.width, t.height, 1, d, s);
                  }
                } else i.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY, n, 0, 0, 0, t.width, t.height, r.depth, d, t.data);
              } else i.compressedTexImage3D(e.TEXTURE_2D_ARRAY, n, f, t.width, t.height, r.depth, 0, t.data, 0, 0);
            } else v("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");
          } else x ? y && i.texSubImage3D(e.TEXTURE_2D_ARRAY, n, 0, 0, 0, t.width, t.height, r.depth, d, p, t.data) : i.texImage3D(e.TEXTURE_2D_ARRAY, n, f, t.width, t.height, r.depth, 0, d, p, t.data);
          s.layerUpdates.size > 0 && s.clearLayerUpdates();
        } else {
          x && _ && i.texStorage2D(e.TEXTURE_2D, b, f, m[0].width, m[0].height);
          for (let r = 0, n = m.length; r < n; r++) t = m[r], 1023 !== s.format ? null !== d ? x ? y && i.compressedTexSubImage2D(e.TEXTURE_2D, r, 0, 0, t.width, t.height, d, t.data) : i.compressedTexImage2D(e.TEXTURE_2D, r, f, t.width, t.height, 0, t.data) : v("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()") : x ? y && i.texSubImage2D(e.TEXTURE_2D, r, 0, 0, t.width, t.height, d, p, t.data) : i.texImage2D(e.TEXTURE_2D, r, f, t.width, t.height, 0, d, p, t.data);
        }
      } else if (s.isDataArrayTexture) {
        if (x) {
          if (_ && i.texStorage3D(e.TEXTURE_2D_ARRAY, b, f, r.width, r.height, r.depth), y) if (s.layerUpdates.size > 0) {
            let t = rm(r.width, r.height, s.format, s.type);
            for (let n of s.layerUpdates) {
              let a = r.data.subarray(n * t / r.data.BYTES_PER_ELEMENT, (n + 1) * t / r.data.BYTES_PER_ELEMENT);
              i.texSubImage3D(e.TEXTURE_2D_ARRAY, 0, 0, 0, n, r.width, r.height, 1, d, p, a);
            }
            s.clearLayerUpdates();
          } else i.texSubImage3D(e.TEXTURE_2D_ARRAY, 0, 0, 0, 0, r.width, r.height, r.depth, d, p, r.data);
        } else i.texImage3D(e.TEXTURE_2D_ARRAY, 0, f, r.width, r.height, r.depth, 0, d, p, r.data);
      } else if (s.isData3DTexture) x ? (_ && i.texStorage3D(e.TEXTURE_3D, b, f, r.width, r.height, r.depth), y && i.texSubImage3D(e.TEXTURE_3D, 0, 0, 0, 0, r.width, r.height, r.depth, d, p, r.data)) : i.texImage3D(e.TEXTURE_3D, 0, f, r.width, r.height, r.depth, 0, d, p, r.data);else if (s.isFramebufferTexture) {
        if (_) if (x) i.texStorage2D(e.TEXTURE_2D, b, f, r.width, r.height);else {
          let t = r.width,
            n = r.height;
          for (let r = 0; r < b; r++) i.texImage2D(e.TEXTURE_2D, r, f, t, n, 0, d, p, null), t >>= 1, n >>= 1;
        }
      } else if (s.isHTMLTexture) {
        if ("texElementImage2D" in e) {
          let t = e.canvas;
          if (t.hasAttribute("layoutsubtree") || t.setAttribute("layoutsubtree", "true"), r.parentNode !== t) {
            t.appendChild(r), g.add(s), t.onpaint = e => {
              let t = e.changedElements;
              for (let e of g) t.includes(e.image) && (e.needsUpdate = !0);
            }, t.requestPaint();
            return;
          }
          if (3 === e.texElementImage2D.length) e.texElementImage2D(e.TEXTURE_2D, e.RGBA8, r);else {
            let t = e.RGBA,
              i = e.RGBA,
              n = e.UNSIGNED_BYTE;
            e.texElementImage2D(e.TEXTURE_2D, 0, t, i, n, r);
          }
          e.texParameteri(e.TEXTURE_2D, e.TEXTURE_MIN_FILTER, e.LINEAR), e.texParameteri(e.TEXTURE_2D, e.TEXTURE_WRAP_S, e.CLAMP_TO_EDGE), e.texParameteri(e.TEXTURE_2D, e.TEXTURE_WRAP_T, e.CLAMP_TO_EDGE);
        }
      } else if (m.length > 0) {
        if (x && _) {
          let t = er(m[0]);
          i.texStorage2D(e.TEXTURE_2D, b, f, t.width, t.height);
        }
        for (let r = 0, n = m.length; r < n; r++) t = m[r], x ? y && i.texSubImage2D(e.TEXTURE_2D, r, 0, 0, d, p, t) : i.texImage2D(e.TEXTURE_2D, r, f, d, p, t);
        s.generateMipmaps = !1;
      } else if (x) {
        if (_) {
          let t = er(r);
          i.texStorage2D(e.TEXTURE_2D, b, f, t.width, t.height);
        }
        y && i.texSubImage2D(e.TEXTURE_2D, 0, 0, 0, d, p, r);
      } else i.texImage2D(e.TEXTURE_2D, 0, f, d, p, r);
      E(s) && !0 === s.mipmapsAutoUpdate && T(l), c.__version = h.version, s.onUpdate && s.onUpdate(s);
    }
    t.__version = s.version;
  }
  function Y(t, n, s, o, u, h) {
    let c = a.convert(s.format, s.colorSpace),
      d = a.convert(s.type),
      p = A(s.internalFormat, c, d, s.normalized, s.colorSpace),
      f = r.get(n),
      m = r.get(s);
    if (m.__renderTarget = n, !f.__hasExternalTextures) {
      let t = Math.max(1, n.width >> h),
        r = Math.max(1, n.height >> h);
      u === e.TEXTURE_3D || u === e.TEXTURE_2D_ARRAY ? i.texImage3D(u, h, p, t, r, n.depth, 0, c, d, null) : i.texImage2D(u, h, p, t, r, 0, c, d, null);
    }
    i.bindFramebuffer(e.FRAMEBUFFER, t), et(n) ? l.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER, o, u, m.__webglTexture, 0, ee(n)) : (u === e.TEXTURE_2D || u >= e.TEXTURE_CUBE_MAP_POSITIVE_X && u <= e.TEXTURE_CUBE_MAP_NEGATIVE_Z) && e.framebufferTexture2D(e.FRAMEBUFFER, o, u, m.__webglTexture, h), i.bindFramebuffer(e.FRAMEBUFFER, null);
  }
  function Z(t, i, r) {
    if (e.bindRenderbuffer(e.RENDERBUFFER, t), i.depthBuffer) {
      let n = i.depthTexture,
        a = n && n.isDepthTexture ? n.type : null,
        s = R(i.stencilBuffer, a),
        o = i.stencilBuffer ? e.DEPTH_STENCIL_ATTACHMENT : e.DEPTH_ATTACHMENT;
      et(i) ? l.renderbufferStorageMultisampleEXT(e.RENDERBUFFER, ee(i), s, i.width, i.height) : r ? e.renderbufferStorageMultisample(e.RENDERBUFFER, ee(i), s, i.width, i.height) : e.renderbufferStorage(e.RENDERBUFFER, s, i.width, i.height), e.framebufferRenderbuffer(e.FRAMEBUFFER, o, e.RENDERBUFFER, t);
    } else {
      let t = i.textures;
      for (let n = 0; n < t.length; n++) {
        let s = t[n],
          o = a.convert(s.format, s.colorSpace),
          u = a.convert(s.type),
          h = A(s.internalFormat, o, u, s.normalized, s.colorSpace);
        et(i) ? l.renderbufferStorageMultisampleEXT(e.RENDERBUFFER, ee(i), h, i.width, i.height) : r ? e.renderbufferStorageMultisample(e.RENDERBUFFER, ee(i), h, i.width, i.height) : e.renderbufferStorage(e.RENDERBUFFER, h, i.width, i.height);
      }
    }
    e.bindRenderbuffer(e.RENDERBUFFER, null);
  }
  function K(t, n, a) {
    let s = !0 === n.isWebGLCubeRenderTarget;
    if (i.bindFramebuffer(e.FRAMEBUFFER, t), !(n.depthTexture && n.depthTexture.isDepthTexture)) throw Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");
    let o = r.get(n.depthTexture);
    o.__renderTarget = n;
    let u = s ? n.depthTexture.image[0] : n.depthTexture.image;
    o.__webglTexture && u.width === n.width && u.height === n.height || (u.width = n.width, u.height = n.height, n.depthTexture.needsUpdate = !0), s ? j(n.depthTexture, 0) : z(n.depthTexture, 0);
    let h = o.__webglTexture,
      c = ee(n),
      d = s ? e.TEXTURE_CUBE_MAP_POSITIVE_X + a : e.TEXTURE_2D,
      p = 1027 === n.depthTexture.format ? e.DEPTH_STENCIL_ATTACHMENT : e.DEPTH_ATTACHMENT;
    if (1026 === n.depthTexture.format) et(n) ? l.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER, p, d, h, 0, c) : e.framebufferTexture2D(e.FRAMEBUFFER, p, d, h, 0);else if (1027 === n.depthTexture.format) et(n) ? l.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER, p, d, h, 0, c) : e.framebufferTexture2D(e.FRAMEBUFFER, p, d, h, 0);else throw Error("THREE.WebGLTextures: Unknown depthTexture format.");
  }
  function J(t) {
    let n = r.get(t),
      a = !0 === t.isWebGLCubeRenderTarget;
    if (n.__boundDepthTexture !== t.depthTexture) {
      let e = t.depthTexture;
      if (n.__depthDisposeCallback && n.__depthDisposeCallback(), e) {
        let t = () => {
          delete n.__boundDepthTexture, delete n.__depthDisposeCallback, e.removeEventListener("dispose", t);
        };
        e.addEventListener("dispose", t), n.__depthDisposeCallback = t;
      }
      n.__boundDepthTexture = e;
    }
    if (t.depthTexture && !n.__autoAllocateDepthBuffer) {
      if (a) for (let e = 0; e < 6; e++) K(n.__webglFramebuffer[e], t, e);else t.texture.mipmaps.length > 0 ? K(n.__webglFramebuffer[0], t, 0) : K(n.__webglFramebuffer, t, 0);
    } else if (a) {
      n.__webglDepthbuffer = [];
      for (let r = 0; r < 6; r++) if (i.bindFramebuffer(e.FRAMEBUFFER, n.__webglFramebuffer[r]), void 0 === n.__webglDepthbuffer[r]) n.__webglDepthbuffer[r] = e.createRenderbuffer(), Z(n.__webglDepthbuffer[r], t, !1);else {
        let i = t.stencilBuffer ? e.DEPTH_STENCIL_ATTACHMENT : e.DEPTH_ATTACHMENT,
          a = n.__webglDepthbuffer[r];
        e.bindRenderbuffer(e.RENDERBUFFER, a), e.framebufferRenderbuffer(e.FRAMEBUFFER, i, e.RENDERBUFFER, a);
      }
    } else if (t.texture.mipmaps.length > 0 ? i.bindFramebuffer(e.FRAMEBUFFER, n.__webglFramebuffer[0]) : i.bindFramebuffer(e.FRAMEBUFFER, n.__webglFramebuffer), void 0 === n.__webglDepthbuffer) n.__webglDepthbuffer = e.createRenderbuffer(), Z(n.__webglDepthbuffer, t, !1);else {
      let i = t.stencilBuffer ? e.DEPTH_STENCIL_ATTACHMENT : e.DEPTH_ATTACHMENT,
        r = n.__webglDepthbuffer;
      e.bindRenderbuffer(e.RENDERBUFFER, r), e.framebufferRenderbuffer(e.FRAMEBUFFER, i, e.RENDERBUFFER, r);
    }
    i.bindFramebuffer(e.FRAMEBUFFER, null);
  }
  let Q = [];
  function ee(e) {
    return Math.min(n.maxSamples, e.samples);
  }
  function et(e) {
    let i = r.get(e);
    return e.samples > 0 && !0 === t.has("WEBGL_multisampled_render_to_texture") && !1 !== i.__useRenderToTexture;
  }
  function ei(e, t) {
    let i = e.colorSpace,
      r = e.format,
      n = e.type;
    return !0 === e.isCompressedTexture || !0 === e.isVideoTexture || i !== u && "" !== i && (F.getTransfer(i) === c ? (1023 !== r || 1009 !== n) && v("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.") : x("WebGLTextures: Unsupported texture color space:", i)), t;
  }
  function er(e) {
    return "u" > typeof HTMLImageElement && e instanceof HTMLImageElement ? (f.width = e.naturalWidth || e.width, f.height = e.naturalHeight || e.height) : "u" > typeof VideoFrame && e instanceof VideoFrame ? (f.width = e.displayWidth, f.height = e.displayHeight) : (f.width = e.width, f.height = e.height), f;
  }
  this.allocateTextureUnit = function () {
    let e = B;
    return e >= n.maxTextures && v("WebGLTextures: Trying to use " + (e + 1) + " texture units while this GPU supports only " + n.maxTextures), B += 1, e;
  }, this.resetTextureUnits = function () {
    B = 0;
  }, this.getTextureUnits = function () {
    return B;
  }, this.setTextureUnits = function (e) {
    B = e;
  }, this.setTexture2D = z, this.setTexture2DArray = function (t, n) {
    let a = r.get(t);
    !1 === t.isRenderTargetTexture && t.version > 0 && a.__version !== t.version ? q(a, t, n) : (t.isExternalTexture && (a.__webglTexture = t.sourceTexture ? t.sourceTexture : null), i.bindTexture(e.TEXTURE_2D_ARRAY, a.__webglTexture, e.TEXTURE0 + n));
  }, this.setTexture3D = function (t, n) {
    let a = r.get(t);
    !1 === t.isRenderTargetTexture && t.version > 0 && a.__version !== t.version ? q(a, t, n) : i.bindTexture(e.TEXTURE_3D, a.__webglTexture, e.TEXTURE0 + n);
  }, this.setTextureCube = j, this.rebindTextures = function (t, i, n) {
    let a = r.get(t);
    void 0 !== i && Y(a.__webglFramebuffer, t, t.texture, e.COLOR_ATTACHMENT0, e.TEXTURE_2D, 0), void 0 !== n && J(t);
  }, this.setupRenderTarget = function (t) {
    let n = t.texture,
      o = r.get(t),
      l = r.get(n);
    t.addEventListener("dispose", I), P(t);
    let u = t.textures,
      h = !0 === t.isWebGLCubeRenderTarget,
      c = u.length > 1;
    if (!c && (void 0 === l.__webglTexture && (l.__webglTexture = e.createTexture()), l.__version = n.version, s.memory.textures++), h) {
      o.__webglFramebuffer = [];
      for (let t = 0; t < 6; t++) if (n.mipmaps.length > 0) {
        o.__webglFramebuffer[t] = [];
        for (let i = 0; i < n.mipmaps.length; i++) o.__webglFramebuffer[t][i] = e.createFramebuffer();
      } else o.__webglFramebuffer[t] = e.createFramebuffer();
    } else {
      if (n.mipmaps.length > 0) {
        o.__webglFramebuffer = [];
        for (let t = 0; t < n.mipmaps.length; t++) o.__webglFramebuffer[t] = e.createFramebuffer();
      } else o.__webglFramebuffer = e.createFramebuffer();
      if (c) for (let t = 0, i = u.length; t < i; t++) {
        let i = r.get(u[t]);
        void 0 === i.__webglTexture && (i.__webglTexture = e.createTexture(), s.memory.textures++);
      }
      if (t.samples > 0 && !1 === et(t)) {
        o.__webglMultisampledFramebuffer = e.createFramebuffer(), o.__webglColorRenderbuffer = [], i.bindFramebuffer(e.FRAMEBUFFER, o.__webglMultisampledFramebuffer);
        for (let i = 0; i < u.length; i++) {
          let r = u[i];
          o.__webglColorRenderbuffer[i] = e.createRenderbuffer(), e.bindRenderbuffer(e.RENDERBUFFER, o.__webglColorRenderbuffer[i]);
          let n = a.convert(r.format, r.colorSpace),
            s = a.convert(r.type),
            l = A(r.internalFormat, n, s, r.normalized, r.colorSpace, !0 === t.isXRRenderTarget),
            h = ee(t);
          e.renderbufferStorageMultisample(e.RENDERBUFFER, h, l, t.width, t.height), e.framebufferRenderbuffer(e.FRAMEBUFFER, e.COLOR_ATTACHMENT0 + i, e.RENDERBUFFER, o.__webglColorRenderbuffer[i]);
        }
        e.bindRenderbuffer(e.RENDERBUFFER, null), t.depthBuffer && (o.__webglDepthRenderbuffer = e.createRenderbuffer(), Z(o.__webglDepthRenderbuffer, t, !0)), i.bindFramebuffer(e.FRAMEBUFFER, null);
      }
    }
    if (h) {
      i.bindTexture(e.TEXTURE_CUBE_MAP, l.__webglTexture), W(e.TEXTURE_CUBE_MAP, n);
      for (let i = 0; i < 6; i++) if (n.mipmaps.length > 0) for (let r = 0; r < n.mipmaps.length; r++) Y(o.__webglFramebuffer[i][r], t, n, e.COLOR_ATTACHMENT0, e.TEXTURE_CUBE_MAP_POSITIVE_X + i, r);else Y(o.__webglFramebuffer[i], t, n, e.COLOR_ATTACHMENT0, e.TEXTURE_CUBE_MAP_POSITIVE_X + i, 0);
      E(n) ? T(e.TEXTURE_CUBE_MAP) : n.mipmaps.length > 0 && e.texParameteri(e.TEXTURE_CUBE_MAP, e.TEXTURE_MAX_LEVEL, n.mipmaps.length - 1), i.unbindTexture();
    } else if (c) {
      for (let n = 0, a = u.length; n < a; n++) {
        let a = u[n],
          s = r.get(a),
          l = e.TEXTURE_2D;
        (t.isWebGL3DRenderTarget || t.isWebGLArrayRenderTarget) && (l = t.isWebGL3DRenderTarget ? e.TEXTURE_3D : e.TEXTURE_2D_ARRAY), i.bindTexture(l, s.__webglTexture), W(l, a), Y(o.__webglFramebuffer, t, a, e.COLOR_ATTACHMENT0 + n, l, 0), E(a) && T(l);
      }
      i.unbindTexture();
    } else {
      let r = e.TEXTURE_2D;
      if ((t.isWebGL3DRenderTarget || t.isWebGLArrayRenderTarget) && (r = t.isWebGL3DRenderTarget ? e.TEXTURE_3D : e.TEXTURE_2D_ARRAY), i.bindTexture(r, l.__webglTexture), W(r, n), n.mipmaps.length > 0) for (let i = 0; i < n.mipmaps.length; i++) Y(o.__webglFramebuffer[i], t, n, e.COLOR_ATTACHMENT0, r, i);else Y(o.__webglFramebuffer, t, n, e.COLOR_ATTACHMENT0, r, 0);
      E(n) ? T(r) : n.mipmaps.length > 0 && e.texParameteri(r, e.TEXTURE_MAX_LEVEL, n.mipmaps.length - 1), i.unbindTexture();
    }
    t.depthBuffer && J(t);
  }, this.updateRenderTargetMipmap = function (t) {
    let n = t.textures;
    for (let a = 0, s = n.length; a < s; a++) {
      let s = n[a];
      if (E(s) && !0 === s.mipmapsAutoUpdate) {
        let n = t.isWebGLCubeRenderTarget ? e.TEXTURE_CUBE_MAP : t.isWebGL3DRenderTarget ? e.TEXTURE_3D : t.isWebGLArrayRenderTarget || t.isCompressedArrayTexture ? e.TEXTURE_2D_ARRAY : e.TEXTURE_2D,
          a = r.get(s).__webglTexture;
        i.bindTexture(n, a), T(n), i.unbindTexture();
      }
    }
  }, this.updateMultisampleRenderTarget = function (t) {
    if (t.samples > 0) {
      if (!1 === et(t)) {
        let n = t.textures,
          a = t.width,
          s = t.height,
          o = e.COLOR_BUFFER_BIT,
          l = t.stencilBuffer ? e.DEPTH_STENCIL_ATTACHMENT : e.DEPTH_ATTACHMENT,
          u = r.get(t),
          h = n.length > 1;
        if (h) for (let t = 0; t < n.length; t++) i.bindFramebuffer(e.FRAMEBUFFER, u.__webglMultisampledFramebuffer), e.framebufferRenderbuffer(e.FRAMEBUFFER, e.COLOR_ATTACHMENT0 + t, e.RENDERBUFFER, null), i.bindFramebuffer(e.FRAMEBUFFER, u.__webglFramebuffer), e.framebufferTexture2D(e.DRAW_FRAMEBUFFER, e.COLOR_ATTACHMENT0 + t, e.TEXTURE_2D, null, 0);
        i.bindFramebuffer(e.READ_FRAMEBUFFER, u.__webglMultisampledFramebuffer), t.texture.mipmaps.length > 0 ? i.bindFramebuffer(e.DRAW_FRAMEBUFFER, u.__webglFramebuffer[0]) : i.bindFramebuffer(e.DRAW_FRAMEBUFFER, u.__webglFramebuffer);
        for (let i = 0; i < n.length; i++) {
          if (t.resolveDepthBuffer && (t.depthBuffer && (o |= e.DEPTH_BUFFER_BIT), t.stencilBuffer && t.resolveStencilBuffer && (o |= e.STENCIL_BUFFER_BIT)), h) {
            e.framebufferRenderbuffer(e.READ_FRAMEBUFFER, e.COLOR_ATTACHMENT0, e.RENDERBUFFER, u.__webglColorRenderbuffer[i]);
            let t = r.get(n[i]).__webglTexture;
            e.framebufferTexture2D(e.DRAW_FRAMEBUFFER, e.COLOR_ATTACHMENT0, e.TEXTURE_2D, t, 0);
          }
          e.blitFramebuffer(0, 0, a, s, 0, 0, a, s, o, e.NEAREST), !0 === d && (Q.length = 0, Q.push(e.COLOR_ATTACHMENT0 + i), t.depthBuffer && !1 === t.storeMultisampledDepthBuffer && Q.push(l), e.invalidateFramebuffer(e.READ_FRAMEBUFFER, Q));
        }
        if (i.bindFramebuffer(e.READ_FRAMEBUFFER, null), i.bindFramebuffer(e.DRAW_FRAMEBUFFER, null), h) for (let t = 0; t < n.length; t++) {
          i.bindFramebuffer(e.FRAMEBUFFER, u.__webglMultisampledFramebuffer), e.framebufferRenderbuffer(e.FRAMEBUFFER, e.COLOR_ATTACHMENT0 + t, e.RENDERBUFFER, u.__webglColorRenderbuffer[t]);
          let a = r.get(n[t]).__webglTexture;
          i.bindFramebuffer(e.FRAMEBUFFER, u.__webglFramebuffer), e.framebufferTexture2D(e.DRAW_FRAMEBUFFER, e.COLOR_ATTACHMENT0 + t, e.TEXTURE_2D, a, 0);
        }
        i.bindFramebuffer(e.DRAW_FRAMEBUFFER, u.__webglMultisampledFramebuffer);
      } else if (t.depthBuffer && !1 === t.storeMultisampledDepthBuffer && d) {
        let i = t.stencilBuffer ? e.DEPTH_STENCIL_ATTACHMENT : e.DEPTH_ATTACHMENT;
        e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER, [i]);
      }
    }
  }, this.setupDepthRenderbuffer = J, this.setupFrameBufferTexture = Y, this.useMultisampledRTT = et, this.dispose = function () {
    for (let e of y) {
      let t = e.deref();
      void 0 !== t && (!0 === t.isRenderTarget ? k(t) : U(t));
    }
    y.clear(), g.clear();
  };
}
function ab(e, t) {
  return {
    convert: function (i, r = "") {
      let n,
        a = F.getTransfer(r);
      if (1009 === i) return e.UNSIGNED_BYTE;
      if (1017 === i) return e.UNSIGNED_SHORT_4_4_4_4;
      if (1018 === i) return e.UNSIGNED_SHORT_5_5_5_1;
      if (35902 === i) return e.UNSIGNED_INT_5_9_9_9_REV;
      if (35899 === i) return e.UNSIGNED_INT_10F_11F_11F_REV;
      if (1010 === i) return e.BYTE;
      if (1011 === i) return e.SHORT;
      if (1012 === i) return e.UNSIGNED_SHORT;
      if (1013 === i) return e.INT;
      if (1014 === i) return e.UNSIGNED_INT;
      if (1015 === i) return e.FLOAT;
      if (1016 === i) return e.HALF_FLOAT;
      if (1021 === i) return e.ALPHA;
      if (1022 === i) return e.RGB;
      if (1023 === i) return e.RGBA;
      if (1026 === i) return e.DEPTH_COMPONENT;
      if (1027 === i) return e.DEPTH_STENCIL;
      if (1028 === i) return e.RED;
      if (1029 === i) return e.RED_INTEGER;
      if (1030 === i) return e.RG;
      if (1031 === i) return e.RG_INTEGER;
      if (1033 === i) return e.RGBA_INTEGER;
      if (33776 === i || 33777 === i || 33778 === i || 33779 === i) if (a === c) {
        if (null === (n = t.get("WEBGL_compressed_texture_s3tc_srgb"))) return null;
        if (33776 === i) return n.COMPRESSED_SRGB_S3TC_DXT1_EXT;
        if (33777 === i) return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;
        if (33778 === i) return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;
        if (33779 === i) return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT;
      } else {
        if (null === (n = t.get("WEBGL_compressed_texture_s3tc"))) return null;
        if (33776 === i) return n.COMPRESSED_RGB_S3TC_DXT1_EXT;
        if (33777 === i) return n.COMPRESSED_RGBA_S3TC_DXT1_EXT;
        if (33778 === i) return n.COMPRESSED_RGBA_S3TC_DXT3_EXT;
        if (33779 === i) return n.COMPRESSED_RGBA_S3TC_DXT5_EXT;
      }
      if (35840 === i || 35841 === i || 35842 === i || 35843 === i) {
        if (null === (n = t.get("WEBGL_compressed_texture_pvrtc"))) return null;
        if (35840 === i) return n.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;
        if (35841 === i) return n.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;
        if (35842 === i) return n.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;
        if (35843 === i) return n.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG;
      }
      if (36196 === i || 37492 === i || 37496 === i || 37488 === i || 37489 === i || 37490 === i || 37491 === i) {
        if (null === (n = t.get("WEBGL_compressed_texture_etc"))) return null;
        if (36196 === i || 37492 === i) return a === c ? n.COMPRESSED_SRGB8_ETC2 : n.COMPRESSED_RGB8_ETC2;
        if (37496 === i) return a === c ? n.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC : n.COMPRESSED_RGBA8_ETC2_EAC;
        if (37488 === i) return n.COMPRESSED_R11_EAC;
        if (37489 === i) return n.COMPRESSED_SIGNED_R11_EAC;
        if (37490 === i) return n.COMPRESSED_RG11_EAC;
        if (37491 === i) return n.COMPRESSED_SIGNED_RG11_EAC;
      }
      if (37808 === i || 37809 === i || 37810 === i || 37811 === i || 37812 === i || 37813 === i || 37814 === i || 37815 === i || 37816 === i || 37817 === i || 37818 === i || 37819 === i || 37820 === i || 37821 === i) {
        if (null === (n = t.get("WEBGL_compressed_texture_astc"))) return null;
        if (37808 === i) return a === c ? n.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR : n.COMPRESSED_RGBA_ASTC_4x4_KHR;
        if (37809 === i) return a === c ? n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR : n.COMPRESSED_RGBA_ASTC_5x4_KHR;
        if (37810 === i) return a === c ? n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR : n.COMPRESSED_RGBA_ASTC_5x5_KHR;
        if (37811 === i) return a === c ? n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR : n.COMPRESSED_RGBA_ASTC_6x5_KHR;
        if (37812 === i) return a === c ? n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR : n.COMPRESSED_RGBA_ASTC_6x6_KHR;
        if (37813 === i) return a === c ? n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR : n.COMPRESSED_RGBA_ASTC_8x5_KHR;
        if (37814 === i) return a === c ? n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR : n.COMPRESSED_RGBA_ASTC_8x6_KHR;
        if (37815 === i) return a === c ? n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR : n.COMPRESSED_RGBA_ASTC_8x8_KHR;
        if (37816 === i) return a === c ? n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR : n.COMPRESSED_RGBA_ASTC_10x5_KHR;
        if (37817 === i) return a === c ? n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR : n.COMPRESSED_RGBA_ASTC_10x6_KHR;
        if (37818 === i) return a === c ? n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR : n.COMPRESSED_RGBA_ASTC_10x8_KHR;
        if (37819 === i) return a === c ? n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR : n.COMPRESSED_RGBA_ASTC_10x10_KHR;
        if (37820 === i) return a === c ? n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR : n.COMPRESSED_RGBA_ASTC_12x10_KHR;
        if (37821 === i) return a === c ? n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR : n.COMPRESSED_RGBA_ASTC_12x12_KHR;
      }
      if (36492 === i || 36494 === i || 36495 === i) {
        if (null === (n = t.get("EXT_texture_compression_bptc"))) return null;
        if (36492 === i) return a === c ? n.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT : n.COMPRESSED_RGBA_BPTC_UNORM_EXT;
        if (36494 === i) return n.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;
        if (36495 === i) return n.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT;
      }
      if (36283 === i || 36284 === i || 36285 === i || 36286 === i) {
        if (null === (n = t.get("EXT_texture_compression_rgtc"))) return null;
        if (36283 === i) return n.COMPRESSED_RED_RGTC1_EXT;
        if (36284 === i) return n.COMPRESSED_SIGNED_RED_RGTC1_EXT;
        if (36285 === i) return n.COMPRESSED_RED_GREEN_RGTC2_EXT;
        if (36286 === i) return n.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT;
      }
      return 1020 === i ? e.UNSIGNED_INT_24_8 : void 0 !== e[i] ? e[i] : null;
    }
  };
}
let aM = `
void main() {

	gl_Position = vec4( position, 1.0 );

}`,
  aw = `
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;
class aS {
  constructor() {
    this.texture = null, this.mesh = null, this.depthNear = 0, this.depthFar = 0;
  }
  init(e, t) {
    if (null === this.texture) {
      let i = new ic(e.texture);
      (e.depthNear !== t.depthNear || e.depthFar !== t.depthFar) && (this.depthNear = e.depthNear, this.depthFar = e.depthFar), this.texture = i;
    }
  }
  getMesh(e) {
    if (null !== this.texture && null === this.mesh) {
      let t = e.cameras[0].viewport,
        i = new ij({
          vertexShader: aM,
          fragmentShader: aw,
          uniforms: {
            depthColor: {
              value: this.texture
            },
            depthWidth: {
              value: t.z
            },
            depthHeight: {
              value: t.w
            }
          }
        });
      this.mesh = new tG(new ik(20, 20), i);
    }
    return this.mesh;
  }
  reset() {
    this.texture = null, this.mesh = null;
  }
  getDepthTexture() {
    return this.texture;
  }
}
class aE extends b {
  constructor(e, t) {
    super();
    let i = this,
      r = null,
      n = 1,
      a = null,
      s = "local-floor",
      o = 1,
      l = null,
      u = null,
      h = null,
      c = null,
      d = null,
      p = null,
      f = "u" > typeof XRWebGLBinding,
      m = new aS(),
      g = {},
      x = t.getContextAttributes(),
      _ = null,
      y = null,
      b = [],
      M = [],
      w = new C(),
      E = null,
      T = null,
      A = new rr();
    A.viewport = new $();
    let R = new rr();
    R.viewport = new $();
    let N = [A, R],
      P = new rs(),
      L = null,
      D = null;
    function I(e) {
      let t = M.indexOf(e.inputSource);
      if (-1 === t) return;
      let i = b[t];
      void 0 !== i && (i.update(e.inputSource, e.frame, l || a), i.dispatchEvent({
        type: e.type,
        data: e.inputSource
      }));
    }
    function U() {
      r.removeEventListener("select", I), r.removeEventListener("selectstart", I), r.removeEventListener("selectend", I), r.removeEventListener("squeeze", I), r.removeEventListener("squeezestart", I), r.removeEventListener("squeezeend", I), r.removeEventListener("end", U), r.removeEventListener("inputsourceschange", k);
      for (let e = 0; e < b.length; e++) {
        let t = M[e];
        null !== t && (M[e] = null, b[e].disconnect(t));
      }
      for (let e in L = null, D = null, m.reset(), g) delete g[e];
      if (e.setRenderTarget(_), d = null, c = null, h = null, r = null, y = null, B.stop(), i.isPresenting = !1, e.setPixelRatio(E), e.setSize(w.width, w.height, !1), null !== T) {
        let e = T.camera;
        e.fov = T.fov, e.zoom = T.zoom, e.updateProjectionMatrix(), T = null;
      }
      i.dispatchEvent({
        type: "sessionend"
      });
    }
    function k(e) {
      for (let t = 0; t < e.removed.length; t++) {
        let i = e.removed[t],
          r = M.indexOf(i);
        r >= 0 && (M[r] = null, b[r].disconnect(i));
      }
      for (let t = 0; t < e.added.length; t++) {
        let i = e.added[t],
          r = M.indexOf(i);
        if (-1 === r) {
          for (let e = 0; e < b.length; e++) if (e >= M.length) {
            M.push(i), r = e;
            break;
          } else if (null === M[e]) {
            M[e] = i, r = e;
            break;
          }
          if (-1 === r) break;
        }
        let n = b[r];
        n && n.connect(i);
      }
    }
    function F(e, t) {
      null === t ? e.matrixWorld.copy(e.matrix) : e.matrixWorld.multiplyMatrices(t.matrixWorld, e.matrix), e.matrixWorldInverse.copy(e.matrixWorld).invert();
    }
    this.cameraAutoUpdate = !0, this.enabled = !1, this.isPresenting = !1, this.getController = function (e) {
      let t = b[e];
      return void 0 === t && (t = new eA(), b[e] = t), t.getTargetRaySpace();
    }, this.getControllerGrip = function (e) {
      let t = b[e];
      return void 0 === t && (t = new eA(), b[e] = t), t.getGripSpace();
    }, this.getHand = function (e) {
      let t = b[e];
      return void 0 === t && (t = new eA(), b[e] = t), t.getHandSpace();
    }, this.setFramebufferScaleFactor = function (e) {
      n = e, !0 === i.isPresenting && v("WebXRManager: Cannot change framebuffer scale while presenting.");
    }, this.setReferenceSpaceType = function (e) {
      s = e, !0 === i.isPresenting && v("WebXRManager: Cannot change reference space type while presenting.");
    }, this.getReferenceSpace = function () {
      return l || a;
    }, this.setReferenceSpace = function (e) {
      l = e;
    }, this.getBaseLayer = function () {
      return null !== c ? c : d;
    }, this.getBinding = function () {
      return null === h && f && (h = new XRWebGLBinding(r, t)), h;
    }, this.getFrame = function () {
      return p;
    }, this.getSession = function () {
      return r;
    }, this.setSession = async function (u) {
      if (null !== (r = u)) {
        if (_ = e.getRenderTarget(), r.addEventListener("select", I), r.addEventListener("selectstart", I), r.addEventListener("selectend", I), r.addEventListener("squeeze", I), r.addEventListener("squeezestart", I), r.addEventListener("squeezeend", I), r.addEventListener("end", U), r.addEventListener("inputsourceschange", k), !0 !== x.xrCompatible && (await t.makeXRCompatible()), E = e.getPixelRatio(), e.getSize(w), f && "createProjectionLayer" in XRWebGLBinding.prototype) {
          let i = null,
            a = null,
            s = null;
          x.depth && (s = x.stencil ? t.DEPTH24_STENCIL8 : t.DEPTH_COMPONENT24, i = x.stencil ? 1027 : 1026, a = x.stencil ? 1020 : 1014);
          let o = {
            colorFormat: t.RGBA8,
            depthFormat: s,
            scaleFactor: n
          };
          c = (h = this.getBinding()).createProjectionLayer(o), r.updateRenderState({
            layers: [c]
          }), e.setPixelRatio(1), e.setSize(c.textureWidth, c.textureHeight, !1), y = new Y(c.textureWidth, c.textureHeight, {
            format: 1023,
            type: 1009,
            depthTexture: new iu(c.textureWidth, c.textureHeight, a, void 0, void 0, void 0, void 0, void 0, void 0, i),
            stencilBuffer: x.stencil,
            colorSpace: e.outputColorSpace,
            samples: 4 * !!x.antialias,
            resolveDepthBuffer: !1 === c.ignoreDepthValues,
            resolveStencilBuffer: !1 === c.ignoreDepthValues,
            storeMultisampledDepthBuffer: !1 === c.ignoreDepthValues,
            storeMultisampledStencilBuffer: !1 === c.ignoreDepthValues
          });
        } else {
          let i = {
            antialias: x.antialias,
            alpha: !0,
            depth: x.depth,
            stencil: x.stencil,
            framebufferScaleFactor: n
          };
          d = new XRWebGLLayer(r, t, i), r.updateRenderState({
            baseLayer: d
          }), e.setPixelRatio(1), e.setSize(d.framebufferWidth, d.framebufferHeight, !1), y = new Y(d.framebufferWidth, d.framebufferHeight, {
            format: 1023,
            type: 1009,
            colorSpace: e.outputColorSpace,
            stencilBuffer: x.stencil,
            resolveDepthBuffer: !1 === d.ignoreDepthValues,
            resolveStencilBuffer: !1 === d.ignoreDepthValues,
            storeMultisampledDepthBuffer: !1 === d.ignoreDepthValues,
            storeMultisampledStencilBuffer: !1 === d.ignoreDepthValues
          });
        }
        y.isXRRenderTarget = !0, this.setFoveation(o), l = null, a = await r.requestReferenceSpace(s), B.setContext(r), B.start(), i.isPresenting = !0, i.dispatchEvent({
          type: "sessionstart"
        });
      }
    }, this.getEnvironmentBlendMode = function () {
      if (null !== r) return r.environmentBlendMode;
    }, this.getDepthTexture = function () {
      return m.getDepthTexture();
    }, this.updateCamera = function (e) {
      var t, i, n;
      if (null === r) return;
      let a = e.near,
        s = e.far;
      null !== m.texture && (m.depthNear > 0 && (a = m.depthNear), m.depthFar > 0 && (s = m.depthFar)), P.near = R.near = A.near = a, P.far = R.far = A.far = s, (L !== P.near || D !== P.far) && (r.updateRenderState({
        depthNear: P.near,
        depthFar: P.far
      }), L = P.near, D = P.far), P.layers.mask = 6 | e.layers.mask, A.layers.mask = -5 & P.layers.mask, R.layers.mask = -3 & P.layers.mask;
      let o = e.parent,
        l = P.cameras;
      F(P, o);
      for (let e = 0; e < l.length; e++) F(l[e], o);
      P.projectionMatrix.copy(A.projectionMatrix), P.projectionMatrixInverse.copy(A.projectionMatrixInverse), null === T && e.isPerspectiveCamera && (T = {
        camera: e,
        fov: e.fov,
        zoom: e.zoom
      }), t = e, i = P, null === (n = o) ? t.matrix.copy(i.matrixWorld) : (t.matrix.copy(n.matrixWorld), t.matrix.invert(), t.matrix.multiply(i.matrixWorld)), t.matrix.decompose(t.position, t.quaternion, t.scale), t.updateMatrixWorld(!0), t.projectionMatrix.copy(i.projectionMatrix), t.projectionMatrixInverse.copy(i.projectionMatrixInverse), t.isPerspectiveCamera && (t.fov = 2 * S * Math.atan(1 / t.projectionMatrix.elements[5]), t.zoom = 1);
    }, this.getCamera = function () {
      return P;
    }, this.getFoveation = function () {
      if (null !== c || null !== d) return o;
    }, this.setFoveation = function (e) {
      o = e, null !== c && (c.fixedFoveation = e), null !== d && void 0 !== d.fixedFoveation && (d.fixedFoveation = e);
    }, this.hasDepthSensing = function () {
      return null !== m.texture;
    }, this.getDepthSensingMesh = function () {
      return m.getMesh(P);
    }, this.getCameraTexture = function (e) {
      return g[e];
    };
    let O = null,
      B = new rg();
    B.setAnimationLoop(function (t, n) {
      if (u = n.getViewerPose(l || a), p = n, null !== u) {
        let t = u.views;
        null !== d && (e.setRenderTargetFramebuffer(y, d.framebuffer), e.setRenderTarget(y));
        let n = !1;
        t.length !== P.cameras.length && (P.cameras.length = 0, n = !0);
        for (let i = 0; i < t.length; i++) {
          let r = t[i],
            a = null;
          if (null !== d) a = d.getViewport(r);else {
            let t = h.getViewSubImage(c, r);
            a = t.viewport, 0 === i && (e.setRenderTargetTextures(y, t.colorTexture, t.depthStencilTexture), e.setRenderTarget(y));
          }
          let s = N[i];
          void 0 === s && ((s = new rr()).layers.enable(i), s.viewport = new $(), N[i] = s), s.matrix.fromArray(r.transform.matrix), s.matrix.decompose(s.position, s.quaternion, s.scale), s.projectionMatrix.fromArray(r.projectionMatrix), s.projectionMatrixInverse.copy(s.projectionMatrix).invert(), s.viewport.set(a.x, a.y, a.width, a.height), 0 === i && (P.matrix.copy(s.matrix), P.matrix.decompose(P.position, P.quaternion, P.scale)), !0 === n && P.cameras.push(s);
        }
        let a = r.enabledFeatures;
        if (a && a.includes("depth-sensing") && "gpu-optimized" == r.depthUsage && f) {
          let e = (h = i.getBinding()).getDepthInformation(t[0]);
          e && e.isValid && e.texture && m.init(e, r.renderState);
        }
        if (a && a.includes("camera-access") && f) {
          e.state.unbindTexture(), h = i.getBinding();
          for (let e = 0; e < t.length; e++) {
            let i = t[e].camera;
            if (i) {
              let e = g[i];
              e || (e = new ic(), g[i] = e);
              let t = h.getCameraImage(i);
              e.sourceTexture = t;
            }
          }
        }
      }
      for (let e = 0; e < b.length; e++) {
        let t = M[e],
          i = b[e];
        null !== t && void 0 !== i && i.update(t, n, l || a);
      }
      O && O(t, n), n.detectedPlanes && i.dispatchEvent({
        type: "planesdetected",
        data: n
      }), p = null;
    }), this.setAnimationLoop = function (e) {
      O = e;
    }, this.dispose = function () {};
  }
}
let aT = new K(),
  aA = new D();
function aC(e, t) {
  function i(e, t) {
    !0 === e.matrixAutoUpdate && e.updateMatrix(), t.value.copy(e.matrix);
  }
  function r(e, r) {
    e.opacity.value = r.opacity, r.color && e.diffuse.value.copy(r.color), r.emissive && e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity), r.map && (e.map.value = r.map, i(r.map, e.mapTransform)), r.alphaMap && (e.alphaMap.value = r.alphaMap, i(r.alphaMap, e.alphaMapTransform)), r.bumpMap && (e.bumpMap.value = r.bumpMap, i(r.bumpMap, e.bumpMapTransform), e.bumpScale.value = r.bumpScale, 1 === r.side && (e.bumpScale.value *= -1)), r.normalMap && (e.normalMap.value = r.normalMap, i(r.normalMap, e.normalMapTransform), e.normalScale.value.copy(r.normalScale), 1 === r.side && e.normalScale.value.negate()), r.displacementMap && (e.displacementMap.value = r.displacementMap, i(r.displacementMap, e.displacementMapTransform), e.displacementScale.value = r.displacementScale, e.displacementBias.value = r.displacementBias), r.emissiveMap && (e.emissiveMap.value = r.emissiveMap, i(r.emissiveMap, e.emissiveMapTransform)), r.specularMap && (e.specularMap.value = r.specularMap, i(r.specularMap, e.specularMapTransform)), r.alphaTest > 0 && (e.alphaTest.value = r.alphaTest);
    let n = t.get(r),
      a = n.envMap,
      s = n.envMapRotation;
    a && (e.envMap.value = a, e.envMapRotation.value.setFromMatrix4(aT.makeRotationFromEuler(s)).transpose(), a.isCubeTexture && !1 === a.isRenderTargetTexture && e.envMapRotation.value.premultiply(aA), e.reflectivity.value = r.reflectivity, e.ior.value = r.ior, e.refractionRatio.value = r.refractionRatio), r.lightMap && (e.lightMap.value = r.lightMap, e.lightMapIntensity.value = r.lightMapIntensity, i(r.lightMap, e.lightMapTransform)), r.aoMap && (e.aoMap.value = r.aoMap, e.aoMapIntensity.value = r.aoMapIntensity, i(r.aoMap, e.aoMapTransform));
  }
  return {
    refreshFogUniforms: function (t, i) {
      i.color.getRGB(t.fogColor.value, iz(e)), i.isFog ? (t.fogNear.value = i.near, t.fogFar.value = i.far) : i.isFogExp2 && (t.fogDensity.value = i.density);
    },
    refreshMaterialUniforms: function (e, n, a, s, o) {
      var l, u, h, c, d, p, f, m, g, v, x, _, y, b, M, w, S, E, T, A, C, R, N;
      let P;
      n.isNodeMaterial ? n.uniformsNeedUpdate = !1 : n.isMeshBasicMaterial ? r(e, n) : n.isMeshLambertMaterial ? (r(e, n), n.envMap && (e.envMapIntensity.value = n.envMapIntensity)) : n.isMeshToonMaterial ? (r(e, n), l = e, (u = n).gradientMap && (l.gradientMap.value = u.gradientMap)) : n.isMeshPhongMaterial ? (r(e, n), h = e, c = n, h.specular.value.copy(c.specular), h.shininess.value = Math.max(c.shininess, 1e-4), n.envMap && (e.envMapIntensity.value = n.envMapIntensity)) : n.isMeshStandardMaterial ? (r(e, n), d = e, p = n, d.metalness.value = p.metalness, p.metalnessMap && (d.metalnessMap.value = p.metalnessMap, i(p.metalnessMap, d.metalnessMapTransform)), d.roughness.value = p.roughness, p.roughnessMap && (d.roughnessMap.value = p.roughnessMap, i(p.roughnessMap, d.roughnessMapTransform)), p.envMap && (d.envMapIntensity.value = p.envMapIntensity), n.isMeshPhysicalMaterial && (f = e, m = n, g = o, f.ior.value = m.ior, m.diffuseRoughness > 0 && (f.diffuseRoughness.value = m.diffuseRoughness, m.diffuseRoughnessMap && (f.diffuseRoughnessMap.value = m.diffuseRoughnessMap, i(m.diffuseRoughnessMap, f.diffuseRoughnessMapTransform))), m.sheen > 0 && (f.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen), f.sheenRoughness.value = m.sheenRoughness, m.sheenColorMap && (f.sheenColorMap.value = m.sheenColorMap, i(m.sheenColorMap, f.sheenColorMapTransform)), m.sheenRoughnessMap && (f.sheenRoughnessMap.value = m.sheenRoughnessMap, i(m.sheenRoughnessMap, f.sheenRoughnessMapTransform))), m.clearcoat > 0 && (f.clearcoat.value = m.clearcoat, f.clearcoatRoughness.value = m.clearcoatRoughness, m.clearcoatMap && (f.clearcoatMap.value = m.clearcoatMap, i(m.clearcoatMap, f.clearcoatMapTransform)), m.clearcoatRoughnessMap && (f.clearcoatRoughnessMap.value = m.clearcoatRoughnessMap, i(m.clearcoatRoughnessMap, f.clearcoatRoughnessMapTransform)), m.clearcoatNormalMap && (f.clearcoatNormalMap.value = m.clearcoatNormalMap, i(m.clearcoatNormalMap, f.clearcoatNormalMapTransform), f.clearcoatNormalScale.value.copy(m.clearcoatNormalScale), 1 === m.side && f.clearcoatNormalScale.value.negate())), m.dispersion > 0 && (f.dispersion.value = m.dispersion), m.retroreflectivity > 0 && (f.retroreflectivity.value = m.retroreflectivity), m.iridescence > 0 && (f.iridescence.value = m.iridescence, f.iridescenceIOR.value = m.iridescenceIOR, f.iridescenceThicknessMinimum.value = m.iridescenceThicknessMinimum, f.iridescenceThicknessMaximum.value = m.iridescenceThicknessMaximum, m.iridescenceMap && (f.iridescenceMap.value = m.iridescenceMap, i(m.iridescenceMap, f.iridescenceMapTransform)), m.iridescenceThicknessMap && (f.iridescenceThicknessMap.value = m.iridescenceThicknessMap, i(m.iridescenceThicknessMap, f.iridescenceThicknessMapTransform))), m.transmission > 0 && (f.transmission.value = m.transmission, f.transmissionSamplerMap.value = g.texture, f.transmissionSamplerSize.value.set(g.width, g.height), m.transmissionMap && (f.transmissionMap.value = m.transmissionMap, i(m.transmissionMap, f.transmissionMapTransform)), f.thickness.value = m.thickness, m.thicknessMap && (f.thicknessMap.value = m.thicknessMap, i(m.thicknessMap, f.thicknessMapTransform)), f.attenuationDistance.value = m.attenuationDistance, f.attenuationColor.value.copy(m.attenuationColor)), m.anisotropy > 0 && (f.anisotropyVector.value.set(m.anisotropy * Math.cos(m.anisotropyRotation), m.anisotropy * Math.sin(m.anisotropyRotation)), m.anisotropyMap && (f.anisotropyMap.value = m.anisotropyMap, i(m.anisotropyMap, f.anisotropyMapTransform))), f.specularIntensity.value = m.specularIntensity, f.specularColor.value.copy(m.specularColor), m.specularColorMap && (f.specularColorMap.value = m.specularColorMap, i(m.specularColorMap, f.specularColorMapTransform)), m.specularIntensityMap && (f.specularIntensityMap.value = m.specularIntensityMap, i(m.specularIntensityMap, f.specularIntensityMapTransform)))) : n.isMeshMatcapMaterial ? (r(e, n), v = e, (x = n).matcap && (v.matcap.value = x.matcap)) : n.isMeshDepthMaterial ? r(e, n) : n.isMeshDistanceMaterial ? (r(e, n), _ = e, y = n, P = t.get(y).light, _.referencePosition.value.setFromMatrixPosition(P.matrixWorld), _.nearDistance.value = P.shadow.camera.near, _.farDistance.value = P.shadow.camera.far) : n.isMeshNormalMaterial ? r(e, n) : n.isLineBasicMaterial ? (b = e, M = n, b.diffuse.value.copy(M.color), b.opacity.value = M.opacity, M.map && (b.map.value = M.map, i(M.map, b.mapTransform)), n.isLineDashedMaterial && (w = e, S = n, w.dashSize.value = S.dashSize, w.totalSize.value = S.dashSize + S.gapSize, w.scale.value = S.scale)) : n.isPointsMaterial ? (E = e, T = n, A = a, C = s, E.diffuse.value.copy(T.color), E.opacity.value = T.opacity, E.size.value = T.size * A, E.scale.value = .5 * C, T.map && (E.map.value = T.map, i(T.map, E.uvTransform)), T.alphaMap && (E.alphaMap.value = T.alphaMap, i(T.alphaMap, E.alphaMapTransform)), T.alphaTest > 0 && (E.alphaTest.value = T.alphaTest)) : n.isSpriteMaterial ? (R = e, N = n, R.diffuse.value.copy(N.color), R.opacity.value = N.opacity, R.rotation.value = N.rotation, N.map && (R.map.value = N.map, i(N.map, R.mapTransform)), N.alphaMap && (R.alphaMap.value = N.alphaMap, i(N.alphaMap, R.alphaMapTransform)), N.alphaTest > 0 && (R.alphaTest.value = N.alphaTest)) : n.isShadowMaterial ? (e.color.value.copy(n.color), e.opacity.value = n.opacity) : n.isShaderMaterial && (n.uniformsNeedUpdate = !1);
    }
  };
}
function aR(e, t, i, r) {
  let n = {},
    a = {};
  function s(t, i, r, n) {
    if (!0 === function (e, t, i, r) {
      let n = e.value,
        a = t + "_" + i;
      if (Array.isArray(n)) {
        void 0 === r[a] && (r[a] = []);
        let e = r[a],
          t = !1;
        for (let i = 0; i < n.length; i++) !0 === l(n[i], e, i) && (t = !0);
        return t;
      }
      return l(n, r, a);
    }(t, i, r, n)) {
      let i = t.__offset,
        r = t.value;
      if (Array.isArray(r)) {
        let e = 0;
        for (let i = 0; i < r.length; i++) {
          let n = r[i],
            a = u(n, !0);
          o(n, t.__data, e), e += a.storage / Float32Array.BYTES_PER_ELEMENT;
        }
      } else o(r, t.__data, 0);
      e.bufferSubData(e.UNIFORM_BUFFER, i, t.__data);
    }
  }
  function o(e, t, i) {
    "number" == typeof e || "boolean" == typeof e ? t[i] = e : e.isMatrix3 ? (t[i] = e.elements[0], t[i + 1] = e.elements[1], t[i + 2] = e.elements[2], t[i + 3] = 0, t[i + 4] = e.elements[3], t[i + 5] = e.elements[4], t[i + 6] = e.elements[5], t[i + 7] = 0, t[i + 8] = e.elements[6], t[i + 9] = e.elements[7], t[i + 10] = e.elements[8], t[i + 11] = 0) : ArrayBuffer.isView(e) ? t.set(e.subarray(0, t.length - i), i) : e.toArray(t, i);
  }
  function l(e, t, i) {
    if (void 0 === t[i]) return "number" == typeof e || "boolean" == typeof e ? t[i] = e : ArrayBuffer.isView(e) ? t[i] = e.slice() : t[i] = e.clone(), !0;
    {
      let r = t[i];
      if ("number" == typeof e || "boolean" == typeof e) {
        if (r !== e) return t[i] = e, !0;
      } else if (ArrayBuffer.isView(e)) return !0;else if (!1 === r.equals(e)) return r.copy(e), !0;
    }
    return !1;
  }
  function u(e, t) {
    let i = {
      boundary: 0,
      storage: 0
    };
    return "number" == typeof e || "boolean" == typeof e ? (i.boundary = 4, i.storage = 4) : e.isVector2 ? (i.boundary = 8, i.storage = 8) : e.isVector3 || e.isColor ? (i.boundary = 16, i.storage = 12) : e.isVector4 ? (i.boundary = 16, i.storage = 16) : e.isMatrix3 ? (i.boundary = 16, i.storage = 48) : e.isMatrix4 ? (i.boundary = 16, i.storage = 64) : e.isTexture ? v("WebGLRenderer: Texture samplers can not be part of an uniforms group.") : ArrayBuffer.isView(e) ? (i.boundary = 16, i.storage = e.byteLength) : v("WebGLRenderer: Unsupported uniform value type.", e), !0 === t && (i.boundary = 16, i.storage = 16 * Math.ceil(i.storage / 16)), i;
  }
  function h(t) {
    let i = t.target;
    i.removeEventListener("dispose", h), e.deleteBuffer(n[i.id]), delete n[i.id], delete a[i.id];
  }
  return {
    bind: function (e, t) {
      let i = t.program;
      r.uniformBlockBinding(e, i, n[e.id]);
    },
    update: function (i, o) {
      var l;
      let c,
        d,
        p,
        f = n[i.id];
      void 0 === f && (function (e) {
        let t = e.uniforms,
          i = 0;
        for (let e = 0, r = t.length; e < r; e++) {
          let r = Array.isArray(t[e]) ? t[e] : [t[e]];
          for (let n = 0, a = r.length; n < a; n++) {
            let a = r[n],
              s = Array.isArray(a.value) ? a.value : [a.value],
              o = Array.isArray(t[e]) || Array.isArray(a.value),
              l = i;
            for (let e = 0, t = s.length; e < t; e++) {
              let t = u(s[e], o),
                r = i % 16,
                n = r % t.boundary,
                a = r + n;
              i += n, 0 !== a && 16 - a < t.storage && (i += 16 - a), 0 === e && (l = i), i += t.storage;
            }
            let h = "int" === a.type ? Int32Array : "uint" === a.type ? Uint32Array : Float32Array;
            a.__data = new h((i - l) / Float32Array.BYTES_PER_ELEMENT), a.__offset = l;
          }
        }
        let r = i % 16;
        r > 0 && (i += 16 - r), e.__size = i, e.__cache = {};
      }(i), l = i, c = e.createBuffer(), d = l.__size, p = l.usage, e.bindBuffer(e.UNIFORM_BUFFER, c), e.bufferData(e.UNIFORM_BUFFER, d, p), e.bindBuffer(e.UNIFORM_BUFFER, null), f = c, n[i.id] = f, i.addEventListener("dispose", h));
      let m = o.program;
      r.updateUBOMapping(i, m);
      let g = t.render.frame;
      a[i.id] !== g && (function (t) {
        let i = n[t.id],
          r = t.uniforms,
          a = t.__cache;
        e.bindBuffer(e.UNIFORM_BUFFER, i);
        for (let e = 0, t = r.length; e < t; e++) {
          let t = r[e];
          if (Array.isArray(t)) for (let i = 0, r = t.length; i < r; i++) s(t[i], e, i, a);else s(t, e, 0, a);
        }
        e.bindBuffer(e.UNIFORM_BUFFER, null);
      }(i), a[i.id] = g);
    },
    dispose: function () {
      for (let t in n) e.deleteBuffer(n[t]);
      n = {}, a = {};
    }
  };
}
aA.set(-1, 0, 0, 0, 1, 0, 0, 0, 1);
let aN = new Uint16Array([12469, 15057, 12620, 14925, 13266, 14620, 13807, 14376, 14323, 13990, 14545, 13625, 14713, 13328, 14840, 12882, 14931, 12528, 14996, 12233, 15039, 11829, 15066, 11525, 15080, 11295, 15085, 10976, 15082, 10705, 15073, 10495, 13880, 14564, 13898, 14542, 13977, 14430, 14158, 14124, 14393, 13732, 14556, 13410, 14702, 12996, 14814, 12596, 14891, 12291, 14937, 11834, 14957, 11489, 14958, 11194, 14943, 10803, 14921, 10506, 14893, 10278, 14858, 9960, 14484, 14039, 14487, 14025, 14499, 13941, 14524, 13740, 14574, 13468, 14654, 13106, 14743, 12678, 14818, 12344, 14867, 11893, 14889, 11509, 14893, 11180, 14881, 10751, 14852, 10428, 14812, 10128, 14765, 9754, 14712, 9466, 14764, 13480, 14764, 13475, 14766, 13440, 14766, 13347, 14769, 13070, 14786, 12713, 14816, 12387, 14844, 11957, 14860, 11549, 14868, 11215, 14855, 10751, 14825, 10403, 14782, 10044, 14729, 9651, 14666, 9352, 14599, 9029, 14967, 12835, 14966, 12831, 14963, 12804, 14954, 12723, 14936, 12564, 14917, 12347, 14900, 11958, 14886, 11569, 14878, 11247, 14859, 10765, 14828, 10401, 14784, 10011, 14727, 9600, 14660, 9289, 14586, 8893, 14508, 8533, 15111, 12234, 15110, 12234, 15104, 12216, 15092, 12156, 15067, 12010, 15028, 11776, 14981, 11500, 14942, 11205, 14902, 10752, 14861, 10393, 14812, 9991, 14752, 9570, 14682, 9252, 14603, 8808, 14519, 8445, 14431, 8145, 15209, 11449, 15208, 11451, 15202, 11451, 15190, 11438, 15163, 11384, 15117, 11274, 15055, 10979, 14994, 10648, 14932, 10343, 14871, 9936, 14803, 9532, 14729, 9218, 14645, 8742, 14556, 8381, 14461, 8020, 14365, 7603, 15273, 10603, 15272, 10607, 15267, 10619, 15256, 10631, 15231, 10614, 15182, 10535, 15118, 10389, 15042, 10167, 14963, 9787, 14883, 9447, 14800, 9115, 14710, 8665, 14615, 8318, 14514, 7911, 14411, 7507, 14279, 7198, 15314, 9675, 15313, 9683, 15309, 9712, 15298, 9759, 15277, 9797, 15229, 9773, 15166, 9668, 15084, 9487, 14995, 9274, 14898, 8910, 14800, 8539, 14697, 8234, 14590, 7790, 14479, 7409, 14367, 7067, 14178, 6621, 15337, 8619, 15337, 8631, 15333, 8677, 15325, 8769, 15305, 8871, 15264, 8940, 15202, 8909, 15119, 8775, 15022, 8565, 14916, 8328, 14804, 8009, 14688, 7614, 14569, 7287, 14448, 6888, 14321, 6483, 14088, 6171, 15350, 7402, 15350, 7419, 15347, 7480, 15340, 7613, 15322, 7804, 15287, 7973, 15229, 8057, 15148, 8012, 15046, 7846, 14933, 7611, 14810, 7357, 14682, 7069, 14552, 6656, 14421, 6316, 14251, 5948, 14007, 5528, 15356, 5942, 15356, 5977, 15353, 6119, 15348, 6294, 15332, 6551, 15302, 6824, 15249, 7044, 15171, 7122, 15070, 7050, 14949, 6861, 14818, 6611, 14679, 6349, 14538, 6067, 14398, 5651, 14189, 5311, 13935, 4958, 15359, 4123, 15359, 4153, 15356, 4296, 15353, 4646, 15338, 5160, 15311, 5508, 15263, 5829, 15188, 6042, 15088, 6094, 14966, 6001, 14826, 5796, 14678, 5543, 14527, 5287, 14377, 4985, 14133, 4586, 13869, 4257, 15360, 1563, 15360, 1642, 15358, 2076, 15354, 2636, 15341, 3350, 15317, 4019, 15273, 4429, 15203, 4732, 15105, 4911, 14981, 4932, 14836, 4818, 14679, 4621, 14517, 4386, 14359, 4156, 14083, 3795, 13808, 3437, 15360, 122, 15360, 137, 15358, 285, 15355, 636, 15344, 1274, 15322, 2177, 15281, 2765, 15215, 3223, 15120, 3451, 14995, 3569, 14846, 3567, 14681, 3466, 14511, 3305, 14344, 3121, 14037, 2800, 13753, 2467, 15360, 0, 15360, 1, 15359, 21, 15355, 89, 15346, 253, 15325, 479, 15287, 796, 15225, 1148, 15133, 1492, 15008, 1749, 14856, 1882, 14685, 1886, 14506, 1783, 14324, 1608, 13996, 1398, 13702, 1183]),
  aP = null;
class aL {
  constructor(e = {}) {
    let t,
      i,
      r,
      n,
      a,
      s,
      o,
      u,
      h,
      c,
      d,
      f,
      g,
      _,
      y,
      b,
      M,
      w,
      S,
      E,
      T,
      A,
      C,
      R,
      P,
      {
        canvas: L = ((P = p("canvas")).style.display = "block", P),
        context: D = null,
        depth: I = !0,
        stencil: U = !1,
        alpha: k = !1,
        antialias: O = !1,
        premultipliedAlpha: B = !0,
        preserveDrawingBuffer: z = !1,
        powerPreference: j = "default",
        failIfMajorPerformanceCaveat: G = !1,
        reversedDepthBuffer: H = !1,
        outputBufferType: V = 1009
      } = e;
    if (this.isWebGLRenderer = !0, null !== D) {
      if ("u" > typeof WebGLRenderingContext && D instanceof WebGLRenderingContext) throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");
      t = D.getContextAttributes().alpha;
    } else t = k;
    let W = new Set([1033, 1031, 1029]),
      X = new Set([1009, 1014, 1012, 1020, 1017, 1018]),
      q = new Uint32Array(4),
      Z = new Int32Array(4),
      J = {
        textures: [],
        min: [],
        max: [],
        resolution: []
      },
      Q = null,
      ee = null,
      et = [],
      ei = [],
      er = null;
    this.domElement = L, this.debug = {
      checkShaderErrors: !0,
      diagnostics: {
        keywords: !1
      },
      onShaderError: null
    }, this.autoClear = !0, this.autoClearColor = !0, this.autoClearDepth = !0, this.autoClearStencil = !0, this.sortObjects = !0, this.clippingPlanes = [], this.localClippingEnabled = !1, this.toneMapping = 0, this.toneMappingExposure = 1, this.transmissionResolutionScale = 1;
    let en = this,
      ea = !1,
      es = null,
      eo = null,
      el = null,
      eu = null;
    this._outputColorSpace = l;
    let eh = 0,
      ec = 0,
      ed = null,
      ep = -1,
      ef = null,
      em = new $(),
      eg = new $(),
      ev = null,
      ex = new eL(0),
      e_ = 0,
      ey = L.width,
      eb = L.height,
      eM = 1,
      ew = null,
      eS = null,
      eE = new $(0, 0, ey, eb),
      eT = new $(0, 0, ey, eb),
      eA = !1,
      eC = new tq(),
      eR = new tZ(),
      eN = !1,
      eP = !1,
      eD = new K(),
      eI = new N(),
      eU = new $(),
      ek = {
        background: null,
        fog: null,
        environment: null,
        overrideMaterial: null,
        isScene: !0
      },
      eF = !1;
    function eO() {
      return null === ed ? eM : 1;
    }
    let eB = D;
    function ez(e, t) {
      return L.getContext(e, t);
    }
    try {
      if ("setAttribute" in L && L.setAttribute("data-engine", "three.js r187"), L.addEventListener("webglcontextlost", eH, !1), L.addEventListener("webglcontextrestored", eV, !1), L.addEventListener("webglcontextcreationerror", eW, !1), null === eB) {
        let e = "webgl2";
        if (eB = ez(e, {
          alpha: !0,
          depth: I,
          stencil: U,
          antialias: O,
          premultipliedAlpha: B,
          preserveDrawingBuffer: z,
          powerPreference: j,
          failIfMajorPerformanceCaveat: G
        }), null === eB) if (ez(e)) throw Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.");else throw Error("THREE.WebGLRenderer: Error creating WebGL context.");
      }
      ej();
    } catch (e) {
      throw L.removeEventListener("webglcontextlost", eH, !1), L.removeEventListener("webglcontextrestored", eV, !1), L.removeEventListener("webglcontextcreationerror", eW, !1), x("WebGLRenderer: " + e.message), e;
    }
    function ej() {
      (i = new rO(eB)).init(), A = new ab(eB, i), r = new rA(eB, i, e, A), n = new a_(eB, i), r.reversedDepthBuffer && H && n.buffers.depth.setReversed(!0), eo = eB.createFramebuffer(), el = eB.createFramebuffer(), eu = eB.createFramebuffer(), a = new rj(eB), s = new ai(), o = new ay(eB, i, n, s, r, A, a), u = new rF(en), h = new rv(eB), C = new rE(eB, h), c = new rB(eB, h, a, C), d = new rH(eB, c, h, C, a), S = new rG(eB, r, o), b = new rC(s), f = new at(en, u, i, r, C, b), g = new aC(en, s), _ = new as(), y = new ad(i), w = new rS(en, u, n, d, t, B), M = new ax(en, d, r), R = new aR(eB, a, r, n), E = new rT(eB, i, a), T = new rz(eB, i, a), a.programs = f.programs, en.capabilities = r, en.extensions = i, en.properties = s, en.renderLists = _, en.shadowMap = M, en.state = n, en.info = a;
    }
    1009 !== V && (er = new rW(V, L.width, L.height, O, I, U));
    let eG = new aE(en, eB);
    function eH(e) {
      e.preventDefault(), m("WebGLRenderer: Context Lost."), ea = !0;
    }
    function eV() {
      m("WebGLRenderer: Context Restored."), ea = !1;
      let e = a.autoReset,
        t = M.enabled,
        i = M.autoUpdate,
        r = M.needsUpdate,
        n = M.type;
      ej(), a.autoReset = e, M.enabled = t, M.autoUpdate = i, M.needsUpdate = r, M.type = n;
    }
    function eW(e) {
      x("WebGLRenderer: A WebGL context could not be created. Reason: ", e.statusMessage);
    }
    function eX(e) {
      var t, i;
      let r,
        n = e.target;
      n.removeEventListener("dispose", eX), i = t = n, void 0 !== (r = s.get(i).programs) && (r.forEach(function (e) {
        f.releaseProgram(e);
      }), i.isShaderMaterial && f.releaseShaderCache(i)), s.remove(t);
    }
    function e$(e, t, i, r) {
      null !== es && e.isNodeMaterial && es.setObject(r, e), !0 === eN && b.setState(e, i, !1), !0 === e.transparent && 2 === e.side && !1 === e.forceSinglePass ? (e.side = 1, e.needsUpdate = !0, e5(e, t, r), e.side = 0, e.needsUpdate = !0, e5(e, t, r), e.side = 2) : e5(e, t, r);
    }
    this.xr = eG, this.getContext = function () {
      return eB;
    }, this.getContextAttributes = function () {
      return eB.getContextAttributes();
    }, this.forceContextLoss = function () {
      let e = i.get("WEBGL_lose_context");
      e && e.loseContext();
    }, this.forceContextRestore = function () {
      let e = i.get("WEBGL_lose_context");
      e && e.restoreContext();
    }, this.getPixelRatio = function () {
      return eM;
    }, this.setPixelRatio = function (e) {
      void 0 !== e && (eM = e, this.setSize(ey, eb, !1));
    }, this.getSize = function (e) {
      return e.set(ey, eb);
    }, this.setSize = function (e, t, i = !0) {
      eG.isPresenting ? v("WebGLRenderer: Can't change size while VR device is presenting.") : (ey = e, eb = t, L.width = Math.floor(e * eM), L.height = Math.floor(t * eM), !0 === i && (L.style.width = e + "px", L.style.height = t + "px"), null !== er && er.setSize(L.width, L.height), this.setViewport(0, 0, e, t));
    }, this.getDrawingBufferSize = function (e) {
      return e.set(ey * eM, eb * eM).floor();
    }, this.setDrawingBufferSize = function (e, t, i) {
      ey = e, eb = t, eM = i, L.width = Math.floor(e * i), L.height = Math.floor(t * i), this.setViewport(0, 0, e, t);
    }, this.setEffects = function (e) {
      if (1009 === V) return void x("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");
      if (e) {
        for (let t = 0; t < e.length; t++) if (!0 === e[t].isOutputPass) {
          v("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");
          break;
        }
      }
      er.setEffects(e || []);
    }, this.getCurrentViewport = function (e) {
      return e.copy(em);
    }, this.getViewport = function (e) {
      return e.copy(eE);
    }, this.setViewport = function (e, t, i, r) {
      e.isVector4 ? eE.set(e.x, e.y, e.z, e.w) : eE.set(e, t, i, r), n.viewport(em.copy(eE).multiplyScalar(eO()).round());
    }, this.getScissor = function (e) {
      return e.copy(eT);
    }, this.setScissor = function (e, t, i, r) {
      e.isVector4 ? eT.set(e.x, e.y, e.z, e.w) : eT.set(e, t, i, r), n.scissor(eg.copy(eT).multiplyScalar(eO()).round());
    }, this.getScissorTest = function () {
      return eA;
    }, this.setScissorTest = function (e) {
      n.setScissorTest(eA = e);
    }, this.setOpaqueSort = function (e) {
      ew = e;
    }, this.setTransparentSort = function (e) {
      eS = e;
    }, this.getClearColor = function (e) {
      return e.copy(w.getClearColor());
    }, this.setClearColor = function () {
      w.setClearColor(...arguments);
    }, this.getClearAlpha = function () {
      return w.getClearAlpha();
    }, this.setClearAlpha = function () {
      w.setClearAlpha(...arguments);
    }, this.clear = function (e = !0, t = !0, i = !0) {
      let r = 0;
      if (e) {
        let e = !1;
        if (null !== ed) {
          let t = ed.texture.format;
          e = W.has(t);
        }
        if (e) {
          let e = ed.texture.type,
            t = X.has(e),
            i = w.getClearColor(),
            r = w.getClearAlpha(),
            n = i.r,
            a = i.g,
            s = i.b;
          t ? (q[0] = n, q[1] = a, q[2] = s, q[3] = r, eB.clearBufferuiv(eB.COLOR, 0, q)) : (Z[0] = n, Z[1] = a, Z[2] = s, Z[3] = r, eB.clearBufferiv(eB.COLOR, 0, Z));
        } else r |= eB.COLOR_BUFFER_BIT;
      }
      t && (r |= eB.DEPTH_BUFFER_BIT, this.state.buffers.depth.setMask(!0)), i && (r |= eB.STENCIL_BUFFER_BIT, this.state.buffers.stencil.setMask(0xffffffff)), 0 !== r && eB.clear(r);
    }, this.clearColor = function () {
      this.clear(!0, !1, !1);
    }, this.clearDepth = function () {
      this.clear(!1, !0, !1);
    }, this.clearStencil = function () {
      this.clear(!1, !1, !0);
    }, this.setNodesHandler = function (e) {
      e.setRenderer(this), es = e;
    }, this.dispose = function () {
      L.removeEventListener("webglcontextlost", eH, !1), L.removeEventListener("webglcontextrestored", eV, !1), L.removeEventListener("webglcontextcreationerror", eW, !1), w.dispose(), _.dispose(), y.dispose(), o.dispose(), s.dispose(), u.dispose(), d.dispose(), c.dispose(), C.dispose(), R.dispose(), f.dispose(), eG.dispose(), eG.removeEventListener("sessionstart", eY), eG.removeEventListener("sessionend", eZ), eK.stop();
    }, this.renderBufferDirect = function (e, t, a, l, d, p) {
      let f;
      null === t && (t = ek);
      let m = d.isMesh && 0 > d.matrixWorld.determinantAffine(),
        v = function (e, t, i, a, l) {
          var h, c, d, p;
          !0 !== t.isScene && (t = ek), o.resetTextureUnits();
          let f = t.fog,
            m = a.isMeshStandardMaterial || a.isMeshLambertMaterial || a.isMeshPhongMaterial ? t.environment : null,
            v = null === ed ? en.outputColorSpace : !0 === ed.isXRRenderTarget ? ed.texture.colorSpace : F.workingColorSpace,
            x = a.isMeshStandardMaterial || a.isMeshLambertMaterial && !a.envMap || a.isMeshPhongMaterial && !a.envMap,
            _ = u.get(a.envMap || m, x),
            y = !0 === a.vertexColors && !!i.attributes.color && 4 === i.attributes.color.itemSize,
            M = !!i.attributes.tangent && (!!a.normalMap || a.anisotropy > 0),
            w = !!i.morphAttributes.position,
            E = !!i.morphAttributes.normal,
            T = !!i.morphAttributes.color,
            A = 0;
          a.toneMapped && (null === ed || !0 === ed.isXRRenderTarget) && (A = en.toneMapping);
          let C = i.morphAttributes.position || i.morphAttributes.normal || i.morphAttributes.color,
            N = void 0 !== C ? C.length : 0,
            P = s.get(a),
            L = ee.state.lights;
          if (!0 === eN && (!0 === eP || e !== ef)) {
            let t = e === ef && a.id === ep;
            b.setState(a, e, t);
          }
          let D = !1,
            I = !1;
          a.version === P.__version ? P.needsLights && P.lightsStateVersion !== L.state.version || l.isBatchedMesh && !1 === P.batching ? D = !0 : l.isBatchedMesh || !0 !== P.batching ? l.isBatchedMesh && !0 === P.batchingColor && null === l._colorsTexture || l.isBatchedMesh && !1 === P.batchingColor && null !== l._colorsTexture || l.isInstancedMesh && !1 === P.instancing ? D = !0 : l.isInstancedMesh || !0 !== P.instancing ? l.isSkinnedMesh && !1 === P.skinning ? D = !0 : l.isSkinnedMesh || !0 !== P.skinning ? l.isInstancedMesh && !0 === P.instancingColor && null === l.instanceColor || l.isInstancedMesh && !1 === P.instancingColor && null !== l.instanceColor || l.isInstancedMesh && !0 === P.instancingMorph && null === l.morphTexture || l.isInstancedMesh && !1 === P.instancingMorph && null !== l.morphTexture || P.envMap !== _ || !0 === a.fog && P.fog !== f || void 0 !== P.numClippingPlanes && (P.numClippingPlanes !== b.numPlanes || P.numIntersection !== b.numIntersection) || P.vertexAlphas !== y || P.vertexTangents !== M || P.morphTargets !== w || P.morphNormals !== E || P.morphColors !== T || P.morphTargetsCount !== N || P.numLightProbeGrids !== e3(ee.state.lightProbeGridArray) ? D = !0 : (P.outputColorSpace !== v || P.toneMapping !== A) && (I = !0) : D = !0 : D = !0 : D = !0 : (D = !0, P.__version = a.version);
          let U = P.currentProgram;
          if (!0 === D || !0 === I) {
            let e, i, r;
            U = !0 === I ? (h = t, c = A, i = (e = s.get(a)).currentProgram.id + "," + v + "," + c, void 0 === (r = e.programVariants.get(i)) ? (r = e5(a, h, l), e.programVariants.set(i, r)) : (e.currentProgram = r, e.uniformsList = null, e.outputColorSpace = v, e.toneMapping = c), r) : e5(a, t, l), es && a.isNodeMaterial && es.onUpdateProgram(a, U, P);
          }
          let k = !1,
            O = !1,
            B = !1,
            z = U.getUniforms(),
            j = P.uniforms;
          if (n.useProgram(U.program) && (k = !0, O = !0, B = !0), a.id !== ep && (ep = a.id, O = !0), k || ef !== e) {
            n.buffers.depth.getReversed() && !0 !== e.reversedDepth && (e._reversedDepth = !0, e.updateProjectionMatrix()), z.setValue(eB, "projectionMatrix", e.projectionMatrix), z.setValue(eB, "viewMatrix", e.matrixWorldInverse);
            let t = z.map.cameraPosition;
            void 0 !== t && t.setValue(eB, eI.setFromMatrixPosition(e.matrixWorld)), r.logarithmicDepthBuffer && z.setValue(eB, "logDepthBufFC", 2 / (Math.log(e.far + 1) / Math.LN2)), (a.isMeshPhongMaterial || a.isMeshToonMaterial || a.isMeshLambertMaterial || a.isMeshBasicMaterial || a.isMeshStandardMaterial || a.isShaderMaterial) && z.setValue(eB, "isOrthographic", !0 === e.isOrthographicCamera), ef !== e && (ef = e, O = !0, B = !0);
          }
          if (P.needsLights && (L.state.sunShadowMap.length > 0 && z.setValue(eB, "sunShadowMap", L.state.sunShadowMap, o), L.state.directionalShadowMap.length > 0 && z.setValue(eB, "directionalShadowMap", L.state.directionalShadowMap, o), L.state.spotShadowMap.length > 0 && z.setValue(eB, "spotShadowMap", L.state.spotShadowMap, o), L.state.pointShadowMap.length > 0 && z.setValue(eB, "pointShadowMap", L.state.pointShadowMap, o)), l.isSkinnedMesh) {
            z.setOptional(eB, l, "bindMatrix"), z.setOptional(eB, l, "bindMatrixInverse");
            let e = l.skeleton;
            e && (null === e.boneTexture && e.computeBoneTexture(), z.setValue(eB, "boneTexture", e.boneTexture, o));
          }
          l.isBatchedMesh && (z.setOptional(eB, l, "batchingTexture"), z.setValue(eB, "batchingTexture", l._matricesTexture, o), z.setOptional(eB, l, "batchingIdTexture"), z.setValue(eB, "batchingIdTexture", l._indirectTexture, o), z.setOptional(eB, l, "batchingColorTexture"), null !== l._colorsTexture && z.setValue(eB, "batchingColorTexture", l._colorsTexture, o));
          let G = i.morphAttributes;
          if ((void 0 !== G.position || void 0 !== G.normal || void 0 !== G.color) && S.update(l, i, U), (O || P.receiveShadow !== l.receiveShadow) && (P.receiveShadow = l.receiveShadow, z.setValue(eB, "receiveShadow", l.receiveShadow)), (a.isMeshStandardMaterial || a.isMeshLambertMaterial || a.isMeshPhongMaterial) && null === a.envMap && null !== t.environment && (j.envMapIntensity.value = t.environmentIntensity), void 0 !== j.dfgLUT && (j.dfgLUT.value = (null === aP && ((aP = new tV(aN, 16, 16, 1030, 1016)).name = "DFG_LUT", aP.minFilter = 1006, aP.magFilter = 1006, aP.wrapS = 1001, aP.wrapT = 1001, aP.generateMipmaps = !1, aP.needsUpdate = !0), aP)), O) {
            if (z.setValue(eB, "toneMappingExposure", en.toneMappingExposure), P.needsLights && (d = j, p = B, d.ambientLightColor.needsUpdate = p, d.lightProbe.needsUpdate = p, d.sunLights.needsUpdate = p, d.sunLightShadows.needsUpdate = p, d.directionalLights.needsUpdate = p, d.directionalLightShadows.needsUpdate = p, d.pointLights.needsUpdate = p, d.pointLightShadows.needsUpdate = p, d.spotLights.needsUpdate = p, d.spotLightShadows.needsUpdate = p, d.rectAreaLights.needsUpdate = p, d.hemisphereLights.needsUpdate = p), f && !0 === a.fog && g.refreshFogUniforms(j, f), g.refreshMaterialUniforms(j, a, eM, eb, ee.state.transmissionRenderTarget[e.id]), P.needsLights && P.numLightProbeGrids > 0) {
              let e = 0;
              for (let t of ee.state.lightProbeGridArray) null !== t.texture && (J.textures[e] = t.texture, J.min[e] = t.boundingBox.min, J.max[e] = t.boundingBox.max, J.resolution[e] = t.resolution, e++);
              for (let t in J) J[t].length = e;
              j.probesSH.value = J.textures, j.probesMin.value = J.min, j.probesMax.value = J.max, j.probesResolution.value = J.resolution;
            }
            nj.upload(eB, e4(P), j, o);
          }
          if (a.isShaderMaterial && !0 === a.uniformsNeedUpdate && (nj.upload(eB, e4(P), j, o), a.uniformsNeedUpdate = !1), a.isSpriteMaterial && z.setValue(eB, "center", l.center), z.setValue(eB, "modelViewMatrix", l.modelViewMatrix), z.setValue(eB, "normalMatrix", l.normalMatrix), z.setValue(eB, "modelMatrix", l.matrixWorld), void 0 !== a.uniformsGroups) {
            let e = a.uniformsGroups;
            for (let t = 0, i = e.length; t < i; t++) {
              let i = e[t];
              R.update(i, U), R.bind(i, U);
            }
          }
          return U;
        }(e, t, a, l, d);
      n.setMaterial(l, m);
      let x = a.index,
        _ = 1;
      if (!0 === l.wireframe) {
        if (void 0 === (x = c.getWireframeAttribute(a))) return;
        _ = 2;
      }
      let y = a.drawRange,
        M = a.attributes.position,
        w = y.start * _,
        A = (y.start + y.count) * _;
      null !== p && (w = Math.max(w, p.start * _), A = Math.min(A, (p.start + p.count) * _)), null !== x ? (w = Math.max(w, 0), A = Math.min(A, x.count)) : null != M && (w = Math.max(w, 0), A = Math.min(A, M.count));
      let N = A - w;
      if (N < 0 || 1 / 0 === N) return;
      C.setup(d, l, v, a, x);
      let P = E;
      if (null !== x && (f = h.get(x), (P = T).setIndex(f)), d.isMesh) !0 === l.wireframe ? (n.setLineWidth(l.wireframeLinewidth * eO()), P.setMode(eB.LINES)) : P.setMode(eB.TRIANGLES);else if (d.isLine) {
        let e = l.linewidth;
        void 0 === e && (e = 1), n.setLineWidth(e * eO()), d.isLineSegments ? P.setMode(eB.LINES) : d.isLineLoop ? P.setMode(eB.LINE_LOOP) : P.setMode(eB.LINE_STRIP);
      } else d.isPoints ? P.setMode(eB.POINTS) : d.isSprite && P.setMode(eB.TRIANGLES);
      if (d.isBatchedMesh) {
        if (i.get("WEBGL_multi_draw")) P.renderMultiDraw(d._multiDrawStarts, d._multiDrawCounts, d._multiDrawCount);else {
          let e = d._multiDrawStarts,
            t = d._multiDrawCounts,
            i = d._multiDrawCount,
            r = x ? h.get(x).bytesPerElement : 1,
            n = s.get(l).currentProgram.getUniforms();
          for (let a = 0; a < i; a++) n.setValue(eB, "_gl_DrawID", a), P.render(e[a] / r, t[a]);
        }
      } else if (d.isInstancedMesh) P.renderInstances(w, N, d.count);else if (a.isInstancedBufferGeometry) {
        let e = void 0 !== a._maxInstanceCount ? a._maxInstanceCount : 1 / 0,
          t = Math.min(a.instanceCount, e);
        P.renderInstances(w, N, t);
      } else P.render(w, N);
    }, this.compile = function (e, t, i = null) {
      null === i && (i = e), null !== es && es.renderStart(e, t, i), (ee = y.get(i)).init(t), ei.push(ee), i.traverseVisible(function (e) {
        e.isLight && e.layers.test(t.layers) && (ee.pushLight(e), e.castShadow && ee.pushShadow(e));
      }), e !== i && e.traverseVisible(function (e) {
        e.isLight && e.layers.test(t.layers) && (ee.pushLight(e), e.castShadow && ee.pushShadow(e));
      }), ee.setupLights(), null !== es && es.updateLights(ee.state.lightsArray), eP = this.localClippingEnabled, !0 === (eN = b.init(this.clippingPlanes, eP)) && b.setGlobalState(this.clippingPlanes, t), null !== es && M.render(ee.state.shadowsArray, i, t);
      let r = new Set();
      return e.traverse(function (e) {
        if (!(e.isMesh || e.isPoints || e.isLine || e.isSprite)) return;
        let n = e.material;
        if (n) if (Array.isArray(n)) for (let a = 0; a < n.length; a++) {
          let s = n[a];
          e$(s, i, t, e), r.add(s);
        } else e$(n, i, t, e), r.add(n);
      }), ee = ei.pop(), null !== es && es.renderEnd(), r;
    }, this.compileAsync = function (e, t, r = null) {
      let n = this.compile(e, t, r);
      return new Promise(t => {
        function r() {
          (n.forEach(function (e) {
            let t = s.get(e).currentProgram;
            (void 0 === t || t.isReady()) && n.delete(e);
          }), 0 === n.size) ? t(e) : setTimeout(r, 10);
        }
        null !== i.get("KHR_parallel_shader_compile") ? r() : setTimeout(r, 10);
      });
    };
    let eq = null;
    function eY() {
      eK.stop();
    }
    function eZ() {
      eK.start();
    }
    let eK = new rg();
    function eJ(e, t, i, r) {
      if (!1 === e.visible) return;
      if (e.layers.test(t.layers)) {
        if (e.isGroup) i = e.renderOrder;else if (e.isLOD) !0 === e.autoUpdate && e.update(t);else if (e.isLight) ee.pushLight(e), e.castShadow && ee.pushShadow(e);else if (e.isSprite) {
          let n = t.isArrayCamera ? eR : eC;
          if (!e.frustumCulled || e.intersectsFrustum(n)) {
            r && eU.setFromMatrixPosition(e.matrixWorld).applyMatrix4(eD);
            let n = d.update(e),
              a = e.material;
            a.visible && Q.push(e, n, a, i, eU.z, null, t);
          }
        } else if (e.isMesh || e.isLine || e.isPoints) {
          let n = t.isArrayCamera ? eR : eC;
          if (!e.frustumCulled || e.intersectsFrustum(n)) {
            let n = d.update(e),
              a = e.material;
            if (r && (void 0 !== e.boundingSphere ? (null === e.boundingSphere && e.computeBoundingSphere(), eU.copy(e.boundingSphere.center)) : (null === n.boundingSphere && n.computeBoundingSphere(), eU.copy(n.boundingSphere.center)), eU.applyMatrix4(e.matrixWorld).applyMatrix4(eD)), Array.isArray(a)) {
              let r = n.groups;
              for (let s = 0, o = r.length; s < o; s++) {
                let o = r[s],
                  l = a[o.materialIndex];
                l && l.visible && Q.push(e, n, l, i, eU.z, o, t);
              }
            } else a.visible && Q.push(e, n, a, i, eU.z, null, t);
          }
        }
      }
      let n = e.children;
      for (let e = 0, a = n.length; e < a; e++) eJ(n[e], t, i, r);
    }
    function eQ(e, t, i, r) {
      let {
        opaque: a,
        transmissive: s,
        transparent: o
      } = e;
      ee.setupLightsView(i), !0 === eN && b.setGlobalState(en.clippingPlanes, i), r && n.viewport(em.copy(r)), a.length > 0 && e1(a, t, i), s.length > 0 && e1(s, t, i), o.length > 0 && e1(o, t, i), n.buffers.depth.setTest(!0), n.buffers.depth.setMask(!0), n.buffers.color.setMask(!0), n.setPolygonOffset(!1);
    }
    function e0(e, t, n, a) {
      if (null !== (!0 === n.isScene ? n.overrideMaterial : null)) return;
      if (void 0 === ee.state.transmissionRenderTarget[a.id]) {
        let e = i.has("EXT_color_buffer_half_float") || i.has("EXT_color_buffer_float");
        ee.state.transmissionRenderTarget[a.id] = new Y(1, 1, {
          generateMipmaps: !0,
          type: e ? 1016 : 1009,
          minFilter: 1008,
          samples: Math.max(4, r.samples),
          stencilBuffer: U,
          resolveDepthBuffer: !1,
          resolveStencilBuffer: !1,
          storeMultisampledDepthBuffer: !1,
          storeMultisampledStencilBuffer: !1,
          colorSpace: F.workingColorSpace
        });
      }
      let s = ee.state.transmissionRenderTarget[a.id],
        l = a.viewport || em;
      s.setSize(l.z * en.transmissionResolutionScale, l.w * en.transmissionResolutionScale);
      let u = en.getRenderTarget(),
        h = en.getActiveCubeFace(),
        c = en.getActiveMipmapLevel();
      en.setRenderTarget(s), en.getClearColor(ex), (e_ = en.getClearAlpha()) < 1 && en.setClearColor(0xffffff, .5), en.clear(), eF && w.render(n);
      let d = en.toneMapping;
      en.toneMapping = 0;
      let p = a.viewport;
      if (void 0 !== a.viewport && (a.viewport = void 0), ee.setupLightsView(a), !0 === eN && b.setGlobalState(en.clippingPlanes, a), e1(e, n, a), o.updateMultisampleRenderTarget(s), o.updateRenderTargetMipmap(s), !1 === i.has("WEBGL_multisampled_render_to_texture")) {
        let e = !1;
        for (let i = 0, r = t.length; i < r; i++) {
          let {
            object: r,
            geometry: s,
            material: o,
            group: l
          } = t[i];
          if (2 === o.side && r.layers.test(a.layers)) {
            let t = o.side;
            o.side = 1, o.needsUpdate = !0, e2(r, n, a, s, o, l), o.side = t, o.needsUpdate = !0, e = !0;
          }
        }
        !0 === e && (o.updateMultisampleRenderTarget(s), o.updateRenderTargetMipmap(s));
      }
      en.setRenderTarget(u, h, c), en.setClearColor(ex, e_), void 0 !== p && (a.viewport = p), en.toneMapping = d;
    }
    function e1(e, t, i) {
      let r = !0 === t.isScene ? t.overrideMaterial : null;
      for (let n = 0, a = e.length; n < a; n++) {
        let a = e[n],
          {
            object: s,
            geometry: o,
            group: l
          } = a,
          u = a.material;
        !0 === u.allowOverride && null !== r && (u = r), s.layers.test(i.layers) && e2(s, t, i, o, u, l);
      }
    }
    function e2(e, t, i, r, n, a) {
      null !== es && n.isNodeMaterial && es.setObject(e, n), e.onBeforeRender(en, t, i, r, n, a), e.modelViewMatrix.multiplyMatrices(i.matrixWorldInverse, e.matrixWorld), e.normalMatrix.getNormalMatrix(e.modelViewMatrix), n.onBeforeRender(en, t, i, r, e, a), !0 === n.transparent && 2 === n.side && !1 === n.forceSinglePass ? (n.side = 1, n.needsUpdate = !0, en.renderBufferDirect(i, t, r, n, e, a), n.side = 0, n.needsUpdate = !0, en.renderBufferDirect(i, t, r, n, e, a), n.side = 2) : en.renderBufferDirect(i, t, r, n, e, a), e.onAfterRender(en, t, i, r, n, a);
    }
    function e3(e) {
      let t = 0;
      for (let i of e) null !== i.texture && t++;
      return t;
    }
    function e5(e, t, i) {
      var r;
      !0 !== t.isScene && (t = ek);
      let n = s.get(e),
        a = ee.state.lights,
        o = ee.state.shadowsArray,
        l = a.state.version,
        h = f.getParameters(e, a.state, o, t, i, ee.state.lightProbeGridArray),
        c = f.getProgramCacheKey(h),
        d = n.programs;
      n.environment = e.isMeshStandardMaterial || e.isMeshLambertMaterial || e.isMeshPhongMaterial ? t.environment : null, n.fog = t.fog;
      let p = e.isMeshStandardMaterial || e.isMeshLambertMaterial && !e.envMap || e.isMeshPhongMaterial && !e.envMap;
      n.envMap = u.get(e.envMap || n.environment, p), n.envMapRotation = null !== n.environment && null === e.envMap ? t.environmentRotation : e.envMapRotation, void 0 === d && (e.addEventListener("dispose", eX), n.programs = d = new Map(), n.programVariants = new Map());
      let m = d.get(c);
      if (void 0 !== m) {
        if (n.currentProgram === m && n.lightsStateVersion === l) return e6(e, h), m;
      } else h.uniforms = f.getUniforms(e), null !== es && e.isNodeMaterial && es.build(e, i, h), e.onBeforeCompile(h, en), m = f.acquireProgram(h, c), d.set(c, m), n.uniforms = h.uniforms;
      let g = n.uniforms;
      return (e.isShaderMaterial || e.isRawShaderMaterial) && !0 !== e.clipping || (g.clippingPlanes = b.uniform), e6(e, h), n.needsLights = (r = e).isMeshLambertMaterial || r.isMeshToonMaterial || r.isMeshPhongMaterial || r.isMeshStandardMaterial || r.isShadowMaterial || r.isShaderMaterial && !0 === r.lights, n.lightsStateVersion = l, n.needsLights && (g.ambientLightColor.value = a.state.ambient, g.lightProbe.value = a.state.probe, g.sunLights.value = a.state.sun, g.sunLightShadows.value = a.state.sunShadow, g.directionalLights.value = a.state.directional, g.directionalLightShadows.value = a.state.directionalShadow, g.spotLights.value = a.state.spot, g.spotLightShadows.value = a.state.spotShadow, g.rectAreaLights.value = a.state.rectArea, g.ltc_1.value = a.state.rectAreaLTC1, g.ltc_2.value = a.state.rectAreaLTC2, g.pointLights.value = a.state.point, g.pointLightShadows.value = a.state.pointShadow, g.hemisphereLights.value = a.state.hemi, g.sunShadowMatrix.value = a.state.sunShadowMatrix, g.sunShadowCascade.value = a.state.sunShadowCascade, g.directionalShadowMatrix.value = a.state.directionalShadowMatrix, g.spotLightMatrix.value = a.state.spotLightMatrix, g.spotLightMap.value = a.state.spotLightMap, g.pointShadowMatrix.value = a.state.pointShadowMatrix), n.numLightProbeGrids = e3(ee.state.lightProbeGridArray), n.currentProgram = m, n.uniformsList = null, m;
    }
    function e4(e) {
      if (null === e.uniformsList) {
        let t = e.currentProgram.getUniforms();
        e.uniformsList = nj.seqWithValue(t.seq, e.uniforms);
      }
      return e.uniformsList;
    }
    function e6(e, t) {
      let i = s.get(e);
      i.outputColorSpace = t.outputColorSpace, i.batching = t.batching, i.batchingColor = t.batchingColor, i.instancing = t.instancing, i.instancingColor = t.instancingColor, i.instancingMorph = t.instancingMorph, i.skinning = t.skinning, i.morphTargets = t.morphTargets, i.morphNormals = t.morphNormals, i.morphColors = t.morphColors, i.morphTargetsCount = t.morphTargetsCount, i.numClippingPlanes = t.numClippingPlanes, i.numIntersection = t.numClipIntersection, i.vertexAlphas = t.vertexAlphas, i.vertexTangents = t.vertexTangents, i.toneMapping = t.toneMapping;
    }
    function e8(e) {
      let t = s.get(e);
      return (t.__readFormat !== e.format || t.__readType !== e.type) && (t.__readFormat = e.format, t.__readType = e.type, t.__formatReadable = r.textureFormatReadable(e.format), t.__typeReadable = r.textureTypeReadable(e.type)), t;
    }
    eK.setAnimationLoop(function (e) {
      eq && eq(e);
    }), "u" > typeof self && eK.setContext(self), this.setAnimationLoop = function (e) {
      eq = e, eG.setAnimationLoop(e), null === e ? eK.stop() : eK.start();
    }, eG.addEventListener("sessionstart", eY), eG.addEventListener("sessionend", eZ), this.render = function (e, t) {
      if (void 0 !== t && !0 !== t.isCamera) return void x("WebGLRenderer.render: camera is not an instance of THREE.Camera.");
      if (!0 === ea) return;
      null !== es && es.renderStart(e, t);
      let i = !0 === eG.enabled && !0 === eG.isPresenting,
        r = null !== er && (null === ed || i) && er.begin(en, ed);
      if (!0 === e.matrixWorldAutoUpdate && e.updateMatrixWorld(), null === t.parent && !0 === t.matrixWorldAutoUpdate && t.updateMatrixWorld(), !0 === eG.enabled && !0 === eG.isPresenting && (null === er || !1 === er.isCompositing()) && (!0 === eG.cameraAutoUpdate && eG.updateCamera(t), t = eG.getCamera()), !0 === e.isScene && e.onBeforeRender(en, e, t, ed), (ee = y.get(e, ei.length)).init(t), ee.state.textureUnits = o.getTextureUnits(), ei.push(ee), eD.multiplyMatrices(t.projectionMatrix, t.matrixWorldInverse), t.isArrayCamera ? eR.setFromArrayCamera(t) : eC.setFromProjectionMatrix(eD, 2e3, t.reversedDepth), eP = this.localClippingEnabled, eN = b.init(this.clippingPlanes, eP), (Q = _.get(e, et.length)).init(), et.push(Q), this.info.render.frame++, !0 === eG.enabled && !0 === eG.isPresenting) {
        let e = en.xr.getDepthSensingMesh();
        null !== e && eJ(e, t, -1 / 0, en.sortObjects);
      }
      eJ(e, t, 0, en.sortObjects), Q.finish(), null !== es && es.updateLights(ee.state.lightsArray), !0 === en.sortObjects && Q.sort(ew, eS), (eF = !1 === eG.enabled || !1 === eG.isPresenting || !1 === eG.hasDepthSensing()) && w.addToRenderList(Q, e), !0 === this.info.autoReset && this.info.reset(), !0 === eN && b.beginShadows();
      let n = ee.state.shadowsArray;
      if (M.render(n, e, t), !0 === eN && b.endShadows(), !1 === (r && er.hasRenderPass())) {
        let i = Q.opaque,
          r = Q.transmissive;
        if (ee.setupLights(), t.isArrayCamera) {
          let n = t.cameras;
          if (r.length > 0) for (let t = 0, a = n.length; t < a; t++) e0(i, r, e, n[t]);
          eF && w.render(e);
          for (let t = 0, i = n.length; t < i; t++) {
            let i = n[t];
            eQ(Q, e, i, i.viewport);
          }
        } else r.length > 0 && e0(i, r, e, t), eF && w.render(e), eQ(Q, e, t);
      }
      null !== ed && 0 === ec && (o.updateMultisampleRenderTarget(ed), o.updateRenderTargetMipmap(ed)), r && er.end(en), !0 === e.isScene && e.onAfterRender(en, e, t), C.resetDefaultState(), ep = -1, ef = null, ei.pop(), ei.length > 0 ? (ee = ei[ei.length - 1], o.setTextureUnits(ee.state.textureUnits), !0 === eN && b.setGlobalState(en.clippingPlanes, ee.state.camera)) : ee = null, et.pop(), Q = et.length > 0 ? et[et.length - 1] : null, null !== es && es.renderEnd();
    }, this.getActiveCubeFace = function () {
      return eh;
    }, this.getActiveMipmapLevel = function () {
      return ec;
    }, this.getRenderTarget = function () {
      return ed;
    }, this.setRenderTargetTextures = function (e, t, i) {
      let r = s.get(e);
      r.__autoAllocateDepthBuffer = !1 === e.resolveDepthBuffer, !1 === r.__autoAllocateDepthBuffer && (r.__useRenderToTexture = !1), s.get(e.texture).__webglTexture = t, s.get(e.depthTexture).__webglTexture = r.__autoAllocateDepthBuffer ? void 0 : i, r.__hasExternalTextures = !0;
    }, this.setRenderTargetFramebuffer = function (e, t) {
      let i = s.get(e);
      i.__webglFramebuffer = t, i.__useDefaultFramebuffer = void 0 === t;
    }, this.setRenderTarget = function (e, t = 0, i = 0) {
      ed = e, eh = t, ec = i;
      let r = null,
        a = !1,
        l = !1;
      if (e) {
        let u = s.get(e);
        if (void 0 !== u.__useDefaultFramebuffer) {
          n.bindFramebuffer(eB.FRAMEBUFFER, u.__webglFramebuffer), em.copy(e.viewport), eg.copy(e.scissor), ev = e.scissorTest, n.viewport(em), n.scissor(eg), n.setScissorTest(ev), ep = -1;
          return;
        }
        if (void 0 === u.__webglFramebuffer) o.setupRenderTarget(e);else if (u.__hasExternalTextures) o.rebindTextures(e, s.get(e.texture).__webglTexture, s.get(e.depthTexture).__webglTexture);else if (e.depthBuffer) {
          let t = e.depthTexture;
          if (u.__boundDepthTexture !== t) {
            if (null !== t && s.has(t) && (e.width !== t.image.width || e.height !== t.image.height)) throw Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");
            o.setupDepthRenderbuffer(e);
          }
        }
        let h = e.texture;
        (h.isData3DTexture || h.isDataArrayTexture || h.isCompressedArrayTexture) && (l = !0);
        let c = s.get(e).__webglFramebuffer;
        e.isWebGLCubeRenderTarget ? (r = Array.isArray(c[t]) ? c[t][i] : c[t], a = !0) : r = e.samples > 0 && !1 === o.useMultisampledRTT(e) ? s.get(e).__webglMultisampledFramebuffer : Array.isArray(c) ? c[i] : c, em.copy(e.viewport), eg.copy(e.scissor), ev = e.scissorTest;
      } else em.copy(eE).multiplyScalar(eM).floor(), eg.copy(eT).multiplyScalar(eM).floor(), ev = eA;
      if (0 !== i && (r = eo), n.bindFramebuffer(eB.FRAMEBUFFER, r) && n.drawBuffers(e, r), n.viewport(em), n.scissor(eg), n.setScissorTest(ev), a) {
        let r = s.get(e.texture);
        eB.framebufferTexture2D(eB.FRAMEBUFFER, eB.COLOR_ATTACHMENT0, eB.TEXTURE_CUBE_MAP_POSITIVE_X + t, r.__webglTexture, i);
      } else if (l) for (let r = 0; r < e.textures.length; r++) {
        let n = s.get(e.textures[r]);
        eB.framebufferTextureLayer(eB.FRAMEBUFFER, eB.COLOR_ATTACHMENT0 + r, n.__webglTexture, i, t);
      } else if (null !== e && 0 !== i) {
        let t = s.get(e.texture);
        eB.framebufferTexture2D(eB.FRAMEBUFFER, eB.COLOR_ATTACHMENT0, eB.TEXTURE_2D, t.__webglTexture, i);
      }
      ep = -1;
    }, this.readRenderTargetPixels = function (e, t, i, r, a, o, l, u = 0) {
      if (!(e && e.isWebGLRenderTarget)) return void x("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");
      let h = s.get(e).__webglFramebuffer;
      if (e.isWebGLCubeRenderTarget && void 0 !== l && Array.isArray(h = h[l]) && (h = h[0]), h) {
        n.bindFramebuffer(eB.FRAMEBUFFER, h);
        try {
          let n = e.textures[u],
            s = n.format,
            l = n.type;
          e.textures.length > 1 && eB.readBuffer(eB.COLOR_ATTACHMENT0 + u);
          let h = e8(n);
          if (!1 === h.__formatReadable) return void x("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");
          if (!1 === h.__typeReadable) return void x("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");
          t >= 0 && t <= e.width - r && i >= 0 && i <= e.height - a && eB.readPixels(t, i, r, a, A.convert(s), A.convert(l), o);
        } finally {
          let e = null !== ed ? s.get(ed).__webglFramebuffer : null;
          n.bindFramebuffer(eB.FRAMEBUFFER, e);
        }
      }
    }, this.readRenderTargetPixelsAsync = async function (e, t, i, r, a, o, l, u = 0) {
      if (!(e && e.isWebGLRenderTarget)) throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");
      let h = s.get(e).__webglFramebuffer;
      if (e.isWebGLCubeRenderTarget && void 0 !== l && Array.isArray(h = h[l]) && (h = h[0]), h) if (t >= 0 && t <= e.width - r && i >= 0 && i <= e.height - a) {
        var c;
        n.bindFramebuffer(eB.FRAMEBUFFER, h);
        let l = e.textures[u],
          d = l.format,
          p = l.type;
        e.textures.length > 1 && eB.readBuffer(eB.COLOR_ATTACHMENT0 + u);
        let f = e8(l);
        if (!1 === f.__formatReadable) throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");
        if (!1 === f.__typeReadable) throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");
        let m = eB.createBuffer();
        eB.bindBuffer(eB.PIXEL_PACK_BUFFER, m), eB.bufferData(eB.PIXEL_PACK_BUFFER, o.byteLength, eB.STREAM_READ), eB.readPixels(t, i, r, a, A.convert(d), A.convert(p), 0), eB.bindBuffer(eB.PIXEL_PACK_BUFFER, null);
        let g = null !== ed ? s.get(ed).__webglFramebuffer : null;
        n.bindFramebuffer(eB.FRAMEBUFFER, g);
        let v = eB.fenceSync(eB.SYNC_GPU_COMMANDS_COMPLETE, 0);
        return eB.flush(), await (c = eB, new Promise(function (e, t) {
          setTimeout(function i() {
            switch (c.clientWaitSync(v, c.SYNC_FLUSH_COMMANDS_BIT, 0)) {
              case c.WAIT_FAILED:
                t();
                break;
              case c.TIMEOUT_EXPIRED:
                setTimeout(i, 4);
                break;
              default:
                e();
            }
          }, 4);
        })), eB.bindBuffer(eB.PIXEL_PACK_BUFFER, m), eB.getBufferSubData(eB.PIXEL_PACK_BUFFER, 0, o), eB.bindBuffer(eB.PIXEL_PACK_BUFFER, null), eB.deleteBuffer(m), eB.deleteSync(v), o;
      } else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.");
    }, this.copyFramebufferToTexture = function (e, t = null, i = 0) {
      let r = Math.pow(2, -i),
        a = Math.floor(e.image.width * r),
        s = Math.floor(e.image.height * r),
        l = null !== t ? t.x : 0,
        u = null !== t ? t.y : 0;
      o.setTexture2D(e, 0), eB.copyTexSubImage2D(eB.TEXTURE_2D, i, 0, 0, l, u, a, s), n.unbindTexture();
    }, this.copyTextureToTexture = function (e, t, i = null, r = null, a = 0, l = 0) {
      let u,
        h,
        c,
        d,
        p,
        f,
        m,
        g,
        v,
        x,
        _ = e.isCompressedTexture ? e.mipmaps[l] : e.image;
      if (null !== i) u = i.max.x - i.min.x, h = i.max.y - i.min.y, c = i.isBox3 ? i.max.z - i.min.z : 1, d = i.min.x, p = i.min.y, f = i.isBox3 ? i.min.z : 0;else {
        let t = Math.pow(2, -a);
        u = Math.floor(_.width * t), h = Math.floor(_.height * t), c = e.isDataArrayTexture ? _.depth : e.isData3DTexture ? Math.floor(_.depth * t) : 1, d = 0, p = 0, f = 0;
      }
      null !== r ? (m = r.x, g = r.y, v = r.z) : (m = 0, g = 0, v = 0);
      let y = A.convert(t.format),
        b = A.convert(t.type);
      t.isData3DTexture ? (o.setTexture3D(t, 0), x = eB.TEXTURE_3D) : t.isDataArrayTexture || t.isCompressedArrayTexture ? (o.setTexture2DArray(t, 0), x = eB.TEXTURE_2D_ARRAY) : (o.setTexture2D(t, 0), x = eB.TEXTURE_2D), n.activeTexture(eB.TEXTURE0), n.pixelStorei(eB.UNPACK_FLIP_Y_WEBGL, t.flipY), n.pixelStorei(eB.UNPACK_PREMULTIPLY_ALPHA_WEBGL, t.premultiplyAlpha), n.pixelStorei(eB.UNPACK_ALIGNMENT, t.unpackAlignment);
      let M = n.getParameter(eB.UNPACK_ROW_LENGTH),
        w = n.getParameter(eB.UNPACK_IMAGE_HEIGHT),
        S = n.getParameter(eB.UNPACK_SKIP_PIXELS),
        E = n.getParameter(eB.UNPACK_SKIP_ROWS),
        T = n.getParameter(eB.UNPACK_SKIP_IMAGES);
      n.pixelStorei(eB.UNPACK_ROW_LENGTH, _.width), n.pixelStorei(eB.UNPACK_IMAGE_HEIGHT, _.height), n.pixelStorei(eB.UNPACK_SKIP_PIXELS, d), n.pixelStorei(eB.UNPACK_SKIP_ROWS, p), n.pixelStorei(eB.UNPACK_SKIP_IMAGES, f);
      let C = e.isDataArrayTexture || e.isData3DTexture,
        R = t.isDataArrayTexture || t.isData3DTexture;
      if (e.isDepthTexture) {
        let i = s.get(e),
          r = s.get(t),
          o = s.get(i.__renderTarget),
          x = s.get(r.__renderTarget);
        n.bindFramebuffer(eB.READ_FRAMEBUFFER, o.__webglFramebuffer), n.bindFramebuffer(eB.DRAW_FRAMEBUFFER, x.__webglFramebuffer);
        for (let i = 0; i < c; i++) C && (eB.framebufferTextureLayer(eB.READ_FRAMEBUFFER, eB.COLOR_ATTACHMENT0, s.get(e).__webglTexture, a, f + i), eB.framebufferTextureLayer(eB.DRAW_FRAMEBUFFER, eB.COLOR_ATTACHMENT0, s.get(t).__webglTexture, l, v + i)), eB.blitFramebuffer(d, p, d + u, p + h, m, g, m + u, g + h, eB.DEPTH_BUFFER_BIT, eB.NEAREST);
        n.bindFramebuffer(eB.READ_FRAMEBUFFER, null), n.bindFramebuffer(eB.DRAW_FRAMEBUFFER, null);
      } else if (0 !== a || e.isRenderTargetTexture || s.has(e)) {
        let i = s.get(e),
          r = s.get(t);
        n.bindFramebuffer(eB.READ_FRAMEBUFFER, el), n.bindFramebuffer(eB.DRAW_FRAMEBUFFER, eu);
        for (let e = 0; e < c; e++) C ? eB.framebufferTextureLayer(eB.READ_FRAMEBUFFER, eB.COLOR_ATTACHMENT0, i.__webglTexture, a, f + e) : eB.framebufferTexture2D(eB.READ_FRAMEBUFFER, eB.COLOR_ATTACHMENT0, eB.TEXTURE_2D, i.__webglTexture, a), R ? eB.framebufferTextureLayer(eB.DRAW_FRAMEBUFFER, eB.COLOR_ATTACHMENT0, r.__webglTexture, l, v + e) : eB.framebufferTexture2D(eB.DRAW_FRAMEBUFFER, eB.COLOR_ATTACHMENT0, eB.TEXTURE_2D, r.__webglTexture, l), 0 !== a ? eB.blitFramebuffer(d, p, d + u, p + h, m, g, m + u, g + h, eB.COLOR_BUFFER_BIT, eB.NEAREST) : R ? eB.copyTexSubImage3D(x, l, m, g, v + e, d, p, u, h) : eB.copyTexSubImage2D(x, l, m, g, d, p, u, h);
        n.bindFramebuffer(eB.READ_FRAMEBUFFER, null), n.bindFramebuffer(eB.DRAW_FRAMEBUFFER, null);
      } else R ? e.isDataTexture || e.isData3DTexture ? eB.texSubImage3D(x, l, m, g, v, u, h, c, y, b, _.data) : t.isCompressedArrayTexture ? eB.compressedTexSubImage3D(x, l, m, g, v, u, h, c, y, _.data) : eB.texSubImage3D(x, l, m, g, v, u, h, c, y, b, _) : e.isDataTexture ? eB.texSubImage2D(eB.TEXTURE_2D, l, m, g, u, h, y, b, _.data) : e.isCompressedTexture ? eB.compressedTexSubImage2D(eB.TEXTURE_2D, l, m, g, _.width, _.height, y, _.data) : eB.texSubImage2D(eB.TEXTURE_2D, l, m, g, u, h, y, b, _);
      n.pixelStorei(eB.UNPACK_ROW_LENGTH, M), n.pixelStorei(eB.UNPACK_IMAGE_HEIGHT, w), n.pixelStorei(eB.UNPACK_SKIP_PIXELS, S), n.pixelStorei(eB.UNPACK_SKIP_ROWS, E), n.pixelStorei(eB.UNPACK_SKIP_IMAGES, T), 0 === l && !0 === t.generateMipmaps && !0 === t.mipmapsAutoUpdate && eB.generateMipmap(x), n.unbindTexture();
    }, this.initRenderTarget = function (e) {
      void 0 === s.get(e).__webglFramebuffer && o.setupRenderTarget(e);
    }, this.initTexture = function (e) {
      e.isCubeTexture ? o.setTextureCube(e, 0) : e.isData3DTexture ? o.setTexture3D(e, 0) : e.isDataArrayTexture || e.isCompressedArrayTexture ? o.setTexture2DArray(e, 0) : o.setTexture2D(e, 0), n.unbindTexture();
    }, this.resetState = function () {
      eh = 0, ec = 0, ed = null, n.reset(), C.reset();
    }, "u" > typeof __THREE_DEVTOOLS__ && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe", {
      detail: this
    }));
  }
  get coordinateSystem() {
    return 2e3;
  }
  get outputColorSpace() {
    return this._outputColorSpace;
  }
  set outputColorSpace(e) {
    this._outputColorSpace = e;
    let t = this.getContext();
    t.drawingBufferColorSpace = F._getDrawingBufferColorSpace(e), t.unpackColorSpace = F._getUnpackColorSpace();
  }
}
let aD = {
  dot: "#FFFFFF",
  net: "#26FF00",
  density: 20,
  spin: 20,
  spinDir: "right",
  hoverOn: !0,
  sizePercent: 100,
  dots: {
    size: 8,
    wobble: 6,
    flicker: 7
  },
  cage: {
    detail: 1,
    spread: 8,
    glow: 11
  },
  shimmer: {
    color: "#D8CCFF",
    speed: 9,
    style: "sweep",
    angle: 90,
    width: 7
  },
  waves: {
    color: "#6FA8FF",
    color2: "#FF5E8F",
    size: 9,
    glow: 11,
    speed: 7
  },
  hover: {
    fill: 9,
    glow: 11,
    reach: 9
  }
};
function aI(e, t, i, r) {
  return Math.max(t, Math.min(i, "number" == typeof e && isFinite(e) ? e : r));
}
function aU(e) {
  let t = e.dots || aD.dots,
    i = e.cage || aD.cage,
    r = e.shimmer || aD.shimmer,
    n = e.waves || aD.waves,
    a = e.hover || aD.hover,
    s = +(!1 !== e.hoverOn),
    o = aI(e.density, 1, 20, aD.density),
    l = aI(i?.spread, 1, 20, aD.cage.spread);
  return {
    points: Math.round(300 + o * o * 22),
    dotSize: .004 + .0013 * aI(t?.size, 1, 20, aD.dots.size),
    wobble: .0055 * aI(t?.wobble, 0, 20, aD.dots.wobble),
    flicker: .042 * aI(t?.flicker, 0, 20, aD.dots.flicker),
    detail: Math.round(aI(i?.detail, 0, 4, aD.cage.detail)),
    cage: 1.18 + (l - 8) * .022,
    netGlow: .075 * aI(i?.glow, 0, 20, aD.cage.glow),
    shimmer: .03 * aI(r?.speed, 0, 20, aD.shimmer.speed),
    edgeMix: +(r?.style !== "sweep"),
    sweepMix: +(r?.style === "sweep"),
    sweepAxis: aI(r?.angle, 0, 360, aD.shimmer.angle) * (Math.PI / 180),
    sweepWidth: .05 + .022 * aI(r?.width, 1, 20, aD.shimmer.width),
    spread: .12 + .045 * aI(n?.size, 1, 20, aD.waves.size),
    intensity: .075 * aI(n?.glow, 0, 20, aD.waves.glow),
    wave: .11 * aI(n?.speed, 0, 20, aD.waves.speed),
    hoverFill: s * aI(a?.fill, 0, 20, aD.hover.fill) * .007,
    hoverGlow: s * aI(a?.glow, 0, 20, aD.hover.glow) * .09,
    hoverArc: .25 + .055 * aI(a?.reach, 1, 20, aD.hover.reach),
    hoverOn: s,
    spin: .055 * aI(e.spin, 0, 20, aD.spin) * ("left" === e.spinDir ? -1 : 1),
    radius: 1
  };
}
function ak(e) {
  let t = new Float32Array(3 * e),
    i = new Float32Array(e),
    r = Math.PI * (3 - Math.sqrt(5));
  for (let n = 0; n < e; n++) {
    let a = 1 - n / Math.max(1, e - 1) * 2,
      s = Math.sqrt(Math.max(0, 1 - a * a)),
      o = r * n;
    t[3 * n] = Math.cos(o) * s, t[3 * n + 1] = a, t[3 * n + 2] = Math.sin(o) * s, i[n] = Math.abs(43758.5453 * Math.sin(127.1 * n + 311.7)) % 1;
  }
  let n = new tx();
  return n.setAttribute("position", new tr(t, 3)), n.setAttribute("aDir", new tr(t, 3)), n.setAttribute("aSeed", new tr(i, 1)), n.boundingSphere = new th(new N(), 2), n;
}
function aF(e, t) {
  let i = new iU(e, t),
    r = new i_(i),
    n = r.attributes.position,
    a = n.count,
    s = new Float32Array(a),
    o = new Float32Array(a);
  for (let e = 0; e < a; e += 2) {
    s[e] = 0, s[e + 1] = 1;
    let t = Math.abs(43758.5453 * Math.sin(127.1 * ((n.getX(e) + n.getX(e + 1)) * .5) + 311.7 * ((n.getY(e) + n.getY(e + 1)) * .5) + 74.7 * ((n.getZ(e) + n.getZ(e + 1)) * .5))) % 1;
    o[e] = t, o[e + 1] = t;
  }
  r.setAttribute("aEdge", new tr(s, 1)), r.setAttribute("aSeed", new tr(o, 1));
  let l = i.attributes.position,
    u = l.count,
    h = new Float32Array(3 * u),
    c = new Float32Array(u);
  for (let e = 0; e < u; e += 3) {
    let t = 0,
      i = 0,
      r = 0;
    for (let n = 0; n < 3; n++) t += l.getX(e + n), i += l.getY(e + n), r += l.getZ(e + n);
    let n = Math.abs(43758.5453 * Math.sin(269.5 * (t /= 3) + 183.3 * (i /= 3) + 246.1 * (r /= 3))) % 1;
    for (let a = 0; a < 3; a++) h[(e + a) * 3] = t, h[(e + a) * 3 + 1] = i, h[(e + a) * 3 + 2] = r, c[e + a] = n;
  }
  return i.setAttribute("aFace", new tr(h, 3)), i.setAttribute("aSeed", new tr(c, 1)), {
    edges: r,
    panels: i
  };
}
let aO = `
    #define SOURCES 3
    uniform vec3 uSource[SOURCES];
    uniform vec3 uSourceColor[SOURCES];
    uniform float uSpread;
    uniform float uIntensity;
    uniform float uWave;
    uniform float uTime;
    uniform vec3 uHoverDir;
    uniform float uHover;
    uniform float uHoverArc;

    vec3 sourceLight(vec3 dir) {
        vec3 lit = vec3(0.0);
        for (int i = 0; i < SOURCES; i++) {
            float ang = acos(clamp(dot(dir, uSource[i]), -1.0, 1.0));
            float reach = smoothstep(uSpread, 0.0, ang);
            // The patch itself, plus a ring travelling out of it. Without the
            // ring the sources read as three static stains that happen to move.
            float ripple = 0.5 + 0.5 * sin(ang * 9.0 - uTime * uWave * 3.0);
            lit += uSourceColor[i] * reach * (0.55 + ripple * 0.75);
        }
        return lit * uIntensity;
    }

    /**
     * How near a direction is to whatever the pointer is on. Measured as an
     * angle, so it wraps correctly round the back of the ball; measured as a
     * straight-line distance it collapses at the poles.
     */
    float hoverNear(vec3 dir) {
        float ang = acos(clamp(dot(dir, uHoverDir), -1.0, 1.0));
        return smoothstep(uHoverArc, 0.0, ang) * uHover;
    }
`,
  aB = `
    uniform float uSweepAxis;

    float sweepCoord(vec3 worldDir) {
        return dot(worldDir, vec3(cos(uSweepAxis), sin(uSweepAxis), 0.0));
    }
`,
  az = `
    uniform float uSweepWidth;
    uniform float uSweepMix;

    float sweepBand(float coord, float time, float rate) {
        float head = mix(1.3, -1.3, fract(time * rate * 0.5));
        float d = coord - head;
        return exp(-(d * d) / (uSweepWidth * uSweepWidth)) * uSweepMix;
    }
`,
  aj = `
    attribute vec3 aDir;
    attribute float aSeed;

    uniform float uRadius;
    uniform float uDotSize;
    uniform float uWobble;
    uniform float uFlicker;
    uniform float uViewHeight;

    varying float vFacing;
    varying float vLit;
    varying vec3 vGlow;
    varying float vSeed;
    varying float vNear;
    varying float vFlick;

    ${aO}

    void main() {
        vec3 glow = sourceLight(aDir);
        vGlow = glow;
        vLit = min(1.0, max(max(glow.r, glow.g), glow.b));
        vSeed = aSeed;
        vNear = hoverNear(aDir);

        /*
         * The wobble. Three sines of the point's own direction at different
         * rates: near neighbours share most of the argument and so drift
         * together, which reads as a shell breathing rather than as every point
         * jittering on its own. A per-point random offset instead gives noise,
         * not motion.
         */
        float w =
            sin(aDir.x * 4.1 + uTime * 1.7) *
            cos(aDir.y * 3.3 - uTime * 1.3) *
            sin(aDir.z * 3.9 + uTime * 0.9 + aSeed * 0.6);

        /*
         * The flicker, which is the opposite: two sines at rates taken from the
         * point's own seed, so no two points share a cycle and nothing beats
         * against anything. One sine at a shared rate makes the whole shell
         * pulse in time, which reads as the component redrawing rather than as
         * stars.
         */
        float rate = 1.4 + aSeed * 4.6;
        float f =
            sin(uTime * rate + aSeed * 61.0) * 0.6 +
            sin(uTime * rate * 1.7 + aSeed * 23.0) * 0.4;
        vFlick = 1.0 - uFlicker * (1.0 - (0.5 + 0.5 * f));

        // Lit points also lift slightly, so a passing wave has a silhouette at
        // the rim as well as a colour.
        float r = uRadius * (1.0 + w * uWobble + vLit * 0.03 + vNear * 0.02);
        vec4 mv = modelViewMatrix * vec4(aDir * r, 1.0);

        vec3 n = normalize((modelViewMatrix * vec4(aDir, 0.0)).xyz);
        vFacing = dot(n, normalize(-mv.xyz));

        // A world-space diameter converted to drawing-buffer pixels: the
        // visible world height at this depth is 2 * (-z) / P[1][1], so the dot
        // covers size/that fraction of the frame. Sizing in pixels directly and
        // attenuating by depth as well blows the whole cloud out.
        float size = uDotSize
            * (1.0 + vLit * 0.5 + vNear * 0.6)
            // Only a little of the flicker goes into the size: taken fully it
            // makes the dots visibly resize, which reads as a stutter.
            * mix(1.0, vFlick, 0.35);
        gl_PointSize = max(
            size * (uViewHeight * projectionMatrix[1][1]) / (-2.0 * mv.z),
            0.0
        );
        gl_Position = projectionMatrix * mv;
    }
`,
  aG = `
    precision highp float;

    uniform vec3 uDot;

    varying float vFacing;
    varying float vLit;
    varying vec3 vGlow;
    varying float vSeed;
    varying float vNear;
    varying float vFlick;

    void main() {
        float d = length(gl_PointCoord - 0.5) * 2.0;
        // One falloff is either a sharp dot or a soft blob. The core gives the
        // point its position, the exponential gives it its halo.
        float core = 1.0 - smoothstep(0.0, 0.45, d);
        float halo = exp(-d * d * 2.5);

        // The far side stays visible but recessed. Cutting it entirely leaves a
        // flat disc of dots with no interior.
        float depth = mix(0.25, 1.0, smoothstep(-0.6, 0.65, vFacing));

        // A fixed per-point offset in brightness, so the surface has grain
        // rather than reading as one even wash.
        float grain = 0.7 + 0.3 * vSeed;

        vec3 col = uDot * grain + vGlow;
        float a = (core * 0.8 + halo * 0.35) * depth * vFlick
            * (0.85 + vLit * 0.9 + vNear * 0.8);
        if (a < 0.002) discard;
        gl_FragColor = vec4(col * a, a);
    }
`,
  aH = `
    attribute float aEdge;
    attribute float aSeed;

    varying float vFacing;
    varying float vEdge;
    varying float vSeed;
    varying vec3 vGlow;
    varying float vNear;
    varying float vSweep;

    ${aO}
    ${aB}

    void main() {
        vec3 dir = normalize(position);
        vEdge = aEdge;
        vSeed = aSeed;
        vGlow = sourceLight(dir);
        vNear = hoverNear(dir);
        vSweep = sweepCoord(normalize((modelMatrix * vec4(position, 1.0)).xyz));

        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        vec3 n = normalize((modelViewMatrix * vec4(dir, 0.0)).xyz);
        vFacing = dot(n, normalize(-mv.xyz));
        gl_Position = projectionMatrix * mv;
    }
`,
  aV = `
    precision highp float;

    uniform vec3 uNet;
    uniform vec3 uShimmerColor;
    uniform float uNetGlow;
    uniform float uShimmer;
    uniform float uHoverGlow;
    uniform float uEdgeMix;
    // Declared here as well as in the vertex stage: the shared block only
    // reach the vertex shader, and an undeclared uniform here fails the
    // fragment program, which shows up as no cage at all rather than as an
    // error anywhere visible.
    uniform float uTime;

    varying float vFacing;
    varying float vEdge;
    varying float vSeed;
    varying vec3 vGlow;
    varying float vNear;
    varying float vSweep;

    ${az}

    void main() {
        // Near edges are drawn plainly and far ones nearly gone, so the cage
        // reads as enclosing the points instead of as a flat ball of string.
        float depth = mix(0.32, 1.0, smoothstep(-0.9, 0.8, vFacing));

        // Edge style: one bright head running the length of each edge, each
        // starting at its own moment.
        float head = fract(vSeed + uTime * uShimmer);
        float run = smoothstep(0.3, 0.0, abs(vEdge - head)) * uEdgeMix;

        // Sweep style: one band crossing the whole ball at the sweep angle,
        // every edge lighting as the band reaches it.
        float sweep = sweepBand(vSweep, uTime, uShimmer);

        // And a slower twinkle over the whole edge, out of phase with both.
        // Not tied to either style: it is what keeps the cage alive between
        // passes, and under Sweep the wires are otherwise dead until the band
        // reaches them.
        float twinkle = 0.5 + 0.5 * sin(vSeed * 43.0 + uTime * uShimmer * 5.0);

        float spark = clamp(run * 1.1 + sweep * 1.2 + twinkle * 0.35, 0.0, 1.0);
        vec3 col = mix(uNet, uShimmerColor, spark) + vGlow * 0.6;

        float a = uNetGlow * depth
            * (0.4 + run * 1.5 + sweep * 1.9 + twinkle * 0.3);
        // The pointer brightens the whole cage a little and the edges it is
        // near a great deal.
        a += vNear * uHoverGlow * depth;
        if (a < 0.002) discard;
        gl_FragColor = vec4(col * a, a);
    }
`,
  aW = `
    attribute vec3 aFace;
    attribute float aSeed;

    varying float vFacing;
    varying float vSeed;
    varying float vNear;
    varying vec3 vGlow;
    varying float vSweep;

    ${aO}
    ${aB}

    void main() {
        // The face's centroid, not this vertex: the whole triangle then lights
        // as one flat panel. Lit per vertex it gradients across the triangle
        // and the cage reads as a smooth ball rather than folded plates.
        vec3 dir = normalize(aFace);
        vSeed = aSeed;
        vNear = hoverNear(dir);
        vGlow = sourceLight(dir);
        // From the centroid too, so a panel takes the band all at once rather
        // than being wiped across.
        vSweep = sweepCoord(normalize((modelMatrix * vec4(aFace, 0.0)).xyz));

        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        vec3 n = normalize((modelViewMatrix * vec4(dir, 0.0)).xyz);
        vFacing = dot(n, normalize(-mv.xyz));
        gl_Position = projectionMatrix * mv;
    }
`,
  aX = `
    precision highp float;

    uniform vec3 uNet;
    uniform vec3 uShimmerColor;
    uniform float uFill;
    uniform float uShimmer;
    uniform float uEdgeMix;
    uniform float uTime;

    varying float vFacing;
    varying float vSeed;
    varying float vNear;
    varying vec3 vGlow;
    varying float vSweep;

    ${az}

    void main() {
        // Panels facing away are held right down. Left equal, the far half of
        // the shell fills in too and the globe turns into a solid ball.
        float depth = mix(0.12, 1.0, smoothstep(-0.4, 0.7, vFacing));

        // Each panel takes the shimmer at its own moment, so a hovered cage
        // ripples rather than switching on as one sheet — and the same band the
        // wires take, so the fill never contradicts the cage enclosing it.
        float pulse =
            (0.5 + 0.5 * sin(vSeed * 31.0 + uTime * uShimmer * 4.0)) * uEdgeMix;
        pulse = clamp(pulse + sweepBand(vSweep, uTime, uShimmer) * 1.2, 0.0, 1.0);

        vec3 col = mix(uNet, uShimmerColor, pulse * 0.7) + vGlow * 0.5;
        // Only the pointer fills panels — vNear already carries the hover
        // strength, so with the pointer away this whole draw costs nothing
        // visible.
        float a = uFill * depth * vNear * (0.45 + pulse * 0.9);
        if (a < 0.002) discard;
        gl_FragColor = vec4(col * a, a);
    }
`;
class a$ {
  container;
  cfg;
  renderer;
  scene = new eI();
  camera = new rr(30, 1, .1, 2e3);
  group = new eE();
  pointGeo;
  pointMat;
  points;
  cageGeo;
  cageMat;
  cage;
  panelGeo;
  panelMat;
  panels;
  sources = [];
  axes = [];
  hoverDir = new N(0, 0, 1);
  aimX = 0;
  aimY = 0;
  grip = 0;
  targetGrip = 0;
  halfHeight = 1.5;
  time = 0;
  spinAngle = 0;
  dragX = 0;
  dragY = 0;
  velX = 0;
  velY = 0;
  isDragging = !1;
  lastX = 0;
  lastY = 0;
  width = 0;
  height = 0;
  dpr = 1;
  frameId = 0;
  lastT = 0;
  disposed = !1;
  constructor(e, t) {
    this.container = e, this.cfg = t;
    let i = aU(t);
    const canvas = document.createElement("canvas");
    const context = canvas.getContext("webgl2", {alpha: true, antialias: true});
    if (!context) throw new Error("WebGL2 unavailable");
    this.renderer = new aL({
      canvas, context,
      antialias: !0,
      alpha: !0
    }), this.dpr = Math.min(window.devicePixelRatio || 1, 2), this.renderer.setPixelRatio(this.dpr), this.renderer.outputColorSpace = l, this.renderer.setClearColor(0, 0);
    let r = this.renderer.domElement;
    r.style.position = "absolute", r.style.inset = "0", r.style.width = "100%", r.style.height = "100%", r.style.cursor = "grab", r.style.touchAction = "none", e.appendChild(r);
    let n = [new N(-.6, -.45, .65), new N(.72, .35, .6), new N(.1, .9, -.42)],
      a = [new N(.2, 1, .1), new N(-.8, .4, .3), new N(.3, -.5, .9)];
    for (let e = 0; e < 3; e++) this.sources.push(n[e].normalize()), this.axes.push(a[e].normalize());
    let s = {
        uTime: {
          value: 0
        },
        uSpread: {
          value: i.spread
        },
        uIntensity: {
          value: i.intensity
        },
        uWave: {
          value: i.wave
        },
        uSource: {
          value: this.sources.map(e => e.clone())
        },
        uSourceColor: {
          value: this.sourceColors(t)
        },
        uHoverDir: {
          value: this.hoverDir
        },
        uHover: {
          value: 0
        },
        uHoverArc: {
          value: i.hoverArc
        }
      },
      o = {
        uNet: {
          value: new eL(t.net || aD.net)
        },
        uShimmerColor: {
          value: new eL(t.shimmer?.color || aD.shimmer.color)
        },
        uShimmer: {
          value: i.shimmer
        },
        uEdgeMix: {
          value: i.edgeMix
        },
        uSweepMix: {
          value: i.sweepMix
        },
        uSweepAxis: {
          value: i.sweepAxis
        },
        uSweepWidth: {
          value: i.sweepWidth
        }
      };
    this.pointMat = new ij({
      vertexShader: aj,
      fragmentShader: aG,
      uniforms: {
        ...s,
        uRadius: {
          value: i.radius
        },
        uDotSize: {
          value: i.dotSize
        },
        uWobble: {
          value: i.wobble
        },
        uFlicker: {
          value: i.flicker
        },
        uViewHeight: {
          value: 600
        },
        uDot: {
          value: new eL(t.dot)
        }
      },
      transparent: !0,
      blending: 2,
      depthWrite: !1,
      depthTest: !1
    }), this.cageMat = new ij({
      vertexShader: aH,
      fragmentShader: aV,
      uniforms: {
        ...s,
        ...o,
        uNetGlow: {
          value: i.netGlow
        },
        uHoverGlow: {
          value: i.hoverGlow
        }
      },
      transparent: !0,
      blending: 2,
      depthWrite: !1,
      depthTest: !1
    }), this.panelMat = new ij({
      vertexShader: aW,
      fragmentShader: aX,
      uniforms: {
        ...s,
        ...o,
        uFill: {
          value: i.hoverFill
        }
      },
      transparent: !0,
      blending: 2,
      depthWrite: !1,
      depthTest: !1,
      side: 2
    }), this.pointGeo = ak(i.points), this.points = new is(this.pointGeo, this.pointMat), this.points.frustumCulled = !1, this.group.add(this.points);
    let u = aF(i.radius * i.cage, i.detail);
    this.cageGeo = u.edges, this.panelGeo = u.panels, this.cage = new t7(this.cageGeo, this.cageMat), this.panels = new tG(this.panelGeo, this.panelMat), this.cage.frustumCulled = !1, this.panels.frustumCulled = !1, this.group.add(this.panels), this.group.add(this.cage), this.scene.add(this.group), this.bindEvents();
  }
  sourceColors(e) {
    let t = e.waves || aD.waves,
      i = new eL(t?.color || aD.waves.color),
      r = new eL(t?.color2 || aD.waves.color2);
    return [i.clone(), r.clone(), i.clone().lerp(r, .35)];
  }
  bindEvents() {
    let e = this.renderer.domElement,
      t = t => {
        this.isDragging = !0, this.lastX = t.clientX, this.lastY = t.clientY, this.velX = 0, this.velY = 0, e.style.cursor = "grabbing";
      },
      i = e => {
        let t = this.container.getBoundingClientRect();
        if (t.width && t.height && (this.aimX = (e.clientX - t.left) / t.width * 2 - 1, this.aimY = -((e.clientY - t.top) / t.height * 2 - 1)), !this.isDragging) return;
        let i = e.clientX - this.lastX,
          r = e.clientY - this.lastY;
        this.lastX = e.clientX, this.lastY = e.clientY, this.dragY += .021 * i, this.dragX += .021 * r, this.velY = .021 * i, this.velX = .021 * r;
      },
      r = () => {
        this.isDragging = !1, e.style.cursor = "grab";
      },
      n = () => {
        this.targetGrip = 1;
      },
      a = () => {
        this.targetGrip = 0, r();
      };
    e.addEventListener("pointerdown", t), e.addEventListener("pointerenter", n), e.addEventListener("pointerleave", a), e.addEventListener("pointercancel", a), window.addEventListener("pointermove", i), window.addEventListener("pointerup", r), this.unbind = () => {
      e.removeEventListener("pointerdown", t), e.removeEventListener("pointerenter", n), e.removeEventListener("pointerleave", a), e.removeEventListener("pointercancel", a), window.removeEventListener("pointermove", i), window.removeEventListener("pointerup", r);
    };
  }
  unbind = () => {};
  start() {
    this.lastT = performance.now();
    let e = () => {
      this.frameId = requestAnimationFrame(e), this.step();
    };
    e();
  }
  setSize(e, t) {
    this.disposed || e <= 0 || t <= 0 || (this.width = e, this.height = t, this.renderer.setSize(e, t, !1), this.pointMat.uniforms.uViewHeight.value = t * this.dpr, this.updateCamera());
  }
  updateConfig(e) {
    if (this.disposed) return;
    let t = this.cfg;
    this.cfg = e;
    let i = aU(e),
      r = this.pointMat.uniforms,
      n = this.cageMat.uniforms,
      a = this.panelMat.uniforms;
    r.uSpread.value = i.spread, r.uIntensity.value = i.intensity, r.uWave.value = i.wave, r.uHoverArc.value = i.hoverArc, r.uDotSize.value = i.dotSize, r.uWobble.value = i.wobble, r.uFlicker.value = i.flicker, r.uDot.value.set(e.dot || aD.dot), n.uNet.value.set(e.net || aD.net), n.uShimmerColor.value.set(e.shimmer?.color || aD.shimmer.color), n.uShimmer.value = i.shimmer, n.uEdgeMix.value = i.edgeMix, n.uSweepMix.value = i.sweepMix, n.uSweepAxis.value = i.sweepAxis, n.uSweepWidth.value = i.sweepWidth, n.uNetGlow.value = i.netGlow, n.uHoverGlow.value = i.hoverGlow, a.uFill.value = i.hoverFill;
    let s = this.sourceColors(e),
      o = r.uSourceColor.value;
    for (let e = 0; e < 3; e++) o[e].copy(s[e]);
    if (e.density !== t.density && (this.group.remove(this.points), this.pointGeo.dispose(), this.pointGeo = ak(i.points), this.points = new is(this.pointGeo, this.pointMat), this.points.frustumCulled = !1, this.group.add(this.points)), e.cage?.detail !== t.cage?.detail || e.cage?.spread !== t.cage?.spread) {
      this.group.remove(this.cage), this.group.remove(this.panels), this.cageGeo.dispose(), this.panelGeo.dispose();
      let e = aF(i.radius * i.cage, i.detail);
      this.cageGeo = e.edges, this.panelGeo = e.panels, this.cage = new t7(this.cageGeo, this.cageMat), this.panels = new tG(this.panelGeo, this.panelMat), this.cage.frustumCulled = !1, this.panels.frustumCulled = !1, this.group.add(this.panels), this.group.add(this.cage);
    }
    this.updateCamera();
  }
  updateCamera() {
    let e = Math.max(1, this.width) / Math.max(1, this.height),
      t = 1 / .15,
      i = aI(this.cfg.sizePercent, 20, 200, aD.sizePercent),
      r = aU(this.cfg),
      n = r.radius * r.cage * 2.55 * (100 / i),
      a = e < 1 ? n / e : n;
    this.halfHeight = a / 2, this.camera.aspect = e, this.camera.position.set(0, 0, t), this.camera.lookAt(0, 0, 0), this.camera.fov = 2 * Math.atan(a / 2 / t) * (180 / Math.PI), this.camera.near = Math.max(.1, t - 20), this.camera.far = t + 20, this.camera.updateProjectionMatrix();
  }
  updateHoverDir() {
    let e = Math.max(1, this.width) / Math.max(1, this.height),
      t = this.halfHeight,
      i = 1 / .15,
      r = this.aimX * (t * e),
      n = this.aimY * t,
      a = -i,
      s = Math.hypot(r, n, a) || 1;
    r /= s, n /= s, a /= s;
    let o = aU(this.cfg),
      l = o.radius * o.cage,
      u = i * a,
      h = u * u - (i * i - l * l),
      c = h > 0 ? -u - Math.sqrt(h) : -u,
      d = new N(r * c, n * c, i + a * c);
    this.group.updateMatrixWorld(), this.group.worldToLocal(d), d.lengthSq() > 1e-8 && this.hoverDir.copy(d.normalize());
  }
  step() {
    if (this.disposed) return;
    let e = performance.now(),
      t = (e - this.lastT) / 1e3;
    this.lastT = e, (!isFinite(t) || t < 0) && (t = 0), t > .05 && (t = .05);
    let i = aU(this.cfg);
    this.time += t;
    let r = this.pointMat.uniforms.uSource.value;
    for (let e = 0; e < 3; e++) this.sources[e].applyAxisAngle(this.axes[e], t * i.wave * (.35 + .12 * e)).normalize(), r[e].copy(this.sources[e]);
    if (!this.isDragging) {
      let e = Math.exp(-(3 * t));
      this.dragY += this.velY, this.dragX += this.velX, this.velX *= e, this.velY *= e, this.spinAngle += i.spin * t;
    }
    this.pointMat.uniforms.uTime.value = this.time, this.group.rotation.y = this.spinAngle + this.dragY, this.group.rotation.x = aI(.5 * this.dragX, -1, 1, 0), this.grip += (this.targetGrip * i.hoverOn - this.grip) * (1 - Math.exp(-(5 * t))), this.pointMat.uniforms.uHover.value = this.grip, this.grip > .001 && this.updateHoverDir(), this.renderer.render(this.scene, this.camera);
  }
  dispose() {
    this.disposed = !0, cancelAnimationFrame(this.frameId), this.unbind(), this.pointGeo.dispose(), this.cageGeo.dispose(), this.panelGeo.dispose(), this.pointMat.dispose(), this.cageMat.dispose(), this.panelMat.dispose(), this.renderer.dispose();
    let e = this.renderer.domElement;
    e.parentNode === this.container && this.container.removeChild(e);
  }
}
function aq(e) {
  let {
      dot: t = aD.dot,
      net: i = aD.net,
      density: r = aD.density,
      spin: n = aD.spin,
      spinDir: a = aD.spinDir,
      hoverOn: l = aD.hoverOn,
      sizePercent: u = aD.sizePercent,
      dots: h = {
        size: 8,
        wobble: 6,
        flicker: 7
      },
      cage: c = {
        detail: 1,
        spread: 8,
        glow: 11
      },
      shimmer: d = {
        color: "#D8CCFF",
        speed: 9,
        style: "sweep",
        angle: 90,
        width: 7
      },
      waves: p = {
        color: "#6FA8FF",
        color2: "#FF5E8F",
        size: 9,
        glow: 11,
        speed: 7
      },
      hover: f = {
        fill: 9,
        glow: 11,
        reach: 9
      },
      style: m
    } = e,
    g = (0, o.useRef)(null),
    v = (0, o.useRef)(null),
    x = (0, o.useRef)(null);
  return x.current = {
    dot: t,
    net: i,
    density: r,
    spin: n,
    spinDir: a,
    hoverOn: l,
    sizePercent: u,
    dots: h,
    cage: c,
    shimmer: d,
    waves: p,
    hover: f
  }, (0, o.useEffect)(() => {
    let e,
      t = g.current;
    if (!t) return;
    try {
      e = new a$(t, x.current);
    } catch {
      t.classList.add("static-globe");
      return;
    }
    v.current = e;
    e.setSize(t.clientWidth, t.clientHeight);
    const visibility = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !e.frameId) e.start();
      if (!entry.isIntersecting) {
        cancelAnimationFrame(e.frameId);
        e.frameId = 0;
      }
    }, {rootMargin: "180px"});
    visibility.observe(t);
    let i = new ResizeObserver(() => {
      e.setSize(t.clientWidth, t.clientHeight);
    });
    return i.observe(t), () => {
      visibility.disconnect();
      i.disconnect(), e.dispose(), v.current = null;
    };
  }, []), (0, o.useEffect)(() => {
    v.current?.updateConfig(x.current);
  }, [t, i, r, n, a, l, u, h?.size, h?.wobble, h?.flicker, c?.detail, c?.spread, c?.glow, d?.color, d?.speed, d?.style, d?.angle, d?.width, p?.color, p?.color2, p?.size, p?.glow, p?.speed, f?.fill, f?.glow, f?.reach]), (0, s.jsx)("div", {
    ref: g,
    role: "img",
    "aria-label": "Globe of points inside a shimmering wireframe cage",
    style: {
      position: "relative",
      width: "100%",
      height: "100%",
      minWidth: 120,
      minHeight: 120,
      overflow: "hidden",
      ...m
    }
  });
}
aZ.displayName = "Globe", aZ.defaultProps = {
  ...aD
};
let aY = {
  dot: "#FFFFFF",
  net: "#26FF00",
  cage: {
    glow: 8,
    detail: 4,
    spread: 20
  },
  dots: {
    size: 20,
    wobble: 20,
    flicker: 20
  },
  spin: 20,
  hover: {
    fill: 9,
    glow: 11,
    reach: 9
  },
  waves: {
    glow: 11,
    size: 9,
    color: "#6FA8FF",
    speed: 7,
    color2: "#FF5E8F"
  },
  density: 20,
  hoverOn: !0,
  shimmer: {
    angle: 90,
    color: "#00FFF1",
    speed: 9,
    style: "sweep",
    width: 10
  },
  spinDir: "right",
  sizePercent: 100
};
function aZ(e) {
  return (0, s.jsx)(aq, {
    ...aY,
    ...e
  });
}
GlobeUI = {
  "default": aZ
};
