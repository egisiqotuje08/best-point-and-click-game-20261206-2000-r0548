// test-chain.mjs — Node test: both key routes (fish / button trade), 3 ending variants,
// logbook clue deductions, and >=5 in-story failure responses. Target >=32 steps.
// Run: node test-chain.mjs   (exits non-zero on any failed step)
import { hotspotsFor } from './game/js/puzzles.js';
import { createMemory, bramRemembers, logbookEntry } from './game/js/npc-memory.js';
import { Inventory, ITEMS } from './game/js/inventory.js';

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
function hintHas(api, text) {
  return String(api.said.at(-1) ?? '').toLowerCase().includes(text.toLowerCase());
}
function visible(state, scene, id) {
  const h = hotspotsFor(scene).find(hotspot => hotspot.id === id);
  return !!h && (!h.visible || h.visible(state));
}
function newState(scene = 'harbor') {
  const state = { scene, memory: createMemory(), invRef: new Inventory() };
  return { state, api: makeApi(state) };
}

// --- Memory setup and initial inventory ---
const { state: initial } = newState();
check('start inventory has lantern+rag (2 objects)', initial.invRef.items.join() === 'lantern,rag');
check('createMemory includes all revised progression flags', [
  'knowsSilver', 'knowsButton', 'keyDropped', 'buttonTraded',
  'triedLockedDoor', 'wipedBeforeOil', 'litBeforeClean',
  'ragToGull', 'fishToLens', 'drawerEarly',
].every(key => Object.hasOwn(initial.memory, key)));

// --- Failure responses: each premature action answers in-story and hints the right step ---
const { state: doorFail, api: doorFailApi } = newState();
act(doorFail, doorFailApi, 'harbor', 'door');
check('locked door without key sets triedLockedDoor', doorFail.memory.triedLockedDoor);
check('locked-door hint mentions the key routes', hintHas(doorFailApi, 'key') && hintHas(doorFailApi, 'logbook'));

const { state: gullFail, api: gullFailApi } = newState();
act(gullFail, gullFailApi, 'harbor', 'gull', 'rag');
check('rag on gull sets ragToGull', gullFail.memory.ragToGull);
check('rag-on-gull hint mentions shine (silver fish or button)', hintHas(gullFailApi, 'silver fish'));

const { state: oilFail, api: oilFailApi } = newState('lamp');
act(oilFail, oilFailApi, 'lamp', 'lamp', 'rag');
check('rag before oil sets wipedBeforeOil', oilFail.memory.wipedBeforeOil);
check('rag before oil does not clean the lens', !oilFail.memory.cleanedLens);
check('premature-wiping hint mentions oil first', hintHas(oilFailApi, 'oil first'));

const { state: lightFail, api: lightFailApi } = newState('lamp');
lightFail.memory.filledLamp = true;
lightFail.invRef.add('matches');
act(lightFail, lightFailApi, 'lamp', 'lamp', 'matches');
check('matches before cleaning sets litBeforeClean', lightFail.memory.litBeforeClean);
check('matches before cleaning do not light the lamp', !lightFail.memory.litLamp);
check('premature-lighting hint mentions the rag', hintHas(lightFailApi, 'rag'));

const { state: fishFail, api: fishFailApi } = newState('lamp');
fishFail.invRef.add('fish');
act(fishFail, fishFailApi, 'lamp', 'lamp', 'fish');
check('fish on lamp sets fishToLens', fishFail.memory.fishToLens);
check('fish-on-lamp hint mentions the order (oil first)', hintHas(fishFailApi, 'oil first'));

const { state: earlyDrawer, api: earlyDrawerApi } = newState();
act(earlyDrawer, earlyDrawerApi, 'harbor', 'benchDrawer');
check('early bench drawer attempt sets drawerEarly', earlyDrawer.memory.drawerEarly);
check('early bench drawer attempt gives no button', !earlyDrawer.invRef.has('button') && !earlyDrawer.memory.tookButton);
check('early-drawer hint points to the logbook', hintHas(earlyDrawerApi, 'logbook'));

// --- Route A: fish route, button kept for luck, through the ending ---
const { state: routeA, api: apiA } = newState();
check('bucket initially says Look in Bucket', label(routeA, 'harbor', 'bucket') === 'Look in Bucket');
act(routeA, apiA, 'harbor', 'bucket');
check('looking before the silver deduction sets sawFish', routeA.memory.sawFish);
check('first bucket look does not give fish', !routeA.invRef.has('fish'));
check('first bucket hint points to the logbook', hintHas(apiA, 'logbook'));

act(routeA, apiA, 'harbor', 'bram');
check('Bram first talk sets knowsSilver', routeA.memory.knowsSilver);
check('bucket changes to Take Fish after the deduction', label(routeA, 'harbor', 'bucket') === 'Take Fish');
act(routeA, apiA, 'harbor', 'bucket');
check('bucket gives fish after the deduction', routeA.invRef.has('fish'));

act(routeA, apiA, 'harbor', 'logbook');
check('logbook teaches the lucky-button deduction', routeA.memory.knowsButton);
check('logbook entry mentions the bench drawer', hintHas(apiA, 'bench drawer'));
check('logbook entry says to use oil first', hintHas(apiA, 'oil first'));
check('bench drawer offers Take Lucky Button', label(routeA, 'harbor', 'benchDrawer') === 'Take Lucky Button');
act(routeA, apiA, 'harbor', 'benchDrawer');
check('Route A takes the button at the harbor bench', routeA.memory.tookButton && routeA.invRef.has('button'));
act(routeA, apiA, 'harbor', 'bram');
check('Bram greeting reacts to the button in Nori\'s paws', hintHas(apiA, 'lucky button'));

act(routeA, apiA, 'harbor', 'gull', 'fish');
check('fish route feeds the gull and drops the key', routeA.memory.fedGull && routeA.memory.keyDropped);
check('fish is consumed and the key becomes visible', !routeA.invRef.has('fish') && visible(routeA, 'harbor', 'key'));
check('kept button remains in inventory after feeding the gull', routeA.invRef.has('button'));
act(routeA, apiA, 'harbor', 'bram');
check('Bram remembers the fed gull', apiA.said.at(-1).includes('He remembers kindness. So do I.'));

act(routeA, apiA, 'harbor', 'key');
check('Route A takes the brass key', routeA.memory.gotKey && routeA.invRef.has('key'));
act(routeA, apiA, 'harbor', 'oil');
check('Route A takes the oil', routeA.memory.tookOil && routeA.invRef.has('oil'));
act(routeA, apiA, 'harbor', 'door', 'key');
check('Route A unlocks the lamp-room door', routeA.memory.unlocked);
act(routeA, apiA, 'harbor', 'door');
check('Route A climbs into the lamp room', routeA.scene === 'lamp');
act(routeA, apiA, 'lamp', 'telescope');
check('telescope sets sawShip', routeA.memory.sawShip);
act(routeA, apiA, 'lamp', 'lamp', 'oil');
check('Route A fills the lamp and consumes the oil', routeA.memory.filledLamp && !routeA.invRef.has('oil'));
act(routeA, apiA, 'lamp', 'lamp', 'rag');
check('Route A cleans the lens', routeA.memory.cleanedLens);
act(routeA, apiA, 'lamp', 'drawer');
check('lamp drawer gives matches only', routeA.memory.tookMatches && routeA.invRef.has('matches'));
check('lamp drawer never offers Take Lucky Button', label(routeA, 'lamp', 'drawer') !== 'Take Lucky Button');
act(routeA, apiA, 'lamp', 'lamp', 'matches');
check('Route A lights the lamp and reaches the ending', routeA.memory.litLamp && routeA.scene === 'end');
check('Route A ending says past the rocks, safe', apiA.said.at(-1).includes('past the rocks, safe'));
check('kept-button ending recap mentions brought luck', apiA.said.at(-1).includes('brought luck'));
check('Route A keeps the button through the ending', routeA.invRef.has('button'));
check('Bram remembers Route A fed the gull and lit the lamp',
  bramRemembers(routeA.memory, 'fedGull') && bramRemembers(routeA.memory, 'litLamp'));

// --- Route B: logbook first, trade button for key, then complete the lamp chain ---
const { state: routeB, api: apiB } = newState();
act(routeB, apiB, 'harbor', 'logbook');
const firstLogbookEntry = apiB.said.at(-1);
check('Route B reads the logbook as its first action', routeB.memory.knowsSilver && routeB.memory.knowsButton);
check('logbook-first deduction makes bucket say Take Fish without Bram',
  !routeB.memory.metBram && label(routeB, 'harbor', 'bucket') === 'Take Fish');
check('Route B logbook entry mentions the bench drawer and oil first',
  firstLogbookEntry.includes('bench drawer') && firstLogbookEntry.includes('oil first'));

check('Route B bench drawer offers Take Lucky Button', label(routeB, 'harbor', 'benchDrawer') === 'Take Lucky Button');
act(routeB, apiB, 'harbor', 'benchDrawer');
check('Route B takes the lucky button', routeB.memory.tookButton && routeB.invRef.has('button'));
check('gull offers Trade Lucky Button', label(routeB, 'harbor', 'gull', 'button') === 'Trade Lucky Button');
act(routeB, apiB, 'harbor', 'gull', 'button');
check('button trade sets buttonTraded and keyDropped', routeB.memory.buttonTraded && routeB.memory.keyDropped);
check('trade consumes button and makes the key visible',
  !routeB.invRef.has('button') && visible(routeB, 'harbor', 'key'));
check('fish route untouched on trade route', !routeB.memory.fedGull);
act(routeB, apiB, 'harbor', 'logbook');
const postKeyLogbookEntry = apiB.said.at(-1);
check('logbook entry changes after keyDropped (revisiting rewards re-reading)', firstLogbookEntry !== postKeyLogbookEntry);

act(routeB, apiB, 'harbor', 'bram');
check('Bram greeting after trade mentions both button and key when key is untaken',
  !routeB.memory.gotKey &&
  apiB.said.at(-1).toLowerCase().includes('button') &&
  apiB.said.at(-1).toLowerCase().includes('key'));

act(routeB, apiB, 'harbor', 'key');
check('Route B takes the traded-for key', routeB.memory.gotKey && routeB.invRef.has('key'));
act(routeB, apiB, 'harbor', 'oil');
check('Route B takes the oil', routeB.memory.tookOil && routeB.invRef.has('oil'));
act(routeB, apiB, 'harbor', 'door', 'key');
check('Route B unlocks the lamp-room door', routeB.memory.unlocked);
act(routeB, apiB, 'harbor', 'door');
check('Route B climbs into the lamp room', routeB.scene === 'lamp');
act(routeB, apiB, 'lamp', 'telescope');
check('Route B sees the ship through the telescope', routeB.memory.sawShip);
act(routeB, apiB, 'lamp', 'lamp', 'oil');
check('Route B fills the lamp', routeB.memory.filledLamp && !routeB.invRef.has('oil'));
act(routeB, apiB, 'lamp', 'lamp', 'rag');
check('Route B cleans the lens before lighting', routeB.memory.cleanedLens);
act(routeB, apiB, 'lamp', 'drawer');
check('Route B gets matches from the lamp drawer', routeB.memory.tookMatches && routeB.invRef.has('matches'));
check('Route B lamp drawer does not offer the lucky button', label(routeB, 'lamp', 'drawer') !== 'Take Lucky Button');
act(routeB, apiB, 'lamp', 'lamp', 'matches');
check('Route B lights the lamp and reaches the ending', routeB.memory.litLamp && routeB.scene === 'end');
check('traded-button ending says past the rocks, safe', apiB.said.at(-1).includes('past the rocks, safe'));
check('traded-button ending recap mentions He wears my luck now', apiB.said.at(-1).includes('He wears my luck now'));
check('traded-button ending recap calls it a fair trade', apiB.said.at(-1).includes('fair trade'));
check('Bram remembers the button trade', bramRemembers(routeB.memory, 'buttonTraded'));

// --- Route C: fish route, never find the lucky button, complete the ending ---
const { state: routeC, api: apiC } = newState();
act(routeC, apiC, 'harbor', 'bucket');
check('Route C finds the bucket clue before talking to Bram', routeC.memory.sawFish && !routeC.invRef.has('fish'));
act(routeC, apiC, 'harbor', 'bram');
check('Route C learns about silver from Bram', routeC.memory.knowsSilver);
act(routeC, apiC, 'harbor', 'bucket');
check('Route C takes the fish', routeC.invRef.has('fish'));
act(routeC, apiC, 'harbor', 'gull', 'fish');
check('Route C feeds the gull and gets the key route', routeC.memory.fedGull && routeC.memory.keyDropped);
act(routeC, apiC, 'harbor', 'key');
check('Route C takes the key', routeC.memory.gotKey && routeC.invRef.has('key'));
act(routeC, apiC, 'harbor', 'oil');
check('Route C takes the oil', routeC.memory.tookOil && routeC.invRef.has('oil'));
act(routeC, apiC, 'harbor', 'door', 'key');
check('Route C unlocks the lamp-room door', routeC.memory.unlocked);
act(routeC, apiC, 'harbor', 'door');
check('Route C climbs into the lamp room', routeC.scene === 'lamp');
act(routeC, apiC, 'lamp', 'telescope');
check('Route C sees the ship', routeC.memory.sawShip);
act(routeC, apiC, 'lamp', 'lamp', 'oil');
check('Route C fills the lamp', routeC.memory.filledLamp && !routeC.invRef.has('oil'));
act(routeC, apiC, 'lamp', 'lamp', 'rag');
check('Route C cleans the lens', routeC.memory.cleanedLens);
act(routeC, apiC, 'lamp', 'drawer');
check('Route C takes matches', routeC.memory.tookMatches && routeC.invRef.has('matches'));
act(routeC, apiC, 'lamp', 'lamp', 'matches');
check('Route C lights the lamp and reaches the ending', routeC.memory.litLamp && routeC.scene === 'end');
check('never-found ending says past the rocks, safe', apiC.said.at(-1).includes('past the rocks, safe'));
check('never-found ending recap says No lucky button', apiC.said.at(-1).includes('No lucky button'));
check('Route C never took or traded the button', !routeC.memory.tookButton && !routeC.memory.buttonTraded);

// --- r4: logbook clue text, staged-failure equivalence, route keepsakes ---
const firstEntryText = logbookEntry(createMemory())[0][1];
check('first logbook entry says the gull hoards bright things', firstEntryText.includes('hoards bright things'));
check('first logbook entry says silver turns his head', firstEntryText.includes('Silver turns his head'));
check('first logbook entry names the bench drawer button', firstEntryText.includes('bench drawer'));
check('keepsake items exist with readable names',
  ITEMS.scale.name === 'Silver Scale' && ITEMS.cap.name === 'Bottle Cap');
check('keepsake verbs name the collectibles',
  ITEMS.scale.verb === 'Look at Silver Scale' && ITEMS.cap.verb === 'Look at Bottle Cap');

const { state: failShot, api: failShotApi } = newState('lamp');
Object.assign(failShot.memory, { unlocked: true, gotKey: true, tookOil: true });
failShot.invRef.add('key'); failShot.invRef.add('oil'); failShot.invRef.selected = 'rag';
act(failShot, failShotApi, 'lamp', 'lamp', 'rag');
check('fail staging action sets wipedBeforeOil from the real act', failShot.memory.wipedBeforeOil);
check('fail dialogue says oil first, as the logbook says', hintHas(failShotApi, 'Oil first, as the logbook says'));
check('fail action leaves the lens uncleaned and lamp dry', !failShot.memory.cleanedLens && !failShot.memory.filledLamp);

check('ending recap points at the unclaimed dock glint', apiB.said.some(s => s.includes('glints on the dock')));
check('trade-route keepsake is visible in the ending', visible(routeB, 'end', 'keepsake'));
check('trade-route keepsake label is Take Silver Scale', label(routeB, 'end', 'keepsake') === 'Take Silver Scale');
act(routeB, apiB, 'end', 'keepsake');
check('trade route takes the Silver Scale into inventory', routeB.memory.keepsakeTaken && routeB.invRef.has('scale'));
check('trade keepsake Bram line: trades fair to the end', hintHas(apiB, 'trades fair to the end'));
const tradeBramLine = apiB.said.at(-1);
check('keepsake hotspot hides after taking the scale', !visible(routeB, 'end', 'keepsake'));
check('Bram remembers the keepsake was taken', bramRemembers(routeB.memory, 'keepsakeTaken'));

check('fish-route keepsake label is Take Bottle Cap', label(routeA, 'end', 'keepsake') === 'Take Bottle Cap');
act(routeA, apiA, 'end', 'keepsake');
check('fish route takes the Bottle Cap into inventory', routeA.memory.keepsakeTaken && routeA.invRef.has('cap'));
check('fish keepsake Bram line: hoards bright things still', hintHas(apiA, 'hoards bright things still'));
check('Bram closing lines differ per route', tradeBramLine !== apiA.said.at(-1));
check('fish route never gains the scale, trade route never gains the cap',
  !routeA.invRef.has('scale') && !routeB.invRef.has('cap'));

console.log(`\n${step} steps, ${fails} failures`);
process.exit(fails ? 1 : 0);
