// The insides of the trip's vehicles for the photo look: subway and airport trains, KTX, coaches, the taxi, the seaside train.
// Shaped seats with piping and headrests, walls with round-cornered windows, ceilings with air grilles, racks, straps, a real dashboard.
// Where one sits, walks and gets off stays the scene's own.
import {partsKit} from './parts.js';
export function rideKit({THREE, add, box, PBR, std, glowC, canvasTex, persistTex, keepMats, KO, STEEL, DARK, BLACK, CHROME, GLASS, DARKGLASS, batch, root}){
  const {once, kept, tex, hash, pic, many, gloss, matte, words} = partsKit({THREE, add, canvasTex, persistTex, keepMats, KO, root});
  const CUBE = () => new THREE.BoxGeometry(1, 1, 1), CYL = (n = 12, a = .5, b = .5) => new THREE.CylinderGeometry(a, b, 1, n), BALL = () => new THREE.SphereGeometry(.5, 12, 8);
  const steel = () => once('steel', () => kept(new THREE.MeshStandardMaterial({color:'#d5dade', roughness:.25, metalness:.75})));

  /* ---------- seats ---------- */
  /** a side view, z forwards–backwards and y up, drawn as a line of points and pulled across the width; the sitter looks towards −z */
  const pulled = (key, w, bevel, pts) => once('g:' + key, () => {
    const s = new THREE.Shape(); s.moveTo(...pts[0]); s.splineThru([...pts.slice(1), pts[0]].map(p => new THREE.Vector2(...p)));
    const g = new THREE.ExtrudeGeometry(s, {depth:w - bevel*2, bevelEnabled:true, bevelSize:bevel*.7, bevelThickness:bevel, bevelSegments:2, curveSegments:3}); g.rotateY(-Math.PI/2); g.translate(w/2 - bevel, 0, 0); persistTex.add(g); return g; });
  const SHAPES = {
    /* high back with a head part: express trains and coaches */
    high:{cushion:w => pulled('hc' + w, w, .035, [[-.24, .36], [-.25, .46], [-.2, .5], [0, .47], [.2, .47], [.24, .4], [.2, .34], [0, .33]]),
      back:w => pulled('hb' + w, w, .04, [[.18, .44], [.21, .6], [.25, .8], [.27, .98], [.27, 1.1], [.31, 1.21], [.37, 1.2], [.4, 1.08], [.38, .84], [.32, .56], [.27, .42]]),
      shell:w => pulled('hs' + w, w, .02, [[.3, .4], [.35, .58], [.4, .84], [.42, 1.08], [.39, 1.23], [.42, 1.22], [.455, 1.08], [.44, .82], [.39, .54], [.34, .38]])},
    /* the long benches of a subway */
    bench:{cushion:w => pulled('bc' + w, w, .02, [[-.24, .4], [-.25, .46], [-.18, .495], [.04, .465], [.18, .46], [.2, .4], [0, .385]]),
      back:w => pulled('bb' + w, w, .025, [[.14, .48], [.16, .7], [.2, .95], [.24, .97], [.245, .7], [.22, .46]]),
      shell:w => pulled('bs' + w, w, .01, [[.2, .1], [.22, .4], [.245, .98], [.262, .98], [.262, .4], [.25, .1]])}
  };
  /** list: [x, z, turn, colour]; o: {kind, w, cloth, shell, tray, arms, leg} */
  function seats(list, o){
    const k = SHAPES[o.kind || 'high'], w = o.w || .45, at = (dx, dy, dz, sx, sy, sz, c, rx = 0) => list.map(([x, z, t]) => [x + Math.cos(t)*dx + Math.sin(t)*dz, dy, z - Math.sin(t)*dx + Math.cos(t)*dz, sx, sy, sz, c, t, rx]);
    const fab = PBR('fabric', .3, {color:'#ffffff'}), one = list.map(([x, z, t, c]) => [x, 0, z, 1, 1, 1, c, t]); many(k.cushion(w), fab, one, null, true); many(k.back(w), fab, one, null, true);
    many(k.shell(w), gloss(), one.map(r => [...r.slice(0, 6), o.shell || '#c9ced3', r[7]]), null, true);
    const B = [], S = []; if(o.cloth) B.push(...at(0, 1.13, .285, w*.82, .2, .02, o.cloth, .1), ...at(0, 1.235, .345, w*.82, .02, .11, o.cloth));
    if(o.tray) B.push(...at(0, .8, .455, w*.86, .26, .025, o.tray, .12)); if(o.tray) S.push(...at(0, .94, .475, .07, .025, .025, '#ffffff'));
    if(o.arms) for(const e of [-1, 1]){ B.push(...at(e*(w/2 + .025), .64, .02, .05, .05, .42, o.arms), ...at(e*(w/2 + .025), .5, .2, .04, .3, .06, o.arms)); S.push(...at(e*(w/2 + .025), .64, -.195, .052, .052, .02, '#ffffff')); }
    if(o.net) B.push(...at(0, .53, .43, w*.8, .16, .02, o.net, .12)); if(o.leg) S.push(...at(0, .17, .05, w*.55, .34, .1, '#7f868c'), ...at(0, .015, .05, w*.8, .03, .34, '#7f868c'));
    if(B.length) many(CUBE(), matte(), B, null, true); if(S.length) many(CUBE(), steel(), S);
  }

  /* ---------- walls ---------- */
  /** a side wall from z a to b with n round-cornered openings between y0 and y1; the frame stands out a little */
  function side(s, x, a, b, H, y0, y1, n, wall, frame = '#30363c'){
    const len = b - a, out = new THREE.Shape([[0, 0], [len, 0], [len, H], [0, H]].map(p => new THREE.Vector2(...p))), F = []; const cw = len/n;
    const hole = (p, u, m, r) => { const l = u + m, e = u + cw - m, d = y0 + (m - .07), t = y1 - (m - .07); p.moveTo(l + r, d); p.lineTo(e - r, d); p.quadraticCurveTo(e, d, e, d + r); p.lineTo(e, t - r); p.quadraticCurveTo(e, t, e - r, t); p.lineTo(l + r, t); p.quadraticCurveTo(l, t, l, t - r); p.lineTo(l, d + r); p.quadraticCurveTo(l, d, l + r, d); return p; };
    for(let i = 0; i < n; i++){ out.holes.push(hole(new THREE.Path(), i*cw, .07, .1)); const f = hole(new THREE.Shape(), i*cw, .055, .11); f.holes.push(hole(new THREE.Path(), i*cw, .095, .08)); F.push(f); }
    const turn = (g, dx) => { g.rotateY(-Math.PI/2); g.translate(dx, 0, a); return g; };   // the drawing's x runs along +z, its depth towards −x
    add(turn(new THREE.ExtrudeGeometry(out, {depth:.06, bevelEnabled:false, curveSegments:4}), s*x + .03), wall, 0, 0, 0, root(), true);
    add(turn(new THREE.ExtrudeGeometry(F, {depth:.02, bevelEnabled:false, curveSegments:4}), s*x + (s > 0 ? -.03 : .05)), std(frame, .4, .3), 0, 0, 0, root());
  }
  const grille = () => tex('grille', 64, 256, (g, w, h) => { g.fillStyle = '#e4e7e9'; g.fillRect(0, 0, w, h); g.fillStyle = '#5b6268'; for(let y = 8; y < h - 8; y += 9) g.fillRect(8, y, w - 16, 4); });
  /** the middle of the ceiling at height y: a duct with grilles, a speaker and a smoke detector now and then */
  function duct(y, w, len, step = 2.6){
    const d = batch(), P = []; d.box(w, .06, len, 0, y, 0); d.end(pale('#eef1f2'), root(), false); const m = once('grilleM', () => kept(new THREE.MeshStandardMaterial({map:grille(), roughness:.6})));
    for(let z = -len/2 + 1; z < len/2 - .6; z += step){ const g = add(new THREE.PlaneGeometry(w*.6, 1.4), m, 0, y - .032, z, root()); g.rotation.x = Math.PI/2; P.push([0, y - .04, z + 1.1, .12, .03, .12, '#f7f8f8']); } many(CYL(16), gloss(), P);
  }
  /** a surface seen from below keeps its own colour instead of the colour of the ground outside */
  const pale = c => { const m = std(c, .7); m.emissive = new THREE.Color(c); m.emissiveIntensity = .22; return m; };
  /** hand straps: a belt and a rounded triangle, one draw call each */
  function straps(xs, zs, y, colour){
    const t = once('strapG', () => { const s = new THREE.Shape(), r = new THREE.Path(), tri = (p, k) => { p.moveTo(0, .062*k); p.quadraticCurveTo(.02*k, .06*k, .03*k, .04*k); p.lineTo(.062*k, -.03*k); p.quadraticCurveTo(.066*k, -.055*k, .04*k, -.056*k); p.lineTo(-.04*k, -.056*k); p.quadraticCurveTo(-.066*k, -.055*k, -.062*k, -.03*k); p.lineTo(-.03*k, .04*k); p.quadraticCurveTo(-.02*k, .06*k, 0, .062*k); }; tri(s, 1.15); tri(r, .84); s.holes.push(r); const g = new THREE.ExtrudeGeometry(s, {depth:.012, bevelEnabled:true, bevelSize:.004, bevelThickness:.005, bevelSegments:1, curveSegments:5}); g.rotateY(Math.PI/2); persistTex.add(g); return g; });
    const B = [], T = []; for(const x of xs) zs.forEach((z, i) => { const l = i % 3 === 1 ? .28 : .18; B.push([x, y - l/2, z, .012, l, .03, '#eef0ee']); B.push([x, y, z, .05, .05, .045, '#eef0ee']); T.push([x, y - l - .055, z, 1, 1, 1, colour]); }); many(CUBE(), matte(), B); many(t, gloss(), T);
  }
  /** the end wall: a sliding door with a long window, an extinguisher, a small notice */
  function end(z, H, W, wall, dir){
    const b = batch(), f = z - dir*.0; for(const e of [-1, 1]) b.box(W/2 - .44, H, .08, e*(W/4 + .22), H/2, f); b.box(.9, H - 2.0, .08, 0, (H + 2.0)/2, f); b.end(wall, root(), true); const s = batch(), q = f - dir*.05; for(const e of [-1, 1]) s.box(.05, 2.0, .06, e*.45, 1.0, q); s.box(.95, .05, .06, 0, 2.0, q); s.box(.86, .5, .03, 0, .27, f); s.box(.86, .22, .03, 0, 1.88, f); for(const e of [-1, 1]) s.box(.14, 1.3, .03, e*.36, 1.15, f); s.box(.03, .32, .04, .33, 1.05, f - dir*.04); s.end(steel(), root(), false); add(box(.6, 1.28, .015), DARKGLASS, 0, 1.15, f, root());
    many(CYL(16), gloss(), [[-W/2 + .26, .34, f - dir*.14, .13, .42, .13, '#c62828'], [-W/2 + .26, .58, f - dir*.14, .05, .08, .05, '#23272b']]); pic(.2, .28, words(150, 210, '#c62828', [['소화기', 46, '#fff', 70], ['119', 60, '#fff', 150]]), 1, -W/2 + .26, .92, f - dir*.05, null, dir > 0 ? Math.PI : 0);
  }
  /** things along a subway or airport car: rounded ceiling edges with adverts, lit strips, the foot of the wall */
  function coves(W, H, len, colour){
    const c = batch(), l = batch(), k = batch(); for(const e of [-1, 1]){ c.box(.3, .03, len, e*(W - .16), H - .02, 0); k.box(.03, .14, len, e*(W - .055), .07, 0); l.box(.035, .02, len - .6, e*(W - .33), H - .025, 0); } c.end(pale('#eceff0'), root(), false); k.end(std('#4b5157', .5, .3), root(), false); l.end(glowC('#fbfcff', 1.5), root(), false); const a = batch(); for(const e of [-1, 1]) a.box(.012, .05, len, e*(W - .045), .86, 0); a.end(std(colour, .4), root(), false);
  }
  /** luggage racks: glass on brackets with a rail, soft bags and cases */
  function racks(x, y, w, len, n){
    const g = batch(), s = batch(), B = [], C = []; for(const e of [-1, 1]){ g.box(w, .015, len, e*x, y, 0); s.box(.025, .05, len, e*(x - w/2), y + .005, 0); for(let z = -len/2 + .3; z < len/2; z += 1.36) s.box(w, .02, .03, e*x, y - .02, z); for(let i = 0; i < n; i++){ if(hash(i*3 + e) < .28) continue; const z = -len/2 + .8 + i*(len - 1.4)/n, c = ['#2f4a6d', '#7a2e2e', '#3a4046', '#b48a56', '#4f6f58', '#8d8f96'][(i*5 + (e > 0 ? 2 : 0)) % 6]; (i % 3 ? B : C).push([e*x, y + .13, z, w*.8, .22 + hash(i)*.05, .4 + hash(i + 4)*.16, c]); } } g.end(once('rackG', () => kept(new THREE.MeshPhysicalMaterial({color:'#c9d8de', roughness:.1, transparent:true, opacity:.34, depthWrite:false}))), root(), false); s.end(steel(), root(), false);
    many(CUBE(), gloss(), C, null, true); many(once('bagG', () => { const q = new THREE.SphereGeometry(.5, 16, 12), p = q.attributes.position; for(let i = 0; i < p.count; i++){ const f = v => Math.sign(v)*Math.pow(Math.abs(v)*2, .45)/2; p.setXYZ(i, f(p.getX(i)), f(p.getY(i)), f(p.getZ(i))); } q.computeVertexNormals(); persistTex.add(q); return q; }), matte(), B, null, true);
  }
  /** hanging curtains in soft folds: [x, y, z, width along z] */
  function curtains(list, h, colour){
    const g = once('curt', () => { const q = new THREE.PlaneGeometry(1, 1, 20, 1), p = q.attributes.position; for(let i = 0; i < p.count; i++) p.setZ(i, Math.sin((p.getX(i) + .5)*Math.PI*7)*.5); q.computeVertexNormals(); q.rotateY(Math.PI/2); persistTex.add(q); return q; }), m = once('curtM', () => kept(new THREE.MeshStandardMaterial({roughness:.95, side:THREE.DoubleSide}))); many(g, m, list.map(([x, y, z, w]) => [x, y, z, .05, h, w, colour]), null, true);
  }

  /* ---------- whole vehicles ---------- */
  /** a subway or airport train: doors, screens and signs are the scene's */
  function train(T, R, W, H, LEN){
    const res = R.seats === 'reserved', wall = once('trW' + res, () => kept(new THREE.MeshStandardMaterial({color:res ? '#efeae1' : '#eceff1', roughness:.42}))); let z0 = -LEN;
    for(const dz of [...T.doorZ, null]){ const a = z0, b = dz === null ? LEN : dz - .72; z0 = dz + .72; if(b - a > .3) for(const s of [-1, 1]){ side(s, W, a, b, H, .95, 1.76, Math.max(1, Math.round((b - a)/2.2)), wall); const g = add(new THREE.PlaneGeometry(b - a, .84), GLASS, s*(W + .01), 1.35, (a + b)/2, root()); g.rotation.y = -s*Math.PI/2; } }
    for(const e of [-1, 1]) end(e*(LEN + .02), H, 2.96, wall, e); coves(W, H, 23.2, R.color); duct(H + .1, .5, 22.6);
    const rails = batch(), xs = [-.74, .74]; for(const x of xs) for(let z = -9; z <= 9; z += 3) rails.box(.025, .32, .025, x, 2.06, z); rails.end(steel(), root(), false); if(!res) straps(xs, Array.from({length:40}, (_, i) => -10.8 + i*.55), 1.88, '#f2f3ef');
  }
  /** the express coach of a KTX */
  function ktx(rowZ, HW, H, LEN){
    const wall = once('ktW', () => kept(new THREE.MeshStandardMaterial({color:'#efebe3', roughness:.45}))), zs = []; for(const s of [-1, 1]) side(s, HW, -LEN, LEN, H, .93, 1.77, 9, wall, '#b9ad97'); for(const e of [-1, 1]) end(e*(LEN + .02), H, 2.96, wall, e); coves(HW, H, 23.2, '#c9b48e'); duct(H + .1, .42, 22.6); racks(1.24, 1.98, .42, 21, 11);
    for(let i = 0; i <= 9; i++) zs.push(-LEN + i*2.6); curtains([-1, 1].flatMap(s => zs.slice(1, -1).map(z => [s*(HW - .07), 1.37, z, .2])), .86, '#d9cfba'); const run = batch(); for(const e of [-1, 1]) run.box(.03, .004, 23, e*.3, .018, 0); run.end(std('#c9b48e', .7), root(), false);
    const L = []; for(let r = 1; r <= 14; r++) for(const s of [-1, 1]) for(const x of [.62, 1.06]) L.push([s*x + s*.1, 1.955, rowZ(r) - .1, .05, .02, .05]); many(CYL(14), glowC('#fff3d6', 1.6), L);
  }
  /** a coach: pleated curtains, a rack with air nozzles, the driver's place and the windscreen */
  function coach(HW, H, o){
    const wall = once('coW' + o.wall, () => kept(new THREE.MeshStandardMaterial({color:o.wall, roughness:.55}))), n = 5, w = 11.6/n; for(const s of [-1, 1]) side(s, HW, -5.8, 5.8, H + .2, .8, 1.86, n, wall, '#23272c');
    curtains([-1, 1].flatMap(s => Array.from({length:n + 1}, (_, i) => [s*(HW - .075), 1.33, -5.8 + i*w + (i === 0 ? .14 : i === n ? -.14 : 0), .26])), 1.04, o.curtain); const r = batch(), g = batch(), N = [], L = [];
    for(const e of [-1, 1]){ r.box(.44, .035, 11, e*(HW - .24), H - .02, 0); r.box(.04, .12, 11, e*(HW - .46), H + .03, 0); r.box(.14, .05, 11, e*(HW - .5), H + .09, 0); g.box(.05, .012, 10.8, e*(HW - .53), H + .06, 0); for(let z = -4.4; z <= 4.8; z += o.pitch) for(const d of [-.12, .12]) N.push([e*(HW - .24) + d, H - .045, z, .055, .025, .055, '#30353a']), L.push([e*(HW - .24) + d*.1, H - .05, z + .12, .05, .015, .05]); } r.end(pale('#d8d3c8'), root(), true); g.end(glowC('#ffe9c6', 1.4), root(), false); many(CYL(12), gloss(), N); many(CYL(12), glowC('#fff0d0', 1.3), L); duct(H + .17, .5, 10.6, 2.2);
    /* the front: a deep dashboard, dials, a wheel, posts round the glass, wipers, a mirror */
    const d = batch(), k = batch(); d.box(2.44, .5, .7, 0, .62, -6.62); d.box(2.44, .1, .95, 0, .9, -6.5); d.box(.75, .16, .34, -.6, .98, -6.2, -.35); d.box(.5, .75, .5, .72, .55, -5.95); d.end(std('#2b2e33', .75), root(), true); for(const e of [-1, 1]) k.box(.1, 1.5, .1, e*(HW - .03), 1.55, -7); k.box(2.5, .14, .12, 0, 2.2, -7); k.box(2.5, .08, .1, 0, .84, -7); k.box(.03, .7, .02, -.4, 1.2, -6.95, .2); k.box(.03, .7, .02, .5, 1.2, -6.95, .2); k.end(std('#1d2024', .5, .2), root(), true);
    pic(.6, .16, tex('dials', 300, 80, c => { c.fillStyle = '#0b0d10'; c.fillRect(0, 0, 300, 80); for(const [x, q, col] of [[60, 30, '#e9f2ff'], [150, 34, '#e9f2ff'], [240, 30, '#ffb74a']]){ c.strokeStyle = col; c.lineWidth = 3; c.beginPath(); c.arc(x, 44, q, Math.PI*.85, Math.PI*2.15); c.stroke(); c.beginPath(); c.moveTo(x, 44); c.lineTo(x + q*.6, 26); c.stroke(); } }), 1.2, -.6, 1.05, -6.03).rotation.x = -.5;
    const wh = new THREE.Group(); wh.position.set(-.6, 1.06, -5.98); wh.rotation.x = -.95; root().add(wh); add(new THREE.TorusGeometry(.21, .02, 10, 32), BLACK, 0, 0, 0, wh, true); add(new THREE.CylinderGeometry(.06, .06, .04, 18), DARK, 0, 0, 0, wh).rotation.x = Math.PI/2; for(const a of [0, 2.1, 4.2]){ const q = add(box(.03, .2, .02), DARK, Math.sin(a)*.1, Math.cos(a)*.1, 0, wh); q.rotation.z = -a; }
    const p = batch(); p.box(1.05, .8, .04, -.68, .42, -4.86); p.end(wall, root(), true); const rail = batch(); rail.box(1.05, .03, .03, -.68, 1.0, -4.86); for(const x of [-1.18, -.17]) rail.box(.03, 1.02, .03, x, .5, -4.86); rail.end(steel(), root(), false); add(box(1.02, .2, .02), GLASS, -.68, .9, -4.86, root()); if(!o.back){ const b = batch(); b.box(2.5, .95, .08, 0, .47, 5.86); b.box(2.5, .3, .08, 0, H + .08, 5.86); b.end(wall, root(), true); add(new THREE.PlaneGeometry(2.4, 1.0), DARKGLASS, 0, 1.43, 5.85, root()).rotation.y = Math.PI; }
  }
  /** a sedan from inside; its roof is high enough for a toy-sized head */
  function sedan(T = 1.62){
    const d = batch(), t = batch(), c = batch(), s = batch(), dark = std('#2b2d31', .7), lining = pale('#cfc9be');
    /* dashboard: a rounded top, vents, centre console, glove box */
    const dash = pulled('dash', 1.64, .04, [[-1.86, .62], [-1.8, .86], [-1.55, .9], [-1.3, .86], [-1.22, .74], [-1.28, .58], [-1.4, .5], [-1.7, .5]]); add(dash, dark, 0, 0, 0, root(), true); d.box(.26, .34, .3, 0, .6, -1.16, .3); d.box(.22, .22, 1.15, 0, .38, -.6); d.end(std('#1f2125', .5), root(), true); for(const x of [-.72, -.16, .16, .72]) for(let i = 0; i < 4; i++) s.box(.15, .008, .02, x, .74 + i*.022, -1.2); s.box(.03, .16, .03, 0, .56, -.86); s.end(steel(), root(), false); add(new THREE.SphereGeometry(.035, 14, 10), BLACK, 0, .66, -.86, root());
    /* doors: armrest, handle, a window switch; posts and roof edges */
    for(const e of [-1, 1]){ c.box(.05, .56, 3.3, e*.845, .5, 0); c.box(.05, .1, 3.3, e*.84, T - .05, 0); t.box(.1, .06, .7, e*.79, .6, -.75); t.box(.1, .06, .7, e*.79, .6, .65); t.box(.035, .3, 2.9, e*.815, .3, 0); for(const [z, r] of [[-1.42, .55], [-.12, 0], [1.5, -.45]]) t.box(.05, (T - .74)/Math.cos(r), z === -.12 ? .11 : .07, e*.83, (T + .72)/2, z, r); const w = add(new THREE.PlaneGeometry(3.0, T - .78), GLASS, e*.85, (T + .78)/2, 0, root()); w.rotation.y = -e*Math.PI/2; } c.box(1.66, .04, 2.7, 0, T, .12); c.box(1.66, .07, .08, 0, T - .03, -1.2); { const m = c.end(lining, root(), true); m.userData.ceiling = true; m.receiveShadow = false; } t.end(dark, root(), true); const h = []; for(const e of [-1, 1]) for(const z of [-.72, .68]) h.push([e*.8, .74, z - .3, .03, .03, .14, '#ffffff'], [e*.785, .638, z - .12, .05, .012, .12, '#8a9095']); many(CUBE(), steel(), h);
    const w = new THREE.Group(); w.position.set(-.38, .86, -1.06); w.rotation.x = -.42; root().add(w); add(new THREE.TorusGeometry(.175, .017, 10, 32), BLACK, 0, 0, 0, w, true); add(new THREE.CylinderGeometry(.055, .055, .04, 18), DARK, 0, 0, 0, w).rotation.x = Math.PI/2; add(box(.32, .03, .02), DARK, 0, 0, 0, w); const m = add(box(.24, .07, .03), DARK, 0, T - .16, -1.12, root()); m.rotation.x = .25; add(new THREE.PlaneGeometry(.22, .055), steel(), 0, T - .162, -1.104, root()).rotation.x = .25; add(box(.3, .1, .05), BLACK, .05, .97, -1.26, root()); add(box(.3, .2, .04), BLACK, 0, 1.0, -1.28, root());
    pic(.13, .2, words(130, 200, '#f3f5f7', [['택시운전', 28, '#1b3f73', 36], ['자격증명', 28, '#1b3f73', 70], ['서울', 30, '#333', 160]]), .9, .52, .9, -1.2);
  }
  /** the seaside train: benches of slats on iron feet, ribs under the roof, poles, a wooden dado */
  function seaside(W, H, LEN){
    const p = batch(), i = batch(), s = batch(), r = batch(); p.box(1.0, .4, 12, -.8, .2, 0); for(let z = -5.9; z <= 6; z += .24) p.box(.012, .6, .2, W - .05, .38, z); p.end(PBR('wood', 1.0, {color:'#a87949'}), root(), true);
    for(const [x, y] of [[-.15, .45], [-.95, .85]]){ for(let k = 0; k < 5; k++) s.box(.07, .035, 12, x - .17 + k*.088, y + .03 - (k < 2 ? 0 : .004*k), 0); for(let k = 0; k < 4; k++) s.box(.03, .075, 12, x - .235 - k*.018, y + .15 + k*.105, 0); for(let z = -5.6; z < 6; z += 1.85){ i.box(.4, .03, .04, x, y, z); i.box(.03, .45, .04, x - .27, y + .26, z); if(y < .6) for(const e of [-.15, .13]) i.box(.035, y, .04, x + e, y/2, z); } }
    s.end(PBR('wood', .7, {color:'#c89258'}), root(), true); i.end(std('#2f3438', .5, .5), root(), true); for(let z = -6; z <= 6; z += 1.5) r.box(2.56, .07, .07, 0, H + .02, z); r.end(pale('#e9e2d2'), root(), false); const q = []; for(const z of [-4.5, -1.5, 1.5, 4.5]) q.push([.34, H/2, z, .035, H, .035]); many(CYL(), steel(), q, null, true); for(const e of [-1, 1]) side(e, W, -6.5, 6.5, H + .05, .82, 2.02, 4, std('#fbf8f1', .5), '#e5533d'); straps([.62], Array.from({length:14}, (_, k) => -5 + k*.77), H - .02, '#d9a25a');
  }
  return {seats, train, ktx, coach, sedan, seaside, pale};
}
