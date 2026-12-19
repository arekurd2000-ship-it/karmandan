# karmandan — notes for Claude

This repository holds two separate web apps, both published with **GitHub Pages from the `main` branch**:

| Folder | App | Live URL |
|---|---|---|
| `/` (root: `index.html`, `sw.js`, `manifest.json`, icons) | Employee registry PWA wrapper (Kurdish/Arabic). Not the kids' app — leave it alone unless asked. | https://arekurd2000-ship-it.github.io/karmandan/ |
| `livia-liana/` | **Livia & Liana** — learning app for the owner's twin daughters (age 6, Grade 1). | https://arekurd2000-ship-it.github.io/karmandan/livia-liana/ |

The root `sw.js` deliberately ignores `/livia-liana/` (the kids' app has its own service worker).

## Livia & Liana app

Plain HTML/CSS/JS, no build step, works offline (PWA). UI is **English only** (`let L = 2` in `index.html`; the Kurdish/Arabic language buttons were removed on request). Most text tables still have `[Kurdish, Arabic, English]` entries — keep that shape when adding keys to `T`.

### Files (loaded in this order by `index.html`)
1. `index.html` — core: profiles (`KIDS`), text table `T`, `say()` speech (voice ranking, slow single words, iPhone unlock), stars/stickers, confetti, navigation (`show`, `openGame`), menu `GAMES`, counting, math, colors, memory, drawing, photos (`photoOf`, `choosePhoto`), voice test/picker. Also a `setTimeout` wrapper + `NAV_EPOCH` so "next question" timers never reopen a game after the child pressed Back.
   **Voice on iPhone/iPad (fixed Dec 2026, was silent everywhere):** speech is unlocked on `touchend`/`click` (Safari doesn't count a touch `pointerdown` as a tap); on iOS no `u.voice` is set unless a parent picked one, so the device's default voice is used (Siri voices are silent for web pages, Enhanced/Premium ones only work once downloaded); a voice that errors is stored in `badVoices` and the sentence is retried with the default voice. `readLine()` in `extras.js` follows the same rule. The voice picker has "📱 Automatic (recommended)".
2. `english.js` — English World 1 book data: `ALPHA` (Welcome unit a–z), `UNITS` 1–12 (words, phonics sound, quiz generator per unit), Book-units screens, alphabet games, letter tracing (`abcTrace`). Helpers: `screen()`, `el()`, `backTo()`, `speakBtn()`, `sayEn()`.
3. `skills.js` — English home (`startEnglish`) with 📖 Reading / ✏️ Writing / 👂 Listening, each with letter and word games (`SKILLS`), `mc()` multiple choice with streak, `ALL_WORDS`, `wordPool()`, keyboard, spell tiles.
4. `family.js` — 🙋 About me questions; birthday code still exists but its UI and start-up surprise were removed on request.
5. `extras.js` — ⚡ Livia vs Liana split-screen race, 📅 daily challenge (streaks), 📖 12 stories (one per unit), `genQ()`/`renderQ()` shared question generator.
6. `english2.js` — 📝 Revision 1–4, 🎤 Say it (speech recognition), sentence builder, blend it, 📒 My words dictionary, `noteHit`/`noteMiss` tracking.
7. `maths.js` — 🧮 More maths: clock, shapes, patterns, shop/coins, missing number, bigger/smaller, take away.
8. `languages.js` — 🔤 Kurdish alphabet + Arabic letters (learn, find, listen, trace; Kurdish audio = parent recordings stored on device).
9. `fun.js` — 🎉 sticker album, dress-up, colouring pages, piano + songs.
10. `parent.js` — 👪 Parents area behind a multiplication check: progress page, daily time limit + break screen, voice test, photos, Kurdish recordings.
11. `school.js` — 🏫 homework set by a parent (checklist + teacher stamp), weekly ✏️ spelling words (look-say-cover-write + test), report for the teacher.
12. `rewards.js` — 🐣 pet that grows from stars, 🎁 treasure chest rewards.
13. `map.js` — 🗺️ adventure map: book units as islands with 3 stars each.
14. `study.js` — ✅ "Did they study?" daily check for parents (right/wrong answers per day, last 14 days).
15. `exam.js` — 🎓 Exam practice for the final English exam (menu tile after 📅 Today). Content from the 3 books (Phonics book Units 1–2 short-a families; Pupil's Book + Workbook Units 3 "Good morning!" and 4 "Bella and Biffo"): `EXF` = question formats per book (`ph`, `u3`, `u4`), each a generator returning plain-data questions (`type` mc / build / type). Practice rounds with feedback, ✍️ dictation, ⏱️ 20-question / 20-minute practice exam (no feedback, then score + mistake review), 🔁 my mistakes, 🎓 Exam readiness in Parents (exam date + countdown, level, per-book %, tricky words), a line in the teacher report. Also adds the books' words to `UNITS` / `ALL_WORDS`. Storage: `exst_<id>`, `exmiss_<id>`, `exmock_<id>`, `examDate`. Class names are prefixed `ex…` because `.item` and `.scene` already exist in other files. 📝 Writing test (own tile): every word once — `WT_GROUPS` small / middle / long words + greetings phrases; the keyboard fills in spaces in phrases.

16. `words.js` — 🔤 **Words-only menu (owner's request, Dec 2026: "remove everything, only keep word testing").** Loaded last; replaces the menu tiles with word modes over the exam books' words (`WT_ALL` + `WT_PHRASES`, groups `WT_GROUPS`): 📖 learn cards (spell it), 👂 listen and write, 🖼️ look and write, 🙈 look-cover-write, 🔡 missing letter, 🧩 mixed-up letters, ✅ which is right, 🎯 mixed word test, 📝 writing test (every word), 🔁 my mistakes, ✏️ school spelling words if a parent set them. Race button hidden. The other games' code is still loaded but hidden — remove `words.js` from `index.html` to bring them back.

A wrong answer now costs a star, but earned stickers and dress-up items are kept. Some of these features were added from another chat directly on `main` — always `git fetch origin main` and merge before starting.

Later files extend earlier ones by wrapping functions (`renderHome`, `renderMenu`, `startEnglish`) or pushing to `GAMES` / `SKILLS`.

### Rules
- **Bump `VERSION` in `livia-liana/sw.js`** whenever any app file changes, and add new files to its `FILES` list, or devices keep the old cached version.
- **Privacy:** the site and repo are public. Only the two small face crops in `livia-liana/photos/` are published (owner asked; EXIF stripped; page has `noindex`). Never commit other photos of the children, their birth date, or other personal details. Device-only data goes in `localStorage` via `store` (`ll_` prefix).
- Write original practice content in the style of the textbook; don't copy book or exam pages verbatim into the public app.
- All progress is per child in `localStorage` (`stars_<id>`, `u<unit>_<id>`, `daily_<id>`, `learned_<id>`, …).

### Testing
No test suite. Check changes with Playwright (pre-installed) against `file:///…/livia-liana/index.html` at a 390×844 viewport: open each changed screen, solve a round, watch for `pageerror`/console errors. Speech can't be heard in the container — fake `speechSynthesis` in `addInitScript` to check what would be spoken.

### Publishing
Work on branch `claude/app-livia-liana-8asw44`, then fast-forward `main` to it (`git push origin HEAD:main` after checking `git merge-base --is-ancestor origin/main HEAD`). Pages updates in about a minute; verify with `curl` on the live URL.

## Exam practice (done, Dec 2026)
The exam material is on the owner's laptop in Desktop › **Ari stories › Exam** (phone photos, HEIC): `Phonics` (pp. 6–23, Units 1–2), `pupils book` (pp. 40–57, Units 3–4, Revision 1, Project 1), `work book` (pp. 22–41, Units 3–4). There is no separate exam paper. Built as `exam.js` (see file list). If the owner photographs more pages (e.g. Phonics Unit 3), add them as new entries in `EXF` / `DICT`.
