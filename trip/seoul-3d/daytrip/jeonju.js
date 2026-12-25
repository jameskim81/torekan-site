// The day in Jeonju: a city bus (ring for the right stop) → the street of tiled houses: book a paper workshop, the cathedral, making a sheet of
// paper by ear → the roofs from Omokdae and a tip for supper → bibimbap behind the yellow sign. S.dt = what was done in this visit.
import {jeonjuKit} from '../photo/jeonju.js';
import {fortressKit} from '../photo/fortress.js';
export function jeonjuScenes({K, W, L}){
  const {THREE, V, S, LEVELS, DLG, add, box, std, PBR, floorPBR, boxPBR, signCanvas, building, hanokHall, tiledWall, tree, bench, lampPost, lightPool, makeSteam, wander, idlePerson, snapPhoto, showCup, noticeBoard, showSheet, esc,
    openDialog, closeUI, fail, toast, say, learn, beepOK, beepNG, chime, stampSnd, chapterClear, dayFinale, refreshHUD, infoSheet, player, HAIRS, SKINS} = K;
  const JK = jeonjuKit(K.fortress()), FK = fortressKit(K.fortress()), done = k => () => !!S.dt[k], at = o => [o.position.x, o.position.z], clear = p => { for(const k of Object.keys(S.dt)) if(k.startsWith(p)) delete S.dt[k]; };
  const sheet = html => { S.ui = 'info'; showSheet(html); refreshHUD(); };

  /* ---------- 1. the city bus: 「이번」 is this stop, 「다음」 the one after ---------- */
  W.miss('jjEarly', {title:'ひとつ手前の停留所で降りようとした', who:'バスの運転手さん', ko:'손님, 한옥마을은 아직이에요. 다음에 내리세요.', tip:'バスの放送は2つの名前を言います。「이번 정류장은 ○○」が「つぎに止まるのは○○」、「다음 정류장은 △△」は「その後は△△」。自分の停留所が「이번」に来てから、ベルを押そう。'});
  W.miss('jjPass', {title:'ベルを押さずに通りすぎた', who:'バスの放送', ko:'이번 정류장은 전동성당, 한옥마을입니다.', tip:'韓国のバスは、だれもベル（하차벨）を押さず、待っている人もいないと、停留所を通りすぎます。「이번 정류장은 …」と聞こえたら、早めに押そう。'});
  const NOW = {a:'이번 정류장은 중앙시장입니다. 다음 정류장은 전주시청입니다.', b:'이번 정류장은 전주시청입니다. 다음 정류장은 전동성당, 한옥마을입니다.', c:'이번 정류장은 전동성당, 한옥마을입니다.'};
  LEVELS.jjBus = {
    name:'全州 119番バス', env:'ride', amb:'bus', closeCam:2.3, camDist:2.7, camPitch:.2, day:1,
    intro:{eyebrow:'日帰り旅 · 전주 · 昼', title:'ベルを押すのは、いつ？', text:'ソウルからKTXで約1時間40分〜2時間、全州（チョンジュ）に着きました。韓屋村（ハノンマウル）へは町のバスで。前のドアから乗ってカードをタッチ、降りる停留所の前でベルを押します。停留所の順番はゲーム内の設定です。', goal:'「전동성당 · 한옥마을」でバスを降りる'},
    quests:[{id:'dt_jj_ask', title:'何番目で降りるか聞く', hint:'となりの席の人に', done:done('buAsk')}, {id:'dt_jj_bell', title:'一度でベルを正しく押す', hint:'「이번」と「다음」', done:() => !!S.dt.buRing && !S.fails.includes('jjEarly') && !S.fails.includes('jjPass')}],
    build(){ const T = this.T = {doorZ:[.55]}, A = this; A.bus = JK.bus('119  한옥마을 방면'); T.last = false; T.ring = false;
      A.driver = idlePerson(-.6, .12, -4.05, Math.PI, {top:'#4b6a8f', bottom:'#23262c', hair:'#4a4644', skin:SKINS[1], hairStyle:'short', height:1.7}); A.driver.userData.pose = 'sit'; A.next = idlePerson(-.84, 0, .8, Math.PI, {top:'#b9785a', bottom:'#3b3448', hair:'#8e8a88', skin:SKINS[1], hairStyle:'bob', fem:true, height:1.56}); A.next.userData.pose = 'sit';
      for(const [i, [x, z, y]] of A.bus.seats.entries()) if([0, 2, 6, 9, 11, 13, 17, 18].includes(i)){ const p = idlePerson(x, y, z - .02, Math.PI, null); p.userData.pose = i % 2 ? 'sit' : 'sitPhone'; } { const p = idlePerson(.42, 0, 1.75, -1.9, null); p.userData.pose = 'free'; }
      const speak = k => { const l = L(NOW[k]); chime(); say(l.ko); toast(k === 'a' ? '중앙시장' : k === 'b' ? '전주시청' : '한옥마을', l.ja, 4200); learn(l); A.bus.show(k === 'a' ? '이번 중앙시장 · 다음 전주시청' : k === 'b' ? '이번 전주시청 · 다음 한옥마을' : '이번 정류장  전동성당 · 한옥마을'); };
      W.rideStart(this, {env:'ride', groundY:-.75, platY:-.6, vmax:9, run:54, announce:L('하차할 때 카드를 다시 찍어 주세요.'), types:['street', 'busstop'], segments:[['busstop', 'street', 'street', 'busstop', 'street', 'street', 'busstop', 'street', 'street', 'street', 'busstop', 'street', 'street']],
        events:[[5, () => speak('a')], [20, () => speak('b')], [36, () => { T.last = true; speak('c'); refreshHUD(); }]], onStop:() => { toast('전동성당 · 한옥마을', 'まん中のドアから降りよう', 3000); }}); },
    spawn(){ S.lvl = 'G'; clear('bu'); return {pos:V(.3, 0, -3), face:V(-.6, 0, -.8), suitcase:false, pose:'free'}; },
    ceil(){ return 2.14; }, floorY(){ return 0; }, camIn:[-.95, .95, -4.6, 4.9], bounds(){ return [-.36, .5, -3.25, 3.6]; }, rects:[], circles:[],
    canSkip(){ return this.T.phase === 'run' && !this.T.last; }, skip(){ W.rideSkip(this); }, 
    objective(){ const T = this.T; return T.phase === 'wait' ? '運転手さんに、韓屋村へ行くか聞いて乗ろう' : T.phase === 'stop' ? 'カードをタッチして、バスを降りる' : T.ring ? 'ベルを押した。止まるのを待とう' : '放送を聞いて、「한옥마을」の前でベルを押す'; },
    target(){ const p = this.T.phase; return p === 'wait' ? [.1, 0, -3.2] : null; },
    spots(){ const T = this.T; return [
      {obj:this.driver, r:1.9, label:'運転手さんに聞く', sub:'버스 기사님', when:() => T.phase === 'wait', run:() => openDialog('jjDriver')},
      {obj:player, r:9, label:'ベルを押す', sub:'하차벨', when:() => T.phase === 'run' && !T.ring, run:() => this.press()},
      {obj:this.next, r:2.4, label:'となりの人に聞く', sub:'승객', when:() => T.phase === 'run' && !T.ring && !S.dt.buAsk, run:() => openDialog('jjNext')},
      {obj:player, r:9, label:'カードをタッチして降りる', sub:'내리기', when:() => T.phase === 'stop', run:() => { beepOK(); chapterClear('jeonju'); }},
    ]; },
    press(){ const T = this.T; beepOK(); this.bus.ding(true); if(!T.last){ fail('jjEarly', () => { this.bus.ding(false); }); return; } T.ring = true; S.dt.buRing = true; T.timer = T.R.run + .01; toast('하차벨', '次、止まります。座ったまま待とう', 2200); refreshHUD(); },
    update(dt){ const T = this.T; if(T.phase === 'run' && T.last && !T.ring && !S.ui && T.timer > T.R.run - 1){ T.timer = 30; T.said = 2; T.last = false; fail('jjPass'); return; } W.rideTick(this, dt); K.actBtn.classList.toggle('pulse', T.phase === 'stop' || (T.last && !T.ring)); },
    map(){ return {label:'119번', x0:-3, x1:3, z0:-6, z1:6, blocks:[[-1.2, -.5, -3, 5], [.6, 1.2, -3, -.4]], pois:[[-.7, -4.2, '運', '#2f6fb0', '運転手さん'], [.9, .6, '降', '#c8231c', '降りるドア']]}; }
  };
  const B1 = () => LEVELS.jjBus, seat = () => { closeUI(); S.bal = Math.max(0, S.bal - 1700); W.sit(.84, -.92); K.cam.yaw = -.42; B1().T.phase = 'run'; beepOK(); toast('카드 1,700원', 'タッチして着席。放送をよく聞こう', 2600); refreshHUD(); };
  DLG.jjDriver = {who:'バスの運転手さん', look:() => at(B1().driver), color:'#2f6fb0', start:() => 'a', nodes:{
    a:{npc:L('네? 무슨 일이세요?'), choices:[{...L('이 버스 한옥마을 가요?'), next:'b'}, {...L('얼마나 걸려요?'), reply:L('네? 무슨 일이세요?')}]},
    b:{npc:L('네, 가요. 카드를 찍고 타세요.'), end:true, endLabel:'カードをタッチして座る', onEnd:() => seat()}}};
  DLG.jjNext = {who:'となりの席の人', look:() => at(B1().next), color:'#b9785a', start:() => 'a', nodes:{
    a:{npc:L('네? 무슨 일이세요?'), choices:[{...L('한옥마을은 몇 정거장 가야 돼요?'), next:'b'}, {...L('괜찮아요.'), end:true}]},
    b:{npc:L('세 정거장 가서 내리세요.'), choices:[{...L('알겠어요. 감사합니다.'), end:true, after:() => { S.dt.buAsk = true; toast('세 정거장（3つ目）', '중앙시장 → 전주시청 → 한옥마을', 3000); refreshHUD(); }}]}}};

  /* ---------- 2. the street of tiled houses ---------- */
  W.miss('jjLate', {title:'もう過ぎた時間を予約しようとした', who:'韓紙工房の先生', ko:'두 시 반은 벌써 지났어요.', tip:'時間は「한 시・두 시・세 시・네 시」と、固有数詞で数えます。「반」は30分。いまの時間と、言われた時間をくらべてから「○ 시로 예약할게요」。'});
  const CH = [23, -15], GG = -16, SHOP = [5.2, -62], PIE = [-4.6, -48], END = -84;
  LEVELS.jeonju = {
    name:'全州 韓屋村', env:'day', amb:'street', closeCam:3.2, day:1,
    introCam:{pos:V(-4, 8.5, 14), look:V(3, 4.4, -30)},
    intro:{eyebrow:'日帰り旅 · 전주 한옥마을 · 15:00', title:'かわら屋根の町で、紙をすく', text:'全州韓屋村は、700軒をこえる瓦屋根の家が集まる町。通りの入口には、れんがの教会、殿洞聖堂（전동성당）と、朝鮮王朝をひらいた王をまつる慶基殿（경기전）が向かい合います。いまは午後3時。韓紙（한지）の工房を予約しよう。時間や値段はゲーム内の設定です。', goal:'紙すきを予約して、1枚の韓紙を作る'},
    quests:[{id:'dt_jj_church', title:'殿洞聖堂の写真を撮る', hint:'中で撮ってもいい？', done:done('viPhoto')}, {id:'dt_jj_pie', title:'全州名物チョコパイを買う', hint:'左がわのパン屋さん', done:done('viPie')}, {id:'dt_jj_paper', title:'紙すきを一度もまちがえない', hint:'先生の声をよく聞いて', done:() => S.dt.viHits === 5}],
    build(){ K.rebuilt(15, B => this.lay(B)); },
    lay(B){
      const A = this; A.rects = []; A.circles = []; A.mounds = [];
      floorPBR(700, 700, 0, -.06, 0, 'grass', 5, {color:'#b7bb8f'}); floorPBR(150, 190, 0, -.03, -40, 'pavers', 2.4, {color:'#c2b7a4'}); floorPBR(9.4, 130, 0, .008, -30, 'granite', 2.2, {color:'#d5cec0'}); for(const e of [-1, 1]) floorPBR(1.1, 130, e*3.6, .014, -30, 'pavers', 1.2, {color:'#a59680'}); floorPBR(26, 40, 18, .01, -15, 'granite', 2, {color:'#dcd6ca'});
      /* the little stream along the street, in a stone channel */
      { const s = B.batch(); for(const e of [-1, 1]) s.box(.16, .2, 48, -4.35 + e*.3, .08, -62); s.end(PBR('granite', 1.4, {color:'#c9c1b2'}), K.LR, true); const w = add(new THREE.PlaneGeometry(.46, 48), new THREE.MeshStandardMaterial({color:'#4f6b66', roughness:.12, normalMap:PBR('water', 1.5).normalMap}), -4.35, .05, -62); w.rotation.x = -Math.PI/2; w.userData.noOcc = true; }
      /* right: the cathedral behind its forecourt */
      JK.church(CH[0], CH[1], -Math.PI/2); A.rects.push([CH[0] - 1.4, 60, CH[1] - 8.4, CH[1] + 8.4]); { const b = B.batch(), p = B.batch(); for(const [a, c] of [[6, -9], [-21, -38]]){ b.box(.4, .8, a - c, 6.6, .4, (a + c)/2); p.box(.54, .1, a - c + .1, 6.6, .85, (a + c)/2); } for(const z of [-9, -21, 6, -38]){ b.box(.7, 2.1, .7, 6.6, 1.05, z); p.box(.9, .16, .9, 6.6, 2.18, z); } b.end(PBR('brick', 1.6, {color:'#d6a88f'}), K.LR, true); p.end(PBR('granite', 1.5, {color:'#e2dacb'}), K.LR, true); A.rects.push([6.2, 7, -9.3, 6.4], [6.2, 7, -38.4, -20.7]); }
      for(const [x, z] of [[11, 1.5], [12, -31], [16, 3], [17, -33]]){ tree(x, z, {h:7, kind:'ginkgo'}); A.circles.push([x, z, .5]); } bench(11, -26.5, -Math.PI/2);
      /* left: the shrine: wall, red gate with arrows, gate house, halls, bamboo */
      tiledWall(A, -7.4, 8, -7.4, GG + 4.6, 2.5); tiledWall(A, -7.4, GG - 4.6, -7.4, -40, 2.5); tiledWall(A, -7.4, -40, -50, -40, 2.5); const pal = K.fortress().hall; pal(-9.2, GG, 9, 4.2, {h:3, base:.3, ry:Math.PI/2, open:true, rise:1.5}); { const d = B.batch(); for(const e of [-1, 0, 1]) for(const q of [-.62, .62]) d.box(.1, 2.7, 1.2, -9.2, 1.7, GG + e*2.95 + q); d.end(std('#8f2f22', .6), K.LR, true); } A.rects.push([-12, -7.2, GG - 4.8, GG + 4.8]); JK.arrowGate(-6.2, GG, Math.PI/2); A.circles.push([-6.2, GG - 1.9, .3], [-6.2, GG + 1.9, .3]); pal(-26, GG, 13, 7, {h:3.6, base:1, ry:Math.PI/2, rise:2.4}); pal(-24, -33, 11, 5.4, {h:3.1, base:.5, rise:1.7}); JK.bamboo(Array.from({length:70}, (_, i) => [-10 - JK.hash(i)*9, 6 - JK.hash(i*3)*13])); for(const [x, z] of [[-13, -27], [-18, -8], [-34, -26], [-33, -4]]) tree(x, z, {h:9, kind:x < -30 ? 'zelkova' : 'ginkgo'});
      /* the street of shops */
      const house = (e, z, w, name, sub, c, k = .8) => { const x = e*8.6; hanokHall(x, z, w, 6, {ry:e*-Math.PI/2, h:2.8, open:false}); JK.front(x - e*3.12, z, -e, w*.8, k); JK.gable(x, z, w, 2.8); JK.board(x - e*4.42, z, -e*Math.PI/2, name, sub, c, undefined, Math.min(4.6, w*.55)); A.rects.push([Math.min(x - e*3.7, x + e*4), Math.max(x - e*3.7, x + e*4), z - w/2 - .5, z + w/2 + .5]); };
      house(-1, PIE[1], 9, '전주 초코파이', '수제 · BAKERY', '#4a2a1a'); house(1, -46, 9.4, '온담 한복', '한복 대여 · HANBOK', '#7a2f5a'); house(-1, -59.4, 9.6, '은행나무 찻집', '전통차 · TEA', '#3d5a3a'); house(-1, -71, 9, '부채 공방', '합죽선 · FANS', '#2f4f7a'); house(1, -76, 9.4, '골목 기념품', '선물 · GIFT', '#6a4a2f');
      /* the paper workshop: a hall with its front open onto the street */
      hanokHall(9.6, SHOP[1], 11, 5, {ry:-Math.PI/2, h:3, open:false}); JK.front(7, SHOP[1], -1, 9, .7); JK.board(4.72, SHOP[1] + .2, -Math.PI/2, '한지 공방', '한지 만들기 체험 · PAPER', '#3a4a3c', undefined, 5); A.shop = JK.workshop(SHOP[0], SHOP[1], -Math.PI/2); A.rects.push([4.3, 13, SHOP[1] - 5.8, SHOP[1] + 3.2]);
      A.maker = idlePerson(3.7, 0, SHOP[1] + 2.2, -Math.PI/2 - .3, {top:'#e9e2d0', bottom:'#4a5a4c', hair:'#8e8a88', skin:SKINS[1], hairStyle:'bob', fem:true, height:1.58, apron:'#5d7a62'}); A.baker = idlePerson(-4.05, 0, PIE[1] + 1.9, Math.PI/2, {top:'#f1ede2', bottom:'#2b2d33', hair:HAIRS[2], skin:SKINS[0], hairStyle:'pony', fem:true, height:1.64, apron:'#6a3a22'}); JK.pies(-4.15, PIE[1] - .4, Math.PI/2); A.rects.push([-5, -3.6, PIE[1] - 1.9, PIE[1] + 1.1]);
      A.guide = idlePerson(18.6, 0, CH[1] + 3.6, -Math.PI/2, {top:'#3a4350', bottom:'#23262c', hair:HAIRS[0], skin:SKINS[0], hairStyle:'short', height:1.74});
      /* the end of the street: the steps up to Omokdae among trees; behind the start, the south gate */
      { const s = B.batch(), h = 7; for(let i = 0; i < 22; i++) s.box(5.2, .34, .62, 0, .1 + i*.32, END - 2.6 - i*.5); s.end(PBR('granite', 1.6, {color:'#cfc6b6'}), K.LR, true); const hill = W.mound(A, 0, END - 50, 46, h + 9, {color:'#b9c08c'}), ray = new THREE.Raycaster(); hill.updateMatrixWorld(true); const top = (x, z) => { ray.set(V(x, 60, z), V(0, -1, 0)); return ray.intersectObject(hill)[0]?.point.y ?? 0; };
        const bush = []; for(let i = 0; i < 150; i++){ const x = (JK.hash(i) - .5)*84, z = END - 5 - JK.hash(i*3)*44; if(Math.abs(x) < 3.6 && z > END - 18) continue; if(Math.abs(x) < 10 && z < END - 40) continue; if(i % 5 === 0){ const n = K.LR.children.length; tree(x, z, {h:7 + i % 3, kind:['zelkova', 'pine', 'ginkgo'][i % 3]}); for(const o of K.LR.children.slice(n)) o.position.y += top(x, z) - .1; } else bush.push([x, top(x, z), z]); } JK.shrubs(bush); hanokHall(0, END - 50, 13, 6, {y:top(0, END - 47) - .2, h:3.4, open:true}); }
      FK.paldalmun(52); for(const [x, z, w, h] of [[-22, 34, 16, 14], [24, 30, 15, 18], [-32, 58, 16, 20], [34, 62, 18, 24], [36, -52, 14, 9], [-34, -58, 14, 8], [38, -80, 14, 9]]) building({x, z, w, d:12, h, ry:x < 0 ? Math.PI/2 : -Math.PI/2, style:h > 17 ? 'apt' : 'tile', lit:.1, clutter:false}); for(let i = 0; i < 14; i++) K.hanokRoof(9, 5, (i % 2 ? 1 : -1)*(19 + (i*7 % 9)), 2.9, -44 - (i >> 1)*7.4, i % 3 ? 0 : Math.PI/2, {}), boxPBR(8, 3, 4.4, (i % 2 ? 1 : -1)*(19 + (i*7 % 9)), 1.5, -44 - (i >> 1)*7.4, 'concrete', 2.5, {color:'#efe6d3'}, K.LR, true).rotation.y = i % 3 ? 0 : Math.PI/2; for(const [x, z, r, h] of [[-280, -160, 150, 60], [260, -220, 160, 64], [40, -380, 150, 50]]) W.island(x, z, r, h, '#66775c');
      for(const z of [4, -28, -54, -78]) lampPost(4.2, z, Math.PI, {h:4.4, arm:.7}); noticeBoard(A, 3.9, -1.8, -.4, signCanvas(640, 400, '#3a2c20', [['전주 한옥마을', 92, '#ffe3ad', 150], ['全州韓屋村 · Hanok Village', 42, '#fff', 240], ['← 경기전     전동성당 →', 48, '#d9cdb8', 326]]), 1.7, 1.06);
      const all = wander({x:[-3, 3], z:[-78, 4], y:0}, 14); all.slice(0, 5).forEach(p => K.wearHanbok(p)); for(const [x, z, a] of [[12, -12, 1.5], [12.8, -13, 1.6], [-5.6, -26, 1.2], [1.6, -70, 2.8]]){ const p = idlePerson(x, 0, z, a, null); if(z < -20) K.wearHanbok(p); }
    },
    spawn(){ S.lvl = 'G'; clear('vi'); return {pos:V(0, 0, 4), face:V(0, 0, -1), suitcase:false, pose:'free'}; },
    ceil(){ return 60; }, bounds(){ return [-7, 20.6, END - 1, 6]; },
    objective(){ const s = S.dt; return s.viPaper ? '通りのいちばん奥の階段から、丘の上の오목대へ' : !s.viBook ? 'いま 15:00。「한지 공방」で紙すきを予約する' : !s.viPhoto ? '4時まで時間がある。れんがの教会、전동성당を見に行こう' : 'もうすぐ4時。「한지 공방」にもどって紙をすく'; },
    target(){ const s = S.dt; return s.viPaper ? [0, 0, END + .4] : s.viBook && !s.viPhoto ? [3, 0, CH[1]] : [2.5, 0, SHOP[1] + 2.4]; },
    spots(){ const s = () => S.dt; return [
      W.sign(3.2, -.8, '전주 한옥마을', '「마을」は村のこと。観光地ですが、いまも人がくらす家がたくさんあります。声は小さめに歩こう。', {look:[3.9, -1.8], r:1.6}),
      {obj:this.maker, r:2, label:() => !s().viBook ? '紙すきを予約する' : '工房の先生と話す', sub:'한지 공방', when:() => !s().viPaper, run:() => { if(!s().viBook) openDialog('jjBook'); else if(!s().viPhoto) W.nag('네 시', '4時まであと少し。先に教会を見てこよう'); else { openDialog('jjStart'); } }},
      {obj:this.baker, r:1.9, label:'チョコパイを買う', sub:'전주 초코파이', when:() => !s().viPie, run:() => openDialog('jjPie')},
      {x:3, z:CH[1], r:2.6, label:'教会と写真を撮る', sub:'전동성당', when:() => !s().viPhoto, run:() => snapPhoto({pos:[-1.4, CH[1] + .5], face:[-1, .1], yaw:-1.52, dist:3.7, pitch:-.24, key:'jjChurch', count:'하나, 둘, 셋!', caption:'전주 전동성당', title:'赤れんがの教会、殿洞聖堂', note:'20世紀のはじめに建てられた教会。まるいドームの鐘の塔が目じるし。', done:() => { S.dt.viPhoto = true; toast('15:50', 'もうすぐ4時。工房にもどろう', 2600); refreshHUD(); }})},
      {obj:this.guide, r:1.9, label:'教会の人に聞く', sub:'전동성당', run:() => openDialog('jjInside')},
      {x:-5.4, z:GG, r:1.9, label:'慶基殿を見る', sub:'경기전', run:() => infoSheet('경기전', '王の肖像画をまつる場所', '<p>慶基殿（キョンギジョン）には、朝鮮王朝をひらいた李成桂（イ・ソンゲ）の肖像画がまつられています。赤い門「홍살문」は、ここから先が神聖な場所というしるし。</p><div class="tip">中の竹林は、韓服で写真を撮る人に人気です。</div>')},
      {x:0, z:END + .2, r:2.2, label:'階段をのぼる', sub:'오목대', run:() => { if(!s().viPaper) W.nag('한지 공방', 'その前に、予約した紙すきをやってみよう'); else chapterClear('jjView'); }},
    ]; },
    act(k, a){ if(k === 'jjDo') step(a.dataset.c); else if(k === 'jjHint'){ PAPER.hint = true; paperSheet(); } else return false; return true; },
    update(dt, t){ const P = this.shop, f = P.frame; const m = PAPER.move, u = m ? Math.min(1, (t - m.t)/1.6) : 1, w = m ? Math.sin(u*Math.PI*6)*(1 - u*.4) : 0; if(m && !m.t) m.t = t; f.position.set(-.7 + (m?.c === 'B' ? w*.13 : 0), .8 - (m && m.c !== 'D' && m.c !== 'C' ? Math.sin(u*Math.PI)*.1 : 0) + (m?.c === 'D' ? u*.32 : S.dt.viPaper ? .32 : 0), (m?.c === 'A' ? w*.13 : 0)); f.rotation.set(m?.c === 'A' ? w*.1 : 0, 0, m?.c === 'B' ? w*.1 : 0); P.sheet.material.opacity = Math.min(.96, PAPER.i*.24); P.petals.visible = PAPER.i > 3; if(m && u >= 1) PAPER.move = null; },
    map(){ return {label:'한옥마을', x0:-16, x1:34, z0:END - 8, z1:10, stripes:[[-4.6, 4.6, END - 2, 10, '#e6dfd0']], blocks:[[-16, -7.4, -40, 8], [22, 34, -24, -6], [5, 13, -81, -41], [-13, -5, -76, -43]], pois:[[CH[0], CH[1], '教', '#a8452f', '殿洞聖堂'], [6, SHOP[1], '紙', '#3a4a3c', '韓紙工房'], [-7, PIE[1], '菓', '#4a2a1a', 'チョコパイ'], [0, END - 3, '丘', '#5f7a45', '梧木台']]}; }
  };
  const V1 = () => LEVELS.jeonju;
  DLG.jjBook = {who:'韓紙工房の先生', look:() => at(V1().maker), color:'#3a4a3c', start:() => 'a', nodes:{
    a:{npc:L('어서 오세요. 뭐 드릴까요?'), choices:[{...L('한지 만들기 체험하고 싶어요.'), next:'b'}, {...L('비빔밥 하나 주세요.'), reply:L('네? 무슨 일이세요?')}]},
    b:{npc:L('두 시 반하고 네 시에 있어요. 몇 시가 좋으세요?'), choices:[{...L('두 시 반으로 예약할게요.'), act:() => ({fail:'jjLate', after:() => { openDialog('jjBook'); S.dlg.node = 'b'; K.renderDialog(); }})}, {...L('네 시로 예약할게요.'), next:'c'}]},
    c:{npc:L('네, 알겠습니다.'), end:true, endLabel:'4時まで町を歩く', onEnd:() => { S.dt.viBook = true; closeUI(); toast('네 시 예약', '16:00に予約した。教会を見てこよう', 2600); refreshHUD(); }}}};
  DLG.jjStart = {who:'韓紙工房の先生', look:() => at(V1().maker), color:'#3a4a3c', start:() => 'a', nodes:{
    a:{npc:L('잘 듣고 따라 하세요.'), end:true, endLabel:'10,000ウォンをはらって始める', onEnd:() => { S.won -= 10000; paper(); }}}};
  DLG.jjPie = {who:'パン屋の人', look:() => at(V1().baker), color:'#4a2a1a', start:() => 'a', nodes:{
    a:{npc:L('어서 오세요. 뭐 드릴까요?'), choices:[{...L('초코파이 하나 주세요.'), next:'b'}, {...L('얼마나 걸려요?'), reply:L('네? 무슨 일이세요?')}]},
    b:{npc:L('네, 여기 있어요.'), choices:[{...L('카드로 할게요.'), next:'c'}]},
    c:{npc:L('맛있게 드세요!'), end:true, endLabel:'食べてみる', onEnd:() => { S.won -= 2800; S.dt.viPie = true; closeUI(); showCup(true, 'bag'); toast('전주 초코파이', 'ずっしり大きい。中はクリームといちごジャム。−2,800ウォン', 2800); refreshHUD(); }}}};
  DLG.jjInside = {who:'教会の案内の人', look:() => at(V1().guide), color:'#a8452f', start:() => 'a', nodes:{
    a:{npc:L('네? 무슨 일이세요?'), choices:[{...L('사진 찍어도 돼요?'), next:'b'}, {...L('괜찮아요.'), end:true}]},
    b:{npc:L('안에서는 사진 찍으시면 안 돼요.'), choices:[{...L('알겠어요. 감사합니다.'), end:true, after:() => toast('밖에서 찰칵', '写真は、外の広場から撮ろう', 2400)}]}}};

  /* making paper: the teacher's words tell which way to move the screen */
  const STEP = {A:'틀을 앞뒤로 흔드세요.', B:'틀을 옆으로 흔드세요.', C:'꽃잎을 올려 주세요.', D:'물을 빼 주세요.'}, DO = {A:['↕', '前と後ろにゆらす'], B:['↔', '横にゆらす'], C:['✿', '花びらをのせる'], D:['≋', '水をきる']};
  const PAPER = {i:0, seq:'ABACD', hits:0, hint:false, tried:false, move:null};
  function paper(){ Object.assign(PAPER, {i:0, hits:0, seq:['ABACD', 'BAACD', 'ABBCD'][new Date().getMinutes() % 3], hint:true, tried:false, move:null}); paperSheet(true); }
  function paperSheet(speak){ const l = L(STEP[PAPER.seq[PAPER.i]]);
    sheet(`<div class="eyebrow">紙すき ${PAPER.i + 1}/5 · 一度で正解 ${PAPER.hits}</div><div class="speaker"><i style="background:#3a4a3c"></i>工房の先生</div>${PAPER.hint ? `<div class="phrase"><div class="ko"><span>${esc(l.ko)}</span><button class="say" type="button" data-say="${esc(l.ko)}">▶ 聞く</button></div><div class="kana">${esc(l.kana)}</div></div>` : `<div class="phrase"><div class="ko"><span>？？？</span><button class="say" type="button" data-say="${esc(l.ko)}">▶ もう一度聞く</button></div></div>`}${PAPER.i ? '' : '<div class="tip"><span><b lang="ko">앞뒤</b> 前と後ろ · <b lang="ko">옆</b> 横 · <b lang="ko">꽃잎</b> 花びら · <b lang="ko">물</b> 水。おぼえたら、次からは耳だけで！</span></div>'}<p>どうする？</p>
      <div role="group" aria-label="動きをえらぶ" style="display:grid;grid-template-columns:1fr 1fr;gap:8px">${Object.entries(DO).map(([c, [i, n]]) => `<button class="choice" type="button" data-act="jjDo" data-c="${c}" style="margin:0;min-height:64px;text-align:left"><b><span aria-hidden="true" style="margin-right:6px">${i}</span>${n}</b></button>`).join('')}</div>${PAPER.hint ? '' : '<button class="btn ghost" type="button" data-act="jjHint">文字と読み方を見る</button>'}`); if(speak) say(l.ko); }
  function step(c){ const want = PAPER.seq[PAPER.i], l = L(STEP[want]); if(c !== want){ if(!PAPER.tried){ PAPER.tried = true; S.mistakes++; } beepNG(); toast('ちがう動きみたい', 'もう一度よく聞こう', 1800); PAPER.hint = true; paperSheet(true); return; }
    if(!PAPER.tried) PAPER.hits++; learn(l); stampSnd(); PAPER.move = {c, t:0}; toast(l.ko, l.ja, 1500); PAPER.i++; PAPER.tried = false; PAPER.hint = PAPER.i < 1;
    if(PAPER.i < 5) return paperSheet(true); S.dt.viPaper = true; S.dt.viHits = Math.max(S.dt.viHits || 0, PAPER.hits); K.checkQuests();
    infoSheet('한지 만들기', PAPER.hits === 5 ? '全部、一度で正解！' : `5つのうち ${PAPER.hits}つ、一度で正解`, '<p>花びら入りの韓紙ができた！ 韓紙の材料は楮（닥나무）。水の中でゆらして、せんいをからませるので、うすくても丈夫です。むかしは窓や戸、床にもはりました。</p><div class="tip">「앞뒤로（前と後ろに）」「옆으로（横に）」「위로（上に）」「아래로（下に）」。方向のことばは、道をたずねる時にも使えます。</div>'); }

  /* ---------- 3. Omokdae: the roofs in the evening sun ---------- */
  LEVELS.jjView = {
    name:'梧木台', env:'sunset', amb:'park', closeCam:3, day:1,
    introCam:{pos:V(8.6, 3.4, 5), look:V(-6, -7, -40)},
    intro:{eyebrow:'日帰り旅 · 오목대 · 夕方', title:'屋根の海を見わたす', text:'韓屋村のはしの丘、梧木台（オモクテ）。ここからは、かわら屋根がどこまでも重なって見えます。おなかがすいてきたので、地元の人においしいビビンバの店を聞いてみよう。店の名前と、目じるしをよくおぼえて。', goal:'景色の写真を撮って、夕ごはんの店を聞く'},
    quests:[{id:'dt_jj_view', title:'屋根の海で写真を撮る', hint:'手すりのそばで', done:done('ovPhoto')}],
    build(){ K.rebuilt(15, B => this.lay(B)); },
    lay(B){
      const A = this, Y = -15; A.rects = []; A.circles = [[-7.6, 5.6, .5], [8.4, 6.2, .5]]; JK.deck(); floorPBR(60, 30, 0, -.14, 22, 'pavers', 2, {color:'#b9a98c'});
      floorPBR(900, 900, 0, Y - .05, -300, 'pavers', 5, {color:'#a99f8e'}); { const s = new THREE.PlaneGeometry(90, 22, 40, 8), p = s.attributes.position; for(let i = 0; i < p.count; i++) p.setZ(i, (JK.hash(i) - .5)*.9); const u = s.attributes.uv; for(let i = 0; i < u.count; i++) u.setXY(i, u.getX(i)*90, u.getY(i)*22); s.computeVertexNormals(); const m = add(s, PBR('grass', 3, {color:'#8f9a63'}), 0, -8.6, -12.4); m.rotation.x = -2.27; m.userData.noOcc = true; }
      const CX = 34, CZ = -92; JK.scrub(Y); JK.village(Y, -29, -190, 118, (x, z) => (Math.abs(x) < 5) || (x > CX - 30 && x < CX + 22 && Math.abs(z - CZ) < 17) || (x < -26 && x > -84 && Math.abs(z + 104) < 24)); JK.church(CX, CZ, -Math.PI/2, Y);
      const pal = K.fortress().hall; for(const [x, z, w, d, h] of [[-54, -104, 16, 8, 3.6], [-40, -92, 11, 6, 3], [-66, -116, 12, 6, 3], [-34, -108, 9, 4.4, 3]]) pal(x, z, w, d, {h, base:.6, y:Y, rise:2}); for(let i = 0; i < 26; i++){ const g = K.LR.children.length; tree(-28 - JK.hash(i)*54, -84 - JK.hash(i*3)*40, {h:8, kind:['ginkgo', 'zelkova', 'pine'][i % 3]}); K.LR.children[g].position.y = Y; }
      floorPBR(9, 200, 0, Y + .02, -120, 'granite', 3, {color:'#cbbfa9'}); for(let i = 0; i < 9; i++) JK.lanterns(K.LR, [[-3.4, Y + 3.2, -40 - i*16, .7], [3.4, Y + 3.2, -48 - i*16, .7]]);
      for(let i = 0; i < 30; i++){ const x = -170 + i*12 + JK.hash(i)*6, z = -212 - JK.hash(i*3)*60, h = 16 + JK.hash(i*7)*34, n = K.LR.children.length; building({x, z, w:11 + JK.hash(i*5)*6, d:12, h, style:h > 30 ? 'apt' : i % 2 ? 'concrete' : 'tile', lit:.45, clutter:false}); for(const o of K.LR.children.slice(n)) o.position.y += Y; } for(const [x, z, r, h] of [[-240, -420, 190, 74], [40, -470, 210, 86], [300, -400, 190, 70]]) W.island(x, z, r, h, '#5f6a5c');
      hanokHall(0, 14.5, 13, 6, {h:3.3, open:true}); A.rects.push([-7.4, 7.4, 10.6, 18.4]); for(const [x, z, k] of [[-7.6, 5.6, 'zelkova'], [8.4, 6.2, 'ginkgo'], [-15, 6, 'pine'], [15, 9, 'zelkova'], [-14, 17, 'zelkova'], [13, 18, 'pine']]) tree(x, z, {h:7.6, kind:k}); noticeBoard(A, -4.6, 5.4, .5, signCanvas(640, 400, '#3a2c20', [['오목대', 130, '#ffe3ad', 170], ['梧木台 · Omokdae', 50, '#fff', 262], ['전주 한옥마을 전망', 44, '#d9cdb8', 336]]), 1.6, 1);
      A.local = idlePerson(4.6, 0, 1.4, -2.3, {top:'#5a6f8a', bottom:'#2f3138', hair:'#8e8a88', skin:SKINS[1], hairStyle:'short', height:1.7, bag:'cross'}); bench(-3, 6.6, Math.PI); for(const [x, z, a] of [[-6.6, -2.2, 3.1], [-5.8, -2.3, 3.2], [7.6, -2.2, 3.3]]) idlePerson(x, 0, z, a, null);
    },
    spawn(){ S.lvl = 'G'; clear('ov'); return {pos:V(0, 0, 5.4), face:V(0, 0, -1), suitcase:false, pose:'free'}; },
    ceil(){ return 60; }, bounds(){ return [-9, 9, -2.8, 8]; },
    objective(){ return !S.dt.ovPhoto ? '手すりのそばで、屋根の海の写真を撮る' : !S.dt.ovAsk ? '地元の人に、ビビンバのおいしい店を聞く' : '丘をおりて、ごはんへ'; },
    target(){ return !S.dt.ovPhoto ? [0, 0, -2] : [3.8, 0, .6]; },
    spots(){ const s = () => S.dt; return [
      {x:0, z:-2, r:2.2, label:'景色と写真を撮る', sub:'오목대', when:() => !s().ovPhoto, run:() => snapPhoto({pos:[0, -1.7], face:[.1, 1], yaw:.06, dist:3.4, pitch:.36, key:'jjRoofs', count:'하나, 둘, 셋!', caption:'오목대에서 본 한옥마을', title:'かわら屋根の海', note:'夕日で屋根のかわらが光る、いちばんきれいな時間。', done:() => { S.dt.ovPhoto = true; refreshHUD(); }})},
      W.sign(-4, 4.4, '오목대', '「〜대（台）」は、まわりを見わたせる高い場所につく名前。海雲台（해운대）の「대」も同じです。', {look:[-4.6, 5.4], r:1.6}),
      {obj:this.local, r:2.2, label:'地元の人に聞く', sub:'동네 주민', run:() => { if(!s().ovPhoto) W.nag('사진 먼저!', 'まずは景色を写真に'); else openDialog('jjTip'); }},
    ]; },
    map(){ return {label:'오목대', x0:-12, x1:12, z0:-8, z1:18, blocks:[[-7, 7, 11, 18]], pois:[[0, -2.4, '景', '#d98a1e', '展望'], [4.6, 1.4, '人', '#5a6f8a', '地元の人']]}; }
  };
  const O1 = () => LEVELS.jjView;
  DLG.jjTip = {who:'地元の人', look:() => at(O1().local), color:'#5a6f8a', start:() => 'a', nodes:{
    a:{npc:L('네? 무슨 일이세요?'), choices:[{...L('비빔밥이 맛있는 집 좀 추천해 주세요.'), next:'b'}, {...L('여기 예쁘다! 사진 찍을까?'), reply:L('네? 무슨 일이세요?')}]},
    b:{npc:L('풍남문 앞에 온고을 비빔밥이 맛있어요.'), choices:[{...L('네, 감사합니다.'), next:'c'}]},
    c:{npc:L('노란색 간판이에요. 간판을 잘 보세요.'), choices:[{...L('알겠어요. 감사합니다.'), next:'d'}]},
    d:{npc:L('맛있게 드세요!'), end:true, endLabel:'丘をおりて店へ', onEnd:() => { S.dt.ovAsk = true; closeUI(); chapterClear('jjBibim'); }}}};

  /* ---------- 4. supper near the south gate ---------- */
  W.miss('jjSign', {title:'べつの店に入ってしまった', who:'となりの店の人', ko:'여기는 온고을이 아니에요. 저 노란색 간판 집이에요.', tip:'道を教えてもらう時は、名前と目じるし（色や形）をセットでおぼえると安心。「노란색（黄色）」「빨간색（赤）」「파란색（青）」「초록색（緑）」。'});
  const GOOD = [-8.6, -31], BAD = [8.6, -13], TABLE = [-3.2, -35.4], STOP = -52;
  LEVELS.jjBibim = {
    name:'全州 ビビンバの夜', env:'dusk', amb:'street', closeCam:3, day:1,
    introCam:{pos:V(3.4, 5.8, 9), look:V(-1, 3.6, -46)},
    intro:{eyebrow:'日帰り旅 · 풍남문 · 夜', title:'教えてもらった店は、どれ？', text:'豊南門（풍남문）の近くには、ビビンバの店がいくつも並んでいます。さっき地元の人が言っていた店の名前と、看板の色は？ 全州のビビンバは、豆もやしや黄色い緑豆ゼリー（황포묵）など、色とりどりの具が決め手。店の名前と値段はゲーム内の設定です。', goal:'教わった店でビビンバを食べて、全州駅へ帰る'},
    quests:[{id:'dt_jj_what', title:'ビビンバの具を聞く', hint:'注文の前に', done:done('biWhat')}, {id:'dt_jj_sauce', title:'コチュジャンを別にしてもらう', hint:'辛さを自分で決められる', done:done('biSauce')}, {id:'dt_jj_shop', title:'まよわず店を見つける', hint:'看板の色は？', done:() => !!S.dt.biAte && !S.fails.includes('jjSign')}],
    build(){ K.rebuilt(15, B => this.lay(B)); },
    lay(B){
      const A = this; A.rects = []; A.circles = []; floorPBR(260, 260, 0, -.05, -60, 'pavers', 3, {color:'#a59a88'}); floorPBR(9.4, 72, 0, .008, -24, 'granite', 2.2, {color:'#c9c0b0'}); for(const e of [-1, 1]) floorPBR(1, 72, e*4.1, .014, -24, 'pavers', 1.2, {color:'#94866f'});
      const house = (e, z, w, name, sub, c, ink) => { const x = e*8.6; hanokHall(x, z, w, 6, {ry:e*-Math.PI/2, h:2.9, open:false}); JK.front(x - e*3.12, z, -e, w*.8, 1.05); JK.gable(x, z, w, 2.9); JK.board(x - e*4.42, z, -e*Math.PI/2, name, sub, c, ink, Math.min(5, w*.56)); A.rects.push([Math.min(x - e*3.7, x + e*4), Math.max(x - e*3.7, x + e*4), z - w/2 - .5, z + w/2 + .5]); lightPool(e*3.7, .03, z, 3, '#ffcf8a', .34); JK.lanterns(K.LR, [[e*4.55, 2.5, z - w*.4, .42], [e*4.55, 2.5, z + w*.4, .42]]); };
      house(-1, 2.4, 9, '남문 콩나물국밥', '콩나물국밥', '#2f5a3a'); house(1, 1, 9, '한옥 찻집', '전통차 · TEA', '#4a3a6a'); house(1, BAD[1], 9.6, '전주 비빔밥', '비빔밥 · 돌솥', '#a8231c'); house(-1, -14.6, 10, '남부 비빔밥', '비빔밥 · 한정식', '#1f5a86'); house(-1, GOOD[1], 10.6, '온고을 비빔밥', '전주비빔밥 13,000원', '#f0bd22', '#2a1c0c'); house(1, -29, 10, '골목 칼국수', '칼국수 · 만두', '#6a4a2f');
      JK.dinner(TABLE[0], TABLE[1]); A.rects.push([TABLE[0] - .8, TABLE[0] + .8, TABLE[1] - 1.2, TABLE[1] + 1.2]); lightPool(TABLE[0], .03, TABLE[1], 2.3, '#ffd9a0', .45); JK.dinner(3.4, -17.8, 0, 0, false); A.rects.push([2.6, 4.2, -19, -16.6]); const st = makeSteam(TABLE[0], .9, TABLE[1] + .1); if(st) st.userData.keep = true;
      A.cook = idlePerson(-3.9, 0, GOOD[1] + 1.6, Math.PI/2 - .2, {top:'#e9e2d0', bottom:'#3b3448', hair:HAIRS[1], skin:SKINS[1], hairStyle:'bob', fem:true, height:1.6, apron:'#d9a21e'}); A.other = idlePerson(4, 0, BAD[1], -Math.PI/2, {top:'#f1ede2', bottom:'#2b2d33', hair:HAIRS[0], skin:SKINS[0], hairStyle:'short', height:1.74, apron:'#a8231c'}); A.other2 = idlePerson(-4, 0, -14.6, Math.PI/2, {top:'#f1ede2', bottom:'#2b2d33', hair:HAIRS[2], skin:SKINS[0], hairStyle:'pony', fem:true, height:1.64, apron:'#1f5a86'});
      for(const z of [-7, -22, -42]) for(const e of [-1, 1]) lampPost(e*3.9, z, e > 0 ? Math.PI : 0, {h:4.6, arm:.7, always:true});
      floorPBR(60, 16, 0, .012, STOP - 6, 'asphalt', 4, {color:'#7c8087'}); FK.paldalmun(-88); add(K.ubox(30, .24, 28), PBR('granite', 2, {color:'#b9b2a4'}), 0, .1, -83.6, K.LR, true); noticeBoard(A, 3.8, STOP + 3.4, -.4, signCanvas(640, 400, '#3a2c20', [['풍남문', 130, '#ffe3ad', 170], ['豊南門 · Pungnammun', 48, '#fff', 262], ['보물 308호', 46, '#d9cdb8', 336]]), 1.5, .94);
      A.cab = K.car('#e8a23a', 'sedan', {taxi:true, taxiText:'전주 TAXI'}); A.cab.position.set(1.7, -.02, STOP - 3); A.cab.rotation.y = Math.PI/2; K.LR.add(A.cab); A.cab.visible = true; A.driver = idlePerson(-.3, 0, STOP - .8, .3, {top:'#3a4350', bottom:'#23262c', hair:'#6f6a66', skin:SKINS[2], hairStyle:'short', height:1.72});
      for(const [x, z, h] of [[-26, -10, 13], [26, -16, 15], [-28, -36, 16], [28, -40, 14], [-32, -74, 20], [32, -78, 22], [-22, 22, 14], [22, 24, 16], [-24, -116, 26], [22, -120, 30], [0, -132, 24]]) building({x, z, w:14, d:12, h, ry:x < 0 ? Math.PI/2 : x > 0 ? -Math.PI/2 : 0, style:h > 19 ? 'apt' : 'tile', lit:.55, clutter:false}); for(const z of [8.6, -22, -38.6]) for(const e of [-1, 1]){ tree(e*6.2, z, {h:5.6, kind:'pine'}); A.circles.push([e*6.2, z, .4]); }
      wander({x:[-2.4, 2.4], z:[-46, 4], y:0}, 9); for(const [x, z, a] of [[3.4, -18.9, 0], [2.9, -16.7, 3.1], [-1.6, -56, 3]]) idlePerson(x, 0, z, a, null);
    },
    spawn(){ S.lvl = 'G'; clear('bi'); return {pos:V(0, 0, 4), face:V(0, 0, -1), suitcase:false, pose:'free'}; },
    ceil(){ return 60; }, bounds(){ return [-4.8, 4.8, STOP - .2, 6]; },
    objective(){ return S.dt.biAte ? '通りの奥のタクシーで、全州駅へ帰る' : S.fails.includes('jjSign') ? '黄色い看板の「온고을 비빔밥」をさがす' : '地元の人が教えてくれたビビンバの店をさがす'; },
    target(){ return S.dt.biAte ? [-.3, 0, STOP + .4] : null; },
    spots(){ const s = () => S.dt, wrong = o => ({obj:o, r:1.9, label:'この店に入る', sub:'비빔밥', when:() => !s().biAte, run:() => fail('jjSign')}); return [
      {obj:this.cook, r:2, label:() => s().biAte ? 'お店の人と話す' : 'この店に入る', sub:'비빔밥', run:() => openDialog(s().biAte ? 'jjBye' : 'jjOrder')}, wrong(this.other), wrong(this.other2),
      W.sign(3.2, STOP + 4.4, '풍남문', '昔の全州の町をかこんだ城壁の、南の門。4つの門のうち、いまも残っているのはここだけです。', {look:[0, -80], r:1.6}),
      {obj:this.driver, r:2, label:'タクシーに乗る', sub:'택시', run:() => { if(!s().biAte) W.nag('비빔밥 먼저!', 'その前に、教わった店でビビンバを'); else openDialog('jjHome'); }},
    ]; },
    map(){ return {label:'풍남문', x0:-16, x1:16, z0:STOP - 14, z1:10, stripes:[[-4.6, 4.6, STOP, 10, '#e6dfd0']], blocks:[[-13, -5, -36, 7], [5, 13, -34, 6]], pois:[[0, STOP - 11, '門', '#7a5a3a', '豊南門'], [1, STOP - 2, 'TX', '#d98a1e', 'タクシー']]}; }
  };
  const E1 = () => LEVELS.jjBibim;
  DLG.jjOrder = {who:'「온고을 비빔밥」の人', look:() => at(E1().cook), color:'#b8860b', start:() => 'a', nodes:{
    a:{npc:L('어서 오세요. 몇 분이세요?'), choices:[{...L('혼자예요.'), next:'b'}, {...L('한 명이요.'), next:'b'}]},
    b:{npc:L('뭐 드릴까요?'), choices:[{...L('비빔밥에 뭐가 들어가요?'), info:() => { S.dt.biWhat = true; return L('콩나물, 고사리, 황포묵, 고기가 들어가요.'); }}, {...L('비빔밥 하나 주세요.'), next:'c'}, {...L('초코파이 하나 주세요.'), reply:L('네? 무슨 일이세요?')}]},
    c:{npc:L('고추장은 따로 드릴까요?'), choices:[{...L('네, 따로 주세요.'), next:'d', act:() => { S.dt.biSauce = true; }}, {...L('덜 맵게 해 주세요.'), next:'d'}, {...L('고기는 빼 주세요.'), info:L('네, 알겠습니다.')}]},
    d:{npc:L('네, 여기 있어요. 잘 비벼서 드세요.'), end:true, endLabel:'席にすわって食べる', onEnd:() => { S.won -= 13000; S.dt.biAte = true; closeUI(); snapPhoto({pos:[-3.5, -33.6], face:[.25, 1], yaw:-.1, dist:2.7, pitch:.36, key:'jjMeal', count:'하나, 둘, 셋!', caption:'전주비빔밥', title:'黄金の器のビビンバ', note:'スプーンで底からしっかり混ぜて。写真は、混ぜる前に！ −13,000ウォン', done:() => refreshHUD()}); }}}};
  DLG.jjBye = {who:'「온고을 비빔밥」の人', look:() => at(E1().cook), color:'#b8860b', start:() => 'a', nodes:{
    a:{npc:L('네? 무슨 일이세요?'), choices:[{...L('정말 맛있어요!'), next:'z'}, {...L('괜찮아요.'), end:true}]}, z:{npc:L('감사합니다. 안녕히 가세요!'), end:true}}};
  DLG.jjHome = {who:'タクシーの運転手さん', look:() => at(E1().driver), color:'#d98a1e', start:() => 'a', nodes:{
    a:{npc:L('안녕하세요. 어디로 모실까요?'), choices:[{...L('전주역으로 가 주세요.'), next:'b'}, {...L('강릉역으로 가 주세요.'), reply:L('네? 무슨 일이세요?')}]},
    b:{npc:L('네, 알겠습니다.'), choices:[{...L('카드로 할게요.'), next:'c'}]},
    c:{npc:L('오늘 하루 수고했어요!'), end:true, endLabel:'KTXでソウルへ帰る', onEnd:() => { S.won -= 7000; closeUI(); dayFinale(); }}}};
}
