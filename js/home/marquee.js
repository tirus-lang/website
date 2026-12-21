// Three lines of words that scroll faster when you do
import { $, el } from "../lib/dom.js";

const belt = $(".marquee");
const LINES = [
  ["orbits", "heat flow", "waves", "springs", "fluids", "circuits"],
  ["matrices", "integrals", "primes", "curve fitting", "statistics"],
  ["random walks", "fractals", "neural nets", "chess", "simulations"],
];
const tracks = LINES.map(r => {
  const d = el("div"), one = r.map(w => `<span>${w}</span>`).join("");
  d.innerHTML = `${one}<i aria-hidden="true">${one + one}</i>`;
  belt.append(d); return { d, x: 0 };
});
export function runMarquee(dt, vel) {
  const b = belt.getBoundingClientRect(); if (b.top > innerHeight || b.bottom < 0) return;
  tracks.forEach((k, i) => {
    const w = k.d.scrollWidth / 3, dir = i % 2 ? 1 : -1;
    k.x = ((k.x + dir * (60 + Math.min(1400, Math.abs(vel) * 900)) * dt) % w - w) % w;
    k.d.style.transform = `translateX(${k.x}px)`;
  });
}
