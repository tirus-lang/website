// "Try to break it": four versions of one program, and what Tirus really prints for each.
// PRE-LAUNCH: run all four through the compiler again. Only the folder was cut from the file names.
// From 0.6, "mut swarm.push" becomes "swarm.push".
import { startSwarm } from "./swarm.js";

const PROGRAM = `struct Point:
    x: f64, y: f64, z: f64

fn drift(mut swarm: slab[Point]):
    dt = 0.004
    par for p in mut swarm:
        dx = 10.0 * (p.y - p.x)
        dy = p.x * (28.0 - p.z) - p.y
        dz = p.x * p.y - p.z * 8.0 / 3.0
        p.x += dx * dt
        p.y += dy * dt
        p.z += dz * dt

fn main():
    var swarm = slab[Point](10000)
    for i in 0..10000:
        mut swarm.push(Point(x: i.to_f64() * 0.001, y: 1.0, z: 20.0))
    for _ in 0..5000:
        drift(mut swarm)
    println("Point 500 is at x = {swarm[500].x}")`;

const FINE = {
  out: "Point 500 is at x = 6.233775371647691",
  why: "The coloured words are the ones to check: var and mut mark what can change, and par runs the loop on all your cores.",
};
const BREAKS = {
  mut: {
    edits: [["        drift(mut swarm)", "        drift(swarm)"]],
    bad: [19],
    out: "swarm.tirus:19:15: error[E0203]: Missing 'mut' modifier at call site for 'mut' parameter\n  help: prefix the argument or receiver with 'mut'",
    why: "drift changes the swarm, and the call has to admit it. Nobody slips that past you in a review.",
  },
  race: {
    edits: [["    dt = 0.004", "    dt = 0.004\n    var total = 0.0"], ["        p.z += dz * dt", "        p.z += dz * dt\n        total += p.x"]],
    bad: [14],
    out: "swarm.tirus:14:9: error[E0309]: Cannot mutate or assign outer variable 'total' inside 'par' region",
    why: "Several cores would write to total at the same moment. That’s a data race, so it never gets to run.",
  },
  end: {
    edits: [["{swarm[500].x}", "{swarm[10000].x}"]],
    bad: [20],
    out: "tirus trap [oob] at swarm.tirus:20: index 10000 out of bounds for length 10000",
    why: "Counting starts at 0, so the last point is 9,999. Tirus stops and names the line instead of reading memory that isn’t yours.",
  },
};

const $ = id => document.getElementById(id);
const swarm = startSwarm($("swarm"), { aside: true });
for (const c of document.querySelectorAll(".flood canvas[data-tilt]")) startSwarm(c, { tilt: +c.dataset.tilt });
const buttons = [...document.querySelectorAll("[data-break]")];

const paint = line => line
  .replace(/&/g, "&amp;").replace(/</g, "&lt;")
  .replace(/\b(mut|var|par)\b|\b(struct|fn|for|in)\b/g, (word, check) => check ? `<b>${word}</b>` : `<em>${word}</em>`);

function show(name) {
  const slip = BREAKS[name];
  const text = (slip?.edits ?? []).reduce((code, [from, to]) => code.replace(from, to), PROGRAM);
  $("code").innerHTML = text.split("\n")
    .map((line, i) => `<span${slip?.bad.includes(i + 1) ? ' class="bad"' : ""}>${paint(line)}</span>`).join("");
  $("out").textContent = (slip ?? FINE).out;
  $("why").textContent = (slip ?? FINE).why;
  $("run").textContent = slip ? "Fix it and run" : "Run it again";
  document.body.classList.toggle("broken", !!slip);
  for (const b of buttons) b.setAttribute("aria-pressed", b.dataset.break === name);
}

for (const b of buttons) b.onclick = () => { show(b.dataset.break); swarm.freeze(); };
$("run").onclick = () => { show(); swarm.restart(); };
show();
