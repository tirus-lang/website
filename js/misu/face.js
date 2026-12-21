// Eyes, cheeks, mouth and glasses
import * as THREE from "three";
import { clamp, mix } from "./math.js";
import { add, ball, blushM, frameM, inkM, markM, whiteM } from "./materials.js";
import { B } from "./shapes.js";

const calmPink = new THREE.Color("#ff8ea6"), hotPink = new THREE.Color("#ff4a78");

function buildEye(face, k) {
  const g = new THREE.Group(); g.position.x = k * .36; face.add(g);
  const open = new THREE.Group(); g.add(open);
  add(ball, inkM, open).scale.set(.115, .15, .05);
  const s1 = add(ball, whiteM, open), s2 = add(ball, whiteM, open);
  s1.scale.set(.04, .046, .02); s1.position.set(-.035, .055, .045);
  s2.scale.setScalar(.018); s2.position.set(.04, -.05, .045);
  const happy = add(new THREE.TorusGeometry(.11, .032, 12, 32, Math.PI), inkM, g); happy.position.y = -.04;
  const cheek = add(ball, blushM, face); cheek.scale.set(.12, .07, .02); cheek.position.set(k * .62, -.12, -.004);
  const marks = new THREE.Group(); face.add(marks); // three little lines on the cheek when she is embarrassed
  for (const j of [-1, 0, 1]) { const m = add(new THREE.CapsuleGeometry(.011, .075, 4, 10), markM, marks); m.position.x = j * .062; m.rotation.z = -.35; m.castShadow = false; }
  return { open, happy, cheek, marks, k };
}

export function buildFace(belly) {
  const face = new THREE.Group(); face.position.set(0, .3, B + .05); belly.add(face);
  const eyes = [-1, 1].map(k => buildEye(face, k));
  const smile = add(new THREE.TorusGeometry(.1, .028, 12, 32, Math.PI), inkM, face); smile.rotation.z = Math.PI; smile.position.set(0, -.05, 0);
  const gasp = add(ball, inkM, face); gasp.scale.set(.075, .1, .04); gasp.position.y = -.12;
  const glasses = new THREE.Group(); face.add(glasses);
  for (const k of [-1, 1]) add(new THREE.TorusGeometry(.25, .038, 16, 48), frameM, glasses).position.x = k * .36;
  const bridge = add(new THREE.TorusGeometry(.12, .034, 12, 24, Math.PI), frameM, glasses); bridge.position.y = .01;

  // shy: red cheeks, eyes off to the side, and a quick peek to see if you are still there. specs: how far on the glasses are.
  function update({ t, live, mouse, flinch, joy, shock, shy, specs }) {
    const blink = live && (t % 4.2 < .13 || flinch) ? .12 : 1, peek = live && t % 5 > 4.1 ? 1 : 0, away = shy * (1 - peek);
    blushM.color.lerpColors(calmPink, hotPink, shy);
    for (const { open, happy, cheek, marks, k } of eyes) {
      const s = shy * (1 + .06 * Math.sin(t * 5) * live);
      cheek.scale.set(.12 + .065 * s, .07 + .04 * s, .02); cheek.position.set(k * (.62 + .06 * shy), -.12 + .01 * shy, -.004);
      marks.visible = shy > .02; marks.scale.setScalar(shy + .001); marks.position.set(cheek.position.x, cheek.position.y, .018);
      happy.visible = joy; open.visible = !joy;
      open.scale.set(shock ? 1.15 : 1, blink * (shock ? 1.2 : 1), 1);
      open.position.set(mix(mouse.sx * .05, -.085, away), mix(shock ? -.03 : -mouse.sy * .035, -.035, away), 0);
    }
    smile.scale.setScalar(1 - .35 * shy); smile.visible = !shock; gasp.visible = shock;
    const on = clamp((specs - .45) / .5);
    glasses.visible = on > .02; glasses.position.set(0, (1 - on) * .25, .07 + (1 - on) * .5); glasses.scale.setScalar(on + .001);
  }
  return { update };
}
