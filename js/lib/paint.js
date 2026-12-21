// Colours a piece of code
const KEYS = {
  Tirus: "fn struct enum match if elif else for in while return import",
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
