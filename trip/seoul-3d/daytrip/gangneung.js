// The day in Gangneung: the KTX over the mountains → the station and a taxi (which beach?) → the coffee street of Anmok beach, tasting by
// ear, the red lighthouse → soft tofu in Chodang and a taxi back to the station. S.dt = what was done in this visit.
import {coastKit} from '../photo/coast.js';
export function gangneungScenes({K, W, L}){
  const {THREE, V, S, LEVELS, DLG, add, box, plane, std, glowC, PBR, floorPBR, boxPBR, signCanvas, building, hanokHall, tree, bench, lampPost, lightPool, makeSteam, wander, idlePerson, snapPhoto, showCup, noticeBoard, showSheet, esc,
    openDialog, closeUI, fail, toast, say, learn, beepOK, beepNG, tone, stampSnd, chapterClear, dayFinale, refreshHUD, infoSheet, player, HAIRS, SKINS, DARK} = K;
  const CK = coastKit(K.fortress()), done = k => () => !!S.dt[k], at = o => [o.position.x, o.position.z], clear = p => { for(const k of Object.keys(S.dt)) if(k.startsWith(p)) delete S.dt[k]; };
  const sheet = html => { S.ui = 'info'; showSheet(html); refreshHUD(); };

  /* ---------- 1. the KTX: seat 9D, a talk with the person beside, a sea at the end of the line ---------- */
  W.miss('gnSeat', {title:'となりの列の席に座った', who:'あとから来た乗客', ko:'저기요, 여기 제 자리인데요.', tip:'KTXの席は「9D」のように、列の番号＋アルファベット。普通車は進む向きに A・B｜通路｜C・D で、AとDが窓側（창측）、BとCが通路側（통로측）です。'});
  const ROW = 9;
  LEVELS.gnTrain = {
    name:'KTX · 江陵ゆき', env:'ride', amb:'train', closeCam:2.4, camDist:2.9, camPitch:.2, day:1,
    intro:{eyebrow:'日帰り旅 · KTX · 朝', title:'KTXで海の町、江陵へ', text:'江陵（カンヌン）は東の海に面した町。ソウル駅からKTXで約2時間、山をこえて走ります。きっぷは「3호차 9D」。まずは自分の席をさがそう。', goal:'9Dの席に座り、江陵駅で降りる'},
    quests:[{id:'dt_gn_seat', title:'一度で9Dに座る', hint:'列の番号と、窓側・通路側', done:() => !!S.dt.trSat && !S.fails.includes('gnSeat')}, {id:'dt_gn_talk', title:'江陵のおすすめを聞く', hint:'となりの席の人に', done:done('trTalk')}],
    build(){ const T = this.T = {}; W.ktxCar(T, {led:'강릉행 KTX  ·  다음 역  강릉'}); W.passengers(['9C', '9D', '9A', '9B'], .62); this.next = idlePerson(.6, 0, W.rowZ(ROW) - .04, Math.PI, {top:'#3f6f86', bottom:'#3b4252', hair:HAIRS[1], skin:SKINS[1], hairStyle:'bob', fem:true, height:1.62}); this.next.userData.pose = 'sit';
      W.rideStart(this, {env:'ride', groundY:-1.15, platY:0, color:'#1b4f9c', vmax:64, run:40, stop:'강릉', stopType:'stationA', announce:L('잠시 후 강릉역에 도착하겠습니다.'), types:['city', 'tunnel', 'paddy', 'hills', 'stationA'],
        segments:[['city', 'city', 'city', 'city', 'city', 'paddy', 'paddy', 'hills', 'tunnel', 'hills', 'hills', 'tunnel', 'tunnel', 'hills', 'tunnel', 'tunnel', 'tunnel', 'hills', 'paddy', 'paddy']],
        events:[[8, () => { if(!S.dt.trTalk) toast('となりの人に話しかけてみよう', '江陵にくわしい人みたい', 2800); }], [24, () => toast('トンネル、またトンネル', '高い山、太白山脈の下をくぐっています', 2800)]],
        onStop:() => { toast('강릉', '江陵に着いた！「降りる」を押そう', 3000); }}); },
    spawn(){ S.lvl = 'G'; clear('tr'); return {pos:V(0, 0, 8.4), face:V(0, 0, -1), suitcase:false, pose:'free'}; },
    ceil(){ return 2.2; }, floorY(){ return 0; }, bounds(){ return [-.34, .34, -10.8, 10.6]; }, rects:[], circles:[],
    canSkip(){ return this.T.phase === 'run'; }, skip(){ W.rideSkip(this); },
    objective(){ const T = this.T; return T.phase === 'wait' ? '荷物だなの下の番号を見て、9列目へ' : T.phase === 'stop' ? '「降りる」を押して、江陵駅へ' : S.dt.trTalk ? '江陵まで約2時間（ゲームでは短縮）。海までもうすこし' : 'となりの人に話しかけてみよう'; },
    target(){ return this.T.phase === 'wait' ? [.2, 0, W.rowZ(ROW)] : null; },
    spots(){ const T = this.T; return [
      {x:0, z:W.rowZ(ROW), r:1.1, label:'9列目：席をえらぶ', sub:'9D', when:() => T.phase === 'wait', run:() => seats()},
      {obj:player, r:9, label:'となりの人と話す', sub:'옆자리 승객', when:() => T.phase === 'run' && !S.dt.trTalk, run:() => openDialog('gnNext')},
      {obj:player, r:9, label:'江陵駅で降りる', sub:'내리기', when:() => T.phase === 'stop', run:() => chapterClear('gnStation')},
    ]; },
    act(k, a){ if(k !== 'gnSit') return false; if(a.dataset.s !== 'D'){ fail('gnSeat', () => seats()); return true; }
      closeUI(); S.dt.trSat = true; W.sit(1.08, W.rowZ(ROW) - .04); this.T.phase = 'run'; beepOK(); toast('출발!', '窓側の9D、正解！ 右下の「スキップ」で先に進めます', 2800); refreshHUD(); return true; },
    update(dt){ W.rideTick(this, dt); K.actBtn.classList.toggle('pulse', this.T.phase === 'stop'); },
    map(){ return {label:'KTX 3号車', x0:-6, x1:6, z0:-12, z1:12, blocks:[[-1.5, -.4, -10, 10], [.4, 1.5, -10, 10]], pois:[[1.08, W.rowZ(ROW), '9D', '#1b4f9c', 'わたしの席']]}; }
  };
  function seats(){ const b = s => `<button class="btn ghost" type="button" data-act="gnSit" data-s="${s}" style="margin:0;min-height:56px;font-size:20px;width:100%" aria-label="9${s}に座る">9${s}</button>`;
    sheet(`<div class="eyebrow">9열 · 9列目</div><h2>きっぷは「3호차 9D · 창측」</h2><p>進む向き（↑）で見た席です。</p><div role="group" aria-label="9列目の席" style="display:grid;grid-template-columns:1.1fr 1fr .7fr 1fr 1.1fr;gap:6px;align-items:center;text-align:center"><span class="muted">窓</span><span></span><span class="muted">通路</span><span></span><span class="muted">窓</span></div><div style="display:grid;grid-template-columns:1fr 1fr .7fr 1fr 1fr;gap:6px;align-items:center;text-align:center">${b('A')}${b('B')}<span aria-hidden="true">↑</span>${b('C')}${b('D')}</div>`); }
  DLG.gnNext = {who:'となりの席の人', look:[.6, W.rowZ(ROW)], color:'#3f6f86', start:() => 'a', nodes:{
    a:{npc:L('강릉은 처음이세요?'), choices:[{...L('네, 바다 보러 가요.'), next:'b'}, {...L('네, 여기 있어요.'), reply:L('강릉은 처음이세요?')}]},
    b:{npc:L('커피를 좋아하면 안목해변에 가 보세요.'), choices:[{...L('안목해변에 어떻게 가요?'), next:'c'}, {...L('네, 감사합니다.'), next:'c'}]},
    c:{npc:L('역에서 택시로 십 분쯤 걸려요.'), choices:[{...L('알겠어요. 감사합니다.'), end:true, after:() => { S.dt.trTalk = true; toast('안목해변（安木海辺）', 'コーヒー通りがある海。タクシーで約10分', 3000); refreshHUD(); }}]}}};

  /* ---------- 2. in front of the station: a map, the way to the taxis, the right beach ---------- */
  W.miss('gnGyeongpo', {title:'べつの海、鏡浦（경포）に行ってしまった', who:'タクシーの運転手さん', ko:'손님, 여기는 경포해변이에요. 커피거리는 안목해변이에요.', tip:'江陵には海辺がいくつもあります。いちばん広いのが「경포해변（鏡浦）」、コーヒー通りがあるのは「안목해변（安木）」。「〜으로 가 주세요」の前の名前をしっかり言おう。'});
  const RANK = [9.5, -19];
  LEVELS.gnStation = {
    name:'江陵駅の前', env:'day', amb:'street', closeCam:3.2, day:1,
    introCam:{pos:V(-15, 6.5, -25), look:V(0, 5, 14)},
    intro:{eyebrow:'日帰り旅 · 강릉역 · 昼', title:'タクシーで、どの海へ？', text:'江陵駅は、まるい屋根の新しい駅。空気がつめたくて、かすかに海のにおいがします。江陵には海辺がいくつもあるので、行きたい海の名前を運転手さんにはっきり伝えよう。', goal:'駅前でタクシーに乗り、コーヒー通りのある海へ行く'},
    quests:[{id:'dt_gn_map', title:'江陵の地図で海の名前を見る', hint:'駅を出てすぐの案内板', done:done('stMap')}, {id:'dt_gn_taxi', title:'行き先をまちがえずに伝える', hint:'コーヒー通りは、どの海？', done:() => !!S.dt.stRide && !S.fails.includes('gnGyeongpo')}],
    build(){ K.rebuilt(15, B => this.lay(B)); },
    lay(B){
      const A = this; A.rects = []; A.circles = [];
      floorPBR(700, 700, 0, -.06, 0, 'grass', 5, {color:'#c3c0a0'}); floorPBR(130, 60, 0, -.04, 30, 'pavers', 2.4, {color:'#c9c4ba'}); floorPBR(200, 22, 0, -.03, -33, 'asphalt', 4, {color:'#9a9ea4'}); floorPBR(130, 60, 0, -.035, -73, 'pavers', 3, {color:'#b9b4ab'}); floorPBR(46, 40, 0, .01, -5, 'granite', 2.2, {color:'#d6d3cb'}); floorPBR(4, 40, 0, .016, -5, 'pavers', 1.6, {color:'#b7a893'}); CK.station(24); A.rects.push([-30, 30, 5.6, 40]);
      /* the taxi rank on the right, the bus stop on the left */
      CK.shelter(RANK[0] + 1.4, RANK[1] + 3.6, Math.PI, '택시', 'TAXI · タクシー', '#d98a1e'); CK.shelter(-10.8, RANK[1] + 3.6, Math.PI, '버스', 'BUS · バス', '#2f6fa8'); A.rects.push([RANK[0] - 1.2, RANK[0] + 4, RANK[1] + 3.1, RANK[1] + 4.6], [-13.4, -8.2, RANK[1] + 3.1, RANK[1] + 4.6]);
      for(const e of [-1, 1]) for(const x of [4, 14]) { const s = B.batch(); s.box(.16, .9, .16, e*x, .45, -24.8 + 1); s.end(std('#c9cfd2', .3, .6), K.LR, true); }
      const cab = (x, z, c, t) => { const g = K.car(c, 'sedan', {taxi:true, taxiText:t}); g.position.set(x, -.02, z); g.rotation.y = Math.PI; K.LR.add(g); return g; };
      A.cab = cab(RANK[0], RANK[1], '#e9e6df', '강릉 TAXI'); cab(RANK[0] + 6, RANK[1], '#e8a23a', '강릉 TAXI'); cab(RANK[0] + 12, RANK[1], '#e9e6df', '강릉 TAXI'); A.rects.push([RANK[0] - 2.4, RANK[0] + 15, RANK[1] - 1, RANK[1] + 1]);
      A.driver = idlePerson(RANK[0] - 2.8, 0, RANK[1] + 1.2, 0, {top:'#3a4350', bottom:'#23262c', hair:'#6f6a66', skin:SKINS[2], hairStyle:'short', height:1.72, cap:'#2b3038'});
      { const b = K.bus({color:'#f2f3f5', stripe:'#2f7f5a', text:'강릉 시내버스', route:'202'}); b.position.set(-13, 0, -21); b.rotation.y = 0; K.LR.add(b); }
      A.guide = idlePerson(3.6, 0, -3.4, -2.4, {top:'#2f7fa0', bottom:'#2b2f36', hair:HAIRS[0], skin:SKINS[0], hairStyle:'pony', fem:true, height:1.63, lanyard:true});
      noticeBoard(A, -3.6, -3.2, .5, signCanvas(768, 480, '#1f5f7a', [['강릉 여행 지도', 82, '#fff', 116], ['江陵の旅マップ · MAP', 42, '#cfe9f2', 188], ['안목해변   경포해변   초당', 50, '#ffe3ad', 300], ['여기를 보세요', 40, '#fff', 400]]), 1.9, 1.2);
      /* across the street */
      for(const [x, w, h, n, s, c, st] of [[-34, 14, 18, '강릉 식당', 'FOOD', '#8a3a2a', 'tile'], [-18, 15, 24, '바다 호텔', 'HOTEL', '#2b4a6a', 'concrete'], [-1, 15, 15, '솔향 커피', 'COFFEE', '#3b5a4a', 'brick'], [15, 14, 28, '편의점', '24H', '#1f8a55', 'glass'], [31, 14, 17, '강릉 약국', 'PHARMACY', '#2f7d5a', 'tile']]) building({x, z:-47, w, d:13, h, style:st, shop:n, sub:s, shopColor:c, lit:.2});
      for(const [x, z, h] of [[-46, -20, 34], [46, -16, 30], [-50, 8, 26], [50, 14, 38], [-20, -74, 44], [24, -78, 40]]) building({x, z, w:16, d:13, h, ry:x < -30 ? Math.PI/2 : x > 30 ? -Math.PI/2 : 0, style:'apt', lit:.15, clutter:false});
      for(const [x, z, r, h] of [[-260, 60, 150, 62], [-240, -140, 130, 52], [-190, 210, 130, 66], [120, 260, 150, 46]]) W.island(x, z, r, h, '#66765f');
      for(const x of [-19, -14, 14, 19]) for(const z of [-3, -11]){ if(B.pine) B.pine(x, z, 6 + Math.abs(x + z) % 2, x*3 + z); A.circles.push([x, z, .45]); }
      CK.snow([[-19, -1, 2.2, .42, 1.1], [18.6, -6.8, 2.4, .5, 1.2], [-15, -13.6, 1.8, .34, .9], [15.4, -13, 1.6, .3, .9], [-21, -8, 1.4, .3, 1.6], [6.8, 2.6, 1.6, .28, .6], [-7.4, 2.8, 1.9, .34, .6]]);
      for(const z of [-9, -14]) for(const e of [-1, 1]){ bench(e*7.4, z, -e*Math.PI/2); A.rects.push([e*7.4 - .5, e*7.4 + .5, z - 1, z + 1]); } for(const e of [-1, 1]) lampPost(e*5.6, -12, e > 0 ? Math.PI : 0, {h:5, arm:.8});
      { const s = B.batch(); for(let i = 0; i < 10; i++) s.box(.7, .012, 4, -5.4 + i*1.2, .0, -33); s.end(std('#eceae2', .8), K.LR, false); }
      wander({x:[-5, 5], z:[-16, -4], y:0}, 7); for(const [x, z, a] of [[-10, -14.4, 3], [-11.6, -14.5, 3.2]]) idlePerson(x, 0, z, a, null);
    },
    spawn(){ S.lvl = 'G'; clear('st'); return {pos:V(0, 0, 2.4), face:V(0, 0, -1), suitcase:false, pose:'free'}; },
    ceil(){ return 60; }, bounds(){ return [-15, 15, -17.6, 3.6]; },
    objective(){ return S.dt.stMap ? 'タクシー乗り場（택시）で、行き先を伝える' : '案内板の地図で、コーヒー通りのある海をさがす'; },
    target(){ return S.dt.stMap ? [6.2, 0, -16.6] : [-3.2, 0, -1.8]; },
    spots(){ return [
      {x:-3.1, z:-2, r:1.9, label:'江陵の地図を見る', sub:'강릉 여행 지도', run:() => mapSheet()},
      {obj:this.guide, r:1.8, label:'案内の人に聞く', sub:'안내', run:() => openDialog('gnGuide')},
      {obj:this.driver, r:2.6, label:'タクシーに乗る', sub:'택시', run:() => openDialog('gnTaxi')},
      {x:-10.8, z:-14.4, r:2, label:'バスの案内を見る', sub:'버스', run:() => W.nag('버스는 40분에 한 대', '次のバスまで40分。今日はタクシーにしよう')},
    ]; },
    map(){ return {label:'강릉역', x0:-24, x1:24, z0:-42, z1:22, blocks:[[-15, 15, 5, 22], [-40, 40, -54, -40]], pois:[[RANK[0], RANK[1], 'TX', '#d98a1e', 'タクシー'], [-10.8, -16, 'B', '#2f6fa8', 'バス'], [-3.6, -3.2, 'i', '#1f5f7a', '地図']]}; }
  };
  function mapSheet(){ S.dt.stMap = true; learn(L('안목해변')); const p = (x, y, ko, ja, c, an = 'start') => `<circle cx="${x}" cy="${y}" r="7" fill="${c}" stroke="#fff" stroke-width="2"/><text x="${x + (an === 'start' ? 12 : -12)}" y="${y - 1}" text-anchor="${an}" font-size="15" font-weight="800" fill="#1d2430">${ko}</text><text x="${x + (an === 'start' ? 12 : -12)}" y="${y + 13}" text-anchor="${an}" font-size="11" fill="#46525f">${ja}</text>`;
    sheet(`<div class="eyebrow">강릉 여행 지도</div><h2>江陵の海は、ひとつじゃない</h2><svg viewBox="0 0 340 214" style="width:100%;height:auto;border-radius:12px" role="img" aria-label="江陵の地図。海ぞいに北から、広い砂浜と湖の鏡浦海辺、豆腐の村の草堂、コーヒー通りの安木海辺。江陵駅は西がわ。"><rect width="340" height="214" fill="#eef0e2"/><path d="M190 0Q214 50 232 92T286 214H340V0Z" fill="#8fc3d6"/><path d="M182 0Q206 50 224 92T278 214" fill="none" stroke="#ecd9a8" stroke-width="12"/><ellipse cx="150" cy="44" rx="34" ry="18" fill="#a9d3e0"/><path d="M52 150L176 98M52 150L246 176" stroke="#b9b5a6" stroke-width="5" fill="none"/>${p(52, 150, '강릉역', '江陵駅（いまここ）', '#1d4f86')}${p(206, 44, '경포해변', '鏡浦：広い砂浜と湖', '#2f8a9c')}${p(178, 98, '초당', '草堂：豆腐の村', '#8a6a3a', 'end')}${p(250, 178, '안목해변', '安木：コーヒー通り', '#7a3f1d', 'end')}<text x="300" y="120" text-anchor="middle" font-size="13" font-weight="800" fill="#2a5f73">東の海</text></svg>${K.phraseHTML(L('안목해변'), 'small')}<div class="tip"><span>タクシーでは「<b lang="ko">○○으로 가 주세요</b>」。○○へ行ってください、という意味です。</span></div><button class="btn" type="button" data-act="close">OK</button>`); K.checkQuests(); }
  DLG.gnGuide = {who:'観光案内の人', look:() => at(LEVELS.gnStation.guide), color:'#2f7fa0', start:() => 'a', nodes:{
    a:{npc:L('네? 무슨 일이세요?'), choices:[{...L('택시 어디서 타요?'), next:'b'}, {...L('안목해변에 어떻게 가요?'), next:'c'}]},
    b:{npc:L('오른쪽으로 가세요.'), choices:[{...L('네, 감사합니다.'), end:true}]},
    c:{npc:L('역에서 택시로 십 분쯤 걸려요.'), choices:[{...L('택시 어디서 타요?'), next:'b'}, {...L('네, 감사합니다.'), end:true}]}}};
  DLG.gnTaxi = {who:'タクシーの運転手さん', look:() => at(LEVELS.gnStation.driver), color:'#d98a1e', start:() => 'a', nodes:{
    a:{npc:L('안녕하세요. 어디로 모실까요?'), choices:[{...L('경포해변으로 가 주세요.'), act:() => ({fail:'gnGyeongpo', after:() => openDialog('gnTaxi')})}, {...L('안목해변으로 가 주세요.'), next:'b'}, {...L('네, 여기 있어요.'), reply:L('안녕하세요. 어디로 모실까요?')}]},
    b:{npc:L('네, 알겠습니다.'), end:true, endLabel:'タクシーに乗る', onEnd:() => { closeUI(); ride(); }},
    c:{npc:L('안목해변에 다 왔어요.'), choices:[{...L('저 앞에서 세워 주세요.'), next:'d'}, {...L('강릉은 처음이세요?'), reply:L('안목해변에 다 왔어요.')}]},
    d:{npc:L('네, 알겠습니다.'), choices:[{...L('카드로 할게요.'), next:'e'}]},
    e:{npc:L('즐거운 여행 되세요.'), end:true, endLabel:'タクシーを降りる', onEnd:() => { S.won -= 7000; S.dt.stRide = true; closeUI(); chapterClear('gnBeach'); }}}};
  function ride(){ S.ui = 'loading'; K.fade(true); tone([220, 262, 294], 'sine', .1, .05); setTimeout(() => { toast('10분 뒤…', '松林のむこうに、海が見えてきた', 2200); setTimeout(() => { K.fade(false); openDialog('gnTaxi'); S.dlg.node = 'c'; K.renderDialog(); }, 1500); }, 700); }

  /* ---------- 3. Anmok beach: cafés face the sea; the breakwater of the harbour at the far end ---------- */
  W.miss('gnTetra', {title:'テトラポッドの上にのぼった', who:'港の見回りの人', ko:'위험해요! 테트라포드에 올라가지 마세요.', tip:'波よけのブロック「테트라포드」はすべりやすく、すきまに落ちる事故が起きています。「올라가지 마세요」は「のぼらないでください」。写真は、広くて平らな道の上から。'});
  const PIER = -100, BAR = [2.9, -38], TAXI = [-4.2, 3.4];
  LEVELS.gnBeach = {
    name:'江陵 安木海辺', env:'sea', amb:'river', closeCam:3.2, day:1,
    introCam:{pos:V(20, 8.5, 17), look:V(-3, 3, -46)},
    intro:{eyebrow:'日帰り旅 · 안목해변 · 午後', title:'コーヒーの海', text:'安木海辺（アンモクヘビョン）は、1980年代に自動販売機のコーヒーを片手に海を見る人が集まって、有名になった場所。いまは海にむかってカフェがずらりと並びます。冬の海は青くて、風がつめたい。体験や値段はゲーム内の設定です。', goal:'コーヒーの味を聞き分けて、赤い灯台まで歩く'},
    quests:[{id:'dt_gn_vend', title:'自販機のコーヒーを飲む', hint:'ここから始まった！', done:done('beVend')}, {id:'dt_gn_taste', title:'注文の味を全部当てる', hint:'コーヒー体験の台で', done:() => S.dt.beHits === 4}, {id:'dt_gn_light', title:'赤い灯台で写真', hint:'港の堤防の先', done:done('bePhoto')}],
    build(){ K.rebuilt(15, B => this.lay(B)); },
    lay(B){
      const A = this; A.rects = []; A.circles = []; A.waveCD = 0; const mid = -46, LEN = 340;
      W.sea(A, {x:427, z:-60, w:800, d:1400, y:-.55, color:0x17607c, wave:1.7}); floorPBR(27, LEN, 16.5, -.05, mid, 'concrete', 5, {color:'#fbeccb', sand:true}); const sh = add(K.uplane(16, LEN), PBR('concrete', 5, {color:'#d8c49a'}), 34, -.41, mid); sh.rotation.set(-Math.PI/2, .05, 0); sh.userData.noOcc = true;
      { const n = K.LR.children.length; if(B.wetSand) B.wetSand(mid, LEN); for(const o of K.LR.children.slice(n)) o.position.x -= 12; }
      A.foam = [0, 1, 2].map(i => { const m = add(new THREE.PlaneGeometry(1, LEN, 1, 60), new THREE.MeshBasicMaterial({color:'#ffffff', transparent:true, opacity:.6, depthWrite:false}), 32, -.34, mid); m.rotation.x = -Math.PI/2; const p = m.geometry.attributes.position; for(let j = 0; j < p.count; j++) p.setX(j, p.getX(j)*(.7 + .5*Math.sin(j*.9 + i)) + Math.sin(p.getY(j)*.13 + i*2)*1.6); K.markDyn(m); m.userData.noOcc = true; return m; });
      /* pavement, street, boardwalk */
      floorPBR(3, LEN, -8.4, .06, mid, 'pavers', 1.6, {color:'#c4b8a6'}); boxPBR(.22, .2, LEN, -6.9, 0, mid, 'granite', 1.6, {}, K.LR); floorPBR(5.8, LEN, -4, -.02, mid, 'asphalt', 4); floorPBR(6.4, LEN, 1.9, .03, mid, 'wood', 1.3, {color:'#c39a6c'}); boxPBR(.3, .2, LEN, -1.2, 0, mid, 'granite', 1.6, {}, K.LR); floorPBR(110, LEN, -64, -.05, mid, 'pavers', 3, {color:'#b9b4ab'});
      { const s = B.batch(); for(let z = 40; z > -140; z -= 6) s.box(.13, .012, 3, -4, -.01, z); for(const z of [-30, -72]) for(let i = 0; i < 5; i++) s.box(.62, .014, 3.4, -6.2 + i*1.1, -.008, z); s.end(std('#eeece4', .8), K.LR, false); }
      const NAMES = [['안목 커피', 'ANMOK COFFEE', '#2c211a', 2, 11], ['바다 로스터스', 'BADA ROASTERS', '#1d3a4a', 3, 12], ['솔숲 커피', 'PINE COFFEE', '#2f4a3a', 2, 10], ['파도 커피', 'WAVE COFFEE', '#31566b', 4, 12], ['동해 빵집', 'BAKERY & COFFEE', '#7a4a2a', 3, 11], ['하얀 등대', 'LIGHTHOUSE CAFE', '#8c2f23', 2, 11], ['창가 커피', 'WINDOW SEAT', '#2b2f36', 3, 12], ['모래 커피', 'SAND COFFEE', '#8a6a3a', 2, 10]];
      let z = 12; NAMES.forEach(([name, sub, sign, floors, w], i) => { z -= w/2; CK.cafe({z, w, floors, name, sub, i, sign, skin:['#eceae4', '#d9d2c6', '#cfd5d8'][i % 3]}); z -= w/2 + .5; });
      for(let i = 0; i < 9; i++) building({x:-34 - (i % 2)*5, z:20 - i*15, w:13, d:13, h:12 + (i*7 % 5)*4.5, ry:Math.PI/2, style:['tile', 'concrete', 'apt'][i % 3], lit:.12, clutter:false}); for(const q of [22, 34, -91, -104]) building({x:-15, z:q, w:11, d:11, h:q < 0 ? 11 : 14, ry:Math.PI/2, style:'tile', shop:q === -91 ? '강릉 횟집' : q < 0 ? '항구 횟집' : '바다 편의점', sub:q < 0 ? 'SASHIMI' : '24H', shopColor:q < 0 ? '#1f6f9a' : '#1f8a55', lit:.2});
      for(const [x, q, r, h] of [[-330, -30, 170, 66], [-300, -230, 150, 54], [-290, 190, 160, 74], [-60, -420, 120, 30]]) W.island(x, q, r, h, '#62745f');
      /* the boardwalk: pines on the sand side, the cup, the machines, a tasting bar, swings */
      CK.rail(5, -92, 14, [[-27, -21], [-65, -59], [-93, -88]]); A.rects.push([4.85, 5.15, -21, 14], [4.85, 5.15, -59, -27], [4.85, 5.15, -88, -65]);
      for(let i = 0; i < 9; i++){ const q = 9 - i*11.6; if(B.pine) B.pine(6.6 + (i % 3)*.7, q, 5.6 + (i*5 % 4)*.5, i*7); A.circles.push([6.6 + (i % 3)*.7, q, .42]); if(i % 2) lampPost(-.7, q - 4, 0, {h:4.8, arm:.7}); }
      CK.cup(2.8, -6, -1.2); A.circles.push([2.8, -6, 2.15]); CK.machines(4.1, -19, -Math.PI/2, 3); A.rects.push([3.4, 4.9, -21, -17]); CK.bar(BAR[0], BAR[1], -Math.PI/2); A.rects.push([2.3, 4.8, BAR[1] - 2, BAR[1] + 4.2]);
      A.barista = idlePerson(3.9, 0, BAR[1], -Math.PI/2, {top:'#f1ede2', bottom:'#2b2d33', hair:HAIRS[2], skin:SKINS[0], hairStyle:'short', height:1.76, apron:'#4a2c1a'}); for(const [q, x] of [[-52, 3.7], [-76, 3.7]]){ CK.swing(x, q, Math.PI/2); A.rects.push([x - .7, x + .7, q - 1.5, q + 1.5]); }
      noticeBoard(A, 9.6, -24, -1.2, signCanvas(640, 420, '#1f5f7a', [['안목해변', 132, '#fff', 170], ['安木海辺 · ANMOK BEACH', 44, '#cfe9f2', 262], ['커피거리', 56, '#ffe3ad', 348]]), 1.7, 1.1);
      /* the harbour: its breakwater reaches out from the sand, a second one beyond */
      floorPBR(18, 4.4, 5, .036, PIER, 'pavers', 1.6, {color:'#cfc8ba'}); CK.breakwater(PIER, 14, 47); CK.lighthouse(43.6, PIER, '#d3372b'); A.circles.push([43.6, PIER, 2.3]); CK.breakwater(-146, 34, 84, 2.2); CK.lighthouse(81, -146, '#f3f2ec'); for(const [x, q, r, l] of [[30, -122, .2, 9], [44, -130, .5, 11], [22, -134, -.2, 8], [58, -118, 1.4, 10], [150, -60, .8, 18], [230, -150, 2, 24]]) W.boat(x, q, r, {y:-.7, len:l});
      noticeBoard(A, 15.2, PIER + 1.9, -Math.PI/2, signCanvas(640, 400, '#c62828', [['위험', 130, '#fff', 150], ['테트라포드 출입금지', 58, '#ffe3ad', 250], ['危険 · 立入禁止', 44, '#fff', 330]]), 1.5, .94);
      A.cab = K.car('#e9e6df', 'sedan', {taxi:true, taxiText:'강릉 TAXI'}); A.cab.position.set(TAXI[0] - .6, -.02, TAXI[1]); A.cab.rotation.y = Math.PI/2; K.LR.add(A.cab); A.rects.push([-6, -3.6, 1, 6]); A.driver = idlePerson(-2.4, 0, 1.6, .8, {top:'#5a4a3a', bottom:'#23262c', hair:'#5a5652', skin:SKINS[2], hairStyle:'short', height:1.7});
      for(const [q, c, t] of [[-17, '#c9ccd0', 'suv'], [-24, '#7a1f2a', 'hatch'], [-46, '#26405f', 'sedan'], [-62, '#f0efe9', 'suv'], [-82, '#33363b', 'sedan']]){ const g = K.car(c, t); g.userData.dynamic = false; g.position.set(-5.9, -.02, q); g.rotation.y = -Math.PI/2; K.LR.add(g); A.rects.push([-6.9, -4.8, q - 2.4, q + 2.4]); }
      CK.snow([[-7.8, 4, .8, .26, 1.6], [-8.2, -34, .7, .24, 1.8], [-7.7, -57, .8, .3, 2.1], [12, -8, 2.6, .16, 3.4], [16, -52, 3.2, .14, 4], [10, -80, 2.4, .2, 3]]);
      A.gulls = []; for(let i = 0; i < 6; i++){ const g = W.gull(); g.position.set(22 + (i % 3)*1.7, -.05, -70 - i*1.3); g.rotation.y = i; A.gulls.push(g); g.userData.wings?.forEach((w, k) => { w.rotation.z = (k ? -1 : 1)*1.25; }); }
      wander({x:[-.9, .4], z:[-90, 9], y:0}, 8); wander({x:[8, 24], z:[-84, 0], y:0}, 6); for(const [x, q, a] of [[-8.2, -12, 1.4], [-8.4, -48, 1.8], [3.4, -30, 1.6], [2.6, -30.4, 1.7]]) idlePerson(x, 0, q, a, null);
    },
    spawn(){ S.lvl = 'G'; clear('be'); return {pos:V(.2, 0, 5), face:V(.2, 0, -1), suitcase:false, pose:'free'}; },
    ceil(){ return 60; },
    objective(){ const s = S.dt; return !s.beTaste ? '海ぞいの木の道を歩いて、コーヒー体験の台へ' : !s.bePhoto ? '道のいちばん奥、港の堤防から赤い灯台へ' : 'タクシーのところにもどって、豆腐の村へ'; },
    target(p = player.position){ const s = S.dt; return !s.beTaste ? [1.2, 0, BAR[1]] : !s.bePhoto ? (p.z > -96 && p.x < 6 ? [2, 0, -99.6] : [33.4, 0, PIER]) : p.x > 6 || p.z < -96 ? [2, 0, -92] : [-1.2, 0, 1.8]; },
    bounds(p){ return p.x > 27 ? [14, 41, PIER - 1.8, PIER + 1.6] : [-9, p.z < PIER + 1.6 ? 41 : 29.4, PIER - 1.8, 9]; },
    after(np, p){ if(np.x > 28.4 && np.z > PIER + 1.7){ np.x = 28.3; p.copy(np); if(performance.now() - this.waveCD > 6000 && !S.ui){ this.waveCD = performance.now(); const l = L('파도가 높으니까 들어가지 마세요.'); toast(l.ko, l.ja, 3000); say(l.ko); learn(l); } return false; } },
    spots(){ const s = () => S.dt; return [
      {x:2.8, z:-19, r:1.7, label:'自販機でコーヒーを買う', sub:'커피 자판기', run:() => vend()},
      {x:1.7, z:BAR[1], r:2, label:() => s().beTaste ? 'もう一度、味を聞き分ける' : 'コーヒー体験を申しこむ', sub:'커피 체험', run:() => s().beTaste ? taste() : openDialog('gnBar')},
      W.sign(8.6, -24.4, '안목해변', '「해변」は海辺・ビーチ。「○○해변」で○○ビーチという意味です。看板の下の「커피거리」は、コーヒー通り。', {look:[9.6, -24], r:1.6}),
      {x:33.5, z:PIER, r:2.6, label:'赤い灯台の写真をとる', sub:'등대', when:() => !s().bePhoto, run:() => snapPhoto({pos:[30.5, PIER + .5], face:[-1, .1], yaw:-1.47, dist:3.4, pitch:-.1, key:'gnLight', caption:'강릉 안목해변', title:'赤い灯台と冬の海', note:'船は、赤い灯台と白い灯台のあいだを通って港に入ります。', done:() => { s().bePhoto = true; refreshHUD(); }})},
      {x:26, z:PIER - 1.4, r:1.7, label:'ブロックの上で写真をとる', sub:'테트라포드', run:() => fail('gnTetra')},
      {obj:this.driver, r:2, label:'タクシーに乗る', sub:'택시', run:() => { const t = !s().beTaste ? 'まだコーヒー体験をしていない！' : !s().bePhoto ? '灯台まで歩いてからにしよう' : null; if(t) W.nag('아직!', t); else openDialog('gnTaxi2'); }},
    ]; },
    act(k, a){ if(k === 'gnCup') pickCup(a.dataset.c); else if(k === 'gnHint'){ TASTE.hint = true; tasteSheet(); } else if(k === 'gnVend') bought(a.dataset.v); else return false; return true; },
    update(dt, t){ W.seaTick(this, dt); this.foam.forEach((f, i) => { const k = (t*.11 + i/3) % 1; f.position.x = 40 - k*12; f.position.y = -.5 + k*.12; f.material.opacity = Math.sin(k*Math.PI)*.6; f.scale.x = 1 + k*1.6; }); },
    map(){ return {label:'안목해변', x0:-24, x1:52, z0:-112, z1:14, blocks:[[-19, -9.2, -88, 12]], stripes:[[31, 52, -112, 14, '#6fa3b5'], [5, 31, -97, 14, '#ecd9a8']], dots:[], pois:[[4, -19, '自', '#8c2f23', '自販機'], [BAR[0], BAR[1], '珈', '#4a2c1a', '体験'], [43.6, PIER, '灯', '#d3372b', '赤い灯台'], [TAXI[0], TAXI[1], 'TX', '#d98a1e', 'タクシー']]}; }
  };
  const B1 = () => LEVELS.gnBeach;
  function vend(){ const o = [['밀크커피', 'ミルクコーヒー'], ['블랙커피', 'ブラックコーヒー'], ['율무차', 'ハトムギ茶（コーヒーではない）']]; sheet(`<div class="eyebrow">커피 자판기 · 400원</div><h2>どれにする？</h2><div class="choices">${o.map(([k, j]) => `<button class="choice" type="button" data-act="gnVend" data-v="${k}"><span class="ko" lang="ko">${k}</span><span class="ja">${j}</span></button>`).join('')}</div><button class="btn ghost" type="button" data-act="close">やめる</button>`); }
  function bought(v){ S.won -= 400; S.dt.beVend = true; showCup(true); beepOK(); K.checkQuests(); infoSheet('커피 자판기', v === '율무차' ? '율무차は、とろっと甘いハトムギ茶' : '紙コップの、あまい湯気', `<p>安木がまだ静かな砂浜だったころ、海ぞいに並んだ自動販売機のコーヒーを飲みながら海を見るのがはやって、「コーヒーの海」と呼ばれるようになりました。</p><div class="tip">自動販売機は「자판기（チャパンギ）」。−400ウォン</div>`); }
  DLG.gnBar = {who:'コーヒー体験の先生', look:() => at(B1().barista), color:'#4a2c1a', start:() => 'a', nodes:{
    a:{npc:L('네? 무슨 일이세요?'), choices:[{...L('커피 체험하고 싶어요.'), next:'b'}, {...L('택시 어디서 타요?'), reply:L('네? 무슨 일이세요?')}]},
    b:{npc:L('어떤 커피를 좋아하세요?'), choices:[{...L('저는 고소한 커피를 좋아해요.'), next:'c'}, {...L('저는 신맛이 나는 커피를 좋아해요.'), next:'c'}]},
    c:{npc:L('손님 주문을 듣고 커피를 골라 주세요.'), end:true, endLabel:'8,000ウォンをはらって始める', onEnd:() => { S.won -= 8000; closeUI(); taste(); }}}};
  /* tasting by ear: the four cups are described in Japanese, the orders are only heard */
  const CUPS = {A:['#8a4a20', 'すっぱい', 'レモンや赤い実のような味'], B:['#5a3018', 'こうばしい', 'ナッツや麦茶のような香り'], C:['#2a160c', '濃い', 'しっかり濃くて、にがい'], D:['#a86a3a', '甘い', 'はちみつのような甘さ']}, ORDER = {A:'신맛이 나는 커피로 주세요.', B:'고소한 커피로 주세요.', C:'진한 커피로 주세요.', D:'단맛이 나는 커피로 주세요.'};
  const TASTE = {i:0, seq:'BADC', hits:0, hint:false, tried:false};
  function taste(){ Object.assign(TASTE, {i:0, hits:0, seq:['BADC', 'CBAD', 'DACB'][new Date().getMinutes() % 3], hint:true, tried:false}); tasteSheet(true); }
  function tasteSheet(speak){ const l = L(ORDER[TASTE.seq[TASTE.i]]);
    sheet(`<div class="eyebrow">注文 ${TASTE.i + 1}/4 · 正解 ${TASTE.hits}</div><div class="speaker"><i style="background:#4a2c1a"></i>お客さんの注文</div>${TASTE.hint ? `<div class="phrase"><div class="ko"><span>${esc(l.ko)}</span><button class="say" type="button" data-say="${esc(l.ko)}">▶ 聞く</button></div><div class="kana">${esc(l.kana)}</div></div>` : `<div class="phrase"><div class="ko"><span>？？？</span><button class="say" type="button" data-say="${esc(l.ko)}">▶ もう一度聞く</button></div></div>`}${TASTE.i ? '' : '<div class="tip"><span><b lang="ko">고소한</b> こうばしい · <b lang="ko">신맛</b> すっぱい味 · <b lang="ko">진한</b> 濃い · <b lang="ko">단맛</b> 甘い味。おぼえたら、次からは耳だけで！</span></div>'}<p>どのコーヒーを出す？</p>
      <div role="group" aria-label="コーヒーをえらぶ" style="display:grid;grid-template-columns:1fr 1fr;gap:8px">${Object.entries(CUPS).map(([c, [col, n, d]]) => `<button class="choice" type="button" data-act="gnCup" data-c="${c}" style="margin:0;min-height:74px;text-align:left"><b><span aria-hidden="true" style="display:inline-block;width:14px;height:14px;border-radius:50%;background:${col};margin-right:6px;vertical-align:-2px"></span>${c} ${n}</b><small>${d}</small></button>`).join('')}</div>${TASTE.hint ? '' : '<button class="btn ghost" type="button" data-act="gnHint">文字と読み方を見る</button>'}`); if(speak) say(l.ko); }
  function pickCup(c){ const want = TASTE.seq[TASTE.i], l = L(ORDER[want]); if(c !== want){ if(!TASTE.tried){ TASTE.tried = true; S.mistakes++; } beepNG(); toast('ちがう味みたい', `これは「${CUPS[c][1]}」。もう一度よく聞こう`, 1900); TASTE.hint = true; tasteSheet(true); return; }
    if(!TASTE.tried) TASTE.hits++; learn(l); stampSnd(); toast(l.ko, l.ja, 1700); TASTE.i++; TASTE.tried = false; TASTE.hint = TASTE.i < 1;
    if(TASTE.i < 4) return tasteSheet(true); S.dt.beTaste = true; S.dt.beHits = Math.max(S.dt.beHits || 0, TASTE.hits); showCup(true); K.checkQuests();
    infoSheet('커피 체험', TASTE.hits === 4 ? '全部正解！' : `4つのうち ${TASTE.hits}つ、一度で正解`, `<p>「맛이 나다」は「味がする」。신맛（すっぱい味）、단맛（甘い味）、쓴맛（にがい味）と、味の名前を入れかえて使えます。</p><div class="tip">「진하다（濃い）」の反対は「연하다（うすい）」。カフェで「연하게 해 주세요」と言えば、うすめにしてくれます。</div>`); }
  DLG.gnTaxi2 = {who:'タクシーの運転手さん', look:() => at(B1().driver), color:'#d98a1e', start:() => 'a', nodes:{
    a:{npc:L('안녕하세요. 어디로 모실까요?'), choices:[{...L('초당순두부마을로 가 주세요.'), next:'b'}, {...L('안목해변으로 가 주세요.'), reply:L('안목해변에 다 왔어요.')}]},
    b:{npc:L('네, 알겠습니다.'), end:true, endLabel:'豆腐の村へ', onEnd:() => { S.won -= 6000; closeUI(); chapterClear('gnTofu'); }}}};

  /* ---------- 4. Chodang at dusk ---------- */
  const HOUSE = [-8.6, -12], TABLE = [-3.1, -17.4], GEL = -26, END = -42;
  LEVELS.gnTofu = {
    name:'草堂 豆腐の村', env:'dusk', amb:'street', closeCam:3, day:1,
    introCam:{pos:V(3.4, 5.6, 9), look:V(-3, 2.2, -26)},
    intro:{eyebrow:'日帰り旅 · 초당 · 夕方', title:'できたての豆腐で、あたたまろう', text:'松林にかこまれた草堂（チョダン）は、にがりの代わりに東の海の海水で豆腐をかためる村。ほろほろの순두부（スンドゥブ）は、辛くない白いスープのまま出てきます。値段はゲーム内の設定です。', goal:'1人で食べられる豆腐の定食を注文して、江陵駅へ帰る'},
    quests:[{id:'dt_gn_how', title:'豆腐の作り方を聞く', hint:'注文の前に', done:done('toHow')}, {id:'dt_gn_more', title:'おかずをおかわりする', hint:'食べたあと、お店の人に', done:done('toMore')}, {id:'dt_gn_gel', title:'豆腐のジェラートを食べる', hint:'通りの右がわ', done:done('toGel')}],
    build(){ K.rebuilt(15, B => this.lay(B)); },
    lay(B){
      const A = this; A.rects = []; A.circles = []; floorPBR(120, 130, 0, -.03, -30, 'grass', 4, {color:'#b9b98f'}); floorPBR(6.4, 90, 0, .006, -24, 'asphalt', 4, {color:'#8f9298'}); for(const e of [-1, 1]) floorPBR(2.4, 90, e*4.4, .012, -24, 'pavers', 1.6, {color:'#b5a895'}); floorPBR(9, 16, -9, .014, -15, 'granite', 1.8, {color:'#b9b2a4'});
      const hall = (x, z, w, e, name, sub, c) => { hanokHall(x, z, w, 6.6, {ry:e*Math.PI/2, h:2.9, open:false}); A.rects.push([x - 3.8, x + 3.8, z - w/2 - .5, z + w/2 + .5]); const fx = x + e*3.36; const s = B.batch(); for(let i = 0; i <= 5; i++) s.box(.1, 2.3, .1, fx + e*.1, 1.3, z - w*.36 + i*w*.144); for(const y of [.3, 1.15, 2.42]) s.box(.1, .09, w*.74, fx + e*.1, y, z); s.end(K.WOOD_DARK, K.LR, true); const p = add(plane(w*.72, 2.2), glowC('#ffdca2', .85), fx + e*.06, 1.35, z); p.rotation.y = e*Math.PI/2; p.userData.noOcc = true; CK.tofuSign(fx + e*.75, z, e*Math.PI/2, name, sub, c); lightPool(fx + e*2, .03, z, 3.2, '#ffcf8a', .36); };
      floorPBR(700, 700, 0, -.08, -30, 'grass', 6, {color:'#a9ab84'}); for(const [x, z, r, h] of [[-60, -230, 130, 40], [110, -260, 140, 46], [-230, -60, 130, 52]]) W.island(x, z, r, h, '#4f6150'); for(let i = 0; i < 12; i++) if(B.pine) B.pine(-15 + i*2.9, -56 - (i*7 % 5)*2.4, 8.4 + (i*5 % 4)*.7, i*9 + 1);
      hall(HOUSE[0], HOUSE[1], 10, 1, '초당 할머니 순두부', '순두부백반 11,000원', '#4a2f1c'); hall(-9.6, -30, 9, 1, '솔밭 두부집', '두부전골 · 모두부', '#2f4a3a'); hall(9.6, -9, 9, -1, '바닷물 순두부', '초당 두부', '#1f4a5a'); hall(-9.4, 4, 8, 1, '동해 식당', '순두부 · 비지', '#6a2f22');
      building({x:9.4, z:GEL, w:9, d:7.6, h:7.4, ry:-Math.PI/2, style:'brick', shop:'순두부 젤라토', shopColor:'#e8e2d2', sub:'디저트 · GELATO', lit:.7}); A.rects.push([5.4, 14, GEL - 4.8, GEL + 4.8]); for(const [x, z, h] of [[24, -44, 11], [-26, -50, 14], [26, 2, 12], [-28, -8, 11]]) building({x, z, w:12, d:10, h, ry:x < 0 ? Math.PI/2 : -Math.PI/2, style:'tile', lit:.6, clutter:false});
      for(let i = 0; i < 26; i++){ const e = i % 2 ? 1 : -1, x = e*(15 + (i*13 % 11)), z = 14 - i*3.1; if(B.pine) B.pine(x, z, 8 + (i*7 % 4), i*5 + 3); } for(const [x, z] of [[5.8, -17.4], [-5.8, -22.6], [5.8, 1], [-5.9, -37], [5.9, -37.4]]){ if(B.pine) B.pine(x, z, 7.6, x*3 - z); A.circles.push([x, z, .45]); }
      CK.pot(-4.2, -8.4); A.rects.push([-5.2, -1.5, -9.4, -7.5]); for(let i = 0; i < 2; i++){ const m = makeSteam(-4.2, 1, -8.4 + i*.3); if(m) m.userData.keep = true; } CK.meal(TABLE[0], TABLE[1], 0); A.rects.push([TABLE[0] - 1.4, TABLE[0] + 1.4, TABLE[1] - 1.1, TABLE[1] + 1.1]); CK.meal(-7, -20.6, 0, false); const st = makeSteam(TABLE[0], .95, TABLE[1] + .14); if(st) st.userData.keep = true; lightPool(TABLE[0], .03, TABLE[1], 2.4, '#ffd9a0', .4);
      A.cook = idlePerson(-3.6, 0, -12.6, Math.PI/2 - .3, {top:'#c86a5a', bottom:'#3b3448', hair:'#8e8a88', skin:SKINS[1], hairStyle:'bob', fem:true, height:1.56, apron:'#f1ede2'}); A.gel = idlePerson(4.4, 0, GEL, -Math.PI/2, {top:'#f1ede2', bottom:'#2b2d33', hair:HAIRS[2], skin:SKINS[0], hairStyle:'pony', fem:true, height:1.64, apron:'#b8a888'});
      for(const z of [-3, -21, -35]) for(const e of [-1, 1]) lampPost(e*3.5, z + e, e > 0 ? Math.PI : 0, {h:4.6, arm:.7, always:true}); CK.snow([[-4.9, 0, .7, .24, 1.6], [4.8, -4, .7, .26, 1.4], [4.7, -20.6, .6, .22, 1.2], [-4.9, -26, .8, .3, 1.7], [9, 3.6, 2.6, .4, 1.6], [-13, -21, 3, .4, 2], [12, -36, 3, .4, 2.4]]);
      noticeBoard(A, 4.6, .4, -.5, signCanvas(640, 400, '#3a2c20', [['초당순두부마을', 82, '#ffe3ad', 150], ['草堂 スンドゥブの村', 50, '#fff', 244], ['바닷물로 만든 두부', 46, '#d9cdb8', 326]]), 1.7, 1.06);
      A.cab = K.car('#e8a23a', 'sedan', {taxi:true, taxiText:'강릉 TAXI'}); A.cab.position.set(1.7, -.02, END - 4); A.cab.rotation.y = Math.PI/2; K.LR.add(A.cab); A.cab.visible = true; A.driver = idlePerson(-.3, 0, END - 1.8, .3, {top:'#3a4350', bottom:'#23262c', hair:'#6f6a66', skin:SKINS[2], hairStyle:'short', height:1.72});
      wander({x:[-2.2, 2.2], z:[-38, 4], y:0}, 7); for(const [x, z, a] of [[-6.4, -18.9, 2.6], [-7.6, -18.8, 3.2], [3.6, GEL + 1.6, .4]]) idlePerson(x, 0, z, a, null);
    },
    spawn(){ S.lvl = 'G'; clear('to'); return {pos:V(0, 0, 4), face:V(-.1, 0, -1), suitcase:false, pose:'free'}; },
    ceil(){ return 60; }, bounds(){ return [-5, 5, END - 1.2, 6]; },
    objective(){ return S.dt.toAte ? '通りの奥のタクシーで、江陵駅へ帰る' : '「초당 할머니 순두부」で、1人分の定食を注文する'; },
    target(){ return S.dt.toAte ? [-.3, 0, END - .6] : [-2.4, 0, -12.2]; },
    spots(){ const s = () => S.dt; return [
      {obj:this.cook, r:2, label:() => s().toAte ? 'お店の人と話す' : '注文する', sub:'초당 할머니 순두부', run:() => openDialog(s().toAte ? 'gnMore' : 'gnOrder')},
      W.sign(4, 1.2, '초당순두부마을', '「마을」は村のこと。순두부は、型に入れてかためる前の、おぼろ豆腐です。', {look:[4.6, .4], r:1.5}),
      {obj:this.gel, r:1.9, label:'ジェラートを買う', sub:'순두부 젤라토', when:() => !s().toGel, run:() => openDialog('gnGel')},
      {obj:this.driver, r:2, label:'タクシーに乗る', sub:'택시', run:() => { if(!s().toAte) W.nag('순두부 먼저!', 'その前に、できたての豆腐を食べよう'); else openDialog('gnHome'); }},
    ]; },
    map(){ return {label:'초당', x0:-18, x1:18, z0:-50, z1:10, blocks:[[-14, -5.2, -17, -7], [-14, -6, -35, -25], [6, 14, -14, -4], [5.4, 14, GEL - 4.8, GEL + 4.8]], pois:[[HOUSE[0] + 3, HOUSE[1], '豆', '#4a2f1c', 'スンドゥブ'], [8, GEL, '甘', '#b8a888', 'ジェラート'], [1, END - 3, 'TX', '#d98a1e', 'タクシー']]}; }
  };
  const T1 = () => LEVELS.gnTofu;
  DLG.gnOrder = {who:'「초당 할머니 순두부」の人', look:() => at(T1().cook), color:'#4a2f1c', start:() => 'a', nodes:{
    a:{npc:L('어서 오세요. 몇 분이세요?'), choices:[{...L('혼자예요.'), next:'b'}, {...L('한 명이요.'), next:'b'}]},
    b:{npc:L('뭐 드릴까요?'), choices:[{...L('순두부전골 하나 주세요.'), reply:L('죄송해요, 전골은 이 인분부터예요.')}, {...L('순두부백반 하나 주세요.'), next:'c'}, {...L('이 두부는 어떻게 만들어요?'), info:() => { S.dt.toHow = true; return L('동해 바닷물로 만들어요. 그래서 고소해요.'); }}]},
    c:{npc:L('네, 여기 있어요.'), choices:[{...L('맵지 않아요?'), next:'d'}, {...L('네, 감사합니다.'), next:'d'}]},
    d:{npc:L('안 매워요. 간장을 조금 넣어서 드세요.'), end:true, endLabel:'席にすわって食べる', onEnd:() => { S.won -= 11000; S.dt.toAte = true; closeUI(); snapPhoto({pos:[-4.0, -16.1], face:[.1, 1], yaw:-.12, dist:2.7, pitch:.34, key:'gnMeal', count:'하나, 둘, 셋!', caption:'초당 순두부백반', title:'白いスンドゥブの定食', note:'豆のやさしい味。まずそのまま一口、それからしょうゆを少し。 −11,000ウォン', done:() => refreshHUD()}); }}}};
  DLG.gnMore = {who:'「초당 할머니 순두부」の人', look:() => at(T1().cook), color:'#4a2f1c', start:() => S.dt.toMore ? 'z' : 'a', nodes:{
    a:{npc:L('네? 무슨 일이세요?'), choices:[{...L('반찬 좀 더 주세요'), next:'b'}, {...L('정말 맛있어요!'), reply:L('네, 감사합니다.')}, {...L('괜찮아요.'), end:true}]},
    b:{npc:L('네~ 반찬은 무료로 더 드려요. 셀프바에서 가져가셔도 돼요!'), choices:[{...L('네, 감사합니다.'), end:true, after:() => { S.dt.toMore = true; toast('반찬', 'おかずのおかわりは無料！', 2400); refreshHUD(); }}]},
    z:{npc:L('감사합니다. 안녕히 가세요!'), end:true}}};
  DLG.gnGel = {who:'ジェラート屋の人', look:() => at(T1().gel), color:'#8a7a58', start:() => 'a', nodes:{
    a:{npc:L('어서 오세요. 뭐 드릴까요?'), choices:[{...L('순두부 젤라토 하나 주세요.'), next:'b'}, {...L('순두부전골 하나 주세요.'), reply:L('네? 무슨 일이세요?')}]},
    b:{npc:L('네, 여기 있어요.'), end:true, endLabel:'食べてみる', onEnd:() => { S.won -= 4500; S.dt.toGel = true; closeUI(); showCup(true); toast('순두부 젤라토', '冷たいのに、ふんわり豆のかおり。−4,500ウォン', 2800); refreshHUD(); }}}};
  DLG.gnHome = {who:'タクシーの運転手さん', look:() => at(T1().driver), color:'#d98a1e', start:() => 'a', nodes:{
    a:{npc:L('안녕하세요. 어디로 모실까요?'), choices:[{...L('안목해변으로 가 주세요.'), reply:L('네? 무슨 일이세요?')}, {...L('강릉역으로 가 주세요.'), next:'b'}]},
    b:{npc:L('네, 알겠습니다.'), choices:[{...L('카드로 할게요.'), next:'c'}]},
    c:{npc:L('오늘 하루 수고했어요!'), end:true, endLabel:'KTXでソウルへ帰る', onEnd:() => { S.won -= 8000; closeUI(); dayFinale(); }}}};
}
