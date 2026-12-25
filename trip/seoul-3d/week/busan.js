// Day 5: Haeundae beach → the coast train to Cheongsapo → Jagalchi market (stalls, upstairs dining room) → Gamcheon hillside
export function busanScenes({K, W, L}){
  const {THREE, V, S, LEVELS, DLG, add, box, ubox, plane, face, std, glowC, PBR, floorPBR, boxPBR, canvasTex, signCanvas, signTex, hangSign, building, tree, bench, planter, lampPost, wander, idlePerson, snapPhoto, showCup, noticeBoard, stallFood, makeSteam, lightPool,
    openDialog, fail, toast, say, learn, beepOK, chime, stampSnd, chapterClear, tripFinale, goLevel, refreshHUD, fade, player, facing, wantFace, cam, pick, rand, QS, HAIRS, SKINS, KO, STEEL, CHROME, DARK, BLACK, WHITE, GLASS, GLASS_TINT, DARKGLASS, CHUNK, CL, PLASTER} = K;
  const done = k => () => !!S.wk[k], wipe = p => { for(const k of Object.keys(S.wk)) if(k.startsWith(p)) delete S.wk[k]; };
  const both = p => { say(p.ko); learn(p); toast(p.ko, p.ja, 3000); };

  /* ---------- Haeundae: 1.5 km of sand under a wall of towers ---------- */
  W.miss('wkGull', {title:'カモメにお菓子をあげた', who:'浜辺の見回りの人', ko:'갈매기한테 과자 주지 마세요!', tip:'海雲台ではカモメのえさやりは迷惑行為。集まったカモメが人の食べものをねらったり、砂浜がよごれたりします。'});
  W.miss('wkSongjeong', {title:'降りる停留所を乗りすごした', who:'海辺列車の職員', ko:'이 열차는 송정까지 가요. 여기서 내리셔야 해요.', tip:'海辺列車は尾浦（미포）〜松亭（송정）を走ります。途中の青沙浦（청사포）で降りるなら、「이번 정거장은 ○○입니다」をよく聞こう。'});
  LEVELS.haeundae = {
    name:'釜山 海雲台', env:'sea', amb:'river', closeCam:3.2, day:5,
    introCam:{pos:V(30, 9, 22), look:V(-6, 14, -80)},
    intro:{eyebrow:'5日目 · 부산 · 朝', title:'海雲台の砂浜を歩いて、海辺列車に乗ろう', text:'釜山（プサン）でいちばん有名な海水浴場、海雲台（ヘウンデ）。砂浜のうしろに高層ビルが立ち並びます。東のはしの尾浦（ミポ）からは、昔の線路を走る「海辺列車（해변열차）」が出ています。釜山の人のことばも聞けるかも。料金はゲーム内の設定です。', goal:'ミポ停留所で切符を買い、海辺列車に乗る'},
    quests:[
      {id:'wk_hu_talk', title:'釜山ことばに「다시 한번 말해 주세요」', hint:'海を見ているおばあさんに', done:done('huTalk')},
      {id:'wk_hu_hotteok', title:'씨앗호떡を食べる', hint:'遊歩道の屋台で', done:done('huHotteok')},
      {id:'wk_hu_photo', title:'砂浜で写真を撮る', hint:'高いビルをうしろに', done:done('huPhoto')},
      {id:'wk_hu_round', title:'「왕복」と「편도」をえらぶ', hint:'きっぷ売り場で', done:done('huTicket')}
    ],
    build(){ K.rebuilt(2, B => this.lay(B)); },
    lay(B){   // B: the kit of the rebuilt beach, or null
      const A = this; A.rects = []; A.circles = []; A.waveCD = 0;
      W.sea(A, {x:440, z:-60, w:800, d:1400, y:-.55, color:0x1c6f86, wave:1.5});
      const sand = {color:'#fff1d2', sand:true}; floorPBR(36, 330, 21, -.06, -40, 'concrete', 5, sand); const shore = add(K.uplane(16, 330), PBR('concrete', 5, {color:'#dcc79c'}), 46, -.42, -40); shore.rotation.set(-Math.PI/2, .05, 0); shore.userData.noOcc = true;
      A.foam = [0, 1, 2].map(i => { const m = add(new THREE.PlaneGeometry(1, 330, 1, 60), new THREE.MeshBasicMaterial({color:'#ffffff', transparent:true, opacity:.6, depthWrite:false}), 44, -.34, -40); m.rotation.x = -Math.PI/2; const p = m.geometry.attributes.position; for(let j=0;j<p.count;j++) p.setX(j, p.getX(j)*(.7 + .5*Math.sin(j*.9 + i)) + Math.sin(p.getY(j)*.13 + i*2)*1.6); K.markDyn(m); m.userData.noOcc = true; return m; });
      /* promenade, pines, the road and the wall of hotels and towers */
      floorPBR(9, 330, -1.5, 0, -40, 'pavers', 1.6, {color:'#cdbfa9'}); boxPBR(.5, .5, 330, 3.2, .1, -40, 'granite', 1.6, {}, K.LR, true); floorPBR(14, 330, -13, -.02, -40, 'asphalt', 4); floorPBR(60, 330, -50, -.05, -40, 'pavers', 3, {color:'#b9b4ab'});
      for(let z=12;z>=-84;z-=8){ if(B) B.pine(-5.2, z, rand(5.6, 7.4), Math.round(z)); else tree(-5.2, z, {h:rand(6, 8), kind:'pine'}); A.circles.push([-5.2, z, .4]); if(z % 16 === -4 || z % 16 === 12) lampPost(2.4, z - 4, Math.PI, {h:4.6, arm:.6}); }
      if(B){ B.hotels(); B.towers(); B.west(); B.road(-205, 40); B.wetSand(-40, 330); B.islets(); B.watchTower(32, -44); B.parasols(Array.from({length:16}, (_, i) => [12 + (i % 4)*4.2, -14 - (i >> 2)*5, i >> 2])); B.rings(11, -11); A.rects.push([10.3, 12.8, -12, -10.2], B.letters(7.5, 1, 'HAEUNDAE', 1.15)); B.parked([[-24, '#e9edf1', 'sedan'], [-42, '#26405f', 'suv'], [-50, '#8b1e2e', 'hatch'], [-71, '#f2f2ee', 'sedan']]); }
      else for(let i=0;i<9;i++) building({x:-31, z:16 - i*15, w:13.5, d:14, h:rand(20, 44), ry:Math.PI/2, style:pick(['glass', 'concrete', 'tile', 'glass']), shop:pick(['카페', '횟집', '호텔', '편의점']), sub:pick(['OCEAN VIEW', 'BUSAN', 'HAEUNDAE'])});
      const tw = (x, z, r, h, c) => { const g = new THREE.CylinderGeometry(r*.8, r, h, 40, 1), m = new THREE.MeshStandardMaterial({map:K.extend.tex('towerGlass', () => canvasTex(512, 1024, (q, w, hh) => { q.fillStyle = '#6d8ea6'; q.fillRect(0, 0, w, hh); for(let y=0;y<hh;y+=8){ q.fillStyle = `rgba(${200 + Math.random()*40|0},${222 + Math.random()*20|0},240,${.12 + Math.random()*.3})`; q.fillRect(0, y, w, 4); } for(let x=0;x<w;x+=22){ q.fillStyle = 'rgba(30,50,66,.35)'; q.fillRect(x, 0, 3, hh); } })), roughness:.12, metalness:.55, color:c}); const t = add(g, m, x, h/2 - 1, z); t.scale.z = .72; t.userData.occ = true; add(new THREE.CylinderGeometry(r*.55, r*.8, h*.03, 40), std('#dfe7ec', .3, .5), x, h - 1 + h*.015, z).scale.z = .72; };
      if(!B){ tw(-34, -128, 13, 150, '#dbe8f0'); tw(-56, -146, 12, 128, '#cfe0ea'); tw(-28, -162, 12, 124, '#d5e3ec'); add(box(62, 16, 44), std('#c8d2d8', .4, .3), -42, 8, -146, K.LR, true); }
      for(const [x, z, r, h] of [[-30, -260, 90, 34], [30, -300, 70, 22], [96, 150, 46, 15]]) W.island(x, z, r, h, '#527a4b');
      /* Mipo stop at the far end of the promenade */
      const T = -90; floorPBR(26, 20, 2, .012, T, 'pavers', 1.6, {color:'#d8cfc0'}); add(box(9, 3.4, 5), std('#f4f5f3', .5), -4.5, 1.7, T - 4, K.LR, true); add(box(10, .3, 6.4), std('#2f7fa0', .5), -4.5, 3.5, T - 3.8, K.LR, true); add(box(3, 1.2, .08), DARKGLASS, -4.5, 1.7, T - 1.48); add(box(3.4, .1, .6), std('#c89a62', .6), -4.5, 1.02, T - 1.3, K.LR, true); if(B) B.hut(-4.5, T - 1.5); A.rects.push([-9.2, .2, T - 6.6, T - 1.1]);
      face(signCanvas(1280, 200, '#2f7fa0', [['해변열차 타는 곳', 110, '#fff', 118], ['BEACH TRAIN · 海辺列車', 44, '#d6eef7', 176]]), 6.4, 1.0, -4.5, 2.95, T - .56, 0); A.clerk = idlePerson(-4.5, 0, T - 2.2, 0, {top:'#2f7fa0', bottom:'#2b2f36', hair:HAIRS[0], skin:SKINS[0], hairStyle:'pony', fem:true, height:1.63, lanyard:true});
      add(ubox(20, .5, 3.4), PBR('wood', 1.2, {color:'#b98d5c'}), 12, .05, T - 6, K.LR); W.beachTrain(12, .25, T - 9.4, Math.PI/2, '#e5533d'); for(const q of [-9, -9.8 + 1.4]) add(box(60, .1, .08), STEEL, 24, .12, T + q - .7, K.LR);
      face(signCanvas(768, 256, '#ffffff', [['미포', 130, '#1b2230', 130], ['Mipo · 尾浦 정거장', 46, '#2f7fa0', 210]]), 2.4, .8, 6.6, 2.2, T - 4.9, 0); for(const s of [-1, 1]) add(new THREE.CylinderGeometry(.05, .05, 2.5, 8), DARK, 6.6 + s*1.1, 1.25, T - 5, K.LR, true);
      for(let x=16;x<=60;x+=11) W.capsule(x, 6.6, T - 14, pick(['#e5533d', '#f2b632', '#3f9d78', '#3a7fc4']), Math.PI/2); add(box(80, .3, .3), WHITE, 38, 5.3, T - 14); for(let x=4;x<78;x+=8) add(box(.4, 6.5, .4), WHITE, x, 2.2, T - 14, K.LR, true);
      /* the sand: parasols, lifeguard tower, the no-swimming board, gulls */
      const cols = ['#e5533d', '#f2f2ee', '#2f7fa0', '#f2b632']; for(let i=0;i<16;i++){ const x = 12 + (i % 4)*4.2, z = -14 - Math.floor(i/4)*5; if(B) continue; add(new THREE.CylinderGeometry(.03, .03, 2.2, 6), WHITE, x, 1.1, z, K.LR, true); const c = add(new THREE.ConeGeometry(1.35, .5, 10, 1, true), new THREE.MeshStandardMaterial({color:cols[(i + (i >> 2)) % 4], roughness:.8, side:THREE.DoubleSide}), x, 2.2, z, K.LR, true); c.rotation.z = .08; const m = add(box(1.7, .05, .8), std(pick(['#f6efe0', '#b9d9e6', '#f3c6b4']), .9), x + .2, .05, z + .7, K.LR); m.userData.noOcc = true; }
      if(!B){ add(box(2.2, 1.7, 2.2), std('#f2b632', .5), 32, 3, -44, K.LR, true); add(box(2.6, .14, 2.6), std('#e5533d', .5), 32, 4, -44, K.LR, true); add(box(1.8, .7, .05), DARKGLASS, 33.1, 3.2, -44).rotation.y = Math.PI/2; for(const a of [-.9, .9]) for(const b of [-.9, .9]) add(box(.14, 2.2, .14), WHITE, 32 + a, 1.1, -44 + b, K.LR, true); } A.rects.push([30.7, 33.3, -45.3, -42.7]);
      noticeBoard(A, 34, -20, -Math.PI/2, signCanvas(512, 320, '#c62828', [['수영 금지', 110, '#fff', 150], ['NO SWIMMING · 遊泳禁止', 38, '#fff', 240]]), 1.6, 1);
      A.gulls = []; for(let i=0;i<9;i++){ const g = W.gull(); g.position.set(24 + rand(-3, 3), 0, -30 + rand(-3, 3)); g.rotation.y = rand(0, 6); g.userData.home = g.position.clone(); A.gulls.push(g); } A.birds = []; for(let i=0;i<5;i++){ const b = K.bird(); b.userData.r = 9 + i*4; b.userData.y = 9 + i*2; b.scale.setScalar(1.5); K.markDyn(b); if(!b.parent) K.LR.add(b); A.birds.push(b); }
      /* people and the hotteok stall */
      const st = new THREE.Group(); st.position.set(-2.8, 0, -36); K.LR.add(st); if(B) B.cart(st, '씨앗호떡', '2,000원', '#e5533d'); else { add(box(1.7, 1, 2.6), std('#c7ccd1', .3, .65), 0, .5, 0, st, true); add(box(2.2, .08, 3.2), std('#e5533d', .7), 0, 2.5, 0, st, true); for(const a of [-.8, .8]) for(const b of [-1.2, 1.2]) add(new THREE.CylinderGeometry(.025, .025, 1.5, 6), STEEL, a, 1.75, b, st); face(signCanvas(768, 200, '#e5533d', [['씨앗호떡', 130, '#fff', 142]]), 2.4, .62, .88, 2.2, 0, Math.PI/2, st); }
      for(let i=0;i<8;i++){ const c = add(new THREE.CylinderGeometry(.11, .12, .035, 20), std(i % 2 ? '#c98a3a' : '#d79c4a', .35), .25 - (i % 2)*.32, B ? 1.07 : 1.03, B ? -.2 + (i >> 1)*.27 : -.8 + (i >> 1)*.4, st, true); add(new THREE.CylinderGeometry(.05, .05, .012, 10), std('#5b3a1a', .4), c.position.x, c.position.y + .025, c.position.z, st); } if(QS().dust) makeSteam(0, 1.1, 0, st); A.rects.push([-3.8, -1.8, -37.4, -34.6]);
      A.cook = idlePerson(-4.1, 0, -36, Math.PI/2, {top:'#f2f2f0', apron:'#e5533d', bottom:'#2b2f36', hair:HAIRS[1], skin:SKINS[1], hairStyle:'short', height:1.72, cap:'#e5533d', pose:'cook'});
      bench(1.7, -12, Math.PI/2); bench(1.7, -52, Math.PI/2); A.granny = idlePerson(1.6, 0, -23, Math.PI/2, {top:'#b04a78', bottom:'#4a3b5a', hair:'#8e8a88', skin:SKINS[3], hairStyle:'bob', fem:true, height:1.52, bag:'cross'});
      A.guard = idlePerson(30, 0, -24, Math.PI/2, {top:'#e5533d', bottom:'#f2b632', hair:HAIRS[0], skin:SKINS[3], hairStyle:'short', height:1.8, cap:'#f2b632'}); wander({x:[-3.6, 1.4], z:[-84, 10], y:0}, 9); wander({x:[8, 34], z:[-80, 0], y:0}, 6); A.noMirror = [...A.gulls];
      for(let i=0;i<4;i++) W.boat(130 + i*46, -40 - i*70, rand(0, 6), {y:-.7, len:14 + i*5});
    },
    spawn(){ S.lvl = 'G'; wipe('hu'); return {pos:V(-.5, 0, 8), face:V(0, 0, -1), suitcase:false, pose:'free'}; },
    ceil(){ return 60; },
    objective(){ const s = S.wk; return !s.huTicket ? '海辺の道をまっすぐ東へ。ミポ停留所で切符を買う' : 'ホームから海辺列車に乗る'; },
    target(){ return !S.wk.huTicket ? [-4.5, 0, -90.2] : [8, 0, -94.8]; },
    bounds(p){ return p.z < -86 ? [-9, 14, -95.4, 10] : [-4.6, 43, -92, 11]; },
    after(np, p){ if(np.x > 40.5){ np.x = 40.4; p.copy(np); if(performance.now() - this.waveCD > 6000 && !S.ui){ this.waveCD = performance.now(); both(L('파도가 높으니까 들어가지 마세요.')); } return false; } },
    spots(){ const s = () => S.wk; return [
      {x:1, z:-23, r:1.6, label:'おばあさんと話す', sub:'부산 사람', when:() => !s().huTalk, run:() => openDialog('wkGranny')},
      {x:-1.2, z:-36, r:1.6, label:'屋台で話す', sub:'씨앗호떡', run:() => openDialog('wkHotteok')},
      W.sign(33, -20, ['수영 금지'], '「금지」は禁止。海水浴シーズンの外や波の高い日は、砂浜までにしよう。', {look:[34, -20]}),
      {x:24, z:-28.6, r:2.4, label:'カモメにお菓子をあげる', sub:'갈매기', run:() => { this.scare = 1; fail('wkGull'); }},
      {x:20, z:-62, r:2, label:'写真を撮る', sub:'사진', when:() => !s().huPhoto, run:() => snapPhoto({pos:[20, -62], face:[.42, .9], dist:3.2, pitch:-.06, key:'haeundae', caption:'부산 · 해운대', title:'海雲台の砂浜', note:'うしろの高いビルは、海雲台のランドマークです。', done:() => { s().huPhoto = true; }})},
      W.sign(6.4, -93, ['미포 정거장', '해변열차 타는 곳'], '「정거장」は停留所・駅のこと。電車の駅は「역」、バスは「정류장」が多いです。', {look:[6.6, -95], r:1.2, when:() => !s().huTicket}),
      {x:-4.5, z:-90.2, r:1.8, label:'きっぷ売り場で話す', sub:'해변열차 타는 곳', run:() => openDialog('wkBeach')},
      {x:8, z:-94.8, r:1.8, label:'海辺列車に乗る', sub:'해변열차', run:() => { if(!s().huTicket){ W.nag('표 먼저 사세요', '先に売り場で切符を買おう'); return; } S.ui = 'ride'; beepOK(); setTimeout(() => goLevel('haeundaeRide'), 400); }}
    ]; },
    update(dt, t){
      W.seaTick(this, dt); this.foam.forEach((f, i) => { const k = (t*.11 + i/3) % 1; f.position.x = 52 - k*12; f.position.y = -.5 + k*.12; f.material.opacity = Math.sin(k*Math.PI)*.6; f.scale.x = 1 + k*1.6; });
      const pp = player.position; for(const g of this.gulls){ const u = g.userData, near = g.position.distanceTo(pp) < 2.2; if(near || this.scare) u.up = 5; u.up = Math.max(0, (u.up || 0) - dt); const y = u.up > 0 ? 3.4 : 0; g.position.y += (y - g.position.y)*Math.min(1, dt*2); if(g.position.y > .2){ g.position.x += Math.sin(t + u.seed)*dt*2; g.position.z += Math.cos(t*.8 + u.seed)*dt*2; u.wings.forEach((w, i) => { w.rotation.z = (i ? -1 : 1)*Math.sin(t*14 + u.seed)*.7; }); } else u.wings.forEach((w, i) => { w.rotation.z = (i ? -1 : 1)*1.25; }); } this.scare = 0;
      for(const b of this.birds){ const u = b.userData; const a = t*.35 + u.r; b.position.set(46 + Math.cos(a)*u.r, u.y, -30 + Math.sin(a)*u.r*1.6); b.rotation.y = -a; if(u.wings){ const f = Math.sin(t*8 + u.r)*.5; u.wings[0].rotation.x = f; u.wings[1].rotation.x = -f; } }
    },
    map(){ return {label:'海雲台', x0:-14, x1:52, z0:-98, z1:14, blocks:[[-9.2, .2, -96.6, -91.1]], stripes:[[3, 38, -98, 14, '#ead9ae'], [38, 52, -98, 14, '#6fb4c8']], pois:[[1.6, -23, '話', '#b04a78', 'おばあさん'], [-2.8, -36, 'ホ', '#e5533d', '種ホットク'], [20, -62, '写', '#c98a1a', '写真スポット'], [-4.5, -92, '券', '#2f7fa0', 'ミポ停留所']]}; }
  };
  W.gull = () => { const g = new THREE.Group(), w = std('#fafaf8', .7), gr = std('#9aa6b0', .7); K.markDyn(g); K.LR.add(g); const b = add(new THREE.SphereGeometry(.13, 14, 10), w, 0, .2, 0, g, true); b.scale.set(.8, .8, 1.6); add(new THREE.SphereGeometry(.075, 12, 8), w, 0, .36, .17, g, true); add(new THREE.ConeGeometry(.022, .1, 6), std('#f0a52a', .5), 0, .35, .27, g).rotation.x = Math.PI/2; for(const s of [-1, 1]){ add(new THREE.SphereGeometry(.011, 6, 5), BLACK, s*.055, .38, .22, g); add(new THREE.CylinderGeometry(.008, .008, .12, 5), std('#f0a52a', .5), s*.05, .06, 0, g); } g.userData.wings = [-1, 1].map(s => { const p = new THREE.Group(); p.position.set(s*.08, .26, 0); g.add(p); const m = add(box(.42, .015, .16), gr, s*.21, 0, -.02, p, true); m.rotation.y = s*.12; return p; }); g.userData.seed = Math.random()*9; W.pack(g); return g; };
  W.beachTrain = (x, y, z, ry, c) => { const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.y = ry; K.LR.add(g); for(const e of [-1, 1]){ add(new THREE.BoxGeometry(2.5, .95, 8.6), std(c, .4, .2), 0, .85, e*4.5, g, true); add(box(2.5, .3, 8.6), std('#f7f4ec', .4), 0, 2.75, e*4.5, g, true); add(box(2.36, 1.3, 8.4), DARKGLASS, 0, 1.95, e*4.5, g); for(let i=0;i<6;i++) for(const s of [-1, 1]) add(box(.06, 1.35, .14), std('#f7f4ec', .4), s*1.22, 1.95, e*4.5 - 4 + i*1.6, g); const n = add(new THREE.CylinderGeometry(1.25, 1.25, 2.3, 20, 1, false, e > 0 ? -Math.PI/2 : Math.PI/2, Math.PI), std(c, .4, .2), 0, 1.6, e*8.8, g, true); n.scale.z = .5; add(box(2.1, .4, 8), DARK, 0, .2, e*4.5, g); } return g; };
  W.capsule = (x, y, z, c, ry=0, parent) => { const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.y = ry; (parent || K.LR).add(g); add(ubox(1.5, .7, 1.9), std(c, .35, .2), 0, -.3, 0, g, true); add(ubox(1.42, .75, 1.8), DARKGLASS, 0, .4, 0, g); add(ubox(1.55, .2, 1.95), std(c, .35, .2), 0, .85, 0, g, true); for(const a of [-1, 1]) for(const b of [-1, 1]) add(box(.09, .8, .09), std(c, .35, .2), a*.7, .4, b*.88, g); return g; };
  Object.assign(DLG, {
    wkGranny:{who:'釜山のおばあさん', look:[1.6, -23], color:'#b04a78', start:() => 'g1', nodes:{
      g1:{npc:L('어디서 왔어예?'), choices:[{...L('일본에서 왔어요.'), next:'g2'}, {...L('네? 다시 한번 말해 주세요.'), next:'g1b'}]},
      g1b:{npc:L('어디서 왔어예?'), choices:[{...L('일본에서 왔어요.'), next:'g2'}]},
      g2:{npc:L('부산 처음이라예? 잘 왔심더!'), choices:[{...L('네? 다시 한번 말해 주세요.'), act:() => { S.wk.huTalk = true; }, next:'g3'}, {...L('감사합니다.'), act:() => { S.wk.huTalk = true; }, next:'g3'}]},
      g3:{npc:L('부산에 잘 오셨다고요!'), end:true}
    }},
    wkHotteok:{who:'種ホットクの店主', look:[-4.1, -36], color:'#e5533d', start:() => S.wk.huHotteok ? 'h2' : 'h1', nodes:{
      h1:{npc:{ko:'어서 오세요~', kana:'オソ オセヨ〜', ja:'いらっしゃいませ〜'}, choices:[{...L('씨앗호떡 하나 주세요.'), act:() => { S.wk.huHotteok = true; showCup(true, 'skewer'); toast('씨앗호떡 GET', 'ひまわりの種とナッツがぎっしり · ₩2,000', 2000); }, next:'h2'}, {ko:'괜찮아요.', kana:'クェンチャナヨ', ja:'大丈夫です。', end:true}]},
      h2:{npc:L('뜨거우니까 조심하세요.'), end:true}
    }},
    wkBeach:{who:'きっぷ売り場の職員', look:[-4.5, -92.2], color:'#2f7fa0', start:() => S.wk.huTicket ? 'b4' : 'b1', nodes:{
      b1:{npc:L('몇 분이세요?'), choices:[{...L('한 명이에요.'), next:'b2'}, {...L('예약 안 했는데 탈 수 있어요?'), next:'b1b'}]},
      b1b:{npc:L('다음 열차에 자리가 있어요.'), choices:[{...L('한 명이에요.'), next:'b2'}]},
      b2:{npc:L('편도로 드릴까요, 왕복으로 드릴까요?'), choices:[{...L('편도로 주세요.'), act:() => beachTicket('片道'), next:'b4'}, {...L('왕복으로 주세요.'), act:() => beachTicket('往復'), next:'b4'}]},
      b4:{npc:{ko:'여기 있어요.', kana:'ヨギ イッソヨ', ja:'はい、どうぞ。'}, end:true}
    }}
  });
  const beachTicket = k => { S.wk.huTicket = true; toast('승차권 GET', `海辺列車 ${k}（カード）。青沙浦（청사포）で降りよう`, 2400); };

  /* ---------- the coast train ---------- */
  const isle = (g, o) => {   // the shared shore: slope with pines on the left, boardwalk, rocks and the open sea on the right
    const w = add(plane(420, CL), new THREE.MeshStandardMaterial({color:'#2c7a92', roughness:.42, metalness:0, envMapIntensity:.6, normalMap:PBR('water', 18).normalMap}), 224, o.gy - 7, 0, g); w.rotation.x = -Math.PI/2;
    floorPBR(9, CL, 0, o.gy, 0, 'concrete', 3, {color:'#8f877a'}, g); for(const x of [-.72, .72]) add(box(.08, .12, CL), STEEL, x, o.gy + .1, 0, g);
    const sl = add(ubox(16, 1, CL), PBR('sago', 3, {color:'#a79c88'}), 10, o.gy - 4.6, 0, g, true); sl.rotation.z = -.58; for(let i=0;i<12;i++){ const r = add(new THREE.IcosahedronGeometry(rand(.6, 1.7), 1), PBR('sago', 2, {color:'#8d8374'}), rand(12, 18), o.gy - 6.8, rand(-19, 19), g, true); r.scale.y = .7; } for(let i=0;i<3;i++) add(plane(3, 1.2), new THREE.MeshBasicMaterial({color:'#ffffff', transparent:true, opacity:.5, depthWrite:false}), rand(17, 20), o.gy - 6.9, rand(-18, 18), g).rotation.x = -Math.PI/2;
    boxPBR(2.4, .14, CL, 5.4, o.gy - .3, 0, 'wood', 1.4, {color:'#a98055'}, g); for(let z=-CL/2;z<CL/2;z+=4){ add(box(.08, 1, .08), std('#6b4d33', .8), 6.5, o.gy + .2, z, g); } add(box(.08, .06, CL), std('#6b4d33', .8), 6.5, o.gy + .7, 0, g);
    const hill = add(new THREE.CylinderGeometry(26, 26, CL, 20, 1, false), PBR('grass', 5, {color:'#b4cc8c'}), -31, o.gy - 9, 0, g); hill.rotation.x = Math.PI/2; for(let i=0;i<5;i++){ const x = -rand(9, 24); tree(x, rand(-18, 18), {h:rand(5, 8), kind:pick(['pine', 'pine', 'zelkova']), parent:g}).position.y = o.gy + Math.sqrt(Math.max(0, 676 - (x + 31)**2)) - 9.4; }
    add(box(.3, .3, CL), WHITE, -5, o.gy + 6, 0, g); for(const z of [-10, 10]) add(box(.4, 6.4, .4), WHITE, -5, o.gy + 3, z, g, true); W.capsule(-5, o.gy + 7.2, rand(-14, 14), pick(['#e5533d', '#f2b632', '#3f9d78', '#3a7fc4']), 0, g);
  };
  CHUNK.coast = isle;
  CHUNK.coastStop = (g, o) => { isle(g, o); o.psd = []; o.names = []; add(ubox(3, .5, 26), PBR('wood', 1.2, {color:'#b98d5c'}), 3.1, o.gy + .55, 0, g, true); add(box(.2, 2.6, .2), WHITE, 3.9, o.gy + 2, -5, g); add(box(.2, 2.6, .2), WHITE, 3.9, o.gy + 2, 5, g); add(box(3, .14, 11), std('#2f7fa0', .5), 3.2, o.gy + 3.6, 0, g, true); face(signCanvas(768, 256, '#ffffff', [['청사포', 130, '#1b2230', 130], ['Cheongsapo · 青沙浦', 46, '#2f7fa0', 210]]), 2.4, .8, 4.2, o.gy + 1.9, 0, -Math.PI/2, g); boxPBR(3, 1.6, 60, 70, o.gy - 6.6, -14, 'concrete', 3, {color:'#c5c2ba'}, g); boxPBR(3, 1.6, 40, 58, o.gy - 6.6, 34, 'concrete', 3, {color:'#c5c2ba'}, g); W.lighthouse(70, o.gy - 5.8, 15, '#d8392c', 11, g); W.lighthouse(58, o.gy - 5.8, 15.5 + 10, '#f7f7f4', 11, g); };
  LEVELS.haeundaeRide = {
    name:'海辺列車 · 青沙浦ゆき', env:'ride', amb:'train', noIntro:true, closeCam:2.4, camDist:2.7, camPitch:.16, day:5,
    quests:[{id:'wk_hu_stop', title:'乗りすごさずに青沙浦で降りる', hint:'「이번 정거장은 청사포입니다」', done:() => !!S.wk.huOff && !S.fails.includes('wkSongjeong')}],
    build(){ K.rebuilt(13, B => this.lay(B)); this.start(); },
    lay(B){   // B: the parts of photo/ride.js, or null
      const T = this.T = {doorZ:[0]}, H = 2.35, LEN = 6.5; this.rects = []; if(B) B.seaside(1.3, H, LEN); T.seatRects = [[-1.3, .1, -6, 6]];
      floorPBR(2.6, 13, 0, 0, 0, 'wood', 1.2, {color:'#c9a273'}); const ce = add(box(2.7, .1, 13), B ? B.pale('#fbf8f1') : std('#fbf8f1', .6), 0, H + .1, 0); ce.userData.ceiling = true; const c = std('#e5533d', .45);
      for(const s of [-1, 1]){ if(!B) add(box(.08, .75, 13), std('#fbf8f1', .5), s*1.3, .37, 0, K.LR, true); add(box(.1, .1, 13), c, s*1.29, .78, 0); if(!B) add(box(.08, .32, 13), std('#fbf8f1', .5), s*1.3, H - .1, 0, K.LR, true); const gl = add(plane(12.8, 1.35), GLASS, s*1.28, 1.45, 0); gl.rotation.y = -s*Math.PI/2; if(!B) for(let z=-6;z<=6;z+=3) add(box(.09, 1.4, .1), std('#fbf8f1', .5), s*1.3, 1.45, z, K.LR, true); add(box(2.6, H, .08), std('#fbf8f1', .5), 0, H/2, s*LEN, K.LR, true).userData.occ = true; add(box(1.6, 1, .1), DARKGLASS, 0, 1.6, s*(LEN - .02)); add(box(.12, .02, 12), glowC('#fff6e2', 1.4), s*.5, H + .03, 0); }
      const wood = PBR('wood', .8, {color:'#b98350'}); if(!B) add(ubox(1.0, .4, 12), PBR('wood', 1.2, {color:'#a87949'}), -.8, .2, 0, K.LR, true); if(!B) for(const [x, y] of [[-.15, .45], [-.95, .85]]){ add(ubox(.42, .07, 12), wood, x, y, 0, K.LR, true); add(ubox(.06, .4, 12), wood, x - .24, y + .32, 0, K.LR, true); for(let z=-5.6;z<6;z+=2.2) add(box(.36, y, .06), DARK, x, y/2, z); }
      face(signCanvas(1024, 128, '#101820', [['해변열차   미포 → 청사포 → 송정', 58, '#ffc24a', 84]]), 1.7, .2, 0, 2.15, -LEN + .1, 0);
      for(const [x, z, y] of [[-.15, -4.4, 0], [-.15, -3.6, 0], [-.95, -4.6, .4], [-.95, -2.6, .4], [-.95, 2, .4], [-.95, 2.7, .4], [-.15, 3.6, 0], [-.15, 4.3, 0]]) if(Math.random() < .5 + QS().crowd*.4){ const p = idlePerson(x, y, z, Math.PI/2, null); p.userData.pose = pick(['sit', 'sit', 'sitPhone']); }
    },
    start(){
      const T = this.T; W.rideStart(this, {env:'ride', groundY:-.9, vmax:9, run:26, stop:'청사포', color:'#2f7fa0', stopType:'coastStop', announce:'이번 정거장은 청사포입니다.', types:['coast', 'coastStop'], segments:['coast'], events:[[5, () => both(L('바다가 보여요!'))], [14, () => toast('위를 보세요', '反対の窓の上に、小さなカプセル列車が見える', 2600)]], onStop:() => { T.wait = 0; }});
    },
    spawn(){ S.lvl = 'G'; return {pos:V(.7, 0, 3), face:V(0, 0, -1), suitcase:false, pose:'free'}; },
    ceil(){ return 2.2; }, floorY(){ return 0; }, bounds(){ return [.3, 1, -6, 6]; }, circles:[],
    canSkip(){ return this.T.phase === 'run'; }, skip(){ W.rideSkip(this); },
    objective(){ const T = this.T; return T.phase === 'wait' ? '海を向いた席に座る' : T.phase === 'stop' ? '「降りる」を押して、青沙浦で降りる' : '「이번 정거장은 청사포입니다」が聞こえたら、次で降りる'; },
    target(){ return this.T.phase === 'wait' ? [.5, 0, 0] : null; },
    spots(){ const T = this.T; return [
      {x:.6, z:0, r:1.7, label:'席に座る', sub:'앉기', when:() => T.phase === 'wait', run:() => { W.sit(-.15, 0, [1, 0]); cam.yaw = -Math.PI/2 + .9; T.phase = 'run'; beepOK(); toast('출발!', '海のすぐ横を、ゆっくり走ります', 2200); refreshHUD(); }},
      {obj:player, r:9, label:'青沙浦で降りる', sub:'내리기', when:() => T.phase === 'stop', run:() => { S.wk.huOff = true; const l = L('청사포'); learn(l); chapterClear('jagalchi'); }}
    ]; },
    update(dt){ const T = this.T; W.rideTick(this, dt); K.actBtn.classList.toggle('pulse', T.phase === 'stop'); if(T.phase === 'stop' && !S.ui){ T.wait += dt; if(T.wait > 14 && !T.over){ T.over = true; fail('wkSongjeong', () => toast('다시 청사포', '折り返しの列車で青沙浦にもどってきた', 2400)); } } },
    map(){ return {label:'海辺列車', x0:-6, x1:6, z0:-7, z1:7, blocks:[[-1.3, .1, -6, 6]], pois:[[1.2, 0, '海', '#2f7fa0', '海側の窓']]}; }
  };

  /* ---------- Jagalchi: quay, tanks, the hall with the gull-wing roof ---------- */
  W.miss('wkPrice', {title:'値段を聞かずに注文した', who:'2階食堂の店員', ko:'값을 안 물어보고 시키셨어요?', tip:'魚市場の値段は「시세（時価）」で、日によって変わります。「이거 한 접시에 얼마예요?」と大きさごとの値段を聞いてから頼もう。'});
  const UP = 460, F1 = ['광어', '멍게', '전복', '낙지', '새우', '도미', '문어', '소라'];
  const fish = (g, x, y, z, c, s=1, ry=0) => { const f = new THREE.Group(); f.position.set(x, y, z); f.rotation.y = ry; f.scale.setScalar(s); g.add(f); const m = std(c, .25, .35); const b = add(new THREE.SphereGeometry(.11, 14, 8), m, 0, 0, 0, f, true); b.scale.set(2.1, .42, .8); const t = add(new THREE.ConeGeometry(.08, .13, 4), m, -.27, 0, 0, f); t.rotation.z = -Math.PI/2; t.scale.z = .25; t.scale.x = 1; add(new THREE.SphereGeometry(.013, 6, 5), BLACK, .17, .035, .04, f); return f; };
  const seaStall = (A, x, z, name, i, side, B) => {
    if(B) B.stall(x, z, name, i, side); else{ const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = side*Math.PI/2; K.LR.add(g); const water = std('#7fc4d4', .08, .1);
    for(let j=0;j<2;j++){ add(ubox(1.5, .55, .8), std('#2b7fb8', .5), -.8 + j*1.6, .3, .35, g, true); add(plane(1.36, .68), water, -.8 + j*1.6, .56, .35, g).rotation.x = -Math.PI/2; for(let k=0;k<6;k++) fish(g, -.8 + j*1.6 + rand(-.45, .45), .575, .35 + rand(-.2, .2), pick(['#6b7078', '#c56a4a', '#8d8a74', '#d9a0a0']), .7, rand(0, 6)); }
    add(ubox(3.2, .8, .7), std('#c7ccd1', .3, .6), 0, .4, -.55, g, true); const ice = add(ubox(3.1, .08, .66), std('#eaf4f8', .3), 0, .84, -.55, g); ice.receiveShadow = true;
    for(let k=0;k<9;k++){ if(i % 3 === 1){ const s = add(new THREE.IcosahedronGeometry(.09, 1), std(k % 2 ? '#d9582c' : '#c9432e', .4), -1.35 + k*.33, .95, -.55 + (k % 2)*.16, g, true); s.scale.y = 1.2; } else if(i % 3 === 2){ const s = add(new THREE.CylinderGeometry(.1, .13, .05, 14), std('#7a6a52', .4), -1.35 + k*.33, .91, -.55 + (k % 2)*.16, g, true); add(new THREE.SphereGeometry(.07, 10, 6), std('#e6c79a', .3), s.position.x, .93, s.position.z, g).scale.y = .4; } else fish(g, -1.35 + k*.33, .92, -.55 + (k % 2)*.12, k % 3 ? '#a9b4bc' : '#c9756a', 1, Math.PI/2 + rand(-.2, .2)); }
    face(signCanvas(512, 180, i % 2 ? '#c62828' : '#1b5c9a', [[name + '수산', 100, '#fff', 122]]), 2.2, .76, 0, 2.7, .62, 0, g); add(box(3.4, .06, 2.6), std(i % 2 ? '#e8e2d4' : '#2f7fa0', .7), 0, 3.12, 0, g, true); for(const s of [-1.6, 1.6]) add(box(.07, 3.1, .07), STEEL, s, 1.55, .9, g); for(const s of [-.9, .9]){ add(new THREE.SphereGeometry(.09, 10, 8), glowC('#fff3cf', 2.2), s, 2.5, .3, g); } }
    const p = idlePerson(x + Math.sin(side*Math.PI/2)*-1.35, 0, z, side*Math.PI/2, {top:pick(['#b04a78', '#5f7d4a', '#c9582e']), apron:'#c62828', bottom:'#33383f', hair:HAIRS[i % 5], skin:SKINS[3], hairStyle:'bun', fem:true, height:1.58, pose:i % 2 ? 'cook' : 'talk'}); A.rects.push([x - 1.35, x + 1.35, z - 1.8, z + 1.8]); return p;
  };
  LEVELS.jagalchi = {
    name:'釜山 チャガルチ市場', env:'day', amb:'street', closeCam:3.2, day:5,
    introCam:{pos:V(26, 7, 16), look:V(-14, 7, -24)},
    intro:{eyebrow:'5日目 · 자갈치시장 · 昼', title:'魚をえらんで、2階の食堂で食べよう', text:'チャガルチ市場は、釜山の港にある韓国でも有名な魚市場。カモメの形の屋根が目じるしです。1階の店で魚をえらんで値段を決め、2階の食堂に上がって食べるしくみ。2階では「상차림비（席と野菜・おかずの代金）」が別にかかります。金額はゲーム内の設定です。', goal:'値段を聞いてから刺身を買い、2階で食べる'},
    quests:[
      {id:'wk_jg_price', title:'買う前に値段を聞く', hint:'「이거 한 접시에 얼마예요?」', done:() => !!S.wk.jgAsked},
      {id:'wk_jg_what', title:'知らない魚の名前を聞く', hint:'「이건 뭐예요?」', done:done('jgWhat')},
      {id:'wk_jg_fee', title:'「상차림비」が何か聞く', hint:'2階の食堂で', done:done('jgFee')}
    ],
    build(){ K.rebuilt(12, B => this.lay(B)); },
    lay(B){   // B: the kit of the rebuilt place, or null
      const A = this; A.rects = []; A.circles = [];
      W.sea(A, {x:190, z:-20, w:340, d:900, y:-1.7, color:0x1d5160, wave:.8}); floorPBR(40, 130, -5, 0, -20, 'concrete', 4, {color:'#aaa69d'}); boxPBR(1.2, 3, 130, 15.4, -1.35, -20, 'concrete', 2, {color:'#bdb8ae'}, K.LR, true); for(let z=26;z>=-70;z-=7){ add(new THREE.CylinderGeometry(.16, .22, .5, 14), std('#e8b512', .5), 15, .35, z, K.LR, true); add(new THREE.TorusGeometry(.42, .17, 8, 16), BLACK, 16.1, -.4, z + 3, K.LR).rotation.y = Math.PI/2; }
      floorPBR(6, 96, 1, .012, -20, 'pavers', 1.4, {color:'#c2bbad'});
      A.boats = []; for(let i=0;i<7;i++) A.boats.push(W.boat(20.5 + (i % 2)*6.2, 18 - i*12.5, (i % 2 ? Math.PI : 0) + rand(-.06, .06), {y:-1.7, len:rand(10, 14), lamps:i % 3 ? null : 'off', band:pick(['#2d6fb5', '#c0392b', '#2e8b57']), hull:pick(['#f2f4f5', '#e6ecef', '#dfe9f0'])}));
      /* the hall: glass front, balcony of the 2nd floor, three white gull wings on the roof */
      const X = -24, HW = 22, Z = -22;
      if(B){ B.hall(X, HW, Z); B.quay(); B.bridge(); } else{ add(ubox(HW, 5, 52), PBR('concrete', 3, {color:'#dfe4e6'}), X, 2.5, Z, K.LR, true).userData.occ = true; add(box(HW, 6.5, 52), DARKGLASS, X, 8.2, Z, K.LR, true); for(let i=0;i<=13;i++) add(box(.3, 6.6, .3), WHITE, X + HW/2 + .05, 8.2, Z - 26 + i*4, K.LR, true); for(const y of [5, 8.2, 11.4]) add(box(HW + .8, .35, 52.8), WHITE, X, y, Z, K.LR, true);
      for(let i=0;i<3;i++){ const z = Z - 17 + i*17; for(const s of [-1, 1]){ const n = 9; for(let j=0;j<n;j++){ const a = j/n, w = add(ubox(24, .4, 1.35), std('#fbfcfd', .3, .1), X + 1, 13.2 + Math.sin(a*2.5)*3.2 - a*.6, z + s*(j + .4)*.98, K.LR, true); w.rotation.x = s*(Math.cos(a*2.5)*-.75 + .1); } } }
      for(let i=0;i<8;i++){ const z = Z - 14 + i*5.4; add(box(.1, 2.9, 4.4), DARKGLASS, X + HW/2 + .04, 1.55, z); add(box(.16, .7, 4.6), std(['#1b5c9a', '#c62828', '#2e8b57', '#d98a1a'][i % 4], .5), X + HW/2 + .08, 3.4, z, K.LR, true); for(const s of [-2.3, 2.3]) add(box(.2, 3.1, .2), WHITE, X + HW/2 + .06, 1.55, z + s, K.LR, true); } }
      face(signCanvas(2048, 300, '#1b5c9a', [['자갈치시장', 230, '#fff', 232]]), 17, 2.5, X + HW/2 + (B ? .8 : .3), B ? 7.7 : 6.1, Z, Math.PI/2); face(signCanvas(768, 256, '#ffffff', [['2층 식당', 130, '#c62828', 130], ['2F RESTAURANT · 2階食堂', 42, '#333', 210]]), 3.2, 1.06, X + HW/2 + (B ? .5 : .26), B ? 3.56 : 3.4, -40, Math.PI/2); if(!B) add(box(.2, 2.6, 2.4), BLACK, X + HW/2 + .02, 1.3, -40); 
      A.price = canvasTex(768, 512, (g, w, h) => { g.fillStyle = '#17324a'; g.fillRect(0, 0, w, h); g.fillStyle = '#ffd34a'; g.font = `900 70px ${KO}`; g.fillText('오늘의 시세', 40, 86); g.font = `800 52px ${KO}`; [['광어 (1접시)', '小 30,000 · 大 50,000'], ['멍게', '10,000'], ['전복 (5)', '20,000'], ['산낙지', '20,000'], ['모둠회', '時価']].forEach(([a, b], i) => { g.fillStyle = '#fff'; g.font = `800 44px ${KO}`; g.fillText(a, 40, 172 + i*74); g.fillStyle = '#9fe0ff'; g.font = `700 36px ${KO}`; g.fillText(b, 360, 172 + i*74); }); }); noticeBoard(A, -4, 2.5, 0, A.price, 1.9, 1.27);
      for(let i=0;i<7;i++) seaStall(A, -3.9, -4 - i*5, F1[i], i, 1, B); for(let i=0;i<6;i++) seaStall(A, 6, -6 - i*6, F1[(i + 3) % 8], i + 1, -1, B);
      wander({x:[-1.6, 3.4], z:[-44, 8], y:0}, 9); wander({x:[8.6, 13.6], z:[-50, 14], y:0}, 3); if(!B) for(let i=0;i<14;i++){ add(ubox(.7, .4, .5), std(pick(['#e8e2d4', '#2b7fb8', '#d8573f']), .6), 12.6 + rand(-.6, .6), .2 + (i % 3)*.4, 8 - Math.floor(i/3)*9, K.LR, true); }
      for(const [x, z, w, h] of [[-26, 26, 18, 14], [-10, 32, 14, 18], [8, 36, 14, 12], [-28, -66, 20, 22], [-8, -76, 16, 28], [10, -80, 14, 18]]) building({x, z, w, d:12, h, ry:z > 0 ? Math.PI : 0, style:pick(['tile', 'concrete']), clutter:true});
      W.island(150, -40, 60, 26, '#5b7a5a'); W.island(190, 80, 80, 34, '#64815f'); W.houses(Array.from({length:60}, (_, i) => [106 + (i % 3)*9, (i % 3)*4 - 1, -84 + i*2.7, 6, rand(3, 9), 5, 0, pick(['#e8e3d8', '#d9cdbd', '#cfd8dd'])]));
      if(!B){ add(box(140, 2, 7), std('#c9ced1', .5), 86, 13, -96, K.LR, true); for(const x of [26, 50, 122]) add(box(3, 16, 5), std('#b9bfc3', .6), x, 5, -96, K.LR, true); for(let i=0;i<24;i++) add(box(.3, .4, .3), std('#d8392c', .5), 18 + i*6, 14.2, -92.6); }
      /* upstairs */
      const U = UP; floorPBR(20, 14, U, 0, 0, 'wood', 1.6, {color:'#c89b68'}); add(box(20, .1, 14), B ? B.pale('#f4f1ea') : std('#f4f1ea', .7), U, 3.2, 0).userData.ceiling = true; for(const s of [-1, 1]) add(box(.2, 3.2, 14), PLASTER, U + s*10, 1.6, 0, K.LR, true); add(box(20, 3.2, .2), PLASTER, U, 1.6, 7, K.LR, true); add(box(20, .7, .2), PLASTER, U, .35, -7, K.LR, true); add(box(20, 2.4, .05), GLASS, U, 1.9, -7); for(let x=-10;x<=10;x+=2.5) add(box(.12, 2.5, .14), WHITE, U + x, 1.95, -7, K.LR, true);
      const w2 = add(plane(500, 240), new THREE.MeshStandardMaterial({color:'#3a7486', roughness:.1, metalness:.3, normalMap:PBR('water', 7).normalMap}), U, -7.4, -130); w2.rotation.x = -Math.PI/2; w2.userData.noOcc = true; for(let i=0;i<5;i++) W.boat(U - 26 + i*13, -20 - (i % 2)*9, rand(1, 2), {y:-7.4, len:12}); W.island(U - 60, -190, 90, 40, '#6a876a'); W.island(U + 70, -200, 90, 32, '#64815f');
      A.tables = []; for(let i=0;i<6;i++){ const x = U - 6.6 + (i % 3)*6.4, z = -4 + (i > 2 ? 5.4 : 0); add(ubox(2.2, .07, 1), PBR('wood', 1.2, {color:'#a9743f'}), x, .74, z, K.LR, true); for(const a of [-.95, .95]) add(box(.08, .72, .8), DARK, x + a, .36, z); for(const a of [-.6, .6]) for(const b of [-.85, .85]){ add(ubox(.44, .06, .42), std('#4b5a68', .6), x + a, .45, z + b, K.LR, true); add(box(.05, .42, .05), DARK, x + a, .22, z + b); add(ubox(.44, .46, .05), std('#4b5a68', .6), x + a, .75, z + b*1.24, K.LR, true); } if(i !== 1){ A.rects.push([x - 1.2, x + 1.2, z - 1.1, z + 1.1]); if(i % 2 === 0) for(const b of [-.85, .85]){ const p = idlePerson(x - .6, 0, z + b, b > 0 ? Math.PI : 0, null); p.userData.pose = 'sitEat'; } } A.tables.push([x, z]); W.sashimi(x, .78, z, i % 2 === 0); }
      if(B) B.dining(U, A.tables);
      const [tx, tz] = A.tables[1]; A.rects.push([tx - 1.2, tx + 1.2, tz - 1.1, tz + .55]); A.waiter = idlePerson(U + 1.8, 0, .8, Math.PI, {top:'#2b3a55', apron:'#c62828', bottom:'#1b2230', hair:HAIRS[1], skin:SKINS[1], hairStyle:'bun', fem:true, height:1.62}); for(let i=0;i<4;i++) add(box(2, .04, .3), glowC('#fff3dc', 1.4), U - 6 + i*4, 3.13, 0);
      face(signCanvas(768, 512, '#fffdf4', [['상차림비 1인 6,000', 66, '#c62828', 120], ['매운탕 10,000', 60, '#222', 220], ['공깃밥 1,000', 60, '#222', 310], ['席代（野菜・おかず）は別です', 36, '#555', 420]]), 2.7, 1.8, U - 4, 1.9, 6.88, Math.PI);
    },
    spawn(){ S.lvl = 'G'; wipe('jg'); return {pos:V(1, 0, 11), face:V(0, 0, -1), suitcase:false, pose:'free'}; },
    ceil(){ return player.position.x > 100 ? 3 : 60; },
    objective(){ const s = S.wk; return player.position.x > 100 ? (s.jgEat ? '店の人に会計のあいさつをして、外へ' : '窓ぎわの席に座って注文する') : !s.jgFish ? '市場の店で、値段を聞いて刺身を買う' : !s.jgEat ? '「2층 식당」の入口から2階へ' : '海沿いの道から、甘川文化村へ行く'; },
    target(){ const s = S.wk; return player.position.x > 100 ? (s.jgEat ? [UP - 8.4, 0, 5] : [UP - .2, 0, -2.4]) : !s.jgFish ? [-1.7, 0, -4] : !s.jgEat ? [-11.4, 0, -40] : [1, 0, -47]; },
    bounds(p){ return p.x > 100 ? [UP - 9.6, UP + 9.6, -6.6, 6.6] : [p.z < -37.5 ? -12.4 : -5.4, 14, -48.5, 13]; },
    go(x, z, f, ko, ja){ const A = this; S.ui = 'ride'; refreshHUD(); fade(true); setTimeout(() => { if(K.LEVEL !== A) return; player.userData.pose = 'free'; A.seated = false; player.position.set(x, 0, z); facing.set(f[0], 0, f[1]); wantFace.copy(facing); cam.yaw = Math.atan2(-f[0], -f[1]); K.buddyPlace(); fade(false); S.ui = null; refreshHUD(); toast(ko, ja, 2200); }, 600); },
    spots(){ const s = () => S.wk, up = () => player.position.x > 100; return [
      {x:-1.7, z:-4, r:1.7, label:'광어の店で話す', sub:'광어수산', run:() => openDialog('wkFish')},
      W.sign(-3.2, 3.8, ['오늘의 시세'], '「시세」は時価のこと。値札がない店では、かならず聞いてから。', {look:[-4, 2.5], r:1.5}),
      {x:-11.4, z:-40, r:1.8, label:'2階の食堂に上がる', sub:'2층 식당', when:() => !up(), run:() => { if(!s().jgFish){ W.nag('회 먼저 사세요', '1階で刺身を買ってから上がるしくみです'); return; } learn(L('2층 식당')); this.go(UP - 8, 4.6, [1, -.6], '2층 식당', '窓の下に漁港が見える食堂'); }},
      {x:UP - .2, z:-2.4, r:1.6, label:'席に座る', sub:'앉기', when:() => up() && !s().jgEat, run:() => { const [x, z] = this.tables[1]; W.sit(x - .6, z + .85, [0, -1]); openDialog('wkUp', [UP + 1.8, .8]); }},
      {x:UP - 8.4, z:5, r:1.7, label:'外に出る', sub:'나가는 곳', when:() => up() && s().jgEat, run:() => this.go(-10.6, -40, [1, 0], '잘 먹었습니다!', 'ごちそうさま。次は甘川文化村へ')},
      {x:1, z:-47, r:2, label:'甘川文化村へ行く', sub:'감천문화마을', run:() => { if(!s().jgEat){ W.nag('밥 먼저!', '先に2階で刺身を食べよう'); return; } chapterClear('gamcheon'); }}
    ]; },
    update(dt, t){ W.seaTick(this, dt); W.bob(this.boats, t); if(!this.hi && !S.ui && player.position.x < 100 && player.position.z < 3){ this.hi = true; both(L('싱싱해요! 구경하고 가세요!')); } },
    map(){ return player.position.x > 100 ? {label:'2階食堂', x0:UP - 11, x1:UP + 11, z0:-9, z1:8, blocks:this.tables.map(([x, z]) => [x - 1.1, x + 1.1, z - .5, z + .5]), pois:[[UP - .2, -4, '席', '#c62828', '窓ぎわの席'], [UP - 8.4, 6, '出', '#5b6575', '出口']]} : {label:'チャガルチ市場', x0:-16, x1:24, z0:-50, z1:14, blocks:[[-16, -13, -48, 4], [-5.2, -2.6, -36, -2], [4.7, 7.3, -38, -4]], stripes:[[15.4, 24, -50, 14, '#5fa0b4']], pois:[[-3.9, -4, '魚', '#1b5c9a', '광어の店'], [-13, -40, '2F', '#c62828', '2階食堂'], [1, -47, '村', '#d98a3a', '甘川文化村へ']]}; }
  };
  W.sashimi = (x, y, z, full) => { const g = new THREE.Group(); g.position.set(x, y, z); K.LR.add(g); if(!full) return g; add(new THREE.CylinderGeometry(.3, .26, .03, 28), WHITE, 0, .015, 0, g, true).scale.x = 1.5; const m = std('#fbeee6', .3), m2 = std('#f4c9bb', .3); for(let i=0;i<26;i++){ const s = add(box(.09, .012, .05), i % 5 ? m : m2, -.33 + (i % 9)*.082, .05, -.14 + Math.floor(i/9)*.13, g, true); s.rotation.set(.35, .15, 0); } for(const [a, c] of [[-.75, '#c0281c'], [.72, '#4c8a3a'], [.9, '#e8b04a']]){ add(new THREE.CylinderGeometry(.09, .07, .05, 18), WHITE, a, .025, .2, g, true); add(new THREE.CylinderGeometry(.075, .075, .02, 16), std(c, .35), a, .05, .2, g); } return g; };
  Object.assign(DLG, {
    wkFish:{who:'광어수산の店主', look:[-5.2, -4], color:'#c62828', start:() => S.wk.jgFish ? 'f8' : 'f1', nodes:{
      f1:{npc:L('싱싱해요! 구경하고 가세요!'), choices:() => [{...L('이건 뭐예요?'), act:() => { S.wk.jgWhat = true; }, next:'f2'}, {...L('이거 한 접시에 얼마예요?'), act:() => { S.wk.jgAsked = true; }, next:'f3'}, {...L('작은 걸로 주세요.'), act:() => ({fail:'wkPrice', after:() => openDialog('wkFish')})}]},
      f2:{npc:L('이건 광어예요.'), choices:[{...L('이거 한 접시에 얼마예요?'), act:() => { S.wk.jgAsked = true; }, next:'f3'}]},
      f3:{npc:L('작은 거 삼만 원, 큰 거 오만 원이에요.'), choices:[{...L('조금만 깎아 주세요.'), act:() => { S.wk.jgBonus = true; }, next:'f4'}, {...L('작은 걸로 주세요.'), next:'f5'}]},
      f4:{npc:L('아이고, 멍게 하나 더 넣어 줄게요.'), choices:[{...L('작은 걸로 주세요.'), next:'f5'}]},
      f5:{npc:{ko:'네, 알겠습니다.', kana:'ネ、アルゲッスムニダ', ja:'はい、かしこまりました。'}, choices:[{...L('여기서 먹고 갈 수 있어요?'), act:() => { S.wk.jgFish = true; toast('광어회 GET', `ヒラメの刺身（小）· ₩30,000（カード）${S.wk.jgBonus ? ' · ホヤのおまけつき' : ''}`, 2400); }, next:'f8'}]},
      f8:{npc:L('이 층에 올라가서 드시면 돼요.'), end:true}
    }},
    wkUp:{who:'2階食堂の店員', look:[UP + 1.8, .8], color:'#2b3a55', start:() => 'u1', nodes:{
      u1:{npc:L('상차림비는 따로 있어요.'), choices:[{...L('상차림비가 뭐예요?'), act:() => { S.wk.jgFee = true; }, next:'u2'}, {ko:'네, 알겠어요.', kana:'ネ、アルゲッソヨ', ja:'はい、わかりました。', next:'u3'}]},
      u2:{npc:L('쌈하고 반찬, 자리값이에요.'), choices:[{ko:'네, 알겠어요.', kana:'ネ、アルゲッソヨ', ja:'はい、わかりました。', next:'u3'}]},
      u3:{npc:L('매운탕도 끓여 드릴까요?'), choices:[{...L('네, 안 맵게 해 주세요.'), next:'u4'}, {ko:'아니요, 괜찮아요.', kana:'アニヨ、クェンチャナヨ', ja:'いいえ、大丈夫です。', next:'u4'}]},
      u4:{npc:L('초장에 찍어 드세요.'), choices:[{...L('정말 맛있어요!'), end:true, after:() => { const A = K.LEVEL, [x, z] = A.tables[1]; S.wk.jgEat = true; W.sashimi(x, .78, z, true); player.userData.pose = 'sitEat'; stampSnd(); toast('냠냠', 'コリコリのヒラメ！ サンチュに包んで、ニンニクといっしょに', 3200); setTimeout(() => { if(K.LEVEL !== A) return; W.stand(UP - .2, -2.2); refreshHUD(); }, 3600); }}]}
    }}
  });

  /* ---------- Gamcheon: a bowl of small pastel houses, stairs and alleys ---------- */
  W.miss('wkAlley', {title:'住んでいる人の家の前でさわいだ', who:'村の住民', ko:'남의 집 문 앞이에요. 조금만 조용히 해 주세요.', tip:'甘川文化村は観光用のセットではなく、人が暮らす町。門の前で大声を出したり、中をのぞいたりしないように。'});
  const PASTEL = ['#8fc6d8', '#f3c6a5', '#f4e3a1', '#b9dcb0', '#e9a9a0', '#c5b6dd', '#f6f0e2', '#7fb6cf', '#f0b7c4', '#a8d3c8'];
  LEVELS.gamcheon = {
    name:'釜山 甘川文化村', env:'sunset', amb:'river', closeCam:3.2, day:5,
    introCam:{pos:V(-2, 12, 8), look:V(40, -8, -40)},
    intro:{eyebrow:'5日目 · 감천문화마을 · 夕方', title:'パステル色の坂の町で、星の王子さまをさがそう', text:'山の斜面に小さな家がびっしり並ぶ甘川文化村（カムチョンムナマウル）。戦争のときに避難してきた人たちが暮らしはじめた町です。いちばん高い展望場所に、町をながめる星の王子さまとキツネの像があります。住んでいる人がいるので、静かに歩きましょう。', goal:'路地の階段をのぼって、星の王子さまのとなりで写真を撮る'},
    quests:[{id:'wk_gc_ask', title:'星の王子さまの場所をたずねる', hint:'店の前の人に', done:done('gcAsk')}, {id:'wk_gc_sign', title:'住民からのお願いを読む', hint:'道の左の案内板', done:done('gcSign')}, {id:'wk_gc_quiet', title:'さわがずに歩く', hint:'門の前は静かに', done:() => !!S.wk.gcPhoto && !S.fails.includes('wkAlley')}],
    build(){ K.rebuilt(12, B => this.lay(B)); },
    lay(B){   // B: the kit of the rebuilt place, or null
      const A = this; A.rects = []; A.circles = [];
      floorPBR(6.4, 52, 0, 0, -18, 'pavers', 1.5, {color:'#cbbfae'}); boxPBR(.35, 7, 52, 3.4, -2.5, -18, 'sago', 1.6, {}, K.LR, true); for(let z=8;z>=-43;z-=1.7) add(box(.06, .9, .06), std('#e9e4d6', .6), 3.35, 1.4, z, K.LR); add(box(.08, .07, 52), std('#7fb6cf', .5), 3.35, 1.85, -18);
      /* the bowl: this side falls away below the rail, the far side climbs in terraces */
      const list = [], step = (x0, y0, ry, n, rows, dx, dy, z0, dz, w) => { for(let r=0;r<rows;r++) for(let i=0;i<n;i++) if(Math.random() < .93) list.push([x0 + r*dx + rand(-.6, .6) + Math.pow((i - n/2)/n, 2)*-26*Math.sign(dx), y0 + r*dy + rand(-.3, .3), z0 - i*dz + (r % 2)*dz/2, w*rand(.8, 1.05), rand(2.7, 5.4), dz*rand(.76, .92), ry, pick(PASTEL)]); };
      step(9, -5.4, Math.PI/2, 17, 6, 6.2, -3.4, 24, 5.4, 5); step(58, -23, -Math.PI/2, 22, 10, 6.4, 4.3, 44, 6, 5.4); if(B) B.village(list, -1); else W.houses(list);
      const slope = (x0, y0, x1, y1, c) => { const len = Math.hypot(x1 - x0, y1 - y0), m = add(ubox(len, 1, 220), PBR('concrete', 4, {color:c}), (x0 + x1)/2, (y0 + y1)/2 - 1, -26); m.rotation.z = Math.atan2(y1 - y0, x1 - x0); m.userData.noOcc = true; }; slope(3.2, -4.8, 46, -26, '#a8a294'); slope(46, -26.5, 128, 26, '#a29f8c');
      for(const m of [W.island(176, -10, 90, 78, '#5d7d55'), W.island(150, -130, 90, 60, '#668660'), W.island(140, 120, 90, 62, '#5d7d55')]) if(B) m.position.y -= 17; const sea = add(plane(600, 300), std('#6f9fb0', .15, .4), 40, -27, -330); sea.rotation.x = -Math.PI/2; sea.userData.noOcc = true; for(let i=0;i<8;i++) add(box(rand(8, 18), rand(1.5, 4), 5), std(pick(['#d8573f', '#3a6fa8', '#e8e6e0']), .6), -30 + i*16, -25, -200 - rand(0, 50));
      /* houses along the lane, climbing behind each other */
      for(let i=0;i<8;i++){ const z = 5 - i*6.1; if(B){ B.lane(-6.2, 0, z, 5.4, 5.6, 3.4 + i*7 % 5*.55, i); B.lane(-12.6, 3.6, z + 2, 5.4, 5.6, 3.4 + i*3 % 5*.5, i + 11); B.lane(-19, 7.6, z - 1, 5.6, 5.6, 3.2 + i*2 % 5*.4, i + 24); continue; } W.hillHouse(-6.2, 0, z, 5.6, 5.4, rand(2.8, 5.6), PASTEL[(i*3) % 10], Math.PI/2, {lit:true}); W.hillHouse(-12.6, 3.6, z + 2, 5.6, 5.4, rand(3, 5.6), PASTEL[(i*3 + 4) % 10], Math.PI/2, {lit:true}); W.hillHouse(-19, 7.6, z - 1, 5.6, 5.6, rand(3, 5), PASTEL[(i*3 + 7) % 10], Math.PI/2); }
      face(signCanvas(1024, 220, '#f6f0e2', [['감천문화마을', 130, '#2f6f86', 148]]), 3.6, .78, B ? -3.06 : -3.36, 2.7, 5, Math.PI/2); if(B){ B.street(); B.lookout(); } const bird = ['#e9a9a0', '#f4e3a1', '#8fc6d8']; if(!B) for(let i=0;i<12;i++){ const f = add(box(.5, .22, .05), std(bird[i % 3], .6), -3.36, 1.4 + Math.sin(i)*.5, -7.4 - i*.42); f.rotation.set(0, Math.PI/2, Math.sin(i*2)*.4); add(new THREE.ConeGeometry(.12, .2, 3), std('#f6f0e2', .6), -3.33, f.position.y, f.position.z - .3).rotation.set(Math.PI/2, 0, 0); }
      noticeBoard(A, -2.7, 1.2, Math.PI/2, signCanvas(640, 400, '#fffdf4', [['주민이 살고 있어요.', 58, '#2f6f86', 140], ['조용히 해 주세요.', 58, '#2f6f86', 220], ['Please be quiet · 静かに', 34, '#666', 310]]), 1.5, .94);
      for(const z of B ? [-3, -30] : [-3, -13, -30]) planter(-2.7, z, .8, .7, pick(['#e07aa0', '#f2c14e'])); for(const z of [-6, -22, -38]){ lampPost(2.9, z, Math.PI, {h:3.6, arm:.6}); A.circles.push([2.9, z, .2]); }
      add(box(.1, 2, 1.2), std('#2f7d6b', .5), -3.34, 1, -26, K.LR, true); add(box(.2, .2, 1.5), std('#c9705a', .6), -3.3, 2.1, -26, K.LR, true);
      A.shop = idlePerson(-2.4, 0, -13, Math.PI/2, {top:'#7fb6cf', apron:'#f6f0e2', bottom:'#33383f', hair:HAIRS[0], skin:SKINS[1], hairStyle:'bob', fem:true, height:1.6}); wander({x:[-1.8, 2.4], z:[-36, 4], y:0}, 7);
      /* stairs up to the lookout, painted risers */
      for(let i=0;i<20;i++){ add(ubox(3, .3, .52), PBR('granite', 1.4, {color:'#d9d2c4'}), 0, .15 + i*.25, -43.6 - i*.5, K.LR, true).userData.noOcc = true; add(box(3, .22, .02), std(PASTEL[i % 10], .6), 0, .14 + i*.25, -43.33 - i*.5); add(ubox(3, .25*i + .1, .5), PBR('concrete', 2), 0, .12*i - .1, -43.6 - i*.5).userData.noOcc = true; }
      for(const s of [-1, 1]){ const h = W.hillHouse(s*4.6 - (s > 0 ? 0 : .2), s > 0 ? 0 : 2, -49, 5.6, 9, s > 0 ? 3 : 4.4, PASTEL[s > 0 ? 4 : 1], 0); } boxPBR(11, 6, 9, 1, 2, -58, 'sago', 2, {}, K.LR, true); floorPBR(11, 9, 1, 5.02, -58, 'wood', 1.4, {color:'#b98d5c'}); if(!B) for(const [w, x, z, ry] of [[9, 6.4, -58, Math.PI/2], [11, 1, -62.4, 0]]){ const r = add(box(w, .08, .08), WHITE, x, 6, z); r.rotation.y = ry; const r2 = add(box(w, .06, .06), WHITE, x, 5.5, z); r2.rotation.y = ry; }
      W.littlePrince(5.7, 5, -57.4); for(const [x, z] of [[-3.4, -61], [-3.4, -55.6]]) tree(x, z, {h:5, kind:'pine'}).position.y = 5;
    },
    spawn(){ S.lvl = 'G'; wipe('gc'); return {pos:V(.6, 0, 5.4), face:V(0, 0, -1), suitcase:false, pose:'free'}; },
    ceil(){ return 60; },
    floorY(x, z){ return z > -43.3 ? 0 : z < -53.3 ? 5 : (-43.3 - z)*.5; },
    objective(){ return S.wk.gcPhoto ? '夕日の町をながめて、宿へ帰る' : player.position.z < -52 ? '星の王子さまのとなりで写真を撮る' : '坂道の奥の階段をのぼる'; },
    target(){ return S.wk.gcPhoto ? [-1.6, 5, -57] : player.position.z < -43 ? [4.6, player.position.y, -57.4] : [0, 0, -44.8]; },
    bounds(p){ return p.z > -42.9 ? [-2.9, 3, -44, 7] : p.z > -53.4 ? [-1.3, 1.3, -54.4, -42] : [-3.6, 5.6, -61.8, -53]; },
    spots(){ const s = () => S.wk; return [
      W.sign(-1.9, 1.2, ['주민이 살고 있어요. 조용히 해 주세요.', '감천문화마을'], '「주민」は住民。見学できる時間も決まっているので、夕方までに回ろう。', {look:[-2.7, 1.2], run:() => { s().gcSign = true; }}),
      {x:-1.5, z:-13, r:1.6, label:'店の人に聞く', sub:'길 묻기', run:() => openDialog('wkWay')},
      {x:-2.4, z:-26, r:1.4, label:'門の前で動画を撮る', sub:'동영상', run:() => fail('wkAlley')},
      {x:4.6, z:-57.4, r:1.7, label:'王子さまのとなりで写真', sub:'어린 왕자', when:() => !s().gcPhoto, run:() => { snapPhoto({face:[-.86, .5], dist:3.4, pitch:.12, key:'gamcheon', caption:'부산 · 감천문화마을', title:'星の王子さまと、坂の町', note:'王子さまとキツネは、町をながめて座っています。', done:() => { s().gcPhoto = true; }}); player.position.y = 5; }},
      {x:-1.6, z:-57, r:2, label:'宿へ帰る（1日の終わり）', sub:'숙소', when:() => !!s().gcPhoto, run:() => tripFinale(5)}
    ]; },
    update(){},
    map(){ return {label:'甘川文化村', x0:-12, x1:14, z0:-64, z1:8, blocks:[[-9, -3.4, -40, 8]], stripes:[[-1.5, 1.5, -53, -43, '#d9d2c4']], pois:[[-2.4, -13, '店', '#2f6f86', '店の人'], [0, -48, '階', '#c98a1a', '階段'], [5.6, -57.4, '★', '#e07a3a', '星の王子さま']]}; }
  };
  W.littlePrince = (x, y, z) => { const g = new THREE.Group(); g.position.set(x, y + .62, z); g.rotation.y = Math.PI/2; K.LR.add(g); const coat = std('#5fa68a', .5), hair = std('#e9c14c', .55), skin = std('#f2d4ba', .6), scarf = std('#f0c33e', .6), fox = std('#d9762c', .6), w = std('#f7f2e8', .6);
    boxPBR(.6, .62, 3.2, 0, -.31, 0, 'granite', 1, {color:'#d9d2c4'}, g, true).rotation.y = Math.PI/2; const b = add(new THREE.CylinderGeometry(.13, .24, .56, 18), coat, 0, .3, 0, g, true); add(new THREE.SphereGeometry(.19, 20, 14), skin, 0, .74, .01, g, true); const h = add(new THREE.SphereGeometry(.215, 20, 14, 0, 7, 0, 1.75), hair, 0, .77, -.025, g, true); h.rotation.x = -.35; for(let i=0;i<9;i++){ const a = i/9*6.3; add(new THREE.ConeGeometry(.06, .16, 6), hair, Math.cos(a)*.13, .92, Math.sin(a)*.13 - .03, g, true).rotation.set(Math.sin(a)*.7, 0, -Math.cos(a)*.7); } add(new THREE.TorusGeometry(.13, .045, 8, 18), scarf, 0, .57, 0, g, true).rotation.x = Math.PI/2; const tail = add(ubox(.09, .5, .04), scarf, .16, .62, -.26, g, true); tail.rotation.set(1.15, .3, 0); for(const s of [-1, 1]){ add(new THREE.CapsuleGeometry(.055, .3, 4, 10), coat, s*.2, .32, .06, g, true).rotation.z = s*.25; add(new THREE.CapsuleGeometry(.065, .36, 4, 10), coat, s*.09, .07, .24, g, true).rotation.x = Math.PI/2; add(new THREE.CapsuleGeometry(.055, .22, 4, 8), std('#6b4a32', .6), s*.09, -.12, .45, g, true); }
    const f = new THREE.Group(); f.position.set(-.85, 0, 0); g.add(f); const fb = add(new THREE.SphereGeometry(.17, 16, 12), fox, 0, .22, 0, f, true); fb.scale.set(.8, 1.25, 1); add(new THREE.SphereGeometry(.11, 16, 12), fox, 0, .5, .06, f, true); add(new THREE.ConeGeometry(.06, .14, 10), w, 0, .48, .19, f, true).rotation.x = Math.PI/2; for(const s of [-1, 1]) add(new THREE.ConeGeometry(.045, .15, 8), fox, s*.065, .63, .04, f, true); const t = add(new THREE.CapsuleGeometry(.075, .3, 5, 10), fox, .05, .12, -.28, f, true); t.rotation.x = 1.2; add(new THREE.SphereGeometry(.07, 10, 8), w, .05, .19, -.46, f, true); return g; };
  Object.assign(DLG, { wkWay:{who:'店の人', look:[-2.4, -13], color:'#2f6f86', start:() => 'w1', nodes:{ w1:{npc:{ko:'안녕하세요', kana:'アンニョンハセヨ', ja:'こんにちは。'}, choices:[{...L('어린 왕자는 어디에 있어요?'), act:() => { S.wk.gcAsk = true; }, next:'w2'}]}, w2:{npc:L('저 골목으로 쭉 올라가세요.'), choices:[{...L('감사합니다.'), end:true}]} }} });
}
