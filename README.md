# ശാസ്ത്രപാഠം · UPST / TTC Interactive Learning Studio

A **zero-build, multi-file, pure HTML5 + CSS + Native ES6 Modules** interactive learning web app designed for **Kerala UP School Teacher (UPST / TTC / KTET)** competitive exams, grounded directly in **SCERT Kerala Basic Science Textbooks (Classes 5, 6 & 7 — Parts 1 & 2)** and the **24-topic Physics & Chemistry syllabus**.

## Features
- **Universal Subject-Agnostic Engine** — Plug in any new subject (Maths, Social Science, Malayalam, Pedagogy, etc.) using `data/chapters/chapter-template.js` and registering it in `data/syllabus.js`.
- **Brilliant-Style Split-Screen UI** — Deep navy interactive chalkboard (`#1d3a5f`), wooden rail (`#b98a4e`), crisp graph-paper notebook (`#d9e8f5`), bundled **neural Malayalam audio** (`752` `ml-IN-SobhanaNeural` MP3 clips + Web Speech fallback), speed toggle (`0.8×` / `0.95×` / `1.15×`), soft numeric keypad, and sticky `Help me` / `Check` bottom buttons.
- **5 Reusable Interactive Visual Engines (`js/visuals/`)**:
  - `diagramLab.js` — 2D SVG diagrams with clickable hotspots (`nutrition`, `skeleton`, `flower`, `mixtures`, `cell`, `farming`, `digestion`, `heart`, `waste`, `foodsafe`, etc.)
  - `processFlow.js` — Step-by-step cycles, reactions & timelines
  - `simulationStage.js` — Interactive sliders & toggles (`v=u+at`, `v=fλ`, `W=Fs`, `V=IR`, `°C↔°F↔K`, `∠i=∠r`, Moon phases, Solar/Lunar Eclipse, BMI calculator, Hydro dam, Germination, pH scale, etc.)
  - `classifierBoard.js` — Drag-and-drop & tap-to-sort buckets
  - `tileBuilder.js` — Colored tiles assembled into dashed drop zones
- **6 Learning & Assessment Modes + Book-wise Mock Exams**: `Easy start`, `Try it`, `Spot it`, `See why`, `Play` (XP, streaks, retry missed questions, stars), and `Exam` (countdown timer, clickable question palette, mark-for-review, instant analytics). Includes **242 MCQs** across Class 5 (40), Class 6 (72), Class 7 (80), and UPST Phy & Chem (50), plus shuffled Mock Exams (`#mock/c5`, `#mock/c6`, `#mock/c7`, `#mock/phychem`, `#mock/all`).
- **100% 1:1 Book Coverage Tracker (37 Chapters · 51 Topics)** — All 8 Class 5 units (`ch01`–`ch08`), all 9 Class 6 units (`c6-01`–`c6-09`), all 10 Class 7 units (`c7-01`–`c7-10`), and all 24 rankfile Physics & Chemistry topics (`ch11`–`ch20`) mapped in `data/syllabus.js`.
- **Fully Offline / Privacy-First** — Bundled local fonts (`Anek Malayalam`, `Anek Latin`, `Kalam`), bundled MP3 audio (`audio/ml/`), and `localStorage` persistence.

## Local Preview
Because native ES6 modules (`type="module"`) require HTTP (not `file://`):

```bash
cd upst-interactive-learning
python3 -m http.server 8080
```
Then open `http://localhost:8080` in your browser.

## Deploy to GitHub Pages
1. Push this `upst-interactive-learning/` folder to a GitHub repository (`.nojekyll` is already included at root).
2. Go to **Settings → Pages → Build and deployment → Deploy from a branch** (`main` / root or `/docs`).
3. Visit `https://<username>.github.io/<repo-name>/` — all paths are strictly relative (`./` and `../`) with explicit `.js` imports, so zero 404s or build steps!

## Adding a New Chapter / Subject
1. Copy `data/chapters/chapter-template.js` to e.g. `data/chapters/chapter-21.js`.
2. Fill in the bilingual `{ ml, en }` prompts, visual engine specs, and quiz questions.
3. Add its entry to `CHAPTERS` and `SYLLABUS_TOPICS` in `data/syllabus.js`.
