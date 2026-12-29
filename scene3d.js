// The old market in 3D. Everything is generated here: no model or picture files.
import * as T from "three";
import { Water } from "three/addons/objects/Water.js";
import { EffectComposer } from "three/addons/postprocessing/EffectComposer.js";
import { RenderPass } from "three/addons/postprocessing/RenderPass.js";
import { ShaderPass } from "three/addons/postprocessing/ShaderPass.js";
import { UnrealBloomPass } from "three/addons/postprocessing/UnrealBloomPass.js";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";

let seed = 7;
const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
const rr = (a, b) => a + (b - a) * rnd(), mix = (a, b, k) => a + (b - a) * k, cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const C = (h) => new T.Color(h);

/* ---------- noise and PBR texture sets ---------- */
const hash = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
function vn(x, y, p) { const i = Math.floor(x), j = Math.floor(y), f = x - i, g = y - j, u = f * f * (3 - 2 * f), v = g * g * (3 - 2 * g), w = (a) => (p ? ((a % p) + p) % p : a);
  return mix(mix(hash(w(i), w(j)), hash(w(i + 1), w(j)), u), mix(hash(w(i), w(j + 1)), hash(w(i + 1), w(j + 1)), u), v); }
const fbm = (x, y, o = 4, p = 0) => { let s = 0, a = 0.5; for (let i = 0; i < o; i++) { s += a * vn(x, y, p); x *= 2; y *= 2; p *= 2; a /= 2; } return s; };
function pbr(n, height, colour, strength, rough) {
  const h = new Float32Array(n * n), mk = () => { const c = document.createElement("canvas"); c.width = c.height = n; return c; };
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) h[y * n + x] = height(x / n, y / n);
  const cs = [mk(), mk(), mk()], xs = cs.map((c) => c.getContext("2d")), im = xs.map((c) => c.createImageData(n, n)), at = (x, y) => h[((y + n) % n) * n + ((x + n) % n)];
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
    const i = (y * n + x) * 4, v = at(x, y), dx = (at(x - 1, y) - at(x + 1, y)) * strength, dy = (at(x, y + 1) - at(x, y - 1)) * strength, l = Math.hypot(dx, dy, 1), c = colour(v, x / n, y / n), q = rough(v) * 255;
    im[0].data.set([c[0], c[1], c[2], 255], i); im[1].data.set([(dx / l * 0.5 + 0.5) * 255, (-dy / l * 0.5 + 0.5) * 255, (1 / l * 0.5 + 0.5) * 255, 255], i); im[2].data.set([255, q, 0, 255], i);
  }
  const [map, normalMap, roughnessMap] = cs.map((c, i) => { xs[i].putImageData(im[i], 0, 0); const t = new T.CanvasTexture(c); t.wrapS = t.wrapT = T.RepeatWrapping; t.anisotropy = 4; if (!i) t.colorSpace = T.SRGBColorSpace; return t; });
  return { map, normalMap, roughnessMap };
}
const tint = (a, b) => (v) => { const k = cl(v); return a.map((x, i) => mix(x, b[i], k)); };

/* ---------- shaders ---------- */
const skyMat = () => new T.ShaderMaterial({ side: T.BackSide, depthWrite: false, fog: false, uniforms: { sun: { value: new T.Vector3() }, u: { value: 0 }, t: { value: 0 }, n: { value: null } },
  vertexShader: "varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_Position.z=gl_Position.w*.99999;}",
  fragmentShader: `varying vec3 d;uniform vec3 sun;uniform float u,t;uniform sampler2D n;
  void main(){vec3 v=normalize(d);float h=max(v.y,0.);vec3 day=mix(vec3(.92,.72,.47),vec3(.24,.42,.62),smoothstep(0.,.55,h)),dusk=mix(vec3(1.05,.40,.15),vec3(.07,.08,.20),smoothstep(-.02,.42,h));vec3 c=mix(day,dusk,u);
  float s=max(dot(v,sun),0.);vec3 sc=mix(vec3(1.,.86,.6),vec3(1.,.42,.14),u);c+=sc*(pow(s,8.)*mix(.16,.3,u)+pow(s,110.)*.5);c+=sc*smoothstep(.9991,.9996,s)*9.;
  vec2 p=v.xz/(v.y+.18);float f=texture2D(n,p*.055+vec2(t*.0011,0.)).r*.62+texture2D(n,p*.16+vec2(t*.0019,.3)).r*.38;float m=smoothstep(.44,.74,f)*smoothstep(.02,.2,v.y);
  vec3 cc=mix(mix(vec3(.62,.58,.56),vec3(1.05,.95,.82),f),mix(vec3(.17,.11,.18),vec3(1.3,.48,.24),pow(s,2.)*.8+f*.18),u);c=mix(c,cc,m*.8);gl_FragColor=vec4(c,1.);}` });
const finalShader = { uniforms: { tDiffuse: { value: null }, sun: { value: new T.Vector2() }, rays: { value: 0 }, u: { value: 0 }, heat: { value: 0 }, t: { value: 0 }, asp: { value: 1 }, px: { value: new T.Vector2() } },
  vertexShader: "varying vec2 q;void main(){q=uv;gl_Position=vec4(position.xy,0.,1.);}",
  fragmentShader: `varying vec2 q;uniform sampler2D tDiffuse;uniform vec2 sun;uniform float rays,u,heat,t,asp;uniform vec2 px;
  float L(vec3 c){c=c/(1.+c);return dot(c,vec3(.299,.587,.114));}
  /* edge smoothing (FXAA) */
  vec3 fx(vec2 p){vec3 m=texture2D(tDiffuse,p).rgb;float a=L(texture2D(tDiffuse,p+px*vec2(-1.,-1.)).rgb),b=L(texture2D(tDiffuse,p+px*vec2(1.,-1.)).rgb),c=L(texture2D(tDiffuse,p+px*vec2(-1.,1.)).rgb),d=L(texture2D(tDiffuse,p+px).rgb),e=L(m),lo=min(e,min(min(a,b),min(c,d))),hi=max(e,max(max(a,b),max(c,d)));if(hi-lo<.03)return m;vec2 g=vec2(-((a+b)-(c+d)),(a+c)-(b+d));float s=1./(min(abs(g.x),abs(g.y))+max((a+b+c+d)*.03125,.0078));g=clamp(g*s,-8.,8.)*px;vec3 A=.5*(texture2D(tDiffuse,p+g*(1./3.-.5)).rgb+texture2D(tDiffuse,p+g*(2./3.-.5)).rgb),B=A*.5+.25*(texture2D(tDiffuse,p-g*.5).rgb+texture2D(tDiffuse,p+g*.5).rgb);float l=L(B);return l<lo||l>hi?A:B;}
  float r(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
  vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
  void main(){vec3 c=fx(q);
  /* light shafts: march from the pixel to the sun and gather what is bright */
  if(rays>.01){vec2 s=(sun-q)/22.,p=q+s*r(q*913.+fract(t));float w=1.;vec3 g=vec3(0.);for(int i=0;i<22;i++){vec3 k=texture2D(tDiffuse,clamp(p,.002,.998)).rgb;float l=max(k.r,max(k.g,k.b));vec2 e=(p-sun)*vec2(1.,1./asp);g+=min(k,vec3(2.4))*smoothstep(.8,1.9,l)*w*exp(-dot(e,e)*9.);w*=.945;p+=s;}
  vec2 a=(sun-q)*vec2(1.,1./asp);c+=g*rays*.036*exp(-dot(a,a)*1.5);}
  c=aces(c*mix(.92,1.02,u));
  /* colour grading: teal shadows, amber lights, lifted blacks */
  float l=dot(c,vec3(.299,.587,.114));c=mix(vec3(l),c,1.08);c+=mix(vec3(-.012,.008,.028),vec3(.04,.014,-.035),smoothstep(.12,.75,l));c=mix(c,c*vec3(1.16,.78,.64)+vec3(.03,0.,0.),heat);c=c*.96+vec3(.020,.015,.017);
  vec2 v=q-.5;c*=1.-dot(v,v)*.72;c=pow(max(c,0.),vec3(1./2.2));c+=(r(q*771.+fract(t))-.5)*.022;gl_FragColor=vec4(c,1.);}` };

/* ---------- people: robes and wraps, never a face ---------- */
function paint(g, c) { const n = g.attributes.position.count, a = new Float32Array(n * 3), k = C(c); for (let i = 0; i < n; i++) a.set([k.r, k.g, k.b], i * 3); g.setAttribute("color", new T.BufferAttribute(a, 3)); return g.index ? g.toNonIndexed() : g; }
function person(robe, wrap, kind) {
  const p = []; let g = new T.LatheGeometry([[0.0, 0], [0.37, 0], [0.335, 0.3], [0.27, 0.8], [0.235, 1.12], [0.245, 1.3], [0.2, 1.43], [0.09, 1.5], [0, 1.51]].map((a) => new T.Vector2(...a)), 22);
  const P = g.attributes.position; for (let i = 0; i < P.count; i++) { const x = P.getX(i), y = P.getY(i), z = P.getZ(i), a = Math.atan2(z, x), f = 1 + Math.sin(a * 7 + y * 1.2) * 0.055 * cl(1.35 - y); P.setXYZ(i, x * f, y, z * f * 0.82); } g.computeVertexNormals(); p.push(paint(g, robe));
  for (const s of [-1, 1]) { g = new T.CapsuleGeometry(0.075, 0.5, 4, 10); g.rotateX(-0.35); g.rotateZ(s * 0.2); g.translate(s * 0.27, 1.06, 0.06); p.push(paint(g, robe)); }
  g = new T.SphereGeometry(0.142, 20, 16); g.scale(0.94, 1.12, 1); g.translate(0, 1.635, 0); p.push(paint(g, wrap));
  if (kind === "turban") for (let i = 0; i < 4; i++) { g = new T.TorusGeometry(0.125 - i * 0.014, 0.045, 8, 22); g.rotateX(Math.PI / 2 + (i % 2 ? 0.2 : -0.16)); g.rotateY(i * 1.3); g.translate(0, 1.69 + i * 0.024, 0); p.push(paint(g, wrap)); }
  if (kind === "hood") { g = new T.SphereGeometry(0.2, 20, 14, 0, Math.PI * 2, 0, 2.0); g.scale(0.95, 1.2, 1.05); g.translate(0, 1.645, -0.015); p.push(paint(g, robe)); }
  if (kind === "cap") { g = new T.CylinderGeometry(0.132, 0.146, 0.1, 24); g.translate(0, 1.745, 0); p.push(paint(g, 0x1f5b63)); g = new T.TorusGeometry(0.146, 0.012, 6, 28); g.rotateX(Math.PI / 2); g.translate(0, 1.7, 0); p.push(paint(g, 0xd9a441)); }
  g = new T.TorusGeometry(0.155, 0.056, 8, 20); g.rotateX(Math.PI / 2); g.translate(0, 1.475, 0); p.push(paint(g, wrap));
  return mergeGeometries(p.map((x) => { x.deleteAttribute("uv"); return x; }));
}

export function start(canvas, onFail, total = 151) {
  const R = new T.WebGLRenderer({ canvas, antialias: false, powerPreference: "high-performance" });
  R.shadowMap.enabled = true; R.shadowMap.type = T.PCFSoftShadowMap; R.shadowMap.autoUpdate = false;
  const S = new T.Scene(), cam = new T.PerspectiveCamera(42, 0.5, 0.1, 400); S.fog = new T.FogExp2(0xd8ae78, 0.0125);

  /* textures */
  const brick = pbr(256, (x, y) => { const r = Math.floor(y * 10), bx = (x * 5 + (r % 2) * 0.5) % 1, by = (y * 10) % 1, e = Math.min(bx * 2, (1 - bx) * 2, by, 1 - by); return cl(e * 6) * 0.3 + fbm(x * 8, y * 8, 4, 8) * 0.75 - (fbm(x * 16 + 5, y * 16, 2, 16) > 0.62 ? 0.18 : 0); }, tint([138, 98, 62], [226, 180, 126]), 2.6, (v) => 1 - v * 0.15);
  const wood = pbr(256, (x, y) => fbm(x * 4, y * 48, 3, 4) * 0.8 + (((y * 5) % 1) < 0.05 ? -0.5 : 0.2) + vn(x * 2, y * 5, 2) * 0.15, tint([52, 28, 15], [150, 92, 50]), 3, (v) => 0.86 - v * 0.2);
  const sand = pbr(256, (x, y) => fbm(x * 6, y * 6, 5, 6) + (fbm(x * 32, y * 32, 2, 32) > 0.56 ? 0.22 : 0), tint([138, 98, 62], [222, 176, 122]), 2.6, () => 0.96);
  const rock = pbr(256, (x, y) => { const a = fbm(x * 6, y * 6, 5, 6); return 1 - Math.abs(a * 2 - 0.95) * 1.7 + fbm(x * 24, y * 24, 2, 24) * 0.25; }, tint([92, 84, 82], [190, 176, 164]), 4.5, () => 0.95);
  const cloth = pbr(128, (x, y) => (Math.sin(x * 201) + Math.sin(y * 201)) * 0.16 + 0.5 + fbm(x * 4, y * 4, 3, 4) * 0.3, tint([196, 190, 184], [255, 252, 246]), 1.6, () => 0.94);
  const cloud = pbr(256, (x, y) => cl(fbm(x * 5, y * 5, 6, 5) * 1.05), (v) => [v * 255, v * 255, v * 255], 1, () => 1).map; cloud.colorSpace = T.NoColorSpace;
  const waves = pbr(256, (x, y) => fbm(x * 7, y * 7, 4, 7) + Math.sin((x + fbm(x * 3, y * 3, 2, 3)) * 25.13) * 0.06, () => [0, 0, 0], 3.4, () => 1).normalMap;
  const M = (t, rep, o = {}) => { const c = {}; for (const k in t) { c[k] = t[k].clone(); c[k].repeat.set(...rep); c[k].needsUpdate = true; } return new T.MeshStandardMaterial({ ...c, ...o }); };
  const add = (g, m, sh = 3, par = S) => { const o = new T.Mesh(g, m); o.castShadow = !!(sh & 1); o.receiveShadow = !!(sh & 2); par.add(o); return o; };

  /* sky, sun, air */
  const sky = new T.Mesh(new T.SphereGeometry(300, 32, 20), skyMat()); sky.material.uniforms.n.value = cloud; S.add(sky);
  const sun = new T.DirectionalLight(0xffe0b0, 3), hemi = new T.HemisphereLight(0xbfd4e8, 0x8a5a34, 1.15), fill = new T.DirectionalLight(0xffc48a, 0.55); fill.position.set(3, 5, 12);
  sun.castShadow = true; sun.shadow.mapSize.set(1024, 1024); Object.assign(sun.shadow.camera, { left: -5, right: 5, top: 5, bottom: -5, near: 1, far: 60 }); sun.shadow.bias = -0.0008; sun.shadow.normalBias = 0.03; S.add(sun, sun.target, hemi, fill);
  const H2 = new T.Scene(), pm = new T.PMREMGenerator(R); let envRT = null;
  const envOf = () => { const s = new T.Scene(), k = sky.clone(); s.add(k); const g = new T.Mesh(new T.CircleGeometry(200, 20).rotateX(-Math.PI / 2), new T.MeshBasicMaterial({ color: 0x6b4a30 })); g.position.y = -3; s.add(g); const rt = pm.fromScene(s, 0.038, 0.1, 400); if (envRT) envRT.dispose(); envRT = rt; S.environment = H2.environment = rt.texture; S.environmentIntensity = 0.55; g.geometry.dispose(); g.material.dispose(); };

  /* mountains with snow, planted with spruces */
  const H = (x, z) => { const d = cl((-z - 34) / 55), side = cl((Math.abs(x) - 5) / 26) * cl((-z - 24) / 22); const n = fbm(x * 0.045 + 9, z * 0.045 + 3, 5), rd = 1 - Math.abs(n * 2 - 0.95); return (rd * rd * 33 + n * 9) * d * d * (0.55 + 0.6 * vn(x * 0.03 + 4, 2)) + side * (5 + fbm(x * 0.12, z * 0.12, 3) * 9); };
  { const g = new T.PlaneGeometry(190, 96, 130, 66).rotateX(-Math.PI / 2); g.translate(0, 0, -72); const p = g.attributes.position, c = new Float32Array(p.count * 3), a = C(0x8d9aa0), sn = C(0xffffff), gr = C(0x6f8052), t = new T.Color();
    for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i), y = H(x, z); p.setY(i, y - 0.25); t.copy(gr).lerp(a, cl((y - 5) / 7)).lerp(sn, cl((y - 15 + vn(x * 0.4, z * 0.4) * 6) / 4)); c.set([t.r, t.g, t.b], i * 3); }
    g.setAttribute("color", new T.BufferAttribute(c, 3)); g.computeVertexNormals(); add(g, M(rock, [26, 13], { vertexColors: true, normalScale: new T.Vector2(1.5, 1.5) }), 0); }
  { const parts = []; for (let k = 0; k < 6; k++) { const r = 0.95 - k * 0.145, g = new T.ConeGeometry(r, 0.95, 9, 1, true), p = g.attributes.position; for (let i = 0; i < p.count; i++) if (p.getY(i) < 0) { const f = i % 2 ? 1.12 : 0.72; p.setXYZ(i, p.getX(i) * f, p.getY(i) - (i % 2 ? 0.14 : 0), p.getZ(i) * f); } g.rotateY(k * 1.1); g.translate(0, 0.95 + k * 0.52, 0); g.computeVertexNormals(); parts.push(paint(g, C(0x24452f).lerp(C(0x5c7f4a), k / 6))); }
    parts.push(paint(new T.CylinderGeometry(0.09, 0.14, 0.7, 6).translate(0, 0.3, 0), 0x4b3020)); const g = mergeGeometries(parts.map((x) => { x.deleteAttribute("uv"); return x; }));
    const N = 900, o = new T.InstancedMesh(g, new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.95, side: T.DoubleSide }), N), m = new T.Object3D(), c = new T.Color(); let n = 0, tries = 0;
    while (n < N && tries++ < 20000) { const x = rr(-58, 58), z = rr(-92, -27), y = H(x, z); if (y < 0.9 || y > 15 || vn(x * 0.13, z * 0.13) < 0.33) continue; const s = rr(0.7, 1.5); m.position.set(x, y - 0.35, z); m.scale.set(s, s * rr(0.95, 1.35), s); m.rotation.y = rnd() * 6; m.updateMatrix(); o.setMatrixAt(n, m.matrix); o.setColorAt(n, c.setHSL(0.27, 0.12, rr(0.62, 1))); n++; } o.count = n; o.frustumCulled = false; S.add(o); }

  /* town */
  const mud = M(brick, [1, 1], { normalScale: new T.Vector2(0.9, 0.9) }), win = [];
  { const bs = [], box = (x, z, w, h, d) => { const g = new T.BoxGeometry(w, h, d), uv = g.attributes.uv, n = g.attributes.normal; for (let i = 0; i < uv.count; i++) { const a = Math.abs(n.getX(i)) > 0.5 ? d : w, b = Math.abs(n.getY(i)) > 0.5 ? d : h; uv.setXY(i, uv.getX(i) * a / 1.15, uv.getY(i) * b / 1.15); } g.translate(x, h / 2, z); bs.push(g); };
    const L = [[-3.4, -4.6, 2.6, 2.9, 2.4], [3.5, -5, 2.5, 3.3, 2.6], [-1.5, -9, 2.6, 2.6, 2.4], [1.6, -10.5, 2.4, 3.2, 2.4], [-4.8, -10.5, 3, 3.6, 3], [5.2, -12, 3, 3.6, 3]]; for (let i = 0; i < 34; i++) L.push([rr(-15, 15), rr(-30, -14), rr(2.2, 4), rr(1.8, 3.6), rr(2.2, 3.6)]);
    for (const [x, z, w, h, d] of L) { box(x, z, w, h, d); if (h > 2.7) { box(x, z + d / 2 - 0.1, w + 0.12, 0.22, 0.3); } const k = Math.floor(w / 0.95); for (let i = 0; i < k; i++) for (let f = 0; f < Math.floor(h / 1.5); f++) if (rnd() < 0.72) win.push([x - w / 2 + (i + 0.5) * (w / k), 0.95 + f * 1.45, z + d / 2 + 0.012, rnd()]); if (rnd() < 0.5) for (let i = 0; i < 5; i++) { const g = new T.CylinderGeometry(0.05, 0.05, 0.5, 6).rotateX(Math.PI / 2); g.translate(x - w / 2 + (i + 0.5) * w / 5, h - 0.45, z + d / 2 + 0.14); bs.push(g); } }
    add(mergeGeometries(bs.map((g) => (g.index ? g.toNonIndexed() : g))), mud, 0); }
  { const tile = new T.MeshPhysicalMaterial({ color: 0x1b8f9b, roughness: 0.24, clearcoat: 0.8, clearcoatRoughness: 0.2, normalMap: brick.normalMap, normalScale: new T.Vector2(0.35, 0.35) }), dg = new T.LatheGeometry([[1.02, 0], [1.02, 0.35], [1.1, 0.62], [1.02, 1.05], [0.72, 1.5], [0.3, 1.84], [0.05, 2.02], [0, 2.2]].map((a) => new T.Vector2(...a)), 32);
    for (const [x, y, z, s] of [[2.4, 4.9, -22, 1.8], [-4.8, 3.6, -10.5, 1], [5.6, 3.9, -17, 1.2], [-8, 4.2, -20, 1.4]]) { const o = add(dg, tile, 0); o.position.set(x, y, z); o.scale.setScalar(s); add(new T.CylinderGeometry(s * 1.03, s * 1.06, 1, 26).translate(x, y - 0.42, z), mud, 0); } add(new T.BoxGeometry(5.2, 4.5, 4).translate(2.4, 2.25, -22), mud, 0); for (const x of [-1.1, 5.9]) { add(new T.CylinderGeometry(0.42, 0.58, 8, 14).translate(x, 4, -20.2), mud, 0); const o = add(dg, tile, 0); o.position.set(x, 8, -20.2); o.scale.setScalar(0.42); } }
  const glow = new T.MeshStandardMaterial({ color: 0x24140b, emissive: 0xff9a3c, emissiveIntensity: 0, roughness: 0.8 });
  { const sh = new T.Shape(); sh.moveTo(-0.2, 0); sh.lineTo(-0.2, 0.42); sh.quadraticCurveTo(-0.18, 0.62, 0, 0.74); sh.quadraticCurveTo(0.18, 0.62, 0.2, 0.42); sh.lineTo(0.2, 0); const o = new T.InstancedMesh(new T.ShapeGeometry(sh, 6), glow, win.length), m = new T.Matrix4(); win.forEach(([x, y, z], i) => o.setMatrixAt(i, m.makeTranslation(x, y - 0.35, z))); o.frustumCulled = false; S.add(o); }

  /* ground, kerb and the pool */
  const gm = M(sand, [15, 15], { normalScale: new T.Vector2(1.2, 1.2) }); add(new T.PlaneGeometry(80, 40).rotateX(-Math.PI / 2).translate(0, 0, -16.6), gm, 2);
  { const g = []; for (let i = 0; i < 22; i++) g.push(new T.BoxGeometry(0.715, 0.34, 0.5).rotateY(rr(-0.01, 0.01)).translate(-7.4 + i * 0.7, rr(-0.07, -0.03), 3.55 + rr(-0.02, 0.02))); add(mergeGeometries(g), M(rock, [0.7, 0.4], { color: 0xd9b48c }), 3); }
  const water = new Water(new T.PlaneGeometry(90, 40), { textureWidth: 512, textureHeight: 512, waterNormals: waves, sunDirection: new T.Vector3(0, 1, 0), sunColor: 0xffd9a0, waterColor: 0x0b3a40, distortionScale: 2.4, fog: true }); water.rotation.x = -Math.PI / 2; water.position.set(0, -0.22, 23.2); water.material.uniforms.size.value = 3.2; S.add(water);

  /* stall */
  const stall = new T.Group(); S.add(stall); const wd = M(wood, [1.2, 0.35], { normalScale: new T.Vector2(1.1, 1.1) }), post = M(wood, [0.3, 1.4]);
  add(new T.BoxGeometry(2.1, 0.11, 0.95).translate(0, 0.86, 0), wd, 3, stall); add(new T.BoxGeometry(1.9, 0.16, 0.05).translate(0, 0.72, 0.42), wd, 3, stall); add(new T.BoxGeometry(1.8, 0.05, 0.7).translate(0, 0.3, 0), wd, 3, stall);
  for (const x of [-0.96, 0.96]) for (const z of [-0.4, 0.4]) add(new T.BoxGeometry(0.1, 0.84, 0.1).translate(x, 0.42, z), post, 1, stall); for (const x of [-1.12, 1.12]) { add(new T.CylinderGeometry(0.045, 0.055, 2.7, 10).translate(x, 1.35, -0.55), post, 1, stall); add(new T.CylinderGeometry(0.045, 0.055, 2.35, 10).translate(x, 1.17, 0.62), post, 1, stall); }
  { const g = new T.PlaneGeometry(2.7, 1.75, 40, 14).rotateX(-Math.PI / 2), p = g.attributes.position, c = new Float32Array(p.count * 3), a = C(0xa8301c), b = C(0xf0dcb4); for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i), k = Math.abs(Math.cos((x / 2.7) * Math.PI * 1.0)); p.setY(i, 2.52 - z * 0.23 - (1 - Math.abs(x) / 1.35) * 0.1 + Math.sin(x * 9) * 0.014 - (z > 0.8 ? 0.17 : 0)); const q = Math.floor((x + 1.35) / 0.3) % 2 ? a : b; c.set([q.r, q.g, q.b], i * 3); } g.setAttribute("color", new T.BufferAttribute(c, 3)); g.computeVertexNormals(); add(g, M(cloth, [5, 3], { vertexColors: true, side: T.DoubleSide }), 1, stall); }

  /* the ice */
  const iceG = new T.Group(); iceG.position.set(0, 0.915, 0.08); S.add(iceG); const ig = new T.BoxGeometry(0.86, 0.74, 0.56, 14, 12, 10), ip = ig.attributes.position, base = ip.array.slice();
  const iceTex = pbr(256, (x, y) => fbm(x * 5, y * 5, 5, 5) * 0.7 + (Math.abs(fbm(x * 4 + 3, y * 4, 3, 4) - 0.45) < 0.014 ? 0.8 : 0), tint([150, 205, 222], [255, 255, 255]), 2.4, (v) => 0.14 + v * 0.25);
  const iceM = new T.MeshPhysicalMaterial({ ...iceTex, color: 0xd6f3fb, metalness: 0, transparent: true, opacity: 0.86, clearcoat: 1, clearcoatRoughness: 0.24, envMapIntensity: 1.9, emissive: 0x4fb4d4, emissiveIntensity: 0.16, normalScale: new T.Vector2(0.5, 0.5) }), ice = add(ig, iceM, 1, iceG);
  const core = add(new T.IcosahedronGeometry(0.2, 2).scale(1.3, 1, 0.8), new T.MeshBasicMaterial({ color: 0xbff0ff, transparent: true, opacity: 0.28, blending: T.AdditiveBlending, depthWrite: false }), 0, iceG);
  let shown = -1; const shape = (k) => { if (Math.abs(k - shown) < 0.004) return; shown = k; const w = 0.3 + 0.7 * k, h = 0.07 + 0.93 * k, rd = 0.05 + (1 - k) * 0.16; for (let i = 0; i < ip.count; i++) { let x = base[i * 3], y = base[i * 3 + 1] + 0.37, z = base[i * 3 + 2]; const nx = x / 0.43, ny = (y - 0.37) / 0.37, nz = z / 0.28, l = Math.pow(Math.pow(Math.abs(nx), 5) + Math.pow(Math.abs(ny), 5) + Math.pow(Math.abs(nz), 5), 0.2) || 1, L = Math.hypot(nx, ny, nz) || 1, e = 1 - rd * (L / l - 1) * 2.2, m = 1 + (vn(x * 9 + 20, y * 9 + z * 9 + 20) - 0.5) * (0.025 + (1 - k) * 0.16); ip.setXYZ(i, x * e * m * w, (0.37 + (y - 0.37) * (y > 0.37 ? e : 1)) * h * (y > 0.6 ? m : 1), z * e * m * w); } ip.needsUpdate = true; ig.computeVertexNormals(); core.position.y = 0.34 * h; core.scale.setScalar(0.35 + k * 0.65); pud.scale.set(0.62 + (1 - k) * 0.62, 1, 0.5 + (1 - k) * 0.3); };
  const pud = add(new T.CylinderGeometry(0.62, 0.64, 0.012, 40).translate(0, 0.006, 0), new T.MeshPhysicalMaterial({ color: 0x9fd4e2, roughness: 0.03, transparent: true, opacity: 0.55, envMapIntensity: 2 }), 2, iceG);
  const drops = new T.InstancedMesh(new T.SphereGeometry(0.017, 8, 6).scale(0.8, 1.5, 0.8), pud.material, 12), dp = [...Array(12)].map(() => ({ x: rr(-0.8, 0.8), t: rnd() })); drops.frustumCulled = false; S.add(drops);

  /* people */
  const pmz = M(cloth, [1, 1], { vertexColors: true }); delete pmz.map; pmz.map = null; pmz.normalMap = null; pmz.roughnessMap = null; pmz.roughness = 0.93; pmz.side = T.DoubleSide;
  const put = (g, x, z, ry, s = 1) => { const o = add(g, pmz, 3); o.position.set(x, 0, z); o.rotation.y = ry; o.scale.setScalar(s); return o; };
  const seller = put(person(0xe0c79c, 0xf3e6cc, "turban"), 0.72, -0.85, -0.25), guest = put(person(0xb9551f, 0xd8bd92, "cap"), -1.48, 1.75, 2.75, 1), guide = put(person(0x6b4327, 0x50301b, "hood"), -0.86, 2.02, 2.9, 1.03);
  const cg = person(0xffffff, 0xf4ead8, "turban"), crowd = new T.InstancedMesh(cg, pmz, 16), cw = [...Array(16)].map((_, i) => ({ x: rr(-7, 7), z: rr(-7.2, -2.6), v: rr(0.22, 0.5) * (i % 2 ? 1 : -1), p: rnd() * 9, s: rr(0.9, 1.05) })), dress = [0x8d5a33, 0x5c6b52, 0x9c7b4c, 0x7a3d28, 0xb9a27c, 0x4d5660]; cw.forEach((_, i) => crowd.setColorAt(i, C(dress[i % 6]))); crowd.frustumCulled = false; S.add(crowd);

  /* baskets of spice */
  { const b = new T.InstancedMesh(new T.CylinderGeometry(0.23, 0.17, 0.26, 18).translate(0, 0.13, 0), M(cloth, [6, 1], { color: 0xa9743b }), 9), s = new T.InstancedMesh(new T.ConeGeometry(0.21, 0.19, 18).translate(0, 0.34, 0), new T.MeshStandardMaterial({ roughness: 1, normalMap: sand.normalMap }), 9), m = new T.Matrix4(), sp = [0xd9761b, 0xa62a16, 0xe0b12c, 0x7d4a22, 0x8a9a3a]; [[1.55, 0.5], [2.02, 0.75], [1.62, 1.0], [2.1, 1.3], [-1.6, 0.2], [-2.0, 0.55], [2.5, 0.9], [-2.45, 0.2], [1.7, 1.55]].forEach(([x, z], i) => { m.makeTranslation(x, 0, z); b.setMatrixAt(i, m); s.setMatrixAt(i, m); s.setColorAt(i, C(sp[i % 5])); }); b.castShadow = s.castShadow = b.receiveShadow = true; S.add(b, s); }

  /* lanterns along the stall and the four fires */
  const lan = [], lg = new T.SphereGeometry(0.062, 14, 10).scale(1, 1.25, 1); for (let i = 0; i < 6; i++) { const x = -1.05 + i * 0.42, y = 2.12 - Math.sin((i / 5) * Math.PI) * 0.1, o = add(lg, new T.MeshStandardMaterial({ color: 0x5b3418, emissive: 0xff9c38, emissiveIntensity: 0, roughness: 0.5 }), 0); o.position.set(x, y, 0.86); add(new T.CylinderGeometry(0.004, 0.004, 0.16, 4).translate(x, y + 0.15, 0.86), post, 0); lan.push(o); }
  const lanL = new T.PointLight(0xff9a40, 0, 6, 1.6); lanL.position.set(0, 1.9, 1.1); S.add(lanL);
  const fires = new T.Group(); fires.position.set(0, 0, 3.05); S.add(fires); const flame = () => new T.ShaderMaterial({ transparent: true, depthWrite: false, blending: T.AdditiveBlending, side: T.DoubleSide, uniforms: { t: { value: 0 }, a: { value: 0 }, o: { value: rnd() * 9 } }, vertexShader: "varying vec2 q;void main(){q=uv;vec4 p=modelViewMatrix*vec4(0.,0.,0.,1.);p.xy+=position.xy;gl_Position=projectionMatrix*p;}", fragmentShader: "varying vec2 q;uniform float t,a,o;float n(float x){return sin(x)*.5+sin(x*2.3+1.)*.3;}void main(){float y=q.y,x=(q.x-.5)*2.;x+=n(y*5.-t*7.+o)*.16*y;float w=(1.-y)*.62*smoothstep(0.,.18,y+.05),d=1.-smoothstep(w*.35,w,abs(x));float c=1.-smoothstep(0.,w*.7,abs(x)+y*.18);d*=1.-smoothstep(.8,.97,y);gl_FragColor=vec4(mix(vec3(2.1,.55,.09),vec3(3.2,2.1,.8),c)*d*a,d*a);}" });
  const fl = [-0.78, -0.26, 0.26, 0.78].map((x) => { const g = new T.Group(); g.position.x = x; fires.add(g); add(new T.CylinderGeometry(0.035, 0.055, 0.78, 12).translate(0, 0.39, 0), post, 1, g); add(new T.LatheGeometry([[0.03, 0], [0.12, 0.05], [0.165, 0.14], [0.15, 0.15], [0.1, 0.08], [0, 0.07]].map((a) => new T.Vector2(...a)), 22).translate(0, 0.76, 0), new T.MeshStandardMaterial({ color: 0xa5532a, roughness: 0.7, normalMap: sand.normalMap, side: T.DoubleSide }), 1, g); const f = new T.Mesh(new T.PlaneGeometry(0.3, 0.52), flame()); f.position.y = 1.07; g.add(f); const l = new T.PointLight(0xff8c34, 0, 5, 1.7); l.position.set(0, 1.1, 0.1); g.add(l); return { f, l, a: 0 }; });
  const dust = new T.Points(new T.BufferGeometry().setAttribute("position", new T.BufferAttribute(new Float32Array(150 * 3).map((_, i) => [rr(-4, 4), rr(0.2, 3.6), rr(-3, 8)][i % 3]), 3)), new T.PointsMaterial({ color: 0xffd9a0, size: 0.022, transparent: true, opacity: 0.5, blending: T.AdditiveBlending, depthWrite: false })); S.add(dust);
  const sparks = new T.Points(new T.BufferGeometry().setAttribute("position", new T.BufferAttribute(new Float32Array(48 * 3), 3)), new T.PointsMaterial({ color: 0xc9f4ff, size: 0.04, transparent: true, opacity: 0, blending: T.AdditiveBlending, depthWrite: false })), sv = [...Array(48)].map(() => new T.Vector3()); sparks.frustumCulled = false; S.add(sparks);

  /* ---------- the heart under stones: one stone for every word ---------- */
  H2.environmentIntensity = 0.9; H2.fog = new T.FogExp2(0x10060a, 0.085);
  H2.add(new T.Mesh(new T.SphereGeometry(60, 24, 16), new T.ShaderMaterial({ side: T.BackSide, depthWrite: false, fog: false, uniforms: { g: { value: 0 } }, vertexShader: "varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}", fragmentShader: "varying vec3 d;uniform float g;void main(){vec3 v=normalize(d);float a=pow(max(-v.z,0.),3.);gl_FragColor=vec4(mix(vec3(.010,.006,.012),mix(vec3(.045,.014,.024),vec3(.23,.065,.04),g),exp(-dot(v.xy*vec2(1.6,1.9)-vec2(0.,.12),v.xy*vec2(1.6,1.9)-vec2(0.,.12))*3.2)*step(v.z,0.)),1.);}" })));
  const back2 = H2.children[0].material.uniforms.g, beat = new T.Group(); beat.position.y = 0.35; H2.add(beat);
  const hf = (x, y, z) => { const a = x * x + 2.25 * z * z + y * y - 1; return a * a * a - x * x * y * y * y - 0.1125 * z * z * y * y * y; };
  const hr = (x, y, z) => { let a = 1.6; while (a > 0.05 && hf(x * a, y * a, z * a) > 0) a -= 0.02; let lo = a, hi = a + 0.02; for (let i = 0; i < 12; i++) { const m = (lo + hi) / 2; if (hf(x * m, y * m, z * m) > 0) hi = m; else lo = m; } return lo; };
  { const g = new T.SphereGeometry(1, 128, 96), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), l = Math.hypot(x, y, z), k = hr(x / l, y / l, z / l) / l; p.setXYZ(i, x * k, y * k, z * k); } g.computeVertexNormals();
    /* ruby glass with veins of light, drawn in the material so nothing pinches at the poles */
    const m = new T.MeshPhysicalMaterial({ color: 0x9c0a20, roughness: 0.34, clearcoat: 1, clearcoatRoughness: 0.3, emissive: 0xff3a1c, emissiveIntensity: 0.4, envMapIntensity: 0.9 });
    m.onBeforeCompile = (s) => { s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nvarying vec3 vP;").replace("#include <begin_vertex>", "#include <begin_vertex>\nvP=position;");
      s.fragmentShader = s.fragmentShader.replace("#include <common>", "#include <common>\nvarying vec3 vP;").replace("#include <emissivemap_fragment>", "vec3 w=vP*3.1;w+=vec3(sin(w.y*1.7),sin(w.z*1.3+1.),sin(w.x*1.9))*.75;w+=vec3(sin(w.z*3.1),sin(w.x*2.7),sin(w.y*3.3))*.28;float ve=pow(1.-abs(sin(w.x+w.y*.8+w.z*.6)),7.)+.55*pow(1.-abs(sin(w.y*1.6-w.z*1.4)),9.);float fr=pow(1.-abs(dot(normal,normalize(vViewPosition))),2.6);totalEmissiveRadiance*=.16+ve*1.5+fr*.5;totalEmissiveRadiance+=vec3(1.,.62,.28)*ve*ve*emissive.r*.35;"); };
    beat.add(new T.Mesh(g, m)); beat.userData.m = m; }
  const N3 = Math.ceil(total / 3), rockM = M(rock, [1, 1], { normalScale: new T.Vector2(1.6, 1.6), color: 0xb7aca4 }), rocks = [0, 1, 2].map((v) => { const g = new T.IcosahedronGeometry(1, 3), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), a = Math.round(fbm(x * 1.3 + 9 * v + 20, y * 1.3 + z * 1.7 + 20, 2) * 7) / 7, k = 0.72 + a * 0.62; p.setXYZ(i, x * k, y * k, z * k); } g.computeVertexNormals(); const o = new T.InstancedMesh(g, rockM, N3); o.frustumCulled = false; for (let i = 0; i < N3; i++) o.setMatrixAt(i, new T.Matrix4().makeScale(0, 0, 0)); beat.add(o); return o; });
  const stones = [], q0 = new T.Quaternion(), up = new T.Vector3(0, 0, 1), order = [...Array(total).keys()]; for (let i = total - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [order[i], order[j]] = [order[j], order[i]]; }
  /* spread the stones evenly over the surface: keep the candidate farthest from the others */
  const cand = []; while (cand.length < 1500) { const y = rr(-1, 1), a = rr(0, 6.2832), s = Math.sqrt(1 - y * y), k = hr(Math.cos(a) * s, y, Math.sin(a) * s); if (rnd() < k * k / 1.7) cand.push(new T.Vector3(Math.cos(a) * s * k, y * k, Math.sin(a) * s * k)); }
  const far = cand.map(() => 9); let pick = 0;
  for (let i = 0; i < total; i++) { const P = cand[pick].clone(); { let b = -1; for (let c = 0; c < cand.length; c++) { far[c] = Math.min(far[c], cand[c].distanceToSquared(P)); if (far[c] > b) { b = far[c]; pick = c; } } } const e = 0.004, n = new T.Vector3(hf(P.x + e, P.y, P.z) - hf(P.x - e, P.y, P.z), hf(P.x, P.y + e, P.z) - hf(P.x, P.y - e, P.z), hf(P.x, P.y, P.z + e) - hf(P.x, P.y, P.z - e)).normalize(); const sz = rr(0.2, 0.25) * Math.sqrt(151 / total);
    stones.push({ p0: P.addScaledVector(n, 0.015), n, q0: new T.Quaternion().setFromUnitVectors(up, n).multiply(q0.clone().setFromAxisAngle(up, rnd() * 6)), s: new T.Vector3(sz, sz * rr(0.85, 1.15), sz * 0.62), m: rocks[i % 3], i: Math.floor(i / 3), on: true, t: -1, p: new T.Vector3(), v: new T.Vector3(), q: new T.Quaternion(), w: new T.Vector3(rr(-1, 1), rr(-1, 1), rr(-1, 1)).normalize(), r: rr(2, 7) }); }
  const key2 = new T.DirectionalLight(0xffd2a0, 2.6), rim = new T.DirectionalLight(0x5fc6d8, 2.2), low = new T.PointLight(0xff5a2a, 0, 9, 1.4), core2 = new T.PointLight(0xff7a3a, 0, 6, 1.2); key2.position.set(3, 5, 5); rim.position.set(-5, 2, -4); low.position.set(0, 0.2, 2.4); core2.position.set(0, 0.35, -1.6); H2.add(key2, rim, low, core2, new T.HemisphereLight(0x6a5560, 0x20100c, 0.8));
  const pool = new Water(new T.PlaneGeometry(60, 60), { textureWidth: 512, textureHeight: 512, waterNormals: waves, sunDirection: new T.Vector3(0.3, 0.6, 0.5).normalize(), sunColor: 0x552211, waterColor: 0x0a0508, distortionScale: 0.9, fog: true }); pool.rotation.x = -Math.PI / 2; pool.position.y = -1.35; pool.material.uniforms.size.value = 2.4; H2.add(pool);
  const rings = [...Array(14)].map(() => { const o = new T.Mesh(new T.RingGeometry(0.93, 1, 40).rotateX(-Math.PI / 2), new T.MeshBasicMaterial({ color: 0xffb27a, transparent: true, opacity: 0, blending: T.AdditiveBlending, depthWrite: false })); o.position.y = -1.335; o.userData.t = 9; H2.add(o); return o; });
  const EM = 260, em = new T.Points(new T.BufferGeometry().setAttribute("position", new T.BufferAttribute(new Float32Array(EM * 3), 3)), new T.PointsMaterial({ color: 0xffb060, size: 0.035, transparent: true, opacity: 0.95, blending: T.AdditiveBlending, depthWrite: false })), ev = [...Array(EM)].map(() => ({ v: new T.Vector3(), l: 0 })); em.frustumCulled = false; H2.add(em); let ei = 0;
  const heart = { free: 0, show: 0, flash: 0, t: 0, falling: 0 };
  const placeStone = (o) => { if (!o.on && o.t < 0) dm.scale.setScalar(0.0001); else dm.scale.copy(o.s); dm.position.copy(o.p); dm.quaternion.copy(o.q); dm.updateMatrix(); o.m.setMatrixAt(o.i, dm.matrix); };
  function heartSet(off, fall) { const gone = new Set(off.map((w) => order[w])), f = fall.map((w) => order[w]).sort((a, b) => stones[b].p0.y - stones[a].p0.y); stones.forEach((o, i) => { o.on = !gone.has(i); o.t = -1; o.p.copy(o.p0); o.q.copy(o.q0); placeStone(o); }); f.forEach((i, k) => { const o = stones[i]; o.on = false; o.t = 0; o.d = 1.3 + (k / Math.max(1, f.length)) * Math.min(4.2, 0.3 * f.length); o.go = false; }); heart.falling = f.length; heart.free = off.length / total; heart.goal = (off.length + fall.length) / total; heart.t = 0; for (const m of rocks) m.instanceMatrix.needsUpdate = true; }
  function spark(p, n, k) { const a = em.geometry.attributes.position; for (let i = 0; i < k; i++) { const e = ev[ei]; a.setXYZ(ei, p.x, p.y + beat.position.y, p.z); e.v.set(n.x + rr(-0.8, 0.8), n.y + rr(-0.3, 1.1), n.z + rr(-0.8, 0.8)).multiplyScalar(rr(0.5, 1.7)); e.l = rr(0.7, 1.8); ei = (ei + 1) % EM; } }
  function heartFrame(dt, t) {
    heart.t += dt; let busy = false; for (const o of stones) if (o.t >= 0) { busy = true; o.t += dt; const u = o.t - o.d; if (u < -0.7) o.p.copy(o.p0); else if (u < 0) { const k = (u + 0.7) / 0.7; o.p.copy(o.p0).addScaledVector(o.n, k * 0.05 + Math.sin(t * 60 + o.d * 9) * 0.008 * k); } else { if (!o.go) { o.go = true; o.v.copy(o.n).multiplyScalar(rr(0.7, 1.5)); o.v.y += rr(0.2, 1); spark(o.p, o.n, 7); heart.flash = 1; api.onstone && api.onstone(); } o.v.y -= 6.2 * dt; o.p.addScaledVector(o.v, dt); o.q.multiply(q0.setFromAxisAngle(o.w, o.r * dt)); const y = o.p.y + beat.position.y; if (y < -1.35 && o.v.y < 0 && !o.wet) { o.wet = true; const g = rings.reduce((a, b) => (a.userData.t > b.userData.t ? a : b)); g.position.x = o.p.x; g.position.z = o.p.z; g.userData.t = 0; } if (y < -2.6) { o.t = -1; o.wet = false; } } placeStone(o); o.m.instanceMatrix.needsUpdate = true; }
    if (heart.goal != null) { const left = stones.reduce((a, o) => a + (o.t >= 0 && !o.go ? 1 : 0), 0); heart.show += (heart.goal - left / total - heart.show) * (1 - Math.exp(-dt * 2)); }
    heart.flash *= Math.exp(-dt * 2.2); const s = heart.show, w = (t * 1.05) % 1, pul = calmMotion ? 0 : Math.exp(-Math.pow((w - 0.1) * 14, 2)) + 0.6 * Math.exp(-Math.pow((w - 0.32) * 13, 2)), amp = 0.012 + s * 0.022; beat.scale.setScalar(1.12 + pul * amp); beat.rotation.y = calmMotion ? 0 : Math.sin(t * 0.25) * 0.4;
    beat.userData.m.emissiveIntensity = 0.7 + s * 1.3 + pul * (0.4 + s * 1.0) + heart.flash * 1.1; low.intensity = 0.5 + s * 5 + heart.flash * 5 + pul * s * 2; core2.intensity = 4 + s * 10 + heart.flash * 8; back2.value = cl(0.1 + s * 0.8 + heart.flash * 0.25); H2.fog.color.setRGB(mix(0.03, 0.12, back2.value), mix(0.011, 0.036, back2.value), mix(0.018, 0.026, back2.value));
    rings.forEach((o) => { o.userData.t += dt; const k = o.userData.t; o.scale.setScalar(0.1 + k * 0.5); o.material.opacity = cl(0.34 - k * 0.32); });
    const a = em.geometry.attributes.position; if (s > 0.02 && !calmMotion && rnd() < dt * (4 + s * 16)) spark(stones[Math.floor(rnd() * total)].p0, { x: 0, y: 0.3, z: 0 }, 1); ev.forEach((e, i) => { if (e.l > 0) { e.l -= dt; e.v.y += dt * 0.25; e.v.multiplyScalar(1 - dt * 0.9); a.setXYZ(i, a.getX(i) + e.v.x * dt, a.getY(i) + e.v.y * dt, a.getZ(i) + e.v.z * dt); } else a.setXYZ(i, 0, -50, 0); }); a.needsUpdate = true;
    const wide = cam.aspect > 0.75, z = (wide ? 6.4 : 9) - cl(heart.t / 7) * 0.7, o = calmMotion ? 0 : Math.sin(t * 0.13) * 0.8; cam.position.set(o, 0.45, z); if (cur.shake > 0.01) cam.position.x += Math.sin(t * 70) * cur.shake * 0.02; cam.lookAt(0, 0.05, 0); cam.setViewOffset(W, Hh, 0, 0.16 * Hh, W, Hh); pool.material.uniforms.time.value = t * 0.16;
    tmp.set(0, beat.position.y, 0).project(cam); FU.sun.value.set(tmp.x / 2 + 0.5, tmp.y / 2 + 0.5); FU.rays.value = LV[q][1] ? 0.3 + s * 0.9 + heart.flash * 0.6 : 0; bloom.strength = 0.5 + s * 0.35 + heart.flash * 0.25; FU.u.value = 0.7; FU.heat.value = 0; FU.t.value = t % 10; }

  /* post-processing */
  const comp = new EffectComposer(R, new T.WebGLRenderTarget(4, 4, { type: T.HalfFloatType, samples: 2 })), bloom = new UnrealBloomPass(new T.Vector2(256, 256), 0.5, 0.55, 1.0), fin = new ShaderPass(finalShader), FU = fin.uniforms; const rp = new RenderPass(S, cam); comp.addPass(rp); comp.addPass(bloom); comp.addPass(fin);

  /* shots: position, target, screen shift (part of the height the subject is moved up) */
  const V = (x, y, z) => new T.Vector3(x, y, z);
  const SH = { hero: [V(0.5, 1.7, 14.6), V(0, 2.05, 0), 0.19], wide: [V(0.1, 1.6, 14.6), V(-0.1, 1.75, 0), 0.27], two: [V(-1.0, 1.75, 6.4), V(-1.16, 1.32, 1.6), 0.13], ice: [V(0.55, 1.5, 3.5), V(0.02, 1.24, 0), 0.13], sky: [V(0, 1.15, 13), V(0, 5.6, -20), 0.06], lamp: [V(0, 1.1, 10), V(0, 0.95, 3), 0.23], play: [V(0.12, 1.42, 4.3), V(0, 1.2, 0), 0.285], calm: [V(-0.6, 1.0, 15), V(0, 3.4, -12), 0] };
  const st = { v: "hero", ice: 0.85, u: 0.35, l: 0, heat: 0, lit: 0, wait: 0, on: true }, cur = { ice: 0.85, u: -1, heat: 0, lit: 0, sh: 0.17, pos: SH.hero[0].clone(), tgt: SH.hero[1].clone(), t0: 0, pulse: 0, shake: 0 };
  const calmMotion = matchMedia("(prefers-reduced-motion:reduce)").matches, tmp = V(0, 0, 0), dm = new T.Object3D(), sd = V(0, 0, 0);
  const ft = []; let W = 0, Hh = 0, q = 0, dpr = 1, rest = 0, last = 0, lastU = -1, dead = false;
  const LV = [[2, 1, 1], [1.7, 1, 1], [1.45, 0, 1], [1.25, 0, 0]] /* pixel density, light shafts, glow */;
  function size() { W = innerWidth; Hh = innerHeight; dpr = Math.min(devicePixelRatio || 1, LV[q][0]); R.setPixelRatio(dpr); R.setSize(W, Hh, false); comp.setPixelRatio(dpr); comp.setSize(W, Hh); bloom.resolution.set(W / 2, Hh / 2); cam.aspect = W / Hh; cam.fov = cam.aspect > 0.75 ? 36 : 42; FU.asp.value = W / Hh; FU.px.value.set(1 / (W * dpr), 1 / (Hh * dpr)); }
  function day(u) { const x = mix(-7, 5.5, u), y = mix(27, 7.5, u); sd.set(x, y, -44).normalize(); sky.material.uniforms.sun.value.copy(sd); sky.material.uniforms.u.value = u; sun.position.copy(sd).multiplyScalar(26); sun.position.y = Math.max(sun.position.y, 7); sun.color.set(0xffe2b4).lerp(C(0xff7a34), u); sun.intensity = mix(3.4, 2.1, u); hemi.intensity = mix(1.25, 0.62, u); hemi.color.set(0xc9dcec).lerp(C(0x6a6aa0), u); fill.intensity = mix(0.75, 0.5, u); fill.color.set(0xffd0a0).lerp(C(0xc98a90), u); S.fog.color.set(0xdcb684).lerp(C(0x7a3f35), u); S.fog.density = mix(0.0056, 0.0068, u); water.material.uniforms.sunDirection.value.copy(sd); water.material.uniforms.sunColor.value.copy(sun.color).multiplyScalar(0.7); water.material.uniforms.waterColor.value.set(0x0d444a).lerp(C(0x12202e), u); glow.emissiveIntensity = cl((u - 0.45) * 2.2) * 1.9; R.shadowMap.needsUpdate = true; if (Math.abs(u - lastU) > 0.12) { lastU = u; envOf(); } }
  function frame(now) { if (dead) return; requestAnimationFrame(frame); if (!st.on || document.hidden) { last = now; return; } const gap = st.v === "calm" ? 48 : 0; if (now - last < gap) return; const dt = Math.min((now - last) / 1e3, 0.1), t = now / 1e3; if (!last) { last = now; return; } const raw = now - last; last = now;
    /* quality steps down only when the middle frame of 60 is really slow; low-power mode's 33 ms is fine */
    if (gap || api.lock || now < rest) ft.length = 0; else if (ft.push(raw) === 60) { const m = ft.sort((a, b) => a - b)[30]; ft.length = 0; if (m > 43) { if (q < LV.length - 1) { q++; bloom.enabled = !!LV[q][2]; size(); rest = now + 1500; } else if (m > 120) return fail(); } }
    const isH = st.v === "heart"; rp.scene = isH ? H2 : S; if (isH) { heartFrame(dt, t); comp.render(); api.n++; if (api.n === 1) api.onready && api.onready(); return; }
    const e = 1 - Math.exp(-dt * 3.2); cur.ice += (st.ice - cur.ice) * (1 - Math.exp(-dt * (st.v === "play" ? 14 : 0.9))); cur.heat += (st.heat - cur.heat) * e; cur.lit += (st.lit - cur.lit) * e; cur.pulse *= Math.exp(-dt * 4); cur.shake *= Math.exp(-dt * 7);
    if (cur.u < 0) { cur.u = st.u; day(cur.u); } else if (Math.abs(st.u - cur.u) > 0.002) { cur.u += (st.u - cur.u) * (1 - Math.exp(-dt * 0.8)); day(cur.u); }
    shape(cl(cur.ice)); const s = SH[st.v] || SH.wide, ag = Math.min((now - cur.t0) / 1e3, 12), k = st.cut ? 1 : 1 - Math.exp(-dt * 2.6); st.cut = false; tmp.copy(s[0]).lerp(s[1], calmMotion ? 0 : st.v === "play" || st.v === "hero" ? 0 : ag * 0.008); if (!calmMotion) { tmp.x += Math.sin(t * 0.16) * (st.v === "hero" ? 0.7 : 0.1); tmp.y += Math.sin(t * 0.21) * 0.05; } cur.pos.lerp(tmp, k); cur.tgt.lerp(s[1], k); cur.sh += (s[2] - cur.sh) * k;
    cam.position.copy(cur.pos); if (cur.shake > 0.01 && !calmMotion) cam.position.x += Math.sin(t * 70) * cur.shake * 0.05; cam.lookAt(cur.tgt); cam.setViewOffset(W, Hh, 0, cur.sh * Hh, W, Hh);
    iceM.emissiveIntensity = 0.16 + cur.pulse * 0.9; const calmT = t; sky.material.uniforms.t.value = calmT; water.material.uniforms.time.value = calmT * 0.22; FU.t.value = calmT % 10; FU.heat.value = cur.heat * 0.55; FU.u.value = cur.u;
    fires.visible = st.v === "lamp"; water.visible = st.v !== "play" && st.v !== "ice" && st.v !== "two"; /* the mirror draws the scene twice, so only where it shows */ fl.forEach((f, i) => { f.a += ((i < st.l ? 1 : 0) - f.a) * (1 - Math.exp(-dt * 4)); f.f.material.uniforms.a.value = f.a; f.f.material.uniforms.t.value = t; f.l.intensity = f.a * (2.6 + Math.sin(t * 11 + i * 2) * 0.35); });
    lan.forEach((o, i) => (o.material.emissiveIntensity = cl(cur.lit * 6 - i) * (4 + Math.sin(t * 5 + i) * 0.4))); lanL.intensity = cur.lit * 3.2;
    cw.forEach((c, i) => { c.x += c.v * dt; if (c.x > 7.5) c.x = -7.5; if (c.x < -7.5) c.x = 7.5; dm.position.set(c.x, Math.abs(Math.sin(t * 3 + c.p)) * 0.025, c.z); dm.rotation.set(0, c.v > 0 ? Math.PI / 2 : -Math.PI / 2, Math.sin(t * 3 + c.p) * 0.025); dm.scale.setScalar(c.s); dm.updateMatrix(); crowd.setMatrixAt(i, dm.matrix); }); crowd.instanceMatrix.needsUpdate = true;
    dp.forEach((d, i) => { d.t += dt * (0.55 + (1 - cur.ice) * 0.5); if (d.t > 1) { d.t = 0; d.x = rr(-0.8, 0.8); } dm.position.set(d.x, 0.8 - d.t * d.t * 0.8, 0.5); dm.rotation.set(0, 0, 0); dm.scale.setScalar(i < 4 + (1 - cur.ice) * 8 ? 1 : 0.001); dm.updateMatrix(); drops.setMatrixAt(i, dm.matrix); }); drops.instanceMatrix.needsUpdate = true;
    if (sparks.material.opacity > 0.01) { sparks.material.opacity *= Math.exp(-dt * 2.6); const a = sparks.geometry.attributes.position; sv.forEach((v, i) => { v.y -= dt * 2.4; a.setXYZ(i, a.getX(i) + v.x * dt, a.getY(i) + v.y * dt, a.getZ(i) + v.z * dt); }); a.needsUpdate = true; } dust.rotation.y = t * 0.012; guest.rotation.z = Math.sin(t * 0.9) * 0.008; guide.rotation.z = Math.sin(t * 0.8 + 1) * 0.008; seller.rotation.z = Math.sin(t * 1.1) * 0.012;
    tmp.copy(sd).multiplyScalar(200).add(cam.position).project(cam); const vis = tmp.z < 1 ? cl(1.55 - Math.max(Math.abs(tmp.x), Math.abs(tmp.y)) * 0.75) : 0; FU.sun.value.set(tmp.x / 2 + 0.5, tmp.y / 2 + 0.5); FU.rays.value = LV[q][1] ? vis * mix(0.85, 1.25, cur.u) : 0; bloom.strength = mix(0.34, 0.6, cur.u);
    comp.render(); api.n++; if (api.n === 1) api.onready && api.onready(); }
  function fail() { if (dead) return; dead = true; onFail && onFail(); }
  canvas.addEventListener("webglcontextlost", (e) => { e.preventDefault(); fail(); }); addEventListener("resize", size); size();
  const api = { n: 0, lock: false, st, cur, R,
    shot(v, o = {}) { if (v === "black") return; const film = o.cut; if (v !== st.v || film) { cur.t0 = performance.now(); rest = cur.t0 + 1200; } if (film) st.cut = true; if (o.from != null) cur.ice = o.from; st.v = v; for (const k of ["ice", "u", "l", "heat", "lit"]) if (o[k] != null) st[k] = o[k]; if (o.heat == null) st.heat = 0; },
    heart(off, fall) { heartSet(off, fall); }, ice(k) { st.ice = cl(k); st.heat = k < 0.32 ? 1 : 0; }, hit() { cur.pulse = 1; const a = sparks.geometry.attributes.position; sv.forEach((v, i) => { v.set(rr(-1.3, 1.3), rr(0.5, 2), rr(-0.4, 1.4)); a.setXYZ(i, rr(-0.3, 0.3), 1.35, 0.3); }); a.needsUpdate = true; sparks.material.opacity = 0.95; }, miss() { cur.shake = 1; }, run(b) { st.on = b; }, stop() { dead = true; R.dispose(); } };
  requestAnimationFrame(frame); return api;
}
