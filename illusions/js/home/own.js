// The same error twice: as text, and as the JSON from "tirusc check --diag-format=json". Both are real output of samples/letter.tirus.
// The JSON is spread over lines and leaves out the empty fields.
import { $, choose } from "../lib/dom.js";

const FORM = {
  you: ["letter.tirus:7:12: error[E0201]: Use of moved value 'letter'\n  help: clone the value before moving ('.clone()')\n        or borrow it instead of moving",
    "The place, the reason and a way out."],
  ai: [`{"code": "E0201",
 "message": "Use of moved value 'letter'",
 "span": {"file": "letter.tirus", "line": 7, "col": 12},
 "fix_hints": [{"message": "clone the value before
   moving ('.clone()') or borrow it instead of moving"}]}`,
    "Every error also comes as JSON, so a coding agent can read it, fix it and try again before you ever see the code. Shortened here."],
};
choose("for", name => { [$("#message").textContent, $("#messagenote").textContent] = FORM[name]; }, "you");
