// Every test behind the speed bars, for the benchmarks page.
// Source: perf-bench-r12, benchmarks/suite/REPORT.md, section 7b "R12 Per-Workload Summary", medium size.
// For each test: Tirus's median time in ms, and Tirus's time divided by C's and by Rust's (below 1 means Tirus was faster).
// Their geometric means give the homepage figures in speed.js (1.060 / 0.885 on one thread, 1.030 / 0.909 on 16): keep both in step.
// PRE-LAUNCH: that branch is not merged. Re-measure on main and replace before publishing.
export const TESTS = [
  { id: "01_nbody/scalar", name: "N-body gravity, plain loops", what: "8,000 bodies pulling on each other, every pair, for 100 steps",
    one: { ms: 36246.7, c: 1.26, rust: 0.99 }, many: { ms: 5510.8, c: 1.04, rust: 1.07 },
    // The report says C had one fast first run on one thread before the laptop throttled; Tirus matched C on the other sizes.
    note: "On one thread, C's runs were uneven here (the laptop slowed down as it heated up). At the smaller size, Tirus and C were level." },
  { id: "01_nbody/blocked", name: "N-body gravity, blocks of 8", what: "The same simulation, 8 bodies at a time",
    one: { ms: 8029.5, c: 0.45, rust: 0.38 }, many: { ms: 1291.1, c: 0.56, rust: 0.49 } },
  { id: "01_nbody/blocked_unroll", name: "N-body gravity, blocks of 8, unrolled", what: "The same blocks, with the inner loop written out by hand",
    one: { ms: 8000.6, c: 1.0, rust: 0.48 }, many: { ms: 1186.9, c: 0.98, rust: 0.5 } },
  { id: "02_tiled_matmul", name: "Matrix multiplication", what: "Two 1536×1536 matrices, in tiles that fit in the cache",
    one: { ms: 693.4, c: 1.06, rust: 1.04 }, many: { ms: 102.1, c: 0.95, rust: 1.1 } },
  { id: "03_perft", name: "Chess move counting", what: "Every legal position 6 moves deep from the start: 119 million",
    one: { ms: 3202.3, c: 0.97, rust: 1.23 }, many: { ms: 307.0, c: 0.94, rust: 1.17 } },
  { id: "04_graph/bfs", name: "Breadth-first graph search", what: "Distances from 8 starting points, in a graph of 1 million nodes and 10 million edges",
    one: { ms: 618.9, c: 1.46, rust: 1.31 }, many: { ms: 176.0, c: 1.53, rust: 1.24 } },
  { id: "04_graph/sssp", name: "Shortest paths in a weighted graph", what: "The same graph with weighted edges. No multithreaded version",
    one: { ms: 345.4, c: 1.23, rust: 0.99 }, many: null },
  { id: "05_db/map", name: "In-memory database, hash map", what: "10 million orders: filter them, look up each customer, total by region",
    one: { ms: 524.5, c: 1.43, rust: 0.57 }, many: { ms: 78.0, c: 1.58, rust: 1.09 } },
  // 16 threads: the report's clean figure. The first run had one slow outlier for C, so this test was re-run three times.
  { id: "05_db/flat", name: "In-memory database, flat table", what: "The same query over plain arrays",
    one: { ms: 125.5, c: 1.34, rust: 1.32 }, many: { ms: 15.73, c: 1.09, rust: 1.18 } },
  { id: "06_sort_radix", name: "Radix sort", what: "16 million 64-bit keys",
    one: { ms: 556.0, c: 0.97, rust: 0.95 }, many: { ms: 727.3, c: 1.18, rust: 1.18 } },
  { id: "07_scan_parse", name: "Text parsing", what: "4 million log lines: dates, IP addresses, numbers and quoted fields",
    one: { ms: 944.8, c: 0.98, rust: 1.09 }, many: { ms: 129.0, c: 1.15, rust: 1.15 } },
  { id: "08_ast_vm", name: "Bytecode interpreter", what: "8,000 small programs, compiled to bytecode and run",
    one: { ms: 2793.5, c: 0.97, rust: 0.99 }, many: { ms: 274.7, c: 0.97, rust: 0.99 } },
  { id: "09_arena_err", name: "Arena allocation and error handling", what: "500,000 expressions to parse and evaluate, 5% of them broken on purpose",
    one: { ms: 1604.1, c: 1.14, rust: 0.89 }, many: { ms: 174.2, c: 0.81, rust: 0.43 } },
];
