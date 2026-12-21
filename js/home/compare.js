// One program in four languages, and a heading to go with each
import "./race.js";
import { COMPARE, SLIP } from "../data/compare.js";
import { paint } from "../lib/paint.js";
import { misu } from "./misu.js";
import { $, $$ } from "../lib/dom.js";

const langs = $$(".langs button"), crack = $("#break");
let broken = false;

function speak(name) {
  langs.forEach(b => b.setAttribute("aria-pressed", b.textContent === name));
  $$(".pitch > div").forEach(d => d.classList.toggle("on", d.dataset.lang === name));
  $$("#times > div").forEach(d => d.classList.toggle("on", d.dataset.lang === name));
  let html = paint(COMPARE[name], name);
  if (broken) html = html.replace(SLIP.from, `<mark>${SLIP.to}</mark>`) + `<span class="trap">${SLIP.says}</span>`;
  $("#versus code").innerHTML = html;
  crack.setAttribute("aria-pressed", broken);
  crack.textContent = broken ? "Fix it" : "Break it";
}

langs.forEach(b => b.onclick = () => { broken = false; speak(b.textContent); });
crack.onclick = () => {
  broken = !broken; speak("Tirus");
  if (broken) misu.boop(.6);
};
speak("Tirus");
