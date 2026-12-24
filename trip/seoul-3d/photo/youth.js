// Hongdae for the photo look: the painted walking street, wall paintings, neon tubes, clothes rails at the kerb, a marked busking spot,
// a cosmetics shop and coin karaoke one can look round in, glazed station exits, the old railway park at the end of the street.
// Stands where the plain scene stands: every stop and every wall is the one the scene already has. The pictures are invented.
export function youthKit({THREE, add, box, ubox, PBR, std, glowC, canvasTex, persistTex, keepMats, KO, STEEL, DARK, GLASS_TINT, tree, building, batch, root}){
  const M = {}, once = (k, f) => M[k] || (M[k] = f()), kept = m => { keepMats.add(m); return m; };
  const tex = (k, w, h, f) => once(k, () => { const t = canvasTex(w, h, f); t.anisotropy = 8; persistTex.add(t); return t; });
  const lit = (t, k = 1) => { const m = new THREE.MeshBasicMaterial({map:t}); m.color.setScalar(k); return m; };
  const hash = n => { const s = Math.sin(n*127.1 + 311.7)*43758.5453; return s - Math.floor(s); };
  const group = (x, z, ry = 0) => { const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry; root().add(g); return g; };
  const flat = (w, l, x, y, z, m) => { const p = add(new THREE.PlaneGeometry(w, l), m, x, y, z, root()); p.rotation.x = -Math.PI/2; p.receiveShadow = true; p.userData.noOcc = true; return p; };
  const pic = (w, h, t, k, x, y, z, g, ry = 0) => { const p = add(new THREE.PlaneGeometry(w, h), lit(t, k), x, y, z, g); p.rotation.y = ry; p.userData.noOcc = true; return p; };
  /* many small things in one draw call: [x, y, z, sx, sy, sz, colour, turn] */
  function many(geo, mat, list, g){
    const m = new THREE.InstancedMesh(geo, mat, list.length), o = new THREE.Object3D(), c = new THREE.Color();
    list.forEach(([x, y, z, sx, sy, sz, col, ry = 0], i) => { o.position.set(x, y, z); o.scale.set(sx, sy, sz); o.rotation.y = ry; o.updateMatrix(); m.setMatrixAt(i, o.matrix); m.setColorAt(i, c.set(col)); });
    m.castShadow = true; m.receiveShadow = true; m.frustumCulled = false; m.userData.noOcc = true; (g || root()).add(m); return m;
  }
  const gloss = () => once('gloss', () => kept(new THREE.MeshStandardMaterial({roughness:.32})));

  /* ---------- the street ---------- */
  /** red paint rubbed thin by feet, the pavers showing through; cut stone and drains along both sides */
  function road(z0, z1){
    const len = z1 - z0, zc = (z0 + z1)/2;
    const t = tex('paint', 512, 1024, (g, W, H) => {
      g.clearRect(0, 0, W, H); g.fillStyle = 'rgba(176,58,46,.88)'; g.fillRect(0, 0, W, H);
      for(let i = 0; i < 5; i++){ g.fillStyle = ['rgba(201,84,62,.7)', 'rgba(150,44,40,.7)', 'rgba(214,112,82,.55)'][i % 3]; const y = i*H/5; g.beginPath(); g.moveTo(0, y + 90); g.lineTo(W, y - 50); g.lineTo(W, y + 24); g.lineTo(0, y + 164); g.fill(); }
      g.globalCompositeOperation = 'destination-out'; for(let i = 0; i < 2600; i++){ g.fillStyle = `rgba(0,0,0,${.1 + hash(i)*.5})`; g.beginPath(); g.ellipse(hash(i + .3)*W, hash(i + .7)*H, 1 + hash(i + .1)*5, 1 + hash(i + .9)*9, 0, 0, 7); g.fill(); }
      for(let y = 0; y <= H; y += 25.6){ g.fillStyle = 'rgba(0,0,0,.2)'; g.fillRect(0, y, W, 1.5); } g.globalCompositeOperation = 'source-over'; });
    t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(1, Math.round(len/10));
    flat(4.6, len, 0, .006, zc, once('paintM', () => kept(new THREE.MeshStandardMaterial({map:t, transparent:true, roughness:.78, depthWrite:false}))));
    const st = batch(), dr = batch(); for(const s of [-1, 1]){ st.box(.3, .02, len, s*2.46, .002, zc); dr.box(.2, .02, len, s*3.35, .001, zc); } st.end(PBR('granite', 2.4, {color:'#d8d2c6'}), root(), false); dr.end(std('#3b3f43', .5, .5), root(), false);
  }
  /** words painted on the ground, read by someone walking up the street */
  function groundWord(text, z, w = 3.6){
    const t = canvasTex(768, 384, (g, W, H) => { g.clearRect(0, 0, W, H); g.fillStyle = 'rgba(255,250,240,.92)'; g.textAlign = 'center'; text.split('\n').forEach((s, i, a) => { let n = 170; do g.font = `900 ${n}px ${KO}`; while(g.measureText(s).width > W*.94 && --n > 20); g.fillText(s, W/2, H*(i + .78)/a.length + (a.length > 1 ? 10 : 0)); }); g.globalCompositeOperation = 'destination-out'; for(let i = 0; i < 700; i++){ g.fillStyle = `rgba(0,0,0,${hash(i)*.55})`; g.fillRect(hash(i + .2)*W, hash(i + .5)*H, 1 + hash(i + .8)*7, 1 + hash(i + .6)*3); } });
    flat(w, w/2, 0, .012, z, new THREE.MeshStandardMaterial({map:t, transparent:true, roughness:.8, depthWrite:false}));
  }
  const PAINT = [['#1f4e79', '#f4c542', '#e8604c', '#f6efe2', '#5bb5a2'], ['#5a2a6d', '#f28ab2', '#4fc3d9', '#ffe9a8', '#ff7a45']];
  /** a painting over a blank side wall, facing +z */
  function mural(x, z, w, h, i = 0){
    const p = PAINT[i % 2], t = canvasTex(1024, Math.round(1024*h/w), (g, W, H) => {
      g.fillStyle = p[0]; g.fillRect(0, 0, W, H); const blob = (x0, y0, r, c, k) => { g.fillStyle = c; g.beginPath(); for(let a = 0; a <= 40; a++){ const q = a/40*Math.PI*2, rr = r*(1 + .22*Math.sin(q*3 + k) + .1*Math.sin(q*5 + k*2)); g[a ? 'lineTo' : 'moveTo'](x0 + Math.cos(q)*rr, y0 + Math.sin(q)*rr); } g.fill(); };
      for(let k = 0; k < 9; k++) blob(hash(k + i*20)*W, hash(k + .4 + i*20)*H, 90 + hash(k + .7)*150, p[1 + k % 4], k);
      g.lineWidth = 16; g.lineCap = 'round'; for(let k = 0; k < 7; k++){ g.strokeStyle = p[1 + (k + 1) % 4]; g.beginPath(); for(let q = 0; q <= W; q += 16) g[q ? 'lineTo' : 'moveTo'](q, H*(.12 + k*.13) + Math.sin(q/110 + k)*34); g.stroke(); }
      if(i % 2){ /* a cat in headphones */ g.fillStyle = '#20182b'; g.beginPath(); g.ellipse(W/2, H*.58, W*.25, H*.27, 0, 0, 7); g.fill(); for(const s of [-1, 1]){ g.beginPath(); g.moveTo(W/2 + s*W*.23, H*.5); g.lineTo(W/2 + s*W*.21, H*.2); g.lineTo(W/2 + s*W*.06, H*.35); g.fill(); g.fillStyle = p[3]; g.beginPath(); g.ellipse(W/2 + s*W*.1, H*.55, W*.05, H*.06, 0, 0, 7); g.fill(); g.fillStyle = '#20182b'; g.beginPath(); g.ellipse(W/2 + s*W*.1, H*.555, W*.016, H*.05, 0, 0, 7); g.fill(); g.fillStyle = p[4]; g.beginPath(); g.ellipse(W/2 + s*W*.26, H*.57, W*.045, H*.1, 0, 0, 7); g.fill(); g.fillStyle = '#20182b'; } g.strokeStyle = p[4]; g.lineWidth = 22; g.beginPath(); g.arc(W/2, H*.56, W*.26, Math.PI*1.03, Math.PI*1.97); g.stroke(); g.fillStyle = p[1]; g.beginPath(); g.moveTo(W/2 - 16, H*.65); g.lineTo(W/2 + 16, H*.65); g.lineTo(W/2, H*.68); g.fill(); }
      else { /* a guitar growing flowers */ g.save(); g.translate(W/2, H*.55); g.rotate(-.5); g.fillStyle = '#17293b'; g.beginPath(); g.ellipse(-W*.12, 0, W*.15, H*.19, 0, 0, 7); g.ellipse(W*.03, 0, W*.11, H*.14, 0, 0, 7); g.fill(); g.fillStyle = p[1]; g.beginPath(); g.arc(-W*.03, 0, W*.05, 0, 7); g.fill(); g.fillStyle = '#17293b'; g.fillRect(W*.05, -H*.022, W*.34, H*.044); g.fillRect(W*.38, -H*.045, W*.08, H*.09); g.strokeStyle = p[3]; g.lineWidth = 3; for(let k = -2; k < 3; k++){ g.beginPath(); g.moveTo(-W*.2, k*7); g.lineTo(W*.44, k*7); g.stroke(); } g.restore(); for(let k = 0; k < 11; k++){ const fx = W*(.5 + (hash(k + 50) - .5)*.75), fy = H*(.14 + hash(k + 60)*.7); g.fillStyle = p[2 + k % 2]; for(let a = 0; a < 6; a++){ g.beginPath(); g.ellipse(fx + Math.cos(a*1.047)*26, fy + Math.sin(a*1.047)*26, 21, 14, a*1.047, 0, 7); g.fill(); } g.fillStyle = p[1]; g.beginPath(); g.arc(fx, fy, 14, 0, 7); g.fill(); } }
      for(let k = 0; k < 24; k++){ g.fillStyle = `rgba(255,255,255,${hash(k)*.1})`; const dx = hash(k + .3)*W; g.fillRect(dx, H*hash(k + .6), 4, 120); }
      g.fillStyle = 'rgba(30,20,20,.12)'; for(let y = 0; y < H; y += 20) g.fillRect(0, y, W, 2); });
    const m = add(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({map:t, roughness:.86}), x, h/2 + .15, z, root()); m.receiveShadow = true; m.userData.noOcc = true;
  }
  /** a bent tube of light on a dark plate that sticks out over the street; `s`: which side of the street */
  const NEON = {note:[[[.08,-.2],[-.04,-.1],[-.18,-.2],[-.04,-.32],[.08,-.2],[.08,.34],[.3,.16]], '#ff5fa8'], star:[[...Array(11)].map((_, k) => { const a = -Math.PI/2 + k*Math.PI/5, r = k % 2 ? .15 : .36; return [Math.cos(a)*r, -Math.sin(a)*r]; }), '#ffd23f'], bolt:[[[.12,.36],[-.18,-.02],[.06,-.02],[-.1,-.36],[.22,.08],[-.02,.08],[.12,.36]], '#45d0ff'], heart:[[[0,-.32],[-.32,.04],[-.24,.28],[0,.14],[.24,.28],[.32,.04],[0,-.32]], '#ff4d5e']};
  function neon(kind, s, y, z){
    const [pts, c] = NEON[kind], g = group(s*3.78, z), k = new THREE.CatmullRomCurve3(pts.map(([a, b]) => new THREE.Vector3(a, b, 0)), false, 'catmullrom', kind === 'heart' ? .5 : .02);
    const tube = new THREE.TubeGeometry(k, 60, .022, 6), b = batch(); b.box(.98, .98, .07, 0, y, 0); b.box(.3, .05, .05, s*.62, y + .3, 0); b.box(.3, .05, .05, s*.62, y - .3, 0); b.end(std('#191a20', .5, .3), g);
    for(const e of [-1, 1]){ const q = add(tube, glowC(c, 2.1), 0, y, e*.075, g); q.userData.noOcc = true; }
  }
  /** a clothes rail against the shop front, thin enough to stand clear of anyone walking */
  function rail(s, z, n = 11){
    const g = group(s*4.28, z), L = n*.13 + .2, b = batch(); b.box(.03, .03, L, 0, 1.55, 0); for(const e of [-1, 1]){ b.box(.03, 1.55, .03, 0, .78, e*L/2); b.box(.34, .03, .03, 0, .06, e*L/2); } b.end(STEEL, g);
    const C = ['#22262d', '#e8dfcf', '#6b84a8', '#b5493c', '#7d8a5a', '#d9a7b5', '#40516e', '#c9a261', '#f3f1ea'];
    const shirt = once('shirt', () => { const q = new THREE.Shape(); q.moveTo(-.15, -.62); q.lineTo(-.15, -.18); q.lineTo(-.24, -.32); q.lineTo(-.29, -.26); q.lineTo(-.12, 0); q.lineTo(.12, 0); q.lineTo(.29, -.26); q.lineTo(.24, -.32); q.lineTo(.15, -.18); q.lineTo(.15, -.62); const e = new THREE.ExtrudeGeometry(q, {depth:.05, bevelEnabled:true, bevelSize:.012, bevelThickness:.012, bevelSegments:1}); e.translate(0, 0, -.025); e.scale(.72, 1, 1); return e; });
    many(shirt.clone(), once('cloth', () => kept(new THREE.MeshStandardMaterial({roughness:.92}))), [...Array(n)].map((_, i) => [0, 1.5, (i - (n - 1)/2)*.13, 1, .9 + hash(i + z)*.35, 1, C[(hash(i*3 + z)*C.length) | 0], (hash(i + z*2) - .5)*.3]), g);
  }
  /** an iron grille round a street tree */
  function grille(x, z){ const r = add(new THREE.RingGeometry(.2, .62, 28, 1), std('#4a4540', .6, .5), x, .012, z, root()); r.rotation.x = -Math.PI/2; r.userData.noOcc = true; const k = add(new THREE.TorusGeometry(.63, .025, 6, 32), STEEL, x, .012, z, root()); k.rotation.x = Math.PI/2; k.userData.noOcc = true; }
  /** bulbs on a cord across the street */
  function bulbs(list){
    const L = [], cord = batch(); list.forEach(([z, y], n) => { const c = new THREE.QuadraticBezierCurve3(new THREE.Vector3(-4.4, y, z), new THREE.Vector3(0, y - 1.3, z + (n % 2 ? .8 : -.8)), new THREE.Vector3(4.4, y, z)), t = new THREE.TubeGeometry(c, 20, .012, 4); cord.geo(t); for(let i = 1; i < 14; i++){ const p = c.getPoint(i/14); L.push([p.x, p.y - .07, p.z, 1, 1, 1, ['#ffe3a6', '#ffd0b0', '#fff2cc'][i % 3]]); } });
    cord.end(DARK, root(), false); const m = many(new THREE.SphereGeometry(.055, 8, 6), once('bulb', () => kept(new THREE.MeshBasicMaterial({color:new THREE.Color(1.25, 1.25, 1.25)}))), L); m.castShadow = false;
  }

  /* ---------- the busking spot ---------- */
  /** the ring nobody walks through, painted where the rule really is (r) */
  function buskSpot(x, z, r){
    const t = canvasTex(768, 768, (g, W) => { g.clearRect(0, 0, W, W); g.fillStyle = 'rgba(28,32,46,.72)'; g.beginPath(); g.arc(W/2, W/2, W*.47, 0, 7); g.fill(); g.strokeStyle = '#ffd23f'; g.lineWidth = 16; g.beginPath(); g.arc(W/2, W/2, W*.475, 0, 7); g.stroke(); g.setLineDash([26, 18]); g.lineWidth = 5; g.beginPath(); g.arc(W/2, W/2, W*.42, 0, 7); g.stroke(); g.setLineDash([]);
      g.fillStyle = '#fff7e2'; g.textAlign = 'center'; g.font = `900 66px ${KO}`; g.fillText('버스킹 존', W/2, W*.8); g.font = `800 36px ${KO}`; g.fillText('BUSKING ZONE', W/2, W*.87); });
    flat(r*2, r*2, x, .014, z, new THREE.MeshStandardMaterial({map:t, transparent:true, roughness:.7, depthWrite:false}));
    const g = group(x, z), b = batch(), steel = batch();
    b.box(.56, .62, .36, -1.05, .33, -.45); b.box(.34, .22, .3, 1.05, .12, -.5); b.box(.5, .05, .32, 1.0, .74, -.5); b.end(std('#17181b', .75), g, true);
    steel.box(.6, .03, .4, -1.05, .655, -.45); steel.box(.03, .7, .03, 1, .4, -.5); steel.box(.02, 1.32, .02, .35, .66, .34); steel.box(.34, .02, .34, .35, .02, .34); steel.end(STEEL, g);
    const grill = add(new THREE.CircleGeometry(.2, 24), std('#3c3f45', .6, .4), -1.05, .33, -.262, g); grill.userData.noOcc = true; add(new THREE.SphereGeometry(.05, 12, 8), DARK, .35, 1.36, .34, g, true);
    /* the open guitar case with what people have thrown in */
    const c = new THREE.Group(); c.position.set(.1, 0, 1.05); g.add(c); add(box(1.15, .1, .42), std('#201c1a', .8), 0, .06, 0, c, true); add(box(1.05, .02, .34), std('#7a2230', .95), 0, .115, 0, c); const lid = add(box(1.15, .05, .42), std('#201c1a', .8), 0, .28, -.27, c, true); lid.rotation.x = -1.2;
    many(new THREE.BoxGeometry(1, 1, 1), gloss(), [...Array(12)].map((_, i) => [(hash(i) - .5)*.9, .13 + i*.002, (hash(i + 7) - .5)*.24, i % 3 ? .15 : .03, .004, i % 3 ? .07 : .03, ['#e3c14a', '#7fb28f', '#c9a08a'][i % 3], hash(i + 3)*3]), c);
  }
  /** the guitar in the singer's hands */
  function guitar(){
    const g = new THREE.Group(), wood = std('#c07f35', .35), b = new THREE.Shape(); b.moveTo(0, -.26); b.bezierCurveTo(.26, -.28, .24, -.02, .13, .02); b.bezierCurveTo(.2, .1, .15, .24, 0, .23); b.bezierCurveTo(-.15, .24, -.2, .1, -.13, .02); b.bezierCurveTo(-.24, -.02, -.26, -.28, 0, -.26);
    const e = new THREE.ExtrudeGeometry(b, {depth:.07, bevelEnabled:true, bevelSize:.012, bevelThickness:.012, bevelSegments:2}); add(e, wood, 0, 0, -.03, g, true); add(new THREE.CircleGeometry(.055, 18), std('#2a1a10', .8), 0, .03, .055, g); add(box(.05, .52, .03), std('#3e2723', .6), 0, .48, .04, g, true); add(box(.08, .13, .025), std('#2b1a14', .6), 0, .8, .035, g); add(box(.11, .025, .02), std('#2b1a14', .6), 0, -.12, .06, g); add(box(.03, .85, .004), std('#e8e4d8', .3, .6), 0, .3, .062, g);
    return g;
  }

  /* ---------- the cosmetics shop ---------- */
  const TINT = ['#f6c1d6', '#b9e3c6', '#ffe082', '#c5cae9', '#ffffff', '#ffccbc', '#8fc7b3', '#e79aa8', '#f4efe6'];
  const jars = (L, x0, x1, y, z, n, k, back) => { for(let i = 0; i < n; i++){ const h = .1 + hash(i + k)*.13, w = .06 + hash(i + k + .4)*.05; const o = [x0 + (i + .5)*(x1 - x0)/n, y + h/2, z, w, h, w*.8, TINT[((i/3 | 0) + k*2) % TINT.length]]; L.push(back ? [o[2], o[1], o[0], o[5], o[4], o[3], o[6]] : o); } };
  /** a low island of shelves, 4.2 × .6 m */
  function island(x, z, k){
    const g = group(x, z), b = batch(), L = [], caps = []; b.box(4.2, .16, .6, 0, .08, 0); b.box(4.1, 1.2, .05, 0, .72, 0); for(const y of [.2, .56, .92]) for(const s of [-1, 1]) b.box(4.1, .025, .27, 0, y, s*.15); b.box(4.2, .03, .6, 0, 1.3, 0); for(const s of [-1, 1]) b.box(.04, 1.3, .6, s*2.08, .65, 0); b.end(std('#fbfaf7', .45), g, true);
    for(const s of [-1, 1]) [.21, .57, .93].forEach((y, j) => jars(L, -2, 2, y, s*.17, 26, k*9 + j*3 + (s > 0 ? 1 : 0))); jars(L, -1.95, 1.95, 1.315, -.12, 22, k + 3); jars(L, -1.95, 1.95, 1.315, .12, 22, k + 5);
    many(new THREE.BoxGeometry(1, 1, 1), gloss(), L, g); for(const o of L) if(hash(o[0]*9 + o[1]) < .5) caps.push([o[0], o[1] + o[4]/2 + .014, o[2], .035, .028, .035, hash(o[0]) < .5 ? '#2c2c30' : '#d9b56a']); const c = many(new THREE.CylinderGeometry(.5, .5, 1, 10), gloss(), caps, g); c.castShadow = false;
  }
  /** shelves to the ceiling along the back wall (x = xb, facing +x), a lit header over them */
  function wallShelves(xb, z0, z1){
    const g = group(xb, (z0 + z1)/2), D = z1 - z0, b = batch(), L = [], glow = batch(); b.box(.04, 2.5, D, .02, 1.3, 0); const n = Math.round(D/1.9); for(let i = 0; i <= n; i++) b.box(.34, 2.5, .04, .17, 1.3, -D/2 + i*D/n);
    for(let j = 0; j < 6; j++){ const y = .3 + j*.4; b.box(.32, .025, D, .17, y, 0); glow.box(.02, .015, D - .1, .31, y - .02, 0); jars(L, -D/2 + .1, D/2 - .1, y + .013, .2, Math.round(D*5.5), j*4 + 1, true); }
    b.end(std('#ffffff', .5), g); glow.end(glowC('#fff6e6', 1.3), g, false); many(new THREE.BoxGeometry(1, 1, 1), gloss(), L, g).castShadow = false;
    ['스킨케어', '마스크팩', '메이크업'].forEach((s, i) => { const t = canvasTex(512, 96, (c, W, H) => { c.fillStyle = ['#2e7d5b', '#d8587f', '#3f5fa8'][i]; c.fillRect(0, 0, W, H); c.fillStyle = '#fff'; c.textAlign = 'center'; c.font = `900 60px ${KO}`; c.fillText(s, W/2, 70); }); pic(D/3 - .14, .42, t, 1.05, .36, 2.84, D*(1 - i)/3, g, Math.PI/2); });
  }
  /** the till: 1.8 × .7 m */
  function till(x, z){
    const g = group(x, z), b = batch(), d = batch(); b.box(1.8, .98, .7, 0, .49, 0); b.end(std('#e9f3ec', .5), g, true); add(box(1.9, .05, .8), PBR('wood', 1.2, {color:'#d9b98f'}), 0, 1.0, 0, g, true); d.box(.04, .22, .04, .5, 1.13, 0); d.box(.42, .28, .03, .5, 1.36, 0); d.box(.12, .05, .18, -.1, 1.05, -.12); d.end(DARK, g, true);
    const s = canvasTex(256, 160, (c, W, H) => { c.fillStyle = '#1f6f8f'; c.fillRect(0, 0, W, H); c.fillStyle = '#fff'; c.textAlign = 'center'; c.font = `900 56px ${KO}`; c.fillText('TAX', W/2, 66); c.fillText('FREE', W/2, 126); }); pic(.38, .24, s, 1.1, .5, 1.36, -.018, g, Math.PI); add(new THREE.CylinderGeometry(.09, .07, .16, 14), std('#f3c9d5', .5), -.6, 1.1, 0, g, true);
  }

  /* ---------- coin karaoke ---------- */
  /** one booth, 2.2 m deep, its door towards −x */
  function booth(z, i){
    const g = group(11.2, z), wall = batch(), foam = batch(), c = ['#ff5fa8', '#45d0ff', '#b98cff'][i % 3]; wall.box(2.2, 2.7, .1, 0, 1.35, -1.3); wall.box(.08, .5, 2.6, -1.1, 2.45, 0); wall.end(std('#2c2540', .8), g, true);
    for(let a = 0; a < 13; a++) foam.box(.1, 2.3, .07, -.96 + a*.16, 1.4, -1.22); foam.end(std('#57407c', .95), g, false);
    const glass = add(box(.05, 2.15, 1.5), GLASS_TINT, -1.1, 1.1, -.45, g); glass.userData.noOcc = true; const fr = batch(); for(const e of [-1.2, .32]) fr.box(.08, 2.2, .06, -1.1, 1.1, e); fr.end(DARK, g);
    const strip = batch(); strip.box(2.1, .03, .03, 0, 2.62, -1.2); strip.box(.03, .03, 2.4, -1.05, 2.2, -.1); strip.end(glowC(c, 1.9), g, false);
    add(box(.42, .4, 1.5), std('#8c2f45', .75), -.2, .2, -.95, g, true).rotation.y = Math.PI/2;
    /* the machine: a cabinet, a big picture, the coin slot, a microphone */
    const m = batch(); m.box(.42, 1.0, 1.2, .85, .5, .1); m.box(.1, 1.0, 1.7, .98, 1.72, .1); m.end(std('#17181d', .4, .2), g, true);
    const t = tex('sing' + i % 3, 512, 300, (q, W, H) => { const k = q.createLinearGradient(0, 0, W, H); k.addColorStop(0, ['#3a1c71', '#0f3460', '#42275a'][i % 3]); k.addColorStop(1, ['#d76d77', '#53a8b6', '#e0a3c8'][i % 3]); q.fillStyle = k; q.fillRect(0, 0, W, H); for(let s = 0; s < 40; s++){ q.fillStyle = `rgba(255,255,255,${hash(s)*.5})`; q.beginPath(); q.arc(hash(s + .2)*W, hash(s + .6)*H, 1 + hash(s)*5, 0, 7); q.fill(); } q.textAlign = 'center'; q.fillStyle = '#ffe27a'; q.font = `900 62px ${KO}`; q.fillText('노래 시작!', W/2, 150); q.fillStyle = '#fff'; q.font = `800 36px ${KO}`; q.fillText('1,000원 = 2곡', W/2, 220); });
    pic(1.6, .92, t, 1.25, .925, 1.72, .1, g, -Math.PI/2); add(box(.02, .1, .2), glowC('#ffd23f', 1.6), .63, .82, .3, g); add(new THREE.CylinderGeometry(.02, .016, .2, 10), DARK, .75, 1.1, -.2, g).rotation.z = 1.2; add(new THREE.SphereGeometry(.035, 10, 8), STEEL, .85, 1.14, -.2, g);
    pic(.36, .36, tex('no' + i, 128, 128, q => { q.fillStyle = '#15121f'; q.fillRect(0, 0, 128, 128); q.fillStyle = c; q.textAlign = 'center'; q.font = `900 92px ${KO}`; q.fillText(i + 1, 64, 96); }), 1.4, -1.15, 2.45, -.4, g, -Math.PI/2);
  }
  /** the note changer; its words are the scene's own */
  function changer(x, z){ const g = group(x, z), b = batch(), d = batch(); b.box(.6, 1.55, .5, 0, .78, 0); b.end(std('#f2c230', .4, .3), g, true); d.box(.5, .5, .02, 0, 1.3, .255); d.box(.34, .05, .03, 0, .92, .255); d.box(.44, .16, .06, 0, .5, .26); d.end(DARK, g); add(box(.2, .02, .02), glowC('#7dff9a', 1.8), 0, .97, .265, g); }

  /* ---------- the sweet stall ---------- */
  /** ten-won breads and the irons they come from, on a cart whose plate is at 1.04 m */
  function coinBread(g){
    const t = tex('coin', 256, 256, c => { const q = c.createRadialGradient(110, 100, 10, 128, 128, 128); q.addColorStop(0, '#eab45c'); q.addColorStop(1, '#b06f26'); c.fillStyle = q; c.fillRect(0, 0, 256, 256); c.strokeStyle = 'rgba(110,60,16,.75)'; c.lineWidth = 9; c.beginPath(); c.arc(128, 128, 108, 0, 7); c.stroke(); c.fillStyle = 'rgba(110,60,16,.85)'; c.textAlign = 'center'; c.font = `900 122px ${KO}`; c.fillText('10', 128, 172); });
    const side = std('#b9772e', .7), top = once('coinM', () => kept(new THREE.MeshStandardMaterial({map:t, bumpMap:t, bumpScale:2, roughness:.6}))), P = []; for(let i = 0; i < 9; i++) P.push([-.5 + (i % 5)*.25, 1.075 + (i > 4 ? .035 : 0), .5 - (i > 4 ? .06 : 0)]);
    const m = new THREE.InstancedMesh(new THREE.CylinderGeometry(.115, .115, .04, 24), [side, top, side], P.length), o = new THREE.Object3D(); P.forEach(([x, y, z], i) => { o.position.set(x + (i > 4 ? .12 : 0), y, z); o.rotation.y = Math.PI/2 + (hash(i) - .5)*.5; o.updateMatrix(); m.setMatrixAt(i, o.matrix); }); m.castShadow = true; m.userData.noOcc = true; g.add(m);
    const iron = batch(); for(const x of [-.36, .1]) { iron.box(.4, .1, .4, x, 1.1, 0); iron.box(.4, .05, .3, x, 1.19, -.3, -.35); iron.box(.04, .04, .24, x, 1.12, .3); } iron.end(std('#2a2b2e', .5, .6), g, true);
  }

  /* ---------- station exits and what lies at both ends ---------- */
  const badge = (g, x, y, r) => { g.fillStyle = '#00a84d'; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); g.fillStyle = '#fff'; g.textAlign = 'center'; g.font = `900 ${r*1.4}px ${KO}`; g.fillText('2', x, y + r*.5); g.textAlign = 'left'; };
  /** a glazed stair head w × d; its mouth faces +z before the turn */
  function exit(x, z, w, d, no, sub, ry){
    const g = group(x, z, ry), st = batch(), step = batch(), stone = batch(); for(const s of [-1, 1]){ stone.box(.22, .9, d, s*(w/2 - .11), .45, 0); for(let k = 0; k <= 3; k++) st.box(.08, 2.1, .08, s*(w/2 - .11), 1.9, -d/2 + .06 + k*(d - .12)/3); } stone.box(w, .9, .2, 0, .45, -d/2 + .1); stone.end(PBR('granite', 2.4, {color:'#b9b6b0'}), g, true);
    st.box(w + .5, .1, d + .7, 0, 3.0, .1); st.box(w + .5, .5, .1, 0, 2.78, d/2 + .4); st.end(std('#3a4046', .35, .7), g, true);
    for(let k = 0; k < 5; k++) step.box(w - .5, .04, .34, 0, .03 - k*.002, d/2 - .2 - k*.36); step.end(PBR('granite', 2.4, {color:'#8e8c88'}), g, false); const hole = add(new THREE.PlaneGeometry(w - .46, d - 1.9), new THREE.MeshBasicMaterial({color:'#15181c'}), 0, .05, -.75, g); hole.rotation.x = -Math.PI/2; hole.userData.noOcc = true;
    for(const s of [-1, 1]){ const q = add(new THREE.PlaneGeometry(d - .2, 2.0), GLASS_TINT, s*(w/2 - .11), 1.92, 0, g); q.rotation.y = s*Math.PI/2; q.userData.noOcc = true; }
    const t = canvasTex(1024, 160, (c, W, H) => { c.fillStyle = '#20262c'; c.fillRect(0, 0, W, H); badge(c, 90, 80, 56); c.fillStyle = '#fff'; c.font = `900 80px ${KO}`; c.fillText('홍대입구역', 172, 88); c.font = `700 36px ${KO}`; c.fillText(sub, 176, 138); c.fillStyle = '#ffc629'; c.beginPath(); c.roundRect(W - 190, 18, 160, 124, 16); c.fill(); c.fillStyle = '#1b2230'; c.textAlign = 'center'; c.font = `900 104px ${KO}`; c.fillText(no, W - 110, 118); });
    pic(w + .4, (w + .4)*160/1024, t, 1.05, 0, 2.78, d/2 + .455, g);
  }
  /** blocks over the wide road in front of exit 9 */
  function across(){
    for(const [x, w, h, style, shop, sub, c] of [[-27, 16, 24, 'glass', '홍대 스퀘어', 'SHOPPING · CINEMA', '#23303f'], [-9.5, 17, 17, 'tile', '카페 산책', 'COFFEE', '#5b4632'], [8.5, 17, 21, 'brick', '서점 오늘', 'BOOKS', '#2f5d50'], [27, 17, 28, 'glass', 'HOTEL 홍익', 'HOTEL', '#2b2620']]) building({x, z:25.6, w, d:9, h, ry:Math.PI, style, shop, sub, shopColor:c, lit:.25, roof:'#6d7278'});
    const line = batch(); for(let x = -26; x < 27; x += 5) line.box(2.6, .012, .14, x, .002, 14.4); line.end(std('#f2f2ee', .6), root(), false); const k = batch(); k.box(60, .16, .3, 0, .04, 8.2); k.box(60, .16, .3, 0, .04, 18.4); k.end(PBR('concrete', 1, {color:'#c9c5bd'}), root(), false);
  }
  /** the railway that became a park: lawn, rails left in the ground, trees, the tall block over the station */
  function railPark(){
    flat(46, 17, 0, -.02, -80, once('lawn', () => kept(new THREE.MeshStandardMaterial({roughness:1, map:(() => { const t = tex('lawnT', 256, 256, (g, W, H) => { g.fillStyle = '#6f8f47'; g.fillRect(0, 0, W, H); for(let i = 0; i < 5200; i++){ g.fillStyle = ['#5d7d3b', '#86a558', '#7a9a4e', '#4f6f34'][i % 4]; g.fillRect(hash(i)*W, hash(i + .5)*H, 1.4, 3 + hash(i + .2)*5); } }); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(16, 6); return t; })()}))));
    const path = flat(46, 2.6, 0, .0, -75.4, PBR('concrete', 3, {color:'#cbbfae'})); path.castShadow = false;
    const r = batch(), s = batch(); for(const z of [-79.3, -80.7]) r.box(46, .12, .08, 0, .05, z); for(let x = -22; x < 23; x += .9) s.box(.24, .07, 2.3, x, .02, -80); r.end(std('#7a5a44', .5, .6), root(), false); s.end(PBR('wood', 1.2, {color:'#6d5442'}), root(), false);
    for(let i = 0; i < 9; i++) tree(-19 + i*4.9 + hash(i)*1.4, i % 2 ? -77.4 : -84.5, {h:5.6 + hash(i + 4)*2, kind:i % 3 ? 'zelkova' : 'ginkgo'});
    building({x:-13, z:-95, w:24, d:10, h:19, style:'brick', lit:.2, roof:'#6d6258'}); building({x:12, z:-97, w:22, d:12, h:44, style:'glass', lit:.25, roof:'#59636c'}); building({x:33, z:-94, w:18, d:10, h:23, style:'tile', lit:.2}); building({x:-34, z:-94, w:18, d:10, h:27, style:'tile', lit:.2});
  }
  return {road, groundWord, mural, neon, rail, grille, bulbs, buskSpot, guitar, island, wallShelves, till, booth, changer, coinBread, exit, across, railPark};
}
