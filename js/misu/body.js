// Her layers, the extra frosting for the C section, and the plate
import * as THREE from "three";
import { clamp, outBack } from "./math.js";
import { add, creamM, frostingM, icingM, plateM, spongeM } from "./materials.js";
import { frosting, icing, slab, sweep } from "./shapes.js";

const PLATE = [[0, 0], [1.5, 0], [2.02, .06], [2.14, .12], [2.2, .21], [2.14, .3], [2.04, .31], [1.96, .26], [1.8, .2], [0, .2]];
const LIFT = .34; // how far the layers above make room for the frosting

// sponge fingers, darker at the bottom where the coffee went in
function soak(g) {
  const dry = new THREE.Color("#ff9d2e"), wet = new THREE.Color("#c24a12"), tint = new THREE.Color();
  const p = g.attributes.position, c = [];
  for (let i = 0; i < p.count; i++) { const t = clamp((p.getY(i) - .02) / .34); tint.lerpColors(wet, dry, t * t * (3 - 2 * t)); c.push(tint.r, tint.g, tint.b); }
  g.setAttribute("color", new THREE.Float32BufferAttribute(c, 3));
  return g;
}

export function buildBody(cake, N, coat = icingM) {
  const layers = []; // bottom to top
  const layer = (y, rows, m) => {
    const g = new THREE.Group(), s = sweep(rows, N); cake.add(g); layers.push({ g, y });
    add(m === spongeM ? soak(s) : s, m, g).material.side = THREE.DoubleSide;
    return g;
  };
  layer(0, slab(.52, .2, -.04, 22), spongeM);
  layer(.49, slab(.32, .15, .05), creamM);
  const slide = layer(.78, slab(.52, .2, -.04, 22), spongeM); // the one that slides out in the ownership section
  const belly = layer(1.27, slab(.74, .24, .04), creamM);     // the one with the face
  const top = layer(1.96, icing, coat);

  const extra = new THREE.Group(); cake.add(extra);
  add(sweep(frosting, N), frostingM, extra);

  const plate = add(new THREE.LatheGeometry(PLATE.map(([x, y]) => new THREE.Vector2(x, y)), 96), plateM, cake);
  plate.position.y = -.2;

  // pull: how far apart she is. out: the sliding layer. stay, ins, hover, rise: the frosting going in.
  function update({ t, age, live, spring, pull, out, stay, ins, hover, rise, frosted }) {
    const lift = (LIFT + .62 * hover) * rise * stay, spread = pull * .62, total = spread * 4;
    layers.forEach((L, i) => {
      const start = .15 + i * .17, d = clamp((age - start) / .6), drop = age > 2.5 ? 0 : (1 - outBack(d)) * 6, h = L.y / 2.1;
      L.g.visible = age > start;
      L.g.position.set(spring.x * h * h * 1.1, L.y * (1 + spring.q * .5) + i * spread + drop + (i > 0 ? lift : 0), L.g === slide ? out * 1.05 : 0);
      L.g.rotation.set(0, pull * Math.sin(i * 2.2 + t * .5 * live) * .13, -spring.x * h * .35);
      L.g.scale.set(1 - spring.q * .22, 1 + spring.q * .5, 1 - spring.q * .22);
    });
    const wide = (.6 + .4 * stay) * (1 - spring.q * .35);
    extra.visible = frosted;
    extra.position.set((1 - ins) * 7 + spring.x * .2, (.5 + .62 * hover) * (1 + spring.q * .5), 0);
    extra.scale.set(wide, (.3 + .7 * stay) * (1 + spring.q * .5), wide); extra.rotation.z = -spring.x * .2;
    cake.position.y = -1.05 - total / 2 - lift / 2;
  }
  return { layers, slide, belly, top, extra, update };
}
