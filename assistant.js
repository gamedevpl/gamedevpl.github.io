/* "Ask the mascot" on the gamedev.pl landing page: the same panel as FX Lab, Lumen Lab and the
   series page, running on the browser's built-in model through genaicode/browser
   (https://github.com/gtanczyk/genaicode). No server, nothing leaves the page. Where the
   browser has no model the panel stays hidden and the mascot just suggests things itself. */
import { createPageAgent } from "./vendor/genaicode-browser.js";
import { mountAsk, esc } from "./ask/ask.js";
import { PROJECTS, search, randomItem } from "./kb.js";

const line = it => `${it.project} · ${it.kind} · "${it.en}" · ${it.url} · ${it.sumEn}`;

const tools = [
  {
    name: "list_projects",
    description: "Every project on this page: name, link and what it is.",
    run: () => PROJECTS.map(p => `${p.title.en} · ${p.href} · ${p.desc.en}`).join("\n"),
  },
  {
    name: "search",
    description: "Find effects (FX Lab), game mechanics (Game Design Codex), light scenes (Lumen Lab) and episodes (C++ 3D Engine From Scratch) by key words, e.g. \"coyote time\" or \"water\". Returns: project · kind · title · link · summary.",
    inputSchema: { type: "object", properties: { query: { type: "string" } }, required: ["query"] },
    run: async ({ query }) => {
      const hits = await search(String(query), 6);
      return hits.length ? hits.map(line).join("\n") : "Nothing matches. Try other words, or call list_projects.";
    },
  },
  {
    name: "surprise",
    description: "One random effect, mechanic, scene or episode, for when the visitor wants something to try.",
    run: async () => { const it = await randomItem(); return it ? line(it) : "Nothing loaded."; },
  },
];

export const agent = createPageAgent({
  name: "mascot",
  instructions: [
    "You are the gamedev.pl mascot, a small green pixel monster, on the landing page of gamedevpl.github.io.",
    "The page lists projects by Grzegorz from gamedev.pl: FX Lab, Game Design Codex, Lumen Lab, the C++ 3D Engine From Scratch series, the Neon Canal racer and www.gamedev.pl.",
    "Help the visitor find something to open. Use the tools for every fact and always give the link from the tool.",
    "Never invent projects, effects, links or dates.",
    "Answer in English, in one to three short sentences. A little dry humour is fine.",
    "If the tools do not answer the question, say you do not know.",
  ].join(" "),
  tools,
  nano: { language: "en", maxSteps: 4 },
});

const T = {
  en: {
    askOpen: "Ask the mascot", askTitle: "Ask about gamedev.pl", askNew: "New", askClose: "Close",
    askNote: "Runs on your browser's built-in model. Nothing leaves this page. It answers in English and can be wrong.",
    askPlaceholder: "Where can I see coyote time?", askSend: "Ask", askStop: "Stop",
    askDownload: "Download the model (once)", askDownloading: "Downloading", askLoading: "Starting the model…",
    askHello: "Hi! Tell me what you like (water, shadows, AI, C++…) and I'll find the page for it.",
    askThinking: "Thinking…",
    askChips: ["Surprise me", "How do games do water?", "Where do I start with C++?"],
    askTool: { list_projects: "projects", search: "searching", surprise: "rolling the dice" },
  },
  pl: {
    askOpen: "Zapytaj maskotkę", askTitle: "Zapytaj o gamedev.pl", askNew: "Od nowa", askClose: "Zamknij",
    askNote: "Działa na modelu wbudowanym w przeglądarkę. Nic nie wychodzi z tej strony. Odpowiada po angielsku i czasem się myli.",
    askPlaceholder: "Where can I see coyote time?", askSend: "Zapytaj", askStop: "Stop",
    askDownload: "Pobierz model (raz)", askDownloading: "Pobieranie", askLoading: "Uruchamiam model…",
    askHello: "Cześć! Powiedz, co lubisz (woda, cienie, AI, C++…), a znajdę stronę.",
    askThinking: "Myślę…",
    askChips: ["Surprise me", "How do games do water?", "Where do I start with C++?"],
    askTool: { list_projects: "projekty", search: "szukam", surprise: "losuję" },
  },
};

const lang = () => (document.documentElement.lang === "pl" ? "pl" : "en");

const URL_RE = /\bhttps:\/\/(?:gamedevpl\.github\.io|www\.gamedev\.pl|www\.youtube\.com)[^\s<>"')\]]*/g;
function rich(text) {
  return esc(text)
    .replace(/\[([^\]\n]+)\]\((https:[^)\s]+)\)/g, "$2")   // the model sometimes writes markdown links
    .replace(/`([^`\n]+)`/g, "<code>$1</code>")
    .replace(/\*\*([^*\n]+)\*\*/g, "<b>$1</b>")
    .replace(URL_RE, u => {
      const clean = u.replace(/[.,;:]+$/, "");
      const label = clean.replace(/^https:\/\//, "").replace(/\/$/, "");
      return `<a href="${clean}">${label}</a>${u.slice(clean.length)}`;
    })
    .replace(/\n/g, "<br>");
}

export const ask = mountAsk(agent, { texts: () => T[lang()], rich });
document.addEventListener("gdpl:lang", () => ask.redraw());

/** True once the browser has a usable (or downloadable) model and the panel is showing. */
export const available = () => !ask.root.hidden;
export function openPanel(prompt) {
  ask.root.querySelector(".ask-open")?.click();
  if (prompt) agent.send(prompt);
}
