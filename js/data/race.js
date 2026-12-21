// How many times faster than Python each program in compare.js is, timed from starting it to its last line.
// The average of two rounds on an AMD Ryzen 7 260, Windows, 2026-12-20. In each round the programs took turns.
// Median seconds, round 1 (14 runs each): Python 2.113, C 0.475, Rust 0.453, Tirus 0.336
// Median seconds, round 2 (12 runs each): Python 2.932, C 0.678, Rust 0.677, Tirus 0.490 (the PC was slower overall)
// So the multiples are averaged, not the seconds: C 4.45 and 4.32, Rust 4.67 and 4.33, Tirus 6.29 and 5.98.
// C averages 4.39 and Rust 4.50. That gap is timing noise, so both are shown as 4.5.
// Python 3.12.10, NumPy 2.5.3, Clang 23.1.7 (-O3), rustc 1.100.1 (opt-level 3), Tirus main at 13c259c (--release -O3).
// Rust and C keep a plain list of structs. Split into one list per field by hand, Rust ties with Tirus.
// "How we measured" in home/compare.html repeats these details: update both.
// PRE-LAUNCH: time these again with the release build, on an idle PC.
export const race = { Python: 1, C: 4.5, Rust: 4.5, Tirus: 6.13 };
