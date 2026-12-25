// Haeundae for the photo look: leaning black pines, the three glass towers at the east end, hotels with balconies, rows of
// parasols, wet sand, and the island of camellias closing the beach in the west. Same places to walk as the plain ones.
export function beachKit({THREE, add, box, ubox, PBR, std, glowC, canvasTex, persistTex, keepMats, KO, STEEL, DARK, BARK, GLASS_TINT, leafyCrown, building, ridgeMountain, car, batch, root}){
  const M = {}, once = (k, make) => M[k] || (M[k] = make()), kept = m => { keepMats.add(m); return m; };
  const V = (x, y, z) => new THREE.Vector3(x, y, z);
  const hash = i => { const s = Math.sin(i*127.1 + 311.7)*43758.5453; return s - Math.floor(s); };
  const white = () => std('#f2f1ec', .55);

  /** a black pine: a bent trunk, flat clouds of needles on a few long boughs */
  function pine(x, z, h, i = 0){
    i = Math.round(Math.abs(i)); const wood = batch();   // whole: it picks the green of the needles
    const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = hash(i)*6.28; root().add(g);
    const lean = .5 + hash(i + 9)*.9, spine = new THREE.CatmullRomCurve3([V(0, -.1, 0), V(lean*.2, h*.22, .1), V(lean*.75, h*.5, -.16), V(lean*.7, h*.74, .06), V(lean*1.05, h*.94, 0)]);
    const limb = (curve, r0, r1, n) => { const t = new THREE.TubeGeometry(curve, n, 1, 9), p = t.attributes.position, c = V(0, 0, 0); for(let k = 0; k <= n; k++){ curve.getPointAt(k/n, c); const r = r0 + (r1 - r0)*Math.pow(k/n, .8); for(let j = 0; j <= 9; j++){ const q = k*10 + j; p.setXYZ(q, c.x + (p.getX(q) - c.x)*r, c.y + (p.getY(q) - c.y)*r, c.z + (p.getZ(q) - c.z)*r); } } t.computeVertexNormals(); wood.geo(t); };
    limb(spine, .21, .06, 12);
    const flat = .46, blobs = [], cloud = (p, r, k) => blobs.push({r, color:['#2c4a2b', '#35552f', '#2a4630', '#3d5c33'][k % 4], at:V(p.x, p.y/flat, p.z)});
    for(let k = 0; k < 5; k++){ const t = .56 + k*.1, a = spine.getPointAt(Math.min(1, t)), an = k*2.4 + hash(i + k)*.8, l = (1.75 - k*.24)*(.85 + hash(i*3 + k)*.35), e = V(a.x + Math.cos(an)*l, a.y + .34 + k*.05, a.z + Math.sin(an)*l); limb(new THREE.CatmullRomCurve3([a, V((a.x + e.x)/2, a.y + .05, (a.z + e.z)/2), e]), .065, .025, 4); cloud(V(e.x, e.y + .12, e.z), .98 - k*.07, i + k); cloud(V((a.x + e.x)/2 + .3*Math.sin(an), e.y + .3, (a.z + e.z)/2), .7, i + k + 1); }
    cloud(V(lean*1.05, h, 0), .9, i); const crown = leafyCrown(blobs, true); crown.scale.y = flat; g.add(crown); wood.end(BARK, g); return g;
  }

  /* ---------- the towers ---------- */
  const glassMat = () => once('glass', () => { const t = canvasTex(512, 512, (g, w, h) => { // 8 storeys × 12 panes
      for(let y = 0; y < 8; y++) for(let x = 0; x < 12; x++){ const k = hash(x*7 + y*31), l = 40 + k*16; g.fillStyle = `hsl(${203 + k*10},${26 + k*10}%,${l}%)`; g.fillRect(x*w/12, y*64, w/12 + 1, 64); if(k > .8){ g.fillStyle = 'rgba(236,232,220,.35)'; g.fillRect(x*w/12 + 4, y*64 + 16, w/12 - 8, 20); } }
      for(let y = 0; y < 8; y++){ g.fillStyle = 'rgba(222,232,238,.85)'; g.fillRect(0, y*64, w, 9); g.fillStyle = 'rgba(18,34,46,.35)'; g.fillRect(0, y*64 + 9, w, 6); } g.fillStyle = 'rgba(226,234,240,.55)'; for(let x = 0; x < 12; x++) g.fillRect(x*w/12, 0, 4, h); });
    t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8; persistTex.add(t); return kept(new THREE.MeshStandardMaterial({map:t, roughness:.14, metalness:.45, envMapIntensity:1.25})); });
  const flatsMat = () => once('flats', () => { const t = canvasTex(512, 1024, (g, w, h) => { // 8 storeys × 4 bays of flats
      g.fillStyle = '#e6e2d9'; g.fillRect(0, 0, w, h); for(let y = 0; y < 8; y++) for(let x = 0; x < 4; x++){ const k = hash(x*5 + y*17), X = x*128 + 8, Y = y*128 + 22; g.fillStyle = `hsl(205,${16 + k*12}%,${26 + k*16}%)`; g.fillRect(X, Y, 78, 76); g.fillRect(X + 88, Y + 14, 26, 44); if(k > .6){ g.fillStyle = 'rgba(238,230,212,.6)'; g.fillRect(X, Y, 20 + k*30, 76); } g.fillStyle = 'rgba(240,244,246,.9)'; g.fillRect(X + 38, Y, 3, 76); g.fillStyle = 'rgba(190,205,212,.75)'; g.fillRect(X - 4, Y + 44, 86, 34); g.fillStyle = 'rgba(40,40,40,.22)'; g.fillRect(X - 4, Y + 98, 118, 5); } g.fillStyle = 'rgba(120,112,100,.3)'; for(let x = 0; x < 4; x++) g.fillRect(x*128, 0, 3, h); });
    t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8; persistTex.add(t); return kept(new THREE.MeshStandardMaterial({map:t, roughness:.75})); });
  function tower(x, z, a, b, h, ry, slant){ // a rounded triangle in plan that narrows towards a slanting crown
    const n = 48, m = 24, pos = [], uv = [], idx = [], R = an => 1 + .13*Math.cos(3*an), top = an => h*(1 - slant*.5*(1 + Math.cos(an)));
    for(let j = 0; j <= m; j++) for(let i = 0; i <= n; i++){ const an = i/n*Math.PI*2, t = j/m, k = 1 - .2*t*t - .05*t, y = t*top(an); pos.push(Math.cos(an)*a*R(an)*k, y, Math.sin(an)*b*R(an)*k); uv.push(i/n*6, y/27); }
    for(let j = 0; j < m; j++) for(let i = 0; i < n; i++){ const p = j*(n + 1) + i; idx.push(p, p + n + 1, p + 1, p + 1, p + n + 1, p + n + 2); }
    const o = pos.length/3; pos.push(0, h*(1 - slant*.5), 0); uv.push(0, 0); for(let i = 0; i < n; i++) idx.push(o, m*(n + 1) + i + 1, m*(n + 1) + i);
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals();
    const s = add(g, glassMat(), x, 0, z); s.rotation.y = ry; s.userData.occ = true; return s;
  }
  function towers(){
    tower(-36, -132, 15, 11, 206, .5, .07); tower(-62, -156, 13, 9.5, 170, 1.1, .05); tower(-28, -172, 13, 9.5, 166, -.3, .05);
    /* the terraces they stand on */
    const b = batch(), g = batch(); for(let k = 0; k < 6; k++){ const w = 70 - k*3, d = 52 - k*3; b.box(w, .5, d, -44, k*3.4 + 3.4, -150); g.box(w - 1.2, 2.9, d - 1.2, -44, k*3.4 + 1.7, -150); }
    b.end(white(), root()); g.end(once('band', () => kept(new THREE.MeshStandardMaterial({color:'#5f7b8c', roughness:.16, metalness:.4}))), root());
  }

  /* ---------- hotels along the road ---------- */
  /** balconies for a front of `building` (o as in relief) */
  function balconies(g, {w, h, d, i}){
    const z = d/2, nF = Math.floor((h - 4.2)/3.4), slab = batch(), rail = batch(), cap = batch(), n = Math.max(3, Math.round(w/3.3)), cw = w/n;
    for(let f = 1; f < nF; f++){ const y = 4.2 + f*3.4 + .08; slab.box(w - .4, .18, 1.15, 0, y, z + .62); rail.box(w - .5, .86, .03, 0, y + .56, z + 1.16); cap.box(w - .4, .05, .07, 0, y + 1.02, z + 1.16); }
    for(let c = 0; c <= n; c++) if(i % 2 || c === 0 || c === n) slab.box(.16, (nF - 1)*3.4, 1.15, Math.max(-w/2 + .28, Math.min(w/2 - .28, -w/2 + c*cw)), 7.6 + (nF - 1)*1.7, z + .62);
    slab.end(white(), g); rail.end(GLASS_TINT, g, false); cap.end(STEEL, g);
  }
  const HOTELS = [['glass', 34, '카페', 'OCEAN VIEW', '#33454f'], ['tile', 40, '호텔', 'HAEUNDAE HOTEL', '#2b3a55'], ['concrete', 24, '횟집', 'BUSAN · 刺身', '#1f6f9a'], ['glass', 46, '호텔', 'BUSAN BAY', '#3b342c'], ['tile', 30, '편의점', '24H · コンビニ', '#1f8a55'], ['tile', 44, '호텔', 'OCEAN HOTEL', '#6a2f3a'], ['concrete', 22, '카페', 'COFFEE · BAKERY', '#7a5236'], ['glass', 38, '횟집', 'SEAFOOD · 海鮮', '#24506e'], ['tile', 28, '카페', 'SEA & SUN', '#c2674a'], ['tile', 36, '호텔', 'PINE BEACH', '#2f5a4a'], ['glass', 30, '카페', 'TERRACE', '#33454f'], ['tile', 26, '횟집', 'BUSAN · 活魚', '#1f6f9a']];
  function hotels(){
    HOTELS.forEach(([style, h, shop, sub, shopColor], i) => { const g = building({x:-31, z:61 - i*15, w:13.8, d:14, h, ry:Math.PI/2, style, shop, sub, shopColor, roof:'#e4e1da', lit:.1}); if(style !== 'glass') balconies(g, {w:13.8, h, d:14, i}); });
    /* behind them the town climbs on */
    const sets = [batch(), batch()], caps = batch(); for(let i = 0; i < 9; i++){ const w = 14, d = 17 + hash(i + 7)*5, h = 44 + hash(i + 3)*34, x = -58 - hash(i)*8, z = 62 - i*21, g = new THREE.BoxGeometry(w, h, d), uv = g.attributes.uv; for(let q = 0; q < 24; q++) uv.setXY(q, uv.getX(q)*(q < 8 ? d : w)/14, uv.getY(q)*h/27.2); g.translate(x, h/2, z); sets[i % 2].geo(g); caps.box(w + .5, 1, d + .5, x, h + .5, z); caps.box(5, 3, 6, x, h + 2.4, z); }
    sets[0].end(flatsMat()); sets[1].end(glassMat()); caps.end(white());
  }
  /** cars left at the kerb: never moving, so they are merged with the street */
  function parked(list){ for(const [z, color, type] of list){ const g = car(color, type); g.userData.dynamic = false; g.position.set(-7.6, -.02, z); g.rotation.y = Math.PI/2; root().add(g); } }
  /** the west end: the wooded island with the white curved hotel at its foot */
  function west(){
    for(const [x, h, style, shop] of [[-8, 25, 'tile', '카페'], [8, 32, 'glass', '호텔']]) building({x, z:112, w:15.6, d:14, h, ry:Math.PI, style, shop, sub:'HAEUNDAE', shopColor:'#33454f', roof:'#e4e1da', lit:.1});
    ridgeMountain(92, 158, 78, 34, '#33552f');
    const n = 5; for(let k = 0; k < n; k++){ const a = (k - 2)*.13, r = 92, x = 58 + Math.sin(a)*r, z = 104 + (1 - Math.cos(a))*-r*.9, g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = Math.PI + a; root().add(g);
      const s = batch(), w = batch(); s.box(12.1, 31, 10, 0, 15.5, -5.2); for(let f = 0; f < 9; f++){ s.box(12.1, .34, 1.4, 0, f*3.3 + 3.4, .4); w.box(11.6, 2.4, .1, 0, f*3.3 + 1.9, -.12); } for(const q of [-6, -2, 2]) s.box(.22, 30, 1.2, q, 15.4, .3); s.end(white(), g); w.end(once('band2', () => kept(new THREE.MeshStandardMaterial({color:'#3f5a6b', roughness:.12, metalness:.4}))), g, false); }
  }

  /* ---------- the sand ---------- */
  function wetSand(z, len){ const m = add(new THREE.PlaneGeometry(6.5, len), once('wet', () => kept(new THREE.MeshStandardMaterial({color:'#a08a66', roughness:.16, metalness:0, envMapIntensity:1.1, transparent:true, opacity:.8, depthWrite:false, alphaMap:(() => { const t = canvasTex(128, 512, (g, w, h) => { const im = g.createImageData(w, h); for(let y = 0; y < h; y++) for(let x = 0; x < w; x++){ const e = 34 + 16*Math.sin(y*.0368*2) + 9*Math.sin(y*.0982 + 2), a = Math.max(0, Math.min(1, (x - e)/26)), q = (y*w + x)*4; im.data[q] = im.data[q + 1] = im.data[q + 2] = a*255; im.data[q + 3] = 255; } g.putImageData(im, 0, 0); }, false); t.wrapT = THREE.RepeatWrapping; t.repeat.set(1, 5); persistTex.add(t); return t; })()}))), 44.6, -.335, z); m.rotation.set(-Math.PI/2, .05, 0); m.userData.noOcc = m.userData.keep = true; }
  const canvasCols = [['#e5533d', '#f7f1e4'], ['#2f7fa0', '#f7f1e4'], ['#f2b632', '#fbf6ea'], ['#f2f0ea', '#e8e3d6']];
  const cloth = i => once('cloth' + i, () => { const [a, b] = canvasCols[i], t = canvasTex(256, 64, g => { for(let k = 0; k < 8; k++){ g.fillStyle = k % 2 ? b : a; g.fillRect(k*32, 0, 32, 64); g.fillStyle = 'rgba(0,0,0,.14)'; g.fillRect(k*32, 0, 2, 64); } }); persistTex.add(t); return kept(new THREE.MeshStandardMaterial({map:t, roughness:.85, side:THREE.DoubleSide})); });
  function parasol(x, z, i){
    const n = 32, pos = [], uv = [], idx = [], ring = [[.02, .62], [.55, .47], [1.05, .22], [1.36, 0], [1.38, -.17]];
    ring.forEach(([r, y], j) => { for(let k = 0; k <= n; k++){ const a = k/n*Math.PI*2, rib = 1 - .045*(1 - Math.abs(Math.cos(a*4)))*(j > 1 ? 1 : .4), hem = j === 4 ? -.05*Math.abs(Math.sin(a*8)) : 0; pos.push(Math.cos(a)*r*rib, y + hem, Math.sin(a)*r*rib); uv.push(k/n, 1 - j/4); } });
    for(let j = 0; j < 4; j++) for(let k = 0; k < n; k++){ const p = j*(n + 1) + k; idx.push(p, p + 1, p + n + 1, p + 1, p + n + 2, p + n + 1); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals();
g.rotateY(i); g.rotateZ(.09); g.translate(x, 2.05, z); D.cloth[i].geo(g);
    const post = new THREE.CylinderGeometry(.028, .028, 2.7, 8), foot = new THREE.CylinderGeometry(.16, .24, .16, 14); post.translate(x, 1.3, z); foot.translate(x, .02, z); D.white.geo(post); D.sand.geo(foot);
    /* two deck chairs with a towel */
    for(const s of [-.62, .62]){ D.white.box(1.25, .05, .56, x - .1, .3, z + s); { const b = new THREE.BoxGeometry(.72, .05, .56); b.rotateZ(.62); b.translate(x + .8, .5, z + s); D.white.geo(b); } for(const dx of [-.62, .4]) for(const dz of [-.24, .24]) D.wood.box(.05, .3, .05, x + dx, .13, z + s + dz); (s < 0 ? D.towel[i] : D.wood).box(1.2, .03, .42, x - .1, .345, z + s); }
  }
  let D = null;   // the deck chairs of the whole beach, a few meshes in all
  function parasols(list){
    D = {white:batch(), sand:batch(), wood:batch(), cloth:[0, 1, 2, 3].map(batch), towel:[0, 1, 2, 3].map(batch)}; for(const [x, z, i] of list) parasol(x, z, i);
    D.white.end(std('#f4f1e8', .7)); D.sand.end(std('#dfcfa8', .95)); D.wood.end(PBR('wood', 1.2, {color:'#c9a273'})); D.cloth.forEach((q, i) => { const m = q.end(cloth(i)); m.receiveShadow = false; m.userData.keep = true; });   // thin cloth would shade itself in blotches
    D.towel.forEach((q, i) => q.end(std(['#8fc3d6', '#f0b8a4', '#f3d98b', '#a9cfb4'][i], .9), undefined, false));
  }
  function rings(x, z){ // rented swim rings in a pile
    for(let k = 0; k < 6; k++){ const t = add(new THREE.TorusGeometry(.42, .14, 12, 28), std(k % 2 ? '#f6c62c' : '#ef7d2e', .3), x + (k % 2)*.08, .12 + k*.25, z, undefined, true); t.rotation.x = Math.PI/2; }
    for(let k = 0; k < 3; k++){ const t = add(new THREE.TorusGeometry(.42, .14, 12, 28), std('#f6c62c', .3), x + 1.1, .52, z - .5 + k*.32, undefined, true); t.rotation.set(0, .12, 0); }
  }
  function watchTower(x, z){
    const w = batch(), o = batch(), gl = batch(); for(const a of [-1, 1]) for(const b of [-1, 1]) w.box(.16, 2.3, .16, x + a, 1.15, z + b); for(const s of [-1, 1]){ w.box(2.1, .08, .08, x, 1.1, z + s, 0); w.box(.08, .08, 2.1, x + s, 1.1, z); }
    w.box(2.9, .14, 2.9, x, 2.32, z); for(const s of [-1, 1]){ w.box(2.9, .05, .05, x, 3.2, z + s*1.42); w.box(.05, .05, 2.9, x + s*1.42, 3.2, z); for(let k = -1.4; k <= 1.41; k += .7){ w.box(.04, .85, .04, x + k, 2.8, z + s*1.42); w.box(.04, .85, .04, x + s*1.42, 2.8, z + k); } }
    o.box(1.9, .85, 1.9, x, 2.8, z); gl.box(1.8, .8, 1.8, x, 3.6, z); for(const a of [-.92, .92]) for(const b of [-.92, .92]) o.box(.1, .85, .1, x + a, 3.6, z + b); o.box(2.5, .12, 2.5, x, 4.06, z); for(let k = 0; k < 8; k++) w.box(.05, .05, .6, x - 1.55 - (7 - k)*.09, .2 + k*.29, z); for(const s of [-.3, .3]) w.box(.95, .06, .05, x - 1.85, 1.2, z + s);
    w.end(white()); o.end(std('#ee7a2b', .55)); gl.end(once('dg', () => kept(new THREE.MeshStandardMaterial({color:'#2a3a44', roughness:.1, metalness:.3}))));
    const roof = add(new THREE.ConeGeometry(1.75, .55, 4), std('#ee7a2b', .6), x, 4.38, z, undefined, true); roof.rotation.y = Math.PI/4; const f = add(new THREE.PlaneGeometry(.8, .5), new THREE.MeshStandardMaterial({color:'#d8392c', side:THREE.DoubleSide, roughness:.8}), x + .4, 5.4, z); f.userData.noOcc = true; add(new THREE.CylinderGeometry(.02, .02, 1.1, 6), white(), x, 5.1, z);
  }
  /** the name of the beach in standing letters, read from the promenade */
  function letters(x, z0, text, size){
    const S = {H:[[0,.5,.2,1],[.8,.5,.2,1],[.4,.5,.8,.18]], A:[[0,.5,.2,1],[.8,.5,.2,1],[.4,.91,1,.18],[.4,.48,.8,.18]], E:[[0,.5,.2,1],[.45,.91,.9,.18],[.4,.5,.75,.18],[.45,.09,.9,.18]], U:[[0,.5,.2,1],[.8,.5,.2,1],[.4,.09,1,.18]], N:[[0,.5,.2,1],[.8,.5,.2,1],[.4,.5,.22,1.08,.62]], D:[[0,.5,.2,1],[.78,.5,.2,.78],[.36,.91,.76,.18],[.36,.09,.76,.18]]};
    const b = batch(), base = batch(), len = text.length*size*1.32; base.box(.9, .22, len + .5, x, .08, z0 - len/2 + size*.4);
    [...text].forEach((ch, k) => { for(const [u, v, w, h, rot] of S[ch]){ const g = new THREE.BoxGeometry(w*size, h*size, .3*size); if(rot) g.rotateZ(rot); g.rotateY(-Math.PI/2); g.translate(x, .2 + v*size, z0 - len + size*.6 + k*size*1.32 + u*size); b.geo(g); } });
    b.end(std('#fbfaf6', .4)); base.end(PBR('wood', 1.2, {color:'#b98d5c'}));
    return [x - .55, x + .55, z0 - len + size*.1, z0 + size*.7];
  }
  function road(z0, z1){
    const w = batch(), y = batch(); for(let z = z1 - 2; z > z0; z -= 6) w.box(.12, .01, 2.6, -9.7, .0, z), w.box(.12, .01, 2.6, -16.3, .0, z); y.box(.12, .01, z1 - z0, -12.85, 0, (z0 + z1)/2); y.box(.12, .01, z1 - z0, -13.15, 0, (z0 + z1)/2); for(const zz of [-12, -60]) for(let x = -19; x < -6.4; x += .9) w.box(.48, .012, 3.4, x, .0, zz);
    w.end(std('#eceae4', .7), undefined, false); y.end(std('#e0a92c', .7), undefined, false);
    const k = batch(); for(const x of [-6.1, -20]) k.box(.24, .2, z1 - z0, x, .04, (z0 + z1)/2); k.end(PBR('granite', 2, {color:'#d7d3cb'}));
  }
  /** slats, a timber canopy and lamps over the plain ticket office (9 × 3.4 × 5 m, front at z) */
  function hut(x, z){
    const s = batch(), d = batch(); for(let u = -4.4; u <= 4.41; u += .22) if(Math.abs(u) > 1.6){ s.box(.13, 3.1, .06, x + u, 1.65, z + .04); } else { s.box(.13, .9, .06, x + u, .5, z + .04); s.box(.13, .72, .06, x + u, 2.84, z + .04); } for(let u = -4.9; u < .1; u += .22) for(const k of [-1, 1]) s.box(.06, 3.1, .13, x + k*4.53, 1.65, z + u);
    s.end(PBR('wood', 1.2, {color:'#c79b68'})); d.box(10.3, .16, 7, x, 3.76, z - 2.2); for(let u = -4.8; u <= 4.81; u += .8) d.box(.1, .2, 1.6, x + u, 3.56, z + .9); d.box(3.3, .1, .14, x, 2.42, z + .06); d.box(.1, 1.3, .14, x - 1.6, 1.7, z + .06); d.box(.1, 1.3, .14, x + 1.6, 1.7, z + .06); d.end(PBR('wood', 1.2, {color:'#7a5637'}));
    for(const u of [-3.4, 3.4]) add(new THREE.CylinderGeometry(.07, .09, .24, 12), glowC('#ffe8c0', 1.4), x + u, 2.5, z + .16);
  }
  /** the islets out at sea */
  function islets(){ const b = batch(); for(let k = 0; k < 6; k++){ const r = 7 + hash(k)*8, g = new THREE.IcosahedronGeometry(r, 2).toNonIndexed(), p = g.attributes.position; for(let q = 0; q < p.count; q++){ const j = .8 + .35*hash(Math.round(p.getX(q)*3)*7 + Math.round(p.getY(q)*3)*13 + Math.round(p.getZ(q)*3)); p.setXYZ(q, p.getX(q)*j*.8, p.getY(q)*j*1.25, p.getZ(q)*j*.8); } g.computeVertexNormals(); g.translate(430 + hash(k + 5)*40, -1, 150 + k*27); b.geo(g); } b.end(std('#6f7466', 1), undefined, false); }
  return {pine, towers, hotels, west, wetSand, parasols, rings, watchTower, letters, road, hut, islets, parked};
}
