// npc-memory.js — Keeper Bram remembers everything Nori does; his lines, the logbook, and the ending change with each deed.
// One job: NPC memory — bramRemembers(m, deed) is the single source of truth for remembered deeds.
export function createMemory() {
  return {
    metBram: false, fedGull: false, tookOil: false, gotKey: false,
    unlocked: false, filledLamp: false, cleanedLens: false, tookMatches: false,
    sawShip: false, litLamp: false, talks: 0,
    sawFish: false, readLogbook: false, logbookFinal: false, tookButton: false,
  };
}

const rememberedDeeds = {
  fedGull: 'fedGull', gotKey: 'gotKey', unlocked: 'unlocked', sawShip: 'sawShip',
  cleanedLens: 'cleanedLens', litLamp: 'litLamp', tookButton: 'tookButton',
};

// bramRemembers(m, deed) — true when Bram has witnessed (or heard of) the deed.
export function bramRemembers(m, deed) {
  const flag = rememberedDeeds[deed];
  return Boolean(flag && m && m[flag]);
}

// bramGreeting returns Bram's dialogue for the current memory state.
export function bramGreeting(m) {
  m.talks++;
  if (!m.metBram) {
    m.metBram = true;
    return [
      ['Bram', 'Nori! The lamp died at dusk and my old knees will not climb tonight.'],
      ['Bram', 'A gull stole the brass key to the lamp room. He loves something silver — there may be silver fish in the dock bucket.'],
      ['Bram', 'And the lens is fogged with salt. Oil can is by the steps. You know what to do, cat.'],
    ];
  }
  if (bramRemembers(m, 'litLamp')) return [
    ['Bram', 'Look at her sweep the water. Forty years I kept that light, Nori.'],
    ['Bram', 'Tonight the cat kept it. I will not forget that.'],
  ];
  if (bramRemembers(m, 'fedGull') && !bramRemembers(m, 'gotKey')) return [
    ['Bram', 'You fed that thief of a gull? Ha! He remembers kindness. So do I.'],
    ['Bram', 'He dropped my brass key by the post. Take it — the lamp room is yours.'],
  ];
  if (bramRemembers(m, 'gotKey') && !bramRemembers(m, 'unlocked')) return [
    ['Bram', 'That key opens the lamp room, top of the stairs. Mind the fogged lens.'],
  ];
  if (bramRemembers(m, 'unlocked')) return [
    ['Bram', 'Oil first, then a clean lens, then the match. In that order, like always.'],
    ['Bram', bramRemembers(m, 'sawShip') ? 'And hurry — you saw the ship yourself through my telescope.' : 'A ship is due past the rocks before full dark.'],
  ];
  return [
    ['Bram', bramRemembers(m, 'fedGull') ? 'The gull still watches you. Friends now, eh?' : 'The gull, Nori. Something silver first. He is not a villain, only hungry.'],
    ['Bram', 'Oil by the steps, rag in your paws, key from the gull. Then climb.'],
  ];
}

// logbookEntry returns the keeper's logbook page for the current deeds — the scene rewards re-reading.
// The final entry (lens clean) reveals Bram's lucky button in the drawer: an optional beat that changes the ending.
export function logbookEntry(m) {
  m.readLogbook = true;
  let entry;
  if (bramRemembers(m, 'cleanedLens')) {
    m.logbookFinal = true;
    entry = bramRemembers(m, 'litLamp')
      ? 'Lens polished; lamp lit. Bram hid his lucky button in the drawer. He says it brings a safe passage home.'
      : 'The lens is clear at last. Bram’s lucky button is hidden in the drawer; he says it brings a safe passage home.';
  } else if (m.filledLamp) {
    entry = 'The lamp is full of oil. A clean lens and a match are still needed.';
  } else if (bramRemembers(m, 'unlocked')) {
    entry = 'The lamp room is unlocked. Find the oil, fill the lamp, and clear the lens.';
  } else if (bramRemembers(m, 'fedGull')) {
    entry = 'The gull accepted a meal. Perhaps it will return the brass key.';
  } else {
    entry = 'A hungry gull has the key. It may want silver fish from the dock bucket.';
  }
  const noriLine = bramRemembers(m, 'cleanedLens')
    ? 'A lucky button in the drawer? I should take a look.'
    : 'I’ll remember that. Bram writes like the sea is listening.';
  return [
    ['Logbook', entry],
    ['Nori', noriLine],
  ];
}

// endingRecap builds the final dialogue from every remembered deed.
export function endingRecap(m) {
  const lines = [['Nori', 'The lamp caught. The beam turned, slow and sure, across the black water.']];
  if (m.fedGull) lines.push(['Bram', 'You fed the thief instead of chasing him. That is why he gave the key back.']);
  if (m.sawShip) lines.push(['Bram', 'You spotted her through the telescope before I even heard her bell.']);
  if (m.cleanedLens) lines.push(['Bram', 'And you polished that lens till it shone like the day it was cast.']);
  if (m.tookButton) lines.push(['Bram', 'My lucky button! I remember losing it in that drawer. Keep it, Nori; it belongs to you now.']);
  lines.push(['Bram', 'The ship is past the rocks, safe. Forty years, and tonight the cat kept the light.']);
  lines.push(['Nori', 'Somebody had to. Now — about that fish you promised.']);
  return lines;
}
