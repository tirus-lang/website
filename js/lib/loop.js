// Calls draw on every frame with the time, the step, and how fast the page is scrolling
export function loop(draw) {
  let vel = 0, lastY = scrollY, stretch = 0, prev = performance.now();
  function frame(now) {
    const dt = Math.min(.05, Math.max(0, now - prev) / 1000); prev = now;
    const raw = dt ? (scrollY - lastY) / dt / 1000 : 0; lastY = scrollY;
    vel += (raw - vel) * .16; stretch += (Math.min(1, Math.abs(vel) * .45) - stretch) * .09;
    draw({ now, dt, vel, stretch });
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}
