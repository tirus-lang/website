// How she stands in each section
// ry/rx turn and tilt, e pull apart, f slide one layer out, p pour, g glasses, j jump for joy, b floating beans, o beans in orbit, w extra frosting, c company, z zoom
export const POSE = {
  hero:   { ry: -.42, rx: .27, e: 0,  f: 0, p: 0, g: 0, j: 0, b: 1, z: 1.12 },
  orbit:  { ry: -.3,  rx: .42, e: 0,  f: 0, p: 0, g: 0, j: 0, b: 1, o: 1, z: .62 },
  layers: { ry: -.45, rx: .3,  e: 1,  f: 0, p: 0, g: 0, j: 0, b: 0, z: .84 },
  own:    { ry: .5,   rx: .26, e: .3, f: 1, p: 0, g: 0, j: 0, b: 0, z: .9 },
  speed:  { ry: -.4,  rx: .34, e: 0,  f: 0, p: 1, g: 0, j: 0, b: 0, z: .95 },
  robot:  { ry: .42,  rx: .2,  e: 0,  f: 0, p: 0, g: 1, j: 0, b: 0, z: 1 },
  libs:   { ry: -6.7, rx: .28, e: 0,  f: 0, p: 0, g: 0, j: 0, b: 0, w: 1, z: .9 },
  proof:  { ry: -6.6, rx: .2, e: 0,  f: 0, p: 0, g: 0, j: 0, b: 0, z: 1 },
  plan:   { ry: -.42, rx: .27, e: 0,  f: 0, p: 0, g: 0, j: 0, b: 0, z: 1.12 }, // roadmap page, the hero without beans
  ready:  { ry: -.4,  rx: .24, e: 0,  f: 0, p: 0, g: 0, j: 1, b: 0, z: .95 }, // roadmap page
  pals:   { ry: .5,   rx: .26, e: 0,  f: 0, p: 0, g: 0, j: 0, b: 0, c: 1, z: .54 }, // roadmap page
  more:   { ry: -6.7, rx: .3,  e: .5, f: 0, p: 0, g: 0, j: 0, b: 1, z: .88 }, // layers apart, but not enough to make her shy or bring up the labels
  shared: { ry: -.42, rx: .28, e: 0,  f: 0, p: 0, g: 0, j: 0, b: 0, w: 1, z: .9 }, // roadmap page
  start:  { ry: -6.65, rx: .24, e: 0, f: 0, p: 0, g: 0, j: 1, b: 0, z: .95 },
};

for (const k in POSE) { POSE[k].o ??= 0; POSE[k].w ??= 0; POSE[k].c ??= 0; }
