// How many times faster than Python each program in compare.js is, timed from starting it to its last line.
// Three rounds of 11 runs each on an AMD Ryzen 7 260, Windows, 2026-12-24. In each round the programs took turns.
// Median seconds, round 1: Python 2.141, C 0.438, Rust 0.441, Tirus 0.323
// Median seconds, round 2: Python 1.961, C 0.429, Rust 0.429, Tirus 0.319
// Median seconds, round 3: Python 1.976, C 0.424, Rust 0.431, Tirus 0.311
// The multiples of the three rounds are averaged: C 4.71, Rust 4.67, Tirus 6.37. The gap between C and Rust is timing noise, so both show as 4.7.
// Python 3.12.10, NumPy 2.5.3, Clang 23.1.7 (-O3), rustc 1.100.1 (opt-level 3), Tirus main at b056a86 (--release -O3).
// Rust and C keep a plain list of structs. Split into one list per field by hand, Rust ties with Tirus (0.325, 0.312 and 0.310 s).
// "How we measured" in home/race.html repeats these details: update both.
// PRE-LAUNCH: time these again with the release build, on an idle PC.
export const race = { Python: 1, C: 4.7, Rust: 4.7, Tirus: 6.37 };
