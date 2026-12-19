/* Haisai demo logic — client-side only. Nothing is sent or stored.
   Stage navigation: go(n). Guide replies: ask(q). */

let current = 0,
  issue = "Overtime & overwork";
const stages = [...document.querySelectorAll(".stage")],
  items = [...document.querySelectorAll("#stepList li")];
document.querySelectorAll(".choice").forEach(
  (b) =>
    (b.onclick = () => {
      document.querySelectorAll(".choice").forEach((x) => x.classList.remove("selected"));
      b.classList.add("selected");
      issue = b.dataset.issue;
    }),
);
function go(n) {
  if (n === 2) {
    let s = document.getElementById("story").value.trim();
    if (!s) {
      toast("Add a short description, or enter “Prefer not to say.”");
      return;
    }
    document.getElementById("issueOut").textContent = issue;
    document.getElementById("freqOut").textContent = document.getElementById("freq").value;
    document.getElementById("whenOut").textContent =
      document.getElementById("when").value || "Not provided";
    document.getElementById("evidenceOut").textContent =
      document.getElementById("evidence").value || "Not provided";
    document.getElementById("summary").value =
      `Concern: ${issue}\nTime period: ${document.getElementById("when").value || "Not provided"}\nLocation: ${document.getElementById("where").value || "Not provided"}\nFrequency: ${document.getElementById("freq").value}\n\nWorker’s account (please review):\n${s}\n\nRecords the worker may have: ${document.getElementById("evidence").value || "Not provided"}\n\nQuestions / details to clarify:\n• What dates and times can be confirmed?\n• What information is still uncertain?\n• What support route does the worker prefer?`;
  }
  current = n;
  stages.forEach((x, i) => x.classList.toggle("show", i === n));
  items.forEach((x, i) => {
    x.classList.toggle("active", i === n);
    x.classList.toggle("done", i < n);
  });
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function addBubble(text, who = "bot") {
  let b = document.createElement("div");
  b.className = "bubble " + who;
  b.textContent = text;
  let c = document.getElementById("chatbody");
  c.appendChild(b);
  c.scrollTop = c.scrollHeight;
}

function ask(q) {
  addBubble(q, "user");
  let harassment = issue.toLowerCase().includes("harass");
  let answer = "";
  if (q.includes("write down"))
    answer = harassment
      ? "For each incident, note the approximate date/time, place, what was said or done in your own words, whether it happened before, anyone who witnessed it (only if safe to record), impact, and any messages or notes you already have. Keep facts separate from your interpretation."
      : "For each workday, note scheduled and actual start/end times, breaks, days off, how hours were recorded, and whether overtime pay is a concern. Existing schedules, clock records, payslips, and messages may help you explain the timeline.";
  else if (q.includes("support options"))
    answer =
      "Common routes include a general labor consultation service, a labor authority consultation, a qualified lawyer, or an independent support organization. Which route fits depends on the details. You can first ask a public consultation service what options apply. See the official MHLW foreign-worker consultation directory: https://www.check-roudou.mhlw.go.jp/soudan/foreigner_eng.html";
  else if (q.includes("consultation note"))
    answer =
      "I can prepare a draft with: (1) what happened and when, (2) what records you may have, (3) what is still unclear, and (4) what you want to ask. Share a short account below, then select “Prepare my case.” Review and edit everything before sharing.";
  else if (q.includes("Language"))
    answer =
      "You can ask a support provider which languages and interpreter arrangements are available before sharing details. MHLW lists foreign-language worker consultation channels here: https://www.check-roudou.mhlw.go.jp/soudan/foreigner_eng.html. Availability and hours can change, so confirm on the official page.";
  else
    answer =
      "I can help organize your account and explain general routes. I cannot tell you whether your employer broke the law or recommend a legal strategy for your specific case. Try one of the prompts, or describe the event below and I can help prepare a factual draft.";
  setTimeout(() => addBubble(answer), 250);
}

function sendChat() {
  let i = document.getElementById("chatInput"),
    q = i.value.trim();
  if (!q) return;
  i.value = "";
  ask(q);
}
function requestReview() {
  if (!document.getElementById("sharePartner").checked) {
    toast("Choose whether to share with the support partner first.");
    return;
  }
  let target = document.getElementById("partner").value;
  document.getElementById("routeIssue").textContent = issue;
  document.getElementById("routeTarget").textContent = issue.toLowerCase().includes("harass")
    ? "General labor consultation / harassment support"
    : "Labor standards consultation (hours and wages)";
  document.getElementById("finalForm").value =
    `To: ${target} (first review only)\nIssue: ${issue}\nWorker preference: anonymous initial consultation\nApproximate period: ${document.getElementById("when").value || "Not provided"}\nWorkplace/location: ${document.getElementById("where").value || "Not provided"}\nFrequency: ${document.getElementById("freq").value}\n\nWorker’s account (review and edit):\n${document.getElementById("summary").value}\n\nPlease help me understand the appropriate consultation route, language support, and what information is needed. Do not contact my employer without my separate informed approval.`;
  document.getElementById("partnerStatus").innerHTML =
    "<strong>Ready for partner review.</strong> In the real service, the named group would review this draft with you. This demo stores it only in this page; nothing was transmitted.";
  go(4);
}

function approveForm() {
  if (!document.getElementById("approveConsent").checked) {
    toast("Review the final form and check approval before proceeding.");
    return;
  }
  let dest = document.getElementById("routeIssue").textContent.toLowerCase().includes("harass")
    ? "MHLW General Labor Consultation Corner / local labor bureau"
    : "Labor Standards Inspection Office consultation / Working Conditions Hotline";
  let el = document.getElementById("sentState");
  el.style.display = "block";
  el.innerHTML = `<strong>Demo submission preview complete.</strong> In a live product, this would be sent only through a verified official channel after partner validation. No actual transmission occurred here. Proposed channel: ${dest}. The authority, not the AI, determines what action is appropriate.`;
  toast("Approval recorded in demo. No information was transmitted.");
}

function cancelAndGuide() {
  let el = document.getElementById("nextOptions");
  el.style.display = "block";
  if (issue.toLowerCase().includes("harass"))
    el.innerHTML =
      '<strong>You can pause and seek information first.</strong><br>• Contact a General Labor Consultation Corner or local labor bureau; multilingual consultation information is available.<br>• Keep a private incident log: dates, words/actions, witnesses if safe, and records.<br>• MHLW guidance says employers must take measures concerning power harassment and prohibits disadvantageous treatment for consultation.<br><a href="https://www.mhlw.go.jp/general/seido/chihou/kaiketu/soudan.html" target="_blank" rel="noreferrer">Official multilingual labor consultation information</a> · <a href="https://www.no-harassment.mhlw.go.jp/foreign_workers/foreign_workers_en/1power/" target="_blank" rel="noreferrer">MHLW power-harassment guidance</a>';
  else
    el.innerHTML =
      '<strong>You can pause and seek information first.</strong><br>• Keep your own record of start/end times, breaks, days off, clock records, payslips, and messages.<br>• For advice about working conditions, use a foreign-language worker consultation service or Working Conditions Hotline.<br>• Anonymous information to labor standards authorities is possible in some channels, but an anonymous tip may not secure an individual remedy or follow-up. Ask the office which route fits your goal.<br><a href="https://www.check-roudou.mhlw.go.jp/soudan/foreigner_eng.html" target="_blank" rel="noreferrer">MHLW foreign-worker consultation directory</a> · <a href="https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/koyou_roudou/roudoukijun/kijyungaiyou/kijyungaiyou06.html" target="_blank" rel="noreferrer">MHLW labor standards consultation channels</a> · <a href="https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/koyou_roudou/roudoukijun/mail_madoguchi.html" target="_blank" rel="noreferrer">Labor-standards information email channel</a>';
  el.scrollIntoView({ behavior: "smooth", block: "center" });
}
function toast(t) {
  let x = document.getElementById("toast");
  x.textContent = t;
  x.classList.add("on");
  setTimeout(() => x.classList.remove("on"), 2600);
}

function resetDemo() {
  ["when", "where", "story", "evidence", "summary"].forEach(
    (id) => (document.getElementById(id).value = ""),
  );
  document.getElementById("approveConsent").checked = false;
  document.getElementById("sharePartner").checked = false;
  go(0);
  toast("Demo data cleared.");
}

/* Leave quickly: replace this page in history and go somewhere neutral. */
function quickExit() {
  window.location.replace("https://www.google.com/search?q=weather");
}
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && e.shiftKey) quickExit();
});
