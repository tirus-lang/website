// Two clocks that run in real time, up to the measured times of the plain n-body test
import { TESTS } from "../data/bench.js";
import { $ } from "../lib/dom.js";

const test = TESTS.find(t => t.id === "01_nbody/scalar");
const runs = [["one", test.one.ms / 1000], ["many", test.many.ms / 1000]];
const say = $("#wait"), button = $("#clock");
let ticket = 0;

function show(seconds) {
  for (const [id, end] of runs) {
    const t = Math.min(seconds, end);
    $("#" + id).textContent = t.toFixed(1) + " s";
    $("#bar" + id).style.transform = `scaleX(${t / end})`;
  }
}
button.onclick = () => {
  const mine = ++ticket, start = performance.now(), [[, one], [, many]] = runs;
  button.textContent = "Start over";
  (function tick() {
    if (mine !== ticket) return;
    const s = (performance.now() - start) / 1000;
    show(s);
    const line = s < many ? "Both are running."
      : s < 12 ? "Multi-core is done. One core is still going."
      : s < 22 ? "Still going. You’re free to scroll on."
      : s < one ? "Still going. This is what one core feels like."
      : "Done. Same answer, 28 seconds later.";
    if (say.textContent !== line) say.textContent = line;
    if (s < one) requestAnimationFrame(tick);
  })();
};
show(Infinity);
