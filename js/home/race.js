// Four lanes that fill at the measured speeds, and the four programs behind them
import { COMPARE } from "../data/compare.js";
import { race } from "../data/race.js";
import { $, choose, still, whenSeen } from "../lib/dom.js";
import { paint } from "../lib/paint.js";

const FIRST = 3; // seconds the winner takes on screen
const NOTES = {
  Tirus: "The plain loop, one point at a time. No rewrite for speed needed.",
  Python: "Short and tidy, but you think in whole arrays instead of points. Many problems don’t fit that shape.",
  C: "A plain loop too. C doesn’t check your array bounds.",
  Rust: "Safe and quick. For the top speed, you’d split the points into three lists yourself.",
};
const best = Math.max(...Object.values(race));
const order = Object.keys(race).sort((a, b) => race[b] - race[a]);

$("#lanes").innerHTML = order.map(name => `<li${name === "Tirus" ? ' class="us"' : ""}><b>${name}</b><div class="lane"><i style="--time:${(FIRST * best / race[name]).toFixed(2)}s;--share:${(race[name] / best * 100).toFixed(1)}%"></i></div><strong>${race[name] === 1 ? "1×" : race[name].toFixed(1) + "×"}</strong></li>`).join("");
function run() {
  const lanes = $("#lanes");
  lanes.classList.remove("go");
  void lanes.offsetWidth; // restarts the animation
  lanes.classList.add("go");
}
if (still) $("#again").hidden = true;
else { $("#again").onclick = run; whenSeen($("#lanes"), run); }

$("#langs").innerHTML = Object.keys(NOTES).map(n => `<button data-lang="${n}">${n}</button>`).join("");
choose("lang", name => { $("#versus").innerHTML = paint(COMPARE[name], name); $("#langnote").textContent = NOTES[name]; }, "Tirus");
