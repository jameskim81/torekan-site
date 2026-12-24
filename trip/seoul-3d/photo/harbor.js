// Yeosu for the photo look: wooded headlands that fall into the sea, rounded islands, a harbour town with coloured roofs,
// the cable-stayed bridge, the cable car station, and by night the lit tents under a clear sky with stars.
// Same places to walk as the plain ones; `noise` is the game's value noise (0–1).
export function harborKit({THREE, add, box, ubox, PBR, std, glowC, canvasTex, persistTex, keepMats, markDyn, noise, STEEL, DARK, GLASS, FOLIAGE, tree, glowSprite, batch, pine, root}){
  const M = {}, once = (k, make) => M[k] || (M[k] = make()), kept = m => { keepMats.add(m); return m; };
  const V = (x, y, z) => new THREE.Vector3(x, y, z), clamp = (v, a, b) => Math.min(b, Math.max(a, v)), ease = t => { t = clamp(t, 0, 1); return t*t*(3 - 2*t); };
  const hash = i => { const s = Math.sin(i*91.7 + 47.3)*43758.5453; return s - Math.floor(s); };
  const N = (x, z, f) => noise(x*f + 60, z*f + 60, 256);
  const white = () => std('#f3f4f2', .5);
  const beam = (b, a, c, r) => { const len = a.distanceTo(c), g = new THREE.CylinderGeometry(r, r, len, 5); g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), c.clone().sub(a).normalize())); g.translate((a.x + c.x)/2, (a.y + c.y)/2, (a.z + c.z)/2); b.geo(g); };

  /* ---------- land ---------- */
  /* tree crowns seen from afar, light from above, tiling every 26 m */
  const forest = () => once('forest', () => { const t = canvasTex(512, 512, (g, w) => { g.fillStyle = '#6f746c'; g.fillRect(0, 0, w, w); for(let i = 0; i < 620; i++){ const x = hash(i)*w, y = hash(i + 700)*w, r = 13 + hash(i + 1400)*20, k = 150 + hash(i + 2100)*105 | 0; for(const dx of [-w, 0, w]) for(const dy of [-w, 0, w]){ if(x + dx < -r || x + dx > w + r || y + dy < -r || y + dy > w + r) continue; const q = g.createRadialGradient(x + dx - r*.25, y + dy - r*.3, r*.1, x + dx, y + dy, r); q.addColorStop(0, `rgb(${k},${k},${k*.92 | 0})`); q.addColorStop(.7, `rgb(${k*.66 | 0},${k*.68 | 0},${k*.62 | 0})`); q.addColorStop(1, 'rgba(50,56,50,0)'); g.fillStyle = q; g.beginPath(); g.arc(x + dx, y + dy, r, 0, 7); g.fill(); } } });
    t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8; persistTex.add(t); const m = new THREE.MeshStandardMaterial({map:t, vertexColors:true, roughness:.95, metalness:0, envMapIntensity:.6});
    m.onBeforeCompile = s => { // laid on from three sides, or it would be drawn out on the steep slopes
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vAt; varying vec3 vUp;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvAt = position / 26.0; vUp = normal;');
      s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vAt; varying vec3 vUp;').replace('#include <map_fragment>', 'vec3 tw = pow(abs(normalize(vUp)), vec3(4.0)); tw /= tw.x + tw.y + tw.z; diffuseColor *= texture2D(map, vAt.zy) * tw.x + texture2D(map, vAt.xz) * tw.y + texture2D(map, vAt.xy) * tw.z;'); };
    m.customProgramCacheKey = () => 'forest'; return kept(m); });
  /** a sheet of ground: high(x, z) gives the height, woods grow wherever it is neither steep nor near the water */
  function ground(x0, x1, z0, z1, step, high, sea, night){
    const nx = Math.round((x1 - x0)/step), nz = Math.round((z1 - z0)/step), pos = new Float32Array((nx + 1)*(nz + 1)*3), col = new Float32Array(pos.length), uv = new Float32Array((nx + 1)*(nz + 1)*2), idx = [], c = new THREE.Color(), rock = new THREE.Color(night ? '#1d2329' : '#a39a87'), wet = new THREE.Color(night ? '#0f1419' : '#6f695d');
    for(let j = 0, k = 0; j <= nz; j++) for(let i = 0; i <= nx; i++, k++){
      const x = x0 + i*step, z = z0 + j*step, y = high(x, z), e = Math.hypot(high(x + 1.5, z) - y, high(x, z + 1.5) - y)/1.5, up = y - sea;
      const wood = clamp((up - 4)/5, 0, 1)*clamp(3.2 - e*.85, 0, 1), crown = N(x, z, .31), fine = N(x, z, .83);
      pos.set([x + (fine - .5)*step*.5, y + wood*(crown*3.4 + fine*1.4 - 1.2) + (1 - wood)*(fine - .5)*1.2*clamp(up/3, 0, 1), z + (crown - .5)*step*.5], k*3); uv.set([x/26, (z + y*.7)/26], k*2);
      c.setHSL(.26 + (N(x, z, .06) - .5)*.09, night ? .16 : .42, (night ? .13 : .235) + crown*(night ? .05 : .11) + (fine - .5)*.05).lerp(rock, 1 - wood); if(up < 2.4) c.lerp(wet, 1 - clamp(up/2.4, 0, 1)); col.set([c.r, c.g, c.b], k*3);
      if(i < nx && j < nz){ const a = k, b = k + 1, d = k + nx + 1; if(Math.max(up, high(x + step, z) - sea, high(x, z + step) - sea, high(x + step, z + step) - sea) > -2.5) idx.push(a, d, b, b, d, d + 1); }
    }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.BufferAttribute(col, 3)); g.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals();
    const m = add(g, forest(), 0, 0, 0); m.userData.noOcc = m.userData.keep = true; return m;
  }
  /** the headland a cable car station stands on. s: 1 = land towards +z, −1 = towards −z; flat: [half width, depth] kept clear for floors at y = 0 */
  function headland(zs, s, sea, flat, back){
    const high = (x, z) => {
      const d = s*(z - zs) + (N(x, z, .05) - .5)*16, w = Math.exp(-Math.pow(Math.abs(x)/(78 + N(x, 7, .03)*22), 3)), rise = ease(d/22);
      let y = sea - 5 + (6 + (-sea - 3)*w)*rise + back*w*ease((d - flat[1] - 22)/46)*(.7 + N(x, z, .035)*.6) + 9*(1 - w)*ease((d - 34)/60);
      const inside = Math.max(Math.abs(x) - flat[0], s*(z - zs) - flat[1] - 14, 12 - s*(z - zs)); if(inside < 14) y = Math.min(y, -4.8 + Math.max(0, inside)*1.25); return y;
    };
    ground(-150, 150, s > 0 ? zs - 8 : zs - 150, s > 0 ? zs + 150 : zs + 8, 2.6, high, sea);
    for(let i = 0; i < 16; i++){ const side = i % 2 ? 1 : -1, x = side*(flat[0] + 3.5 + hash(i)*17), z = zs + s*(17 + hash(i + 30)*(flat[1] - 6)), y = high(x, z); if(i % 3) pine(x, z, 6.5 + hash(i + 9)*3, i).position.y = y - .3; else tree(x, z, {h:7, kind:'zelkova'}).position.y = y - .3; }
  }
  /** an island: a wooded hump with bare rock at the waterline */
  function isle(x, z, r, h, sea, night){
    const high = (px, pz) => { const a = Math.atan2(pz - z, px - x), q = Math.hypot(px - x, pz - z)/(r*(.78 + .3*noise(Math.cos(a)*1.4 + x*.01 + 40, Math.sin(a)*1.4 + z*.01 + 40, 256))); if(q > 1.25) return sea - 8; const t = Math.max(0, 1 - q*q); return sea - 3 + Math.min(4.5, Math.max(0, 1 - q)*r*.5) + Math.pow(t, 1.15)*h*(.55 + .75*N(px, pz, 1.7/r)); };
    ground(x - r*1.15, x + r*1.15, z - r*1.15, z + r*1.15, Math.max(3, r/20), high, sea, night); return high;
  }
  /** a quay with a road and a stone edge */
  function quay(x, z, w, d, y){ const s = batch(), r = batch(); s.box(w, 7, d, x, y - 3.5, z); s.end(PBR('concrete', 4, {color:'#c9c5ba'}), undefined, false); r.box(w - 6, .1, 9, x, y + .02, z); r.end(std('#6b6e72', .9), undefined, false); }

  /* ---------- the harbour town: [x, y, z, width, height, depth, turn] ---------- */
  const wallTex = night => once(night ? 'wallN' : 'wall', () => { const t = canvasTex(512, 512, (g, w, h) => { // 4 × 4 different windows
      g.fillStyle = night ? '#000' : '#fff'; g.fillRect(0, 0, w, h); for(let y = 0; y < 4; y++) for(let x = 0; x < 4; x++){ const k = hash(x*9 + y*23), X = x*128 + 22, Y = y*128 + 26, ww = k > .5 ? 84 : 56, hh = k > .75 ? 74 : 56; if(night){ if(hash(x*3 + y*41 + 5) > .58){ g.fillStyle = ['#ffcf8e', '#ffe3b8', '#ffb566', '#d9e8ff'][(x + y*3) % 4]; g.globalAlpha = .55 + k*.45; g.fillRect(X, Y, ww, hh); g.globalAlpha = 1; g.fillStyle = '#000'; g.fillRect(X + ww/2 - 2, Y, 4, hh); } continue; }
        g.fillStyle = '#dcdcd8'; g.fillRect(X - 6, Y - 6, ww + 12, hh + 12); g.fillStyle = `hsl(207,${18 + k*14}%,${26 + k*20}%)`; g.fillRect(X, Y, ww, hh); g.fillStyle = 'rgba(255,255,255,.8)'; g.fillRect(X + ww/2 - 2, Y, 4, hh); g.fillStyle = 'rgba(0,0,0,.16)'; g.fillRect(X - 8, Y + hh + 6, ww + 16, 5); } }, !night); t.anisotropy = 4; persistTex.add(t); return t; });
  const wallMat = night => once(night ? 'wmN' : 'wm', () => kept(new THREE.MeshStandardMaterial(night ? {color:'#ffffff', roughness:.9, emissive:'#ffffff', emissiveMap:wallTex(true), emissiveIntensity:1.5} : {map:wallTex(false), roughness:.85})));
  const gable = () => once('gable', () => { const s = new THREE.Shape(); s.moveTo(-.56, 0); s.lineTo(.56, 0); s.lineTo(0, .5); s.closePath(); const g = new THREE.ExtrudeGeometry(s, {depth:1.08, bevelEnabled:false}); g.translate(0, 0, -.54); return g; });
  const WALLS = ['#f3efe5', '#e9dfcd', '#dfe6e6', '#f1dcc6', '#e7e9df', '#f6f4ee'], ROOFS = ['#c4633f', '#3f78a8', '#a9583c', '#4f7f63', '#d0794f', '#2f6791'];
  function town(list, night){
    const flat = list.map((p, i) => p[4] > 7.5 || i % 5 === 0), mk = (geo, mat, n) => { const m = new THREE.InstancedMesh(geo, mat, Math.max(1, n)); m.count = n; m.receiveShadow = true; m.userData.noOcc = true; markDyn(m); root().add(m); return m; };
    const body = mk(new THREE.BoxGeometry(1, 1, 1), wallMat(night), list.length), nf = flat.filter(Boolean).length, tops = mk(new THREE.BoxGeometry(1, 1, 1), std('#ffffff', .8), nf*2), roofs = mk(gable().clone(), std('#fefefe', .75), list.length - nf), m = new THREE.Matrix4(), q = new THREE.Quaternion(), c = new THREE.Color(); let a = 0, b = 0;
    list.forEach(([x, y, z, w, h, d, ry], i) => { q.setFromAxisAngle(V(0, 1, 0), ry); body.setMatrixAt(i, m.compose(V(x, y + h/2 - 3, z), q, V(w, h + 6, d))); body.setColorAt(i, c.set(night ? ['#333b45', '#3d3a3c', '#2f3843'][i % 3] : WALLS[i % 6]));
      if(flat[i]){ tops.setMatrixAt(a, m.compose(V(x, y + h + .2, z), q, V(w + .4, .5, d + .4))); tops.setColorAt(a++, c.set(night ? '#232a33' : i % 3 ? '#d8d4c8' : '#7fae8f')); tops.setMatrixAt(a, m.compose(V(x + w*.2, y + h + 1.3, z - d*.15), q, V(w*.3, 2, d*.35))); tops.setColorAt(a++, c.set(night ? '#2b323c' : i % 2 ? '#e8e4da' : '#4c8fc4')); }
      else{ roofs.setMatrixAt(b, m.compose(V(x, y + h, z), q, V(w, w*.55, d))); roofs.setColorAt(b++, c.set(night ? '#20262e' : ROOFS[i % 6])); } });
    for(const o of [body, tops, roofs]) o.computeBoundingSphere(); return body;
  }

  /* ---------- the bridge ---------- */
  /** deck along x, two A-shaped towers, cables in a fan, piers down to the water. Returns the materials whose colour changes by night */
  function bridge(x, y, z, span, h, ry, sea, night, from = -1.05, to = 1.05){
    const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.y = ry; root().add(g); const L2 = span/2, st = batch(), dk = batch(), cb = batch(), led = batch(), low = sea - y - 4;
    const deck = new THREE.Shape(); deck.moveTo(-6, .9); deck.lineTo(6, .9); deck.lineTo(5.2, -.2); deck.lineTo(2.6, -1.5); deck.lineTo(-2.6, -1.5); deck.lineTo(-5.2, -.2); deck.closePath(); const dg = new THREE.ExtrudeGeometry(deck, {depth:span*(to - from), bevelEnabled:false}); dg.translate(0, 0, span*from); dg.rotateY(Math.PI/2); add(dg, std(night ? '#8d97a6' : '#dfe3e3', .55), 0, 0, 0, g, true);
    const len = span*(to - from), mid = span*(to + from)/2; for(const s of [-1, 1]){ dk.box(len, .1, .1, mid, 1.95, s*5.7); dk.box(len, .07, .07, mid, 1.45, s*5.7); for(let i = span*from; i <= span*to; i += 4) dk.box(.1, 1.1, .1, i, 1.45, s*5.7); led.box(len, .22, .12, mid, .55, s*6.05); }
    for(const s of [-1, 1]){ const px = s*L2, foot = q => V(px, -3, q*8.2), knee = q => V(px, h*.62, q*3.4), leg = (a, c, r) => { const len = a.distanceTo(c) + r*.5, b = new THREE.BoxGeometry(r*1.35, len, r); b.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), c.clone().sub(a).normalize())); b.translate((a.x + c.x)/2, (a.y + c.y)/2, (a.z + c.z)/2); st.geo(b); };
      for(const q of [-1, 1]){ leg(foot(q), knee(q), 2.2); leg(knee(q), V(px, h, q*.9), 1.9); } st.box(2.6, 1.7, 7.4, px, h*.62, 0); st.box(2.8, 1.5, 15, px, -2.6, 0); st.box(3, h*.1, 3.4, px, h*.98, 0); st.box(6, -low - 3, 19, px, (low - 3)/2, 0);
      for(let i = 1; i <= 11; i++) for(const e of [-1, 1]) for(const q of [-1, 1]) beam(cb, V(px, h*(.68 + i*.026), q*1.1), V(px + e*i*L2*.088, 1, q*5.6), night ? .17 : .12); }
    for(const u of [-1, -.78, .78, 1]) if(u > from && u < to) st.box(3, -low, 8, span*u, low/2, 0);
    st.end(PBR('concrete', 4, {color:night ? '#a5afbd' : '#efeee8'}), g); dk.end(white(), g, false); const cm = night ? kept(new THREE.MeshBasicMaterial({color:'#9fd0ff', fog:false})) : std('#eef1f2', .5), lm = night ? kept(new THREE.MeshBasicMaterial({color:'#9fd0ff', fog:false})) : white(); cb.end(cm, g, false).userData.keep = true; led.end(lm, g, false).userData.keep = true;
    if(night) for(let i = Math.ceil(from*6); i <= to*6; i++) glowSprite(i*span/6, 2.8, 5.8, 4.2, i % 2 ? '#ffd890' : '#ffe9c0', .55, false, g); return [{material:cm}, {material:lm}];
  }

  /* ---------- the cable car station: the parts around the plain floor, posts and glass ---------- */
  function station(z0, z1, back){
    const slat = batch(), lamp = batch(), mach = batch(), dark = batch(), eave = batch(), zc = (z0 + z1)/2, d = z1 - z0;
    for(let z = z0 + .3; z < z1; z += .42) slat.box(16.6, .16, .1, 0, 5.62, z); slat.end(once('slat', () => kept(new THREE.MeshStandardMaterial({color:'#c99a63', roughness:.7, emissive:'#8a6238', emissiveIntensity:.55}))), undefined, false);   // lit from the floor below for(const x of [-5.4, 0, 5.4]) lamp.box(.16, .05, d - 2, x, 5.5, zc); lamp.end(glowC('#fff3dc', 1.7), undefined, false);
    eave.box(19.2, .9, d + 1.4, 0, 6.35, zc); eave.box(17, .5, d - 2, 0, 7, zc); eave.end(white()); const st = batch(); st.box(19.3, .16, .08, 0, 6.1, z0 - .72); st.box(19.3, .16, .08, 0, 6.1, z1 + .72); st.end(std('#e0592a', .4));
    /* the wheels that turn the cable, in a housing over the platform */
    for(const s of [-1, 1]){ mach.box(.5, .5, 6.4, s*2.6, 5.05, back*3); mach.box(1.4, .45, 1.6, s*2.6, 5.3, back*5.4); for(let k = 0; k < 8; k++){ const w = new THREE.CylinderGeometry(.2, .2, .12, 14); w.rotateZ(Math.PI/2); w.translate(s*2.6 + .32, 4.8, back*(.2 + k*.72)); dark.geo(w); } for(let k = 0; k < 6; k++){ const a = k/6*Math.PI, b = new THREE.BoxGeometry(4.2, .1, .14); b.rotateY(a); b.translate(s*2.6, 5.2, -1 + (back < 0 ? z1 - 3 : 0)); mach.geo(b); } }
    mach.end(std('#d7dcdf', .4, .4)); dark.end(DARK); return true;
  }
  /** painted lines and a queue rail on the platform */
  function platform(){ const y = batch(), r = batch(), t = batch(); y.box(16.4, .012, .16, 0, .008, -.7); for(const s of [-1, 1]) for(const q of [-1.55, 1.55]) y.box(.1, .012, 5.6, s*2.6 + q, .008, 2.2); y.end(std('#e8b92e', .6), undefined, false); for(const x of [-7.4, -3.6, 3.6, 7.4]){ r.box(.06, 1, .06, x, .5, 5.4); r.box(.3, .03, .3, x, .02, 5.4); } r.end(STEEL); for(const s of [-1, 1]) for(const q of [.5, .85]) t.box(3.8, .035, .035, s*5.5, q, 5.4); t.end(std('#e0592a', .5)); return [[-7.5, -3.5, 5.3, 5.5], [3.5, 7.5, 5.3, 5.5]]; }

  /* ---------- the kimchi street ---------- */
  function onggi(list){ // glazed crocks: [x, z, size]
    const b = batch(), l = batch(); for(const [x, z, s] of list){ const g = new THREE.LatheGeometry([[0, 0], [.2, 0], [.27, .1], [.345, .3], [.34, .46], [.26, .6], [.235, .64], [.27, .66]].map(([r, y]) => new THREE.Vector2(r*s, y*s)), 22); g.translate(x, 0, z); b.geo(g); const c = new THREE.LatheGeometry([[0, .75], [.05, .74], [.06, .71], [.2, .69], [.285, .65], [.285, .62]].reverse().map(([r, y]) => new THREE.Vector2(r*s, y*s)), 22); c.translate(x, 0, z); l.geo(c); }
    const gm = once('onggi', () => kept(new THREE.MeshStandardMaterial({color:'#4a2a1a', roughness:.28, metalness:.05, side:THREE.DoubleSide}))); b.end(gm); l.end(gm);
  }
  const stripes = (a, c) => once('st' + a + c, () => { const t = canvasTex(256, 64, g => { for(let i = 0; i < 8; i++){ g.fillStyle = i % 2 ? c : a; g.fillRect(i*32, 0, 32, 64); } }); t.wrapS = THREE.RepeatWrapping; persistTex.add(t); return t; });
  /** a striped awning on two poles over a stall, sloping to +x, with a scalloped hem */
  function stallRoof(g, w, len, color){
    const n = 40, pos = [], uv = [], idx = [], rows = [[-w/2, 3.02], [w/2, 2.62], [w/2 + .02, 2.36]]; rows.forEach(([x, y], j) => { for(let i = 0; i <= n; i++){ const u = i/n; pos.push(x, y - (j === 2 ? Math.abs(Math.sin(u*Math.PI*10))*.09 : j === 1 ? Math.sin(u*Math.PI)*.05 : 0), (u - .5)*len); uv.push(u*len/2.4, j/2); } });
    for(let j = 0; j < 2; j++) for(let i = 0; i < n; i++){ const a = j*(n + 1) + i; idx.push(a, a + 1, a + n + 1, a + 1, a + n + 2, a + n + 1); } const q = new THREE.BufferGeometry(); q.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); q.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); q.setIndex(idx); q.computeVertexNormals();
    const m = add(q, new THREE.MeshStandardMaterial({map:stripes(color, '#f6f2e6'), roughness:.85, side:THREE.DoubleSide}), .2, 0, 0, g, true); m.receiveShadow = false; m.userData.keep = m.userData.noOcc = true;
  }

  /* ---------- by night ---------- */
  /** a clear night over the sea: deep blue, lighter at the horizon, stars and a moon. It follows no one: 700 m is far enough */
  function nightSky(){
    const m = once('night', () => kept(new THREE.ShaderMaterial({side:THREE.BackSide, depthWrite:false, fog:false, vertexShader:'varying vec3 d; void main(){ d = position; gl_Position = projectionMatrix * vec4(mat3(modelViewMatrix) * position, 1.0); gl_Position.z = gl_Position.w * .999999; }',
      fragmentShader:`varying vec3 d; float h(vec3 p){ return fract(sin(dot(p, vec3(12.9, 78.2, 37.7))) * 43758.5); }
        void main(){ vec3 n = normalize(d); float y = max(n.y, 0.0); vec3 c = mix(vec3(.050, .072, .150), vec3(.006, .012, .040), pow(y, .5)); c += vec3(.09, .055, .03) * exp(-y * 14.0);
          vec3 q = n * 150.0, i = floor(q); float s = h(i); c += step(.9965, s) * smoothstep(.42, .05, length(fract(q) - .5)) * vec3(.75, .8, .95) * (.3 + s * 40.0 - 39.6) * smoothstep(.03, .25, y);
          float a = dot(n, normalize(vec3(.62, .36, -.70))); c += vec3(1.5, 1.42, 1.2) * smoothstep(.99962, .99972, a) + vec3(.10, .12, .16) * pow(max(a, 0.0), 220.0); gl_FragColor = vec4(c, 1.0); }`})));
    const s = new THREE.Mesh(new THREE.SphereGeometry(10, 32, 20), m); s.frustumCulled = false; s.renderOrder = 1; s.userData = {noAO:true, keep:true, noOcc:true}; markDyn(s); root().add(s); return s;
  }
  const tarp = c => once('tarp' + c, () => { const t = canvasTex(256, 256, (g, w, h) => { const q = g.createLinearGradient(0, 0, 0, h); q.addColorStop(0, '#fff'); q.addColorStop(1, '#c9c9c9'); g.fillStyle = q; g.fillRect(0, 0, w, h); for(let i = 0; i < 5; i++){ g.fillStyle = 'rgba(0,0,0,.2)'; g.fillRect(i*w/4 - 2, 0, 4, h); g.fillStyle = 'rgba(255,255,255,.25)'; g.fillRect(i*w/4 + 3, 0, 5, h); } }); persistTex.add(t); return kept(new THREE.MeshStandardMaterial({map:t, color:c, emissive:c, emissiveMap:t, emissiveIntensity:.5, roughness:.6, side:THREE.DoubleSide})); });
  /** a tent like the plain one (6 × 5 m, 2.5 m at the eaves), its cloth glowing from the lamps inside; `sign(g)` hangs the name */
  function tent(x, z, ry, color, i, sign){
    const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry; root().add(g); const wd = 6, dp = 5, fr = batch(), cl = [], tm = tarp(color);
    for(const sx of [-1, 1]){ for(const sz of [-1, 1]) fr.box(.07, 2.5, .07, sx*wd/2, 1.25, sz*dp/2); beam(fr, V(sx*wd/2, 2.5, -dp/2), V(sx*wd/2, 3.35, 0), .03); beam(fr, V(sx*wd/2, 2.5, dp/2), V(sx*wd/2, 3.35, 0), .03); } for(const [y, zz] of [[2.5, -dp/2], [2.5, dp/2], [3.35, 0]]) fr.box(wd, .06, .06, 0, y, zz); fr.end(STEEL, g);
    const sheet = (P, nu, nv) => { const pos = [], uv = [], idx = []; for(let b = 0; b <= nv; b++) for(let a = 0; a <= nu; a++){ const p = P(a/nu, b/nv); pos.push(p.x, p.y, p.z); uv.push(a/nu, b/nv); } for(let b = 0; b < nv; b++) for(let a = 0; a < nu; a++){ const k = b*(nu + 1) + a; idx.push(k, k + 1, k + nu + 1, k + 1, k + nu + 2, k + nu + 1); } const q = new THREE.BufferGeometry(); q.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); q.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); q.setIndex(idx); q.computeVertexNormals(); cl.push(q); };
    for(const s of [-1, 1]){ sheet((u, v) => V((u - .5)*(wd + .5), 3.42 - v*.92 - Math.sin(v*Math.PI)*.07 - Math.abs(Math.sin(u*Math.PI*2))*.035, s*v*(dp/2 + .25)), 16, 6); sheet((u, v) => V((u - .5)*(wd + .5), 2.5 - v*(.4 + .05*Math.cos(u*Math.PI*24)), s*(dp/2 + .26 + Math.sin(u*31)*.02*v)), 48, 2); } for(const s of [-1, 1]) sheet((u, v) => { const q = (v - .5)*2, top = 3.4 - Math.abs(q)*.9; return V(s*(wd/2 + .02), 2.12 + u*(top - 2.12), q*dp/2); }, 2, 10);   // gables; clear vinyl below
    const vin = add(new THREE.PlaneGeometry(dp, 2.05), GLASS, -wd/2, 1.1, 0, g); vin.rotation.y = -Math.PI/2; vin.userData.noOcc = true;
    for(const q of cl){ const m = add(q, tm, 0, 0, 0, g, true); m.receiveShadow = false; m.userData.noOcc = true; }
    /* the kitchen behind: steel counter, printed menu strips, a cool box, pots and bottles */
    const cn = batch(), pots = batch(), wood = batch(), soju = batch(); cn.box(wd - 1, .86, .8, .2, .43, -dp/2 + .7); cn.box(wd - .9, .05, .9, .2, .89, -dp/2 + .7); for(let k = 0; k < 3; k++){ const p = new THREE.CylinderGeometry(.24, .22, .26, 20); p.translate(-1.9 + k*.62, 1.04, -dp/2 + .62); pots.geo(p); } for(let k = 0; k < 9; k++){ const p = new THREE.CylinderGeometry(.032, .038, .24, 9), n = new THREE.CylinderGeometry(.014, .02, .08, 7), X = 1.5 + (k % 5)*.13, Z = -dp/2 + .5 + (k/5 | 0)*.15; p.translate(X, 1.04, Z); n.translate(X, 1.2, Z); soju.geo(p); soju.geo(n); } wood.box(wd - 1.2, .04, .3, .2, 1.95, -dp/2 + .2);
    cn.end(std('#c3c9ce', .28, .75), g); pots.end(std('#d8c06a', .25, .8), g); soju.end(once('soju', () => kept(new THREE.MeshStandardMaterial({color:'#2f8f52', roughness:.12, metalness:.1, emissive:'#0e3a1e', emissiveIntensity:.6}))), g, false); wood.end(PBR('wood', 1.2, {color:'#8a5f3a'}), g);
    /* bulbs on a drooping cord along the front and across */
    const cord = batch(), bulb = batch(), at = (x, y, z) => { const b = new THREE.SphereGeometry(.062, 10, 8); b.translate(x, y, z); bulb.geo(b); }; let last = null; for(let k = 0; k <= 12; k++){ const p = V(-wd/2 + .3 + k*(wd - .6)/12, 2.34 - Math.abs(Math.sin(k/12*Math.PI*2))*.16, dp/2 - .12); if(last) beam(cord, last, p, .009); if(k % 2) at(p.x, p.y - .08, p.z); last = p; } for(const X of [-1.6, .2, 2]){ cord.box(.012, .7, .012, X, 2.55, -.4); at(X, 2.16, -.4); } cord.end(DARK, g, false); bulb.end(glowC('#ffcf7a', 2.6), g, false);
    glowSprite(0, 2.0, 0, 5, '#ff9a5a', .34, false, g); sign(g); return g;
  }
  /** the cords between the bulbs over the walk: from x0 to x1, y at the ends, sag */
  function cords(zs, x0, x1, y, sag){ const b = batch(); for(const z of zs){ let last = null; for(let k = 0; k <= 18; k++){ const u = k/18, p = V(x0 + (x1 - x0)*u, y + .07 - Math.sin(u*Math.PI)*sag, z); if(last) beam(b, last, p, .012); last = p; } } b.end(DARK, undefined, false).userData.keep = true; }
  /** the cable car crossing the bay by night: a dark line with lit cabins on it */
  function nightCable(a, c, sag, n){ const b = batch(), cols = ['#ff8a5a', '#8fd0ff', '#ffd36a'], cab = cols.map(batch); let last = null; for(let k = 0; k <= 24; k++){ const u = k/24, p = V(a[0] + (c[0] - a[0])*u, a[1] + (c[1] - a[1])*u - Math.sin(u*Math.PI)*sag, a[2] + (c[2] - a[2])*u); if(last) beam(b, last, p, .07); last = p; }
    for(let k = 1; k < n; k++){ const u = k/n; cab[k % 3].box(2.2, 1.7, 2.2, a[0] + (c[0] - a[0])*u, a[1] + (c[1] - a[1])*u - Math.sin(u*Math.PI)*sag - 3, a[2] + (c[2] - a[2])*u); } b.end(DARK, undefined, false).userData.keep = true; cab.forEach((q, i) => { const m = q.end(glowC(cols[i], 1.3), undefined, false); if(m) m.userData.keep = true; }); }
  return {headland, isle, quay, town, bridge, station, platform, onggi, stallRoof, nightSky, tent, cords, nightCable, ground};
}
