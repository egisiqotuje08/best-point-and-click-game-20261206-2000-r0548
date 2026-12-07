// scene-end.js — paints the ending: the lit beam sweeping the water, the ship safe past the rocks.
// One job: the ending scene, composed from the shared harbor props.
import { sky, sea, lighthouse, shadow, sceneTitle, gullSilhouette } from './paint-kit.js';
import { drawCatNori, drawKeeperBram, drawGull } from './characters.js';
import { lanternPost, crate, barrel, cottage, dock } from './scene-harbor.js';

export function paintEndingScene(ctx, s, t) {
  sky(ctx, '#081426', '#14304e', '#2a4a6b', t, true);
  // A shooting star, clear of the title and objective text.
  ctx.strokeStyle = 'rgba(255,250,230,0.7)'; ctx.lineWidth = 2.5;
  ctx.beginPath(); ctx.moveTo(168, 152); ctx.lineTo(226, 180); ctx.stroke();
  ctx.fillStyle = '#fff6d8'; ctx.beginPath(); ctx.arc(226, 180, 3, 0, 7); ctx.fill();
  sea(ctx, t, true);
  dock(ctx, t);
  cottage(ctx, t);
  lanternPost(ctx, 330, 490, t);
  lanternPost(ctx, 866, 492, t);
  lighthouse(ctx, true, t);
  // The ship, safe past the rocks: lit portholes, rigging, foam wake.
  ctx.save(); ctx.translate(392, 446);
  ctx.strokeStyle = 'rgba(255,255,255,0.55)'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(-118, 16); ctx.quadraticCurveTo(-60, 6 + Math.sin(t * 1.6) * 3, -6, 14); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-140, 26); ctx.quadraticCurveTo(-60, 16, 30, 24); ctx.stroke();
  ctx.fillStyle = '#0d2036';
  ctx.beginPath(); ctx.moveTo(-116, -16); ctx.lineTo(116, -16); ctx.lineTo(88, 12); ctx.lineTo(-88, 12); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#16283f'; ctx.fillRect(-70, -34, 62, 18); ctx.fillRect(6, -42, 44, 26);
  ctx.fillStyle = '#ffe9a8';
  for (const px of [-58, -42, -26, 14, 28]) ctx.fillRect(px, -28, 8, 7);
  for (const px of [-80, -52, -24, 4, 32, 60]) { ctx.beginPath(); ctx.arc(px, -4, 4, 0, 7); ctx.fill(); }
  ctx.fillStyle = '#0d2036'; ctx.fillRect(-4, -96, 5, 56); ctx.fillRect(58, -76, 4, 36);
  ctx.strokeStyle = 'rgba(13,32,54,0.95)'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(-2, -96); ctx.lineTo(-112, -18); ctx.moveTo(-2, -96); ctx.lineTo(112, -18);
  ctx.moveTo(60, -76); ctx.lineTo(-2, -50); ctx.moveTo(60, -76); ctx.lineTo(112, -18); ctx.stroke();
  ctx.fillStyle = '#b3402e'; ctx.beginPath(); ctx.moveTo(1, -96); ctx.lineTo(20, -91); ctx.lineTo(1, -86); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#ffe9a8'; ctx.beginPath(); ctx.arc(-2, -100, 4, 0, 7); ctx.fill();
  ctx.fillStyle = 'rgba(255,233,168,0.3)'; ctx.beginPath(); ctx.arc(-2, -100, 12, 0, 7); ctx.fill();
  ctx.fillStyle = '#ffe9a8'; ctx.fillRect(18, -56, 18, 12);
  ctx.restore();
  // Dock props in front of the ship, for foreground depth.
  crate(ctx, 258, 440, 56, 44); crate(ctx, 268, 402, 46, 40);
  barrel(ctx, 736, 488);
  shadow(ctx, 552, 518, 22);
  ctx.strokeStyle = '#c9b18a'; ctx.lineWidth = 4;
  for (const rr of [16, 11, 6]) { ctx.beginPath(); ctx.ellipse(552, 512, rr, rr * 0.45, 0, 0, 7); ctx.stroke(); }
  // The gull on its post, wearing Bram's button when the trade route was taken.
  ctx.fillStyle = '#4a3626'; ctx.fillRect(466, 402, 14, 88); ctx.fillRect(448, 410, 50, 7);
  drawGull(ctx, 474, 402, t, s.memory.fedGull || s.memory.buttonTraded, s.memory.buttonTraded);
  // Gulls circling in the beam light.
  gullSilhouette(ctx, 560 + Math.sin(t * 0.5) * 30, 210, 1.1, t * 2.2);
  gullSilhouette(ctx, 640 + Math.cos(t * 0.4) * 26, 250, 0.8, t * 2.7 + 1);
  drawKeeperBram(ctx, 660, 500, t);
  drawCatNori(ctx, s.catX, 512, s.catDir, s.walkPhase, s.walking);
  ctx.fillStyle = 'rgba(6,14,26,0.85)';
  ctx.beginPath(); ctx.moveTo(0, 560); ctx.lineTo(0, 528); ctx.lineTo(70, 540); ctx.lineTo(120, 560); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(1280, 560); ctx.lineTo(1280, 524); ctx.lineTo(1206, 538); ctx.lineTo(1158, 560); ctx.closePath(); ctx.fill();
  sceneTitle(ctx, 'THE LIGHT KEEPS');
}
