// Where she should be and how she should stand, from how far you have scrolled
import { clamp, mix } from "./math.js";
import { POSE } from "./poses.js";

export function createPlacer(stages, small, now) {
  let slot = null;
  const measure = s => {
    const b = s.getBoundingClientRect();
    return { x: b.left + b.width / 2, y: b.top + b.height / 2, u: Math.min(b.width / 4.9, b.height / (small ? 4.5 : 4.2)), pose: POSE[s.dataset.pose] };
  };
  // One column: stay in the section's own slot, never behind the text
  function narrow(r, mid) {
    const n = r.reduce((best, s) => Math.abs(s.y - mid) < Math.abs(best.y - mid) ? s : best);
    if (n.pose !== slot) { slot = n.pose; Object.assign(now, n.pose, slot === POSE.layers ? { e: 0 } : slot.w ? { w: 0 } : {}); }
    return { ...n, near: r.indexOf(n), calm: Math.abs(n.y - mid) < innerHeight * .36 };
  }
  // Two columns: blend between the stages either side of the screen's centre
  function wide(r, mid) {
    let i = 0; while (i < r.length - 1 && r[i + 1].y < mid) i++;
    const next = Math.min(i + 1, r.length - 1), a = r[i], b = r[next];
    let t = a === b ? 0 : clamp((mid - a.y) / (b.y - a.y || 1));
    const near = t < .5 ? i : next, calm = Math.abs(t - .5) > .26; t = t * t * (3 - 2 * t);
    const pose = {}; for (const k in a.pose) pose[k] = mix(a.pose[k], b.pose[k], t);
    return { x: mix(a.x, b.x, t), y: mix(a.y, b.y, t), u: mix(a.u, b.u, t), pose, near, calm };
  }
  return () => (innerWidth <= 900 ? narrow : wide)(stages.map(measure), innerHeight / 2);
}
