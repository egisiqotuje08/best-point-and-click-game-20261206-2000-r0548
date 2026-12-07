// puzzles.js — the story puzzle chain as named functions, then the hotspots that call them.
// One job: every solution follows from the story (the logbook's clues, Bram's order), never from combining everything.
import { bramGreeting, endingRecap, logbookEntry, bramRemembers } from './npc-memory.js';

// --- Named story puzzles, in story order. Two routes past the gull: feedGullForKey
// (silver fish) or tradeButtonForKey (lucky button); then unlock -> oil -> rag -> light. ---

export function feedGullForKey(s, api) {
  s.memory.fedGull = true; s.memory.keyDropped = true;
  api.inv.remove('fish'); api.sound.gull();
  return api.say([
    ['Nori', 'One silver fish. No chasing, no claws. Just supper.'], ['Gull', 'Kree! …Kree.'],
    ['Nori', 'He dropped something brass by the post. A key, traded fair.'],
  ]);
}

export function tradeButtonForKey(s, api) {
  s.memory.buttonTraded = true; s.memory.keyDropped = true;
  api.inv.remove('button'); api.sound.gull();
  return api.say([
    ['Nori', 'A shiny button for you, good gull. Brass for brass — a fair trade.'], ['Gull', 'Kree! A fine bright treasure.'],
    ['Nori', 'He drops the key by the post, then struts off wearing Bram’s luck.'],
  ]);
}

export function unlockLampRoomDoor(s, api) {
  s.memory.unlocked = true; api.sound.unlock();
  return api.say([['Nori', 'The key turns like it remembers the lock. Click. The lamp room is open.']]);
}

export function fillLampWithOil(s, api) {
  const m = s.memory;
  if (m.filledLamp) return api.say([['Nori', 'Already full. One more drop and it would spill.']]);
  m.filledLamp = true;
  api.inv.remove('oil');
  api.sound.pickup();
  return api.say([['Nori', 'Oil in, slow and steady. Now the lens — salt fog would scatter the light.']]);
}

export function cleanLensWithRag(s, api) {
  const m = s.memory;
  if (!m.filledLamp) { m.wipedBeforeOil = true;
    return api.say([['Nori', 'The rag only smears dry salt. Oil first, as the logbook says; then I can clean the lens.']]); }
  if (m.cleanedLens) return api.say([['Nori', 'It shines already. I can see my own whiskers in it.']]);
  m.cleanedLens = true;
  api.sound.click();
  return api.say([['Nori', 'Round and round with the rag. The salt fog lifts — the lens is clear as spring water.']]);
}

export function lightTheLamp(s, api) {
  const m = s.memory;
  if (!m.filledLamp) { m.litBeforeClean = true;
    return api.say([['Nori', 'A match on a dry lamp? It would flare and die. Oil first — Bram’s order.']]); }
  if (!m.cleanedLens) { m.litBeforeClean = true;
    return api.say([['Nori', 'Not yet. Light through a fogged lens scatters into nothing. The rag first.']]); }
  m.litLamp = true;
  api.sound.ignite();
  api.goScene('end', 520);
  return api.say(endingRecap(m));
}

// readKeepersLogbook — the clue source from the first minute: entries open both key
// routes and the lamp order, then change after each deed.
export function readKeepersLogbook(s, api) {
  return api.say(logbookEntry(s.memory));
}

// takeKeepsake — the gull's parting gift on the dock after the lamp is lit: a silver
// scale on the trade route, a polished bottle cap on the fish route. Bram's closing
// line differs per route, so the choice echoes past the ending dialogue.
export function takeKeepsake(s, api) {
  s.memory.keepsakeTaken = true; api.sound.pickup();
  if (s.memory.buttonTraded) {
    api.inv.add('scale');
    return api.say([
      ['Nori', 'A silver scale, left on the dock like a receipt.'],
      ['Bram', 'A silver scale for a silver button. He trades fair to the end, that one.'],
      ['Nori', 'The gull hoards bright things — and pays his debts in shine.'],
    ]);
  }
  api.inv.add('cap');
  return api.say([
    ['Nori', 'A bottle cap, polished bright. The gull’s treasure, offered in thanks.'],
    ['Bram', 'A bottle cap? Ha! He hoards bright things still. Keep it, cat — you earned his respect.'],
    ['Nori', 'Supper for a key, and a cap for luck. Fair harbor arithmetic.'],
  ]);
}

export function takeLuckyButton(s, api) {
  s.memory.tookButton = true; api.inv.add('button'); api.sound.pickup();
  return api.say([['Nori', 'Bram’s lucky button. The gull might trade the key for its shine — or I could keep it for luck.']]);
}

// hotspotsFor returns the usable hotspots of a scene with their verbs and actions.
// Hotspots flagged optional are drawn with a smaller, dimmer marker (visual priority).
export function hotspotsFor(scene) {
  if (scene === 'lamp') return lampHotspots;
  if (scene === 'end') return endHotspots;
  return harborHotspots;
}

const harborHotspots = [
  {
    id: 'bram', x: 606, y: 364, w: 110, h: 176, walkX: 600,
    label: () => 'Talk to Bram',
    act: (s, item, api) => {
      if (item === 'button') return api.say([['Bram', 'The gull may trade you his key for that shine — or keep the button for luck, if you like.']]);
      if (item === 'fish') return api.say([['Bram', 'For me? No — that fish is for the gull, Nori. He holds my key.']]);
      if (item) return api.say([['Bram', 'Keep that, cat. You will need it more than I will.']]);
      api.sound.purr();
      return api.say(bramGreeting(s.memory));
    },
  },
  {
    id: 'gull', x: 430, y: 356, w: 96, h: 60, walkX: 430,
    label: (s, item) => item === 'button' && !s.memory.keyDropped ? 'Trade Lucky Button'
      : item === 'fish' ? 'Give Fish to Gull' : 'Look at Gull',
    act: (s, item, api) => {
      const m = s.memory;
      if (item === 'button' && !m.keyDropped) return tradeButtonForKey(s, api);
      if (item === 'button') return api.say([['Nori', m.buttonTraded ? 'He already wears the button I traded him. That shine is his now.' : 'He already traded the key for supper. The button stays with me — for luck.']]);
      if (item === 'rag') { m.ragToGull = true;
        return api.say([['Nori', 'He gives the rag a doubtful peck. Not shiny enough — a silver fish, or Bram’s button, might tempt him.']]); }
      if (item === 'fish') {
        if (m.keyDropped) return api.say([['Nori', 'The treaty is done — the key is already mine. This fish is supper, not diplomacy.']]);
        return feedGullForKey(s, api);
      }
      if (m.buttonTraded) return api.say([['Nori', 'The gull wears Bram’s button like a medal. Our bargain is done.']]);
      if (m.fedGull) return api.say([['Nori', 'He preens like he invented kindness. We are friends now.']]);
      return api.say([
        ['Nori', 'The gull sits on Bram’s key like it is an egg. He is not evil. He is hungry.'],
        ['Nori', m.knowsButton ? 'Bram’s logbook says he trades for shine — silver fish, or the lucky button.' : 'Bram said he loves something silver. There is a bucket on the dock — and a logbook on his bench.'],
      ]);
    },
  },
  {
    id: 'key', x: 492, y: 478, w: 44, h: 30, walkX: 500,
    visible: s => s.memory.keyDropped && !s.memory.gotKey, label: () => 'Take Brass Key',
    act: (s, item, api) => {
      s.memory.gotKey = true; api.inv.add('key'); api.sound.pickup();
      return api.say([['Nori', 'The brass key, still warm from the gull. The lamp room door will open now.']]);
    },
  },
  {
    id: 'bucket', x: 146, y: 444, w: 64, h: 46, walkX: 220,
    label: s => s.memory.keyDropped ? 'Look in Bucket' : s.memory.knowsSilver ? 'Take Fish' : 'Look in Bucket',
    act: (s, item, api) => {
      const m = s.memory;
      if (m.keyDropped) return api.say([['Nori', m.buttonTraded ? 'The treaty is signed in brass; the gull has his button, and this fish can stay.' : 'Empty. One fish was the whole treaty, and it worked.']]);
      if (api.inv.has('fish')) return api.say([['Nori', 'One fish is enough for one gull. Probably.']]);
      if (!m.knowsSilver) { m.sawFish = true;
        return api.say([['Nori', 'A silver fish glints beneath the bucket’s shadow. Bram’s logbook on the bench might say who wants it.']]); }
      m.sawFish = true; api.inv.add('fish'); api.sound.pickup();
      return api.say([['Nori', 'A silver fish, fresh from the bucket. Gull diplomacy, ready.']]);
    },
  },
  {
    id: 'oil', x: 886, y: 432, w: 42, h: 50, walkX: 860,
    visible: s => !s.memory.tookOil, label: () => 'Take Oil Can',
    act: (s, item, api) => {
      s.memory.tookOil = true;
      api.inv.add('oil');
      api.sound.pickup();
      return api.say([['Nori', 'The oil can. Heavy, sloshing, exactly what a dead lamp wants.']]);
    },
  },
  {
    id: 'door', x: 1012, y: 394, w: 58, h: 80, walkX: 980,
    label: (s, item) => item === 'key' ? 'Unlock Lamp Room Door' : s.memory.unlocked ? 'Climb to Lamp Room' : 'Open Lamp Room Door',
    act: (s, item, api) => {
      const m = s.memory;
      if (m.unlocked) {
        api.goScene('lamp', 200);
        return api.say([['Nori', 'Up the winding stairs, past forty years of Bram’s footprints.']]);
      }
      if (item === 'key') return unlockLampRoomDoor(s, api);
      if (api.inv.has('key')) return api.say([['Nori', 'Locked. I have the brass key — I should use it on this door.']]);
      m.triedLockedDoor = true;
      return api.say([['Nori', 'Locked fast. The gull trades the key for shine — a silver fish, or Bram’s button. His logbook on the bench tells both.']]);
    },
  },
  {
    id: 'lighthouse', optional: true, x: 985, y: 60, w: 100, h: 90, walkX: 900,
    label: () => 'Look at Lighthouse',
    act: (s, item, api) => api.say([
      ['Nori', 'The lamp glass is dark. Somewhere out there a ship is counting on it.'],
      ['Nori', 'Oil, a clean lens, and a match. In that order, like Bram always says.'],
    ]),
  },
  {
    id: 'logbook', optional: true, x: 734, y: 428, w: 52, h: 40, walkX: 758,
    label: () => 'Read Keeper\'s Logbook', act: (s, item, api) => readKeepersLogbook(s, api),
  },
  {
    id: 'benchDrawer', optional: true, pillBelow: true, x: 780, y: 458, w: 60, h: 38, walkX: 798,
    label: s => s.memory.knowsButton && !s.memory.tookButton && !s.memory.buttonTraded ? 'Take Lucky Button' : 'Open Bench Drawer',
    act: (s, item, api) => {
      const m = s.memory;
      if (!m.knowsButton) { m.drawerEarly = true;
        return api.say([['Nori', 'Cats do not pry in Bram’s drawer without a reason. His logbook on the bench might say what is worth seeking.']]); }
      if (!m.tookButton && !m.buttonTraded) return takeLuckyButton(s, api);
      if (m.buttonTraded) return api.say([['Nori', 'The drawer is empty now. The button rides proudly on a gull.']]);
      return api.say([['Nori', 'Just dust and a curl of old string in the drawer.']]);
    },
  },
];

const lampHotspots = [
  {
    id: 'lamp', x: 545, y: 120, w: 230, h: 310, walkX: 520,
    label: (s, item) => item === 'oil' ? 'Fill Lamp with Oil' : item === 'rag' ? 'Clean Lens with Rag' : item === 'matches' ? 'Light the Lamp' : 'Examine Lamp',
    act: (s, item, api) => {
      const m = s.memory;
      if (item === 'oil') return fillLampWithOil(s, api);
      if (item === 'rag') return cleanLensWithRag(s, api);
      if (item === 'matches') return lightTheLamp(s, api);
      if (item === 'fish') { m.fishToLens = true;
        return api.say([['Nori', 'A fish cannot polish a lens. Oil first, then the rag, then a match — Bram’s order.']]); }
      if (item === 'button') return api.say([['Nori', 'The button’s shine will not light the lamp. Oil first, then the rag and a match.']]);
      if (!m.filledLamp) return api.say([['Nori', 'Dry as a bone. The oil can first, then the rag, then a match.']]);
      if (!m.cleanedLens) return api.say([['Nori', 'Oil in. Now polish the lens — my rag was made for this.']]);
      return api.say([['Nori', 'Oil in, lens clear. All it wants now is a match. Bram keeps them in the drawer.']]);
    },
  },
  {
    id: 'telescope', optional: true, x: 930, y: 240, w: 140, h: 190, walkX: 900,
    label: () => 'Look through Telescope',
    act: (s, item, api) => {
      s.memory.sawShip = true; api.sound.click();
      return api.say([
        ['Nori', 'Through the brass tube: a ship, riding low, turning toward the rocks.'],
        ['Nori', 'Her bell rings twice. She is counting on this light. Hurry, paws.'],
      ]);
    },
  },
  {
    id: 'drawer', x: 1074, y: 374, w: 152, h: 100, walkX: 1030,
    label: s => s.memory.tookMatches ? 'Look in Drawer' : 'Open Drawer',
    act: (s, item, api) => {
      if (!s.memory.tookMatches) {
        s.memory.tookMatches = true; api.inv.add('matches'); api.sound.pickup();
        return api.say([['Nori', 'Matches, dry and ready. Bram keeps them where the lamp can find them.']]);
      }
      return api.say([['Nori', 'Charts, twine, and spare wicks. No more matches.']]);
    },
  },
  {
    id: 'logbook', optional: true, x: 418, y: 160, w: 120, h: 64, walkX: 470,
    label: () => 'Read Keeper\'s Logbook', act: (s, item, api) => readKeepersLogbook(s, api),
  },
  {
    id: 'window', optional: true, x: 86, y: 66, w: 308, h: 228, walkX: 300,
    label: () => 'Look out Window',
    act: (s, item, api) => api.say([
      ['Nori', 'Dusk is draining out of the sky. The sea is turning the colour of slate.'],
      ['Nori', 'Somewhere below, Bram is watching the dark come in. He trusts me. Odd, and warm.'],
    ]),
  },
  {
    id: 'stairs', x: 26, y: 374, w: 98, h: 100, walkX: 150,
    label: () => 'Go Downstairs',
    act: (s, item, api) => {
      api.goScene('harbor', 960);
      return api.say([['Nori', 'Down again. The harbor smells of salt and fish and second chances.']]);
    },
  },
];

const endHotspots = [
  {
    id: 'bram', x: 606, y: 364, w: 110, h: 176, walkX: 600,
    label: () => 'Talk to Bram',
    act: (s, item, api) => {
      if (s.memory.buttonTraded) return api.say([['Bram', 'He wears my luck now. And wears it proudly, by the look of him.']]);
      return api.say(bramRemembers(s.memory, 'tookButton')
        ? [['Bram', 'That button kept me lucky for forty years. It looks better on you, Nori.']]
        : bramGreeting(s.memory));
    },
  },
  {
    id: 'gull', optional: true, pillBelow: true, x: 430, y: 356, w: 96, h: 60, walkX: 430, label: () => 'Look at Gull',
    act: (s, item, api) => {
      if (s.memory.buttonTraded) return api.say([['Nori', 'The gull wears the shiny button proudly. A fine medal for a fine friend.']]);
      if (s.memory.fedGull) return api.say([['Nori', 'He preens like he invented kindness. We are friends now.']]);
      return api.say([['Nori', 'The gull watches the bright lamp and the ship beyond. He seems content.']]);
    },
  },
  {
    id: 'ship', x: 272, y: 340, w: 244, h: 122, walkX: 430,
    label: () => 'Watch the Ship',
    act: (s, item, api) => api.say([['Nori', 'She slides past the rocks, bell ringing thanks into the dark. We did that.']]),
  },
  {
    id: 'keepsake', x: 540, y: 466, w: 46, h: 32, walkX: 545,
    visible: s => s.memory.litLamp && !s.memory.keepsakeTaken,
    label: s => s.memory.buttonTraded ? 'Take Silver Scale' : 'Take Bottle Cap',
    act: (s, item, api) => takeKeepsake(s, api),
  },
];
