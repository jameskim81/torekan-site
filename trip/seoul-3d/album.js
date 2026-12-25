// The photo album of the 3D trip (?album=1, flag tripAlbum): where a picture was taken, and keeping it. Read by the game and by the
// album page of the app (#/trip3d/album), which are on the same site. Pictures stay on this device (IndexedDB): they are far too big
// for the record that is synchronised, and nobody has asked to send them anywhere.
const P = (ko, ja, trip) => ({ko, ja, trip});
const S = 'ソウル', G = '慶州', B = '釜山', Y = '麗水', M = '移動';
/** scene → place name on the picture */
export const PLACES = {
  airport:P('인천국제공항', '仁川空港', S), arexGeneral:P('공항철도', '空港鉄道', M), arexExpress:P('공항철도 직통열차', '空港鉄道 直通列車', M), line4:P('지하철 4호선', '地下鉄4号線', M), bus:P('공항리무진', 'リムジンバス', M), taxi:P('서울 택시', 'ソウルのタクシー', M),
  seoul:P('서울역', 'ソウル駅', S), myeongdong:P('명동', '明洞', S), seongsu:P('성수', '聖水', S), hangang:P('한강공원', '漢江公園', S), gyeongbok:P('경복궁', '景福宮', S), bukchon:P('북촌 · 인사동', '北村・仁寺洞', S), gwangjang:P('광장시장', '広蔵市場', S), ddp:P('동대문 DDP', '東大門 DDP', S),
  hongdae:P('홍대', '弘大', S), namsan:P('남산 N서울타워', 'Nソウルタワー', S), jjimjil:P('찜질방', 'チムジルバン', S), depart:P('인천국제공항 출국장', '仁川空港 出発ロビー', S), room:P('내 방', 'わたしのへや', S),
  ktx:P('서울역 KTX', 'ソウル駅 KTX', S), ktxRide:P('KTX 경주행', '慶州行きのKTX', M), gyeongju:P('경주 대릉원 · 황리단길', '慶州 大陵苑・皇理団キル', G), wolji:P('경주 동궁과 월지', '慶州 東宮と月池', G),
  haeundae:P('부산 해운대', '釜山 海雲台', B), haeundaeRide:P('해운대 해변열차', '海雲台ビーチトレイン', B), jagalchi:P('부산 자갈치시장', '釜山 チャガルチ市場', B), gamcheon:P('부산 감천문화마을', '釜山 甘川文化村', B),
  wbus:P('고속버스터미널', '高速バスターミナル', M), wbusRide:P('여수행 고속버스', '麗水行きの高速バス', M), wbusStop:P('고속도로 휴게소', '高速道路の休憩所', M), yeosu:P('여수 해상케이블카', '麗水 海上ケーブルカー', Y), yeosunight:P('여수 밤바다', '麗水の夜の海', Y), back:P('여수엑스포역', '麗水EXPO駅', Y), backRide:P('KTX 서울행', 'ソウル行きのKTX', M),
  swTrain:P('지하철 1호선', '地下鉄1号線', '水原'), suwon:P('수원화성', '水原華城', '水原'), swNight:P('수원 행리단길', '水原 行理団キル', '水原'),
  gnTrain:P('KTX 강릉행', '江陵行きのKTX', '江陵'), gnStation:P('강릉역', '江陵駅', '江陵'), gnBeach:P('강릉 안목해변', '江陵 安木海辺', '江陵'), gnTofu:P('강릉 초당두부마을', '江陵 草堂豆腐村', '江陵'),
  jejGimpo:P('김포공항 국내선', '金浦空港 国内線', '済州'), jejPlane:P('제주행 비행기', '済州行きの飛行機', '済州'), jejRent:P('제주국제공항', '済州国際空港', '済州'), jejDrive1:P('제주 해안도로', '済州の海岸道路', '済州'), jejSea:P('제주 월정리', '済州 月汀里', '済州'), jejSeongsan:P('제주 성산일출봉', '済州 城山日出峰', '済州'), jejDrive2:P('제주 중산간도로', '済州の中山間', '済州'), jejFarm:P('제주 감귤밭', '済州のみかん畑', '済州'), jejSeogwipo:P('제주 서귀포', '済州 西帰浦', '済州'), jejDrive3:P('제주 서쪽 해안도로', '済州 西の海岸道路', '済州'), jejHyeopjae:P('제주 협재해변', '済州 挾才の海', '済州'), jejReturn:P('제주시', '済州市', '済州'),
  jjBus:P('전주 시내버스', '全州の町のバス', '全州'), jeonju:P('전주 한옥마을', '全州 韓屋村', '全州'), jjView:P('전주 오목대', '全州 梧木台', '全州'), jjBibim:P('전주 풍남문', '全州 豊南門', '全州'),
};
export const placeOf = id => PLACES[id] || P('한국', '韓国', S);
export const LIMIT = 200;

/* ---------- the store ---------- */
let open = null, seq = 0;
const memory = [];   // private browsing and the like: at least until the page is closed
const done = r => new Promise((yes, no) => { r.onsuccess = () => yes(r.result); r.onerror = () => no(r.error); });
function db(){
  return open ||= new Promise((yes, no) => {
    if(typeof indexedDB === 'undefined') return no(new Error('no indexedDB'));
    const r = indexedDB.open('torekan-trip-album', 1);
    r.onupgradeneeded = () => r.result.createObjectStore('shots', {keyPath:'id', autoIncrement:true});
    r.onsuccess = () => yes(r.result); r.onerror = () => no(r.error); r.onblocked = () => no(new Error('blocked'));
  }).catch(e => { open = null; throw e; });
}
/** a transaction that has really been written, not only accepted */
async function write(run){ const t = (await db()).transaction('shots', 'readwrite'), end = new Promise((yes, no) => { t.oncomplete = yes; t.onabort = t.onerror = () => no(t.error); }); const r = done(run(t.objectStore('shots'))); r.catch(() => {}); await end; return r; }
/** newest first; also what could only be kept until the page is closed */
export async function listShots(){
  let kept = []; try{ kept = await done((await db()).transaction('shots').objectStore('shots').getAll()); }catch(_){ /* no store on this device: the ones in memory remain */ }
  return [...kept, ...memory].sort((a, b) => a.at < b.at ? 1 : a.at > b.at ? -1 : 0);
}
/** keeps one picture. → 'kept', 'full' (nothing is thrown away to make room), or 'memory' (this device cannot keep it) */
export async function addShot(blob, {level, ko, ja, title, w = 0, h = 0, at = new Date().toISOString()}){
  const p = placeOf(level), shot = {at, level, ko:ko || p.ko, ja:ja || p.ja, title:title || '', trip:p.trip, w, h, blob};
  try{
    if((await done((await db()).transaction('shots').objectStore('shots').count())) >= LIMIT) return 'full';
    await write(s => s.add(shot)); return 'kept';
  }catch(_){ if(memory.length >= 20) return 'full'; memory.push({...shot, id:'m' + ++seq}); return 'memory'; }
}
export async function removeShot(id){
  const i = memory.findIndex(s => s.id === id); if(i >= 0){ memory.splice(i, 1); return; }
  await write(s => s.delete(id));
}

/* ---------- the picture to save or send: a white frame with the place and the day ---------- */
export const dayText = at => { const d = new Date(at); return `${d.getFullYear()}.${String(d.getMonth() + 1).padStart(2, '0')}.${String(d.getDate()).padStart(2, '0')}`; };
function image(blob){ return new Promise((yes, no) => { const i = new Image(), u = URL.createObjectURL(blob); i.onload = () => { URL.revokeObjectURL(u); yes(i); }; i.onerror = () => { URL.revokeObjectURL(u); no(new Error('image')); }; i.src = u; }); }
export async function framed(shot){
  const im = await image(shot.blob), W = 1080, pad = 54, pw = W - pad*2, ph = Math.round(pw*Math.min(1.6, Math.max(.56, im.height/im.width))), c = document.createElement('canvas'), g = c.getContext('2d');
  const font = '"Noto Sans KR","Noto Sans JP",system-ui,sans-serif', fit = (t, n, wt) => { do g.font = `${wt} ${n}px ${font}`; while(g.measureText(t).width > pw && --n > 18); };
  c.width = W; c.height = pad + ph + 236; g.fillStyle = '#ffffff'; g.fillRect(0, 0, c.width, c.height);
  const s = Math.max(pw/im.width, ph/im.height), sw = pw/s, sh = ph/s; g.drawImage(im, (im.width - sw)/2, (im.height - sh)/2, sw, sh, pad, pad, pw, ph);
  g.fillStyle = '#1b2230'; g.textAlign = 'center'; fit(shot.ko, 54, 800); g.fillText(shot.ko, W/2, pad + ph + 88); g.globalAlpha = .72; fit(shot.ja, 32, 600); g.fillText(shot.ja, W/2, pad + ph + 138); g.font = `600 26px ${font}`; g.fillText(`${dayText(shot.at)}  ·  トレ韓 torekan.net`, W/2, pad + ph + 188); g.globalAlpha = 1;
  return new Promise((yes, no) => c.toBlob(b => b ? yes(b) : no(new Error('canvas')), 'image/jpeg', .92));
}
/** the share sheet of the phone, or a download. → 'shared', 'saved' or 'closed' */
export async function shareShot(shot){
  const blob = await framed(shot), name = `torekan-${shot.level}-${shot.at.replace(/\D/g, '').slice(0, 14)}.jpg`, file = new File([blob], name, {type:'image/jpeg'});
  if(navigator.canShare && navigator.canShare({files:[file]})) try{ await navigator.share({files:[file], text:`${shot.ja} 📸 #トレ韓`}); return 'shared'; }catch(e){ if(e && e.name === 'AbortError') return 'closed'; /* not allowed here: download instead */ }
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); return 'saved';
}
