/* What the landing page knows: the projects, plus every effect, mechanic, scene and episode,
   read live from the projects' own catalogs (same origin, so nothing is copied here and a
   new effect in FX Lab shows up without touching this repo). */

const ORIGIN = "https://gamedevpl.github.io";

export const PROJECTS = [
  { id: "game-bot-benchmark", href: `${ORIGIN}/game-bot-benchmark/`, img: "/thumbs/gbb.jpg",
    tag: { en: "AI · OpenSWOS WASM", pl: "AI · OpenSWOS WASM" },
    title: { en: "Game Bot Benchmark", pl: "Game Bot Benchmark" },
    desc: { en: "3 frontier AI coding agents got 60 minutes to code a Sensible World of Soccer bot. Watch 1,800 matches race, inspect AI X-Ray, or play live vs the bots in WebAssembly.",
            pl: "3 modele AI dostały po 60 minut na napisanie bota do Sensible World of Soccer. Obejrzyj wyścig 1 800 meczów, zbadaj AI X-Ray albo zagraj z botami na żywo w WebAssembly." } },
  { id: "fx-lab", href: `${ORIGIN}/fx-lab/`, img: "/thumbs/fx.jpg",
    tag: { en: "WebGL2 · WebGPU", pl: "WebGL2 · WebGPU" },
    title: { en: "FX Lab", pl: "FX Lab" },
    desc: { en: "Real-time graphics effects from 1985 to today: fire, water, shadows, path tracing. Drag the split-screen and read the shader.",
            pl: "Efekty graficzne od 1985 do dziś: ogień, woda, cienie, path tracing. Przeciągnij podział ekranu i zajrzyj do shadera." } },
  { id: "gdc", href: `${ORIGIN}/gdc/`, img: "/thumbs/gdc.jpg",
    tag: { en: "Playable 3D", pl: "Grywalne 3D" },
    title: { en: "Game Design Codex", pl: "Game Design Codex" },
    desc: { en: "The hidden tricks behind games as tiny 3D dioramas. Switch a mechanic off and feel why the raw math plays worse.",
            pl: "Ukryte sztuczki gier jako małe dioramy 3D. Wyłącz mechanikę i poczuj, czemu goła matematyka gra się gorzej." } },
  { id: "lumen-lab", href: `${ORIGIN}/silnik3d-od-zera/lumen-lab/`, img: "/thumbs/lumen.jpg",
    tag: { en: "40 years of light", pl: "40 lat światła" },
    title: { en: "Lumen Lab", pl: "Lumen Lab" },
    desc: { en: "Four decades of light and shadow in games, from palette tricks to deferred PBR, in one live engine.",
            pl: "Cztery dekady światła i cienia w grach, od sztuczek z paletą po deferred PBR, w jednym silniku na żywo." } },
  { id: "silnik3d", href: `${ORIGIN}/silnik3d-od-zera/`, img: "/thumbs/silnik.jpg",
    tag: { en: "YouTube series", pl: "Seria na YouTube" },
    title: { en: "C++ 3D Engine From Scratch", pl: "Silnik 3D w C++ od zera" },
    desc: { en: "A 3D engine from an empty folder. No voiceover, real Vim, EN/PL subtitles and an exercise after every episode.",
            pl: "Silnik 3D od pustego katalogu. Bez lektora, prawdziwy Vim, napisy PL/EN i zadanie po każdym odcinku." } },
  { id: "neon-canal", href: `${ORIGIN}/silnik3d-od-zera/demko/`, img: "/thumbs/canal.jpg",
    tag: { en: "C++ → WASM", pl: "C++ → WASM" },
    title: { en: "Neon Canal", pl: "Neon Canal" },
    desc: { en: "A neon racer built on the series engine, compiled to WebAssembly. First to five points wins.",
            pl: "Neonowa wyścigówka na silniku z serii, skompilowana do WebAssembly. Kto pierwszy do pięciu punktów." } },
  { id: "gamedev", href: "https://www.gamedev.pl", img: "/thumbs/gamedev.jpg",
    tag: { en: "Closed beta", pl: "Zamknięta beta" },
    title: { en: "gamedev.pl", pl: "gamedev.pl" },
    desc: { en: "Describe your game idea, build it, play it. 120+ browser games and counting.",
            pl: "Opisz pomysł na grę, zbuduj ją, zagraj. Ponad 120 gier w przeglądarce." } },
];

/** One searchable thing: { kind, project, en, pl, sumEn, sumPl, url }. */
let itemsPromise;
export function loadItems() {
  itemsPromise ??= Promise.all([gbb(), fx(), gdc(), lumen(), series()]).then(parts => parts.flat());
  return itemsPromise;
}

const safe = p => p.catch(err => { console.warn("[gamedevpl.github.io]", err); return []; });

function gbb() {
  return safe(import(`${ORIGIN}/game-bot-benchmark/src/catalog.js`).then(m => m.EDITIONS.map(e => ({
    kind: "benchmark", project: "Game Bot Benchmark", en: e.title.en, pl: e.title.pl, sumEn: e.summary.en, sumPl: e.summary.pl,
    extra: `${e.engine || ""} ${e.subtitle?.en || ""}`, url: `${ORIGIN}/game-bot-benchmark/${e.id}/`,
  }))));
}

function fx() {
  return safe(import(`${ORIGIN}/fx-lab/src/catalog.js`).then(m => m.EFFECTS.map(e => ({
    kind: "effect", project: "FX Lab", en: e.en, pl: e.pl, sumEn: e.summaryEn, sumPl: e.summaryPl,
    extra: [e.categoryEn, ...(e.tags || []), ...(e.steps || []).map(s => s.en)].join(" "),
    url: `${ORIGIN}/fx-lab/${e.id}/`,
  }))));
}

function gdc() {
  return safe(import(`${ORIGIN}/gdc/src/catalog.js`).then(m => m.CODEX_ENTRIES.map(e => ({
    kind: "mechanic", project: "Game Design Codex", en: e.title.en, pl: e.title.pl, sumEn: e.question.en, sumPl: e.question.pl,
    extra: e.kicker?.en || "", url: `${ORIGIN}/gdc/${e.id}/`,
  }))));
}

function lumen() {
  return safe(import(`${ORIGIN}/silnik3d-od-zera/lumen-lab/src/scenes.js`).then(m => m.SCENES.map(s => ({
    kind: "light scene", project: "Lumen Lab", en: s.en, pl: s.pl, sumEn: s.nen, sumPl: s.npl,
    extra: s.chapter.en + " " + s.chapter.ens, url: `${ORIGIN}/silnik3d-od-zera/lumen-lab/?shot=${encodeURIComponent(s.id)}`,
  }))));
}

function series() {
  // series.js is a classic script that sets window.SERIES; run it against a private object.
  return safe(fetch(`${ORIGIN}/silnik3d-od-zera/series.js`).then(r => r.text()).then(src => {
    const box = {};
    new Function("window", src)(box);
    const S = box.SERIES;
    const eps = S.seasons.flatMap(s => s.episodes).filter(e => e.video && e.en);
    return eps.map((e, i) => {
      const out = Date.parse(e.at) <= Date.now();
      const code = "E" + String(e.n ?? i).padStart(2, "0");
      return {
        kind: out ? "episode" : `episode (premieres ${e.at.slice(0, 10)})`, project: "C++ 3D Engine From Scratch",
        en: `${e.en.t}`, pl: `${e.pl?.t ?? e.en.t}`, sumEn: e.en.sum, sumPl: e.pl?.sum ?? e.en.sum,
        extra: (e.en.ch || []).map(c => c[1]).join(" "),
        url: out ? `https://www.youtube.com/watch?v=${e.video}` : `${ORIGIN}/silnik3d-od-zera/#${e.slug}`,
      };
    });
  }));
}

const STOP = new Set("the a an is are was were do does did how what where when why which who in on of to for and or it this that with i my me you can show about game games make made".split(" "));
export const words = t => String(t).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").match(/[a-z0-9+#]{2,}/g)?.filter(w => !STOP.has(w)) ?? [];

export async function search(query, limit = 6) {
  const q = words(query);
  if (!q.length) return [];
  const items = await loadItems();
  const scored = [];
  for (const it of items) {
    const title = words(`${it.en} ${it.pl}`).join(" ");
    const body = words(`${it.sumEn} ${it.extra}`).join(" ");
    let score = 0;
    for (const w of q) { if (title.includes(w)) score += 3; else if (body.includes(w)) score += 1; }
    if (score) scored.push({ score, it });
  }
  scored.sort((a, b) => b.score - a.score);
  return scored.slice(0, limit).map(s => s.it);
}

export async function randomItem() {
  const items = await loadItems();
  return items.length ? items[Math.floor(Math.random() * items.length)] : null;
}
