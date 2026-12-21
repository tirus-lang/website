// Misu. Built from code, no model files. She sits wherever the nearest .stage element is.
import * as THREE from "three";
import { clamp, ease3 } from "./math.js";
import { POSE } from "./poses.js";
import { createView } from "./view.js";
import { buildBody } from "./body.js";
import { buildFace } from "./face.js";
import { buildCoffee } from "./coffee.js";
import { buildBeans } from "./beans.js";
import { createPlacer } from "./place.js";
import { createBubble, pin } from "./talk.js";
import { createWobble } from "./wobble.js";
import { createFriend } from "./friend.js";

export function create(canvas, stages, labels, notes, bubble, still) {
  const small = innerWidth < 900, live = still ? 0 : 1, view = createView(canvas, small);
  const root = new THREE.Group(), cake = new THREE.Group(); root.add(cake); view.scene.add(root);
  const body = buildBody(cake, small ? 280 : 480), { layers, slide, belly, top, extra } = body;
  const face = buildFace(belly), coffee = buildCoffee(top), beans = buildBeans(root);

  const now = { ...POSE[stages[0].dataset.pose] }; // the pose she is in, always easing towards the next one
  const { spring, boop, step } = createWobble(still), mouse = { x: 0, y: 0, sx: 0, sy: 0 };
  const place = createPlacer(stages, small, now), talk = createBubble(bubble, stages, view), friend = createFriend(stages, view, small, still);
  let act = 0, shut = false, alive = 0; // act: where the frosting scene is, in beats

  const ray = new THREE.Raycaster();
  addEventListener("pointermove", e => { mouse.x = e.clientX / innerWidth * 2 - 1; mouse.y = e.clientY / innerHeight * 2 - 1; }, { passive: true });
  addEventListener("pointerdown", e => {
    if (e.target.closest?.("a,button,pre")) return;
    ray.setFromCamera(new THREE.Vector2(e.clientX / innerWidth * 2 - 1, 1 - e.clientY / innerHeight * 2), view.cam);
    if (friend && ray.intersectObject(friend.cake, true).length) return friend.boop(-1);
    if (!ray.intersectObject(cake, true).length) return;
    talk.poke();
    if (act > 6.1 && now.w > .93) act = 0; // poke her to watch it again
    else boop(e.clientX / innerWidth > .5 ? 1 : -1);
  });
  view.warmUp();

  function frame(t, dt, vel) {
    if (!view.ready) return;
    view.resize();
    alive += Math.min(dt, 1 / 30);
    const age = still ? 99 : alive, P = place(), px = view.unitsPerPixel(), ease = still ? 1 : 1 - Math.exp(-dt * 7);
    for (const k in now) now[k] += (P.pose[k] - now[k]) * ease;
    mouse.sx += (mouse.x - mouse.sx) * ease * .6 * live; mouse.sy += (mouse.y - mouse.sy) * ease * .6 * live;
    step(dt, vel);

    // C libraries: open up, slide the safe layer in, close again. Times are in beats, 1.4 a second.
    const open = ease3(act / .9) * (1 - ease3((act - 5.3) / .8)) * clamp((now.w - .4) / .36);
    if (now.w > .78) act = still ? 99 : act + dt * 1.4; else if (now.w < .4) act = 0;
    const stay = ease3((now.w - .4) / .36);

    const k = P.u * px * now.z * (1 - .2 * open);
    const mid = { x: (P.x - view.W / 2) * px, y: (view.H / 2 - P.y) * px };
    root.position.set(mid.x + (friend ? friend.offset.x * now.c * k : 0), mid.y + (friend ? friend.offset.y * now.c * k : 0), 0); root.scale.setScalar(k);
    root.rotation.set(now.rx + mouse.sy * .1, now.ry + mouse.sx * .22 + Math.sin(t * .6) * .05 * live, 0);
    view.light(root.position);

    body.update({
      t, age, live, spring, stay, pull: now.e + open, out: now.f, frosted: act > 2.4 && stay > .02,
      ins: 1 - (1 - clamp((act - 2.4) / 1.2)) ** 3, hover: 1 - ease3((act - 4.7) / .7), rise: ease3((act - 1.8) / .7),
    });
    if (act > 6.1 && !shut) boop(.6); shut = act > 6.1;
    if (now.j > .5) cake.position.y += Math.abs(Math.sin(t * 3.4)) * live * .28; // happy at the end
    const pals = friend?.update({ t, dt, live, here: now.c * ease3((age - 2) / .6), k, px, mid, rx: now.rx, mouse, vel, misu: root, boop, calm: P.calm });
    if (pals) cake.position.y += pals.hop;

    coffee.update(now.p, t * live);
    const joy = now.j > .5 || pals?.joy || (act > 5.9 && act < 7.8), shock = (now.f > .5 || (open > .5 && act > 2.2)) && !joy;
    face.update({ t, live, mouse, joy, shock, flinch: Math.abs(spring.q) > .06, shy: clamp((now.e - .55) / .35), specs: now.g });
    beans.update({ t, dt, age, live, there: now.b * (1 - open), orbit: now.o });
    view.render();

    const at = { view, k, px };
    talk.update({ dt, age, near: P.near, calm: P.calm, top, k, px, aside: now.c * .55 });
    labels.forEach((l, i) => pin(l, layers[layers.length - 1 - i].g, 0, clamp((now.e - .75) / .2), at)); // first label is the top layer
    const ends = clamp((act - .7) / .3) * stay, mids = clamp((open - .75) / .2);
    const spots = [[top, .05, ends], [belly, .35, mids], [slide, .26, mids], [layers[1].g, .14, mids], [extra, .2, clamp((act - 3) / .4) * stay], [layers[0].g, .12, ends]];
    notes.forEach((l, i) => pin(l, ...spots[i], at));
  }
  return { frame, boop };
}
