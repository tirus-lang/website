// Speed bars
import { speed } from "../data/speed.js";
import { $, $$ } from "../lib/dom.js";

const race = $("#race");
race.innerHTML = speed.bars.map(b => `<div class="lane${b.name === "Tirus" ? " us" : ""}">${b.name}<i data-w="${b.value / 1.25 * 100}">${b.value.toFixed(2)}</i></div>`).join("");
$("#speednote").textContent = "Shorter is faster. " + speed.note;
const fill = new IntersectionObserver(es => { if (es[0].isIntersecting) { $$("i", race).forEach(i => i.style.width = i.dataset.w + "%"); fill.disconnect(); } }, { threshold: .3 });
fill.observe(race);
