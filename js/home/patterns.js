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

// A pattern from a formula that gives -1 to 1 for each point. Only the peaks are filled at the top, and everything at the bottom.
const field = formula => (ctx, w, h) => {
  const { width, height } = ctx.canvas, scale = width / w, values = new Float32Array(width * (height + 1));
  for (let y = 0, i = 0; y <= height; y++) for (let x = 0; x < width; x++) values[i++] = formula(x / scale, y / scale, w, h);
  ctx.fillRect(0, 0, w, h);
  const image = ctx.getImageData(0, 0, width, height);
  for (let y = 0, i = 0; y < height; y++) {
    const level = 1.12 - 2.3 * Math.min(1, y / height / .95);
    for (let x = 0; x < width; x++, i++) {
      const v = values[i], slope = Math.hypot(x + 1 < width ? values[i + 1] - v : v - values[i - 1], values[i + width] - v);
      image.data[i * 4 + 3] = 255 * Math.min(1, Math.max(0, (v - level) / Math.max(.01, slope) + .5)); // soft edges, one pixel wide
    }
  }
  ctx.putImageData(image, 0, 0);
};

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

  // Memory cells in a neat grid, which grow, tilt and tumble into a pile (after "Schotter" by Georg Nees, 1968)
  tumble(ctx, w, h) {
    let seed = 5;
    const random = () => (seed = seed * 16807 % 2147483647) / 2147483647 * 2 - 1; // the same pile on every visit
    const step = 28, rows = Math.ceil(h / step);
    for (let row = 0; row < rows; row++) {
      const t = row / (rows - 1), chaos = t ** 1.7;
      for (let x = (w % step) / 2 - step / 2; x < w + step; x += step) {
        const half = mix(2.5, step * .68, t ** .9) * (1 + random() * .25 * chaos);
        ctx.save();
        ctx.translate(x + random() * step * .5 * chaos, (row + .5) * step + random() * step * .6 * chaos);
        ctx.rotate(random() * 1.3 * chaos);
        ctx.fillRect(-half, -half, half * 2, half * 2);
        ctx.restore();
      }
    }
    // the bottom of the pile, with no gaps
    for (let x = 0; x < w + step; x += step / 2) {
      ctx.save();
      ctx.translate(x, h + random() * 6);
      ctx.rotate(random());
      ctx.fillRect(-step * .8, -step * .8, step * 1.6, step * 1.6);
      ctx.restore();
    }
  },

  // Slow liquid layers. Black and yellow are far apart, so the layers go through the colours in between.
  pour(ctx, w, h) {
    ["#241700", "#4d3300", "#805700", "#b57f00", "#e3ab00", "#ffd60a"].forEach((color, i, all) => {
      const t = i / (all.length - 1), high = h * mix(.13, .07, t), wide = Math.max(w, 700);
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.moveTo(0, h);
      for (let x = 0; x <= w + 6; x += 6) ctx.lineTo(x, h * mix(.2, .8, t) + high * Math.sin(x / wide * 6.5 + i * 1.15) + high * .55 * Math.sin(x / wide * 11 - i * 1.9 + 1));
      ctx.lineTo(w + 6, h);
      ctx.fill();
    });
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

  // Straight lines that thicken
  lines(ctx, w, h) {
    const count = 9, step = h / count;
    for (let i = 0; i < count; i++) { const thick = mix(2, step + 1, i / (count - 1)); ctx.fillRect(0, (i + 1) * step - thick, w, thick); }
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
