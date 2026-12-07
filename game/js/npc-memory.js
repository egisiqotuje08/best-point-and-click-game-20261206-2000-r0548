// npc-memory.js — Keeper Bram remembers everything Nori does; his lines, the logbook, and the ending change with each deed.
// One job: NPC memory — bramRemembers(m, deed) is the single source of truth for remembered deeds.
export function createMemory() {
  return {
    metBram: false, fedGull: false, tookOil: false, gotKey: false,
    unlocked: false, filledLamp: false, cleanedLens: false, tookMatches: false,
    sawShip: false, litLamp: false, talks: 0,
    sawFish: false, readLogbook: false, logbookFinal: false, tookButton: false,
    knowsSilver: false, knowsButton: false, keyDropped: false, buttonTraded: false,
    triedLockedDoor: false, wipedBeforeOil: false, litBeforeClean: false,
    ragToGull: false, fishToLens: false, drawerEarly: false, keepsakeTaken: false,
  };
}

const rememberedDeeds = {
  fedGull: 'fedGull', gotKey: 'gotKey', unlocked: 'unlocked', sawShip: 'sawShip',
  cleanedLens: 'cleanedLens', litLamp: 'litLamp', tookButton: 'tookButton',
  buttonTraded: 'buttonTraded', keyDropped: 'keyDropped', knowsSilver: 'knowsSilver',
  knowsButton: 'knowsButton', readLogbook: 'readLogbook', keepsakeTaken: 'keepsakeTaken',
};

// bramRemembers(m, deed) — true when Bram has witnessed (or heard of) the deed.
export function bramRemembers(m, deed) {
  const flag = rememberedDeeds[deed];
  return Boolean(flag && m && m[flag]);
}

// bramGreeting returns Bram's dialogue for the current memory state — route-aware:
// the fish route and the button-trade route each get their own remembered lines.
export function bramGreeting(m) {
  m.talks++;
  if (bramRemembers(m, 'buttonTraded') && !bramRemembers(m, 'gotKey')) {
    m.metBram = true; m.knowsSilver = true;
    return [
      ['Bram', 'My lucky button — on a gull! Ha! He dropped the brass key by the post for it.'],
      ['Bram', 'Take the key, Nori. A fair trade is a fair trade.'],
    ];
  }
  if (m.tookButton && !m.buttonTraded && !m.keyDropped) {
    m.metBram = true; m.knowsSilver = true;
    return [
      ['Bram', 'That is my lucky button in your paws. The gull trades the key for shine, so you could offer it to him.'],
      ['Bram', 'Or keep it for luck and bring him a silver fish instead. Your choice, cat.'],
    ];
  }
  if (!m.metBram) {
    m.metBram = true;
    m.knowsSilver = true;
    return [
      ['Bram', 'Nori! The lamp died at dusk and my old knees will not climb tonight.'],
      ['Bram', 'A gull holds the brass key and trades it for shine: silver fish in the dock bucket, or my lucky button. The logbook on the bench says where the button is.'],
      ['Bram', 'And the lens is fogged with salt. Oil can is by the steps. You know what to do, cat.'],
    ];
  }
  if (bramRemembers(m, 'buttonTraded') && bramRemembers(m, 'gotKey') && !bramRemembers(m, 'unlocked')) return [
    ['Bram', 'A fair trade, and a fine one: take that key up the stairs and open the lamp room.'],
  ];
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
    ['Bram', bramRemembers(m, 'fedGull') ? 'The gull still watches you. Friends now, eh?' : 'The gull, Nori. Something silver first — or my button, if you would rather trade. He is not a villain, only hungry.'],
    ['Bram', 'Oil by the steps, rag in your paws, key from the gull. Then climb.'],
  ];
}

// logbookEntry returns the keeper's logbook page for the current deeds — readable on the
// harbor bench from the first minute, it is the clue source: the first entry opens both
// key routes (silver fish, lucky button) and the lamp order; later entries track each deed.
export function logbookEntry(m) {
  m.readLogbook = true;
  m.knowsSilver = true;
  m.knowsButton = true;
  let entry;
  if (m.litLamp) {
    entry = 'The lamp is lit; its beam guides the ship safely past the rocks.';
  } else if (m.cleanedLens) {
    m.logbookFinal = true;
    entry = 'The lens is clear. Strike a match to light the lamp; Bram’s lucky button still sleeps in the bench drawer if you have not taken or traded it.';
  } else if (m.filledLamp) {
    entry = 'The lamp is full of oil. Now polish the lens in slow circles with the rag; the matches are in the lamp-room drawer.';
  } else if (m.unlocked) {
    entry = 'The lamp room is open. Fill the lamp with oil before polishing the lens; then find the matches in the drawer.';
  } else if (m.keyDropped) {
    entry = 'The brass key lies down by the post. The oil can is by the cottage steps; fill the lamp before polishing the lens with the rag.';
  } else {
    entry = 'The gull hoards bright things. Silver turns his head: a silver fish in the dock bucket, or Bram’s lucky button in the bench drawer. For the lens, oil first, then rag—rag on dry salt only smears—then matches from the lamp-room drawer.';
  }
  const noriLine = m.litLamp
    ? 'The beam is bright; now watch the ship pass safely.'
    : m.cleanedLens
      ? 'The lens is clear; I should strike a match next.'
      : m.filledLamp
        ? 'Oil is in; slow circles with the rag will clear the lens.'
        : m.unlocked
          ? 'I should fill the lamp before I polish the lens.'
          : m.keyDropped
            ? 'The key is by the post; I should fetch it and follow the oil-first order.'
            : 'Two ways past the gull, and the lamp order written plain. Bram’s book earns its keep.';
  return [
    ['Logbook', entry],
    ['Nori', noriLine],
  ];
}

// endingRecap builds the final dialogue from every remembered deed — three button
// variants: traded to the gull, kept for luck, or never found.
export function endingRecap(m) {
  const lines = [['Nori', 'The lamp caught. The beam turned, slow and sure, across the black water.']];
  if (m.buttonTraded) {
    lines.push(['Bram', 'You traded my button to the thief instead of chasing him. That is why he gave the key back.']);
    lines.push(['Bram', 'He wears my luck now — fair trade, the light is lit.']);
  } else if (m.fedGull) {
    lines.push(['Bram', 'You fed the thief instead of chasing him. That is why he gave the key back.']);
  }
  if (m.sawShip) lines.push(['Bram', 'You spotted her through the telescope before I even heard her bell.']);
  if (m.cleanedLens) lines.push(['Bram', 'And you polished that lens till it shone like the day it was cast.']);
  if (!m.buttonTraded && m.tookButton) {
    lines.push(['Bram', 'You carried my lucky button up those stairs, and it brought luck with it. Keep it, Nori.']);
  } else if (!m.buttonTraded) {
    lines.push(['Bram', 'No lucky button tonight — just a cat, a rag, and a stubborn light. Luck enough.']);
  }
  if (!m.keepsakeTaken) lines.push(['Nori', 'Wait — something bright glints on the dock by the gull’s post.']);
  lines.push(['Bram', 'The ship is past the rocks, safe. Forty years, and tonight the cat kept the light.']);
  lines.push(['Nori', 'Somebody had to. Now — about that fish you promised.']);
  return lines;
}
