// Driving the rental car on Jeju. A course is a road laid out piece by piece; the player steers inside the lane, uses two pedals, and
// chooses the way at each junction from what the Korean navigation says. Kept gentle on purpose: the car follows the bends, slows down
// by itself before a turn and waits there for the answer, and a wrong turn only leads back to the junction. Nobody can crash.
const G = 1.75, KMH = 3.6;   // middle of the right-hand lane from the middle of the road
const clamp = (v, a, b) => Math.min(b, Math.max(a, v)), D2R = Math.PI/180;

/** pieces → the middle line of the road, one point a metre: x, z, heading t (0 = -z, + = left), lane offset, auto = the car steers itself */
export function layRoad(pieces, start = [0, 0, 0]){
  let [x, z, t] = start; const P = [], marks = [], stubs = [], rings = [], cross = [];
  const put = (lane, auto) => P.push({x, z, t, lane, auto});
  const run = (len, deg, lane = () => G, auto = false, soft = false) => { const n = Math.max(1, Math.round(len)), step = len/n, th = deg*D2R, t0 = t; for(let i = 0; i < n; i++){ put(lane(i/n), auto); const u = (i + .5)/n, a = t0 + th*(soft ? (1 - Math.cos(u*Math.PI))/2 : u); x -= Math.sin(a)*step; z -= Math.cos(a)*step; t = t0 + th*(soft ? (1 - Math.cos((i + 1)/n*Math.PI))/2 : (i + 1)/n); } };
  const mark = o => { marks.push({s:P.length, ...o}); };
  for(const p of pieces){
    if(p.go) run(p.go, p.bend || 0, undefined, false, true);
    else if(p.cross){
      const c = {x:x - Math.sin(t)*9, z:z - Math.cos(t)*9, t}, s0 = P.length; mark({kind:'choose', ...p, answer:p.cross}); cross.push({...c, s0});
      if(p.cross === 'straight') run(18, 0, undefined, true); else run(9*Math.PI/2, p.cross === 'left' ? 90 : -90, undefined, true);
      cross.at(-1).s1 = P.length;
      const turn = {left:Math.PI/2, right:-Math.PI/2, straight:0}; for(const a of p.arms) if(a !== p.cross){ const q = t0 => ({x:c.x - Math.sin(t0)*9, z:c.z - Math.cos(t0)*9, t:t0}); stubs.push(q(c.t + turn[a])); }
    }else if(p.ring){
      const s0 = P.length, c = {x:x - Math.sin(t)*(10*Math.sin(64.3*D2R) + 13*Math.sin(64.3*D2R)), z:z - Math.cos(t)*(23*Math.sin(64.3*D2R)), t};
      mark({kind:'choose', ...p, answer:'2', arms:['1', '2', '3']}); rings.push(c);
      run(10*64.3*D2R, -64.3, u => G*(1 - u), true); run(13*128.6*D2R, 128.6, () => 0, true); run(10*64.3*D2R, -64.3, u => G*u, true);
      rings.at(-1).s0 = s0; rings.at(-1).s1 = P.length; for(const e of [Math.PI/2, -Math.PI/2]){ const a = c.t + e; stubs.push({x:c.x - Math.sin(a)*13, z:c.z - Math.cos(a)*13, t:a}); }
    }else mark(p);
  }
  put(G, false); return {P, marks, stubs, rings, cross, len:P.length - 1};
}
/** where s metres along the road is, `off` metres to the right of its middle */
export function at(R, s, off = 0, out = {}){
  const i = clamp(Math.floor(s), 0, R.P.length - 2), f = clamp(s - i, 0, 1), a = R.P[i], b = R.P[i + 1]; let d = b.t - a.t; d = Math.atan2(Math.sin(d), Math.cos(d));
  out.t = a.t + d*f; out.x = a.x + (b.x - a.x)*f + Math.cos(out.t)*off; out.z = a.z + (b.z - a.z)*f - Math.sin(out.t)*off; out.lane = a.lane + (b.lane - a.lane)*f; out.auto = a.auto; out.k = d; return out;
}

/** one step of the car: speed (m/s), side = metres away from the middle of the lane. Pure, so that it can be tested. */
export function drive(c, dt, {gas, brake, steer, limit = 99, hold = Infinity, bend = 0, auto = false, easy = false}){
  const room = hold - c.s, safe = room < 300 ? Math.sqrt(Math.max(0, 2*3.2*(room - .5))) : 99, top = Math.min(62/KMH, limit, auto ? 24/KMH : 99);
  let a = brake ? -8 : gas || easy ? 4.2*(1 - c.v/(66/KMH)) : -1.1; if(c.v > Math.min(top, safe)) a = Math.min(a, -(c.v - Math.min(top, safe))*4 - 1.5);
  const v = clamp(c.v + a*dt, 0, 62/KMH), s = Math.min(c.s + v*dt, Math.max(c.s, hold - .4));
  let side = c.side; const k = Math.min(1, v/9);
  if(auto || easy) side += -side*Math.min(1, dt*2.5); else side += (steer*3 + clamp(bend*v*v*.16, -1.1, 1.1) - side*.22)*k*dt;
  return {s, v:room <= .5 ? 0 : v, side:clamp(side, -2.7, 1.9), edge:side > 1.3 ? 'right' : side < -1.5 ? 'left' : ''};
}

const CSS = `.drv{position:absolute;inset:0;z-index:2;pointer-events:none;font-family:var(--f-ko),sans-serif}.drv button{pointer-events:auto;font:inherit;border:0;cursor:pointer;touch-action:none;-webkit-user-select:none;user-select:none}
.drv-nav{position:absolute;left:12px;right:62px;top:calc(env(safe-area-inset-top,0px) + 168px);display:flex;justify-content:center}.drv-nav>div{pointer-events:auto;background:rgba(12,42,64,.93);color:#fff;border-radius:16px;padding:9px 10px 9px 15px;display:grid;grid-template-columns:minmax(0,1fr) auto auto;gap:4px 8px;align-items:center;max-width:400px;box-shadow:0 6px 18px rgba(0,0,0,.25)}
.drv-nav b{font-size:17px;line-height:1.35}.drv-nav small{grid-column:1/-1;font-size:12.5px;color:#bfe3ff}.drv-nav button{min-width:44px;min-height:44px;border-radius:12px;background:rgba(255,255,255,.16);color:#fff;font-size:12px;font-weight:800;padding:0 8px}
.drv-ask{position:absolute;left:12px;right:12px;bottom:calc(env(safe-area-inset-bottom,0px) + 188px);display:flex;gap:8px;justify-content:center}.drv-ask button{flex:1 1 0;max-width:124px;min-height:62px;border-radius:16px;background:#fff;color:#1b2230;font-weight:800;font-size:13px;box-shadow:0 5px 14px rgba(0,0,0,.28)}.drv-ask i{display:block;font-style:normal;font-size:23px;line-height:1.1;color:#1364b8}
.drv-wheel{position:absolute;left:16px;bottom:calc(env(safe-area-inset-bottom,0px) + 22px);width:136px;height:136px;border-radius:50%;pointer-events:auto;touch-action:none;background:rgba(12,16,22,.28)}.drv-wheel svg{width:100%;height:100%;display:block}
.drv-ped{position:absolute;right:14px;bottom:calc(env(safe-area-inset-bottom,0px) + 22px);display:flex;gap:10px;align-items:flex-end}.drv-ped button{width:74px;height:92px;border-radius:16px;background:rgba(28,33,41,.9);color:#fff;font-size:12px;font-weight:800;border-bottom:6px solid #0b0e13}.drv-ped button.gas{height:128px;background:rgba(24,92,64,.93)}.drv-ped button.on{transform:translateY(5px);border-bottom-width:1px;filter:brightness(1.25)}
.drv-spd{position:absolute;right:14px;bottom:calc(env(safe-area-inset-bottom,0px) + 158px);text-align:right;color:#fff;text-shadow:0 1px 5px rgba(0,0,0,.75);font-size:12px;font-weight:800;display:flex;gap:8px;align-items:center}.drv-spd b{font-size:26px;font-variant-numeric:tabular-nums}.drv-spd u{text-decoration:none;text-shadow:none;width:38px;height:38px;border-radius:50%;border:4px solid #d8232a;background:#fff;color:#111;display:grid;place-items:center;font-size:15px}
.drv-easy{position:absolute;left:16px;bottom:calc(env(safe-area-inset-bottom,0px) + 166px);min-height:44px;padding:0 14px;border-radius:22px;background:rgba(28,33,41,.82);color:#fff;font-size:12.5px;font-weight:800}.drv-easy[aria-pressed=true]{background:#ffc629;color:#1b2230}.drv.ask .drv-spd,.drv.ask .drv-easy{display:none}.drv[hidden],.drv [hidden]{display:none!important}.shooting .drv{display:none}
@media (max-height:620px){.drv-nav{top:calc(env(safe-area-inset-top,0px) + 118px)}.drv-wheel{width:108px;height:108px}.drv-ped button{height:70px}.drv-ped button.gas{height:96px}.drv-ask{bottom:calc(env(safe-area-inset-bottom,0px) + 140px)}.drv-ask button{min-height:52px}}`;
const WAYS = {left:['←', '左折'], straight:['↑', 'まっすぐ'], right:['→', '右折'], 1:['1', '1番目の出口'], 2:['2', '2番目の出口'], 3:['3', '3番目の出口']};

/** the car on a course. o: {road, L, onEnd, lines…}; the scene calls tick(dt) and leave() */
export function makeDrive(K, L, o){
  const {S, V, player, cam, say, toast, fail, tone, beepOK, learn, esc, refreshHUD} = K, R = o.road, app = document.getElementById('app'), pos = {}, eye = {};
  if(!document.getElementById('drvCss')){ const c = document.createElement('style'); c.id = 'drvCss'; c.textContent = CSS; document.head.appendChild(c); }
  const ui = document.createElement('div'); ui.className = 'drv'; ui.innerHTML = `<div class="drv-nav" hidden><div><b lang="ko"></b><button type="button" data-d="again" aria-label="もう一度聞く">▶</button><button type="button" data-d="ja">ヒント</button><small hidden></small></div></div><div class="drv-ask" role="group" aria-label="どちらへ行く？" hidden></div>
    <div class="drv-wheel" role="slider" aria-label="ハンドル" aria-valuemin="-100" aria-valuemax="100" aria-valuenow="0" tabindex="0"><svg viewBox="0 0 100 100" aria-hidden="true"><g fill="none" stroke="#f4f5f6" stroke-width="9"><circle cx="50" cy="50" r="41"/><path d="M10 47h28M62 47h28M50 60v30"/></g><circle cx="50" cy="50" r="14" fill="#f4f5f6"/></svg></div>
    <button type="button" class="drv-easy" data-d="easy" aria-pressed="false">おまかせ運転</button><div class="drv-spd"><u hidden></u><span><b>0</b><br>km/h</span></div><div class="drv-ped"><button type="button" class="brake">ブレーキ</button><button type="button" class="gas">アクセル</button></div>`;
  app.appendChild(ui);
  const q = s => ui.querySelector(s), nav = q('.drv-nav'), ask = q('.drv-ask'), wheel = q('.drv-wheel'), svg = q('.drv-wheel svg'), spd = q('.drv-spd b'), lim = q('.drv-spd u'), held = {gas:false, brake:false};
  const st = {s:o.from || 6, v:0, side:0, edge:'', mi:0, asked:null, way:null, steer:0, turn:0, easy:!!S.dt.easyDrive, line:null, over:0, warned:0, done:false, wrong:0};
  while(R.marks[st.mi] && R.marks[st.mi].s < st.s) st.mi++;
  const pedal = (name, el) => { const on = v => e => { if(v) e.preventDefault(); held[name] = v; el.classList.toggle('on', v); }; el.addEventListener('pointerdown', on(true)); for(const k of ['pointerup', 'pointercancel', 'pointerleave', 'lostpointercapture']) el.addEventListener(k, on(false)); el.addEventListener('contextmenu', e => e.preventDefault()); }; pedal('gas', q('.gas')); pedal('brake', q('.brake'));
  let grab = null; const angle = e => { const b = wheel.getBoundingClientRect(); return Math.atan2(e.clientX - b.x - b.width/2, -(e.clientY - b.y - b.height/2)); };
  wheel.addEventListener('pointerdown', e => { e.preventDefault(); grab = {id:e.pointerId, x:e.clientX, a:angle(e)}; try{ wheel.setPointerCapture(e.pointerId); }catch(_){ /* a pointer that is already gone */ } });
  wheel.addEventListener('pointermove', e => { if(!grab || grab.id !== e.pointerId) return; st.steer = clamp((e.clientX - grab.x)/48, -1, 1); }); for(const k of ['pointerup', 'pointercancel', 'lostpointercapture']) wheel.addEventListener(k, () => { grab = null; st.steer = 0; });
  const keys = new Set(), kd = e => { if(!S.ui && /^(Arrow|[wasdWASD]$)/.test(e.key)){ keys.add(e.key.toLowerCase().replace('arrow', '')); e.preventDefault(); } }, ku = e => keys.delete(e.key.toLowerCase().replace('arrow', '')), kb = () => { keys.clear(); held.gas = held.brake = false; }; addEventListener('keydown', kd); addEventListener('keyup', ku); addEventListener('blur', kb);
  const key = (...k) => k.some(x => keys.has(x));

  q('.drv-easy').setAttribute('aria-pressed', st.easy);
  function speak(line, quiet){ st.line = line; nav.hidden = false; nav.querySelector('b').textContent = line.ko; const j = nav.querySelector('small'); j.hidden = true; j.textContent = line.ja; learn(line); if(!quiet) say(line.ko); clearTimeout(st.navT); if(!st.asked) st.navT = setTimeout(() => { if(!st.asked) nav.hidden = true; }, 5200); }
  function question(m){ st.asked = m; st.way = null; speak(L(m.say)); ask.innerHTML = m.arms.map(a => `<button type="button" data-w="${a}"><i>${WAYS[a][0]}</i>${WAYS[a][1]}</button>`).join(''); ask.hidden = false; ui.classList.add('ask'); }
  function closeAsk(){ ask.hidden = true; ui.classList.remove('ask'); st.navT = setTimeout(() => { if(!st.asked) nav.hidden = true; }, 2500); }
  ui.addEventListener('click', e => { const b = e.target.closest('button'); if(!b || S.ui) return; if(b.dataset.d === 'again') say(st.line.ko, true); else if(b.dataset.d === 'ja'){ nav.querySelector('small').hidden = false; }
    else if(b.dataset.d === 'easy'){ st.easy = S.dt.easyDrive = !st.easy; b.setAttribute('aria-pressed', st.easy); toast(st.easy ? 'おまかせ運転' : 'じぶんで運転', st.easy ? 'ハンドルとスピードはおまかせ。ナビを聞いて方向をえらぼう' : 'アクセルとハンドルで運転しよう', 2200); }
    else if(b.dataset.w){ st.way = b.dataset.w; tone([900, 0, 900], 'square', .03, .05); closeAsk(); } });
  function back(m){   // the wrong way: a few metres into the other road, then the navigation finds the way back
    st.wrong++; S.ui = 'loading'; K.fade(true); setTimeout(() => { if(st.done) return; Object.assign(st, {s:Math.max(0, m.s - 46), v:0, side:0, way:null, asked:null}); K.fade(false); const again = () => { S.ui = null; refreshHUD(); speak(L('경로를 다시 탐색합니다.')); setTimeout(() => { if(!st.done && !st.asked) question(m); }, 2300); };
      if(!S.fails.includes(m.miss || 'jejTurn')) fail(m.miss || 'jejTurn', again); else { S.mistakes++; toast('경로를 다시 탐색합니다.', 'ちがう道だった。もう一度よく聞こう', 2600); again(); } }, 650);
  }
  function tick(dt){
    ui.hidden = !!S.ui || st.done || cam.mode === 'intro'; const m = R.marks[st.mi], sl = st.limit;
    if(!S.ui && !st.done && cam.mode !== 'intro'){
      const steer = clamp(st.steer + (key('right', 'd') ? 1 : 0) - (key('left', 'a') ? 1 : 0), -1, 1); at(R, st.s, 0, pos);
      const hold = m && m.kind === 'choose' && !st.way ? m.s : R.len - 3; Object.assign(st, drive(st, dt, {gas:held.gas || key('up', 'w'), brake:held.brake || key('down', 's'), steer, hold, bend:pos.k, auto:pos.auto || (m && m.s - st.s < 9), limit:st.easy && sl ? sl/KMH : 99, easy:st.easy}));
      st.turn += (steer - st.turn)*Math.min(1, dt*9); svg.style.transform = `rotate(${st.turn*95 - (pos.k || 0)*700}deg)`; wheel.setAttribute('aria-valuenow', Math.round(st.turn*100));
      const kmh = Math.round(st.v*KMH); if(kmh !== st.kmh){ st.kmh = kmh; spd.textContent = kmh; }
      if(st.edge && clockNow() - st.warned > 6000){ st.warned = clockNow(); toast(st.edge === 'left' ? '黄色い線はこえないで' : '道のはしに寄りすぎ', st.edge === 'left' ? '韓国は右がわ通行。対向車は左を走ってきます' : 'ハンドルを少し左へ', 2000); }
      if(st.edge === 'right') st.v = Math.min(st.v, 30/KMH);
      if(m){ if(m.kind === 'choose'){ if(!st.asked && m.s - st.s < (m.ahead || 85)) question(m); if(st.way && st.s >= m.s - 1.5){ if(st.way === m.answer){ st.mi++; st.asked = null; st.way = null; beepOK(); S.dt.jejTurns = (S.dt.jejTurns || 0) + 1; } else back(m); } }
        else if(st.s >= m.s){ st.mi++; if(m.kind === 'say') speak(L(m.say)); else if(m.kind === 'limit'){ st.limit = m.v; lim.hidden = !m.v; lim.textContent = m.v || ''; st.over = 0; } else if(m.kind === 'run') m.run(st); } }
      if(sl && st.v*KMH > sl + 9){ st.over += dt; if(st.over > 1.6){ st.over = -9; st.v = sl/KMH; tone([1500, 2100], 'square', .05, .06); fail('jejSpeed', () => { S.ui = null; refreshHUD(); }); } } else st.over = Math.max(0, st.over - dt);
      if(st.s >= R.len - 4 && st.v < .6){ st.done = true; ui.hidden = true; o.onEnd(); }
    }
    at(R, st.s, 0, pos); at(R, st.s, pos.lane + st.side, pos);
    const lean = st.turn*.12*Math.min(1, st.v/8), g = o.car; g.position.set(pos.x, 0, pos.z); g.rotation.y = pos.t + Math.PI/2 - lean; if(!S.ui) g.userData.roll(st.v*dt);
    player.position.set(pos.x, 0, pos.z); player.userData.pose = 'sit';
    /* behind the car, a little to its left, looking down the road */
    const fx = -Math.sin(pos.t), fz = -Math.cos(pos.t); at(R, st.s + 13, pos.lane*.8, eye); g.visible = cam.mode !== 'first';
    if(K.shooting()){ st.snap = true; cam.fixed = null; return; }
    const top = cam.mode === 'top', first = cam.mode === 'first', want = first ? V(pos.x + fx*.1, 1.38, pos.z + fz*.1) : V(pos.x - fx*(top ? 11 : 6.6), top ? 9 : 2.75, pos.z - fz*(top ? 11 : 6.6)), look = V(eye.x, first ? 1.2 : .9, eye.z);
    if(!st.cam || st.snap || Math.hypot(st.cam.pos.x - want.x, st.cam.pos.z - want.z) > 25) st.cam = {pos:want, look}; st.snap = false;
    st.cam.pos.lerp(want, 1 - Math.exp(-dt*(first ? 30 : 7))); st.cam.look.lerp(look, 1 - Math.exp(-dt*6)); if(cam.mode !== 'intro') cam.fixed = st.cam;
  }
  const clockNow = () => performance.now();
  return {st, tick, speak, ui, road:R, skip(){ st.s = Math.max(st.s, (R.marks.slice(st.mi).find(m => m.kind === 'choose')?.s ?? R.len) - 70); }, leave(){ st.done = true; clearTimeout(st.navT); ui.remove(); cam.fixed = null; removeEventListener('keydown', kd); removeEventListener('keyup', ku); removeEventListener('blur', kb); }};
}
