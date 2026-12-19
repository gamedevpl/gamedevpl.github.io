<div align="center">

# gamedevpl.github.io

**Landing hub for [gamedev.pl](https://www.gamedev.pl) projects on GitHub Pages — interactive graphics labs, playable 3D game-design mechanics, and a C++ 3D engine you can run straight in your browser.**

[**Open Live Hub ↗**](https://gamedevpl.github.io/) · [www.gamedev.pl](https://www.gamedev.pl) · [YouTube](https://www.youtube.com/@gamedev_pl) · [TikTok](https://www.tiktok.com/@plgamedev) · [X](https://x.com/plgamedev)

![Stack](https://img.shields.io/badge/zero_build-plain_ES_modules-00e4ac?style=flat-square)
![Languages](https://img.shields.io/badge/bilingual-PL_%2F_EN-eea75e?style=flat-square)
![Demos](https://img.shields.io/badge/live_browser_demos-80%2B-38bdf8?style=flat-square)

<br>

<a href="https://gamedevpl.github.io/">
  <img src="./og.png" alt="gamedev.pl on GitHub Pages — interactive mascot, FX Lab, Game Design Codex, Lumen Lab, C++ 3D Engine From Scratch, and Neon Canal" width="800">
</a>

*Open any page and it runs — no install, no sign-up, full source on GitHub.*

</div>

---

## Featured projects

<table>
  <tr>
    <td align="center" width="33%" valign="top">
      <a href="https://gamedevpl.github.io/fx-lab/"><img src="./thumbs/fx.jpg" width="260" alt="FX Lab"></a><br>
      <b><a href="https://gamedevpl.github.io/fx-lab/">FX Lab</a></b> · 49 effects<br>
      <sub>Open <a href="https://gamedevpl.github.io/fx-lab/tactical-nuke-v3/?cam=film&amp;t=5.87&amp;paused=1">Second Sun</a> above a frozen valley and fly through a wall of snow. Explore WebGL2, WebGPU and <a href="https://gamedevpl.github.io/fx-lab/styles/">28 game art styles</a>.</sub><br>
      <sub><a href="https://github.com/gamedevpl/fx-lab/tree/main/docs/tactical-nuke-v3">Shot breakdown</a> · <a href="https://github.com/gamedevpl/fx-lab">Code &amp; guides</a></sub>
    </td>
    <td align="center" width="33%" valign="top">
      <a href="https://gamedevpl.github.io/gdc/"><img src="./thumbs/gdc.jpg" width="260" alt="Game Design Codex"></a><br>
      <b><a href="https://gamedevpl.github.io/gdc/">Game Design Codex</a></b> · 47 mini-games<br>
      <sub>Hidden game-design tricks as playable 3D dioramas — Coyote Time, Hitstop, GGPO Rollback, GOAP &amp; <a href="https://gamedevpl.github.io/gdc/soft-body-punch/">Soft-Body Punch</a>. Press <code>T</code> to flip any trick ON/OFF.</sub><br>
      <sub><a href="https://github.com/gamedevpl/gdc">Code &amp; guides</a></sub>
    </td>
    <td align="center" width="33%" valign="top">
      <a href="https://gamedevpl.github.io/silnik3d-od-zera/lumen-lab/"><img src="./thumbs/lumen.jpg" width="260" alt="Lumen Lab"></a><br>
      <b><a href="https://gamedevpl.github.io/silnik3d-od-zera/lumen-lab/">Lumen Lab</a></b> · 40 years of light<br>
      <sub>Four decades of real-time game lighting and shadows — from palette tricks and lightmaps to shadow volumes and deferred PBR in one live engine.</sub><br>
      <sub><a href="https://github.com/gamedevpl/silnik3d-od-zera/tree/main/docs/lumen-lab">Code &amp; notes</a></sub>
    </td>
  </tr>
  <tr>
    <td align="center" width="33%" valign="top">
      <a href="https://gamedevpl.github.io/silnik3d-od-zera/"><img src="./thumbs/silnik.jpg" width="260" alt="C++ 3D Engine From Scratch"></a><br>
      <b><a href="https://gamedevpl.github.io/silnik3d-od-zera/">C++ 3D Engine From Scratch</a></b><br>
      <sub>Building a 3D engine from an empty folder — real Vim, EN/PL subtitles, complete episode code, and an interactive exercise after every episode.</sub><br>
      <sub><a href="https://github.com/gamedevpl/silnik3d-od-zera">Repository</a></sub>
    </td>
    <td align="center" width="33%" valign="top">
      <a href="https://gamedevpl.github.io/silnik3d-od-zera/demko/"><img src="./thumbs/canal.jpg" width="260" alt="Neon Canal"></a><br>
      <b><a href="https://gamedevpl.github.io/silnik3d-od-zera/demko/">Neon Canal</a></b> · C++ → WASM<br>
      <sub>High-speed 3D neon racer built on the series' C++ engine and compiled straight to WebAssembly. First to five points wins.</sub><br>
      <sub><a href="https://github.com/gamedevpl/silnik3d-od-zera/tree/main/demko">Repository</a></sub>
    </td>
    <td align="center" width="33%" valign="top">
      <a href="https://www.gamedev.pl"><img src="./thumbs/gamedev.jpg" width="260" alt="gamedev.pl"></a><br>
      <b><a href="https://www.gamedev.pl">gamedev.pl</a></b> · 120+ games<br>
      <sub>Describe your game idea, build it, play it — over 120 instant browser games with no install required.</sub><br>
      <sub><a href="https://github.com/gamedevpl/www.gamedev.pl">Platform repo</a></sub>
    </td>
  </tr>
</table>

---

## Interactive touches on the page

- **Live mascot:** tracks your cursor across the page, peeks out from behind project cards, reacts to poke combos, and can recommend a random effect, mechanic, lighting scene, or C++ episode from any project.
- **Zero-maintenance live catalog (`kb.js`):** imports the catalogs of `fx-lab`, `gdc`, `lumen-lab`, and `silnik3d-od-zera` directly at runtime (same origin), so newly shipped effects and mini-games appear in suggestions and search automatically without editing this repo.
- **Ask the mascot (`assistant.js`):** optional on-device assistant powered by the browser's built-in AI model via [genaicode](https://github.com/gtanczyk/genaicode) (automatically hidden in browsers without a built-in model).
- **Bilingual PL / EN:** switches all copy, card descriptions, and mascot lines cleanly between English and Polish.

---

## Files & architecture

- [`index.html`](./index.html) & [`404.html`](./404.html) — Identical static landing page (missing paths automatically display a friendly 404 banner instead of a dead end). Cards are rendered from `PROJECTS` in `kb.js`.
- [`kb.js`](./kb.js) — Project cards plus live same-origin catalog loader and search across `fx-lab`, `gdc`, `lumen-lab`, and `silnik3d-od-zera`.
- [`mascot/`](./mascot/) — Interactive mascot from `www.gamedev.pl` (`apps/web/src/Mascot.tsx`), bundled with Preact. Rebuild it from that file if the mascot changes upstream.
- [`assistant.js`](./assistant.js), [`ask/`](./ask/), [`vendor/genaicode-browser.js`](./vendor/genaicode-browser.js) — Shared "Ask the mascot" panel on the browser's built-in model.
- [`site-menu.js`](./site-menu.js) — Unified `gamedev.pl` hamburger menu, kept byte-for-byte identical across `fx-lab`, `gdc`, and `silnik3d-od-zera`.
- [`thumbs/`](./thumbs/) & [`og.png`](./og.png) — Local card thumbnails and Open Graph social preview card.

---

## Running locally

No build step or dependencies — serve the repo root directly:

```sh
python3 -m http.server 8080
```

Then open <http://localhost:8080/>.
