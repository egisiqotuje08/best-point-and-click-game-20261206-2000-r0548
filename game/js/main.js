// main.js — game loop, click-to-walk (double-click runs), the verb cursor, and deterministic screenshot modes.
// One job: input, movement and frame composition — drawing lives in the scene painters.
import { drawScene } from './scene.js';
import { drawClickRipple } from './paint-kit.js';
import { Dialogue, roundRect } from './dialogue.js';
import { Inventory, ITEMS } from './inventory.js';
import { createMemory, endingRecap } from './npc-memory.js';
import { drawKeeperChecklist } from './keeper-checklist.js';
import { hotspotsFor } from './hotspots.js';
import { SoundBank } from './audio.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const W = 1280, H = 720;
const params = new URLSearchParams(location.search);
const shot = params.get('shot');

const state = {
  scene: 'harbor', memory: createMemory(), catX: 430, catDir: 1,
  walkPhase: 0, walking: false, targetX: null, pending: null, invRef: null,
  runSpeed: false, clickRipple: null,
};
const dialogue = new Dialogue();
const inv = new Inventory();
state.invRef = inv;
const sound = new SoundBank();
let mx = 660, my = 460, hover = null, t = 0, lastPointerDown = -Infinity;

const api = {
  inv, sound,
  say: lines => { dialogue.say(lines); dialogue.shown = shot ? 9999 : 0; setStatus(lines[0][1]); },
  goScene: (scene, x) => { state.scene = scene; state.catX = x; state.targetX = null; state.pending = null; },
};

function setStatus(text) { document.getElementById('status').textContent = text; }

function objective() {
  const m = state.memory;
  if (m.litLamp && !m.keepsakeTaken) return 'Goal: something bright glints by the gull’s post.';
  if (m.litLamp) return 'The light keeps. The ship is safe.';
  if (state.scene === 'lamp') {
    if (!m.filledLamp) return 'Goal: fill the lamp with oil.';
    if (!m.cleanedLens) return 'Goal: clean the lens with the rag.';
    if (m.sawShip && !m.plottedCourse) return 'Goal: plot her course on the chart — then light the lamp.';
    if (!m.tookMatches) return 'Goal: find a flame for the lamp.';
    return 'Goal: light the lamp.';
  }
  if (!m.keyDropped) {
    if (!m.metBram && !m.readLogbook) return 'Goal: talk to Bram — or read his logbook on the bench.';
    return 'Goal: get the brass key back from the gull.'; // objective only — the silver connection stays for the player to infer from Bram/logbook
  }
  if (!m.gotKey) return 'Now: take the brass key by the post.';
  if (!m.unlocked) return 'Goal: unlock the lamp room door with the key.';
  return 'Goal: climb to the lamp room.';
}

function visibleHotspots() { return hotspotsFor(state.scene).filter(h => !h.visible || h.visible(state)); }
// geom(h) resolves a hotspot's live geometry: hotspots with pos(state) (Bram, who
// climbs to the lighthouse steps mid-game) move; the rest keep their fixed box.
function geom(h) {
  return { ...h, ...(h.pos?.(state) || {}) };
}
function hotspotUnderCursor(x, y) {
  return visibleHotspots().find(h => {
    const g = geom(h);
    return x >= g.x && x <= g.x + g.w && y >= g.y && y <= g.y + g.h;
  }) || null;
}

function walkCatTo(x, pending) {
  state.targetX = Math.max(40, Math.min(1240, x));
  state.pending = pending || null;
  state.catDir = state.targetX >= state.catX ? 1 : -1;
  if (Math.abs(state.targetX - state.catX) < 6 && state.pending) { const p = state.pending; state.pending = null; p(); }
}

canvas.addEventListener('pointermove', e => {
  const r = canvas.getBoundingClientRect();
  mx = (e.clientX - r.left) * (W / r.width); my = (e.clientY - r.top) * (H / r.height);
  hover = hotspotUnderCursor(mx, my);
});

canvas.addEventListener('pointerdown', e => {
  sound.wake();
  const now = performance.now();
  state.runSpeed = now - lastPointerDown <= 350;
  lastPointerDown = now;
  const r = canvas.getBoundingClientRect();
  const x = (e.clientX - r.left) * (W / r.width), y = (e.clientY - r.top) * (H / r.height);
  mx = x; my = y;
  if (state.scene === 'end' && x > 1060 && y < 66) return resetGame();
  const slot = inv.slotAt(x, y);
  if (slot) { inv.selected = inv.selected === slot ? null : slot; sound.click(); return; }
  if (dialogue.advance()) { sound.click(); return; }
  const h = hotspotUnderCursor(x, y);
  if (h) {
    // Nori's pawprint marks the spot where her next action begins.
    state.clickRipple = { x, y, age: 0 };
    const item = inv.selected; inv.selected = null;
    walkCatTo(geom(h).walkX, () => h.act(state, item, api));
    sound.click();
  } else if (y < 545) walkCatTo(x);
});

canvas.addEventListener('dblclick', () => { state.runSpeed = true; });

window.addEventListener('keydown', e => {
  state.runSpeed = false;
  if (e.key === 'ArrowLeft') walkCatTo(state.catX - 90);
  if (e.key === 'ArrowRight') walkCatTo(state.catX + 90);
  if (e.key === ' ' || e.key === 'Enter') dialogue.advance();
});

function resetGame() {
  state.scene = 'harbor'; state.memory = createMemory(); state.catX = 430; inv.items = ['lantern', 'rag']; inv.selected = null;
  api.say([['Nori', 'Dusk again. The lamp is dark, and Bram is waiting. One more night, then.']]);
}

// drawHotspotMarkers makes usable things glow and names their verb at all times,
// so a still screenshot already shows three hotspots and what each one answers.
// Marker priority: essential hotspots get the full gold ring and 17px pill;
// optional ones (logbook, telescope, window) get a smaller, dimmer ring and 14px pill.
function drawHotspotMarkers() {
  for (const h of visibleHotspots()) {
    const g = geom(h);
    const optional = typeof g.optional === 'function' ? g.optional(state) : !!g.optional; // state-dimmed: spent props recede
    const cx = g.x + g.w / 2, cy = g.y - 8;
    const pulse = 0.65 + Math.sin(t * 3 + cx) * 0.25;
    if (optional) {
      ctx.fillStyle = `rgba(255,196,86,${pulse * 0.16})`;
      ctx.beginPath(); ctx.arc(cx, cy, 12 + Math.sin(t * 3 + cx) * 2, 0, 7); ctx.fill();
      ctx.fillStyle = `rgba(255,196,86,${pulse * 0.45})`;
      ctx.beginPath(); ctx.arc(cx, cy, 4, 0, 7); ctx.fill();
      ctx.strokeStyle = `rgba(255,233,168,${pulse * 0.45})`; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(cx, cy, 8, 0, 7); ctx.stroke();
    } else {
      ctx.fillStyle = `rgba(255,196,86,${pulse * 0.35})`;
      ctx.beginPath(); ctx.arc(cx, cy, 17 + Math.sin(t * 3 + cx) * 3, 0, 7); ctx.fill();
      ctx.fillStyle = `rgba(255,196,86,${pulse})`;
      ctx.beginPath(); ctx.arc(cx, cy, 6.5, 0, 7); ctx.fill();
      ctx.strokeStyle = `rgba(255,233,168,${pulse})`; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.arc(cx, cy, 12 + Math.sin(t * 3 + cx) * 2.5, 0, 7); ctx.stroke();
    }
    // Always-readable verb pill above the marker (below the hotspot when it would hit the title).
    const text = h.label(state, inv.selected);
    ctx.font = optional ? 'bold 12px system-ui, sans-serif' : 'bold 17px system-ui, sans-serif';
    const w = ctx.measureText(text).width + 20;
    let px = Math.max(6, Math.min(cx - w / 2 + (g.pillDx || 0), W - w - 6)); // pillDx: crowded neighbors nudge apart, never overlap
    let py = cy - 44;
    if (g.pillBelow) py = g.y + g.h + 8; // crowded spots: pill under the hotspot instead
    if (py < 66 && cx < 560) py = g.y + g.h + 8;
    if (py < 6) py = 6;
    const pillH = optional ? 22 : 30;
    // Receded pills reveal by proximity: optional labels appear only near the
    // cursor (or on hover), so the frame names the few verbs that matter now.
    const nearCursor = Math.hypot(mx - cx, my - (g.y + g.h / 2)) < 300;
    if (hover !== h && (!optional || nearCursor)) { ctx.fillStyle = optional ? 'rgba(8,18,34,0.68)' : 'rgba(8,18,34,0.88)'; // hovered: 21px cursor chip names it, pill yields — one label per verb
    roundRect(ctx, px, py, w, pillH, 8); ctx.fill();
    ctx.strokeStyle = optional ? 'rgba(200,180,140,0.5)' : 'rgba(255,196,86,0.9)';
    ctx.lineWidth = optional ? 1.2 : 1.8; ctx.stroke();
    ctx.fillStyle = optional ? '#9c8f6f' : '#f4ecd8'; ctx.textAlign = 'center';
    ctx.fillText(text, px + w / 2, py + (optional ? 16 : 21)); }
    if (hover === h) {
      ctx.strokeStyle = 'rgba(255,233,168,0.95)'; ctx.lineWidth = 3;
      roundRect(ctx, g.x, g.y, g.w, g.h, 10); ctx.stroke();
    }
  }
}

// drawVerbCursor draws the paw cursor plus the verb label naming what will answer back.
function drawVerbCursor() {
  ctx.save(); ctx.translate(mx, my);
  ctx.fillStyle = '#ffc456'; ctx.beginPath(); ctx.arc(0, 2, 6, 0, 7); ctx.fill();
  for (const [dx, dy] of [[-8, -5], [-3, -9], [3, -9], [8, -5]]) { ctx.beginPath(); ctx.arc(dx, dy, 3, 0, 7); ctx.fill(); }
  ctx.strokeStyle = 'rgba(8,18,34,0.8)'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(0, 2, 6, 0, 7); ctx.stroke();
  ctx.restore();
  const label = hover ? hover.label(state, inv.selected) : (inv.selected ? ITEMS[inv.selected].verb + '…' : null);
  if (label) {
    ctx.font = 'bold 21px system-ui, sans-serif';
    const w = ctx.measureText(label).width + 26;
    const x = Math.min(mx + 18, W - w - 8), y = Math.max(8, my - 44);
    ctx.fillStyle = 'rgba(8,18,34,0.92)'; roundRect(ctx, x, y, w, 34, 9); ctx.fill();
    ctx.strokeStyle = '#ffc456'; ctx.lineWidth = 2; ctx.stroke();
    ctx.fillStyle = '#f4ecd8'; ctx.textAlign = 'left'; ctx.fillText(label, x + 13, y + 23);
  }
}

function drawObjective() {
  // The checklist panel carries the chain (ticked deeds + route note) and the
  // current goal as its last line — progress reads in any still frame.
  drawKeeperChecklist(ctx, state.memory, objective());
  if (state.scene === 'end') {
    ctx.fillStyle = '#5a3d12'; roundRect(ctx, 1060, 18, 196, 40, 10); ctx.fill();
    ctx.strokeStyle = '#ffc456'; ctx.lineWidth = 2; ctx.stroke();
    ctx.fillStyle = '#f4ecd8'; ctx.font = 'bold 18px system-ui'; ctx.textAlign = 'center';
    ctx.fillText('↻ Play again', 1158, 44);
  }
}

function frame(now) {
  const dt = Math.min(0.05, (now - (frame.last || now)) / 1000); frame.last = now;
  if (!shot) t += dt;
  // The arrival cue ages in play but stays frozen with staged story moments.
  if (!shot && state.clickRipple) { state.clickRipple.age += dt; if (state.clickRipple.age > 0.35) state.clickRipple = null; }
  // Screenshot staging freezes movement so the staged walk pose survives to capture.
  if (!shot) {
    if (state.targetX !== null) {
      const d = state.targetX - state.catX, step = (state.runSpeed ? 900 : 560) * dt;
      if (Math.abs(d) <= step) {
        state.catX = state.targetX; state.targetX = null; state.walking = false; state.runSpeed = false;
        if (state.pending) { const p = state.pending; state.pending = null; p(); }
      } else { state.catX += Math.sign(d) * step; state.walking = true; state.walkPhase += dt * 11; }
    } else state.walking = false;
  }
  dialogue.tick(dt);
  drawScene(ctx, state, t);
  drawHotspotMarkers();
  drawClickRipple(ctx, state.clickRipple);
  drawObjective();
  dialogue.draw(ctx, W);
  inv.draw(ctx);
  drawVerbCursor();
  requestAnimationFrame(frame);
}

// applyShot stages a deterministic scene for screenshots (shots.json: start / key / done / end; logbook + fail kept for evidence).
function applyShot() {
  t = 2.5;
  if (shot === 'start') {
    Object.assign(state.memory, { metBram: true, talks: 1, readLogbook: true, knowsSilver: true, knowsButton: true });
    state.catX = 398;
    inv.items = ['lantern', 'rag']; inv.selected = null;
    // The glinting fish in the bucket makes the opening clue unmistakable.
    mx = 178; my = 466; hover = hotspotUnderCursor(mx, my);
    api.say([['Bram', 'That gull has an eye for silver. I wrote the useful bits in my logbook on the bench.']]);
  } else if (shot === 'logbook') {
    // Real logbook action, cat frozen mid-stride toward the bench: clue in play,
    // click-to-walk pose, verb cursor and hover outline in one frame.
    state.scene = 'harbor';
    inv.items = ['lantern', 'rag']; inv.selected = null;
    state.catX = 475; state.catDir = 1; state.walking = true; state.walkPhase = 1.57; state.targetX = 758;
    mx = 745; my = 460; hover = hotspotUnderCursor(mx, my);
    visibleHotspots().find(h => h.id === 'logbook').act(state, null, api);
  } else if (shot === 'fail') {
    // Real premature action: rag on a dry lens. The failure dialogue, the wrong
    // item still selected, and the lamp-room state all come from the act itself.
    Object.assign(state.memory, { metBram: true, readLogbook: true, knowsSilver: true, knowsButton: true, fedGull: true, keyDropped: true, gotKey: true, unlocked: true, tookOil: true, sawShip: true });
    inv.items = ['lantern', 'rag', 'key', 'oil']; inv.selected = 'rag';
    state.scene = 'lamp'; state.catX = 520;
    mx = 660; my = 260; hover = hotspotUnderCursor(mx, my);
    visibleHotspots().find(h => h.id === 'lamp').act(state, 'rag', api);
    inv.selected = 'rag';
  } else if (shot === 'key') {
    // Fish route just won: feather burst, key glinting, Bram pointing at the bucket,
    // Nori mid-stride — walking, selection and verb cursor in one frame.
    Object.assign(state.memory, {
      metBram: true, readLogbook: true, knowsSilver: true, knowsButton: true,
      sawFish: true, tookButton: false, fedGull: true, keyDropped: true,
      gotKey: false, buttonTraded: false,
    });
    state.scene = 'harbor';
    state.clickRipple = { x: 514, y: 493, age: 0.12 }; // staged pawprint: action resolving on arrival
    state.catX = 400; state.catDir = 1; state.walking = true; state.walkPhase = 1.57; state.targetX = 500;
    inv.items = ['lantern', 'rag']; inv.selected = null; // cover strip: the two starting objects, labeled
    mx = 514; my = 493; hover = hotspotUnderCursor(mx, my);
    api.say([
      ['Bram', 'You read my logbook, fed the gull from that bucket instead of chasing him, Nori — and he dropped my key.'],
      ['Bram', 'Take it: the lamp is dry, the glass is salt-blind, and a ship is coming.'],
    ]);
  } else if (shot === 'done') {
    // Interaction completed: lens just cleaned (sparkle burst on the glass),
    // Bram's thrown matches caught — matches in inventory, cursor ready to light.
    Object.assign(state.memory, {
      metBram: true, readLogbook: true, knowsSilver: true, knowsButton: true,
      fedGull: true, keyDropped: true, gotKey: true, unlocked: true,
      tookOil: true, filledLamp: true, cleanedLens: true, bramThrewMatches: true,
      tookMatches: true, sawShip: true, plottedCourse: true, buttonTraded: false,
    });
    inv.items = ['lantern', 'rag', 'key', 'matches']; inv.selected = 'matches';
    state.scene = 'lamp'; state.catX = 520;
    mx = 660; my = 260; hover = hotspotUnderCursor(mx, my);
    api.say([
      ['Bram', 'Clean as spring water, that lens! Catch — spare matches, from below!'],
      ['Nori', 'Caught. Oil in, lens clear, flame in paw. Light it, then.'],
    ]);
  } else if (shot === 'end') {
    Object.assign(state.memory, { metBram: true, readLogbook: true, knowsSilver: true, knowsButton: true, tookButton: true, buttonTraded: true, keyDropped: true, gotKey: true, unlocked: true, tookOil: true, filledLamp: true, cleanedLens: true, tookMatches: true, sawShip: true, plottedCourse: true, litLamp: true, fedGull: false, keepsakeTaken: false });
    inv.items = ['lantern', 'rag', 'key']; inv.selected = null;
    state.scene = 'end'; state.catX = 455;
    mx = 563; my = 482; hover = hotspotUnderCursor(mx, my);
    // The real ending recap, staged on Bram's route-memory line.
    api.say(endingRecap(state.memory));
    dialogue.index = 1; dialogue.shown = 9999;
  } else {
    api.say([
      ['Nori', 'Dusk. The lighthouse lamp has gone dark, and a ship is coming.'],
      ['Nori', 'I am Nori, the lighthouse cat. Bram the keeper is waiting by the steps. Click him.'],
    ]);
  }
}

applyShot();
requestAnimationFrame(frame);
