// Building blocks shared by the scenes of days 4–7: the sea, the KTX, grave mounds, hillside houses, boats, far bridges, rides.
// Everything is made in code (no pictures or models of the real places); K is the game's own toolbox.
import { line as L } from './lines.js';

export function makeKit(K){
  const {THREE, V, add, box, ubox, plane, face, std, paint, glowC, PBR, floorPBR, boxPBR, canvasTex, signCanvas, markDyn, collectAndMerge, vnoise, QS, S, KO, JA, STEEL, CHROME, DARK, BLACK, WHITE, GLASS, GLASS_TINT, DARKGLASS,
    grassField, glowSprite, lightPool, hanokHall, idlePerson, randomPerson, pick, rand, player, suitcase, facing, wantFace, cam, toast, say, chime, learn, fail, refreshHUD, CHUNK, CL, catenary, tree, mountain, makeConveyor, convTick, placeStation, drawStationName, backdrop, ENVS, key, scene, HAIRS, SKINS, extend} = K;
  const W = {signs:0, chunks:['paddy', 'hills', 'river', 'namhae', 'isles', 'coast', 'coastStop']};

  /* a surface through a row of outlines: rings = [{z, pts:[[x,y]…]}], every outline with the same number of points */
  W.loft = (rings, mat, parent, colorAt) => {
    const n = rings[0].pts.length, pos = [], uv = [], idx = [], col = [], c = new THREE.Color();
    rings.forEach((r, j) => { for(let i=0;i<=n;i++){ const [x, y] = r.pts[i % n]; pos.push(x, y, r.z); uv.push(i/n, j/(rings.length - 1)); if(colorAt){ c.set(colorAt(x, y, r.z)); col.push(c.r, c.g, c.b); } } });
    for(let j=0;j<rings.length-1;j++) for(let i=0;i<n;i++){ const a = j*(n+1) + i, b = a + n + 1; idx.push(a, b, a+1, b, b+1, a+1); }
    let g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); if(colorAt) g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
    g.setIndex(idx); g.computeVertexNormals();
    return add(g, mat, 0, 0, 0, parent, true);
  };
  W.rrect = (w, h, y0, r, seg=6) => { const p = [], hw = w/2; for(const [cx, cy, a0] of [[hw - r, y0 + r, -Math.PI/2], [hw - r, y0 + h - r, 0], [-hw + r, y0 + h - r, Math.PI/2], [-hw + r, y0 + r, Math.PI]]) for(let i=0;i<=seg;i++){ const a = a0 + i/seg*Math.PI/2; p.push([cx + Math.cos(a)*r, cy + Math.sin(a)*r]); } return p; };
  const vcol = extend(new THREE.MeshPhysicalMaterial({vertexColors:true, roughness:.28, metalness:.25, clearcoat:.8, clearcoatRoughness:.1, side:THREE.DoubleSide}));

  /* fewer draw calls: plain painted parts take their colour along in the vertices and share one of a few materials, so the
     page's merging puts hundreds of them into one mesh. Textured, see-through and moving parts stay as they are */
  const flat = new Map(), steps = [.25, .5, .75, 1];
  const flatMat = m => {
    if(m.type === 'MeshBasicMaterial'){ if(!flat.has('glow')) flat.set('glow', extend(new THREE.MeshBasicMaterial({vertexColors:true}))); return flat.get('glow'); }
    const r = steps.reduce((a, b) => Math.abs(b - m.roughness) < Math.abs(a - m.roughness) ? b : a), me = m.metalness < .2 ? 0 : m.metalness < .8 ? .45 : .95, id = r + '|' + me;
    if(!flat.has(id)) flat.set(id, extend(new THREE.MeshStandardMaterial({vertexColors:true, roughness:r, metalness:me}))); return flat.get(id);
  };
  W.flatten = root => root.traverse(o => {
    if(!o.isMesh || o.isInstancedMesh || o.isSkinnedMesh || o.userData.keep || o.userData.ceiling || Array.isArray(o.material)) return;
    const m = o.material, g = o.geometry; if((m.type !== 'MeshStandardMaterial' && m.type !== 'MeshBasicMaterial') || m.transparent || m.vertexColors || m.side !== THREE.FrontSide || m.fog === false || m.map || m.normalMap || m.bumpMap || m.roughnessMap || m.envMapIntensity > 1 || (m.emissive && m.emissive.getHex()) || !g.attributes.uv || g.attributes.color) return;
    for(let a = o; a && a !== root; a = a.parent) if(a.userData.dynamic || !a.visible) return;
    const n = g.attributes.position.count, c = new Float32Array(n*3); for(let i=0;i<n;i++){ c[i*3] = m.color.r; c[i*3 + 1] = m.color.g; c[i*3 + 2] = m.color.b; }
    g.setAttribute('color', new THREE.BufferAttribute(c, 3)); o.material = flatMat(m);
  });

  /* a thing that moves as one piece: its parts become a few meshes */
  W.pack = g => { g.userData.dynamic = false; W.flatten(g); collectAndMerge(g, {occ:false, local:true}); g.userData.dynamic = true; return g; };

  /* the sea: mirrors the scene on good phones and PCs, a plain rippled sheet on the lowest setting */
  W.sea = (A, {x=0, z=0, w=1600, d=1600, y=-1.2, color=0x1c5468, sun=0xfff0d0, wave=1.2, size=.7}={}) => {
    let m;
    if(QS().water){
      const n = QS().key === 'high' || QS().key === 'plus' ? 512 : 256;
      m = new K.Water(new THREE.PlaneGeometry(w, d), {textureWidth:n, textureHeight:n, waterNormals:K.getTex('water').normalMap, clipBias:.003, sunDirection:K.SUN.clone(), sunColor:sun, waterColor:color, distortionScale:wave, fog:true, alpha:1});
      m.material.uniforms.size.value = size; m.position.set(x, y, z); K.LR.add(m); markDyn(m); m.userData.noAO = true;
      // the mirror image leaves people and small things out: nobody misses them in the waves, and it nearly halves the drawing
      const draw = m.onBeforeRender; let odd = false; m.onBeforeRender = function(...a){ if(n < 512 && (odd = !odd) && m.userData.drawn) return; m.userData.drawn = true;   // phones: a new mirror image every other frame
        const off = [...K.npcs, player, suitcase, ...(A.noMirror || [])].filter(o => o && o.visible); for(const o of off) o.visible = false; draw.apply(this, a); for(const o of off) o.visible = true; };
    }else{
      const wm = new THREE.MeshStandardMaterial({color, roughness:.2, metalness:.55, normalMap:K.getTex('water').normalMap.clone()}); wm.normalMap.repeat.set(w/8, d/8); wm.normalMap.needsUpdate = true; wm.normalScale.set(.35, .35);
      A.waterTex = wm.normalMap; m = add(plane(w, d), wm, x, y, z);
    }
    m.rotation.x = -Math.PI/2; m.userData.noOcc = true; m.userData.keep = true; A.water = m; return m;
  };
  W.seaTick = (A, dt, k=.6) => { const u = A.water?.material.uniforms; if(u?.time){ u.time.value += dt*k; u.sunDirection.value.copy(K.SUN); } else if(A.waterTex){ A.waterTex.offset.x += dt*.01; A.waterTex.offset.y += dt*.006; } };

  /* a Silla grave mound: a smooth grass dome, tufts on its slope; walking into its circle means climbing it */
  const domeY = (q, h) => h * Math.pow(Math.max(0, 1 - q*q), 1.25);
  W.mound = (A, x, z, r, h, o={}) => {
    const g = new THREE.CircleGeometry(r, 56), rs = new THREE.RingGeometry(.01, r, 64, 18); g.dispose(); rs.rotateX(-Math.PI/2);
    const p = rs.attributes.position, uv = rs.attributes.uv;
    for(let i=0;i<p.count;i++){ const px = p.getX(i), pz = p.getZ(i), q = Math.hypot(px, pz)/r; p.setY(i, domeY(q, h) + (vnoise(px*.35 + x + 60, pz*.35 + z + 200, 256) - .5)*.25*(1 - q)); uv.setXY(i, px, pz); }
    rs.computeVertexNormals();
    const m = add(rs, PBR('grass', 3.2, {color:o.color || '#dfe8bd'}), x, .01, z, K.LR, true); m.userData.occ = true;
    const im = grassField(-1, -1, 1, 1, Math.round(r*r*9));
    if(im){ const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), up = V(0,1,0), n = V(0,0,0), s = V(0,0,0), at = V(0,0,0);
      for(let i=0;i<im.count;i++){ const a = Math.random()*7, d = Math.sqrt(Math.random())*.985, y = domeY(d, h), e = (domeY(Math.min(1, d + .02), h) - y)/(.02*r); n.set(-Math.cos(a)*e, 1, -Math.sin(a)*e).normalize(); q.setFromUnitVectors(up, n); const k = (.35 + Math.random()*.35)*(o.mown ? .62 : 1); s.set(k, k*(o.mown ? .7 : 1), k); at.set(x + Math.cos(a)*d*r, y - .02, z + Math.sin(a)*d*r); im.setMatrixAt(i, m4.compose(at, q, s)); }
      im.instanceMatrix.needsUpdate = true; im.computeBoundingSphere(); }
    A.mounds.push([x, z, r]); return m;
  };

  /* KTX: a long blue-and-white train; the power car's nose points to -z (dir -1) or +z */
  W.ktx = (cars, o={}) => {
    const g = new THREE.Group(); markDyn(g); K.LR.add(g);
    const WD = 2.95, H = 3.5, Y = .35, blue = '#1b4f9c', white = '#eef1f4', dk = '#10151c', LEN = 18;
    const paintAt = (x, y, z) => { const t = z > 0 ? 0 : -z/7.5; if(t > .2 && t < .56 && y > 2.05 + t*.1 && Math.abs(x) < 1.25) return dk; return y < 1.0 ? blue : y > 1.0 && y < 1.12 ? '#9fb4cf' : white; };
    const rings = []; for(let i=0;i<=16;i++){ const t = i/16, k = Math.sqrt(1 - t*t*.985); rings.push({z:-t*7.5, pts:W.rrect(WD*(.42 + .58*k), .55 + (H - .55)*Math.pow(k, 1.25), Y + t*.12, .2 + .28*k)}); }
    const nose = new THREE.Group(); nose.position.z = -.0; g.add(nose);
    W.loft([{z:10.4, pts:W.rrect(WD, H, Y, .48)}, ...rings], vcol, nose, paintAt);
    for(const s of [-1, 1]){ add(new THREE.SphereGeometry(.13, 10, 8), glowC('#fff7e0', 2.4), s*.82, 1.08, -6.1, nose); add(box(.03, .8, .55), DARKGLASS, s*1.478, 2.5, 1.2, nose); }
    const side = extend.tex('ktxSide', () => canvasTex(2048, 400, (c, w, h) => { c.fillStyle = white; c.fillRect(0,0,w,h); c.fillStyle = blue; c.fillRect(0, h*.80, w, h*.2); c.fillStyle = '#9fb4cf'; c.fillRect(0, h*.775, w, 7);
      c.fillStyle = '#18222d'; c.beginPath(); c.roundRect(190, 96, w - 380, 118, 26); c.fill();
      for(let i=0;i<10;i++){ const gr = c.createLinearGradient(0, 100, 0, 210); gr.addColorStop(0, '#5c7488'); gr.addColorStop(1, '#22303c'); c.fillStyle = gr; c.beginPath(); c.roundRect(206 + i*164, 104, 146, 102, 18); c.fill(); }
      c.fillStyle = blue; c.font = `italic 900 74px ${KO}`; c.fillText('KTX', 940, 74); }));
    const sm = extend(new THREE.MeshStandardMaterial({map:side, roughness:.3, metalness:.25}), 'ktxSideM');
    for(let i=0;i<cars;i++){
      const z = 10.9 + LEN/2 + i*(LEN + .5), c = new THREE.Group(); c.position.z = z; g.add(c);
      W.loft([{z:-LEN/2, pts:W.rrect(WD, H, Y, .48)}, {z:LEN/2, pts:W.rrect(WD, H, Y, .48)}], vcol, c, (x, y) => y < 1.0 ? blue : white);
      for(const s of [-1, 1]){ const f = add(plane(LEN - .1, H - .95), sm, s*1.482, Y + H/2 - .05, 0, c); f.rotation.y = s*Math.PI/2;
        for(const e of [-1, 1]){ add(box(.03, 2.1, 1.0), std('#c5d0dc', .35, .5), s*1.49, 2.12, e*(LEN/2 - 1.1), c); add(box(.035, .8, .5), DARKGLASS, s*1.492, 2.5, e*(LEN/2 - 1.1), c);
          const no = signCanvas(128, 128, '#ffffff', [[`${(o.first || 6) + i}`, 92, blue, 96]]); const f2 = face(no, .42, .42, s*1.5, 2.35, e*(LEN/2 - 2.1), s*Math.PI/2, c); f2.material.color.setScalar(1); } }
      add(box(2.3, .5, LEN - 2), DARK, 0, .25, 0, c); add(box(WD - .3, .5, .5), BLACK, 0, 1.9, -LEN/2 - .25, c);
      for(const e of [-1, 1]) for(const q of [-1, 1]) for(const s of [-1, 1]) add(new THREE.CylinderGeometry(.42, .42, .1, 18), DARK, s*.75, .42, e*(LEN/2 - 3) + q*1.2, c).rotation.z = Math.PI/2;
    }
    if(o.tail){ const t = nose.clone(); t.rotation.y = Math.PI; t.position.z = 10.9 + cars*(LEN + .5) + 10.4; g.add(t); }
    W.pack(g);
    if(o.dir === 1) g.rotation.y = Math.PI;
    return g;
  };

  /* inside: 2 + 2 seats, luggage racks, wide windows. Rows 1–14, A is the window on the left (x < 0), D on the right */
  W.rowZ = r => -9.3 + (r - 1)*1.36;
  W.ktxCar = (T, o) => K.rebuilt(13, B => ktxCar(T, o, B));
  const ktxCar = (T, o, B) => {   // B: the parts of photo/ride.js, or null
    const HW = 1.48, H = 2.3, LEN = 11.7;
    T.doorZ = [-10.6, 10.6];
    floorPBR(2.96, 23.4, 0, 0, 0, 'fabric', .8, {color:'#5b6473'}); add(box(.62, .012, 23), PBR('fabric', .6, {color:'#5d7096'}), 0, .008, 0);
    const wall = std('#ebe7df', .5), trim = std('#c9b48e', .5), ce = add(new THREE.CylinderGeometry(2.6, 2.6, 23.4, 28, 1, true, -.6, 1.2), new THREE.MeshStandardMaterial({color:'#f5f4f0', roughness:.55, side:THREE.BackSide}), 0, H - 2.35, 0);
    ce.rotation.set(Math.PI/2, Math.PI, 0); ce.userData.ceiling = true; ce.userData.keep = true; add(box(3.2, .1, 23.6), std('#d9dde1', .6, .3), 0, H + .32, 0).userData.ceiling = true;
    if(B) B.ktx(W.rowZ, HW, H, LEN);
    for(const s of [-1, 1]){
      if(!B){ add(box(.08, .86, 23.4), wall, s*HW, .43, 0, K.LR, true); add(box(.08, .5, 23.4), wall, s*HW, H - .25, 0, K.LR, true); add(box(.1, .05, 23.4), trim, s*(HW - .01), .88, 0); }
      const gl = add(plane(23, .96), GLASS, s*(HW - .02), 1.35, 0); gl.rotation.y = -s*Math.PI/2;
      if(!B) for(let r=1;r<=15;r+=2){ add(box(.1, .98, .3), wall, s*HW, 1.36, W.rowZ(r) - .5, K.LR, true); add(box(.03, .24, 2.35), std('#d8d2c2', .8), s*(HW - .05), 1.72, W.rowZ(r) + .85); }
      if(!B){ add(box(.42, .03, 21), GLASS_TINT, s*1.24, 1.98, 0); add(box(.03, .06, 21), CHROME, s*1.03, 1.99, 0); add(box(.12, .02, 21), glowC('#fff6e2', 1.5), s*1.3, 1.94, 0);
      for(let i=0;i<9;i++) if(Math.random() < .7) add(box(.32, .24, .5), std(pick(['#2f4a6d', '#7a2e2e', '#30343a', '#c9a26a', '#5a7a5e']), .7), s*1.25, 2.12, -9 + i*2.2 + rand(-.3, .3));
      add(box(2.96, H + .2, .1), wall, 0, H/2, s*(LEN + .05), K.LR, true).userData.occ = true; add(box(.86, 1.95, .03), DARKGLASS, 0, 1.0, s*(LEN - .01)); }
      face(signCanvas(1024, 128, '#101820', [[o.led, 62, '#ffc24a', 86]]), 1.5, .19, 0, 2.17, s*(LEN - .04), s > 0 ? Math.PI : 0);
      add(box(.16, .02, 23), glowC('#fffaf0', 1.4), s*.42, H + .13, 0);
    }
    const fab = PBR('fabric', .4, {color:'#7487ab'}), cloth = std('#f3f0e8', .8), kit = []; T.seatRects = [];
    for(let r=1;r<=14;r++){ const z = W.rowZ(r);
      for(const x of [-1.08, -.6, .6, 1.08]){ if(B){ kit.push([x, z, 0, '#5f76a3']); continue; } const g = new THREE.Group(); g.position.set(x, 0, z); K.LR.add(g); add(ubox(.44, .13, .48), fab, 0, .42, 0, g, true); const b = add(ubox(.44, .74, .13), fab, 0, .86, .26, g, true); b.rotation.x = .16; const c = add(box(.36, .2, .03), cloth, 0, 1.14, .235, g); c.rotation.x = .16; add(box(.4, .02, .28), std('#2b2f36', .5), 0, .74, .4, g); }
      for(const s of [-1, 1]){ if(!B) for(const x of [.36, .84, 1.31]) add(box(.05, .05, .4), DARK, s*x, .62, z, K.LR, true); if(!B) add(box(.9, .3, .3), DARK, s*.84, .2, z); T.seatRects.push(s < 0 ? [-1.4, -.36, z - .3, z + .36] : [.36, 1.4, z - .3, z + .36]);
        face(signCanvas(256, 64, '#f4f1ea', [[s < 0 ? `${r}  A·B` : `${r}  C·D`, 42, '#1b4f9c', 47]]), .44, .11, s*1.02, 1.88, z + .05, Math.PI); } }
    if(B) B.seats(kit, {cloth:'#f3f0e8', shell:'#cfd4d9', tray:'#aeb6be', arms:'#30353c', net:'#2a2f37', leg:true});
  };
  W.passengers = (free, n) => { const free2 = new Set(free); for(let r=1;r<=14;r++) for(const [c, x] of [['A',-1.08],['B',-.6],['C',.6],['D',1.08]]){ if(free2.has(r + c) || Math.random() > n*QS().crowd) continue; const p = idlePerson(x, 0, W.rowZ(r) - .04, Math.PI, null); p.userData.pose = pick(['sit', 'sitPhone', 'sit']); } };
  W.sit = (x, z, face=[0, -1], y=0) => { player.position.set(x, y, z); facing.set(face[0], 0, face[1]); wantFace.copy(facing); player.userData.pose = 'sit'; suitcase.visible = false; K.LEVEL.seated = true; cam.yaw = Math.atan2(-face[0], -face[1]) + .5; };
  W.stand = (x, z, y=0) => { player.position.set(x, y, z); player.userData.pose = 'free'; K.LEVEL.seated = false; };

  /* ---------- what passes by the window (more pieces for the game's conveyor) ---------- */
  const rail = (g, o) => { boxPBR(5, .4, CL, 0, o.gy + .15, 0, 'concrete', 2, {color:'#8f877a'}, g); for(const x of [-.72, .72]) add(box(.08, .12, CL), STEEL, x, o.gy + .42, 0, g); catenary(g, o); };
  const farm = (g, x, y, z, ry) => { const h = new THREE.Group(); h.position.set(x, y, z); h.rotation.y = ry; g.add(h); add(box(8, 2.6, 5), std(pick(['#efe9dc', '#e4ddcc', '#dfe6e8']), .85), 0, 1.3, 0, h, true); for(const s of [-1, 1]){ const r = add(box(8.8, .16, 3.3), std(pick(['#3f6fa8', '#b5523a', '#4c7a5a']), .6), 0, 3.15, s*1.4, h, true); r.rotation.x = s*.42; } add(box(1, 1.9, .06), DARK, 0, .95, 2.53, h); };
  CHUNK.paddy = (g, o) => {
    floorPBR(300, CL, 0, o.gy - .7, 0, 'grass', 6, {color:'#e6e4b8'}, g); rail(g, o);
    for(const s of [-1, 1]) for(let i=0;i<3;i++) for(let j=0;j<2;j++){ const x = s*(16 + i*26), z = -10 + j*20; floorPBR(24, 18.4, x, o.gy - .66, z, 'grass', 2.2, {color:pick(['#e9d774', '#d6dd7c', '#bcd77a', '#f0d56a'])}, g); }
    if(Math.random() < .6) for(let i=0;i<4;i++){ const h = add(new THREE.CylinderGeometry(2.6, 2.6, 16, 14, 1, true, 0, Math.PI), std('#f3f6f7', .35), (g.id % 2 ? -1 : 1)*(26 + i*6), o.gy - .7, 0, g); h.rotation.set(Math.PI/2, 0, Math.PI/2); h.rotation.z = Math.PI/2; h.material.side = THREE.DoubleSide; }
    for(let i=0;i<3;i++) farm(g, pick([-1, 1])*rand(48, 80), o.gy - .7, rand(-14, 14), rand(-.6, .6));
    for(const s of [-1, 1]){ const hl = add(new THREE.SphereGeometry(40, 20, 10, 0, 7, 0, Math.PI/2), std(pick(['#5f7d52', '#6b875a', '#56754f']), 1), s*rand(118, 140), o.gy - 4, 0, g); hl.scale.set(.8, rand(.35, .7), .62); }
  };
  CHUNK.hills = (g, o) => {
    floorPBR(300, CL, 0, o.gy, 0, 'grass', 6, {}, g); rail(g, o);
    for(const s of [-1, 1]){ const b = add(new THREE.CylinderGeometry(22, 22, CL, 20, 1, false, 0, Math.PI), PBR('grass', 5, {color:'#cfe0a6'}), s*30, o.gy - 6, 0, g); b.rotation.set(0, 0, Math.PI/2); b.rotation.set(Math.PI/2, 0, 0); b.scale.set(1, 1, .8);
      for(let i=0;i<5;i++) tree(s*rand(10, 26), rand(-18, 18), {h:rand(5, 8), kind:pick(['pine', 'pine', 'zelkova']), parent:g}).position.y = o.gy + rand(.6, 4); }
  };
  CHUNK.river = (g, o) => {
    const w = add(plane(150, CL), new THREE.MeshStandardMaterial({color:'#4d8a90', roughness:.08, metalness:.25, normalMap:PBR('water', 6).normalMap}), -84, o.gy - 2.4, 0, g); w.rotation.x = -Math.PI/2;
    floorPBR(20, CL, -14, o.gy - .8, 0, 'concrete', 5, {color:'#e7dcbc'}, g); floorPBR(150, CL, 71, o.gy - .1, 0, 'grass', 6, {}, g); rail(g, o);
    for(let i=0;i<4;i++) tree(rand(8, 22), rand(-18, 18), {h:6, kind:'pine', parent:g}).position.y = o.gy;
    for(const x of [-190, 60]){ const hl = add(new THREE.SphereGeometry(44, 20, 10, 0, 7, 0, Math.PI/2), std('#55744f', 1), x, o.gy - 4, 0, g); hl.scale.set(.7, .8, .6); }
  };
  const road = (g, o) => { floorPBR(26, CL, 2, o.gy, 0, 'asphalt', 5, {}, g); for(const x of [-1.9, 5.6]) for(let z=-CL/2;z<CL/2;z+=8) add(plane(.15, 4), std('#f2f2ee', .7), x, o.gy + .01, z, g).rotation.x = -Math.PI/2; for(const x of [-9.8, 1.8, 13.6]){ add(box(.08, .32, CL), STEEL, x, o.gy + .7, 0, g); for(let z=-CL/2;z<CL/2;z+=4) add(box(.1, .7, .1), STEEL, x, o.gy + .35, z, g); }
    o.cars = []; for(const [x, rel] of [[-4.2, 5], [7.6, -50]]) if(Math.random() < .5){ const c = K.car(pick(['#e9edf1', '#2b2f36', '#9aa1a8', '#1b3f73', '#8b1e2e']), pick(['sedan', 'suv', 'hatch'])); c.position.set(x, o.gy, rand(-15, 15)); c.rotation.y = Math.PI/2; c.userData.rel = rel; g.add(c); o.cars.push(c); } };
  CHUNK.namhae = (g, o) => {
    floorPBR(300, CL, 0, o.gy - .3, 0, 'grass', 6, {}, g); road(g, o);
    for(const s of [-1, 1]){ const hl = add(new THREE.SphereGeometry(40, 22, 12, 0, 7, 0, Math.PI/2), PBR('grass', 5, {color:'#b9cf93'}), s*rand(56, 72), o.gy - 3, 0, g); hl.scale.set(.8, rand(.3, .6), .62); for(let i=0;i<3;i++) tree(s*rand(18, 28), rand(-18, 18), {h:rand(5, 8), kind:pick(['pine', 'pine', 'zelkova']), parent:g}).position.y = o.gy; }
    if(o.first ??= !W.signs++){ const gm = std('#6d747b', .5, .6); for(const x of [-10.4, 1.2]) add(box(.35, 7, .35), gm, x, o.gy + 3.5, 0, g); add(box(12, .5, .5), gm, -4.6, o.gy + 6.9, 0, g); const t = signCanvas(1024, 256, '#1f6f3e', [['여수  Yeosu', 92, '#fff', 116, 512], ['순천 · 광양', 58, '#fff', 206, 512]]); face(t, 7.4, 1.85, -4.6, o.gy + 6.1, .3, 0, g); }
  };
  CHUNK.isles = (g, o) => {
    const w = add(plane(500, CL), new THREE.MeshStandardMaterial({color:'#2f6f86', roughness:.07, metalness:.25, normalMap:PBR('water', 6).normalMap}), 0, -26, 0, g); w.rotation.x = -Math.PI/2; road(g, o); boxPBR(26, 1.6, CL, 2, o.gy - .85, 0, 'concrete', 3, {color:'#b5b1a9'}, g, true);
    for(const s of [-1, 1]) if(Math.random() < .7){ const i = add(new THREE.SphereGeometry(16, 20, 10, 0, 7, 0, Math.PI/2), PBR('grass', 4, {color:'#9fbb7e'}), s*rand(60, 170), -28, rand(-10, 10), g); i.scale.set(rand(.8, 1.5), rand(.5, .9), .9); }
    for(const x of [-10.6, 14.6]) for(let z=-CL/2;z<CL/2;z+=10) add(box(.12, 1.5, .12), WHITE, x, o.gy + .8, z, g);
  };
  /* clear sea air: far shores must stay visible from the cable car and the beach */
  ENVS.sea = {...ENVS.day, fog:['#c3d8e6', .0011]};
  K.STN['경주'] = ['キョンジュ', '慶州']; K.STN['용산'] = ['ヨンサン', '龍山'];

  /* one ride by train or bus: seated → running (things said on the way) → the arrival announcement → standing at the stop */
  W.rideStart = (A, R) => { const T = A.T; T.R = R; T.phase = 'wait'; T.v = 0; T.timer = 0; T.segIdx = 0; T.said = 0; makeConveyor(T, R); if(R.env === 'ride') T.back = backdrop('sea'); };
  W.rideTick = (A, dt) => {
    const T = A.T, R = T.R; if(T.phase === 'wait') return;
    if(T.phase === 'run'){ T.v = Math.min(R.vmax, T.v + dt*3.2); if(!S.ui) T.timer += dt; const e = R.events[T.said]; if(e && T.timer > e[0] && !S.ui){ T.said++; e[1](); }
      if(T.timer > R.run && !S.ui){ T.phase = 'arrive'; const a = typeof R.announce === 'string' ? L(R.announce) : R.announce; chime(); say(a.ko); toast(a.ko, a.ja, 3600); learn(a);
        if(R.stopType){ const D = placeStation(T, R, T.v*T.v/(2*3), R.stopType); T.brake = T.v*T.v/(2*D); for(const n of T.stationChunk.userData.o.names || []) drawStationName(n, R.stop, R.color); } else { T.brake = 4; } } }
    else if(T.phase === 'arrive'){ const rem = R.stopType ? -(T.stationChunk?.position.z ?? 0) : null; T.v = rem == null ? Math.max(0, T.v - T.brake*dt) : Math.max(0, Math.sqrt(Math.max(0, 2*T.brake*rem))); if(T.v < .06 || (rem != null && rem < .05)){ T.v = 0; T.phase = 'stop'; T.timer = 0; R.onStop && R.onStop(); } }
    if(T.stationChunk && T.phase === 'stop') for(const d of T.stationChunk.userData.o.psd || []){ const w = d.userData.side === 1 ? d.userData.open : d.userData.home; d.position.z += (w - d.position.z)*(1 - Math.exp(-dt*5)); }
    convTick(T, R, dt);
    const mid = T.active.find(g => Math.abs(g.position.z) < CL/2), dark = mid && mid.userData.type === 'tunnel', E = ENVS[R.env];
    key.intensity += ((dark ? .08 : E.key[1]) - key.intensity)*Math.min(1, dt*2.5); scene.environmentIntensity += ((dark ? .5 : E.envI) - scene.environmentIntensity)*Math.min(1, dt*2.5); if(T.back) T.back.visible = !dark;
  };
  W.rideSkip = A => { const T = A.T; if(T.phase === 'run'){ while(T.R.events[T.said] && !T.R.events[T.said][2]) T.said++; T.timer = T.R.events[T.said] ? T.R.events[T.said][0] : T.R.run + .01; } };

  /* ---------- the coast ---------- */
  W.boat = (x, z, ry, o={}) => {
    const g = new THREE.Group(); g.position.set(x, o.y ?? -1.2, z); g.rotation.y = ry; markDyn(g); K.LR.add(g); const len = o.len || 11, hull = o.hull || '#f2f4f5', w = len*.28;
    const rings = []; for(let i=0;i<=10;i++){ const t = i/10, k = t < .55 ? .86 + .14*(t/.55) : Math.sqrt(Math.max(.0004, 1 - Math.pow((t - .55)/.45, 2.2))), top = 1.25 + Math.pow(t, 3)*.9; rings.push({z:-(t - .5)*len, pts:[[-w/2*k*.55, -.3], [w/2*k*.55, -.3], [w/2*k, top - .35], [w/2*k*1.02, top], [w/2*k*.9, top], [-w/2*k*.9, top], [-w/2*k*1.02, top], [-w/2*k, top - .35]]}); }
    W.loft(rings, vcol, g, (px, y) => y < .1 ? '#a03a32' : y > .85 && y < 1.6 ? (o.band || '#2d6fb5') : hull);
    add(box(w*.82, .06, len*.7), std('#5b8f86', .8), 0, 1.02, .6, g); add(box(w*.55, 1.7, len*.2), std('#f7f7f4', .5), 0, 1.9, len*.16, g, true); add(box(w*.57, .55, len*.202), DARKGLASS, 0, 2.2, len*.16, g); add(box(w*.62, .1, len*.24), std(o.band || '#2d6fb5', .5), 0, 2.8, len*.16, g, true);
    add(new THREE.CylinderGeometry(.05, .07, 3.6, 8), WHITE, 0, 4.2, len*.2, g, true); add(box(.06, .06, len*.55), WHITE, 0, 4.6, -.4, g);
    if(o.lamps) for(let i=0;i<7;i++){ add(new THREE.SphereGeometry(.17, 10, 8), std('#fdfbe8', .2), 0, 4.32, -len*.3 + i*len*.085, g); if(o.lamps === 'on') glowSprite(0, 4.32, -len*.3 + i*len*.085, 1.4, '#fff4d0', .7, false, g); }
    for(let i=0;i<4;i++) add(new THREE.TorusGeometry(.26, .1, 6, 14), BLACK, w*.5, .8, -len*.2 + i*len*.16, g).rotation.y = Math.PI/2;
    W.pack(g); g.userData.y0 = g.position.y; return g;
  };
  W.gull = () => { const g = new THREE.Group(), w = std('#fafaf8', .7), gr = std('#9aa6b0', .7); K.markDyn(g); K.LR.add(g); const b = add(new THREE.SphereGeometry(.13, 14, 10), w, 0, .2, 0, g, true); b.scale.set(.8, .8, 1.6); add(new THREE.SphereGeometry(.075, 12, 8), w, 0, .36, .17, g, true); add(new THREE.ConeGeometry(.022, .1, 6), std('#f0a52a', .5), 0, .35, .27, g).rotation.x = Math.PI/2; for(const s of [-1, 1]){ add(new THREE.SphereGeometry(.011, 6, 5), BLACK, s*.055, .38, .22, g); add(new THREE.CylinderGeometry(.008, .008, .12, 5), std('#f0a52a', .5), s*.05, .06, 0, g); } g.userData.wings = [-1, 1].map(s => { const p = new THREE.Group(); p.position.set(s*.08, .26, 0); g.add(p); const m = add(box(.42, .015, .16), gr, s*.21, 0, -.02, p, true); m.rotation.y = s*.12; return p; }); g.userData.seed = Math.random()*9; W.pack(g); return g; };
  W.bob = (list, t) => list.forEach((b, i) => { b.position.y = b.userData.y0 + Math.sin(t*.9 + i*1.7)*.09; b.rotation.z = Math.sin(t*.7 + i)*.025; });
  W.lighthouse = (x, y, z, color, h=9, parent) => { const g = new THREE.Group(); g.position.set(x, y, z); (parent || K.LR).add(g); const m = std(color, .5); add(new THREE.CylinderGeometry(h*.09, h*.15, h*.75, 20), m, 0, h*.375, 0, g, true); add(new THREE.CylinderGeometry(h*.14, h*.12, h*.05, 20), m, 0, h*.77, 0, g, true); add(new THREE.CylinderGeometry(h*.07, h*.07, h*.13, 14), GLASS_TINT, 0, h*.86, 0, g); add(new THREE.SphereGeometry(h*.085, 16, 8, 0, 7, 0, Math.PI/2), m, 0, h*.92, 0, g); add(new THREE.SphereGeometry(h*.03, 8, 6), glowC('#fff3c0', 2.4), 0, h*.86, 0, g); return g; };
  W.island = (x, z, r, h, color='#5f7f58') => mountain(x, z, r, h, color);
  /* a cable-stayed bridge along x between two shores: one A-shaped tower at each end of the main span */
  W.stayed = (x, y, z, span, o={}) => {
    const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.y = o.ry || 0; K.LR.add(g); const tm = std(o.color || '#eef0f0', .5), T = o.h || span*.24, L2 = span/2;
    add(box(span*2, 2.2, 11), std('#cfd3d4', .6), 0, 0, 0, g, true); for(const s of [-1, 1]) add(box(span*2, 1.1, .2), WHITE, 0, 1.6, s*5.3, g);
    const lit = [];
    for(const s of [-1, 1]){ const px = s*L2; for(const q of [-1, 1]){ const h = T + y, l = add(box(2, h, 2.2), tm, px, T/2 - y/2, q*(3.4 + 1.2), g, true); l.rotation.x = -q*.075; lit.push(l); } add(box(2.2, T*.3, 2.6), tm, px, T*.92, 0, g, true); add(box(2.2, 1.6, 10), tm, px, -1.6, 0, g);
      const cable = std('#e8ecee', .5); for(let i=1;i<=9;i++) for(const e of [-1, 1]) for(const q of [-1, 1]){ const a = V(px, T*(.74 + i*.032), q*.8), b = V(px + e*i*L2*.105, 1, q*5), len = a.distanceTo(b), c = add(new THREE.CylinderGeometry(.13, .13, len, 5), o.night ? glowC(o.night, .9) : cable, (a.x + b.x)/2, (a.y + b.y)/2, (a.z + b.z)/2, g); c.quaternion.setFromUnitVectors(V(0,1,0), b.sub(a).normalize()); } }
    if(o.night){ for(let i=-span;i<=span;i+=span/14) glowSprite(i, 2.6, 5.4, 7, i % 2 ? '#ffd890' : '#ffe9c0', .7, false, g); }
    return g;
  };
  /* a plastered house on a slope, painted, flat roof with a blue water tank */
  W.hillHouse = (x, y, z, w, d, h, color, ry=0, o={}) => {
    const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.y = ry; (o.parent || K.LR).add(g);
    boxPBR(w, h + 6, d, 0, h/2 - 3, 0, 'concrete', 3, {color}, g, true).userData.occ = true; add(box(w + .3, .22, d + .3), std('#e9e6de', .8), 0, h + .05, 0, g, true); add(box(w + .1, .5, .12), std(color, .8), 0, h + .35, d/2, g); add(box(.12, .5, d), std(color, .8), w/2, h + .35, 0, g); add(box(.12, .5, d), std(color, .8), -w/2, h + .35, 0, g);
    const n = Math.max(1, Math.round(w/2.2)), fl = Math.max(1, Math.round(h/2.8)); for(let f=0;f<fl;f++) for(let i=0;i<n;i++){ const wx = -w/2 + (i + .5)*w/n, wy = 1.5 + f*2.8; if(!f && i === (n >> 1)){ add(box(.95, 2, .08), std(pick(['#3f6f9f', '#8a4a34', '#2f7d6b', '#b9923d']), .5), wx, 1.0, d/2 + .03, g); continue; } add(box(1.1, .95, .06), WHITE, wx, wy, d/2 + .02, g); add(box(.95, .8, .06), o.lit && Math.random() < .5 ? glowC('#ffd79a', 1.1) : DARKGLASS, wx, wy, d/2 + .04, g); }
    if(Math.random() < .55) add(new THREE.CylinderGeometry(.6, .6, 1.1, 14), std('#2f7fc4', .5), rand(-w/3, w/3), h + .75, -d/4, g, true);
    return g;
  };
  /* many small far houses as one instanced block: [x, y, z, width, height, depth, turn, colour]; windows are painted on (and lit at night) */
  W.houses = (list, o={}) => {
    const tex = extend.tex('hillWin', () => canvasTex(128, 128, (c, w, h) => { c.fillStyle = '#fff'; c.fillRect(0, 0, w, h); c.fillStyle = '#50616e'; c.fillRect(16, 30, 34, 36); c.fillRect(78, 30, 34, 36); c.fillStyle = '#e8ecee'; c.fillRect(31, 30, 4, 36); c.fillRect(93, 30, 4, 36); c.fillStyle = 'rgba(0,0,0,.12)'; c.fillRect(0, 112, w, 16); }));
    const lamp = o.night && extend.tex('hillLit', () => canvasTex(256, 256, (c, w, h) => { c.fillStyle = '#000'; c.fillRect(0, 0, w, h); for(let y=0;y<4;y++) for(let x=0;x<4;x++) if((x*7 + y*5) % 3){ c.fillStyle = ['#ffd79a', '#ffe9c8', '#ffb86a', '#cfe4ff'][(x + y*3) % 4]; c.fillRect(12 + x*62, 14 + y*62, 30, 28); } }));
    const mat = new THREE.MeshStandardMaterial(o.night ? {color:'#ffffff', roughness:.9, emissive:'#ffffff', emissiveMap:lamp, emissiveIntensity:1.5} : {map:tex, roughness:.85});
    const im = new THREE.InstancedMesh(box(1, 1, 1), mat, list.length), roof = new THREE.InstancedMesh(box(1, 1, 1), new THREE.MeshStandardMaterial({roughness:.8}), list.length), m = new THREE.Matrix4(), q = new THREE.Quaternion(), c = new THREE.Color();
    list.forEach(([x, y, z, w, h, d, ry, col], i) => { q.setFromAxisAngle(V(0, 1, 0), ry); im.setMatrixAt(i, m.compose(V(x, y + h/2 - 2, z), q, V(w, h + 4, d))); im.setColorAt(i, c.set(col)); roof.setMatrixAt(i, m.compose(V(x, y + h + .12, z), q, V(w + .3, .25, d + .3))); roof.setColorAt(i, c.set(o.night ? '#2a323c' : i % 4 ? '#e4dfd3' : i % 8 ? '#5b93bd' : '#c9705a')); });
    for(const x of [im, roof]){ x.castShadow = !o.far; x.receiveShadow = true; x.userData.noOcc = true; markDyn(x); K.LR.add(x); } return im;
  };
  /* red tarpaulin stall: frame, plastic side sheets, a string of bulbs, tables with stools */
  W.pocha = (x, z, name, o={}) => {
    const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = o.ry || 0; K.LR.add(g); const red = PBR('fabric', .7, {color:o.color || '#e2442f'}), wd = 6, dp = 5;
    for(const sx of [-1, 1]) for(const sz of [-1, 1]) add(new THREE.CylinderGeometry(.04, .04, 2.5, 8), STEEL, sx*wd/2, 1.25, sz*dp/2, g, true);
    for(const s of [-1, 1]){ const r = add(ubox(wd + .5, .05, dp/2 + .4), red, 0, 2.82, s*dp/4, g, true); r.rotation.x = s*.24; add(ubox(wd + .5, .45, .04), red, 0, 2.3, s*(dp/2 + .2), g); }
    add(box(.03, 1.5, dp), GLASS_TINT, -wd/2, 1.5, 0, g); add(box(wd, 1.5, .03), GLASS_TINT, 0, 1.5, -dp/2, g);
    face(signCanvas(1024, 160, o.color || '#c8321f', [[name, 100, '#fff6dc', 116]]), 4.6, .72, 0, 2.62, dp/2 + .28, 0, g);
    add(box(wd - 1, .9, .8), std('#c7ccd1', .35, .6), .2, .45, -dp/2 + .7, g, true); add(box(1.4, .07, .7), DARK, -1, .93, -dp/2 + .7, g);
    for(let i=0;i<9;i++){ add(new THREE.SphereGeometry(.06, 8, 6), glowC('#ffd36a', 2.4), -wd/2 + .4 + i*.65, 2.2 - Math.sin(i/8*Math.PI)*.12, dp/2 - .1, g); }
    glowSprite(0, 2.0, 0, 6, '#ffb86a', .45, false, g); lightPool(x, .012, z, 5, '#ffb066', .4);
    return g;
  };
  W.table = (x, z, o={}) => { const g = new THREE.Group(); g.position.set(x, o.y || 0, z); K.LR.add(g); add(new THREE.CylinderGeometry(.48, .48, .04, 24), std(o.color || '#d9dde0', .3, .6), 0, .72, 0, g, true); add(new THREE.CylinderGeometry(.05, .05, .7, 8), DARK, 0, .36, 0, g); for(const s of [-1, 1]){ add(new THREE.CylinderGeometry(.17, .15, .44, 14), std(o.stool || '#d23b2c', .5), s*.85, .22, 0, g, true); } return g; };
  /* a spot that reads a sign: the Korean on the board, its reading and a tip */
  W.sign = (x, z, kos, tip, o={}) => ({x, z, r:o.r || 1.7, label:o.label || '看板を読む', sub:kos[0], when:o.when, run:() => { o.run && o.run(); K.readSign(kos.map(L), tip, o.look || [x, z]); }});
  W.nag = (big, small) => { toast(big, small, 1900); };
  W.miss = (key, o) => { K.FAILS[key] = {title:o.title, who:o.who, ...L(o.ko), tip:o.tip}; return key; };
  return W;
}
