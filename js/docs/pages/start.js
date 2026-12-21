import { sample, code, table } from "../parts.js";

export default {
  id: "start",
  title: "Getting started",
  lead: "One file, one command. Here’s your first program.",
  body: `
    <p>Save this as ${code("hello.tirus")}:</p>${sample("hello")}
    <p>Then run it:</p><pre class="code" tabindex="0"><code>tirusc run hello.tirus</code></pre>
    <p>${code("main")} is where every program starts. The ${code("0")} on the last line tells your computer that everything went fine.</p>
    <h2>Three ways to run it</h2>
    ${table([
      [code("tirusc run"), "Compiles your program and runs it."],
      [code("tirusc interp"), "Runs it without making a native program. Handy for a quick check."],
      [code("tirusc build"), "Makes a program file you can share."],
    ])}
    <p>Want to try a line or two without a file? ${code("tirusc repl")} lets you type code and see the result straight away.</p>
    <p class="fine">Downloads for Windows and Linux open on launch day.</p>`,
};
