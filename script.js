const links = [...document.querySelectorAll("nav a")];
const sections = links.map(link => document.querySelector(link.hash));

function highlightSection() {
  const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 3;
  const requested = links.findIndex(link => link.hash === location.hash);
  const atTop = sections.findLastIndex(section => section.getBoundingClientRect().top <= 116);
  const targetVisible = requested >= 0 &&
    sections[requested].getBoundingClientRect().top >= document.querySelector("header").offsetHeight - 3;
  const index = atEnd ? (targetVisible ? requested : sections.length - 1) : atTop;
  links.forEach((link, i) => {
    if (i === index) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  });
}
window.addEventListener("scroll", highlightSection, {passive:true});
window.addEventListener("resize", highlightSection);
window.addEventListener("hashchange", highlightSection);
highlightSection();

const more = document.querySelector("#mehr");
const filter = document.querySelector("#beitragsfilter");
const statusText = document.querySelector("#filter-status");
const entries = document.querySelector("#beitraege");
const limit = 3;

function renderList(expanded) {
  let count = 0;
  for (const entry of entries.children) {
    const matches = filter.value === "alle" || entry.dataset.type === filter.value;
    if (matches) count++;
    entry.hidden = !matches || (!expanded && count > limit);
  }
  const shown = expanded ? count : Math.min(count, limit);
  statusText.classList.toggle("empty", count === 0);
  statusText.textContent = count ? `${shown} von ${count} Beiträgen angezeigt.` : "Keine passenden Beiträge vorhanden.";
  more.hidden = count <= limit;
  more.setAttribute("aria-expanded", expanded);
  more.querySelector("span").textContent = expanded ? "Weniger anzeigen" : "Mehr anzeigen";
  highlightSection();
}

function restoreList() {
  const from = location.hash;
  filter.value = history.state?.filter || (from === "#meldungen" ? "meldung" :
    from === "#rueckblicke" ? "veranstaltung" : "alle");
  renderList(["#rueckblicke", "#meldungen", "#mehr-beitraege"].includes(from));
}

function changeList(expanded) {
  history.replaceState({filter:filter.value}, "", expanded ? "#mehr-beitraege" : "#aktuelles");
  renderList(expanded);
}

restoreList();
window.addEventListener("popstate", restoreList);
filter.addEventListener("change", () => changeList(false));
more.addEventListener("click", () => {
  const expand = more.getAttribute("aria-expanded") === "false";
  changeList(expand);
  if (!expand) more.scrollIntoView({block:"nearest"});
});
