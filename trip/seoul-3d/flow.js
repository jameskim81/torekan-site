// ?flow=1 (flag tripFlow): each scene fetches only the photographs it shows, the next scene's are fetched while the player walks
// around, and phones that keep up get a sharper picture. No rendering here, so the rules can be tested (src/lib/tripFlow.test.ts).

/* which photographed surfaces a scene shows (names of photo/photo.js). A surface missing here still comes, a moment later:
   the drawn one stands in until it has arrived. */
export const SCENE_PHOTOS = {
  airport:'concrete', arexGeneral:'grass concrete granite asphalt', arexExpress:'grass concrete granite asphalt', seoul:'granite wood', line4:'concrete granite', bus:'asphalt concrete grass pavers', taxi:'asphalt concrete grass pavers',
  myeongdong:'granite pavers concrete wood asphalt', seongsu:'concrete brick wood asphalt', hangang:'grass asphalt pavers concrete wood', gyeongbok:'pavers concrete granite asphalt ashlar wood', bukchon:'pavers wood concrete asphalt granite',
  gwangjang:'concrete wood', ddp:'granite concrete wood asphalt', hongdae:'concrete pavers brick asphalt', namsan:'pavers concrete wood granite asphalt', jjimjil:'wood', depart:'wood concrete', room:'wood',
  ktx:'granite concrete pavers wood', ktxRide:'concrete grass asphalt granite', gyeongju:'grass pavers sand wood asphalt granite concrete', wolji:'grass granite sand pavers wood', haeundae:'sand concrete pavers granite wood asphalt', haeundaeRide:'wood concrete grass',
  jagalchi:'concrete pavers wood', gamcheon:'pavers concrete granite wood', wbus:'granite concrete asphalt', wbusRide:'concrete grass asphalt', wbusStop:'pavers concrete asphalt wood', yeosu:'grass granite concrete pavers asphalt', yeosunight:'pavers granite concrete asphalt wood',
  swTrain:'concrete granite asphalt grass', suwon:'grass granite sand pavers ashlar brick wood concrete', swNight:'asphalt pavers granite ashlar brick wood concrete',
  gnTrain:'concrete grass asphalt granite', gnStation:'asphalt granite pavers grass concrete brick', gnBeach:'sand concrete pavers granite wood asphalt brick', gnTofu:'grass asphalt pavers granite brick wood concrete',
  jejGimpo:'concrete granite asphalt', jejPlane:'grass', jejRent:'grass granite asphalt pavers concrete', jejDrive1:'grass sand concrete asphalt granite', jejSea:'grass sand concrete asphalt pavers brick wood granite', jejSeongsan:'grass sand concrete wood', jejDrive2:'grass concrete asphalt granite', jejFarm:'grass sand concrete pavers wood', jejSeogwipo:'grass wood pavers brick concrete granite', jejDrive3:'grass sand concrete asphalt granite', jejHyeopjae:'grass sand concrete pavers wood', jejReturn:'grass concrete asphalt pavers',
  jjBus:'concrete asphalt pavers', jeonju:'grass pavers granite brick wood concrete ashlar asphalt', jjView:'wood pavers grass granite brick concrete', jjBibim:'pavers granite asphalt ashlar brick wood concrete',
  back:'concrete granite pavers', backRide:'concrete grass granite asphalt',
};

/* the airport opens first, so it waits only for its hall: the street outside its windows (about 1% of the picture) follows at once */
export const SOON_PHOTOS = {airport:'granite asphalt pavers wood'};

/* ---------- ?hd=1 (flag tripDetail): each neighbourhood in its own surfaces, twice as fine where the picture is ---------- */
/* a surface that takes the place of one of the nine; `size` = how much more ground its picture covers than the one it replaces */
export const SURFACES = {
  paversBlock:{of:'pavers', size:1.5}, paversMix:{of:'pavers', size:1.4}, paversStone:{of:'pavers', size:1.6}, graniteGrid:{of:'granite', size:1.2}, brickOld:{of:'brick', size:1.7}, brickDark:{of:'brick', size:1},
  concretePanel:{of:'concrete', size:1.3}, plaster:{of:'concrete', size:.7}, woodDark:{of:'wood', size:1}, woodDeck:{of:'wood', size:1}, lawn:{of:'grass', size:1},
};
/* what the ground and the walls are made of there: interlocking blocks in Hongdae and Jagalchi, granite slabs in the palace and the
   hanok lanes, old red brick in Seongsu, weathered decks by the sea, plaster on the houses of Gamcheon, mown lawn on the royal tombs */
export const SCENE_LOOK = {
  seoul:{granite:'graniteGrid'}, myeongdong:{pavers:'paversMix', concrete:'concretePanel'}, seongsu:{brick:'brickOld', concrete:'concretePanel'}, hangang:{pavers:'paversBlock', wood:'woodDeck', grass:'lawn'},
  gyeongbok:{pavers:'paversStone', wood:'woodDark'}, bukchon:{pavers:'paversStone', wood:'woodDark', concrete:'plaster'}, gwangjang:{concrete:'concretePanel'}, ddp:{granite:'graniteGrid', concrete:'concretePanel'},
  hongdae:{pavers:'paversBlock', brick:'brickDark'}, namsan:{pavers:'paversMix', wood:'woodDeck'},
  ktx:{granite:'graniteGrid', concrete:'concretePanel'}, gyeongju:{pavers:'paversStone', grass:'lawn', wood:'woodDark'}, wolji:{pavers:'paversStone', grass:'lawn', wood:'woodDark'}, haeundae:{pavers:'paversMix', wood:'woodDeck'}, haeundaeRide:{grass:'lawn'},
  jagalchi:{pavers:'paversBlock', concrete:'concretePanel'}, gamcheon:{concrete:'plaster', pavers:'paversBlock'}, wbusStop:{pavers:'paversBlock'}, yeosu:{pavers:'paversMix', concrete:'plaster'}, yeosunight:{pavers:'paversMix', wood:'woodDeck'}, back:{granite:'graniteGrid'},
  suwon:{pavers:'paversStone', grass:'lawn', wood:'woodDark', brick:'brickOld'}, swNight:{pavers:'paversStone', brick:'brickOld', concrete:'plaster', wood:'woodDark'},
  gnStation:{granite:'graniteGrid', pavers:'paversStone'}, gnBeach:{pavers:'paversMix', wood:'woodDeck', brick:'brickOld'}, gnTofu:{pavers:'paversStone', wood:'woodDark', brick:'brickOld'},
  jejSea:{brick:'brickOld', concrete:'plaster', wood:'woodDeck'}, jejFarm:{pavers:'paversStone', wood:'woodDark'}, jejSeogwipo:{wood:'woodDeck', brick:'brickOld', pavers:'paversStone'}, jejHyeopjae:{pavers:'paversMix', wood:'woodDark'}, jejRent:{pavers:'paversMix'},
  jeonju:{pavers:'paversStone', wood:'woodDark', brick:'brickOld', concrete:'plaster'}, jjView:{wood:'woodDeck', brick:'brickOld', concrete:'plaster'}, jjBibim:{pavers:'paversStone', wood:'woodDark', brick:'brickOld', concrete:'plaster'},
};
/** the pictures that will do for a surface in a scene, best first; the first one is what the scene asks for */
export function surfaceFiles(kind, id, fine){
  const own = (SCENE_LOOK[id] || {})[kind], names = own ? [own, kind] : [kind];
  return fine ? names.flatMap(n => ['hd/' + n, n]) : names;
}

/* the photographed light behind each preset: the same choice as realLight() in photo/photo.js */
export const LIGHT = {day:'day', sea:'city', ride:'city', sunset:'sunset', dawn:'sunset', dusk:'dusk', rain:'night', night:'night', indoor:'indoor', station:'station', tunnel:'station'};
export const lightFile = (key, env) => LIGHT[key] || (env.night ? 'night' : env.type === 'room' ? 'indoor' : 'day');

/* ---------- picture quality in 自動 ---------- */
export const TIERS = ['low', 'mid', 'plus', 'high'];
const KEEP = 14 * 24 * 3600 * 1000;   // a limit found on a hot day is forgotten after two weeks

/** what this device managed last time; a phone starts in the middle, a computer at the top */
export function startTier(saved, mobile, now){
  const fresh = {tier:mobile ? 'mid' : 'high', cap:'high', at:now};
  if(!saved || typeof saved !== 'object' || !TIERS.includes(saved.tier) || !TIERS.includes(saved.cap) || !(now - saved.at < KEEP)) return fresh;
  return {tier:saved.tier, cap:saved.cap, at:saved.at};
}
/** after a few seconds of measuring: smooth → one step up (never above what was too much before), jerky → one step down and stay below */
export function nextTier(auto, fps, now){
  const i = TIERS.indexOf(auto.tier), least = i >= 2 ? 42 : 30;
  if(fps < least && i > 0) return {tier:TIERS[i - 1], cap:TIERS[i - 1], at:now};
  if(fps >= 54 && i < TIERS.indexOf(auto.cap)) return {...auto, tier:TIERS[i + 1]};
  return auto;
}

/* ---------- photographs, one kind at a time ---------- */
/** `load(kind)` gives the maps of a kind, `light(file)` puts a light into the browser's cache, `into` is where finished kinds go,
    `file(kind, scene)` names the picture that a scene wants for a kind */
export function photoShelf({load, light, into, file = k => k, arrived = () => {}}){
  const asked = new Map(), waiting = new Map();
  const once = (key, get) => {
    // a failed one is forgotten, so the next scene that wants it tries again
    if(!asked.has(key)) asked.set(key, get().catch(() => { asked.delete(key); }));
    return asked.get(key);
  };
  const kind = k => once(k, () => load(k).then(maps => { into[k] = maps; arrived(k); for(const use of waiting.get(k) || []) use(maps); waiting.delete(k); }));
  return {
    /** resolves when everything the scene shows has arrived, or after `ms`: a slow line never keeps the player waiting longer */
    scene(id, env, ms = 5000){
      const all = (SCENE_PHOTOS[id] || '').split(' ').filter(Boolean).map(k => kind(file(k, id)));
      if(env) all.push(once('light ' + env, () => light(env)));
      return Promise.race([Promise.all(all), new Promise(r => setTimeout(r, ms))]).then(() => {});
    },
    /** a surface was drawn before its photograph came: swap it when it does. Shared materials ask long before anyone sees them, so asking fetches nothing by itself */
    watch(k, use){ if(into[k]) return; if(!waiting.has(k)) waiting.set(k, []); waiting.get(k).push(use); },
    /** the rest of the scene on the screen */
    async soon(id){ for(const k of (SOON_PHOTOS[id] || '').split(' ').filter(Boolean)) await kind(file(k, id)); },
    /** what was drawn but is in no scene's list */
    rest(){ return Promise.all([...waiting.keys()].map(kind)).then(() => {}); },
  };
}
