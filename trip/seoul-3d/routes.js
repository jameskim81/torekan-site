// The line maps shown before the questions about which train to take (トレ韓's tripRouteMap flag, ?map=1).
// Someone who has never been to Seoul cannot know the line numbers, so every answer can be read off the map. Real lines and station order;
// '…' = stations left out. Nothing here is read aloud.
const COL = {1:'#0052a4', 2:'#00a84d', 3:'#ef7c1c', 4:'#00a5de', 7:'#747f00'};
const JA = {
  '서울역':'ソウル駅', '회현':'会賢', '명동':'明洞', '충무로':'忠武路', '동대문역사문화공원':'東大門歴史文化公園', '시청':'市庁', '을지로4가':'乙支路4街', '신당':'新堂', '왕십리':'往十里',
  '뚝섬':'纛島', '성수':'聖水', '건대입구':'建大入口', '어린이대공원':'子ども大公園', '자양':'紫陽', '청담':'清潭', '경복궁':'景福宮', '종로3가':'鍾路3街', '을지로3가':'乙支路3街',
  '약수':'薬水', '교대':'教大', '종로5가':'鍾路5街', '동대문':'東大門', '청량리':'清凉里', '당산':'堂山', '합정':'合井', '홍대입구':'弘大入口', '신촌':'新村'
};
/* lines: [number, stations from top to bottom]; goal/goalJa: where to get off and what is there; steps: where you are now + how to read the map */
export const ROUTES = {
  toSeongsu:{goal:'성수', goalJa:'聖水', lines:[[4, ['서울역', '회현', '명동', '충무로', '동대문역사문화공원']], [2, ['시청', '…', '을지로4가', '동대문역사문화공원', '신당', '…', '왕십리', '…', '뚝섬', '성수']]], steps:[
    {now:'명동', how:'ゴールの聖水は緑の2号線。まず4号線で、2号線と交わる駅のほうへ進もう。'},
    {now:'명동', how:'4号線と2号線の両方にある駅（⇄）が乗り換え駅。'},
    {now:'동대문역사문화공원', how:'2号線の地図で、聖水はいまの駅の上？ 下？ その方向の駅名をさがそう。'},
    {now:'왕십리', how:'電車は下へ進んでいるよ。🏁の駅で降りよう。'}]},
  toHangang:{goal:'자양', goalJa:'漢江公園', lines:[[2, ['왕십리', '…', '뚝섬', '성수', '건대입구']], [7, ['어린이대공원', '건대입구', '자양', '청담']]], steps:[
    {now:'성수', how:'公園の名前は「トゥクソム」だけど、最寄りは同じ名前の駅ではないよ。🏁の駅と、その線の番号を見よう。'},
    {now:'성수', how:'2号線と7号線の両方にある駅（⇄）が乗り換え駅。'},
    {now:'건대입구', how:'7号線の地図で、🏁はいまの駅の上？ 下？ その方向の駅名をさがそう。'}]},
  toGyeongbok:{goal:'경복궁', goalJa:'景福宮', lines:[[4, ['서울역', '회현', '명동', '충무로']], [3, ['경복궁', '…', '종로3가', '을지로3가', '충무로', '…', '약수', '…', '교대']]], steps:[
    {now:'명동', how:'🏁の景福宮は、どの色の線にある？ 線の番号を見よう。'},
    {now:'명동', how:'4号線と3号線の両方にある駅（⇄）が乗り換え駅。'},
    {now:'충무로', how:'3号線の地図で、🏁はいまの駅の上？ 下？ その方向の駅名をさがそう。'}]},
  toGwangjang:{goal:'종로5가', goalJa:'広蔵市場', lines:[[1, ['서울역', '시청', '…', '종로3가', '종로5가', '동대문', '…', '청량리']], [3, ['경복궁', '…', '종로3가', '을지로3가', '충무로']]], steps:[
    {now:'종로3가', how:'いまの駅には2つの線が通っているよ。🏁があるのはどっちの線？'},
    {now:'종로3가', how:'1号線の地図で、🏁はいまの駅の上？ 下？ その方向の駅名をさがそう。'},
    {now:'종로5가', how:'駅を出る前に、出口の案内板で行き先の番号をさがそう。', exits:[['8', '광장시장', '広蔵市場']]}]},
  toNamsan:{goal:'명동', goalJa:'ケーブルカー', lines:[[2, ['당산', '합정', '홍대입구', '신촌', '…', '시청', '…', '동대문역사문화공원']], [4, ['명동', '충무로', '동대문역사문화공원']]], steps:[
    {now:'홍대입구', how:'タワーは山の上で、地下鉄の駅はないよ。ふもとの明洞まで行って、ケーブルカーで上がろう。'},
    {now:'홍대입구', how:'🏁の明洞へは2号線で行って4号線に乗り換え。乗り換え駅（⇄）は、いまの駅の上？ 下？'}]}
};
const esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;'}[c]));

/** the map for one step; `ko` = show Korean only (韓国語だけモード) */
export function routeMapHTML(id, i, ko){
  const R = ROUTES[id], st = R && R.steps[i]; if(!st) return '';
  const how = ko ? '' : `<p class="rm-how">${esc(st.how)}</p>`;
  if(st.exits) return `${how}<div class="rm-exits">${st.exits.map(([n, k, j]) => `<div><b>${esc(n)}</b><span><span lang="ko">${esc(k)}</span>${ko ? '' : `<small>${esc(j)}</small>`}</span></div>`).join('')}</div>`;
  const all = R.lines.flatMap(l => l[1]);
  const row = name => {
    if(name === '…') return '<li class="gap" aria-hidden="true"></li>';
    const now = name === st.now, goal = name === R.goal, swap = all.filter(x => x === name).length > 1;
    const tag = now ? `<em class="now">${ko ? '●' : 'いま'}</em>` : goal ? `<em class="goal">🏁${ko ? '' : esc(R.goalJa === JA[name] ? 'ゴール' : R.goalJa)}</em>` : '';
    return `<li class="${now ? 'is-now ' : ''}${goal ? 'is-goal ' : ''}${swap ? 'is-swap' : ''}"><span lang="ko">${esc(name)}</span><div>${ko ? '' : `<small>${esc(JA[name])}</small>`}${swap ? '<i role="img" aria-label="乗り換え駅">⇄</i>' : ''}${tag}</div></li>`;
  };
  return `${how}<div class="rmap" role="group" aria-label="路線図">${R.lines.map(([n, s]) => `<div class="rm-line" style="--c:${COL[n]}"><b><span>${n}</span>${ko ? '호선' : '号線'}</b><ol>${s.map(row).join('')}</ol></div>`).join('')}</div>`;
}
export const stationsOf = id => new Set(ROUTES[id].lines.flatMap(l => l[1]).filter(x => x !== '…'));
export const stationJa = name => JA[name];
