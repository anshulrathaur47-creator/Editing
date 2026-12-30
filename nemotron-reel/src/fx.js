// Reel building blocks: PBR materials, reflective floor, particles, glows, extruded text, canvas screens, props.
import { THREE, rng, clamp, lerp, TAU, mesh, group } from './kit.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { TextGeometry } from 'three/addons/geometries/TextGeometry.js';
import { FontLoader } from 'three/addons/loaders/FontLoader.js';
import { Reflector } from 'three/addons/objects/Reflector.js';
import antonData from './assets/anton3d.json';
const FONT = new FontLoader().parse(antonData);
export const V = (x, y, z) => new THREE.Vector3(x, y, z);
export const rbox = (w, h, d, r = 0.05, s = 3) => new RoundedBoxGeometry(w, h, d, s, Math.min(r, w / 2.01, h / 2.01, d / 2.01));
export const pbr = (color, rough = 0.35, metal = 0.6, extra = {}) => new THREE.MeshStandardMaterial({ color, roughness: rough, metalness: metal, ...extra });
export const glow = (color, k = 2) => new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(k) });
export const addMat = (color, k = 1, extra = {}) => new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(k), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, ...extra });

// studio strip-light environment so metal and glass have something to reflect
let ENV;
export function env(stage) {
  if (ENV) return ENV;
  const s = new THREE.Scene(); s.background = new THREE.Color('#05060a');
  const strip = (c, k, w, h, p) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), glow(c, k)); m.material.side = THREE.DoubleSide; m.position.set(...p); m.lookAt(0, 0, 0); s.add(m); };
  strip('#ffffff', 9, 8, 1.6, [0, 8, 3]); strip('#cfe0ff', 6, 1.4, 8, [-8, 2, 3]); strip('#ffe9d0', 5, 1.4, 8, [8, 2, 1]);
  strip('#ffffff', 3, 10, 1, [0, 3, -9]); strip('#8fb4ff', 2, 6, 1, [0, 1, 9]);
  const p = new THREE.PMREMGenerator(stage.renderer); ENV = p.fromScene(s, 0.03).texture; return ENV;
}
function tex(w, h, draw) { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; }
let DOT, SHADE;
export const dotTex = () => DOT || (DOT = tex(128, 128, (g) => { const r = g.createRadialGradient(64, 64, 0, 64, 64, 64); r.addColorStop(0, '#fff'); r.addColorStop(0.25, 'rgba(255,255,255,.55)'); r.addColorStop(0.6, 'rgba(255,255,255,.1)'); r.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = r; g.fillRect(0, 0, 128, 128); }));
const shadeTex = () => SHADE || (SHADE = tex(512, 512, (g) => { const r = g.createRadialGradient(256, 256, 20, 256, 256, 256); r.addColorStop(0, 'rgba(255,255,255,.62)'); r.addColorStop(0.5, 'rgba(255,255,255,.9)'); r.addColorStop(1, '#fff'); g.fillStyle = r; g.fillRect(0, 0, 512, 512); }));
export function halo(color, size, k = 1) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: dotTex(), color: new THREE.Color(color).multiplyScalar(k), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false })); s.scale.setScalar(size); return s; }

// scene with fog, coloured rims, starry haze and a wet mirror floor
export function world(stage, { bg = '#05060c', horizon = '#101a3a', rimA = '#7cff3a', rimB = '#4a6bff', key = 2.2, floor = true, fog = [14, 60], floorY = 0, mirror = true, dust = 220 } = {}) {
  const scene = new THREE.Scene();
  scene.background = tex(8, 512, (g) => { const l = g.createLinearGradient(0, 0, 0, 512); l.addColorStop(0, bg); l.addColorStop(0.42, horizon); l.addColorStop(0.62, bg); l.addColorStop(1, bg); g.fillStyle = l; g.fillRect(0, 0, 8, 512); });
  scene.fog = new THREE.Fog(bg, ...fog); scene.environment = env(stage); scene.environmentIntensity = 0.55;
  const k = new THREE.DirectionalLight('#ffffff', key); k.position.set(4, 9, 7); k.castShadow = true; k.shadow.mapSize.set(1024, 1024);
  Object.assign(k.shadow.camera, { left: -7, right: 7, top: 7, bottom: -7, near: 0.5, far: 40 }); k.shadow.bias = -0.0005; k.shadow.normalBias = 0.03; k.shadow.radius = 4;
  const a = new THREE.DirectionalLight(rimA, 1.9); a.position.set(-7, 4, -6); const b = new THREE.DirectionalLight(rimB, 1.8); b.position.set(7, 3, -5);
  scene.add(k, a, b);
  if (floor) {
    if (mirror) { const r = new Reflector(new THREE.CircleGeometry(60, 40), { textureWidth: 648, textureHeight: 1152, clipBias: 0.003, color: 0x8a8f9a, multisample: 0 }); r.rotation.x = -Math.PI / 2; r.position.y = floorY; scene.add(r); }
    const f = new THREE.Mesh(new THREE.CircleGeometry(60, 40), new THREE.MeshStandardMaterial({ color: '#04050a', roughness: 1, metalness: 0, envMapIntensity: 0, transparent: true, opacity: 0.76 }));
    f.rotation.x = -Math.PI / 2; f.position.y = floorY + 0.004; f.receiveShadow = true; scene.add(f);
  }
  const up = [];
  if (dust) { const r = rng(91), d = points(dust, { size: 0.05, color: rimA, k: 1.2 }); const B = Array.from({ length: dust }, () => [lerp(-7, 7, r()), lerp(0, 9, r()), lerp(-9, 6, r()), r() * TAU]);
    up.push(t => { B.forEach(([x, y, z, p], i) => d.set(i, x + Math.sin(t * 0.4 + p) * 0.4, (y + t * 0.22) % 9 + floorY, z)); d.commit(); }); scene.add(d.obj); }
  return { scene, key: k, tick: t => up.forEach(f => f(t)) };
}

export function points(n, { size = 0.08, color = '#fff', k = 1.6, map = true, colors = null } = {}) {
  const g = new THREE.BufferGeometry(), p = new Float32Array(n * 3); g.setAttribute('position', new THREE.BufferAttribute(p, 3));
  if (colors) { const c = new Float32Array(n * 3), q = new THREE.Color(); for (let i = 0; i < n; i++) { q.set(colors[i % colors.length]); c.set([q.r * k, q.g * k, q.b * k], i * 3); } g.setAttribute('color', new THREE.BufferAttribute(c, 3)); }
  const m = new THREE.PointsMaterial({ size, map: map ? dotTex() : null, color: colors ? '#fff' : new THREE.Color(color).multiplyScalar(k), vertexColors: !!colors, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, sizeAttenuation: true });
  const o = new THREE.Points(g, m); o.frustumCulled = false;
  return { obj: o, mat: m, n, set: (i, x, y, z) => { p[i * 3] = x; p[i * 3 + 1] = y; p[i * 3 + 2] = z; }, commit: () => { g.attributes.position.needsUpdate = true; } };
}
// deterministic burst of sparks from a point at time t0
export function burst(seed, n, { color = '#ffd27a', size = 0.1, speed = 5, grav = 6, life = 1.1, up = 0.6, k = 2.5 } = {}) {
  const r = rng(seed), P = points(n, { size, color, k }), D = Array.from({ length: n }, () => { const a = r() * TAU, z = r() * 2 - 1, q = Math.sqrt(1 - z * z), s = speed * lerp(0.25, 1, r()); return [Math.cos(a) * q * s, (z + up) * s, Math.sin(a) * q * s]; });
  P.at = (t, x, y, z, floorY = 0) => { const v = t >= 0 && t < life; P.obj.visible = v; if (!v) return; P.mat.opacity = Math.pow(1 - t / life, 0.8); const dr = (1 - Math.exp(-3 * t)) / 3; D.forEach((d, i) => P.set(i, x + d[0] * dr, Math.max(floorY + 0.02, y + d[1] * dr - 0.5 * grav * t * t), z + d[2] * dr)); P.commit(); };
  return P;
}
export function ring(color, k = 2) { const m = new THREE.Mesh(new THREE.RingGeometry(0.93, 1, 72), addMat(color, k)); m.at = (t, dur, max) => { m.visible = t > 0 && t < dur; if (!m.visible) return; const p = t / dur; m.scale.setScalar(max * (1 - Math.pow(1 - p, 3)) + 0.01); m.material.opacity = 1 - p; }; return m; }
export function beam(color, r0, r1, h, k = 1) {
  const t = tex(4, 256, (g) => { const l = g.createLinearGradient(0, 0, 0, 256); l.addColorStop(0, 'rgba(255,255,255,1)'); l.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = l; g.fillRect(0, 0, 4, 256); });
  const g = new THREE.CylinderGeometry(r0, r1, h, 32, 1, true); return new THREE.Mesh(g, addMat(color, k, { map: t }));
}
export function text3(str, size, depth, mat, { bevel = 0.02, seg = 4 } = {}) {
  const g = new TextGeometry(str, { font: FONT, size, depth, curveSegments: seg, bevelEnabled: bevel > 0, bevelSize: bevel * 0.6, bevelThickness: bevel, bevelSegments: 2 });
  g.computeBoundingBox(); const b = g.boundingBox; g.translate(-(b.max.x + b.min.x) / 2, 0, -depth / 2); const m = mesh(g, mat); m.w = b.max.x - b.min.x; return m;
}
// live canvas on a plane
export function panel(w, h, px, draw, { k = 0.74, transparent = false } = {}) {
  const c = document.createElement('canvas'); c.width = px; c.height = Math.round(px * h / w); const g = c.getContext('2d');
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: t, color: new THREE.Color(k, k, k), transparent, depthWrite: !transparent, side: transparent ? THREE.DoubleSide : THREE.FrontSide, fog: false }));
  if (transparent) m.renderOrder = 2; // keep glass panels above the translucent floor
  m.redraw = (...a) => { g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, c.width, c.height); draw(g, c.width, c.height, ...a); t.needsUpdate = true; };
  return m;
}
export function rr(g, x, y, w, h, r, fill, stroke, lw = 2) { g.beginPath(); g.roundRect(x, y, w, h, r); if (fill) { g.fillStyle = fill; g.fill(); } if (stroke) { g.strokeStyle = stroke; g.lineWidth = lw; g.stroke(); } }
export function tx(g, s, x, y, font, color, align = 'left') { g.font = font; g.fillStyle = color; g.textAlign = align; g.textBaseline = 'middle'; g.fillText(s, x, y); }

// ---------------- props ----------------
export function laptop(draw, { accent = '#7cff3a', px = 1024, body = '#aab0bc' } = {}) {
  const root = new THREE.Group(), al = pbr(body, 0.3, 0.9), blk = pbr('#08090c', 0.5, 0.2);
  root.add(mesh(rbox(3.3, 0.13, 2.2, 0.06), al, { pos: [0, 0.075, 0] }));
  root.add(mesh(rbox(2.95, 0.02, 1.05, 0.01), blk, { pos: [0, 0.138, -0.28] }));
  const keys = new THREE.InstancedMesh(rbox(0.17, 0.03, 0.15, 0.015, 1), pbr('#1a1c24', 0.5, 0.1, { emissive: accent, emissiveIntensity: 0.08 }), 75), d = new THREE.Object3D();
  for (let i = 0; i < 75; i++) { d.position.set((i % 15 - 7) * 0.193, 0.155, -0.69 + Math.floor(i / 15) * 0.2); d.updateMatrix(); keys.setMatrixAt(i, d.matrix); } root.add(keys);
  root.add(mesh(rbox(1.15, 0.01, 0.62, 0.02), pbr('#969ca8', 0.25, 0.9), { pos: [0, 0.141, 0.68] }));
  const lid = new THREE.Group(); lid.position.set(0, 0.13, -1.06); root.add(lid);
  lid.add(mesh(rbox(3.3, 2.16, 0.07, 0.03), al, { pos: [0, 1.08, -0.02] })); lid.add(mesh(rbox(3.2, 2.06, 0.02, 0.01), blk, { pos: [0, 1.08, 0.02] }));
  const scr = panel(3.06, 1.92, px, draw, { k: 0.74 }); scr.position.set(0, 1.08, 0.034); lid.add(scr);
  const sl = new THREE.PointLight(accent, 2.5, 5, 1.8); sl.position.set(0, 0.9, 0.7); lid.add(sl);
  const port = mesh(rbox(0.02, 0.06, 0.2, 0.01), glow(accent, 1.4), { pos: [1.65, 0.075, -0.3], shadow: false }); root.add(port);
  return { root, lid, scr, keys, port, light: sl, open: a => { lid.rotation.x = lerp(Math.PI / 2 - 0.02, -0.22, a); } };
}
export function gpu(accent = '#7cff3a') {
  const g = new THREE.Group(), sh = pbr('#23262e', 0.32, 0.85), fin = pbr('#7d8492', 0.3, 0.95), fans = [];
  g.add(mesh(rbox(2.5, 0.42, 1.08, 0.06), sh)); g.add(mesh(rbox(2.54, 0.05, 1.12, 0.02), pbr('#0f3a1c', 0.6, 0.1), { pos: [0, -0.24, 0] }));
  const fi = new THREE.InstancedMesh(new THREE.BoxGeometry(0.02, 0.3, 1.1), fin, 40), d = new THREE.Object3D(); for (let i = 0; i < 40; i++) { d.position.set(-1.17 + i * 0.06, 0, 0); d.updateMatrix(); fi.setMatrixAt(i, d.matrix); } g.add(fi);
  for (const x of [-0.7, 0.7]) {
    g.add(mesh(new THREE.TorusGeometry(0.45, 0.035, 10, 40), glow(accent, 1.5), { pos: [x, 0.22, 0], rot: [Math.PI / 2, 0, 0], shadow: false }));
    g.add(mesh(new THREE.CylinderGeometry(0.44, 0.44, 0.02, 32), pbr('#050608', 0.7, 0.1), { pos: [x, 0.212, 0] }));
    const f = new THREE.Group(); f.position.set(x, 0.235, 0); f.add(mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.04, 20), fin));
    for (let i = 0; i < 9; i++) { const b = mesh(new THREE.BoxGeometry(0.3, 0.012, 0.11), pbr('#4a505e', 0.4, 0.6), { shadow: false }); b.position.x = 0.26; b.rotation.x = 0.5; f.add(group(b)); f.children[f.children.length - 1].rotation.y = i / 9 * TAU; }
    g.add(f); fans.push(f);
  }
  g.add(mesh(new THREE.BoxGeometry(1.4, 0.03, 0.12), pbr('#f0b93a', 0.25, 1), { pos: [-0.2, -0.24, 0.6] })); g.add(mesh(rbox(0.5, 0.06, 0.02, 0.01), glow(accent, 2), { pos: [0, 0.02, 0.555], shadow: false }));
  return { root: g, spin: a => fans.forEach(f => (f.rotation.y = a)) };
}
export function goldKey() {
  const g = new THREE.Group(), m = pbr('#ffb52e', 0.2, 1, { emissive: '#5a2c00', emissiveIntensity: 0.5 });
  const T = (R, r) => new THREE.TorusGeometry(R, r, 14, 48);
  g.add(mesh(T(0.52, 0.13), m, { pos: [-1.1, 0, 0] })); g.add(mesh(T(0.27, 0.05), m, { pos: [-1.1, 0, 0] }));
  g.add(mesh(new THREE.IcosahedronGeometry(0.17, 0), glow('#7cff3a', 1.8), { pos: [-1.1, 0, 0], shadow: false }));
  g.add(mesh(new THREE.CylinderGeometry(0.105, 0.105, 1.9, 20), m, { pos: [0.4, 0, 0], rot: [0, 0, Math.PI / 2] }));
  for (const x of [-0.45, -0.28, 1.3]) g.add(mesh(T(0.13, 0.04), m, { pos: [x, 0, 0], rot: [0, Math.PI / 2, 0] }));
  [[0.78, 0.34], [0.95, 0.24], [1.12, 0.4]].forEach(([x, h]) => g.add(mesh(rbox(0.12, h, 0.1, 0.015), m, { pos: [x, -h / 2 - 0.06, 0] })));
  return g;
}
// the giant AI: noise-displaced plasma heart, wire cage, gyroscope rings, orbiting data
const NOISE = `vec3 h3(vec3 p){p=vec3(dot(p,vec3(127.1,311.7,74.7)),dot(p,vec3(269.5,183.3,246.1)),dot(p,vec3(113.5,271.9,124.6)));return -1.+2.*fract(sin(p)*43758.5453);}
float ns(vec3 p){vec3 i=floor(p),f=fract(p),u=f*f*(3.-2.*f);return mix(mix(mix(dot(h3(i),f),dot(h3(i+vec3(1,0,0)),f-vec3(1,0,0)),u.x),mix(dot(h3(i+vec3(0,1,0)),f-vec3(0,1,0)),dot(h3(i+vec3(1,1,0)),f-vec3(1,1,0)),u.x),u.y),mix(mix(dot(h3(i+vec3(0,0,1)),f-vec3(0,0,1)),dot(h3(i+vec3(1,0,1)),f-vec3(1,0,1)),u.x),mix(dot(h3(i+vec3(0,1,1)),f-vec3(0,1,1)),dot(h3(i+vec3(1,1,1)),f-vec3(1,1,1)),u.x),u.y),u.z);}`;
export function core({ a = '#7cff3a', b = '#0a5cff', seed = 5, n = 900 } = {}) {
  const root = new THREE.Group(), U = { t: { value: 0 }, A: { value: new THREE.Color(a) }, B: { value: new THREE.Color(b) }, amp: { value: 0.16 }, k: { value: 1 } };
  const heart = new THREE.Mesh(new THREE.IcosahedronGeometry(1, 28), new THREE.ShaderMaterial({ uniforms: U,
    vertexShader: `uniform float t,amp;varying vec3 N,E,P;${NOISE}void main(){float d=ns(normal*2.1+t*.5)+.5*ns(normal*4.6-t*.7);vec3 p=position+normal*d*amp;P=position;N=normalize(normalMatrix*normal);vec4 m=modelViewMatrix*vec4(p,1.);E=normalize(-m.xyz);gl_Position=projectionMatrix*m;}`,
    fragmentShader: `uniform float t,k;uniform vec3 A,B;varying vec3 N,E,P;${NOISE}void main(){float f=pow(1.-max(dot(N,E),0.),2.2);float v=1.-abs(ns(P*3.2+vec3(0.,t*.6,0.)))*5.;v=pow(clamp(v,0.,1.),2.5);float w=1.-abs(ns(P*7.+t*.3))*5.;w=pow(clamp(w,0.,1.),3.);vec3 c=B*.10+A*(v*.95+w*.28)+mix(A,B,.55)*f*1.15;gl_FragColor=vec4(c*k,1.);}` }));
  root.add(heart);
  const cage = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(1.32, 2)), new THREE.LineBasicMaterial({ color: new THREE.Color(a).multiplyScalar(0.9), transparent: true, opacity: 0.35, blending: THREE.AdditiveBlending, depthWrite: false })); root.add(cage);
  const rings = [1.62, 1.86, 2.1].map((R, i) => { const h = new THREE.Group(); h.add(mesh(new THREE.TorusGeometry(R, 0.022 + 0.01 * i, 10, 110), pbr('#c9d2e2', 0.2, 1), { shadow: false })); h.add(mesh(new THREE.TorusGeometry(R, 0.03, 8, 50, 0.9), glow(i === 1 ? b : a, 2.4), { shadow: false })); root.add(h); return h; });
  const r = rng(seed), P = points(n, { size: 0.07, colors: [a, '#ffffff', b, a], k: 1.5 }), D = Array.from({ length: n }, () => [1.45 + Math.pow(r(), 2) * 1.8, r() * TAU, (r() - 0.5) * 2.6, lerp(0.15, 0.6, r())]); root.add(P.obj);
  const H = halo(a, 5.5, 0.13); root.add(H);
  return { root, U, heart, P, halo: H, tick: t => { U.t.value = t; cage.rotation.set(t * 0.12, t * 0.2, 0); rings.forEach((g, i) => g.rotation.set(1.2 + Math.sin(t * 0.5 + i * 2) * 0.6, t * (0.5 - i * 0.32) + i, t * 0.7)); D.forEach(([R, th, y, s], i) => { const q = th + t * s; P.set(i, Math.cos(q) * R, y * (R / 2.4) + Math.sin(q * 2) * 0.15, Math.sin(q) * R); }); P.commit(); } };
}
