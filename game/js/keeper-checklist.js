// keeper-checklist.js — Bram's keeper's notes HUD: the night's deductions at a glance,
// each note ticked by a remembered deed, the key note naming the route the player chose.
// One job: progress state and its panel — the goal text itself stays in main.js.
import { roundRect } from './dialogue.js';

// progressSteps(m) — the three deductions that save the ship, in story order. The
// first carries a route note once the key is won: fed or traded, Bram remembers which.
export function progressSteps(m) {
  return [
    {
      label: 'Win the key by shine',
      done: Boolean(m.keyDropped),
      note: m.buttonTraded ? 'lucky button traded' : m.fedGull ? (m.tookButton ? 'Silver Fish fed, button kept' : 'Silver Fish fed to gull') : 'fish or button',
    },
    { label: 'Open the lamp room', done: Boolean(m.unlocked), note: m.gotKey && !m.unlocked ? 'key in paw' : 'dry lamp above' },
    {
      label: 'Light it before she grounds',
      done: Boolean(m.litLamp),
      note: m.plottedCourse ? 'course plotted — oil, then cloth' : m.sawShip ? 'ship sighted — plot her course' : 'salt blinds the glass',
    },
  ];
}

// drawKeeperChecklist paints the panel under the title: a ticked box per finished
// deed, a gold ring on the step in hand, and the current goal as the last line, so
// any still frame shows where the story stands and what answers next.
export function drawKeeperChecklist(ctx, m, goalText) {
  const steps = progressSteps(m);
  const active = steps.findIndex(s => !s.done);
  const x = 24, y = 70, w = 472, rowH = 24, h = 44 + steps.length * rowH + 30;
  ctx.fillStyle = 'rgba(8,18,34,0.72)';
  roundRect(ctx, x, y, w, h, 10); ctx.fill();
  ctx.strokeStyle = 'rgba(255,196,86,0.55)'; ctx.lineWidth = 1.6; ctx.stroke();
  ctx.fillStyle = '#ffc456'; ctx.font = 'bold 14px system-ui, sans-serif'; ctx.textAlign = 'left';
  ctx.fillText("KEEPER'S NOTES — bright things win keys", x + 14, y + 21);
  steps.forEach((s, i) => {
    const ry = y + 46 + i * rowH;
    const bx = x + 14, by = ry - 13;
    if (s.done) {
      ctx.fillStyle = '#ffc456'; roundRect(ctx, bx, by, 15, 15, 3); ctx.fill();
      ctx.strokeStyle = '#14202e'; ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.moveTo(bx + 3.5, by + 7.5); ctx.lineTo(bx + 6.5, by + 11); ctx.lineTo(bx + 11.5, by + 4); ctx.stroke();
    } else {
      ctx.strokeStyle = i === active ? '#ffe9a8' : 'rgba(244,236,216,0.45)'; ctx.lineWidth = i === active ? 2.2 : 1.5;
      roundRect(ctx, bx, by, 15, 15, 3); ctx.stroke();
    }
    ctx.font = (i === active ? 'bold ' : '') + '16px system-ui, sans-serif';
    ctx.fillStyle = s.done ? '#d8cba8' : i === active ? '#f4ecd8' : '#a99a7d';
    const label = s.label + (s.note ? ' — ' + s.note : '');
    ctx.fillText(label, bx + 24, ry, w - 52);
  });
  ctx.fillStyle = '#ffe9a8'; ctx.font = 'italic 15px system-ui, sans-serif';
  ctx.fillText(goalText, x + 14, y + h - 10, w - 28);
}
