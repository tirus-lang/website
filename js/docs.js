// The docs: menu, page switching, the search box, copy buttons and keys. The pages are in docs/pages/.
import { PAGES } from "./docs/toc.js";
import { $ } from "./lib/dom.js";

const esc = s => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const all = PAGES.flatMap(p => p[1]), list = $("#list"), page = $("#page");
list.innerHTML = PAGES.map(([name, ps]) => `<div class="group"><h2>${name}</h2>${ps.map(p => `<a href="#${p.id}"${p.soon ? ' class="soon"' : ""}>${esc(p.title)}</a>`).join("")}</div>`).join("");

function open(first) {
  const raw = location.hash.slice(1), [pageId, subId] = raw.split("--");
  const n = Math.max(0, all.findIndex(p => p.id === pageId)), p = all[n], a = all[n - 1], b = all[n + 1];
  page.innerHTML = `<h1>${esc(p.title)}</h1><p class="lead">${p.lead}</p>` +
    (p.body ?? `<div class="oven"><b>Still in the oven.</b><p>This page isn’t written yet.</p></div><h2>What it will cover</h2><ul>${p.soon.map(s => `<li>${s}</li>`).join("")}</ul>`) +
    `<nav class="turn" aria-label="Previous and next page">${a ? `<a href="#${a.id}"><small>Back</small>${esc(a.title)}</a>` : ""}${b ? `<a class="next" href="#${b.id}"><small>Next</small>${esc(b.title)}</a>` : ""}</nav>`;
  document.title = `${p.title} | Tirus docs`;
  list.querySelectorAll("a").forEach(l => l.hash === "#" + p.id ? l.setAttribute("aria-current", "page") : l.removeAttribute("aria-current"));
  toggle(false);
  if (subId) {
    const target = document.getElementById(subId);
    if (target) { target.scrollIntoView({ behavior: "instant" }); return; }
  }
  if (!first) { scrollTo({ top: 0, behavior: "instant" }); page.focus({ preventScroll: true }); }
}
function toggle(on) { $("#toc").classList.toggle("open", on); $("#menu").setAttribute("aria-expanded", on); }
$("#menu").onclick = () => toggle($("#menu").getAttribute("aria-expanded") !== "true");
$("#skip").onclick = e => { e.preventDefault(); page.focus(); };
$("#find").oninput = e => {
  const q = e.target.value.trim().toLowerCase(); let hits = 0;
  list.querySelectorAll(".group").forEach((s, i) => {
    let here = 0;
    s.querySelectorAll("a").forEach((l, j) => { const p = PAGES[i][1][j], yes = [p.title, p.lead, p.body ?? p.soon.join(" ")].join(" ").replace(/<[^>]*>/g, " ").toLowerCase().includes(q); l.hidden = !yes; here += yes; });
    s.hidden = !here; hits += here;
  });
  $("#none").hidden = hits > 0;
};
page.addEventListener("click", async e => { // copy a code sample
  const b = e.target.closest(".grab"); if (!b) return;
  const code = b.previousElementSibling;
  try { await navigator.clipboard.writeText(code.textContent); b.textContent = "Copied"; } catch { getSelection().selectAllChildren(code); b.textContent = "Ctrl+C"; }
  setTimeout(() => b.textContent = "Copy", 1400);
});
if (matchMedia("(pointer: fine)").matches) $("#find").placeholder = "Find a page (press /)";
addEventListener("keydown", e => { // "/" finds a page, Esc clears the search
  const find = $("#find"), typing = e.target.closest?.("input, textarea, [contenteditable]");
  if (e.key === "/" && !typing && !e.ctrlKey && !e.metaKey && !e.altKey) { e.preventDefault(); toggle(true); find.focus(); find.select(); }
  else if (e.key === "Escape" && e.target === find) { find.value = ""; find.dispatchEvent(new Event("input")); find.blur(); toggle(false); }
});
addEventListener("hashchange", () => open());
open(true);
