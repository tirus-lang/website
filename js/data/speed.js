// Every performance figure on the site comes from here.
// Source: perf-bench-r12, benchmarks/suite/REPORT.md, section 7a "Overall Geometric Mean" (medium size, LLVM 23.1.7, Windows, Ryzen 7 260).
// "How we measured" in home/speed.html lists the tests and settings: update both.
// PRE-LAUNCH: that branch is not merged. Re-measure on main and replace before publishing.
// Each value is time relative to C, as in the report (lower is faster). The page shows speed instead, 1 / time, like the butterfly race.
export const speed = {
  single: {
    label: "Single-threaded",
    note: "Speed compared with C (1×): the geometric mean of 13 tests, each on one thread.",
    bars: [
      { name: "C", value: 1.0 },
      { name: "Tirus", value: 1.06 }, // 1.060
      { name: "Rust", value: 1.2 }, // 1.060 / 0.885
    ],
  },
  multi: {
    label: "Multithreaded",
    // 12 tests: one of the two graph searches has no multithreaded version.
    // The report's "clean" figure: the raw run had one slow outlier for C on 05_db/flat, so that test was re-run three times.
    note: "Speed compared with C (1×): the geometric mean of 12 tests, each on 16 threads.",
    bars: [
      { name: "C", value: 1.0 },
      { name: "Tirus", value: 1.03 }, // 1.030 clean
      { name: "Rust", value: 1.133 }, // 1.030 / 0.909
    ],
  },
};
