// Ttukseom Hangang Park for the photo look: the double-deck Cheongdam bridge with a train on it, the caterpillar-shaped tube beside
// Jayang station, blocks of flats and the tall tower of Jamsil across the water, sails and duck boats, and the picnic side of the
// park: shop, noodle cookers, parasols, pop-up tents. Every stop and wall stays the scene's own.
import {partsKit} from './parts.js';
export function riverKit({THREE, add, box, ubox, PBR, std, glowC, canvasTex, persistTex, keepMats, markDyn, KO, STEEL, DARK, GLASS_TINT, ridgeMountain, tree, batch, root}){
  const {once, kept, tex, hash, group, flat, pic, many, gloss, matte, words} = partsKit({THREE, add, canvasTex, persistTex, keepMats, KO, root});
  const CUBE = () => new THREE.BoxGeometry(1, 1, 1);
  const cyl = (b, r, h, x, y, z, r2 = r, n = 12) => { const g = new THREE.CylinderGeometry(r, r2, h, n); g.translate(x, y, z); b.geo(g); };
  const indexed = g => { const n = g.attributes.position.count, a = new Uint32Array(n); for(let i = 0; i < n; i++) a[i] = i; g.setIndex(new THREE.BufferAttribute(a, 1)); return g; };

  /* ---------- across the water ---------- */
  /** a wall of flats: balconies in rows, some rooms lit */
  const flats = k => once('flats' + k, () => {
    const W = 256, H = 512, cols = [8, 12, 10][k], rows = [20, 26, 34][k], wall = ['#e9e2d6', '#d9dcdc', '#8fa3ae'][k], glow = [];
    const map = tex('flatsMap' + k, W, H, g => { g.fillStyle = wall; g.fillRect(0, 0, W, H); const w = W/cols, h = H/rows; for(let y = 0; y < rows; y++) for(let x = 0; x < cols; x++){ const v = hash(x*7 + y*13 + k); g.fillStyle = v < .5 ? '#5e6f7c' : v < .8 ? '#73838e' : '#4d5b66'; g.fillRect(x*w + w*.12, y*h + h*.2, w*.76, h*.55); g.fillStyle = 'rgba(255,255,255,.5)'; g.fillRect(x*w + w*.08, y*h + h*.72, w*.84, h*.1); if(v > .62) glow.push([x*w + w*.12, y*h + h*.2, w*.76, h*.55, v]); } g.fillStyle = 'rgba(70,64,58,.35)'; for(let x = 0; x <= cols; x += cols/2) g.fillRect(x*w - 2, 0, 4, H); });
    const em = tex('flatsGlow' + k, W, H, g => { g.fillStyle = '#000'; g.fillRect(0, 0, W, H); for(const [x, y, w, h, v] of glow){ g.fillStyle = v > .9 ? '#dfeaff' : '#ffce84'; g.fillRect(x, y, w, h); } });
    return kept(new THREE.MeshStandardMaterial({map, emissive:'#ffffff', emissiveMap:em, emissiveIntensity:.75, roughness:.7}));
  });
  function shore(){
    const L = [[], [], []], roofs = [];
    /* estates: slabs of one height side by side, a gap, the next estate */
    for(let e = 0, x = -900; x < 900; e++){ const n = 3 + (hash(e)*4 | 0), h = 44 + hash(e + 9)*58, k = h > 84 ? 2 : e % 2, w = k === 2 ? 26 : 38;
      for(let i = 0; i < n; i++){ const back = i % 2, hh = h*(1 + (hash(e*9 + i) - .5)*.12), z = -716 - back*46 - hash(e + i)*8; L[k].push([x + w/2, hh/2 - 1, z, w, hh, 15, ['#fff6ea', '#ffffff', '#f3ece2', '#eef2f4'][(e + i) % 4]]); roofs.push([x + w/2, hh + 1.5, z, w*.3, 5, 8, '#b9b2a8']); x += w*.62 + 5; }
      x += 26 + hash(e + 3)*30; }
    L.forEach((l, k) => { const m = many(CUBE(), flats(k), l); m.userData.noAO = true; m.receiveShadow = false; }); many(CUBE(), matte(), roofs).userData.noAO = true;
    /* the tall tower: a slim curved cone, split at the top */
    const t = group(-470, -930), prof = [[27, 0], [26.5, 60], [24, 140], [19.5, 215], [13, 275], [8.5, 306]].map(([r, y]) => new THREE.Vector2(r, y));
    const lt = tex('tallTower', 256, 1024, (g, W, H) => { const c = g.createLinearGradient(0, 0, W, 0); for(const [p, q] of [[0, '#8ba6b8'], [.25, '#c4d6e0'], [.5, '#7f9bae'], [.75, '#c9d9e2'], [1, '#8ba6b8']]) c.addColorStop(p, q); g.fillStyle = c; g.fillRect(0, 0, W, H); g.fillStyle = 'rgba(40,58,72,.4)'; for(let y = 0; y < H; y += 9) g.fillRect(0, y, W, 2); g.fillStyle = 'rgba(255,255,255,.35)'; for(let x = 0; x < W; x += 21) g.fillRect(x, 0, 2, H); });
    const lg = tex('tallTowerGlow', 128, 512, (g, W, H) => { g.fillStyle = '#000'; g.fillRect(0, 0, W, H); for(let y = 6; y < H; y += 7) for(let x = 0; x < W; x += 8) if(hash(x + y*3) > .72){ g.fillStyle = '#ffdca6'; g.fillRect(x + 1, y, 6, 3); } });
    const tm = once('tallTowerM', () => kept(new THREE.MeshStandardMaterial({map:lt, emissive:'#fff', emissiveMap:lg, emissiveIntensity:.6, roughness:.25, metalness:.35, side:THREE.DoubleSide})));
    const b = add(new THREE.LatheGeometry(prof, 40), tm, 0, 0, 0, t); b.userData.noAO = true; for(const s of [-1, 1]){ const f = add(new THREE.CylinderGeometry(8.2, 8.5, 26, 20, 1, true, s*Math.PI/2 - 1.2, 2.4), tm, 0, 318, 0, t); f.userData.noAO = true; }
    /* the river road on its wall, and the hills behind */
    const road = batch(), dark = batch(); road.box(2000, 5, 8, 0, 1, -690); road.box(2000, .9, 10, 0, 7.4, -696); for(let x = -980; x < 990; x += 26) road.box(2.4, 7, 5, x, 3.5, -696); for(let x = -980; x < 990; x += 34) dark.box(.5, 9, .5, x, 12, -692);
    road.end(std('#a39d93', .9), root(), false).userData.noAO = true; dark.end(DARK, root(), false);
    for(let i = 0, l = []; i < 1; i++){ for(let k = 0; k < 150; k++) l.push([-990 + k*13.4 + hash(k)*6, 1.4, -683, 9 + hash(k)*7, 7 + hash(k + 4)*4, 7, ['#4c6638', '#5c7440', '#6f7c42'][k % 3]]); many(new THREE.SphereGeometry(.5, 9, 7), matte(), l).userData.noAO = true; }
    for(const [x, z, r, h, c] of [[-150, -1500, 620, 150, '#5f6f63'], [420, -1420, 520, 190, '#566a58'], [-820, -1560, 560, 130, '#66736c'], [900, -1500, 480, 150, '#5f6f63']]) ridgeMountain(x, z, r, h, c).userData.noAO = true;
  }

  /* ---------- the bridge and the station ---------- */
  function bridge(){
    const c = batch(), steel = batch(), rail = batch();
    /* road above, line 7 below, girders with ribs, round piers in pairs */
    c.box(9, .5, 748, 29, 10.6, -350); for(const s of [-1, 1]){ c.box(.24, 1.0, 748, 29 + s*4.4, 11.3, -350); steel.box(.5, 1.9, 748, 29 + s*2.9, 9.4, -350); steel.box(.9, .12, 748, 29 + s*2.9, 8.45, -350); }
    c.box(7, .45, 740, 29, 5.7, -354); for(const s of [-1, 1]) steel.box(.4, 1.2, 740, 29 + s*2.6, 4.95, -354);
    for(let z = 20; z > -720; z -= 40){ for(const s of [-1, 1]){ cyl(c, .95, 9.6, 29 + s*2.5, 3.2, z, 1.05, 20); if(z < -16) cyl(c, 1.7, 1.6, 29 + s*2.5, -.9, z, 1.9, 20); } c.box(8.2, 1.2, 2.2, 29, 7.9, z); c.box(7, .9, 1.9, 29, 4.0, z); if(z < -16) c.box(9.4, .7, 4.4, 29, -1.3, z); }
    for(let z = 0; z > -300; z -= 5){ for(const s of [-1, 1]){ rail.box(.12, 3.0, .12, 29 + s*3.3, 7.2, z); rail.box(.08, 1.7, .1, 29 + s*3.2, 9.4, z); } }
    for(const s of [-1, 1]) for(const y of [6.3, 6.7]) rail.box(.05, .05, 300, 29 + s*3.4, y, -150);
    for(let z = 6; z > -300; z -= 34) for(const s of [-1, 1]){ rail.box(.14, 5.4, .14, 29 + s*4.4, 14.2, z); rail.box(1.5, .1, .14, 29 + s*3.7, 16.9, z); }
    c.end(PBR('concrete', 3, {color:'#cfc8bd'}), root(), true); steel.end(std('#8fa3ad', .5, .45), root(), true); rail.end(std('#77828a', .5, .5), root(), false);
    many(CUBE(), glowC('#ffe2ae', 1.8), Array.from({length:19}, (_, i) => [29 + (i % 2 ? 1 : -1)*3.0, 16.8, 6 - (i >> 1)*34, .5, .06, .2]));
    /* the station: glass between ribs, a curved roof, its name over the stairs */
    const f = batch(), gl = batch(), deck = batch(); deck.box(9, .6, 16, 29, 5.6, 14); deck.box(9.4, .4, 16.4, 29, 9.9, 14); for(const x of [25, 33]) for(const z of [8, 20]) cyl(deck, .42, 5.4, x, 2.7, z, .5, 16); deck.end(PBR('concrete', 2.4, {color:'#dcd8d0'}), root(), true);
    for(let z = 6.4; z <= 21.7; z += 1.7) for(const x of [24.7, 33.3]) f.box(.12, 4, .12, x, 7.8, z); for(const x of [24.7, 33.3]) for(const y of [6.0, 7.2, 9.6]) f.box(.12, .1, 15.6, x, y, 14); f.end(std('#eef1f3', .4, .3), root(), true); for(const x of [24.72, 33.28]) gl.box(.04, 3.8, 15.4, x, 7.8, 14); gl.end(GLASS_TINT, root(), false);
    const roof = add(new THREE.CylinderGeometry(6.4, 6.4, 17, 32, 1, true, -.86, 1.72), new THREE.MeshStandardMaterial({color:'#dfe5e8', roughness:.35, metalness:.5, side:THREE.DoubleSide}), 29, 6.2, 14, root(), true); roof.rotation.x = -Math.PI/2; roof.userData.noOcc = true;
    pic(6.4, 1.3, canvasTex(1024, 208, g => { g.fillStyle = '#747f00'; g.fillRect(0, 0, 1024, 208); g.fillStyle = '#fff'; g.beginPath(); g.arc(112, 104, 68, 0, 7); g.fill(); g.fillStyle = '#747f00'; g.textAlign = 'center'; g.font = `900 100px ${KO}`; g.fillText('7', 112, 140); g.fillStyle = '#fff'; g.textAlign = 'left'; g.font = `900 104px ${KO}`; g.fillText('자양', 212, 138); g.font = `700 46px ${KO}`; g.fillText('뚝섬한강공원 · Jayang', 450, 128); }), 1.05, 24.55, 8.6, 13.4, null, -Math.PI/2);
    /* stairs along its side: treads on two beams, glass and handrail */
    const st = batch(), rl = batch(); for(let i = 0; i < 16; i++) st.box(3, .16, .46, 24.3, .14 + i*.36, 15.6 - i*.45); st.box(3, .3, 2.2, 24.3, 5.6, 7.4); st.end(PBR('concrete', 1.4, {color:'#d6d1c7'}), root(), true);
    const a = Math.atan2(.36, .45), len = Math.hypot(15*.36, 15*.45) + .4; for(const x of [22.85, 25.75]){ rl.box(.12, .34, len, x, 2.7, 12.2, a); rl.box(.06, .06, len, x, 3.95, 12.2, a); for(let i = 0; i < 16; i += 2) rl.box(.05, 1.0, .05, x, .75 + i*.36, 15.6 - i*.45); } rl.end(STEEL, root(), true);
  }
  /** a line 7 train that crosses now and then: moved by the scene along z */
  function train(){
    const g = new THREE.Group(); markDyn(g); g.position.set(29, 0, -760); root().add(g); const body = batch(), win = batch(), band = batch();
    for(let i = 0; i < 6; i++){ body.box(2.7, 2.6, 18.6, 0, 7.6, i*19.2); win.box(2.74, .85, 16.8, 0, 8.0, i*19.2); band.box(2.73, .3, 18.6, 0, 7.05, i*19.2); }
    body.end(std('#d8dcde', .35, .6), g, false); win.end(glowC('#ffe9c4', 1.25), g, false); band.end(std('#747f00', .5), g, false); return g;
  }
  /** the caterpillar: a silver tube on legs that winds from the station along the back of the park, round windows on its sides */
  function tube(){
    const V = (x, y, z) => new THREE.Vector3(x, y, z), path = new THREE.CatmullRomCurve3([V(27, 7.4, 23), V(20, 7.0, 29), V(8, 6.3, 31), V(-6, 6.0, 27.5), V(-20, 6.0, 30.5), V(-34, 5.6, 35), V(-46, 4.2, 33)]), R = 2.5;
    const skin = tex('tubeSkin', 1024, 256, (g, W, H) => { g.fillStyle = '#dfe4e6'; g.fillRect(0, 0, W, H); for(let x = 0; x < W; x += 32){ g.fillStyle = 'rgba(90,102,110,.55)'; g.fillRect(x, 0, 2, H); } g.fillStyle = 'rgba(90,102,110,.35)'; for(let y = 0; y < H; y += 32) g.fillRect(0, y, W, 2); }); skin.wrapS = THREE.RepeatWrapping; skin.repeat.set(5, 1);
    const m = add(new THREE.TubeGeometry(path, 150, R, 28), once('tubeM', () => kept(new THREE.MeshStandardMaterial({map:skin, roughness:.34, metalness:.5}))), 0, 0, 0, root(), true); m.userData.noOcc = true;
    const ring = batch(), glass = batch(), leg = batch(), T = new THREE.Vector3(), q = new THREE.Quaternion(), P = new THREE.Vector3();
    for(let i = 0; i < 26; i++){ const u = .02 + i*.0385; path.getPointAt(u, P); path.getTangentAt(u, T); T.y = 0; T.normalize(); for(const s of [-1, 1]){ const n = new THREE.Vector3(-T.z*s, 0, T.x*s); q.setFromUnitVectors(new THREE.Vector3(0, 0, 1), n); const o = P.clone().addScaledVector(n, R - .1), r = new THREE.TorusGeometry(.78, .1, 8, 24); r.applyQuaternion(q); r.translate(o.x, o.y, o.z); ring.geo(r); const d = new THREE.CylinderGeometry(.78, .78, .16, 24); d.rotateX(Math.PI/2); d.applyQuaternion(q); d.translate(o.x, o.y, o.z); glass.geo(d); } if(i % 4 === 1) for(const s of [-1, 1]) cyl(leg, .24, P.y - 1.6, P.x - T.z*s*1.5, (P.y - 1.6)/2, P.z + T.x*s*1.5, .3, 14); }
    ring.end(std('#f4f6f7', .35, .4), root(), false); glass.end(once('tubeGlass', () => kept(new THREE.MeshStandardMaterial({color:'#5b4a33', emissive:'#ffc873', emissiveIntensity:.85, roughness:.12}))), root(), false); leg.end(std('#c3c9cd', .45, .5), root(), true);
    path.getPointAt(1, P); const cap = add(new THREE.SphereGeometry(R, 28, 18), std('#dfe4e6', .34, .5), P.x, P.y, P.z, root(), true); cap.userData.noOcc = true;
  }
  /** what stands behind the park: trees on the bank, the river road on legs, the flats of Jayang */
  function bank(){
    const b = batch(); b.box(290, 1, 9, 25, 9.2, 50); for(const s of [-4.4, 4.4]) b.box(290, .9, .25, 25, 10.1, 50 + s); for(let x = -112; x < 170; x += 14){ cyl(b, .8, 8.8, x, 4.4, 50, .9, 14); b.box(2, 1, 8, x, 8.3, 50); } b.end(PBR('concrete', 3, {color:'#c9c3b8'}), root(), false);
    const L = [[], [], []]; for(let i = 0; i < 18; i++){ const h = 42 + hash(i + 70)*34; L[i % 3].push([-100 + i*17 + hash(i)*4, h/2, 78 + (i % 2)*20, i % 3 === 2 ? 13 : 16, h, 11, ['#fff6ea', '#ffffff', '#f0ebe3'][i % 3]]); } L.forEach((l, k) => { many(CUBE(), flats(k), l).userData.noAO = true; });
    const g = [], w = []; for(let i = 0; i < 62; i++){ const x = -90 + i*3.6 + hash(i)*2.4, z = 39.5 + hash(i + 5)*4.5, h = 4.6 + hash(i + 8)*2.6, r = 1.5 + hash(i + 3)*.7, c = [['#46632f', '#587839', '#6a8a45'], ['#4d6a33', '#61803d', '#76924c'], ['#6f7a35', '#8a8f42', '#a39c4e']][hash(i + 2) > .8 ? 2 : i % 2]; w.push([x, h*.3, z, .3, h*.62, .3, '#5b4838']); for(let k = 0; k < 11; k++){ const a = k*2.4, q = Math.sqrt(k/11)*r, s = .9 + hash(i*11 + k)*.8; g.push([x + Math.cos(a)*q, h*.66 + (1 - k/11)*r*.9 + (hash(i + k*5) - .5)*.8, z + Math.sin(a)*q, s*1.25, s, s*1.25, c[k % 3], a]); } }
    many(new THREE.IcosahedronGeometry(.62, 1), matte(), g); many(new THREE.CylinderGeometry(.4, .6, 1, 7), matte(), w); flat(300, 70, 25, -.01, 66, std('#56683d', 1));
  }

  /* ---------- on the water ---------- */
  function water(){
    const hull = batch(), sail = [], mast = batch(); /* windsurfers of the club here */
    [[-26, -44, '#ff7a59', .5], [-14, -58, '#36b3d6', -.3], [4, -70, '#ffd24a', .2], [-46, -62, '#ef5f8f', .7], [12, -48, '#f5f7f8', -.6]].forEach(([x, z, c, r], i) => { const h = new THREE.SphereGeometry(.5, 14, 8); h.scale(3, .22, .7); h.rotateY(r); h.translate(x, -1.12, z); hull.geo(h); const s = new THREE.Shape(); s.moveTo(0, 0); s.quadraticCurveTo(1.9, .6, 1.8, 1.4); s.quadraticCurveTo(1.2, 3.2, .1, 4.1); s.lineTo(0, 0); const m = add(new THREE.ShapeGeometry(s, 10), new THREE.MeshStandardMaterial({color:c, roughness:.6, side:THREE.DoubleSide, transparent:true, opacity:.93}), x, -.75, z, root()); m.rotation.set(0, r, -.12); m.userData.noOcc = true; mast.box(.05, .7, .05, x, -.8, z); sail.push(m); });
    hull.end(std('#f4f4f0', .35), root(), false); mast.end(DARK, root(), false);
    /* duck boats tied to a pontoon */
    const p = batch(); p.box(13, .35, 2.4, -40, -1.02, -24); p.box(1.6, .2, 5.2, -36, -.75, -20.4, .12); for(let i = 0; i < 5; i++) cyl(p, .07, 1.3, -46 + i*3, -.4, -22.9); p.end(PBR('wood', 1.4, {color:'#b89a76'}), root(), true);
    const W = [], O = [], E = [], N = []; for(let i = 0; i < 5; i++){ const x = -45 + i*2.6, z = -26.7; W.push([x, -.75, z, 1.7, 1.1, 2.7, '#ffffff'], [x, .55, z - 1.0, .72, .72, .78, '#ffffff'], [x, -.3, z + 1.25, .8, .5, .7, '#ffffff', 0, -.6]); N.push([x, .0, z - .95, .36, 1.2, .36, '#ffffff', 0, .12]); O.push([x, .5, z - 1.45, .36, .16, .5, '#f29a1f']); for(const s of [-1, 1]) E.push([x + s*.24, .68, z - 1.28, .1, .12, .08, '#1d1d1f']); } many(new THREE.SphereGeometry(.5, 18, 14), gloss(), [...W, ...O, ...E]); many(new THREE.CylinderGeometry(.5, .5, 1, 14), gloss(), N);
    many(new THREE.SphereGeometry(.5, 12, 10), gloss(), Array.from({length:16}, (_, i) => [-56 + i*5, -1.18, -31 - Math.sin(i)*.7, .42, .42, .42, i % 2 ? '#ff7043' : '#fafafa']));
  }
  /** the sightseeing boat: hull with a bow, two decks of windows, rail and funnel */
  function cruiser(g){
    const s = new THREE.Shape(); s.moveTo(-12, -2.6); s.lineTo(8, -2.6); s.quadraticCurveTo(12, -1.6, 14, 0); s.quadraticCurveTo(12, 1.6, 8, 2.6); s.lineTo(-12, 2.6); s.lineTo(-12, -2.6); const e = new THREE.ExtrudeGeometry(s, {depth:2, bevelEnabled:false, curveSegments:10}); e.rotateX(-Math.PI/2); add(indexed(e), std('#f4f6f8', .4), 0, -.1, 0, g, true); add(box(20, .35, 5.3), std('#1f5fa8', .5), -2, .6, 0, g);
    const w = batch(), l = batch(), r = batch(); w.box(18, .3, 5, -2, 3.7, 0); w.box(13, .25, 4.4, -3, 5.9, 0); w.box(1.6, 1.8, 1.4, -7, 6.8, 0); for(let x = -10.5; x <= 6.6; x += 1.9) for(const z of [-2.35, 2.35]) w.box(.16, 1.7, .1, x, 2.8, z); for(let x = -9; x <= 3; x += 2) for(const z of [-2.05, 2.05]) w.box(.14, 2, .1, x, 4.8, z); l.box(17, 1.3, 4.6, -2, 2.75, 0); l.box(12, 1.3, 4, -3, 4.8, 0); for(const z of [-2.45, 2.45]) r.box(17.6, .05, .05, -2, 4.6, z); w.end(std('#fbfbf9', .45), g, false); l.end(glowC('#ffd79a', 1.1), g, false); r.end(STEEL, g, false);
    many(CUBE(), glowC('#8fd0ff', 1.7), Array.from({length:20}, (_, i) => [-11 + i*.95, 1.95, i % 2 ? 2.66 : -2.66, .3, .08, .05]), g);
  }

  /* ---------- the park ---------- */
  /** stepped granite down to the water, silver grass on the bank, a stone kerb along the cycle track */
  function edge(){
    const k = batch(); for(const z of [-11.05, -7.45]) k.box(120, .07, .14, 0, .03, z); for(let x = -57; x < 60; x += 6) k.box(.03, .02, .7, x, .012, -16.38); k.end(PBR('concrete', 1, {color:'#ddd6ca'}), root(), false);
    const G = [], P = []; for(let i = 0; i < 520; i++){ const c = i % 13, x = (c < 7 ? -57 + c*3.4 : 13 + (c - 7)*2.1) + hash(i)*2.2, z = -16.7 - hash(i + 40)*1.4, h = 1.0 + hash(i + 7)*.9; if(x > 26) continue; G.push([x, h/2 - .5, z, .045, h, .045, ['#8d9a55', '#a3a661', '#7c8c4c'][i % 3], i, (hash(i + 3) - .5)*.5]); if(i % 3 === 0) P.push([x, h - .4, z + (hash(i + 3) - .5)*.35, .09, .42, .09, '#efe2c8', i, .2]); } many(new THREE.ConeGeometry(.6, 1, 4), matte(), G); many(new THREE.SphereGeometry(.5, 8, 8), matte(), P);
  }
  /** a parasol in eight stripes with a hanging edge, a round table, chairs of moulded plastic turned to it */
  function table(x, z, c, seats){
    const g = group(x, z), top = tex('para' + c, 512, 128, (k, W, H) => { for(let i = 0; i < 8; i++){ k.fillStyle = i % 2 ? '#fffaf0' : c; k.fillRect(i*W/8, 0, W/8 + 1, H); } k.fillStyle = 'rgba(0,0,0,.12)'; for(let i = 0; i < 8; i++) k.fillRect(i*W/8 - 1, 0, 2, H); });
    const m = once('paraM' + c, () => kept(new THREE.MeshStandardMaterial({map:top, roughness:.8, side:THREE.DoubleSide}))), u = add(new THREE.ConeGeometry(1.6, .56, 8, 1, true), m, 0, 2.56, 0, g, true), v = add(new THREE.CylinderGeometry(1.6, 1.63, .2, 8, 1, true), m, 0, 2.18, 0, g); u.userData.noOcc = v.userData.noOcc = true;
    const s = batch(), w = batch(); cyl(s, .028, 2.8, 0, 1.4, 0); cyl(s, .05, .12, 0, 2.86, 0); for(let i = 0; i < 8; i++){ const r = new THREE.CylinderGeometry(.01, .01, 1.62, 5); r.rotateZ(Math.PI/2 - .32); r.translate(.78, 2.5, 0); r.rotateY(i*Math.PI/4 + Math.PI/8); s.geo(r); } cyl(s, .3, .07, 0, .035, 0, .34, 20); s.end(STEEL, g, true);
    cyl(w, .55, .035, 0, .75, 0, .53, 32); { const t = new THREE.TorusGeometry(.545, .025, 8, 36); t.rotateX(Math.PI/2); t.translate(0, .75, 0); w.geo(t); } for(let i = 0; i < 4; i++){ const l = new THREE.CylinderGeometry(.022, .03, .74, 8); l.rotateZ((i % 2 ? 1 : -1)*.12); l.translate(i % 2 ? -.34 : .34, .37, i < 2 ? .28 : -.28); w.geo(l); }
    for(const e of seats) chairAt(w, e*.88, 0, e); w.end(once('plastic', () => kept(new THREE.MeshStandardMaterial({color:'#f3f1ea', roughness:.42}))), g, true); return g;
  }
  function chairAt(b, x, z, e){ b.box(.42, .035, .42, x, .44, z); b.box(.035, .05, .44, x - e*.2, .43, z); for(const i of [-1, 1]) for(const j of [-1, 1]){ cyl(b, .018, .44, x + i*.18, .22, z + j*.18, .024, 8); } for(let i = 0; i < 5; i++){ b.box(.025, .4, .05, x + e*.21, .67, z - .16 + i*.08); } b.box(.035, .07, .44, x + e*.215, .88, z); for(const j of [-1, 1]){ b.box(.36, .03, .05, x, .64, z + j*.21); b.box(.03, .2, .04, x - e*.16, .54, z + j*.21); } }
  /** noodles and a drink on a table */
  function meal(x, z){ const g = group(x, z, .4); add(new THREE.CylinderGeometry(.13, .1, .1, 20), std('#d8dadb', .35, .7), -.12, .82, .1, g); add(new THREE.CylinderGeometry(.12, .12, .01, 20), std('#d9622b', .5), -.12, .868, .1, g); add(new THREE.CylinderGeometry(.034, .034, .13, 14), std('#c8262d', .3, .5), .2, .83, -.1, g); }

  /** the shop: frame, wide windows with promotions, fridge, ice-cream chest, stacked water, a striped awning */
  function shop(){
    const f = batch(), w = batch(); f.box(8.7, .5, 4.7, -2, 3.52, 11); f.box(8.9, .08, 4.9, -2, 3.8, 11); for(const x of [-6.06, 2.06]) f.box(.24, 3.4, .3, x, 1.7, 8.98); for(const x of [-4.4, .4]) f.box(.07, 2.75, .08, x, 1.4, 8.98); f.box(8, .1, .1, -2, 2.76, 8.98); f.end(std('#1f8a55', .45, .1), root(), true);
    const g = canvasTex(1024, 128, (c, W, H) => { c.fillStyle = '#1f8a55'; c.fillRect(0, 0, W, H); c.fillStyle = '#ffd23c'; c.fillRect(0, H - 14, W, 14); c.fillStyle = '#fff'; c.font = `900 78px ${KO}`; c.fillText('하루마트 한강점', 40, 88); c.font = `700 34px ${KO}`; c.fillText('라면 · 치킨 · 편의점 · 24H', 610, 80); }); pic(8.3, 1.0, g, 1.25, -2, 3.3, 8.6, null, Math.PI); w.box(8.5, 1.1, .22, -2, 3.3, 8.74); w.end(std('#17653f', .5), root(), true);
    /* fridge wall on the left, drinks lit from inside */
    const F = [], cl = ['#d23b3b', '#f0b429', '#3f8ed6', '#59b36a', '#f3f3ee', '#8d5bb8']; for(let r = 0; r < 5; r++) for(let i = 0; i < 15; i++) F.push([1.6, .52 + r*.42, 9.5 + i*.19, .1, .26, .1, cl[(i*3 + r) % 6]]); add(box(.55, 2.35, 3.2), std('#eef2f4', .4), 1.78, 1.25, 10.9, root(), true); add(box(.02, 2.1, 3), glowC('#eef7ff', 1.0), 1.5, 1.3, 10.9, root()); many(new THREE.CylinderGeometry(.42, .5, 1, 10), gloss(), F.map(a => [1.42, ...a.slice(1)]));
    /* outside: chest freezer, cartons of water and noodles by the door */
    add(box(1.5, .82, .62), std('#f5f7f8', .35), -5.0, .41, 8.75 + .05, root(), true); add(box(1.44, .04, .56), GLASS_TINT, -5.0, .84, 8.8, root()); pic(1.4, .5, words(512, 176, '#2aa7dd', [['아이스크림', 92, '#ffffff', 116]]), 1.05, -5.0, .42, 8.47, null, Math.PI);
    const B = []; for(let r = 0; r < 4; r++) for(let i = 0; i < 3; i++) B.push([1.05 + i*.36, .17 + r*.3, 8.8, .33, .27, .33, r < 2 ? '#7fc3e6' : ['#e24a33', '#f0b429', '#e24a33'][i]]); many(CUBE(), gloss(), B, null, true);
    pic(.9, 1.15, words(256, 328, '#fff4d8', [['1+1', 110, '#d63a2f', 140], ['컵라면', 60, '#2b2620', 220], ['행사 중', 44, '#1f8a55', 286]]), 1.05, -.6 + 2.0, 1.95, 8.93, null, Math.PI);
    /* counter things: till, hot case with chicken */
    add(box(.42, .3, .3), DARK, -1.2, 1.2, 9.9, root(), true); add(box(.9, .5, .5), GLASS_TINT, -3.0, 1.3, 9.85, root()); many(new THREE.SphereGeometry(.5, 10, 8), matte(), Array.from({length:14}, (_, i) => [-3.34 + (i % 7)*.11, 1.12 + (i > 6 ? .08 : 0), 9.8 + (i % 2)*.12, .13, .1, .13, ['#c4772d', '#b5661f', '#d08a3c'][i % 3]]));
  }
  /** self-service cookers as they stand by the river: a steel cabinet, hot plate, water spout, display, a foil bowl on two of them */
  function cookers(steam){
    const s = batch(), d = batch(), r = batch(), bowl = batch(), soup = batch(); s.box(7.2, .92, 1.1, -11, .46, 8.35); s.box(7.3, .05, 1.2, -11, .945, 8.32); for(let i = 0; i < 6; i++) d.box(.02, .74, .02, -14 + i*1.2, .48, 7.79);
    for(let i = 0; i < 4; i++){ const x = -13.6 + i*1.75; s.box(.78, .95, .34, x, 1.44, 8.7); s.box(.5, .1, .5, x, 1.9, 8.52); cyl(s, .025, .2, x, 1.77, 8.34); r.box(.8, .26, .02, x, 1.72, 8.52); d.box(.46, .03, .46, x, .985, 8.2); d.box(.4, .2, .02, x, 1.42, 8.52); if(i % 2 === 0){ cyl(bowl, .19, .1, x, 1.05, 8.2, .15, 24); cyl(soup, .18, .012, x, 1.098, 8.2, .18, 24); steam(x, 1.3, 8.2); } }
    s.end(std('#cfd4d8', .3, .8), root(), true); d.end(DARK, root(), false); r.end(std('#c62828', .45), root(), false); bowl.end(std('#e6e8e8', .3, .75), root(), true); soup.end(std('#d8642a', .45), root(), false);
    const scr = words(256, 128, '#10181f', [['라면', 54, '#ffd257', 60], ['550ml · 4:00', 32, '#8ef0b0', 106]]); for(let i = 0; i < 4; i++) pic(.36, .17, scr, 1.3, -13.6 + i*1.75, 1.42, 8.5, null, Math.PI);
    /* canopy: striped cloth on posts, a bulb line, the sign in a box */
    const cloth = tex('ramenCloth', 1024, 128, (g, W, H) => { for(let i = 0; i < 20; i++){ g.fillStyle = i % 2 ? '#fff6ea' : '#c62828'; g.fillRect(i*W/20, 0, W/20 + 1, H); } }), cm = once('ramenClothM', () => kept(new THREE.MeshStandardMaterial({map:cloth, roughness:.85, side:THREE.DoubleSide}))), a = add(new THREE.PlaneGeometry(7.8, 2.9), cm, -11, 3.0, 8.1, root(), true); a.rotation.x = -Math.PI/2 + .13; const v = add(new THREE.PlaneGeometry(7.8, .3), cm, -11, 2.68, 6.67, root()); a.userData.noOcc = v.userData.noOcc = true;
    const p = batch(); for(const x of [-14.6, -7.4]){ cyl(p, .05, 2.75, x, 1.37, 7.2); cyl(p, .05, 3.2, x, 1.6, 9.3); p.box(.05, .05, 2.8, x, 2.92, 8.1, -.13); } p.box(7.5, 1.0, .16, -11, 3.75, 7.1); for(const x of [-14, -8]) p.box(.06, 1.2, .06, x, 3.1, 7.2); p.end(DARK, root(), true);
    pic(7.4, .96, canvasTex(1024, 134, (g, W, H) => { g.fillStyle = '#c62828'; g.fillRect(0, 0, W, H); g.fillStyle = '#fff'; g.font = `900 82px ${KO}`; g.fillText('한강 라면', 40, 96); g.fillStyle = '#ffe082'; g.font = `800 42px ${KO}`; g.fillText('ラーメン調理機 · 셀프', 520, 86); }), 1.25, -11, 3.75, 7.0, null, Math.PI);
    many(new THREE.SphereGeometry(.05, 10, 8), glowC('#ffd58a', 2), Array.from({length:13}, (_, i) => [-14.4 + i*.57, 2.5 - Math.sin(i/12*Math.PI*3 % Math.PI)*.1, 6.72, 1, 1, 1]));
  }
  /** a bin of the park: body, lid with the hole its rubbish fits through, pictogram plate */
  function bin(x, z, c, dark, hole){ const g = group(x, z); add(box(.78, .98, .74), std(c, .5), 0, .53, 0, g, true); add(box(.84, .16, .8), std(dark, .45), 0, 1.08, 0, g, true); const h = hole ? add(new THREE.CylinderGeometry(hole, hole, .02, 24), DARK, 0, 1.17, -.02, g) : add(box(.44, .02, .2), DARK, 0, 1.17, -.02, g); h.userData.noOcc = true; for(const s of [-1, 1]) add(box(.1, .06, .7), DARK, s*.3, .03, 0, g); }

  /** a pop-up shade tent: a dome open to the river, poles crossing over it, floor sheet and guy ropes */
  function tent(x, z, c, ry){
    const g = group(x, z, ry), m = new THREE.MeshStandardMaterial({color:c, roughness:.75, side:THREE.DoubleSide}), d = add(new THREE.SphereGeometry(1.3, 28, 12, Math.PI*.76, Math.PI*1.48, 0, Math.PI/2), m, 0, 0, 0, g, true); d.scale.set(1, .92, 1); d.userData.noOcc = true;
    const p = batch(); for(const r of [.72, -.72]){ const t = new THREE.TorusGeometry(1.31, .022, 6, 40, Math.PI); t.scale(1, .92, 1); t.rotateY(r); p.geo(t); } p.end(std('#f2f2ee', .4, .3), g, false); const f = add(new THREE.CircleGeometry(1.28, 28), std('#e9e4d6', .9), 0, .025, 0, g); f.rotation.x = -Math.PI/2; f.userData.noOcc = true; add(new THREE.CapsuleGeometry(.12, .5, 4, 10), std('#f7f0e2', .9), -.3, .14, .5, g).rotation.z = Math.PI/2; add(box(.36, .3, .24), std('#3c5a86', .8), .55, .17, .45, g, true);
  }
  /** a chequered mat with chicken in its box, drinks, a cooler */
  function mat(x, z, c, i){
    const t = tex('mat' + c, 256, 256, (g, W) => { g.fillStyle = '#fbf6ea'; g.fillRect(0, 0, W, W); g.fillStyle = c; g.globalAlpha = .55; for(let k = 0; k < 8; k += 2){ g.fillRect(k*32, 0, 32, W); g.fillRect(0, k*32, W, 32); } g.globalAlpha = 1; g.strokeStyle = c; g.lineWidth = 8; g.strokeRect(4, 4, W - 8, W - 8); }); flat(2.4, 1.9, x, .028, z, new THREE.MeshStandardMaterial({map:t, roughness:.95}));
    const g = group(x, z, hash(i)*2); add(box(.36, .1, .28), std('#d63a2f', .6), 0, .09, .35, g, true); many(new THREE.SphereGeometry(.5, 9, 7), matte(), Array.from({length:8}, (_, k) => [-.12 + (k % 4)*.08, .16, .3 + (k >> 2)*.1, .1, .08, .1, ['#c4772d', '#a95c1c'][k % 2]]), g); for(const e of [-1, 1]) add(new THREE.CylinderGeometry(.034, .034, .13, 12), std(e < 0 ? '#c8262d' : '#d7dde0', .3, .5), .34, .095, .3 + e*.09, g, true); add(box(.5, .32, .32), std('#4a90c4', .5), -.7, .19, -.5, g, true); add(box(.52, .06, .34), std('#f6f7f7', .5), -.7, .38, -.5, g, true);
  }
  /** the rental kiosk: a slim post with screen and rack bar */
  function kiosk(){
    const b = batch(), s = batch(); b.box(.44, 1.72, .26, 11.4, .86, -5.62); b.box(.52, .1, .34, 11.4, 1.76, -5.62); b.end(std('#2f8f4f', .4), root(), true); pic(.32, .42, words(192, 256, '#f3fbf5', [['따릉이', 46, '#2f8f4f', 66], ['대여', 58, '#17301f', 150], ['반납', 58, '#17301f', 218]]), 1.2, 11.4, 1.28, -5.48);
    for(let i = 0; i < 5; i++){ const x = 12.6 + i*.95; s.box(.1, .78, .16, x, .39, -5.88); s.box(.18, .22, .24, x, .8, -5.92); } s.box(4.6, .05, .3, 14.5, .025, -5.86); s.end(std('#aeb6bb', .4, .6), root(), true); many(new THREE.SphereGeometry(.5, 8, 6), glowC('#63e08a', 1.8), Array.from({length:5}, (_, i) => [12.6 + i*.95, .86, -5.79, .05, .05, .03]));
    const p = batch(); for(const x of [10.75, 12.05]) cyl(p, .03, 2.3, x, 1.15, -5.42); p.end(STEEL, root(), true);
  }
  /** delivery zone 3: painted square, sign on its post, a shelf for the bags */
  function delivery(){
    const t = tex('dz', 512, 512, (g, W) => { g.clearRect(0, 0, W, W); g.strokeStyle = '#ffc629'; g.lineWidth = 26; g.strokeRect(20, 20, W - 40, W - 40); g.fillStyle = '#ffc629'; g.textAlign = 'center'; g.font = `900 120px ${KO}`; g.fillText('배달존', W/2, 210); g.font = `900 220px ${KO}`; g.fillText('3', W/2, 430); }); flat(3.6, 3.6, -18, .03, 2.4, new THREE.MeshBasicMaterial({map:t, transparent:true, opacity:.85, depthWrite:false})); flat(6.6, 4.4, -18, .012, 2.8, PBR('pavers', 1.2, {color:'#efe7da'}));
    const s = batch(); for(const x of [-16.9, -15.5]) for(const z of [4.75, 5.15]) s.box(.04, 1.1, .04, x, .55, z); for(const y of [.35, .72, 1.08]) s.box(1.44, .03, .44, -16.2, y, 4.95); s.end(STEEL, root(), true); many(CUBE(), matte(), [[-16.6, .86, 4.95, .34, .26, .28, '#f4f1ea'], [-16.05, .84, 4.95, .3, .22, .26, '#e8b83a'], [-16.4, .48, 4.95, .36, .22, .28, '#d8c3a2']], null, true);
  }
  return {shore, bridge, train, tube, bank, water, cruiser, edge, table, meal, shop, cookers, bin, tent, mat, kiosk, delivery};
}
