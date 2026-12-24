// Dongdaemun at night for the photo look: the panelled silver curves of DDP lit from their foot, the fashion towers and the yellow
// night-market tents across the road, the stadium's light towers, a real mall floor with racks. Every stop, wall and price stays the
// scene's own. The names on the towers are invented.
import {partsKit} from './parts.js';
export function curvesKit({THREE, add, box, ubox, PBR, std, glowC, canvasTex, persistTex, keepMats, KO, STEEL, DARK, GLASS_TINT, building, glowSprite, tree, batch, root}){
  const {once, kept, tex, hash, group, flat, pic, many, gloss, matte, words} = partsKit({THREE, add, canvasTex, persistTex, keepMats, KO, root});
  const CUBE = () => new THREE.BoxGeometry(1, 1, 1), V = (x, z) => new THREE.Vector3(x, 0, z);
  const cyl = (b, r, h, x, y, z, r2 = r, n = 14) => { const g = new THREE.CylinderGeometry(r, r2, h, n); g.translate(x, y, z); b.geo(g); };
  const smooth = (a, b, x) => { const k = Math.min(1, Math.max(0, (x - a)/(b - a))); return k*k*(3 - 2*k); };

  /* ---------- the silver building ---------- */
  /** a body swept along a path: undercut at the foot, bulging, rounded over; v runs from the foot in front over the roof to the back */
  function body(pts, H, W){
    const path = new THREE.CatmullRomCurve3(pts), len = path.getLength(), P = new THREE.Vector3(), T = new THREE.Vector3();
    const at = (u, v, out = 0) => { path.getPointAt(u, P); path.getTangentAt(u, T); const h = H(u), a = Math.PI*v, y = h*Math.pow(Math.sin(a), .72), k = smooth(0, .45, y/h), w = (W + out)*(v < .5 ? .74 + .26*k : 1)*(.55 + .45*Math.min(1, Math.sin(Math.PI*Math.min(1, Math.max(0, u*.94 + .03)))*2.4)), d = Math.cos(a)*w; return [P.x - T.z*d, y + (v > .02 && v < .98 ? out*Math.sin(a) : 0), P.z + T.x*d]; };
    const strip = (u0, u1, v0, v1, nu, nv, out) => {
      const pos = [], uv = [], uv1 = [], idx = []; for(let i = 0; i <= nu; i++) for(let j = 0; j <= nv; j++){ const u = u0 + (u1 - u0)*i/nu, v = v0 + (v1 - v0)*j/nv; pos.push(...at(u, v, out)); uv.push(u*len/9.6, v*(W + H(u))*2.1/9.6); uv1.push(u*len/30, Math.min(1, at(u, v)[1]/12)); if(i < nu && j < nv){ const a = i*(nv + 1) + j; idx.push(a, a + nv + 1, a + 1, a + 1, a + nv + 1, a + nv + 2); } }
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setAttribute('uv1', new THREE.Float32BufferAttribute(uv1, 2)); g.setIndex(idx); g.computeVertexNormals(); return g;
    };
    return strip;
  }
  const skin = () => once('ddpSkin', () => {
    const rep = t => { t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; };
    const map = rep(tex('ddpPanel', 1024, 1024, (g, W, H) => { g.fillStyle = '#6f7780'; g.fillRect(0, 0, W, H); for(let r = 0; r < 16; r++) for(let c = -1; c < 8; c++){ const v = hash(((c + 8) % 8)*9 + r*17), x = c*128 + (r % 2)*64, q = g.createLinearGradient(0, r*64, 0, r*64 + 64), l = 196 + v*34 | 0; q.addColorStop(0, `rgb(${l},${l + 4},${l + 8})`); q.addColorStop(1, `rgb(${l - 14},${l - 9},${l - 4})`); g.fillStyle = q; g.fillRect(x + 1.5, r*64 + 1.5, 125, 61); if(v > .66){ g.fillStyle = 'rgba(38,46,56,.55)'; for(let i = 0; i < 15; i++) for(let j = 0; j < 7; j++) g.fillRect(x + 7 + i*8, r*64 + 6 + j*8, 3.4, 3.4); } } }));
    /* light from the ground: strong at the foot, gone at the top; a few panels let the light inside through */
    const em = tex('ddpFoot', 512, 256, (g, W, H) => { const q = g.createLinearGradient(0, H, 0, 0); for(const [p, c] of [[0, '#dfeaff'], [.16, '#8ea6cc'], [.45, '#3a4766'], [.8, '#161c2c'], [1, '#0d111c']]) q.addColorStop(p, c); g.fillStyle = q; g.fillRect(0, 0, W, H); for(let x = 0; x < W; x += 64){ const r = g.createRadialGradient(x + 32, H, 4, x + 32, H, 90); r.addColorStop(0, 'rgba(255,255,255,.6)'); r.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = r; g.fillRect(x - 60, 0, 184, H); } }); em.wrapS = THREE.RepeatWrapping; em.channel = 1;
    return kept(new THREE.MeshStandardMaterial({map, emissive:'#ffffff', emissiveMap:em, emissiveIntensity:.42, roughness:.32, metalness:.55, side:THREE.DoubleSide}));
  });
  function ddp(){
    const warm = kept(new THREE.MeshStandardMaterial({color:'#2a2119', emissive:'#ffffff', emissiveMap:tex('ddpHall', 512, 128, (g, W, H) => { const q = g.createLinearGradient(0, 0, 0, H); q.addColorStop(0, '#ffe3b4'); q.addColorStop(.3, '#c98f52'); q.addColorStop(1, '#6a4526'); g.fillStyle = q; g.fillRect(0, 0, W, H); for(let i = 0; i < 26; i++){ g.fillStyle = i % 3 ? 'rgba(40,24,14,.55)' : 'rgba(255,240,210,.7)'; g.fillRect(hash(i)*W, H*(.45 + hash(i + 4)*.2), 6 + hash(i + 2)*16, H); } for(let x = 0; x < W; x += 64){ g.fillStyle = '#fff4dc'; g.fillRect(x + 20, 8, 24, 7); } }), emissiveIntensity:.8, roughness:.2, side:THREE.DoubleSide})), dark = std('#1a1e24', .25, .4), foot = glowC('#dcebff', 2.0); foot.side = THREE.DoubleSide;
    const put = (g, m, cast) => { const o = add(g, m, 0, 0, 0, root(), cast); o.userData.noOcc = true; return o; };
    const front = body([V(-38, -70), V(-20, -52), V(-7, -45), V(1, -50), V(3, -64), V(0, -96)], u => 7 + 6.5*smooth(.05, .5, u) - 2.5*smooth(.6, 1, u), 9.4);
    put(front(0, 1, 0, 1, 150, 40, 0), skin(), true); put(front(.17, .47, .055, .105, 60, 4, .06), warm); put(front(.17, .47, .105, .12, 60, 1, .2), dark); put(front(.17, .47, .046, .056, 60, 1, .2), dark); put(front(.02, .98, .003, .012, 120, 1, .12), foot); put(front(.52, .8, .2, .235, 60, 2, .07), warm);
    const back = body([V(-86, -84), V(-52, -92), V(-26, -84), V(-10, -98), V(-6, -130)], u => 13 + 8*smooth(0, .6, u), 13); put(back(0, 1, 0, 1, 90, 26, 0), skin(), false); put(back(.2, .7, .27, .3, 60, 2, .08), warm);
    /* mullions over the lit slot, and the floodlights at the foot */
    const L = []; for(let i = 0; i < 46; i++){ const u = .172 + i*.0065, g = front(u, u + .0008, .055, .105, 1, 1, .1); g.computeBoundingBox(); const c = g.boundingBox.getCenter(new THREE.Vector3()), s = g.boundingBox.getSize(new THREE.Vector3()); L.push([c.x, c.y, c.z, .13, s.y, .13, '#20252c']); g.dispose(); } many(CUBE(), gloss(), L);
    for(let i = 0; i < 12; i++){ const u = .1 + i*.055, g = front(u, u + .001, .003, .01, 1, 1, .5); g.computeBoundingBox(); const c = g.boundingBox.getCenter(new THREE.Vector3()); g.dispose(); glowSprite(c.x, .5, c.z, 3.6, '#cfe2ff', .4); }
  }
  /** the name on its low wall */
  function name(){ const b = batch(); b.box(5.6, .5, .7, 2, .25, -31.7); b.end(std('#dfe4e9', .4, .2), root(), true); for(const [x, t] of [[.4, 'D'], [2, 'D'], [3.6, 'P']]){ const m = words(256, 320, '#eef5ff', [[t, 300, '#1c2836', 266]]); add(box(1.25, 1.6, .3), std('#c7d0d9', .35, .5), x, 1.3, -31.7, root(), true); pic(1.15, 1.5, m, 1.15, x, 1.3, -31.53); } }

  /* ---------- round the square ---------- */
  /** bands of darker granite in arcs, lines of light between them */
  function square(){
    const dark = PBR('granite', 3, {color:'#5d636b'}), line = glowC('#d6e6ff', 1.5), arc = (r0, r1, m, y, a0, a1) => { const g = new THREE.RingGeometry(r0, r1, 72, 1, a0, a1 - a0), p = g.attributes.position, uv = g.attributes.uv; for(let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i), p.getY(i)); const o = add(g, m, -4, y, -46, root()); o.rotation.x = -Math.PI/2; o.userData.noOcc = true; o.receiveShadow = true; };
    const cut = r => [-(Math.PI - Math.acos(Math.min(1, 7.6/r))), -Math.acos(Math.min(1, 16.4/r))]; /* between the shops and the kerb */
    for(const r of [15.2, 21, 27.5, 34.8, 43, 52]) arc(r, r + 1.1, dark, .008, ...cut(r)); for(const r of [18.4, 24.6, 31.4, 39.2]) arc(r, r + .06, line, .03, ...cut(r));
    flat(100, 100, -37, -.03, -82, PBR('granite', 6, {color:'#83888f'})); flat(34, 4.4, 1, -.004, 16.2, PBR('granite', 6, {color:'#8f9399'})); flat(120, 3, 0, -.01, 31.4, PBR('granite', 4, {color:'#7f858c'}));
  }
  /** a long seat like a pebble, lit from under; stands where the bench does */
  function seat(x, z){ const g = group(x, z), s = add(new THREE.SphereGeometry(1, 36, 18), std('#e9edf1', .3, .1), 0, .3, 0, g, true); s.scale.set(1.05, .24, .4); const f = add(new THREE.CylinderGeometry(.3, .24, .16, 20), DARK, 0, .08, 0, g); f.scale.x = 2.4; }
  /** the exit: a stair down between low walls, glass, a flat roof with its lights */
  function exit1(){
    const st = batch(), gl = batch(), sp = batch(); for(const e of [-1, 1]){ st.box(.3, .95, 3.4, e*2.1, .47, 15); gl.box(.04, 1.6, 3.2, e*2.1, 1.75, 15); for(let i = 0; i < 3; i++) sp.box(.09, 2.75, .09, e*2.1, 1.4, 13.4 + i*1.6); } st.box(4.5, .95, .3, 0, .47, 16.7); for(let i = 0; i < 8; i++) st.box(3.9, .16, .4, 0, .08 - i*.17, 13.5 + i*.4); st.end(PBR('granite', 1.6, {color:'#c3c7cc'}), root(), true);
    sp.box(4.7, .16, 3.9, 0, 2.95, 14.9); for(const e of [-1, 1]) sp.box(.05, .05, 3.2, e*1.85, .98, 15); sp.end(STEEL, root(), true); gl.end(GLASS_TINT, root(), false); add(box(3.6, .03, .14), glowC('#f4f8ff', 2), 0, 2.85, 14.2, root()); flat(3.9, 3.2, 0, .012, 15.1, std('#11151a', .9));
    const g = group(-2.75, 13.2); add(box(.12, 3.3, .12), DARK, 0, 1.65, 0, g, true); const t = tex('exitDdp', 256, 384, c => { c.fillStyle = '#ffc629'; c.fillRect(0, 0, 256, 384); c.fillStyle = '#1b2230'; c.beginPath(); c.arc(128, 116, 84, 0, 7); c.fill(); c.fillStyle = '#ffc629'; c.textAlign = 'center'; c.font = `900 116px ${KO}`; c.fillText('1', 128, 158); c.fillStyle = '#1b2230'; c.font = `900 36px ${KO}`; c.fillText('동대문역사', 128, 256); c.fillText('문화공원역', 128, 300); c.font = `800 34px ${KO}`; c.fillText('1번 출구', 128, 354); }); add(box(.96, 1.42, .12), DARK, 0, 2.9, 0, g, true); for(const e of [0, 1]) pic(.9, 1.36, t, 1.05, 0, 2.9, e ? .065 : -.065, g, e ? 0 : Math.PI);
  }
  /** kerb, lanes, a crossing; the road runs on past the building */
  function road(){
    const w = std('#eceae4', .6), y = std('#e2b33a', .6), k = batch(), a = batch(), c = batch(); flat(12, 200, 19, -.026, -96, PBR('asphalt', 4)); flat(120, 12, 0, -.03, 24, PBR('asphalt', 4)); flat(7, 200, 28.4, .002, -70, PBR('granite', 3, {color:'#7f858c'}));
    for(const x of [13.4, 24.6]) a.box(.12, .012, 200, x, -.012, -72); for(const e of [-.12, .12]) c.box(.1, .012, 200, 19 + e*2, -.01, -72); for(let i = 0; i < 9; i++) a.box(1 - .35, .012, 4.2, 14 + i*1.25, -.008, 14.6); a.end(w, root(), false); c.end(y, root(), false); k.box(.35, .2, 200, 24.95, .0, -72); k.box(.35, .2, 100, 13.1, .0, -82); k.end(PBR('concrete', 1.6, {color:'#c9ccd0'}), root(), true);
    const B = []; for(let i = 0; i < 10; i++) B.push([12.75, .4, -29 + i*4.2, .16, .8, .16, '#c9ced4']); many(new THREE.CylinderGeometry(.5, .5, 1, 14), gloss(), B, null, true);
  }
  /** the fashion towers over the road, with a film on the tallest, more of the city behind the exit and the light towers of the old stadium */
  function towers(screen){
    [[-84, 20, 44, 'glass', '스타일 원', 'FASHION TOWER', '#c2185b'], [-62, 20, 58, 'concrete', '두루 타워', 'FASHION · B2–8F', '#1a237e'], [-40, 20, 38, 'glass', '밀라 몰', 'SHOPPING MALL', '#00796b'], [-18, 20, 54, 'glass', '나이트 몰', 'OPEN 10:30–05:00', '#5e35b1'], [5, 21, 42, 'concrete', '하이 스퀘어', 'FASHION · 소매', '#d84315']].forEach(([z, w, h, style, shop, sub, c], i) => { const g = building({x:38.5, z, w, d:12, h, ry:-Math.PI/2, style, shop, sub, shopColor:c, lit:.85, roof:'#4a4f55'}); if(i > 0) screen(g, i === 3 ? 9 : 5.4, i === 3 ? 13 : 8, h*.55, 6, i); const f = group(32.4, z); for(const e of [-1, 1]) add(box(.12, h - 7, .12), glowC(['#ff8ac0', '#8fb0ff', '#7ff0d6', '#c7a0ff', '#ffb27a'][i], 1.6), 0, h/2 + 3, e*(w/2 - .3), f); });
    for(const [x, w, h, style, shop, sub, c] of [[-16, 20, 24, 'concrete', '을지 상가', 'LIGHTING · TOOLS', '#37474f'], [4, 18, 34, 'glass', '훈련원 빌딩', 'OFFICE', '#22303a'], [24, 18, 20, 'brick', '동대문 분식', 'KOREAN FOOD', '#b23a2a']]) building({x, z:36, w, d:10, h, ry:Math.PI, style, shop, sub, shopColor:c, lit:.6, roof:'#4a4f55'});
    for(const [x, z] of [[-31, -33], [9, -112]]){ const s = batch(), g = group(x, z, x < 0 ? .5 : -.2); for(const a of [-1, 1]) for(const b of [-1, 1]) s.box(.22, 30, .22, a*1.1, 15, b*1.1); for(let y = 1; y < 30; y += 2.4){ for(const e of [-1, 1]){ s.box(2.2, .1, .1, 0, y, e*1.1); s.box(.1, .1, 2.2, e*1.1, y, 0); } } s.box(9.4, 6, .3, 0, 32.4, 0); s.end(std('#8d969e', .5, .5), g, false); const L = []; for(let i = 0; i < 8; i++) for(let j = 0; j < 5; j++) L.push([-4.1 + i*1.17, 30.2 + j*1.12, .3, .8, .8, .2]); many(new THREE.SphereGeometry(.5, 10, 8), glowC('#f3f7ff', 1.7), L, g); }
  }
  /** the night market over the road: yellow tents, each with its rail of clothes and a bright bulb */
  function tents(){
    const y = std('#f4c21f', .75); y.side = THREE.DoubleSide; const p = batch(), r = batch(), t = batch(), C = [], bulbs = [], col = ['#1b1b1d', '#ece6da', '#b23a3a', '#35527c', '#c9a86a', '#7a5a86', '#4d6b52'];
    for(let i = 0; i < 15; i++){ const z = 9 - i*3.5; for(const a of [-1, 1]) for(const b of [-1, 1]) cyl(p, .03, 2.3, 27.5 + a*1.2, 1.15, z + b*1.45, .03, 8); const c = new THREE.ConeGeometry(2.24, .8, 4, 1, true); c.rotateY(Math.PI/4); c.scale(.84, 1, 1); c.translate(27.5, 2.72, z); r.geo(c); for(const s of [-1, 1]) r.box(2.6, .28, .02, 27.5, 2.2, z + s*1.56); r.box(.02, .28, 3.1, 26.18, 2.2, z); p.box(.04, .04, 2.6, 27.2, 1.72, z); t.box(1, .06, 2.4, 26.5, .72, z); for(let k = 0; k < 11; k++) C.push([27.2, 1.32, z - 1.1 + k*.22, .46, .72, .07, col[(k*3 + i) % 7]]); for(let k = 0; k < 7; k++) C.push([26.5 + (k % 2)*.3 - .15, .79, z - 1 + k*.33, .3, .08, .26, col[(k + i*2) % 7]]); bulbs.push([27.1, 2.1, z, 1, 1, 1]); if(i % 3 === 0) glowSprite(26.9, 2.0, z, 3.4, '#ffe2a0', .55); }
    p.end(STEEL, root(), false); r.end(y, root(), false); t.end(std('#e8e4da', .7), root(), false); many(CUBE(), matte(), C); many(new THREE.SphereGeometry(.09, 12, 10), glowC('#fff0c8', 2.4), bulbs);
  }
  /** goods waiting for the shops of the provinces: tied sacks, a hand truck; where the plain boxes stand */
  function sacks(){ const S = [], T = []; [[-11.3, -23.7, .7], [-11.25, -24.6, .85], [-11.35, -25.5, .62], [-11.3, -26.5, .8]].forEach(([x, z, h], i) => { const c = ['#2b2e34', '#35466b', '#e7e3da', '#2b2e34'][i]; S.push([x, h/2, z, .84, h*1.1, .86, c, i], [x, h*.98, z, .26, .2, .26, c, i]); T.push([x, h*.9, z, .16, .05, .16, '#d9483b', i]); }); const sq = new THREE.SphereGeometry(1, 20, 14), p = sq.attributes.position; for(let i = 0; i < p.count; i++) p.setXYZ(i, ...[p.getX(i), p.getY(i), p.getZ(i)].map(a => Math.sign(a)*Math.pow(Math.abs(a), .5)*.5)); sq.computeVertexNormals(); many(sq, once('sackM', () => kept(new THREE.MeshStandardMaterial({roughness:.38}))), S, null, true); many(new THREE.TorusGeometry(.5, .16, 8, 16).rotateX(Math.PI/2), matte(), T); }

  /* ---------- the mall floor (x −22…−12, z −20…−6) ---------- */
  const shirt = () => once('shirt', () => { const s = new THREE.Shape(); s.moveTo(-.22, -.34); s.lineTo(.22, -.34); s.lineTo(.22, .1); s.lineTo(.33, -.06); s.lineTo(.42, .02); s.lineTo(.27, .3); s.lineTo(.1, .36); s.quadraticCurveTo(0, .27, -.1, .36); s.lineTo(-.27, .3); s.lineTo(-.42, .02); s.lineTo(-.33, -.06); s.lineTo(-.22, .1); s.lineTo(-.22, -.34); const g = new THREE.ExtrudeGeometry(s, {depth:.05, bevelEnabled:true, bevelSize:.015, bevelThickness:.012, bevelSegments:1, curveSegments:4}); g.translate(0, 0, -.025); persistTex.add(g); return g; });
  const COL = ['#1b1b1d', '#f1efe9', '#d9c9a8', '#b8433f', '#2f5486', '#f0bfd0', '#7f8a55', '#8a6fae'];
  function mall(){
    const r = batch(), H = [], C = [];
    for(const y of [1.5, 2.55]){ r.box(.04, .04, 9.2, -21.25, y, -13); for(const z of [-17.5, -13, -8.5]) r.box(.6, .04, .04, -21.5, y, z); for(let i = 0; i < 40; i++){ const z = -17.35 + i*.223, c = COL[((i/5 | 0) + (y > 2 ? 3 : 0)) % 8]; C.push([-21.25, y - .42, z, 1, 1, 1, c, (hash(i + y) - .5)*.25]); H.push([-21.25, y - .06, z, .3, .02, .02, '#c9ced3']); } }
    for(const z of [-17.6, -8.4]) for(const x of [-21.55, -20.95]) r.box(.05, 2.6, .05, x, 1.3, z); r.end(STEEL, root(), true); many(shirt(), matte(), C); many(CUBE(), gloss(), H);
    /* the back: a mirror, price boards; over the tables a frame of light */
    add(box(1.5, 2.1, .06), DARK, -15.6, 1.25, -19.82, root()); const mir = add(new THREE.PlaneGeometry(1.4, 2.0), once('mirror', () => kept(new THREE.MeshStandardMaterial({color:'#dfe8ee', roughness:.03, metalness:1}))), -15.6, 1.25, -19.78, root()); mir.userData.noOcc = true;
    pic(2.6, 1.3, words(640, 320, '#d81b60', [['신상 입고', 116, '#ffffff', 140], ['NEW ARRIVALS', 60, '#ffd6e6', 236]]), 1.05, -18.8, 2.1, -19.82); pic(2.2, .8, words(640, 232, '#fff3f8', [['니트 · 셔츠 · 데님', 72, '#c2185b', 140]]), 1.05, -15.6, 2.7, -19.8);
    const l = batch(); for(const z of [-16.4, -10.2]){ for(const e of [-1, 1]){ l.box(2.6, .05, .07, -17.4, 2.95, z + e*.9); l.box(.07, .05, 1.8, -17.4 + e*1.3, 2.95, z); } } l.end(glowC('#fffaf2', 2.1), root(), false); const d = batch(); for(const x of [-20.2, -14.4]) d.box(.06, .06, 12.6, x, 3.2, -13); for(let i = 0; i < 9; i++) for(const x of [-20.2, -14.4]) cyl(d, .06, .2, x, 3.05, -18.6 + i*1.4); d.end(DARK, root(), false);
    /* behind the till: shelves of folded denim */
    const s = batch(), F = []; for(let k = 0; k < 4; k++){ s.box(3.4, .04, .36, -19.6, .9 + k*.5, -6.22); for(let i = 0; i < 8; i++) for(let j = 0; j < 3; j++) F.push([-21.1 + i*.43, .96 + k*.5 + j*.08, -6.24, .36, .07, .28, ['#2f4a72', '#40608f', '#25364f', '#6f8fb5', '#1f2329'][(i + k) % 5]]); } s.end(std('#f2f0ec', .6), root(), false); many(CUBE(), matte(), F);
    for(const [x, z, a, b] of [[-12.75, -8.6, '#d9c9a8', '#2f3f5f'], [-12.75, -9.7, '#b8433f', '#1b1b1d'], [-12.75, -16.2, '#f1efe9', '#7a5a43']]) figure(x, z, a, b);
  }
  /** a shop-window figure in a knit and trousers */
  function figure(x, z, top, legs){ const g = group(x, z, Math.PI/2), w = std('#f3f1ed', .35); add(new THREE.SphereGeometry(.12, 20, 16), w, 0, 1.68, 0, g, true).scale.y = 1.25; add(new THREE.CylinderGeometry(.045, .055, .14, 12), w, 0, 1.5, 0, g); add(new THREE.CapsuleGeometry(.17, .36, 6, 18), std(top, .95), 0, 1.2, 0, g, true).scale.z = .7; for(const s of [-1, 1]){ const a = add(new THREE.CapsuleGeometry(.05, .46, 4, 10), std(top, .95), s*.23, 1.14, 0, g, true); a.rotation.z = s*.16; add(new THREE.CapsuleGeometry(.072, .66, 4, 12), std(legs, .9), s*.085, .5, 0, g, true); add(new THREE.SphereGeometry(.045, 10, 8), w, s*.28, .85, 0, g); } add(new THREE.CylinderGeometry(.26, .26, .03, 28), STEEL, 0, .03, 0, g); }
  /** a display table 1.6 × 1 m, top at .8: folded knits in piles */
  function pile(x, z){ const b = batch(), F = []; b.box(1.62, .05, 1.02, x, .78, z); b.box(1.5, .04, .9, x, .26, z); for(const u of [-.74, .74]) for(const v of [-.44, .44]) b.box(.06, .76, .06, x + u, .38, z + v); b.end(PBR('wood', 1.2, {color:'#e1c9a6'}), root(), true); for(let i = 0; i < 8; i++) for(let j = 0; j < 2 + (i*5 % 4); j++) F.push([x - .58 + (i % 4)*.385, .84 + j*.065, z - .24 + (i >> 2)*.46, .33, .06, .38, COL[(i*3 + (x + z | 0) + 90) % 8], (hash(i + j) - .5)*.08]); for(let i = 0; i < 4; i++) for(let j = 0; j < 3; j++) F.push([x - .56 + i*.37, .32 + j*.08, z, .32, .07, .5, COL[(i + 5) % 8]]); many(CUBE(), matte(), F, null, true); }
  /** the till: a counter with a screen, a card reader and bags on hooks */
  function till(x, z){ add(box(1.6, .96, .66), std('#f4f4f6', .4), x, .48, z, root(), true); add(box(1.7, .05, .76), std('#30343a', .3), x, .99, z, root(), true); add(box(.4, .28, .03), DARK, x - .3, 1.24, z + .1, root(), true).rotation.x = -.2; add(box(.1, .04, .18), DARK, x + .3, 1.04, z - .1, root()); for(let i = 0; i < 3; i++) add(box(.28, .34, .1), std(['#d81b60', '#ffffff', '#f3b6cd'][i], .7), x + .5, 1.18, z + .22 - i*.12, root(), true); pic(1.3, .3, words(512, 118, '#d81b60', [['현금가 · 교환 환불 불가', 48, '#ffffff', 76]]), 1.05, x, .62, z - .335, null, Math.PI); }
  /** the refund machine: a leaning screen over a slot, a bright head */
  function refund(x, z){ const b = batch(); b.box(.5, 1.05, .44, x, .52, z); b.box(.46, .74, .12, x, 1.32, z + .04, -.18); b.box(.56, .3, .3, x, 1.8, z); b.end(std('#eef2f5', .3, .2), root(), true); const s = pic(.38, .5, words(240, 320, '#e6f2ff', [['TAX', 64, '#1565c0', 74], ['REFUND', 48, '#1565c0', 130], ['여권을', 40, '#26415f', 206], ['스캔하세요', 40, '#26415f', 256]]), 1.2, x, 1.33, z + .13); s.rotation.x = -.18; pic(.52, .24, words(256, 118, '#1565c0', [['TAX REFUND', 42, '#fff', 74]]), 1.2, x, 1.8, z + .155); add(box(.3, .03, .1), DARK, x, .96, z + .2, root()); }
  return {ddp, name, square, seat, exit1, road, towers, tents, sacks, mall, pile, till, refund};
}
