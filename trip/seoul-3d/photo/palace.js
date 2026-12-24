// Palace halls and Gwanghwamun for the photo look: hipped roofs with lifted corners and white ridges, double rafters painted in
// dancheong, bracket sets under the eaves, a cut-stone base with three arches. Same places and sizes as the plain ones they replace.
export function palaceKit({THREE, add, box, ubox, PBR, std, canvasTex, persistTex, root}){
  const M = {};
  const painted = (key, w, h, fn) => {
    if(M[key]) return M[key];
    const t = canvasTex(w, h, fn); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8; persistTex.add(t);
    return M[key] = new THREE.MeshStandardMaterial({map:t, roughness:.8, side:THREE.DoubleSide});
  };
  const RED = '#9c2f22', DEEP = '#7a2118', JADE = '#2c7d68', MINT = '#7fc3a4', BLUE = '#2b5f9e', GOLD = '#d9a441', CREAM = '#f3e9d2';
  /* 1 m of eave edge: a row of round rafters and a row of square ones above it, their ends painted */
  const eaveMat = () => painted('eave', 512, 128, g => {
    g.fillStyle = '#38211a'; g.fillRect(0, 0, 512, 128);
    for(let i = 0; i < 4; i++){ const x = i*128 + 64;
      g.fillStyle = JADE; g.fillRect(x - 40, 8, 80, 50); g.fillStyle = CREAM; g.fillRect(x - 32, 15, 64, 36); g.fillStyle = JADE; g.fillRect(x - 25, 21, 50, 24); g.fillStyle = GOLD; g.fillRect(x - 9, 28, 18, 10);
      g.fillStyle = JADE; g.beginPath(); g.arc(x, 94, 29, 0, 7); g.fill(); g.fillStyle = CREAM; g.beginPath(); g.arc(x, 94, 21, 0, 7); g.fill(); g.fillStyle = RED; g.beginPath(); g.arc(x, 94, 13, 0, 7); g.fill(); g.fillStyle = GOLD; g.beginPath(); g.arc(x, 94, 5, 0, 7); g.fill(); }
  });
  /* the underside, seen from the street: green rafters with red boards between (x along the eave, y inwards) */
  const soffitMat = () => painted('soffit', 256, 256, g => {
    g.fillStyle = '#8e3c2b'; g.fillRect(0, 0, 256, 256);
    for(let i = 0; i < 4; i++){ const x = i*64 + 12, q = g.createLinearGradient(x, 0, x + 40, 0); q.addColorStop(0, '#1d5446'); q.addColorStop(.45, '#46a285'); q.addColorStop(1, '#1b4c40'); g.fillStyle = q; g.fillRect(x, 0, 40, 256);
      g.fillStyle = CREAM; g.fillRect(x, 206, 40, 6); g.fillStyle = RED; g.fillRect(x, 212, 40, 18); g.fillStyle = BLUE; g.fillRect(x, 230, 40, 12); g.fillStyle = 'rgba(0,0,0,.4)'; g.fillRect(x + 40, 0, 6, 256); }
  });
  /* 1.5 m of brackets (공포) over a painted lintel */
  const bracketMat = () => painted('bracket', 512, 384, g => {
    g.fillStyle = '#b9523a'; g.fillRect(0, 0, 512, 384);
    for(let i = 0; i < 2; i++){ const x = i*256 + 128;
      for(const [y, w, c] of [[8, 236, JADE], [68, 176, BLUE], [128, 112, JADE]]){ g.fillStyle = 'rgba(30,10,6,.55)'; g.fillRect(x - w/2, y + 42, w, 14); g.fillStyle = c; g.beginPath(); g.moveTo(x - w/2, y); g.lineTo(x + w/2, y); g.lineTo(x + w/2, y + 22); g.quadraticCurveTo(x + w/2 - 8, y + 46, x + w/2 - 40, y + 46); g.lineTo(x - w/2 + 40, y + 46); g.quadraticCurveTo(x - w/2 + 8, y + 46, x - w/2, y + 22); g.closePath(); g.fill();
        g.strokeStyle = CREAM; g.lineWidth = 5; g.stroke(); g.fillStyle = MINT; g.fillRect(x - w/2 + 22, y + 10, w - 44, 8); }
      g.fillStyle = GOLD; g.beginPath(); g.arc(x, 205, 11, 0, 7); g.fill(); }
    g.fillStyle = JADE; g.fillRect(0, 230, 512, 154); g.fillStyle = CREAM; g.fillRect(0, 230, 512, 6); g.fillRect(0, 378, 512, 6);
    for(const x of [0, 256, 512]){ g.fillStyle = RED; g.beginPath(); g.moveTo(x - 80, 240); g.lineTo(x + 80, 240); g.lineTo(x + 46, 307); g.lineTo(x + 80, 374); g.lineTo(x - 80, 374); g.lineTo(x - 46, 307); g.closePath(); g.fill(); g.strokeStyle = CREAM; g.lineWidth = 5; g.stroke(); g.fillStyle = BLUE; g.beginPath(); g.arc(x, 307, 30, 0, 7); g.fill(); g.fillStyle = GOLD; g.beginPath(); g.arc(x, 307, 14, 0, 7); g.fill(); }
    g.fillStyle = MINT; for(const x of [128, 384]) g.fillRect(x - 40, 296, 80, 22);
  });
  /* one bay of doors, 1.6 m: four leaves of slanted lattice over a painted panel */
  const doorMat = () => painted('door', 512, 512, g => {
    g.fillStyle = DEEP; g.fillRect(0, 0, 512, 512);
    for(let i = 0; i < 4; i++){ const x = i*128 + 9, w = 110;
      g.fillStyle = JADE; g.fillRect(x, 10, w, 492); g.fillStyle = '#e9e2cf'; g.fillRect(x + 12, 24, w - 24, 330);
      g.save(); g.beginPath(); g.rect(x + 12, 24, w - 24, 330); g.clip(); g.strokeStyle = '#2f8069'; g.lineWidth = 5; for(let k = -20; k < 24; k++){ g.beginPath(); g.moveTo(x + k*22, 10); g.lineTo(x + k*22 + 360, 370); g.stroke(); g.beginPath(); g.moveTo(x + k*22 + 360, 10); g.lineTo(x + k*22, 370); g.stroke(); } g.restore();
      g.fillStyle = '#9c3a2a'; g.fillRect(x + 12, 370, w - 24, 34); g.fillRect(x + 12, 418, w - 24, 72); g.fillStyle = GOLD; g.beginPath(); g.arc(x + w/2, 454, 13, 0, 7); g.fill(); g.fillStyle = 'rgba(0,0,0,.35)'; g.fillRect(x + w, 10, 8, 492); }
  });
  const tiles = () => PBR('giwa', 1.5, {color:'#e8e2d8'}), ridge = () => std('#e6e1d5', .85), dark = () => std('#3a3d42', .8);

  /** a hipped roof between an eave rectangle (W × D) and an inner rectangle (w × d) `rise` above it; corners lift by `lift` */
  function hipRoof(g, W, D, w, d, y, rise, lift){
    const n = 20, m = 6, prof = t => rise*(.42*t + .58*t*t), up = (u, t) => lift*Math.pow(Math.abs(u), 5)*(1 - t)*(1 - t), out = u => 1 + .018*Math.pow(Math.abs(u), 5);
    const at = (side, u, t, dy = 0) => { // side 0/1 front/back, 2/3 right/left
      const s = side % 2 ? -1 : 1, a = side < 2 ? [W/2, D/2, w/2, d/2] : [D/2, W/2, d/2, w/2], x = u*(a[0]*(1 - t) + a[2]*t)*out(u), z = s*(a[1]*(1 - t) + a[3]*t)*out(u), h = y + prof(t) + up(u, t) + dy;
      return side < 2 ? [s*x, h, z] : [z, h, -s*x];
    };
    const sheet = (pt, uvOf, nu, nv, mat, cast) => { const pos = [], uv = [], idx = []; for(let j = 0; j <= nv; j++) for(let i = 0; i <= nu; i++){ const u = i/nu*2 - 1, t = j/nv; pos.push(...pt(u, t)); uv.push(...uvOf(u, t)); }
      for(let j = 0; j < nv; j++) for(let i = 0; i < nu; i++){ const a = j*(nu + 1) + i, b = a + 1, c = a + nu + 1, e = c + 1; idx.push(a, b, e, a, e, c); }
      const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); geo.setIndex(idx); geo.computeVertexNormals(); add(geo, mat, 0, 0, 0, g, cast); };
    for(let s = 0; s < 4; s++){
      const L = s < 2 ? W : D, run = s < 2 ? (D - d)/2 : (W - w)/2, slope = Math.hypot(run, rise);
      sheet((u, t) => at(s, u, t), (u, t) => [t*slope, u*L/2], n, m, tiles(), true);
      sheet((u, t) => { const p = at(s, u, 0, -.02 - .34*(1 - t)); return p; }, (u, t) => [u*L/2, t], n, 1, eaveMat(), false);   // the painted rafter ends
      sheet((u, t) => { const o = at(s, -u, 0, -.34), k = Math.min(1, 1.5/run)*t, i = at(s, -u, k, 0); return [i[0], o[1] - .1*t - up(-u, 0)*t*.8, i[2]]; }, (u, t) => [u*L/2, 1 - t], n, 1, soffitMat(), false);
    }
    /* white ridges down the four corners, with the little guardians */
    for(const sx of [-1, 1]) for(const sz of [-1, 1]){ let p0 = null; for(let j = 0; j <= m; j++){ const t = j/m, q = at(sz > 0 ? 0 : 1, sx*sz, t), p = new THREE.Vector3(q[0], q[1] + .1, q[2]); if(p0){ const len = p.distanceTo(p0), b = add(box(.3, .3, len + .05), ridge(), 0, 0, 0, g, true); b.position.copy(p).add(p0).multiplyScalar(.5); b.up.set(0, 1, 0); b.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), p.clone().sub(p0).normalize()); }
        if(j < 3 && j) add(new THREE.ConeGeometry(.12, .36, 6), dark(), p.x, p.y + .3, p.z, g); p0 = p; } }
    return prof(1);
  }
  const topRidge = (g, len, y) => { add(box(len + .3, .5, .36), ridge(), 0, y + .22, 0, g, true); add(box(len + .4, .1, .46), dark(), 0, y + .5, 0, g); for(const s of [-1, 1]){ add(box(.5, .95, .4), dark(), s*(len/2 + .1), y + .55, 0, g, true); const c = add(new THREE.ConeGeometry(.2, .6, 8), dark(), s*(len/2 - .08), y + 1.2, 0, g); c.rotation.z = s*.5; } };
  const uvBox = (w, h, d, tu, tv) => { const geo = box(w, h, d).clone(), uv = geo.attributes.uv, L = [d, d, w, w, w, w]; for(let i = 0; i < uv.count; i++){ const f = i / (uv.count/6) | 0; uv.setXY(i, uv.getX(i)*Math.max(1, Math.round(L[f]/tu)), uv.getY(i)*tv); } return geo; };

  /** takes the arguments of hanokHall (palace halls only) */
  function hall(x, z, w, d, o){
    const h = o.h ?? 3, base = o.base ?? .35, rise = o.rise ?? d*.2, g = new THREE.Group(); g.position.set(x, o.y || 0, z); g.rotation.y = o.ry || 0; (o.parent || root()).add(g);
    const st = PBR('granite', 2); add(ubox(w + 1.6, base, d + 1.6), st, 0, base/2, 0, g, true);
    const nx = Math.max(2, Math.round(w/3)), red = std('#9c2f22', .55), band = .85;
    for(let i = 0; i <= nx; i++) for(const s of [-1, 1]){ add(new THREE.CylinderGeometry(.2, .22, h, 14), red, -w/2 + i*w/nx, base + h/2, s*d/2, g, true); add(new THREE.CylinderGeometry(.3, .34, .16, 14), st, -w/2 + i*w/nx, base + .08, s*d/2, g); }
    if(!o.open){ const wh = h - band + .1; add(uvBox(w - .1, wh, d - .24, 1.6, 1), doorMat(), 0, base + wh/2, 0, g, true); }
    add(uvBox(w + .5, band, d + .5, 1.5, 1), bracketMat(), 0, base + h - band/2, 0, g, true);
    const over = 1.7, y = base + h - .02;
    if(o.tiers === 2){
      const w2 = w*.78, d2 = d*.7, y2 = base + h + rise + .15;
      hipRoof(g, w + over*2, d + over*2, w2, d2, y, rise + .1, .5);
      add(uvBox(w2, 1.0, d2, 1.6, .55), doorMat(), 0, y2 + .45, 0, g, true); add(uvBox(w2 + .4, .8, d2 + .4, 1.5, 1), bracketMat(), 0, y2 + 1.3, 0, g, true);
      const r2 = Math.max(1.9, d2*.42), len = w2*.66; hipRoof(g, w2 + over*2, d2 + over*2, len, .1, y2 + 1.68, r2, .55); topRidge(g, len, y2 + 1.68 + r2);
    }else{ const r = Math.max(rise, d*.36), len = w*.66; hipRoof(g, w + over*2, d + over*2, len, .1, y, r, .5); topRidge(g, len, y + r); }
    return g;
  }

  /** the stone base of Gwanghwamun, 34 × 6.6 × 8 m, with its arches where the openings are */
  function gate(){
    const g = root(), stone = PBR('ashlar', 4.2), pale = PBR('granite', 1.6, {color:'#efe9dc'}), H = 6.6, D = 8, arcs = [[-7.8, 1.8, 2.5], [0, 2.4, 2.3], [7.8, 1.8, 2.5]];
    const s = new THREE.Shape(); s.moveTo(-17, 0); for(const [cx, r, y] of arcs){ s.lineTo(cx - r, 0); s.lineTo(cx - r, y); s.absarc(cx, y, r, Math.PI, 0, true); s.lineTo(cx + r, 0); } s.lineTo(17, 0); s.lineTo(17, H); s.lineTo(-17, H); s.closePath();
    const geo = new THREE.ExtrudeGeometry(s, {depth:D, bevelEnabled:false, curveSegments:18}); geo.translate(0, 0, -D/2); add(geo, stone, 0, 0, 0, g, true).userData.occ = true;
    for(const [cx, r, y] of arcs) for(const sz of [-1, 1]) for(let i = 0; i < 13; i++){ const a = (i + .5)/13*Math.PI, b = add(box(.56, (r + .28)*Math.PI/13 - .035, .14), pale, cx + Math.cos(a)*(r + .28), y + Math.sin(a)*(r + .28), sz*(D/2 + .03), g, true); b.rotation.z = a; }
    for(const sz of [-1, 1]){ add(ubox(34.3, .3, .5), pale, 0, H - .05, sz*(D/2 + .05), g, true); add(ubox(34, .85, .4), PBR('ashlar', 2.4, {color:'#b9b4ab'}), 0, H + .5, sz*(D/2 - .1), g, true); add(box(34.2, .12, .56), dark(), 0, H + .97, sz*(D/2 - .1), g); }
    for(const [cx, r, y] of arcs) for(const sx of [-1, 1]) add(box(.12, y + .2, 1.7), std('#7a2118', .6), cx + sx*(r - .1), (y + .2)/2, -1.2, g, true);
  }

  /** a stone haetae on its pedestal, looking towards +z */
  function haetae(x, z){
    const s = PBR('granite', 1.1, {color:'#e4dfd4'}), g = new THREE.Group(), ball = (r, px, py, pz, sx = 1, sy = 1, sz = 1) => { const m = add(new THREE.SphereGeometry(r, 18, 14), s, px, py, pz, g, true); m.scale.set(sx, sy, sz); return m; };
    g.position.set(x, 0, z); root().add(g);
    add(ubox(2.1, .35, 2.9), s, 0, .175, 0, g, true); add(ubox(1.7, .75, 2.5), s, 0, .72, 0, g, true); add(ubox(1.95, .2, 2.75), s, 0, 1.18, 0, g, true);
    ball(.62, 0, 1.85, -.45, 1, 1, 1.15); ball(.56, 0, 2.15, .2, .95, 1.2, .9).rotation.x = -.3; ball(.5, 0, 2.95, .5, 1.12, .95, 1); ball(.3, 0, 2.8, .92, 1.25, .75, .8);
    for(const k of [-1, 1]){ ball(.17, k*.2, 3.08, .92); ball(.13, k*.46, 3.25, .4, .7, 1.2, 1); ball(.3, k*.55, 1.6, -.5, .9, 1, 1.5); const leg = add(new THREE.CylinderGeometry(.18, .2, .95, 12), s, k*.34, 1.72, .62, g, true); leg.rotation.x = .08; ball(.22, k*.34, 1.36, .78, 1, .6, 1.35); for(let i = 0; i < 4; i++) ball(.15, k*(.5 - i*.03), 2.72 - i*.2, .25 - i*.1); }
    ball(.2, 0, 3.42, .45, 1, .8, 1); ball(.2, 0, 2.2, -1.1, .8, 1.7, .7);
  }
  return {hall, gate, haetae};
}
