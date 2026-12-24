// Namsan for the photo look: the wooded hill with its cable, two real stations, the tower with its decks and mast, the eight-sided
// pavilion with an upturned tiled roof, fences and steel trees full of padlocks, and Seoul down to the river and the hills beyond.
// Same places to walk as the plain ones. `ground` is the harbour kit's sheet of woods, `spire` the small far tower of the town kit.
export function summitKit({THREE, add, box, ubox, PBR, std, glowC, canvasTex, persistTex, keepMats, markDyn, noise, KO, tree, pine, STEEL, DARK, GLASS, GLASS_TINT, batch, ground, spire, root}){
  const M = {}, once = (k, make) => M[k] || (M[k] = make()), kept = m => { keepMats.add(m); return m; };
  const V = (x, y, z) => new THREE.Vector3(x, y, z), clamp = (v, a, b) => Math.min(b, Math.max(a, v)), ease = t => { t = clamp(t, 0, 1); return t*t*(3 - 2*t); };
  const hash = i => { const s = Math.sin(i*91.7 + 47.3)*43758.5453; return s - Math.floor(s); };
  const tex = (key, w, h, fn, wrap) => once(key, () => { const t = canvasTex(w, h, fn); t.anisotropy = 8; if(wrap) t.wrapS = t.wrapT = THREE.RepeatWrapping; persistTex.add(t); return t; });
  const group = (x, y, z, ry = 0) => { const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.y = ry; root().add(g); return g; };
  const beam = (b, a, c, r, n = 5) => { const len = a.distanceTo(c), g = new THREE.CylinderGeometry(r, r, len, n); g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), c.clone().sub(a).normalize())); g.translate((a.x + c.x)/2, (a.y + c.y)/2, (a.z + c.z)/2); b.geo(g); };
  const cyl = (b, r0, r1, h, x, y, z, n = 16) => { const g = new THREE.CylinderGeometry(r0, r1, h, n); g.translate(x, y, z); b.geo(g); };
  const mesh = (pos, uv, idx) => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals(); return g; };
  const white = () => std('#eef0ee', .45), pale = () => PBR('concrete', 3, {color:'#efece4'}), slate = () => std('#3a4148', .5, .3);
  const far = (m, half) => { m.userData.noOcc = m.userData.keep = true; if(half !== undefined) m.userData.half = half; m.receiveShadow = false; return m; };

  /* ---------- the hill ---------- */
  /** the slope above the lower station, with the tower far up on it */
  function slope(){
    const high = (x, z) => { const out = Math.max(Math.abs(x) - 10.5, -13 - z); if(out <= 0) return -5.6; const up = Math.max(0, -14 - z), dome = Math.exp(-Math.pow(Math.abs(x - 14)/95, 2.2)); return -1.2 + Math.min(out*.55, 3.5) + dome*66*ease(up/118)*(.86 + noise(x*.03 + 60, z*.03 + 60, 256)*.3); };
    far(ground(-150, 150, -150, 11, 2.7, high, -1000), 0); spire(26, high(26, -128) - 2, -118).traverse(o => { o.userData.half = 0; });
    for(let i = 0; i < 12; i++){ const s = i % 2 ? 1 : -1, x = s*(12.5 + hash(i)*13), z = -24 + hash(i + 30)*32, y = high(x, z); if(i % 3) tree(x, z, {h:6 + hash(i + 9)*3, kind:'zelkova'}).position.y = y - .4; else pine(x, z, 7 + hash(i + 9)*2, i).position.y = y - .4; }   // real trees where the player is close
    return high;
  }
  /** the summit from outside the railings: woods falling away on every side */
  function crown(T){
    const high = (x, z) => { const out = Math.hypot(Math.max(0, Math.abs(x) - 22), Math.max(0, z - T - 30, T - 44 - z)); return out <= 0 ? -6 : -6.4 - 86*ease(out/150)*(.9 + noise(x*.03 + 60, z*.03 + 60, 256)*.2) - out*.12; };
    far(ground(-190, 190, T - 200, T + 190, 4, high, -1000), 1);
    for(let i = 0; i < 12; i++){ const a = i % 4, u = hash(i)*2 - 1, x = a === 0 ? -26 - hash(i + 5)*9 : a === 1 ? 25 + hash(i + 5)*9 : u*24, z = T + (a === 2 ? 37 + hash(i + 5)*7 : a === 3 ? -50 - hash(i + 5)*8 : u*30); (i % 3 ? tree(x, z, {h:6 + hash(i + 9)*2, kind:'zelkova'}) : pine(x, z, 7, i)).position.y = high(x, z) - (a === 0 ? 3.5 : 1.5); }
    return high;
  }
  /** cables from a station over a pylon: points [x, y, z] */
  function cable(list, half){ const b = batch(); for(const s of [-1, 1]) for(let i = 1; i < list.length; i++){ let last = null; for(let k = 0; k <= 10; k++){ const u = k/10, a = list[i - 1], c = list[i], p = V(a[0] + (c[0] - a[0])*u + s*1.5, a[1] + (c[1] - a[1])*u - Math.sin(u*Math.PI)*2, a[2] + (c[2] - a[2])*u); if(last) beam(b, last, p, .045, 4); last = p; } } far(b.end(DARK, undefined, false), half);
    const p = batch(); for(const [x, y, z] of list.slice(1, -1)){ for(const s of [-1, 1]) for(const q of [-1, 1]) beam(p, V(x + s*2.2, y - 17, z + q*1.6), V(x + s*.7, y + .4, z + q*.4), .16, 6); for(let k = 0; k < 5; k++){ const w = 2.2 - k*.32, yy = y - 16 + k*3.6; p.box(w*2, .14, .14, x, yy, z + 1.4 - k*.22); p.box(w*2, .14, .14, x, yy, z - 1.4 + k*.22); } p.box(5.4, .35, .6, x, y + .2, z); } const m = p.end(white(), undefined, false); if(m) far(m, half); }

  /* ---------- cable car ---------- */
  /** the cabin: rounded ends, a belt of windows, a red line, benches inside, the arm up to the running gear */
  function cabin(){
    const g = new THREE.Group(), shape = (w, h, r) => { const s = new THREE.Shape(); s.moveTo(-w/2 + r, 0); s.lineTo(w/2 - r, 0); s.quadraticCurveTo(w/2, 0, w/2, r); s.lineTo(w/2 - .1, h - r); s.quadraticCurveTo(w/2 - .12, h, w/2 - r - .1, h); s.lineTo(-w/2 + r + .1, h); s.quadraticCurveTo(-w/2 + .12, h, -w/2 + .1, h - r); s.lineTo(-w/2, r); s.quadraticCurveTo(-w/2, 0, -w/2 + r, 0); return s; };
    const slab = (w, l, y, h, bevel = .1) => { const s = new THREE.Shape(), a = w/2, b = l/2, r = .45; s.moveTo(-a + r, -b); s.lineTo(a - r, -b); s.quadraticCurveTo(a, -b, a, -b + r); s.lineTo(a, b - r); s.quadraticCurveTo(a, b, a - r, b); s.lineTo(-a + r, b); s.quadraticCurveTo(-a, b, -a, b - r); s.lineTo(-a, -b + r); s.quadraticCurveTo(-a, -b, -a + r, -b); const q = new THREE.ExtrudeGeometry(s, {depth:h, bevelEnabled:bevel > 0, bevelSize:bevel, bevelThickness:bevel, bevelSegments:2, curveSegments:6}); q.rotateX(-Math.PI/2); q.translate(0, y, 0); return q; };
    const shell = batch(), dark = batch(), red = batch(); shell.geo(slab(2.4, 3.2, .3, .72)); shell.geo(slab(2.4, 3.2, 2.32, .16)); red.geo(slab(2.62, 3.42, .98, .12, 0));
    for(const [x, z] of [[-1.24, -1.22], [1.24, -1.22], [-1.24, 1.22], [1.24, 1.22], [-1.24, 0], [1.24, 0], [0, -1.64], [0, 1.64]]) dark.box(.07, 1.3, .07, x, 1.72, z); dark.box(2.1, .06, .4, 0, .95, 1.25); dark.box(2.1, .06, .4, 0, .95, -1.25);
    dark.box(.16, 1.5, .3, 0, 3.25, 0); dark.box(.34, .3, 2.2, 0, 4.02, 0); for(const z of [-.85, -.3, .3, .85]){ const w = new THREE.CylinderGeometry(.2, .2, .14, 14); w.rotateZ(Math.PI/2); w.translate(.24, 4.12, z); dark.geo(w); } dark.box(.5, .1, 1.3, 0, 2.6, 0);
    shell.end(std('#f2f4f4', .25, .1), g); red.end(std('#c8352c', .3, .1), g); dark.end(slate(), g); const w = add(slab(2.46, 3.26, 1.08, 1.24, 0), GLASS_TINT, 0, 0, 0, g); w.userData.noOcc = true; add(slab(1.9, 2.6, 2.28, .04, 0), glowC('#fff0d2', 1.4), 0, 0, 0, g); return g;
  }
  /** a station around a docked cabin, open towards +z (turn it for the other end): z is the front of the two side wings */
  function station(x, z, ry, name, sub){
    const g = group(x, 0, z, ry), w = pale();
    for(const s of [-1, 1]){ add(ubox(6.2, 4.7, 3.4), w, s*5.7, 2.35, -1.7, g, true); }
    const glass = batch(), fr = batch(), st = batch(), ro = batch(); add(box(4.6, 4.4, .1), std('#23282d', .9), 0, 2.2, -3.3, g);
    for(const s of [-1, 1]){ glass.box(4.6, 2.3, .06, s*5.7, 1.85, .02); for(let i = 0; i <= 4; i++) fr.box(.08, 2.4, .12, s*5.7 - 2.3 + i*1.15, 1.85, .05); for(const y of [.68, 2.35, 3.02]) fr.box(4.7, .08, .12, s*5.7, y, .05); st.box(6.3, .5, .12, s*5.7, .25, .05); st.box(.55, 5.1, .55, s*3.05, 2.55, 3.1); }
    glass.end(once('waiting', () => kept(new THREE.MeshStandardMaterial({map:tex('waiting', 512, 256, room), emissive:'#ffffff', emissiveMap:tex('waiting', 512, 256, room), emissiveIntensity:.55, roughness:.12, metalness:.1}))), g, false); fr.end(slate(), g); st.end(PBR('granite', 1.6, {color:'#d5d0c6'}), g);
    ro.box(18.4, .5, 7.6, 0, 5.2, .2); ro.box(17.4, 2.6, 3, 0, 6.6, -1.8); ro.end(white(), g); const sl = batch(); for(let i = 0; i < 40; i++) sl.box(.12, .1, 6.9, -8.8 + i*.45, 4.9, .3); sl.end(PBR('wood', 1.2, {color:'#c9a071'}), g, false); const edge = batch(); edge.box(18.5, .1, .06, 0, 5.02, 4.02); edge.end(std('#c8352c', .4), g, false);
    for(const s of [-1, 1]) add(box(4.4, .05, .3), glowC('#fff0d4', 1.7), s*5.6, 4.85, 1.6, g);
    const wheel = new THREE.TorusGeometry(1.5, .1, 8, 32); wheel.rotateX(Math.PI/2); add(wheel, slate(), 0, 4.55, -1.6, g);
    letters(g, name, sub, 9.6, 1.5, 0, 6.35, 3.7); return g;
  }
  /* what is seen through a lit window: benches, a counter, posters */
  function room(g, w, h){ const q = g.createLinearGradient(0, 0, 0, h); q.addColorStop(0, '#fff2d8'); q.addColorStop(.6, '#dcbf96'); q.addColorStop(1, '#7c6a57'); g.fillStyle = q; g.fillRect(0, 0, w, h); g.fillStyle = '#fffbe9'; for(let i = 0; i < 4; i++) g.fillRect(30 + i*126, 14, 78, 7); for(let i = 0; i < 5; i++){ g.fillStyle = ['#b9483d', '#4a7b8c', '#d9a441', '#5d7f56', '#8b6aa0'][i]; g.fillRect(36 + i*98, 56, 46, 64); g.fillStyle = 'rgba(255,255,255,.7)'; g.fillRect(42 + i*98, 64, 34, 22); } g.fillStyle = '#6b4a31'; g.fillRect(0, 176, w, 14); g.fillStyle = '#4a3424'; for(let i = 0; i < 9; i++) g.fillRect(16 + i*60, 190, 8, 50); }
  /** raised sign: white letters on a dark board with a light edge */
  function letters(g, ko, sub, w, h, x, y, z, bg = '#a72a23'){
    const t = tex('sign' + ko + bg, 1024, Math.round(1024*h/w), (c, W, H) => { c.fillStyle = bg; c.fillRect(0, 0, W, H); c.textAlign = 'center'; c.fillStyle = '#fff'; let s = H*.56; do c.font = `900 ${s}px ${KO}`; while(c.measureText(ko).width > W*.9 && --s > 10); c.fillText(ko, W/2, H*.6); s = H*.2; do c.font = `700 ${s}px ${KO}`; while(c.measureText(sub).width > W*.9 && --s > 8); c.fillStyle = '#ffe9dc'; c.fillText(sub, W/2, H*.87); });
    add(box(w + .16, h + .16, .16), slate(), x, y, z, g); const m = new THREE.MeshBasicMaterial({map:t}); m.color.setScalar(1.05); const f = add(new THREE.PlaneGeometry(w, h), m, x, y, z + .09, g); f.userData.noOcc = true; return f;
  }
  /** the ticket office: the clerk stands inside; the window looks to −x */
  function tickets(x, z){
    const g = group(x, 0, z), wall = batch(), fr = batch(), top = batch(); wall.box(3.2, .95, 3, 0, .48, 0); wall.box(.14, 2.7, 3, 1.53, 1.35, 0); for(const s of [-1, 1]) wall.box(3.2, 2.7, .12, 0, 1.35, s*1.44); wall.end(pale(), g); add(box(.08, 1.5, 2.6), glowC('#ffe6bd', .75), 1.42, 1.8, 0, g);
    const gl = add(box(.05, 1.6, 2.7), GLASS, -1.58, 1.78, 0, g); gl.userData.noOcc = true; for(const q of [-1.38, -.46, .46, 1.38]) fr.box(.09, 1.75, .07, -1.6, 1.8, q); fr.box(.42, .06, 2.9, -1.72, .98, 0); fr.box(.1, .08, 2.9, -1.6, 2.62, 0); fr.end(slate(), g); top.box(4.2, .22, 3.8, -.25, 2.84, 0); top.end(white(), g); add(box(.3, .04, 2.6), glowC('#fff2d8', 1.8), -1.85, 2.7, 0, g);
  }
  /** walls of stone along the sides of the square, with a rail on top */
  function terrace(list, half){ const s = batch(), c = batch(), r = batch(); for(const [x, z, w, d] of list){ s.box(w, 1.1, d, x, .55, z); c.box(w + .14, .12, d + .14, x, 1.16, z); const n = Math.max(1, Math.round(Math.max(w, d)/2)); for(let i = 0; i <= n; i++) r.box(.06, .8, .06, x + (w > d ? (i/n - .5)*(w - .2) : 0), 1.6, z + (w > d ? 0 : (i/n - .5)*(d - .2))); r.box(w > d ? w : .05, .05, w > d ? .05 : d, x, 2, z); } for(const m of [s.end(PBR('granite', 1.3, {color:'#b9b1a3'})), c.end(PBR('granite', 2, {color:'#dcd6ca'})), r.end(slate())]) far(m, half); }

  /* ---------- the square on top ---------- */
  /** the floor of the square and the wall it stands on */
  function square(T){ for(const [w, d, x, z] of [[41.4, 54.4, -.45, 1.8], [18, 17, 0, -33.8]]){ const m = add(ubox(w, 6, d), PBR('concrete', 3, {color:'#cfc8bb'}), x, -3.03, T + z); m.userData.noOcc = true; const f = add(ubox(w, .03, d), PBR('pavers', 6, {color:'#c2bbb0'}), x, -.015, T + z); f.userData.noOcc = true; } }
  /** open railings: [x0, z0, x1, z1] */
  function rails(T, list){ const g = group(0, 0, T), p = batch(), r = batch(), h = batch(); for(const [x0, z0, x1, z1] of list){ const n = Math.max(1, Math.round(Math.hypot(x1 - x0, z1 - z0)/1.9)); for(let i = 0; i <= n; i++){ const x = x0 + (x1 - x0)*i/n, z = z0 + (z1 - z0)*i/n; p.box(.07, 1.12, .07, x, .56, z); p.box(.2, .04, .2, x, .02, z); } for(let k = 0; k < 6; k++) beam(r, V(x0, .2 + k*.15, z0), V(x1, .2 + k*.15, z1), .012); beam(h, V(x0, 1.14, z0), V(x1, 1.14, z1), .045, 8); } p.end(slate(), g); r.end(STEEL, g, false); h.end(PBR('wood', 1.2, {color:'#9a6c45'}), g); }
  function deck(T, x, z, w, d){ const g = group(x, 0, T + z), m = add(ubox(w, .05, d), PBR('wood', 1.6, {color:'#b98d64'}), 0, .012, 0, g); m.receiveShadow = true; m.userData.noOcc = true; }
  const LOCKS = ['#d8362f', '#f3c12d', '#2f78c9', '#3b9a55', '#ee8fb0', '#f4f1ea', '#e9842c', '#8755a8', '#c9a14a', '#b9bec4', '#b9bec4', '#c9a14a'];
  const padlock = () => once('lock', () => { const b = batch(), s = new THREE.TorusGeometry(.032, .009, 4, 6, Math.PI); b.geo(new THREE.BoxGeometry(.1, .085, .035)); s.translate(0, .042, 0); b.geo(s); const m = b.end(DARK, new THREE.Group(), false); return m.geometry; });
  function locks(list){ // [x, y, z, turn, size]
    const m = new THREE.InstancedMesh(padlock().clone(), new THREE.MeshStandardMaterial({roughness:.35, metalness:.35}), list.length), q = new THREE.Quaternion(), e = new THREE.Euler(), t = new THREE.Matrix4(), c = new THREE.Color();
    list.forEach(([x, y, z, ry, s], i) => { e.set((hash(i + 3) - .5)*.5, ry + (hash(i + 5) - .5)*.7, (hash(i) - .5)*.9); m.setMatrixAt(i, t.compose(V(x, y, z), q.setFromEuler(e), V(s, s, s))); m.setColorAt(i, c.set(LOCKS[hash(i + 77)*LOCKS.length | 0])); }); m.computeBoundingSphere(); markDyn(m); m.userData.noOcc = true; m.receiveShadow = true; root().add(m); return m;
  }
  /** the fence of love: wire mesh between posts, locks three deep. x = the fence, along z */
  function lockFence(T, x, z0, z1, n){
    const g = group(x, 0, T), p = batch(); for(let z = z0; z <= z1 + .01; z += 2){ p.box(.09, 1.62, .09, .06, .81, z); } for(const y of [.12, .86, 1.6]) p.box(.05, .05, z1 - z0, .06, y, (z0 + z1)/2); p.end(slate(), g);
    const t = tex('wire', 128, 128, (c, w) => { c.clearRect(0, 0, w, w); c.strokeStyle = '#8b9196'; c.lineWidth = 7; c.beginPath(); c.moveTo(0, 0); c.lineTo(w, w); c.moveTo(w, 0); c.lineTo(0, w); c.stroke(); }, true), wm = once('wireM', () => kept(new THREE.MeshStandardMaterial({map:t, alphaTest:.4, side:THREE.DoubleSide, roughness:.4, metalness:.5}))), pl = new THREE.PlaneGeometry(z1 - z0, 1.5), uv = pl.attributes.uv; for(let i = 0; i < 4; i++) uv.setXY(i, uv.getX(i)*(z1 - z0)/.16, uv.getY(i)*1.5/.16); const w = add(pl, wm, .06, .86, (z0 + z1)/2, g); w.rotation.y = -Math.PI/2; w.userData.noOcc = w.userData.keep = true;
    locks(Array.from({length:n}, (_, i) => { const u = hash(i*3 + 1), k = Math.pow(hash(i*3 + 2), .8), thick = .4 + .6*noise(u*30 + 60, 61, 256); return [x + .04 - hash(i*7)*.13*thick, .16 + k*1.4, T + z0 + u*(z1 - z0), -Math.PI/2, .85 + hash(i*5)*.75]; }));
  }
  /** a steel tree covered with locks */
  function lockTree(T, x, z, seed){
    const g = group(x, 0, T + z), b = batch(), list = []; cyl(b, .05, .09, 3.3, 0, 1.65, 0, 10); const R = y => .72*Math.pow(1 - y/3.3, .75) + .05;
    for(let k = 0; k < 9; k++){ const y = .45 + k*.32, r = new THREE.TorusGeometry(R(y), .016, 5, 24); r.rotateX(Math.PI/2); r.translate(0, y, 0); b.geo(r); for(let a = 0; a < 3; a++){ const s = new THREE.BoxGeometry(R(y)*2, .02, .02); s.rotateY(a*Math.PI/3 + k*.3); s.translate(0, y, 0); b.geo(s); } } b.box(.9, .06, .9, 0, .03, 0); b.end(slate(), g);
    for(let i = 0; i < 420; i++){ const k = hash(i + seed)*9 | 0, y = .45 + k*.32, a = hash(i*3 + seed)*6.283, r = R(y) + .02 + hash(i*5)*.05; list.push([x + Math.cos(a)*r, y - .05 - hash(i + 40)*.17, T + z + Math.sin(a)*r, -a + Math.PI/2, .9 + hash(i*11)*.7]); } locks(list);
  }
  /** the box the keys go into */
  function keyBox(T, x, z, face){ const g = group(x, 0, T + z), b = batch(); b.box(.46, .8, .46, 0, .5, 0); b.end(std('#2f6f74', .35, .3), g); const s = batch(); s.box(.52, .1, .52, 0, .95, 0); s.box(.4, .1, .4, 0, .05, 0); s.box(.02, .03, .26, -.24, .82, 0); s.end(slate(), g); face(g); }
  /** the lock shop: a timber kiosk, its counter towards −z */
  function kiosk(T, x, z, sign){
    const g = group(x, 0, T + z), w = batch(), d = batch(), r = batch(); w.box(3, 1.02, .16, 0, .51, -1.1); for(const s of [-1, 1]) w.box(.12, 2.55, 2.3, s*1.44, 1.28, 0); w.box(3, 2.55, .12, 0, 1.28, 1.14); w.end(PBR('wood', 1.4, {color:'#b98a5c'}), g); d.box(3.2, .07, .62, 0, 1.05, -1.25); for(const y of [1.35, 1.75, 2.15]) d.box(2.7, .04, .28, 0, y, .98); d.end(PBR('wood', 1.2, {color:'#6b4630'}), g); r.box(3.5, .14, 2.9, 0, 2.62, 0); r.end(slate(), g);
    const n = 24, pos = [], uv = [], idx = []; for(let j = 0; j < 3; j++) for(let i = 0; i <= n; i++){ const u = i/n; pos.push((u - .5)*3.5, [2.56, 2.2, 2.0][j] - (j === 2 ? Math.abs(Math.sin(u*Math.PI*8))*.07 : 0), [-1.4, -2.15, -2.17][j]); uv.push(u*3, j/2); } for(let j = 0; j < 2; j++) for(let i = 0; i < n; i++){ const a = j*(n + 1) + i; idx.push(a, a + 1, a + n + 1, a + 1, a + n + 2, a + n + 1); }
    const t = tex('kioskCloth', 64, 32, c => { c.fillStyle = '#d9688d'; c.fillRect(0, 0, 32, 32); c.fillStyle = '#fbf3ee'; c.fillRect(32, 0, 32, 32); }, true), aw = add(mesh(pos, uv, idx), once('kioskM', () => kept(new THREE.MeshStandardMaterial({map:t, roughness:.85, side:THREE.DoubleSide}))), 0, 0, 0, g, true); aw.userData.noOcc = aw.userData.keep = true; add(box(2.6, .05, .2), glowC('#ffe2b0', 1.8), 0, 2.5, -.2, g);
    const list = []; for(let k = 0; k < 3; k++) for(let i = 0; i < 17; i++) list.push([x - 1.25 + i*.156, 1.42 + k*.4, T + z + .92, Math.PI, 1.25]); for(let i = 0; i < 14; i++) list.push([x - 1.2 + i*.185, 1.13, T + z - 1.32, Math.PI, 1.2]); locks(list); sign(g);
  }

  /* ---------- the pavilion ---------- */
  function pavilion(T, x, z, sign){
    const g = group(x, 0, T + z), st = batch(), red = batch(), grn = batch(), A = i => (i + .5)/8*Math.PI*2, oct = (b, r, h, y) => { const q = new THREE.CylinderGeometry(r, r, h, 8, 1); const u = q.attributes.uv, n = q.attributes.normal, p = q.attributes.position; for(let i = 0; i < u.count; i++) if(n.getY(i) > .5) u.setXY(i, p.getX(i), p.getZ(i)); else u.setXY(i, u.getX(i)*r*6.1, u.getY(i)*h); q.rotateY(Math.PI/8); q.translate(0, y, 0); b.geo(q); };
    const top = batch(); oct(st, 4.7, .3, .15); oct(st, 4.35, .3, .45); st.end(PBR('granite', 1.6, {color:'#cfc8bb'}), g); oct(top, 4.15, .04, .62); top.end(PBR('granite', 2.4, {color:'#b8ae9e'}), g);
    const P = (i, r, y) => V(Math.cos(A(i))*r, y, Math.sin(A(i))*r); for(let i = 0; i < 8; i++){ cyl(red, .19, .21, 3.1, P(i, 3.65, 0).x, 2.2, P(i, 3.65, 0).z, 18); const a = P(i, 3.65, 0), c = P(i + 1, 3.65, 0), m = a.clone().add(c).multiplyScalar(.5), len = a.distanceTo(c), ry = -Math.atan2(c.z - a.z, c.x - a.x), put = (b, w, h, d, y) => { const q = new THREE.BoxGeometry(w, h, d); q.rotateY(ry); q.translate(m.x, y, m.z); b.geo(q); };
      put(grn, len, .34, .2, 3.62); put(grn, len, .16, .3, 4.36); if(i !== 1 && i !== 5){ put(red, len - .3, .08, .1, 1.35); put(red, len - .3, .07, .08, .85); for(let k = 1; k < 9; k++){ const q = new THREE.BoxGeometry(.05, .5, .05), o = a.clone().lerp(c, k/9); q.translate(o.x, 1.1, o.z); red.geo(q); } }
      /* brackets on the beam, painted */ const paint = batch(); const q = new THREE.PlaneGeometry(len, .56); q.rotateY(ry + (m.dot(V(Math.sin(ry), 0, Math.cos(ry))) > 0 ? 0 : Math.PI)); const o = m.clone().multiplyScalar(1.035); q.translate(o.x, 4.02, o.z); paint.geo(q); paint.end(once('dan', () => kept(new THREE.MeshStandardMaterial({map:tex('dan', 512, 96, dancheong), roughness:.75}))), g, false).userData.keep = true; }
    red.end(std('#9c2f22', .5), g); grn.end(std('#2e6f5c', .65), g);
    /* the roof: eight faces, hollow towards the edge, corners lifted */
    const R0 = 5.9, H = 2.5, at = (i, u, v) => { const a = P(i, 1, 0), c = P(i + 1, 1, 0), d = a.lerp(c, u), r = R0*v, k = Math.pow(Math.abs(u - .5)*2, 2.6)*Math.pow(v, 4); return V(d.x*r*(1 + k*.05), 4.42 + H*Math.pow(1 - v, 1.45) + k*.5, d.z*r*(1 + k*.05)); };
    const roof = batch(), under = batch(), hip = batch(), nu = 10, nv = 9; for(let i = 0; i < 8; i++){ const sheet = (low, flip) => { const pos = [], uv = [], idx = []; for(let b = 0; b <= nv; b++) for(let a = 0; a <= nu; a++){ const v = .04 + .96*b/nv, p = at(i, a/nu, v); pos.push(p.x, p.y - low*(.35 + .65*v), p.z); uv.push((a/nu - .5)*v*4.5/1.5, -v*6.4/1.5); } for(let b = 0; b < nv; b++) for(let a = 0; a < nu; a++){ const k = b*(nu + 1) + a, f = [k, k + 1, k + nu + 1, k + 1, k + nu + 2, k + nu + 1]; idx.push(...(flip ? f.reverse() : f)); } return mesh(pos, uv, idx); }; roof.geo(sheet(0)); under.geo(sheet(.2, true));
      for(let b = 0; b < nv; b++){ const p = at(i, 0, .04 + .96*b/nv), q = at(i, 0, .04 + .96*(b + 1)/nv); p.y += .07; q.y += .07; beam(hip, p, q, .12, 7); } for(let a = 0; a < nu; a++){ const p = at(i, a/nu, 1), q = at(i, (a + 1)/nu, 1); p.y -= .09; q.y -= .09; beam(hip, p, q, .1, 6); } }
    const tile = PBR('giwa', 1.5, {color:'#ffffff'}); const rm = roof.end(tile, g); rm.userData.noOcc = true; under.end(std('#7f4a33', .8), g, false); hip.end(std('#4a4f55', .8), g);
    const raft = batch(); for(let i = 0; i < 8; i++) for(let a = 0; a < 7; a++){ const p = at(i, (a + .5)/7, .62), q = at(i, (a + .5)/7, .985); p.y = Math.min(p.y - .3, 4.62); q.y -= .27; beam(raft, p, q, .055, 6); } raft.end(std('#2e6f5c', .65), g, false);
    const f = batch(); f.geo(new THREE.LatheGeometry([[.001, 1.05], [.07, .95], [.1, .8], [.25, .62], [.29, .42], [.2, .25], [.34, .16], [.4, 0]].reverse().map(([r, y]) => new THREE.Vector2(r, y + 4.3 + H)), 20)); f.end(PBR('granite', 1, {color:'#c9c3b6'}), g); sign(g);
  }
  function dancheong(c, w, h){ c.fillStyle = '#2b6e5e'; c.fillRect(0, 0, w, h); for(let i = 0; i < 8; i++){ const x = i*64 + 32; c.fillStyle = '#9c2f22'; c.fillRect(x - 25, 10, 50, h - 20); c.fillStyle = '#e4c260'; c.fillRect(x - 21, 14, 42, 5); c.fillStyle = '#2d5a8f'; c.beginPath(); c.arc(x, 56, 19, 0, 7); c.fill(); for(let k = 0; k < 8; k++){ c.fillStyle = k % 2 ? '#f3e9d4' : '#e8a03b'; c.beginPath(); c.arc(x + Math.cos(k*.785)*11, 56 + Math.sin(k*.785)*11, 6, 0, 7); c.fill(); } c.fillStyle = '#b03a2a'; c.beginPath(); c.arc(x, 56, 6, 0, 7); c.fill(); } c.fillStyle = '#f3e9d4'; c.fillRect(0, 0, w, 4); c.fillRect(0, h - 4, w, 4); }

  /* ---------- the tower ---------- */
  function seoulTower(T){
    const g = group(0, 0, T - 36), S = 48, lathe = (pts, m, cast) => { const l = add(new THREE.LatheGeometry(pts.map(([r, y]) => new THREE.Vector2(r, y)), S), m, 0, 0, 0, g, cast); l.userData.noOcc = true; l.receiveShadow = true; return l; };
    /* the shaft, washed with light from below as the evening comes */
    const wash = tex('wash', 8, 256, (c, w, h) => { const q = c.createLinearGradient(0, h, 0, 0); q.addColorStop(0, '#5ab4d8'); q.addColorStop(.25, '#2c6f92'); q.addColorStop(.7, '#12303f'); q.addColorStop(1, '#2a6480'); c.fillStyle = q; c.fillRect(0, 0, w, h); });
    lathe([[4.5, 0], [4.05, 8], [3.6, 24], [3.35, 48], [3.3, 67]], once('shaft', () => kept(new THREE.MeshStandardMaterial({color:'#e9e6df', roughness:.7, emissive:'#ffffff', emissiveMap:wash, emissiveIntensity:.42}))), true);
    const rib = batch(); for(let i = 0; i < 12; i++){ const a = i/12*Math.PI*2; beam(rib, V(Math.cos(a)*4.1, 7, Math.sin(a)*4.1), V(Math.cos(a)*3.36, 66.5, Math.sin(a)*3.36), .16, 5); } for(let y = 12; y < 66; y += 6){ const r = new THREE.TorusGeometry(4 - (y - 8)*.0118, .05, 5, S); r.rotateX(Math.PI/2); r.translate(0, y, 0); rib.geo(r); } rib.end(std('#dcd8d0', .7), g, false);
    const shell = white(), metal = std('#b9c0c6', .3, .6), lit = kept(new THREE.MeshStandardMaterial({color:'#20303c', roughness:.08, metalness:.4, emissive:'#ffffff', emissiveMap:tex('deckGlass', 1024, 64, (c, w, h) => { c.fillStyle = '#0b1218'; c.fillRect(0, 0, w, h); for(let i = 0; i < 64; i++){ c.fillStyle = `rgba(255,${190 + hash(i)*50 | 0},${120 + hash(i + 9)*70 | 0},${.35 + hash(i + 3)*.6})`; c.fillRect(i*16 + 1, 8, 13, h - 14); } }), emissiveIntensity:.85}));
    lathe([[3.3, 66], [3.9, 67], [6.4, 69.6], [7.5, 70.6], [7.7, 71]], metal); lathe([[7.75, 71], [7.75, 71.7], [7.55, 71.8]], shell); lathe([[7.45, 71.8], [7.45, 73.8]], lit); lathe([[7.55, 73.8], [7.9, 74], [7.9, 74.7], [7.55, 74.9]], shell); lathe([[7.45, 74.9], [7.45, 76.9]], lit); lathe([[7.55, 76.9], [7.8, 77.1], [7.8, 77.7], [6.7, 78.4]], shell); lathe([[6.4, 78.4], [6.4, 80.2]], lit); lathe([[6.5, 80.2], [6.8, 80.4], [6.6, 81], [4.2, 82.4], [2.4, 83], [2.2, 86], [1.7, 87]], shell);
    const mul = batch(); for(const [r, y, h, n] of [[7.5, 72.8, 2, 40], [7.5, 75.9, 2, 40], [6.44, 79.3, 1.8, 32]]) for(let i = 0; i < n; i++){ const a = i/n*Math.PI*2, b = new THREE.BoxGeometry(.09, h, .12); b.rotateY(-a); b.translate(Math.cos(a)*r, y, Math.sin(a)*r); mul.geo(b); } mul.end(slate(), g, false);
    /* the mast: lattice in red and white, dishes, a warning light */
    const rw = [batch(), batch()], W = y => 1.35 - (y - 87)*.028; for(let k = 0; k < 9; k++){ const b = rw[k % 2], y0 = 87 + k*3.6, y1 = y0 + 3.6; for(const s of [-1, 1]) for(const q of [-1, 1]){ beam(b, V(s*W(y0), y0, q*W(y0)), V(s*W(y1), y1, q*W(y1)), .1, 5); } for(const [a, c] of [[[-1, -1], [1, -1]], [[1, -1], [1, 1]], [[1, 1], [-1, 1]], [[-1, 1], [-1, -1]]]){ beam(b, V(a[0]*W(y0), y0, a[1]*W(y0)), V(c[0]*W(y1), y1, c[1]*W(y1)), .055, 4); beam(b, V(c[0]*W(y0), y0, c[1]*W(y0)), V(a[0]*W(y1), y1, a[1]*W(y1)), .055, 4); beam(b, V(a[0]*W(y1), y1, a[1]*W(y1)), V(c[0]*W(y1), y1, c[1]*W(y1)), .07, 4); } } cyl(rw[0], .12, .34, 5, 0, 121.9, 0, 10); rw[0].end(std('#c9402f', .55), g, false); rw[1].end(std('#f1f0ec', .55), g, false);
    const dish = batch(); for(let i = 0; i < 6; i++){ const a = i*1.05, d = new THREE.CylinderGeometry(.62, .5, .3, 18); d.rotateX(Math.PI/2); d.rotateY(-a + Math.PI/2); d.translate(Math.cos(a)*2.5, 84.2 + (i % 3)*.9, Math.sin(a)*2.5); dish.geo(d); } dish.end(white(), g, false); add(new THREE.SphereGeometry(.42, 12, 8), glowC('#ff4a38', 2.4), 0, 124.6, 0, g);
    return g;
  }
  /** the building at its foot: two storeys of glass between stone, a terrace on the roof. Its front stands at z = T − 26 */
  function foot(T, sign){
    const g = group(0, 0, T - 31), st = batch(), fr = batch(), sl = batch(), gl = batch(); add(ubox(15.6, 6.2, 9.6), pale(), 0, 3.1, -.1, g, true);
    for(const x of [-7.7, -4.6, 4.6, 7.7]) st.box(.7, 6.3, .5, x, 3.15, 4.85); st.box(16.2, .5, 10.3, 0, 6.35, 0); st.box(16.1, .45, .5, 0, 3.05, 4.86); st.end(PBR('granite', 1.8, {color:'#d6cfc3'}), g); for(const [x, w, y, h] of [[-6.15, 2.4, 1.42, 2.7], [6.15, 2.4, 1.42, 2.7], [0, 8.5, 1.42, 2.7], [-6.15, 2.4, 4.68, 2.7], [6.15, 2.4, 4.68, 2.7]]){ gl.box(w, h, .05, x, y, 4.74); const n = Math.round(w/1.2); for(let i = 0; i <= n; i++) fr.box(.07, h, .14, x - w/2 + i*w/n, y, 4.8); fr.box(w, .07, .14, x, y + h*.24, 4.8); }
    gl.end(M.waiting || std('#ffe0b0', .3), g, false); fr.end(slate(), g); sl.box(9.4, .18, 2, 0, 3.2, 5.7); sl.end(slate(), g); add(box(8.6, .04, .24), glowC('#fff0d4', 1.8), 0, 3.09, 6.3, g);
    const r = batch(); for(let x = -7.8; x <= 7.81; x += 1.3) r.box(.05, 1, .05, x, 7.1, 4.9); r.box(15.7, .06, .06, 0, 7.6, 4.9); r.box(15.7, .04, .04, 0, 7.1, 4.9); r.end(slate(), g); sign(g);
  }

  /* ---------- Seoul ---------- */
  const windows = (key, nx, ny, lit) => tex(key, 256, 512, (c, w, h) => { const q = c.createLinearGradient(0, 0, 0, h); q.addColorStop(0, lit ? '#000' : '#ffffff'); q.addColorStop(1, lit ? '#000' : '#d9d5d0'); c.fillStyle = q; c.fillRect(0, 0, w, h); const a = w/nx, b = h/ny; for(let y = 0; y < ny; y++) for(let x = 0; x < nx; x++){ const k = hash(x*17 + y*31 + nx); if(lit){ if(k < .7) continue; c.fillStyle = ['#ffc47a', '#ffdca8', '#fff0d4', '#cfe2ff'][k*40 % 4 | 0]; } else c.fillStyle = `hsl(212,16%,${30 + k*22}%)`; c.fillRect(x*a + a*.18, y*b + b*.24, a*.64, b*.5); } });
  function city(T){
    const Y = -98, SPAN = 1000, list = {low:[], mid:[], tall:[]}, riverAt = z => -470 - 60*Math.sin((z - T)/330) + (z - T)*.18, wide = 74;
    /* blocks along streets: lower and denser near the hill, slabs of flats further out, a few clusters of high-rises */
    const HUBS = [[-690, 90, 95], [-250, -330, 80], [260, -390, 110], [420, 210, 120], [-150, 420, 90]]; let i = 0;
    for(let gx = -26; gx <= 26; gx++) for(let gz = -26; gz <= 26; gz++) for(let k = 0; k < 3; k++){ i++; const x = gx*34 + (hash(i) - .5)*24, z = gz*34 + (hash(i + .3) - .5)*24, r = Math.hypot(x, z); if(r < 205 || r > 880 || Math.abs(x - riverAt(z + T)) < wide + 14) continue; if(r > 560 && k) continue; if(noise(x*.012 + 60, z*.012 + 60, 256) < .22) continue;   // parks
      const hub = Math.max(...HUBS.map(([hx, hz, s]) => Math.exp(-((x - hx)**2 + (z - hz)**2)/(s*s)))), h = hash(i + .7), ry = (hash((gx >> 2)*7 + (gz >> 2)) - .5)*.9; if(hub > .45 && h > .35) list.tall.push([x, z, 13 + h*12, 45 + hub*70*h + hash(i + 2)*30, 13 + hash(i + 4)*10, ry]); else if(h > .68) list.mid.push([x, z, h > .85 ? 34 : 17, 22 + hash(i + 2)*24, 9.5, ry + (h > .9 ? 1.57 : 0)]); else list.low.push([x, z, 9 + h*12, 6 + hash(i + 2)*10, 9 + hash(i + 4)*8, ry]); }
    const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), c = new THREE.Color(), COL = {low:['#c9a893', '#e6dcd0', '#b98a74', '#d8d2ca', '#a9988c', '#efe7dc'], mid:['#efece6', '#e2ded6', '#d5dadd'], tall:['#9fb2c0', '#c8d2d8', '#8797a5', '#d9cbb8']};
    for(const [key, rows] of Object.entries(list)){ const [nx, ny] = {low:[5, 4], mid:[12, 14], tall:[9, 26]}[key], mat = once('city' + key, () => kept(new THREE.MeshStandardMaterial({map:windows('w' + key, nx, ny, false), emissive:'#ffffff', emissiveMap:windows('e' + key, nx, ny, true), emissiveIntensity:1.15, roughness:key === 'tall' ? .35 : .85, metalness:key === 'tall' ? .25 : 0}))), mm = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), mat, rows.length); const uv = mm.geometry.attributes.uv; for(let v = 8; v < 16; v++) uv.setXY(v, .01, .995);   // roofs without windows
      rows.forEach(([x, z, w, h, d, ry], n) => { mm.setMatrixAt(n, m4.compose(V(x, Y + h/2 - 1, T + z), q.setFromAxisAngle(V(0, 1, 0), ry), V(w, h, d))); mm.setColorAt(n, c.set(COL[key][n % COL[key].length]).multiplyScalar(.75 + hash(n)*.3)); }); mm.computeBoundingSphere(); markDyn(mm); far(mm, 1); root().add(mm); }
    const land = add(new THREE.CircleGeometry(SPAN + 420, 64), once('land', () => kept(new THREE.MeshStandardMaterial({map:tex('land', 512, 512, (g, w) => { g.fillStyle = '#8b8178'; g.fillRect(0, 0, w, w); for(let k = 0; k < 900; k++){ g.fillStyle = ['#a08f82', '#77716a', '#6d7a58', '#b5a797', '#8f7a6c'][k % 5]; g.fillRect(hash(k)*w, hash(k + .4)*w, 6 + hash(k + .2)*20, 6 + hash(k + .6)*16); } g.fillStyle = '#5c5a5a'; for(const p of [60, 190, 330, 450]){ g.fillRect(p, 0, 9, w); g.fillRect(0, p, w, 9); } }, true), roughness:1}))), 0, Y, T); land.rotation.x = -Math.PI/2; const lu = land.geometry.attributes.uv; for(let k = 0; k < lu.count; k++) lu.setXY(k, lu.getX(k)*14, lu.getY(k)*14); far(land, 1);
    /* the river with its bridges and the lights on them */
    const pos = [], uv = [], idx = [], n = 60; for(let k = 0; k <= n; k++){ const z = T - 1150 + k/n*2300, x = riverAt(z); pos.push(x - wide, Y + .6, z, x + wide, Y + .6, z); uv.push(0, k, 1, k); if(k < n) idx.push(k*2, k*2 + 2, k*2 + 1, k*2 + 1, k*2 + 2, k*2 + 3); } far(add(mesh(pos, uv, idx), std('#93a3ad', .12, .35), 0, 0, 0), 1);
    const br = batch(), li = batch(); for(const z of [-420, -170, 60, 300, 560]){ const x = riverAt(T + z); br.box(wide*2 + 60, 1.6, 8, x, Y + 9, T + z); for(let k = -3; k <= 3; k++) br.box(3, 9, 7, x + k*wide/3.2, Y + 4.4, T + z); for(let k = -9; k <= 9; k++) li.box(1.3, 1.3, 1.3, x + k*10, Y + 11.5, T + z); } far(br.end(std('#c9c6bf', .7), undefined, false), 1); far(li.end(glowC('#ffcb86', 1.6), undefined, false), 1);
    /* hills around the city, one behind the other */
    for(const [r, h, col, s] of [[1010, 120, '#6f6a72', 3], [1230, 210, '#8b7f86', 11]]){ const p = [], u = [], ix = [], N = 180; for(let k = 0; k <= N; k++){ const a = k/N*Math.PI*2, e = h*(.16 + .84*Math.pow(noise(60 + Math.cos(a)*s*.62 + s, 60 + Math.sin(a)*s*.62, 256), 1.5)) + h*.13*noise(60 + Math.cos(a)*24, 60 + Math.sin(a)*24, 256); p.push(Math.cos(a)*r, Y - 4, T + Math.sin(a)*r, Math.cos(a)*r, Y + e, T + Math.sin(a)*r); u.push(k/9, 0, k/9, 1); if(k < N) ix.push(k*2, k*2 + 1, k*2 + 2, k*2 + 1, k*2 + 3, k*2 + 2); } const m = add(mesh(p, u, ix), once('hills' + r, () => kept(new THREE.MeshStandardMaterial({color:col, roughness:1, side:THREE.DoubleSide}))), 0, 0, 0); far(m, 1); }
  }

  /* ---------- only the half the player is in is drawn: the other one lies 200 m away ---------- */
  function half(top){ for(const o of root().children){ if(!o.userData.side){ let s = o.userData.half; if(s === undefined){ const b = new THREE.Box3().setFromObject(o); if(b.isEmpty()) continue; s = b.min.z + b.max.z < -250 ? 1 : 0; } o.userData.side = s + 1; } o.visible = o.userData.side === (top ? 2 : 1); } }
  return {slope, crown, cable, cabin, station, tickets, terrace, rails, deck, lockFence, lockTree, keyBox, kiosk, pavilion, seoulTower, foot, city, half, letters, square};
}
