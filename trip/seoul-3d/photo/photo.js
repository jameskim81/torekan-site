// The photo look (?real=1, トレ韓's tripPhoto flag): light measured from real places, film-like contrast, shade where walls meet the ground.
// Without it the page loads only the two scripts of this folder, no picture. Sources and licences: README.md next to it.
import {DataUtils, LoadingManager, RepeatWrapping, SRGBColorSpace, TextureLoader} from 'three';
import {EXRLoader} from 'three/addons/loaders/EXRLoader.js';

export const REAL = new URLSearchParams(location.search).get('real') === '1';
const at = name => new URL(name, import.meta.url).href;

/* which photographed surroundings light which preset; `ev` evens out how bright the photos are */
const LIGHT = {day:['day', 1], sea:['city', 1], ride:['city', 1], sunset:['sunset', 1], dawn:['sunset', .9], dusk:['dusk', .8], rain:['night', 1], night:['night', 1], indoor:['indoor', 1], station:['station', 1], tunnel:['station', .8]};
const BAKED = {};

/** presets tuned for the film curve: more sun, less grey fill, clearer air */
let tuned = false;
export function realEnvs(E){
  if(tuned) return; tuned = true;   // on the first scene: by then every scene file has added its presets
  const set = (k, o) => { if(E[k]) E[k] = {...E[k], ...o, grade:{...E[k].grade, ...(o.grade || {})}}; };
  set('day', {envI:.95, hemi:['#e4ecf6', '#a8957c', .5], key:['#ffeccf', 4.2], exp:.82, fog:['#bcd3ea', .0022], grade:{sat:1.1, contrast:1.02, vig:.12, lift:[0, 0, 0]}});
  set('sunset', {envI:.7, hemi:['#ffd2ae', '#6b5548', .4], key:['#ff9f56', 3.8], exp:.95, grade:{sat:1.08, contrast:1.02, vig:.18}});
  set('dusk', {envI:.24, hemi:['#c3bfd0', '#4a4240', .42], exp:1.2, bloom:.55, grade:{sat:1.08, contrast:1.06, vig:.24}});
  set('rain', {envI:.13, hemi:['#a9b0ba', '#4a4844', .5], exp:1.3, bloom:.5, bth:1.6, grade:{sat:1.02, contrast:1.06, vig:.26, lift:[0, 0, 0], gain:[1, 1, 1]}});
  set('night', {envI:.2, hemi:['#8a97cc', '#4a4350', .75], key:['#b4c2ff', .7], exp:1.6, bloom:.6, bth:1.5, grade:{sat:1.08, contrast:1.06, vig:.26, lift:[0, 0, .01], gain:[1, 1, 1.01]}});
  set('cityNight', {envI:.13, hemi:['#8f9ad0', '#4a4038', .5], key:['#c2ccff', .6], exp:1.55, fog:['#141a30', .0022], bloom:.55, bth:1.5, grade:{sat:1.1, contrast:1.06, vig:.24, lift:[0, 0, .01], gain:[1, 1, 1.01]}});
  set('indoor', {envI:.75, hemi:['#ffffff', '#a0968a', .35], key:['#fff0da', 1.9], exp:.98, grade:{sat:1.06, contrast:1.02, vig:.14}});
  set('station', {envI:.6, hemi:['#f4f7ff', '#6a6f76', .4], exp:1.05, grade:{sat:1.04, contrast:1.03, vig:.18}});
  set('tunnel', {envI:.5, exp:1.08, grade:{vig:.22}});
}

/** the photographed light of a preset; the drawn sky keeps lighting the scene until (or if never) the file arrives */
export function realLight(key, env, pmrem, done, neutral = false){
  const [name] = LIGHT[key] || LIGHT[env.night ? 'night' : env.type === 'room' ? 'indoor' : 'day'];
  /* the lower half of an outdoor photo is a field: under a roof (or an eave) that light is wrong, so it turns grey there, and lighter indoors */
  const inside = neutral && (key === 'ride' || key === 'airport' || env.type === 'room'), file = neutral && key === 'airport' ? 'indoor' : name, slot = file + (neutral ? inside ? ' in' : ' grey' : '');
  if(BAKED[slot]){ done(BAKED[slot]); return; }
  new EXRLoader().load(at(file + '.exr'), tex => { level(tex.image.data, file === 'night' || file === 'station' ? .1 : neutral && key === 'airport' ? .06 : .2); if(neutral) greyFloor(tex.image, inside ? .55 : 0, key === 'airport' ? .4 : 1); tex.mapping = 303; BAKED[slot] = pmrem.fromEquirectangular(tex).texture; tex.dispose(); done(BAKED[slot]); }, undefined, () => {});
}

/* photos differ in brightness, and a clear sky alone tints every shadow blue: bring the mean to the same level, take out part of
   the tint and cut the sun itself (the scene has its own, with shadows) */
function level(d, tint){
  const from = DataUtils.fromHalfFloat, to = DataUtils.toHalfFloat, L = [.2126, .7152, .0722], n = d.length / 4, m = [0, 0, 0];
  const cut = x => Math.min(from(x), 12);
  for(let i = 0; i < n; i++) for(let c = 0; c < 3; c++) m[c] += cut(d[i*4 + c]) / n;
  const mean = m[0]*L[0] + m[1]*L[1] + m[2]*L[2], gain = m.map(x => .8 / Math.max(1e-4, mean + (x - mean)*tint ));
  for(let i = 0; i < n; i++) for(let c = 0; c < 3; c++) d[i*4 + c] = to(cut(d[i*4 + c]) * gain[c]);
}

/** (a few pixels of the photographs are below zero: taken as they are, they burn black holes into glass)
    below the horizon (the first rows of the picture) keep the brightness but hardly any colour; at least `floor` bright */
function greyFloor({data:d, width:w, height:h}, floor, sat = 1){   // sat: how much colour the upper half keeps
  for(let y = 0; y < h/2; y++){ const k = Math.min(1, (h/2 - y)/(h*.06)); for(let x = 0; x < w; x++){ const i = (y*w + x)*4, c = [0, 1, 2].map(n => Math.max(0, DataUtils.fromHalfFloat(d[i + n]))), l = c[0]*.2126 + c[1]*.7152 + c[2]*.0722, to = Math.max(l, floor); for(let n = 0; n < 3; n++) d[i + n] = DataUtils.toHalfFloat(c[n] + (to*(1 + (c[n]/Math.max(l, 1e-4) - 1)*.12) - c[n])*k); } }
  if(sat < 1) for(let i = Math.floor(h/2)*w*4; i < w*h*4; i += 4){ const c = [0, 1, 2].map(n => Math.max(0, DataUtils.fromHalfFloat(d[i + n]))), l = c[0]*.2126 + c[1]*.7152 + c[2]*.0722; for(let n = 0; n < 3; n++) d[i + n] = DataUtils.toHalfFloat(l + (c[n] - l)*sat); }
}

/** photographed surfaces by the name of the drawn one they replace; a kind that did not arrive stays drawn */
export const PHOTO = {};
const KINDS = ['asphalt', 'concrete', 'pavers', 'granite', 'brick', 'wood', 'grass', 'sand', 'ashlar'];
export async function loadPhotos(keep){
  const L = new TextureLoader(new LoadingManager());
  const one = (name, srgb) => L.loadAsync(at(name + '.webp')).then(t => { t.wrapS = t.wrapT = RepeatWrapping; t.anisotropy = 8; if(srgb) t.colorSpace = SRGBColorSpace; return t; });
  const all = KINDS.map(k => Promise.all([one(k, true), one(k + '-n'), one(k + '-r')]).then(([map, normalMap, roughnessMap]) => { if(late) return; PHOTO[k] = {map, normalMap, roughnessMap}; for(const t of [map, normalMap, roughnessMap]) keep.add(t); }, () => {}));
  let late = false;   // on a slow line the trip starts with the drawn surfaces instead of waiting
  await Promise.race([Promise.all(all), new Promise(r => setTimeout(r, 8000))]); late = true;
}

/** soft shade at the foot of walls and under things, for every lit material: it is what a photograph has and flat light lacks */
export function realShade(THREE){
  const C = THREE.ShaderChunk;
  C.lights_fragment_end += `
#if defined( STANDARD ) && defined( USE_ENVMAP )
  {
    vec3 rWp = ( vec4( - vViewPosition, 1.0 ) * viewMatrix ).xyz + cameraPosition;
    vec3 rN = inverseTransformDirection( normal, viewMatrix );
    float rUp = abs( rN.y );
    float rOc = mix( mix( .5, 1.0, smoothstep( 0.0, 1.5, rWp.y ) ), 1.0, max( rUp, step( rWp.y, -.35 ) ) );
    rOc *= mix( 1.0, .62, smoothstep( .3, .95, - rN.y ) );
    reflectedLight.indirectDiffuse *= rOc; reflectedLight.indirectSpecular *= rOc;
  }
#endif
`;
}
