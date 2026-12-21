// Four words: pick one to light it up in the code
import { $, $$ } from "../lib/dom.js";

const sample = $("#sample");
function pick(w) {
  $$(".words button").forEach(b => b.setAttribute("aria-pressed", b.dataset.w === w));
  sample.classList.toggle("sel", !!w);
  $$("mark", sample).forEach(m => m.classList.toggle("hit", m.dataset.w === w));
}
pick(null);
$$(".words button").forEach(b => b.onclick = () => pick(b.getAttribute("aria-pressed") === "true" ? null : b.dataset.w));
