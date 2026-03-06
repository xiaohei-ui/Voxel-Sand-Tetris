Original prompt: 我要做一个3D 流沙版俄罗斯方块，是不是应该先做一个设计稿，你可以做设计稿吗

2026-03-06
- Repository was nearly empty; initial prototype plan was deferred.
- Direction changed by user: prioritize formal design docs before implementation.
- Goal for this turn: produce a detailed rules table and a web visual prototype structure draft for the desert ruins concept.
- TODO: after docs are approved, build the single-page prototype with canvas shell, start flow, HUD, and test hooks.
2026-03-06
- Built the first coded prototype shell: `index.html`, `styles.css`, `main.js`, `server.js`.
- Added a high-fidelity desert-ruins layout with hero, HUD, central canvas, mechanics, modes, and style-guide sections.
- Added automation hooks: `#start-btn`, `window.render_game_to_text()`, and `window.advanceTime(ms)`.
- TODO: install Playwright locally, run the web-game client against the page, inspect screenshots, and fix any visual/runtime issues.
2026-03-06
- Installed local `playwright` and reused the web-game client script from the skill inside `tools/` to satisfy local module resolution.
- Validated the prototype against a `file:///.../index.html` URL because sandbox background server startup was unreliable.
- Captured canvas screenshot: `output/web-game/prototype/shot-0.png`.
- Captured full-page desktop screenshot: `output/web-game/prototype/full-page.png`.
- Captured full-page mobile screenshot: `output/web-game/prototype/mobile-page.png`.
- Verified `window.render_game_to_text()` output via `output/web-game/prototype/state-0.json`.
- Result: desktop and mobile layouts are readable; no runtime syntax errors were found during the Playwright runs.
- Next TODO: wire real piece movement, erosion timing, and density-based consume logic into the existing canvas shell.
2026-03-06
- Replaced the demo-only canvas logic with a playable greybox loop.
- Implemented real spawn, move, rotate, soft drop, hard drop, hold, lock delay, pause, game over, and deterministic queue generation.
- Added simplified density-based ruin consume logic (rows at 90% occupancy trigger consume animation and clear).
- Bound HUD, next/hold previews, event log, pressure, stability, ruin level, and goal progress to live game state.
- Verified controls through Playwright using `test-actions/prototype-controls.json`.
- Validation state showed: movement, rotation, hard drop, and hold all updated the board and HUD correctly.
- Latest manual visual artifact refreshed at `output/web-game/prototype/full-page.png`.
- Next TODO: add actual erosion-to-sand conversion and post-lock sand flow instead of only solid-cell consume logic.
2026-03-06
- Wired the post-lock board-dynamics phase into the main loop: unsupported solid cells erode, sand cells slide/pack, and the next piece only spawns after the board stabilizes or a consume event starts.
- Reset erosion/sand helper grids during `resetGame()` and exposed `waitingForSpawn` plus `boardKinds` in `render_game_to_text()` for easier automated inspection.
- Added `test-actions/sand-cycle.json` to validate the hard-drop -> erosion -> sand settle -> respawn loop.
- Fixed a real encoding issue: `main.js` had been written in the local code page, which made browser-read dynamic Chinese text appear garbled. Converted `main.js` back to UTF-8.
- Re-ran automated checks:
  - `output/web-game/sand/shot-0.png`
  - `output/web-game/sand/state-0.json`
  - `output/web-game/controls/shot-0.png`
  - `output/web-game/controls/state-0.json`
  - `output/web-game/prototype/full-page.png`
- Result: board dynamics now complete and respawn correctly; full-page UI text renders correctly again in the browser.
- Next TODO: make erosion/flow easier to read visually on the canvas (more obvious color/particle transitions) and create a deterministic consume-focused test case.
2026-03-06
- User feedback forced a structural pivot away from the static single-file prototype.
- Migrated the project to `Vue + Vite + Three.js`.
- Split the experience into two routes:
  - `#/play` for the actual game
  - `#/about` for rules and explanation content
- Added a new Three.js scene component with perspective camera, lighting, shadows, dust, pit frame, and a larger / brighter board presentation.
- Kept automation hooks in the new architecture:
  - `#start-btn`
  - `window.render_game_to_text()`
  - `window.advanceTime(ms)`
- Reimplemented the game loop inside `src/game/createSandTetrisGame.js` instead of continuing to grow the old DOM/canvas script.
- Verified the new app with:
  - `npm run build`
  - Playwright client against `http://127.0.0.1:4175`
  - Playwright browser screenshots for the full page
- New reference screenshots:
  - `output/web-game/vue-play-start-final.png`
  - `output/web-game/vue-play-after-tune.png`
- Important note: the existing `tools/web_game_playwright_client.mjs` still prefers canvas-only captures, which are not reliable for this Three.js/WebGL scene under headless capture. Full-page browser screenshots are the trustworthy artifact for this version.
- Remaining TODO:
  - make `sand` and `eroding` geometry even more visually distinct during active transitions
  - optimize bundle size (current Vite build warns about chunk size)
  - reduce HUD update frequency if runtime profiling still shows UI-side jank
