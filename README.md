# gamedevpl.github.io

Landing page for the gamedev.pl projects on GitHub Pages: FX Lab, Game Design Codex, Lumen Lab,
C++ 3D Engine From Scratch, Neon Canal and www.gamedev.pl.

- `index.html` (and the identical `404.html`): the page. Cards come from `PROJECTS` in `kb.js`.
- `kb.js`: reads the projects' own catalogs at runtime (same origin), so new effects, mechanics,
  scenes and episodes show up in the mascot's suggestions and the assistant without changes here.
- `mascot/`: the interactive mascot from www.gamedev.pl (`apps/web/src/Mascot.tsx`), bundled with
  Preact. Rebuild it from that file if the mascot changes there.
- `assistant.js`, `ask/`, `vendor/genaicode-browser.js`: the shared "Ask the mascot" panel on the
  browser's built-in model ([genaicode](https://github.com/gtanczyk/genaicode)). Hidden where the
  browser has no model.
- `site-menu.js`: the shared hamburger menu, byte-for-byte the same as in fx-lab, gdc and silnik3d-od-zera.
