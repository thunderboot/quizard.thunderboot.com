# quizard.thunderboot.com

The website of Quizard. Static files with no build step, made for GitHub Pages like `tangram.thunderboot.com`.

- `index.html`, `site.js`: the front page, with a few questions to try, taken from the app's `Questions/en.json`.
- `site.css`: the app's colours, from `Palette` in `Assets/Quizard/Scripts/Ui.cs` in the `quizard` repo.
- `privacy/`: the privacy policy that the store listing links to. Update it if the app starts to collect anything, for example with ads or analytics.
- `assets/screens/`: screenshots of the app.

To try it locally: `python -m http.server 8000` in this folder, then open http://localhost:8000/.
