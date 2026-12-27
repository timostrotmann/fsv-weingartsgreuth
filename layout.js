// Gemeinsame Navigation und Fußzeile für alle Seiten.
(() => {
  const main = document.querySelector("main");
  const back = main.querySelector("article .back");
  const base = document.currentScript.getAttribute("src").startsWith("../") ? "../" : "";
  const home = main.querySelector("#verein") ? "" : base + "index.html";
  const membership = main.querySelector("#anfrage") ? "#anfrage" : base + "mitglied-werden.html";

  main.insertAdjacentHTML("beforebegin", `
  <svg xmlns="http://www.w3.org/2000/svg" class="icons" aria-hidden="true">
    <symbol id="arrow" viewBox="0 0 24 24"><path d="M3 12h17m-7-7 7 7-7 7"/></symbol>
    <symbol id="person" viewBox="0 0 24 24"><circle cx="9" cy="7" r="4"/><path d="M2 21v-2a5 5 0 0 1 5-5h4a5 5 0 0 1 5 5v2m3-14v6m-3-3h6"/></symbol>
    <symbol id="menu" viewBox="0 0 24 24"><path d="M2 5h20M2 12h20M2 19h20"/></symbol>
    <symbol id="close" viewBox="0 0 24 24"><path d="m5 5 14 14M19 5 5 19"/></symbol>
    <symbol id="mail" viewBox="0 0 24 24"><rect x="2" y="4" width="20" height="16" rx="3"/><path d="m3 6 9 7 9-7"/></symbol>
    <symbol id="pin" viewBox="0 0 24 24"><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.7"/></symbol>
  </svg>
  <a class="skip" href="#inhalt">Zum Inhalt</a>
  <header>
    <div class="wrap bar">
      <a class="brand" href="${home}#start"><img src="${base}assets/wappen-original.svg" width="55" height="62" alt="">FSV Weingartsgreuth</a>
      <nav id="navigation" aria-label="Hauptnavigation">
        <a href="${home}#start">Startseite</a>
        <a href="${home}#aktuelles">Aktuelles</a>
        <a href="${home}#verein">Verein</a>
        <a href="${home}#sponsoren">Sponsoren</a>
        <a href="${home}#kontakt">Kontakt</a>
      </nav>
      <a class="btn join" href="${membership}"><svg><use href="#person"/></svg>Mitglied werden</a>
      <button class="menu" aria-label="Menü öffnen" aria-expanded="false" aria-controls="navigation"><svg><use href="#menu"/></svg></button>
    </div>
  </header>`);

  main.insertAdjacentHTML("afterend", `
  <footer>
    <div class="wrap legal">
      <span>© FSV Weingartsgreuth e.V.</span>
      <a href="${base}impressum.html">Impressum</a>
      <a href="${base}datenschutz.html">Datenschutz</a>
      <a class="circle" href="#start" aria-label="Nach oben"><svg><use href="#arrow"/></svg></a>
    </div>
  </footer>`);

  const nav = document.querySelector("nav");
  const menu = document.querySelector(".menu");
  if (back) {
    const newsLink = nav.querySelector('a[href$="#aktuelles"]');
    newsLink.href = back.href;
    newsLink.setAttribute("aria-current", "location");
  }

  function setMenu(open) {
    nav.classList.toggle("open", open);
    menu.setAttribute("aria-expanded", open);
    menu.setAttribute("aria-label", open ? "Menü schließen" : "Menü öffnen");
    menu.querySelector("use").setAttribute("href", open ? "#close" : "#menu");
  }

  menu.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
  document.addEventListener("click", event => {
    if (!menu.contains(event.target) && nav.classList.contains("open")) setMenu(false);
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && nav.classList.contains("open")) {
      setMenu(false);
      menu.focus();
    }
  });
  document.addEventListener("focusin", event => {
    if (!event.target.closest("header") && nav.classList.contains("open")) setMenu(false);
  });
})();
