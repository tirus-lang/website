// The dots between sections, and the grey bar
import { $, $$ } from "../lib/dom.js";

const ROWS = 9, CELL = 28;
$$(".blend").forEach((band, n) => {
  const rows = Array.from({ length: ROWS }, (_, i) => {
    const r = 2 + i * 2.35; // the last rows are wide enough to close every gap
    return `<pattern id="b${n}r${i}" width="${CELL}" height="${CELL}" patternUnits="userSpaceOnUse"><circle cx="14" cy="14" r="${r}" fill="var(--to)"/></pattern><rect y="${i * CELL}" width="100%" height="${CELL}" fill="url(#b${n}r${i})"/>`;
  }).join("");
  band.innerHTML = `<svg width="100%" height="${ROWS * CELL}" aria-hidden="true">${rows}</svg>`;
});

$("#prove").onclick = e => {
  const on = $("#grey").classList.toggle("proved");
  e.target.setAttribute("aria-pressed", on);
  e.target.textContent = on ? "Fool me again" : "Prove it";
  $("#proof").textContent = on ? "Only the background changed. Code can fool you the same way." : "It looks darker on the right. It isn’t. Looking right isn’t proof.";
};
