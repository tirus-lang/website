// Giving a value away twice. The error is real compiler output.
import { misu } from "./misu.js";
import { $ } from "../lib/dom.js";

const table = $("#handover"), receipt = $("#receipt"), serve = $("#serve");
serve.onclick = () => {
  if (table.dataset.step === "0") { table.dataset.step = 1; return; }
  table.dataset.step = 3; void table.offsetWidth; table.dataset.step = 2;
  receipt.innerHTML = "cafe.tirus:20:15: <b>error[E0201]</b>: Use of moved value 'order'\n  help: clone the value before moving ('.clone()') or borrow it instead of moving";
  receipt.classList.add("show"); $("#reset").hidden = false; misu.boop(.6);
};
$("#reset").onclick = e => { table.dataset.step = 0; receipt.classList.remove("show"); e.target.hidden = true; serve.focus(); };
