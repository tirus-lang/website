// The page for addresses that don't exist: the headline, Misu and nothing else.
import "./home/headlines.js";
import { misu } from "./home/misu.js";
import { loop } from "./lib/loop.js";

loop(({ now, dt, vel }) => misu.frame(now / 1000, dt, vel));
