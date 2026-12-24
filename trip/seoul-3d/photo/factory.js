// Seongsu for the photo look: brick workshops with saw-tooth roofs and steel stairs, ivy, layers of posters, the line 2 viaduct on
// its hammerhead piers, a cafe with pipes under the ceiling, a photo studio, a goods shop and a pop-up one can look round in.
// Every stop, wall and price stays the scene's own. Names on the posters and pictures are invented.
import {partsKit} from './parts.js';
export function factoryKit({THREE, add, box, ubox, PBR, std, glowC, canvasTex, persistTex, keepMats, KO, STEEL, DARK, GLASS_TINT, leafyCrown, tree, building, batch, root}){
  const {once, kept, tex, lit, hash, group, flat, pic, many, gloss, matte, words} = partsKit({THREE, add, canvasTex, persistTex, keepMats, KO, root});
  const CUBE = () => new THREE.BoxGeometry(1, 1, 1);

  /* ---------- the street ---------- */
  /** strips of pavers under the shop fronts, kerb and gutter, patches where the road has been opened, a hump */
  function road(z0, z1){
    const len = z1 - z0, zc = (z0 + z1)/2, k = batch(), d = batch();
    for(const s of [-1, 1]){ const p = add(ubox(.92, .05, len), PBR('concrete', 1.6, {color:'#c8beb2'}), s*4.02, .004, zc, root()); p.receiveShadow = true; p.userData.noOcc = true; k.box(.12, .07, len, s*3.52, .006, zc); d.box(.2, .02, len, s*3.34, 0, zc); }
    k.end(PBR('concrete', 1, {color:'#dcd7ce'}), root(), false); d.end(std('#53565a', .7, .2), root(), false);
    const patch = std('#3a3c40', .95); for(const [x, z, w, l] of [[-1.7, -5, 1.1, 5], [1.5, -17, .8, 7], [-.8, -34, 1.6, 3], [2, -47, 1, 6]]) flat(w, l, x, .009, z, patch);
    const hump = tex('hump', 512, 64, g => { for(let i = -1; i < 9; i++){ g.fillStyle = i % 2 ? '#f0b91c' : '#26272a'; g.beginPath(); g.moveTo(i*64, 64); g.lineTo(i*64 + 64, 64); g.lineTo(i*64 + 100, 0); g.lineTo(i*64 + 36, 0); g.fill(); } });
    for(const z of [-13.2, -48.6]){ const m = add(new THREE.CylinderGeometry(.5, .5, 6.6, 24, 1, true, Math.PI/2 - .55, 1.1), new THREE.MeshStandardMaterial({map:hump, roughness:.7}), 0, -.415, z, root()); m.rotation.z = Math.PI/2; m.userData.noOcc = true; }
  }
  /** a workshop roof in teeth, glass on the steep side; on a building of width w, depth d, height h */
  function sawtooth(g, w, h, d){
    const n = Math.max(2, Math.round(w/4.6)), p = w/n, wall = batch(), glass = batch(), bar = batch(), H = 2;
    for(let i = 0; i < n; i++){
      const x0 = -w/2 + i*p, s = new THREE.Shape(); s.moveTo(0, 0); s.lineTo(p, 0); s.lineTo(0, H); s.lineTo(0, 0); const e = new THREE.ExtrudeGeometry(s, {depth:d - .1, bevelEnabled:false}); e.translate(x0, h + .1, -d/2 + .05); wall.geo(indexed(e));
      glass.box(.06, H - .5, d - .7, x0 - .03, h + .1 + H/2, 0); for(let k = 0; k <= 5; k++) bar.box(.08, H - .4, .07, x0 - .05, h + .1 + H/2, -d/2 + .35 + k*(d - .7)/5);
    }
    wall.end(PBR('brick', 2.2, {color:'#e9cdbb'}), g, true); glass.end(GLASS_TINT, g, false); bar.end(DARK, g);
  }
  /** an iron stair up the front of a building, landing by landing; lies against the wall */
  function fireStair(g, x, z, floors, dir = 1){
    const b = batch(); for(let f = 0; f < floors; f++){ const y = 4.5 + f*3.4; b.box(1.3, .06, .8, x - dir*1.9, y, z + .45); b.box(1.3, .06, .8, x + dir*1.9, y + 1.7, z + .45); for(let k = 0; k < 9; k++) b.box(.3, .03, .7, x - dir*(1.2 - k*.3), y + .17 + k*.17, z + .45); for(const e of [-1, 1]) for(const q of [.5, 1]) b.box(1.3, .03, .03, x + e*dir*1.9, y + (e > 0 ? 1.7 : 0) + q, z + .84); for(let k = 0; k < 10; k++) b.box(.03, 1, .03, x - dir*(1.35 - k*.3), y + .6 + k*.17, z + .84); for(const e of [-2.5, 2.5]) b.box(.06, 3.4, .06, x + e, y + .2, z + .82); }
    b.end(std('#2e3236', .6, .5), g, true);
  }
  /** ivy down a wall: leaves on a front facing +z of group g */
  function ivy(g, x0, x1, y0, y1, z, seed = 1){
    const leaf = once('leaf', () => { const s = new THREE.Shape(); s.moveTo(0, -.1); s.quadraticCurveTo(.13, -.06, .09, .05); s.lineTo(0, .13); s.lineTo(-.09, .05); s.quadraticCurveTo(-.13, -.06, 0, -.1); return new THREE.ShapeGeometry(s, 3); }), L = [];
    for(let i = 0; i < 1500; i++){ const u = hash(i + seed*31), v = hash(i*1.7 + seed), edge = .35 + .65*Math.abs(Math.sin(u*9 + seed)); if(v > edge) continue; L.push([x0 + u*(x1 - x0), y1 - v*(y1 - y0), z + .02 + hash(i + 5)*.1, .7 + hash(i)*.6, .7 + hash(i + 2)*.6, 1, ['#2f5622', '#40692c', '#28491e', '#557a35', '#7a4a22'][(hash(i + 9)*4.3) | 0], (hash(i + 4) - .5)*1.2, -.3 + hash(i + 3)*.5]); }
    many(leaf.clone(), once('ivyM', () => kept(new THREE.MeshStandardMaterial({roughness:.8, side:THREE.DoubleSide}))), L, g, false);
  }
  /** posters pasted over posters, w × h on a wall facing +z of group g */
  function posters(g, x, y, z, w, h, seed = 0){
    const t = canvasTex(1024, Math.round(1024*h/w), (c, W, H) => { c.fillStyle = '#6d5a4e'; c.fillRect(0, 0, W, H); const P = [['#f05a3c', '#fff3df', '봄의 소리', 'LIVE'], ['#1f3d7a', '#ffd84a', '빛과 그림자', 'EXHIBITION'], ['#f6d9df', '#c2375f', '작은 가게들', 'POP-UP'], ['#1c1c1f', '#d7ff4a', '밤의 공장', 'SEONGSU'], ['#d9e8d2', '#24573b', '초록 산책', 'MARKET'], ['#ffcf3f', '#23211d', '커피 한 잔', 'COFFEE']];
      const cw = W/6; for(let r = 0; r*cw*1.4 < H; r++) for(let i = 0; i < 6; i++){ const p = P[(i*5 + r*2 + seed) % 6], px = i*cw + (hash(i + r*7 + seed) - .5)*12, py = r*cw*1.4 + (hash(i + r*3) - .5)*14; c.save(); c.translate(px + cw/2, py + cw*.7); c.rotate((hash(i*3 + r + seed) - .5)*.05); c.fillStyle = p[0]; c.fillRect(-cw/2 + 3, -cw*.7 + 3, cw - 6, cw*1.4 - 6); c.fillStyle = p[1]; const k = (i + r + seed) % 3; if(k === 0){ c.beginPath(); c.arc(0, -cw*.14, cw*.28, 0, 7); c.fill(); } else if(k === 1){ for(let q = 0; q < 6; q++) c.fillRect(-cw*.36, -cw*.5 + q*cw*.12, cw*(.2 + hash(q + i)*.5), cw*.06); } else { c.beginPath(); c.moveTo(0, -cw*.5); c.lineTo(cw*.34, cw*.12); c.lineTo(-cw*.34, cw*.12); c.fill(); } c.textAlign = 'center'; c.font = `900 ${cw*.17 | 0}px ${KO}`; c.fillText(p[2], 0, cw*.38); c.font = `800 ${cw*.09 | 0}px ${KO}`; c.fillText(p[3], 0, cw*.54); c.restore(); }
      for(let i = 0; i < 16; i++){ c.fillStyle = 'rgba(232,224,212,.85)'; const a = hash(i + seed)*W, b = hash(i + .5 + seed)*H; c.beginPath(); c.moveTo(a, b); for(let q = 1; q < 7; q++) c.lineTo(a + Math.cos(q)*(10 + hash(i + q)*34), b + Math.sin(q)*(8 + hash(i*q)*26)); c.fill(); } });
    const m = add(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({map:t, roughness:.9}), x, y, z, g); m.receiveShadow = true; m.userData.noOcc = true;
  }
  /** the painted wall of the shoemakers' street, 9.6 × 4.8, facing +x at x */
  function shoeWall(x, y, z){
    const t = canvasTex(1024, 512, (g, W, H) => { g.fillStyle = '#e8ddc9'; g.fillRect(0, 0, W, H); for(let i = 0; i < 6; i++){ g.fillStyle = ['#e0633f', '#2f5d8a', '#f0b93a', '#4f8a6b', '#2b2a2e', '#d98aa0'][i]; g.beginPath(); g.ellipse(hash(i)*W, hash(i + .4)*H, 120 + hash(i)*110, 80 + hash(i + 2)*90, i, 0, 7); g.fill(); }
      const shoe = (x0, y0, s, c, sole) => { g.save(); g.translate(x0, y0); g.scale(s, s); g.fillStyle = c; g.beginPath(); g.moveTo(-100, 40); g.lineTo(-100, -58); g.quadraticCurveTo(-60, -40, -30, -62); g.quadraticCurveTo(20, 0, 96, 8); g.quadraticCurveTo(124, 16, 122, 40); g.fill(); g.fillStyle = sole; g.fillRect(-104, 40, 230, 16); g.fillRect(-104, 56, 60, 16); g.strokeStyle = sole; g.lineWidth = 5; for(let k = 0; k < 4; k++){ g.beginPath(); g.moveTo(-34 + k*22, -44 + k*15); g.lineTo(-12 + k*22, -56 + k*18); g.stroke(); } g.restore(); };
      shoe(250, 200, 1.5, '#7a3b22', '#231712'); shoe(660, 300, 1.8, '#23262d', '#c9a261'); shoe(880, 130, .9, '#b5493c', '#f3efe6'); g.fillStyle = '#23211d'; g.font = `900 92px ${KO}`; g.fillText('SEONGSU', 60, 440); g.font = `900 48px ${KO}`; g.fillText('성수 수제화 거리', 66, 492); g.fillStyle = 'rgba(60,40,30,.13)'; for(let v = 0; v < H; v += 14) g.fillRect(0, v, W, 2); for(let v = 0; v < H; v += 14) for(let u = (v/14 % 2)*20; u < W; u += 40) g.fillRect(u, v, 2, 14); });
    const m = add(new THREE.PlaneGeometry(9.6, 4.8), new THREE.MeshStandardMaterial({map:t, roughness:.88}), x, y, z, root()); m.rotation.y = Math.PI/2; m.receiveShadow = true; m.userData.noOcc = true;
  }

  /* ---------- line 2 overhead ---------- */
  /** the deck stays where the trains run (y 7.6–9.8, z 12); piers at the given x */
  function viaduct(xs){
    const c = batch(), rail = batch(), steel = batch(), glass = batch();
    c.box(90, .5, 7, 0, 8.05, 12); for(const z of [9.4, 11.1, 12.9, 14.6]) c.box(90, 1.15, .7, 0, 7.25, z); for(const z of [8.55, 15.45]) c.box(90, 1.1, .16, 0, 8.8, z);
    for(const x of xs){ const col = new THREE.CylinderGeometry(.62, .68, 5.4, 24); col.translate(x, 2.7, 12); c.geo(col); const cap = new THREE.Shape(); cap.moveTo(-3.4, 1.3); cap.lineTo(3.4, 1.3); cap.lineTo(3.4, .75); cap.lineTo(.8, 0); cap.lineTo(-.8, 0); cap.lineTo(-3.4, .75); const e = new THREE.ExtrudeGeometry(cap, {depth:1.3, bevelEnabled:false}); e.rotateY(Math.PI/2); e.translate(x - .65, 5.36, 12); c.geo(indexed(e)); }
    c.end(PBR('concrete', 3, {color:'#cfcfc9'}), root(), true);
    for(const z of [9.95, 11.4, 12.6, 14.05]) rail.box(90, .14, .08, 0, 8.4, z); rail.end(std('#8a6f5e', .4, .7), root(), false);
    for(let x = -44; x <= 44; x += 1.8) for(const z of [8.55, 15.45]) steel.box(.05, .9, .05, x, 9.8, z); for(const z of [8.55, 15.45]) for(const y of [9.5, 9.85, 10.2]) steel.box(90, .04, .04, 0, y, z);
    for(let x = -40.5; x < 42; x += 9) if(Math.abs(x - 2) > 11){ for(const z of [8.7, 15.3]) steel.box(.16, 5.4, .16, x, 11.1, z); steel.box(.14, .14, 6.8, x, 13.6, 12); } for(const z of [10.7, 13.3]) steel.box(90, .025, .025, 0, 13.0, z); steel.end(std('#7d868d', .45, .6), root(), true);
    /* the station: glass walls between ribs under a long curved roof */
    const roof = new THREE.CylinderGeometry(5.6, 5.6, 23, 40, 1, true, -.95, 1.9); roof.rotateZ(Math.PI/2); const r = add(roof, new THREE.MeshStandardMaterial({color:'#e3e7ea', roughness:.35, metalness:.55, side:THREE.DoubleSide}), 2, 9.3, 12, root(), true); r.rotation.x = -Math.PI/2; r.userData.noOcc = true;
    const rib = batch(); for(let x = -8.5; x <= 12.5; x += 2.1) for(const z of [7.75, 16.25]) rib.box(.14, 3.4, .14, x, 11.1, z); for(const z of [7.75, 16.25]){ rib.box(21.4, .3, .3, 2, 9.4, z); rib.box(21.4, .24, .24, 2, 12.7, z); rib.box(21.4, .08, .08, 2, 11, z); glass.box(21, 3, .05, 2, 11.1, z); } rib.end(std('#dfe3e6', .4, .4), root(), true); glass.end(GLASS_TINT, root(), false);
    const t = canvasTex(1024, 200, (g, W, H) => { g.fillStyle = '#00a84d'; g.fillRect(0, 0, W, H); g.fillStyle = '#fff'; g.beginPath(); g.arc(110, 100, 66, 0, 7); g.fill(); g.fillStyle = '#00a84d'; g.textAlign = 'center'; g.font = `900 96px ${KO}`; g.fillText('2', 110, 134); g.fillStyle = '#fff'; g.textAlign = 'left'; g.font = `900 104px ${KO}`; g.fillText('성수', 214, 134); g.font = `700 50px ${KO}`; g.fillText('Seongsu · 聖水', 470, 128); });
    const s = pic(7.2, 1.4, t, 1.02, 2, 8.75, 8.44, null, Math.PI); s.position.x = -.6;
  }
  const indexed = g => { if(g.index) return g; const n = g.attributes.position.count, a = new Uint32Array(n); for(let i = 0; i < n; i++) a[i] = i; g.setIndex(new THREE.BufferAttribute(a, 1)); return g; };
  /** the stair to exit 3: from (4.8, z 7.6) up towards +x, under a glass roof */
  function exitStair(){
    const st = batch(), s = batch(); for(let i = 0; i < 15; i++) st.box(.42, .24, 2.9, 5 + i*.4, .1 + i*.47, 7.6); st.end(PBR('concrete', 1.5, {color:'#cbc7bf'}), root(), true);
    for(const z of [6.12, 9.08]){ for(let i = 0; i < 6; i++) s.box(.06, 1.0, .06, 5 + i*1.12, .7 + i*1.316, z); for(const u of [.4, 1.0]){ const g = new THREE.BoxGeometry(8.7, .05, .05); g.rotateZ(Math.atan2(6.58, 5.6)); g.translate(7.8, 3.5 + u, z); s.geo(g); } } s.end(STEEL, root(), true);
    const g = group(4.45, 6.3); add(box(.14, 3.2, .14), DARK, 0, 1.6, 0, g, true); add(box(.16, 1.5, 1.0), std('#22262b', .4, .4), 0, 2.7, 0, g, true);
    const t = tex('exit3', 256, 384, c => { c.fillStyle = '#ffc629'; c.fillRect(0, 0, 256, 384); c.fillStyle = '#1b2230'; c.beginPath(); c.arc(128, 116, 84, 0, 7); c.fill(); c.fillStyle = '#ffc629'; c.textAlign = 'center'; c.font = `900 116px ${KO}`; c.fillText('3', 128, 158); c.fillStyle = '#1b2230'; c.font = `900 58px ${KO}`; c.fillText('성수역', 128, 270); c.font = `800 40px ${KO}`; c.fillText('3번 출구', 128, 336); }); for(const e of [-1, 1]) pic(.92, 1.38, t, 1.02, e*.085, 2.7, 0, g, e*Math.PI/2);
  }
  /** what one sees under the viaduct and at the far end of the lane */
  function ends(){
    for(const [x, w, h, style, shop, sub, c] of [[-24, 17, 13, 'brick', '성수 연구소', 'COFFEE', '#2d2a28'], [-7, 15, 19, 'concrete', '아틀리에 온', 'STUDIO', '#39424a'], [8, 13, 14, 'brick', '구두 공방', 'HANDMADE SHOES', '#5d4037'], [24, 17, 24, 'glass', '성수 타워', 'OFFICE', '#22303a']]) building({x, z:24.6, w, d:9, h, ry:Math.PI, style, shop, sub, shopColor:c, lit:.2, roof:'#7a6a5e'});
    const g = building({x:-15, z:-84, w:20, d:12, h:8.5, style:'brick', shop:'창고 카페', sub:'COFFEE', shopColor:'#2d2a28', lit:.1, roof:'#7a5e52', clutter:false}); sawtooth(g, 20, 8.5, 12);
    building({x:15.5, z:-85, w:21, d:12, h:15, style:'brick', shop:'편집숍 결', sub:'FASHION', shopColor:'#474c52', lit:.15, roof:'#7a5e52'});
    building({x:-6, z:-128, w:20, d:16, h:58, style:'glass', lit:.2, roof:'#5a646c', clutter:false}); building({x:20, z:-134, w:18, d:16, h:70, style:'glass', lit:.2, roof:'#5a646c', clutter:false});
    const c = batch(); for(const x of [-3.2, -2.4, -1.6, -.8, 0, .8, 1.6, 2.4, 3.2]) c.box(.45, .012, 3, x, .008, -64); c.end(std('#ecebe6', .6), root(), false);
    flat(60, 9, 0, -.012, -71.5, PBR('asphalt', 4)); flat(6.8, 60, 0, -.014, -106, PBR('asphalt', 4)); for(let i = 0; i < 6; i++) tree(i % 2 ? 4.6 : -4.6, -80 - i*7, {h:6, kind:'zelkova'});
  }

  /* ---------- the cafe (x −11.6…−4.4, z −24…−14) ---------- */
  function cafe(){
    const pipe = batch(), rib = batch(); for(const x of [-10.2, -9.7]){ const c = new THREE.CylinderGeometry(.13, .13, 9.7, 14); c.rotateX(Math.PI/2); c.translate(x, 3.12, -19); pipe.geo(c); } const duct = new THREE.CylinderGeometry(.24, .24, 9.7, 18); duct.rotateX(Math.PI/2); duct.translate(-5.7, 3.02, -19); pipe.geo(duct); for(let z = -23; z < -14; z += 1.2){ const c = new THREE.CylinderGeometry(.26, .26, .05, 18); c.rotateX(Math.PI/2); c.translate(-5.7, 3.02, z); pipe.geo(c); } pipe.end(std('#a9afb4', .35, .8), root());
    for(let z = -23.4; z < -14; z += 2.35) rib.box(7, .22, .16, -8, 3.28, z); rib.end(PBR('wood', 1.2, {color:'#7a563a'}), root());
    /* the counter: tiles, a slab, a glass case with cakes, the machine and its grinder */
    const g = group(-10, -18.8, Math.PI/2), t = batch(); add(ubox(3.2, 1.05, .9), once('tiles', () => kept(new THREE.MeshStandardMaterial({roughness:.25, map:(() => { const q = tex('tileT', 128, 128, c => { c.fillStyle = '#5e7f73'; c.fillRect(0, 0, 128, 128); for(let i = 0; i < 4; i++){ c.fillStyle = `rgba(255,255,255,${.04 + hash(i)*.12})`; c.fillRect(i*32 + 2, 2, 28, 124); } c.fillStyle = '#d9d6cc'; for(let i = 0; i < 4; i++) c.fillRect(i*32, 0, 2, 128); c.fillRect(0, 0, 128, 2); }); q.wrapS = q.wrapT = THREE.RepeatWrapping; q.repeat.set(3, 3); return q; })()}))), 0, .53, 0, g, true); add(ubox(3.34, .07, 1.06), PBR('wood', 1.2, {color:'#a9794f'}), 0, 1.085, 0, g, true);
    const m = batch(); m.box(.92, .4, .5, 1, 1.42, -.12); m.box(.98, .07, .56, 1, 1.66, -.12); m.box(.92, .06, .5, 1, 1.15, -.12); for(const x of [.72, 1.0, 1.28]){ m.box(.09, .1, .12, x, 1.36, .18); m.box(.03, .03, .2, x, 1.32, .3); } m.end(std('#d7dbde', .18, .95), g, true); const gr = batch(); gr.box(.2, .42, .24, .34, 1.33, -.14); gr.end(DARK, g, true); add(new THREE.ConeGeometry(.13, .2, 16, 1, true), GLASS_TINT, .34, 1.64, -.14, g).rotation.x = Math.PI;
    many(new THREE.CylinderGeometry(.5, .4, 1, 14), gloss(), [...Array(15)].map((_, i) => [.7 + (i % 5)*.13, 1.72 + (i/5 | 0)*.075, -.2 + (i % 2)*.12, .08, .07, .08, ['#f4f1ea', '#c96f4a', '#2f3e46'][i % 3]]), g);
    add(box(1.0, .42, .5), GLASS_TINT, -.95, 1.34, .1, g).userData.noOcc = true; const cakes = [], tops = []; for(let i = 0; i < 10; i++){ const x = -1.36 + (i % 5)*.2, z = i > 4 ? .2 : -.02; cakes.push([x, 1.17, z, .13, .1, .13, ['#e9c48c', '#7a4a2c', '#f3dfc4', '#c98a4a', '#d8a8a0'][i % 5]]); tops.push([x, 1.235, z, .13, .03, .13, ['#fff6e8', '#3d2417', '#d8434f', '#fff1d6', '#f7e4ea'][i % 5]]); } many(new THREE.CylinderGeometry(.5, .5, 1, 16), gloss(), cakes.concat(tops), g);
    /* cups on the wall, the menu over the machine */
    const sh = batch(), cups = []; for(const y of [1.55, 1.95]) sh.box(.26, .04, 3, -11.35, y, -16.9); sh.end(PBR('wood', 1.2, {color:'#a9794f'}), root(), true); for(let i = 0; i < 26; i++) cups.push([-11.35, (i % 2 ? 1.62 : 2.02), -18.3 + (i >> 1)*.23, .1, .11, .1, ['#f2ede3', '#5e7f73', '#c96f4a', '#e3b65e'][(hash(i)*4) | 0]]); many(new THREE.CylinderGeometry(.5, .42, 1, 14), gloss(), cups);
    pic(2.6, .9, words(832, 288, '#22201d', [['아메리카노 4,500   라떼 5,000', 58, '#f3e3c3', 92], ['바닐라라떼 5,500   레몬에이드 6,000', 50, '#f3e3c3', 172], ['현금 없는 매장 · 카드만', 44, '#ffcf70', 250]]), 1.1, -11.46, 2.68, -19.2, null, Math.PI/2);
    for(const [x, z, y] of [[-6.2, -15, 2.6], [-6.4, -23, 2.7], [-9.2, -14.7, 2.8]]){ const p = group(x, z, 0, y), blobs = []; for(let i = 0; i < 7; i++) blobs.push({r:.2 + hash(i + x)*.12, color:new THREE.Color(['#4f8a3f', '#6da14e', '#3e7436'][i % 3]), at:new THREE.Vector3((hash(i) - .5)*.44, -.05 - hash(i + 2)*.42, (hash(i + 4) - .5)*.44)}); p.add(leafyCrown(blobs)); add(new THREE.CylinderGeometry(.16, .12, .2, 14), std('#e6ded2', .7), 0, .1, 0, p, true); add(box(.012, 3.3 - y, .012), DARK, 0, (3.3 - y)/2, 0, p); }
  }
  /** salt bread on trays at the takeaway window */
  function breads(){
    const t = batch(); for(const z of [-6.75, -5.95, -5.15]) t.box(.42, .03, .7, -4.55, 1.09, z); t.end(PBR('wood', 1.2, {color:'#c79a68'}), root(), true); const roll = once('roll', () => { const q = new THREE.TorusGeometry(.055, .034, 10, 16, Math.PI*1.1); q.rotateX(Math.PI/2); return q; }), L = [];
    for(let i = 0; i < 18; i++) L.push([-4.66 + (i % 3)*.12, 1.135, -7 + (i/3 | 0)*.33 + (i/6 | 0)*.1, 1, 1.2, 1, ['#d99a4a', '#c9853a', '#e2ad62'][i % 3], hash(i)*.8]); many(roll.clone(), gloss(), L);
    const f = batch(); f.box(.08, 1.9, .08, -4.38, 2.0, -7.3); f.box(.08, 1.9, .08, -4.38, 2.0, -4.7); f.box(.3, .1, 2.7, -4.3, 2.95, -6); f.end(PBR('wood', 1.2, {color:'#8e6a4a'}), root(), true); pic(1.5, .42, words(480, 134, '#fff6e6', [['소금빵 갓 나왔어요', 60, '#8a4b22', 88]]), 1.02, -4.13, 2.76, -6, null, Math.PI/2);
  }

  /* ---------- the photo studio (x −11.6…−4.4, z −48…−38) ---------- */
  function studio(){
    const b = batch(), cur = []; for(let i = 0; i < 3; i++){ const z = -46.7 + i*1.65; b.box(1.5, 2.5, .08, -11.0, 1.25, z - .78); b.box(1.5, .12, 1.65, -11.0, 2.5, z); if(i === 2) b.box(1.5, 2.5, .08, -11.0, 1.25, z + .8);
      const c = ['#f3f1ec', '#f2a9c4', '#26262c'][i]; add(box(.04, 2.4, 1.5), std(c, .9), -11.5, 1.2, z, root()); for(let k = 0; k < 7; k++) cur.push([-10.26, 1.3, z - .66 + k*.085, .05, 2.1, .1, ['#e06c8f', '#8fb6e0', '#f0c85a'][i], .5]); pic(.5, .5, words(128, 128, ['#e06c8f', '#5d8fc9', '#d9a92f'][i], [[String(i + 1), 100, '#fff', 100]]), 1.15, -10.24, 2.76, z, null, Math.PI/2); }
    b.end(std('#ffffff', .6), root(), true); many(CUBE(), matte(), cur);
    /* the dressing mirror with bulbs; hairbands on the shelf; strips of other people's pictures */
    const bulbs = []; for(let i = 0; i < 9; i++) for(const e of [-1.45, 1.45]) bulbs.push([-10.42, .5 + i*.23, -40.6 + e, .07, .07, .07, '#fff1d0']); many(new THREE.SphereGeometry(.5, 10, 8), once('bulbM', () => kept(new THREE.MeshBasicMaterial({color:new THREE.Color(1.3, 1.3, 1.3)}))), bulbs, null, false);
    const ear = []; for(let i = 0; i < 9; i++){ const z = -38.75 - i*.2, c = ['#ff7bac', '#ffd23f', '#6cc4e8', '#ffffff', '#9c7bd6'][i % 5]; for(const e of [-1, 1]) ear.push([-5.0, 1.14, z + e*.05, .05, .16, .045, c]); } many(new THREE.SphereGeometry(.5, 10, 8), matte(), ear);
    const strips = tex('strips', 1024, 512, (g, W, H) => { g.fillStyle = '#f7ecf1'; g.fillRect(0, 0, W, H); for(let i = 0; i < 30; i++){ const x = 14 + (i % 15)*67, y = 14 + (i/15 | 0)*250; g.fillStyle = ['#fff', '#18181b', '#f2a9c4', '#bcd9f2'][i*7 % 4]; g.fillRect(x, y, 56, 232); for(let k = 0; k < 4; k++){ g.fillStyle = ['#cfe3ee', '#f6dcc4', '#d9d2ee', '#d3ead2'][(i + k) % 4]; g.fillRect(x + 5, y + 6 + k*51, 46, 46); for(const e of [15, 36]){ g.fillStyle = ['#3a2a22', '#6b4630', '#1d1b1e'][(i + k + e) % 3]; g.beginPath(); g.arc(x + e, y + 28 + k*51, 11, 0, 7); g.fill(); g.fillStyle = '#f3d3ba'; g.beginPath(); g.arc(x + e, y + 32 + k*51, 8, 0, 7); g.fill(); g.fillRect(x + e - 8, y + 42 + k*51, 16, 9); } } } });
    pic(4.4, 2.2, strips, .95, -8, 1.75, -38.14, null, Math.PI);
  }

  /* ---------- the goods shop (x 4.4…11.6, z −24…−14) ---------- */
  /** wares on a table 1.4 × .9 m whose top is at .8 */
  function wares(x, z, k){
    const L = [], C = [], pal = ['#e9d9c3', '#7d9a86', '#d98f6c', '#40566b', '#f0c86a', '#e8e6e0', '#b56576']; for(let i = 0; i < 4; i++){ C.push([x - .52 + i*.34, .9, z - .26, .15, .2 + hash(i + k)*.12, .15, pal[(i + k) % 7]]); C.push([x - .52 + i*.34, .86, z, .17, .1, .17, pal[(i*3 + k) % 7]]); } for(let i = 0; i < 10; i++) L.push([x - .58 + i*.128, .83, z + .28, .11, .04 + (i % 3)*.02, .16, pal[(i*2 + k) % 7], (hash(i) - .5)*.25]);
    many(new THREE.CylinderGeometry(.5, .42, 1, 18), gloss(), C); many(CUBE(), matte(), L); const b = batch(); b.box(1.44, .06, .94, x, .8, z); for(const u of [-.62, .62]) for(const v of [-.38, .38]) b.box(.07, .78, .07, x + u, .39, z + v); b.box(1.3, .04, .8, x, .28, z); b.end(PBR('wood', 1.2, {color:'#c89f70'}), root(), true); many(CUBE(), matte(), [0, 1, 2].map(i => [x - .42 + i*.42, .42, z, .34, .24, .5, ['#b98a56', '#c79a68', '#a87a4a'][i]]));
  }
  function wareWall(){
    const b = batch(), C = [], L = [], pal = ['#e9d9c3', '#7d9a86', '#d98f6c', '#40566b', '#f0c86a', '#f4f2ec', '#b56576', '#8fb0c4']; for(let r = 0; r < 5; r++) b.box(.36, .04, 9, 11.28, .5 + r*.5, -19); for(let i = 0; i <= 5; i++) b.box(.36, 2.5, .05, 11.28, 1.25, -23.5 + i*1.8); b.end(PBR('wood', 1.2, {color:'#c89f70'}), root(), true);
    for(let r = 0; r < 5; r++) for(let i = 0; i < 30; i++){ const z = -23.35 + i*.3, h = .12 + hash(i + r*31)*.22, s = (i/6 | 0) + r, o = [11.26, .52 + r*.5 + h/2, z, .16, h, .15, pal[(s + (hash(i + r) < .3 ? 1 : 0)) % 8]]; (s % 2 ? C : L).push(o); } many(new THREE.CylinderGeometry(.5, .4, 1, 14), gloss(), C); many(CUBE(), matte(), L);
    const frames = [['#f0c86a', '달'], ['#7d9a86', '숲'], ['#d98f6c', '꽃'], ['#40566b', '별']]; frames.forEach(([c, w], i) => { add(box(.95, 1.2, .05), DARK, 5.5 + i*1.35, 2.0, -23.8, root()); pic(.87, 1.12, words(256, 330, c, [[w, 190, '#fffaf0', 226]]), .95, 5.5 + i*1.35, 2.0, -23.77); });
  }

  /* ---------- the pop-up (x 4.4…11.6, z −38.5…−28.5) ---------- */
  function popup(){
    const arch = batch(); for(let i = 0; i < 3; i++){ const a = new THREE.TorusGeometry(1.75 - i*.24, .11, 10, 40, Math.PI); a.translate(0, 1.0, .1*i); arch.geo(a); for(const s of [-1, 1]){ const c = new THREE.CylinderGeometry(.11, .11, 1, 12); c.translate(s*(1.75 - i*.24), .5, .1*i); arch.geo(c); } } const g = group(8, -38.2); arch.end(std('#ff8fb4', .4), g, true); pic(2.4, 2.1, words(512, 448, '#ffd6e4', [['모모랜드', 104, '#e0487d', 210], ['MOMO LAND', 56, '#e0487d', 290], ['한정판', 60, '#7c5cc4', 380]]), 1.02, 0, 1.35, -.04, g);
    const B = []; for(let i = 0; i < 46; i++){ const a = i/45*Math.PI; B.push([Math.cos(a)*(2.25 + hash(i)*.3), 1.0 + Math.sin(a)*(2.0 + hash(i + 3)*.2) - .2, .2 + hash(i + 6)*.35, .26 + hash(i)*.26, .3 + hash(i)*.28, .26 + hash(i)*.26, ['#ff9fc0', '#ffe082', '#b39ddb', '#ffffff', '#ffc9da'][i % 5]]); } many(new THREE.SphereGeometry(.5, 16, 12), once('balloon', () => kept(new THREE.MeshStandardMaterial({roughness:.18}))), B, g);
    /* rows of little rabbits */
    const s = batch(), body = [], col = ['#ffd1e3', '#fff4d6', '#dcd0f2', '#cfe8dc']; for(let r = 0; r < 4; r++) s.box(.4, .04, 5.4, 11.25, .55 + r*.55, -34.8); for(const z of [-37.5, -34.8, -32.1]) s.box(.4, 2.4, .05, 11.25, 1.2, z); s.end(std('#ffffff', .45), root(), true);
    for(let r = 0; r < 4; r++) for(let i = 0; i < 13; i++){ const y = .57 + r*.55, z = -37.25 + i*.4, c = col[(i + r) % 4]; body.push([11.22, y + .1, z, .2, .2, .2, c], [11.2, y + .25, z, .17, .16, .17, c], [11.2, y + .37, z - .04, .04, .16, .05, c], [11.2, y + .37, z + .04, .04, .16, .05, c]); } many(new THREE.SphereGeometry(.5, 12, 10), matte(), body);
  }
  /** a plinth's exhibit: a glass dome over the limited piece */
  function dome(x, z, c){ add(new THREE.CylinderGeometry(.62, .62, .06, 28), std(c, .4), x, .93, z, root(), true); add(new THREE.SphereGeometry(.13, 16, 12), std(c, .5), x, 1.1, z, root(), true); add(new THREE.SphereGeometry(.1, 16, 12), std(c, .5), x, 1.28, z, root(), true); for(const e of [-1, 1]) add(new THREE.CapsuleGeometry(.022, .13, 4, 8), std(c, .5), x, 1.42, z + e*.045, root()); const d = add(new THREE.SphereGeometry(.32, 24, 14, 0, Math.PI*2, 0, Math.PI*.62), GLASS_TINT, x, 1.2, z, root()); d.userData.noOcc = true; }
  /** a planting box of rusted steel */
  function planter(x, z){ const b = batch(); for(const s of [-1, 1]){ b.box(1, .52, .05, x, .26, z + s*.475); b.box(.05, .52, 1, x + s*.475, .26, z); } b.end(std('#8a4f30', .85, .35), root(), true); add(box(.9, .04, .9), std('#3d2e22', 1), x, .46, z, root()); const G = []; for(let i = 0; i < 26; i++) G.push([x + (hash(i + x) - .5)*.8, .58, z + (hash(i + z) - .5)*.8, .03, .22 + hash(i)*.2, .03, ['#6d8f45', '#8aa65a', '#54783a'][i % 3], i, (hash(i + 1) - .5)*.7]); many(new THREE.ConeGeometry(.6, 1, 5), matte(), G); }
  return {road, sawtooth, fireStair, ivy, posters, shoeWall, viaduct, exitStair, ends, cafe, breads, studio, wares, wareWall, popup, dome, planter};
}
