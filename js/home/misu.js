// Loads Misu after the page is up. If 3D doesn't work, the page carries on without her.
import { $, $$, still } from "../lib/dom.js";

let her = null;
export const misu = {
  boop: k => her?.boop(k),
  frame: (t, dt, vel) => her?.frame(t, dt, vel),
};

import("../misu/misu.js")
  .then(m => { her = m.create($("#slice"), $$(".stage"), $$(".labels:not(.sides) li"), $$(".sides li"), $("#say"), still); })
  .catch(err => console.warn("Misu couldn't load:", err));
