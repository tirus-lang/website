// Headings made of separate letters that pop up, then squash away from the cursor
import { $$, el, still } from "../lib/dom.js";

for (const h of $$("[data-split]")) {
  const text = h.textContent; let i = 0;
  const sr = el("span", { textContent: text }), vis = el("span", { ariaHidden: "true" });
  sr.style.cssText = "position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)";
  text.split(" ").forEach((word, n) => {
    if (n) vis.append(" ");
    const w = el("span", { className: "w" });
    for (const c of word) { const l = el("span", { className: "l", textContent: c }); l.style.setProperty("--i", i++); w.append(l); }
    vis.append(w);
  });
  h.replaceChildren(sr, vis);
}
const seen = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  e.target.classList.add("on"); seen.unobserve(e.target);
  setTimeout(() => e.target.classList.add("done"), 1300);
}), { threshold: .2 });
$$("[data-split]").forEach(h => seen.observe(h));
if (!still) addEventListener("pointermove", e => { // letters squish away from the cursor
  if (e.pointerType === "touch") return;
  for (const h of $$("[data-split].done")) {
    const b = h.getBoundingClientRect(), near = e.clientY > b.top - 90 && e.clientY < b.bottom + 90;
    if (!near && !h.hot) continue;
    h.hot = near;
    const ls = $$(".l", h), size = parseFloat(getComputedStyle(h).fontSize);
    const pos = ls.map(l => {
      const own = l.offsetParent === h;
      return [b.left + l.offsetLeft - (own ? 0 : h.offsetLeft) + l.offsetWidth / 2, b.top + l.offsetTop - (own ? 0 : h.offsetTop) + l.offsetHeight / 2];
    });
    ls.forEach((l, i) => {
      const d = Math.hypot(e.clientX - pos[i][0], e.clientY - pos[i][1]) / (size * .9), k = near ? Math.max(0, 1 - d) : 0;
      l.style.transform = k ? `scale(${1 + k * .16},${1 - k * .34})` : "";
    });
  }
}, { passive: true });
