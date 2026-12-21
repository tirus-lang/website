// Each section drips into the next one
import { sections } from "../lib/dom.js";

const NS = "http://www.w3.org/2000/svg";
const drips = sections.slice(1).map((s, n) => {
  const svg = document.createElementNS(NS, "svg"), p = document.createElementNS(NS, "path");
  svg.setAttribute("class", "drip"); svg.setAttribute("preserveAspectRatio", "none"); svg.setAttribute("aria-hidden", "true");
  p.style.fill = `var(--${sections[n].dataset.bg})`; svg.append(p); s.prepend(svg);
  return { s, svg, p, seed: n * 7.3 };
});
export function drawDrips(t, stretch) {
  const W = innerWidth, count = Math.max(5, Math.round(W / 130));
  for (const d of drips) {
    const top = d.s.getBoundingClientRect().top;
    if (top > innerHeight + 10 || top < -140) continue;
    const H = d.svg.clientHeight || 130, step = W / count, a = H * .16;
    d.svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
    let path = `M0 0V${a}`;
    for (let i = 0; i < count; i++) {
      const r = Math.abs(Math.sin(i * 12.9898 + d.seed) * 43758.5) % 1;
      const len = H * Math.min(.98, .24 + r * .5 + Math.sin(t * .0011 + i * 1.7 + d.seed) * .05 + stretch * (.1 + r * .3));
      const x = i * step, m = step * (.5 + (r - .5) * .12), w = step * .25;
      path += `C${x + w * .7} ${a} ${x + m - w} ${a + 4} ${x + m - w} ${(a + len) / 2}S${x + m - w * .8} ${len} ${x + m} ${len}S${x + m + w} ${(a + len) * .55} ${x + m + w} ${(a + len) / 2}S${x + step - w * .7} ${a} ${x + step} ${a}`;
    }
    d.p.setAttribute("d", path + "V0Z");
  }
}
