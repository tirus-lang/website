// Every test behind the speed bars, for the benchmarks page.
// Source: benchmarks/REPORT.md in the compiler repository, part A, medium size, measured on 2026-12-23 (Tirus 0.5).
// For each test: Tirus's fastest time in ms, and Tirus's time divided by C's and by Rust's (below 1 means Tirus was faster).
// Their geometric means give the homepage figures in speed.js (1.106 / 0.953 on one thread, 1.140 / 0.994 on 16): keep both in step.
// PRE-LAUNCH: measure again with the release build.
export const TESTS = [
  // N-body counts once. Each language uses its fastest version, which is blocked_unroll for all three.
  { id: "01_nbody/blocked_unroll", name: "N-body gravity", what: "8,000 bodies pulling on each other, 8 at a time, for 100 steps. Each language’s fastest version",
    one: { ms: 7539, c: 1.0, rust: 0.5 }, many: { ms: 981, c: 1.02, rust: 0.49 } },
  // Shown, but left out of the averages and the counts: it is the same simulation again.
  { id: "01_nbody/scalar", name: "N-body gravity, plain loops", what: "The same simulation, written the simple way. Not counted in the average", extra: true,
    one: { ms: 32426, c: 1.0, rust: 1.0 }, many: { ms: 4003, c: 0.96, rust: 0.96 } },
  { id: "02_tiled_matmul", name: "Matrix multiplication", what: "Two 1536×1536 matrices, in tiles that fit in the cache",
    one: { ms: 546, c: 1.05, rust: 1.05 }, many: { ms: 86.8, c: 1.06, rust: 1.04 } },
  { id: "03_perft", name: "Chess move counting", what: "Every legal position 6 moves deep from the start: 119 million",
    one: { ms: 3703, c: 1.31, rust: 1.71 }, many: { ms: 420, c: 1.51, rust: 1.89 } },
  { id: "04_graph/bfs", name: "Breadth-first graph search", what: "Distances from 8 starting points, in a graph of 1 million nodes and 10 million edges",
    one: { ms: 279, c: 1.01, rust: 0.97 }, many: { ms: 97.3, c: 1.35, rust: 1.21 } },
  { id: "04_graph/sssp", name: "Shortest paths in a weighted graph", what: "The same graph with weighted edges. No multithreaded version",
    one: { ms: 265, c: 1.28, rust: 1.05 }, many: null },
  { id: "05_db/map", name: "In-memory database, hash map", what: "10 million orders: filter them, look up each customer, total by region",
    one: { ms: 429, c: 1.47, rust: 0.63 }, many: { ms: 49.8, c: 1.51, rust: 0.95 },
    note: { rust: "Rust uses its default hash here, which is slower but protects against attacks. With a simple hash like Tirus’s, Rust is level with C and faster than Tirus." } },
  { id: "05_db/flat", name: "In-memory database, flat table", what: "The same query over plain arrays",
    one: { ms: 78.6, c: 1.0, rust: 1.0 }, many: { ms: 11.3, c: 1.04, rust: 1.11 } },
  { id: "06_sort_radix", name: "Radix sort", what: "16 million 64-bit keys",
    one: { ms: 425, c: 1.08, rust: 1.03 }, many: { ms: 428, c: 1.01, rust: 0.98 } },
  { id: "07_scan_parse", name: "Text parsing", what: "4 million log lines: dates, IP addresses, numbers and quoted fields",
    one: { ms: 492, c: 0.94, rust: 1.05 }, many: { ms: 54.0, c: 1.04, rust: 1.01 } },
  { id: "08_ast_vm", name: "Bytecode interpreter", what: "8,000 small programs, compiled to bytecode and run",
    one: { ms: 2431, c: 0.96, rust: 0.96 }, many: { ms: 238, c: 1.03, rust: 0.98 } },
  { id: "09_arena_err", name: "Arena allocation and error handling", what: "500,000 expressions to parse and evaluate, 5% of them broken on purpose",
    one: { ms: 1441, c: 1.19, rust: 0.98 }, many: { ms: 150, c: 0.99, rust: 0.79 } },
];
