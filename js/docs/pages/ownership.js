import { sample, refused, code, table } from "../parts.js";

export default {
  id: "ownership",
  title: "Ownership",
  lead: "Every value has one owner. When the owner is done, the memory is freed.",
  body: `
    <p>You never free memory by hand, and no garbage collector pauses your program to do it. In return, you say what a function may do with your value. There are only three choices:</p>
    ${table([
      [code("show(order)"), "Look, but don’t change it."],
      [code("add_slice(mut order)"), "You may change it. I still own it."],
      [code("serve(own order)"), "It’s yours now. I’m done with it."],
    ])}
    ${sample("own")}
    <h2>Gone means gone</h2><p>Once you’ve given a value away, you can’t use it again:</p>
    ${refused("moved", "Use of moved value 'order'")}
    <p>If you need to keep one, give away a copy with ${code("clone(order)")}. Small things like numbers are copied for you, so this only matters for bigger values like text and lists.</p>`,
};
