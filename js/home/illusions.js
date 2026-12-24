// The bands between sections (dots, or blinds that close)
import { $$ } from "../lib/dom.js";

const ROWS = 9, CELL = 28;
$$(".blend").forEach((band, n) => {
  if (band.classList.contains("blinds")) {
    const bars = Array.from({ length: ROWS }, (_, i) => { const t = 2 + i * 3.25; return `<rect y="${(i + 1) * CELL - t}" width="100%" height="${t + .5}" fill="var(--to)"/>`; }).join("");
    band.innerHTML = `<svg width="100%" height="${ROWS * CELL}" aria-hidden="true">${bars}</svg>`;
    return;
  }
  const rows = Array.from({ length: ROWS }, (_, i) => {
    const r = 2 + i * 2.35; // the last rows are wide enough to close every gap
    return `<pattern id="b${n}r${i}" width="${CELL}" height="${CELL}" patternUnits="userSpaceOnUse"><circle cx="14" cy="14" r="${r}" fill="var(--to)"/></pattern><rect y="${i * CELL}" width="100%" height="${CELL}" fill="url(#b${n}r${i})"/>`;
  }).join("");
  band.innerHTML = `<svg width="100%" height="${ROWS * CELL}" aria-hidden="true">${rows}</svg>`;
});
