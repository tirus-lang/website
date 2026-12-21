import { table } from "../parts.js";

export default {
  id: "errors",
  title: "Error codes",
  lead: "Every error has a code. These are the ones you’ll probably meet first.",
  body: `
    ${table([
      ["<code>E0101</code>", "There’s a tab in your indentation. Use four spaces."],
      ["<code>E0201</code>", "You used a value after giving it away. See <a href=\"#ownership\">Ownership</a>."],
      ["<code>E0202</code>", "You changed something that can’t change. Start it with <code>var</code>."],
      ["<code>E0203</code>", "You left out <code>mut</code> or <code>own</code> when calling a function."],
      ["<code>E0309</code>", "A parallel loop tried to change something outside itself. See <a href=\"#cores\">Many cores</a>."],
      ["<code>E0315</code>", "You ignored a result that might be an error."],
      ["<code>E0316</code>", "Converting this number could lose part of it."],
    ])}
    <div class="oven"><b>More in the oven.</b><p>The full list will have every code, with broken code, fixed code and the reason behind each one.</p></div>`,
};
