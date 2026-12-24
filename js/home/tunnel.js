// The way into the yellow section: a twisting chequered tunnel. The far end lights up first, and the light takes over the screen as you scroll.
import { $, still } from "../lib/dom.js";

const VERT = `#version 300 es
in vec2 p; void main() { gl_Position = vec4(p, 0.0, 1.0); }`;
const FRAG = `#version 300 es
precision highp float;
uniform vec2 res; uniform float light, travel; uniform vec3 color; out vec4 pixel;
void main() {
  vec2 p = (gl_FragCoord.xy - 0.5 * res) / min(res.x, res.y);
  float size = min(res.x, res.y), r = max(length(p), 0.0001), depth = log(r), around = atan(p.y, p.x) / 6.2831853;
  // A chequerboard wrapped into a tunnel. 20 tiles go around: it has to be an even number, or the pattern breaks at the seam.
  vec2 board = vec2(depth * 3.6 - travel, around * 20.0 + depth * 2.4 + travel * 0.25);
  vec2 inside = abs(fract(board) - 0.5);
  float box = max(inside.x, inside.y), blur = 4.3 / (r * size);
  bool odd = mod(floor(board.x) + floor(board.y), 2.0) > 0.5;
  float lit = clamp(light * 1.5 - 0.5 * smoothstep(0.0, 1.0, r), 0.0, 1.0); // the far end first
  float grow = smoothstep(0.0, 0.38, lit), shrink = smoothstep(0.58, 1.0, lit);
  // Odd tiles grow until the board is complete. Then the even, black ones shrink away.
  float on = odd
    ? 1.0 - smoothstep(-blur, blur, box - 0.5 * grow + 2.0 * blur * (1.0 - min(grow * 9.0, 1.0)) - 2.0 * blur * min(shrink * 9.0, 1.0))
    : smoothstep(-blur, blur, box - 0.5 * (1.0 - shrink) - 2.0 * blur * (1.0 - min(grow, 1.0)) * 9.0 + 2.0 * blur * max(0.0, shrink * 9.0 - 8.0));
  on = mix(on, 0.5 * (grow * grow + 1.0 - (1.0 - shrink) * (1.0 - shrink)), smoothstep(0.25, 0.6, blur)); // too small to draw: use the average
  pixel = vec4(color * on, 1.0);
}`;

function start(canvas) {
  const gl = canvas.getContext("webgl2", { antialias: false });
  if (!gl) return canvas.parentElement.remove();
  const program = gl.createProgram();
  for (const [type, source] of [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, FRAG]]) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) { console.error(gl.getProgramInfoLog(program)); return canvas.parentElement.remove(); }
  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); // one triangle that covers the screen
  const p = gl.getAttribLocation(program, "p"), at = name => gl.getUniformLocation(program, name);
  gl.enableVertexAttribArray(p);
  gl.vertexAttribPointer(p, 2, gl.FLOAT, false, 0, 0);
  const res = at("res"), light = at("light"), travel = at("travel");
  gl.uniform3f(at("color"), ...getComputedStyle(canvas).color.match(/[\d.]+/g).slice(0, 3).map(n => n / 255));

  let visible = false;
  function frame(time) {
    if (!visible) return;
    const box = canvas.parentElement.getBoundingClientRect(), scale = Math.min(devicePixelRatio, 2);
    const w = Math.round(canvas.clientWidth * scale), h = Math.round(canvas.clientHeight * scale);
    if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; gl.viewport(0, 0, w, h); }
    const start = innerHeight * 0.55, end = innerHeight * 1.05 - box.height; // where the top of the band is at each end
    const done = Math.min(1, Math.max(0, (start - box.top) / (start - end)));
    gl.uniform2f(res, w, h);
    gl.uniform1f(light, done);
    gl.uniform1f(travel, time / 2600 + done * 4);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    requestAnimationFrame(frame);
  }
  new IntersectionObserver(es => {
    const was = visible;
    visible = es.at(-1).isIntersecting;
    if (visible && !was) requestAnimationFrame(frame);
  }).observe(canvas);
}
if (!still) start($("#tunnel"));
