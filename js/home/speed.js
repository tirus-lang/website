// Speed bars, single-threaded or multithreaded. Both lists name the same languages in the same order.
import { speed } from "../data/speed.js";
import { $, $$ } from "../lib/dom.js";

const race = $("#race"), modes = $$(".threads button");
race.innerHTML = speed.single.bars.map(b => `<div class="lane${b.name === "Tirus" ? " us" : ""}">${b.name}<i></i></div>`).join("");
const bars = $$("i", race);
let mode = "single", shown = false; // bars only grow once the section is on screen

// Shown as speed compared with C (1 / time), so a longer bar is faster, the same way round as the butterfly race
function show() {
  const speeds = speed[mode].bars.map(b => 1 / b.value), top = Math.max(...speeds);
  speeds.forEach((s, n) => {
    bars[n].textContent = (s === 1 ? "1" : s.toFixed(2)) + "×";
    bars[n].style.width = shown ? s / top * 100 + "%" : 0;
  });
  $("#speednote").textContent = "Longer is faster. " + speed[mode].note;
  modes.forEach(b => b.setAttribute("aria-pressed", b.dataset.mode === mode));
}

modes.forEach(b => { b.textContent = speed[b.dataset.mode].label; b.onclick = () => { mode = b.dataset.mode; show(); }; });
show();
const fill = new IntersectionObserver(es => { if (es[0].isIntersecting) { shown = true; show(); fill.disconnect(); } }, { threshold: .3 });
fill.observe(race);
