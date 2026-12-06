// dialogue.js — the dialogue box: large readable text, 120 char/s typewriter, click skips instantly.
// One job: dialogue state and rendering, plus the shared roundRect/wrapText helpers.
export class Dialogue {
  constructor() { this.lines = []; this.index = 0; this.shown = 0; this.active = false; }
  say(lines) { this.lines = lines; this.index = 0; this.shown = 0; this.active = lines.length > 0; }
  get current() { return this.active ? this.lines[this.index] : null; }
  // advance returns true when the click was consumed by dialogue.
  advance() {
    if (!this.active) return false;
    const full = this.current[1].length;
    if (this.shown < full) { this.shown = full; return true; }
    this.index++; this.shown = 0;
    if (this.index >= this.lines.length) { this.active = false; this.lines = []; }
    return true;
  }
  // tick advances the typewriter at 120 characters per second — brisk, never a wait.
  tick(dt) { if (this.active) this.shown = Math.min(this.current[1].length, this.shown + dt * 120); }
  draw(ctx, W) {
    if (!this.active) return;
    const [who, text] = this.current;
    const x = 24, y = 552, w = W - 48, h = 92;
    ctx.fillStyle = 'rgba(8,18,34,0.88)';
    roundRect(ctx, x, y, w, h, 14); ctx.fill();
    ctx.strokeStyle = 'rgba(255,196,86,0.85)'; ctx.lineWidth = 2; ctx.stroke();
    ctx.fillStyle = '#ffc456'; ctx.font = 'bold 21px Georgia, serif'; ctx.textAlign = 'left';
    ctx.fillText(who, x + 20, y + 32);
    ctx.fillStyle = '#f4ecd8'; ctx.font = '24px Georgia, serif';
    wrapText(ctx, text.slice(0, Math.floor(this.shown)), x + 20, y + 64, w - 40, 30);
    ctx.fillStyle = 'rgba(244,236,216,0.75)'; ctx.font = '15px system-ui, sans-serif'; ctx.textAlign = 'right';
    ctx.fillText('click ▸', x + w - 16, y + h - 12);
  }
}

export function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
}

export function wrapText(ctx, text, x, y, maxW, lineH) {
  const words = text.split(' '); let line = '', yy = y;
  for (const word of words) {
    const test = line ? line + ' ' + word : word;
    if (ctx.measureText(test).width > maxW && line) { ctx.fillText(line, x, yy); line = word; yy += lineH; }
    else line = test;
  }
  if (line) ctx.fillText(line, x, yy);
}
