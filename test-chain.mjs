// test-chain.mjs — Node test: the full story chain (>=15 steps) plus the optional logbook/button beat.
// Run: node test-chain.mjs   (exits non-zero on any failed step)
import { hotspotsFor } from './game/js/puzzles.js';
import { createMemory, bramRemembers } from './game/js/npc-memory.js';
import { Inventory } from './game/js/inventory.js';

let step = 0, fails = 0;
function check(name, cond) {
  step++;
  console.log(`${cond ? 'PASS' : 'FAIL'} ${String(step).padStart(2, '0')} ${name}`);
  if (!cond) fails++;
}

function makeApi(state) {
  const said = [];
  return {
    inv: state.invRef,
    sound: { click() {}, pickup() {}, unlock() {}, gull() {}, ignite() {}, purr() {} },
    say: lines => { said.push(lines.map(l => l[1]).join(' ')); return lines; },
    goScene: (scene) => { state.scene = scene; },
    said,
  };
}
function act(state, api, scene, id, item = null) {
  const h = hotspotsFor(scene).find(h => h.id === id);
  if (!h) throw new Error(`hotspot ${id} missing in ${scene}`);
  if (h.visible && !h.visible(state)) throw new Error(`hotspot ${id} not visible`);
  return h.act(state, item, api);
}
function label(state, scene, id, item = null) {
  return hotspotsFor(scene).find(h => h.id === id).label(state, item);
}

// --- Main chain, no optional beats ---
const s = { scene: 'harbor', memory: createMemory(), invRef: new Inventory() };
const api = makeApi(s);
check('start inventory has lantern+rag (2 objects)', s.invRef.items.join() === 'lantern,rag');
act(s, api, 'harbor', 'bram');
check('Bram first talk sets metBram + silver deduction', s.memory.metBram && api.said.at(-1).includes('something silver'));
check('bucket label starts as Look in Bucket', label(s, 'harbor', 'bucket') === 'Look in Bucket');
act(s, api, 'harbor', 'bucket');
check('first bucket look sets sawFish, no fish yet', s.memory.sawFish && !s.invRef.has('fish'));
check('bucket label becomes Take Fish', label(s, 'harbor', 'bucket') === 'Take Fish');
act(s, api, 'harbor', 'bucket');
check('second bucket act takes the fish', s.invRef.has('fish'));
act(s, api, 'harbor', 'gull', 'fish');
check('feedGullForKey: fedGull, fish consumed, key visible', s.memory.fedGull && !s.invRef.has('fish') && label(s, 'harbor', 'key') === 'Take Brass Key');
act(s, api, 'harbor', 'bram');
check('Bram remembers the fed gull', api.said.at(-1).includes('He remembers kindness. So do I.'));
act(s, api, 'harbor', 'key');
check('brass key taken', s.memory.gotKey && s.invRef.has('key'));
act(s, api, 'harbor', 'oil');
check('oil can taken', s.memory.tookOil && s.invRef.has('oil'));
act(s, api, 'harbor', 'door', 'key');
check('unlockLampRoomDoor opens the lamp room', s.memory.unlocked);
act(s, api, 'harbor', 'door');
check('climb enters lamp scene', s.scene === 'lamp');
act(s, api, 'lamp', 'telescope');
check('telescope sets sawShip', s.memory.sawShip);
act(s, api, 'lamp', 'lamp', 'oil');
check('fillLampWithOil fills and consumes oil', s.memory.filledLamp && !s.invRef.has('oil'));
act(s, api, 'lamp', 'lamp', 'matches');
check('lighting before cleaning is refused (story order)', !s.memory.litLamp);
act(s, api, 'lamp', 'lamp', 'rag');
check('cleanLensWithRag cleans the lens', s.memory.cleanedLens);
act(s, api, 'lamp', 'drawer');
check('drawer gives matches', s.memory.tookMatches && s.invRef.has('matches'));
act(s, api, 'lamp', 'lamp', 'matches');
check('lightTheLamp lights, ending scene, ship safe', s.memory.litLamp && s.scene === 'end' && api.said.at(-1).includes('past the rocks, safe'));
check('bramRemembers covers fedGull/litLamp', bramRemembers(s.memory, 'fedGull') && bramRemembers(s.memory, 'litLamp'));

// --- Optional logbook/button beat does not block the main chain ---
const s2 = { scene: 'lamp', memory: createMemory(), invRef: new Inventory() };
const api2 = makeApi(s2);
Object.assign(s2.memory, { metBram: true, fedGull: true, gotKey: true, unlocked: true, filledLamp: true });
act(s2, api2, 'lamp', 'logbook');
check('logbook before lens-clean does not reveal button', s2.memory.readLogbook && !s2.memory.logbookFinal);
act(s2, api2, 'lamp', 'lamp', 'rag');
act(s2, api2, 'lamp', 'logbook');
check('final logbook entry reveals lucky button', s2.memory.logbookFinal && api2.said.at(-1).includes('lucky button'));
check('drawer label offers Take Lucky Button', label(s2, 'lamp', 'drawer') === 'Take Lucky Button');
act(s2, api2, 'lamp', 'drawer');
check('lucky button taken into inventory', s2.memory.tookButton && s2.invRef.has('button'));
act(s2, api2, 'lamp', 'drawer');
check('drawer still gives matches after button', s2.memory.tookMatches && s2.invRef.has('matches'));
act(s2, api2, 'lamp', 'lamp', 'matches');
check('ending recap reacts to the button', s2.memory.litLamp && api2.said.at(-1).includes('My lucky button!'));

// --- Main chain completes with zero optional beats (fresh state, skip logbook entirely) ---
const s3 = { scene: 'lamp', memory: createMemory(), invRef: new Inventory() };
const api3 = makeApi(s3);
Object.assign(s3.memory, { metBram: true, fedGull: true, gotKey: true, unlocked: true, filledLamp: true, cleanedLens: true, tookMatches: true });
s3.invRef.add('matches');
act(s3, api3, 'lamp', 'lamp', 'matches');
check('main chain completes without logbook/button', s3.memory.litLamp && !s3.memory.tookButton && !api3.said.at(-1).includes('lucky button'));

console.log(`\n${step} steps, ${fails} failures`);
process.exit(fails ? 1 : 0);
