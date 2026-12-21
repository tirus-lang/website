// The outlines she is made of
import * as THREE from "three";

export const B = 1.15; // half depth
const A = 1.5, K = .62; // half width, corner radius seen from above
const SIDES = [2 * (A - K), K * Math.PI / 2, 2 * (B - K), K * Math.PI / 2], ROUND = 2 * SIDES.reduce((a, b) => a + b);
function outline(u) { // walk the rounded rectangle, starting at the left end of the front
  let d = ((u % 1) + 1) % 1 * ROUND, flip = 1; if (d >= ROUND / 2) { d -= ROUND / 2; flip = -1; }
  let x, z, nx, nz;
  if (d < SIDES[0]) { x = -(A - K) + d; z = B; nx = 0; nz = 1; }
  else if ((d -= SIDES[0]) < SIDES[1]) { const a = d / K; nx = Math.sin(a); nz = Math.cos(a); x = A - K + K * nx; z = B - K + K * nz; }
  else if ((d -= SIDES[1]) < SIDES[2]) { x = A; z = B - K - d; nx = 1; nz = 0; }
  else { const a = (d - SIDES[2]) / K; nx = Math.cos(a); nz = -Math.sin(a); x = A - K + K * nx; z = -(B - K) + K * nz; }
  return [x * flip, z * flip, nx * flip, nz * flip];
}
// rows(u) gives [offset along the outward normal, height] from the top centre down and back in
export function sweep(rows, N) {
  const pos = [], idx = []; let M = 0;
  for (let i = 0; i < N; i++) {
    const [x, z, nx, nz] = outline(i / N), r = rows(i / N); M = r.length;
    for (const [o, y, s = 1] of r) pos.push((x + nx * o) * s, y, (z + nz * o) * s);
  }
  for (let i = 0; i < N; i++) for (let j = 0; j < M - 1; j++) { const a = i * M + j, b = (i + 1) % N * M + j; idx.push(a, a + 1, b, b, a + 1, b + 1); }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
  for (let i = 0; i < N; i++) g.attributes.normal.setXYZ(i * M, 0, 1, 0); // the top centre is a single point, so set it by hand
  return g;
}
const arc = (n, f) => Array.from({ length: n + 1 }, (_, i) => f(i / n * Math.PI / 2));
export function slab(h, r, out, bumps = 0) {
  return u => {
    const o = out + (bumps ? (Math.abs(Math.sin(u * Math.PI * bumps)) ** .6 - .7) * .13 : 0);
    return [[-r, h, 0], [-r, h, .5], ...arc(9, a => [o - r + r * Math.sin(a), h - r + r * Math.cos(a)]), ...arc(9, a => [o - r + r * Math.cos(a), r - r * Math.sin(a)]), [-r, 0, .5], [-r, 0, 0]];
  };
}
// Icing: [place round the edge, half width, length]. Kept short at the front, where the face is.
const DRIPS = [[.075, .02, .3], [.2, .021, .34], [.262, .03, .78], [.335, .022, .42], [.4, .028, .95], [.47, .022, .5], [.54, .03, .8], [.62, .024, .45], [.69, .03, .9], [.77, .024, .5], [.84, .028, .85], [.91, .022, .48], [.962, .02, .34]];
// The safe layer's frosting: thicker, with short even drips all the way round.
const DOLLOPS = Array.from({ length: 15 }, (_, i) => [(i + .5) / 15, .027, [.24, .32, .22, .36, .28][i % 5]]);
export const icing = u => coat(u, DRIPS, .1, .2), frosting = u => coat(u, DOLLOPS, .15, .34);
function coat(u, drips, T, top) {
  let len = .2, tip = 0;
  for (const [c, w, l] of drips) { let d = Math.abs(u - c); d = Math.min(d, 1 - d) / w; if (d < 1.5) { const k = d < 1 ? (1 - d * d) ** .5 : 0, s = Math.max(k, .12 * Math.max(0, 1.5 - d)); if (.2 + (l - .2) * s > len) { len = .2 + (l - .2) * s; tip = s; } } }
  const r = .17, rows = [[-r, top, 0], [-r, top, .5], ...arc(9, a => [T - r + r * Math.sin(a), top - r + r * Math.cos(a)])];
  for (let i = 1; i <= 10; i++) rows.push([T + .05 * tip * Math.sin(i / 10 * 2.2), top - r - (len - .06) * i / 10]);
  const y = rows.at(-1)[1], o = rows.at(-1)[0]; for (const a of [.5, 1, 1.5, 2.1, 2.7]) rows.push([o - .07 + .07 * Math.cos(a), y - .07 * Math.sin(a)]);
  rows.push([-.04, y + .02]); return rows;
}
export function bean() {
  const g = new THREE.SphereGeometry(1, 48, 32), P = g.attributes.position;
  for (let i = 0; i < P.count; i++) { const x = P.getX(i), y = P.getY(i), z = P.getZ(i), c = z - .13 * Math.sin(x * 3); P.setXYZ(i, x, (y > 0 ? y * .5 - .2 * Math.exp(-c * c / .012) * Math.sqrt(Math.max(0, 1 - x * x)) : y * .62), z * .72); }
  g.computeVertexNormals(); return g;
}
