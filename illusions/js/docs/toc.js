// The order of the docs. Follows dev/plans/user_docs.md.
// A page with `body` is written. A page with `soon` lists what it will cover.
import start from "./pages/start.js";
import syntax from "./pages/syntax.js";
import numbers from "./pages/numbers.js";
import text from "./pages/text.js";
import lists from "./pages/lists.js";
import shapes from "./pages/shapes.js";
import ownership from "./pages/ownership.js";
import views from "./pages/views.js";
import flow from "./pages/flow.js";
import generics from "./pages/generics.js";
import pipelines from "./pages/pipelines.js";
import memory from "./pages/memory.js";
import layouts from "./pages/layouts.js";
import cores from "./pages/cores.js";
import modules from "./pages/modules.js";
import c from "./pages/c.js";
import recipes from "./pages/recipes.js";
import next from "./pages/next.js";
import cli from "./pages/cli.js";
import errors from "./pages/errors.js";
import std from "./pages/std.js";
import builtins from "./pages/builtins.js";
import debugging from "./pages/debugging.js";
import cheatsheet from "./pages/cheatsheet.js";

export const PAGES = [
  ["The basics", [start, syntax, numbers, text, lists, shapes, ownership, views, flow]],
  ["Going faster", [generics, pipelines, memory, layouts, cores]],
  ["Real projects", [modules, c, recipes, next]],
  ["Look it up", [cli, errors, std, builtins, debugging, cheatsheet]],
];
