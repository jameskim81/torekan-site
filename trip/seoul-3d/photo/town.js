// Street fronts with real depth for the photo look: window reveals, sills, piers and cornices that catch the light, box signs with
// raised names, awnings, small signs floor by floor, tented food carts. Built around the same walls and places as the plain ones.
// The shop names are invented; what the player has to read stays the text the scene passes in.
export function townKit({THREE, add, box, PBR, std, glowC, canvasTex, persistTex, keepMats, mergeGeometries, KO, STEEL, DARK, root}){
  const M = {};
  const once = (k, make) => M[k] || (M[k] = make());
  const kept = m => { keepMats.add(m); return m; };
  const tex = (key, w, h, fn) => once(key, () => { const t = canvasTex(w, h, fn); t.anisotropy = 8; persistTex.add(t); return t; });
  const lit = (t, k) => { const m = new THREE.MeshBasicMaterial({map:t}); m.color.setScalar(k); return m; };
  const rep = t => { t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; };
  let seed = 7; const rnd = () => (seed = (seed*16807) % 2147483647) / 2147483647, pick = a => a[(rnd()*a.length) | 0];

  /* many boxes, one mesh: uv in metres so that the photographed surfaces keep their size */
  function batch(){
    const list = [];
    return {
      box(w, h, d, x, y, z, rx = 0){ const g = new THREE.BoxGeometry(w, h, d), uv = g.attributes.uv, L = [[d,h],[d,h],[w,d],[w,d],[w,h],[w,h]]; for(let i = 0; i < 24; i++) uv.setXY(i, uv.getX(i)*L[i >> 2][0], uv.getY(i)*L[i >> 2][1]); if(rx) g.rotateX(rx); g.translate(x, y, z); list.push(g); },
      geo(g){ list.push(g); },
      end(mat, parent, cast = true){ if(!list.length) return null; const g = mergeGeometries(list, false); for(const q of list) q.dispose(); const m = add(g, mat, 0, 0, 0, parent, cast); m.userData.noOcc = true; return m; }
    };
  }
  /* uv of a plane set to one cell of an atlas */
  const cell = (g, x, y, w, h) => { const uv = g.attributes.uv; for(let i = 0; i < uv.count; i++) uv.setXY(i, x + uv.getX(i)*w, 1 - y - h + uv.getY(i)*h); return g; };
  const fit = (g, text, size, max, font = 900) => { do g.font = `${font} ${size}px ${KO}`; while(g.measureText(text).width > max && --size > 8); return size; };

  /* ---------- signs ---------- */
  const TENANTS = [['라온네일', '2F', '#f4e9e4', '#7c4a4a'], ['온미피부과', '3F', '#ffffff', '#1f6f78'], ['카페 마루', '2F', '#2d241d', '#f1dcb4'], ['고운헤어', '3F', '#1c1d20', '#ffffff'], ['맑은안경', '2F', '#ffffff', '#1c3f8f'], ['하늘치과', '4F', '#e8f4f7', '#17617f'], ['약손마사지', '5F', '#5b2f24', '#ffe2b0'], ['별빛사진관', '3F', '#f6d64a', '#26231d'],
    ['두레한식', '2F', '#8c2f22', '#fff2dc'], ['소담찻집', '2F', '#eef0e4', '#4c6235'], ['나래여행사', '4F', '#ffffff', '#c23b3b'], ['솔의원', '5F', '#ffffff', '#2c7a48']];
  /* 4 × 3 cells of 256 × 256: a square box sign each */
  const tenantMat = () => once('tenantM', () => kept(lit(tex('tenant', 1024, 768, g => TENANTS.forEach(([name, fl, bg, fg], i) => {
    const x = (i % 4)*256, y = (i >> 2)*256; g.save(); g.translate(x, y); g.fillStyle = bg; g.fillRect(0, 0, 256, 256); const q = g.createLinearGradient(0, 0, 0, 256); q.addColorStop(0, 'rgba(255,255,255,.16)'); q.addColorStop(1, 'rgba(0,0,0,.16)'); g.fillStyle = q; g.fillRect(0, 0, 256, 256);
    g.fillStyle = fg; g.textAlign = 'center'; const [a, b] = name.includes(' ') ? name.split(' ') : name.length > 4 ? [name.slice(0, 2), name.slice(2)] : [name.slice(0, 2), name.slice(2)];
    fit(g, a, 84, 210); g.fillText(a, 128, 92); fit(g, b, 84, 210); g.fillText(b, 128, 174); g.fillRect(74, 200, 108, 3); g.font = `800 34px ${KO}`; g.fillText(fl, 128, 238); g.restore(); })), 1.05)));
  function tenantSign(g, i, x, y, z, s = .82){ // sticks out from the wall, its faces along the street
    const c = i % 12, u = (c % 4)/4, v = (c >> 2)/3;
    for(const k of [-1, 1]){ const p = add(cell(new THREE.PlaneGeometry(s, s), u + .004, v + .005, .242, .323), tenantMat(), x + k*.081, y, z + s/2 + .16, g); p.rotation.y = k*Math.PI/2; p.userData.noOcc = true; }
    const b = batch(); b.box(.16, s + .06, s + .06, x, y, z + s/2 + .16); b.box(.05, .05, .2, x, y + s*.3, z + .08); b.box(.05, .05, .2, x, y - s*.3, z + .08); b.end(std('#2a2d31', .45, .5), g);
  }
  /** the board over a shop: a metal tray, the name in raised letters with a soft halo on the panel */
  function boardTex(ko, sub, w, h, color){
    const W = 1024, H = Math.max(96, Math.round(W*h/w));
    return canvasTex(W, H, g => { const pale = new THREE.Color(color).getHSL({}).l > .62, q = g.createLinearGradient(0, 0, 0, H); q.addColorStop(0, color); q.addColorStop(1, '#' + new THREE.Color(color).multiplyScalar(.72).getHexString()); g.fillStyle = q; g.fillRect(0, 0, W, H);
      g.fillStyle = 'rgba(0,0,0,.09)'; for(let x = W/6; x < W; x += W/6) g.fillRect(x, 0, 2, H);
      const fs = fit(g, ko, Math.round(H*.66), W*(sub ? .56 : .9)), y = H*.5 + fs*.35, x0 = W*.035;
      g.shadowColor = pale ? 'rgba(0,0,0,.35)' : 'rgba(255,244,220,.9)'; g.shadowBlur = H*.13; g.fillStyle = pale ? '#22242a' : '#fffdf6'; g.fillText(ko, x0, y); g.shadowBlur = 0; g.fillText(ko, x0, y);
      if(sub){ const x1 = x0 + g.measureText(ko).width + H*.3; g.globalAlpha = .88; g.fillRect(x1 - H*.14, H*.28, 2, H*.44); fit(g, sub, Math.round(H*.25), W - x1 - x0, 700); g.fillText(sub, x1, H*.58); g.globalAlpha = 1; } });
  }
  function board(g, ko, sub, color, w, y, z, h = 1.0){
    const b = batch(); b.box(w, .07, .3, 0, y + h/2, z + .13); b.box(w, .07, .3, 0, y - h/2, z + .13); for(const s of [-1, 1]) b.box(.07, h, .3, s*(w/2 - .035), y, z + .13); b.box(w - .1, h, .14, 0, y, z + .05); b.end(std('#23262b', .38, .6), g);
    const p = add(new THREE.PlaneGeometry(w - .14, h - .07), lit(boardTex(ko, sub, w, h, color), 1.02), 0, y, z + .135, g); p.userData.noOcc = true;
    const l = add(box(w - .3, .025, .05), glowC('#fff0d2', 1.5), 0, y - h/2 - .045, z + .2, g); l.userData.noOcc = true;
  }

  /* ---------- awnings ---------- */
  const stripes = c => once('stripe' + c, () => kept(new THREE.MeshStandardMaterial({roughness:.86, side:THREE.DoubleSide, map:rep(tex('stripeT' + c, 256, 128, g => { g.fillStyle = '#f4efe4'; g.fillRect(0, 0, 256, 128); g.fillStyle = c; g.fillRect(0, 0, 128, 128); for(let i = 0; i < 260; i++){ g.fillStyle = `rgba(0,0,0,${.02 + (i % 5)*.008})`; g.fillRect((i*73) % 256, 0, 1, 128); } }))})));
  function awning(g, w, y, z, out, color){ // cloth that sags between the bars, with a scalloped front edge
    const n = Math.max(4, Math.round(w/.3)), m = 5, pos = [], uv = [], idx = [];
    for(let j = 0; j <= m; j++) for(let i = 0; i <= n; i++){ const t = j/m, sag = Math.sin(i/n*Math.PI*Math.round(w/1.5))**2*.03*Math.sin(t*Math.PI); pos.push((i/n - .5)*w, y - t*.52 - sag + Math.sin(t*Math.PI)*.05, z + t*out); uv.push(i/n*w/.6, t); }
    for(let i = 0; i <= n*4; i++) for(const e of [0, 1]){ const x = i/(n*4); pos.push((x - .5)*w, y - .52 - e*(.13 + .07*Math.abs(Math.sin(x*w/.3*Math.PI))), z + out + .004*e); uv.push(x*w/.6, e); }
    for(let j = 0; j < m; j++) for(let i = 0; i < n; i++){ const a = j*(n + 1) + i; idx.push(a, a + n + 1, a + 1, a + 1, a + n + 1, a + n + 2); }
    const o = (n + 1)*(m + 1); for(let i = 0; i < n*4; i++){ const a = o + i*2; idx.push(a, a + 1, a + 2, a + 2, a + 1, a + 3); }
    const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); geo.setIndex(idx); geo.computeVertexNormals();
    add(geo, stripes(color), 0, 0, 0, g, true).userData.noOcc = true;
    const b = batch(); b.box(w, .03, .03, 0, y - .53, z + out - .01); for(const s of [-1, 1]) b.box(.025, .025, out*1.06, s*(w/2 - .03), y - .29, z + out/2, .46); b.end(STEEL, g);
  }
  function canopy(g, w, y, z, out){ // a slim metal roof with a line of light
    const b = batch(); b.box(w, .1, out, 0, y, z + out/2); b.box(w, .16, .05, 0, y, z + out); for(let x = -w/2 + .4; x < w/2; x += 2.2) b.box(.03, .03, out*1.2, x, y + .32, z + out/2, .5); b.end(std('#2b2e33', .35, .7), g);
    for(let x = -w/2 + .7; x < w/2 - .3; x += 1.4){ const l = add(new THREE.CylinderGeometry(.06, .06, .02, 12), glowC('#fff1d8', 2), x, y - .06, z + out*.6, g); l.userData.noOcc = true; }
  }

  /* ---------- the wall ---------- */
  /** depth for a front of `building`: windows sit where its picture has them */
  function relief(g, {w, h, d, style, shop, shopColor = '#2b2e33', sub, i = 0}){
    seed = 101 + i*977; rnd();
    const z = d/2, shopH = shop ? 4.2 : 0, fh = style === 'apt' ? 2.8 : 3.4, nF = Math.max(1, Math.floor((h - shopH)/fh)), cols = Math.max(2, Math.round(w/(style === 'apt' ? 3.2 : 2.2))), cw = w/cols, cur = style === 'glass';
    const stone = batch(), frame = batch(), trim = cur ? std('#c3c9ce', .3, .75) : style === 'brick' ? PBR('concrete', 2, {color:'#e6ded0'}) : PBR('concrete', 2, {color:pick(['#e9e4da', '#dcd8d0', '#f0ece4'])});
    if(cur){
      for(let c = 0; c <= cols; c++) stone.box(.07, h - shopH - .1, c % 2 ? .16 : .28, Math.min(w/2 - .035, Math.max(-w/2 + .035, -w/2 + c*cw)), (h + shopH)/2, z + .07);
      for(let f = 0; f <= nF; f++) stone.box(w, .13, .14, 0, Math.min(h - .1, shopH + f*fh + .02), z + .05);
    }else{
      const deep = i % 2, ww = cw*.7, hh = fh*.56;
      for(let f = 0; f < nF; f++){
        const y = shopH + f*fh + fh*.24;
        for(let c = 0; c < cols; c++){ const x = -w/2 + (c + .5)*cw;
          stone.box(ww + .3, .1, .3, x, y - .09, z + .12); stone.box(ww + .22, .12, .2, x, y + hh + .08, z + .08); for(const s of [-1, 1]) stone.box(.11, hh, .2, x + s*(ww/2 + .07), y + hh/2, z + .08);
          frame.box(.05, hh, .06, x, y + hh/2, z + .02); if(f % 2) frame.box(ww, .045, .06, x, y + hh*.68, z + .02);
        }
        stone.box(w + .06, .14, .16, 0, shopH + f*fh + .02, z + .06);
      }
      if(deep) for(let c = 0; c <= cols; c++) stone.box(.26, h - shopH, .22, Math.min(w/2 - .13, Math.max(-w/2 + .13, -w/2 + c*cw)), (h + shopH)/2, z + .1);
    }
    /* the top: a cornice in steps, a rail behind it */
    stone.box(w + .3, .16, .5, 0, h - .05, z + .14); stone.box(w + .16, .22, .34, 0, h - .24, z + .1); stone.box(w + .2, .1, .34, 0, h + .52, z - .1);
    stone.end(trim, g); frame.end(std('#33373d', .4, .5), g);
    /* what gathers on a real wall: outdoor units on brackets, a drainpipe, cables */
    const white = batch(), dark = batch();
    for(let f = 1; f < nF; f++) if(!cur && rnd() < .5){ const c = (rnd()*cols) | 0, x = -w/2 + c*cw + cw, y = shopH + f*fh + .5; if(Math.abs(x) > w/2 - .6) continue; white.box(.82, .58, .32, x, y, z + .4); dark.box(.5, .46, .02, x - .1, y, z + .57); for(const s of [-1, 1]) dark.box(.04, .04, .5, x + s*.3, y - .31, z + .3); dark.box(.04, 1, .04, x + .44, y - .5, z + .26); }
    dark.box(.09, h - shopH - .4, .09, w/2 - .16, (h + shopH)/2, z + .3); for(let y = shopH + 1; y < h; y += 2.4) dark.box(.15, .05, .16, w/2 - .16, y, z + .27);
    white.end(std('#e6e8e6', .5, .1), g); dark.end(DARK, g);
    if(!shop) return;
    const tenants = !/BUSAN|OCEAN|HAEUNDAE|BEACH|COFFEE|SEA|24H|TERRACE/.test(sub || '');
    const pier = batch(); for(const s of [-1, 1]){ pier.box(.42, 2.92, .24, s*(w/2 - .21), 1.46, z + .06); pier.box(.5, .3, .3, s*(w/2 - .25), .15, z + .07); } pier.box(w, .12, .3, 0, 4.24, z + .12); pier.end(PBR('granite', 2.4, {color:i % 2 ? '#ddd6cb' : '#8d8a88'}), g, true);
    board(g, shop, sub, shopColor, w - .1, 3.62, z + .06, 1.02);
    if(i % 3 === 1) canopy(g, w*.94, 3.02, z + .1, .7); else awning(g, w*.92, 3.14, z + .1, .95, shopColor);
    /* one tenant a floor, all along one edge of the building as the tidied-up street has them */
    const n = tenants ? Math.min(3, nF) : 0; for(let k = 0; k < n; k++) tenantSign(g, i*3 + k, -w/2 + .5, 5.2 + k*1.15, z + .1);
  }

  /** a wall screen with a cosmetics film still on it */
  function screen(g, w, h, y, z, i = 0){
    const t = canvasTex(512, Math.round(512*h/w), (c, W, H) => { const P = [['#f6c9d3', '#fff5f2', '#d8587f', '빛나는 피부', 'GLOW'], ['#bfe3dc', '#f3fbf7', '#2b8a7e', '촉촉한 하루', 'MOIST']][i % 2], q = c.createLinearGradient(0, 0, W, H); q.addColorStop(0, P[0]); q.addColorStop(1, P[1]); c.fillStyle = q; c.fillRect(0, 0, W, H);
      for(let k = 0; k < 26; k++){ const x = (k*197) % W, y0 = (k*331) % H, r = 6 + (k*37) % 34, b = c.createRadialGradient(x - r*.3, y0 - r*.3, 1, x, y0, r); b.addColorStop(0, 'rgba(255,255,255,.95)'); b.addColorStop(.7, 'rgba(255,255,255,.2)'); b.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = b; c.beginPath(); c.arc(x, y0, r, 0, 7); c.fill(); }
      const bx = W*.5, by = H*.9, bw = W*.34, bh = H*.46, s = c.createLinearGradient(bx - bw/2, 0, bx + bw/2, 0); s.addColorStop(0, P[2]); s.addColorStop(.25, '#ffffff'); s.addColorStop(.45, P[2]); s.addColorStop(1, '#3a2630'); c.fillStyle = 'rgba(0,0,0,.16)'; c.beginPath(); c.ellipse(bx, by, bw*.8, H*.02, 0, 0, 7); c.fill(); c.fillStyle = s; c.beginPath(); c.roundRect(bx - bw/2, by - bh, bw, bh, 26); c.fill();
      const m = c.createLinearGradient(bx - bw/4, 0, bx + bw/4, 0); m.addColorStop(0, '#8e7a4c'); m.addColorStop(.35, '#fff4cf'); m.addColorStop(1, '#8a7038'); c.fillStyle = m; c.fillRect(bx - bw*.24, by - bh - H*.1, bw*.48, H*.105); c.fillStyle = 'rgba(255,255,255,.92)'; c.fillRect(bx - bw*.34, by - bh*.62, bw*.68, bh*.3); c.fillStyle = P[2]; c.textAlign = 'center'; c.font = `800 ${bw*.17 | 0}px ${KO}`; c.fillText(P[4], bx, by - bh*.44);
      c.font = `900 ${W*.135 | 0}px ${KO}`; c.fillText(P[3], W/2, H*.17); });
    const b = batch(); b.box(w + .3, h + .3, .3, 0, y, z + .3); b.end(std('#17191c', .5, .4), g); const p = add(new THREE.PlaneGeometry(w, h), lit(t, 1.15), 0, y, z + .47, g); p.userData.noOcc = true;
  }

  /* ---------- a food cart ---------- */
  /** 1.5 m square like the plain cart, food plate at 1.04 m; customers stand at x ±, the cook behind (−z) */
  function cart(g, name, price, color, pay){
    const steel = batch(), dark = batch(), wood = batch();
    steel.box(1.5, .06, 1.5, 0, 1.02, 0); steel.box(1.56, .035, .05, 0, 1.06, .77); for(const s of [-1, 1]) steel.box(.05, .035, 1.56, s*.77, 1.06, 0);
    for(const sx of [-.71, .71]) for(const sz of [-.71, .71]) steel.box(.04, 1.4, .04, sx, 1.72, sz);
    for(const s of [-1, 1]){ steel.box(1.44, .03, .03, 0, 2.38, s*.71); steel.box(.03, .03, 1.44, s*.71, 2.38, 0); }
    steel.box(1.5, .02, .3, 0, 1.36, -.52); steel.end(STEEL, g);
    dark.box(1.42, .16, 1.42, 0, .1, 0); for(const sx of [-.58, .58]) for(const sz of [-.62, .62]){ const c = new THREE.CylinderGeometry(.1, .1, .07, 14); c.rotateZ(Math.PI/2); c.translate(sx, .1, sz); dark.geo(c); } dark.end(DARK, g);
    /* printed skirt round the body */
    const skirt = canvasTex(1024, 640, (c, W, H) => { const q = c.createLinearGradient(0, 0, 0, H); q.addColorStop(0, color); q.addColorStop(1, '#' + new THREE.Color(color).multiplyScalar(.55).getHexString()); c.fillStyle = q; c.fillRect(0, 0, W, H); c.fillStyle = 'rgba(255,255,255,.1)'; for(let k = 0; k < 9; k++){ c.beginPath(); c.moveTo(k*140 - 60, 0); c.lineTo(k*140 + 10, 0); c.lineTo(k*140 - 90, H); c.lineTo(k*140 - 160, H); c.fill(); }
      c.textAlign = 'center'; c.fillStyle = '#fffaf0'; fit(c, name, 200, W*.86); c.shadowColor = 'rgba(0,0,0,.4)'; c.shadowBlur = 14; c.fillText(name, W/2, H*.44); c.shadowBlur = 0; c.fillStyle = '#ffe27a'; c.font = `900 104px ${KO}`; c.fillText(price, W/2, H*.68); if(!pay) return; c.fillStyle = 'rgba(0,0,0,.34)'; c.beginPath(); c.roundRect(W*.2, H*.76, W*.6, 88, 44); c.fill(); c.fillStyle = pay === 'cash' ? '#ffe9a8' : '#cdf7d8'; c.font = `800 50px ${KO}`; c.fillText(pay === 'cash' ? '현금만 · 現金のみ' : '카드 가능 · カードOK', W/2, H*.76 + 62); });
    const sm = new THREE.MeshStandardMaterial({map:skirt, roughness:.5});
    for(let k = 0; k < 4; k++){ const p = add(new THREE.PlaneGeometry(1.5, .82), sm, [0, .752, 0, -.752][k], .59, [.752, 0, -.752, 0][k], g, true); p.rotation.y = k*Math.PI/2; p.userData.noOcc = true; }
    /* tent */
    const tent = new THREE.ConeGeometry(1.34, .52, 4, 3).toNonIndexed(); tent.rotateY(Math.PI/4); tent.computeVertexNormals(); add(tent, std(color, .8), 0, 2.66, 0, g, true).userData.noOcc = true; add(new THREE.SphereGeometry(.045, 10, 8), STEEL, 0, 2.95, 0, g);
    const val = once('val' + color, () => { const m = kept(new THREE.MeshStandardMaterial({roughness:.85, side:THREE.DoubleSide, alphaTest:.5, map:tex('valT' + color, 512, 64, c => { for(let k = 0; k < 8; k++){ c.fillStyle = k % 2 ? '#fbf5e8' : color; c.fillRect(k*64, 0, 64, 34); c.beginPath(); c.arc(k*64 + 32, 34, 32, 0, Math.PI); c.fill(); } })})); return m; });
    for(let k = 0; k < 4; k++){ const p = add(new THREE.PlaneGeometry(1.9, .24), val, [0, .95, 0, -.95][k], 2.3, [.95, 0, -.95, 0][k], g); p.rotation.y = k*Math.PI/2; p.userData.noOcc = true; }
    /* light bars under the tent, bottles, cups, skewer tub */
    for(const s of [-1, 1]){ const l = add(box(1.3, .035, .05), glowC('#fff3da', 2), 0, 2.33, s*.62, g); l.userData.noOcc = true; }
    for(const [x, c] of [[-.6, '#c8261b'], [-.5, '#f2b21d'], [-.4, '#f7f2e6']]){ add(new THREE.CylinderGeometry(.035, .038, .16, 12), std(c, .35), x, 1.46, -.5, g, true); add(new THREE.ConeGeometry(.02, .06, 10), std(c, .35), x, 1.57, -.5, g); }
    for(const x of [.36, .5, .62]) add(new THREE.CylinderGeometry(.05, .037, .24, 14), std('#f6f1e8', .7), x, 1.5, -.5, g, true);
    wood.box(.3, .14, .16, 0, 1.44, -.52); wood.end(PBR('wood', 1.2, {color:'#b98d62'}), g);
    add(new THREE.CylinderGeometry(.13, .13, .5, 18), std('#7d8a94', .5, .4), .5, .3, -.95, g, true);
  }

  /* ---------- the street ---------- */
  /** bands of cut granite, drains along the shops */
  function paving(x0, x1, z0, z1){
    const st = PBR('granite', 2.4, {color:'#ddd2c2'}), len = z1 - z0, flat = (w, l, x, z, m, y) => { const g = new THREE.PlaneGeometry(w, l), uv = g.attributes.uv; for(let i = 0; i < 4; i++) uv.setXY(i, uv.getX(i)*w, uv.getY(i)*l); const p = add(g, m, x, y, z); p.rotation.x = -Math.PI/2; p.userData.noOcc = true; };
    for(const s of [-1, 1]) flat(.36, len, s*2.9, (z0 + z1)/2, st, .005);
    for(let z = z1 - 3; z > z0; z -= 8) flat(x1 - x0, .36, 0, z, st, .004);
    const grate = once('grate', () => kept(new THREE.MeshStandardMaterial({roughness:.4, metalness:.7, map:(() => { const t = tex('grateT', 64, 64, c => { c.fillStyle = '#7d8388'; c.fillRect(0, 0, 64, 64); c.fillStyle = '#131517'; for(let k = 0; k < 4; k++) c.fillRect(8, k*16 + 4, 48, 9); }); rep(t).repeat.set(1/.24, 1/.24); return t; })()})));
    for(const s of [-1, 1]) flat(.24, len, s*4.75, (z0 + z1)/2, grate, .006);
  }
  /** boards up to the elbow round the back and the sides of a room one can enter */
  function panelling(xb, cx, cz, w, d, color){
    const m = PBR('wood', 1.2, {color}), b = batch(); b.box(.06, 1.05, d - .3, xb, .55, cz); b.box(.1, .05, d - .3, xb, 1.1, cz);
    for(const s of [-1, 1]){ b.box(w - .3, 1.05, .06, cx, .55, cz + s*(d/2 - .16)); b.box(w - .3, .05, .1, cx, 1.1, cz + s*(d/2 - .16)); } b.end(m, root(), false);
  }
  /** two cloth banners on a lamp post */
  function banners(x, z, i = 0){
    const m = once('ban' + i % 2, () => kept(new THREE.MeshStandardMaterial({roughness:.8, side:THREE.DoubleSide, map:tex('banT' + i % 2, 192, 512, c => { const a = i % 2 ? '#d2466f' : '#1f6f8f'; c.fillStyle = a; c.fillRect(0, 0, 192, 512); c.fillStyle = '#fff'; c.textAlign = 'center'; c.font = `900 118px ${KO}`; c.fillText('명', 96, 170); c.fillText('동', 96, 300); c.font = `700 24px ${KO}`; c.fillText('MYEONGDONG', 96, 372); c.strokeStyle = 'rgba(255,255,255,.7)'; c.lineWidth = 5; for(let k = 0; k < 3; k++){ c.beginPath(); c.arc(96, 520, 40 + k*28, Math.PI, 0); c.stroke(); } })})));
    const b = batch(), s = x > 0 ? -1 : 1; for(const y of [4.62, 3.34]) b.box(.62, .03, .03, x + s*.36, y, z); b.end(DARK, root());
    add(new THREE.PlaneGeometry(.5, 1.26, 1, 1), m, x + s*.38, 3.98, z).userData.noOcc = true;
  }
  /** the tower on Namsan, seen from the town below */
  function tower(x, y, z){
    const g = new THREE.Group(); g.position.set(x, y, z); root().add(g); const c = (a, b, h, yy, m, s = 24) => add(new THREE.CylinderGeometry(a, b, h, s), m, 0, yy, 0, g), pale = std('#dfe3e6', .5), steel = std('#aeb6bc', .4, .4), glass = std('#33424f', .15, .5);
    c(1.5, 2.3, 34, 17, pale); c(3.1, 1.6, 2.4, 34.6, pale); c(4.6, 3.6, 1.6, 36.6, steel); c(4.7, 4.7, 1.7, 38.2, glass); c(4.9, 4.9, .5, 39.3, pale); c(4.3, 4.3, 1.6, 40.3, glass); c(4.5, 4.5, .5, 41.3, pale); c(3.2, 4, 1.4, 42.2, steel); c(1.4, 1.8, 6, 46, pale);
    for(let k = 0; k < 7; k++) add(new THREE.CylinderGeometry(.75 - k*.09, .84 - k*.09, 3, 8), std(k % 2 ? '#f1f1ee' : '#c4372c', .6), 0, 50.4 + k*3, 0, g);
    return g;
  }
  return {relief, screen, cart, paving, panelling, banners, tower, board, boardTex, batch};
}
