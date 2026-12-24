// The memory picture: the same cells, in the order a list of structs or a slab stores them
import { $, choose, whenSeen } from "../lib/dom.js";

const POINTS = innerWidth < 700 ? 4 : 8, total = POINTS * 3;
const cells = Array.from({ length: total }, (_, i) => ({ point: Math.floor(i / 3), field: i % 3 }));
const memory = $("#memory");
memory.innerHTML = cells.map(c => `<i class="f${c.field}">${"xyz"[c.field]}<sub>${c.point}</sub></i>`).join("");
let touched = false;
const show = name => [...memory.children].forEach((cell, i) => {
  const { point, field } = cells[i];
  cell.style.left = (name === "slab" ? field * POINTS + point : i) / total * 100 + "%";
  cell.style.width = 100 / total + "%";
});
choose("layout", show, "list");
document.querySelectorAll("[data-layout]").forEach(b => b.addEventListener("click", () => touched = true));
whenSeen(memory, () => setTimeout(() => { if (!touched) $('[data-layout="slab"]').click(); }, 900), .8);
