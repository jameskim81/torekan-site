// Day trips (flag tripDay, ?go=day&place=…): one place outside Seoul in about ten minutes, there and back; and Jeju (flag tripJeju), three days with a rental car. A run of its own like the
// errands: the save of the long trip is never read or written. Rules shared with the page:
//   · S.dt holds what was done in each scene of this visit
//   · a scene may only speak lines of lines.js
//   · 慶州, 釜山 and 麗水 (`week`) are days 4–7 of the long trip on their own (flag tripSplit): the scenes and lines of week/, played with S.wk
export const PLACES = {
  suwon:{ja:'水原', ko:'수원', scenes:['swTrain', 'suwon', 'swNight'], names:{swTrain:'1号線で水原へ', suwon:'水原華城', swNight:'行理団キル・トンダク通り'}, photos:{swPond:'訪花随柳亭の写真', swGate:'八達門の写真'},
    end:['水原の1日、おつかれさま！', 'ソウルから1号線で約1時間。次は本物の城壁の道を歩いてみよう。'], gift:'華虹門のミニチュア'},
  gangneung:{ja:'江陵', ko:'강릉', scenes:['gnTrain', 'gnStation', 'gnBeach', 'gnTofu'], names:{gnTrain:'KTXで江陵へ', gnStation:'江陵駅・タクシー', gnBeach:'安木海辺 コーヒー通り', gnTofu:'草堂 豆腐の村'}, photos:{gnLight:'赤い灯台の写真', gnMeal:'スンドゥブの写真'},
    end:['江陵の1日、おつかれさま！', 'ソウルからKTXで約2時間。次は本物の海を見ながらコーヒーを飲もう。'], gift:'コーヒー豆のびんと赤い灯台'},
  jeonju:{ja:'全州', ko:'전주', scenes:['jjBus', 'jeonju', 'jjView', 'jjBibim'], names:{jjBus:'町のバスで韓屋村へ', jeonju:'韓屋村・紙すき', jjView:'梧木台の夕日', jjBibim:'ビビンバの夜'}, photos:{jjChurch:'殿洞聖堂の写真', jjRoofs:'屋根の海の写真', jjMeal:'ビビンバの写真'},
    end:['全州の1日、おつかれさま！', 'ソウルからKTXで約1時間40分〜2時間。次は本物の屋根の海を見に行こう。'], gift:'韓紙のあかり'},
  jeju:{ja:'済州', ko:'제주', tag:'済州', stay:true, scenes:['jejGimpo', 'jejPlane', 'jejRent', 'jejDrive1', 'jejSea', 'jejSeongsan', 'jejDrive2', 'jejFarm', 'jejSeogwipo', 'jejDrive3', 'jejHyeopjae', 'jejReturn'], names:{jejGimpo:'金浦空港', jejPlane:'飛行機', jejRent:'レンタカーを借りる', jejDrive1:'海岸道路をドライブ', jejSea:'月汀里の海', jejSeongsan:'城山の日の出', jejDrive2:'中山間をドライブ', jejFarm:'みかん狩り', jejSeogwipo:'滝と黒豚', jejDrive3:'西の海をドライブ', jejHyeopjae:'挾才の海', jejReturn:'給油と返却'}, photos:{jejChair:'月汀里の写真', jejSun:'日の出の写真', jejFall:'滝の写真', jejHaru:'トルハルバンの写真'},
    end:['済州の旅、おつかれさま！', '次は本物の海ぞいの道を走ってみよう。'], gift:'トルハルバンとみかん'},
  gyeongju:{ja:'慶州', ko:'경주', week:true, scenes:['ktx', 'gyeongju', 'wolji'], photos:{gyeongju:'慶州の写真', wolji:'月池の写真'},
    end:['慶州の1日、おつかれさま！', 'ソウルからKTXで約2時間。次は本物の古墳の道を歩いてみよう。'], gift:'瞻星台のミニチュア'},
  busan:{ja:'釜山', ko:'부산', week:true, scenes:['haeundae', 'jagalchi'], photos:{haeundae:'海雲台の写真', gamcheon:'甘川の写真'}, before:{haeundae:'朝のKTXで釜山に着いて、まずは海へ。'},
    end:['釜山の1日、おつかれさま！', '次は本物の海辺列車で、窓いっぱいの海を見よう。'], gift:'海辺列車のミニチュア'},
  yeosu:{ja:'麗水', ko:'여수', week:true, span:['OVERNIGHT', '1泊2日'], scenes:['yeosu', 'yeosunight', 'back'], photos:{yeosu:'ロープウェイの写真', yeosunight:'麗水の夜の写真'}, before:{yeosu:'ソウルからKTXで約3時間、海の町に着きました。'},
    texts:{back:'麗水エキスポ駅は、線路の終点。駅を出るとすぐ海です。ここから龍山（ヨンサン）まではKTXで約3時間。きっぷは3号車の5A。海に手をふって、ソウルへ帰ろう。'},
    end:['麗水の旅、おつかれさま！', '次は本物の夜の海を見ながら、屋台でごはんを食べよう。'], gift:'ロープウェイのキャビン'},
};
/** the longer trip remembers the scene reached last (jeju.js keeps it) */
function keptHTML(P){ let s = null; try{ s = localStorage.getItem('torekan.trip3d.jeju'); }catch{ /* storage blocked: nothing to offer */ } return P.scenes.indexOf(s) > 0 ? `<button class="btn" type="button" data-act="next" data-to="${s}">つづきから：${P.names[s]}</button>` : ''; }
export const placeOf = id => Object.hasOwn(PLACES, id) ? id : 'suwon';

const SCENES = {suwon:() => import('./suwon.js').then(m => m.suwonScenes), gangneung:() => import('./gangneung.js').then(m => m.gangneungScenes), jeonju:() => import('./jeonju.js').then(m => m.jeonjuScenes), jeju:() => import('./jeju.js').then(m => m.jejuScenes)};
/** 慶州, 釜山, 麗水: the scenes of week/ as a trip of their own. They say 「5日目」 in the long trip only */
async function openWeek(K, id){
  const P = PLACES[id], week = await import('../week/index.js'); await week.loadScenes(K);
  Object.assign(K.NAMES, week.WEEK_NAMES); K.S.dt = {};
  const parts = Object.fromEntries(Object.entries(week.WEEK_PARTS).filter(([, s]) => P.scenes.includes(s)));
  for(const s of [...P.scenes, ...Object.keys(parts)]){ const l = K.LEVELS[s]; if(l.intro) l.intro = {...l.intro, eyebrow:l.intro.eyebrow.replace(/^\d日目/, '地方の旅'), text:(P.before?.[s] || '') + (P.texts?.[s] || l.intro.text)}; }
  return {id, ...P, tag:P.ja, names:week.WEEK_NAMES, parts, pickHTML:() => pickHTML(P, week.WEEK_NAMES)};
}
const pickHTML = (P, names) => `<div class="rd-pick"><b>とちゅうから遊ぶ</b><div class="segs">${P.scenes.slice(1).map(s => `<button class="seg" type="button" data-act="next" data-to="${s}">${names[s]}</button>`).join('')}</div></div>`;
/** how long a trip takes: [on the stamp, in words] */
export const spanOf = P => P.span || (P.stay ? ['2 NIGHTS 3 DAYS', '2泊3日'] : ['DAY TRIP', '日帰り']);
/** loads the scenes of one place and puts them into the page's lists */
export async function openPlace(K, id){
  if(PLACES[id].week) return openWeek(K, id);
  const P = PLACES[id], [{line:L}, {makeKit}, scenes] = await Promise.all([import(id === 'jeju' ? './jeju-lines.js' : './lines.js'), import('../week/kit.js'), SCENES[id]()]);
  const W = makeKit(K);
  W.sign = (x, z, ko, tip, o = {}) => ({x, z, r:o.r || 1.7, label:o.label || '看板を読む', sub:ko, when:o.when, run:() => { o.run && o.run(); K.readSign([L(ko)], tip, o.look || [x, z]); }});
  W.miss = (key, o) => { K.FAILS[key] = {title:o.title, who:o.who, ...L(o.ko), tip:o.tip}; };
  await scenes({K, W, L});
  Object.assign(K.NAMES, P.names); K.S.dt = {};
  for(const s of P.scenes){ const l = K.LEVELS[s], build = l.build; l.build = function(){ build.call(this); W.flatten(K.LR); }; }
  return {id, ...P, pickHTML:() => `${P.stay ? keptHTML(P) : ''}${pickHTML(P, P.names)}`};
}

/** the last sheet: what was seen, the photos, the present for わたしのへや */
export function finaleHTML(K, D, {kept, fresh}){
  const {S, PHOTOS, FAILS, esc, nekoLine, IN_TOREKAN} = K, miss = S.fails.length + S.mistakes, stars = miss <= 1 ? 3 : miss <= 4 ? 2 : 1, shots = Object.keys(D.photos).filter(k => PHOTOS[k]), learned = S.learned.slice(-16), secs = Math.round(S.elapsed/1000);
  return `<div class="stamp"><small>${spanOf(D)[0]}</small><strong>${esc(D.ja)}</strong><span>${spanOf(D)[1]} 完走</span></div>
    <div class="stars" role="img" aria-label="★${stars}">${'★'.repeat(stars)}<s>${'★'.repeat(3 - stars)}</s></div>
    <h2>${esc(D.end[0])}</h2><p>${esc(D.end[1])}</p>
    <p>プレイ時間 ${Math.floor(secs/60)}分${secs % 60}秒 · ミス ${miss}回 · スタンプ ${S.stamps.length}個</p>
    ${shots.length ? `<div class="eyebrow">旅のアルバム</div><div><div class="wk-album">${shots.map(k => `<figure><img src="${PHOTOS[k].url}" alt="${esc(D.photos[k])}"><figcaption>${esc(PHOTOS[k].caption)}</figcaption></figure>`).join('')}</div></div><div class="btn-row">${shots.map(k => `<button class="btn ghost" type="button" data-act="sharePhoto" data-k="${k}">${esc(D.photos[k])}を保存</button>`).join('')}</div>` : ''}
    <div class="mission"><em>おみやげ</em>${esc(D.gift)}${fresh ? 'をもらった！ 「わたしのへや」にかざってあります。' : '（もう「わたしのへや」にあります）'}</div>
    ${kept ? '' : '<div class="tip">この端末では記録を保存できませんでした。プライベートブラウズや空き容量を確認してください。</div>'}
    ${S.fails.length ? `<div class="eyebrow">失敗ノート（${S.fails.length}）</div><ul class="notes">${S.fails.map(k => `<li><b>${esc(FAILS[k].title)}</b>${esc(FAILS[k].tip)}</li>`).join('')}</ul>` : `<div class="tip">失敗ゼロ。本番の${esc(D.ja)}旅もきっと大丈夫！</div>`}
    ${learned.length ? `<div class="eyebrow">使った韓国語</div><ul class="learned">${learned.map(p => `<li><b>${esc(p.ko)}</b><span>${esc(p.ja)}</span></li>`).join('')}</ul>` : ''}
    ${nekoLine(D.stay ? '海も山もドライブも、ぜんぶ楽しかったにゃ！ おみやげ、へやにかざるにゃ。' : 'いっぱい歩いたにゃ！ おみやげ、へやにかざるにゃ。', 'happy')}
    ${IN_TOREKAN && S.learned.length ? `<button class="btn tk-note" type="button" data-act="noteSave">使った韓国語（${S.learned.length}こ）をトレ韓のノートに保存</button>` : ''}
    <div class="btn-row"><button class="btn" type="button" data-act="dayRoom">わたしのへやへ</button><button class="btn ghost" type="button" data-act="dayAgain">もう一度行く</button>${IN_TOREKAN ? '<a class="btn ghost" href="../../#/trip3d">トレ韓にもどる</a>' : ''}</div>
    <div class="note">場所の並びは実際の場所を参考に、近くにまとめています。料金・時間の一部はゲーム内の設定です。</div>`;
}
