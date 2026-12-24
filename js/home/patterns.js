// The gaps between sections. Each has its own pattern, which starts thin and closes up until it is the next background.
// <div class="gap" data-pattern="..."> names the pattern. They don't move, and they never cover the text around them.
import { $$, el } from "../lib/dom.js";

const smooth = v => { v = Math.min(1, Math.max(0, v)); return v * v * (3 - 2 * v); };
const mix = (a, b, t) => a + (b - a) * t;
const dot = (ctx, x, y, r) => { ctx.moveTo(x + r, y); ctx.arc(x, y, r, 0, 7); };

// A ribbon from top to bottom. "at" gives its middle and half its width for each height from 0 to 1.
function ribbon(ctx, h, at) {
  const left = [], right = [];
  for (let y = 0; y <= h; y += 3) { const [x, half] = at(y / h); left.push([x - half, y]); right.unshift([x + half, y]); }
  ctx.beginPath();
  for (const [x, y] of left.concat(right)) ctx.lineTo(x, y);
  ctx.fill();
}

const PATTERNS = {
  // Waves that swell
  waves(ctx, w, h) {
    const count = 9, step = h / (count + 1);
    for (let i = 0; i < count; i++) {
      ctx.lineWidth = mix(1.5, step * 1.35, (i / (count - 1)) ** 1.2);
      ctx.beginPath();
      for (let x = -20; x <= w + 20; x += 8) ctx.lineTo(x, step * (i + .8) + step * .55 * Math.sin(x / 75 + i * .45) + step * .3 * Math.sin(x / 190 - i * .3));
      ctx.stroke();
      if (i === count - 1) { ctx.lineTo(w + 20, h); ctx.lineTo(-20, h); ctx.fill(); } // everything under the last wave
    }
  },

  // Bubbles of every size, which crowd together
  bubbles(ctx, w, h) {
    let seed = 7;
    const random = () => (seed = seed * 16807 % 2147483647) / 2147483647; // the same bubbles on every visit
    ctx.beginPath();
    for (let n = w * h / 260; n > 0; n--) {
      const t = random() ** .55;
      dot(ctx, random() * w, t * h, mix(1, 5 + 17 * random(), t ** 1.6));
    }
    for (let x = 0; x < w + 20; x += 13) dot(ctx, x, h - 4 - random() * 14, 17 + random() * 14);
    ctx.fill();
  },

  // Fish scales whose rings get thicker
  scales(ctx, w, h, from, to) {
    const size = 42, rows = Math.ceil(h / (size / 2));
    for (let row = 0; row <= rows; row++) {
      const y = size + row * size / 2, line = mix(1, size * .36, (row / (rows - 3)) ** 1.3);
      for (let x = row % 2 ? 0 : size; x < w + size; x += size * 2) {
        ctx.fillStyle = line < size * .3 ? from : to; // solid once the rings touch, or thin seams show
        ctx.beginPath(); dot(ctx, x, y, size); ctx.fill();
        ctx.lineWidth = line;
        for (const ring of [1, .68, .36]) { ctx.beginPath(); ctx.arc(x, y, Math.max(1, size * ring - line / 2), 0, 7); ctx.stroke(); }
      }
    }
    ctx.fillStyle = to;
    ctx.fillRect(0, h - 3, w, 3);
  },

  // Single lines that each split into eight
  split(ctx, w, h) {
    const roots = Math.max(1, Math.round(w / 420)), part = w / roots, slot = part / 8;
    for (let r = 0; r < roots; r++) for (let i = 0; i < 8; i++) {
      const start = (r + .5) * part, move = r * part + (i + .5) * slot - start;
      ribbon(ctx, h, t => {
        const slope = move / h * 6 * Math.max(0, t / .7 * (1 - t / .7)) / .7;
        return [start + move * smooth(t / .7), mix(1.2 * Math.hypot(1, slope), slot / 2 + 1, smooth((t - .4) / .56) ** 1.5)];
      });
    }
  },

  // Dots that grow
  dots(ctx, w, h) {
    const step = 26, rows = Math.ceil(h / (step * .866));
    ctx.beginPath();
    for (let row = 0; row <= rows; row++) for (let x = row % 2 ? 0 : step / 2; x < w + step; x += step) dot(ctx, x, (row + .5) * step * .866, mix(1, step * .64, (row / (rows - 2)) ** 1.1));
    ctx.fill();
  },

  // Threads that sway together and thicken
  threads(ctx, w, h) {
    const step = 24;
    for (let x = -step * 2; x < w + step * 2; x += step) ribbon(ctx, h, t => [x + 20 * Math.sin(t * 7 + x / 130) * (1 - t * .5), mix(0, step / 2 + 2, smooth(t / .95) ** 1.1)]);
  },

  // Liquid
  liquid(ctx, w, h) {
    for (const [level, shift, alpha] of [[.3, 0, .35], [.48, 2, .6], [.7, 4.4, 1]]) {
      ctx.globalAlpha = alpha;
      ctx.beginPath();
      ctx.moveTo(0, h);
      for (let x = 0; x <= w + 8; x += 8) ctx.lineTo(x, h * (level + .12 * Math.sin(x / 210 + shift) + .06 * Math.sin(x / 95 - shift)));
      ctx.lineTo(w + 8, h);
      ctx.fill();
    }
  },
};

const gaps = $$(".gap").map(gap => ({ gap, canvas: gap.appendChild(el("canvas")) }));
let drawn;
function draw() {
  if (drawn === innerWidth + "/" + devicePixelRatio) return;
  drawn = innerWidth + "/" + devicePixelRatio;
  for (const { gap, canvas } of gaps) {
    const { width: w, height: h } = canvas.getBoundingClientRect(), scale = Math.min(devicePixelRatio, 2), ctx = canvas.getContext("2d");
    const from = gap.style.getPropertyValue("--from"), to = gap.style.getPropertyValue("--to");
    canvas.width = Math.round(w * scale);
    canvas.height = Math.round(h * scale);
    ctx.scale(scale, scale);
    ctx.fillStyle = ctx.strokeStyle = to;
    PATTERNS[gap.dataset.pattern](ctx, w, h, from, to);
  }
}
draw();
addEventListener("resize", draw);
