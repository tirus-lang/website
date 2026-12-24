// Every benchmark as a dot: how fast Tirus is compared with C or Rust. The scale is logarithmic, so 2× faster and 2× slower are equally far from the line.
import { TESTS } from "../data/bench.js";
import { race } from "../data/race.js";
import { $, choose } from "../lib/dom.js";

const NAME = { c: "C", rust: "Rust" }, EDGE = Math.log(2.3);
const at = speed => (Math.log(speed) / EDGE + 1) * 50;
const tests = TESTS.filter(t => !t.extra);
const words = speed => speed > 1.05 ? "faster" : speed >= .95 ? "level" : "slower";

// The averages are geometric means, like on the benchmarks page
const mean = (cores, vs) => { const r = tests.filter(t => t[cores]).map(t => Math.log(t[cores][vs])); return Math.exp(-r.reduce((s, x) => s + x, 0) / r.length); };
const averages = [["Compared with C", mean("one", "c"), mean("many", "c")],
  ["Compared with Rust", mean("one", "rust"), mean("many", "rust")],
  ["Compared with Python", race.Tirus]];
const figure = (speed, cores) => `<dd>${speed.toFixed(speed < 2 ? 2 : 1)}×<small>${cores}</small></dd>`;
$("#averages").innerHTML = averages.map(([label, one, many]) => `<div><dt>${label}</dt>${figure(one, "one core")}${many ? figure(many, "multi-core") : ""}</div>`).join("");

choose("vs", vs => {
  const rows = tests.map(t => ({ ...t, a: 1 / t.one[vs], b: t.many && 1 / t.many[vs] })).sort((x, y) => y.a - x.a);
  $("#plot").innerHTML = rows.map(r => {
    const ends = [at(r.a), at(r.b ?? r.a)];
    return `<li><span>${r.name}</span><div aria-hidden="true"><u style="left:${Math.min(...ends)}%;width:${Math.abs(ends[0] - ends[1])}%"></u>${r.b ? `<i class="ring" style="left:${ends[1]}%"></i>` : ""}<i style="left:${ends[0]}%"></i></div><strong>${r.a.toFixed(2)}×${r.b ? ` <small>${r.b.toFixed(2)}×</small>` : ""}</strong></li>`;
  }).join("");
  const count = { faster: 0, level: 0, slower: 0 };
  rows.forEach(r => count[words(r.a)]++);
  $("#score").textContent = `On one core against ${NAME[vs]}: faster in ${count.faster}, within 5% in ${count.level}, slower in ${count.slower}.`;
}, "c");
