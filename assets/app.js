/* Haisai demo logic — client-side only. Nothing is sent or stored.
   Text comes from assets/i18n.js through t(key). */

const state = {
  lang: "en",
  issue: "overtime", // "overtime" | "harassment"
  stage: 0,
  partnerReady: false,
  sent: false,
  optionsShown: false,
};

const $ = (id) => document.getElementById(id);
const $$ = (sel) => [...document.querySelectorAll(sel)];
const t = (key) => I18N[state.lang]?.[key] ?? I18N.en[key] ?? key;
const val = (id) => $(id).value.trim();
const orNone = (v) => v || t("notProvided");
const stages = $$(".stage");
const steps = $$("#stepList li");

/* ───────── Language ───────── */

function applyLang(lang) {
  if (!I18N[lang]) return;
  state.lang = lang;
  document.documentElement.lang = lang;
  document.title = t("pageTitle");
  $$("[data-i18n]").forEach((el) => (el.textContent = t(el.dataset.i18n)));
  $$("[data-i18n-html]").forEach((el) => (el.innerHTML = t(el.dataset.i18nHtml)));
  $$("[data-i18n-ph]").forEach((el) => (el.placeholder = t(el.dataset.i18nPh)));
  $$("[data-i18n-title]").forEach((el) => (el.title = t(el.dataset.i18nTitle)));
  $$(".langsel").forEach((s) => (s.value = lang));
  $$(".langnote").forEach((n) => (n.hidden = true));
  renderDynamic();
}

function onLangChange(e) {
  const v = e.target.value;
  if (v === "other") {
    // Keep the current interface language; explain what is available instead.
    $$(".langnote").forEach((n) => (n.hidden = false));
    $$(".langsel").forEach((s) => (s.value = s.querySelector('option[value="other"]') ? "other" : state.lang));
    return;
  }
  applyLang(v);
}

/* Re-render text that JavaScript generated, so it follows a language switch.
   Textareas the worker may have edited (draft and form) are left untouched. */
function renderDynamic() {
  $("issueOut").textContent = t("issue_" + state.issue);
  $("freqOut").textContent = t("freq_" + $("freq").value);
  $("whenOut").textContent = orNone(val("when"));
  $("evidenceOut").textContent = orNone(val("evidence"));
  $("routeIssue").textContent = t("issue_" + state.issue);
  $("routeTarget").textContent = t("recip_" + state.issue);
  $("partnerStatus").innerHTML = t(state.partnerReady ? "readyHtml" : "previewHtml");
  if (state.sent) $("sentState").innerHTML = t("sentHtml").replace("{dest}", t("dest_" + state.issue));
  if (state.optionsShown) $("nextOptions").innerHTML = t(state.issue === "harassment" ? "optsHarassmentHtml" : "optsOvertimeHtml");
}

/* ───────── Navigation ───────── */

function go(n) {
  if (n === 2 && state.stage < 2) {
    if (!val("story")) return toast(t("t_story"));
    $("summary").value = buildDraft();
  }
  state.stage = n;
  stages.forEach((s, i) => s.classList.toggle("show", i === n));
  steps.forEach((li, i) => {
    li.classList.toggle("active", i === n);
    li.classList.toggle("done", i < n);
    li.querySelector("button").disabled = i >= n; // you can jump back, not ahead
  });
  renderDynamic();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

/* ───────── Issue choice, nickname ───────── */

$$(".choice").forEach((b) =>
  b.addEventListener("click", () => {
    $$(".choice").forEach((x) => {
      x.classList.remove("selected");
      x.setAttribute("aria-checked", "false");
    });
    b.classList.add("selected");
    b.setAttribute("aria-checked", "true");
    state.issue = b.dataset.issue;
  })
);

$("anon").addEventListener("change", () => {
  const nick = $("anon").value === "nick";
  $("nicknameWrap").hidden = !nick;
  if (nick) $("nickname").focus();
});

const workerName = () => ($("anon").value === "nick" && val("nickname")) || t("anonymous");

/* ───────── Drafts ───────── */

function buildDraft() {
  return [
    `${t("d_name")}: ${workerName()}`,
    `${t("d_concern")}: ${t("issue_" + state.issue)}`,
    `${t("d_period")}: ${orNone(val("when"))}`,
    `${t("d_location")}: ${orNone(val("where"))}`,
    `${t("d_frequency")}: ${t("freq_" + $("freq").value)}`,
    "",
    `${t("d_account")}:`,
    val("story"),
    "",
    `${t("d_records")}: ${orNone(val("evidence"))}`,
    "",
    `${t("d_clarify")}:`,
    `• ${t("d_q1")}`,
    `• ${t("d_q2")}`,
    `• ${t("d_q3")}`,
  ].join("\n");
}

function buildForm() {
  const partner = $("partner").selectedOptions[0].textContent;
  const pref = $("anon").value === "nick" ? t("f_prefNick") : t("f_prefAnon");
  // The draft already lists concern, period, place and frequency, so the form adds only
  // the recipient and the worker's preference around it.
  return [
    `${t("f_to")}: ${partner} ${t("f_first")}`,
    `${t("f_pref")}: ${pref}`,
    "",
    $("summary").value,
    "",
    t("f_closing"),
  ].join("\n");
}

/* ───────── Guide chat (scripted, not a live AI) ───────── */

function addBubble(text, who = "bot") {
  const b = document.createElement("div");
  b.className = "bubble " + who;
  // Turn URLs into links without using innerHTML on the text.
  text.split(/(https?:\/\/\S+)/).forEach((part, i) => {
    if (i % 2) {
      const a = document.createElement("a");
      a.href = part;
      a.target = "_blank";
      a.rel = "noreferrer";
      a.textContent = part;
      b.append(a);
    } else b.append(part);
  });
  const c = $("chatbody");
  c.append(b);
  c.scrollTop = c.scrollHeight;
}

const ANSWERS = {
  write: () => t(state.issue === "harassment" ? "a_writeHarassment" : "a_writeOvertime"),
  options: () => t("a_options"),
  note: () => t("a_note"),
  lang: () => t("a_lang"),
};
const QUESTIONS = { write: "q_write", options: "q_options", note: "q_noteFull", lang: "q_langFull" };

// Very small keyword matcher so typed questions can reach the same scripted answers.
const KEYWORDS = {
  write: /write|record|note down|evidence|記録|メモ|証拠|မှတ်/i,
  options: /option|help|where|who|support|route|相談|窓口|どこ|ရွေးချယ်|အကူအညီ/i,
  note: /consultation note|draft|prepare|下書き|準備|မူကြမ်း|ပြင်ဆင်/i,
  lang: /language|interpret|translat|言語|通訳|翻訳|ဘာသာ|စကားပြန်/i,
};

function reply(key) {
  setTimeout(() => addBubble(key ? ANSWERS[key]() : t("a_default")), 300);
}

$$("[data-ask]").forEach((b) =>
  b.addEventListener("click", () => {
    addBubble(t(QUESTIONS[b.dataset.ask]), "user");
    reply(b.dataset.ask);
  })
);

function sendChat() {
  const q = val("chatInput");
  if (!q) return;
  $("chatInput").value = "";
  addBubble(q, "user");
  const order = ["lang", "note", "write", "options"]; // most specific first
  reply(order.find((k) => KEYWORDS[k].test(q)));
}

/* ───────── Review & approval ───────── */

function requestReview() {
  if (!$("sharePartner").checked) return toast(t("t_share"));
  $("finalForm").value = buildForm();
  state.partnerReady = true;
  go(4);
}

function approveForm() {
  if (!$("approveConsent").checked) return toast(t("t_approve"));
  state.sent = true;
  $("sentState").hidden = false;
  renderDynamic();
  toast(t("t_approved"));
}

function cancelAndGuide() {
  state.optionsShown = true;
  $("nextOptions").hidden = false;
  renderDynamic();
  $("nextOptions").scrollIntoView({ behavior: "smooth", block: "center" });
}

function resetDemo() {
  ["when", "where", "story", "evidence", "summary", "finalForm", "nickname", "chatInput"].forEach((id) => ($(id).value = ""));
  ["approveConsent", "sharePartner"].forEach((id) => ($(id).checked = false));
  $("anon").value = "anon";
  $("nicknameWrap").hidden = true;
  $("freq").value = "repeated";
  $("partner").selectedIndex = 0;
  $("sentState").hidden = true;
  $("nextOptions").hidden = true;
  Object.assign(state, { partnerReady: false, sent: false, optionsShown: false });
  $$("#chatbody .bubble").slice(1).forEach((b) => b.remove());
  go(0);
  toast(t("t_cleared"));
}

/* ───────── Small helpers ───────── */

let toastTimer;
function toast(msg) {
  const x = $("toast");
  x.textContent = msg;
  x.classList.add("on");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => x.classList.remove("on"), 2800);
}

/* Leave quickly: replace this page in history and go somewhere neutral. */
function quickExit() {
  window.location.replace("https://www.google.com/search?q=weather");
}
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && e.shiftKey) quickExit();
});

/* ───────── Start ───────── */

$$(".langsel").forEach((s) => s.addEventListener("change", onLangChange));
$$(".steplink").forEach((b) => b.addEventListener("click", () => go(+b.dataset.go)));
$("freq").addEventListener("change", renderDynamic);

const urlLang = new URLSearchParams(location.search).get("lang");
const browserLang = (navigator.language || "en").slice(0, 2);
applyLang(I18N[urlLang] ? urlLang : I18N[browserLang] ? browserLang : "en");
