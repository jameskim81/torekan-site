// Suwon for the day trip: the fortress wall with its brick parapet and flags, Hwahongmun over the stream with seven arches, the corner
// pavilion on its rock above the round pond with willows, the archery ground of Yeonmudae; in the evening Paldalmun behind its
// half-round outer wall and a chicken shop with iron cauldrons. Laid out after the real place, drawn closer together.
import {partsKit} from './parts.js';
export function fortressKit({THREE, add, box, PBR, std, glowC, canvasTex, persistTex, keepMats, markDyn, KO, STEEL, DARK, GLASS, batch, hall, hanokRoof, glowSprite, lightPool, root}){
  const {once, kept, tex, lit, hash, group, flat, pic, many, matte} = partsKit({THREE, add, canvasTex, persistTex, keepMats, KO, root});
  const CUBE = () => new THREE.BoxGeometry(1, 1, 1), V = (x, y, z) => new THREE.Vector3(x, y, z);
  const ashlar = () => PBR('ashlar', 3.4, {color:'#e9e0cf'}), pale = () => PBR('granite', 1.8, {color:'#eee6d6'}), brick = () => PBR('brick', 1.5, {color:'#e6ddd0'}), earth = () => PBR('concrete', 3, {color:'#d9c39c', sand:true});
  const cyl = (b, r0, r1, h, x, y, z, n = 14) => { const g = new THREE.CylinderGeometry(r0, r1, h, n); g.translate(x, y, z); b.geo(g); };
  const mesh = (pos, uv, idx, mat, g, cast) => { const o = new THREE.BufferGeometry(); o.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); o.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); o.setIndex(idx); o.computeVertexNormals(); return add(o, mat, 0, 0, 0, g || root(), cast); };
  /** a wall with round-headed openings: [centre, half width, height of the springing], extruded `d` deep, standing on y0 */
  function arched(g, W, H, d, arcs, mat, y0 = 0){
    const s = new THREE.Shape(); s.moveTo(-W/2, y0); for(const [c, r, y] of arcs){ s.lineTo(c - r, y0); s.lineTo(c - r, y); s.absarc(c, y, r, Math.PI, 0, true); s.lineTo(c + r, y0); } s.lineTo(W/2, y0); s.lineTo(W/2, H); s.lineTo(-W/2, H); s.closePath();
    const o = new THREE.ExtrudeGeometry(s, {depth:d, bevelEnabled:false, curveSegments:14}); o.translate(0, 0, -d/2); add(o, mat, 0, 0, 0, g, true).userData.occ = true;
    const st = batch(); for(const [c, r, y] of arcs) for(const e of [-1, 1]) for(let i = 0, n = Math.max(9, Math.round(r*6)); i < n; i++){ const a = (i + .5)/n*Math.PI, q = new THREE.BoxGeometry(.42, (r + .2)*Math.PI/n - .03, .12); q.rotateZ(a); q.translate(c + Math.cos(a)*(r + .2), y + Math.sin(a)*(r + .2), e*(d/2 + .03)); st.geo(q); } st.end(pale(), g);
  }

  /* ---------- the wall: x −11 … −9, cut stone outside, an earth bank inside, a brick parapet with loopholes ---------- */
  const TOP = 3.5;
  function wall(x0, runs){
    const s = batch(), p = batch(), c = batch(), dark = batch();
    for(const [a, b] of runs){ const len = b - a, z = (a + b)/2; s.box(2, TOP, len, x0, TOP/2, z);
      for(let q = a + .1; q < b - 1; q += 3.6){ const w = Math.min(3.15, b - q); p.box(.62, 1.35, w, x0 - .62, TOP + .67, q + w/2); c.box(.86, .14, w + .14, x0 - .62, TOP + 1.41, q + w/2); c.box(.52, .13, w + .06, x0 - .62, TOP + 1.54, q + w/2); for(let k = 0; k < 3; k++) if(w > 3) for(const e of [-1, 1]) dark.box(.02, .34, .2, x0 - .62 + e*.312, TOP + .62, q + .5 + k*1.05); }
      /* the bank: grass from the walk behind the parapet down to the path */
      const n = Math.max(2, Math.round(len/1.5)), pos = [], uv = [], idx = []; for(let i = 0; i <= n; i++) for(let j = 0; j <= 6; j++){ const u = j/6, zz = a + len*i/n, h = TOP*(1 - u*u*(3 - 2*u)); pos.push(x0 + 1 + u*4.2 + (hash(i*7 + j) - .5)*.16*(j % 6 ? 1 : 0), h, zz); uv.push(zz, u*5.4); }
      for(let i = 0; i < n; i++) for(let j = 0; j < 6; j++){ const q = i*7 + j; idx.push(q, q + 7, q + 1, q + 1, q + 7, q + 8); } mesh(pos, uv, idx, PBR('grass', 3.2, {color:'#dde3b2'})).receiveShadow = true;
    }
    s.end(ashlar(), root(), true).userData.occ = true; p.end(brick(), root(), true); c.end(std('#77736a', .85), root(), true); dark.end(std('#26231f', 1), root(), false);
  }
  /** the flags of the fortress, blue on the east side */
  function flags(list){
    const pole = [], cloth = once('flag', () => { const g = new THREE.PlaneGeometry(1, 1, 8, 4), p = g.attributes.position; for(let i = 0; i < p.count; i++){ const u = p.getX(i) + .5; p.setZ(i, Math.sin(u*7 + p.getY(i))*.1*u); } g.translate(.5, 0, 0); g.computeVertexNormals(); return g; });
    const T = once('flagM', () => kept(new THREE.MeshStandardMaterial({side:THREE.DoubleSide, roughness:.85, map:tex('flagT', 256, 256, g => { g.fillStyle = '#ffffff'; g.fillRect(0, 0, 256, 256); g.fillStyle = 'rgba(0,0,0,.55)'; for(let i = 0; i < 9; i++){ g.beginPath(); g.moveTo(256, i*30); g.lineTo(226, i*30 + 15); g.lineTo(256, i*30 + 30); g.fill(); } g.strokeStyle = 'rgba(255,246,214,.95)'; g.lineWidth = 9; g.beginPath(); g.arc(112, 128, 56, 0, 7); g.stroke(); g.beginPath(); for(let k = 0; k < 40; k++){ const a = k*.36, r = 6 + k*1.05; g.lineTo(112 + Math.cos(a)*r, 128 + Math.sin(a)*r); } g.stroke(); })})));
    const F = []; list.forEach(([x, y, z, c], i) => { pole.push([x, y + 1.7, z, .06, 3.4, .06, '#5a4632']); F.push([x, y + 2.7, z, 1.45, 1.25, 1, c, 1.2 + hash(i)*.5]); }); many(new THREE.CylinderGeometry(.5, .5, 1, 8), matte(), pole, undefined, true); many(cloth.clone(), T, F, undefined, true);
  }

  /* ---------- Hwahongmun: seven arches, a pavilion on top, water stepping down on the town side (+x) ---------- */
  const foam = () => once('foam', () => { const t = tex('foamT', 256, 512, g => { g.clearRect(0, 0, 256, 512); for(let i = 0; i < 420; i++){ const x = hash(i)*256, y = hash(i*3 + 1)*512, l = 20 + hash(i*7)*90; g.strokeStyle = `rgba(255,255,255,${.08 + hash(i*5)*.4})`; g.lineWidth = 1 + hash(i*11)*3; g.beginPath(); g.moveTo(x, y); g.lineTo(x + (hash(i*2) - .5)*8, y + l); g.stroke(); } }); t.wrapS = t.wrapT = THREE.RepeatWrapping; return kept(new THREE.MeshStandardMaterial({map:t, transparent:true, color:'#f2f8f8', roughness:.3, depthWrite:false, side:THREE.DoubleSide})); });
  const WATER = -1.7;
  function waterGate(z){
    const g = group(-9.6, z, Math.PI/2), arcs = [[-9.6, 1.02, .25], [-6.6, 1.06, .3], [-3.5, 1.12, .35], [0, 1.4, .3], [3.5, 1.12, .35], [6.6, 1.06, .3], [9.6, 1.02, .25]];
    arched(g, 24, 3.2, 6.6, arcs, ashlar(), WATER - .6);
    const s = batch(), b = batch(), c = batch(); s.box(24.4, .26, 7.1, 0, 3.24, 0); for(const [q] of arcs.slice(1)) s.box(.5, 1.7, .7, q - 1.62, -.9, 3.7);   // cutwaters
    for(const e of [-1, 1]){ s.box(23.6, .16, .2, 0, 4.18, e*3.3); for(let i = 0; i <= 14; i++) s.box(.2, .95, .24, -11.8 + i*23.6/14, 3.8, e*3.3); s.box(23.6, .34, .1, 0, 3.6, e*3.3); }
    for(let i = 0; i < 7; i++) if(Math.abs(i - 3) > 1) { b.box(2.7, 1.1, .5, -10.8 + i*3.6, 3.9, -2.9); c.box(2.86, .14, .74, -10.8 + i*3.6, 4.5, -2.9); } s.end(pale(), g, true); b.end(brick(), g, true); c.end(std('#77736a', .85), g);
    hall(0, 0, 9.6, 4.6, {h:2.7, open:true, base:.3, y:3.36, parent:g, rise:1.7});
    const r = batch(); for(const e of [-1, 1]){ r.box(9.4, .07, .07, 0, 4.4, e*2.3); r.box(9.4, .05, .05, 0, 4.08, e*2.3); r.box(.07, .07, 4.4, e*4.8, 4.4, 0); for(let i = 0; i <= 16; i++) r.box(.05, .72, .05, -4.7 + i*9.4/16, 4.04, e*2.3); } r.end(std('#9c2f22', .6), g, true);
    /* sills and steps of stone below the arches; the water falls over them */
    const st = batch(); st.box(24, .5, 1.6, 0, WATER + .72, 4.2); st.box(24, .5, 1.5, 0, WATER + .3, 5.6); for(let i = 0; i < 40; i++) st.box(.5 + hash(i)*.5, .35, .5 + hash(i + 9)*.4, -11.6 + i*.6, WATER + .06, 6.7 + hash(i*5)*.9); st.end(PBR('ashlar', 1.6, {color:'#a9a294'}), g, true);
    for(const [q, w] of arcs){ for(const [y, zz, h, rx] of [[WATER + .98, 4.0, 1.7, -Math.PI/2 + .05], [WATER + .74, 4.95, .5, -.12], [WATER + .56, 5.6, 1.35, -Math.PI/2 + .05], [WATER + .28, 6.38, .52, -.12]]){ const o = add(new THREE.PlaneGeometry(w*2 + .5, h), foam(), q, y, zz, g); o.rotation.x = rx; o.userData.noOcc = true; } }
    const n = add(new THREE.PlaneGeometry(2.5, .7), lit(canvasTex(512, 144, q => { q.fillStyle = '#171310'; q.fillRect(0, 0, 512, 144); q.strokeStyle = '#8d2f22'; q.lineWidth = 10; q.strokeRect(6, 6, 500, 132); q.fillStyle = '#f0e6cf'; q.font = `900 88px ${KO}`; q.textAlign = 'center'; q.fillText('화 홍 문', 256, 104); }), 1), 0, 5.72, 2.72, g); n.userData.noOcc = true;
  }
  /** the stream from the arches to the town: water, stone banks, stepping stones downstream, the footbridge at x 6 */
  function stream(z, half){
    const m = kept(new THREE.MeshStandardMaterial({color:'#2c4a45', roughness:.16, metalness:0, envMapIntensity:.55, normalMap:PBR('water', 5).normalMap})); const w = add(new THREE.PlaneGeometry(80, half*2 + 1), m, 32, WATER, z, root()); w.rotation.x = -Math.PI/2; w.receiveShadow = true; w.userData.noOcc = true;
    const s = batch(), c = batch(); for(const e of [-1, 1]){ s.box(80, 2.4, .8, 34, -1.2, z + e*(half + .4)); c.box(80, .16, 1.0, 34, .06, z + e*(half + .4)); } s.end(PBR('ashlar', 2.2, {color:'#c5bdac'}), root(), true); c.end(pale(), root(), true);
    const R = []; for(let i = 0; i < 90; i++){ const e = i % 2 ? 1 : -1; R.push([-1 + hash(i)*46, WATER + .05, z + e*(half - .3 - hash(i*3)*1.1), .4 + hash(i*5)*.7, .3 + hash(i*7)*.35, .35 + hash(i*9)*.5, ['#a59f92', '#8f897d', '#b8b1a2'][i % 3], hash(i)*6]); } many(new THREE.DodecahedronGeometry(.6, 0), matte(), R, undefined, true);
    const G = []; for(let i = 0; i < 420; i++){ const e = i % 2 ? 1 : -1; G.push([-1 + hash(i*2)*46, WATER + .2, z + e*(half - hash(i*3)*.9), .5, .6 + hash(i*5)*.7, .5, ['#6f8f45', '#8aa553', '#5d7d3c'][i % 3], hash(i)*6]); } many(new THREE.ConeGeometry(.09, 1, 4), matte(), G);
    const b = batch(), r = batch(); b.box(4.4, .3, half*2 + 2, 6, -.13, z); for(const e of [-1, 1]) for(const q of [-.45, .45]) b.box(.9, 2.4, .7, 6 + e*1.2, -1.4, z + q*half*2/1.5); for(const e of [-1, 1]){ r.box(.24, .2, half*2 + 2, 6 + e*2.08, .92, z); for(let i = 0; i <= 8; i++) r.box(.26, 1, .26, 6 + e*2.08, .5, z - half - 1 + i*(half*2 + 2)/8); r.box(.1, .3, half*2 + 2, 6 + e*2.08, .45, z); } b.end(PBR('granite', 1.6, {color:'#d8d0c0'}), root(), true); r.end(pale(), root(), true);
    return m;
  }

  /* ---------- the corner pavilion: brick base with crosses, crossing roofs with a finial, on its rock ---------- */
  const crosses = () => once('cross', () => { const t = tex('crossT', 512, 512, g => { g.fillStyle = '#6f6a62'; g.fillRect(0, 0, 512, 512); for(let y = 0; y < 16; y++) for(let x = 0; x < 9; x++){ g.fillStyle = ['#7d776d', '#68635b', '#867f74', '#736d64'][(x*5 + y*3) % 4]; g.fillRect(x*64 - (y % 2)*32 + 2, y*32 + 2, 60, 28); } g.fillStyle = '#e9e2d2'; for(let y = 0; y < 4; y++) for(let x = 0; x < 4; x++){ const a = x*128 + 64, b = y*128 + 64; g.fillRect(a - 8, b - 40, 16, 80); g.fillRect(a - 40, b - 8, 80, 16); } }); t.wrapS = t.wrapT = THREE.RepeatWrapping; return kept(new THREE.MeshStandardMaterial({map:t, roughness:.92})); });
  function corner(x, z){
    const R = 9, y0 = 4.0, rock = new THREE.CylinderGeometry(5.1, R, y0 + .4, 44, 9, false), p = rock.attributes.position, col = [], c = new THREE.Color();   // a hill of rock with grass between
    for(let i = 0; i < p.count; i++){ const a = Math.atan2(p.getZ(i), p.getX(i)), h = p.getY(i)/(y0 + .4) + .5, k = h > .98 ? 0 : 1, f = 1 + k*(Math.sin(a*5 + h*4)*.06 + Math.sin(a*11 - h*9)*.05 + (hash(Math.round(a*30) + Math.round(h*9)*77) - .5)*.09); p.setX(i, p.getX(i)*f); p.setZ(i, p.getZ(i)*f*1.05); const gr = Math.sin(a*4 + h*8) + Math.sin(a*9)*.6 > .5 || h > .95; c.set(gr ? '#8a9a5c' : ['#a89f90', '#978e80', '#b6ad9d'][Math.abs(Math.round(a*13 + h*7)) % 3]); col.push(c.r, c.g, c.b); }
    const u = rock.attributes.uv; for(let i = 0; i < u.count; i++) u.setXY(i, u.getX(i)*34, u.getY(i)*5); rock.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); rock.computeVertexNormals();
    const rm = once('rockM', () => { const m = PBR('granite', 3).clone(); m.vertexColors = true; return kept(m); }); add(rock, rm, x, y0/2 - .2, z, root(), true).userData.occ = true;
    const B = [], T = []; for(let i = 0; i < 74; i++){ const a = hash(i)*6.28, u = Math.pow(hash(i*3), .7), d = 5.2 + u*4.1, s = .5 + hash(i*5)*1.1; if(Math.cos(a) > .8 && Math.abs(Math.sin(a)) < .3) continue; B.push([x + Math.cos(a)*d, y0*(1 - u)*.98 - .12, z + Math.sin(a)*d*1.05, s, s*(.55 + hash(i*7)*.5), s*.9, ['#b1a898', '#9c9385', '#c2b9a8', '#8b8478'][i % 4], hash(i*11)*6, (hash(i*13) - .5)*.8]); }
    for(let i = 0; i < 260; i++){ const a = hash(i*2 + 1)*6.28, u = hash(i*3 + 2), d = 5 + u*4.2; T.push([x + Math.cos(a)*d, y0*(1 - u) + .08, z + Math.sin(a)*d*1.05, .5, .35 + hash(i*5)*.5, .5, ['#6f8f45', '#8aa553', '#5d7d3c'][i % 3], a]); }
    many(new THREE.DodecahedronGeometry(.62, 0), once('boulder', () => { const m = PBR('granite', 2).clone(); return kept(m); }), B, undefined, true); many(new THREE.ConeGeometry(.12, 1, 4), matte(), T);
    const g = group(x, z, 0, y0 + .1), w = batch(), s = batch(), red = batch(), floor = batch();
    w.box(6.2, 1.5, 4.6, 0, .75, 0); w.box(3.6, 1.5, 7.4, .8, .75, 0); w.end(crosses(), g, true); s.box(6.7, .2, 5.1, 0, 1.56, 0); s.box(4.1, .2, 7.9, .8, 1.56, 0); s.end(pale(), g, true); floor.box(6.4, .1, 4.8, 0, 1.7, 0); floor.box(3.8, .1, 7.6, .8, 1.7, 0); floor.end(PBR('wood', 1.3, {color:'#a87c55'}), g, true);
    const posts = [[-2.9, -2.1], [-2.9, 2.1], [-1, -2.1], [-1, 2.1], [2.9, -2.1], [2.9, 2.1], [-.8, -3.5], [2.4, -3.5], [-.8, 3.5], [2.4, 3.5]]; for(const [a, b] of posts) cyl(red, .13, .14, 2.3, a, 2.9, b); for(const [a, b, l, d] of [[0, -2.1, 5.8, 0], [0, 2.1, 5.8, 0], [.8, -3.5, 3.2, 0], [.8, 3.5, 3.2, 0]]){ red.box(l, .06, .06, a, 2.35, b); red.box(l, .05, .05, a, 2.02, b); for(let i = 0; i <= l/.3; i++) red.box(.045, .6, .045, a - l/2 + i*.3, 2.05, b); } for(const a of [-2.9, 2.9]) red.box(.06, .06, 4.2, a, 2.35, 0); red.end(std('#9c2f22', .55), g, true);
    const bm = once('beam', () => { const t = tex('beamT', 512, 96, q => { q.fillStyle = '#2c7d68'; q.fillRect(0, 0, 512, 96); for(let i = 0; i < 4; i++){ const a = i*128; q.fillStyle = '#b9432f'; q.fillRect(a, 12, 30, 72); q.fillStyle = '#f3e9d2'; q.fillRect(a + 30, 12, 6, 72); q.fillStyle = '#2b5f9e'; q.fillRect(a + 36, 12, 14, 72); q.fillStyle = '#d9a441'; q.beginPath(); q.arc(a + 86, 48, 17, 0, 7); q.fill(); q.fillStyle = '#b9432f'; q.beginPath(); q.arc(a + 86, 48, 9, 0, 7); q.fill(); } q.fillStyle = '#f3e9d2'; q.fillRect(0, 0, 512, 5); q.fillRect(0, 91, 512, 5); }); t.wrapS = THREE.RepeatWrapping; return kept(new THREE.MeshStandardMaterial({map:t, roughness:.8})); });
    for(const [bw, bd, bx] of [[6.3, 4.7, 0], [3.7, 7.5, .8]]) add(box(bw, .5, bd), bm, bx, 4.2, 0, g, true);
    for(const [rw, rd, rx, ry] of [[7.2, 5.4, 0, 0], [8.4, 4.4, .8, Math.PI/2]]){ const r = hanokRoof(rw, rd, x + rx, y0 + 4.5, z, ry, {over:1.0, rise:1.9}); if(r && r.isObject3D) r.userData.noOcc = true; }
    const f = batch(); cyl(f, .16, .3, .3, .8, 6.75, 0); cyl(f, .3, .2, .34, .8, 7.05, 0); f.geo(new THREE.SphereGeometry(.24, 16, 12).translate(.8, 7.38, 0)); cyl(f, .02, .12, .5, .8, 7.8, 0); f.end(std('#8f8a80', .7), g, true);
    /* stairs of stone from the path inside the wall */
    const t = batch(); for(let i = 0; i < 12; i++) t.box(.5, .3 + i*.35, 2, x + 11.4 - i*.52, (.3 + i*.35)/2, z + .4); t.end(pale(), root(), true);
  }
  /** a small gate of brick through the wall: one arch, passage along x */
  function secretGate(z){ const g = group(-9, z, Math.PI/2); arched(g, 7, 4.4, 5.4, [[0, 1.25, 1.35]], brick()); const s = batch(); s.box(7.3, .2, 5.8, 0, 4.5, 0); s.end(pale(), g, true); const b = batch(); for(const e of [-1, 1]) for(let i = 0; i < 4; i++) b.box(1.3, .8, .4, -2.7 + i*1.8, 5, e*2.5); b.end(brick(), g, true); const d = batch(); for(const e of [-1, 1]) d.box(.1, 2.3, 1.15, e*1.18, 1.15, -1.9); d.end(std('#5a3326', .7), g, true); }

  /* ---------- the round pond ---------- */
  function pond(x, z, r){
    const n = 54, S = batch(), I = []; for(let i = 0; i < n; i++){ const a = i/n*Math.PI*2, q = new THREE.BoxGeometry(.7 + hash(i)*.25, .5, r*Math.PI*2/n - .04); q.rotateY(-a); q.translate(x + Math.cos(a)*(r + .3), -.06 + hash(i*3)*.05, z + Math.sin(a)*(r + .3)); S.geo(q); } S.end(PBR('ashlar', 1.4, {color:'#c9c1b0'}), root(), true);
    const k = add(new THREE.CylinderGeometry(2.0, 2.4, .7, 28), PBR('grass', 2, {color:'#d5dca8'}), x, -.25, z, root(), true); k.receiveShadow = true; for(let i = 0; i < 26; i++){ const a = i/26*Math.PI*2; I.push([x + Math.cos(a)*2.25, -.2, z + Math.sin(a)*2.25, .6, .5, .5, ['#a59f92', '#b8b1a2'][i % 2], a]); } many(new THREE.DodecahedronGeometry(.6, 0), matte(), I, undefined, true);
    const L = [], F = []; for(let i = 0; i < 130; i++){ const a = 2.2 + hash(i)*2.6, d = r - .8 - hash(i*3)*3.2; L.push([x + Math.cos(a)*d, -.4 + hash(i*7)*.02, z + Math.sin(a)*d, .3 + hash(i*5)*.25, 1, .3 + hash(i*5)*.25, ['#5f8a4a', '#79a35a', '#4f7a43'][i % 3], a*3]); if(i % 9 === 0) F.push([x + Math.cos(a)*d, -.27, z + Math.sin(a)*d, .15, .09, .15, i % 2 ? '#f3b6cb' : '#fdeef2']); }
    many(new THREE.CylinderGeometry(1, 1, .015, 18, 1, false, .2, 5.9), matte(), L); many(new THREE.IcosahedronGeometry(1, 1), matte(), F);
  }
  /** a weeping willow: hanging strands of leaves around a bent trunk */
  function willow(x, z, h, seed = 0){
    const g = group(x, z, seed), b = batch(); let last = V(0, 0, 0); const pts = [last]; for(let i = 1; i <= 5; i++){ const p = V(Math.sin(i*.5 + seed)*.26*i/3, h*.62*i/5, Math.cos(i*.7 + seed)*.2*i/3), l = p.distanceTo(last), q = new THREE.CylinderGeometry(.2 - i*.022, .24 - i*.022, l + .1, 10); q.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), p.clone().sub(last).normalize())); q.translate((p.x + last.x)/2, (p.y + last.y)/2, (p.z + last.z)/2); b.geo(q); last = p; pts.push(p); }
    b.end(PBR('wood', 1.4, {color:'#6a5745'}), g, true);
    const strand = once('strand', () => { const t = tex('strandT', 64, 512, q => { q.clearRect(0, 0, 64, 512); q.strokeStyle = '#6f7d3c'; q.lineWidth = 2; q.beginPath(); q.moveTo(32, 0); q.lineTo(32, 505); q.stroke(); for(let i = 0; i < 62; i++){ const y = i*8.1, e = i % 2 ? 1 : -1; q.fillStyle = ['#8fa84c', '#a3ba5b', '#7a9441'][i % 3]; q.beginPath(); q.ellipse(32 + e*12, y + 10, 4.6, 15, -e*.55, 0, 7); q.fill(); } }); return kept(new THREE.MeshStandardMaterial({map:t, alphaTest:.4, side:THREE.DoubleSide, roughness:.85})); });
    const S = [], n = 190; for(let i = 0; i < n; i++){ const a = hash(i + seed*9)*6.283, d = Math.sqrt(hash(i*3 + seed))*h*.44, top = h*(.98 - .34*(d/(h*.44))**2) + hash(i*5)*.3, l = Math.min(top - .5, h*(.34 + hash(i*7)*.42)); S.push([last.x + Math.cos(a)*d, top - l/2, last.z + Math.sin(a)*d, .5, l, 1, ['#ffffff', '#eef3d8', '#dfe8c0'][i % 3], a + Math.PI/2 + hash(i)*.8]); }
    const m = many(new THREE.PlaneGeometry(1, 1), strand, S, g, true); m.userData.sway = seed; return m;
  }

  /* ---------- Yeonmudae: the archery ground ---------- */
  const bear = (g, w, h) => { g.fillStyle = '#f6efdc'; g.fillRect(0, 0, w, h); g.strokeStyle = '#c0392b'; g.lineWidth = w*.03; g.strokeRect(w*.03, h*.03, w*.94, h*.94); const e = (x, y, a, b, c) => { g.fillStyle = c; g.beginPath(); g.ellipse(x*w, y*h, a*w, b*h, 0, 0, 7); g.fill(); }; for(const s of [-1, 1]){ e(.5 + s*.23, .24, .1, .1, '#4a3226'); e(.5 + s*.23, .24, .055, .055, '#a5745a'); } e(.5, .5, .34, .32, '#5d4030'); e(.5, .62, .19, .15, '#c9a27e'); for(const s of [-1, 1]){ e(.5 + s*.14, .43, .035, .04, '#17110d'); e(.5 + s*.13, .42, .012, .013, '#fff'); } e(.5, .55, .06, .042, '#17110d'); g.strokeStyle = '#17110d'; g.lineWidth = w*.014; g.beginPath(); g.arc(.45*w, .62*h, .05*w, 0, 2.6); g.stroke(); g.beginPath(); g.arc(.55*w, .62*h, .05*w, .5, 3.1); g.stroke(); };
  function range(z0, z1, xs){
    const w = batch(), s = batch(); const T = tex('bear', 512, 512, g => bear(g, 512, 512));
    for(const x of xs){ const y = 1.35; for(const e of [-1, 1]){ const q = new THREE.BoxGeometry(.09, 2.5, .09); q.rotateX(-.2); q.translate(x + e*.62, 1.15, z1 - .3); w.geo(q); } s.box(1.9, 1.9, .34, x, y, z1 - .12); const p = pic(1.6, 1.6, T, .95, x, y, z1 + .062, undefined, 0); p.material = lit(T, .95); }
    for(let i = 0; i <= 14; i++) for(const x of [xs[0] - 2.4, xs[xs.length - 1] + 2.4]) cyl(w, .05, .06, 1, x, .5, z0 - .8 - i*(z0 - z1 + 1)/14, 8); for(const x of [xs[0] - 2.4, xs[xs.length - 1] + 2.4]) for(const y of [.55, .9]) s.box(.03, .03, z0 - z1 + 1, x, y, (z0 + z1)/2 - 1.3); w.end(PBR('wood', 1.2, {color:'#a27a52'}), root(), true); s.end(std('#d9bf87', .95), root(), true);
    const b = batch(); b.box(xs[xs.length - 1] - xs[0] + 5, .025, .1, (xs[0] + xs[xs.length - 1])/2, .02, z0 - .5); b.end(std('#f4f2ea', .8), root(), false);
    const h = new THREE.SphereGeometry(8, 30, 12, 0, 7, 0, Math.PI/2); const m = add(h, PBR('grass', 3, {color:'#d5dca8'}), (xs[0] + xs[xs.length - 1])/2, -.4, z1 - 8.6, root(), true); m.scale.set(1.5, .5, .8);
  }
  function bowRack(x, z, ry){
    const g = group(x, z, ry), w = batch(); for(const e of [-1, 1]) w.box(.08, 1.5, .4, e*1.2, .75, 0); w.box(2.5, .08, .1, 0, 1.4, 0); w.box(2.5, .08, .1, 0, .5, .1); w.end(PBR('wood', 1.2, {color:'#8a6238'}), g, true);
    const b = batch(); for(let i = 0; i < 7; i++){ const x0 = -1 + i*.33; for(const e of [-1, 1]){ const c = new THREE.TorusGeometry(.42, .017, 6, 14, 1.35); c.rotateZ(e > 0 ? .1 : -1.45); c.rotateY(Math.PI/2); c.translate(x0, .98 + e*.12, .02); b.geo(c); } } b.end(std('#3a261a', .4), g, true); const t = batch(); for(let i = 0; i < 7; i++) t.box(.006, 1.05, .006, -1 + i*.33, .98, -.22); t.end(std('#f4f0e2', .7), g, false);
    const q = batch(), f = []; cyl(q, .16, .16, .7, 1.75, .35, 0); q.end(PBR('wood', .8, {color:'#7b4a30'}), g, true); for(let i = 0; i < 12; i++) f.push([1.75 + (hash(i) - .5)*.2, .74, (hash(i + 5) - .5)*.2, .014, .9, .014, '#d8b98a'], [1.75 + (hash(i) - .5)*.2, 1.14, (hash(i + 5) - .5)*.2, .05, .16, .012, i % 3 ? '#f4f0e6' : '#c0392b', i]); many(CUBE(), matte(), f, g, true);
  }
  /** the tethered balloon that stands above the east gate */
  function balloon(x, y, z){
    const g = group(x, z, .4, y); markDyn(g); const t = tex('ballT', 1024, 512, q => { for(let i = 0; i < 16; i++){ q.fillStyle = i % 2 ? '#f7f3e8' : '#f0b63c'; q.fillRect(i*64, 0, 64, 512); } q.fillStyle = '#ffffff'; q.fillRect(0, 214, 1024, 92); q.fillStyle = '#2a5a9c'; q.font = `900 74px ${KO}`; q.textAlign = 'center'; for(const a of [256, 768]) q.fillText('SUWON', a, 287); });
    const s = add(new THREE.SphereGeometry(11, 40, 28), new THREE.MeshStandardMaterial({map:t, roughness:.55}), 0, 0, 0, g, true); s.scale.y = 1.08; const b = batch(); for(let i = 0; i < 18; i++){ const a = i/18*6.283, q = new THREE.CylinderGeometry(.03, .03, 9, 4); q.rotateX(-.42); q.translate(0, -14.2, 5.6); q.rotateY(a); b.geo(q); } b.geo(new THREE.CylinderGeometry(.05, .05, y, 5).translate(0, -18 - y/2, 0)); b.end(DARK, g, false); const c = add(new THREE.TorusGeometry(3.2, .55, 10, 30), std('#d8dcdf', .5), 0, -18.2, 0, g, true); c.rotation.x = Math.PI/2; return g;
  }

  /* ---------- the evening: Paldalmun, the way of small houses, the chicken shop ---------- */
  function paldalmun(z){
    const g = group(0, z); arched(g, 26, 6.4, 9, [[0, 2.3, 2.6]], ashlar()); const p = batch(), c = batch(); for(const e of [-1, 1]) for(let i = 0; i < 8; i++){ p.box(2.7, 1.1, .5, -11.4 + i*3.25, 6.95, e*4.2); c.box(2.9, .14, .74, -11.4 + i*3.25, 7.56, e*4.2); } p.end(brick(), g, true); c.end(std('#77736a', .85), g);
    hall(0, 0, 15, 6.4, {h:3.2, base:.3, y:6.4, parent:g, tiers:2, rise:1.5});
    /* the half-round outer wall towards the street, lower, with its own arch */
    const n = 30, R = 11.5, w = batch(), b = batch(), k = batch(); for(let i = 0; i < n; i++){ const a = (i + .5)/n*Math.PI, x = Math.cos(a)*R, zz = 4.4 + Math.sin(a)*R*.86, o = Math.abs(x) < 2.1, L = R*Math.PI/n + .12; const q = (h, d, y, m) => { const e = new THREE.BoxGeometry(L, h, d), uv = e.attributes.uv; for(let v = 0; v < 24; v++) uv.setXY(v, uv.getX(v)*L, uv.getY(v)*h); e.rotateY(Math.PI/2 - a); e.translate(x, y, zz); m.geo(e); }; if(o) q(1.5, 1.5, 3.95, w); else q(4.7, 1.36, 2.35, w); if(i % 2) { q(.95, .45, 5.15, b); q(.12, .66, 5.68, k); } } w.end(brick(), g, true); b.end(brick(), g, true); k.end(std('#77736a', .85), g);
    { const cut = Math.asin(2.1/(R + .75)), a = Math.PI/2 - cut; for(const e of [-1, 1]){ const c = new THREE.CylinderGeometry(R + .75, R + .75, 4.7, 26, 1, true, e > 0 ? cut : -Math.PI/2, a), uv = c.attributes.uv; for(let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i)*a*(R + .75), uv.getY(i)*4.7); c.scale(1, 1, .86*(R + .75/.86)/(R + .75)); add(c, brick(), 0, 2.35, 4.4, g, true).userData.occ = true; } }
    const s = batch(); for(const e of [-1, 1]) s.box(.5, 3.4, 1.7, e*2.2, 1.7, 4.4 + R*.86 - .2); s.box(5, .4, 1.7, 0, 3.4, 4.4 + R*.86 - .2); s.end(pale(), g, true);
    for(const [x, y, zz, r, i] of [[-9, .4, 15, 11, .5], [9, .4, 15, 11, .5], [0, .5, 17, 9, .45], [-6, 8, 6, 9, .5], [6, 8, 6, 9, .5], [0, 12.5, 5, 10, .4]]) glowSprite(x, y, zz, r, '#ffc27a', i, false, g);
    const f = [], up = []; for(let i = 0; i < 11; i++){ const a = (i + .5)/11*Math.PI; f.push([Math.cos(a)*(R + 1.7), .12, 4.4 + Math.sin(a)*(R + 1.7)*.86, .3, .24, .3, '#2b2e33']); up.push([Math.cos(a)*(R + 1.7), .26, 4.4 + Math.sin(a)*(R + 1.7)*.86, .22, .03, .22]); } many(CUBE(), matte(), f, g); many(CUBE(), glowC('#ffd9a0', 2), up, g);
    const L = add(new THREE.PlaneGeometry(26, 9), once('wash', () => kept(new THREE.MeshBasicMaterial({transparent:true, depthWrite:false, blending:THREE.AdditiveBlending, map:tex('washT', 256, 128, q => { const e = q.createLinearGradient(0, 128, 0, 0); e.addColorStop(0, 'rgba(255,176,96,.42)'); e.addColorStop(.6, 'rgba(255,160,80,.12)'); e.addColorStop(1, 'rgba(255,150,70,0)'); q.fillStyle = e; q.fillRect(0, 0, 256, 128); })}))), 0, 4.5, 4.62, g); L.userData.noOcc = true;
  }
  /** strings of small bulbs across the street */
  function bulbs(zs, w, y){ const B = [], c = batch(); for(const z of zs) for(let i = 0; i <= 22; i++){ const u = i/22, yy = y - Math.sin(u*Math.PI)*.55; if(i) c.box(w/22 + .02, .014, .014, -w/2 + w*(u - .5/22), yy + .06, z); if(i % 2) B.push([-w/2 + w*u, yy, z, .1, .13, .1]); } c.end(DARK, root(), false); many(new THREE.SphereGeometry(.5, 8, 6), glowC('#ffdf9e', 2.1), B); }
  /** the kitchen at the front of the chicken shop: cauldrons, racks, the glass over them. Open side +z */
  function fryers(x, z, ry){
    const g = group(x, z, ry), t = batch(), s = batch(); t.box(5.4, .8, 1.1, 0, .4, 0); t.end(PBR('brick', 1.1, {color:'#e9c9b2'}), g, true); s.box(5.6, .07, 1.25, 0, .84, 0); s.box(5.4, .05, .4, 0, 1.75, -.35); for(const e of [-1, 1]) s.box(.05, 1.1, .05, e*2.7, 1.4, -.35); s.end(STEEL, g, true);
    const gold = once('fried', () => kept(new THREE.MeshStandardMaterial({color:'#c67a2c', roughness:.5, map:tex('friedT', 128, 128, q => { q.fillStyle = '#e8c08a'; q.fillRect(0, 0, 128, 128); for(let i = 0; i < 260; i++){ q.fillStyle = ['#fff0cc', '#b8713a', '#d99a52', '#8f5426'][i % 4]; q.beginPath(); q.arc(hash(i)*128, hash(i*3)*128, 1 + hash(i*5)*4, 0, 7); q.fill(); } })})));
    const bird = (px, py, pz, k, r) => { const o = new THREE.Group(); o.position.set(px, py, pz); o.rotation.y = r; o.scale.setScalar(k); g.add(o); const e = (a, y, c, sx, sy, sz) => { const m = add(new THREE.SphereGeometry(1, 14, 10), gold, a, y, c, o, true); m.scale.set(sx, sy, sz); return m; }; e(0, .09, 0, .15, .11, .12); for(const q of [-1, 1]){ e(.13, .07, q*.09, .1, .05, .05).rotation.y = q*.5; e(.23, .06, q*.12, .035, .028, .028); e(-.04, .1, q*.13, .08, .035, .04); } };
    for(const [i, px] of [-1.8, 0, 1.8].entries()){ const p = new THREE.LatheGeometry([[.0, -.42], [.3, -.36], [.5, -.18], [.58, 0], [.66, .02], [.66, .07], [.56, .06]].map(q => new THREE.Vector2(...q)), 36); const m = add(p, std('#1b1b1d', .45, .6), px, .93, .02, g, true); m.material.side = THREE.DoubleSide; const o = add(new THREE.CircleGeometry(.55, 30), std('#b9781f', .08, .1), px, .9, .02, g); o.rotation.x = -Math.PI/2; const F = []; for(let k = 0; k < 46; k++){ const a = hash(k + i*7)*6.28, d = Math.sqrt(hash(k*3 + i))*.5; F.push([px + Math.cos(a)*d, .905, .02 + Math.sin(a)*d, .03 + hash(k)*.04, .02, .03 + hash(k)*.04, '#ffe7b0']); } many(new THREE.SphereGeometry(.6, 8, 6), matte(), F, g); bird(px - .1, .84, .05, 1.05, i*2); if(i !== 1) bird(px + .22, .83, -.16, .9, i + 1); }
    for(let i = 0; i < 9; i++) bird(-2.3 + i*.57, 1.78, -.35, .95, .3 + i);
    const gl = add(box(5.4, .5, .02), GLASS, 0, 1.12, .6, g); gl.userData.noOcc = true; lightPool(x + Math.sin(ry)*1.2, .013, z + Math.cos(ry)*1.2, 3.4, '#ffbe72', .45); return g;
  }
  /** a table laid with a whole chicken, half and half, pickled radish and a drink */
  function dinner(x, z, ry, half){
    const g = group(x, z, ry), w = batch(), l = batch(); w.box(1.25, .05, .8, 0, .74, 0); w.end(PBR('wood', 1, {color:'#c79a68'}), g, true); for(const a of [-.5, .5]) for(const b of [-.3, .3]) l.box(.05, .72, .05, a, .36, b); for(const e of [-1, 1]){ l.box(.4, .04, .36, 0, .45, e*.75); for(const a of [-.16, .16]) for(const b of [-.14, .14]) l.box(.035, .44, .035, a, .22, e*.75 + b); } l.end(std('#33363b', .5, .5), g, true); if(!half) return g;
    add(new THREE.CylinderGeometry(.3, .27, .03, 28), std('#d3d7da', .35, .6), 0, .785, 0, g, true); const P = []; for(let i = 0; i < 26; i++){ const s = i % 2 ? 1 : -1, a = hash(i)*3.1 - 1.55, d = .05 + hash(i*3)*.17; P.push([s*Math.cos(a)*d*1.05 + s*.02, .82 + hash(i*5)*.06, Math.sin(a)*d*1.2, .055 + hash(i)*.03, .04, .045 + hash(i*2)*.025, s > 0 ? ['#a8231a', '#bf3322', '#8f1c14'][i % 3] : ['#cf8b3c', '#dca154', '#b87430'][i % 3], a*3]); } many(new THREE.DodecahedronGeometry(1, 1), once('glaze', () => kept(new THREE.MeshStandardMaterial({roughness:.38}))), P, g, true);
    const R = []; for(let i = 0; i < 14; i++) R.push([.44 + (hash(i) - .5)*.1, .8 + hash(i*3)*.03, .18 + (hash(i*7) - .5)*.1, .03, .03, .03, '#f6f4e4', i]); many(CUBE(), matte(), R, g); add(new THREE.CylinderGeometry(.09, .06, .05, 18), std('#f4f1ea', .4), .44, .785, .18, g, true); const c = add(new THREE.CylinderGeometry(.036, .034, .16, 16), std('#7b1d18', .3, .3), -.46, .845, -.2, g, true); c.userData.noOcc = true; return g;
  }
  return {wall, flags, waterGate, stream, corner, secretGate, pond, willow, range, bear, bowRack, balloon, paldalmun, bulbs, fryers, dinner, foam, earth, group, pic, lit, hash, many, WATER, TOP};
}
