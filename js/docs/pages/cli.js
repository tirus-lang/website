import { code, table } from "../parts.js";

export default {
  id: "cli",
  title: "Command line",
  lead: "Everything tirusc can do.",
  body: `
    ${table([
      [code("tirusc run"), "Compile a program and run it."],
      [code("tirusc build"), "Make a program file. Add <code>--release</code> for full speed."],
      [code("tirusc check"), "Look for mistakes without running anything."],
      [code("tirusc interp"), "Run a program without making a native one."],
      [code("tirusc repl"), "Type code and see results as you go."],
      [code("tirusc test"), "Run the tests in a file."],
      [code("tirusc fmt"), "Tidy up your code’s layout."],
      [code("tirusc doc"), "Turn <code>///</code> comments into docs."],
    ])}
    <h2>Errors your tools can read</h2><p>Add ${code("--diag-format=json")} to get errors as one line of JSON. Editors and AI tools find that much easier to work with.</p>`,
};
