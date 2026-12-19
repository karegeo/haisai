/* Haisai — optional AI helper, for the hackathon demo.

   On-device first. In Chrome with built-in AI (Gemini Nano), the helper runs on the computer
   itself: Chrome's Prompt API answers chat messages and Chrome's Translator API translates the
   record. Nothing you type leaves the device, and no key is needed.

   Cloud backup. In other browsers, the team can turn on Google Gemini in the cloud with an API
   key, in the panel under the chat or with #ai=KEY at the end of the address. The key is kept
   only in this browser tab (sessionStorage) and is never in the repository.

   What it does, and nothing more:
   - answers free-text chat messages, within strict rules (not a person, no legal judgments);
   - translates the parts of the record that are still in the worker's words into Japanese,
     marked ［機械翻訳］ so the reader knows to check them.
   Text is anonymized (see anonymize() in app.js) first, wherever it is processed. */

const AI = {
  get key() {
    return sessionStorage.getItem("haisaiAiKey") || "";
  },
  get cloud() {
    return !!this.key;
  },
  get on() {
    // Used by app.js: should free-text chat go to an AI?
    return localChatOn() || this.cloud;
  },
  history: [], // the cloud conversation, for context
  translations: new Map(), // worker's original text -> Japanese machine translation
};

/* ───────── On-device AI (Chrome built-in AI) ───────── */

/* For the team: add #aidebug to the address to see what Chrome reports, step by step. */
const AI_DEBUG = /aidebug/.test(location.hash + location.search);
const aiLogLines = [];
function aiLog(...parts) {
  if (!AI_DEBUG) return;
  const time = new Date().toLocaleTimeString();
  aiLogLines.push(`${time}  ${parts.map((x) => (typeof x === "string" ? x : JSON.stringify(x))).join(" ")}`);
  let box = $("aiDebug");
  if (!box) {
    box = Object.assign(document.createElement("pre"), { id: "aiDebug", className: "aidebug" });
    box.setAttribute("data-nofuri", "");
    $("aiPanel").before(box);
  }
  box.textContent = aiLogLines.join("\n");
}
if (AI_DEBUG) {
  const brands = navigator.userAgentData?.brands?.map((b) => `${b.brand} ${b.version}`).join(", ") || navigator.userAgent;
  aiLog("Browser:", brands);
  aiLog("Features:", { LanguageModel: "LanguageModel" in self, Translator: "Translator" in self, LanguageDetector: "LanguageDetector" in self });
  if ("LanguageModel" in self && LanguageModel.params)
    LanguageModel.params().then((p) => aiLog("Model params:", p), (e) => aiLog("params() error:", e.name, e.message));
}

const LOCAL = {
  enabled: sessionStorage.getItem("haisaiLocalAi") !== "off",
  chat: "none", // "none" (no API) | "lang" (can't reply in this language) | "unavailable" | "downloadable" | "downloading" | "available"
  translate: "none", // same states, for translating into Japanese
  progress: null, // last percent Chrome reported; null until it reports one
  creating: null, // the create() call in progress, so two clicks don't start two
  watching: false, // already following a download that was running before this page opened
  session: null,
  sessionFor: "",
};
const LOCAL_CHAT_LANGS = ["en", "ja", "es"]; // languages Chrome's built-in model can write
const localOut = () => baseLang(HAISAI.lang);
const localChatOn = () => LOCAL.enabled && LOCAL.chat === "available";
const localTranslateOn = () => LOCAL.enabled && ["available", "downloadable", "downloading"].includes(LOCAL.translate);
const localOptions = () => ({
  // Ask only for the page's language: asking for more can make Chrome download extra language support.
  expectedInputs: [{ type: "text", languages: [localOut()] }],
  expectedOutputs: [{ type: "text", languages: [localOut()] }],
});

/* Ask Chrome what is possible in the current language. Called on load and on language change. */
/* Chrome's availability checks can hang (for example while it updates its models): give up after a while. */
const withTimeout = (promise, ms, fallback) =>
  Promise.race([promise.catch(() => fallback), new Promise((r) => setTimeout(() => r(fallback), ms))]);

async function localCheck() {
  clearTimeout(LOCAL.timer);
  const before = LOCAL.chat;
  if (!("LanguageModel" in self)) LOCAL.chat = "none";
  else if (!LOCAL_CHAT_LANGS.includes(localOut())) LOCAL.chat = "lang";
  else {
    aiLog("LanguageModel.availability(", localOptions(), ")…");
    LOCAL.chat = await withTimeout(LanguageModel.availability(localOptions()), 8000, "timeout");
    aiLog("  →", LOCAL.chat);
    if (LOCAL.chat === "timeout") LOCAL.chat = "unavailable";
  }
  // Chrome downloads the model in the background and may pause: keep checking until it is ready.
  if (LOCAL.chat === "downloading") {
    LOCAL.timer = setTimeout(localCheck, 15000);
    localWatch();
  }
  if (before === "downloading" && LOCAL.chat === "available" && LOCAL.enabled) toast(t("t_aiLocalOn"));
  aiRender();
  if (!("Translator" in self)) LOCAL.translate = "none";
  else {
    // With a Japanese page, the worker most likely writes in English; the detector checks each text.
    const source = localOut() === "ja" ? "en" : localOut();
    LOCAL.translate = await withTimeout(Translator.availability({ sourceLanguage: source, targetLanguage: "ja" }), 8000, "timeout");
    aiLog(`Translator.availability(${source} → ja) →`, LOCAL.translate);
    if (LOCAL.translate === "timeout") LOCAL.translate = "unavailable";
  }
  aiRender();
}

function localMonitor(m) {
  m.addEventListener("downloadprogress", (e) => {
    const pct = Math.floor(e.loaded * 100);
    if (pct !== LOCAL.progress) aiLog("download progress:", pct + "%");
    LOCAL.progress = pct;
    if (LOCAL.chat === "downloadable") LOCAL.chat = "downloading";
    aiRender();
  });
}

async function localSession() {
  const forWhat = HAISAI.lang + "|" + state.issue;
  if (LOCAL.session && LOCAL.sessionFor === forWhat) return LOCAL.session;
  LOCAL.session?.destroy?.();
  if (LOCAL.creating) await LOCAL.creating.catch(() => {});
  if (LOCAL.session && LOCAL.sessionFor === forWhat) return LOCAL.session;
  aiLog("LanguageModel.create()…");
  LOCAL.creating = LanguageModel.create({
    ...localOptions(),
    initialPrompts: [{ role: "system", content: aiSystemPrompt(true) }],
    monitor: localMonitor,
  });
  try {
    LOCAL.session = await LOCAL.creating;
  } finally {
    LOCAL.creating = null;
  }
  LOCAL.sessionFor = forWhat;
  aiLog("  → session ready", { inputQuota: LOCAL.session.inputQuota });
  return LOCAL.session;
}

/* Chrome was already downloading when the page opened: follow that download, so the page can show progress. */
async function localWatch() {
  if (LOCAL.watching || LOCAL.session || !LOCAL.enabled) return;
  LOCAL.watching = true;
  aiLog("Following the download that is already running…");
  try {
    await localSession();
    clearTimeout(LOCAL.timer);
    LOCAL.chat = "available";
    toast(t("t_aiLocalOn"));
    aiRender();
  } catch (e) {
    // Some Chrome versions want a click first: "Check again" does that. Try only once by itself.
    aiLog("Could not follow the download:", e.name, e.message);
  }
}

/* Turn on: if Chrome still needs to download the model, this click starts the download. */
async function localTurnOn() {
  aiLog("Turn on / check again clicked. State:", LOCAL.chat);
  LOCAL.enabled = true;
  sessionStorage.removeItem("haisaiLocalAi");
  if (LOCAL.chat === "downloadable" || LOCAL.chat === "downloading") {
    LOCAL.chat = "downloading";
    aiRender();
    try {
      await localSession();
      LOCAL.chat = "available";
    } catch (e) {
      console.warn("On-device AI:", e);
      aiLog("create() failed:", e.name, e.message);
      toast(t("t_aiLocalFail"));
      return localCheck();
    }
  }
  toast(t("t_aiLocalOn"));
  aiRender();
}

async function localReply(text, bubble) {
  const session = await localSession();
  let answer = "";
  for await (const chunk of session.promptStreaming(anonymize(text, HAISAI.lang))) {
    // Older Chrome versions stream the whole answer so far; newer ones stream only the new part.
    answer = answer && chunk.startsWith(answer) ? chunk : answer + chunk;
    bubble.textContent = answer;
    $("chatbody").scrollTop = $("chatbody").scrollHeight;
  }
  return answer.trim();
}

/* Translate on the device. The hidden-word tags are kept out of the translator. */
async function localTranslate(texts) {
  const detector = "LanguageDetector" in self ? await LanguageDetector.create().catch(() => null) : null;
  const translators = {};
  const tags = new RegExp(
    [...new Set([HAISAI.lang, "en"])]
      .flatMap((l) => [tr(l, "hiddenTag").replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace("\\{x\\}", "[A-Z]"), tr(l, "hiddenField").replace(/[.*+?^${}()|[\]\\]/g, "\\$&")])
      .join("|"),
    "g"
  );
  const out = [];
  for (const text of texts) {
    let source = localOut();
    if (detector) {
      const [top] = await detector.detect(text);
      if (top && top.confidence > 0.6 && top.detectedLanguage !== "und") source = top.detectedLanguage.split("-")[0];
    }
    if (source === "ja") {
      out.push(text);
      continue;
    }
    translators[source] ||= await Translator.create({ sourceLanguage: source, targetLanguage: "ja", monitor: localMonitor });
    const safe = anonymize(text, HAISAI.lang);
    let ja = "", last = 0;
    for (const m of safe.matchAll(tags)) {
      const piece = safe.slice(last, m.index);
      if (piece.trim()) ja += await translators[source].translate(piece);
      ja += aiJapaneseTags(m[0]);
      last = m.index + m[0].length;
    }
    const rest = safe.slice(last);
    if (rest.trim()) ja += await translators[source].translate(rest);
    out.push(ja);
  }
  return out;
}

const AI_API = "https://generativelanguage.googleapis.com/v1beta";
const AI_DEFAULT_MODEL = "gemini-flash-latest";
const AI_LANG_NAME = {
  en: "English",
  "en-simple": "Simple English (short sentences, the most common English words)",
  ja: "Japanese",
  "ja-furi": "Japanese",
  "ja-easy": "Easy Japanese (やさしい日本語: short sentences, polite です/ます, very few kanji)",
  my: "Burmese",
};

/* The key can arrive in the address as #ai=KEY; keep it for this tab and remove it from view. */
(function keyFromAddress() {
  const m = location.hash.match(/^#ai=([^&]+)/);
  if (!m) return;
  sessionStorage.setItem("haisaiAiKey", decodeURIComponent(m[1]).trim());
  history.replaceState(null, "", location.pathname + location.search);
})();

/* ───────── Talking to Gemini ───────── */

class AiError extends Error {
  constructor(kind, detail) {
    super(detail || kind);
    this.kind = kind; // "key" | "quota" | "other"
  }
}

async function aiPost(model, body) {
  const res = await fetch(`${AI_API}/models/${model}:generateContent`, {
    method: "POST",
    headers: { "Content-Type": "application/json", "x-goog-api-key": AI.key },
    body: JSON.stringify(body),
  });
  if (res.ok) return res.json();
  const detail = (await res.text()).slice(0, 300);
  if (res.status === 404) throw new AiError("model", detail);
  if (res.status === 429) throw new AiError("quota", detail);
  if (res.status === 400 && /API_KEY|api key/i.test(detail)) throw new AiError("key", detail);
  if (res.status === 401 || res.status === 403) throw new AiError("key", detail);
  throw new AiError("other", detail);
}

/* Model names change over time: use the "latest Flash" alias, and if this key can't use it,
   pick the newest Flash model the key can use. */
async function aiFindModel() {
  const res = await fetch(`${AI_API}/models?pageSize=200`, { headers: { "x-goog-api-key": AI.key } });
  if (!res.ok) throw new AiError(res.status === 429 ? "quota" : "key", await res.text());
  const { models = [] } = await res.json();
  const version = (n) => parseFloat((n.match(/gemini-(\d+(\.\d+)?)/) || [])[1] || 0);
  const flash = models
    .filter((m) => (m.supportedGenerationMethods || []).includes("generateContent"))
    .map((m) => m.name.replace(/^models\//, ""))
    .filter((n) => /^gemini-[\d.]+-flash$|^gemini-[\d.]+-flash-\d+$/.test(n));
  flash.sort((a, b) => version(b) - version(a));
  if (!flash.length) throw new AiError("other", "No Gemini Flash model is available for this key.");
  return flash[0];
}

async function aiGenerate(body) {
  let model = sessionStorage.getItem("haisaiAiModel") || AI_DEFAULT_MODEL;
  let data;
  try {
    data = await aiPost(model, body);
  } catch (e) {
    if (e.kind !== "model") throw e;
    model = await aiFindModel();
    data = await aiPost(model, body);
  }
  sessionStorage.setItem("haisaiAiModel", model);
  const parts = data.candidates?.[0]?.content?.parts || [];
  const text = parts.filter((p) => !p.thought).map((p) => p.text || "").join("").trim();
  if (!text) throw new AiError("other", "Empty answer");
  return text;
}

/* ───────── Chat ───────── */

function aiResourceFacts() {
  const lines = [];
  for (const group of Object.values(RESOURCES))
    for (const r of group) {
      const phones = r.phones ? r.phones.map((p) => `${pick(p.label, "en")}: ${p.phone}`).join("; ") : r.phone || "";
      lines.push(`- ${pick(r.name, "en")}${phones ? ` (${phones})` : ""}: ${pick(r.desc, "en")} Hours: ${pick(r.hours, "en") || "see website"}.`);
    }
  return lines.join("\n");
}

/* Names and numbers only: the on-device model has a small context. */
function aiResourceFactsShort() {
  const lines = [];
  for (const group of Object.values(RESOURCES))
    for (const r of group) {
      const phone = r.phones ? r.phones.map((p) => p.phone).join(" / ") : r.phone || "";
      lines.push(`- ${pick(r.name, "en")}${phone ? `: ${phone}` : ""}`);
    }
  return lines.join("\n");
}

function aiSystemPrompt(short = false) {
  return `You are the automated helper inside Haisai, a hackathon demo website that helps foreign workers in Japan put a workplace problem into words and reach real people who can help (labour offices, counsellors, unions, lawyers).

Rules you must always follow:
- You are software, not a person. Never pretend to be human, a lawyer or an official.
- Japan's Attorney Act (Article 72) reserves legal advice for lawyers. Never say whether something is illegal, never predict whether the worker would win, never tell them what to demand, never negotiate. You may explain in general terms what kinds of free services exist and what they do.
- Help the worker describe what happened: when, where, who was there, how often, what records they have. Ask at most one gentle question at a time.
- Only mention services and phone numbers from this list. Never invent a number, address or service:
${short ? aiResourceFactsShort() : aiResourceFacts()}
- If the worker may be in danger or hurt, tell them first to call 110 (police) or 119 (ambulance).
- If they want to talk to a person, point them to the free services above.
- Be kind and calm. Keep answers short: at most 80 words. Plain text only, no markdown.
- Reply in ${AI_LANG_NAME[HAISAI.lang] || "English"}, unless the worker clearly writes in another language; then reply in that language.
- Remind them not to type real names: this is a demo.
The worker's concern selected on the page: ${tr("en", "issue_" + state.issue)}.`;
}

async function aiReply(text) {
  if (localChatOn()) {
    const bubble = addBubble("…", "bot");
    try {
      if (!(await localReply(text, bubble))) throw new Error("Empty answer");
    } catch (e) {
      console.warn("On-device AI:", e);
      aiLog("prompt failed:", e.name, e.message);
      bubble.remove();
      toast(t("t_aiLocalFail"));
      addBubble(t("a_default"), "bot");
    }
    return;
  }
  const safe = anonymize(text, HAISAI.lang);
  AI.history.push({ role: "user", parts: [{ text: safe }] });
  AI.history = AI.history.slice(-12);
  const typing = addBubble("…", "bot");
  try {
    const answer = await aiGenerate({
      systemInstruction: { parts: [{ text: aiSystemPrompt() }] },
      contents: AI.history,
      generationConfig: { temperature: 0.4, maxOutputTokens: 1024 },
    });
    AI.history.push({ role: "model", parts: [{ text: answer }] });
    typing.remove();
    addBubble(answer, "bot");
  } catch (e) {
    typing.remove();
    AI.history.pop();
    aiFailed(e);
    addBubble(t("a_default"), "bot");
  }
}

/* ───────── Translating the record ───────── */

/* Texts in the Japanese record that are still in the worker's words. */
function aiTextsToTranslate() {
  const anon = $("anonymize").checked;
  const fields = ["when", "story", "evidence"];
  if (!anon) fields.push("where");
  if (!anon && state.issue === "harassment") fields.push("witnesses");
  const texts = fields.map((f) => [f, val(f)]).filter(([f, x]) => x && !looksJapanese(x) && !sampleJa(f, x)).map(([, x]) => x);
  if ($("diaryInclude").checked) state.diary.forEach((d) => !looksJapanese(d.text) && texts.push(d.text));
  return [...new Set(texts)].filter((x) => !AI.translations.has(x));
}

async function aiTranslate() {
  const texts = aiTextsToTranslate();
  if (!texts.length) return rebuildRecords();
  const btn = $("aiTranslate");
  btn.disabled = true;
  btn.textContent = t("aiTranslating");
  try {
    if (localTranslateOn()) {
      const out = await localTranslate(texts);
      texts.forEach((x, i) => AI.translations.set(x, out[i]));
      toast(t("t_aiTranslated"));
    } else await aiCloudTranslate(texts);
  } catch (e) {
    if (e instanceof AiError) aiFailed(e);
    else {
      console.warn("On-device translation:", e);
      toast(t("t_aiLocalFail"));
    }
  }
  btn.disabled = false;
  rebuildRecords();
}

async function aiCloudTranslate(texts) {
  {
    const answer = await aiGenerate({
      systemInstruction: {
        parts: [
          {
            text:
              "You translate a foreign worker's own account of a workplace problem into natural, plain Japanese for a record that a labour consultation counsellor will read. Translate exactly: do not add, remove, soften or judge anything. Keep tokens in square brackets, like [hidden A] or [hidden], exactly as they are. Input: a JSON array of strings. Output: only a JSON array of the Japanese translations, same order and same length.",
          },
        ],
      },
      contents: [{ role: "user", parts: [{ text: JSON.stringify(texts.map((x) => anonymize(x, HAISAI.lang))) }] }],
      generationConfig: { temperature: 0.1, maxOutputTokens: 4096, responseMimeType: "application/json" },
    });
    const out = JSON.parse(answer.replace(/^```(json)?|```$/g, ""));
    if (!Array.isArray(out) || out.length !== texts.length) throw new AiError("other", "Bad translation format");
    texts.forEach((x, i) => AI.translations.set(x, aiJapaneseTags(String(out[i]))));
    toast(t("t_aiTranslated"));
  }
}

/* The anonymized text has the worker-language tags ([hidden A]); use the Japanese ones. */
function aiJapaneseTags(text) {
  const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  for (const lang of new Set([HAISAI.lang, "en"])) {
    const tag = tr(lang, "hiddenTag");
    const [before, after] = tag.split("{x}");
    text = text.replace(new RegExp(esc(before) + "([A-Z])" + esc(after ?? ""), "g"), (_, x) => fill(tr("ja", "hiddenTag"), { x }));
    text = text.split(tr(lang, "hiddenField")).join(tr("ja", "hiddenField"));
  }
  return text;
}

/* ───────── Panel and status ───────── */

function aiFailed(e) {
  console.warn("AI helper:", e.message);
  if (e.kind === "key") {
    sessionStorage.removeItem("haisaiAiKey");
    aiRender();
    return toast(t("t_aiBadKey"));
  }
  toast(t(e.kind === "quota" ? "t_aiQuota" : "t_aiError"));
}

function aiRender() {
  const local = localChatOn() && !AI.cloud;
  let status, link;
  if (AI.cloud) [status, link] = [t("aiOnStatus"), "aiTurnOff"];
  else if (localChatOn()) [status, link] = [t("aiLocalOnStatus"), "aiTurnOff"];
  else if (LOCAL.chat === "downloading")
    // Without a live progress number (after a reload, or while Chrome unpacks), don't show a misleading 0%.
    [status, link] = [LOCAL.progress !== null && LOCAL.progress < 100 ? fill(t("aiLocalDownloading"), { pct: LOCAL.progress }) : t("aiLocalDownloadingBg"), "aiLocalRetry"];
  else if (["available", "downloadable"].includes(LOCAL.chat))
    [status, link] = [t(LOCAL.chat === "available" ? "aiLocalReady" : "aiLocalDownload"), "aiLocalTurnOn"];
  else [status, link] = [t(LOCAL.chat === "lang" ? "aiLocalLang" : "aiOffStatus"), "aiTurnOnLink"];
  $("aiStatus").textContent = status;
  $("aiToggle").hidden = !link;
  if (link) $("aiToggle").textContent = t(link);
  $("aiToggle").dataset.does = link || "";

  // Say plainly what changes: on-device keeps everything here; the cloud sends anonymized text.
  const mode = AI.cloud ? "cloud" : local ? "local" : "off";
  $$(".chatbar-note").forEach((n) => (n.textContent = t({ cloud: "guidedAi", local: "guidedLocal", off: "guided" }[mode])));
  $$('[data-i18n="privBox"]').forEach((n) => (n.textContent = t({ cloud: "privBoxAi", local: "privBoxLocal", off: "privBox" }[mode])));
  $$('[data-i18n="sourceNote"]').forEach((n) => (n.textContent = t(mode === "off" ? "sourceNote" : "sourceNoteAi")));

  const translateLocal = localTranslateOn() && !AI.cloud;
  $("aiTranslateWrap").hidden = (!translateLocal && !AI.cloud) || $("untranslatedNote").hidden;
  if (!$("aiTranslate").disabled) $("aiTranslate").textContent = t(translateLocal ? "aiTranslateLocalBtn" : "aiTranslateBtn");
  document.querySelector('[data-i18n="aiTranslateNote"]').textContent = t(translateLocal ? "aiTranslateLocalNote" : "aiTranslateNote");
}

$("aiToggle").addEventListener("click", () => {
  const does = $("aiToggle").dataset.does;
  if (does === "aiLocalTurnOn" || does === "aiLocalRetry") return localTurnOn();
  if (does === "aiTurnOff") {
    if (AI.cloud) {
      sessionStorage.removeItem("haisaiAiKey");
      AI.history = [];
    } else {
      LOCAL.enabled = false;
      sessionStorage.setItem("haisaiLocalAi", "off");
    }
    $("aiPanel").hidden = true;
    toast(t("t_aiOff"));
    return aiRender();
  }
  $("aiPanel").hidden = !$("aiPanel").hidden;
  if (!$("aiPanel").hidden) $("aiKey").focus();
});

$("aiForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const key = $("aiKey").value.trim();
  if (!key) return $("aiKey").focus();
  sessionStorage.setItem("haisaiAiKey", key);
  sessionStorage.removeItem("haisaiAiModel");
  $("aiKey").value = "";
  $("aiPanel").hidden = true;
  toast(t("t_aiOn"));
  aiRender();
});

$("aiTranslate").addEventListener("click", aiTranslate);
HAISAI.hooks.push(aiRender, localCheck);
aiRender();
localCheck();
