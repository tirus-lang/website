// Matcha, Misu's friend, who plays catch with her. Only built on pages with a stage whose pose has c (company).
import * as THREE from "three";
import { clamp, mix } from "./math.js";
import { add, beanM, matchaM } from "./materials.js";
import { bean } from "./shapes.js";
import { buildBody } from "./body.js";
import { buildFace } from "./face.js";
import { POSE } from "./poses.js";
import { createWobble } from "./wobble.js";

const SIDE = 2.15, RISE = 1.55; // how far each of them stands from the middle
const BEAT = 1.7, HEAD = 1.62;  // seconds between throws, and where a bean rests on a head

export function createFriend(stages, view, small, still) {
  const stage = stages.find(s => POSE[s.dataset.pose].c);
  if (!stage) return null;

  const root = new THREE.Group(), cake = new THREE.Group(); root.add(cake); view.scene.add(root);
  const body = buildBody(cake, small ? 200 : 320, matchaM), face = buildFace(body.belly), wobble = createWobble(still);
  const shape = bean(), beans = [0, 1].map(() => { const m = add(shape, beanM, view.scene); m.castShadow = false; return m; });
  const bubble = document.createElement("p"); bubble.className = "say"; bubble.ariaHidden = "true"; bubble.textContent = stage.dataset.reply;
  document.querySelector("#say").after(bubble);
  const a = new THREE.Vector3(), b = new THREE.Vector3(), head = new THREE.Vector3();
  let clock = 0, beat = 0;

  // here: 0 away, 1 arrived. Returns what Misu should do: hop, and whether she has just caught one.
  function update({ t, dt, live, here, k, px, mid, rx, mouse, vel, misu, boop, calm }) {
    root.visible = here > .02;
    for (const m of beans) m.visible = here > .6;
    bubble.classList.toggle("on", calm && here > .9);
    if (!root.visible) return { hop: 0, joy: false };

    clock = live ? clock + dt : 0;
    const f = clock / BEAT % 1, n = Math.floor(clock / BEAT), hop = Math.sin(clamp((f - .14) / .3) * Math.PI) * .42 * here;
    if (n !== beat) { beat = n; if (here > .6) { boop(.45); wobble.boop(-.45); } } // both catch at once
    const joy = live && n > 0 && f < .3;

    wobble.step(dt, vel);
    root.position.set(mid.x + (SIDE + (1 - here) * 6) * k, mid.y + RISE * k, -.6 * k); root.scale.setScalar(k);
    root.rotation.set(rx + mouse.sy * .1, -.55 + mouse.sx * .22 + Math.sin(t * .6 + 2) * .05 * live, 0);
    body.update({ t, age: 99, live, spring: wobble.spring, stay: 0, pull: 0, out: 0, frosted: false, ins: 0, hover: 0, rise: 0 });
    cake.position.y += hop;
    face.update({ t: t + 1.7, live, mouse, joy, shock: false, flinch: Math.abs(wobble.spring.q) > .06, shy: 0, specs: 0 });

    // Two beans swap heads on every beat: one goes over the top, the other takes the low road in front
    const fly = clamp((f - .24) / .76);
    a.set(0, HEAD + hop * (fly ? 0 : 1), 0); b.copy(a);
    misu.updateMatrixWorld(); root.updateMatrixWorld(); misu.localToWorld(a); root.localToWorld(b);
    beans.forEach((m, i) => {
      const there = (n + i) % 2 ? 1 - fly : fly, arc = 4 * fly * (1 - fly), high = (n + i) % 2;
      m.position.lerpVectors(a, b, there);
      m.position.y += arc * (high ? 1.9 : .75) * k; m.position.z += arc * (high ? 0 : 1.6) * k;
      m.scale.setScalar(.36 * k); m.rotation.set(.9 + fly * 6.28, i, n * .6 + fly * 3);
    });

    body.top.getWorldPosition(head); head.y += .42 * k; head.project(view.cam);
    const x = (head.x + 1) / 2 * view.W, y = (1 - head.y) / 2 * view.H;
    bubble.style.translate = `${clamp(x + .9 * k / px, 10, view.W - bubble.offsetWidth - (small ? 10 : 70))}px ${Math.max(84, y - bubble.offsetHeight - .35 * k / px)}px`;
    return { hop, joy };
  }
  return { cake, update, boop: wobble.boop, offset: { x: -SIDE, y: -RISE } };
}
