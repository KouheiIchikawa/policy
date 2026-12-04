const compactMenu = window.matchMedia("(max-width: 940px)");
const header = document.querySelector(".site-header");
const menu = document.getElementById("site-navigation");
const toggle = document.querySelector(".menu-toggle");

if (header && menu && toggle) {
  function setMenu(open) {
    toggle.setAttribute("aria-expanded", String(open));
    header.classList.toggle("menu-open", open);
  }

  header.classList.add("menu-enabled");
  toggle.hidden = false;

  toggle.addEventListener("click", () => setMenu(toggle.getAttribute("aria-expanded") !== "true"));
  menu.addEventListener("click", (event) => {
    const link = event.target.closest("a");
    if (!link || !compactMenu.matches) return;
    if (link.hash && link.pathname === window.location.pathname) {
      const section = document.getElementById(link.hash.slice(1));
      if (section) {
        section.tabIndex = -1;
        section.focus({ preventScroll: true });
      }
    }
    setMenu(false);
  });
  header.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && header.classList.contains("menu-open")) {
      setMenu(false);
      toggle.focus();
    }
  });
  document.addEventListener("pointerdown", (event) => {
    if (!header.contains(event.target) && header.classList.contains("menu-open")) setMenu(false);
  });
  compactMenu.addEventListener("change", () => setMenu(false));
}
