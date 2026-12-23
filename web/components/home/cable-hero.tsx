"use client"

import * as React from "react"

import { COHORT_SUMMARY, RECRUITMENT_LINKS } from "@/lib/site-data"
import { ActionButton } from "@/components/site/action-button"

const COMMON_GLSL = `#version 300 es
precision highp float;
uniform vec4 layoutPx;
uniform float t, pixel, narrow;
uniform vec3 cursor;
uniform vec4 pull;
uniform vec4 waves[4];
uniform bool daylight;
const float TAU = 6.28318530718;
float bell(float d) { return exp(-d*d); }
float ratio() { return layoutPx.x/layoutPx.w; }

float signalAt(float x, float phase) {
  float d = fract(x*1.62 - .325*t + phase + .5) - .5;
  return .76*bell(d/.066) + 1.25*bell(d/.012);
}
float cablePhase(float x, float wire) {
  return mix(wire*.212,step(.1,wire),smoothstep(.31,.57,x));
}
vec3 braid(float x, float wire) {
  float spin = .58*sin(t*.63) + .17*t;
  float a = TAU*(wire*.25 + .05 + x*1.09 + 2.82*x*x) + spin;
  float r = mix(.246,.059,smoothstep(-.035,.454,x));
  float centre = -.075*sin(14.2*x-.26+.18*sin(t*.7))
               + .018*sin(23.*x+t*.77) + .026*sin(t*.42+8.*x);
  return vec3(x,centre+r*cos(a),r*sin(a));
}
vec3 strand(float x, float wire, float theta, float scale, out vec3 normal) {
  vec3 centre = braid(x,wire);
  vec3 tangent = normalize((braid(x+.001,wire)-centre)*vec3(ratio(),1.,1.));
  vec3 up = normalize(cross(vec3(0.,0.,1.),tangent));
  vec3 side = cross(tangent,up);
  float a = theta + x*13. - t*.34 + wire;
  normal = cos(a)*up+sin(a)*side;
  float taper = smoothstep(.13,.51,x);
  float r = mix(.060,.029,taper)*(1.-.29*narrow);
  r *= 1.+.065*sin(7.*theta) + .055*cos(wire*2.7);
  return centre + normal*vec3(1./ratio(),1.,1.)*(r*scale);
}
vec3 synapse(vec3 p) {
  float phase = p.x*29. + p.y*12. + p.z*23.;
  p.xy += vec2(.007*sin(t*.49 + phase),.013*cos(t*.63 + phase));
  p.y += .018*sin(t*.58+6.*p.x);
  p.z += .023*sin(.5*t + p.y*9.);
  return p;
}
vec3 project(vec3 p, out float heat, out float rippleHeat) {
  vec2 aspect = vec2(ratio(),1.);
  vec2 xy = vec2(p.x*layoutPx.x,layoutPx.z+p.y*layoutPx.w)/layoutPx.w;
  xy += cursor.z*(cursor.xy-.5)*p.z*.115;
  vec2 local = xy-pull.xy*aspect;
  xy += pull.zw*exp(-dot(local,local)*9.);
  vec2 rel = xy-cursor.xy*aspect;
  float d = length(rel);
  heat = cursor.z*bell(d/.161);
  rippleHeat = 0.;
  xy += rel*(.32*heat);
  for(int i=0;i<4;i++){
    if(waves[i].w<=0.) continue;
    vec2 delta = xy-waves[i].xy*aspect;
    float dist = length(delta);
    float offset = dist-waves[i].z;
    float amp = waves[i].w*bell(offset/.069);
    heat += 1.6*amp;
    rippleHeat += 1.6*amp;
    xy += delta/max(dist,.01)*(.046*amp*cos(offset*37.));
  }
  vec2 ndc = xy*layoutPx.w/layoutPx.xy;
  return vec3(2.*ndc.x-1.,1.-2.*ndc.y,-p.z);
}
float glowHeat(float heat, float rippleHeat) {
  return daylight ? heat-.64*rippleHeat : heat;
}`

const CABLE_VS =
  COMMON_GLSL +
  `
layout(location=0) in vec4 bead;
uniform bool halo;
out vec3 shade;
out float light;
out float jacket;
void main() {
  vec3 n;
  float x = bead.x, wire = bead.y, a = bead.z, seed = bead.w;
  float unravel = smoothstep(.376,.524,x);
  float fuzz = .62*unravel*unravel*seed;
  vec3 p = strand(x,wire,a,1.+fuzz*1.9,n);
  float touch, ripple;
  vec3 clip = project(p,touch,ripple);
  touch = glowHeat(touch,ripple);
  jacket = 1.-smoothstep(.386,.51,x);
  float z = clamp(.6+1.6*p.z,.19,1.);
  float fresnel = pow(1.-abs(n.z),2.);
  float diffuse = max(0.,dot(n,normalize(vec3(-.3,-.8,.65))));
  float specular = pow(max(0.,dot(n,normalize(vec3(.13,-.53,.83)))),14.);
  float ribbon = pow(.5+.5*cos(7.*a),6.);
  float pulse = signalAt(x,cablePhase(x,wire)+.008*cos(a*3.));
  float path = pow(.5+.5*cos(a*3.+2.*wire),10.);
  float glitter = .5+.5*sin(4.3*t+seed*118.);
  light = (.38*specular + .23*ribbon + .33*fresnel
          + pulse*(.25+ribbon*.54+path*.69) + .87*touch)*
          (.48+.52*z)*(.48+.64*seed+.21*glitter);
  light += .45*step(.95,seed)*glitter;
  float opacity = 1.-smoothstep(.403,.521,x);
  float diameter = (2.65 + 1.6*seed + .62*ribbon)*(.82+.38*z)*pixel;
  if (seed > opacity || n.z<-.22) {
    gl_Position=vec4(2.,2.,2.,1.);
    gl_PointSize=1.;
    shade=vec3(0.);
    return;
  }
  shade = (vec3(.004,.033,.143) + vec3(.01,.16,.55)*diffuse
         + vec3(.02,.19,.58)*ribbon)*(.28+.72*z)*(.42+.59*seed);
  shade += vec3(.046,.34,.91)*light + vec3(.49,.61,.89)*smoothstep(.69,1.39,light);
  if(halo) {
    diameter *= 4.8;
    clip.z -= .016;
    if(light<.40) clip.x=2.;
  }
  gl_Position=vec4(clip,1.);
  gl_PointSize=max(1.,diameter);
}`

const CABLE_FS = `#version 300 es
precision highp float;
in vec3 shade;
in float light;
in float jacket;
uniform bool halo, daylight;
out vec4 color;
void main(){
  vec2 uv = gl_PointCoord*2.-1.;
  float r2=dot(uv,uv);
  if(r2>1.) discard;
  if(halo) {
    float bloom = max(0.,light-.40)*exp(-4.*r2)*.093;
    color=vec4(vec3(.03,.28,1.)*bloom,1.);
  } else {
    vec3 normal=vec3(uv,sqrt(1.-r2));
    float lambert=max(0.,dot(normal,normalize(vec3(-.35,-.6,.81))));
    float glint = pow(max(0.,dot(normal,normalize(vec3(-.15,-.29,.95)))),21.);
    vec3 c = shade*(.31+.83*lambert)+vec3(.17,.4,.88)*glint*(.22+.53*light);
    if (daylight) c.b += .055*jacket*(1.-min(c.b,1.));
    color=vec4(c,1.);
  }
}`

const ROUTES_GLSL = `
vec3 route(vec4 src, vec4 dst, float u, float seed) {
  vec3 b = synapse(dst.xyz);
  if(src.w >= 0.) {
    vec3 normal;
    float x=mix(src.x,dst.x,u);
    vec3 a=strand(x,src.w,src.y,src.z,normal);
    float s=smoothstep(.0,.97,u);
    vec3 p=mix(a,vec3(x,b.yz),s);
    p.y += sin(u*3.14159)*(.032*sin(34.*seed + t*.45)+.046*(seed-.5));
    p.x += (b.x-dst.x)*s;
    return p;
  }
  vec3 a=synapse(src.xyz);
  vec3 p=mix(a,b,u);
  p.y += u*(1.-u)*(b.x-a.x)*(.7*seed-.35);
  return p;
}`

const LINK_VS =
  COMMON_GLSL +
  ROUTES_GLSL +
  `
layout(location=0) in vec4 src;
layout(location=1) in vec4 dst;
layout(location=2) in vec4 info;
uniform bool halo;
out float side, energy, power;
void main(){
  float u=info.x;
  side=info.y;
  vec3 p=route(src,dst,u,info.z);
  float touch, ripple, ignoredHeat, ignoredRipple;
  vec3 q=project(p,touch,ripple);
  vec3 next=project(route(src,dst,u+.002,info.z),ignoredHeat,ignoredRipple);
  vec2 dir=normalize((next.xy-q.xy)*layoutPx.xy+vec2(.00001,0.));
  float thickness=halo ? 7. : 1.38;
  q.xy+=vec2(-dir.y,dir.x)*side*thickness*max(.85,pixel)/layoutPx.xy;
  gl_Position=vec4(q,1.);
  float phase=src.w>=0. ? cablePhase(p.x,src.w) : 0.;
  energy = signalAt(p.x,phase+info.z*.034) + glowHeat(touch,ripple)*1.36;
  float depth=clamp(.74+p.z*1.5,.21,1.3);
  power=info.w*depth*(.60+.39*info.z)*(.86+.14*sin(t*2.+info.z*41.));
  if(src.w>=0.) power*=smoothstep(.0,.18,u);
}`

const LINK_FS = `#version 300 es
precision highp float;
in float side,energy,power;
uniform bool halo;
out vec4 color;
void main(){
  float alpha = halo ? .17*exp(-3.9*side*side) : 1.-smoothstep(.21,1.,abs(side));
  vec3 c = vec3(.033,.34,1.) + vec3(.29,.83,1.4)*energy;
  color=vec4(c*alpha*power,1.);
}`

const SPARK_VS =
  COMMON_GLSL +
  ROUTES_GLSL +
  `
layout(location=0) in vec4 src;
layout(location=1) in vec4 dst;
layout(location=2) in vec4 info;
out vec3 glow;
out float kind;
void main() {
  kind=info.x;
  float size=info.y, seed=info.z;
  vec3 p;
  float intensity=info.w;
  if (kind==0.) {
    p=synapse(src.xyz);
  } else if (kind==1.) {
    float u=fract(seed*87.+t*(.33+.45*seed));
    p=route(src,dst,u,seed);
    intensity*=smoothstep(0.,.13,u)*(1.-smoothstep(.80,1.,u));
  } else if (kind==3.) {
    float u=dst.w;
    p=route(src,dst,u,seed);
    intensity*=smoothstep(.04,.3,u)*(1.-smoothstep(.31,1.,u));
  } else {
    p=src.xyz;
    p.x+=.009*cos(seed*32.+t*.4);
    p.y+=.019*sin(seed*58.+t*.62);
    if(src.w>=0.) {
      vec3 normal;
      p=strand(p.x,src.w,seed*TAU,src.z,normal);
    }
  }
  float touch, ripple;
  vec3 q=project(p,touch,ripple);
  float pulse=signalAt(p.x,.03*seed);
  float flash=pulse+glowHeat(touch,ripple);
  float flicker=.75+.25*sin(seed*180.+t*2.5);
  float depth=clamp(.74+1.2*p.z,.23,1.3);
  float strength=intensity*depth*(flicker+flash*.83);
  float diameter = size * pixel * (1.+.13*(pulse+touch));
  gl_PointSize=max(1.,diameter);
  gl_Position=vec4(q,1.);
  glow=vec3(strength, seed, flash);
}`

const SPARK_FS = `#version 300 es
precision highp float;
in vec3 glow;
in float kind;
out vec4 color;
void main(){
  vec2 uv=gl_PointCoord*2.-1.;
  float d=length(uv);
  if(d>1.) discard;
  vec3 blue=mix(vec3(.035,.22,1.),vec3(.036,.52,1.),glow.y);
  vec3 c;
  if(kind==0.){
    float core=1.-smoothstep(.081,.126,d);
    float edge=exp(-abs(d-.19)*76.);
    c = blue*(.31*exp(-4.8*d*d)+1.27*exp(-27.*d*d)+.35*edge);
    c+=vec3(.78,1.,1.)*(core*1.35+.43*exp(-70.*d*d));
    c+=blue*.34*exp(-abs(uv.y)*43.-abs(uv.x)*3.3);
  } else if(kind==1.) {
    c=blue*exp(-5.*d*d)+vec3(.72,.95,1.)*exp(-31.*d*d);
  } else {
    c=blue*(1.-smoothstep(.2,1.,d));
  }
  color=vec4(c*glow.x,1.);
}`

function buildGeometry(compact: boolean) {
  let state = 3792
  const random = () => {
    state = (Math.imul(1664525, state) + 1013904223) >>> 0
    return state / 4294967296
  }
  const beads: number[] = []
  const lines: number[] = []
  const sparks: number[] = []
  const count = compact ? 168 : 240
  const strands = compact ? 32 : 40

  for (let wire = 0; wire < 4; wire++) {
    for (let j = 0; j < strands; j++) {
      const angle = (2 * Math.PI * j) / strands
      for (let i = 0; i < count; i++) {
        const k = (i + (j % 2) * 0.5 + random() * 0.11) / count
        const x = -0.081 + 0.611 * k
        beads.push(x, wire, angle, random())
      }
    }
    for (let k = 0; k < (compact ? 140 : 340); k++) {
      sparks.push(
        random() * 0.56,
        0,
        1.08 + random() ** 3 * 1.28,
        wire,
        0,
        0,
        0,
        0,
        2,
        1 + random() * 3,
        random(),
        random() * 0.89
      )
    }
  }

  function link(from: number[], to: number[], weight: number, traveller: boolean) {
    const seed = random()
    const steps = from[3] >= 0 ? 32 : 6
    const f0 = from[0]
    const f1 = from[1]
    const f2 = from[2]
    const f3 = from[3]
    const t0 = to[0]
    const t1 = to[1]
    const t2 = to[2]
    const t3 = to[3]
    const vertex = (i: number, side: number) =>
      lines.push(f0, f1, f2, f3, t0, t1, t2, t3, i / steps, side, seed, weight)
    for (let i = 0; i < steps; i++) {
      vertex(i, -1)
      vertex(i, 1)
      vertex(i + 1, -1)
      vertex(i + 1, -1)
      vertex(i, 1)
      vertex(i + 1, 1)
    }
    if (traveller) {
      sparks.push(
        f0,
        f1,
        f2,
        f3,
        t0,
        t1,
        t2,
        t3,
        1,
        6 + 8 * random(),
        seed,
        weight * 2.4
      )
    }
    if (f3 >= 0) {
      const n = compact ? 22 : 40
      for (let j = 1; j < n; j++) {
        const u = (j + 0.4 * Math.sin(j * 17 + seed)) / n
        sparks.push(
          f0,
          f1,
          f2,
          f3,
          t0,
          t1,
          t2,
          u,
          3,
          2.7 + 1.3 * Math.cos(j * 13 + seed * 9),
          seed,
          weight * 1.54
        )
      }
    }
  }

  function graph(back: boolean) {
    const columns: number[][][] = []
    const counts = compact ? [5, 7, 8, 10, 11, 12] : [6, 9, 12, 14, 17, 20]
    for (let i = 0; i < counts.length; i++) {
      const nodes: number[][] = []
      const n = counts[i]
      const spread = [0.158, 0.262, 0.35, 0.419, 0.456, 0.496][i]
      for (let j = 0; j < n; j++) {
        const x =
          0.593 + i * 0.096 + (random() - 0.5) * 0.066 + (back ? 0.034 : 0)
        const y =
          ((2 * (j + 0.19 + 0.62 * random())) / n - 1) * spread -
          0.038 * Math.sin(0.86 * i) +
          0.036
        const z = back ? -0.32 + random() * 0.13 : random() * 0.36 - 0.13
        const node = [x, y, z, -1]
        nodes.push(node)
        const hub = !back && ((j + 2 * i) % 4 === 1 || (i === 0 && j === 2))
        const size = back
          ? 8 + random() * 17
          : hub
            ? 65 + random() * 21
            : 22 + random() * 28
        sparks.push(
          x,
          y,
          z,
          -1,
          0,
          0,
          0,
          0,
          0,
          size,
          random(),
          back ? 0.55 : hub ? 1.57 : 1.06
        )
        if (hub) {
          for (let k = 0; k < 22; k++) {
            const r = random() * 0.044
            const a = 6.283 * random()
            sparks.push(
              x + r * 0.43 * Math.cos(a),
              y + r * Math.sin(a),
              z,
              -1,
              0,
              0,
              0,
              0,
              2,
              random() * 3 + 1,
              random(),
              random()
            )
          }
        }
      }
      const prev = columns.at(-1)
      if (prev) {
        const paths = new Set<string>()
        const join = (a: number[], b: number[], weight: number) => {
          const key = `${a[0]}:${b[0]}`
          if (paths.has(key)) return
          paths.add(key)
          link(a, b, weight * (back ? 0.34 : 1), !back && random() < 0.29)
        }
        const closest = (arr: number[][], node: number[]) =>
          arr
            .slice()
            .sort((a, b) => Math.abs(a[1] - node[1]) - Math.abs(b[1] - node[1]))
        for (const node of nodes) {
          const near = closest(prev, node)
          join(near[0], node, 0.71 + random() * 0.45)
          join(near[1], node, 0.36 + random() * 0.45)
          if (random() < 0.78) join(near[2], node, 0.2 + random() * 0.34)
          if (random() < 0.42)
            join(near[Math.min(near.length - 1, 4)], node, 0.27)
        }
        for (const node of prev) join(node, closest(nodes, node)[0], 0.7)
      }
      for (let j = 1; j < n; j++) {
        if (random() < 0.61)
          link(nodes[j - 1], nodes[j], back ? 0.082 : 0.3, false)
      }
      columns.push(nodes)
    }
    return columns
  }

  const layers = graph(false)
  if (!compact) graph(true)
  for (let wire = 0; wire < 4; wire++) {
    const destinations = layers[0].length
    for (let j = 0; j < (compact ? 11 : 19); j++) {
      const layer = j < destinations * 2 ? 0 : 1
      const to = layers[layer][j % layers[layer].length]
      const from = [
        0.379 + random() * 0.092,
        6.283 * random(),
        0.72 + random() * 0.49,
        wire,
      ]
      link(from, to, layer ? 0.2 : 0.38 + random() * 0.48, true)
    }
  }
  for (let i = 0; i < (compact ? 360 : 950); i++) {
    const x = 0.43 + random() * 0.61
    const y = (random() - 0.5) * (0.32 + 1.65 * (x - 0.4))
    sparks.push(
      x,
      y,
      random() * 0.4 - 0.26,
      -1,
      0,
      0,
      0,
      0,
      2,
      1 + random() ** 2 * 4,
      random(),
      0.15 + random() * 0.73
    )
  }
  return { beads, lines, sparks }
}

interface ProgramBundle {
  id: WebGLProgram
  uniforms: Record<string, WebGLUniformLocation | null>
}

interface MeshBundle {
  vao: WebGLVertexArrayObject | null
  buffer: WebGLBuffer | null
  count: number
}

export function CableHero() {
  const heroRef = React.useRef<HTMLElement>(null)
  const canvasRef = React.useRef<HTMLCanvasElement>(null)
  const contentRef = React.useRef<HTMLDivElement>(null)

  React.useEffect(() => {
    const hero = heroRef.current
    const canvas = canvasRef.current
    const contentEl = contentRef.current
    if (!hero || !canvas || !contentEl) return

    const gl = canvas.getContext("webgl2", {
      alpha: false,
      antialias: false,
      depth: true,
      stencil: false,
      powerPreference: "high-performance",
    })
    if (!gl) return

    const parallelExt = gl.getExtension("KHR_parallel_shader_compile") as {
      COMPLETION_STATUS_KHR: number
    } | null

    let disposed = false
    let programs: Record<"cable" | "network" | "stars", ProgramBundle> | null =
      null
    let meshes: Record<"cable" | "network" | "stars", MeshBundle> | null = null
    let mode: boolean | null = null
    let ready = false
    let frame = 0
    let initRaf = 0
    let compileRaf = 0
    let previous = 0
    let visible = true
    let t = 0
    let clock = 0
    let settle = 0
    let isDaylight = !document.documentElement.classList.contains("dark")

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)")
    const view = new Float32Array(4)
    const waveData = new Float32Array(16)
    const taps: { x: number; y: number; time: number }[] = []
    const mouse = {
      id: null as number | null,
      x: 0.5,
      y: 0.5,
      active: false,
      heat: 0,
      dx: 0,
      dy: 0,
      ox: 0,
      oy: 0,
      moved: 0,
      start: 0,
    }
    const spring = [0, 0]
    const speed = [0, 0]

    const UNIFORM_NAMES = [
      "layoutPx",
      "t",
      "pixel",
      "narrow",
      "cursor",
      "pull",
      "waves",
      "halo",
      "daylight",
    ] as const

    function startProgramLink(vs: string, fs: string): WebGLProgram {
      const id = gl!.createProgram()!
      for (const [type, source] of [
        [gl!.VERTEX_SHADER, vs],
        [gl!.FRAGMENT_SHADER, fs],
      ] as const) {
        const shader = gl!.createShader(type)!
        gl!.shaderSource(shader, source)
        gl!.compileShader(shader)
        gl!.attachShader(id, shader)
        gl!.deleteShader(shader)
      }
      gl!.linkProgram(id)
      return id
    }

    function finalizeProgram(id: WebGLProgram): ProgramBundle {
      if (!gl!.getProgramParameter(id, gl!.LINK_STATUS)) {
        throw new Error(gl!.getProgramInfoLog(id) || "Program link error")
      }
      const uniforms: Record<string, WebGLUniformLocation | null> = {}
      for (const name of UNIFORM_NAMES) {
        uniforms[name] = gl!.getUniformLocation(id, name)
      }
      return { id, uniforms }
    }

    function upload(array: number[], stride: number): MeshBundle {
      const vao = gl!.createVertexArray()
      const buffer = gl!.createBuffer()
      gl!.bindVertexArray(vao)
      gl!.bindBuffer(gl!.ARRAY_BUFFER, buffer)
      gl!.bufferData(gl!.ARRAY_BUFFER, new Float32Array(array), gl!.STATIC_DRAW)
      for (let i = 0; i < stride / 4; i++) {
        gl!.enableVertexAttribArray(i)
        gl!.vertexAttribPointer(i, 4, gl!.FLOAT, false, stride * 4, i * 16)
      }
      return { vao, buffer, count: array.length / stride }
    }

    function requestDraw() {
      if (!disposed && !frame && visible && ready && !document.hidden) {
        frame = requestAnimationFrame(render)
      }
    }

    function resize() {
      if (!ready || !canvas || !hero) return
      const w = canvas.clientWidth
      const h = canvas.clientHeight
      if (!w || !h) return
      const resolution = Math.min(
        window.devicePixelRatio || 1,
        1.5,
        Math.sqrt(1800000 / (w * h))
      )
      const compact = w < 700
      if (!meshes || mode !== compact) {
        if (meshes) {
          for (const mesh of Object.values(meshes)) {
            if (mesh.buffer) gl!.deleteBuffer(mesh.buffer)
            if (mesh.vao) gl!.deleteVertexArray(mesh.vao)
          }
        }
        mode = compact
        const data = buildGeometry(compact)
        meshes = {
          cable: upload(data.beads, 4),
          network: upload(data.lines, 12),
          stars: upload(data.sparks, 12),
        }
      }
      const nextWidth = Math.round(w * resolution)
      const nextHeight = Math.round(h * resolution)
      if (canvas.width !== nextWidth || canvas.height !== nextHeight) {
        canvas.width = nextWidth
        canvas.height = nextHeight
        gl!.viewport(0, 0, nextWidth, nextHeight)
      }
      const top = compact ? 55 : 66
      const span = Math.max(180, Math.min(h * 0.66, w * 0.79))
      const middle = Math.max(top + span * 0.36, h * 0.37)
      view.set([w, h, middle, span])
      requestDraw()
    }

    function paint(
      name: "cable" | "network" | "stars",
      daylight: boolean,
      halo = false
    ) {
      if (!programs || !meshes || !canvas) return
      const { id, uniforms: u } = programs[name]
      const mesh = meshes[name]
      const unit = view[3]
      const density = canvas.width / view[0]
      gl!.useProgram(id)
      gl!.uniform4fv(u.layoutPx, view)
      gl!.uniform1f(u.t, t)
      gl!.uniform1f(u.narrow, mode ? 1 : 0)
      gl!.uniform1f(
        u.pixel,
        density * Math.min(1.75, Math.max(mode ? 0.48 : 0.66, unit / 580))
      )
      gl!.uniform3f(u.cursor, mouse.x, mouse.y, mouse.heat)
      gl!.uniform4f(u.pull, mouse.ox, mouse.oy, spring[0], spring[1])
      gl!.uniform4fv(u.waves, waveData)
      gl!.uniform1i(u.halo, halo ? 1 : 0)
      gl!.uniform1i(u.daylight, daylight ? 1 : 0)
      gl!.bindVertexArray(mesh.vao)
      gl!.drawArrays(
        name === "network" ? gl!.TRIANGLES : gl!.POINTS,
        0,
        mesh.count
      )
    }

    function render(now: number) {
      frame = 0
      if (disposed || !visible || !ready || document.hidden || !meshes) return
      // Cap >75Hz monitors near 60fps without ever dropping 60Hz frames (14.5-16.7ms jitter)
      if (previous && now - previous < 12) {
        requestDraw()
        return
      }
      const dt = previous ? Math.min(0.064, (now - previous) / 1000) : 0
      previous = now
      clock += dt
      if (!motion.matches) t += dt
      mouse.heat +=
        ((mouse.active ? 1 : 0) - mouse.heat) * (1 - Math.exp(-11 * dt))
      for (let i = 0; i < 2; i++) {
        const target = i ? mouse.dy : mouse.dx
        const k = mouse.id === null ? 10 : 26
        const damping = mouse.id === null ? 0.46 : 1
        for (let left = dt; left > 0; left -= 1 / 120) {
          const step = Math.min(1 / 120, left)
          speed[i] +=
            ((target - spring[i]) * k * k - 2 * damping * k * speed[i]) * step
          spring[i] += speed[i] * step
        }
      }
      waveData.fill(0)
      while (taps.length && clock - taps[0].time > 2.3) taps.shift()
      taps.forEach(({ x, y, time }, i) => {
        const age = clock - time
        waveData.set([x, y, age * 1.02, (1 - age / 2.3) ** 2], 4 * i)
      })

      gl!.depthMask(true)
      gl!.enable(gl!.DEPTH_TEST)
      gl!.disable(gl!.BLEND)
      gl!.clear(gl!.COLOR_BUFFER_BIT | gl!.DEPTH_BUFFER_BIT)
      const daylight = isDaylight
      paint("cable", daylight)
      gl!.depthMask(false)
      gl!.enable(gl!.BLEND)
      paint("cable", daylight, true)
      paint("network", daylight, true)
      paint("network", daylight)
      paint("stars", daylight)
      canvas!.classList.add("live")
      if (!motion.matches || now < settle) requestDraw()
      else previous = 0
    }

    function init() {
      if (disposed) return
      if (compileRaf) {
        cancelAnimationFrame(compileRaf)
        compileRaf = 0
      }
      try {
        // Kick off all 3 shader compiles/links together so ANGLE compiles them in parallel
        const pending = {
          cable: startProgramLink(CABLE_VS, CABLE_FS),
          network: startProgramLink(LINK_VS, LINK_FS),
          stars: startProgramLink(SPARK_VS, SPARK_FS),
        }

        const finishInit = () => {
          compileRaf = 0
          if (disposed) return
          if (parallelExt) {
            const done =
              gl!.getProgramParameter(
                pending.cable,
                parallelExt.COMPLETION_STATUS_KHR
              ) &&
              gl!.getProgramParameter(
                pending.network,
                parallelExt.COMPLETION_STATUS_KHR
              ) &&
              gl!.getProgramParameter(
                pending.stars,
                parallelExt.COMPLETION_STATUS_KHR
              )
            if (!done) {
              compileRaf = requestAnimationFrame(finishInit)
              return
            }
          }
          try {
            programs = {
              cable: finalizeProgram(pending.cable),
              network: finalizeProgram(pending.network),
              stars: finalizeProgram(pending.stars),
            }
            gl!.blendFunc(gl!.ONE, gl!.ONE)
            ready = true
            resize()
          } catch {
            ready = false
            canvas!.classList.remove("live")
          }
        }

        // Reset stale meshes (e.g. after WebGL context restore)
        meshes = null
        mode = null

        if (parallelExt) {
          // Build & upload geometry while GPU shaders compile on background threads
          const w = canvas!.clientWidth
          if (w) {
            const compact = w < 700
            mode = compact
            const data = buildGeometry(compact)
            meshes = {
              cable: upload(data.beads, 4),
              network: upload(data.lines, 12),
              stars: upload(data.sparks, 12),
            }
          }
          compileRaf = requestAnimationFrame(finishInit)
        } else {
          finishInit()
        }
      } catch {
        ready = false
        canvas!.classList.remove("live")
      }
    }

    function wake() {
      settle = performance.now() + 2600
      requestDraw()
    }

    function move(event: PointerEvent) {
      if (!event.isPrimary) return
      const rect = canvas!.getBoundingClientRect()
      mouse.x = (event.clientX - rect.left) / rect.width
      mouse.y = (event.clientY - rect.top) / view[3]
      mouse.active = true
      if (mouse.id === event.pointerId) {
        const dx = ((mouse.x - mouse.ox) * view[0]) / view[3]
        const dy = mouse.y - mouse.oy
        const dist = Math.hypot(dx, dy)
        mouse.moved = Math.max(mouse.moved, dist * view[3])
        const limit = Math.max(1, dist / 0.29)
        mouse.dx = dx / limit
        mouse.dy = dy / limit
      }
      wake()
    }

    const onLeave = () => {
      if (mouse.id === null) mouse.active = false
      wake()
    }

    const onDown = (event: PointerEvent) => {
      if (!event.isPrimary || event.button !== 0 || !ready) return
      move(event)
      Object.assign(mouse, {
        id: event.pointerId,
        ox: mouse.x,
        oy: mouse.y,
        moved: 0,
        start: performance.now(),
      })
      canvas.setPointerCapture(event.pointerId)
    }

    const release = (event: PointerEvent) => {
      if (mouse.id !== event.pointerId) return
      if (event.type === "pointerup") {
        move(event)
        if (
          !motion.matches &&
          mouse.moved < 9 &&
          performance.now() - mouse.start < 420
        ) {
          taps.push({ x: mouse.x, y: mouse.y, time: clock })
          if (taps.length > 4) taps.shift()
        }
      }
      mouse.id = null
      mouse.dx = 0
      mouse.dy = 0
      mouse.active =
        event.type === "pointerup" &&
        event.pointerType !== "touch" &&
        canvas.matches(":hover")
      wake()
    }

    const onContextLost = (e: Event) => {
      e.preventDefault()
      ready = false
      canvas.classList.remove("live")
    }

    const onVisibility = () => {
      previous = 0
      requestDraw()
    }

    canvas.addEventListener("pointermove", move)
    canvas.addEventListener("pointerenter", move)
    canvas.addEventListener("pointerleave", onLeave)
    canvas.addEventListener("pointerdown", onDown)
    canvas.addEventListener("pointerup", release)
    canvas.addEventListener("pointercancel", release)
    canvas.addEventListener("lostpointercapture", release)
    canvas.addEventListener("webglcontextlost", onContextLost)
    canvas.addEventListener("webglcontextrestored", init)
    motion.addEventListener("change", wake)
    document.addEventListener("visibilitychange", onVisibility)
    window.addEventListener("resize", resize)

    const themeObserver = new MutationObserver(() => {
      isDaylight = !document.documentElement.classList.contains("dark")
      previous = 0
      requestDraw()
    })
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class", "data-mode"],
    })

    const intersectionObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      previous = 0
      requestDraw()
    })
    intersectionObserver.observe(hero)

    const resizeObserver = new ResizeObserver(resize)
    resizeObserver.observe(hero)

    // Defer WebGL initialization until after the first paint so initial load never blocks
    initRaf = requestAnimationFrame(() => {
      initRaf = 0
      init()
    })

    return () => {
      disposed = true
      if (initRaf) cancelAnimationFrame(initRaf)
      if (compileRaf) cancelAnimationFrame(compileRaf)
      if (frame) cancelAnimationFrame(frame)
      canvas.removeEventListener("pointermove", move)
      canvas.removeEventListener("pointerenter", move)
      canvas.removeEventListener("pointerleave", onLeave)
      canvas.removeEventListener("pointerdown", onDown)
      canvas.removeEventListener("pointerup", release)
      canvas.removeEventListener("pointercancel", release)
      canvas.removeEventListener("lostpointercapture", release)
      canvas.removeEventListener("webglcontextlost", onContextLost)
      canvas.removeEventListener("webglcontextrestored", init)
      motion.removeEventListener("change", wake)
      document.removeEventListener("visibilitychange", onVisibility)
      window.removeEventListener("resize", resize)
      themeObserver.disconnect()
      intersectionObserver.disconnect()
      resizeObserver.disconnect()
      if (meshes) {
        for (const mesh of Object.values(meshes)) {
          if (mesh.buffer) gl.deleteBuffer(mesh.buffer)
          if (mesh.vao) gl.deleteVertexArray(mesh.vao)
        }
      }
      if (programs) {
        for (const prog of Object.values(programs)) {
          gl.deleteProgram(prog.id)
        }
      }
    }
  }, [])

  const hasApplicationUrl = Boolean(RECRUITMENT_LINKS.applicationUrl)

  return (
    <section ref={heroRef} aria-label="LS ACE Academy 소개" className="ls-hero">
      <canvas ref={canvasRef} aria-hidden="true" />
      <div className="ls-hero-frame">
        <div ref={contentRef} className="ls-hero-content">
          <div className="inline-flex max-w-full items-center gap-2.5 rounded-full border border-[#6F8BFF]/55 bg-[#081A4B]/80 px-4 py-2 font-sans text-[14.5px] leading-none font-semibold tracking-[-0.015em] text-white shadow-[0_0_32px_rgba(44,76,253,0.45),inset_0_1px_0_rgba(255,255,255,0.18)] backdrop-blur-md select-none sm:gap-3.5 sm:px-6 sm:py-3 sm:text-[20px]">
            <span className="relative flex size-2 shrink-0 sm:size-2.5" aria-hidden="true">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-[#60A5FA] opacity-75" />
              <span className="relative inline-flex size-2 rounded-full bg-[#60A5FA] sm:size-2.5" />
            </span>
            <span className="whitespace-nowrap">{COHORT_SUMMARY.cohort} 모집</span>
            <span aria-hidden="true" className="h-3 w-px shrink-0 bg-white/30 sm:h-3.5" />
            <span className="font-sans text-[14.5px] font-bold tracking-tight whitespace-nowrap text-[#B8D4FF] tabular-nums sm:text-[20px]">
              {COHORT_SUMMARY.recruitmentPeriod}
            </span>
          </div>

          <div className="mt-5 flex flex-col items-center gap-3 sm:mt-7 sm:gap-4">
            <h1 className="ls-hero-title">LS ACE Academy</h1>
            <p className="ls-hero-subtitle">
              제조 데이터 분석부터 AI Agent 개발까지
            </p>
          </div>

          <div className="mt-8 grid w-full max-w-[320px] grid-cols-2 gap-2.5 sm:mt-10 sm:flex sm:w-auto sm:max-w-none sm:flex-wrap sm:items-center sm:justify-center sm:gap-4">
            {hasApplicationUrl ? (
              <ActionButton
                label="지원하기"
                href={RECRUITMENT_LINKS.applicationUrl}
                external
                className="w-full sm:w-auto"
              />
            ) : (
              <ActionButton
                label="지원하기"
                href="#apply"
                className="w-full sm:w-auto"
                onClick={(e) => {
                  e.preventDefault()
                  window.alert(
                    "1기 지원서(Google Forms) 링크가 곧 공개될 예정입니다"
                  )
                }}
              />
            )}
            <ActionButton
              label="과정안내"
              href="/program"
              variant="secondary"
              className="w-full sm:w-auto"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
