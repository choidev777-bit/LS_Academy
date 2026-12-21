// UI component adapted from the public Swarm AI demo.
export let RendererUI, CameraUI, MeshUI, GeometryUI, ProgramUI, TriangleUI, TextureUI, GraphicsUI;
let t, i, r;
function n(e) {
  let t = e[0],
    i = e[1],
    r = e[2];
  return Math.sqrt(t * t + i * i + r * r);
}
function a(e, t) {
  return e[0] = t[0], e[1] = t[1], e[2] = t[2], e;
}
function s(e, t, i) {
  return e[0] = t[0] + i[0], e[1] = t[1] + i[1], e[2] = t[2] + i[2], e;
}
function o(e, t, i) {
  return e[0] = t[0] - i[0], e[1] = t[1] - i[1], e[2] = t[2] - i[2], e;
}
function l(e, t, i) {
  return e[0] = t[0] * i, e[1] = t[1] * i, e[2] = t[2] * i, e;
}
function u(e) {
  let t = e[0],
    i = e[1],
    r = e[2];
  return t * t + i * i + r * r;
}
function h(e, t) {
  let i = t[0],
    r = t[1],
    n = t[2],
    a = i * i + r * r + n * n;
  return a > 0 && (a = 1 / Math.sqrt(a)), e[0] = t[0] * a, e[1] = t[1] * a, e[2] = t[2] * a, e;
}
function c(e, t) {
  return e[0] * t[0] + e[1] * t[1] + e[2] * t[2];
}
function d(e, t, i) {
  let r = t[0],
    n = t[1],
    a = t[2],
    s = i[0],
    o = i[1],
    l = i[2];
  return e[0] = n * l - a * o, e[1] = a * s - r * l, e[2] = r * o - n * s, e;
}
let p = (t = [0, 0, 0], i = [0, 0, 0], function (e, r) {
  a(t, e), a(i, r), h(t, t), h(i, i);
  let n = c(t, i);
  return n > 1 ? 0 : n < -1 ? Math.PI : Math.acos(n);
});
class f extends Array {
  constructor(e = 0, t = e, i = e) {
    return super(e, t, i), this;
  }
  get x() {
    return this[0];
  }
  get y() {
    return this[1];
  }
  get z() {
    return this[2];
  }
  set x(e) {
    this[0] = e;
  }
  set y(e) {
    this[1] = e;
  }
  set z(e) {
    this[2] = e;
  }
  set(e, t = e, i = e) {
    return e.length ? this.copy(e) : (this[0] = e, this[1] = t, this[2] = i, this);
  }
  copy(e) {
    return a(this, e), this;
  }
  add(e, t) {
    return t ? s(this, e, t) : s(this, this, e), this;
  }
  sub(e, t) {
    return t ? o(this, e, t) : o(this, this, e), this;
  }
  multiply(e) {
    if (e.length) this[0] = this[0] * e[0], this[1] = this[1] * e[1], this[2] = this[2] * e[2];else l(this, this, e);
    return this;
  }
  divide(e) {
    if (e.length) this[0] = this[0] / e[0], this[1] = this[1] / e[1], this[2] = this[2] / e[2];else l(this, this, 1 / e);
    return this;
  }
  inverse(e = this) {
    return this[0] = 1 / e[0], this[1] = 1 / e[1], this[2] = 1 / e[2], this;
  }
  len() {
    return n(this);
  }
  distance(e) {
    let t, i, r;
    if (!e) return n(this);
    return t = e[0] - this[0], Math.sqrt(t * t + (i = e[1] - this[1]) * i + (r = e[2] - this[2]) * r);
  }
  squaredLen() {
    return u(this);
  }
  squaredDistance(e) {
    let t, i, r;
    if (!e) return u(this);
    return t = e[0] - this[0], t * t + (i = e[1] - this[1]) * i + (r = e[2] - this[2]) * r;
  }
  negate(e = this) {
    return this[0] = -e[0], this[1] = -e[1], this[2] = -e[2], this;
  }
  cross(e, t) {
    return t ? d(this, e, t) : d(this, this, e), this;
  }
  scale(e) {
    return l(this, this, e), this;
  }
  normalize() {
    return h(this, this), this;
  }
  dot(e) {
    return c(this, e);
  }
  equals(e) {
    return this[0] === e[0] && this[1] === e[1] && this[2] === e[2];
  }
  applyMatrix3(e) {
    let t, i, r;
    return t = this[0], i = this[1], r = this[2], this[0] = t * e[0] + i * e[3] + r * e[6], this[1] = t * e[1] + i * e[4] + r * e[7], this[2] = t * e[2] + i * e[5] + r * e[8], this;
  }
  applyMatrix4(e) {
    let t, i, r, n;
    return t = this[0], i = this[1], r = this[2], n = (n = e[3] * t + e[7] * i + e[11] * r + e[15]) || 1, this[0] = (e[0] * t + e[4] * i + e[8] * r + e[12]) / n, this[1] = (e[1] * t + e[5] * i + e[9] * r + e[13]) / n, this[2] = (e[2] * t + e[6] * i + e[10] * r + e[14]) / n, this;
  }
  scaleRotateMatrix4(e) {
    let t, i, r, n;
    return t = this[0], i = this[1], r = this[2], n = (n = e[3] * t + e[7] * i + e[11] * r + e[15]) || 1, this[0] = (e[0] * t + e[4] * i + e[8] * r) / n, this[1] = (e[1] * t + e[5] * i + e[9] * r) / n, this[2] = (e[2] * t + e[6] * i + e[10] * r) / n, this;
  }
  applyQuaternion(e) {
    let t, i, r, n, a, s, o, l, u, h, c, d, p, f;
    return t = this[0], i = this[1], r = this[2], n = e[0], a = e[1], s = e[2], o = e[3], l = a * r - s * i, u = s * t - n * r, h = n * i - a * t, c = a * h - s * u, d = s * l - n * h, p = n * u - a * l, l *= f = 2 * o, u *= f, h *= f, c *= 2, d *= 2, p *= 2, this[0] = t + l + c, this[1] = i + u + d, this[2] = r + h + p, this;
  }
  angle(e) {
    return p(this, e);
  }
  lerp(e, t) {
    let i, r, n;
    return i = this[0], r = this[1], n = this[2], this[0] = i + t * (e[0] - i), this[1] = r + t * (e[1] - r), this[2] = n + t * (e[2] - n), this;
  }
  smoothLerp(e, t, i) {
    let r, n, a, s;
    return r = Math.exp(-t * i), n = this[0], a = this[1], s = this[2], this[0] = e[0] + (n - e[0]) * r, this[1] = e[1] + (a - e[1]) * r, this[2] = e[2] + (s - e[2]) * r, this;
  }
  clone() {
    return new f(this[0], this[1], this[2]);
  }
  fromArray(e, t = 0) {
    return this[0] = e[t], this[1] = e[t + 1], this[2] = e[t + 2], this;
  }
  toArray(e = [], t = 0) {
    return e[t] = this[0], e[t + 1] = this[1], e[t + 2] = this[2], e;
  }
  transformDirection(e) {
    let t = this[0],
      i = this[1],
      r = this[2];
    return this[0] = e[0] * t + e[4] * i + e[8] * r, this[1] = e[1] * t + e[5] * i + e[9] * r, this[2] = e[2] * t + e[6] * i + e[10] * r, this.normalize();
  }
}
let m = new f(),
  g = 1,
  v = 1,
  x = !1;
class _ {
  constructor(e, t = {}) {
    for (let i in e.canvas || console.error("gl not passed as first argument to Geometry"), this.gl = e, this.attributes = t, this.id = g++, this.VAOs = {}, this.drawRange = {
      start: 0,
      count: 0
    }, this.instancedCount = 0, this.gl.renderer.bindVertexArray(null), this.gl.renderer.currentGeometry = null, this.glState = this.gl.renderer.state, t) this.addAttribute(i, t[i]);
  }
  addAttribute(e, t) {
    if (this.attributes[e] = t, t.id = v++, t.size = t.size || 1, t.type = t.type || (t.data.constructor === Float32Array ? this.gl.FLOAT : t.data.constructor === Uint16Array ? this.gl.UNSIGNED_SHORT : this.gl.UNSIGNED_INT), t.target = "index" === e ? this.gl.ELEMENT_ARRAY_BUFFER : this.gl.ARRAY_BUFFER, t.normalized = t.normalized || !1, t.stride = t.stride || 0, t.offset = t.offset || 0, t.count = t.count || (t.stride ? t.data.byteLength / t.stride : t.data.length / t.size), t.divisor = t.instanced || 0, t.needsUpdate = !1, t.usage = t.usage || this.gl.STATIC_DRAW, t.buffer || this.updateAttribute(t), t.divisor) {
      if (this.isInstanced = !0, this.instancedCount && this.instancedCount !== t.count * t.divisor) return console.warn("geometry has multiple instanced buffers of different length"), this.instancedCount = Math.min(this.instancedCount, t.count * t.divisor);
      this.instancedCount = t.count * t.divisor;
    } else "index" === e ? this.drawRange.count = t.count : this.attributes.index || (this.drawRange.count = Math.max(this.drawRange.count, t.count));
  }
  updateAttribute(e) {
    let t = !e.buffer;
    t && (e.buffer = this.gl.createBuffer()), this.glState.boundBuffer !== e.buffer && (this.gl.bindBuffer(e.target, e.buffer), this.glState.boundBuffer = e.buffer), t ? this.gl.bufferData(e.target, e.data, e.usage) : this.gl.bufferSubData(e.target, 0, e.data), e.needsUpdate = !1;
  }
  setIndex(e) {
    this.addAttribute("index", e);
  }
  setDrawRange(e, t) {
    this.drawRange.start = e, this.drawRange.count = t;
  }
  setInstancedCount(e) {
    this.instancedCount = e;
  }
  createVAO(e) {
    this.VAOs[e.attributeOrder] = this.gl.renderer.createVertexArray(), this.gl.renderer.bindVertexArray(this.VAOs[e.attributeOrder]), this.bindAttributes(e);
  }
  bindAttributes(e) {
    e.attributeLocations.forEach((e, {
      name: t,
      type: i
    }) => {
      if (!this.attributes[t]) return void console.warn(`active attribute ${t} not being supplied`);
      let r = this.attributes[t];
      this.gl.bindBuffer(r.target, r.buffer), this.glState.boundBuffer = r.buffer;
      let n = 1;
      35674 === i && (n = 2), 35675 === i && (n = 3), 35676 === i && (n = 4);
      let a = r.size / n,
        s = 1 === n ? 0 : n * n * 4,
        o = 1 === n ? 0 : 4 * n;
      for (let t = 0; t < n; t++) this.gl.vertexAttribPointer(e + t, a, r.type, r.normalized, r.stride + s, r.offset + t * o), this.gl.enableVertexAttribArray(e + t), this.gl.renderer.vertexAttribDivisor(e + t, r.divisor);
    }), this.attributes.index && this.gl.bindBuffer(this.gl.ELEMENT_ARRAY_BUFFER, this.attributes.index.buffer);
  }
  draw({
    program: e,
    mode: t = this.gl.TRIANGLES
  }) {
    this.gl.renderer.currentGeometry !== `${this.id}_${e.attributeOrder}` && (this.VAOs[e.attributeOrder] || this.createVAO(e), this.gl.renderer.bindVertexArray(this.VAOs[e.attributeOrder]), this.gl.renderer.currentGeometry = `${this.id}_${e.attributeOrder}`), e.attributeLocations.forEach((e, {
      name: t
    }) => {
      let i = this.attributes[t];
      i.needsUpdate && this.updateAttribute(i);
    });
    let i = 2;
    this.attributes.index?.type === this.gl.UNSIGNED_INT && (i = 4), this.isInstanced ? this.attributes.index ? this.gl.renderer.drawElementsInstanced(t, this.drawRange.count, this.attributes.index.type, this.attributes.index.offset + this.drawRange.start * i, this.instancedCount) : this.gl.renderer.drawArraysInstanced(t, this.drawRange.start, this.drawRange.count, this.instancedCount) : this.attributes.index ? this.gl.drawElements(t, this.drawRange.count, this.attributes.index.type, this.attributes.index.offset + this.drawRange.start * i) : this.gl.drawArrays(t, this.drawRange.start, this.drawRange.count);
  }
  getPosition() {
    let e = this.attributes.position;
    return e.data ? e : x ? void 0 : (console.warn("No position buffer data found to compute bounds"), x = !0);
  }
  computeBoundingBox(e) {
    e || (e = this.getPosition());
    let t = e.data,
      i = e.size;
    this.bounds || (this.bounds = {
      min: new f(),
      max: new f(),
      center: new f(),
      scale: new f(),
      radius: 1 / 0
    });
    let r = this.bounds.min,
      n = this.bounds.max,
      a = this.bounds.center,
      s = this.bounds.scale;
    r.set(1 / 0), n.set(-1 / 0);
    for (let e = 0, a = t.length; e < a; e += i) {
      let i = t[e],
        a = t[e + 1],
        s = t[e + 2];
      r.x = Math.min(i, r.x), r.y = Math.min(a, r.y), r.z = Math.min(s, r.z), n.x = Math.max(i, n.x), n.y = Math.max(a, n.y), n.z = Math.max(s, n.z);
    }
    s.sub(n, r), a.add(r, n).divide(2);
  }
  computeBoundingSphere(e) {
    e || (e = this.getPosition());
    let t = e.data,
      i = e.size;
    this.bounds || this.computeBoundingBox(e);
    let r = 0;
    for (let e = 0, n = t.length; e < n; e += i) m.fromArray(t, e), r = Math.max(r, this.bounds.center.squaredDistance(m));
    this.bounds.radius = Math.sqrt(r);
  }
  remove() {
    for (let e in this.VAOs) this.gl.renderer.deleteVertexArray(this.VAOs[e]), delete this.VAOs[e];
    for (let e in this.attributes) this.gl.deleteBuffer(this.attributes[e].buffer), delete this.attributes[e];
  }
}
let y = new f(),
  b = 1;
function M(e, t, i) {
  let r = t[0],
    n = t[1],
    a = t[2],
    s = t[3],
    o = i[0],
    l = i[1],
    u = i[2],
    h = i[3];
  return e[0] = r * h + s * o + n * u - a * l, e[1] = n * h + s * l + a * o - r * u, e[2] = a * h + s * u + r * l - n * o, e[3] = s * h - r * o - n * l - a * u, e;
}
RendererUI = {
  "f": class {
    constructor({
      canvas: e = document.createElement("canvas"),
      width: t = 300,
      height: i = 150,
      dpr: r = 1,
      alpha: n = !1,
      depth: a = !0,
      stencil: s = !1,
      antialias: o = !1,
      premultipliedAlpha: l = !1,
      preserveDrawingBuffer: u = !1,
      powerPreference: h = "default",
      autoClear: c = !0,
      webgl: d = 2
    } = {}) {
      let p = {
        alpha: n,
        depth: a,
        stencil: s,
        antialias: o,
        premultipliedAlpha: l,
        preserveDrawingBuffer: u,
        powerPreference: h
      };
      this.dpr = r, this.alpha = n, this.color = !0, this.depth = a, this.stencil = s, this.premultipliedAlpha = l, this.autoClear = c, this.id = b++, 2 === d && (this.gl = e.getContext("webgl2", p)), this.isWebgl2 = !!this.gl, this.gl || (this.gl = e.getContext("webgl", p)), this.gl || console.error("unable to create webgl context"), this.gl.renderer = this, this.setSize(t, i), this.state = {}, this.state.blendFunc = {
        src: this.gl.ONE,
        dst: this.gl.ZERO
      }, this.state.blendEquation = {
        modeRGB: this.gl.FUNC_ADD
      }, this.state.cullFace = !1, this.state.frontFace = this.gl.CCW, this.state.depthMask = !0, this.state.depthFunc = this.gl.LEQUAL, this.state.premultiplyAlpha = !1, this.state.flipY = !1, this.state.unpackAlignment = 4, this.state.framebuffer = null, this.state.viewport = {
        x: 0,
        y: 0,
        width: null,
        height: null
      }, this.state.textureUnits = [], this.state.activeTextureUnit = 0, this.state.boundBuffer = null, this.state.uniformLocations = new Map(), this.state.currentProgram = null, this.extensions = {}, this.isWebgl2 ? (this.getExtension("EXT_color_buffer_float"), this.getExtension("OES_texture_float_linear")) : (this.getExtension("OES_texture_float"), this.getExtension("OES_texture_float_linear"), this.getExtension("OES_texture_half_float"), this.getExtension("OES_texture_half_float_linear"), this.getExtension("OES_element_index_uint"), this.getExtension("OES_standard_derivatives"), this.getExtension("EXT_sRGB"), this.getExtension("WEBGL_depth_texture"), this.getExtension("WEBGL_draw_buffers")), this.getExtension("WEBGL_compressed_texture_astc"), this.getExtension("EXT_texture_compression_bptc"), this.getExtension("WEBGL_compressed_texture_s3tc"), this.getExtension("WEBGL_compressed_texture_etc1"), this.getExtension("WEBGL_compressed_texture_pvrtc"), this.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc"), this.vertexAttribDivisor = this.getExtension("ANGLE_instanced_arrays", "vertexAttribDivisor", "vertexAttribDivisorANGLE"), this.drawArraysInstanced = this.getExtension("ANGLE_instanced_arrays", "drawArraysInstanced", "drawArraysInstancedANGLE"), this.drawElementsInstanced = this.getExtension("ANGLE_instanced_arrays", "drawElementsInstanced", "drawElementsInstancedANGLE"), this.createVertexArray = this.getExtension("OES_vertex_array_object", "createVertexArray", "createVertexArrayOES"), this.bindVertexArray = this.getExtension("OES_vertex_array_object", "bindVertexArray", "bindVertexArrayOES"), this.deleteVertexArray = this.getExtension("OES_vertex_array_object", "deleteVertexArray", "deleteVertexArrayOES"), this.drawBuffers = this.getExtension("WEBGL_draw_buffers", "drawBuffers", "drawBuffersWEBGL"), this.parameters = {}, this.parameters.maxTextureUnits = this.gl.getParameter(this.gl.MAX_COMBINED_TEXTURE_IMAGE_UNITS), this.parameters.maxAnisotropy = this.getExtension("EXT_texture_filter_anisotropic") ? this.gl.getParameter(this.getExtension("EXT_texture_filter_anisotropic").MAX_TEXTURE_MAX_ANISOTROPY_EXT) : 0;
    }
    setSize(e, t) {
      this.width = e, this.height = t, this.gl.canvas.width = e * this.dpr, this.gl.canvas.height = t * this.dpr, this.gl.canvas.style && Object.assign(this.gl.canvas.style, {
        width: e + "px",
        height: t + "px"
      });
    }
    setViewport(e, t, i = 0, r = 0) {
      (this.state.viewport.width !== e || this.state.viewport.height !== t) && (this.state.viewport.width = e, this.state.viewport.height = t, this.state.viewport.x = i, this.state.viewport.y = r, this.gl.viewport(i, r, e, t));
    }
    setScissor(e, t, i = 0, r = 0) {
      this.gl.scissor(i, r, e, t);
    }
    enable(e) {
      !0 !== this.state[e] && (this.gl.enable(e), this.state[e] = !0);
    }
    disable(e) {
      !1 !== this.state[e] && (this.gl.disable(e), this.state[e] = !1);
    }
    setBlendFunc(e, t, i, r) {
      (this.state.blendFunc.src !== e || this.state.blendFunc.dst !== t || this.state.blendFunc.srcAlpha !== i || this.state.blendFunc.dstAlpha !== r) && (this.state.blendFunc.src = e, this.state.blendFunc.dst = t, this.state.blendFunc.srcAlpha = i, this.state.blendFunc.dstAlpha = r, void 0 !== i ? this.gl.blendFuncSeparate(e, t, i, r) : this.gl.blendFunc(e, t));
    }
    setBlendEquation(e, t) {
      e = e || this.gl.FUNC_ADD, (this.state.blendEquation.modeRGB !== e || this.state.blendEquation.modeAlpha !== t) && (this.state.blendEquation.modeRGB = e, this.state.blendEquation.modeAlpha = t, void 0 !== t ? this.gl.blendEquationSeparate(e, t) : this.gl.blendEquation(e));
    }
    setCullFace(e) {
      this.state.cullFace !== e && (this.state.cullFace = e, this.gl.cullFace(e));
    }
    setFrontFace(e) {
      this.state.frontFace !== e && (this.state.frontFace = e, this.gl.frontFace(e));
    }
    setDepthMask(e) {
      this.state.depthMask !== e && (this.state.depthMask = e, this.gl.depthMask(e));
    }
    setDepthFunc(e) {
      this.state.depthFunc !== e && (this.state.depthFunc = e, this.gl.depthFunc(e));
    }
    setStencilMask(e) {
      this.state.stencilMask !== e && (this.state.stencilMask = e, this.gl.stencilMask(e));
    }
    setStencilFunc(e, t, i) {
      (this.state.stencilFunc !== e || this.state.stencilRef !== t || this.state.stencilFuncMask !== i) && (this.state.stencilFunc = e || this.gl.ALWAYS, this.state.stencilRef = t || 0, this.state.stencilFuncMask = i || 0, this.gl.stencilFunc(e || this.gl.ALWAYS, t || 0, i || 0));
    }
    setStencilOp(e, t, i) {
      (this.state.stencilFail !== e || this.state.stencilDepthFail !== t || this.state.stencilDepthPass !== i) && (this.state.stencilFail = e, this.state.stencilDepthFail = t, this.state.stencilDepthPass = i, this.gl.stencilOp(e, t, i));
    }
    activeTexture(e) {
      this.state.activeTextureUnit !== e && (this.state.activeTextureUnit = e, this.gl.activeTexture(this.gl.TEXTURE0 + e));
    }
    bindFramebuffer({
      target: e = this.gl.FRAMEBUFFER,
      buffer: t = null
    } = {}) {
      this.state.framebuffer !== t && (this.state.framebuffer = t, this.gl.bindFramebuffer(e, t));
    }
    getExtension(e, t, i) {
      return t && this.gl[t] ? this.gl[t].bind(this.gl) : (this.extensions[e] || (this.extensions[e] = this.gl.getExtension(e)), t) ? this.extensions[e] ? this.extensions[e][i].bind(this.extensions[e]) : null : this.extensions[e];
    }
    sortOpaque(e, t) {
      return e.renderOrder !== t.renderOrder ? e.renderOrder - t.renderOrder : e.program.id !== t.program.id ? e.program.id - t.program.id : e.zDepth !== t.zDepth ? e.zDepth - t.zDepth : t.id - e.id;
    }
    sortTransparent(e, t) {
      return e.renderOrder !== t.renderOrder ? e.renderOrder - t.renderOrder : e.zDepth !== t.zDepth ? t.zDepth - e.zDepth : t.id - e.id;
    }
    sortUI(e, t) {
      return e.renderOrder !== t.renderOrder ? e.renderOrder - t.renderOrder : e.program.id !== t.program.id ? e.program.id - t.program.id : t.id - e.id;
    }
    getRenderList({
      scene: e,
      camera: t,
      frustumCull: i,
      sort: r
    }) {
      let n = [];
      if (t && i && t.updateFrustum(), e.traverse(e => !e.visible || (e.draw ? void ((!i || !e.frustumCulled || !t || t.frustumIntersectsMesh(e)) && n.push(e)) : void 0)), r) {
        let e = [],
          i = [],
          r = [];
        n.forEach(n => {
          n.program.transparent ? n.program.depthTest ? i.push(n) : r.push(n) : e.push(n), n.zDepth = 0, 0 === n.renderOrder && n.program.depthTest && t && (n.worldMatrix.getTranslation(y), y.applyMatrix4(t.projectionViewMatrix), n.zDepth = y.z);
        }), e.sort(this.sortOpaque), i.sort(this.sortTransparent), r.sort(this.sortUI), n = e.concat(i, r);
      }
      return n;
    }
    render({
      scene: e,
      camera: t,
      target: i = null,
      update: r = !0,
      sort: n = !0,
      frustumCull: a = !0,
      clear: s
    }) {
      null === i ? (this.bindFramebuffer(), this.setViewport(this.width * this.dpr, this.height * this.dpr)) : (this.bindFramebuffer(i), this.setViewport(i.width, i.height)), (s || this.autoClear && !1 !== s) && (this.depth && (!i || i.depth) && (this.enable(this.gl.DEPTH_TEST), this.setDepthMask(!0)), (this.stencil || !i || i.stencil) && (this.enable(this.gl.STENCIL_TEST), this.setStencilMask(255)), this.gl.clear((this.color ? this.gl.COLOR_BUFFER_BIT : 0) | (this.depth ? this.gl.DEPTH_BUFFER_BIT : 0) | (this.stencil ? this.gl.STENCIL_BUFFER_BIT : 0))), r && e.updateMatrixWorld(), t && t.updateMatrixWorld(), this.getRenderList({
        scene: e,
        camera: t,
        frustumCull: a,
        sort: n
      }).forEach(e => {
        e.draw({
          camera: t
        });
      });
    }
  }
};
let w = function (e, t) {
  let i = t[0],
    r = t[1],
    n = t[2],
    a = t[3],
    s = i * i + r * r + n * n + a * a;
  return s > 0 && (s = 1 / Math.sqrt(s)), e[0] = i * s, e[1] = r * s, e[2] = n * s, e[3] = a * s, e;
};
class S extends Array {
  constructor(e = 0, t = 0, i = 0, r = 1) {
    super(e, t, i, r), this.onChange = () => {}, this._target = this;
    let n = ["0", "1", "2", "3"];
    return new Proxy(this, {
      set(e, t) {
        let i = Reflect.set(...arguments);
        return i && n.includes(t) && e.onChange(), i;
      }
    });
  }
  get x() {
    return this[0];
  }
  get y() {
    return this[1];
  }
  get z() {
    return this[2];
  }
  get w() {
    return this[3];
  }
  set x(e) {
    this._target[0] = e, this.onChange();
  }
  set y(e) {
    this._target[1] = e, this.onChange();
  }
  set z(e) {
    this._target[2] = e, this.onChange();
  }
  set w(e) {
    this._target[3] = e, this.onChange();
  }
  identity() {
    var e;
    return (e = this._target)[0] = 0, e[1] = 0, e[2] = 0, e[3] = 1, this.onChange(), this;
  }
  set(e, t, i, r) {
    var n;
    return e.length ? this.copy(e) : (n = this._target, n[0] = e, n[1] = t, n[2] = i, n[3] = r, this.onChange(), this);
  }
  rotateX(e) {
    var t, i, r;
    let n, a, s, o, l, u;
    return t = this._target, i = this._target, r = .5 * e, n = i[0], a = i[1], s = i[2], o = i[3], l = Math.sin(r), u = Math.cos(r), t[0] = n * u + o * l, t[1] = a * u + s * l, t[2] = s * u - a * l, t[3] = o * u - n * l, this.onChange(), this;
  }
  rotateY(e) {
    var t, i, r;
    let n, a, s, o, l, u;
    return t = this._target, i = this._target, r = .5 * e, n = i[0], a = i[1], s = i[2], o = i[3], l = Math.sin(r), u = Math.cos(r), t[0] = n * u - s * l, t[1] = a * u + o * l, t[2] = s * u + n * l, t[3] = o * u - a * l, this.onChange(), this;
  }
  rotateZ(e) {
    var t, i, r;
    let n, a, s, o, l, u;
    return t = this._target, i = this._target, r = .5 * e, n = i[0], a = i[1], s = i[2], o = i[3], l = Math.sin(r), u = Math.cos(r), t[0] = n * u + a * l, t[1] = a * u - n * l, t[2] = s * u + o * l, t[3] = o * u - s * l, this.onChange(), this;
  }
  inverse(e = this._target) {
    var t;
    let i, r, n, a, s, o;
    return t = this._target, i = e[0], r = e[1], o = (s = i * i + r * r + (n = e[2]) * n + (a = e[3]) * a) ? 1 / s : 0, t[0] = -i * o, t[1] = -r * o, t[2] = -n * o, t[3] = a * o, this.onChange(), this;
  }
  conjugate(e = this._target) {
    var t;
    return t = this._target, t[0] = -e[0], t[1] = -e[1], t[2] = -e[2], t[3] = e[3], this.onChange(), this;
  }
  copy(e) {
    var t;
    return t = this._target, t[0] = e[0], t[1] = e[1], t[2] = e[2], t[3] = e[3], this.onChange(), this;
  }
  normalize(e = this._target) {
    return w(this._target, e), this.onChange(), this;
  }
  multiply(e, t) {
    return t ? M(this._target, e, t) : M(this._target, this._target, e), this.onChange(), this;
  }
  dot(e) {
    var t;
    return t = this._target, t[0] * e[0] + t[1] * e[1] + t[2] * e[2] + t[3] * e[3];
  }
  fromMatrix3(e) {
    return !function (e, t) {
      let i,
        r = t[0] + t[4] + t[8];
      if (r > 0) i = Math.sqrt(r + 1), e[3] = .5 * i, i = .5 / i, e[0] = (t[5] - t[7]) * i, e[1] = (t[6] - t[2]) * i, e[2] = (t[1] - t[3]) * i;else {
        let r = 0;
        t[4] > t[0] && (r = 1), t[8] > t[3 * r + r] && (r = 2);
        let n = (r + 1) % 3,
          a = (r + 2) % 3;
        i = Math.sqrt(t[3 * r + r] - t[3 * n + n] - t[3 * a + a] + 1), e[r] = .5 * i, i = .5 / i, e[3] = (t[3 * n + a] - t[3 * a + n]) * i, e[n] = (t[3 * n + r] + t[3 * r + n]) * i, e[a] = (t[3 * a + r] + t[3 * r + a]) * i;
      }
    }(this._target, e), this.onChange(), this;
  }
  fromEuler(e, t) {
    return !function (e, t, i = "YXZ") {
      let r = Math.sin(.5 * t[0]),
        n = Math.cos(.5 * t[0]),
        a = Math.sin(.5 * t[1]),
        s = Math.cos(.5 * t[1]),
        o = Math.sin(.5 * t[2]),
        l = Math.cos(.5 * t[2]);
      "XYZ" === i ? (e[0] = r * s * l + n * a * o, e[1] = n * a * l - r * s * o, e[2] = n * s * o + r * a * l, e[3] = n * s * l - r * a * o) : "YXZ" === i ? (e[0] = r * s * l + n * a * o, e[1] = n * a * l - r * s * o, e[2] = n * s * o - r * a * l, e[3] = n * s * l + r * a * o) : "ZXY" === i ? (e[0] = r * s * l - n * a * o, e[1] = n * a * l + r * s * o, e[2] = n * s * o + r * a * l, e[3] = n * s * l - r * a * o) : "ZYX" === i ? (e[0] = r * s * l - n * a * o, e[1] = n * a * l + r * s * o, e[2] = n * s * o - r * a * l, e[3] = n * s * l + r * a * o) : "YZX" === i ? (e[0] = r * s * l + n * a * o, e[1] = n * a * l + r * s * o, e[2] = n * s * o - r * a * l, e[3] = n * s * l - r * a * o) : "XZY" === i && (e[0] = r * s * l - n * a * o, e[1] = n * a * l - r * s * o, e[2] = n * s * o + r * a * l, e[3] = n * s * l + r * a * o);
    }(this._target, e, e.order), t || this.onChange(), this;
  }
  fromAxisAngle(e, t) {
    var i, r;
    let n;
    return i = this._target, n = Math.sin(r = .5 * t), i[0] = n * e[0], i[1] = n * e[1], i[2] = n * e[2], i[3] = Math.cos(r), this.onChange(), this;
  }
  slerp(e, t) {
    var i, r;
    let n, a, s, o, l, u, h, c, d, p, f, m, g;
    return i = this._target, r = this._target, u = r[0], h = r[1], c = r[2], d = r[3], p = e[0], f = e[1], (a = u * p + h * f + c * (m = e[2]) + d * (g = e[3])) < 0 && (a = -a, p = -p, f = -f, m = -m, g = -g), 1 - a > 1e-6 ? (s = Math.sin(n = Math.acos(a)), o = Math.sin((1 - t) * n) / s, l = Math.sin(t * n) / s) : (o = 1 - t, l = t), i[0] = o * u + l * p, i[1] = o * h + l * f, i[2] = o * c + l * m, i[3] = o * d + l * g, this.onChange(), this;
  }
  fromArray(e, t = 0) {
    return this._target[0] = e[t], this._target[1] = e[t + 1], this._target[2] = e[t + 2], this._target[3] = e[t + 3], this.onChange(), this;
  }
  toArray(e = [], t = 0) {
    return e[t] = this[0], e[t + 1] = this[1], e[t + 2] = this[2], e[t + 3] = this[3], e;
  }
}
function E(e) {
  let t = e[0],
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
    g = e[15];
  return (t * s - i * a) * (c * g - d * m) - (t * o - r * a) * (h * g - d * f) + (t * l - n * a) * (h * m - c * f) + (i * o - r * s) * (u * g - d * p) - (i * l - n * s) * (u * m - c * p) + (r * l - n * o) * (u * f - h * p);
}
function T(e, t, i) {
  let r = t[0],
    n = t[1],
    a = t[2],
    s = t[3],
    o = t[4],
    l = t[5],
    u = t[6],
    h = t[7],
    c = t[8],
    d = t[9],
    p = t[10],
    f = t[11],
    m = t[12],
    g = t[13],
    v = t[14],
    x = t[15],
    _ = i[0],
    y = i[1],
    b = i[2],
    M = i[3];
  return e[0] = _ * r + y * o + b * c + M * m, e[1] = _ * n + y * l + b * d + M * g, e[2] = _ * a + y * u + b * p + M * v, e[3] = _ * s + y * h + b * f + M * x, _ = i[4], y = i[5], b = i[6], M = i[7], e[4] = _ * r + y * o + b * c + M * m, e[5] = _ * n + y * l + b * d + M * g, e[6] = _ * a + y * u + b * p + M * v, e[7] = _ * s + y * h + b * f + M * x, _ = i[8], y = i[9], b = i[10], M = i[11], e[8] = _ * r + y * o + b * c + M * m, e[9] = _ * n + y * l + b * d + M * g, e[10] = _ * a + y * u + b * p + M * v, e[11] = _ * s + y * h + b * f + M * x, _ = i[12], y = i[13], b = i[14], M = i[15], e[12] = _ * r + y * o + b * c + M * m, e[13] = _ * n + y * l + b * d + M * g, e[14] = _ * a + y * u + b * p + M * v, e[15] = _ * s + y * h + b * f + M * x, e;
}
function A(e, t) {
  let i = t[0],
    r = t[1],
    n = t[2],
    a = t[4],
    s = t[5],
    o = t[6],
    l = t[8],
    u = t[9],
    h = t[10];
  return e[0] = Math.hypot(i, r, n), e[1] = Math.hypot(a, s, o), e[2] = Math.hypot(l, u, h), e;
}
let C = (r = [1, 1, 1], function (e, t) {
  A(r, t);
  let i = 1 / r[0],
    n = 1 / r[1],
    a = 1 / r[2],
    s = t[0] * i,
    o = t[1] * n,
    l = t[2] * a,
    u = t[4] * i,
    h = t[5] * n,
    c = t[6] * a,
    d = t[8] * i,
    p = t[9] * n,
    f = t[10] * a,
    m = s + h + f,
    g = 0;
  return m > 0 ? (g = 2 * Math.sqrt(m + 1), e[3] = .25 * g, e[0] = (c - p) / g, e[1] = (d - l) / g, e[2] = (o - u) / g) : s > h && s > f ? (g = 2 * Math.sqrt(1 + s - h - f), e[3] = (c - p) / g, e[0] = .25 * g, e[1] = (o + u) / g, e[2] = (d + l) / g) : h > f ? (g = 2 * Math.sqrt(1 + h - s - f), e[3] = (d - l) / g, e[0] = (o + u) / g, e[1] = .25 * g, e[2] = (c + p) / g) : (g = 2 * Math.sqrt(1 + f - s - h), e[3] = (o - u) / g, e[0] = (d + l) / g, e[1] = (c + p) / g, e[2] = .25 * g), e;
});
function R(e, t, i) {
  return e[0] = t[0] + i[0], e[1] = t[1] + i[1], e[2] = t[2] + i[2], e[3] = t[3] + i[3], e[4] = t[4] + i[4], e[5] = t[5] + i[5], e[6] = t[6] + i[6], e[7] = t[7] + i[7], e[8] = t[8] + i[8], e[9] = t[9] + i[9], e[10] = t[10] + i[10], e[11] = t[11] + i[11], e[12] = t[12] + i[12], e[13] = t[13] + i[13], e[14] = t[14] + i[14], e[15] = t[15] + i[15], e;
}
function N(e, t, i) {
  return e[0] = t[0] - i[0], e[1] = t[1] - i[1], e[2] = t[2] - i[2], e[3] = t[3] - i[3], e[4] = t[4] - i[4], e[5] = t[5] - i[5], e[6] = t[6] - i[6], e[7] = t[7] - i[7], e[8] = t[8] - i[8], e[9] = t[9] - i[9], e[10] = t[10] - i[10], e[11] = t[11] - i[11], e[12] = t[12] - i[12], e[13] = t[13] - i[13], e[14] = t[14] - i[14], e[15] = t[15] - i[15], e;
}
class P extends Array {
  constructor(e = 1, t = 0, i = 0, r = 0, n = 0, a = 1, s = 0, o = 0, l = 0, u = 0, h = 1, c = 0, d = 0, p = 0, f = 0, m = 1) {
    return super(e, t, i, r, n, a, s, o, l, u, h, c, d, p, f, m), this;
  }
  get x() {
    return this[12];
  }
  get y() {
    return this[13];
  }
  get z() {
    return this[14];
  }
  get w() {
    return this[15];
  }
  set x(e) {
    this[12] = e;
  }
  set y(e) {
    this[13] = e;
  }
  set z(e) {
    this[14] = e;
  }
  set w(e) {
    this[15] = e;
  }
  set(e, t, i, r, n, a, s, o, l, u, h, c, d, p, f, m) {
    return e.length ? this.copy(e) : (this[0] = e, this[1] = t, this[2] = i, this[3] = r, this[4] = n, this[5] = a, this[6] = s, this[7] = o, this[8] = l, this[9] = u, this[10] = h, this[11] = c, this[12] = d, this[13] = p, this[14] = f, this[15] = m, this);
  }
  translate(e, t = this) {
    let i, r, n, a, s, o, l, u, h, c, d, p, f, m, g;
    return f = e[0], m = e[1], g = e[2], t === this ? (this[12] = t[0] * f + t[4] * m + t[8] * g + t[12], this[13] = t[1] * f + t[5] * m + t[9] * g + t[13], this[14] = t[2] * f + t[6] * m + t[10] * g + t[14], this[15] = t[3] * f + t[7] * m + t[11] * g + t[15]) : (i = t[0], r = t[1], n = t[2], a = t[3], s = t[4], o = t[5], l = t[6], u = t[7], h = t[8], c = t[9], d = t[10], p = t[11], this[0] = i, this[1] = r, this[2] = n, this[3] = a, this[4] = s, this[5] = o, this[6] = l, this[7] = u, this[8] = h, this[9] = c, this[10] = d, this[11] = p, this[12] = i * f + s * m + h * g + t[12], this[13] = r * f + o * m + c * g + t[13], this[14] = n * f + l * m + d * g + t[14], this[15] = a * f + u * m + p * g + t[15]), this;
  }
  rotate(e, t, i = this) {
    let r, n, a, s, o, l, u, h, c, d, p, f, m, g, v, x, _, y, b, M, w, S, E, T, A, C, R, N;
    return A = t[0], 1e-6 > Math.abs(N = Math.hypot(A, C = t[1], R = t[2])) || (A *= N = 1 / N, C *= N, R *= N, r = Math.sin(e), a = 1 - (n = Math.cos(e)), s = i[0], o = i[1], l = i[2], u = i[3], h = i[4], c = i[5], d = i[6], p = i[7], f = i[8], m = i[9], g = i[10], v = i[11], x = A * A * a + n, _ = C * A * a + R * r, y = R * A * a - C * r, b = A * C * a - R * r, M = C * C * a + n, w = R * C * a + A * r, S = A * R * a + C * r, E = C * R * a - A * r, T = R * R * a + n, this[0] = s * x + h * _ + f * y, this[1] = o * x + c * _ + m * y, this[2] = l * x + d * _ + g * y, this[3] = u * x + p * _ + v * y, this[4] = s * b + h * M + f * w, this[5] = o * b + c * M + m * w, this[6] = l * b + d * M + g * w, this[7] = u * b + p * M + v * w, this[8] = s * S + h * E + f * T, this[9] = o * S + c * E + m * T, this[10] = l * S + d * E + g * T, this[11] = u * S + p * E + v * T, i !== this && (this[12] = i[12], this[13] = i[13], this[14] = i[14], this[15] = i[15])), this;
  }
  scale(e, t = this) {
    var i;
    let r, n, a;
    return r = (i = "number" == typeof e ? [e, e, e] : e)[0], n = i[1], a = i[2], this[0] = t[0] * r, this[1] = t[1] * r, this[2] = t[2] * r, this[3] = t[3] * r, this[4] = t[4] * n, this[5] = t[5] * n, this[6] = t[6] * n, this[7] = t[7] * n, this[8] = t[8] * a, this[9] = t[9] * a, this[10] = t[10] * a, this[11] = t[11] * a, this[12] = t[12], this[13] = t[13], this[14] = t[14], this[15] = t[15], this;
  }
  add(e, t) {
    return t ? R(this, e, t) : R(this, this, e), this;
  }
  sub(e, t) {
    return t ? N(this, e, t) : N(this, this, e), this;
  }
  multiply(e, t) {
    if (e.length) t ? T(this, e, t) : T(this, this, e);else this[0] = this[0] * e, this[1] = this[1] * e, this[2] = this[2] * e, this[3] = this[3] * e, this[4] = this[4] * e, this[5] = this[5] * e, this[6] = this[6] * e, this[7] = this[7] * e, this[8] = this[8] * e, this[9] = this[9] * e, this[10] = this[10] * e, this[11] = this[11] * e, this[12] = this[12] * e, this[13] = this[13] * e, this[14] = this[14] * e, this[15] = this[15] * e;
    return this;
  }
  identity() {
    return this[0] = 1, this[1] = 0, this[2] = 0, this[3] = 0, this[4] = 0, this[5] = 1, this[6] = 0, this[7] = 0, this[8] = 0, this[9] = 0, this[10] = 1, this[11] = 0, this[12] = 0, this[13] = 0, this[14] = 0, this[15] = 1, this;
  }
  copy(e) {
    return this[0] = e[0], this[1] = e[1], this[2] = e[2], this[3] = e[3], this[4] = e[4], this[5] = e[5], this[6] = e[6], this[7] = e[7], this[8] = e[8], this[9] = e[9], this[10] = e[10], this[11] = e[11], this[12] = e[12], this[13] = e[13], this[14] = e[14], this[15] = e[15], this;
  }
  fromPerspective({
    fov: e,
    aspect: t,
    near: i,
    far: r
  } = {}) {
    let n, a;
    return n = 1 / Math.tan(e / 2), a = 1 / (i - r), this[0] = n / t, this[1] = 0, this[2] = 0, this[3] = 0, this[4] = 0, this[5] = n, this[6] = 0, this[7] = 0, this[8] = 0, this[9] = 0, this[10] = (r + i) * a, this[11] = -1, this[12] = 0, this[13] = 0, this[14] = 2 * r * i * a, this[15] = 0, this;
  }
  fromOrthogonal({
    left: e,
    right: t,
    bottom: i,
    top: r,
    near: n,
    far: a
  }) {
    let s, o, l;
    return s = 1 / (e - t), o = 1 / (i - r), l = 1 / (n - a), this[0] = -2 * s, this[1] = 0, this[2] = 0, this[3] = 0, this[4] = 0, this[5] = -2 * o, this[6] = 0, this[7] = 0, this[8] = 0, this[9] = 0, this[10] = 2 * l, this[11] = 0, this[12] = (e + t) * s, this[13] = (r + i) * o, this[14] = (a + n) * l, this[15] = 1, this;
  }
  fromQuaternion(e) {
    let t, i, r, n, a, s, o, l, u, h, c, d, p, f, m, g;
    return t = e[0], i = e[1], r = e[2], n = e[3], a = t + t, s = i + i, o = r + r, l = t * a, u = i * a, h = i * s, c = r * a, d = r * s, p = r * o, f = n * a, m = n * s, g = n * o, this[0] = 1 - h - p, this[1] = u + g, this[2] = c - m, this[3] = 0, this[4] = u - g, this[5] = 1 - l - p, this[6] = d + f, this[7] = 0, this[8] = c + m, this[9] = d - f, this[10] = 1 - l - h, this[11] = 0, this[12] = 0, this[13] = 0, this[14] = 0, this[15] = 1, this;
  }
  setPosition(e) {
    return this.x = e[0], this.y = e[1], this.z = e[2], this;
  }
  inverse(e = this) {
    let t, i, r, n, a, s, o, l, u, h, c, d, p, f, m, g, v, x, _, y, b, M, w, S, E, T, A, C, R;
    return t = e[0], i = e[1], r = e[2], n = e[3], a = e[4], s = e[5], o = e[6], l = e[7], u = e[8], h = e[9], c = e[10], d = e[11], p = e[12], f = e[13], m = e[14], g = e[15], v = t * s - i * a, x = t * o - r * a, _ = t * l - n * a, y = i * o - r * s, b = i * l - n * s, M = r * l - n * o, w = u * f - h * p, S = u * m - c * p, E = u * g - d * p, T = h * m - c * f, A = h * g - d * f, (R = v * (C = c * g - d * m) - x * A + _ * T + y * E - b * S + M * w) && (R = 1 / R, this[0] = (s * C - o * A + l * T) * R, this[1] = (r * A - i * C - n * T) * R, this[2] = (f * M - m * b + g * y) * R, this[3] = (c * b - h * M - d * y) * R, this[4] = (o * E - a * C - l * S) * R, this[5] = (t * C - r * E + n * S) * R, this[6] = (m * _ - p * M - g * x) * R, this[7] = (u * M - c * _ + d * x) * R, this[8] = (a * A - s * E + l * w) * R, this[9] = (i * E - t * A - n * w) * R, this[10] = (p * b - f * _ + g * v) * R, this[11] = (h * _ - u * b - d * v) * R, this[12] = (s * S - a * T - o * w) * R, this[13] = (t * T - i * S + r * w) * R, this[14] = (f * x - p * y - m * v) * R, this[15] = (u * y - h * x + c * v) * R), this;
  }
  compose(e, t, i) {
    let r, n, a, s, o, l, u, h, c, d, p, f, m, g, v, x, _, y, b;
    return r = e[0], n = e[1], a = e[2], s = e[3], o = r + r, l = n + n, u = a + a, h = r * o, c = r * l, d = r * u, p = n * l, f = n * u, m = a * u, g = s * o, v = s * l, x = s * u, _ = i[0], y = i[1], b = i[2], this[0] = (1 - (p + m)) * _, this[1] = (c + x) * _, this[2] = (d - v) * _, this[3] = 0, this[4] = (c - x) * y, this[5] = (1 - (h + m)) * y, this[6] = (f + g) * y, this[7] = 0, this[8] = (d + v) * b, this[9] = (f - g) * b, this[10] = (1 - (h + p)) * b, this[11] = 0, this[12] = t[0], this[13] = t[1], this[14] = t[2], this[15] = 1, this;
  }
  decompose(e, t, i) {
    let r, a, s, o, l, u, h;
    return r = n([this[0], this[1], this[2]]), a = n([this[4], this[5], this[6]]), s = n([this[8], this[9], this[10]]), 0 > E(this) && (r = -r), t[0] = this[12], t[1] = this[13], t[2] = this[14], o = this.slice(), l = 1 / r, u = 1 / a, h = 1 / s, o[0] *= l, o[1] *= l, o[2] *= l, o[4] *= u, o[5] *= u, o[6] *= u, o[8] *= h, o[9] *= h, o[10] *= h, C(e, o), i[0] = r, i[1] = a, i[2] = s, this;
  }
  getRotation(e) {
    return C(e, this), this;
  }
  getTranslation(e) {
    return e[0] = this[12], e[1] = this[13], e[2] = this[14], this;
  }
  getScaling(e) {
    return A(e, this), this;
  }
  getMaxScaleOnAxis() {
    let e, t, i, r, n, a, s, o, l;
    return e = this[0], t = this[1], i = this[2], r = this[4], n = this[5], a = this[6], s = this[8], Math.sqrt(Math.max(e * e + t * t + i * i, r * r + n * n + a * a, s * s + (o = this[9]) * o + (l = this[10]) * l));
  }
  lookAt(e, t, i) {
    let r, n, a, s, o, l, u, h, c, d, p, f, m;
    return r = e[0], n = e[1], a = e[2], s = i[0], o = i[1], l = i[2], u = r - t[0], 0 == (d = u * u + (h = n - t[1]) * h + (c = a - t[2]) * c) ? c = 1 : (u *= d = 1 / Math.sqrt(d), h *= d, c *= d), 0 == (d = (p = o * c - l * h) * p + (f = l * u - s * c) * f + (m = s * h - o * u) * m) && (l ? s += 1e-6 : o ? l += 1e-6 : o += 1e-6, d = (p = o * c - l * h) * p + (f = l * u - s * c) * f + (m = s * h - o * u) * m), p *= d = 1 / Math.sqrt(d), f *= d, m *= d, this[0] = p, this[1] = f, this[2] = m, this[3] = 0, this[4] = h * m - c * f, this[5] = c * p - u * m, this[6] = u * f - h * p, this[7] = 0, this[8] = u, this[9] = h, this[10] = c, this[11] = 0, this[12] = r, this[13] = n, this[14] = a, this[15] = 1, this;
  }
  determinant() {
    return E(this);
  }
  fromArray(e, t = 0) {
    return this[0] = e[t], this[1] = e[t + 1], this[2] = e[t + 2], this[3] = e[t + 3], this[4] = e[t + 4], this[5] = e[t + 5], this[6] = e[t + 6], this[7] = e[t + 7], this[8] = e[t + 8], this[9] = e[t + 9], this[10] = e[t + 10], this[11] = e[t + 11], this[12] = e[t + 12], this[13] = e[t + 13], this[14] = e[t + 14], this[15] = e[t + 15], this;
  }
  toArray(e = [], t = 0) {
    return e[t] = this[0], e[t + 1] = this[1], e[t + 2] = this[2], e[t + 3] = this[3], e[t + 4] = this[4], e[t + 5] = this[5], e[t + 6] = this[6], e[t + 7] = this[7], e[t + 8] = this[8], e[t + 9] = this[9], e[t + 10] = this[10], e[t + 11] = this[11], e[t + 12] = this[12], e[t + 13] = this[13], e[t + 14] = this[14], e[t + 15] = this[15], e;
  }
}
let L = new P();
class D extends Array {
  constructor(e = 0, t = e, i = e, r = "YXZ") {
    super(e, t, i), this.order = r, this.onChange = () => {}, this._target = this;
    let n = ["0", "1", "2"];
    return new Proxy(this, {
      set(e, t) {
        let i = Reflect.set(...arguments);
        return i && n.includes(t) && e.onChange(), i;
      }
    });
  }
  get x() {
    return this[0];
  }
  get y() {
    return this[1];
  }
  get z() {
    return this[2];
  }
  set x(e) {
    this._target[0] = e, this.onChange();
  }
  set y(e) {
    this._target[1] = e, this.onChange();
  }
  set z(e) {
    this._target[2] = e, this.onChange();
  }
  set(e, t = e, i = e) {
    return e.length ? this.copy(e) : (this._target[0] = e, this._target[1] = t, this._target[2] = i, this.onChange(), this);
  }
  copy(e) {
    return this._target[0] = e[0], this._target[1] = e[1], this._target[2] = e[2], this.onChange(), this;
  }
  reorder(e) {
    return this._target.order = e, this.onChange(), this;
  }
  fromRotationMatrix(e, t = this.order) {
    return !function (e, t, i = "YXZ") {
      "XYZ" === i ? (e[1] = Math.asin(Math.min(Math.max(t[8], -1), 1)), .99999 > Math.abs(t[8]) ? (e[0] = Math.atan2(-t[9], t[10]), e[2] = Math.atan2(-t[4], t[0])) : (e[0] = Math.atan2(t[6], t[5]), e[2] = 0)) : "YXZ" === i ? (e[0] = Math.asin(-Math.min(Math.max(t[9], -1), 1)), .99999 > Math.abs(t[9]) ? (e[1] = Math.atan2(t[8], t[10]), e[2] = Math.atan2(t[1], t[5])) : (e[1] = Math.atan2(-t[2], t[0]), e[2] = 0)) : "ZXY" === i ? (e[0] = Math.asin(Math.min(Math.max(t[6], -1), 1)), .99999 > Math.abs(t[6]) ? (e[1] = Math.atan2(-t[2], t[10]), e[2] = Math.atan2(-t[4], t[5])) : (e[1] = 0, e[2] = Math.atan2(t[1], t[0]))) : "ZYX" === i ? (e[1] = Math.asin(-Math.min(Math.max(t[2], -1), 1)), .99999 > Math.abs(t[2]) ? (e[0] = Math.atan2(t[6], t[10]), e[2] = Math.atan2(t[1], t[0])) : (e[0] = 0, e[2] = Math.atan2(-t[4], t[5]))) : "YZX" === i ? (e[2] = Math.asin(Math.min(Math.max(t[1], -1), 1)), .99999 > Math.abs(t[1]) ? (e[0] = Math.atan2(-t[9], t[5]), e[1] = Math.atan2(-t[2], t[0])) : (e[0] = 0, e[1] = Math.atan2(t[8], t[10]))) : "XZY" === i && (e[2] = Math.asin(-Math.min(Math.max(t[4], -1), 1)), .99999 > Math.abs(t[4]) ? (e[0] = Math.atan2(t[6], t[5]), e[1] = Math.atan2(t[8], t[0])) : (e[0] = Math.atan2(-t[9], t[10]), e[1] = 0));
    }(this._target, e, t), this.onChange(), this;
  }
  fromQuaternion(e, t = this.order, i) {
    return L.fromQuaternion(e), this._target.fromRotationMatrix(L, t), i || this.onChange(), this;
  }
  fromArray(e, t = 0) {
    return this._target[0] = e[t], this._target[1] = e[t + 1], this._target[2] = e[t + 2], this;
  }
  toArray(e = [], t = 0) {
    return e[t] = this[0], e[t + 1] = this[1], e[t + 2] = this[2], e;
  }
}
class I {
  constructor() {
    this.parent = null, this.children = [], this.visible = !0, this.matrix = new P(), this.worldMatrix = new P(), this.matrixAutoUpdate = !0, this.worldMatrixNeedsUpdate = !1, this.position = new f(), this.quaternion = new S(), this.scale = new f(1), this.rotation = new D(), this.up = new f(0, 1, 0), this.rotation._target.onChange = () => this.quaternion.fromEuler(this.rotation, !0), this.quaternion._target.onChange = () => this.rotation.fromQuaternion(this.quaternion, void 0, !0);
  }
  setParent(e, t = !0) {
    this.parent && e !== this.parent && this.parent.removeChild(this, !1), this.parent = e, t && e && e.addChild(this, !1);
  }
  addChild(e, t = !0) {
    ~this.children.indexOf(e) || this.children.push(e), t && e.setParent(this, !1);
  }
  removeChild(e, t = !0) {
    ~this.children.indexOf(e) && this.children.splice(this.children.indexOf(e), 1), t && e.setParent(null, !1);
  }
  updateMatrixWorld(e) {
    this.matrixAutoUpdate && this.updateMatrix(), (this.worldMatrixNeedsUpdate || e) && (null === this.parent ? this.worldMatrix.copy(this.matrix) : this.worldMatrix.multiply(this.parent.worldMatrix, this.matrix), this.worldMatrixNeedsUpdate = !1, e = !0);
    for (let t = 0, i = this.children.length; t < i; t++) this.children[t].updateMatrixWorld(e);
  }
  updateMatrix() {
    this.matrix.compose(this.quaternion, this.position, this.scale), this.worldMatrixNeedsUpdate = !0;
  }
  traverse(e) {
    if (!e(this)) for (let t = 0, i = this.children.length; t < i; t++) this.children[t].traverse(e);
  }
  decompose() {
    this.matrix.decompose(this.quaternion._target, this.position, this.scale), this.rotation.fromQuaternion(this.quaternion);
  }
  lookAt(e, t = !1) {
    t ? this.matrix.lookAt(this.position, e, this.up) : this.matrix.lookAt(e, this.position, this.up), this.matrix.getRotation(this.quaternion._target), this.rotation.fromQuaternion(this.quaternion);
  }
}
let U = new P(),
  k = new f(),
  F = new f();
function O(e, t, i) {
  let r = t[0],
    n = t[1],
    a = t[2],
    s = t[3],
    o = t[4],
    l = t[5],
    u = t[6],
    h = t[7],
    c = t[8],
    d = i[0],
    p = i[1],
    f = i[2],
    m = i[3],
    g = i[4],
    v = i[5],
    x = i[6],
    _ = i[7],
    y = i[8];
  return e[0] = d * r + p * s + f * u, e[1] = d * n + p * o + f * h, e[2] = d * a + p * l + f * c, e[3] = m * r + g * s + v * u, e[4] = m * n + g * o + v * h, e[5] = m * a + g * l + v * c, e[6] = x * r + _ * s + y * u, e[7] = x * n + _ * o + y * h, e[8] = x * a + _ * l + y * c, e;
}
CameraUI = {
  "f": class extends I {
    constructor(e, {
      near: t = .1,
      far: i = 100,
      fov: r = 45,
      aspect: n = 1,
      left: a,
      right: s,
      bottom: o,
      top: l,
      zoom: u = 1
    } = {}) {
      super(), Object.assign(this, {
        near: t,
        far: i,
        fov: r,
        aspect: n,
        left: a,
        right: s,
        bottom: o,
        top: l,
        zoom: u
      }), this.projectionMatrix = new P(), this.viewMatrix = new P(), this.projectionViewMatrix = new P(), this.worldPosition = new f(), this.type = a || s ? "orthographic" : "perspective", "orthographic" === this.type ? this.orthographic() : this.perspective();
    }
    perspective({
      near: e = this.near,
      far: t = this.far,
      fov: i = this.fov,
      aspect: r = this.aspect
    } = {}) {
      return Object.assign(this, {
        near: e,
        far: t,
        fov: i,
        aspect: r
      }), this.projectionMatrix.fromPerspective({
        fov: Math.PI / 180 * i,
        aspect: r,
        near: e,
        far: t
      }), this.type = "perspective", this;
    }
    orthographic({
      near: e = this.near,
      far: t = this.far,
      left: i = this.left || -1,
      right: r = this.right || 1,
      bottom: n = this.bottom || -1,
      top: a = this.top || 1,
      zoom: s = this.zoom
    } = {}) {
      return Object.assign(this, {
        near: e,
        far: t,
        left: i,
        right: r,
        bottom: n,
        top: a,
        zoom: s
      }), i /= s, r /= s, n /= s, a /= s, this.projectionMatrix.fromOrthogonal({
        left: i,
        right: r,
        bottom: n,
        top: a,
        near: e,
        far: t
      }), this.type = "orthographic", this;
    }
    updateMatrixWorld() {
      return super.updateMatrixWorld(), this.viewMatrix.inverse(this.worldMatrix), this.worldMatrix.getTranslation(this.worldPosition), this.projectionViewMatrix.multiply(this.projectionMatrix, this.viewMatrix), this;
    }
    updateProjectionMatrix() {
      return "perspective" === this.type ? this.perspective() : this.orthographic();
    }
    lookAt(e) {
      return super.lookAt(e, !0), this;
    }
    project(e) {
      return e.applyMatrix4(this.viewMatrix), e.applyMatrix4(this.projectionMatrix), this;
    }
    unproject(e) {
      return e.applyMatrix4(U.inverse(this.projectionMatrix)), e.applyMatrix4(this.worldMatrix), this;
    }
    updateFrustum() {
      this.frustum || (this.frustum = [new f(), new f(), new f(), new f(), new f(), new f()]);
      let e = this.projectionViewMatrix;
      this.frustum[0].set(e[3] - e[0], e[7] - e[4], e[11] - e[8]).constant = e[15] - e[12], this.frustum[1].set(e[3] + e[0], e[7] + e[4], e[11] + e[8]).constant = e[15] + e[12], this.frustum[2].set(e[3] + e[1], e[7] + e[5], e[11] + e[9]).constant = e[15] + e[13], this.frustum[3].set(e[3] - e[1], e[7] - e[5], e[11] - e[9]).constant = e[15] - e[13], this.frustum[4].set(e[3] - e[2], e[7] - e[6], e[11] - e[10]).constant = e[15] - e[14], this.frustum[5].set(e[3] + e[2], e[7] + e[6], e[11] + e[10]).constant = e[15] + e[14];
      for (let e = 0; e < 6; e++) {
        let t = 1 / this.frustum[e].distance();
        this.frustum[e].multiply(t), this.frustum[e].constant *= t;
      }
    }
    frustumIntersectsMesh(e, t = e.worldMatrix) {
      if (!e.geometry.attributes.position || (e.geometry.bounds && 1 / 0 !== e.geometry.bounds.radius || e.geometry.computeBoundingSphere(), !e.geometry.bounds)) return !0;
      k.copy(e.geometry.bounds.center), k.applyMatrix4(t);
      let i = e.geometry.bounds.radius * t.getMaxScaleOnAxis();
      return this.frustumIntersectsSphere(k, i);
    }
    frustumIntersectsSphere(e, t) {
      for (let i = 0; i < 6; i++) {
        let r = this.frustum[i];
        if (F.copy(r).dot(e) + r.constant < -t) return !1;
      }
      return !0;
    }
  }
};
class B extends Array {
  constructor(e = 1, t = 0, i = 0, r = 0, n = 1, a = 0, s = 0, o = 0, l = 1) {
    return super(e, t, i, r, n, a, s, o, l), this;
  }
  set(e, t, i, r, n, a, s, o, l) {
    return e.length ? this.copy(e) : (this[0] = e, this[1] = t, this[2] = i, this[3] = r, this[4] = n, this[5] = a, this[6] = s, this[7] = o, this[8] = l, this);
  }
  translate(e, t = this) {
    let i, r, n, a, s, o, l, u, h, c, d;
    return i = t[0], r = t[1], n = t[2], a = t[3], s = t[4], o = t[5], l = t[6], u = t[7], h = t[8], c = e[0], d = e[1], this[0] = i, this[1] = r, this[2] = n, this[3] = a, this[4] = s, this[5] = o, this[6] = c * i + d * a + l, this[7] = c * r + d * s + u, this[8] = c * n + d * o + h, this;
  }
  rotate(e, t = this) {
    let i, r, n, a, s, o, l, u, h, c, d;
    return i = t[0], r = t[1], n = t[2], a = t[3], s = t[4], o = t[5], l = t[6], u = t[7], h = t[8], c = Math.sin(e), d = Math.cos(e), this[0] = d * i + c * a, this[1] = d * r + c * s, this[2] = d * n + c * o, this[3] = d * a - c * i, this[4] = d * s - c * r, this[5] = d * o - c * n, this[6] = l, this[7] = u, this[8] = h, this;
  }
  scale(e, t = this) {
    let i, r;
    return i = e[0], r = e[1], this[0] = i * t[0], this[1] = i * t[1], this[2] = i * t[2], this[3] = r * t[3], this[4] = r * t[4], this[5] = r * t[5], this[6] = t[6], this[7] = t[7], this[8] = t[8], this;
  }
  multiply(e, t) {
    return t ? O(this, e, t) : O(this, this, e), this;
  }
  identity() {
    return this[0] = 1, this[1] = 0, this[2] = 0, this[3] = 0, this[4] = 1, this[5] = 0, this[6] = 0, this[7] = 0, this[8] = 1, this;
  }
  copy(e) {
    return this[0] = e[0], this[1] = e[1], this[2] = e[2], this[3] = e[3], this[4] = e[4], this[5] = e[5], this[6] = e[6], this[7] = e[7], this[8] = e[8], this;
  }
  fromMatrix4(e) {
    return this[0] = e[0], this[1] = e[1], this[2] = e[2], this[3] = e[4], this[4] = e[5], this[5] = e[6], this[6] = e[8], this[7] = e[9], this[8] = e[10], this;
  }
  fromQuaternion(e) {
    let t, i, r, n, a, s, o, l, u, h, c, d, p, f, m, g;
    return t = e[0], i = e[1], r = e[2], n = e[3], a = t + t, s = i + i, o = r + r, l = t * a, u = i * a, h = i * s, c = r * a, d = r * s, p = r * o, f = n * a, m = n * s, g = n * o, this[0] = 1 - h - p, this[3] = u - g, this[6] = c + m, this[1] = u + g, this[4] = 1 - l - p, this[7] = d - f, this[2] = c - m, this[5] = d + f, this[8] = 1 - l - h, this;
  }
  fromBasis(e, t, i) {
    return this.set(e[0], e[1], e[2], t[0], t[1], t[2], i[0], i[1], i[2]), this;
  }
  inverse(e = this) {
    let t, i, r, n, a, s, o, l, u, h, c, d, p;
    return t = e[0], i = e[1], r = e[2], n = e[3], a = e[4], s = e[5], o = e[6], l = e[7], (p = t * (h = (u = e[8]) * a - s * l) + i * (c = -u * n + s * o) + r * (d = l * n - a * o)) && (p = 1 / p, this[0] = h * p, this[1] = (-u * i + r * l) * p, this[2] = (s * i - r * a) * p, this[3] = c * p, this[4] = (u * t - r * o) * p, this[5] = (-s * t + r * n) * p, this[6] = d * p, this[7] = (-l * t + i * o) * p, this[8] = (a * t - i * n) * p), this;
  }
  getNormalMatrix(e) {
    let t, i, r, n, a, s, o, l, u, h, c, d, p, f, m, g, v, x, _, y, b, M, w, S, E, T, A, C, R;
    return t = e[0], i = e[1], r = e[2], n = e[3], a = e[4], s = e[5], o = e[6], l = e[7], u = e[8], h = e[9], c = e[10], d = e[11], p = e[12], f = e[13], m = e[14], g = e[15], v = t * s - i * a, x = t * o - r * a, _ = t * l - n * a, y = i * o - r * s, b = i * l - n * s, M = r * l - n * o, w = u * f - h * p, S = u * m - c * p, E = u * g - d * p, T = h * m - c * f, A = h * g - d * f, (R = v * (C = c * g - d * m) - x * A + _ * T + y * E - b * S + M * w) && (R = 1 / R, this[0] = (s * C - o * A + l * T) * R, this[1] = (o * E - a * C - l * S) * R, this[2] = (a * A - s * E + l * w) * R, this[3] = (r * A - i * C - n * T) * R, this[4] = (t * C - r * E + n * S) * R, this[5] = (i * E - t * A - n * w) * R, this[6] = (f * M - m * b + g * y) * R, this[7] = (m * _ - p * M - g * x) * R, this[8] = (p * b - f * _ + g * v) * R), this;
  }
}
let z = 0;
MeshUI = {
  "f": class extends I {
    constructor(e, {
      geometry: t,
      program: i,
      mode: r = e.TRIANGLES,
      frustumCulled: n = !0,
      renderOrder: a = 0
    } = {}) {
      super(), e.canvas || console.error("gl not passed as first argument to Mesh"), this.gl = e, this.id = z++, this.geometry = t, this.program = i, this.mode = r, this.frustumCulled = n, this.renderOrder = a, this.modelViewMatrix = new P(), this.normalMatrix = new B(), this.beforeRenderCallbacks = [], this.afterRenderCallbacks = [];
    }
    onBeforeRender(e) {
      return this.beforeRenderCallbacks.push(e), this;
    }
    onAfterRender(e) {
      return this.afterRenderCallbacks.push(e), this;
    }
    draw({
      camera: e
    } = {}) {
      e && (this.program.uniforms.modelMatrix || Object.assign(this.program.uniforms, {
        modelMatrix: {
          value: null
        },
        viewMatrix: {
          value: null
        },
        modelViewMatrix: {
          value: null
        },
        normalMatrix: {
          value: null
        },
        projectionMatrix: {
          value: null
        },
        cameraPosition: {
          value: null
        }
      }), this.program.uniforms.projectionMatrix.value = e.projectionMatrix, this.program.uniforms.cameraPosition.value = e.worldPosition, this.program.uniforms.viewMatrix.value = e.viewMatrix, this.modelViewMatrix.multiply(e.viewMatrix, this.worldMatrix), this.normalMatrix.getNormalMatrix(this.modelViewMatrix), this.program.uniforms.modelMatrix.value = this.worldMatrix, this.program.uniforms.modelViewMatrix.value = this.modelViewMatrix, this.program.uniforms.normalMatrix.value = this.normalMatrix), this.beforeRenderCallbacks.forEach(t => t && t({
        mesh: this,
        camera: e
      }));
      let t = this.program.cullFace && 0 > this.worldMatrix.determinant();
      this.program.use({
        flipFaces: t
      }), this.geometry.draw({
        mode: this.mode,
        program: this.program
      }), this.afterRenderCallbacks.forEach(t => t && t({
        mesh: this,
        camera: e
      }));
    }
  }
};
class j extends _ {
  constructor(e, {
    width: t = 1,
    height: i = 1,
    widthSegments: r = 1,
    heightSegments: n = 1,
    attributes: a = {}
  } = {}) {
    let s = (r + 1) * (n + 1),
      o = r * n * 6,
      l = new Float32Array(3 * s),
      u = new Float32Array(3 * s),
      h = new Float32Array(2 * s),
      c = o > 65536 ? new Uint32Array(o) : new Uint16Array(o);
    j.buildPlane(l, u, h, c, t, i, 0, r, n), Object.assign(a, {
      position: {
        size: 3,
        data: l
      },
      normal: {
        size: 3,
        data: u
      },
      uv: {
        size: 2,
        data: h
      },
      index: {
        data: c
      }
    }), super(e, a);
  }
  static buildPlane(e, t, i, r, n, a, s, o, l, u = 0, h = 1, c = 2, d = 1, p = -1, f = 0, m = 0) {
    let g = f,
      v = n / o,
      x = a / l;
    for (let _ = 0; _ <= l; _++) {
      let y = _ * x - a / 2;
      for (let a = 0; a <= o; a++, f++) {
        let x = a * v - n / 2;
        if (e[3 * f + u] = x * d, e[3 * f + h] = y * p, e[3 * f + c] = s / 2, t[3 * f + u] = 0, t[3 * f + h] = 0, t[3 * f + c] = s >= 0 ? 1 : -1, i[2 * f] = a / o, i[2 * f + 1] = 1 - _ / l, _ === l || a === o) continue;
        let b = g + a + _ * (o + 1),
          M = g + a + (_ + 1) * (o + 1),
          w = g + a + (_ + 1) * (o + 1) + 1,
          S = g + a + _ * (o + 1) + 1;
        r[6 * m] = b, r[6 * m + 1] = M, r[6 * m + 2] = S, r[6 * m + 3] = M, r[6 * m + 4] = w, r[6 * m + 5] = S, m++;
      }
    }
  }
}
GeometryUI = {
  "f": j
};
let G = "catmullrom",
  H = "cubicbezier",
  V = "quadraticbezier",
  W = new f(),
  X = new f(),
  $ = new f(),
  q = new f();
function Y(e, t, i, r) {
  let n = 1 - e;
  W.copy(t).scale(n ** 2), X.copy(i).scale(2 * n * e), $.copy(r).scale(e ** 2);
  let a = new f();
  return a.add(W, X).add($), a;
}
function Z(e, t, i, r, n) {
  let a = 1 - e;
  W.copy(t).scale(a ** 3), X.copy(i).scale(3 * a ** 2 * e), $.copy(r).scale(3 * a * e ** 2), q.copy(n).scale(e ** 3);
  let s = new f();
  return s.add(W, X).add($).add(q), s;
}
class K {
  constructor({
    points: e = [new f(0, 0, 0), new f(0, 1, 0), new f(1, 1, 0), new f(1, 0, 0)],
    divisions: t = 12,
    type: i = G
  } = {}) {
    this.points = e, this.divisions = t, this.type = i;
  }
  _getQuadraticBezierPoints(e = this.divisions) {
    let t = [],
      i = this.points.length;
    if (i < 3) return console.warn("Not enough points provided."), [];
    let r = this.points[0],
      n = this.points[1],
      a = this.points[2];
    for (let i = 0; i <= e; i++) {
      let s = Y(i / e, r, n, a);
      t.push(s);
    }
    let s = 3;
    for (; i - s > 0;) {
      r.copy(a), n = a.scale(2).sub(n), a = this.points[s];
      for (let i = 1; i <= e; i++) {
        let s = Y(i / e, r, n, a);
        t.push(s);
      }
      s++;
    }
    return t;
  }
  _getCubicBezierPoints(e = this.divisions) {
    let t = [],
      i = this.points.length;
    if (i < 4) return console.warn("Not enough points provided."), [];
    let r = this.points[0],
      n = this.points[1],
      a = this.points[2],
      s = this.points[3];
    for (let i = 0; i <= e; i++) {
      let o = Z(i / e, r, n, a, s);
      t.push(o);
    }
    let o = 4;
    for (; i - o > 1;) {
      r.copy(s), n = s.scale(2).sub(a), a = this.points[o], s = this.points[o + 1];
      for (let i = 1; i <= e; i++) {
        let o = Z(i / e, r, n, a, s);
        t.push(o);
      }
      o += 2;
    }
    return t;
  }
  _getCatmullRomPoints(e = this.divisions, t = .168, i = .168) {
    let r,
      n = [];
    return this.points.length <= 2 ? this.points : (this.points.forEach((a, s) => {
      if (0 === s) r = a;else {
        let [o, l] = function (e, t, i = .168, r = .168) {
            if (t < 1 ? W.sub(e[1], e[0]).scale(i).add(e[0]) : W.sub(e[t + 1], e[t - 1]).scale(i).add(e[t]), t > e.length - 3) {
              let t = e.length - 1;
              X.sub(e[t - 1], e[t]).scale(r).add(e[t]);
            } else X.sub(e[t], e[t + 2]).scale(r).add(e[t + 1]);
            return [W.clone(), X.clone()];
          }(this.points, s - 1, t, i),
          u = new K({
            points: [r, o, l, a],
            type: H
          });
        n.pop(), n.push(...u.getPoints(e)), r = a;
      }
    }), n);
  }
  getPoints(e = this.divisions, t = .168, i = .168) {
    let r = this.type;
    return r === V ? this._getQuadraticBezierPoints(e) : r === H ? this._getCubicBezierPoints(e) : r === G ? this._getCatmullRomPoints(e, t, i) : this.points;
  }
}
K.CATMULLROM = G, K.CUBICBEZIER = H, K.QUADRATICBEZIER = V;
let J = 1,
  Q = {};
function ee(e, t, i, r) {
  r = r.length ? function (e) {
    let t = e.length,
      i = e[0].length;
    if (void 0 === i) return e;
    let r = t * i,
      n = Q[r];
    n || (Q[r] = n = new Float32Array(r));
    for (let r = 0; r < t; r++) n.set(e[r], r * i);
    return n;
  }(r) : r;
  let n = e.renderer.state.uniformLocations.get(i);
  if (r.length) {
    if (void 0 === n || n.length !== r.length) e.renderer.state.uniformLocations.set(i, r.slice(0));else {
      if (function (e, t) {
        if (e.length !== t.length) return !1;
        for (let i = 0, r = e.length; i < r; i++) if (e[i] !== t[i]) return !1;
        return !0;
      }(n, r)) return;
      n.set ? n.set(r) : function (e, t) {
        for (let i = 0, r = e.length; i < r; i++) e[i] = t[i];
      }(n, r), e.renderer.state.uniformLocations.set(i, n);
    }
  } else {
    if (n === r) return;
    e.renderer.state.uniformLocations.set(i, r);
  }
  switch (t) {
    case 5126:
      return r.length ? e.uniform1fv(i, r) : e.uniform1f(i, r);
    case 35664:
      return e.uniform2fv(i, r);
    case 35665:
      return e.uniform3fv(i, r);
    case 35666:
      return e.uniform4fv(i, r);
    case 35670:
    case 5124:
    case 35678:
    case 36306:
    case 35680:
    case 36289:
      return r.length ? e.uniform1iv(i, r) : e.uniform1i(i, r);
    case 35671:
    case 35667:
      return e.uniform2iv(i, r);
    case 35672:
    case 35668:
      return e.uniform3iv(i, r);
    case 35673:
    case 35669:
      return e.uniform4iv(i, r);
    case 35674:
      return e.uniformMatrix2fv(i, !1, r);
    case 35675:
      return e.uniformMatrix3fv(i, !1, r);
    case 35676:
      return e.uniformMatrix4fv(i, !1, r);
  }
}
function et(e) {
  let t = e.split("\n");
  for (let e = 0; e < t.length; e++) t[e] = e + 1 + ": " + t[e];
  return t.join("\n");
}
let ei = 0;
function er(e) {
  !(ei > 100) && (console.warn(e), ++ei > 100 && console.warn("More than 100 program warnings - stopping logs."));
}
ProgramUI = {
  "f": class {
    constructor(e, {
      vertex: t,
      fragment: i,
      uniforms: r = {},
      transparent: n = !1,
      cullFace: a = e.BACK,
      frontFace: s = e.CCW,
      depthTest: o = !0,
      depthWrite: l = !0,
      depthFunc: u = e.LEQUAL
    } = {}) {
      e.canvas || console.error("gl not passed as first argument to Program"), this.gl = e, this.uniforms = r, this.id = J++, t || console.warn("vertex shader not supplied"), i || console.warn("fragment shader not supplied"), this.transparent = n, this.cullFace = a, this.frontFace = s, this.depthTest = o, this.depthWrite = l, this.depthFunc = u, this.blendFunc = {}, this.blendEquation = {}, this.stencilFunc = {}, this.stencilOp = {}, this.transparent && !this.blendFunc.src && (this.gl.renderer.premultipliedAlpha ? this.setBlendFunc(this.gl.ONE, this.gl.ONE_MINUS_SRC_ALPHA) : this.setBlendFunc(this.gl.SRC_ALPHA, this.gl.ONE_MINUS_SRC_ALPHA)), this.vertexShader = e.createShader(e.VERTEX_SHADER), this.fragmentShader = e.createShader(e.FRAGMENT_SHADER), this.program = e.createProgram(), e.attachShader(this.program, this.vertexShader), e.attachShader(this.program, this.fragmentShader), this.setShaders({
        vertex: t,
        fragment: i
      });
    }
    setShaders({
      vertex: e,
      fragment: t
    }) {
      if (e && (this.gl.shaderSource(this.vertexShader, e), this.gl.compileShader(this.vertexShader), "" !== this.gl.getShaderInfoLog(this.vertexShader) && console.warn(`${this.gl.getShaderInfoLog(this.vertexShader)}
Vertex Shader
${et(e)}`)), t && (this.gl.shaderSource(this.fragmentShader, t), this.gl.compileShader(this.fragmentShader), "" !== this.gl.getShaderInfoLog(this.fragmentShader) && console.warn(`${this.gl.getShaderInfoLog(this.fragmentShader)}
Fragment Shader
${et(t)}`)), this.gl.linkProgram(this.program), !this.gl.getProgramParameter(this.program, this.gl.LINK_STATUS)) return console.warn(this.gl.getProgramInfoLog(this.program));
      this.uniformLocations = new Map();
      let i = this.gl.getProgramParameter(this.program, this.gl.ACTIVE_UNIFORMS);
      for (let e = 0; e < i; e++) {
        let t = this.gl.getActiveUniform(this.program, e);
        this.uniformLocations.set(t, this.gl.getUniformLocation(this.program, t.name));
        let i = t.name.match(/(\w+)/g);
        t.uniformName = i[0], t.nameComponents = i.slice(1);
      }
      this.attributeLocations = new Map();
      let r = [],
        n = this.gl.getProgramParameter(this.program, this.gl.ACTIVE_ATTRIBUTES);
      for (let e = 0; e < n; e++) {
        let t = this.gl.getActiveAttrib(this.program, e),
          i = this.gl.getAttribLocation(this.program, t.name);
        -1 !== i && (r[i] = t.name, this.attributeLocations.set(t, i));
      }
      this.attributeOrder = r.join("");
    }
    setBlendFunc(e, t, i, r) {
      this.blendFunc.src = e, this.blendFunc.dst = t, this.blendFunc.srcAlpha = i, this.blendFunc.dstAlpha = r, e && (this.transparent = !0);
    }
    setBlendEquation(e, t) {
      this.blendEquation.modeRGB = e, this.blendEquation.modeAlpha = t;
    }
    setStencilFunc(e, t, i) {
      this.stencilRef = t, this.stencilFunc.func = e, this.stencilFunc.ref = t, this.stencilFunc.mask = i;
    }
    setStencilOp(e, t, i) {
      this.stencilOp.stencilFail = e, this.stencilOp.depthFail = t, this.stencilOp.depthPass = i;
    }
    applyState() {
      this.depthTest ? this.gl.renderer.enable(this.gl.DEPTH_TEST) : this.gl.renderer.disable(this.gl.DEPTH_TEST), this.cullFace ? this.gl.renderer.enable(this.gl.CULL_FACE) : this.gl.renderer.disable(this.gl.CULL_FACE), this.blendFunc.src ? this.gl.renderer.enable(this.gl.BLEND) : this.gl.renderer.disable(this.gl.BLEND), this.cullFace && this.gl.renderer.setCullFace(this.cullFace), this.gl.renderer.setFrontFace(this.frontFace), this.gl.renderer.setDepthMask(this.depthWrite), this.gl.renderer.setDepthFunc(this.depthFunc), this.blendFunc.src && this.gl.renderer.setBlendFunc(this.blendFunc.src, this.blendFunc.dst, this.blendFunc.srcAlpha, this.blendFunc.dstAlpha), this.gl.renderer.setBlendEquation(this.blendEquation.modeRGB, this.blendEquation.modeAlpha), this.stencilFunc.func || this.stencilOp.stencilFail ? this.gl.renderer.enable(this.gl.STENCIL_TEST) : this.gl.renderer.disable(this.gl.STENCIL_TEST), this.gl.renderer.setStencilFunc(this.stencilFunc.func, this.stencilFunc.ref, this.stencilFunc.mask), this.gl.renderer.setStencilOp(this.stencilOp.stencilFail, this.stencilOp.depthFail, this.stencilOp.depthPass);
    }
    use({
      flipFaces: e = !1
    } = {}) {
      let t = -1;
      this.gl.renderer.state.currentProgram !== this.id && (this.gl.useProgram(this.program), this.gl.renderer.state.currentProgram = this.id), this.uniformLocations.forEach((e, i) => {
        let r = this.uniforms[i.uniformName];
        for (let e of i.nameComponents) {
          if (!r) break;
          if (e in r) r = r[e];else if (Array.isArray(r.value)) break;else {
            r = void 0;
            break;
          }
        }
        if (!r) return er(`Active uniform ${i.name} has not been supplied`);
        if (r && void 0 === r.value) return er(`${i.name} uniform is missing a value parameter`);
        if (r.value.texture) return t += 1, r.value.update(t), ee(this.gl, i.type, e, t);
        if (r.value.length && r.value[0].texture) {
          let n = [];
          return r.value.forEach(e => {
            t += 1, e.update(t), n.push(t);
          }), ee(this.gl, i.type, e, n);
        }
        ee(this.gl, i.type, e, r.value);
      }), this.applyState(), e && this.gl.renderer.setFrontFace(this.frontFace === this.gl.CCW ? this.gl.CW : this.gl.CCW);
    }
    remove() {
      this.gl.deleteProgram(this.program);
    }
  }
};
let en = new Uint8Array(4),
  ea = 1;
class es {
  constructor(e, {
    image: t,
    target: i = e.TEXTURE_2D,
    type: r = e.UNSIGNED_BYTE,
    format: n = e.RGBA,
    internalFormat: a = n,
    wrapS: s = e.CLAMP_TO_EDGE,
    wrapT: o = e.CLAMP_TO_EDGE,
    wrapR: l = e.CLAMP_TO_EDGE,
    generateMipmaps: u = i === (e.TEXTURE_2D || e.TEXTURE_CUBE_MAP),
    minFilter: h = u ? e.NEAREST_MIPMAP_LINEAR : e.LINEAR,
    magFilter: c = e.LINEAR,
    premultiplyAlpha: d = !1,
    unpackAlignment: p = 4,
    flipY: f = i == (e.TEXTURE_2D || e.TEXTURE_3D),
    anisotropy: m = 0,
    level: g = 0,
    width: v,
    height: x = v,
    length: _ = 1
  } = {}) {
    this.gl = e, this.id = ea++, this.image = t, this.target = i, this.type = r, this.format = n, this.internalFormat = a, this.minFilter = h, this.magFilter = c, this.wrapS = s, this.wrapT = o, this.wrapR = l, this.generateMipmaps = u, this.premultiplyAlpha = d, this.unpackAlignment = p, this.flipY = f, this.anisotropy = Math.min(m, this.gl.renderer.parameters.maxAnisotropy), this.level = g, this.width = v, this.height = x, this.length = _, this.texture = this.gl.createTexture(), this.store = {
      image: null
    }, this.glState = this.gl.renderer.state, this.state = {}, this.state.minFilter = this.gl.NEAREST_MIPMAP_LINEAR, this.state.magFilter = this.gl.LINEAR, this.state.wrapS = this.gl.REPEAT, this.state.wrapT = this.gl.REPEAT, this.state.anisotropy = 0;
  }
  bind() {
    this.glState.textureUnits[this.glState.activeTextureUnit] !== this.id && (this.gl.bindTexture(this.target, this.texture), this.glState.textureUnits[this.glState.activeTextureUnit] = this.id);
  }
  update(e = 0) {
    let t = !(this.image === this.store.image && !this.needsUpdate);
    if ((t || this.glState.textureUnits[e] !== this.id) && (this.gl.renderer.activeTexture(e), this.bind()), t) {
      if (this.needsUpdate = !1, this.flipY !== this.glState.flipY && (this.gl.pixelStorei(this.gl.UNPACK_FLIP_Y_WEBGL, this.flipY), this.glState.flipY = this.flipY), this.premultiplyAlpha !== this.glState.premultiplyAlpha && (this.gl.pixelStorei(this.gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, this.premultiplyAlpha), this.glState.premultiplyAlpha = this.premultiplyAlpha), this.unpackAlignment !== this.glState.unpackAlignment && (this.gl.pixelStorei(this.gl.UNPACK_ALIGNMENT, this.unpackAlignment), this.glState.unpackAlignment = this.unpackAlignment), this.minFilter !== this.state.minFilter && (this.gl.texParameteri(this.target, this.gl.TEXTURE_MIN_FILTER, this.minFilter), this.state.minFilter = this.minFilter), this.magFilter !== this.state.magFilter && (this.gl.texParameteri(this.target, this.gl.TEXTURE_MAG_FILTER, this.magFilter), this.state.magFilter = this.magFilter), this.wrapS !== this.state.wrapS && (this.gl.texParameteri(this.target, this.gl.TEXTURE_WRAP_S, this.wrapS), this.state.wrapS = this.wrapS), this.wrapT !== this.state.wrapT && (this.gl.texParameteri(this.target, this.gl.TEXTURE_WRAP_T, this.wrapT), this.state.wrapT = this.wrapT), this.wrapR !== this.state.wrapR && (this.gl.texParameteri(this.target, this.gl.TEXTURE_WRAP_R, this.wrapR), this.state.wrapR = this.wrapR), this.anisotropy && this.anisotropy !== this.state.anisotropy && (this.gl.texParameterf(this.target, this.gl.renderer.getExtension("EXT_texture_filter_anisotropic").TEXTURE_MAX_ANISOTROPY_EXT, this.anisotropy), this.state.anisotropy = this.anisotropy), this.image) {
        if (this.image.width && (this.width = this.image.width, this.height = this.image.height), this.target === this.gl.TEXTURE_CUBE_MAP) for (let e = 0; e < 6; e++) this.gl.texImage2D(this.gl.TEXTURE_CUBE_MAP_POSITIVE_X + e, this.level, this.internalFormat, this.format, this.type, this.image[e]);else if (ArrayBuffer.isView(this.image)) this.target === this.gl.TEXTURE_2D ? this.gl.texImage2D(this.target, this.level, this.internalFormat, this.width, this.height, 0, this.format, this.type, this.image) : (this.target === this.gl.TEXTURE_2D_ARRAY || this.target === this.gl.TEXTURE_3D) && this.gl.texImage3D(this.target, this.level, this.internalFormat, this.width, this.height, this.length, 0, this.format, this.type, this.image);else if (this.image.isCompressedTexture) for (let e = 0; e < this.image.length; e++) this.gl.compressedTexImage2D(this.target, e, this.internalFormat, this.image[e].width, this.image[e].height, 0, this.image[e].data);else this.target === this.gl.TEXTURE_2D ? this.gl.texImage2D(this.target, this.level, this.internalFormat, this.format, this.type, this.image) : this.gl.texImage3D(this.target, this.level, this.internalFormat, this.width, this.height, this.length, 0, this.format, this.type, this.image);
        if (this.generateMipmaps) {
          var i, r;
          this.gl.renderer.isWebgl2 || ((i = this.image.width) & i - 1) == 0 && ((r = this.image.height) & r - 1) == 0 ? this.gl.generateMipmap(this.target) : (this.generateMipmaps = !1, this.wrapS = this.wrapT = this.gl.CLAMP_TO_EDGE, this.minFilter = this.gl.LINEAR);
        }
        this.onUpdate && this.onUpdate();
      } else if (this.target === this.gl.TEXTURE_CUBE_MAP) for (let e = 0; e < 6; e++) this.gl.texImage2D(this.gl.TEXTURE_CUBE_MAP_POSITIVE_X + e, 0, this.gl.RGBA, 1, 1, 0, this.gl.RGBA, this.gl.UNSIGNED_BYTE, en);else this.width ? this.target === this.gl.TEXTURE_2D ? this.gl.texImage2D(this.target, this.level, this.internalFormat, this.width, this.height, 0, this.format, this.type, null) : this.gl.texImage3D(this.target, this.level, this.internalFormat, this.width, this.height, this.length, 0, this.format, this.type, null) : this.gl.texImage2D(this.target, 0, this.gl.RGBA, 1, 1, 0, this.gl.RGBA, this.gl.UNSIGNED_BYTE, en);
      this.store.image = this.image;
    }
  }
}
TriangleUI = {
  "f": es
}, TextureUI = {
  "f": class {
    constructor(e, {
      width: t = e.canvas.width,
      height: i = e.canvas.height,
      target: r = e.FRAMEBUFFER,
      color: n = 1,
      depth: a = !0,
      stencil: s = !1,
      depthTexture: o = !1,
      wrapS: l = e.CLAMP_TO_EDGE,
      wrapT: u = e.CLAMP_TO_EDGE,
      wrapR: h = e.CLAMP_TO_EDGE,
      minFilter: c = e.LINEAR,
      magFilter: d = c,
      type: p = e.UNSIGNED_BYTE,
      format: f = e.RGBA,
      internalFormat: m = f,
      unpackAlignment: g,
      premultiplyAlpha: v
    } = {}) {
      this.gl = e, this.width = t, this.height = i, this.depth = a, this.stencil = s, this.buffer = this.gl.createFramebuffer(), this.target = r, this.gl.renderer.bindFramebuffer(this), this.textures = [];
      let x = [];
      for (let r = 0; r < n; r++) this.textures.push(new es(e, {
        width: t,
        height: i,
        wrapS: l,
        wrapT: u,
        wrapR: h,
        minFilter: c,
        magFilter: d,
        type: p,
        format: f,
        internalFormat: m,
        unpackAlignment: g,
        premultiplyAlpha: v,
        flipY: !1,
        generateMipmaps: !1
      })), this.textures[r].update(), this.gl.framebufferTexture2D(this.target, this.gl.COLOR_ATTACHMENT0 + r, this.gl.TEXTURE_2D, this.textures[r].texture, 0), x.push(this.gl.COLOR_ATTACHMENT0 + r);
      x.length > 1 && this.gl.renderer.drawBuffers(x), this.texture = this.textures[0], o && (this.gl.renderer.isWebgl2 || this.gl.renderer.getExtension("WEBGL_depth_texture")) ? (this.depthTexture = new es(e, {
        width: t,
        height: i,
        minFilter: this.gl.NEAREST,
        magFilter: this.gl.NEAREST,
        format: this.stencil ? this.gl.DEPTH_STENCIL : this.gl.DEPTH_COMPONENT,
        internalFormat: e.renderer.isWebgl2 ? this.stencil ? this.gl.DEPTH24_STENCIL8 : this.gl.DEPTH_COMPONENT16 : this.gl.DEPTH_COMPONENT,
        type: this.stencil ? this.gl.UNSIGNED_INT_24_8 : this.gl.UNSIGNED_INT
      }), this.depthTexture.update(), this.gl.framebufferTexture2D(this.target, this.stencil ? this.gl.DEPTH_STENCIL_ATTACHMENT : this.gl.DEPTH_ATTACHMENT, this.gl.TEXTURE_2D, this.depthTexture.texture, 0)) : (a && !s && (this.depthBuffer = this.gl.createRenderbuffer(), this.gl.bindRenderbuffer(this.gl.RENDERBUFFER, this.depthBuffer), this.gl.renderbufferStorage(this.gl.RENDERBUFFER, this.gl.DEPTH_COMPONENT16, t, i), this.gl.framebufferRenderbuffer(this.target, this.gl.DEPTH_ATTACHMENT, this.gl.RENDERBUFFER, this.depthBuffer)), s && !a && (this.stencilBuffer = this.gl.createRenderbuffer(), this.gl.bindRenderbuffer(this.gl.RENDERBUFFER, this.stencilBuffer), this.gl.renderbufferStorage(this.gl.RENDERBUFFER, this.gl.STENCIL_INDEX8, t, i), this.gl.framebufferRenderbuffer(this.target, this.gl.STENCIL_ATTACHMENT, this.gl.RENDERBUFFER, this.stencilBuffer)), a && s && (this.depthStencilBuffer = this.gl.createRenderbuffer(), this.gl.bindRenderbuffer(this.gl.RENDERBUFFER, this.depthStencilBuffer), this.gl.renderbufferStorage(this.gl.RENDERBUFFER, this.gl.DEPTH_STENCIL, t, i), this.gl.framebufferRenderbuffer(this.target, this.gl.DEPTH_STENCIL_ATTACHMENT, this.gl.RENDERBUFFER, this.depthStencilBuffer))), this.gl.renderer.bindFramebuffer({
        target: this.target
      });
    }
    setSize(e, t) {
      if (this.width !== e || this.height !== t) {
        this.width = e, this.height = t, this.gl.renderer.bindFramebuffer(this);
        for (let i = 0; i < this.textures.length; i++) this.textures[i].width = e, this.textures[i].height = t, this.textures[i].needsUpdate = !0, this.textures[i].update(), this.gl.framebufferTexture2D(this.target, this.gl.COLOR_ATTACHMENT0 + i, this.gl.TEXTURE_2D, this.textures[i].texture, 0);
        this.depthTexture ? (this.depthTexture.width = e, this.depthTexture.height = t, this.depthTexture.needsUpdate = !0, this.depthTexture.update(), this.gl.framebufferTexture2D(this.target, this.gl.DEPTH_ATTACHMENT, this.gl.TEXTURE_2D, this.depthTexture.texture, 0)) : (this.depthBuffer && (this.gl.bindRenderbuffer(this.gl.RENDERBUFFER, this.depthBuffer), this.gl.renderbufferStorage(this.gl.RENDERBUFFER, this.gl.DEPTH_COMPONENT16, e, t)), this.stencilBuffer && (this.gl.bindRenderbuffer(this.gl.RENDERBUFFER, this.stencilBuffer), this.gl.renderbufferStorage(this.gl.RENDERBUFFER, this.gl.STENCIL_INDEX8, e, t)), this.depthStencilBuffer && (this.gl.bindRenderbuffer(this.gl.RENDERBUFFER, this.depthStencilBuffer), this.gl.renderbufferStorage(this.gl.RENDERBUFFER, this.gl.DEPTH_STENCIL, e, t))), this.gl.renderer.bindFramebuffer({
          target: this.target
        });
      }
    }
  }
}, Int8Array, Uint8Array, Int16Array, Uint16Array, Uint32Array, Float32Array, Uint8Array, Uint8Array, Uint8Array, GraphicsUI = {};
