// "Click the guilty line". The full programs, both run for real, are samples/prices.py and samples/prices.tirus.
import { $, $$ } from "../lib/dom.js";
import { paint } from "../lib/paint.js";

$("#honest").innerHTML = paint(`var prices = [4.5, 3.0, 6.0]
sum = total(prices)
low = cheapest(mut prices)
mean = average(prices)`);

const truth = "To find the lowest price, it sorts your list in place. Your first price was 4.5, and now it’s 3.0.";
$$("[data-line]").forEach(b => b.onclick = () => {
  const right = b.dataset.line === "cheapest";
  $$("[data-line]").forEach(x => x.classList.toggle("guilty", x.dataset.line === "cheapest"));
  $("#verdict").textContent = (right ? "Right, but nothing on that line told you. " : `Not ${b.dataset.line}. It’s cheapest, and nothing on that line told you. `) + truth;
});
