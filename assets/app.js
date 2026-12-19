/* Haisai main page — client-side only. Nothing is sent or stored.
   Needs: i18n.js, i18n-pages.js, data.js, shared.js (loaded first). */

const state = {
  issue: "harassment", // "harassment" | "overtime"
  stage: 0, // 0–4, or "diary"
  prevStage: 0,
  sampleLang: null, // set when the sample case is loaded, to find its Japanese version
  interview: null, // { fields: [...], i: n } while the guided questions run
  diary: [], // { when: Date, text }
  createdAt: null,
};

const val = (id) => $(id).value.trim();
const JA = (key) => I18N.ja[key] ?? I18N.en[key];
const LOCALES = { en: "en-GB", ja: "ja-JP", my: "my-MM" };
const fmtTime = (d, lang = HAISAI.lang) =>
  new Intl.DateTimeFormat(LOCALES[baseLang(lang)] || "en-GB", { dateStyle: "medium", timeStyle: "short", timeZone: "Asia/Tokyo" }).format(d);
const looksJapanese = (s) => /[\u3040-\u30ff]/.test(s); // contains kana

/* ───────── Navigation ───────── */

function go(n) {
  if (n === 2 && typeof state.stage === "number" && state.stage < 2) {
    if (!val("story")) return toast(t("t_story"));
    state.createdAt = new Date();
    $("summary").value = buildRecord(HAISAI.lang);
  }
  if (n === "diary") state.prevStage = state.stage === "diary" ? state.prevStage : state.stage;
  state.stage = n;

  $$(".stage").forEach((s) => s.classList.toggle("show", s.dataset.stage === String(n)));
  const cur = n === "diary" ? state.prevStage : n;
  $$("#stepList li").forEach((li, i) => {
    li.classList.toggle("active", n !== "diary" && i === cur);
    li.classList.toggle("done", i < cur);
    li.querySelector("button").disabled = n === "diary" ? i > cur : i >= cur; // back, never ahead
  });
  $$(".diarybtn").forEach((b) => b.classList.toggle("active", n === "diary"));
  render();
  $("start").scrollIntoView({ behavior: "smooth", block: "start" });
}

/* ───────── Stage 1: concern, nickname, sample ───────── */

function setIssue(issue) {
  state.issue = issue;
  $$(".choice").forEach((x) => {
    const on = x.dataset.issue === issue;
    x.classList.toggle("selected", on);
    x.setAttribute("aria-checked", String(on));
  });
  $("witnessWrap").hidden = issue !== "harassment";
}

$$(".choice").forEach((b) => b.addEventListener("click", () => setIssue(b.dataset.issue)));

$("anon").addEventListener("change", () => {
  const nick = $("anon").value === "nick";
  $("nicknameWrap").hidden = !nick;
  if (nick) $("nickname").focus();
});

const workerName = (lang) => ($("anon").value === "nick" && val("nickname")) || tr(lang, "anonymous");

function loadSample() {
  const lang = SAMPLE.own[HAISAI.lang] ? HAISAI.lang : SAMPLE.own[baseLang(HAISAI.lang)] ? baseLang(HAISAI.lang) : "en";
  setIssue(SAMPLE.issue);
  $("freq").value = SAMPLE.freq;
  for (const [field, text] of Object.entries(SAMPLE.own[lang])) $(field).value = text;
  state.sampleLang = lang;
  if (state.stage === "diary" || state.stage < 1) go(1);
  toast(t("t_sample"));
}

/* ───────── Stage 2: guided questions (scripted, not a live AI) ───────── */

function addBubble(text, who = "bot") {
  const b = document.createElement("div");
  b.className = "bubble " + who;
  // Turn URLs into links without using innerHTML on the text.
  text.split(/(https?:\/\/[^\s]+)/).forEach((part, i) => {
    if (i % 2) {
      const a = Object.assign(document.createElement("a"), { href: part, target: "_blank", rel: "noreferrer", textContent: part });
      b.append(a);
    } else b.append(part);
  });
  $("chatbody").append(b);
  $("chatbody").scrollTop = $("chatbody").scrollHeight;
  return b;
}
const botSay = (key) => setTimeout(() => addBubble(t(key)), 300);

const questionKey = (field) =>
  field === "story" || field === "evidence" ? `iq_${field}_${state.issue}` : `iq_${field}`;

function setInterviewMode(on) {
  $("quickIdle").hidden = on;
  $("quickInterview").hidden = !on;
  if (on) $("chatInput").focus();
}

function startInterview() {
  const fields = state.issue === "harassment" ? ["story", "when", "where", "witnesses", "evidence"] : ["story", "when", "where", "evidence"];
  state.interview = { fields, i: 0 };
  setInterviewMode(true);
  botSay(questionKey(fields[0]));
}

function nextQuestion() {
  const iv = state.interview;
  iv.i++;
  if (iv.i < iv.fields.length) return setTimeout(() => addBubble(t(questionKey(iv.fields[iv.i]))), 650);
  endInterview("iq_done");
}

function endInterview(key) {
  state.interview = null;
  setInterviewMode(false);
  setTimeout(() => addBubble(t(key)), 650);
}

const ANSWERS = {
  write: () => t(state.issue === "harassment" ? "a_writeHarassment" : "a_writeOvertime"),
  options: () => t("a_options"),
  lang: () => t("a_lang"),
  person: () => t("a_person"),
};
const KEYWORDS = {
  person: /\bperson\b|human|someone|talk to|人と話|人間|担当者|လူတစ်ဦး|လူနှင့်/i,
  lang: /language|interpret|translat|言語|通訳|翻訳|ဘာသာ|စကားပြန်/i,
  write: /write|record|note|evidence|記録|メモ|証拠|မှတ်/i,
  options: /option|help|where|who|support|hotline|相談|窓口|どこ|ရွေးချယ်|အကူအညီ/i,
};

function onQuick(kind) {
  if (kind === "interview") return addBubble(t("q_interview"), "user"), startInterview();
  if (kind === "skip") return addBubble(t("q_skip"), "user"), botSay("iq_skipped"), nextQuestion();
  if (kind === "stop") return addBubble(t("q_stop"), "user"), endInterview("iq_stopped");
  addBubble(t(kind === "lang" || kind === "person" ? `q_${kind}Full` : "q_" + kind), "user");
  setTimeout(() => addBubble(ANSWERS[kind]()), 300);
  if (kind === "person") setTimeout(() => go(3), 1600);
}

$("chatForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const text = val("chatInput");
  if (!text) return;
  $("chatInput").value = "";
  addBubble(text, "user");
  if (state.interview) {
    $(state.interview.fields[state.interview.i]).value = text;
    return nextQuestion();
  }
  const key = Object.keys(KEYWORDS).find((k) => KEYWORDS[k].test(text));
  // With the optional AI helper on, free text gets an AI answer; "talk to a person" stays scripted.
  if (key !== "person" && typeof AI !== "undefined" && AI.on) return aiReply(text);
  setTimeout(() => addBubble(key ? ANSWERS[key]() : t("a_default")), 300);
  if (key === "person") setTimeout(() => go(3), 1600);
});

/* ───────── Stage 3: the record, in the worker's language and in Japanese ───────── */

/* Anonymization happens here, in the browser, before anything could be shared.
   It removes the name, place and people present, masks phone numbers and emails,
   and replaces any words the worker lists with [hidden A], [hidden B]… */
const EMAIL = /[\w.+-]+@[\w-]+(\.[\w-]+)+/g;
const PHONE = /(\+?\d[\d\s()-]{7,}\d)/g;

function hideList() {
  return [...new Set(val("hideWords").split(/[,、，;]/).map((w) => w.trim()).filter((w) => w.length > 1))]
    .sort((a, b) => b.length - a.length); // longest first, so "Green Farm" wins over "Green"
}

function anonymize(text, lang) {
  const L = (k) => tr(lang, k);
  const words = hideList();
  const letters = new Map(hideList().slice().sort().map((w, i) => [w, String.fromCharCode(65 + (i % 26))]));
  for (const w of words) {
    const re = new RegExp(w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "gi");
    text = text.replace(re, fill(L("hiddenTag"), { x: letters.get(w) }));
  }
  if ($("anonymize").checked) text = text.replace(EMAIL, L("hiddenField")).replace(PHONE, L("hiddenField"));
  return text;
}

/* The checked Japanese version of a sample-case field, if this text is from the sample. */
const sampleJa = (field, text) => (state.sampleLang && SAMPLE.own[state.sampleLang][field] === text ? SAMPLE.own.ja[field] : null);

function diaryText(text, lang, markUntranslated) {
  if (lang !== "ja" || looksJapanese(text)) return text;
  if (typeof AI !== "undefined" && AI.translations.has(text)) return "［機械翻訳］" + AI.translations.get(text);
  markUntranslated();
  return "［原文］" + text;
}

function buildRecord(lang) {
  const L = (k) => tr(lang, k);
  const anon = $("anonymize").checked;
  let untranslated = false;
  // Value of a field for the record in `lang`. For Japanese, use the checked sample
  // translation when available; otherwise keep the worker's original words and mark them.
  const v = (field) => {
    const text = val(field);
    if (!text) return L("notProvided");
    if (lang !== "ja" || looksJapanese(text)) return text;
    const sample = sampleJa(field, text);
    if (sample) return sample;
    if (typeof AI !== "undefined" && AI.translations.has(text)) return "［機械翻訳］" + AI.translations.get(text);
    untranslated = true;
    return "［原文］" + text;
  };
  const diary =
    $("diaryInclude").checked && state.diary.length
      ? state.diary.map((d) => `・${fmtTime(d.when, lang)}  ${diaryText(d.text, lang, () => (untranslated = true))}`)
      : null;

  const lines = [
    L("recTitle"),
    `${L("d_created")}: ${fmtTime(state.createdAt || new Date(), lang)}`,
    "",
    `${L("d_name")}: ${anon ? L("anonymous") : workerName(lang)}`,
    `${L("d_concern")}: ${L("issue_" + state.issue)}`,
    `${L("d_period")}: ${v("when")}`,
    `${L("d_location")}: ${anon && val("where") ? L("hiddenField") : v("where")}`,
    `${L("d_frequency")}: ${L("freq_" + $("freq").value)}`,
    "",
    `■ ${L("d_account")}`,
    v("story"),
  ];
  if (state.issue === "harassment")
    lines.push("", `■ ${L("d_witnesses")}`, anon && val("witnesses") ? L("hiddenField") : v("witnesses"));
  lines.push("", `■ ${L("d_records")}`, v("evidence"));
  if (diary) lines.push("", `■ ${L("d_diary")}`, ...diary);
  lines.push("", `■ ${L("d_clarify")}`, `・${L("d_q1")}`, `・${L("d_q2")}`, `・${L("d_q3")}`);

  if (lang === "ja") $("untranslatedNote").hidden = !untranslated;
  return anonymize(lines.join("\n"), lang);
}

function renderJapanese() {
  $("recordJa").textContent = buildRecord("ja");
  if (typeof aiRender === "function") aiRender();
}

function rebuildRecords() {
  $("summary").value = buildRecord(HAISAI.lang);
  renderJapanese();
}
$("diaryInclude").addEventListener("change", rebuildRecords);
$("anonymize").addEventListener("change", rebuildRecords);
$("hideWords").addEventListener("input", rebuildRecords);

async function copyJapanese() {
  try {
    await navigator.clipboard.writeText($("recordJa").textContent);
    toast(t("t_copied"));
  } catch {
    getSelection().selectAllChildren($("recordJa")); // fallback: select it for manual copy
  }
}

/* ───────── Stage 4 & 5: who can help, plan ───────── */

const byId = (list, id) => RESOURCES[list].find((r) => r.id === id);

function renderHelp() {
  $("helpHotline").innerHTML = resourceCard(byId("labour", "hotline"));
  $("helpBureau").innerHTML = resourceCard(byId("labour", "oita"));
  $("helpEmotional").innerHTML = resourceCard(byId("emergency", "tell"));
}

function renderPlan() {
  const L = HAISAI.lang;
  const hotline = byId("labour", "hotline");
  const line = hotline.phones.find((p) => p.lang === baseLang(L)) || hotline.phones[1];
  const items = [
    fill(t("plan_call"), { name: pick(hotline.name, L), phone: `${line.phone} (${pick(line.label, L)})`, hours: pick(hotline.hours, L) }),
    fill(t("plan_visit"), { phone: byId("labour", "oita").phone }),
    t("plan_bring"),
    t("plan_diary"),
  ];
  const share = $("shareWith").value;
  if (share === "none") items.push(t("plan_private"));
  $("planList").innerHTML = items.map((x) => `<li>${x.replace(/(0\d[\d-]{8,})/g, (p) => `<a href="${telHref(p)}">${p}</a>`)}</li>`).join("");

  $("shareBox").hidden = share === "none";
  $("shareConsentText").textContent = fill(t("shareConsent"), { who: $("shareWith").selectedOptions[0].textContent });
}

$("shareWith").addEventListener("change", () => {
  $("shareConsent").checked = false;
  $("sharedState").hidden = true;
});

function share() {
  if (!$("shareConsent").checked) return toast(t("t_shareConsent"));
  $("sharedState").hidden = false;
}

/* ───────── Private diary (memory only) ───────── */

const localInputValue = (d) => new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 16);

function renderDiary() {
  $("diaryList").innerHTML = state.diary.length
    ? state.diary
        .map(
          (d, i) =>
            `<li><time>${fmtTime(d.when)}</time><p></p><button type="button" class="textbtn" data-del="${i}">${t("diaryDelete")}</button></li>`
        )
        .join("")
    : `<li class="empty">${t("diaryEmpty")}</li>`;
  $$("#diaryList li p").forEach((p, i) => (p.textContent = state.diary[i].text)); // text, not HTML
  $("diaryCount").hidden = !state.diary.length;
  $("diaryCount").textContent = state.diary.length;
  $("diaryIncludeWrap").hidden = !state.diary.length;
}

$("diaryForm").addEventListener("submit", (e) => {
  e.preventDefault();
  if (!val("diaryText")) return toast(t("t_diaryEmpty"));
  state.diary.push({ when: $("diaryWhen").value ? new Date($("diaryWhen").value) : new Date(), text: val("diaryText") });
  state.diary.sort((a, b) => a.when - b.when);
  $("diaryText").value = "";
  $("diaryWhen").value = localInputValue(new Date());
  renderDiary();
});

$("diaryList").addEventListener("click", (e) => {
  const i = e.target.dataset.del;
  if (i === undefined) return;
  state.diary.splice(+i, 1);
  renderDiary();
});

/* ───────── Render & reset ───────── */

function render() {
  if (state.stage === 2) renderJapanese();
  if (state.stage === 3) renderHelp();
  if (state.stage === 4) renderPlan();
  if (state.stage === "diary") renderDiary();
}

function reset() {
  ["when", "where", "story", "witnesses", "evidence", "summary", "nickname", "chatInput", "diaryText", "hideWords"].forEach((id) => ($(id).value = ""));
  $("anonymize").checked = true;
  $("anon").value = "anon";
  $("nicknameWrap").hidden = true;
  $("freq").value = "repeated";
  $("shareWith").value = "none";
  $("shareConsent").checked = false;
  $("sharedState").hidden = true;
  Object.assign(state, { sampleLang: null, interview: null, diary: [], createdAt: null });
  setInterviewMode(false);
  setIssue("harassment");
  renderDiary();
  $$("#chatbody .bubble").slice(1).forEach((b) => b.remove());
  go(0);
  toast(t("t_cleared"));
}

/* ───────── Wiring ───────── */

const ACTIONS = {
  sample: loadSample,
  diary: () => {
    $("diaryWhen").value = localInputValue(new Date());
    go("diary");
  },
  diaryBack: () => go(state.prevStage),
  copyJa: copyJapanese,
  print: () => window.print(),
  share,
  reset,
};

document.addEventListener("click", (e) => {
  const el = e.target.closest("[data-go],[data-action],[data-ask]");
  if (!el || el.disabled) return;
  if (el.dataset.go !== undefined) go(+el.dataset.go);
  else if (el.dataset.action) ACTIONS[el.dataset.action]();
  else onQuick(el.dataset.ask);
});

HAISAI.hooks.push(render, renderDiary);
setIssue("harassment");
startPage();
