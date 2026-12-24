// One row per test, for the chosen thread count and language. Bars show Tirus's speed compared with that language.
import { TESTS } from "./data/bench.js";
import { $, $$ } from "./lib/dom.js";

const board = $("#board"), sum = $("#sum");
const TOP = 2.8; // the right end of every bar, so the scale stays put when you switch views
const NAME = { c: "C", rust: "Rust" };
let threads = "one", vs = "c", shown = false;

const ms = n => n >= 100 ? Math.round(n).toLocaleString("en") : n.toFixed(1);
const at = speed => Math.min(speed, TOP) / TOP * 100 + "%";

function show() {
  const rows = TESTS.map(t => {
    const r = t[threads];
    return r ? { t, speed: 1 / r[vs], tirus: r.ms, other: r.ms / r[vs] } : { t, speed: null };
  }).sort((a, b) => (b.speed ?? -1) - (a.speed ?? -1));

  board.innerHTML = rows.map(({ t, speed, tirus, other }) => speed === null
    ? `<li class="none"><div class="name"><b>${t.name}</b><span>${t.what}</span></div><div class="track">Single-threaded only</div></li>`
    : `<li class="${speed > 1.05 ? "win" : speed >= .95 ? "level" : ""}"><div class="name"><b>${t.name}</b><span>${t.what}</span></div>
        <div class="track"><i data-w="${at(speed)}"></i><s style="left:${at(1)}"></s></div>
        <strong>${speed.toFixed(2)}×</strong>
        <small>Tirus ${ms(tirus)} ms, ${NAME[vs]} ${ms(other)} ms${t.note?.[vs] ? `. ${t.note[vs]}` : ""}</small></li>`).join("");
  if (shown) grow();

  const speeds = rows.filter(r => r.speed !== null && !r.t.extra).map(r => r.speed);
  const mean = Math.exp(speeds.reduce((s, x) => s + Math.log(x), 0) / speeds.length);
  const faster = speeds.filter(s => s > 1.05).length, level = speeds.filter(s => s >= .95 && s <= 1.05).length;
  sum.textContent = `On average, Tirus runs at ${mean.toFixed(2)}× ${NAME[vs]}’s speed. Of ${speeds.length} tests: faster in ${faster}, level (within 5%) in ${level}, slower in ${speeds.length - faster - level}.`;

  $$(".pick [data-threads]").forEach(b => b.setAttribute("aria-pressed", b.dataset.threads === threads));
  $$(".pick [data-vs]").forEach(b => b.setAttribute("aria-pressed", b.dataset.vs === vs));
}
const grow = () => requestAnimationFrame(() => requestAnimationFrame(() => $$("i[data-w]", board).forEach(i => i.style.width = i.dataset.w)));

$$(".pick [data-threads]").forEach(b => b.onclick = () => { threads = b.dataset.threads; show(); });
$$(".pick [data-vs]").forEach(b => b.onclick = () => { vs = b.dataset.vs; show(); });
show();
const seen = new IntersectionObserver(es => { if (es[0].isIntersecting) { shown = true; grow(); seen.disconnect(); } }, { threshold: .1 });
seen.observe(board);
// The scoreboard at the top: Tirus's average speed against C and Rust, on one core and on many

const average = xs => Math.exp(xs.reduce((s, x) => s + Math.log(x), 0) / xs.length);
const cells = [["one", "c", "Against C, one core"], ["many", "c", "Against C, multi-core"], ["one", "rust", "Against Rust, one core"], ["many", "rust", "Against Rust, multi-core"]];
$("#tally").innerHTML = cells.map(([threads, vs, label]) => {
  const speeds = TESTS.filter(t => t[threads] && !t.extra).map(t => 1 / t[threads][vs]);
  const faster = speeds.filter(s => s > 1.05).length;
  return `<div><dt>${label}</dt><dd>${average(speeds).toFixed(2)}×</dd><dd class="also">Faster in ${faster} of ${speeds.length}</dd></div>`;
}).join("");
