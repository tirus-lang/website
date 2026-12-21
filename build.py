"""Joins the parts in home/, roadmap/ and shared/ into the pages.

    python build.py          write index.html, docs.html and roadmap.html
    python build.py --check  only say whether they are up to date
"""
import pathlib, re, sys

ROOT = pathlib.Path(__file__).parent


def read(path, page):
    text = (ROOT / path).read_text(encoding="utf-8")
    if path == "shared/header.html" and page != "index.html":
        text = text.replace('href="#', 'href="./#')  # those sections are on the homepage
        text = text.replace(f'href="{page}"', f'href="{page}" aria-current="page"')
    return re.sub(r"\{\{ (\S+) \}\}", lambda m: read(m[1], page).rstrip("\n"), text)


stale = []
for source in sorted((ROOT / "pages").glob("*.html")):
    note = f"<!-- Built from pages/{source.name} by build.py. Edit the parts, not this file. -->\n"
    html = read(f"pages/{source.name}", source.name).replace("<!doctype html>\n", "<!doctype html>\n" + note, 1)
    target = ROOT / source.name
    if "--check" not in sys.argv:
        target.write_text(html, encoding="utf-8", newline="\n")
        print("wrote", source.name)
    elif not target.exists() or target.read_text(encoding="utf-8") != html:
        stale.append(source.name)
if "--check" in sys.argv:
    print("out of date, run python build.py: " + ", ".join(stale) if stale else "all pages are up to date")
sys.exit(bool(stale))
