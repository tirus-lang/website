# Tirus website

The website of **Tirus**, a compiled language that reads like Python and runs close to the speed of C, with the safety checks left on. The site’s idea: a programming language for people with trust issues.

> **This is a preview.** The site is served by GitHub Pages from `main`, so every push updates it. Tirus itself can’t be downloaded yet. See [Before launch](#before-launch).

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

Then open <http://127.0.0.1:8123>. Opening a file directly doesn't work, because browsers block the scripts. The fonts load from the internet.

## Make a change

It's plain HTML, CSS and JavaScript, with no framework.

| To change | Edit |
| :--- | :--- |
| Homepage words | `home/`, one file per section. Then run `python build.py` |
| Benchmarks and roadmap words, or the frame of a page | `pages/`. Then run `python build.py` |
| The menu, the footer, or what every page loads | `shared/`. Then run `python build.py` |
| How something looks | `css/`: `site` (every page), `home`, `pages` (benchmarks, roadmap, 404) and `docs` |
| How something moves or reacts | `js/home/`, one file per part |
| The swarm, and the circles that change the background | `js/home/swarm.js`. Each `flood` in `pages/index.html` sets its two colours |
| The patterns between sections | `js/home/patterns.js`. Each `gap` in `pages/index.html` names its pattern in `data-pattern` |
| A docs page | The Markdown file in `docs/` of the compiler repository, then sync (see below). The order is in `js/docs/toc.js` |
| Speed figures and code samples | `js/data/` |

**Don't edit the five pages in the table at the top by hand.** `python build.py` joins them from their parts. `python build.py --check` says whether they are up to date.

### The look

- Black first. White, yellow and blue each mark a new part of the homepage, and a pattern makes the change. The other pages are black at the top and white where you read. The docs have a black menu beside a white page.
- **Red means "check this"**: `mut`, `var`, `par`, `own` and errors. Don't use it for decoration.
- Say "multi-core", not a number of threads. The exact processor belongs under "How we measured".

### Sync the docs

The docs pages are generated from the compiler repository. Run this there, with both folders next to each other:

```
python tools/sync_website_docs.py --out ../tirus-website
```

Add `--check` to only see which pages are out of date.

### Keep it true

- **Speed figures** come from `benchmarks/REPORT.md` in the compiler repository. They go in `js/data/bench.js`, and the pages work out the averages. `js/data/race.js` has the homepage race.
- **Code samples:** run `samples/`, `js/data/samples.js` and the Tirus program in `js/data/compare.js` through the compiler after changing them, and whenever the compiler changes. The error messages in `js/home/hero.js`, `review.js` and `own.js` are real compiler output.
- **The roadmap page** follows `ROADMAP.md` in the compiler repository. It names stages, not version numbers or dates.

## Before launch

Search the files for `PRE-LAUNCH` to find the exact places.

- [ ] Measure all speeds again with the release build.
- [ ] Update the samples to the 0.6 syntax (`mut` before a method call goes away) and sync the docs.
- [ ] Give the site a real download, and change the "Coming soon" labels in `home/hero.html` and `home/start.html`.
- [ ] Remove the `noindex` line in `shared/head.html`, which keeps the site out of search engines, and the "Preview" line in `shared/footer.html`.
- [ ] If the web address changes, check the `<base>` line in `pages/404.html`.
- [ ] Choose a license.

## License

None chosen yet, so all rights are reserved for now.
