// The dashes on the right that show where you are
import { $, el, sections } from "../lib/dom.js";

const rail = $(".rail");
for (const s of sections) rail.append(el("a", { href: "#" + s.id, title: s.dataset.name, ariaLabel: s.dataset.name }));
export function markRail() {
  let cur = 0; sections.forEach((s, i) => { if (s.getBoundingClientRect().top < innerHeight * .5) cur = i; });
  [...rail.children].forEach((a, i) => i === cur ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current"));
  rail.dataset.bg = sections[cur].dataset.bg; // dashes take the text colour of the section behind them
}
