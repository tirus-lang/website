// The jelly wobble: x leans sideways, q squashes
import { clamp } from "./math.js";

export function createWobble(still) {
  const spring = { x: 0, v: 0, q: 0, qv: 0 };
  return {
    spring,
    boop: k => { if (still) return; spring.v += 5 * k; spring.qv -= 7 * Math.abs(k); },
    step: (dt, vel) => {
      if (still) return;
      spring.v += (-190 * spring.x - 7 * spring.v + clamp(vel, -4, 4) * 9) * dt; spring.x += spring.v * dt;
      spring.qv += (-260 * spring.q - 9 * spring.qv) * dt; spring.q += spring.qv * dt;
    },
  };
}
