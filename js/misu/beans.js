// Coffee beans: floating in the first section, in orbit in the second
import * as THREE from "three";
import { clamp, mix, outBack } from "./math.js";
import { add, beanM } from "./materials.js";
import { bean } from "./shapes.js";

// [x, y, z, size]. The plate reaches 2.2 out and its rim is at y .21, so low beans have to stay outside it.
const FLOATING = [[-2.35, 1.5, -.3, .3], [2.3, 1.35, -.6, .24], [-2.6, .62, -.6, .2], [2.15, 2.75, .2, .32], [-.9, 3.25, -.8, .22], [2.6, .7, .6, .19]];
const GM = 24, STEP = 1 / 240, TRAIL = 22;

export function buildBeans(root) {
  const shape = bean(), beans = FLOATING.map(([x, y, z, r], i) => { const m = add(shape, beanM, root); m.castShadow = false; return { m, x, y, z, r, i }; });

  // Real gravity: Misu pulls on the beans and the beans pull a little on each other.
  const bodies = beans.map((_, i) => {
    const d = 2.75 + i * .33, a = i * 2.4, v = Math.sqrt(GM / d) * (1 + (i % 3 - 1) * .035);
    return { x: d * Math.cos(a), z: d * Math.sin(a), vx: -v * Math.sin(a), vz: v * Math.cos(a), gm: .02 };
  });
  const trail = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 10, 8), new THREE.MeshBasicMaterial({ color: "#5a1230" }), beans.length * TRAIL);
  trail.frustumCulled = false; root.add(trail);
  const past = bodies.map(() => []), dot = new THREE.Matrix4(); let owed = 0, ticks = 0;

  function gravity(dt) {
    for (owed = Math.min(owed + dt, .1); owed >= STEP; owed -= STEP) {
      for (const b of bodies) {
        let d2 = b.x * b.x + b.z * b.z, k = -GM / (d2 * Math.sqrt(d2)), ax = k * b.x, az = k * b.z;
        for (const c of bodies) if (c !== b) { const dx = c.x - b.x, dz = c.z - b.z; d2 = dx * dx + dz * dz + .05; k = c.gm / (d2 * Math.sqrt(d2)); ax += k * dx; az += k * dz; }
        b.vx += ax * STEP; b.vz += az * STEP;
      }
      for (const b of bodies) { b.x += b.vx * STEP; b.z += b.vz * STEP; }
      if (ticks++ % 9 === 0) bodies.forEach((b, i) => { past[i].unshift([b.x, b.z]); past[i].length = Math.min(past[i].length, TRAIL); });
    }
  }
  function drawTrail(orbit) {
    past.forEach((p, i) => {
      for (let j = 0; j < TRAIL; j++) {
        const q = p[j], s = q ? .07 * (1 - j / TRAIL) * clamp(orbit * 2 - 1) : 0;
        dot.makeScale(s, s, s); if (q) dot.setPosition(q[0], -.15, q[1]);
        trail.setMatrixAt(i * TRAIL + j, dot);
      }
    });
    trail.instanceMatrix.needsUpdate = true;
  }

  // there: 0 hidden, 1 there. orbit: 0 floating, 1 going round her.
  function update({ t, dt, age, live, there, orbit }) {
    trail.visible = orbit > .02; if (trail.visible) { if (live) gravity(dt); drawTrail(orbit); }
    for (const { m, x, y, z, r, i } of beans) {
      const s = clamp(there * 1.3 - i * .05) * outBack(clamp((age - 1.1 - i * .09) / .5));
      m.visible = s > .02; if (!m.visible) continue;
      // swing round Misu on the way into orbit instead of cutting straight through her
      const b = bodies[i], from = Math.atan2(z, x), to = Math.atan2(b.z, b.x), a = from + Math.atan2(Math.sin(to - from), Math.cos(to - from)) * orbit;
      const near = Math.hypot(x, z), d = mix(near, Math.max(near, Math.hypot(b.x, b.z)), clamp(orbit * 2));
      m.scale.setScalar(r * s);
      m.position.set(d * Math.cos(a), mix(y - 1.15 + Math.sin(t * .9 + i * 2) * .12 * live, -.15, clamp(orbit * 2 - .6)), d * Math.sin(a));
      m.rotation.set(.9 + i + Math.sin(t * .5 + i) * .4 * live, i * 1.7, t * .25 * live + i);
    }
  }
  return { update };
}
