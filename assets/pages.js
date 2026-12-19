/* Haisai — partners.html, resources.html, contact.html.
   Renders the listings from assets/data.js and re-renders them when the language changes. */

const KIND_CLASS = { ngo: "free", union: "free", probono: "free", paid: "paid" };

function partnerCard(p) {
  const L = HAISAI.lang;
  return `
    <article class="pcard">
      <div class="rhead">
        <h3>${p.name}</h3>
        <span class="badge ${KIND_CLASS[p.kind]}">${t("kind_" + p.kind)}</span>
      </div>
      ${p.joke ? `<div class="joke">🎬 ${t("jokeRef")}: ${pick(p.joke, L)}</div>` : ""}
      <p>${pick(p.desc, L)}</p>
      <div class="rrow"><small>${t("cost")}</small><span>${pick(p.cost, L)}</span></div>
      <div class="rrow"><small>${t("langs")}</small><span>${p.langs}</span></div>
      <button class="btn secondary small" type="button" data-demo>${t("contactDemo")}</button>
    </article>`;
}

function renderPage() {
  const page = document.body.dataset.page;
  if (page === "partners") {
    $("partnersFree").innerHTML = PARTNERS.filter((p) => p.kind !== "paid").map(partnerCard).join("");
    $("partnersPaid").innerHTML = PARTNERS.filter((p) => p.kind === "paid").map(partnerCard).join("");
  }
  if (page === "resources") {
    $("rChecked").innerHTML = fill(t("rCheckedHtml"), { date: CHECKED });
    $("resEmergency").innerHTML = RESOURCES.emergency.map(resourceCard).join("");
    $("resLabour").innerHTML = RESOURCES.labour.map(resourceCard).join("");
    $("resLaw").innerHTML = RESOURCES.law.map(resourceCard).join("");
  }
}

document.addEventListener("click", (e) => e.target.closest("[data-demo]") && toast(t("t_demo")));
HAISAI.hooks.push(renderPage);
startPage();
