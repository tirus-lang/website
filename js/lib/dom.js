// Small helpers for finding and making elements
export const $ = (s, r = document) => r.querySelector(s);
export const $$ = (s, r = document) => [...r.querySelectorAll(s)];
export const el = (tag, props) => Object.assign(document.createElement(tag), props);
export const still = matchMedia("(prefers-reduced-motion: reduce)").matches; // the visitor asked for less movement
export const sections = $$("section");
