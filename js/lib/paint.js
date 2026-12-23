// Colours a piece of code
const KEYS = {
  Tirus: "fn struct enum const type wrap spec conform import pub extern unsafe slab arena defer do if elif else match for in while break continue return and or not as true false none",
  Python: "def for in if elif else return import as",
  C: "include typedef struct void int double static for return",
  Rust: "fn struct let mut for in if else return vec println",
};
const esc = s => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
export function paint(src, lang = "Tirus") {
  const keys = new Set(KEYS[lang].split(" ")), loud = new Set(lang === "Tirus" ? ["var", "mut", "own", "par"] : []);
  return src.replace(/(\/\/.*)|(f?"[^"]*")|([A-Za-z_]\w*)|[&<]/g, (m, note, str, word) =>
    note ? `<i>${esc(m)}</i>` : str ? `<q>${esc(m)}</q>` : loud.has(word) ? `<b>${m}</b>` : keys.has(word) ? `<em>${m}</em>` : esc(m));
}
