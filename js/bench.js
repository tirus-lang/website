// The benchmarks page: the scoreboard, the tests, and the drips between sections. No Misu here.
import "./home/headlines.js";
import "./bench/tally.js";
import "./bench/board.js";
import { drawDrips } from "./home/drips.js";
import { markRail } from "./home/rail.js";
import { still } from "./lib/dom.js";
import { loop } from "./lib/loop.js";

loop(({ now, stretch }) => {
  drawDrips(still ? 0 : now, stretch);
  markRail();
});
