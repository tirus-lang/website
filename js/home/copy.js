// The copy button
import { $ } from "../lib/dom.js";

$("#copy").onclick = async e => {
  try { await navigator.clipboard.writeText($("#cmd").textContent); e.target.textContent = "Copied"; } catch { getSelection().selectAllChildren($("#cmd")); e.target.textContent = "Ctrl+C"; }
  setTimeout(() => e.target.textContent = "Copy", 1400);
};
