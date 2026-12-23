// Every performance figure on the site comes from here.
// Source: benchmarks/REPORT.md in the compiler repository, part A, measured on 2026-12-23 (medium size, LLVM 23.1.7, Windows, Ryzen 7 260). These are the geometric means of the tests in bench.js.
// "How we measured" in home/speed.html lists the tests and settings: update both.
// PRE-LAUNCH: measure again with the release build.
// Each value is time relative to C, as in the report (lower is faster). The page shows speed instead, 1 / time, like the butterfly race.
export const speed = {
  single: {
    label: "Single-threaded",
    note: "Speed compared with C (1×): the geometric mean of 13 tests, each on one thread.",
    bars: [
      { name: "C", value: 1.0 },
      { name: "Tirus", value: 1.024 }, // 1.024
      { name: "Rust", value: 1.150 }, // 1.024 / 0.891
    ],
  },
  multi: {
    label: "Multithreaded",
    // 12 tests: one of the two graph searches has no multithreaded version.
    note: "Speed compared with C (1×): the geometric mean of 12 tests, each on 16 threads.",
    bars: [
      { name: "C", value: 1.0 },
      { name: "Tirus", value: 1.064 }, // 1.064
      { name: "Rust", value: 1.153 }, // 1.064 / 0.922
    ],
  },
};
