// Small tools the rebuilt places share: things made once and kept, flat paint on the ground, pictures, many small things in one draw call.
export function partsKit({THREE, add, canvasTex, persistTex, keepMats, KO, root}){
  const M = {}, once = (k, f) => M[k] || (M[k] = f()), kept = m => { keepMats.add(m); return m; };
  const tex = (k, w, h, f) => once('t:' + k, () => { const t = canvasTex(w, h, f); t.anisotropy = 8; persistTex.add(t); return t; });
  const lit = (t, k = 1) => { const m = new THREE.MeshBasicMaterial({map:t}); m.color.setScalar(k); return m; };
  const hash = n => { const s = Math.sin(n*127.1 + 311.7)*43758.5453; return s - Math.floor(s); };
  const group = (x, z, ry = 0, y = 0) => { const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.y = ry; root().add(g); return g; };
  const flat = (w, l, x, y, z, m) => { const p = add(new THREE.PlaneGeometry(w, l), m, x, y, z, root()); p.rotation.x = -Math.PI/2; p.receiveShadow = true; p.userData.noOcc = true; return p; };
  const pic = (w, h, t, k, x, y, z, g, ry = 0) => { const p = add(new THREE.PlaneGeometry(w, h), lit(t, k), x, y, z, g || root()); p.rotation.y = ry; p.userData.noOcc = true; return p; };
  /** list: [x, y, z, sx, sy, sz, colour, turn about y, lean about x] */
  function many(geo, mat, list, g, cast = false){
    const m = new THREE.InstancedMesh(geo, mat, list.length), o = new THREE.Object3D(), c = new THREE.Color();
    list.forEach(([x, y, z, sx, sy, sz, col = '#ffffff', ry = 0, rx = 0], i) => { o.position.set(x, y, z); o.scale.set(sx, sy, sz); o.rotation.set(rx, ry, 0); o.updateMatrix(); m.setMatrixAt(i, o.matrix); m.setColorAt(i, c.set(col)); });
    m.castShadow = cast; m.receiveShadow = true; m.computeBoundingSphere(); m.userData.noOcc = true; (g || root()).add(m); return m;
  }
  const gloss = () => once('gloss', () => kept(new THREE.MeshStandardMaterial({roughness:.34}))), matte = () => once('matte', () => kept(new THREE.MeshStandardMaterial({roughness:.92})));
  /** a flat coloured sign with centred lines: [text, size, colour, y] */
  const words = (w, h, bg, lines) => canvasTex(w, h, g => { g.fillStyle = bg; g.fillRect(0, 0, w, h); g.textAlign = 'center'; for(const [t, s, c, y] of lines){ let n = s; do g.font = `900 ${n}px ${KO}`; while(g.measureText(t).width > w*.92 && --n > 8); g.fillStyle = c; g.fillText(t, w/2, y); } });
  return {once, kept, tex, lit, hash, group, flat, pic, many, gloss, matte, words};
}
