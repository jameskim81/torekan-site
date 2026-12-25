// The day in Suwon: line 1 from Seoul station (which train goes there?) → the fortress wall, the seven-arched water gate, the pond and
// archery → the evening street, chicken by the whole bird, and the way home. S.dt = what was done in this visit.
import {fortressKit} from '../photo/fortress.js';
export function suwonScenes({K, W, L}){
  const {THREE, V, S, LEVELS, DLG, RIDES, STN, CHUNK, trainLevel, add, box, ubox, plane, face, std, glowC, PBR, floorPBR, boxPBR, canvasTex, signCanvas, building, tiledWall, hanokHall, mountain, tree, bench, lampPost, lightPool, glowSprite, makeSteam, wander, idlePerson, snapPhoto, showCup, noticeBoard, wearHanbok, showSheet, esc,
    openDialog, closeUI, fail, toast, say, sayThen, learn, beepOK, beepNG, tone, chime, stampSnd, chapterClear, dayFinale, refreshHUD, fade, infoSheet, player, facing, wantFace, cam, rand, HAIRS, SKINS, KO, JA, STEEL, DARK} = K;
  const FK = fortressKit(K.fortress()), done = k => () => !!S.dt[k], at = o => [o.position.x, o.position.z], clear = p => { for(const k of Object.keys(S.dt)) if(k.startsWith(p)) delete S.dt[k]; };

  /* ---------- 1. line 1: two trains stop at the same platform, only one of them goes to Suwon ---------- */
  Object.assign(STN, {'영등포':['ヨンドゥンポ','永登浦'], '안양':['アニャン','安養'], '수원':['スウォン','水原'], '평택':['ピョンテク','平沢']});
  CHUNK.portalOut = (g, o) => { const c = new THREE.Group(); c.rotation.y = Math.PI; g.add(c); CHUNK.portal(c, o); };   // out of the tunnel
  RIDES.swTrain = {name:'地下鉄1号線', lineKo:'1호선 천안행 급행', color:'#0052a4', seats:'long', env:'ride', amb:'train', start:'서울역', groundY:-1.15, platY:0, plain:true, stops:['영등포','안양','수원','평택'], target:'수원', run:10, dwell:6, next:'suwon', crowd:.55, standing:5, under:['서울역'],
    segments:[['tunnel','portalOut','city'],'city','city','city'], types:['tunnel','portalOut','city','stationA','stationU'],
    intro:{eyebrow:'日帰り旅 · 1호선 · 朝', title:'水原へ行くのは、どの電車？', text:'ソウル駅から水原（スウォン）へは地下鉄1号線1本。でも同じホームに、行き先のちがう電車が次々に来ます。いまは止まっている電車に乗ったところ。ドアの上の案内で行き先を見て、近くの人にも聞いてみよう。', goal:'水原行きの電車をたしかめて、水原駅で降りる'}};
  W.miss('swIncheon', {title:'仁川行きの1号線に乗りつづけた', who:'となりの乗客', ko:'아니요, 이건 인천행이에요.', tip:'1号線は九老（구로）で2つに分かれます。水原へ行くのは「천안・신창・서동탄・병점」行きなど。「인천」行きは海のほうへ行ってしまうので、乗る前に「○○행（○○行き）」を見よう。'});
  const line1 = here => { const st = (x, y, ko, ja, c = '#fff', dy = -14) => `<circle cx="${x}" cy="${y}" r="7" fill="${c}" stroke="#0052a4" stroke-width="3"/><text x="${x}" y="${y + dy}" text-anchor="middle" font-size="14" font-weight="800" fill="#1d2430">${ko}</text><text x="${x}" y="${y + dy + (dy > 0 ? 15 : -15)}" text-anchor="middle" font-size="11" fill="#5a6472">${ja}</text>`;
    return `<svg viewBox="0 0 340 178" style="width:100%;height:auto;background:#fff;border-radius:12px" role="img" aria-label="1号線の路線図。ソウル駅から九老まで1本で、九老で仁川方面と水原・天安方面に分かれます。"><path d="M34 60H140M140 60H300M140 60Q150 128 176 128H312" fill="none" stroke="#0052a4" stroke-width="7" stroke-linecap="round"/>${st(34, 60, '서울역', 'ソウル駅', '#ffc629')}${st(88, 60, '영등포', '永登浦')}${st(140, 60, '구로', '九老')}${st(300, 60, '인천', '仁川')}${st(196, 128, '안양', '安養', '#fff', 24)}${st(246, 128, '수원', '水原', '#ff6b5a', 24)}${st(304, 128, '천안 · 신창', '天安・新昌', '#fff', 24)}<text x="222" y="50" text-anchor="middle" font-size="11" fill="#5a6472">海のほうへ</text></svg><p>この電車の行き先：<b lang="ko">${here}</b></p>`; };
  const base = trainLevel('swTrain'), R = RIDES.swTrain;
  const setTrain = (T, second) => { T.second = second; for(const t of T.lcds) K.lcdDraw(t, {...R, lineKo:second ? '1호선 천안행 급행' : '1호선 인천행', stops:second ? R.stops : ['영등포','구로','부평','인천'], target:second ? '수원' : ''}, R.start, R.start, 'next'); };
  LEVELS.swTrain = Object.assign(base, {
    quests:[{id:'dt_sw_lcd', title:'電車の行き先を読む', hint:'ドアの上の画面と路線図', done:done('trLcd')}, {id:'dt_sw_time', title:'水原まで何分か聞く', hint:'2本目の電車で', done:done('trTime')}],
    objective(){ const T = this.T; if(!T.go) return !T.second ? S.dt.trAsk ? 'これは仁川行き！ 開いている右側のドアから降りる' : 'この電車は水原へ行く？ 案内を見て、人に聞こう' : '「천안행 급행」に乗った！ 水原に行くか確かめよう'; if(T.phase === 'stop' && T.stn === '수원') return `水原に着いた！ ${T.side === 1 ? '右' : '左'}側のドアから降りる`; return '水原（수원역）で降りる'; },
    target(){ const T = this.T; return T.go ? null : S.dt.trAsk && !T.second ? [1.05, 0, 0] : [this.guide.position.x*.6, 0, this.guide.position.z]; },
    canSkip(){ const T = this.T; return T && T.go && !T.done && (T.phase === 'run' || T.phase === 'depart'); },
    exitTrain(){
      const T = this.T;
      if(!T.go){ if(!T.second) this.change(); else { player.position.set(T.side*.8, 0, player.position.z); W.nag('水原に行く電車だよ', '乗ったまま、近くの人に聞いてみよう'); } return; }
      if(T.stn === '수원'){ T.done = true; chapterClear('suwon'); return; }
      player.position.set(T.side*.9, 0, player.position.z); wantFace.set(-T.side, 0, 0); fail('wrongStop');
    },
    /* off the wrong train, on to the next one */
    change(){ const T = this.T; S.ui = 'loading'; fade(true); setTimeout(() => { setTrain(T, true); this.guide1.visible = false; this.guide1.position.z = 60; this.guide2.visible = true; this.guide2.position.z = -1.7; this.guide = this.guide2; player.position.set(0, 0, -3.4); facing.set(0, 0, 1); wantFace.set(0, 0, 1); fade(false); S.ui = null; refreshHUD(); chime(); toast('천안행 급행', '次の電車に乗りました。天安行きの急行', 2600); }, 700); },
    go(){ const T = this.T; T.go = true; T.phase = 'depart'; T.timer = 1.4; T.doorOpen = 0; refreshHUD(); }
  });
  { const build = base.build, spots = base.spots, spawn = base.spawn;
    base.build = function(){ build.call(this); const T = this.T; T.go = false; T.second = false;
      K.placeStation(T, R, 0, 'stationU'); const dz = -T.stationChunk.position.z; for(const g of T.active) g.position.z += dz; const o = T.stationChunk.userData.o; for(const n of o.names) K.drawStationName(n, '서울역', R.color);
      T.phase = 'stop'; T.stn = '서울역'; T.timer = 1e9; T.doorOpen = 1; T.side = 1; for(const d of [...T.doors, ...o.psd]) if(d.userData.side === 1) d.position.z = d.userData.open; setTrain(T, false);
      this.guide = this.guide1 = idlePerson(-.62, 0, -3.6, .5, {top:'#5c6f86', bottom:'#2a2d35', hair:HAIRS[1], skin:SKINS[0], hairStyle:'short', height:1.74, bag:'cross'}); this.guide2 = idlePerson(.6, 0, -1.7, -2.6, {top:'#c9836b', bottom:'#3a3f55', hair:HAIRS[2], skin:SKINS[1], hairStyle:'bob', fem:true, height:1.62, bag:'cross'}); this.guide2.visible = false; this.guide2.position.z = 60; };   // out of the way: a hidden person would still block the aisle
    base.spawn = function(){ clear('tr'); return spawn.call(this); };
    base.spots = function(){ const T = this.T, wait = () => !T.go; return [
      {obj:this.guide1, r:1.5, label:'近くの人に聞く', sub:'승객', when:() => wait() && !T.second && !S.dt.trAsk, run:() => openDialog('swAsk1')}, {obj:this.guide2, r:2, label:'近くの人に聞く', sub:'승객', when:() => wait() && T.second, run:() => openDialog('swAsk2')},
      ...T.doorZ.map(z => ({x:-.9, z, r:1.35, label:'ドアの上の案内を見る', sub:'행선지 안내', when:() => wait() && (T.second || !S.dt.trAsk), run:() => { S.dt.trLcd = true; const h = T.second ? '천안행 급행（天安行きの急行）' : '인천행（仁川行き）'; S.ui = 'info'; showSheet(`<div class="eyebrow">1号線の案内</div><h2>どこへ行く電車？</h2>${line1(h)}${T.second ? '' : '<div class="tip">「행」は「〜行き」。九老から先、水原とはべつの線路です。</div>'}<button class="btn" type="button" data-act="close">OK</button>`); refreshHUD(); }})),
      ...T.doorZ.map(z => ({x:.95, z, r:1.8, label:'この電車を降りる', sub:'내리기', when:() => wait() && !T.second, run:() => this.change()})),
      {x:0, z:-8.6, r:1.2, label:'このまま乗って行く', sub:'출발', when:() => wait() && !T.second, run:() => fail('swIncheon', () => this.change())},
      ...spots.call(this).map(s => ({...s, when:() => T.go && (!s.when || s.when())}))]; }; }
  DLG.swAsk1 = {who:'近くの乗客', look:() => at(LEVELS.swTrain.guide1), color:'#0052a4', start:() => 'a', nodes:{
    a:{npc:L('네? 무슨 일이세요?'), choices:[{...L('이 열차 수원 가요?'), next:'b'}, {...L('얼마나 걸려요?'), reply:L('네? 무슨 일이세요?')}]},
    b:{npc:L('아니요, 이건 인천행이에요.'), choices:[{...L('네, 감사합니다.'), next:'c'}]},
    c:{npc:L('수원은 천안행이나 신창행을 타세요.'), choices:[{...L('알겠어요. 감사합니다.'), end:true, after:() => { S.dt.trAsk = true; toast('この電車を降りよう', '開いているドア（右側）のそばで「降りる」', 2800); }}]}}};
  DLG.swAsk2 = {who:'近くの乗客', look:() => at(LEVELS.swTrain.guide2), color:'#0052a4', start:() => 'a', nodes:{
    a:{npc:L('네? 무슨 일이세요?'), choices:[{...L('이 열차 수원 가요?'), next:'b'}, {...L('한 명이요.'), reply:L('네? 무슨 일이세요?')}]},
    b:{npc:L('네, 수원 가요. 급행이에요.'), choices:[{...L('얼마나 걸려요?'), next:'c'}, {...L('네, 감사합니다.'), end:true, after:() => LEVELS.swTrain.go()}]},
    c:{npc:L('급행은 한 시간쯤 걸려요.'), choices:[{...L('알겠어요. 감사합니다.'), end:true, after:() => { S.dt.trTime = true; LEVELS.swTrain.go(); }}]}}};

  /* ---------- 2. along the wall: x −9.6 is the wall, the town is towards +x, outside (the pond) towards −x ---------- */
  const X0 = -9.6, POND = [-28, -57], ROCK = [-10.2, -60], FLOOR = 5.9, LINE = -86.5, BUTTS = -110, LANES = [2.5, 6.5, 10.5];
  W.miss('swShoes', {title:'くつのまま、あずまやに上がった', who:'案内の人', ko:'저기요! 신발은 벗어 주세요.', tip:'訪花随柳亭のような板の間（마루）には、くつをぬいで上がります。「신발을 벗고 올라가세요」は「くつをぬいで上がってください」。韓国の家や、座敷の食堂も同じです。'});
  LEVELS.suwon = {
    name:'水原華城', env:'day', amb:'park', closeCam:3.2, day:1,
    introCam:{pos:V(17, 5.2, 1), look:V(-9, 1.4, -20)},
    intro:{eyebrow:'日帰り旅 · 수원화성 · 昼', title:'お城の壁にそって歩こう', text:'水原華城（スウォンファソン）は、18世紀の終わりに作られた城。町をぐるっと囲む城壁が世界遺産です。川をまたぐ7つのアーチの門、池のほとりのあずまや、弓の広場まで歩きます。場所の並びは、実際の道を短くまとめています。', goal:'華虹門と訪花随柳亭を見て、国弓を体験する'},
    quests:[{id:'dt_sw_seven', title:'門が7つある理由を聞く', hint:'橋の上の案内の人に', done:done('swSeven')}, {id:'dt_sw_up', title:'訪花随柳亭に上がる', hint:'くつは…？', done:done('swUp')}, {id:'dt_sw_bull', title:'国弓で3本以上当てる', hint:'コーチの声をよく聞いて', done:() => (S.dt.swHits || 0) >= 3}],
    build(){ K.rebuilt(15, B => this.lay(B)); },
    lay(B){
      const A = this; A.rects = []; A.circles = [];
      const sand = {color:'#cdb58c', sand:true}, lawn = {color:'#cfd6a4'};
      const G = (x0, x1, z0, z1) => floorPBR(x1 - x0, z1 - z0, (x0 + x1)/2, 0, (z0 + z1)/2, 'grass', 4, lawn);
      const [px, pz] = POND, r = 8.6; G(-9.6, 80, -6.2, 44); G(-9.6, 80, -170, -29.8); G(-120, -9.6, -6.2, 44); G(-120, -9.6, pz + r, -29.8); for(const z of [-6.6, -29.4]) boxPBR(110, 2.4, .8, -67.8, -1.2, z, 'ashlar', 2.2, {color:'#c5bdac'}, K.LR, true); G(-120, -9.6, -170, pz - r); G(-120, px - r, pz - r, pz + r); G(px + r, -9.6, pz - r, pz + r);
      { const s = new THREE.Shape(); s.moveTo(-r, -r); s.lineTo(r, -r); s.lineTo(r, r); s.lineTo(-r, r); s.closePath(); const h = new THREE.Path(); h.absarc(0, 0, 8.2, 0, 7, true); s.holes.push(h); const g = new THREE.ShapeGeometry(s, 40); g.rotateX(-Math.PI/2); add(g, PBR('grass', 4, lawn), px, 0, pz, K.LR).receiveShadow = true; }
      /* paths of earth, the paved street of the town side */
      floorPBR(6, 13, 6, .012, .4, 'concrete', 2.6, sand); floorPBR(6, 57, 6, .012, -58.4, 'concrete', 2.6, sand); floorPBR(17, 3, -2, .016, -44, 'concrete', 2.6, sand); floorPBR(12, 5, -18, .014, -44, 'concrete', 2.6, sand); floorPBR(4.4, 30, -17.2, .016, -48, 'concrete', 2.6, sand); floorPBR(9, 3, -.4, .018, -59.6, 'concrete', 2.6, sand); floorPBR(20, 9, 5, .02, LINE + 3.5, 'concrete', 2.6, sand);
      floorPBR(5, 34, 14.6, .014, 11, 'pavers', 1.6, {color:'#c9bda8'}); floorPBR(5, 56, 14.6, .014, -58, 'pavers', 1.6, {color:'#c9bda8'});
      /* the wall, with the water gate, the brick gate and the corner pavilion in it */
      FK.wall(X0, [[1, 40], [-6, 1], [-40.4, -30], [-51.6, -47.6], [-140, -68.8]]);
      FK.waterGate(-18); A.water = FK.stream(-18, 11); FK.secretGate(-44); FK.corner(...ROCK); FK.pond(px, pz, 8.2);
      for(const z of [-5.9, -30.1, -40.5, -47.5, -51.8, -68.7]) boxPBR(5.4, 1.5, .5, X0 + 3.4, .75, z, 'ashlar', 2.4, {color:'#d9d0bf'}, K.LR, true);
      const w = add(new THREE.CircleGeometry(8.3, 48), A.water, px, -.42, pz, K.LR); w.rotation.x = -Math.PI/2; w.receiveShadow = true; w.userData.noOcc = true; for(const x of [-20, -48]){ const o = add(plane(44, 25), A.water, x - 12.4, FK.WATER, -18, K.LR); o.rotation.x = -Math.PI/2; o.userData.noOcc = true; }
      FK.flags([...[8, 1, -34, -38, -74, -82, -90, -98, -106].map((z, i) => [X0 - .1, FK.TOP, z, '#3f6fae']), [-9.6, 4.4, -44, '#3f6fae']]);
      for(const [x, z, h, s] of [[-35.4, -46.2, 7.6, 1], [-37, -68.6, 7, 2], [-29, -69, 7.8, 3], [-23.4, -45.4, 6.6, 5]]) FK.willow(x, z, h, s), A.circles.push([x, z, .5]);
      for(const [x, z, h] of [[-17, -74, 7], [-24, -76, 8], [-44, -60, 8], [-42, -44, 7], [-1.8, -72, 5.6], [-2.4, -35, 5.4], [-15, -30, 6.6]]) B.pine(x, z, h, x + z), A.circles.push([x, z, .45]);
      for(const [x, z] of [[1.2, 8], [17.6, -40], [17.8, -56], [17.4, -72], [1, -76], [17.8, 5], [-46, -76], [-50, -30], [-32, -28]]) tree(x, z, {h:rand(6, 8.4), kind:'zelkova'}), A.circles.push([x, z, .45]);
      /* the town: low houses, studios and cafés */
      const shops = [['수원 공방', '#8a5a3a', 'CRAFT'], ['성곽길 카페', '#3d4b3f', 'COFFEE'], ['화성 사진관', '#2e3a52', 'PHOTO'], ['연무 분식', '#b5452f', '김밥 · 라면'], ['달빛 책방', '#5a4a6b', 'BOOKS'], ['천변 국수', '#7a4a2a', '잔치국수'], ['오늘의 꽃', '#5d7a52', 'FLOWER']];
      [12, 2, -36, -46, -56, -66, -76].forEach((z, i) => building({x:23.4, z, w:9.2, d:9, h:[7.6, 8, 11, 7.6, 7.8, 11, 7.6][i], ry:-Math.PI/2, style:i % 3 === 1 ? 'tile' : 'brick', shop:shops[i][0], shopColor:shops[i][1], sub:shops[i][2]}));
      for(const [x, z, h] of [[44, -2, 15], [46, -44, 18], [45, -68, 13], [48, -96, 20], [42, 22, 16]]) building({x, z, w:16, d:12, h, ry:-Math.PI/2, style:'apt', clutter:false});
      for(const z of [6, -34, -52, -70]) lampPost(12, z, Math.PI, {h:4.6, arm:.7}); for(const z of [-38, -64]) bench(11.2, z, -Math.PI/2);
      for(const [x, z, r, h] of [[-150, -60, 90, 34], [-90, -190, 100, 40], [40, -230, 120, 36], [-140, 70, 90, 28]]) mountain(x, z, r, h, '#6c8a62');
      A.ball = FK.balloon(46, 44, -150);
      /* archery */
      FK.range(LINE, BUTTS, LANES); FK.bowRack(-1.6, LINE + 1.4, .5); hanokHall(20, -96, 13, 7, {ry:-Math.PI/2, h:3.4, palace:true, open:true, base:1.1, rise:2.4}); A.rects.push([15.6, 30, -104, -88]);
      const booth = FK.group(-3.2, LINE + 5.4, .9); add(ubox(2.4, 1, .8), PBR('wood', 1.2, {color:'#8a6238'}), 0, .5, 0, booth, true); add(box(2.6, .06, 1), std('#d9d2c2', .7), 0, 1.03, 0, booth, true); for(const e of [-1, 1]) add(box(.08, 2.5, .08), PBR('wood', 1.2, {color:'#8a6238'}), e*1.2, 1.25, -.4, booth, true); { const p = plane(2.6, .62), t = signCanvas(1024, 240, '#2b3f63', [['국궁 체험', 112, '#ffffff', 116], ['10발 3,000원', 78, '#ffd98a', 208]]); add(p, FK.lit(t, .95), 0, 2.3, -.35, booth).userData.noOcc = true; } A.rects.push([-4.6, -1.9, LINE + 4.2, LINE + 6.6], [-3, -.2, LINE + .8, LINE + 2]);
      A.coach = idlePerson(-2.2, 0, LINE + 3.6, 1.1, {top:'#2f4a7a', bottom:'#23262d', hair:HAIRS[0], skin:SKINS[1], hairStyle:'short', height:1.76, lanyard:true});
      for(const x of [6.5, 10.5]) idlePerson(x, 0, LINE + .6, Math.PI, null);
      A.arrow = add(new THREE.CylinderGeometry(.014, .014, .86, 6), std('#d8b98a', .6), 0, -9, 0, K.LR, true); K.markDyn(A.arrow); A.arrow.rotation.x = Math.PI/2; A.stuck = []; for(let i = 0; i < 5; i++){ const m = add(new THREE.CylinderGeometry(.02, .02, .7, 6), std(i % 2 ? '#c0392b' : '#f0e2c4', .6), 0, -9, 0, K.LR); K.markDyn(m); m.rotation.x = Math.PI/2; A.stuck.push(m); }
      A.guide = idlePerson(7.4, 0, -13.2, -1.8, {top:'#e9e4d6', bottom:'#4a5a78', hair:HAIRS[2], skin:SKINS[0], hairStyle:'bob', fem:true, height:1.63, lanyard:true}); A.keeper = idlePerson(3.2, 0, -57.2, .6, {top:'#5f7f63', bottom:'#2b2d33', hair:HAIRS[1], skin:SKINS[1], hairStyle:'short', height:1.72, lanyard:true}); A.photo = idlePerson(-18.4, 0, -50.8, -1.9, {top:'#d98a7a', bottom:'#3b3f4a', hair:HAIRS[3 % HAIRS.length], skin:SKINS[0], hairStyle:'long', fem:true, height:1.65, bag:'cross'});
      noticeBoard(A, 10.4, -5.2, -.6, signCanvas(512, 320, '#3a2c20', [['화홍문', 112, '#ffe3ad', 150], ['華虹門 · 北水門', 46, '#ffffff', 232], ['Hwahongmun', 36, '#d9cdb8', 286]]), 1.3, .82);
      noticeBoard(A, 3, -62.2, 0, signCanvas(640, 400, '#3a2c20', [['방화수류정', 108, '#ffe3ad', 150], ['신발을 벗고 올라가세요', 52, '#ffffff', 268], ['↑', 60, '#ffd98a', 352]]), 1.4, .88);
      noticeBoard(A, 9.6, -76.6, -.4, signCanvas(640, 400, '#2b3f63', [['행리단길 →', 96, '#ffffff', 150], ['통닭거리 · 팔달문', 60, '#ffd98a', 262]]), 1.4, .88);
      wander({x:[3.4, 8.6], z:[-56, -33], y:0}, 6); wander({x:[13, 16], z:[-74, -36], y:0}, 5); wander({x:[3.6, 8.4], z:[-1, 7], y:0}, 3); for(const [x, z, a] of [[-34, -49.4, 2.4], [-20.6, -66, -.9], [5, -26, -Math.PI/2]]) idlePerson(x, 0, z, a, null);
      A.rects.push([-14, -4.6, -40.4, 44], [-14, 3.6, -29.9, -6.1], [8.4, 60, -29.9, -6.1], [-13, -4.6, -52, -45.2], [-13, -4.6, -42.8, -38], [-13, -4.4, -140, -68.4]); A.circles.push([ROCK[0], ROCK[1], 8.7], [px, pz, 8.9], [px, pz, 4]);
    },
    spawn(){ S.lvl = 'G'; clear('sw'); return {pos:V(6, 0, 5), face:V(0, 0, -1), suitcase:false, pose:'free'}; },
    ceil(){ return 60; }, floorY(){ return S.dt.swOn ? FLOOR : 0; },
    objective(){ const s = S.dt; return !s.swGate ? '橋の上から、川の上の門を見る' : !s.swPond ? '小さなレンガの門をくぐって、池のほとりであずまやの写真をとる' : !s.swShot ? '城壁の内側にもどって、弓の体験を申しこむ' : '「행리단길 →」の案内板から、町へ下りる'; },
    target(p = player.position){ const s = S.dt; return s.swOn ? [-7, 0, -60] : !s.swGate ? [6, 0, -14.6] : !s.swPond ? (p.x > -3.6 ? [-6, 0, -44] : [-19.2, 0, -50.4]) : p.x < -4.4 ? [0, 0, -44] : !s.swShot ? [-1.4, 0, LINE + 5] : [8.8, 0, -76]; },
    bounds(p){ if(S.dt.swOn) return [-12.6, -7.6, -61.8, -58.2]; return p.x < -4.4 ? [-39.6, 12, -68, -37] : [p.z < -38 && p.z > -50 ? -39.6 : -7, 16.4, LINE - .2, 8.4]; },
    after(np){ if(S.dt.swOn){ np.y = FLOOR; return; } np.y = 0; },
    spots(){ const s = () => S.dt, on = () => !S.dt.swOn; return [
      {x:6, z:-15, r:2.3, label:'門を見る', sub:'화홍문', when:() => on() && !s().swGate, run:() => { s().swGate = true; K.readSign([L('화홍문')], '華虹門（ファホンムン）は、城壁の下を流れる川の門。北の水門という意味で「북수문」とも言います。上のあずまやは休む場所で、下を水が流れ落ちます。', [X0, -18]); }},
      {obj:this.guide, r:1.7, label:'案内の人に聞く', sub:'해설사', when:on, run:() => openDialog('swGuide')},
      {obj:this.photo, r:1.8, label:'写真をお願いする', sub:'여행자', when:() => on() && !s().swPond, run:() => openDialog('swPhoto')},
      {x:3, z:-60.4, r:1.6, label:'あずまやの案内を読む', sub:'방화수류정', when:on, run:() => stairs()},
      {x:-9.4, z:-60, r:3, label:'下におりる', sub:'내려가기', when:() => !!s().swOn, run:() => hop(false)},
      {x:-1.2, z:LINE + 5, r:2, label:() => s().swShot ? 'もう一度、弓を引く' : '弓の体験を申しこむ', sub:'국궁 체험', when:on, run:() => s().swShot ? shoot() : openDialog('swBow')},
      {x:8.8, z:-75.6, r:1.9, label:'町へ下りる', sub:'행리단길', when:on, run:() => { const t = !s().swGate ? '橋の上から華虹門を見よう' : !s().swPond ? 'まだ池の写真をとっていない！' : !s().swShot ? 'その前に、弓の体験！' : null; if(t) W.nag('아직!', t); else chapterClear('swNight'); }},
    ]; },
    update(dt, t){ const m = this.water; if(m?.normalMap){ m.normalMap.offset.x += dt*.012; m.normalMap.offset.y += dt*.02; } const f = FK.foam().map; f.offset.y += dt*.9; if(this.ball) this.ball.position.y = 44 + Math.sin(t*.3)*1.4; flight(this, dt); },
    act(k, a){ if(!k.startsWith('sw')) return false; if(k === 'swUpOff') { closeUI(); learn(L('신발을 벗고 올라가세요')); hop(true); } else if(k === 'swUpOn') fail('swShoes', () => stairs()); else if(k === 'swAim') aim(a.dataset.d); else if(k === 'swHint'){ BOW.hint = true; bowSheet(); } return true; },
    map(){ return {label:'수원화성', x0:-42, x1:22, z0:-114, z1:14, blocks:[[-10.6, -8.6, -140, -45.4], [-10.6, -8.6, -42.6, 40], [ROCK[0] - 6, ROCK[0] + 6, ROCK[1] - 6, ROCK[1] + 6], [18.9, 27.9, -80, -32], [18.9, 27.9, -3, 17]], dots:[], stripes:[[-9, 40, -29, -7, '#6fa3b5'], [-36, -20, -65, -49, '#6fa3b5']], pois:[[X0, -18, '門', '#2f6fa8', '華虹門'], [ROCK[0], ROCK[1], '亭', '#b3352b', '訪花随柳亭'], [POND[0], POND[1], '池', '#2f8a9c', '龍淵'], [4, LINE + 4, '弓', '#2b3f63', '国弓'], [9.6, -75, '町', '#2e7d5b', '行理団キルへ']]}; }
  };
  const A = () => LEVELS.suwon;
  function stairs(){ const l = L('신발을 벗고 올라가세요'); learn(L('방화수류정')); learn(l); S.ui = 'info'; showSheet(`<div class="eyebrow">案内を読んでみよう</div>${K.phraseHTML(L('방화수류정'))}${K.phraseHTML(l, 'small')}<div class="tip">どうやって上がる？</div><div class="choices"><button class="choice" type="button" data-act="swUpOff"><b>くつをぬいで上がる</b></button><button class="choice" type="button" data-act="swUpOn"><b>くつのまま上がる</b></button></div><button class="btn ghost" type="button" data-act="close">いまは上がらない</button>`); refreshHUD(); say(l.ko); }
  function hop(up){ S.ui = 'loading'; fade(true); setTimeout(() => { S.dt.swOn = up; if(up){ S.dt.swUp = true; player.position.set(-9.4, FLOOR, -60); facing.set(-1, 0, .2); wantFace.copy(facing); cam.yaw = Math.PI/2; } else { player.position.set(4.6, 0, -59.4); facing.set(1, 0, 0); wantFace.copy(facing); } fade(false); S.ui = null; refreshHUD(); if(up) toast('방화수류정', '花をたずね、柳にしたがう、という名前のあずまや', 3000); }, 600); }
  DLG.swGuide = {who:'案内の人', look:() => at(A().guide), color:'#2f6fa8', start:() => 'a', nodes:{
    a:{npc:L('네? 무슨 일이세요?'), choices:[{...L('왜 문이 일곱 개예요?'), next:'b'}, {...L('괜찮아요.'), end:true}]},
    b:{npc:L('물이 지나가는 문이에요. 비가 많이 와도 괜찮아요.'), choices:[{...L('네, 감사합니다.'), end:true, after:() => { S.dt.swSeven = true; S.dt.swGate = true; refreshHUD(); }}]}}};
  DLG.swPhoto = {who:'旅行中の人', look:() => at(A().photo), color:'#b3352b', start:() => 'a', nodes:{
    a:{npc:L('네? 무슨 일이세요?'), choices:[{...L('사진 좀 찍어 주시겠어요?'), end:true, after:() => snapPhoto({pos:[-36.4, -56.4], face:[-1, .12], yaw:-1.5, dist:3.3, pitch:-.02, key:'swPond', count:'하나, 둘, 셋!', caption:'방화수류정과 용연', title:'訪花随柳亭と龍淵', note:'岩の上のあずまやと、丸い池。水原でいちばん人気の写真スポットです。', done:() => { S.dt.swPond = true; player.position.set(-20, 0, -49.4); refreshHUD(); }})}, {...L('얼마나 걸려요?'), reply:L('네? 무슨 일이세요?')}]}}};
  DLG.swBow = {who:'弓のコーチ', look:() => at(A().coach), color:'#2b3f63', start:() => 'a', nodes:{
    a:{npc:L('네? 무슨 일이세요?'), choices:[{...L('국궁 체험하고 싶어요.'), next:'b'}, {...L('예약 안 했는데 자리 있어요?'), reply:L('네? 무슨 일이세요?')}]},
    b:{npc:L('열 발에 삼천 원이에요. 처음이세요?'), choices:[{...L('네, 처음이에요. 가르쳐 주세요.'), next:'c'}, {...L('죄송해요. 몰랐어요.'), reply:L('열 발에 삼천 원이에요. 처음이세요?')}]},
    c:{npc:L('네, 감사합니다.'), end:true, endLabel:'3,000ウォンをはらって弓を持つ', onEnd:() => { S.won -= 3000; closeUI(); shoot(); }}}};

  /* the archery game: the coach sees where the aim is, the learner only hears it. Five turns of two arrows */
  const BOW = {turn:0, off:[0, 0], hits:0, hint:false, wait:false, log:[]}, SAY = {l:'조금 더 왼쪽으로!', r:'조금 더 오른쪽으로!', u:'조금 더 위로!', d:'조금 더 아래로!', go:'지금이에요. 쏘세요!'};
  const order = () => BOW.off[0] ? (BOW.off[0] > 0 ? 'l' : 'r') : BOW.off[1] ? (BOW.off[1] > 0 ? 'd' : 'u') : 'go';
  function shoot(){ Object.assign(BOW, {turn:0, hits:0, log:[]}); for(const m of A().stuck) m.position.y = -9; player.position.set(LANES[0], 0, LINE + .5); facing.set(0, 0, -1); wantFace.set(0, 0, -1); cam.yaw = 0; cam.yawT = null; cam.pitch = .1; turn(); }
  function turn(){ const n = BOW.turn, H = [[1, 0], [0, -1], [-1, 1], [1, -1], [-2, 0]]; BOW.off = H[(n + (new Date().getMinutes() % 2)*2) % 5].slice(); if(n > 2 && !BOW.off[1]) BOW.off[1] = 1; BOW.hint = n < 2; BOW.wait = false; bowSheet(true); }
  function bowSheet(speak){ const l = L(SAY[order()]); S.ui = 'info'; const b = (d, g, t) => `<button class="btn ghost" type="button" data-act="swAim" data-d="${d}" aria-label="${t}" style="min-height:52px;font-size:22px;margin:0;width:100%">${g}</button>`;
    showSheet(`<div class="eyebrow">国弓 ${BOW.turn + 1}/5 · 命中 ${BOW.hits}</div><div class="speaker"><i style="background:#2b3f63"></i>弓のコーチ</div>${BOW.hint ? K.phraseHTML(l) : `<div class="phrase"><div class="ko"><span>${esc(l.ko)}</span><button class="say" type="button" data-say="${esc(l.ko)}">▶ 聞く</button></div></div>`}
      <div role="group" aria-label="ねらいを動かす" style="display:grid;grid-template-columns:1fr 1.5fr 1fr;gap:8px;align-items:stretch"><span></span>${b('u', '▲', '上')}<span></span>${b('l', '◀', '左')}<button class="btn" type="button" data-act="swAim" data-d="go" style="min-height:52px;margin:0">矢を放つ</button>${b('r', '▶', '右')}<span></span>${b('d', '▼', '下')}<span></span></div>${BOW.hint ? '' : '<button class="btn ghost" type="button" data-act="swHint">読み方と意味を見る</button>'}`); refreshHUD(); if(speak) say(l.ko); }
  function aim(d){ if(BOW.wait) return; const want = order();
    if(d !== 'go'){ if(d === 'l') BOW.off[0]--; else if(d === 'r') BOW.off[0]++; else if(d === 'u') BOW.off[1]++; else BOW.off[1]--; if(d === want){ learn(L(SAY[want])); tone([660], 'sine', .08, .05); } else { S.mistakes++; beepNG(); BOW.off = BOW.off.map(v => Math.max(-3, Math.min(3, v))); } bowSheet(true); return; }
    const hit = want === 'go'; if(hit){ BOW.hits++; learn(L(SAY.go)); } else S.mistakes++; BOW.wait = true; BOW.log.push(hit); closeUI(); S.ui = 'photo'; tone([190, 120], 'triangle', .1, .12);
    const x = LANES[0] + BOW.off[0]*1.15 + (hit ? [.1, -.22, .26, -.08, .18][BOW.turn] : 0), y = 1.35 + BOW.off[1]*.95 + (hit ? [.1, .22, -.2, -.05, -.26][BOW.turn] : 0), inBoard = Math.abs(x - LANES[0]) < .85 && Math.abs(y - 1.35) < .85;
    A().shot = {t:0, x, y:Math.max(.25, y), hit, inBoard, i:BOW.turn}; }
  function flight(a, dt){ const s = a.shot; if(!s) return; s.t += dt; const T = 1.0, u = Math.min(1, s.t/T), z0 = LINE - .4, z1 = s.inBoard ? BUTTS + .3 : BUTTS - 1.2; if(s.t < T){ const x = LANES[0] + (s.x - LANES[0])*u, y = 1.5 + (s.y - 1.5)*u + Math.sin(u*Math.PI)*1.5; a.arrow.position.set(x, y, z0 + (z1 - z0)*u); a.arrow.rotation.x = Math.PI/2 + Math.cos(u*Math.PI)*.16; cam.pitch = .1; return; }
    if(!s.done){ s.done = true; a.arrow.position.y = -9; a.stuck[s.i].position.set(s.x, s.y, z1); if(s.hit){ stampSnd(); const l = L('명중이에요!'); toast(l.ko, l.ja, 1500); say(l.ko); learn(l); } else { beepNG(); toast('ざんねん！', 'コーチの「쏘세요!」を待ってから放とう', 1700); } }
    if(s.t > T + 1.5){ a.shot = null; if(++BOW.turn < 5) turn(); else { S.dt.swShot = true; S.dt.swHits = Math.max(S.dt.swHits || 0, BOW.hits); K.checkQuests(); infoSheet('국궁 체험', BOW.hits === 5 ? '全部命中！' : `5本のうち ${BOW.hits}本命中`, `<p>${BOW.hits >= 3 ? 'コーチの声がちゃんと聞き取れました。' : 'もう一度やってみると、もっと当たるようになります。'}</p><div class="tip">「왼쪽（左）・오른쪽（右）・위（上）・아래（下）」に「～으로／～로」をつけると「～へ」。道案内でもタクシーでも使えます。</div>`); } } }

  /* ---------- 3. evening: the café street, the chicken street, Paldalmun ---------- */
  W.miss('swMyeong', {title:'「통닭 한 명 주세요」と注文した', who:'トンダク屋の人', ko:'한 명이요? 손님은 한 명, 닭은 한 마리예요!', tip:'数え方に注意。人は「명（ミョン）」、動物やとり・魚は「마리（マリ）」。まるごとのチキンは「한 마리（1羽）」で注文します。'});
  const Z_CAFE = -10, Z_CHICK = -30, Z_GATE = -84;
  LEVELS.swNight = {
    name:'行理団キルとトンダク通り', env:'dusk', amb:'street', closeCam:3, day:1,
    introCam:{pos:V(0, 6.5, 9), look:V(0, 5, -60)},
    intro:{eyebrow:'日帰り旅 · 행리단길 · 夕方', title:'カフェで休んで、とりを1羽', text:'お城の中の町、行理団キル（ヘンニダンキル）は、古い家を直したカフェが集まる通り。その先の八達門の近くには、大きな鉄のかまでとりをまるごと揚げる「통닭거리（トンダク通り）」があります。値段はゲーム内の設定です。', goal:'カフェで休み、トンダクを半々で注文して、帰り道を聞く'},
    quests:[{id:'dt_sw_cafe', title:'窓ぎわの席でラテを飲む', hint:'予約なしで入ってみる', done:done('niCafe')}, {id:'dt_sw_pack', title:'残ったチキンを包んでもらう', hint:'お店の人に', done:done('niPack')}, {id:'dt_sw_gate', title:'夜の八達門で写真', hint:'通りのいちばん奥', done:done('niPhoto')}],
    build(){ K.rebuilt(15, B => this.lay(B)); },
    lay(B){
      const A = this; A.rects = []; A.circles = [];
      floorPBR(160, 220, 0, -.02, -50, 'asphalt', 4, {color:'#8b8f96'}); floorPBR(9.6, 70, 0, .01, -26, 'pavers', 1.6, {color:'#a89c8c'}); for(const e of [-1, 1]) floorPBR(1.5, 70, e*5.3, .014, -26, 'granite', 1.8, {color:'#b9b4ab'});
      const D = 8.4, side = (e, z, w, h, n, c, sub, style = 'brick') => building({x:e*(6 + D/2), z, w, d:D, h, ry:-e*Math.PI/2, style, shop:n, shopColor:c, sub, lit:.65});
      side(-1, 3, 9, 7.8, '행궁 소품', '#7a5a8a', 'GIFT'); side(-1, Z_CAFE, 9.6, 7.6, '행리단 커피', '#33463c', 'COFFEE'); side(-1, -20.4, 9, 10.8, '수원 만두', '#a8452f', '군만두 · 찐만두', 'tile'); side(-1, Z_CHICK - 1, 10, 7.8, '팔달 통닭', '#b3261e', '가마솥'); side(-1, -42, 10, 10.8, '남문 통닭', '#c46a1a', '1970', 'tile'); side(-1, -52.4, 9, 7.6, '왕갈비 통닭', '#8a2f22', 'CHICKEN');
      side(1, 3, 9, 7.6, '한옥 책방', '#5a4a3a', 'BOOKS'); side(1, -7, 9.4, 10.8, '달빛 흑백사진', '#2b2f3a', 'PHOTO', 'tile'); side(1, -17, 9.4, 7.8, '화성 디저트', '#a8586a', 'DESSERT'); side(1, -27, 9.4, 7.6, '수제 맥주집', '#3a4a5a', 'BEER'); side(1, -37.4, 10, 10.8, '장안 통닭', '#b3261e', '가마솥', 'tile'); side(1, -48, 10, 7.8, '영동 분식', '#c4801a', '떡볶이');
      for(const [x, z, h] of [[-24, 0, 20], [24, -14, 22], [-26, -34, 18], [26, -44, 24], [-30, -92, 26], [30, -96, 30], [0, -128, 26]]) building({x, z, w:14, d:12, h, ry:x < 0 ? Math.PI/2 : x > 0 ? -Math.PI/2 : 0, style:h > 23 ? 'apt' : 'tile', lit:.6, clutter:false});
      FK.bulbs([4, -2, -8, -14, -20], 11, 5.6); for(const z of [-26, -38, -50]) for(const e of [-1, 1]) lampPost(e*5.6, z, e > 0 ? Math.PI : 0, {h:4.8, arm:.8, always:true});
      const sign = FK.group(0, -23.6); { const s = B.batch(); for(const e of [-1, 1]) s.box(.22, 6, .22, e*4.9, 3, 0); s.box(10, .2, .3, 0, 5.9, 0); s.end(std('#2b2e33', .4, .6), sign, true); add(box(7.4, 1.3, .24), std('#a3231a', .5), 0, 6.55, 0, sign, true); for(const e of [0, Math.PI]){ const p = add(plane(7.2, 1.16), FK.lit(signCanvas(1536, 250, '#b3261e', [['수원 통닭거리', 176, '#fff4dc', 188]]), 1.25), 0, 6.55, e ? -.13 : .13, sign); p.rotation.y = e; p.userData.noOcc = true; } }
      /* the open kitchen of the chicken shop and its tables outside */
      FK.fryers(-5.1, Z_CHICK - 1, Math.PI/2); for(const z of [Z_CHICK - 2.6, Z_CHICK + .6]){ const m = makeSteam(-5, 1.1, z); if(m) m.userData.keep = true; } A.rects.push([-6, -4.3, Z_CHICK - 4, Z_CHICK + 2]); FK.fryers(5.1, -37.4, -Math.PI/2); A.rects.push([4.3, 6, -40.4, -34.4]);
      for(const [x, z, h] of [[-3.1, -36.4, true], [-3.1, -39.6, false], [3.1, -31.6, false], [3.2, -44, true]]){ FK.dinner(x, z, 0, h); A.rects.push([x - .7, x + .7, z - .45, z + .45]); lightPool(x, .02, z, 2, '#ffd9a0', .3); }
      A.table = [-3.1, -36.4]; A.cook = idlePerson(-3.7, 0, Z_CHICK + 2.7, 1.5, {top:'#f4f1ea', bottom:'#2b2d33', hair:HAIRS[0], skin:SKINS[1], hairStyle:'short', height:1.74, apron:'#b3261e'}); for(const [x, z] of [[-4.6, Z_CHICK - 4.6], [4, -41.4]]) idlePerson(x, 0, z, x < 0 ? 1.6 : -1.6, {top:'#f4f1ea', bottom:'#2b2d33', hair:HAIRS[1], skin:SKINS[0], hairStyle:'short', height:1.72, apron:'#b3261e'});
      A.barista = idlePerson(-4.7, 0, Z_CAFE, Math.PI/2, {top:'#e9e4d8', bottom:'#2b2d33', hair:HAIRS[2], skin:SKINS[0], hairStyle:'long', fem:true, height:1.65, apron:'#33463c'}); A.local = idlePerson(3.6, 0, -58.6, -2.2, {top:'#5a6f8a', bottom:'#2f3138', hair:HAIRS[1], skin:SKINS[1], hairStyle:'short', height:1.73, bag:'cross'});
      { const b = B.batch(); for(const z of [-13, -7]){ b.box(.7, .05, .7, -3.9, .72, z); b.box(.06, .7, .06, -3.9, .36, z); for(const e of [-1, 1]){ b.box(.42, .05, .42, -3.9, .44, z + e*.7); b.box(.42, .4, .05, -3.9, .68, z + e*.9); b.box(.05, .42, .05, -3.9, .22, z + e*.7); } A.rects.push([-4.3, -3.5, z - 1, z + 1]); } b.end(PBR('wood', 1, {color:'#8a6238'}), K.LR, true); }
      /* the roundabout and the gate, lit from below */
      floorPBR(46, 34, 0, .012, Z_GATE + 12, 'asphalt', 4, {color:'#6f737a'}); { const s = B.batch(); for(let i = 0; i < 9; i++) s.box(.6, .012, 3, -4.8 + i*1.2, .022, Z_GATE + 25.4); s.end(std('#eceae2', .8), K.LR, false); }
      FK.paldalmun(Z_GATE); A.gate = [0, Z_GATE + 5]; add(ubox(30, .24, 28), PBR('granite', 2, {color:'#b9b2a4'}), 0, .1, Z_GATE + 4.4, K.LR, true); for(const [x, z, c, r] of [[-11, Z_GATE + 23, '#e8e6e0', Math.PI/2], [10, Z_GATE + 23, '#2f5d8c', -Math.PI/2], [18, Z_GATE + 10, '#c9ccd0', 0], [-19, Z_GATE + 6, '#33363b', Math.PI]]){ const q = K.car(c); q.position.set(x, 0, z); q.rotation.y = r; K.LR.add(q); }
      noticeBoard(A, -3.6, -59.4, .3, signCanvas(640, 400, '#3a2c20', [['팔달문', 120, '#ffe3ad', 160], ['八達門 · Paldalmun', 48, '#fff', 250], ['보물 402호', 46, '#d9cdb8', 330]]), 1.4, .88);
      for(const [x, z] of [[-5.2, -58], [5.4, -56]]) tree(x, z, {h:6, kind:'zelkova'}), A.circles.push([x, z, .4]);
      wander({x:[-2, 2.4], z:[-56, 4], y:0}, 14); for(const [x, z, a] of [[1.6, -61.2, Math.PI], [-1.4, -61.4, 3], [2.6, -20, 1.2]]) idlePerson(x, 0, z, a, null);
    },
    spawn(){ S.lvl = 'G'; clear('ni'); return {pos:V(0, 0, 4), face:V(0, 0, -1), suitcase:false, pose:'free'}; },
    ceil(){ return 60; },
    objective(){ const s = S.dt; return !s.niRest ? 'カフェ「행리단 커피」で休もう' : !s.niChick ? '「팔달 통닭」でとりを1羽、半々で注文する' : '通りの奥の八達門まで歩いて、ソウルへの帰り道を聞く'; },
    target(){ const s = S.dt; return !s.niRest ? [-3.6, 0, Z_CAFE] : !s.niChick ? [-2.6, 0, Z_CHICK + 2.7] : [2.7, 0, -57.6]; },
    bounds(){ return [-4.9, 4.9, -62, 7]; },
    spots(){ const s = () => S.dt; return [
      {obj:this.barista, r:1.9, label:'カフェに入る', sub:'행리단 커피', when:() => !s().niRest, run:() => openDialog('swCafe')},
      {obj:this.cook, r:1.9, label:() => s().niChick ? 'お店の人と話す' : '注文する', sub:'팔달 통닭', run:() => openDialog(s().niChick ? 'swPack' : 'swChicken')},
      {x:0, z:-60.4, r:1.7, label:'八達門の写真をとる', sub:'팔달문', when:() => !s().niPhoto, run:() => { learn(L('팔달문')); snapPhoto({pos:[0, -58.6], face:[0, 1], yaw:0, dist:3.3, pitch:.02, key:'swGate', caption:'밤의 팔달문', title:'夜の八達門', note:'水原華城の南の門。丸い外側の壁「옹성（甕城）」が、門を守っています。', done:() => { s().niPhoto = true; refreshHUD(); }}); }},
      W.sign(-3, -58.4, '팔달문', '八達門（パルダルムン）は水原華城の南の門。いまは町の真ん中の丸い交差点に立っています。', {look:[-3.6, -59.4], r:1.3}),
      {obj:this.local, r:1.8, label:'帰り道を聞く', sub:'동네 사람', run:() => { if(!s().niChick) W.nag('통닭 먼저!', 'その前に、名物のトンダクを食べよう'); else openDialog('swHome'); }},
    ]; },
    map(){ return {label:'행리단길', x0:-16, x1:16, z0:-92, z1:10, blocks:[[-14.4, -6, -57, 8], [6, 14.4, -53, 8], [-13, 13, Z_GATE - 5, Z_GATE + 14]], dots:[], pois:[[-5, Z_CAFE, '茶', '#33463c', 'カフェ'], [-5, Z_CHICK, '鶏', '#b3261e', 'トンダク'], [0, Z_GATE + 5, '門', '#8a5a2a', '八達門']]}; }
  };
  const N = () => LEVELS.swNight;
  DLG.swCafe = {who:'カフェの店員', look:() => at(N().barista), color:'#33463c', start:() => 'a', nodes:{
    a:{npc:L('어서 오세요. 몇 분이세요?'), choices:[{...L('혼자예요.'), next:'b'}, {...L('예약 안 했는데 자리 있어요?'), next:'b'}]},
    b:{npc:L('네, 창가 자리로 안내해 드릴게요.'), choices:[{...L('따뜻한 라떼 주세요.'), next:'c'}, {...L('통닭 한 마리 주세요.'), reply:L('네? 무슨 일이세요?')}]},
    c:{npc:L('드시고 가세요?'), choices:[{...L('먹고 갈게요.'), next:'d'}]},
    d:{npc:L('디저트도 드릴까요?'), choices:[{...L('괜찮아요.'), next:'e'}, {...L('카드로 할게요.'), next:'e'}]},
    e:{npc:L('맛있게 드세요!'), end:true, endLabel:'ラテでひと休み', onEnd:() => { S.won -= 5500; S.dt.niRest = S.dt.niCafe = true; showCup(true); closeUI(); toast('라떼 5,500원', '窓から城壁が見えた。さあ、トンダク通りへ', 2600); }}}};
  DLG.swChicken = {who:'「팔달 통닭」の人', look:() => at(N().cook), color:'#b3261e', start:() => 'a', nodes:{
    a:{npc:L('어서 오세요. 몇 분이세요?'), choices:[{...L('혼자예요.'), next:'b'}, {...L('한 명이요.'), next:'b'}]},
    b:{npc:L('네, 감사합니다.'), choices:[{...L('통닭 한 마리 주세요.'), next:'c'}, {...L('통닭 한 명 주세요.'), act:() => ({fail:'swMyeong', after:() => { openDialog('swChicken'); S.dlg.node = 'b'; K.renderDialog(); }})}, {...L('혼자 먹기에 많아요?'), info:L('남으면 포장해 드려요.')}]},
    c:{npc:L('네, 여기 있어요.'), choices:[{...L('반반 돼요?'), next:'d'}, {...L('얼마나 걸려요?'), reply:L('네? 무슨 일이세요?')}]},
    d:{npc:L('네, 후라이드 반, 양념 반이죠?'), choices:[{...L('네, 맞아요! 감사합니다.'), next:'e'}, {...L('아니요, 이건 인천행이에요.'), reply:L('네, 후라이드 반, 양념 반이죠?')}]},
    e:{npc:L('맛있게 드세요!'), end:true, endLabel:'席にすわって食べる', onEnd:() => { closeUI(); eat(); }}}};
  function eat(){ S.won -= 20000; S.dt.niChick = true; showCup(false); infoSheet('통닭거리', '半分は塩味、半分は甘からい', `<p>大きな鉄のかまで揚げたとりは、皮がパリパリ。「후라이드（フライド）」と「양념（ヤンニョム）」を半分ずつが「반반（半々）」。サービスで白い大根の漬物「치킨무」もつきます。</p><div class="tip">1羽は1人には多め。残ったら「남은 거 포장돼요?」とお店の人に言ってみよう。 −20,000ウォン</div>`); }
  DLG.swPack = {who:'「팔달 통닭」の人', look:() => at(N().cook), color:'#b3261e', start:() => S.dt.niPack ? 'z' : 'a', nodes:{
    a:{npc:L('네? 무슨 일이세요?'), choices:[{...L('남은 거 포장돼요?'), next:'b'}, {...L('괜찮아요.'), end:true}]},
    b:{npc:L('네, 여기 있어요.'), choices:[{...L('네, 감사합니다.'), end:true, after:() => { S.dt.niPack = true; showCup(true, 'bag'); toast('통닭 포장', '残りを包んでもらった。帰りの電車ではふたをしめて', 2600); }}]},
    z:{npc:L('오늘 하루 수고했어요!'), end:true}}};
  DLG.swHome = {who:'町の人', look:() => at(N().local), color:'#5a6f8a', start:() => 'a', nodes:{
    a:{npc:L('네? 무슨 일이세요?'), choices:[{...L('서울 가는 열차는 어디서 타요?'), next:'b'}, {...L('이 열차 수원 가요?'), reply:L('네? 무슨 일이세요?')}]},
    b:{npc:L('버스로 수원역까지 가서 서울 방면을 타세요.'), choices:[{...L('알겠어요. 감사합니다.'), next:'c'}]},
    c:{npc:L('오늘 하루 수고했어요!'), end:true, endLabel:'1号線でソウルへ帰る', onEnd:() => { closeUI(); dayFinale(); }}}};
}
