// characters.js — character painters with strong silhouettes: Nori the cat, Keeper Bram, and the gull.
// One job: draw the three actors every scene shares.
import { shadow } from './paint-kit.js';

// drawCatNori — the lighthouse cat: orange tabby, red collar, readable at a glance.
export function drawCatNori(ctx, x, y, dir, phase, walking) {
  shadow(ctx, x, y + 4, 38);
  ctx.save(); ctx.translate(x, y); ctx.scale(dir * 1.45, 1.45);
  const bob = walking ? Math.abs(Math.sin(phase)) * 4 : Math.sin(phase * 0.4) * 1.5;
  ctx.translate(0, -bob);
  // Tail with a pale tip.
  ctx.strokeStyle = '#e07b2a'; ctx.lineWidth = 8; ctx.lineCap = 'round';
  const tail = Math.sin(phase * 0.9) * 7;
  ctx.beginPath(); ctx.moveTo(-24, -28); ctx.quadraticCurveTo(-46, -42, -41, -66 + tail); ctx.stroke();
  ctx.strokeStyle = '#ffe9a8'; ctx.lineWidth = 6;
  ctx.beginPath(); ctx.moveTo(-42, -58 + tail); ctx.quadraticCurveTo(-41, -63 + tail, -41, -66 + tail); ctx.stroke();
  // Legs with paws; while walking the front paws lift in turn, so the stride
  // reads even in a still frame (click-to-walk evidence).
  const leg = walking ? Math.sin(phase) * 9 : 0;
  const liftA = walking ? Math.max(0, Math.sin(phase)) * 7 : 0;
  const liftB = walking ? Math.max(0, -Math.sin(phase)) * 7 : 0;
  ctx.fillStyle = '#d96f1e';
  ctx.fillRect(-21 + leg * 0.4, -13, 8, 15); ctx.fillRect(12 - leg * 0.4, -13 - liftB, 8, 15 - liftB);
  ctx.fillRect(-21 - leg * 0.4, -13, 8, 15); ctx.fillRect(12 + leg * 0.4, -13 - liftA, 8, 15 - liftA);
  ctx.fillStyle = '#ffe9a8';
  ctx.fillRect(-21 + leg * 0.4, -3, 8, 4); ctx.fillRect(12 - leg * 0.4, -3 - liftB, 8, 4);
  ctx.fillRect(12 + leg * 0.4, -3 - liftA, 8, 4);
  // Body with tabby stripes and a cream chest.
  ctx.fillStyle = '#f08c2e'; ctx.beginPath(); ctx.ellipse(0, -24, 31, 18, 0, 0, 7); ctx.fill();
  ctx.strokeStyle = '#c85f14'; ctx.lineWidth = 3.5;
  for (const sx of [-14, -4, 6]) { ctx.beginPath(); ctx.moveTo(sx, -40); ctx.quadraticCurveTo(sx + 3, -30, sx, -20); ctx.stroke(); }
  ctx.fillStyle = '#ffe9a8'; ctx.beginPath(); ctx.ellipse(20, -20, 10, 9, 0.3, 0, 7); ctx.fill();
  // Head: ears with pink inners, muzzle, nose, whiskers, bright eye.
  ctx.fillStyle = '#f08c2e'; ctx.beginPath(); ctx.arc(29, -39, 16, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.moveTo(18, -49); ctx.lineTo(21, -64); ctx.lineTo(29, -51); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(31, -51); ctx.lineTo(39, -64); ctx.lineTo(42, -48); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#f2a7a7';
  ctx.beginPath(); ctx.moveTo(21, -52); ctx.lineTo(23, -59); ctx.lineTo(27, -52); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(34, -52); ctx.lineTo(38, -59); ctx.lineTo(39, -51); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#ffe9a8'; ctx.beginPath(); ctx.ellipse(36, -33, 8, 5.5, 0, 0, 7); ctx.fill();
  ctx.fillStyle = '#c85f6a'; ctx.beginPath(); ctx.moveTo(41, -36); ctx.lineTo(45, -34); ctx.lineTo(41, -32); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#14202e'; ctx.beginPath(); ctx.arc(34, -41, 3, 0, 7); ctx.fill();
  ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.arc(35, -42, 1.1, 0, 7); ctx.fill();
  ctx.strokeStyle = 'rgba(255,246,220,0.85)'; ctx.lineWidth = 1.4;
  for (const wy of [-34, -31]) { ctx.beginPath(); ctx.moveTo(40, wy); ctx.lineTo(54, wy - 2); ctx.stroke(); }
  // Collar and bell.
  ctx.fillStyle = '#b3402e'; ctx.fillRect(15, -29, 16, 6);
  ctx.fillStyle = '#ffc456'; ctx.beginPath(); ctx.arc(25, -21, 4, 0, 7); ctx.fill();
  ctx.fillStyle = '#8a6b42'; ctx.fillRect(23.5, -20, 3, 1.6);
  ctx.restore();
}

// drawKeeperBram — the old keeper: cap, beard, mustard scarf, lantern in hand.
export function drawKeeperBram(ctx, x, y, t) {
  shadow(ctx, x, y + 38, 42);
  ctx.save(); ctx.translate(x, y); ctx.scale(1.42, 1.42);
  const sway = Math.sin(t * 1.2) * 3;
  // Boots and legs.
  ctx.fillStyle = '#1b2a3f'; ctx.fillRect(-16, -2, 13, 28); ctx.fillRect(4, -2, 13, 28);
  ctx.fillStyle = '#2e1f12'; ctx.fillRect(-18, 24, 17, 6); ctx.fillRect(3, 24, 17, 6);
  // Coat with buttons, trim and pockets.
  ctx.fillStyle = '#31445e'; ctx.fillRect(-19, -62, 38, 64);
  ctx.fillStyle = '#3d5474'; ctx.fillRect(-19, -62, 10, 64);
  ctx.fillStyle = '#ffc456'; ctx.fillRect(-19, -36, 38, 4);
  for (const by of [-52, -44]) { ctx.beginPath(); ctx.arc(3, by, 2.2, 0, 7); ctx.fill(); }
  ctx.fillStyle = '#22344a'; ctx.fillRect(-15, -24, 10, 9); ctx.fillRect(6, -24, 10, 9);
  // Mustard scarf.
  ctx.fillStyle = '#d9a441'; ctx.fillRect(-12, -66, 24, 8);
  ctx.fillRect(6, -60, 7, 16);
  ctx.fillStyle = '#b3402e'; ctx.fillRect(6, -48, 7, 3);
  // Arms; the right one holds the lantern forward.
  ctx.fillStyle = '#31445e';
  ctx.fillRect(-28, -58 + sway, 10, 38); ctx.fillRect(18, -58 - sway, 10, 38);
  ctx.fillStyle = '#e8b98a';
  ctx.beginPath(); ctx.arc(-23, -18 + sway, 4.5, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.arc(23, -18 - sway, 4.5, 0, 7); ctx.fill();
  // Face: beard, nose, brows, kind eyes.
  ctx.fillStyle = '#e8b98a'; ctx.beginPath(); ctx.arc(0, -74, 15, 0, 7); ctx.fill();
  ctx.fillStyle = '#e8e0cc'; ctx.beginPath(); ctx.arc(0, -65, 12, 0.05 * Math.PI, 0.95 * Math.PI); ctx.fill();
  ctx.fillRect(-12, -70, 24, 5);
  ctx.fillStyle = '#d99a6a'; ctx.beginPath(); ctx.arc(0, -71, 3, 0, 7); ctx.fill();
  ctx.fillStyle = '#14202e'; ctx.beginPath(); ctx.arc(-5.5, -76, 2.1, 0, 7); ctx.arc(5.5, -76, 2.1, 0, 7); ctx.fill();
  ctx.strokeStyle = '#e8e0cc'; ctx.lineWidth = 2.2;
  ctx.beginPath(); ctx.moveTo(-9, -81); ctx.lineTo(-2, -82); ctx.moveTo(2, -82); ctx.lineTo(9, -81); ctx.stroke();
  ctx.fillStyle = 'rgba(217,122,90,0.5)'; ctx.beginPath(); ctx.arc(-10, -70, 3.4, 0, 7); ctx.arc(10, -70, 3.4, 0, 7); ctx.fill();
  // Keeper's cap with a brass badge.
  ctx.fillStyle = '#b3402e'; ctx.beginPath(); ctx.arc(0, -82, 16, Math.PI, 0); ctx.fill(); ctx.fillRect(-19, -84, 38, 6);
  ctx.fillStyle = '#8e2f20'; ctx.fillRect(-19, -79, 38, 3);
  ctx.fillStyle = '#ffc456'; ctx.beginPath(); ctx.arc(0, -89, 3.4, 0, 7); ctx.fill();
  // Lantern: warm glow, glass, handle.
  const lx = 26, ly = -12 - sway;
  const lg = ctx.createRadialGradient(lx, ly, 2, lx, ly, 34);
  lg.addColorStop(0, 'rgba(255,214,120,0.55)'); lg.addColorStop(1, 'rgba(255,214,120,0)');
  ctx.fillStyle = lg; ctx.beginPath(); ctx.arc(lx, ly, 34, 0, 7); ctx.fill();
  ctx.strokeStyle = '#ffc456'; ctx.lineWidth = 2.6;
  ctx.beginPath(); ctx.arc(lx, ly - 12, 5, Math.PI, 0); ctx.stroke();
  ctx.strokeRect(lx - 7, ly - 11, 14, 19);
  ctx.fillStyle = '#ffe9a8'; ctx.fillRect(lx - 5, ly - 9, 10, 15);
  ctx.fillStyle = '#fff6d8'; ctx.beginPath(); ctx.ellipse(lx, ly - 1, 3, 5, 0, 0, 7); ctx.fill();
  ctx.restore();
}

// drawGull — the key thief: white body, orange beak, hops once fed or traded with;
// wearingButton hangs Bram's traded lucky button on its chest, glinting.
export function drawGull(ctx, x, y, t, fed, wearingButton) {
  ctx.save(); ctx.translate(x, y); ctx.scale(1.3, 1.3);
  const hop = fed ? Math.abs(Math.sin(t * 3)) * 4 : 0; ctx.translate(0, -hop);
  ctx.fillStyle = '#ff8f3d'; ctx.fillRect(-4, -4, 3, 5); ctx.fillRect(4, -4, 3, 5); // feet
  ctx.fillStyle = '#eef2f5'; ctx.beginPath(); ctx.ellipse(0, -13, 21, 12, -0.2, 0, 7); ctx.fill();
  ctx.fillStyle = '#d7e1e9'; ctx.beginPath(); ctx.ellipse(-4, -14, 13, 7, -0.35, 0, 7); ctx.fill(); // folded wing
  ctx.strokeStyle = '#b9c8d4'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(-14, -17); ctx.quadraticCurveTo(-4, -12, 4, -15); ctx.stroke();
  ctx.fillStyle = '#eef2f5'; ctx.beginPath(); ctx.moveTo(-19, -16); ctx.lineTo(-30, -11); ctx.lineTo(-19, -8); ctx.closePath(); ctx.fill(); // tail
  ctx.beginPath(); ctx.arc(17, -21, 8.5, 0, 7); ctx.fill();
  ctx.fillStyle = '#ff8f3d'; ctx.beginPath(); ctx.moveTo(24, -21); ctx.lineTo(38, -17.5); ctx.lineTo(24, -15); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#c85f14'; ctx.beginPath(); ctx.arc(33, -17.5, 1.6, 0, 7); ctx.fill();
  ctx.fillStyle = '#14202e'; ctx.beginPath(); ctx.arc(19, -22, 2.1, 0, 7); ctx.fill();
  ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.arc(19.8, -22.8, 0.8, 0, 7); ctx.fill();
  if (wearingButton) {
    // A tiny cord hangs the traded button at the gull's chest.
    ctx.strokeStyle = '#8e6a3d'; ctx.lineWidth = 1.3;
    ctx.beginPath(); ctx.moveTo(11, -19); ctx.quadraticCurveTo(12, -14, 10, -10); ctx.stroke();
    const bx = 10, by = -8;
    ctx.fillStyle = '#b8873f'; ctx.beginPath(); ctx.arc(bx, by, 4.5, 0, 7); ctx.fill();
    ctx.strokeStyle = '#f2cf73'; ctx.lineWidth = 1.2; ctx.stroke();
    ctx.fillStyle = '#493a2b';
    for (const [hx, hy] of [[-1.5, -1.5], [1.5, -1.5], [-1.5, 1.5], [1.5, 1.5]]) {
      ctx.beginPath(); ctx.arc(bx + hx, by + hy, 0.65, 0, 7); ctx.fill();
    }
    const glint = 0.55 + (Math.sin(t * 5) + 1) * 0.2;
    ctx.strokeStyle = `rgba(255,245,195,${glint})`; ctx.lineWidth = 1.3;
    ctx.beginPath();
    ctx.moveTo(bx + 8, by - 8); ctx.lineTo(bx + 8, by - 3);
    ctx.moveTo(bx + 5.5, by - 5.5); ctx.lineTo(bx + 10.5, by - 5.5);
    ctx.stroke();
  }
  ctx.restore();
}
