import { table } from "../parts.js";

export default {
  id: "std",
  title: "Standard library",
  lead: "What comes in the box.",
  body: `
    ${table([
      ["<code>std.math</code>", "Square roots, sines, powers and rounding"],
      ["<code>std.rand</code>", "Random numbers you can repeat from a seed"],
      ["<code>std.str</code>", "Searching, replacing and reading numbers from text"],
      ["<code>std.bits</code>", "Counting, rotating and swapping bits"],
      ["<code>std.fs</code>", "Reading and writing files"],
      ["<code>std.io</code>", "Reading what someone types, and printing errors"],
      ["<code>std.time</code>", "Timing things"],
      ["<code>std.env</code>", "Command line arguments and settings"],
      ["<code>std.test</code>", "Checks for your tests"],
    ])}
    <div class="oven"><b>More in the oven.</b><p>A page for each module, listing every function, will be generated from the library’s own comments.</p></div>`,
};
