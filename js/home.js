// The homepage. Each part looks after itself; the loop at the bottom moves the ones that follow scrolling.
import "./home/headlines.js";
import { drawDrips } from "./home/drips.js";
import { markRail } from "./home/rail.js";
import { runMarquee } from "./home/marquee.js";
import "./home/words.js";
import "./home/compare.js";
import "./home/ownership.js";
import "./home/speed.js";
import "./home/cores.js";
import "./home/posters.js";
import "./home/copy.js";
import { misu } from "./home/misu.js";
import { still } from "./lib/dom.js";
import { loop } from "./lib/loop.js";

loop(({ now, dt, vel, stretch }) => {
  drawDrips(still ? 0 : now, stretch);
  markRail();
  if (!still) runMarquee(dt, vel);
  misu.frame(now / 1000, dt, vel);
});
