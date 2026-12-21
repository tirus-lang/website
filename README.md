# Tirus website

Plain HTML, CSS and JavaScript. View it through a server (the `tirus-site` entry in `.claude/launch.json`, port 8123), because browsers block the scripts when a file is opened directly.

| To change | Edit |
| :--- | :--- |
| Homepage words | `home/`, one file per section. Then run `python build.py` |
| Roadmap words | `roadmap/`, one file per stage. Then run `python build.py` |
| The menu, the footer, or what every page loads | `shared/`. Then run `python build.py` |
| The frame of a page | `pages/`. Then run `python build.py` |
| How something looks | `css/`, one file per section, plus shared `base`, `layout`, `nav`, `buttons` and `code` |
| How something moves or reacts | `js/home/`, one file per part |
| Misu | `js/misu/`: `poses` (how she stands in each section), `body`, `face`, `beans`, `coffee`, `talk`, `wobble`, `friend` (Matcha) |
| A docs page | `js/docs/pages/`, one file per page. The order is in `js/docs/toc.js` |
| Speed figures and code samples | `js/data/` |

`index.html`, `docs.html`, `roadmap.html` and `404.html` are built, so don't edit them by hand. `python build.py --check` says whether they are up to date.

The roadmap page follows `ROADMAP.md` in the compiler repository. It names stages, not version numbers or dates.

Run every sample in `js/data/samples.js` and `js/data/compare.js` through the compiler after changing it, and again whenever the compiler changes. The same goes for the "Break it" message in `compare.js`.

`404.html` is served by the host for addresses that don't exist. The preview server doesn't do that, so open it directly to look at it.
