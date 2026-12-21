// More cores, same answer. This really adds the numbers up.
import { $, $$, el } from "../lib/dom.js";

const N = 200000, vals = new Float64Array(N);
let seed = 20261220;
const rnd = () => { seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
for (let i = 0; i < N; i++) vals[i] = (rnd() - .45) * 10 ** (rnd() * 9 - 3);
function naive(cores) {
  let total = 0;
  for (let c = 0; c < cores; c++) { let p = 0; for (let i = Math.floor(c * N / cores), e = Math.floor((c + 1) * N / cores); i < e; i++) p += vals[i]; total += p; }
  return total;
}
const fold = a => { while (a.length > 1) { const b = []; for (let i = 0; i < a.length; i += 2) b.push(i + 1 < a.length ? a[i] + a[i + 1] : a[i]); a = b; } return a[0]; };
function treeSum(cores) {
  const size = 1024, parts = new Array(Math.ceil(N / size));
  for (let c = 0; c < cores; c++) for (let k = c; k < parts.length; k += cores) { // any core may take any chunk
    const lanes = new Array(8).fill(0), b = k * size; for (let i = b, e = Math.min(N, b + size); i < e; i++) lanes[(i - b) & 7] += vals[i];
    parts[k] = fold(lanes);
  }
  return fold(parts);
}
const base = String(naive(1));
// The 64 bits of a double, in hex, with the digits that differ from one core marked
const hex = x => { const d = new DataView(new ArrayBuffer(8)); d.setFloat64(0, x); return "0x" + d.getBigUint64(0).toString(16).padStart(16, "0"); };
function bits(out, x, from) {
  const v = hex(x); out.replaceChildren();
  [...v].forEach((ch, i) => out.append(ch === from[i] ? ch : el("u", { textContent: ch })));
}
function setCores(n) {
  $$("#cores button").forEach(b => b.setAttribute("aria-pressed", +b.textContent === n));
  const v = String(naive(n)), out = $("#naive"); let i = 0; while (i < v.length && v[i] === base[i]) i++;
  out.textContent = v.slice(0, i); if (i < v.length) out.append(el("u", { textContent: v.slice(i) }));
  $("#naiveNote").textContent = n === 1 ? "One core: this is the starting point." : v === base ? "Matches one core this time." : "Same numbers, but not the same answer as one core.";
  bits($("#naiveBits"), naive(n), hex(naive(1)));
  $("#tree").textContent = String(treeSum(n));
  bits($("#treeBits"), treeSum(n), hex(treeSum(1)));
}
for (const n of [1, 2, 4, 8, 16]) $("#cores").append(el("button", { textContent: n, onclick: () => setCores(n) }));
setCores(8);
