// Renderer, camera and lights
import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";

export function createView(canvas, small) {
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(devicePixelRatio, small ? 1.75 : 2));
  renderer.toneMapping = THREE.NeutralToneMapping; renderer.toneMappingExposure = 1.08;
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(26, 1, .1, 60); cam.position.z = 15;
  scene.environment = new THREE.PMREMGenerator(renderer).fromScene(new RoomEnvironment(), .04).texture; scene.environmentIntensity = .55;

  const key = new THREE.DirectionalLight("#fff0d8", 2.9); key.position.set(-4, 8, 6); key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024);
  Object.assign(key.shadow.camera, { left: -5, right: 5, top: 5, bottom: -5, near: 1, far: 24 });
  key.shadow.bias = -.0006; key.shadow.normalBias = .03; key.shadow.radius = 6;
  const rim = new THREE.DirectionalLight("#ff9fb2", 1.5); rim.position.set(5, 3, -5);
  scene.add(key, key.target, rim);

  const view = { W: 0, H: 0, scene, cam, ready: false, render: () => renderer.render(scene, cam) };
  view.resize = () => {
    if (innerWidth === view.W && innerHeight === view.H) return;
    view.W = innerWidth; view.H = innerHeight;
    renderer.setSize(view.W, view.H, false); cam.aspect = view.W / view.H; cam.updateProjectionMatrix();
  };
  view.unitsPerPixel = () => 2 * cam.position.z * Math.tan(cam.fov * Math.PI / 360) / view.H;
  view.light = at => { key.position.set(at.x - 4, at.y + 8, 6); key.target.position.copy(at); };
  // Get every material and shape onto the graphics card before she appears, so nothing stutters while she drops in.
  view.warmUp = () => {
    const warm = () => {
      const hidden = []; scene.traverse(o => { if (!o.visible) { hidden.push(o); o.visible = true; } });
      view.render(); hidden.forEach(o => { o.visible = false; }); renderer.clear(); view.ready = true;
    };
    renderer.compileAsync(scene, cam).then(warm, warm);
  };
  return view;
}
