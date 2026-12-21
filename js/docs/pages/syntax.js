import { sample, refused, code } from "../parts.js";

export default {
  id: "syntax",
  title: "Syntax and basics",
  lead: "If you’ve read Python, you can already read most of this.",
  body: `
    ${sample("basics")}
    <ul><li>Blocks start with a colon and are indented by four spaces. Tabs aren’t allowed.</li>
    <li>There are no semicolons. The last line of a function is the value it gives back.</li>
    <li>Put ${code("{anything}")} inside a string to print its value.</li></ul>
    <h2>Values stay put unless you say so</h2>
    <p>A name keeps its value for good. If you want to change it later, start it with ${code("var")}. Forget, and the compiler tells you:</p>
    ${refused("frozen", "Cannot mutate immutable binding 'slices'; declare it with 'var'")}`,
};
