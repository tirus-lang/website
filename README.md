# Tirus website

The website of **Tirus**, a compiled language that reads like Python and runs close to the speed of C, with the safety checks left on.

> **This is a preview.** The site is served by GitHub Pages from `main`, so every push updates it. Tirus itself can’t be downloaded yet. See [Before launch](#before-launch).

**Two designs are live.** `main` is the published copy of both:

| Address | Design | Branch to edit |
| :--- | :--- | :--- |
| https://tirus-lang.github.io/website/ | Cake | `site-cake` |
| https://tirus-lang.github.io/website/illusions/ | Illusions | `site-illusions` |

| Page | What it is |
| :--- | :--- |
| `index.html` | Homepage |
| `docs.html` | The guide and reference, 24 pages |
| `benchmarks.html` | Every speed test against C and Rust, wins and losses |
| `roadmap.html` | What comes at launch and after it |
| `404.html` | Shown by the host for addresses that don't exist |

## View it on your computer

You need Python 3, and nothing to install. In this folder, run:

```
python -m http.server 8123 --bind 127.0.0.1
```

Then open <http://127.0.0.1:8123>. Opening a file directly doesn't work, because browsers block the scripts. The fonts and three.js (for Misu, the mascot) load from the internet.

## Make a change

It's plain HTML, CSS and JavaScript, with no framework.

| To change | Edit |
| :--- | :--- |
| Homepage words | `home/`, one file per section. Then run `python build.py` |
| Roadmap words | `roadmap/`, one file per stage. Then run `python build.py` |
| The menu, the footer, or what every page loads | `shared/`. Then run `python build.py` |
| The frame of a page | `pages/`. Then run `python build.py` |
| How something looks | `css/`, one file per section, plus shared `base`, `layout`, `nav`, `buttons` and `code` |
| How something moves or reacts | `js/home/`, one file per part |
| Misu | `js/misu/`: `poses` (how she stands in each section), `body`, `face`, `beans`, `coffee`, `talk`, `wobble`, `friend` (Matcha) |
| A docs page | The Markdown file in `docs/` of the compiler repository, then sync (see below). The order is in `js/docs/toc.js` |
| Speed figures and code samples | `js/data/` |

**Don't edit the five pages in the table at the top by hand.** `python build.py` joins them from their parts. `python build.py --check` says whether they are up to date.

### Sync the docs

The docs pages are generated from the compiler repository. Run this there, with both folders next to each other:

```
python tools/sync_website_docs.py --out ../tirus-website
```

Add `--check` to only see which pages are out of date.

### Keep it true

- **Speed figures** come from `benchmarks/REPORT.md` in the compiler repository. `js/data/bench.js` has each test and `js/data/speed.js` the averages, so change both.
- **Code samples:** run every sample in `js/data/samples.js` and `js/data/compare.js` through the compiler after changing it, and whenever the compiler changes. The same goes for the "Break it" message in `compare.js`.
- **The roadmap page** follows `ROADMAP.md` in the compiler repository. It names stages, not version numbers or dates.

## Before launch

Search the files for `PRE-LAUNCH` to find the exact places.

- [ ] Measure all speeds again with the release build.
- [ ] Check that the Tirus program on the homepage compiles. It needs struct fields on one line, planned for Tirus 0.6.
- [ ] Update the samples to the 0.6 syntax and sync the docs.
- [ ] Give the site a real download, and change the "Coming soon" labels in `home/hero.html`, `shared/header.html` and `home/start.html` back to "Get Tirus".
- [ ] Remove the `noindex` line in `shared/head.html`, which keeps the site out of search engines, and the "Preview" line in the footer.
- [ ] If the web address changes, check the `<base>` line in `pages/404.html`.
- [ ] Choose a license.

## License

None chosen yet, so all rights are reserved for now.
