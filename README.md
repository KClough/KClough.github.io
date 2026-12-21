# kclough.github.io

My blog about game ports and patches. Built with [Eleventy](https://www.11ty.dev) and published by GitHub Pages.

```bash
npm install
npm start     # http://localhost:8765, reloads as you edit
npm run build # writes _site/
```

Pushing to `main` publishes the site (`.github/workflows/pages.yml`). In the repository's Settings › Pages, the source must be "GitHub Actions".

## Add a post

Create `src/posts/<address>.md`:

```yaml
---
title: The title
date: 2026-12-19
platform: 3ds            # 3ds, linux-handhelds, mac or emulation (see eleventy.config.js)
summary: One sentence, shown in the list and under the title.
state: In review
tested: New 3DS          # optional
builton: { text: The project, url: "https://..." }   # optional
links:                   # optional
  - { text: "Pull request (1)", url: "https://..." }
image: name.png          # optional, the picture shown when the post is shared
---
```

Pictures go in `src/img/`:

- `{% shot "name.png", "alt text", "caption" %}` for one picture
- `{% shots "caption", "a.png", "alt text", "b.png", "alt text" %}` for a group of two or three (400×240)
- `{% stereo "name", "alt text", "caption" %}` for both eyes of a frame, from `name-l.png` and `name-r.png` (400×240)

Keep setup and build instructions in each project's own README. Posts are summaries.

Fonts: Archivo and Michroma, both under the SIL Open Font License (see `src/fonts/`).
