// What everything is made of
import * as THREE from "three";

export const toy = (color, roughness, clearcoat = 0, more) => new THREE.MeshPhysicalMaterial({ color, roughness, clearcoat, clearcoatRoughness: .12, ...more });

export const creamM = toy("#fff1dc", .5, .25);
export const spongeM = toy("#fff", .6, .12, { vertexColors: true });
export const icingM = toy("#6e2516", .42, .35, { envMapIntensity: .45, clearcoatRoughness: .3 });
export const matchaM = toy("#7fae3a", .42, .35, { envMapIntensity: .45, clearcoatRoughness: .3 }); // her friend's icing
export const frostingM = toy("#86194f", .3, .8, { envMapIntensity: .7, side: THREE.DoubleSide });
export const coffeeM = toy("#7d3018", .18, 1);
export const beanM = toy("#7a3019", .3, .9);
export const plateM = toy("#d92b35", .45, .3, { side: THREE.DoubleSide, envMapIntensity: .5 });

export const inkM = toy("#23100f", .2, 1);
export const whiteM = new THREE.MeshBasicMaterial({ color: "#fff" });
export const blushM = toy("#ff8ea6", .7);
export const markM = toy("#d4204f", .6);
export const frameM = toy("#e5383b", .25, 1);

export const ball = new THREE.SphereGeometry(1, 32, 24);
export function add(geometry, material, parent) {
  const o = new THREE.Mesh(geometry, material);
  o.castShadow = o.receiveShadow = true; parent.add(o);
  return o;
}
