// Building blocks for docs pages
import { CODE } from "../data/samples.js";
import { paint } from "../lib/paint.js";

// A tested sample, with what it printed
export function sample(k) {
  const s = CODE[k];
  return `<div class="snip"><pre class="code" tabindex="0"><code>${paint(s.src)}</code></pre><button class="grab" type="button">Copy</button></div>` + (s.out ? `<p class="out" aria-label="Program output">${s.out}</p>` : "");
}
// A tested sample that the compiler turns down, with its message
export const refused = (k, msg) => sample(k) + `<p class="out no" aria-label="Compiler error">error[${CODE[k].err}]: ${msg}</p>`;
export const code = s => `<code>${s.replace(/&/g, "&amp;").replace(/</g, "&lt;")}</code>`;
export const table = rows => `<table><tbody>${rows.map(([a, b]) => `<tr><th scope="row">${a}</th><td>${b}</td></tr>`).join("")}</tbody></table>`;
