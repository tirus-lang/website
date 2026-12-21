// Her speech bubble and the labels pinned to her layers
import * as THREE from "three";
import { clamp } from "./math.js";

const OUCH = ["Hey!", "That tickles.", "I’m a dessert, not a doorbell.", "Fork first, please.", "Okay, one more."];
const tmp = new THREE.Vector3();

export function createBubble(bubble, stages, view) {
  const captions = stages.map(s => s.querySelector(".caption")).filter(Boolean);
  let said = -1, ouch = 0, pokes = 0;
  function update({ dt, age, near, calm, top, k, px, aside }) {
    const { W, H, cam } = view;
    captions.forEach(c => c.classList.toggle("off", W > 900 && !calm)); // she is about to slide over it
    if (ouch > 0) { ouch -= dt; if (ouch <= 0) said = -1; }
    else if (near !== said && !bubble.classList.contains("on")) { said = near; bubble.textContent = stages[said].dataset.say; }
    top.getWorldPosition(tmp); tmp.y += .42 * k; tmp.project(cam);
    const head = (1 - tmp.y) / 2 * H; // she goes quiet once she has scrolled off the top
    bubble.classList.toggle("on", age > 2.4 && calm && head > 40 && (ouch > 0 || said === near));
    const w = bubble.offsetWidth, hero = near === 0, left = hero && W > 640 ? stages[0].getBoundingClientRect().left + 12 : 10;
    const x = W <= 640 && hero ? W - w - 14 : clamp((tmp.x + 1) / 2 * W - w - (.1 + aside) * k / px, left, W - w - 10);
    const y = Math.max(84, head - bubble.offsetHeight);
    bubble.style.translate = `${x}px ${y}px`;
  }
  return { update, poke: () => { ouch = 2.2; bubble.textContent = OUCH[pokes++ % OUCH.length]; } };
}

// Puts a label next to a layer, dy above its base
export function pin(label, layer, dy, show, { view, k, px }) {
  layer.getWorldPosition(tmp); tmp.y += dy * k; tmp.project(view.cam);
  const half = 1.95 * k / px, x = Math.min(view.W - label.offsetWidth - 26, (tmp.x + 1) / 2 * view.W + half * .62), y = (1 - tmp.y) / 2 * view.H;
  label.style.opacity = show; label.style.transform = `translate(${x}px,${y - label.offsetHeight / 2}px)`;
}
