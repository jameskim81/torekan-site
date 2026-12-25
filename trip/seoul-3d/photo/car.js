// A small rental SUV with a real body: curved panels, arches over alloy wheels, lamps with lenses, seams, a Korean rental plate (허).
// The front looks to +x like the page's own car(); userData.wheels turn about y.
import {partsKit} from './parts.js';
const cat = (a, b, c, d, t) => .5*(2*b + (c - a)*t + (2*a - 5*b + 4*c - d)*t*t + (3*b - a - 3*c + d)*t*t*t), clamp = (v, a, b) => Math.min(b, Math.max(a, v));
/* silhouettes: [x, y] of the middle line, [x, half width] seen from above, [y, x] of the nose and the tail */
const TOP = [[-1.92, 1.03], [-1.88, 1.075], [-1.7, 1.43], [-1.6, 1.52], [-1.2, 1.585], [-.5, 1.615], [.05, 1.58], [.35, 1.49], [.98, 1.085], [1.12, 1.045], [1.6, .97], [1.92, .87]], WIDE = [[-1.92, .82], [-1.6, .875], [-1.0, .9], [.6, .9], [1.3, .885], [1.7, .85], [1.92, .79]];
const TAIL = [[.24, -1.98], [.36, -2.07], [.52, -2.1], [.62, -2.085], [.68, -2.03], [.85, -2.02], [.96, -1.99], [1.08, -1.92]], NOSE = [[.24, 2.0], [.36, 2.09], [.52, 2.13], [.68, 2.12], [.8, 2.07], [.87, 1.95], [.9, 1.92]];
function curve(P, x){ if(x <= P[0][0]) return P[0][1]; for(let i = 1; i < P.length; i++) if(x <= P[i][0]){ const a = P[i - 1], b = P[i], t = (x - a[0])/(b[0] - a[0]), z = P[i - 2] || a, y = P[i + 1] || b; const v = cat(z[1], a[1], b[1], y[1], t), lo = Math.min(a[1], b[1]), hi = Math.max(a[1], b[1]); return clamp(v, lo - .01, hi + .01); } return P[P.length - 1][1]; }
const AXLES = [-1.28, 1.3], R = .345, ARCH = .405, V = 9;
/** the half section at x: v 0 = the sill … 4 = the shoulder … 7 = the edge of the roof … 9 = the middle; → [y, z] */
function half(x, v){
  const w = curve(WIDE, x), t = curve(TOP, x), s = Math.min(.985, t - .03), rail = w*(t > 1.2 ? .73 : .80), P = [[.25, w - .09], [.36, w - .025], [.6, w], [.82, w - .008], [s, w - .045], [s + (t - .055 - s)*.3, w - .045 + (rail - w + .045)*.24], [s + (t - .055 - s)*.72, w - .045 + (rail - w + .045)*.68], [t - .05, rail - .02], [t - .012, rail*.62], [t, 0]];
  const i = clamp(Math.floor(v), 0, V - 1), f = v - i, g = k => P[clamp(k, 0, V)]; let y = cat(g(i - 1)[0], g(i)[0], g(i + 1)[0], g(i + 2)[0], f), z = cat(g(i - 1)[1], g(i)[1], g(i + 1)[1], i + 2 > V ? -g(V - 1)[1] : g(i + 2)[1], f);
  for(const a of AXLES){ const d = Math.abs(x - a); if(d < ARCH){ const lip = R + Math.sqrt(ARCH*ARCH - d*d); if(y < lip){ y = lip; } } } return [y, Math.max(0, z)];
}
export function carMaker(K, F){
  const {THREE, add, std} = K, {once, kept, tex, words} = partsKit({THREE, add, canvasTex:K.canvasTex, persistTex:F.persistTex, keepMats:F.keepMats, KO:K.KO, root:() => K.LR});
  const paint = c => once('cp' + c, () => kept(new THREE.MeshPhysicalMaterial({color:c, roughness:.32, metalness:.25, clearcoat:1, clearcoatRoughness:.06, side:THREE.DoubleSide})));
  const two = (k, o) => () => once('c2' + k, () => kept(new THREE.MeshStandardMaterial({side:THREE.DoubleSide, ...o})));
  const M = {glass:two('g', {color:'#0b1116', roughness:.05, metalness:.6}), rub:() => std('#17191c', .85), trim:() => once('ctr', () => kept(new THREE.MeshStandardMaterial({color:'#24272b', roughness:.72, side:THREE.DoubleSide}))), alloy:() => std('#c4c9ce', .24, .85), gap:two('p', {color:'#090a0c', roughness:.9}), red:two('r', {color:'#8f0a10', roughness:.12, emissive:'#ff1a1a', emissiveIntensity:.28}), white:two('w', {color:'#dfe8ee', roughness:.08, metalness:.4, emissive:'#dfeeff', emissiveIntensity:.3}), amber:two('a', {color:'#c0151b', roughness:.2}), chrome:two('c', {color:'#dfe4e8', roughness:.14, metalness:.95})};
  /* a grid of points f(u, w), 0…1 each, as one smooth surface */
  function sheet(nu, nw, f){ const p = [], uv = [], ix = []; for(let i = 0; i <= nu; i++) for(let j = 0; j <= nw; j++){ p.push(...f(i/nu, j/nw)); uv.push(i/nu, j/nw); if(i && j){ const a = i*(nw + 1) + j, b = a - nw - 1; ix.push(b - 1, b, a - 1, b, a, a - 1); } } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(ix); g.computeVertexNormals(); return g; }
  const flip = g => { const a = g.index.array; for(let i = 0; i < a.length; i += 3){ const t = a[i]; a[i] = a[i + 1]; a[i + 1] = t; } g.computeVertexNormals(); return g; };
  /** a point of the hull; s = side (±1), out = metres above the paint */
  const hull = (x, v, s, out = 0) => { const [y, z] = half(x, v); if(!out) return [x, y, s*z]; const [y1, z1] = half(x, Math.min(V, v + .05)), [y0, z0] = half(x, Math.max(0, v - .05)), [y2] = half(x + .02, v), [y3] = half(x - .02, v); let a = z1 - z0, b = y1 - y0; const l = Math.hypot(a, b) || 1, nz = b/l, ny = -a/l, nx = -ny*(y2 - y3)/.04; return [x + nx*out, y + ny*out, s*(z + nz*out)]; };
  /** a point of the tail (e = −1) or the nose (e = 1): v up the section, q −1…1 across */
  const end = (e, v, q, out = 0) => { const x0 = e*1.92, [y, z] = half(x0, v), b = curve(e < 0 ? TAIL : NOSE, y), c = 1 - Math.pow(Math.abs(q), 7); return [x0 + (b - x0)*c + e*out, y, q*z]; };
  /** v of a height on the end section */
  const vAt = (e, y) => { let a = 0, b = V; for(let i = 0; i < 24; i++){ const m = (a + b)/2; if(half(e*1.92, m)[0] < y) a = m; else b = m; } return a; };

  function shape(o){   // everything that is the same for every colour: made once
    const n = o.low ? 34 : 84, nv = o.low ? 18 : 40, G = {body:[], glass:[], trim:[], gap:[], red:[], white:[], amber:[], chrome:[]}, put = (k, g) => { const q = g.index ? g.toNonIndexed() : g; for(const a of Object.keys(q.attributes)) if(!['position', 'normal', 'uv'].includes(a)) q.deleteAttribute(a); G[k].push(q); };
    const xs = []; for(let i = 0; i <= n; i++) xs.push(-1.92 + 3.84*i/n); const X = u => xs[Math.round(u*n)];
    for(const s of [-1, 1]){ const g = sheet(n, nv, (u, w) => hull(X(u), w*V, s)); put('body', s < 0 ? flip(g) : g); }
    for(const e of [-1, 1]){ const g = sheet(o.low ? 12 : 30, nv >> 1, (u, w) => end(e, w*V, Math.sin((u - .5)*Math.PI))); put('body', e > 0 ? flip(g) : g); }
    const P = (k, s, nu, nw, f, out = .006) => { const g = sheet(nu, nw, (u, w) => { const [x, v] = f(u, w); return hull(x, v, s, out); }); put(k, s < 0 ? flip(g) : g); }, E = (k, e, y0, y1, q0, q1, out = .006, nu = 10) => { const a = vAt(e, y0), b = vAt(e, y1), g = sheet(nu, 4, (u, w) => end(e, a + (b - a)*w, q0 + (q1 - q0)*u, out)); put(k, e > 0 ? flip(g) : g); };
    const lerp = (a, b, t) => a + (b - a)*t;
    for(const s of [-1, 1]){
      /* side windows in three parts, a black band behind them, a bright line below */
      P('gap', s, 26, 5, (u, w) => { const v = lerp(4.12, 6.92, w); return [lerp(lerp(-1.62, -1.5, w), lerp(.78, .34, w), u), v]; }, .003);
      for(const [a, b, c, d] of [[-1.55, -1.45, -1.16, -1.14], [-1.1, -1.09, -.2, -.24], [-.12, -.17, .7, .28]]) P('glass', s, 10, 5, (u, w) => [lerp(lerp(a, b, w), lerp(c, d, w), u), lerp(4.25, 6.78, w)], .008);
      P('chrome', s, 24, 1, (u, w) => [lerp(-1.62, .8, u), lerp(4.02, 4.13, w)], .009);
      /* black lower trim and lips over the wheels, seams, handles */
      for(const [a, b] of [[-1.92, -1.68], [-.86, .88], [1.7, 1.92]]) P('trim', s, 10, 3, (u, w) => [lerp(a, b, u), lerp(0, 1.35, w)], .012);
      for(const a of AXLES){ const g = sheet(o.low ? 14 : 28, 2, (u, w) => { const t = lerp(-.12, Math.PI + .12, u), r = ARCH - .012 + w*.06, x = a + Math.cos(t)*r, y = R + Math.sin(t)*r, W = curve(WIDE, x) - (y < .36 ? .07 : y < .5 ? .02 : y > .8 ? .012 : 0); return [x, y, s*(W + .012)]; }); put('trim', s > 0 ? flip(g) : g); }
      if(!o.low){ const seam = (x0, x1, v0, v1) => P('gap', s, 1, 14, (u, w) => [lerp(x0, x1, w) + (u - .5)*.012, lerp(v0, v1, w)], .004); seam(-1.04, -1.13, 1.4, 4.1); seam(-.17, -.16, 1.4, 4.1); seam(.8, .8, 1.4, 4.0); P('gap', s, 14, 1, (u, w) => [lerp(-.95, .8, u), 1.4 + (w - .5)*.05], .013); P('gap', s, 14, 1, (u, w) => [lerp(1.0, 1.9, u), 4.35 + (w - .5)*.05], .003);
        for(const x of [-.9, .02]){ P('gap', s, 6, 3, (u, w) => [x + u*.2, lerp(3.35, 3.68, w)], .004); const b = new THREE.CapsuleGeometry(.014, .17, 4, 8); b.rotateZ(Math.PI/2); const [px, py, pz] = hull(x + .1, 3.55, s, .025); b.translate(px, py, pz); put('body', b); } }
      /* mirrors */
      { const m = new THREE.SphereGeometry(.1, 14, 10); m.scale(.75, .78, 1.05); const [px, py, pz] = hull(.72, 4.3, s, .1); m.translate(px, py + .05, pz); put('body', m); const a = new THREE.BoxGeometry(.05, .03, .12); a.translate(px, py - .01, pz - s*.07); put('trim', a); }
      /* lamps that wrap round the corners */
      P('red', s, 6, 3, (u, w) => [lerp(-1.92, -1.7, u), lerp(3.15, 3.9, w)], .008); P('gap', s, 6, 3, (u, w) => [lerp(1.62, 1.92, u), lerp(3.05 + .4*(1 - u), 3.95, w)], .006); P('white', s, 6, 2, (u, w) => [lerp(1.68, 1.92, u), lerp(3.62, 3.86, w)], .011);
      E('red', -1, .845, .955, s*.52, s*1, .009); E('gap', 1, .72, .855, s*.5, s*1, .006); E('white', 1, .82, .845, s*.53, s*.99, .012); E('white', 1, .74, .8, s*.62, s*.86, .012); E('amber', -1, .4, .45, s*.62, s*.9, .012); E('white', 1, .42, .5, s*.66, s*.88, .012);
      for(const z of [.46]){ const r = new THREE.CapsuleGeometry(.018, 1.5, 4, 8); r.rotateZ(Math.PI/2 + .012); r.translate(-.62, 1.605, s*.6); put('trim', r); }
    }
    E('red', -1, .9, .922, -.53, .53, .01, 16);   // a thin light across the tailgate
    E('trim', -1, .24, .47, -1, 1, .008, 26); E('trim', 1, .24, .4, -1, 1, .008, 26); E('trim', 1, .5, .74, -.6, .6, .008, 20); for(let i = 0; i < 5; i++) E('chrome', 1, .53 + i*.042, .537 + i*.042, -.56, .56, .014, 12);
    E('gap', -1, .628, .84, -.4, .4, .003, 12); E('chrome', -1, .365, .39, -.5, .5, .014, 12);
    /* windscreen and rear window lie on the hull */
    for(const s of [-1, 1]){ P('gap', s, 14, 8, (u, w) => [lerp(.36, 1.0, u), lerp(7.05, 9, w)], .003); P('glass', s, 14, 8, (u, w) => [lerp(.4, .95, u), lerp(7.2, 9, w)], .008); P('gap', s, 10, 8, (u, w) => [lerp(-1.885, -1.645, u), lerp(7.25, 9, w)], .003); P('glass', s, 10, 8, (u, w) => [lerp(-1.872, -1.668, u), lerp(7.42, 9, w)], .008); }
    if(!o.low){ const sp = new THREE.BoxGeometry(.2, .035, 1.16, 1, 1, 6); sp.rotateZ(.2); sp.translate(-1.64, 1.505, 0); put('body', sp); const br = new THREE.BoxGeometry(.012, .016, .34); br.translate(-1.742, 1.487, 0); put('red', br); const wi = new THREE.BoxGeometry(.012, .018, .46); wi.rotateX(.12); wi.translate(-1.905, 1.115, .16); put('gap', wi); const an = new THREE.SphereGeometry(.05, 10, 8); an.scale(2, 1, .6); an.translate(-1.15, 1.61, 0); put('body', an); }
    const uvless = {}; for(const [k, l] of Object.entries(G)) if(l.length){ const b = F.batch(); for(const g of l) b.geo(g); uvless[k] = b; }
    const floor = new THREE.BoxGeometry(3.7, .16, 1.5); floor.translate(0, .33, 0); uvless.under = F.batch(); uvless.under.geo(floor); for(const a of AXLES){ const w = new THREE.CylinderGeometry(ARCH, ARCH, 1.56, 22); w.rotateX(Math.PI/2); w.translate(a, R + .01, 0); uvless.under.geo(w); } return uvless;
  }
  /* one merged geometry per material, kept for the next car */
  const shapes = {};
  function build(o){ const id = o.low ? 'low' : 'full'; if(shapes[id]) return shapes[id]; const b = shape(o), out = {}, holder = new THREE.Group(); for(const [k, q] of Object.entries(b)){ const m = q.end(M.rub(), holder, true); out[k] = m.geometry; F.persistTex.add(m.geometry); m.geometry.dispose = () => {}; } return shapes[id] = out; }
  const wheelGeo = low => once('cwG' + low, () => { const t = new THREE.LatheGeometry([[.2, -.105], [.3, -.115], [.335, -.1], [R, -.06], [R, .06], [.335, .1], [.3, .115], [.2, .105]].map(p => new THREE.Vector2(...p)), low ? 18 : 40), r = F.batch(), d = F.batch(); const rim = new THREE.LatheGeometry([[.2, -.1], [.235, .1], [.225, .112], [.205, .08], [.19, -.09]].map(p => new THREE.Vector2(...p)), low ? 18 : 40); r.geo(rim); const hub = new THREE.CylinderGeometry(.045, .055, .05, 18); hub.translate(0, .075, 0); r.geo(hub); for(let i = 0; i < 5; i++) for(const e of [-1, 1]){ const s = new THREE.BoxGeometry(.19, .028, .026); s.rotateZ(.06); s.translate(.125, .078, e*.022); s.rotateY(i/5*6.283 + e*.07); r.geo(s); } const disc = new THREE.CylinderGeometry(.15, .15, .02, 24); d.geo(disc); const back = new THREE.CylinderGeometry(.205, .205, .02, 20); back.translate(0, -.04, 0); d.geo(back); const h = new THREE.Group(); const out = {t, r:r.end(M.rub(), h).geometry, d:d.end(M.rub(), h).geometry}; for(const g of Object.values(out)) g.dispose = () => {}; return out; });
  const plate = t => words(520, 112, '#f7f8f8', [[t, 92, '#14171c', 90]]);
  /** o: {low, plate, dark (rolls without its own shadow)} */
  return function make(color = '#eef1f3', o = {}){
    const g = new THREE.Group(); K.markDyn(g); const S = build(o), mats = {body:paint(color), glass:M.glass(), trim:M.trim(), gap:M.gap(), red:M.red(), white:M.white(), amber:M.amber(), chrome:M.chrome(), under:M.gap()}, wheels = [], W = wheelGeo(!!o.low);
    for(const [k, geo] of Object.entries(S)) add(geo, mats[k], 0, 0, 0, g, k === 'body' || k === 'under').receiveShadow = false;
    for(const a of AXLES) for(const s of [-1, 1]){ const h = new THREE.Group(); h.position.set(a, R, s*.775); h.rotation.x = s*Math.PI/2; g.add(h); const w = new THREE.Group(); h.add(w); add(W.t, M.rub(), 0, 0, 0, w, true); add(W.r, M.alloy(), 0, 0, 0, w); add(W.d, std('#5a6066', .5, .6), 0, 0, 0, w); wheels.push({s, w}); }
    if(!o.low) for(const e of [-1, 1]){ const p = add(new THREE.PlaneGeometry(.5, .108), new THREE.MeshStandardMaterial({map:plate(o.plate || '37허 2841'), roughness:.45}), e*(e < 0 ? 2.045 : 2.135), e < 0 ? .745 : .45, 0, g); p.rotation.y = e*Math.PI/2; }
    g.userData.roll = d => { for(const {s, w} of wheels) w.rotation.y -= s*d/R; }; g.userData.wheels = [];
    return g;
  };
}
