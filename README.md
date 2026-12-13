# abolfazlh.github.io

Modular, zero-build personal academic website for **Abolfazl Hashemi** (Purdue ECE · MINDS Group).

## Folder Structure

- `index.html` — Semantic page shell & tab containers
- `css/style.css` — Dark-mode styling, glass cards, monochrome-to-color portrait & transitions
- `data/profile.js` — Bio, research pillars, selected publications & contact info
- `data/news.js` — Full 2020–2026 news feed (edit this to post new papers or talks)
- `data/minds.js` — Current MINDS Group members, alumni & Google Scholar links
- `data/teaching.js` — Courses, slide/note PDFs, YouTube lectures & TA history
- `js/canvas.js` — 5-mode 60fps HTML5 mathematical background simulations
- `js/app.js` — DOM renderer, tab router, filters & interactive physics
- `.nojekyll` — Disables Jekyll on GitHub Pages

## Local Preview

```bash
python3 -m http.server 8000
```
Then open `http://localhost:8000`.

## Required Assets to Keep in Repo

- `1952-1.jpg` (your headshot in the root directory)
- `teaching/OPT4DL_Slides.pdf`, `teaching/Slides_ECE302.pdf`, `teaching/Notes_ECE302.pdf`
- `files/` (invited talk slides) and `mypubs/` (if hosted locally)