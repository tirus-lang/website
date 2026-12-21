// The coffee pouring onto her in the speed section
import * as THREE from "three";
import { clamp } from "./math.js";
import { add, ball, coffeeM } from "./materials.js";

export function buildCoffee(top) {
  const pour = new THREE.Group(); top.add(pour);
  const shape = new THREE.CylinderGeometry(.15, .12, 1, 28, 48, true), rest = shape.attributes.position.array.slice();
  const stream = add(shape, coffeeM, pour), pool = add(ball, coffeeM, pour);

  function update(amount, wob) {
    pour.visible = amount > .02; if (!pour.visible) return;
    const len = 7 * clamp(amount * 1.3), a = shape.attributes.position;
    stream.scale.y = len; stream.position.y = 7 - len / 2;
    for (let i = 0; i < a.count; i++) {
      const y = rest[i * 3 + 1], w = 1 + .1 * Math.sin(y * 22 + wob * 12);
      a.array[i * 3] = rest[i * 3] * w + Math.sin(y * 7 + wob * 3) * .02; a.array[i * 3 + 2] = rest[i * 3 + 2] * w;
    }
    a.needsUpdate = true; shape.computeVertexNormals();
    const s = clamp((amount - .55) / .45); pool.scale.set(s + .001, .075 * s + .001, s * .72 + .001); pool.position.y = .2;
  }
  return { update };
}
