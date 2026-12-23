// The scoreboard at the top: Tirus's average speed against C and Rust, on one thread and on 16
import { TESTS } from "../data/bench.js";
import { $ } from "../lib/dom.js";

const mean = xs => Math.exp(xs.reduce((s, x) => s + Math.log(x), 0) / xs.length);
const cells = [["one", "c", "vs C, one thread"], ["many", "c", "vs C, 16 threads"], ["one", "rust", "vs Rust, one thread"], ["many", "rust", "vs Rust, 16 threads"]];
$("#tally").innerHTML = cells.map(([threads, vs, label]) => {
  const speeds = TESTS.filter(t => t[threads] && !t.extra).map(t => 1 / t[threads][vs]);
  const faster = speeds.filter(s => s > 1.05).length;
  return `<div><dt>${label}</dt><dd>${mean(speeds).toFixed(2)}×</dd><dd class="also">Faster in ${faster} of ${speeds.length}</dd></div>`;
}).join("");
