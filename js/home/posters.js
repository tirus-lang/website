// The knight, the babbling model and the tilting cards
import { $, $$, still } from "../lib/dom.js";

const board = $("#board");
board.innerHTML = `<svg viewBox="0 0 40 40"><path d="M11 35h20c1-9-1-12 0-17C32 10 27 5 19 5l-2-3-2 5C10 10 7 16 6 20c0 3 3 5 5 3l6-3c1 4-7 7-6 15z" fill="#e5383b" stroke="#fff3d6" stroke-width="2"/></svg>`;
let kn = [1, 4]; const hops = [[1, 2], [2, 1], [-1, 2], [-2, 1], [1, -2], [2, -1], [-1, -2], [-2, -1]], visits = {};
function hop() {
  kn = hops.map(([a, b]) => [kn[0] + a, kn[1] + b]).filter(([x, y]) => x >= 0 && y >= 0 && x < 6 && y < 6).sort((a, b) => (visits[a] || 0) - (visits[b] || 0))[0];
  visits[kn] = (visits[kn] || 0) + 1; $("svg", board).style.transform = `translate(${kn[0] * 100}%,${kn[1] * 100}%)`;
}
hop();
const line = "once upon a time there was a small model who read one book and would not stop talking about it"; let ch = still ? line.length : 0;
const babble = $("#babble"); babble.textContent = line.slice(0, ch);
if (!still) {
  setInterval(hop, 1100);
  setInterval(() => { ch = ch > line.length + 18 ? 0 : ch + 1; babble.textContent = line.slice(0, ch); }, 75);
  for (const a of $$(".posters article")) {
    a.onpointermove = e => { const b = a.getBoundingClientRect(); a.style.transform = `perspective(900px) rotateY(${((e.clientX - b.left) / b.width - .5) * 12}deg) rotateX(${(.5 - (e.clientY - b.top) / b.height) * 10}deg)`; };
    a.onpointerleave = () => a.style.transform = "";
  }
}
