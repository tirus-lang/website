// Small helpers for finding and making elements
export const $ = (s, r = document) => r.querySelector(s);
export const $$ = (s, r = document) => [...r.querySelectorAll(s)];
export const el = (tag, props) => Object.assign(document.createElement(tag), props);
export const still = matchMedia("(prefers-reduced-motion: reduce)").matches; // the visitor asked for less movement
// Runs once, when at least part of the element is on screen
export function whenSeen(target, run, threshold = .5) {
  const seen = new IntersectionObserver(([e]) => { if (e.isIntersecting) { seen.disconnect(); run(); } }, { threshold });
  seen.observe(target);
}
// A row of buttons where one is chosen. "key" is the data attribute that names each choice.
export function choose(key, show, first) {
  const buttons = $$(`[data-${key}]`);
  const pick = name => { buttons.forEach(b => b.setAttribute("aria-pressed", b.dataset[key] === name)); show(name); };
  buttons.forEach(b => b.onclick = () => pick(b.dataset[key]));
  pick(first);
}
