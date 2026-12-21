import { sample, refused, code } from "../parts.js";

export default {
  id: "cores",
  title: "Many cores",
  lead: "Put par in front of a loop and it spreads across your processor’s cores.",
  body: `
    ${sample("par")}
    <p>${code("||> sum()")} adds up the list on many cores too. It always adds in the same order, so you get the same answer however many cores you use.</p>
    <h2>No tripping over each other</h2><p>If two cores change the same value at once, you can get a different answer every time. Tirus won’t compile that:</p>
    ${refused("race", "Cannot mutate or assign outer variable 'total' inside 'par' region")}
    <p>Use ${code("temps ||> sum()")} instead. Starting a parallel loop takes a little time, so it pays off on big lists and not on tiny ones like these.</p>`,
};
