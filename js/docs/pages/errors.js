import { table } from "../parts.js";

// The fixes follow the compiler's own hints (the "help:" line it prints), in plainer words.
export default {
  id: "errors",
  title: "Error codes",
  lead: "Every error has a code, and most come with a suggested fix. These are the ones you’ll probably meet first.",
  body: `
    ${table([
      ["<code>E0101</code>", "There’s a tab in your indentation.", "Use four spaces."],
      ["<code>E0201</code>", "You used a value after giving it away. See <a href=\"#ownership\">Ownership</a>.", "Borrow it instead of moving it, or give away a <code>.clone()</code>."],
      ["<code>E0202</code>", "You changed something that can’t change.", "Declare it with <code>var</code>."],
      ["<code>E0203</code>", "You left out <code>mut</code> or <code>own</code> when calling a function.", "Write <code>mut</code> or <code>own</code> before the argument, as the function asks."],
      ["<code>E0309</code>", "A parallel loop tried to change something outside itself. See <a href=\"#cores\">Many cores</a>.", "Change only the loop’s own item, or collect the result with <code>||&gt;</code>, as in <code>||&gt; sum()</code>."],
      ["<code>E0315</code>", "You ignored a result that might be an error.", "Handle it with <code>?</code>, <code>match</code> or <code>else</code>, or discard it on purpose with <code>_ = …</code>."],
      ["<code>E0316</code>", "Converting this number with <code>as</code> could lose part of it.", "Say how: <code>.trunc_i32()</code>, <code>.saturating_i32()</code> or <code>.try_to_i32()</code>."],
    ], ["Code", "What happened", "How to fix it"])}
    <div class="oven"><b>More in the oven.</b><p>The full list will have every code, with broken code, fixed code and the reason behind each one.</p></div>`,
};
