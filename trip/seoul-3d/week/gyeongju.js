// Day 4: Seoul station → KTX → Gyeongju (Daereungwon, Hwangnidan-gil) → Donggung and Wolji at night
export function gyeongjuScenes({K, W, L}){
  const {THREE, V, S, LEVELS, DLG, PANELS, add, box, ubox, plane, face, std, glowC, PBR, floorPBR, boxPBR, canvasTex, signCanvas, signTex, hangSign, shopSign, building, hanokHall, tiledWall, mountain, tree, bench, planter, lampPost, lightPool, glowSprite, wander, idlePerson, grassField, wearHanbok, snapPhoto, showCup, noticeBoard, stallFood, makeSteam,
    openDialog, openPanel, closeUI, fail, toast, say, learn, beepOK, beepNG, chime, stampSnd, chapterClear, tripFinale, goLevel, refreshHUD, fade, readSign, player, suitcase, facing, cam, pick, rand, QS, HAIRS, SKINS, KO, JA, STEEL, CHROME, DARK, BLACK, WHITE, GLASS, GLASS_TINT, DARKGLASS, PLASTER, WOOD_DARK, TILE_GREY} = K;
  const done = k => () => !!S.wk[k];

  /* ---------- Seoul station: the glass hall upstairs (x ≈ 100), the KTX platform below it (x ≈ 0) ---------- */
  W.miss('wkPolice', {title:'「경주」を「경찰서」と言いまちがえた', who:'きっぷ売り場の職員', ko:'경찰서요? 역 앞에 있는데요…', tip:'慶州は「경주（キョンジュ）」、警察署は「경찰서（キョンチャルソ）」。出だしが同じなので、駅の名前は最後まではっきり言おう。'});
  W.miss('wkMokpo', {title:'ちがう行き先のKTXに乗ろうとした', who:'乗務員', ko:'이 열차는 목포행이에요.', tip:'同じホームの反対側に、ちがう行き先の列車が止まることがあります。乗る前に「○○행（○○行き）」を確かめよう。慶州には釜山行き（부산행）が止まります。'});
  W.miss('wkSeat', {title:'ほかの人の席に座った', who:'あとから来た乗客', ko:'저기요, 여기 제 자리인데요.', tip:'KTXは座席指定。きっぷの「8호차 5A」は8号車・5列・A席。列の番号は荷物だなの下に書いてあります。A と D が窓側です。'});
  const board = lit => canvasTex(1536, 560, (g, w, h) => {
    g.fillStyle = '#0b1220'; g.fillRect(0, 0, w, h); g.fillStyle = '#1b4f9c'; g.fillRect(0, 0, w, 84); g.fillStyle = '#fff'; g.font = `800 46px ${KO}`; g.fillText('출발  Departures', 36, 58); g.fillText('09:46', w - 170, 58);
    g.font = `700 32px ${KO}`; g.fillStyle = '#8fb0d8'; ['시각', '행선지', '열차', '타는 곳'].forEach((t, i) => g.fillText(t, [40, 260, 760, 1220][i], 130));
    [['10:00', '부산 (경주 경유)', 'KTX 21', lit ? '4' : '–'], ['10:05', '목포', 'KTX 405', lit ? '5' : '–'], ['10:12', '강릉', 'KTX-이음 811', '–'], ['10:20', '여수엑스포', 'KTX 505', '–'], ['10:28', '포항', 'KTX 231', '–']].forEach((r, i) => { const y = 200 + i*78; if(i % 2) { g.fillStyle = '#111b2e'; g.fillRect(0, y - 52, w, 76); } g.font = `800 50px ${KO}`; r.forEach((t, j) => { g.fillStyle = j === 3 ? '#ffc629' : j === 0 ? '#7be0a0' : '#f4f7fb'; g.fillText(t, [40, 260, 760, 1250][j], y); }); });
  });
  LEVELS.ktx = {
    name:'KTXで慶州へ（ソウル駅）', env:'airport', amb:'hall', closeCam:3.2, day:4,
    introCam:{pos:V(94, 4.4, 13), look:V(101, 4, -9)},
    intro:{eyebrow:'4日目 · 서울역 · 朝', title:'KTXに乗って、慶州へ行こう', text:'ここから地方の旅。ソウル駅でKTXのきっぷを買い、電光掲示板でホームの番号（타는 곳）を確かめます。KTXの改札はなく、そのままホームへ下りて、きっぷに書かれた号車と席に座ります。時刻や番号はゲーム内の設定です。', goal:'8号車 5Aに座って、慶州駅で降りる'},
    quests:[
      {id:'wk_ktx_window', title:'窓口で「경주까지 한 장 주세요」', hint:'券売機ではなく、左の窓口で', done:done('ktxWindow')},
      {id:'wk_ktx_board', title:'電光掲示板でホームを調べる', hint:'きっぷを買ったあと、正面の掲示板へ', done:done('ktxBoard')},
      {id:'wk_ktx_ask', title:'何番ホームか、たずねる', hint:'窓口でもうひとこと', done:done('ktxAsk')}
    ],
    build(){ K.rebuilt(14, B => this.lay(B)); K.rebuilt(15, B => this.roof(B)); },
    roof(B){   // over the platform; B: the parts of photo/rest.js, or null
      const zs = Array.from({length:12}, (_, i) => 14 - i*8); for(const z of zs) this.circles.push([0, z, .28]); if(B){ B.canopy(zs, 4.6, 4.7); B.platform([10, 2, -11, -27, -35, -43], [[0, -18.6, 0], [0, -46.6, 0]]); return; }
      for(let z=14;z>=-74;z-=8){ add(new THREE.CylinderGeometry(.16, .16, 4.4, 12), std('#dfe4e8', .4, .4), 0, 2.2, z, K.LR, true); for(const s of [-1, 1]){ const b = add(box(4.4, .16, .2), std('#dfe4e8', .4, .4), s*2.1, 4.55, z, K.LR, true); b.rotation.z = s*.09; } add(box(5, .05, .2), glowC('#fffbf0', 1.5), 0, 4.3, z + 4); }
      for(const s of [-1, 1]){ const r = add(box(4.9, .1, 94), std('#e8ecee', .5, .3), s*2.35, 4.75, -30, K.LR, true); r.rotation.z = s*.09; r.userData.ceiling = true; }
    },
    lay(B){   // B: the parts of photo/hall.js, or null
      const A = this; A.rects = []; A.circles = [];
      /* the hall: granite floor, a glass wall under steel trusses, the departure board */
      if(B) for(const [w, d, x, z] of [[12.3, 28, 92.15, 2], [12.3, 28, 107.85, 2], [3.4, 20.4, 100, 5.8]]) floorPBR(w, d, x, 0, z, 'granite', 2.4, {refl:.24}); else floorPBR(28, 28, 100, 0, 2, 'granite', 2.4, {refl:.24});
      const gl = add(box(28, 10, .1), GLASS_TINT, 100, 5, -11.4); gl.userData.noOcc = true;
      for(let x=86;x<=114;x+=3.5){ add(box(.18, 10, .3), WHITE, x, 5, -11.3, K.LR, true); if(B) continue; for(let i=0;i<4;i++){ const t = add(box(.1, .1, 7.2), WHITE, x, 9.4 + (i % 2)*.6, -8 + i*7); t.rotation.x = (i % 2 ? 1 : -1)*.08; } add(box(.14, .14, 28), WHITE, x, 10.4, 2); add(box(.14, .14, 28), WHITE, x, 9.3, 2); }
      for(const y of [2.6, 5.2, 7.8]) add(box(28, .1, .16), WHITE, 100, y, -11.3);
      const roof = add(plane(28, 28), new THREE.MeshStandardMaterial({color:'#f4f6f7', roughness:.8, emissive:'#e8eef2', emissiveIntensity:.35}), 100, B ? 11.6 : 10.6, 2); if(B) B.vault(86, 114, -12, 16, 9.4, 3.5, 1.3); roof.rotation.x = Math.PI/2; roof.userData.ceiling = true;
      for(let i=0;i<4;i++) for(const x of [92, 100, 108]) add(box(4, .06, .5), glowC('#fffaf0', 1.6), x, 9.2, -6 + i*6);
      const wall = B ? B.clad('stone') : PBR('tile', 1.6, {color:'#e6e8ea', ns:.3}); for(const s of [-1, 1]) add(ubox(.3, 10, 28), wall, 100 + s*14.1, 5, 2, K.LR, true); add(ubox(28, 10, .3), wall, 100, 5, 16.1, K.LR, true);
      for(const [x, z, w, h, st] of [[84, -60, 16, 34, 'glass'], [102, -72, 22, 46, 'concrete'], [122, -58, 15, 30, 'tile'], [66, -74, 18, 26, 'concrete']]) building({x, z, w, d:12, h, style:st, clutter:false});
      floorPBR(120, 60, 100, -.1, -42, 'pavers', 3, {color:'#c9c4ba'});
      A.boardTex = [board(false), board(true)]; A.board = face(A.boardTex[S.wk.ktxTicket ? 1 : 0], 11, 4, 100, 6.2, -10.6); add(box(11.4, 4.4, .3), std('#1c2430', .5, .4), 100, 6.2, -10.8, K.LR, true);
      // ticket windows (left)
      if(B) B.counter(88.4, 2, Math.PI/2, 10, '#1b4f9c', {d:1, screens:4, shift:.7}); else{ add(box(1.1, 1.05, 10), std('#1b4f9c', .45), 88.4, .52, 2, K.LR, true); add(box(1.2, .06, 10.2), PBR('granite', 1.2), 88.4, 1.08, 2); } add(box(.05, 1.3, 10), GLASS, 88.6, 1.8, 2); add(box(.9, .9, 10.2), std('#1b4f9c', .5), 88.3, 3.0, 2, K.LR, true);
      face(signCanvas(1536, 128, '#1b4f9c', [['승차권 사는 곳   Tickets   きっぷ売り場', 74, '#fff', 88]]), 9.6, .8, 88.78, 3.0, 2, Math.PI/2);
      A.clerk = idlePerson(87.4, 0, 1.4, Math.PI/2, {top:'#23395d', bottom:'#1b2230', hair:HAIRS[0], skin:SKINS[0], hairStyle:'bun', fem:true, height:1.64, lanyard:true}); idlePerson(87.4, 0, 4.6, Math.PI/2, {top:'#23395d', bottom:'#1b2230', hair:HAIRS[1], skin:SKINS[1], hairStyle:'short', height:1.74, lanyard:true});
      A.rects.push([86, 89.1, -3.2, 7.2]);
      // ticket machines (right)
      for(let i=0;i<4;i++){ const z = -2.6 + i*1.7; if(B){ B.kiosk(112.6, z, -Math.PI/2, '#1b4f9c', 1.85); continue; } add(box(.8, 1.9, 1.0), std('#e9edf1', .35, .2), 112.6, .95, z, K.LR, true); add(box(.82, .3, 1.02), std('#1b4f9c', .45), 112.6, 1.86, z); const s = add(plane(.72, .62), glowC('#cfe4ff', 1.2), 112.18, 1.35, z); s.rotation.set(0, -Math.PI/2, 0); face(signCanvas(256, 200, '#f4f8ff', [['승차권', 58, '#1b4f9c', 76], ['발매', 58, '#1b4f9c', 146]]), .66, .5, 112.17, 1.36, z, -Math.PI/2); }
      face(signCanvas(1024, 160, '#0f3d80', [['승차권 발매기', 88, '#fff', 88], ['Ticket machines · 券売機', 36, '#cfe0ff', 140]]), 5.6, .88, 113.8, 3.1, 0, -Math.PI/2); A.rects.push([111.8, 114, -3.4, 3.4]);
      // waiting seats, a bakery stand, planters
      if(B) B.seats([5, 7.6].map(z => [98.3, z, 0, 6, '#2f5f95'])); for(const z of [5, 7.6]) for(let i=0;i<6;i++){ if(!B){ add(box(.55, .08, .5), std('#8aa0b4', .4, .5), 96.6 + i*.68, .45, z, K.LR, true); add(box(.55, .5, .06), std('#8aa0b4', .4, .5), 96.6 + i*.68, .74, z + .25, K.LR, true); } if(Math.random() < .5) idlePerson(96.6 + i*.68, 0, z - .02, Math.PI, null).userData.pose = pick(['sit', 'sitPhone']); }
      A.rects.push([96.2, 100.4, 4.6, 5.5], [96.2, 100.4, 7.2, 8.1]);
      add(box(4.4, 1.1, 1.6), PBR('wood', 1.4, {color:'#a9794a'}), 108, .55, 10.6, K.LR, true); add(box(4.2, .5, 1.3), GLASS, 108, 1.36, 10.6); const bg = new THREE.Group(); bg.position.set(108, 0, 10.6); K.LR.add(bg); stallFood('bread', bg, 1.1, 0, 3.6, 1.0); face(shopSign('호두과자 · 커피', 'WALNUT CAKES & COFFEE', '#6b3f22'), 4.4, .8, 108, 3.0, 9.75, Math.PI); add(box(4.6, .9, 1.7), std('#4b2c18', .6), 108, 3.0, 10.65); for(const s of [-2.1, 2.1]) add(box(.1, 2.6, .1), DARK, 108 + s, 1.8, 10.6); idlePerson(108, 0, 12, Math.PI, {top:'#f2f2f0', apron:'#6b3f22', bottom:'#2b2f36', hair:HAIRS[2], skin:SKINS[1], hairStyle:'bob', fem:true, height:1.62}); A.rects.push([105.6, 110.4, 9.6, 11.6]);
      // the way down
      if(B){ B.stairsDown(100, -4.4, 3.4, 7.6); } else add(box(3.4, .12, 6), std('#2b3138', .5, .4), 100, .01, -7.4); if(!B) for(let i=0;i<9;i++) add(box(3, .03, .34), std('#4a525b', .4, .7), 100, .06 - i*.001, -5 - i*.6); for(const s of [-1, 1]){ add(box(.14, 1, 6), GLASS_TINT, 100 + s*1.7, .55, -7.4); add(box(.2, .08, 6.1), BLACK, 100 + s*1.7, 1.08, -7.4, K.LR, true); A.rects.push([100 + s*1.7 - .15, 100 + s*1.7 + .15, -10.4, -4.4]); }
      hangSign(signTex({bg:'#1b4f9c', ko:'KTX 타는 곳', en:'Platforms 1–14', ja:'KTXのりば', dir:'down'}), 100, 3.1, -4.4, 4.6, 1.15, 9.3);
      wander({x:[90, 111], z:[-3.4, 3.8], y:0}, 9); wander({x:[90, 104], z:[9, 14], y:0}, 4);
      /* the platform: canopy, yellow line, two tracks */
      add(ubox(7.6, 1.2, 96), PBR('granite', 2.2, {color:'#c9cccd'}), 0, -.6, -30, K.LR); for(const s of [-1, 1]){ add(box(.34, .02, 96), std('#e8b512', .6), s*2.9, .012, -30); add(box(.12, .1, 96), WHITE, s*3.76, -.04, -30); }
      floorPBR(90, 260, 0, -1.55, -60, 'concrete', 3, {color:'#8f877a'}); for(const s of [-1, 1]) for(const q of [-.72, .72]) add(box(.08, .16, 260), STEEL, s*5.4 + q, -1.36, -60);
      for(const [z, n] of [[-6, 0], [-30, 1], [-54, 2]]) for(const s of [-1, 1]){ const t = signCanvas(1024, 200, '#1b4f9c', [[s > 0 ? '4   부산행  Busan' : '5   목포행  Mokpo', 100, '#fff', 126]]); const f = hangSign(t, s*1.9, 3.3, z, 2.9, .57, 4.4); f.userData.k = n; }
      face(signCanvas(1024, 320, '#ffffff', [['서울', 150, '#1b2230', 170], ['Seoul · ソウル', 54, '#1b4f9c', 262]]), 2.6, .81, .19, 2.4, -14, Math.PI/2); face(signCanvas(1024, 320, '#ffffff', [['서울', 150, '#1b2230', 170], ['Seoul · ソウル', 54, '#1b4f9c', 262]]), 2.6, .81, -.19, 2.4, -22, -Math.PI/2);
      for(let i=0;i<9;i++){ const s = i % 2 ? 1 : -1; building({x:s*rand(28, 46), z:-100 + i*16, w:14, d:12, h:rand(22, 52), ry:-s*Math.PI/2, style:pick(['glass', 'concrete', 'tile']), clutter:false}); }
      A.trainL = W.ktx(3, {first:7}); A.trainL.position.set(-5.4, -1.28, -68); A.train = W.ktx(3, {first:7}); A.train.position.set(5.4, -1.28, 260); A.trainV = 0; A.came = 0;
      for(let i=0;i<6;i++){ const p = idlePerson(rand(-2.2, 2.2), 0, -8 - i*8 - rand(0, 4), rand(-3, 3), null); p.userData.pose = pick(['phone', null, 'pull']); }
      A.crew = idlePerson(-3.1, 0, -21.6, Math.PI/2, {top:'#23395d', bottom:'#1b2230', hair:HAIRS[1], skin:SKINS[0], hairStyle:'short', height:1.76, cap:'#1b2230', lanyard:true});
      A.down = false;
    },
    spawn(){ S.lvl = 'G'; for(const k of Object.keys(S.wk)) if(k.startsWith('ktx')) delete S.wk[k]; return {pos:V(103, 0, 9), face:V(0, 0, -1), suitcase:true, pose:'pull'}; },
    ceil(){ return player.position.x > 50 ? 8.6 : 4.0; },
    objective(){ const s = S.wk; if(!this.down) return !s.ktxTicket ? '左の窓口か、右の券売機で、慶州行きのきっぷを買う' : !s.ktxBoard ? '正面の電光掲示板で、10:00発のホームを見る' : '「KTX 타는 곳」のエスカレーターで、ホームへ'; return this.came < 2 ? '4番ホームで、釜山行きのKTXを待つ' : '右側（4番）の列車の 8号車に乗る'; },
    target(){ const s = S.wk; if(!this.down) return !s.ktxTicket ? [90.2, 0, 1.4] : !s.ktxBoard ? [103.6, 0, -6.4] : [100, 0, -3.6]; return this.came < 2 ? [1.4, 0, -23.6] : [2.9, 0, -23.7]; },
    bounds(p){ return p.x > 50 ? [86.4, 113.6, -9.8, 15.4] : [-3.4, 3.4, -66, 12]; },
    spots(){ const s = () => S.wk; return [
      {x:90.2, z:1.4, r:1.7, label:'窓口で話す', sub:'승차권 사는 곳', run:() => openDialog('wkTicket')},
      {x:111, z:-.6, r:1.6, label:'券売機を使う', sub:'승차권 발매기', run:() => { if(s().ktxTicket){ W.nag('이미 샀어요', 'きっぷはもう買ってあります'); return; } learn(L('승차권 발매기')); say('승차권 발매기'); openPanel(PANELS.wkMachine); }},
      {x:103.6, z:-6.4, r:2.0, label:'電光掲示板を見る', sub:'전광판', run:() => { if(!s().ktxTicket){ W.nag('표 먼저 사세요', '先にきっぷを買おう'); return; } this.board.material.map = this.boardTex[1]; s().ktxBoard = true; chime(); toast('10:00 부산 · 타는 곳 4', '10時発・釜山行き（慶州に止まる）は 4番ホーム', 3000); }},
      {x:100, z:-3.6, r:1.6, label:'ホームへ下りる', sub:'KTX 타는 곳', when:() => !this.down, run:() => { if(!s().ktxTicket){ W.nag('표 먼저 사세요', '先にきっぷを買おう'); return; } if(!s().ktxBoard){ W.nag('타는 곳이 몇 번이에요?', '先に電光掲示板でホームの番号を見よう'); return; } this.goDown(); }},
      W.sign(0, -14, ['KTX 타는 곳'], '「타는 곳」は「乗るところ」。電車もバスもタクシーも、のりばはこの言葉です。', {look:[.3, -16], when:() => this.down}),
      {x:-2.9, z:-23.7, r:1.5, label:'左の列車に乗る', sub:'5번 · 8호차', when:() => this.down, run:() => fail('wkMokpo')},
      {x:2.6, z:-23.7, r:2.1, label:'8号車に乗る', sub:'4번 · 부산행', when:() => this.came === 2, run:() => { S.ui = 'ride'; beepOK(); toast('승차!', '荷物を持って、5列目の窓側へ', 1600); setTimeout(() => goLevel('ktxRide'), 700); }}
    ]; },
    goDown(){ const A = this; S.ui = 'ride'; refreshHUD(); fade(true); setTimeout(() => { if(K.LEVEL !== A) return; A.down = true; A.wait = 0; player.position.set(0.9, 0, 8); facing.set(0, 0, -1); K.wantFace.set(0, 0, -1); cam.yaw = 0; K.buddyPlace(); fade(false); S.ui = null; refreshHUD(); }, 700); },
    update(dt){
      const T = this.train; if(!this.down) return;
      this.wait += dt;
      if(!this.came && this.wait > 3 && !S.ui){ this.came = 1; chime(); say('부산행 KTX 열차가 들어오고 있습니다.'); const l = L('부산행 KTX 열차가 들어오고 있습니다.'); learn(l); toast(l.ko, l.ja, 3600); }
      if(this.came === 1){ const d = T.position.z + 68, v = Math.min(46, Math.sqrt(Math.max(0, 2*7*d)) + .05); T.position.z = Math.max(-68, T.position.z - v*dt);
        if(d < 150 && !this.back && !S.ui){ this.back = true; const l = L('한 걸음 물러서 주시기 바랍니다.'); say(l.ko); learn(l); toast(l.ko, l.ja, 3000); }
        if(player.position.x > 2.6) player.position.x -= dt*3;
        if(d < .06){ T.position.z = -68; this.came = 2; K.tone([880, 1175], 'sine', .16, .06); toast('4번 · 부산행', '右側にKTXが到着。「8」と書かれた車両へ', 2600); } }
    },
    map(){ return this.down ? {label:'KTXホーム', x0:-9, x1:9, z0:-68, z1:14, blocks:[[-6.9, -3.9, -68, 0], ...(this.came === 2 ? [[3.9, 6.9, -68, 0]] : [])], pois:[[-2.9, -23.7, '5', '#7a7f86', '木浦行き'], [2.9, -23.7, '4', '#1b4f9c', '釜山行き 8号車']]}
      : {label:'ソウル駅', x0:85, x1:115, z0:-12, z1:17, blocks:[[86, 89.1, -3.2, 7.2], [111.8, 114, -3.4, 3.4], [96.2, 100.4, 4.6, 8.1], [105.6, 110.4, 9.6, 11.6]], pois:[[88.4, 1.4, '窓', '#1b4f9c', 'きっぷ売り場'], [112.4, 0, '券', '#0f3d80', '券売機'], [100, -10.6, '時', '#0b1220', '電光掲示板'], [100, -6.6, '下', '#e0a100', 'KTXのりば']]}; }
  };
  const gotTicket = () => { S.wk.ktxTicket = true; toast('승차권 GET', '10:00発 · 8号車 5A（窓側）· カード払い', 2400); refreshHUD(); };
  Object.assign(DLG, {
    wkTicket:{who:'きっぷ売り場の職員', look:[87.4, 1.4], color:'#1b4f9c', start:() => S.wk.ktxTicket ? 't5' : 't1', nodes:{
      t1:{npc:L('어디까지 가세요?'), choices:[
        {...L('경찰서까지 한 장 주세요.'), act:() => ({fail:'wkPolice', after:() => openDialog('wkTicket')})},
        {...L('경주까지 한 장 주세요.'), act:() => { S.wk.ktxWindow = true; }, next:'t2'}]},
      t2:{npc:L('창가 쪽으로 드릴까요, 통로 쪽으로 드릴까요?'), choices:[
        {...L('창가 쪽으로 주세요.'), act:gotTicket, next:'t3'},
        {...L('통로 쪽으로 주세요.'), act:() => { gotTicket(); toast('통로 쪽 매진', '通路側は売り切れ。窓側の5Aになりました', 2600); }, next:'t3'}]},
      t3:{npc:L('열 시 출발, 8호차 5A입니다.'), choices:[
        {...L('몇 번 승강장이에요?'), act:() => { S.wk.ktxAsk = true; }, next:'t4'},
        {...L('감사합니다.'), end:true}]},
      t4:{npc:L('출발 십오 분 전에 전광판에 나와요.'), end:true},
      t5:{npc:L('출발 십오 분 전에 전광판에 나와요.'), end:true}
    }}
  });
  const btn = (ko, o) => ({...L(ko), ...o}), plain = (ko, kana, ja, o) => ({ko, kana, ja, ...o});
  PANELS.wkMachine = {skin:'machine', eyebrow:'KTXの券売機（승차권 발매기）', look:[112.6, -.6], start:'m1', screens:{
    m1:{title:L('도착역을 선택하세요'), sub:'서울 출발 · ソウル駅から', btns:[
      plain('광주송정', 'クァンジュソンジョン', '光州松汀', {fn:() => { beepNG(); W.nag('광주? 경주!', '「광주（光州）」と「경주（慶州）」は別の町。よく見て'); }}), btn('경주', {go:true, to:'m2'}), plain('부산', 'プサン', '釜山', {fn:() => { beepNG(); W.nag('부산은 내일!', '釜山は明日。今日は慶州で降ります'); }}), plain('취소', 'チュィソ', 'やめる', {to:'close', alt:true})]},
    m2:{title:L('경주'), sub:'10:00 출발 · KTX 21', btns:[btn('일반실', {go:true, fn:() => { learn(L('일반실')); return 'm3'; }}), btn('특실', {fn:() => { learn(L('특실')); W.nag('특실은 매진', '特室は売り切れ。普通車にしよう'); }})]},
    m3:{title:L('좌석을 선택하세요'), sub:'8호차 · 8号車', btns:[plain('5A', '', '窓側', {go:true, fn:() => { closeUI(); beepOK(); gotTicket(); }}), plain('5B', '', '売り切れ', {alt:true, fn:() => { W.nag('매진', 'この席は売り切れ'); }})]}
  }};

  /* ---------- in the KTX ---------- */
  LEVELS.ktxRide = {
    name:'KTX · 慶州ゆき', env:'ride', amb:'train', noIntro:true, closeCam:2.4, camDist:2.9, camPitch:.2, day:4,
    quests:[{id:'wk_ktx_seat', title:'まちがえずに 5Aに座る', hint:'荷物だなの下の列番号を見る', done:() => !!S.wk.ktxSat && !S.fails.includes('wkSeat')}, {id:'wk_ktx_check', title:'「여기 5A 맞아요?」と聞く', hint:'5列目のとなりの人に', done:done('ktxCheck')}],
    build(){ const T = this.T = {}; W.ktxCar(T, {led:'부산행 KTX 21  ·  다음 역  경주'}); W.passengers(['5A', '5B', '5C', '7A', '7B'], .62); this.next = idlePerson(.6, 0, W.rowZ(5) - .04, Math.PI, {top:'#8a9a7a', bottom:'#3b4252', hair:HAIRS[0], skin:SKINS[0], hairStyle:'bob', fem:true, height:1.62}); this.next.userData.pose = 'sit';
      W.rideStart(this, {env:'ride', groundY:-1.15, platY:0, color:'#1b4f9c', vmax:64, run:34, stop:'경주', stopType:'stationA', announce:'잠시 후 경주역에 도착하겠습니다.', types:['city', 'tunnel', 'paddy', 'hills', 'stationA'],
        segments:[['city', 'city', 'city', 'city', 'city', 'city', 'tunnel', 'tunnel', 'hills', 'paddy', 'paddy', 'paddy', 'paddy', 'hills', 'tunnel', 'tunnel', 'tunnel', 'hills', 'paddy']],
        events:[[9, () => toast('창밖을 보세요', 'ビルがなくなって、田んぼと山が見えてきた', 2800)]],
        onStop:() => { const l = L('두고 내리는 물건이 없는지 확인해 주시기 바랍니다.'); say(l.ko); learn(l); toast(l.ko, l.ja, 4200); }}); },
    spawn(){ S.lvl = 'G'; return {pos:V(0, 0, 8.4), face:V(0, 0, -1), suitcase:true, pose:'pull'}; },
    ceil(){ return 2.2; }, floorY(){ return 0; }, bounds(){ return [-.34, .34, -10.8, 10.6]; }, rects:[], circles:[],
    canSkip(){ return this.T.phase === 'run'; }, skip(){ W.rideSkip(this); },
    objective(){ const T = this.T; return T.phase === 'wait' ? '列番号を見て、5A（左の窓側）に座る' : T.phase === 'stop' ? '「降りる」を押して、慶州駅へ' : '慶州駅まで約2時間（ゲームでは短縮）。窓の外を見てみよう'; },
    target(){ return this.T.phase === 'wait' ? [-.2, 0, W.rowZ(5)] : null; },
    spots(){ const T = this.T, w = () => T.phase === 'wait'; return [
      {x:-.3, z:W.rowZ(5), r:1.4, label:'5Aに座る', sub:'5열 · 창가', when:w, run:() => { S.wk.ktxSat = true; W.sit(-1.08, W.rowZ(5) - .04); T.phase = 'run'; beepOK(); toast('출발!', 'KTXが動き出した。右下の「スキップ」で先に進めます', 2600); refreshHUD(); }},
      {x:-.3, z:W.rowZ(7), r:.62, label:'この席に座る', sub:'7열 · 창가', when:w, run:() => fail('wkSeat', () => { if(!S.wk.ktxSorry){ S.wk.ktxSorry = true; openDialog('wkSorry'); } })},
      {x:.3, z:W.rowZ(5) + .72, r:1, label:'となりの人に聞く', sub:'여기 5A 맞아요?', when:() => w() && !S.wk.ktxCheck, run:() => openDialog('wkCheck')},
      {obj:player, r:9, label:'慶州駅で降りる', sub:'내리기', when:() => T.phase === 'stop', run:() => { S.wk.ktxOff = true; chapterClear('gyeongju'); }}
    ]; },
    update(dt){ W.rideTick(this, dt); K.actBtn.classList.toggle('pulse', this.T.phase === 'stop'); },
    map(){ return {label:'KTX 8号車', x0:-6, x1:6, z0:-12, z1:12, blocks:[[-1.5, -.4, -10, 10], [.4, 1.5, -10, 10]], pois:[[-1.08, W.rowZ(5), '5A', '#1b4f9c', 'わたしの席']]}; }
  };
  Object.assign(DLG, {
    wkSorry:{who:'あとから来た乗客', look:[.6, W.rowZ(7) + 1], color:'#7a5a3a', start:() => 's1', nodes:{ s1:{npc:L('저기요, 여기 제 자리인데요.'), choices:[{...L('아, 죄송합니다. 제가 잘못 봤어요.'), end:true, after:() => toast('괜찮아요~', '5列目はもう少し前。A が窓側です', 2000)}]} }},
    wkCheck:{who:'となりの席の人', look:[.6, W.rowZ(5)], color:'#5f7d4a', start:() => 'c1', nodes:{ c1:{npc:{ko:'네? 무슨 일이세요?', kana:'ネ？ ムスン ニリセヨ？', ja:'はい？どうしましたか？'}, choices:[{...L('여기 5A 맞아요?'), act:() => { S.wk.ktxCheck = true; }, next:'c2'}]}, c2:{npc:{ko:'네, 맞아요! 감사합니다.', kana:'ネ、マジャヨ！ カムサハムニダ', ja:'はい、合っています！ありがとうございます。'}, end:true} }}
  });

  /* ---------- Gyeongju: grave mounds of Silla, then the lane of low hanok shops ---------- */
  W.miss('wkMound', {title:'古墳にのぼろうとした', who:'管理の職員', ko:'올라가시면 안 돼요! 내려오세요!', tip:'大陵苑のまるい丘は、ぜんぶ新羅時代のお墓（고분）。すそから上はのぼるのも、すべるのも禁止です。道の上から写真を撮ろう。'});
  W.miss('wkNoPhoto', {title:'撮影禁止の場所で写真を撮った', who:'天馬塚の案内員', ko:'안에서는 사진 찍으시면 안 돼요.', tip:'「촬영 금지」は撮影禁止のこと。展示室や古墳の中では、入口の表示を確かめてからカメラを出そう。'});
  const CMC = {x:460, z:0};   // inside Cheonmachong
  const SHOPS = [['황남빵', 'SINCE 1939 · 皇南パン', '#7a2e1f'], ['한복 대여', 'HANBOK RENTAL', '#a23c6a'], ['경주 커피', 'HANOK CAFE', '#4b3a2a'], ['기념품', 'SOUVENIRS', '#2e5f58'], ['쫀드기', 'SNACK', '#b5652a'], ['사진관', 'PHOTO STUDIO', '#3a3f4a'], ['서점', 'BOOKS', '#4a5f3a'], ['찰보리빵', 'BARLEY BREAD', '#8a5a2b']];
  const shopFront = (x, z, s, [ko, en, c], A, B, i) => {   // a low hanok with a glass shop front towards the lane (s: which side of the lane it stands on)
    if(B){ B.shop(x, z, s, [ko, en, c], i); A.rects.push([Math.min(x - s*3.67, x + s*4), Math.max(x - s*3.67, x + s*4), z - 4.7, z + 4.7]); return; }
    const g = hanokHall(x, z, 8.6, 6.4, {ry:-s*Math.PI/2, h:2.7, open:false}); const fx = x - s*3.32, ry = -s*Math.PI/2;
    add(box(.08, 2.1, 6.4), std('#f0d9ae', .7), fx + s*.1, 1.5, z); const warm = add(plane(6.2, 2), glowC('#ffe2b0', .62), fx + s*.02, 1.5, z); warm.rotation.y = ry; warm.userData.noOcc = true;
    for(let i=0;i<4;i++) add(box(.3, rand(.5, 1.2), .9), PBR('wood', 1, {color:pick(['#8a6238', '#b98a55', '#6d4a2c'])}), fx - s*.02, .75, z - 2.4 + i*1.6); add(box(.05, 2.2, 6.4), GLASS, fx - s*.16, 1.5, z);
    for(let i=0;i<=4;i++) add(box(.12, 2.4, .1), WOOD_DARK, fx - s*.18, 1.5, z - 3.2 + i*1.6, K.LR, true);
    const t = canvasTex(1024, 200, (q, w, h) => { q.fillStyle = c; q.fillRect(0, 0, w, h); for(let i=0;i<26;i++){ q.fillStyle = `rgba(0,0,0,${.03 + (i % 3)*.02})`; q.fillRect(0, i*8, w, 3); } q.fillStyle = '#f7ecd2'; q.font = `900 104px ${KO}`; q.textAlign = 'center'; q.fillText(ko, w/2, 116); q.font = `700 36px ${KO}`; q.fillText(en, w/2, 172); });
    face(t, 4.2, .82, fx - s*.3, 2.98, z, ry).material.color.setScalar(1.05); add(box(.12, .92, 4.4), WOOD_DARK, fx - s*.22, 2.98, z, K.LR, true);
    planter(fx - s*.75, z + 3.4, .7, .7, pick(['#e07aa0', '#f2c14e', '#e86a4a'])); A.rects.push([Math.min(fx - s*.35, x + s*4), Math.max(fx - s*.35, x + s*4), z - 4.7, z + 4.7]); return g;
  };
  LEVELS.gyeongju = {
    name:'慶州 大陵苑・皇理団キル', env:'day', amb:'river', closeCam:3.2, day:4,
    introCam:{pos:V(-3, 5.5, 6), look:V(2, 2.5, -40)},
    intro:{eyebrow:'4日目 · 경주 · 昼', title:'古墳の道を歩いて、皇南パンを買おう', text:'慶州（キョンジュ）は、千年つづいた新羅（シルラ）の都。大陵苑（テルンウォン）には、まるい丘のような王や貴族のお墓が20あまり並びます。中に入れるのは天馬塚（チョンマチョン）だけ。奥の門を出ると、低い韓屋の店が並ぶ皇理団キル（황리단길）です。料金はゲーム内の設定です。', goal:'天馬塚を見て、皇理団キルで皇南パンを買う'},
    quests:[
      {id:'wk_gj_ask', title:'これは何か、職員にたずねる', hint:'きっぷ売り場で「이게 다 무덤이에요?」', done:done('gjAsk')},
      {id:'wk_gj_photo', title:'古墳の前で写真をたのむ', hint:'道の途中の観光客に', done:done('gjPhoto')},
      {id:'wk_gj_hanbok', title:'韓服を着て歩く', hint:'皇理団キルの한복 대여', done:done('gjHanbok')},
      {id:'wk_gj_sign', title:'看板を2つ読む', hint:'大陵苑の門と、芝生の札', done:() => !!S.wk.gjGate && !!S.wk.gjLawn}
    ],
    build(){ K.rebuilt(11, B => this.lay(B)); },
    lay(B){   // B: the kit of the rebuilt place, or null
      const A = this; A.rects = []; A.circles = []; A.mounds = []; A.warn = 0;
      floorPBR(260, 330, 0, 0, -60, 'grass', 4, {color:'#e4e9c4'});
      /* gate and stone wall */
      if(B) B.gate(5.5, 9, true, 1); else hanokHall(0, 5.5, 9, 4, {h:3.4, open:true, base:.12}); face(signCanvas(768, 200, '#2a1c12', [['대릉원', 130, '#f0dfb4', 142]]), 3, .78, 0, B ? 3.22 : 3.0, B ? 7.29 : 7.75, 0); face(signCanvas(768, 200, '#2a1c12', [['대릉원', 130, '#f0dfb4', 142]]), 3, .78, 0, B ? 3.22 : 3.0, B ? 3.78 : 3.25, Math.PI);
      for(const s of [-1, 1]){ tiledWall(A, s*5, 5.5, s*46, 5.5, 2.3); if(!B) add(box(.14, 2.9, 2), WOOD_DARK, s*2.2, 1.5, 4.6, K.LR, true); }
      floorPBR(26, 14, 0, .012, 13.6, 'pavers', 1.6, {color:'#d9cfbd'}); wander({x:[-9, 9], z:[10, 17], y:0}, 5);
      /* the sandy path winds between the mounds */
      const path = PBR('concrete', 2.6, {color:'#e6cfa2', rough:1, sand:true}); const seg = (x0, z0, x1, z1, w) => { const len = Math.hypot(x1 - x0, z1 - z0), m = add(K.uplane(w, len + w*.5), path, (x0 + x1)/2, .02 + Math.random()*.004, (z0 + z1)/2); m.rotation.set(-Math.PI/2, 0, Math.atan2(-(x1 - x0), -(z1 - z0))); m.userData.noOcc = true; };
      const P = this.path = [[0, 4], [0, -10], [3.4, -26], [-2.4, -44], [2, -62], [0, -80], [0, -96]]; for(let i=1;i<P.length;i++) seg(...P[i - 1], ...P[i], 4.4); seg(-2.4, -44, -11.4, -44, 3); floorPBR(7, 7, -10.6, .026, -44, 'pavers', 1.6, {color:'#cfc4b0'});
      for(const [x, z, r, h] of [[-15, -12, 9.5, 6], [16.5, -15, 11, 7.6], [18, -42, 14, 11], [-14, -28.5, 8, 5], [-25, -45, 11.5, 9.4], [20.5, -68, 13, 9], [-15.5, -66, 12, 8.4], [-40, -20, 14, 9], [44, -26, 15, 10], [-44, -72, 15, 11], [46, -58, 15, 11.5]]) W.mound(A, x, z, r, h, B ? {mown:true, color:'#d6dba0'} : {}); if(B){ B.grove(); B.edging(P); B.meadow(A.mounds); }
      /* Cheonmachong: the mound you can enter */
      if(B) B.mouth(); else{ boxPBR(3.4, 3.2, 3.4, -14.6, 1.6, -44, 'sago', 2, {}, K.LR, true); add(box(.2, 2.4, 1.9), BLACK, -12.86, 1.2, -44); } face(signCanvas(512, 160, '#2a1c12', [['천마총', 104, '#f0dfb4', 114]]), 2, .62, -12.82, 2.82, -44, Math.PI/2); A.rects.push([-16.4, -12.7, -45.8, -42.2]);
      hanokHall(-6.8, -39.4, 3, 2.6, {h:2.5, gap:1.6, ry:-.0}); face(signCanvas(768, 200, '#7a2e1f', [['천마총 매표소', 104, '#fff', 128]]), 2.6, .68, -6.8, 2.6, -37.9, 0); add(box(1.8, 1, .3), PBR('wood', 1, {color:'#8a6238'}), -6.8, .85, -37.95, K.LR, true); A.staff = idlePerson(-6.8, 0, -38.8, 0, {top:'#3b5d50', bottom:'#2b2f36', hair:HAIRS[0], skin:SKINS[0], hairStyle:'bob', fem:true, height:1.62, lanyard:true}); A.rects.push([-8.6, -5, -41, -37.7]);
      noticeBoard(A, 4.8, -9, 0, signCanvas(512, 320, '#f4efe0', [['잔디에', 84, '#2f5f3a', 110], ['들어가지 마세요', 62, '#2f5f3a', 200], ['Keep off the grass', 34, '#555', 270]]), 1.3, .82); noticeBoard(A, -4.4, 10.4, 0, signCanvas(512, 320, '#3a2a1c', [['대릉원 정문', 80, '#f0dfb4', 130], ['Daereungwon Main Gate', 32, '#d9c8a0', 210]]), 1.4, .88);
      const pines = [[-6.4, -4], [6.6, -5], [7.6, -28], [-7.4, -19], [-4.6, -53], [6.6, -54], [-5.4, -76], [7, -82], [-8, -90], [8.6, -91], [-24, -26], [29, -29], [-28, -58], [31, -52], [-30, -84], [30, -86], [-22, 0], [24, 0]]; for(const [x, z] of pines){ if(B) B.pine(x, z, 5.6 + Math.abs(x*7 + z) % 2.4, Math.round(x*3 + z)); else tree(x, z, {h:rand(6.5, 9), kind:'pine'}); A.circles.push([x, z, .45]); }
      const turf = grassField(-8, -92, 8, 2, 2600); if(B) B.clear(turf, P); for(const [x, z] of [[-3, -16], [5.8, -36], [-5.2, -60], [3.6, -73]]) add(new THREE.CylinderGeometry(.1, .12, .7, 10), std('#4a4036', .7), x, .35, z, K.LR, true), add(box(.26, .2, .26), glowC('#ffe9c0', 1), x, .76, z);
      bench(4.2, -47, -Math.PI/2); wander({x:[-1.6, 1.6], z:[-92, -48], y:0}, 6); wander({x:[-1.4, 1.6], z:[-34, -2], y:0}, 5);
      A.helper = idlePerson(5.2, 0, -31, -Math.PI/2, {top:'#d9b04a', bottom:'#3b4c6b', hair:HAIRS[2], skin:SKINS[1], hairStyle:'pony', fem:true, height:1.65, bag:'cross'});
      /* back gate → Hwangnidan-gil */
      for(const s of [-1, 1]) tiledWall(A, s*3, -97, s*46, -97, 2.3); if(B) B.gate(-97, 6, false, 1); else hanokHall(0, -97, 6, 3, {h:3.1, open:true, base:.08});
      floorPBR(9.4, 74, 0, .014, -135, 'pavers', 1.5, {color:'#c6bfb2'}); floorPBR(3.2, 74, 0, .02, -135, 'asphalt', 2.4, {color:'#d6d2c8'});
      let k = 0; for(let i=0;i<7;i++) for(const s of [-1, 1]) shopFront(s*8.2, -104.4 - i*9.9, s, SHOPS[(k++) % SHOPS.length], A, B, k); if(B) B.ends();
      for(const [x, z] of [[-4, -109.4], [4, -119], [-4, -129], [4, -139], [-4, -149], [4, -159]]){ lampPost(x, z, x < 0 ? Math.PI/2 : -Math.PI/2, {h:3.6, arm:.6}); A.circles.push([x, z, .2]); }
      const wire = std('#1f2226', .8); for(let i=0;i<5;i++){ const c = add(new THREE.CylinderGeometry(.012, .012, 10, 4), wire, 0, 4.6, -108 - i*12); c.rotation.z = Math.PI/2; for(let j=0;j<8;j++) add(new THREE.SphereGeometry(.07, 8, 6), glowC('#ffe0a0', 1.8), -4 + j*1.14, 4.5, -108 - i*12); }
      const bun = new THREE.Group(); bun.position.set(-3.9, 0, -104.4); K.LR.add(bun); if(B) B.bakery(bun); else{ add(box(1, .9, 2.4), PBR('wood', 1.2, {color:'#8a6238'}), 0, .45, 0, bun, true); for(let i=0;i<20;i++){ const b = add(new THREE.SphereGeometry(.09, 14, 8), std(i % 3 ? '#a8622c' : '#b9702f', .35), -.28 + (i % 4)*.19, .95, -.9 + Math.floor(i/4)*.42, bun, true); b.scale.y = .55; add(new THREE.TorusGeometry(.035, .012, 5, 10), std('#7d421a', .5), -.28 + (i % 4)*.19, .995, -.9 + Math.floor(i/4)*.42, bun).rotation.x = Math.PI/2; } } if(QS().dust) makeSteam(0, 1, 0, bun); A.rects.push([-4.5, -3.3, -105.7, -103.1]);
      A.baker = idlePerson(-4.75, 0, -104.4, Math.PI/2, {top:'#f2f2f0', apron:'#7a2e1f', bottom:'#2b2f36', hair:HAIRS[0], skin:SKINS[1], hairStyle:'bun', fem:true, height:1.6, cap:'#f2f2f0'}); A.dress = idlePerson(3.9, 0, -104.4, -Math.PI/2, {top:'#e6c3d2', bottom:'#3b3140', hair:HAIRS[1], skin:SKINS[0], hairStyle:'bun', fem:true, height:1.63});
      for(const p of wander({x:[-2.8, 2.8], z:[-164, -108], y:0}, 14)) if(Math.random() < .35) wearHanbok(p);
      for(const [x, z, r, h] of [[-120, -210, 90, 60], [40, -260, 130, 74], [150, -190, 90, 56], [-170, -90, 80, 48], [180, -60, 80, 46]]) mountain(x, B && z < -180 ? z - 130 : z, r, h, B ? '#4c6646' : '#5c7d55');
      /* inside Cheonmachong: a low round room, the wooden chamber under its heap of stones, the gold crown */
      const X = CMC.x; floorPBR(16, 14, X, 0, 0, 'granite', 2, {color:'#8a8076'}); if(B) B.chamber(X); else{ const dome = add(new THREE.SphereGeometry(9, 32, 12, 0, 7, 0, Math.PI/2), new THREE.MeshStandardMaterial({color:'#4a4038', roughness:.95, side:THREE.BackSide}), X, -.05, 0); dome.scale.y = .55; dome.userData.occ = true;
      for(let i=0;i<260;i++){ const a = -Math.random()*Math.PI, r = rand(2.4, 5.6), h = Math.max(.1, 2.9 - r*.42); const st = add(new THREE.IcosahedronGeometry(rand(.16, .34), 0), PBR('granite', 1, {color:'#a39a8d'}), X + Math.cos(a)*r, rand(.1, h), Math.sin(a)*r*.7 - 1.6, K.LR, true); st.rotation.set(a, r, a*2); }
      for(let i=0;i<9;i++) add(box(3.6, .22, .24), PBR('wood', 1, {color:'#6a4c30'}), X, .12 + i*.23, -2.2, K.LR, true); add(box(3.2, .3, 1.6), PBR('wood', 1, {color:'#7a5836'}), X, .3, -1.2, K.LR, true); }
      const gold = std('#f2b632', .22, 1), cr = new THREE.Group(); cr.position.set(X + 3.4, 1.12, 1.6); K.LR.add(cr); add(new THREE.CylinderGeometry(.16, .16, .05, 32, 1, true), gold, 0, 0, 0, cr); gold.side = THREE.DoubleSide; for(let i=0;i<5;i++){ const a = Math.PI/2 + (i - 2)*.62, b = new THREE.Group(); b.position.set(Math.cos(a)*.16, .02, Math.sin(a)*.16); b.rotation.y = -a + Math.PI/2; cr.add(b); add(box(.02, .32, .008), gold, 0, .16, 0, b); for(const y of [.1, .19, .28]) for(const s of [-1, 1]){ add(box(.05, .016, .008), gold, s*.025, y, 0, b); add(box(.016, .06, .008), gold, s*.05, y + .024, 0, b); } add(new THREE.SphereGeometry(.014, 8, 6), std('#3f9d78', .2), 0, .34, 0, b); }
      add(box(.9, 1, .9), std('#26221e', .5), X + 3.4, .5, 1.6, K.LR, true); add(box(.8, .8, .8), GLASS, X + 3.4, 1.42, 1.6); glowSprite(X + 3.4, 1.7, 1.6, 1.4, '#ffd98a', .5); lightPool(X + 3.4, .02, 1.6, 2, '#ffd98a', .5); lightPool(X, .02, .6, 3.4, '#ffdca8', .4);
      face(signCanvas(512, 320, '#ffffff', [['내부 촬영 금지', 70, '#c62828', 130], ['NO PHOTOS · 撮影禁止', 34, '#333', 220]]), 1.1, .7, X - 4.6, 1.6, 1.2, Math.PI/3); A.rects.push([X + 2.9, X + 3.9, 1.1, 2.1], [X - 6, X + 6, -6, -.3]); idlePerson(X - 3.6, 0, .4, .6, {top:'#3b5d50', bottom:'#2b2f36', hair:HAIRS[1], skin:SKINS[0], hairStyle:'short', height:1.74, lanyard:true});
    },
    spawn(){ S.lvl = 'G'; for(const k of Object.keys(S.wk)) if(k.startsWith('gj')) delete S.wk[k]; return {pos:V(0, 0, 14.5), face:V(0, 0, -1), suitcase:false, pose:'free'}; },
    ceil(){ return player.position.x > 100 ? 4 : 60; },
    objective(){ const s = S.wk; if(!s.gjTicket) return '古墳の道を歩いて、「천마총 매표소」できっぷを買う'; if(!s.gjIn) return player.position.x > 100 ? 'ガラスケースの金の冠を見る' : '天馬塚の中に入る'; if(!s.gjBread) return player.position.x > 100 ? '出口から外へ' : '奥の門を出て、皇理団キルで皇南パンを買う'; return '通りの奥まで歩いて、夜の月池へ'; },
    target(){ const s = S.wk, inside = player.position.x > 100; if(inside) return s.gjIn ? [CMC.x, 0, 5.6] : [CMC.x + 2.4, 0, 2.4]; if(!s.gjTicket) return [-6.6, 0, -36.6]; if(!s.gjIn) return [-11.4, 0, -44]; if(!s.gjBread) return [-2.7, 0, -104.4]; return [0, 0, -164]; },
    bounds(p){ if(p.x > 100) return [CMC.x - 6, CMC.x + 6, -.2, 6]; if(p.z > 5) return [-10, 10, 3, 17.6]; if(p.z > -96.4) return [-12, 9, -98, 7]; return [-4.6, 4.6, -165.4, -95]; },
    after(np, p){ if(np.x > 100) return; for(const [x, z, r] of this.mounds){ const dx = np.x - x, dz = np.z - z, d = Math.hypot(dx, dz); if(d < r - .5){ np.x = x + dx/d*(r + .15); np.z = z + dz/d*(r + .15); p.copy(np); if(!S.fails.includes('wkMound')) fail('wkMound', () => { if(!S.wk.gjSorry){ S.wk.gjSorry = true; openDialog('wkMoundSorry'); } }); else if(performance.now() - this.warn > 4000){ this.warn = performance.now(); toast('들어가지 마세요', '古墳にはのぼれません。道を歩こう', 1600); } return false; } } },
    navAvoid(){ return this.mounds.map(([x, z, r]) => [x - r*.86, x + r*.86, z - r*.86, z + r*.86]); },
    go(x, z, fz, ko, ja){ const A = this; S.ui = 'ride'; refreshHUD(); fade(true); setTimeout(() => { if(K.LEVEL !== A) return; player.position.set(x, 0, z); facing.set(fz[0], 0, fz[1]); K.wantFace.copy(facing); cam.yaw = Math.atan2(-fz[0], -fz[1]); K.buddyPlace(); fade(false); S.ui = null; refreshHUD(); toast(ko, ja, 2200); }, 600); },
    spots(){ const s = () => S.wk, X = CMC.x; return [
      W.sign(-4.4, 11.4, ['대릉원 정문'], '「릉（陵）」は王のお墓。大陵苑は、大きなお墓が集まった公園です。', {look:[-4.4, 10.4], run:() => { s().gjGate = true; }}),
      W.sign(3.9, -8, ['잔디에 들어가지 마세요'], '「〜지 마세요」は「〜しないでください」。公園や美術館でいちばんよく見る言い方です。', {look:[4.8, -9], run:() => { s().gjLawn = true; }}),
      {x:-6.6, z:-36.6, r:1.7, label:'きっぷ売り場で話す', sub:'천마총 매표소', run:() => openDialog('wkTomb')},
      {x:3.6, z:-31, r:1.6, label:'写真をたのむ', sub:'사진', when:() => !s().gjPhoto, run:() => openDialog('wkShot')},
      {x:-11.2, z:-44, r:1.6, label:'天馬塚に入る', sub:'천마총', run:() => { if(!s().gjTicket){ W.nag('표를 먼저 사세요', '先にとなりのきっぷ売り場へ'); return; } this.go(X, 4.6, [0, -1], '천마총 안', '1973年に発掘された、新羅のお墓の中'); }},
      {x:X + 2.4, z:2.4, r:1.5, label:'金の冠を見る', sub:'금관', when:() => !s().gjIn, run:() => { s().gjIn = true; stampSnd(); K.infoSheet('천마총 금관', '木の枝の形をした、金の冠', '<p>古墳から見つかった冠をまねた展示です。枝のような飾りと、緑のヒスイ（곡옥）が新羅の冠の特徴。天馬塚の名前は、いっしょに見つかった「空をとぶ馬」の絵からつきました。</p>'); }},
      {x:X - 3.2, z:2.2, r:1.4, label:'スマホで写真を撮る', sub:'촬영?', run:() => { const l = L('내부 촬영 금지'); learn(l); fail('wkNoPhoto', () => { if(!s().gjNo){ s().gjNo = true; say('죄송해요. 몰랐어요.'); learn(L('죄송해요. 몰랐어요.')); toast('죄송해요. 몰랐어요.', 'すみません。知りませんでした。', 2200); } }); }},
      {x:X, z:5.6, r:1.3, label:'外に出る', sub:'나가는 곳', run:() => this.go(-9.6, -44, [1, 0], '밖으로', '外はまぶしい。奥の門の先が皇理団キル')},
      {x:-2.6, z:-104.4, r:1.5, label:'皇南パンの店で話す', sub:'황남빵', run:() => openDialog('wkBread')},
      {x:2.8, z:-104.4, r:1.5, label:'韓服の店で話す', sub:'한복 대여', when:() => !s().gjHanbok, run:() => openDialog('wkHanbok')},
      {x:0, z:-164, r:2.2, label:'月池へ行く（夜になる）', sub:'동궁과 월지', run:() => { if(!s().gjIn){ W.nag('천마총 먼저!', '先に天馬塚の中を見よう'); return; } if(!s().gjBread){ W.nag('황남빵 먼저!', '名物の皇南パンを買っていこう'); return; } chapterClear('wolji'); }}
    ]; },
    update(){},
    map(){ if(player.position.x > 100) return {label:'天馬塚の中', x0:CMC.x - 7, x1:CMC.x + 7, z0:-6, z1:7, blocks:[[CMC.x - 6, CMC.x + 6, -6, -.3]], pois:[[CMC.x + 3.4, 1.6, '冠', '#c99418', '金の冠'], [CMC.x, 5.6, '出', '#c62828', '出口']]}; const st = player.position.z < -96; return st ? {label:'皇理団キル', x0:-14, x1:14, z0:-168, z1:-96, blocks:[[-12, -4.9, -168, -99], [4.9, 12, -168, -99]], pois:[[-4, -104.4, 'パ', '#7a2e1f', '皇南パン'], [4, -104.4, '韓', '#a23c6a', '韓服レンタル'], [0, -164, '月', '#2b3a66', '月池へ']]}
      : {label:'大陵苑', x0:-32, x1:32, z0:-98, z1:18, blocks:[], stripes:this.mounds.filter(m => Math.abs(m[0]) < 32).map(([x, z, r]) => [x - r*.7, x + r*.7, z - r*.7, z + r*.7, '#9dbb6a']), pois:[[0, 5.5, '門', '#5a3f2a', '正門'], [-6.8, -38.6, '券', '#7a2e1f', 'きっぷ売り場'], [-13, -44, '馬', '#8a6a2a', '天馬塚'], [0, -97, '奥', '#5a3f2a', '皇理団キルへ']]}; }
  };
  Object.assign(DLG, {
    wkTomb:{who:'きっぷ売り場の職員', look:[-6.8, -38.8], color:'#3b5d50', start:() => S.wk.gjTicket ? 'b4' : 'b1', nodes:{
      b1:{npc:L('대릉원은 무료고, 천마총만 표를 사시면 돼요.'), choices:[
        {...L('이게 다 무덤이에요?'), act:() => { S.wk.gjAsk = true; }, next:'b2'},
        {...L('천마총 어른 한 장 주세요.'), act:() => { S.wk.gjTicket = true; toast('표 GET', '天馬塚のきっぷ · ₩3,000（カード）', 1900); }, next:'b4'}]},
      b2:{npc:L('네, 신라 시대 왕과 귀족의 무덤이에요.'), choices:[{...L('천마총 어른 한 장 주세요.'), act:() => { S.wk.gjTicket = true; toast('표 GET', '天馬塚のきっぷ · ₩3,000（カード）', 1900); }, next:'b4'}]},
      b4:{npc:{ko:'오른쪽으로 가세요.', kana:'オルンッチョグロ カセヨ', ja:'（天馬塚は）右のほうへどうぞ。'}, end:true}
    }},
    wkMoundSorry:{who:'管理の職員', look:[0, -20], color:'#3b5d50', start:() => 'z', nodes:{ z:{npc:L('올라가시면 안 돼요! 내려오세요!'), choices:[{...L('죄송해요. 몰랐어요.'), end:true}]} }},
    wkShot:{who:'観光客', look:[5.2, -31], color:'#b98a1f', start:() => 'q1', nodes:{ q1:{npc:{ko:'네? 무슨 일이세요?', kana:'ネ？ ムスン ニリセヨ？', ja:'はい？どうしましたか？'}, choices:[
      {...L('사진 좀 찍어 주시겠어요?'), end:true, after:() => { say('하나, 둘, 셋! 한 장 더 찍을게요.'); learn(L('하나, 둘, 셋! 한 장 더 찍을게요.')); snapPhoto({pos:[2.6, -29.4], face:[-.55, .84], dist:3.2, pitch:.02, key:'gyeongju', count:'하나, 둘, 셋! 한 장 더 찍을게요.', countJa:'いち、に、さん！もう1枚撮りますね。', caption:'경주 · 대릉원', title:'新羅の古墳と1枚', note:'まるい丘は、1500年ほど前の新羅の王や貴族のお墓。', done:() => { S.wk.gjPhoto = true; }}); }}]} }},
    wkBread:{who:'皇南パンの店員', look:[-4.75, -104.4], color:'#7a2e1f', start:() => S.wk.gjBread ? 'w6' : 'w1', nodes:{
      w1:{npc:L('몇 개 드릴까요? 낱개도 돼요.'), choices:[
        {...L('안에 뭐가 들어 있어요?'), act:() => { learn(L('황남빵')); }, next:'w2'}, {...L('세 개만 주세요.'), next:'w3'}, {...L('열 개 주세요.'), next:'w3'}]},
      w2:{npc:L('팥이 들어 있어요. 따뜻할 때 드세요.'), choices:[{...L('세 개만 주세요.'), next:'w3'}, {...L('열 개 주세요.'), next:'w3'}]},
      w3:{npc:L('선물하실 거예요?'), choices:[{...L('네, 포장해 주세요.'), next:'w5'}, {...L('아니요, 제가 먹을 거예요.'), next:'w5'}]},
      w5:{npc:L('날씨 좋을 때 오셨네요.'), choices:[{...L('카드로 할게요.'), act:() => { S.wk.gjBread = true; showCup(true, 'bag'); toast('황남빵 GET', 'あんこがぎっしり。生地はうすい', 2000); }, next:'w6'}]},
      w6:{npc:{ko:'맛있게 드세요!', kana:'マシッケ トゥセヨ！', ja:'おいしく召し上がれ！'}, end:true}
    }},
    wkHanbok:{who:'韓服レンタルの店員', look:[3.9, -104.4], color:'#a23c6a', start:() => 'h1', nodes:{
      h1:{npc:L('날씨 좋을 때 오셨네요.'), choices:[{...L('얼마예요?'), next:'h2'}, {ko:'괜찮아요.', kana:'クェンチャナヨ', ja:'大丈夫です。', end:true}]},
      h2:{npc:{ko:'이만 원이에요. 삼십 분이면 돼요.', kana:'イマ ヌォニエヨ。サムシプ プニミョン トェヨ', ja:'20,000ウォンです。30分でできますよ。'}, choices:[{...L('카드로 할게요.'), end:true, after:() => { S.wk.gjHanbok = true; learn(L('한복 대여')); wearHanbok(player, ['#b9e3c6', '#ffffff', '#2e7d5b']); stampSnd(); toast('한복 완성!', '韓服に着がえた。通りを歩いてみよう', 2200); }}]}
    }}
  });

  /* ---------- Donggung and Wolji: gold-lit pavilions and their mirror image ---------- */
  W.miss('wkExitWay', {title:'出口から入ろうとした', who:'入場口の職員', ko:'그쪽은 나가는 길이에요.', tip:'夜の月池は人が多いので、入口と出口が分かれています。「관람 방향（順路）」の矢印のとおりに、池を回ろう。'});
  W.miss('wkTripod', {title:'三脚を立てようとした', who:'見回りの職員', ko:'삼각대는 사용하실 수 없어요.', tip:'混む時間の夜景スポットでは、三脚（삼각대）を使えないことがあります。手すりにひじを当てて撮るとぶれにくい。'});
  const lit = (g, k=.55) => { g.traverse(o => { if(!o.isMesh || Array.isArray(o.material)) return; const m = o.material; o.material = K.extend.lit(m, '#ffb552', k); }); };
  LEVELS.wolji = {
    name:'慶州 東宮と月池', env:'night', amb:'river', closeCam:3.2, day:4,
    introCam:{pos:V(18, 4.2, -10), look:V(-20, 2, -30)},
    intro:{eyebrow:'4日目 · 동궁과 월지 · 夜', title:'池にうつる、金色の夜景を見よう', text:'東宮と月池（トングングァ ウォルチ）は、新羅の王子が住んだ宮殿の池。暗くなると復元された建物に明かりがつき、池にそのままうつります。入場は閉まる30分前まで。順路の矢印にしたがって、池をぐるっと回ります。時間と料金はゲーム内の設定です。', goal:'順路どおりに歩いて、池の夜景を写真に撮る'},
    quests:[
      {id:'wk_wj_time', title:'何時まで見られるか聞く', hint:'きっぷ売り場で', done:done('wjTime')},
      {id:'wk_wj_talk', title:'となりの人と旅の話をする', hint:'手すりの前の人', done:done('wjTalk')},
      {id:'wk_wj_sign', title:'「관람 방향」の札を読む', hint:'入口の先', done:done('wjWay')}
    ],
    build(){ K.rebuilt(11, B => this.lay(B)); },
    lay(B){   // B: the kit of the rebuilt place, or null
      const A = this; if(B) B.nightSky(); A.rects = []; A.circles = [];
      floorPBR(200, 200, 0, -.02, -30, 'grass', 4, {color:'#aab58a'});
      // the ground is cut away where the pond is: banks of stone around it
      for(const o of [...K.LR.children]) if(o.geometry?.type === 'PlaneGeometry') K.LR.remove(o);
      const G = (x0, x1, z0, z1) => floorPBR(x1 - x0, z1 - z0, (x0 + x1)/2, 0, (z0 + z1)/2, 'grass', 4, {color:'#aab58a'}); G(14, 90, -90, 60); G(-90, 14, -4, 60); G(-90, 14, -120, -58); G(-90, -20, -58, -4);
      W.sea(A, {x:-3, z:-31, w:38, d:58, y:-.75, color:0x0c1a22, sun:0x000000, wave:.35, size:1.6});
      for(const [x, z, w, d] of [[-3, -3.7, 35, .9], [-3, -58.3, 35, .9], [14.3, -31, .9, 55], [-20.3, -31, .9, 55]]) boxPBR(w, 1.6, d, x, -.72, z, 'sago', 2, {}, K.LR);
      /* an island with pines, the three restored halls on their stone platforms over the west bank */
      const isl = add(new THREE.SphereGeometry(5, 24, 10, 0, 7, 0, Math.PI/2), PBR('grass', 3, {color:'#7f8c62'}), 2, -1.1, -44, K.LR); isl.scale.set(1.2, .34, .9); for(const [x, z] of [[0, -44.4], [3.6, -43], [1.8, -46]]) (B ? B.pine(x, z, 4.6, Math.round(x*5)) : tree(x, z, {h:5, kind:'pine'})).position.y = .3;
      for(const [z, w] of [[-14, 9], [-31, 12], [-48, 9]]){ boxPBR(9, 2, w + 2, -19.4, -.1, z, 'sago', 2, {}, K.LR, true); const h = hanokHall(-19.6, z, w, 6, {y:.9, ry:Math.PI/2, h:3.3, palace:true, open:true, base:.3, rise:2}); lit(h, .62); for(let i=0;i<5;i++) glowSprite(-15.6, 1.5, z - w/2 + (i + .5)*w/5, 2.6, '#ffb552', .55); for(const s of [-1, 1]) glowSprite(-19.6, 4.4, z + s*w*.36, 6, '#ffae48', .32); lightPool(-16, .02, z, 5, '#ffb552', .3); }
      if(B){ B.bank(); B.walk(); B.booth(); }
      const back = hanokHall(-34, -31, 16, 7, {ry:Math.PI/2, h:3.6, palace:true, open:true, rise:2.4}); lit(back, .4);
      /* the walk round the pond */
      const sand = {color:'#b9a27c', sand:true}; floorPBR(5, 66, 17.6, .012, -31, 'concrete', 2.6, sand); floorPBR(38, 5, 1, .016, -61.4, 'concrete', 2.6, sand); floorPBR(26, 14, 8, .014, 5.6, 'pavers', 1.6, {color:'#a59b89'});
      for(let z=-4;z>=-57;z-=2.4){ add(new THREE.CylinderGeometry(.05, .06, .95, 8), WOOD_DARK, 14.9, .47, z, K.LR, true); add(box(.05, .06, 2.4), WOOD_DARK, 14.9, .86, z - 1.2, K.LR, true); } A.rects.push([14, 15.1, -58, -3.4]);
      for(let z=-6;z>=-60;z-=6){ add(new THREE.CylinderGeometry(.08, .1, .6, 10), DARK, 20.4, .3, z, K.LR, true); add(box(.2, .16, .2), glowC('#ffe2ae', 2), 20.4, .68, z); glowSprite(20.4, .7, z, 1.5, '#ffd79a', .7); lightPool(20, .02, z, 2.2, '#ffd79a', .34); }
      for(const [x, z] of [[25, -8], [27, -20], [25, -34], [28, -47], [24, -58], [-28, -8], [-27, -56], [-6, -70], [8, -72], [30, 4], [-14, 6]]){ if(B && (x + z) % 2) B.pine(x, z, 6.5, x + z); else tree(x, z, {h:rand(6, 9), kind:B ? 'zelkova' : pick(['pine', 'zelkova'])}); A.circles.push([x, z, .45]); }
      grassField(22, -60, 32, -2, 1200);
      /* entrance */
      if(!B){ boxPBR(4, 2.8, 3, 1.5, 1.4, 8.4, 'wood', 1.6, {color:'#7a5836'}, K.LR, true); add(box(2.6, 1, .06), glowC('#ffdba0', .55), 1.5, 1.7, 6.86); K.hanokRoof(4, 3, 1.5, 2.9, 8.4); } face(signCanvas(1024, 256, '#241a12', [['동궁과 월지', 120, '#ffd98a', 128], ['입장 마감 21시 30분', 56, '#fff', 212]]), 3.4, .85, 1.5, B ? 2.62 : 2.75, B ? 6.62 : 6.8, Math.PI); A.staff = idlePerson(1.5, 0, 6.4, Math.PI, {top:'#3b4a6a', bottom:'#1b2230', hair:HAIRS[0], skin:SKINS[0], hairStyle:'bob', fem:true, height:1.63, lanyard:true}); A.rects.push([-.6, 3.6, 6.8, 10]);
      for(const x of [9, 12.6, 16.2, 19.8]) add(box(.24, 1.2, .24), PBR('granite', 1), x, .6, 0, K.LR, true), A.rects.push([x - .3, x + .3, -.3, .3]); add(box(3.2, .06, .1), std('#c62828', .5), 10.8, 1, 0); add(box(3.2, .06, .1), std('#2e7d5b', .5), 18, 1.02, 0); A.rects.push([-20, 9, -.4, .4], [12.6, 16.2, -.25, .25], [19.8, 34, -.4, .4]); tiledWall(null, -20, 0, 9, 0, 1.4); tiledWall(null, 20, 0, 34, 0, 1.4);
      face(signCanvas(384, 200, '#2e7d5b', [['입구', 100, '#fff', 106], ['ENTRANCE', 40, '#d5f0e2', 166]]), 1.1, .57, 18, 1.8, .06, 0); face(signCanvas(384, 200, '#b3352b', [['출구', 100, '#fff', 106], ['EXIT', 40, '#ffdcd6', 166]]), 1.1, .57, 10.8, 1.8, .06, 0);
      noticeBoard(A, 20.4, -4.4, 0, signCanvas(512, 320, '#2a2018', [['관람 방향', 96, '#ffd98a', 140], ['▲', 110, '#fff', 270]]), 1.3, .82);
      A.friend = idlePerson(15.8, 0, -24, -Math.PI/2, {top:'#c9d3e6', bottom:'#3b3140', hair:HAIRS[2], skin:SKINS[1], hairStyle:'long', fem:true, height:1.64, bag:'cross'});
      for(const z of [-13, -19, -37, -46]) idlePerson(15.7, 0, z, -Math.PI/2, null).userData.pose = pick(['phone', null, 'peace']); wander({x:[17, 19.6], z:[-54, -6], y:0}, 7); wander({x:[4, 18], z:[3, 5.4], y:0}, 3);
      if(!B){ const moon = add(new THREE.CircleGeometry(9, 40), glowC('#fff6dc', 1.5), -150, 74, -120); moon.lookAt(16, 1, -28); moon.material.fog = false; moon.userData.noAO = true; } for(const [x, z, r, h] of [[-160, -60, 80, 30], [-60, -190, 100, 34], [90, -180, 90, 30]]) mountain(x, z, r, h, '#2c3a33');
    },
    spawn(){ S.lvl = 'G'; for(const k of Object.keys(S.wk)) if(k.startsWith('wj')) delete S.wk[k]; return {pos:V(6, 0, 4.2), face:V(-1, 0, 0), suitcase:false, pose:'free'}; },
    ceil(){ return 60; },
    objective(){ const s = S.wk; if(!s.wjTicket) return 'きっぷ売り場で、大人1枚を買う'; if(player.position.z > -.4 && !s.wjPhoto) return '緑の「입구」から入る'; if(!s.wjPhoto) return '池の東側の手すりで、夜景を写真に撮る'; return '順路どおり、池の奥まで歩いて出る'; },
    target(){ const s = S.wk; if(!s.wjTicket) return [1.5, 0, 5]; if(player.position.z > -.4 && !s.wjPhoto) return [18, 0, -2.2]; if(!s.wjPhoto) return [16.2, 0, -31]; return [-6, 0, -61.4]; },
    bounds(p){ return p.z > -56 ? [p.z > .2 ? -4 : 14.6, 20.6, -63.4, 6.6] : [-10, 20.6, -63.4, -55]; },
    after(np, p){ if(np.z < .5 && p.z >= .5 || np.z < .6 && p.z > .2){ if(np.x > 9 && np.x < 12.7){ np.z = 1; p.copy(np); if(!S.fails.includes('wkExitWay')) fail('wkExitWay'); else W.nag('나가는 길', 'こちらは出口。となりの緑の「입구」へ'); return false; } if(!S.wk.wjTicket){ np.z = 1; p.copy(np); W.nag('표 먼저!', '先にきっぷを買おう'); return false; } } },
    spots(){ const s = () => S.wk; return [
      {x:1.5, z:5, r:1.7, label:'きっぷ売り場で話す', sub:'매표소', run:() => openDialog('wkPond')},
      W.sign(4.6, 5.6, ['입장 마감 21시 30분'], '「마감」は締め切り。閉まるのは22時でも、入れるのは21時30分までです。', {look:[1.5, 7], r:1.2}),
      W.sign(19.4, -3.6, ['관람 방향'], '「관람（観覧）」＋「방향（方向）」で順路。矢印のとおりに進もう。', {look:[20.4, -4.4], run:() => { s().wjWay = true; }}),
      {x:16.4, z:-24, r:1.5, label:'となりの人と話す', sub:'여행자', run:() => openDialog('wkFriend')},
      {x:16.2, z:-31, r:1.7, label:'夜景を写真に撮る', sub:'야경', when:() => !s().wjPhoto, run:() => snapPhoto({pos:[15.6, -31], face:[1, 0], dist:3, pitch:.02, key:'wolji', caption:'경주 · 동궁과 월지', title:'池にうつる夜の宮殿', note:'水面が静かな夜ほど、建物がくっきりうつります。', done:() => { s().wjPhoto = true; }})},
      {x:16.4, z:-40, r:1.4, label:'三脚を立てる', sub:'삼각대', run:() => fail('wkTripod')},
      {x:-6, z:-61.4, r:2, label:'出口へ（1日の終わり）', sub:'나가는 곳', run:() => { if(!s().wjPhoto){ W.nag('사진 먼저!', '東側の手すりで、夜景を撮ってから'); return; } const l = L('잠시 후 관람 시간이 종료됩니다.'); S.ui = 'ride'; chime(); say(l.ko); learn(l); toast(l.ko, l.ja, 3000); setTimeout(() => { say('조심히 가세요.'); learn(L('조심히 가세요.')); toast('조심히 가세요.', '気をつけて。', 1800); setTimeout(() => tripFinale(4), 1800); }, 3400); }}
    ]; },
    update(dt){ W.seaTick(this, dt, .25); },
    map(){ return {label:'東宮と月池', x0:-26, x1:30, z0:-66, z1:12, blocks:[[-.6, 3.6, 6.8, 10]], stripes:[[-20, 14, -58, -4, '#33557a']], pois:[[1.5, 8, '券', '#3b4a6a', 'きっぷ売り場'], [18, 0, '入', '#2e7d5b', '入口'], [10.8, 0, '出', '#b3352b', '出口（入れない）'], [15, -31, '写', '#c98a1a', '夜景スポット'], [-6, -61.4, '終', '#5a3f2a', '順路のおわり']]}; }
  };
  Object.assign(DLG, {
    wkPond:{who:'きっぷ売り場の職員', look:[1.5, 6.4], color:'#3b4a6a', start:() => S.wk.wjTicket ? 'p5' : 'p1', nodes:{
      p1:{npc:{ko:'안녕하세요', kana:'アンニョンハセヨ', ja:'こんばんは。'}, choices:[{...L('지금 들어갈 수 있어요?'), act:() => { learn(L('동궁과 월지')); }, next:'p2'}, {...L('어른 한 장이요.'), act:() => pond(), next:'p5'}]},
      p2:{npc:L('네, 아홉 시 반까지 들어가실 수 있어요.'), choices:[{...L('몇 시까지 볼 수 있어요?'), act:() => { S.wk.wjTime = true; }, next:'p3'}, {...L('어른 한 장이요.'), act:() => pond(), next:'p5'}]},
      p3:{npc:L('열 시에 문을 닫아요.'), choices:[{...L('어른 한 장이요.'), act:() => pond(), next:'p5'}]},
      p5:{npc:{ko:'오른쪽이에요.', kana:'オルンッチョギエヨ', ja:'（入口は）右側です。'}, end:true}
    }},
    wkFriend:{who:'となりの旅行者', look:[15.8, -24], color:'#5a6a9a', start:() => 'f1', nodes:{
      f1:{npc:L('물에 비친 모습이 정말 예쁘죠?'), choices:[{...L('네, 진짜 예뻐요!'), next:'f2'}]},
      f2:{npc:L('혼자 여행 오셨어요?'), choices:[{...L('네, 일주일 동안 여행해요.'), next:'f3'}]},
      f3:{npc:L('내일은 어디로 가세요?'), choices:[{...L('내일은 부산에 가요.'), act:() => { S.wk.wjTalk = true; }, next:'f4'}]},
      f4:{npc:L('조심히 가세요.'), end:true}
    }}
  });
  const pond = () => { S.wk.wjTicket = true; toast('표 GET', '大人1枚 · ₩3,000（カード）', 1800); };
}
