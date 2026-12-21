// The four programs racing: each bar shows how far that language gets by the time the fastest one finishes
import { race } from "../data/race.js";
import { $, el, still } from "../lib/dom.js";

const box = $("#times"), fastest = Math.max(...Object.values(race)), LENGTH = 1600; // the race on screen, in ms
const bars = Object.entries(race).map(([name, speed]) => {
  const times = (speed === 1 ? 1 : speed.toFixed(1)) + "×";
  const row = el("div", { innerHTML: `<b>${name}</b><i></i><span>${times}</span>` });
  row.dataset.lang = name; row.setAttribute("role", "img"); row.setAttribute("aria-label", `${name}: ${times} the speed of Python`);
  box.append(row);
  return { bar: $("i", row), reach: speed / fastest * 100 };
});

const show = part => bars.forEach(({ bar, reach }) => bar.style.width = reach * part + "%");
let run = 0;
function start() {
  const me = ++run, from = performance.now();
  if (still) return show(1);
  (function tick() {
    if (me !== run) return; // started again
    const part = Math.min(1, (performance.now() - from) / LENGTH); show(part);
    if (part < 1) requestAnimationFrame(tick);
  })();
}
show(0);
$("#again").onclick = start;
const seen = new IntersectionObserver(es => { if (es[0].isIntersecting) { start(); seen.disconnect(); } }, { threshold: .9 });
seen.observe(box);
