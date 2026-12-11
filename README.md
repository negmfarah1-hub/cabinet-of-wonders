# Cabinet of Wonders (خزانة العجائب)

Personal discovery playground. `index.html` is the whole app (built, single file).

- Add activities or facts: edit `src/content.js` (each activity is one object; the comment at the top lists the fields).
- Rebuild: `node src/build.cjs` (needs `npm i quran-json` for verse text; paths at the top of build.cjs).
- Engines (activity types): quiz, explore, case, escape, story, order, clues, riddle, write, stroop, memory, planets, map, stars. Add a new type in `ENG` in `src/app.js`.
- Install as a phone app with offline support: host this folder on any static HTTPS host (e.g. GitHub Pages). `manifest.webmanifest` + `sw.js` make it installable.
<!-- Pages -->
