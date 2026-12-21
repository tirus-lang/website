// The roadmap page. It borrows the moving parts of the homepage.
import "./home/headlines.js";
import { drawDrips } from "./home/drips.js";
import { markRail } from "./home/rail.js";
import { misu } from "./home/misu.js";
import { still } from "./lib/dom.js";
import { loop } from "./lib/loop.js";

loop(({ now, dt, vel, stretch }) => {
  drawDrips(still ? 0 : now, stretch);
  markRail();
  misu.frame(now / 1000, dt, vel);
});
