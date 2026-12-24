// Days 4–7 of the trip (flag tripWeek): Gyeongju → Busan → Yeosu → home. The page loads this file only with ?week=1,
// so without the flag the three-day trip is exactly what it was. Rules shared with the page:
//   · S.week says that this run goes on after day 3; S.wk holds what was done in each scene of this visit
//   · a scene may only speak lines of lines.js

export const WEEK_DAYS = {4:['ktx', 'gyeongju', 'wolji'], 5:['haeundae', 'jagalchi'], 6:['wbus', 'yeosu', 'yeosunight'], 7:['back']};
export const WEEK_SCENES = Object.values(WEEK_DAYS).flat();
/** parts of a scene that are loaded on their own → the scene they belong to */
export const WEEK_PARTS = {ktxRide:'ktx', haeundaeRide:'haeundae', gamcheon:'jagalchi', wbusRide:'wbus', wbusStop:'wbus', backRide:'back'};
export const WEEK_NAMES = {ktx:'KTXで慶州へ', gyeongju:'慶州', wolji:'東宮と月池', haeundae:'釜山・海雲台', jagalchi:'チャガルチ・甘川', wbus:'麗水行きのバス', yeosu:'麗水・ロープウェイ', yeosunight:'麗水の夜の海', back:'KTXでソウルへ'};
export const DAY_TEXT = {
  4:['慶州の夜、宿へもどろう', '明日はKTXで釜山へ。慶州からは約30分です。'],
  5:['釜山の1日が終わった', '明日は高速バスで麗水へ。海の見える町です。'],
  6:['麗水の夜の海、また来たいね', '明日はKTXでソウルにもどって、飛行機で日本へ。'],
};

export function install(K){
  Object.assign(K.NAMES, WEEK_NAMES);
  for(const [d, ids] of Object.entries(WEEK_DAYS)) K.DAY_FIRST[d] = ids[0];
}

/** the scenes themselves: with ?flow=1 they come after the first scene is on the screen, or when one is needed */
export async function loadScenes(K){
  const [{line:L}, {makeKit}, {gyeongjuScenes}, {busanScenes}, {yeosuScenes}] = await Promise.all([import('./lines.js'), import('./kit.js'), import('./gyeongju.js'), import('./busan.js'), import('./yeosu.js')]);
  const W = makeKit(K), ctx = {K, W, L};
  gyeongjuScenes(ctx); busanScenes(ctx); yeosuScenes(ctx);
  for(const id of [...WEEK_SCENES, ...Object.keys(WEEK_PARTS)]){ const l = K.LEVELS[id], build = l.build; l.build = function(){ build.call(this); W.flatten(K.LR); }; }
  for(const t of W.chunks){ const make = K.CHUNK[t]; K.CHUNK[t] = (g, o) => { make(g, o); g.userData.dynamic = false; W.flatten(g); g.userData.dynamic = true; }; }
  const add = (group, keys) => { K.ZUKAN_GROUPS.push([group, keys]); K.ZUKAN_ALL.push(...keys); };
  add('KTX・高速バス', ['wkPolice', 'wkMokpo', 'wkSeat', 'wkYeoju', 'wkBusLeaves', 'wkNextCar']);
  add('慶州', ['wkMound', 'wkNoPhoto', 'wkExitWay', 'wkTripod']);
  add('釜山・麗水', ['wkSongjeong', 'wkGull', 'wkPrice', 'wkAlley', 'wkCabin', 'wkRubbish']);
}

export const PHOTO_NAMES = {gyeongju:'慶州の写真', wolji:'月池の写真', haeundae:'海雲台の写真', gamcheon:'甘川の写真', yeosu:'ロープウェイの写真', yeosunight:'麗水の夜の写真'};
export const dayButtons = () => ['4日目：KTXで慶州', '5日目：釜山', '6日目：バスで麗水', '7日目：KTXでソウル・帰国'].map((t, i) => `<button class="seg" type="button" data-act="fromDay" data-day="${i + 4}">${t}</button>`).join('');
export const choiceHTML = () => `<div class="mission"><em>NEXT</em>ここで帰国してもいいし、旅をつづけてもOK。慶州・釜山・麗水をまわって、7日目に帰ります。</div><button class="btn" type="button" data-act="goWeek">旅をつづける（4日目：KTXで慶州へ）</button>`;
/** the album of the week: the photos taken on the way, as a strip of prints */
export const albumHTML = (photos, esc) => { const k = Object.keys(PHOTO_NAMES).filter(x => photos[x]); return k.length ? `<div class="eyebrow">旅のアルバム</div><div><div class="wk-album">${k.map(x => `<figure><img src="${photos[x].url}" alt="${esc(PHOTO_NAMES[x])}"><figcaption>${esc(photos[x].caption)}</figcaption></figure>`).join('')}</div></div>` : ''; };
