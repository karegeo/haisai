/* Haisai — shared by every page: header, footer, language, quick exit, toast.
   Each page has <div id="site-header"></div> and <div id="site-footer"></div>
   and sets <body data-page="home|partners|resources|privacy|contact">. */

const HAISAI = { lang: "en-simple", hooks: [] };
/* Simple English is the default; it is left out of links and the address bar. */
const DEFAULT_LANG = "en-simple";
const FURI_VERSION = 15;
const REPO_URL = "https://github.com/karegeo/haisai";

const $ = (id) => document.getElementById(id);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
/* Text for a key in a language, falling back to its base language and then to English. */
const tr = (lang, key) => I18N[lang]?.[key] ?? I18N[baseLang(lang)]?.[key] ?? I18N.en[key] ?? key;
const t = (key) => tr(HAISAI.lang, key);
const fill = (str, vars) => str.replace(/\{(\w+)\}/g, (_, k) => vars[k] ?? "");
const telHref = (phone) => "tel:" + phone.replace(/[^\d+]/g, "");

/* ───────── Header & footer ───────── */

const BRANDMARK =
  '<svg class="brandmark" viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="11" fill="#f3c9a8"/><path d="M6 40c6.5 0 6.5-4 13-4s6.5 4 13 4 6.5-4 13-4 6.5 4 13 4" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/></svg>';

const NAV = [
  ["home", "index.html", "nav_home"],
  ["partners", "partners.html", "nav_partners"],
  ["resources", "resources.html", "nav_resources"],
  ["privacy", "privacy.html", "nav_privacy"],
  ["contact", "contact.html", "nav_contact"],
];

function renderChrome() {
  const page = document.body.dataset.page;
  const navLinks = NAV.map(
    ([id, href, key]) =>
      `<a href="${href}" data-keep-lang data-i18n="${key}"${id === page ? ' aria-current="page"' : ""}></a>`
  ).join("");

  $("site-header").outerHTML = `
    <a class="skip" href="#main" data-i18n="skip"></a>
    <div class="demobar" role="note"><span class="demotag">DEMO</span> <span data-i18n="demoBanner"></span></div>
    <header class="top">
      <a class="brand" href="index.html" data-keep-lang>
        ${BRANDMARK}<span class="brandname">Haisai</span><span class="brandsub" data-i18n="brandsub"></span>
      </a>
      <nav class="nav" aria-label="Main">${navLinks}</nav>
      <div class="topright">
        <label class="langpick"><span class="sr" data-i18n="langLabel"></span>
          <select class="langsel">
            <option value="en">English</option><option value="en-simple">Simple English</option><option value="ja">日本語</option><option value="ja-furi">日本語（ふりがな）</option><option value="ja-easy">やさしい日本語</option><option value="my">မြန်မာ</option>
          </select>
        </label>
        <button class="exit" type="button" data-i18n="exit" data-i18n-title="exitTitle"></button>
      </div>
    </header>`;

  const GH = '<svg viewBox="0 0 16 16" aria-hidden="true"><path fill="currentColor" d="M8 0a8 8 0 0 0-2.53 15.59c.4.07.55-.17.55-.38v-1.33c-2.23.48-2.7-1.07-2.7-1.07-.36-.93-.89-1.17-.89-1.17-.73-.5.05-.49.05-.49.8.06 1.23.83 1.23.83.72 1.22 1.87.87 2.33.66.07-.52.28-.87.5-1.07-1.78-.2-3.65-.89-3.65-3.95 0-.87.31-1.59.83-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82a7.6 7.6 0 0 1 4 0c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.28.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48v2.2c0 .21.15.46.55.38A8 8 0 0 0 8 0Z"/></svg>';
  const link = (href, key, ext) =>
    ext
      ? `<a href="${href}" target="_blank" rel="noreferrer" data-i18n="${key}"></a>`
      : `<a href="${href}" data-keep-lang data-i18n="${key}"></a>`;

  $("site-footer").outerHTML = `
    <section class="precta" aria-labelledby="ctaH">
      <div class="precta-in">
        <div class="precta-text">
          <h2 id="ctaH" data-i18n="ctaH"></h2>
          <p data-i18n="ctaP"></p>
        </div>
        <div class="precta-btns">
          <a class="btn big light" href="index.html#start" data-keep-lang data-i18n="heroStart"></a>
          <a class="ctalink" href="resources.html" data-keep-lang data-i18n="ctaPerson"></a>
        </div>
      </div>
    </section>
    <footer class="site-footer">
      <div class="fwrap">
        <div class="fcol fabout">
          <div class="brand">${BRANDMARK}<span class="brandname">Haisai</span><span class="demotag">DEMO</span></div>
          <p class="ftag" data-i18n="footerAbout"></p>
          <p class="fmuted" data-i18n="footerAI"></p>
          <p class="fpriv"><a href="privacy.html" data-keep-lang data-i18n="footerPrivacy"></a></p>
          <div class="social">
            <a href="${REPO_URL}" target="_blank" rel="noreferrer" aria-label="GitHub">${GH}</a>
          </div>
        </div>
        <div class="fcol">
          <h4 data-i18n="fUse"></h4>
          ${link("index.html#start", "fStart")}
          ${link("partners.html", "nav_partners")}
          ${link("resources.html", "nav_resources")}
        </div>
        <div class="fcol">
          <h4 data-i18n="fTrust"></h4>
          ${link("privacy.html", "nav_privacy")}
          ${link("index.html#dont", "fDont")}
          ${link(REPO_URL, "footerSource", true)}
          ${link(REPO_URL + "/issues", "fIssue", true)}
        </div>
        <div class="fcol">
          <h4 data-i18n="footerEmergency"></h4>
          <p data-i18n-html="footerEmergencyHtml"></p>
          <p>TELL Lifeline<br><a href="tel:0357740992">03-5774-0992</a></p>
          <p><span data-i18n="fHotline"></span><br><a href="tel:0120531401">0120-531-401</a> · <a href="tel:0120531407">0120-531-407</a></p>
        </div>
        <div class="fcol">
          <h4 data-i18n="fContact"></h4>
          <p class="fmuted"><span data-i18n="cAddr"></span> <em data-i18n="fFictional"></em></p>
          ${link("contact.html", "nav_contact")}
        </div>
      </div>
      <div class="fbottom">
        <span>© 2026 Team Haisai · <span data-i18n="subDemo"></span></span>
        <nav class="flegal">
          ${link("privacy.html", "nav_privacy")}
          ${link("contact.html", "nav_contact")}
        </nav>
        <label class="langpick"><span class="sr" data-i18n="langLabel"></span>
          <select class="langsel">
            <option value="en">English</option><option value="en-simple">Simple English</option><option value="ja">日本語</option><option value="ja-furi">日本語（ふりがな）</option><option value="ja-easy">やさしい日本語</option><option value="my">မြန်မာ</option>
          </select>
        </label>
      </div>
    </footer>`;

  $$(".exit").forEach((b) => b.addEventListener("click", quickExit));
  $$("[data-keep-lang]").forEach((a) => (a.dataset.base = a.getAttribute("href")));
}

/* ───────── Language ───────── */

function applyLang(lang) {
  if (!I18N[lang]) return;
  HAISAI.lang = lang;
  document.documentElement.lang = baseLang(lang);
  document.documentElement.dataset.plain = lang in BASE_LANG ? lang : "";
  document.title = `${t("pageTitle_" + document.body.dataset.page)} ${t("titleSuffix")}`;
  $$("[data-i18n]").forEach((el) => (el.textContent = t(el.dataset.i18n)));
  $$("[data-i18n-html]").forEach((el) => (el.innerHTML = t(el.dataset.i18nHtml)));
  $$("[data-i18n-ph]").forEach((el) => (el.placeholder = t(el.dataset.i18nPh)));
  $$("[data-i18n-title]").forEach((el) => (el.title = t(el.dataset.i18nTitle)));
  // A menu without this exact language (the chat-language menu) shows its base language.
  $$(".langsel").forEach((s) => (s.value = s.querySelector(`option[value="${lang}"]`) ? lang : baseLang(lang)));
  $$(".langnote").forEach((n) => (n.hidden = true));
  // Carry the language across pages in the URL (nothing is stored on the device).
  $$("[data-keep-lang]").forEach((a) => {
    a.dataset.base ||= a.getAttribute("href");
    const [path, hash] = a.dataset.base.split("#");
    const q = new URLSearchParams();
    if (lang !== DEFAULT_LANG) q.set("lang", lang);
    a.href = path + (q.toString() ? "?" + q : "") + (hash ? "#" + hash : "");
  });
  const url = new URL(location.href);
  lang === DEFAULT_LANG ? url.searchParams.delete("lang") : url.searchParams.set("lang", lang);
  history.replaceState(null, "", url);
  HAISAI.hooks.forEach((fn) => fn(lang));
  setFurigana(FURI_LANGS.has(lang));
}

/* ───────── Furigana ─────────
   日本語（ふりがな） and やさしい日本語 show readings above kanji. The readings are made in
   advance by tools/furigana.py (assets/furigana.js, loaded only when needed). Text that is
   not known in advance gets readings word by word. Form fields and the record are left alone. */

const FURI_LANGS = new Set(["ja-furi", "ja-easy"]);
const FURI_SKIP = "script,style,textarea,input,select,option,ruby,rt,#recordJa,[data-nofuri]";
const HAS_KANJI = /[\u3400-\u4dbf\u4e00-\u9fff々〆ヶ]/;
let furiOn = false, furiWords = null;
const furiObserver = new MutationObserver((muts) => {
  if (!furiOn || !window.FURIGANA) return;
  for (const m of muts)
    for (const n of m.addedNodes) {
      if (!n.isConnected) continue;
      if (n.nodeType === 3) furiText(n);
      else if (n.nodeType === 1) furiTree(n);
    }
});

function furiText(node) {
  const s = node.data;
  if (!HAS_KANJI.test(s) || !node.parentElement || node.parentElement.closest(FURI_SKIP)) return;
  const core = s.trim();
  const esc = core.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const html = FURIGANA.frags[core] ?? esc.replace(furiWords, (w) => FURIGANA.words[w]);
  if (!html.includes("<ruby")) return;
  const tpl = document.createElement("template");
  tpl.innerHTML = html;
  const at = s.indexOf(core);
  node.replaceWith(s.slice(0, at), tpl.content, s.slice(at + core.length));
}

function furiTree(root) {
  if (root.closest && root.closest(FURI_SKIP)) return;
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  const nodes = [];
  while (walker.nextNode()) nodes.push(walker.currentNode);
  nodes.forEach(furiText);
}

function setFurigana(on) {
  furiOn = on;
  document.documentElement.classList.toggle("furi", on);
  if (!on) {
    $$("ruby.fu").forEach((r) => r.replaceWith(r.firstChild.data));
    document.body.normalize();
    return;
  }
  const run = () => {
    if (!furiOn) return;
    furiWords ||= new RegExp(Object.keys(FURIGANA.words).sort((a, b) => b.length - a.length).join("|"), "g");
    furiTree(document.body);
    furiObserver.observe(document.body, { childList: true, subtree: true });
  };
  if (window.FURIGANA) return run();
  const sc = document.createElement("script");
  sc.src = "assets/furigana.js?v=" + FURI_VERSION;
  sc.onload = run;
  document.head.append(sc);
}

function onLangChange(e) {
  if (e.target.value === "other") {
    // Keep the current language and explain what is available instead.
    $$(".langnote").forEach((n) => (n.hidden = false));
    $$(".langsel").forEach((s) => (s.value = s.querySelector('option[value="other"]') ? "other" : HAISAI.lang));
    return;
  }
  applyLang(e.target.value);
}

/* ───────── Resource cards (used on resources.html and in step 4) ───────── */

function resourceCard(r) {
  const L = HAISAI.lang;
  const phones = r.phones
    ? r.phones.map((p) => `<span class="phone"><small>${pick(p.label, L)}</small> <a href="${telHref(p.phone)}">${p.phone}</a></span>`).join("")
    : r.phone
    ? `<span class="phone"><a href="${telHref(r.phone)}">${r.phone}</a></span>`
    : "";
  const row = (label, val) => (val ? `<div class="rrow"><small>${t(label)}</small><span>${val}</span></div>` : "");
  return `
    <article class="rcard">
      <div class="rhead"><h3>${pick(r.name, L)}</h3><span class="badge real">${t("rReal")}</span></div>
      ${phones ? `<div class="phones">${phones}</div>` : ""}
      <p>${pick(r.desc, L)}</p>
      ${row("rLangs", pick(r.langs, L))}
      ${row("rHours", pick(r.hours, L))}
      ${row("rAddress", pick(r.address, L))}
      ${r.url ? `<a class="rlink" href="${r.url}" target="_blank" rel="noreferrer">${t("rOfficial")}</a>` : ""}
    </article>`;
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

/* ───────── Start ───────── */

function startPage() {
  renderChrome();
  if (!$("toast")) document.body.insertAdjacentHTML("beforeend", '<div class="toast" id="toast" role="status" aria-live="polite"></div>');
  document.addEventListener("keydown", (e) => e.key === "Escape" && e.shiftKey && quickExit());
  $$(".langsel").forEach((s) => s.addEventListener("change", onLangChange));
  const urlLang = new URLSearchParams(location.search).get("lang");
  // Japanese and Burmese browsers open in their language; everyone else gets Simple English.
  const browserLang = (navigator.language || "").slice(0, 2);
  applyLang(I18N[urlLang] ? urlLang : browserLang === "ja" || browserLang === "my" ? browserLang : DEFAULT_LANG);
}
