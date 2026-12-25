// Day 6–7: intercity bus (terminal → road → rest stop → road) → Yeosu cable car and Dolsan → the night sea → KTX home
export function yeosuScenes({K, W, L}){
  const {THREE, V, S, LEVELS, DLG, add, box, ubox, plane, face, std, glowC, PBR, floorPBR, boxPBR, canvasTex, signCanvas, signTex, hangSign, shopSign, building, tree, bench, planter, lampPost, wander, idlePerson, snapPhoto, showCup, noticeBoard, stallFood, makeSteam, lightPool, glowSprite,
    openDialog, fail, toast, say, learn, beepOK, chime, tone, stampSnd, chapterClear, tripFinale, goLevel, refreshHUD, fade, player, suitcase, facing, wantFace, cam, pick, rand, QS, HAIRS, SKINS, KO, STEEL, CHROME, DARK, BLACK, WHITE, GLASS, GLASS_TINT, DARKGLASS, CHUNK, CL, PLASTER} = K;
  const done = k => () => !!S.wk[k], wipe = p => { for(const k of Object.keys(S.wk)) if(k.startsWith(p)) delete S.wk[k]; };
  const both = (p, ms=3000) => { say(p.ko); learn(p); toast(p.ko, p.ja, ms); };

  /* ---------- the terminal in Busan ---------- */
  W.miss('wkYeoju', {title:'「여주」行きに乗ろうとした', who:'バスの運転手', ko:'이건 여주 가는 버스예요.', tip:'「여수（ヨス・麗水）」と「여주（ヨジュ・驪州）」は1文字ちがいの別の町。乗る前に「이 버스 여수 가요?」と聞けば安心です。'});
  W.miss('wkBusLeaves', {title:'休憩所でバスに置いていかれそうになった', who:'バスの運転手', ko:'손님, 버스 떠나요! 빨리 오세요!', tip:'高速バスの休憩は15分ほど。おりる前に「몇 시까지 오면 돼요?」と聞いて、バスの場所と番号も覚えておこう。'});
  const coach = (x, z, dest, c, ry=0) => { const b = K.bus({L:11.8, W:2.5, H:3.4, color:'#f4f5f6', stripe:c, text:'고속', route:dest}); b.position.set(x, 0, z); b.rotation.y = ry + Math.PI/2;   // vehicles are built lengthways on x
     if(!b.parent) K.LR.add(b); return b; };
  LEVELS.wbus = {
    name:'釜山西部ターミナル', env:'day', amb:'street', closeCam:3.2, day:6,
    introCam:{pos:V(9, 3.4, 9.6), look:V(-3, 1.9, -8)},
    intro:{eyebrow:'6日目 · 부산서부터미널 · 朝', title:'高速バスで、海の町・麗水へ', text:'釜山から麗水（ヨス）へは、市外バスで約2時間半。きっぷ売り場で行き先を言って買い、番号で書かれた「타는 곳（のりば）」からバスに乗ります。行き先がよく似たバスに注意！ 時刻はゲーム内の設定です。', goal:'麗水行きのきっぷを買い、5番のりばのバスに乗る'},
    quests:[{id:'wk_wb_time', title:'どのくらいかかるか聞く', hint:'「여수까지 얼마나 걸려요?」', done:done('wbLong')}, {id:'wk_wb_check', title:'乗る前に運転手さんに確認する', hint:'「이 버스 여수 가요?」', done:done('wbCheck')}],
    build(){ K.rebuilt(15, B => this.lay(B)); },
    lay(B){   // B: the parts of photo/rest.js, or null
      const A = this; A.rects = []; A.circles = [];
      floorPBR(70, 60, 0, -.03, -8, 'asphalt', 4); floorPBR(40, 14, 0, .02, 4.4, 'granite', 1.8, {color:'#efe2cb'}); 
      if(B){ B.shed([-18, -9, 0, 9, 18].flatMap(x => [-10, 1].map(z => [x, z])), 0, -1, 42, 24, 5.4); B.bays([-13.4, -7.4, -1.4, 4.6, 10.6], -3.3); B.vending([[17.8, 10.6, Math.PI], [19, 10.6, Math.PI]]); } else add(box(42, .4, 24), std('#e9ecee', .5, .2), 0, 5.4, -1, K.LR, true).userData.ceiling = true; for(const x of [-18, -9, 0, 9, 18]) for(const z of [-10, 1]){ if(!B) add(new THREE.CylinderGeometry(.24, .24, 5.4, 16), std('#dfe3e6', .5), x, 2.7, z, K.LR, true); A.circles.push([x, z, .4]); } if(!B) for(let i=0;i<8;i++) add(box(4, .05, .3), glowC('#fffaf0', 1.4), -14 + (i % 4)*9.4, 5.15, i > 3 ? -5 : 4);
      add(ubox(42, 5.4, .4), B ? B.clad('stone') : PBR('tile', 1.4, {color:'#e4e0d6'}), 0, 2.7, 11.2, K.LR, true); if(B) B.counter(-9, 9.4, Math.PI, 12, '#2e6b57', {screens:5}); else add(box(12, 1.05, .8), std('#2e6b57', .5), -9, .53, 9.4, K.LR, true); add(box(12, 1.6, .06), GLASS, -9, 1.9, 9.2); add(box(12.2, .9, .9), std('#2e6b57', .5), -9, 3.2, 9.4, K.LR, true); face(signCanvas(1536, 160, '#2e6b57', [['매표소   Tickets   きっぷ売り場', 96, '#fff', 114]]), 9, .94, -9, 3.2, 8.92, Math.PI); A.rects.push([-15.2, -2.8, 8.7, 11.4]);
      A.clerk = idlePerson(-9, 0, 10.3, Math.PI, {top:'#2e6b57', bottom:'#1b2230', hair:HAIRS[1], skin:SKINS[0], hairStyle:'bob', fem:true, height:1.62, lanyard:true}); face(signCanvas(1280, 200, '#1b3a5c', [['부산서부터미널', 130, '#fff', 146]]), 8, 1.25, 8, 3.6, 10.96, Math.PI);
      const tt = signCanvas(1024, 640, '#101820', [['출발 시각표', 70, '#ffc24a', 90], ['09:10  여수   5번', 70, '#fff', 210], ['09:20  여주   4번', 70, '#fff', 310], ['09:40  진주   2번', 70, '#fff', 410], ['10:00  통영   1번', 70, '#fff', 510]]); face(tt, 4, 2.5, 8.6, 2, 10.95, Math.PI);
      if(B) B.seats([3, 13].map(x => [x + .2, 6.6, 0, 5, '#2f6f8f'])); for(const x of [3, 13]) for(let i=0;i<5;i++){ if(!B){ add(box(.52, .07, .48), std('#5b7fa0', .5), x - 1 + i*.6, .45, 6.6, K.LR, true); add(box(.52, .5, .06), std('#5b7fa0', .5), x - 1 + i*.6, .72, 6.86, K.LR, true); } if(Math.random() < .5) idlePerson(x - 1 + i*.6, 0, 6.6, Math.PI, null).userData.pose = pick(['sit', 'sitPhone']); } A.rects.push([1.6, 5, 6.2, 7], [11.6, 15, 6.2, 7]);
      boxPBR(42, .16, 1.2, 0, .06, -1.6, 'concrete', 2, {color:'#e5c94b'}, K.LR); [['1', '통영', -15], ['2', '진주', -9], ['3', '마산', -3], ['4', '여주', 3], ['5', '여수', 9]].forEach(([n, d, x], i) => { hangSign(signCanvas(640, 256, '#1b3a5c', [[`${n}`, 190, '#ffc629', 196, 90], [`타는 곳`, 60, '#fff', 90, 400], [`${d}행`, 100, '#fff', 206, 400]]), x + 1.6, 3.5, -1.8, 2.6, 1.04, 5.2); if(i !== 2) coach(x + 1.6, -9.4, d, ['#2b7fb8', '#c0392b', '#2b7fb8', '#8e44ad', '#2e8b57'][i], 0); A.rects.push([x, x + 3.2, -15.6, -3.2]); });
      A.drv4 = idlePerson(3, 0, -2.7, .3, {top:'#c9d8ea', bottom:'#1b2230', hair:HAIRS[0], skin:SKINS[3], hairStyle:'short', height:1.72, cap:'#1b2230'}); A.drv5 = idlePerson(8.9, 0, -2.7, .3, {top:'#c9d8ea', bottom:'#1b2230', hair:'#8a8784', skin:SKINS[3], hairStyle:'short', height:1.74, cap:'#1b2230'});
      for(let i=0;i<7;i++) building({x:-34 + i*12, z:-40, w:11, d:12, h:rand(14, 38), style:pick(['tile', 'concrete', 'glass']), shop:pick(['약국', '분식', '카페', '은행']), sub:'BUSAN'}); wander({x:[-14, 14], z:[0, 5.4], y:0}, 9);
    },
    spawn(){ S.lvl = 'G'; wipe('wb'); return {pos:V(0, 0, 4.4), face:V(0, 0, -1), suitcase:true, pose:'pull'}; },
    ceil(){ return 5; }, objective(){ return !S.wk.wbTicket ? '매표소（きっぷ売り場）で、麗水行きのきっぷを買う' : '5番のりばで、麗水行きのバスに乗る'; }, target(){ return !S.wk.wbTicket ? [-9, 0, 7.8] : [9.6, 0, -1.4]; }, bounds(){ return [-17, 17, -3, 10.6]; },
    spots(){ const s = () => S.wk; return [
      {x:-9, z:7.8, r:1.8, label:'窓口で話す', sub:'매표소', run:() => openDialog('wkBusTicket')},
      W.sign(8, 9, ['부산서부터미널'], '釜山には総合（東部）と西部の2つの大きなターミナルがあり、麗水行きは西部から出ます。', {look:[8, 11]}),
      {x:3.6, z:-1.4, r:1.6, label:'このバスに乗る', sub:'4번 · 여주행', run:() => fail('wkYeoju')},
      {x:9.6, z:-1.4, r:1.7, label:'運転手さんと話す', sub:'5번 · 여수행', run:() => { if(!s().wbTicket){ W.nag('표 먼저 사세요', '先に窓口できっぷを買おう'); return; } learn(L('타는 곳 5번')); openDialog('wkDriver'); }}
    ]; }, update(){},
    map(){ return {label:'西部ターミナル', x0:-18, x1:18, z0:-16, z1:12, blocks:[[-15.2, -2.8, 8.7, 11.4], [3, 6.2, -15.6, -3.2], [9, 12.2, -15.6, -3.2]], pois:[[-9, 9.6, '券', '#2e6b57', 'きっぷ売り場'], [4.6, -3, '4', '#8e44ad', '여주（驪州）行き'], [10.6, -3, '5', '#2e8b57', '여수（麗水）行き']]}; }
  };
  Object.assign(DLG, {
    wkBusTicket:{who:'きっぷ売り場の職員', look:[-9, 10.3], color:'#2e6b57', start:() => S.wk.wbTicket ? 't4' : 't1', nodes:{
      t1:{npc:L('여수 가는 거 몇 시 차로 드릴까요?'), choices:[{...L('제일 빠른 걸로 주세요.'), act:() => { S.wk.wbTicket = true; learn(L('여수행')); toast('승차권 GET', '09:10 여수행 · 5번（カード払い）', 2200); }, next:'t2'}, {...L('여수까지 얼마나 걸려요?'), act:() => { S.wk.wbLong = true; }, next:'t3'}]},
      t3:{npc:L('두 시간 반쯤 걸려요.'), choices:[{...L('제일 빠른 걸로 주세요.'), act:() => { S.wk.wbTicket = true; learn(L('여수행')); toast('승차권 GET', '09:10 여수행 · 5번（カード払い）', 2200); }, next:'t4'}]},
      t2:{npc:{ko:'여기 있어요.', kana:'ヨギ イッソヨ', ja:'はい、どうぞ。'}, choices:[{...L('여수까지 얼마나 걸려요?'), act:() => { S.wk.wbLong = true; }, next:'t5'}, {...L('수고하세요.'), end:true}]},
      t5:{npc:L('두 시간 반쯤 걸려요.'), choices:[{...L('수고하세요.'), end:true}]},
      t4:{npc:L('타는 곳 5번'), end:true}
    }},
    wkDriver:{who:'バスの運転手', look:[8.9, -2.7], color:'#2e8b57', start:() => 'd1', nodes:{ d1:{npc:{ko:'안녕하세요', kana:'アンニョンハセヨ', ja:'こんにちは。'}, choices:[{...L('이 버스 여수 가요?'), act:() => { S.wk.wbCheck = true; }, next:'d2'}, {ko:'안녕하세요', kana:'アンニョンハセヨ', ja:'こんにちは。', next:'d2'}]}, d2:{npc:L('네, 타세요. 짐은 아래에 넣으세요.'), choices:[{...L('감사합니다.'), end:true, after:() => { S.ui = 'ride'; suitcase.visible = false; beepOK(); toast('짐칸', 'スーツケースはバスの下の荷物入れへ', 1500); setTimeout(() => goLevel('wbusRide'), 1100); }}]} }}
  });

  /* ---------- on the road: a 2 + 1 "first class" coach ---------- */
  const coachIn = T => K.rebuilt(13, B => coachCar(T, B));
  const coachCar = (T, B) => {   // B: the parts of photo/ride.js, or null
    const HW = 1.25, H = 2.05; if(B) B.coach(HW, H, {wall:'#ddd7ca', curtain:'#8a5a4a', pitch:1.55}); floorPBR(2.5, 11.6, 0, 0, 0, 'fabric', .7, {color:'#4c4650'}); const ce = add(box(2.6, .1, 11.8), B ? B.pale('#efece4') : std('#efece4', .6), 0, H + .25, 0); ce.userData.ceiling = true;
    for(const s of [-1, 1]){ if(!B){ add(box(.06, .78, 11.6), std('#d9d3c6', .6), s*HW, .39, 0, K.LR, true); add(box(.06, .34, 11.6), std('#d9d3c6', .6), s*HW, H + .05, 0, K.LR, true); } const gl = add(plane(11.4, 1.1), GLASS, s*(HW - .01), 1.32, 0); gl.rotation.y = -s*Math.PI/2; if(B) continue; for(let z=-5.6;z<=5.6;z+=1.87){ add(box(.08, 1.1, .1), std('#2b2f36', .4, .4), s*HW, 1.32, z, K.LR, true); add(box(.05, .95, .22), std('#8a5a4a', .9), s*(HW - .07), 1.4, z + .2); } add(box(.42, .1, 11), std('#cfc8ba', .6), s*(HW - .24), H - .04, 0, K.LR, true); add(box(.06, .02, 10.6), glowC('#ffe7c2', 1.4), s*.8, H - .1, 0); }
    if(!B){ add(box(2.5, 2.2, .1), std('#d9d3c6', .5), 0, 1.1, 5.85, K.LR, true).userData.occ = true; add(box(2.5, .45, 1.2), std('#2b2f36', .5), 0, .85, -6.5, K.LR, true); } add(plane(2.5, 1.6), GLASS, 0, 1.5, -7); if(!B) add(new THREE.TorusGeometry(.22, .04, 8, 24), BLACK, -.6, 1.12, -5.95).rotation.x = -1; face(signCanvas(768, 128, '#050505', [['부산 → 여수   우등', 72, '#ffb02e', 88]]), 1.5, .25, 0, H - .08, -5.2, 0);
    const le = PBR('fabric', .5, {color:'#7a3b34'}); T.rows = []; for(let r=0;r<6;r++){ const z = -3.6 + r*1.55; T.rows.push(z); if(B) B.seats([-.9, .32, .92].map(x => [x, z, 0, '#8a4a40']), {w:.53, cloth:'#f4f1ea', shell:'#3a2a28', arms:'#3a2a28', net:'#2a1f1d', leg:true}); else for(const x of [-.9, .32, .92]){ const g = new THREE.Group(); g.position.set(x, 0, z); K.LR.add(g); add(ubox(.54, .16, .52), le, 0, .42, 0, g, true); const b = add(ubox(.54, .78, .15), le, 0, .88, .3, g, true); b.rotation.x = .24; add(box(.4, .2, .03), std('#f4f1ea', .8), 0, 1.2, .3, g).rotation.x = .24; for(const s of [-1, 1]) add(ubox(.06, .06, .44), std('#3a2a28', .6), s*.29, .62, .02, g); add(box(.44, .2, .26), std('#3a2a28', .7), 0, .22, -.02, g); } }
    T.seatRects = [[-1.25, -.55, -4.2, 4.8], [.02, 1.25, -4.2, 4.8]]; for(const [r, x] of [[0, .92], [1, .32], [1, -.9], [3, .92], [3, .32], [4, -.9], [5, .92]]) idlePerson(x, 0, T.rows[r] - .04, Math.PI, null).userData.pose = pick(['sit', 'sitPhone']);
    const d = idlePerson(-.6, 0, -5.5, Math.PI, {top:'#c9d8ea', bottom:'#1b2230', hair:'#8a8784', skin:SKINS[3], hairStyle:'short', height:1.72}); d.userData.pose = 'sit';
  };
  LEVELS.wbusRide = {
    name:'麗水行きの高速バス', env:'ride', amb:'bus', noIntro:true, closeCam:2.4, camDist:2.5, camPitch:.17, day:6,
    quests:[{id:'wk_wb_belt', title:'すぐにシートベルトをしめる', hint:'「안전벨트 매 주세요」', done:done('wbBelt')}],
    build(){
      const T = this.T = {doorZ:[-5]}, second = !!S.wk.wbRested; this.second = second; coachIn(T);
      W.rideStart(this, second ? {env:'ride', groundY:-1.35, vmax:27, run:26, announce:'여수종합버스터미널에 도착했습니다.', types:['namhae', 'isles', 'tunnel'], segments:[['namhae', 'namhae', 'namhae', 'tunnel', 'namhae', 'namhae', 'isles', 'isles', 'isles', 'isles', 'isles', 'isles', 'isles', 'isles', 'isles', 'namhae']], events:[[11, () => toast('남해 바다', '島と橋が見えてきた。南の海だ！', 2600)]], onStop:() => {}}
        : {env:'ride', groundY:-1.35, vmax:27, run:24, announce:'휴게소에서 십오 분 쉬었다 가겠습니다.', types:['city', 'namhae', 'hills'], segments:[['namhae', 'namhae', 'namhae', 'namhae', 'namhae', 'namhae', 'namhae', 'namhae', 'namhae']], events:[[2.5, () => { T.belt = true; both(L('안전벨트 매 주세요.')); }, true]], onStop:() => {}});
      T.phase = 'run'; if(second) T.v = 14;
    },
    spawn(){ S.lvl = 'G'; this.seated = true; return {pos:V(-.9, 0, this.T.rows[2] - .04), face:V(0, 0, -1), pose:'sit', suitcase:false}; },
    ceil(){ return 2.1; }, floorY(){ return 0; }, bounds(){ return [-1.1, 1.1, -5, 5]; }, rects:[], circles:[], canStand(){ return false; },
    canSkip(){ return this.T.phase === 'run' && (this.second || !!S.wk.wbBelt); }, skip(){ W.rideSkip(this); },
    objective(){ const T = this.T; return !this.second && T.belt && !S.wk.wbBelt ? '「안전벨트 매 주세요」シートベルトをしめる' : T.phase === 'stop' ? 'バスを降りる' : this.second ? '麗水まで、海と島をながめよう' : '席に座って、窓の外をながめよう'; },
    target(){ return null; },
    spots(){ const T = this.T; return [
      {obj:player, r:9, label:'シートベルトをしめる', sub:'안전벨트', when:() => !this.second && T.belt && !S.wk.wbBelt, run:() => { S.wk.wbBelt = true; tone([1400, 900], 'square', .05, .04); toast('딸깍!', 'シートベルトOK。韓国の高速バスでは全席着用です', 2200); refreshHUD(); }},
      {obj:player, r:9, label:'バスを降りる', sub:'내리기', when:() => T.phase === 'stop', run:() => { if(this.second) chapterClear('yeosu'); else goLevel('wbusStop'); }}
    ]; },
    update(dt){ const T = this.T; if(T.belt && !S.wk.wbBelt && T.phase === 'run') T.timer = Math.min(T.timer, 20); W.rideTick(this, dt); K.actBtn.classList.toggle('pulse', T.phase === 'stop' || (T.belt && !S.wk.wbBelt)); },
    map(){ return {label:'BUS', x0:-6, x1:6, z0:-7, z1:7, blocks:[[-1.3, -1.25, -6, 6], [1.25, 1.3, -6, 6]], pois:[[-.9, this.T.rows[2], '席', '#2e8b57', 'わたしの席']]}; }
  };
  LEVELS.wbusStop = {
    name:'高速道路の休憩所', env:'day', amb:'street', closeCam:3.2, day:6,
    introCam:{pos:V(12, 6, 16), look:V(-2, 2, -12)},
    intro:{eyebrow:'6日目 · 휴게소', title:'15分の休憩。バスに遅れないで！', text:'韓国の高速バスは、途中の休憩所（휴게소）で15分ほど止まります。名物は、くるみの形の호두과자。のんびりしすぎると、バスが出てしまいます。', goal:'もどる時間を聞いて、호두과자を買い、バスにもどる（ゲームでは2分）'},
    quests:[{id:'wk_rs_time', title:'何時までにもどるか聞く', hint:'バスの前の運転手さんに', done:done('rsTime')}, {id:'wk_rs_ontime', title:'時間までにバスにもどる', hint:'右上ではなく、心の中の時計で！', done:done('rsBack')}],
    build(){ K.rebuilt(15, B => this.lay(B)); },
    lay(B){   // B: the parts of photo/rest.js, or null
      const A = this; A.rects = []; A.circles = []; A.left = 120; floorPBR(90, 70, 0, -.02, 0, 'asphalt', 4); floorPBR(60, 9, 0, .03, -9, 'pavers', 1.6, {color:'#d2c9ba'}); for(let i=0;i<12;i++) add(plane(.14, 11), std('#f2f2ee', .7), -22 + i*4, .005, 6).rotation.x = -Math.PI/2;
      if(B){ B.lodge(0, -15.2, 48, 6, 2.5, 22.5); B.picnic([[21.6, -9.4, '#e0603a'], [25, -7, '#3f7f6a'], [28.4, -9.4, '#e8b23a'], [-21.6, -9.4, '#3f7f6a'], [-25, -7, '#e0603a']]); B.vending([[-.2, -14.5, 0], [-1.4, -14.5, 0]]); }
      else{ add(ubox(48, 6, 10), PBR('concrete', 3, {color:'#ece7dc'}), 0, 3, -20, K.LR, true).userData.occ = true; add(box(50, .5, 14), std('#7a4a34', .6), 0, 6.2, -19, K.LR, true); const rf = add(box(50, .3, 9), std('#5a6a72', .5), 0, 8, -21.6, K.LR, true); rf.rotation.x = .35; const rf2 = add(box(50, .3, 9), std('#5a6a72', .5), 0, 7.9, -15.6, K.LR, true); rf2.rotation.x = -.35; add(box(18, 3.2, .1), DARKGLASS, 12, 1.8, -14.95); for(let i=0;i<7;i++) add(box(.14, 3.2, .16), WHITE, 3 + i*3, 1.8, -14.9, K.LR, true); }
      const t = (ko, sub, c, x, w) => face(shopSign(ko, sub, c), w, w*.19, x, 4.6, -14.9, 0); t('휴게소', 'REST AREA · 休憩所', '#1f6f3e', 12, 9); [['호두과자', 'WALNUT CAKES', '#8a4a24', -5], ['핫바 · 어묵', 'FISH CAKE BAR', '#c62828', -10], ['알감자', 'POTATOES', '#c98a1a', -15]].forEach(([ko, en, c, x], i) => { t(ko, en, c, x, 4.4); if(B) B.stall(x, -13.7, 4.4, c); else add(box(4.4, 1.05, 1.1), std('#e9e4d8', .5), x, .53, -13.7, K.LR, true); const g = new THREE.Group(); g.position.set(x, 0, -13.7); K.LR.add(g); stallFood(['bread', 'skewer', 'potato'][i], g, 1.08, 0, 3.4, .8); if(QS().dust) makeSteam(x, 1.3, -13.7); if(!B) add(box(4.6, .1, 2), std(c, .6), x, 3.6, -13.8, K.LR, true); idlePerson(x, 0, -14.6, 0, {top:'#f2f2f0', apron:c, bottom:'#2b2f36', hair:HAIRS[i], skin:SKINS[i], hairStyle:'bun', fem:true, height:1.6, cap:c, pose:'cook'}); }); A.rects.push([-24, 24, -25, -12.9]);
      coach(5.8, 5, '여수', '#2e8b57', Math.PI); A.rects.push([4.4, 7.2, -1.2, 11.2]); coach(13.8, 5, '진주', '#c0392b', Math.PI); coach(-14.2, 5, '광주', '#2b7fb8', Math.PI); A.rects.push([12.4, 15.2, -1.2, 11.2], [-15.6, -12.8, -1.2, 11.2]); for(const [x, c, k] of [[-6, '#e9edf1', 'suv'], [-2, '#2b2f36', 'sedan'], [-10, '#8b1e2e', 'hatch']]){ const v = K.car(c, k); v.position.set(x, 0, 3); v.rotation.y = Math.PI/2; if(!v.parent) K.LR.add(v); A.rects.push([x - 1.1, x + 1.1, .4, 5.6]); }
      A.drv = idlePerson(3.6, 0, -.6, Math.PI + .4, {top:'#c9d8ea', bottom:'#1b2230', hair:'#8a8784', skin:SKINS[3], hairStyle:'short', height:1.74, cap:'#1b2230', pose:'cup'}); wander({x:[-18, 18], z:[-11.6, -5], y:0}, 14); for(let i=0;i<10;i++) tree(-40 + i*9, -34 - (i % 2)*5, {h:rand(6, 9), kind:'pine'}); for(const [x, z, r, h] of [[-60, -120, 80, 44], [50, -140, 100, 52], [120, -60, 70, 34]]) W.island(x, z, r, h, '#5f7f58');
    },
    spawn(){ S.lvl = 'G'; wipe('rs'); return {pos:V(3, 0, 1.6), face:V(0, 0, -1), suitcase:false, pose:'free'}; },
    ceil(){ return 60; }, objective(){ const m = Math.max(0, Math.ceil(this.left)); return `${S.wk.rsWalnut ? 'バスにもどって、運転手さんに声をかける' : '호두과자の店で1袋買う'}（出発まで ${Math.floor(m/60)}:${String(m % 60).padStart(2, '0')}）`; }, target(){ return S.wk.rsWalnut ? [3, 0, -1.4] : [-5, 0, -11.8]; }, bounds(){ return [-19, 19, -12.6, 9]; },
    spots(){ const s = () => S.wk; return [
      {x:2.8, z:-1.6, r:1.8, label:'運転手さんと話す', sub:'여수행 기사님', run:() => openDialog('wkRest')},
      {x:-5, z:-11.8, r:1.8, label:'호두과자の店で話す', sub:'호두과자', run:() => openDialog('wkWalnut')}
    ]; },
    update(dt){ if(S.ui || S.wk.rsBack) return; this.left -= dt; if(this.left < 0){ this.left = 45; fail('wkBusLeaves', () => { S.wk.rsLate = true; toast('빨리빨리!', '運転手さんが待ってくれている。急ごう（あと45秒）', 2400); }); } },
    map(){ return {label:'休憩所', x0:-20, x1:20, z0:-16, z1:12, blocks:[[-24, 24, -25, -12.9], [4.4, 7.2, -1.2, 11.2]], pois:[[3.6, -.6, 'バ', '#2e8b57', '麗水行きのバス'], [-5, -13.6, '胡', '#8a4a24', '호두과자']]}; }
  };
  Object.assign(DLG, {
    wkRest:{who:'バスの運転手', look:[3.6, -.6], color:'#2e8b57', start:() => S.wk.rsWalnut ? 'r3' : 'r1', nodes:{ r1:{npc:L('휴게소에서 십오 분 쉬었다 가겠습니다.'), choices:[{...L('몇 시까지 오면 돼요?'), act:() => { S.wk.rsTime = true; }, next:'r2'}]}, r2:{npc:L('열 시 이십 분까지 오세요.'), end:true}, r3:{npc:{ko:'어서 오세요.', kana:'オソ オセヨ', ja:'どうぞ。'}, choices:[{...L('이 버스 여수 가요?'), next:'r4'}, {...L('감사합니다.'), end:true, after:() => boardAgain()}]}, r4:{npc:L('네, 타세요. 짐은 아래에 넣으세요.'), choices:[{...L('감사합니다.'), end:true, after:() => boardAgain()}]} }},
    wkWalnut:{who:'호두과자の店員', look:[-5, -14.6], color:'#8a4a24', start:() => S.wk.rsWalnut ? 'n2' : 'n1', nodes:{ n1:{npc:{ko:'어서 오세요~', kana:'オソ オセヨ〜', ja:'いらっしゃいませ〜'}, choices:[{...L('호두과자 한 봉지 주세요.'), act:() => { S.wk.rsWalnut = true; learn(L('호두과자')); showCup(true, 'bag'); toast('호두과자 GET', 'くるみとあんこ入り、焼きたて · ₩5,000（カード）', 2200); }, next:'n2'}]}, n2:{npc:{ko:'맛있게 드세요!', kana:'マシッケ トゥセヨ！', ja:'おいしく召し上がれ！'}, choices:[{...L('수고하세요.'), end:true}]} }}
  });
  const boardAgain = () => { if(!S.wk.rsLate) S.wk.rsBack = true; S.wk.wbRested = true; S.ui = 'ride'; beepOK(); setTimeout(() => goLevel('wbusRide'), 500); };

  /* ---------- Yeosu: a cabin over the sea from Jasan park to Dolsan ---------- */
  W.miss('wkCabin', {title:'動いているキャビンで立ち上がった', who:'ロープウェイの係員（放送）', ko:'움직이지 말고 앉아 계세요.', tip:'海の上は風が強く、キャビンがゆれます。写真は座ったまま撮ろう。風が強い日は、運休することもあります。'});
  const FAR = -330, SEA = -46;
  const cableY = z => -Math.sin(Math.min(1, Math.max(0, (z + 12)/(FAR + 24)))*Math.PI)*7;
  const cabin = (crystal, c) => { const g = new THREE.Group(); K.markDyn(g); K.LR.add(g); const m = std(c, .3, .3), N = 1.36, low = crystal ? GLASS_TINT : m; for(const y of [.05, .9, 2.25]) for(const s of [-1, 1]){ add(ubox(N*2 + .1, .1, .1), m, 0, y, s*N, g, true); add(ubox(.1, .1, N*2 + .1), m, s*N, y, 0, g, true); } for(const s of [-1, 1]){ add(ubox(N*2, .8, .05), low, 0, .47, s*N, g, !crystal); add(ubox(.05, .8, N*2), low, s*N, .47, 0, g, !crystal); add(plane(N*2, 1.3), GLASS, 0, 1.57, s*N, g); const p = add(plane(N*2, 1.3), GLASS, s*N, 1.57, 0, g); p.rotation.y = Math.PI/2; for(const q of [-1, 1]) add(ubox(.1, 2.3, .1), m, s*N, 1.15, q*N, g, true); add(ubox(.5, .08, 2.3), std('#d9c7a5', .6), s*.86, .46, 0, g, true); }
    const f = add(plane(N*2, N*2), crystal ? GLASS : std('#8d959c', .7), 0, .06, 0, g); f.rotation.x = -Math.PI/2; if(crystal) for(const s of [-.7, 0, .7]) add(box(.04, .03, N*2), STEEL, s, .05, 0, g); const r = add(ubox(N*2 + .1, .16, N*2 + .1), m, 0, 2.36, 0, g, true); r.userData.noOcc = true; add(box(.1, 2.6, .1), DARK, 0, 3.6, 0, g, true); add(box(.3, .3, 1), DARK, 0, 4.9, 0, g, true); return W.pack(g); };
  LEVELS.yeosu = {
    name:'麗水 海上ケーブルカー', env:'sea', amb:'river', closeCam:3.2, day:6,
    introCam:{pos:V(34, 12, 12), look:V(-10, -14, -190)},
    intro:{eyebrow:'6日目 · 여수 · 午後', title:'海の上を、ロープウェイで突山へわたろう', text:'麗水（ヨス）の海上ケーブルカーは、陸地と突山島（トルサンド）を結んで海の上を1.5kmほど渡ります。床が透明な「크리스탈 캐빈」と、ふつうの「일반 캐빈」の2種類。わたった先の突山は、から菜のキムチ「갓김치」で有名です。料金はゲーム内の設定です。', goal:'キャビンに乗って突山へわたり、갓김치を買う'},
    quests:[{id:'wk_ys_diff', title:'2つのキャビンのちがいを聞く', hint:'「뭐가 달라요?」', done:done('ysDiff')}, {id:'wk_ys_bridge', title:'橋の名前を聞く', hint:'キャビンでとなりの人に', done:done('ysBridge')}, {id:'wk_ys_photo', title:'座ったまま写真を撮る', hint:'キャビンの中で', done:done('ysPhoto')}, {id:'wk_ys_pack', title:'日本に持って帰れるか聞く', hint:'갓김치の店で', done:done('ysPack')}],
    build(){ K.rebuilt(3, B => this.lay(B)); },
    lay(B){   // B: the kit of the rebuilt harbour, or null
      const A = this; A.rects = []; A.circles = []; A.ride = 0; A.phase = 'dock';
      W.sea(A, {x:0, z:-170, w:1500, d:1500, y:SEA, color:0x1f6a80, wave:1.1, size:.5});
      const land = (x, z, w, d, h, c='#c9d6a6') => { const m = add(ubox(w, h, d), PBR('grass', 6, {color:c}), x, SEA + h/2 - 1, z, K.LR); m.userData.noOcc = true; return m; };
      /* near side: a wooded cliff with the station; far side: Dolsan */
      const cliff = (z, s) => { for(let i=0;i<5;i++){ const r = 62 - i*9, h = 11, y = SEA - 2 + i*9.1; const m = add(new THREE.CylinderGeometry(r - 6, r, h, 28), PBR(i ? 'grass' : 'sago', 5, {color:i ? '#b7cb90' : '#a89d8a'}), i*2, y + h/2, z + s*(48 - i*3), K.LR, true); m.scale.x = 1.7; m.userData.noOcc = true; } }; if(!B){ cliff(12, 1); cliff(FAR - 26, -1); }
      const trees = (n, z0, s) => { for(let i=0;i<n;i++){ const x = rand(-52, 52); if(Math.abs(x) < 13) continue; tree(x, z0 + s*rand(2, 22), {h:rand(6, 9), kind:pick(['pine', 'pine', 'zelkova'])}).position.y = rand(-9, -4); } }; if(B){ B.headland(-18, 1, SEA, [10, 30], 10); B.headland(FAR + 14, -1, SEA, [20, 84], 26); B.station(-6, 22, -1); B.station(FAR - 13, FAR + 5, 1); A.rects.push(...B.platform()); } else { trees(16, 2, 1); trees(16, FAR - 6, -1); }
      floorPBR(17, 26, 0, 0, 9, 'granite', 2, {color:'#f0e4d0'}); boxPBR(17, 40, 24, 0, -20.1, 10, 'concrete', 4, {color:'#d5d8d8'}, K.LR); { const c = add(box(18, .5, 28), std('#f4f6f7', .4, .2), 0, 6, 8, K.LR, true); c.userData.ceiling = true; } for(const s of [-1, 1]){ add(box(.12, 5.8, 26), GLASS_TINT, s*8.4, 2.9, 9); for(let z=-3;z<=21;z+=6) add(box(.3, 6, .3), WHITE, s*8.4, 3, z, K.LR, true); } add(ubox(17, 6, .3), PBR('tile', 1.5, {color:'#e8ecee'}), 0, 3, 22, K.LR, true);
      face(signCanvas(1536, 256, '#e0592a', [['여수 해상케이블카', 150, '#fff', 142], ['YEOSU MARITIME CABLE CAR', 54, '#ffe4d6', 220]]), 8.4, 1.4, 0, 4.7, 21.8, Math.PI); hangSign(signCanvas(1024, 256, '#1b3a5c', [['크리스탈 캐빈  ←   →  일반 캐빈', 64, '#fff', 116], ['床が透明 · ふつう', 48, '#bfe3f7', 200]]), 0, 3.7, 2, 4.6, 1.15, 5.8);
      add(box(4.4, 1.05, 1), std('#e0592a', .5), -5.6, .53, 13, K.LR, true); add(box(4.4, 1.2, .05), GLASS, -5.6, 1.7, 12.6); A.rects.push([-8, -3.2, 12.3, 14.6]); A.clerk = idlePerson(-5.6, 0, 14, Math.PI, {top:'#e0592a', bottom:'#1b2230', hair:HAIRS[2], skin:SKINS[0], hairStyle:'pony', fem:true, height:1.63, lanyard:true}); wander({x:[-2, 7], z:[8, 19], y:0}, 5);
      for(const s of [-1, 1]) add(new THREE.TorusGeometry(2.2, .16, 10, 40), std('#e0592a', .4, .3), s*2.6, 5.2, -1, K.LR).rotation.x = Math.PI/2; for(const x of [-8.2, 8.2]) A.rects.push([x - .3, x + .3, -3, 22]); for(const s of [-1, 1]){ add(box(6, 1, .1), GLASS_TINT, s*5.4, .5, -3.6); add(box(6, .07, .12), STEEL, s*5.4, 1.02, -3.6, K.LR, true); }
      /* the far station and the kimchi street */
      floorPBR(17, 24, 0, 0, FAR - 8, 'granite', 2, {color:'#d8dadb'}); boxPBR(17, 40, 22, 0, -20.1, FAR - 9, 'concrete', 4, {color:'#d5d8d8'}, K.LR); add(box(18, .5, 18), std('#f4f6f7', .4, .2), 0, 6, FAR - 4, K.LR, true).userData.ceiling = true; for(const s of [-1, 1]) for(let z=0;z<=12;z+=6) add(box(.3, 6, .3), WHITE, s*8.4, 3, FAR + 3 - z, K.LR, true);
      floorPBR(26, 60, 0, -.01, FAR - 48, 'pavers', 1.7, {color:'#cfc7b9'}); floorPBR(7, 60, 0, .01, FAR - 48, 'asphalt', 3); boxPBR(70, 40, 60, 0, -20.2, FAR - 49, 'sago', 5, {color:'#b9b29f'}, K.LR); const shops = [['돌산 갓김치', '元祖 · 갓김치', '#2f7d3b'], ['여수 밥상', 'YEOSU TABLE', '#a8432c'], ['갓김치 명가', '택배 가능', '#1f6f3e'], ['바다 카페', 'SEA VIEW CAFE', '#2f7fa0'], ['게장 백반', 'CRAB SET MEAL', '#b5652a'], ['건어물', 'DRIED FISH', '#5a4a7a']];
      shops.forEach(([ko, en, c], i) => { const s = i % 2 ? 1 : -1, z = FAR - 26 - (i >> 1)*13; building({x:s*11.5, z, w:11.5, d:9, h:rand(6, 8), ry:-s*Math.PI/2, style:'tile', shop:ko, sub:en, shopColor:c, clutter:true}); A.rects.push([s > 0 ? 6.6 : -17, s > 0 ? 17 : -6.6, z - 6, z + 6]); });
      const st = new THREE.Group(); st.position.set(-5.6, 0, FAR - 26); K.LR.add(st); add(box(1.4, .8, 5), std('#e9e4d8', .5), 0, .4, 0, st, true); for(let i=0;i<8;i++){ const z = -2.1 + i*.6; add(new THREE.CylinderGeometry(.24, .2, .16, 20), i % 2 ? std('#c62828', .4) : std('#e9ecee', .3, .4), 0, .88, z, st, true); for(let k=0;k<12;k++){ const f = add(box(.05, .015, .26), std(pick(['#5f7a2c', '#7c3a1f', '#a8371c', '#6d8a34', '#b5482a']), .35), rand(-.12, .12), .97 + rand(0, .05), z + rand(-.1, .1), st); f.rotation.set(rand(-.3, .3), rand(0, 3), rand(-.3, .3)); } } if(B){ B.stallRoof(st, 2.5, 5.8, '#2f7d3b'); B.onggi([...Array.from({length:14}, (_, i) => [-6.3 + (i % 2)*.75, FAR - 32 - (i >> 1)*.8, .9 + (i*7 % 5)*.08]), ...Array.from({length:8}, (_, i) => [6.3 - (i % 2)*.7, FAR - 31.5 - (i >> 1)*.75, .85 + (i*3 % 4)*.1])]); A.rects.push([-6.6, -5, FAR - 37.4, FAR - 31.4], [5.1, 6.6, FAR - 34.3, FAR - 31]); } else add(box(2.4, .07, 5.6), std('#2f7d3b', .7), .2, 2.7, 0, st, true); for(const z of [-2.6, 2.6]) add(box(.05, 2.7, .05), STEEL, .9, 1.35, z, st); A.rects.push([-6.6, -4.7, FAR - 28.8, FAR - 23.2]);
      if(!B) for(const z of [-24.4, -27.4]) for(let i=0;i<3;i++) add(new THREE.CylinderGeometry(.32, .26, .7, 18), std('#5a3a26', .35), -5.4 + i*.02, .35, FAR + z - 3.6 - i*.7, K.LR, true); A.seller = idlePerson(-6.9, 0, FAR - 26, Math.PI/2, {top:'#b04a78', apron:'#2f7d3b', bottom:'#33383f', hair:HAIRS[0], skin:SKINS[3], hairStyle:'bun', fem:true, height:1.57}); wander({x:[-2.8, 2.8], z:[FAR - 74, FAR - 18], y:0}, 8);
      /* cables, a tower on each cliff, more cabins going the other way */
      const cb = std('#2a2f35', .5, .6), seg = 26; for(const x of [-2.6, 2.6]) for(let i=0;i<seg;i++){ const z0 = -2 + (FAR + 4)*i/seg, z1 = -2 + (FAR + 4)*(i + 1)/seg, y0 = cableY(z0) + 5, y1 = cableY(z1) + 5, len = Math.hypot(z1 - z0, y1 - y0), c = add(new THREE.CylinderGeometry(.05, .05, len, 6), cb, x, (y0 + y1)/2, (z0 + z1)/2); c.rotation.x = Math.atan2(z1 - z0, y1 - y0); c.userData.noOcc = true; }
      A.cab = cabin(true, '#2f9bc4'); A.cab.position.set(-2.6, 0, -2); A.cab2 = cabin(false, '#e0592a'); A.cab2.position.set(2.6, 0, -2); A.others = []; for(let i=0;i<6;i++){ const c = cabin(false, pick(['#e0592a', '#f2b632', '#2f9bc4', '#d8392c'])); c.userData.z = -40 - i*48; c.userData.x = i % 2 ? 2.6 : -2.6; A.others.push(c); } A.noMirror = [...A.others, A.cab2];
      /* the bay: bridges, islands, the harbour town */
      if(B){
        B.bridge(-190, SEA + 20, -176, 130, 40, 1.25, SEA); B.bridge(168, SEA + 22, -150, 110, 36, -1.15, SEA);
        for(const k of [-1, 1]){ B.quay(k*178, 24, 160, 24, SEA + 3); B.quay(k*166, FAR - 6, 140, 20, SEA + 3); }
        const hills = [[-180, 104, 112, 46], [180, 104, 112, 46], [-168, FAR - 76, 100, 42], [168, FAR - 76, 100, 42]].map(([x, z, r, h]) => B.isle(x, z, r, h, SEA)), at = (x, z) => Math.max(SEA + 3, ...hills.map(f => f(x, z) + .8));
        B.town(Array.from({length:260}, (_, i) => { const k = i % 2 ? 1 : -1, over = i % 3 === 2, x = k*(104 + (i*53 % (over ? 124 : 150))), z = over ? FAR - 5 - (i*29 % 58) : 20 + (i*37 % 66); return [x, at(x, z), z, 8 + i*7 % 6, i % 13 === 4 ? 15 + i % 8 : 4 + i*5 % 5, 8 + i % 4, ((i*13 % 9) - 4)*.06]; }));
        for(const [x, z, r, h] of [[-60, 250, 130, 84], [120, 260, 120, 96], [-90, FAR - 190, 130, 84], [120, FAR - 200, 130, 96], [-340, -260, 100, 50], [350, -200, 96, 56], [-430, -60, 110, 60], [430, -20, 90, 44], [262, -330, 60, 36], [-242, -30, 54, 30], [-148, -322, 46, 28], [112, -272, 44, 28], [222, -26, 50, 30], [44, -205, 15, 9]]) B.isle(x, z, r, h, SEA);
      }else{
      W.stayed(-190, SEA + 20, -176, 130, {color:'#e9eef0', h:38, ry:1.25}); W.stayed(150, SEA + 20, -150, 120, {color:'#f0ece0', h:34, ry:-1.15});
      const H = {cols:['#f0ece2', '#e2d9c9', '#d9e3e8', '#f3dcc8', '#dfe8dc']}; W.houses(Array.from({length:150}, (_, i) => { const s = i % 2 ? 1 : -1, z = rand(20, 100); return [s*rand(112, 260), SEA + 3 + Math.max(0, (z - 20)*.25), z, rand(8, 13), rand(4, 19), rand(8, 11), rand(-.2, .2), pick(H.cols)]; }), {far:true}); W.houses(Array.from({length:70}, (_, i) => { const s = i % 2 ? 1 : -1, z = rand(FAR - 60, FAR - 4); return [s*rand(112, 230), SEA + 5, z, rand(8, 12), rand(3, 9), rand(8, 10), rand(-.2, .2), pick(H.cols)]; }), {far:true}); land(0, 110, 480, 190, 3, '#cfcab8'); for(const s of [-1, 1]) land(s*150, FAR - 90, 240, 180, 5);
      for(const [x, z, r, h] of [[-120, 190, 100, 80], [90, 200, 120, 90], [-160, FAR - 110, 110, 74], [150, FAR - 120, 120, 84], [-330, -260, 90, 50], [340, -190, 100, 56], [-420, -60, 110, 60], [430, -20, 90, 44], [270, -330, 60, 40], [-260, -120, 34, 22]]){ const m = W.island(x, z, r, h, pick(['#567a50', '#5f8257', '#4f7350'])); m.position.y += SEA; }
      }
      A.boats = []; for(let i=0;i<9;i++) A.boats.push(W.boat(rand(-120, 120), rand(-290, -40), rand(0, 6), {y:SEA, len:rand(12, 22), band:pick(['#2d6fb5', '#c0392b', '#2e8b57'])})); add(box(90, 3, 8), PBR('concrete', 3), -90, SEA + 1, 4, K.LR); W.lighthouse(-46, SEA + 2.4, 0, '#d8392c', 10);
    },
    spawn(){ S.lvl = 'G'; wipe('ys'); return {pos:V(1, 0, 15), face:V(0, 0, -1), suitcase:false, pose:'free'}; },
    ceil(){ return this.phase === 'ride' ? 60 : player.position.z > FAR - 12 ? 5.4 : 60; }, floorY(){ return this.phase === 'ride' ? player.position.y : 0; },
    objective(){ const s = S.wk; return this.phase === 'ride' ? '景色をながめよう。となりの人にも話しかけてみて' : this.phase === 'over' ? (s.ysKimchi ? '通りの奥へ。夜の海を見に行く' : '突山の通りで、갓김치の店をさがす') : !s.ysTicket ? 'きっぷ売り場で、キャビンの種類をえらぶ' : `${s.ysCrystal ? '左の青い「크리스탈 캐빈」' : '右の「일반 캐빈」'}に乗る`; },
    target(){ const s = S.wk; return this.phase === 'ride' ? null : this.phase === 'over' ? (s.ysKimchi ? [0, 0, FAR - 72] : [-3.8, 0, FAR - 26]) : !s.ysTicket ? [-5.6, 0, 11.4] : [s.ysCrystal ? -2.6 : 2.6, 0, .4]; },
    bounds(p){ return this.phase === 'over' ? [p.z > FAR - 20 ? -7 : -6.2, p.z > FAR - 20 ? 7 : 6.2, FAR - 74, FAR - 2] : this.phase === 'ride' ? [-9, 9, FAR - 5, 5] : [-7.6, 7.6, -2.6, 21]; }, 
    canStand(){ return false; }, canSkip(){ return this.phase === 'ride' && this.ride > .08; }, skip(){ this.ride = Math.max(this.ride, .93); },
    board(){ const A = this; A.my = S.wk.ysCrystal ? A.cab : A.cab2; A.mx = A.my.position.x; A.phase = 'ride'; A.ride = 0; W.sit(A.mx - .7, -2, [1, 0]); cam.yaw = -Math.PI/2 + .4; cam.distT = 2.9; A.mate = idlePerson(0, 0, 0, -Math.PI/2, {top:'#7fa08a', bottom:'#3b4252', hair:'#8a8784', skin:SKINS[1], hairStyle:'bob', fem:true, height:1.58}); A.mate.userData.pose = 'sit'; A.mate.userData.dynamic = true; tone([880, 660], 'sine', .1, .06); setTimeout(() => { if(K.LEVEL === A && !S.ui) both(L('바람이 불면 흔들릴 수 있어요.')); }, 1800); if(K.LEVEL.others) refreshHUD(); },
    spots(){ const s = () => S.wk, dock = () => this.phase === 'dock', ride = () => this.phase === 'ride', over = () => this.phase === 'over'; const go = cr => () => { if(!s().ysTicket){ W.nag('표 먼저 사세요', '先に左の売り場で切符を買おう'); return; } if(!!s().ysCrystal !== cr){ W.nag(cr ? '일반 표예요' : '크리스탈 표예요', cr ? 'ふつうのキャビンの切符です。右側へ' : 'クリスタルの切符です。左側へ'); return; } this.board(); }; return [
      {x:-5.6, z:11.4, r:1.8, label:'きっぷ売り場で話す', sub:'여수 해상케이블카', when:dock, run:() => { learn(L('여수 해상케이블카')); openDialog('wkCable'); }},
      {x:-2.6, z:.4, r:1.5, label:'クリスタルに乗る', sub:'크리스탈 캐빈', when:dock, run:go(true)}, {x:2.6, z:.4, r:1.5, label:'ふつうのに乗る', sub:'일반 캐빈', when:dock, run:go(false)},
      {obj:player, r:9, label:'となりの人に聞く', sub:'저 다리…', when:() => ride() && this.ride > .12 && !s().ysBridge, run:() => openDialog('wkMate')},
      {obj:player, r:9, label:'座ったまま写真を撮る', sub:'사진', when:() => ride() && this.ride > .3 && !!s().ysBridge && !s().ysPhoto, run:() => { s().ysPhoto = true; snapPhoto({face:[1, 0], dist:2.7, pitch:.1, pose:'sit', key:'yeosu', caption:'여수 · 해상케이블카', title:'海の上のロープウェイ', note:'うしろに見えるのは、麗水の港と橋。'}); }},
      {obj:player, r:9, label:'立ってみる', sub:'일어서기', when:() => ride() && this.ride > .55 && this.ride < .8 && !!s().ysPhoto, run:() => fail('wkCabin')},
      {x:-3.8, z:FAR - 26, r:1.8, label:'갓김치の店で話す', sub:'돌산 갓김치', when:over, run:() => openDialog('wkKimchi')},
      {x:0, z:FAR - 72, r:2.2, label:'夜の海を見に行く', sub:'여수 밤바다', when:over, run:() => { if(!s().ysKimchi){ W.nag('갓김치 먼저!', '先に갓김치の店によっていこう'); return; } chapterClear('yeosunight'); }}
    ]; },
    update(dt, t){
      const A = this; W.seaTick(A, dt); W.bob(A.boats, t); for(const c of A.others){ const u = c.userData; u.z += (u.x > 0 ? 1 : -1)*dt*7; if(u.z > -14) u.z = FAR + 12; if(u.z < FAR + 12) u.z = -14; c.position.set(u.x, cableY(u.z), u.z); c.visible = !(A.phase === 'ride' && u.x === A.mx && Math.abs(u.z - A.my.position.z) < 13); }
      if(A.phase !== 'ride') return;
      if(S.ui !== 'fail') A.ride += dt/46*(A.ride < .06 || A.ride > .95 ? .45 : 1); const k = Math.min(1, A.ride), z = -2 + (FAR + 4)*k, y = cableY(z), sw = Math.sin(t*1.1)*.02*Math.min(1, k*8); A.my.position.set(A.mx, y, z); A.my.rotation.z = sw; player.position.set(A.mx - .7, y + .02, z); A.mate.position.set(A.mx + .7, y + .02, z + .3); K.buddyPlace();
      if(k >= 1 && !S.ui){ A.phase = 'over'; A.mate.visible = false; W.stand(A.mx*.6, FAR - 5); facing.set(0, 0, -1); wantFace.set(0, 0, -1); cam.yaw = 0; cam.distT = 6; K.buddyPlace(); chime(); toast('돌산 도착!', '突山に着いた。まっすぐ行くと갓김치の通り', 2600); refreshHUD(); }
    },
    map(){ const z = player.position.z; return this.phase === 'dock' ? {label:'ケーブルカー乗り場', x0:-10, x1:10, z0:-5, z1:23, blocks:[[-8, -3.2, 12.3, 14.6]], pois:[[-5.6, 13, '券', '#e0592a', 'きっぷ売り場'], [-2.6, -1, '晶', '#2f9bc4', 'クリスタル'], [2.6, -1, '普', '#e0592a', 'ふつう']]} : this.phase === 'ride' ? {label:'麗水の海の上', x0:-60, x1:60, z0:z - 60, z1:z + 60, blocks:[], stripes:[[-60, 60, FAR, 0, '#5fa0b4']], pois:[]} : {label:'突山', x0:-18, x1:18, z0:FAR - 76, z1:FAR, blocks:this.rects.filter(r => r[2] < FAR - 14), pois:[[-5.6, FAR - 26, '갓', '#2f7d3b', 'カッキムチの店'], [0, FAR - 72, '夜', '#2b3a66', '夜の海へ']]}; }
  };
  Object.assign(DLG, {
    wkCable:{who:'きっぷ売り場の職員', look:[-5.6, 14], color:'#e0592a', start:() => S.wk.ysTicket ? 'c5' : 'c1', nodes:{
      c1:{npc:L('일반 캐빈하고 크리스탈 캐빈이 있어요.'), choices:[{...L('뭐가 달라요?'), act:() => { S.wk.ysDiff = true; learn(L('일반 캐빈')); learn(L('크리스탈 캐빈')); }, next:'c2'}, {...L('일반 캐빈'), act:() => cab(false), next:'c5'}, {...L('크리스탈 캐빈'), act:() => cab(true), next:'c5'}]},
      c2:{npc:L('크리스탈은 바닥이 투명해요.'), choices:[{...L('무서울 것 같아요. 일반으로 할게요.'), act:() => cab(false), next:'c5'}, {...L('그럼 크리스탈로 할게요.'), act:() => cab(true), next:'c5'}]},
      c5:{npc:L('바람이 불면 흔들릴 수 있어요.'), end:true}
    }},
    wkMate:{who:'いっしょに乗った人', color:'#5f7d4a', start:() => 'm1', nodes:{ m1:{npc:L('바다가 보여요!'), choices:[{...L('저 다리 이름이 뭐예요?'), act:() => { S.wk.ysBridge = true; }, next:'m2'}]}, m2:{npc:L('돌산대교예요. 밤에 더 예뻐요.'), end:true} }},
    wkKimchi:{who:'갓김치の店主', look:[-6.9, FAR - 26], color:'#2f7d3b', start:() => S.wk.ysKimchi ? 'k7' : 'k1', nodes:{
      k1:{npc:L('갓김치 맛 좀 보고 가세요.'), choices:[{...L('갓이 뭐예요?'), next:'k2'}, {...L('조금 맵지만 맛있어요.'), next:'k3'}]},
      k2:{npc:L('여수에서 나는 채소예요. 조금 매워요.'), choices:[{...L('조금 맵지만 맛있어요.'), act:() => { learn(L('돌산 갓김치')); }, next:'k3'}]},
      k3:{npc:L('택배로도 보내 드려요.'), choices:[{...L('일본에 가져갈 수 있어요?'), act:() => { S.wk.ysPack = true; }, next:'k4'}, {...L('작은 걸로 하나 주세요.'), act:() => { S.wk.ysKimchi = true; showCup(true, 'bag'); toast('갓김치 GET', '小さい袋 · ₩10,000（カード）', 2200); }, next:'k5'}]},
      k4:{npc:L('냄새가 나니까 진공 포장해 드릴게요.'), choices:[{...L('작은 걸로 하나 주세요.'), act:() => { S.wk.ysKimchi = true; showCup(true, 'bag'); toast('갓김치 GET', '真空パック · ₩10,000（カード）', 2200); }, next:'k5'}]},
      k5:{npc:L('김치는 꼭 부치는 짐에 넣으세요.'), choices:[{...L('감사합니다.'), end:true}]}, k7:{npc:L('김치는 꼭 부치는 짐에 넣으세요.'), end:true}
    }}
  });
  const cab = cr => { S.wk.ysTicket = true; S.wk.ysCrystal = cr; toast('탑승권 GET', cr ? 'クリスタル（床が透明）· 左側の青いキャビン' : 'ふつう · 右側のオレンジのキャビン', 2400); };

  /* ---------- Yeosu by night: red tents along the sea wall, the bridge changing colour ---------- */
  W.miss('wkRubbish', {title:'ごみを置いたまま席を立った', who:'屋台の店主', ko:'쓰레기는 가져가 주세요.', tip:'海辺の屋台や公園では、自分のごみは持ち帰るか、分別ごみ箱へ。席を立つ前に、まわりを見てみよう。'});
  LEVELS.yeosunight = {
    name:'麗水 ロマン屋台通り', env:'cityNight', amb:'river', closeCam:3.2, day:6,
    introCam:{pos:V(24, 7, 12), look:V(6, 6, -70)},
    intro:{eyebrow:'6日目 · 여수 밤바다 · 夜', title:'夜の海を見ながら、屋台で夕ごはん', text:'「여수 밤바다（麗水の夜の海）」は、大ヒットした歌の題名にもなりました。海沿いの낭만포차通りには赤いテントの屋台が並び、向こうの突山大橋は夜になると色が変わります。値段はゲーム内の設定です。', goal:'屋台で注文して食べ、海をバックに写真を撮る'},
    quests:[{id:'wk_yn_what', title:'おすすめを聞く', hint:'「뭐가 제일 맛있어요?」', done:done('ynAsk')}, {id:'wk_yn_talk', title:'となりの席の人と話す', hint:'食べたあとで', done:done('ynTalk')}, {id:'wk_yn_busk', title:'路上ライブを見る', hint:'道の奥の人だかり', done:done('ynBusk')}, {id:'wk_yn_clean', title:'ごみを片付けてから席を立つ', hint:'テーブルの上に注目', done:() => !!S.wk.ynClean && !S.fails.includes('wkRubbish')}],
    build(){ K.rebuilt(3, B => this.lay(B)); },
    lay(B){
      const A = this; if(B) B.nightSky(); A.rects = []; A.circles = []; W.sea(A, {x:206, z:-40, w:400, d:900, y:-1.6, color:0x0a1826, sun:0x000000, wave:.7, size:1.2});
      floorPBR(24, 130, -5, 0, -30, 'pavers', 1.6, {color:'#a9a196'}); boxPBR(1.1, 2.6, 130, 6.6, -1, -30, 'granite', 1.8, {}, K.LR, true); for(let z=30;z>=-90;z-=2.4){ add(box(.07, .95, .07), STEEL, 6.5, .78, z, K.LR); } add(box(.09, .06, 130), STEEL, 6.5, 1.25, -30); floorPBR(12, 130, -22, -.02, -30, 'asphalt', 4);
      for(let i=0;i<9;i++) building({x:-35, z:20 - i*14, w:13, d:12, h:rand(9, 24), ry:Math.PI/2, style:pick(['tile', 'concrete']), shop:pick(['게장', '횟집', '모텔', '카페', '노래방']), sub:pick(['YEOSU', 'OPEN 24H', 'SEA FOOD']), lit:true, clutter:true});
      const nm = ['1호 낭만포차', '2호 바다포차', '3호 여수포차', '4호 밤바다', '5호 돌문어네', '6호 삼합포차']; A.tents = nm.map((n, i) => { const c = i % 3 === 2 ? '#d86a1f' : '#d8392c', z = 6 - i*8.6; if(!B) return W.pocha(-5.4, z, n, {ry:Math.PI/2, color:c}); lightPool(-5.4, .012, z, 5, '#ffb066', .4); return B.tent(-5.4, z, Math.PI/2, c, i, g => face(signCanvas(1024, 160, i % 3 === 2 ? '#a34a10' : '#9c2015', [[n, 100, '#fff6dc', 116]]), 4.6, .72, 0, 2.72, 2.92, 0, g)); }); if(B) B.cords(Array.from({length:7}, (_, i) => 9 - i*8.6), -2, 6.1, 3.5, .5); nm.forEach((n, i) => { const z = 6 - i*8.6; A.rects.push([-8.2, -7, z - 2.6, z + 2.6]); idlePerson(-7.6, 0, z + .6, Math.PI/2, {top:'#f2f2f0', apron:'#c62828', bottom:'#2b2f36', hair:HAIRS[i % 5], skin:SKINS[i % 4], hairStyle:i % 2 ? 'short' : 'bun', fem:!(i % 2), height:1.64, pose:'cook'}); const g = new THREE.Group(); g.position.set(-7, 0, z - .6); g.rotation.y = Math.PI/2; K.LR.add(g); stallFood(['skewer', 'bindae', 'yukhoe'][i % 3], g, .95, 0, 2.4, .6); if(QS().dust) makeSteam(-7, 1.3, z - .6); for(const q of [-1.2, 1.2]){ if(i !== 1 || q > 0){ W.table(-4.4, z + q); A.circles.push([-4.4, z + q, 1]); for(const s of [-1, 1]) if(Math.random() < QS().crowd*.45) idlePerson(-4.4 + s*.85, 0, z + q, -s*Math.PI/2, null).userData.pose = pick(['sitEat', 'sit']); } } });
      A.tz = -2.6 - 1.2; W.table(-4.4, A.tz); A.circles.push([-4.4, A.tz, .55]); A.dish = new THREE.Group(); A.dish.position.set(-4.4, .74, A.tz); A.dish.visible = false; K.markDyn(A.dish); K.LR.add(A.dish); W.seafoodRamen(A.dish);
      A.mate = idlePerson(-3.55, 0, A.tz, -Math.PI/2, {top:'#5a7fa6', bottom:'#33383f', hair:HAIRS[1], skin:SKINS[1], hairStyle:'short', height:1.75}); A.mate.userData.pose = 'sit'; A.owner = idlePerson(-6.2, 0, -2.6, Math.PI/2, {top:'#c9582e', apron:'#2b2f36', bottom:'#33383f', hair:HAIRS[0], skin:SKINS[3], hairStyle:'bun', fem:true, height:1.6}); A.rects.push([-6.5, -5.9, -2.9, -2.3]);
      noticeBoard(A, -2, -.4, Math.PI/2 - .5, signCanvas(640, 460, '#22140e', [['오늘의 메뉴', 76, '#ffd34a', 96], ['돌문어 삼합  39,000', 52, '#fff', 200], ['해물라면  12,000', 52, '#fff', 290], ['사이다  3,000', 52, '#fff', 380]]), 1.4, 1); hangSign(signCanvas(1536, 220, '#7a1f16', [['낭만포차 거리', 150, '#ffe3a8', 160]]), -.8, 3.7, 12, 6.4, .92, 4.6); for(const s of [-1, 1]) add(box(.16, 4.6, .16), DARK, -.8 + s*3.4, 2.3, 12, K.LR, true), A.circles.push([-.8 + s*3.4, 12, .25]);
      for(let i=0;i<7;i++){ const z = 9 - i*8.6; for(let k=0;k<10;k++){ const x = -2 + k*.9; add(new THREE.SphereGeometry(.06, 8, 6), glowC(pick(['#ffd36a', '#ffe3a8', '#ffb86a']), 2.4), x, 3.5 - Math.sin(k/9*Math.PI)*.5, z); } add(new THREE.CylinderGeometry(.05, .06, 3.7, 8), DARK, 6, 1.85, z, K.LR, true); lightPool(2.4, .015, z, 5, '#ffc98a', .28); }
      /* busking at the end of the wall */
      const bz = -52; A.busk = idlePerson(3.4, 0, bz, -.6, {top:'#2b2f36', jacket:'#7a5a3a', bottom:'#3b4c6b', hair:HAIRS[2], skin:SKINS[0], hairStyle:'short', height:1.78, pose:'hold'}); const gt = new THREE.Group(); gt.position.set(3.25, .95, bz + .28); gt.rotation.set(.1, -.6, .5); K.LR.add(gt); const wd = std('#b5733a', .3); for(const [y, r] of [[-.12, .19], [.12, .14]]){ const b = add(new THREE.CylinderGeometry(r, r, .09, 20), wd, 0, y, 0, gt, true); b.rotation.x = Math.PI/2; } add(box(.05, .6, .03), std('#3a2a1c', .5), 0, .5, 0, gt, true); add(new THREE.CylinderGeometry(.05, .05, .1, 12), BLACK, 0, 0, .012, gt).rotation.x = Math.PI/2; add(box(.5, .7, .4), BLACK, 4.6, .35, bz - .2, K.LR, true); add(new THREE.CylinderGeometry(.015, .015, 1.4, 6), STEEL, 3.1, .7, bz + .7); add(new THREE.SphereGeometry(.045, 10, 8), DARK, 3.1, 1.44, bz + .66); lightPool(3.4, .02, bz, 3.4, '#ffe0b0', .7); A.rects.push([2.4, 5.2, bz - .7, bz + .9]); for(let i=0;i<8;i += QS().crowd < .8 ? 2 : 1){ const a = .1 + i*.3; idlePerson(3.2 - Math.sin(a)*3.6, 0, bz + Math.cos(a - .6)*3.9, Math.PI + a - .8, null); }
      bench(4.6, -20, Math.PI/2); bench(4.6, -34, Math.PI/2); wander({x:[-1.6, 4], z:[-42, 10], y:0}, 8);
      /* across the water: the bridge in changing light, the lit hillside of Dolsan */
      if(B){ A.wash = B.bridge(112, 15, -128, 86, 36, .5, -1.6, true, -.8); B.isle(36, -121, 46, 25, -1.6, true); for(let i=0;i<6;i++) glowSprite(8 + i*9, 1.6, -80 + Math.abs(i - 2.5)*-3, 5, '#ffc98a', .5); B.nightCable([70, 34, -210], [150, 40, 40], 9, 9); } else { A.br = W.stayed(112, 15, -128, 86, {color:'#dfe6f5', h:34, ry:.5, night:'#8fd0ff'}); A.wash = [0, 1].map(i => { const s = glowSprite(0, 0, 0, 52, '#ffffff', .5, false); if(s){ s.position.set(112 + (i ? 1 : -1)*43*Math.cos(.5), 34, -128 - (i ? 1 : -1)*43*Math.sin(.5) + 2); K.markDyn(s); if(s.material) { s.material = s.material.clone(); } } return s; }); }
      if(B) B.town(Array.from({length:210}, (_, i) => { const x = 124 + (i*47 % 96); return [x, Math.max(0, (x - 124)*.3), -215 + i*1.95, 6 + i % 4, i % 11 === 3 ? 13 : 4 + i*3 % 5, 6 + i % 3, ((i*7 % 9) - 4)*.07]; }), true); else W.houses(Array.from({length:150}, (_, i) => { const x = rand(118, 225); return [x, Math.max(0, (x - 118)*.34), -200 + i*2.6, rand(6, 10), rand(5, 11), rand(6, 9), 0, pick(['#4a535f', '#565048', '#3f4a58'])]; }), {night:true, far:true}); for(let i=0;i<14;i++) glowSprite(116, 2, -190 + i*26, 7, pick(['#ffd79a', '#ffc070', '#9fd0ff']), .6);
      for(const [x, z, r, h] of [[220, -90, 90, 52], [240, 60, 110, 60], [60, -330, 120, 46], [170, -260, 110, 56]]) B ? B.isle(x, z, r, h, -1.6, true) : W.island(x, z, r, h, '#1c2a33'); A.boats = []; for(let i=0;i<6;i++) A.boats.push(W.boat(13 + (i % 2)*5, 14 - i*15, rand(-.2, .2), {y:-1.6, len:rand(9, 12), lamps:i % 3 === 0 ? 'on' : null})); W.lighthouse(48, -1, -66, '#d8392c', 9); boxPBR(3, 2, 30, 48, -1, -54, 'concrete', 3, {}, K.LR); glowSprite(48, 7, -66, 9, '#ff6a5a', .7);
    },
    spawn(){ S.lvl = 'G'; wipe('yn'); return {pos:V(.6, 0, 15), face:V(0, 0, -1), suitcase:false, pose:'free'}; },
    ceil(){ return 60; },
    objective(){ const s = S.wk; return !s.ynOrder ? '「2호 바다포차」のテーブルに座って注文する' : !s.ynEat ? '料理が来るのを待つ' : !s.ynClean ? 'テーブルのごみを片付けて、席を立つ' : !s.ynPhoto ? '手すりの前で、橋をバックに写真を撮る' : '海沿いを歩いて宿へ（1日の終わり）'; },
    target(){ const s = S.wk; return !s.ynOrder ? [-3.2, 0, -5] : !s.ynClean ? null : !s.ynPhoto ? [5.2, 0, -14] : [1, 0, -62]; },
    bounds(p){ return p.z < 9 ? [-6.8, 5.9, -65, 17] : [-4, 5.9, -65, 17]; },
    leave(){ W.stand(-3, -5.3); S.wk.ynClean = true; this.dish.visible = false; refreshHUD(); },
    spots(){ const s = () => S.wk, sit = () => !!this.seated; return [
      W.sign(-1.2, 0, ['오늘의 메뉴', '낭만포차 거리'], '「삼합」は3つの具をいっしょに食べる料理。麗水では、イシダコ・豚肉・갓김치の組み合わせが名物です。', {look:[-2, -.4], r:1.5, when:() => !sit()}),
      {x:-3.2, z:-5, r:1.6, label:'席に座る', sub:'2호 바다포차', when:() => !sit() && !s().ynOrder, run:() => openDialog('wkSeat', [-3.55, this.tz])},
      {obj:player, r:9, label:'となりの人と話す', sub:'여수 밤바다', when:() => sit() && !!s().ynEat && !s().ynTalk, run:() => openDialog('wkSeaMate')},
      {obj:player, r:9, label:'ごみを片付けて立つ', sub:'쓰레기', when:() => sit() && !!s().ynEat && !!s().ynTalk && !!s().ynTried, run:() => { this.leave(); beepOK(); toast('깨끗!', '缶と紙コップを分別ごみ箱へ。マナー満点！', 2200); }},
      {obj:player, r:9, label:'会計して立つ', sub:'계산', when:() => sit() && !!s().ynEat && !!s().ynTalk && !s().ynTried, run:() => openDialog('wkBill', [-6.2, -2.6])},
      {x:5.2, z:-14, r:1.7, label:'写真をたのむ', sub:'사진', when:() => !!s().ynClean && !s().ynPhoto, run:() => openDialog('wkNightShot')},
      {x:.6, z:-49, r:2.2, label:'路上ライブを聞く', sub:'거리 공연', when:() => !sit() && !s().ynBusk, run:() => { s().ynBusk = true; both(L('거리 공연이 곧 시작해요!'), 2400); player.userData.pose = 'wave'; setTimeout(() => { [392, 494, 587, 494, 440, 523, 659, 523].forEach((f, i) => setTimeout(() => tone([f], 'triangle', .5, .06), i*330)); }, 1500); setTimeout(() => { if(player.userData.pose === 'wave') player.userData.pose = 'free'; }, 4200); }},
      {x:1, z:-62, r:2.2, label:'宿へ帰る（1日の終わり）', sub:'숙소', when:() => !sit(), run:() => { if(!s().ynPhoto){ W.nag('사진 먼저!', s().ynClean ? '橋をバックに写真を撮ってから' : '先に屋台で夕ごはんにしよう'); return; } tripFinale(6); }}
    ]; },
    update(dt, t){ const A = this; W.seaTick(A, dt, .4); W.bob(A.boats, t); const c = A.col || (A.col = new THREE.Color()); c.setHSL((t*.03) % 1, .75, .6); for(const s of A.wash) if(s?.material) s.material.color.copy(c); if(A.serve != null && !S.ui){ A.serve += dt; if(A.serve > 2.6){ A.serve = null; A.dish.visible = true; S.wk.ynEat = true; player.userData.pose = 'sitEat'; stampSnd(); toast('해물라면!', 'エビとムール貝がどっさり。海の味がする', 2800); setTimeout(() => { if(K.LEVEL === A && A.seated) player.userData.pose = 'sit'; }, 4200); refreshHUD(); } } },
    canStand(){ return false; }, standUp(){},
    map(){ return {label:'ロマン屋台通り', x0:-14, x1:16, z0:-64, z1:18, blocks:this.tents.map((_, i) => [-8.4, -2.8, 3 - i*8.6, 9 - i*8.6]), stripes:[[7, 16, -64, 18, '#24486a']], pois:[[-5.4, -2.6, '2', '#c62828', '2호 바다포차'], [5.2, -14, '写', '#c98a1a', '写真スポット'], [3.4, -52, '♪', '#7a5a3a', '路上ライブ'], [1, -62, '宿', '#5b6575', '宿へ']]}; }
  };
  W.seafoodRamen = g => { add(new THREE.CylinderGeometry(.24, .17, .12, 26), std('#d8c24a', .25, .85), 0, .06, 0, g, true); add(new THREE.CylinderGeometry(.225, .225, .01, 26), std('#c5401c', .2), 0, .115, 0, g); const nd = std('#f0cf74', .4); for(let i=0;i<16;i++){ const n = add(new THREE.TorusGeometry(rand(.05, .13), .008, 5, 16, rand(2, 5)), nd, rand(-.06, .06), .125, rand(-.06, .06), g); n.rotation.x = Math.PI/2 + rand(-.2, .2); } for(let i=0;i<4;i++){ const a = i*1.6, sh = add(new THREE.TorusGeometry(.05, .02, 8, 14, 4), std('#f07a4a', .3), Math.cos(a)*.12, .145, Math.sin(a)*.12, g, true); sh.rotation.set(1.3, a, 0); const ms = add(new THREE.SphereGeometry(.05, 12, 8, 0, 7, 0, 1.6), std('#20242c', .2), Math.cos(a + .8)*.13, .13, Math.sin(a + .8)*.13, g, true); ms.scale.set(.7, .6, 1.2); add(new THREE.SphereGeometry(.026, 8, 6), std('#f3a04a', .4), ms.position.x, .15, ms.position.z, g); } add(new THREE.CylinderGeometry(.033, .033, .13, 16), std('#3a9d5a', .25, .7), .32, .065, .16, g, true); add(new THREE.CylinderGeometry(.034, .028, .09, 14), WHITE, .3, .045, -.14, g, true); };
  Object.assign(DLG, {
    wkPocha:{who:'2호 바다포차の店主', color:'#c62828', start:() => 'p1', nodes:{
      p1:{npc:L('어서 오세요. 편한 데 앉으세요.'), choices:[{...L('뭐가 제일 맛있어요?'), act:() => { S.wk.ynAsk = true; }, next:'p2'}, {...L('그럼 해물라면 하나 주세요.'), next:'p5'}]},
      p2:{npc:L('돌문어 삼합이 제일 잘 나가요.'), choices:[{...L('혼자 먹기에 많아요?'), next:'p3'}, {...L('그걸로 주세요.'), next:'p3'}]},
      p3:{npc:L('좀 많아요. 해물라면은 어때요?'), choices:[{...L('그럼 해물라면 하나 주세요.'), next:'p5'}]},
      p5:{npc:L('음료는 뭘로 드릴까요?'), choices:[{...L('사이다 하나 주세요.'), end:true, after:() => { S.wk.ynOrder = true; K.LEVEL.serve = 0; toast('잠시만요~', 'いいにおいがしてきた…', 1800); }}]}
    }},
    wkSeat:{who:'先に座っている人', color:'#5a7fa6', start:() => 'e1', nodes:{ e1:{npc:{ko:'네? 무슨 일이세요?', kana:'ネ？ ムスン ニリセヨ？', ja:'はい？どうしましたか？'}, choices:[{...L('여기 앉아도 돼요?'), next:'e2'}]}, e2:{npc:L('네, 앉으세요.'), choices:[{...L('감사합니다.'), end:true, after:() => { W.sit(-5.25, K.LEVEL.tz, [1, 0]); openDialog('wkPocha', [-6.2, -2.6]); }}]} }},
    wkSeaMate:{who:'向かいの席の人', color:'#5a7fa6', start:() => 's1', nodes:{ s1:{npc:L('여수 밤바다, 노래처럼 예쁘죠?'), choices:[{...L('네, 또 오고 싶어요.'), next:'s2'}]}, s2:{npc:L('한국말을 정말 잘하시네요!'), choices:[{...L('아직 멀었어요. 감사합니다.'), end:true, act:() => { S.wk.ynTalk = true; }}]} }},
    wkBill:{who:'2호 바다포차の店主', color:'#c62828', start:() => 'b1', nodes:{ b1:{npc:{ko:'맛있게 드셨어요?', kana:'マシッケ トゥショッソヨ？', ja:'おいしかったですか？'}, choices:[{...L('저기요, 계산해 주세요.'), next:'b2'}]}, b2:{npc:{ko:'카드 받으세요. 좋은 여행 되세요!', kana:'カドゥ パドゥセヨ。チョウン ヨヘン トェセヨ！', ja:'カードをどうぞ。よいご旅行を！'}, choices:[{...L('감사합니다.'), end:true, after:() => { S.wk.ynTried = true; fail('wkRubbish'); }}, {ko:'버려 주세요.', kana:'ポリョ ジュセヨ', ja:'（まとめたごみを）捨ててください。', end:true, after:() => { S.wk.ynTried = true; K.LEVEL.leave(); beepOK(); toast('깨끗!', '缶と紙コップを分別ごみ箱へ。マナー満点！', 2200); }}]} }},
    wkNightShot:{who:'散歩中の人', color:'#5b6575', start:() => 'n1', nodes:{ n1:{npc:{ko:'네? 무슨 일이세요?', kana:'ネ？ ムスン ニリセヨ？', ja:'はい？どうしましたか？'}, choices:[{...L('사진 찍어도 돼요?'), next:'n2'}, {...L('사진 좀 찍어 주시겠어요?'), next:'n2'}]}, n2:{npc:L('네, 괜찮아요.'), choices:[{...L('감사합니다.'), end:true, after:() => snapPhoto({pos:[5.2, -14], face:[-.72, .7], dist:3.4, pitch:-.02, key:'yeosunight', caption:'여수 밤바다', title:'麗水の夜の海', note:'橋の明かりは、少しずつ色が変わります。', done:() => { S.wk.ynPhoto = true; }})}]} }}
  });

  /* ---------- the way home: a station right by the sea, then the KTX along the Seomjin river ---------- */
  W.miss('wkNextCar', {title:'ちがう車両に乗った', who:'乗務員', ko:'이 자리는 다음 칸이에요.', tip:'同じ「5A」はどの車両にもあります。まず号車（호차）、次に列と席の順に確かめよう。車両の番号はドアの横に書いてあります。'});
  LEVELS.back = {
    name:'麗水エキスポ駅', env:'sea', amb:'street', closeCam:3.2, day:7,
    introCam:{pos:V(16, 7, 16), look:V(-6, 1, -36)},
    intro:{eyebrow:'7日目 · 여수엑스포역 · 朝', title:'海の駅から、KTXでソウルへ', text:'麗水エキスポ駅は、線路の終点。駅を出るとすぐ海です。ここから龍山（ヨンサン）まではKTXで約3時間。きっぷは3号車の5A。龍山からは空港へ向かいます。', goal:'龍山行きのKTX、3号車に乗る'},
    quests:[{id:'wk_bk_sign', title:'駅の名前と行き先を読む', hint:'ホームの駅名標', done:done('bkSign')}],
    build(){ K.rebuilt(15, B => this.lay(B)); },
    lay(B){   // B: the parts of photo/rest.js, or null
      const A = this; A.rects = []; A.circles = []; W.sea(A, {x:230, z:-30, w:420, d:900, y:-2.4, color:0x1f6a80}); floorPBR(60, 180, -14, -1.5, -40, 'concrete', 3, {color:'#8f877a'}); add(ubox(8, 1.3, 90), PBR('granite', 2.2, {color:'#cfd2d3'}), 0, -.65, -26, K.LR); floorPBR(26, 16, 0, .01, 14, 'granite', 2.2, {color:'#d8dadb'}); add(ubox(26, 1.3, 16), PBR('concrete', 2), 0, -.7, 14, K.LR); boxPBR(1.2, 3, 200, 19, -1.9, -40, 'concrete', 2, {}, K.LR, true); floorPBR(9, 180, 13.6, -.42, -40, 'pavers', 1.8, {color:'#cfc7b9'}); add(ubox(9, 1.2, 180), PBR('concrete', 3), 13.6, -1.05, -40);
      add(box(28, 9, 5), std('#eef1f2', .4), 0, 4.5, 24, K.LR, true).userData.occ = true; add(box(24, 7, .2), DARKGLASS, 0, 4.4, 21.45); for(let i=0;i<9;i++) add(box(.2, 7, .3), WHITE, -12 + i*3, 4.4, 21.4, K.LR, true); const rf = add(box(34, .5, 22), B ? B.pale('#eef2f4') : std('#dfe6ea', .3, .4), 0, 9.6, 18, K.LR, true); rf.rotation.x = .07; rf.userData.ceiling = true; for(const x of [-11, 11]) add(new THREE.CylinderGeometry(.24, .24, 9, 14), WHITE, x, 4.5, 9, K.LR, true), A.circles.push([x, 9, .4]); face(signCanvas(1536, 256, '#1b4f9c', [['여수엑스포역', 170, '#fff', 158], ['Yeosu-EXPO Station', 52, '#cfe0ff', 226]]), 11, 1.83, 0, 7.3, 21.2, Math.PI);
      for(const s of [-1, 1]){ add(box(.34, .02, 90), std('#e8b512', .6), s*3.1, .012, -26); for(const q of [-.72, .72]) add(box(.08, .14, 190), STEEL, s*5.6 + q, -1.36, -78); } if(B){ B.canopy(Array.from({length:9}, (_, i) => 2 - i*8), 4.6, 4.4); B.platform([-10, -26, -34, -42], [[0, -18, 0]]); } for(let z=2;z>=-62;z-=8){ A.circles.push([0, z, .28]); if(B) continue; add(new THREE.CylinderGeometry(.15, .15, 4.4, 12), WHITE, 0, 2.2, z, K.LR, true); for(const s of [-1, 1]){ const r = add(box(4.6, .1, 8), std('#e8ecee', .5, .3), s*2.2, 4.7, z, K.LR, true); r.rotation.z = -s*.12; r.userData.ceiling = true; } add(box(3, .05, .2), glowC('#fffbf0', 1.3), 0, 4.3, z); }
      for(const z of [-4, -30]) for(const s of [-1, 1]) face(signCanvas(1024, 360, '#ffffff', [['여수엑스포', 140, '#1b2230', 150], ['용산행 KTX  →', 74, '#1b4f9c', 270]]), 2.8, .98, s*.18, 2.5, z, s*Math.PI/2);
      A.train = W.ktx(4, {first:2, dir:-1}); A.train.position.set(-5.6, -1.3, -40.9); A.crew = idlePerson(-2.7, 0, -7, Math.PI/2, {top:'#23395d', bottom:'#1b2230', hair:HAIRS[0], skin:SKINS[1], hairStyle:'bun', fem:true, height:1.64, cap:'#1b2230', lanyard:true}); wander({x:[-1.8, 2.4], z:[-50, 10], y:0}, 8);
      W.houses(Array.from({length:45}, (_, i) => [-32 - (i % 3)*11, -1.5 + (i % 3)*4, 24 - i*4, 9, rand(4, 12), 8, 0, pick(['#f0ece2', '#e2d9c9', '#d9e3e8'])])); for(const [x, z, r, h] of [[-110, -90, 90, 62], [160, -170, 80, 40], [230, 10, 90, 46], [80, -330, 100, 52]]) W.island(x, z, r, h); A.boats = [W.boat(44, -10, .3, {y:-2.4, len:16}), W.boat(70, -60, 2, {y:-2.4, len:22}), W.boat(34, -80, 1, {y:-2.4})]; W.lighthouse(92, -2.2, -40, '#d8392c', 12); boxPBR(4, 2, 90, 92, -2, 6, 'concrete', 3, {}, K.LR); for(let z=0;z>=-70;z-=10) tree(16.4, z, {h:5.4, kind:'pine'}).position.y = -.42;
    },
    spawn(){ S.lvl = 'G'; wipe('bk'); return {pos:V(1.6, 0, 14), face:V(0, 0, -1), suitcase:true, pose:'pull'}; },
    ceil(){ return player.position.z > 8 ? 8 : 4; }, objective(){ return '左に止まっているKTXの「3」号車をさがして乗る'; }, target(){ return [-2.5, 0, 5]; }, bounds(p){ return p.z > 6.4 ? [-3.3, 9, 4, 19.6] : [-3.3, 3.5, -60, 7]; },
    spots(){ return [   // the front of the train is at -z: car 2, 3, 4, 5

      W.sign(.9, -3.6, ['여수엑스포역', '용산행'], '「〜행」は「〜行き」。龍山（용산）は、ソウル駅の1つとなりの大きな駅です。', {look:[.2, -4], r:1.4, run:() => { S.wk.bkSign = true; }}),
      {x:-2.8, z:8.1, r:2, label:'4号車に乗る', sub:'4호차', run:() => fail('wkNextCar')}, {x:-2.8, z:-13.1, r:2, label:'2号車に乗る', sub:'2호차', run:() => fail('wkNextCar')},
      ...[5.4, -10.4].map(z => ({x:-2.8, z, r:2, label:'3号車に乗る', sub:'3호차 · 용산행', run:() => { S.ui = 'ride'; both(L('용산행 KTX 열차가 곧 출발합니다.'), 2600); setTimeout(() => goLevel('backRide'), 2400); }}))
    ]; }, update(dt, t){ W.seaTick(this, dt); W.bob(this.boats, t); },
    map(){ return {label:'麗水エキスポ駅', x0:-14, x1:20, z0:-60, z1:22, blocks:[[-7.1, -4.1, -60, 20]], stripes:[[18, 20, -60, 22, '#5fa0b4']], pois:[[-2.9, -13.1, '2', '#7a7f86', '2号車'], [-2.9, 5, '3', '#1b4f9c', '3号車'], [-2.9, 9.6, '4', '#7a7f86', '4号車']]}; }
  };
  LEVELS.backRide = {
    name:'KTX · 龍山ゆき', env:'ride', amb:'train', noIntro:true, closeCam:2.4, camDist:2.9, camPitch:.2, day:7,
    quests:[{id:'wk_finish', title:'6泊7日の旅を最後まで', hint:'龍山駅まで', done:done('bkOff')}, {id:'wk_bk_swap', title:'席をかわるか、自分のことばで答える', hint:'5Aに座ろうとすると…', done:done('bkSwap')}, {id:'wk_bk_wallet', title:'落としものを教えてあげる', hint:'通路に落ちた財布', done:done('bkWallet')}, {id:'wk_bk_best', title:'いちばんよかった町を話す', hint:'となりの人に聞かれたら', done:done('bkBest')}],
    build(){ const A = this, T = A.T = {}; W.ktxCar(T, {led:'용산행 KTX 506  ·  다음 역  용산'}); W.passengers(['5A', '5B', '4C', '4D', '6A', '6B'], .6); A.mom = idlePerson(-.6, 0, W.rowZ(5) - .04, Math.PI, {top:'#c98aa0', bottom:'#3b4252', hair:HAIRS[1], skin:SKINS[0], hairStyle:'bob', fem:true, height:1.62}); A.mom.userData.pose = 'sit'; K.markDyn(A.mom);
      A.wallet = add(ubox(.16, .05, .11), std('#7a3b24', .5), .16, .05, W.rowZ(4) + .3); K.markDyn(A.wallet); A.wallet.visible = false; A.old = idlePerson(.6, 0, W.rowZ(4) - .04, Math.PI, {top:'#6b7f5a', bottom:'#3b3f45', hair:'#b5b2ae', skin:SKINS[1], hairStyle:'bob', fem:true, height:1.55}); A.old.userData.pose = 'sit'; A.con = idlePerson(0, 0, -9.6, 0, {top:'#23395d', bottom:'#1b2230', hair:HAIRS[0], skin:SKINS[1], hairStyle:'short', height:1.75, cap:'#1b2230', lanyard:true}); K.markDyn(A.con); A.con.visible = false;
      W.rideStart(A, {env:'ride', groundY:-1.15, platY:0, color:'#1b4f9c', vmax:60, run:52, stop:'용산', stopType:'stationA', announce:'잠시 후 종착역인 용산역에 도착하겠습니다.', types:['river', 'hills', 'tunnel', 'paddy', 'city', 'stationA'], segments:[['river', 'river', 'river', 'river', 'river', 'river', 'river', 'hills', 'tunnel', 'tunnel', 'hills', 'paddy', 'paddy', 'paddy', 'paddy', 'paddy', 'hills', 'tunnel', 'paddy', 'paddy', 'paddy', 'paddy', 'paddy', 'paddy', 'hills', 'paddy', 'paddy', 'paddy', 'paddy', 'paddy', 'paddy', 'paddy', 'paddy', 'city']],
        events:[[4, () => toast('섬진강', '窓の外に、山のあいだを流れる蟾津江（ソムジンガン）', 2800)], [10, () => { A.wallet.visible = true; tone([200], 'sine', .1, .06); toast('어?', '前のほうで何か落ちた音がした。通路を見てみよう', 2600); }, true], [20, () => { A.con.visible = true; A.con.position.z = W.rowZ(3) - .4; openDialog('wkInspect'); }, true], [32, () => openDialog('wkHow'), true]], onStop:() => { both(L('다음에 또 오세요!')); }}); },
    spawn(){ S.lvl = 'G'; return {pos:V(0, 0, 8.4), face:V(0, 0, -1), suitcase:true, pose:'pull'}; },
    ceil(){ return 2.2; }, floorY(){ return 0; }, bounds(){ return [-.34, .34, -10.8, 10.6]; }, rects:[], circles:[], canStand(){ return false; }, canSkip(){ return this.T.phase === 'run' && !(this.wallet.visible && !S.wk.bkWallet); }, skip(){ W.rideSkip(this); },
    objective(){ const T = this.T; return T.phase === 'wait' ? '3号車 5Aの席へ' : T.phase === 'stop' ? '「降りる」を押して、龍山駅へ' : this.wallet.visible && !S.wk.bkWallet ? '落とした人に「저기요…」と声をかける' : '龍山駅まで約3時間（ゲームでは短縮）'; },
    target(){ return this.T.phase === 'wait' ? [-.2, 0, W.rowZ(5)] : null; },
    take(row){ W.sit(row === 5 ? -1.08 : -1.08, W.rowZ(row) - .04); this.T.phase = 'run'; beepOK(); toast('출발!', 'KTXが動き出した。さようなら、麗水！', 2400); refreshHUD(); },
    spots(){ const T = this.T; return [
      {x:-.3, z:W.rowZ(5), r:1.4, label:'5Aの席へ', sub:'5열 · 창가', when:() => T.phase === 'wait', run:() => openDialog('wkSwap')},
      {obj:player, r:9, label:'財布を落とした人に言う', sub:'저기요…', when:() => T.phase === 'run' && this.wallet.visible && !S.wk.bkWallet, run:() => openDialog('wkWallet')},
      {obj:player, r:9, label:'龍山駅で降りる', sub:'내리기', when:() => T.phase === 'stop', run:() => { S.wk.bkOff = true; chapterClear('depart'); }}
    ]; },
    update(dt){ const T = this.T; if(T.phase === 'run' && this.wallet.visible && !S.wk.bkWallet) T.timer = Math.min(T.timer, 19.5); W.rideTick(this, dt); K.actBtn.classList.toggle('pulse', T.phase === 'stop' || (this.wallet.visible && !S.wk.bkWallet)); },
    map(){ return {label:'KTX 3号車', x0:-6, x1:6, z0:-12, z1:12, blocks:[[-1.5, -.4, -10, 10], [.4, 1.5, -10, 10]], pois:[[-1.08, W.rowZ(5), '5A', '#1b4f9c', 'わたしの席']]}; }
  };
  const inCar = f => { const A = K.LEVEL; if(A === LEVELS.backRide) f(A); };
  Object.assign(DLG, {
    wkSwap:{who:'5Bの乗客', color:'#c98aa0', start:() => 'a1', nodes:{ a1:{npc:L('혹시 자리 좀 바꿔 주실 수 있어요?'), choices:[
      {...L('네, 괜찮아요. 바꿔 드릴게요.'), act:() => { S.wk.bkSwap = true; }, end:true, after:() => inCar(A => { toast('6A로!', '家族がならんで座れるように、6Aとこうかん', 2400); A.take(6); })},
      {...L('죄송해요. 여기 앉고 싶어요.'), act:() => { S.wk.bkSwap = true; }, end:true, after:() => inCar(A => A.take(5))}]} }},
    wkWallet:{who:'前の席の人', color:'#6b7f5a', start:() => 'w1', nodes:{ w1:{npc:{ko:'네? 무슨 일이세요?', kana:'ネ？ ムスン ニリセヨ？', ja:'はい？どうしましたか？'}, choices:[{...L('저기요, 지갑 떨어뜨리셨어요.'), act:() => { S.wk.bkWallet = true; inCar(A => { A.wallet.visible = false; }); }, next:'w2'}]}, w2:{npc:L('어머, 정말 고마워요!'), end:true} }},
    wkInspect:{who:'乗務員', color:'#23395d', start:() => 'i1', nodes:{ i1:{npc:L('승차권 좀 확인하겠습니다.'), choices:[{...L('네, 여기 있어요.'), next:'i2'}]}, i2:{npc:{ko:'감사합니다.', kana:'カムサハムニダ', ja:'ありがとうございます。'}, choices:[{...L('수고하세요.'), end:true, after:() => inCar(A => { A.con.visible = false; })}]} }},
    wkHow:{who:'となりの席の人', color:'#c98aa0', start:() => 'h1', nodes:{ h1:{npc:L('여행은 어땠어요?'), choices:[{...L('정말 재미있었어요.'), next:'h2'}]}, h2:{npc:L('여행은 어땠어요?'), choices:['경주가 제일 좋았어요.', '부산이 제일 좋았어요.', '여수가 제일 좋았어요.'].map(t => ({...L(t), act:() => { S.wk.bkBest = t.slice(0, 2); }, next:'h3'}))}, h3:{npc:L('다음에 또 오세요!'), end:true} }}
  });
}
