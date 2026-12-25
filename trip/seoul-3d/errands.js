// きょうのおつかい and わたしのへや: what is asked, what it pays, and what the room can hold. No drawing here, so the
// rules can be tested without the 3D page (src/lib/tripErrands.test.ts). Every Korean text below already has a recording.
const P = (ko, kana, ja) => ({ko, kana, ja});

export const FOODS = [
  {id:'tteokbokki', ...P('떡볶이', 'ットッポッキ', 'トッポッキ')},
  {id:'gimbap', ...P('김밥', 'キムバプ', 'キンパ')},
  {id:'mandu', ...P('만두', 'マンドゥ', 'マンドゥ')},
  {id:'ramyeon', ...P('라면', 'ラミョン', 'ラーメン')},
  {id:'chicken', ...P('치킨', 'チキン', 'チキン')},
  {id:'cola', ...P('콜라', 'コルラ', 'コーラ')},
  {id:'juice', ...P('주스', 'ジュス', 'ジュース')},
  {id:'icecream', ...P('아이스크림', 'アイスクリム', 'アイス')}
];
export const COUNTS = [null, P('하나', 'ハナ', '1つ'), P('두 개', 'トゥ ゲ', '2つ'), P('세 개', 'セ ゲ', '3つ')];
export const COLORS = [
  {hex:'#d8352f', ...P('빨간색', 'ッパルガンセク', '赤い')},
  {hex:'#2f6fd0', ...P('파란색', 'パランセク', '青い')},
  {hex:'#f2c230', ...P('노란색', 'ノランセク', '黄色い')},
  {hex:'#f3f3f0', ...P('하얀색', 'ハヤンセク', '白い')},
  {hex:'#26282d', ...P('검은색', 'コムンセク', '黒い')},
  {hex:'#f08bb4', ...P('분홍색', 'プノンセク', 'ピンクの')}
];
export const THINGS = [
  {id:'bag', ...P('가방', 'カバン', 'かばん')},
  {id:'umbrella', ...P('우산', 'ウサン', 'かさ')},
  {id:'hat', ...P('모자', 'モジャ', 'ぼうし')},
  {id:'cup', ...P('컵', 'コプ', 'コップ')},
  {id:'book', ...P('책', 'チェク', '本')}
];
/* a parcel goes to 「だれ」; that person only says the Korean line */
export const PEOPLE = [
  {who:'学生', ...P('저는 학생이에요.', 'チョヌン ハクセンイエヨ', '私は学生です。')},
  {who:'会社員', ...P('저는 회사원이에요.', 'チョヌン フェサウォニエヨ', '私は会社員です。')},
  {who:'数学の先生', ...P('저는 수학 교사예요.', 'チョヌン スハク キョサエヨ', '私は数学の教師です。')},
  {who:'日本から来た人', ...P('저는 일본에서 왔어요.', 'チョヌン イルボネソ ワッソヨ', '私は日本から来ました。')},
  {who:'ユナさん', ...P('저는 유나예요', 'チョヌン ユナエヨ', '私はユナです。')},
  {who:'田中さん', ...P('저는 다나카예요', 'チョヌン タナカエヨ', '私は田中です。')},
  {who:'コーヒーが好きな人', ...P('저는 커피를 좋아해요.', 'チョヌン コピルル チョアヘヨ', '私はコーヒーが好きです。')},
  {who:'海が好きな人', ...P('저는 바다를 좋아해요.', 'チョヌン パダルル チョアヘヨ', '私は海が好きです。')},
  {who:'読書が好きな人', ...P('저는 독서를 좋아해요.', 'チョヌン トクソルル チョアヘヨ', '私は読書が好きです。')},
  {who:'イチゴが好きな人', ...P('저는 특히 딸기를 좋아해요.', 'チョヌン トゥキ ッタルギルル チョアヘヨ', '私は特にイチゴが好きです。')},
  {who:'マンションに住んでいる人', ...P('저는 아파트에 살아요.', 'チョヌン アパトゥエ サラヨ', '私はマンションに住んでいます。')},
  {who:'泳げない人', ...P('저는 수영을 못 해요.', 'チョヌン スヨンウル モ テヨ', '私は泳げません。')}
];
export const LINES = {
  help:P('저 좀 도와주세요.', 'チョ チョム トワジュセヨ', 'ちょっと手伝ってください。'),
  please:P('부탁드려요', 'プタクトゥリョヨ', 'お願いします'),
  give:P('주세요', 'ジュセヨ', 'ください'),
  lost:P('잃어버렸어요', 'イロボリョッソヨ', 'なくしました'),
  welcome:P('어서 오세요.', 'オソ オセヨ', 'いらっしゃいませ。'),
  no:P('아니요.', 'アニヨ', 'いいえ。'),
  here:P('여기 있어요.', 'ヨギ イッソヨ', 'はい、どうぞ。'),
  gift:P('선물', 'ソンムル', 'プレゼント'),
  thanks:P('도와줘서 정말 고마워요.', 'トワジュォソ チョンマル コマウォヨ', '手伝ってくれて本当にありがとう。'),
  enjoy:P('맛있게 드세요!', 'マシッケ トゥセヨ', 'おいしく召し上がれ！')
};
export const KINDS = {buy:'おかいもの', find:'さがしもの', give:'おとどけもの', help:'屋台のおてつだい'};
/* where an errand can take place: the scene, where you start, and the part of it things are put in [x0, x1, z0, z1] */
export const PLACES = [
  {id:'myeongdong', ja:'明洞', ko:'명동', color:'#e57399', area:[-4.2, 4.2, -34, 11]},
  {id:'seongsu', ja:'聖水', ko:'성수', color:'#a1553b', area:[-4, 4, -42, 1]},
  {id:'hangang', ja:'漢江公園', ko:'한강', color:'#2f7fb5', area:[-15, 17, -4.4, 6.4]},
  {id:'gyeongbok', ja:'景福宮', ko:'경복궁', color:'#8a2a20', area:[-14, 14, 8, 30]},
  {id:'bukchon', ja:'北村', ko:'북촌', color:'#4a6a4f', area:[-2.6, 2.6, -36, 1]},
  {id:'gwangjang', ja:'広蔵市場', ko:'광장시장', color:'#c0392b', area:[-4.9, 4.9, -28, 1]},
  {id:'ddp', ja:'東大門', ko:'동대문', color:'#607d8b', area:[-9, 10.5, -18, 7]},
  {id:'hongdae', ja:'弘大', ko:'홍대', color:'#6a3fa0', area:[-4, 4, -21, 1]},
  {id:'namsan', ja:'南山', ko:'남산', color:'#c79a12', area:[-17, 16, -217, -186], start:[0, -183], first:{nm:{top:true, ticket:'round'}}}
];

/* ---------- today's three ---------- */
export const PER_DAY = 3;
export const COINS_PER_STAR = 10;
export const dayOf = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
export function rngOf(text){
  let h = 2166136261; for(const c of text) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  return () => { h = (h + 0x6d2b79f5) | 0; let t = Math.imul(h ^ (h >>> 15), 1 | h); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
export function shuffled(list, r){ const a = list.slice(); for(let i = a.length - 1; i > 0; i--){ const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }

const makeOrder = (r, n) => shuffled(FOODS, r).slice(0, n).map(food => ({food, count:1 + Math.floor(r() * 3)}));
/* one errand, whole: what is asked and what is lying or standing around */
export function makeErrand(kind, place, r){
  if(kind === 'buy') return {kind, place, order:makeOrder(r, 3)};
  if(kind === 'help') return {kind, place, orders:[makeOrder(r, 1), makeOrder(r, 2), makeOrder(r, 2)]};
  if(kind === 'give'){ const people = shuffled(PEOPLE, r).slice(0, 4); return {kind, place, people, target:Math.floor(r() * 4)}; }
  // the lost thing, two of the same thing in other colours, two other things in the same colour
  const [c, c2, c3] = shuffled(COLORS, r), [t, t2, t3] = shuffled(THINGS, r);
  const items = shuffled([[c, t], [c2, t], [c3, t], [c, t2], [c, t3]].map(([color, thing]) => ({color, thing})), r);
  return {kind:'find', place, items, target:items.findIndex(i => i.color === c && i.thing === t)};
}
export function todaysErrands(day){
  const r = rngOf('errand ' + day), kinds = shuffled(Object.keys(KINDS), r), places = shuffled(PLACES, r);
  return Array.from({length:PER_DAY}, (_, i) => makeErrand(kinds[i], places[i], r));
}

export const orderText = order => ({
  ko:`${order.map(l => `${l.food.ko} ${COUNTS[l.count].ko}`).join(', ')} ${LINES.give.ko}`,
  kana:`${order.map(l => `${l.food.kana} ${COUNTS[l.count].kana}`).join('、')} ${LINES.give.kana}`,
  ja:`${order.map(l => `${l.food.ja}${COUNTS[l.count].ja}`).join('、')}ください`,
  clips:[...order.flatMap(l => [l.food.ko, COUNTS[l.count].ko]), LINES.give.ko]
});
export const itemText = i => ({ko:`${i.color.ko} ${i.thing.ko}`, kana:`${i.color.kana} ${i.thing.kana}`, ja:`${i.color.ja}${i.thing.ja}`, clips:[i.color.ko, i.thing.ko]});
export const trayRight = (tray, order) => FOODS.every(f => (tray[f.id] || 0) === (order.find(l => l.food.id === f.id)?.count || 0));
export const starsOf = misses => misses === 0 ? 3 : misses === 1 ? 2 : 1;

/* ---------- the room: things to buy with the coins (the name of each is a word to hear) ---------- */
export const FURNITURE = [
  {id:'ibul', price:0, ...P('이불', 'イブル', 'ふとん')},
  {id:'flower', price:30, ...P('꽃', 'ッコッ', '花')},
  {id:'clock', price:40, ...P('시계', 'シゲ', '時計')},
  {id:'calendar', price:40, ...P('달력', 'タルリョク', 'カレンダー')},
  {id:'radio', price:50, ...P('라디오', 'ラディオ', 'ラジオ')},
  {id:'picture', price:60, ...P('그림', 'クリム', '絵')},
  {id:'mirror', price:60, ...P('거울', 'コウル', 'かがみ')},
  {id:'chair', price:70, ...P('의자', 'ウィジャ', 'いす')},
  {id:'tree', price:80, ...P('나무', 'ナム', '木')},
  {id:'desk', price:100, ...P('책상', 'チェクサン', 'つくえ')},
  {id:'fan', price:100, ...P('선풍기', 'ソンプンギ', 'せんぷうき')},
  {id:'guitar', price:120, ...P('기타', 'キタ', 'ギター')},
  {id:'computer', price:150, needs:'desk', ...P('컴퓨터', 'コムピュト', 'パソコン')},
  {id:'bicycle', price:160, ...P('자전거', 'チャジョンゴ', '自転車')},
  {id:'tv', price:180, ...P('텔레비전', 'テルレビジョン', 'テレビ')},
  {id:'sofa', price:200, ...P('소파', 'ソパ', 'ソファ')},
  {id:'fridge', price:220, ...P('냉장고', 'ネンジャンゴ', '冷蔵庫')},
  {id:'bed', price:250, ...P('침대', 'チムデ', 'ベッド')}
];

/* ---------- the record: {days:{'2026-12-24':'320'}, own:{id: when}, been:{place: day}} — stars of the day's errands by position.
   Two copies merge by taking the better of each, so nothing earned on another phone is lost. src/lib/tripHome.ts keeps the same rules ---------- */
const obj = x => x && typeof x === 'object' && !Array.isArray(x) ? x : {};
const starAt = (s, i) => { const n = Number(String(s ?? '')[i]); return n >= 1 && n <= 3 ? n : 0; };
export function mergeHome(a, b){
  const out = {days:{}, own:{}, been:{}};
  for(const h of [obj(a), obj(b)]){
    for(const [d, s] of Object.entries(obj(h.days))) if(/^\d{4}-\d\d-\d\d$/.test(d)) out.days[d] = Array.from({length:PER_DAY}, (_, i) => Math.max(starAt(s, i), starAt(out.days[d], i))).join('');
    for(const d of Object.keys(out.days)) if(out.days[d] === '000') delete out.days[d];
    for(const [k, v] of Object.entries(obj(h.own))) if(FURNITURE.some(f => f.id === k) && typeof v === 'string' && !(out.own[k] <= v)) out.own[k] = v;
    for(const [k, v] of Object.entries(obj(h.been))) if(PLACES.some(p => p.id === k) && typeof v === 'string' && !(out.been[k] <= v)) out.been[k] = v;
    for(const [k, v] of Object.entries(obj(h.trips))) if(/^[a-z]{1,20}$/.test(k) && /^\d{4}-\d\d-\d\d$/.test(String(v)) && !(out.trips?.[k] <= v)) (out.trips ||= {})[k] = v;   // day trips finished: the presents on the shelf
  }
  return out;
}
export const starsToday = (h, day) => Array.from({length:PER_DAY}, (_, i) => starAt(h.days[day], i));
export function coinsOf(h){
  let n = 0; for(const s of Object.values(h.days)) for(let i = 0; i < PER_DAY; i++) n += starAt(s, i) * COINS_PER_STAR;
  for(const k of Object.keys(h.own)) n -= FURNITURE.find(f => f.id === k)?.price || 0;
  return Math.max(0, n);   // the same coins spent on two phones: both things stay, the purse is empty
}
export function finishErrand(h, day, i, stars, place){
  const s = starsToday(h, day), more = Math.max(0, stars - s[i]); s[i] = Math.max(s[i], stars);
  return {home:mergeHome(h, {days:{[day]:s.join('')}, been:{[place]:day}}), coins:more * COINS_PER_STAR};
}
export const owns = (h, id) => !!h.own[id] || FURNITURE.find(f => f.id === id)?.price === 0;
export function whyNot(h, id){
  const f = FURNITURE.find(x => x.id === id);
  if(!f || owns(h, id)) return 'own';
  if(f.needs && !owns(h, f.needs)) return 'needs';
  return coinsOf(h) < f.price ? 'coins' : '';
}
export const buyThing = (h, id, at) => whyNot(h, id) ? h : mergeHome(h, {own:{[id]:at}});

/** every Korean text these games read aloud (scripts/trip3d-texts.ts puts them in the game's list of recordings) */
export const errandTexts = () => [...new Set([...FOODS, ...COUNTS.slice(1), ...COLORS, ...THINGS, ...PEOPLE, ...Object.values(LINES), ...FURNITURE].map(p => p.ko))];
