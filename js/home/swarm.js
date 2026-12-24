// The 10,000 points. Each step is one call of drift() in swarm.tirus: same equations, same dt.
// It runs 60 steps a second, and faster for a moment after a restart, so the shape doesn’t take long to appear.
const HOT = [1, 0.33, 0.2]; // --check
const COUNT = 10000, DT = 0.004, TAIL = 7;
const still = matchMedia("(prefers-reduced-motion: reduce)");

const DISCS = 56; // this many points swell into discs while you scroll into the swarm

const VERT = `
attribute vec3 p; attribute float age;
uniform vec4 view; uniform vec2 turn, lean; uniform float size;
varying float glow;
void main() {
  float across = p.x * turn.x + p.y * turn.y, deep = p.y * turn.x - p.x * turn.y;
  float near = 1.0 / (1.0 - deep * 0.011);
  gl_Position = vec4(across * view.x * near + view.z, ((p.z - 25.0) * lean.x + deep * lean.y) * view.y * near + view.w, 0.0, 1.0);
  gl_PointSize = size * near;
  glow = (1.0 - age) * clamp(0.5 + deep * 0.018, 0.14, 1.0);
}`;
const FRAG = `
precision mediump float;
varying float glow;
void main() { gl_FragColor = vec4(glow); }`;

// Flat shapes in screen units: x, y, then the place inside the disc from -1 to 1
const DISC_VERT = `
attribute vec4 q; varying vec2 at;
void main() { at = q.zw; gl_Position = vec4(q.xy, 0.0, 1.0); }`;
const DISC_FRAG = `
precision mediump float;
uniform vec4 fill; uniform float soft; varying vec2 at;
void main() { gl_FragColor = fill * (1.0 - smoothstep(1.0 - soft, 1.0, length(at))); }`;

function build(gl, ...sources) {
  const program = gl.createProgram();
  sources.forEach((source, i) => {
    const shader = gl.createShader(i ? gl.FRAGMENT_SHADER : gl.VERTEX_SHADER);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  });
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) console.error(gl.getProgramInfoLog(program));
  return program;
}

// "aside" keeps the swarm to the right until it swells. "tilt" is the angle you look down from.
export function startSwarm(canvas, { aside = false, tilt = 0 } = {}) {
  const gl = canvas.getContext("webgl", { alpha: true, antialias: true });
  if (!gl) return { restart() {}, freeze() {} };

  // trail[k] holds every position k steps ago; "head" says which slot is the newest.
  const now = new Float32Array(COUNT * 3);
  const lines = new Float32Array(COUNT * (TAIL - 1) * 2 * 4);
  const trail = Array.from({ length: TAIL }, () => new Float32Array(COUNT * 3));
  const calm = getComputedStyle(canvas).color.match(/[\d.]+/g).slice(0, 3).map(v => v / 255); // the text colour around it
  let head = 0, frozen = false, heat = 0, angle = 0.65, last = 0, owed = 0, hurry = 0, visible = aside;

  function seed() {
    for (let i = 0; i < COUNT; i++) now.set([i * 0.001, 1, 20], i * 3);
    for (const t of trail) t.set(now);
  }
  function drift() {
    for (let i = 0; i < now.length; i += 3) {
      const x = now[i], y = now[i + 1], z = now[i + 2];
      now[i] = x + 10 * (y - x) * DT;
      now[i + 1] = y + (x * (28 - z) - y) * DT;
      now[i + 2] = z + (x * y - z * 8 / 3) * DT;
    }
    head = (head + 1) % TAIL;
    trail[head].set(now);
  }

  const program = build(gl, VERT, FRAG), discs = build(gl, DISC_VERT, DISC_FRAG);
  const at = name => gl.getUniformLocation(program, name);
  const view = at("view"), turn = at("turn"), size = at("size"), lean = at("lean");
  const fill = gl.getUniformLocation(discs, "fill"), soft = gl.getUniformLocation(discs, "soft");
  const p = gl.getAttribLocation(program, "p"), age = gl.getAttribLocation(program, "age"), q = gl.getAttribLocation(discs, "q");
  const lineBuffer = gl.createBuffer(), discBuffer = gl.createBuffer(), quads = new Float32Array((DISCS + 1) * 24);
  gl.bindBuffer(gl.ARRAY_BUFFER, discBuffer);
  gl.bufferData(gl.ARRAY_BUFFER, quads.byteLength, gl.DYNAMIC_DRAW);
  gl.bindBuffer(gl.ARRAY_BUFFER, lineBuffer);
  gl.bufferData(gl.ARRAY_BUFFER, lines.byteLength, gl.DYNAMIC_DRAW);
  gl.enable(gl.BLEND);

  function draw() {
    const scale = Math.min(devicePixelRatio || 1, 2);
    const w = Math.round(canvas.clientWidth * scale), h = Math.round(canvas.clientHeight * scale);
    if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
    gl.viewport(0, 0, w, h);
    let o = 0;
    for (let k = 0; k < TAIL - 1; k++) {
      const a = trail[(head - k + TAIL) % TAIL], b = trail[(head - k - 1 + TAIL) % TAIL];
      for (let i = 0; i < a.length; i += 3) {
        lines[o++] = a[i]; lines[o++] = a[i + 1]; lines[o++] = a[i + 2]; lines[o++] = k / (TAIL - 1);
        lines[o++] = b[i]; lines[o++] = b[i + 1]; lines[o++] = b[i + 2]; lines[o++] = (k + 1) / (TAIL - 1);
      }
    }
    const wide = innerWidth > 860, swell = wide || !aside ? progress() : 0, ease = swell * swell * (3 - 2 * swell);
    const fit = Math.min(w / 56, h / 58) * 2 * (1 + 2.6 * ease * ease), side = aside && wide ? (1 - ease) * 0.45 : 0;
    const c = Math.cos(angle), n = Math.sin(angle), up = Math.cos(tilt), over = Math.sin(tilt);

    // 1. The swarm, in plain white. Colour comes last.
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.useProgram(program);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    gl.uniform4f(view, fit / w, fit / h, side, 0);
    gl.uniform2f(turn, c, n);
    gl.uniform2f(lean, up, over);
    gl.uniform1f(size, 1.6 * scale);
    gl.bindBuffer(gl.ARRAY_BUFFER, lineBuffer);
    gl.bufferSubData(gl.ARRAY_BUFFER, 0, lines);
    gl.enableVertexAttribArray(p);
    gl.enableVertexAttribArray(age);
    gl.vertexAttribPointer(p, 3, gl.FLOAT, false, 16, 0);
    gl.vertexAttribPointer(age, 1, gl.FLOAT, false, 16, 12);
    gl.drawArrays(gl.LINES, 0, lines.length / 4);

    // 2. The illusion. Every disc inverts what it covers, so overlaps weave a pattern. Then one circle opens over it all.
    let v = 0;
    const quad = (x, y, r) => {
      for (const [i, j] of [[-1, -1], [1, -1], [1, 1], [-1, -1], [1, 1], [-1, 1]]) { quads[v++] = x + i * r / w * 2; quads[v++] = y + j * r / h * 2; quads[v++] = i; quads[v++] = j; }
    };
    const radius = h * 0.46 * swell ** 1.7;
    for (let k = 0; k < DISCS; k++) {
      const i = Math.floor(k * COUNT / DISCS) * 3, x = now[i], y = now[i + 1], deep = y * c - x * n, near = 1 / (1 - deep * 0.011);
      quad((x * c + y * n) * fit / w * near + side, ((now[i + 2] - 25) * up + deep * over) * fit / h * near, radius * near);
    }
    const open = Math.max(0, (swell - 0.6) / 0.36);
    quad(0, 0, Math.hypot(w, h) / 2 * open * open * 1.05);
    gl.useProgram(discs);
    gl.bindBuffer(gl.ARRAY_BUFFER, discBuffer);
    gl.bufferSubData(gl.ARRAY_BUFFER, 0, quads);
    gl.disableVertexAttribArray(age);
    gl.enableVertexAttribArray(q);
    gl.vertexAttribPointer(q, 4, gl.FLOAT, false, 16, 0);
    gl.uniform4f(fill, 1, 1, 1, 1);
    if (swell > 0) {
      gl.uniform1f(soft, Math.min(1, 1.5 * scale / Math.max(radius, 1)));
      gl.blendFunc(gl.ONE_MINUS_DST_COLOR, gl.ONE_MINUS_SRC_COLOR);
      gl.drawArrays(gl.TRIANGLES, 0, DISCS * 6);
      gl.uniform1f(soft, 0.003);
      gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
      if (open > 0) gl.drawArrays(gl.TRIANGLES, DISCS * 6, 6);
    }

    // 3. Multiply everything by the colour.
    const warm = heat * (1 - ease);
    v = 0;
    quad(0, 0, Math.max(w, h) * 2);
    gl.bufferSubData(gl.ARRAY_BUFFER, 0, quads);
    gl.uniform1f(soft, 0.001);
    gl.uniform4f(fill, ...calm.map((c, i) => c + (HOT[i] - c) * warm), 1);
    gl.blendFunc(gl.ZERO, gl.SRC_COLOR);
    gl.drawArrays(gl.TRIANGLES, 0, 6);
  }
  // 0 to 1 over the last screen of scrolling before the canvas leaves
  function progress() {
    if (still.matches) return 0;
    const left = canvas.parentElement.getBoundingClientRect().bottom - innerHeight;
    return Math.min(1, Math.max(0, 1 - left / innerHeight));
  }

  function frame(time) {
    const dt = Math.min((time - last) / 1000, 0.05);
    last = time;
    if (visible) {
      // The camera keeps turning when the program stops, so a stop looks like a stop and not like a hang.
      angle += dt * 0.12;
      heat += ((frozen ? 1 : 0) - heat) * Math.min(1, dt * 9);
      hurry = Math.max(0, hurry - dt);
      owed = frozen ? 0 : owed + dt * (60 + 90 * hurry) * (1 - 0.88 * Math.min(1, progress() * 2)) ; // slow motion while you fly in
      for (; owed >= 1; owed--) drift();
      draw();
    }
    requestAnimationFrame(frame);
  }

  function settle(steps) { seed(); for (let i = 0; i < steps; i++) drift(); }
  function redraw() { if (still.matches) { heat = frozen ? 1 : 0; draw(); } }
  let ready = false;
  const prepare = () => { if (!ready) { ready = true; settle(1500); draw(); } };
  if (aside) prepare(); // the later swarms get ready when they come near
  new IntersectionObserver(es => { visible = es.at(-1).isIntersecting; if (visible) prepare(); }, { rootMargin: "50%" }).observe(canvas);
  if (still.matches) addEventListener("resize", draw);
  else requestAnimationFrame(t => { last = t; frame(t); });

  return {
    restart() { frozen = false; heat = 0; hurry = 3; settle(still.matches ? 1500 : 0); redraw(); },
    freeze() { if (!frozen) { frozen = true; redraw(); } },
  };
}
