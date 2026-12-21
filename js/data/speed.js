// Every performance figure on the site comes from here.
// Source: perf-bench-r12, benchmarks/suite/REPORT.md (13 workloads, medium size, LLVM 23.1.7, Windows, Ryzen 7 260).
// "How we measured" in home/speed.html lists the tests and settings: update both.
// PRE-LAUNCH: that branch is not merged. Re-measure on main and replace before publishing.
export const speed = {
  note: "Average time across 13 benchmarks, each on a single thread. C is 1.00. C was compiled with Clang, on an AMD Ryzen 7 260.",
  bars: [
    { name: "C", value: 1.0 },
    { name: "Tirus", value: 1.06 },
    { name: "Rust", value: 1.2 }, // 1.060 / 0.885
  ],
};
