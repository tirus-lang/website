// "The same answer on any number of cores": the page really adds 1/1 + 1/2 + ... + 1/1,000,000, in two ways.
// Checked on 2026-12-24: "(1..1000001) ||> map(|i| 1.0 / i.to_f64()) ||> sum()" prints 14.392726722865724 in Tirus with 1, 2, 4 and 8 threads, the same as tirusRule().
import { $, choose, whenSeen } from "../lib/dom.js";

const COUNT = 1_000_000, CHUNK = 1024;

// The usual way: each core adds its own share, then the shares are added up
function usualWay(cores) {
  let total = 0;
  for (let c = 0; c < cores; c++) {
    let share = 0;
    for (let i = c * COUNT / cores; i < (c + 1) * COUNT / cores; i++) share += 1 / (i + 1);
    total += share;
  }
  return total;
}

// The rule in the Tirus spec (6.2): chunks of 1,024 numbers, 8 running sums in each, then the chunks in pairs. The number of cores plays no part.
function tirusRule() {
  let parts = [];
  for (let from = 0; from < COUNT; from += CHUNK) {
    const to = Math.min(from + CHUNK, COUNT), a = new Float64Array(8);
    let i = from;
    for (; i + 8 <= to; i += 8) for (let j = 0; j < 8; j++) a[j] += 1 / (i + j + 1);
    let sum = ((a[0] + a[1]) + (a[2] + a[3])) + ((a[4] + a[5]) + (a[6] + a[7]));
    for (; i < to; i++) sum += 1 / (i + 1);
    parts.push(sum);
  }
  while (parts.length > 1) parts = parts.flatMap((v, i) => i % 2 ? [] : [i + 1 < parts.length ? v + parts[i + 1] : v]);
  return parts[0];
}

whenSeen($("#sums"), () => {
  const first = String(usualWay(1));
  $("#tirussum").textContent = tirusRule();
  choose("cores", cores => {
    const now = String(usualWay(+cores));
    let same = 0;
    while (same < now.length && now[same] === first[same]) same++;
    $("#usualsum").innerHTML = now.slice(0, same) + (same < now.length ? `<b>${now.slice(same)}</b>` : "");
    $("#sumnote").textContent = same < now.length
      ? `On ${cores} cores, the usual way ends in different digits than on one core. Tirus doesn’t.`
      : "One core. Now pick more, and watch the last digits.";
  }, "1");
}, .2);
