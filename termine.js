// Maßgeblich ist der Kalendertag in Weingartsgreuth.
const localDate = new Intl.DateTimeFormat("sv-SE", {timeZone:"Europe/Berlin"});

function sortNewestFirst(list) {
  const rows = [...list.children];
  rows.sort((a, b) => Date.parse(b.querySelector("time").dateTime) - Date.parse(a.querySelector("time").dateTime));
  rows.forEach((row, index) => {
    if (list.children[index] !== row) list.insertBefore(row, list.children[index]);
  });
}

function updateEvents() {
  const today = localDate.format(new Date());
  const entries = document.querySelector("#beitraege");
  if (entries) {
    sortNewestFirst(entries);
  }

  const eventDate = document.querySelector("[data-event-date]");
  if (eventDate) {
    const ended = eventDate.dateTime.slice(0, 10) < today;
    document.querySelectorAll("[data-upcoming]").forEach(node => node.hidden = ended);
  }
}
updateEvents();
window.addEventListener("hashchange", updateEvents);
window.setInterval(updateEvents, 60000);
document.addEventListener("visibilitychange", () => {
  if (!document.hidden) updateEvents();
});
