import { sample, code, table } from "../parts.js";

export default {
  id: "flow",
  title: "Control flow and errors",
  lead: "Choosing, looping, and what to do when something goes wrong.",
  body: `
    <p>${code("if")} gives back a value, so you can use it as the last line of a function:</p>${sample("flow")}
    <h2>Errors are just values</h2>
    <p>${code("i64 ! str")} means “a whole number, or an error message”. Nothing is thrown, so you can see from the first line that a function might fail.</p>${sample("errors")}
    ${table([
      [code("ok(value)"), "It worked."],
      [code('err("why")'), "It didn’t, and here’s why."],
      [code("?"), "If this failed, stop here and pass the error on."],
      [code("else 0"), "If this failed, use 0 instead."],
    ])}
    <p>You can’t ignore an error by accident. If you leave one unhandled, the program won’t compile.</p>`,
};
