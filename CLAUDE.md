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

## Next task (open)
The twins have a **final English exam covering 3 books**. The exam file and the 3 books are on the owner's laptop in the **"Ari story" folder on the desktop**. Read them, report what they contain, then add an exam-practice section: practice tests in the same question formats, the 3 books' words/units in the existing games, dictation, a timed mock exam with mistake review, and exam readiness on the Parents page.
