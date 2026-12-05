const gallery = document.querySelector("[data-character-panels]");

if (gallery) {
  const panels = Array.from(gallery.querySelectorAll(".character-panel"));
  const tabs = document.createElement("div");
  tabs.className = "character-tabs";
  tabs.setAttribute("role", "tablist");
  tabs.setAttribute("aria-labelledby", "characters-heading");
  gallery.closest("#characters").querySelector("h2").id = "characters-heading";

  const buttons = panels.map((panel, index) => {
    const tab = document.createElement("button");
    tab.type = "button";
    tab.id = "character-tab-" + index;
    tab.textContent = panel.querySelector("h3").textContent;
    tab.setAttribute("role", "tab");
    panel.id = "character-panel-" + index;
    panel.setAttribute("role", "tabpanel");
    panel.setAttribute("aria-labelledby", tab.id);
    panel.tabIndex = 0;
    tab.setAttribute("aria-controls", panel.id);
    tabs.append(tab);
    return tab;
  });

  function selectCharacter(index, focus) {
    buttons.forEach((tab, current) => {
      const selected = current === index;
      tab.setAttribute("aria-selected", String(selected));
      tab.tabIndex = selected ? 0 : -1;
      panels[current].hidden = !selected;
    });
    if (focus) buttons[index].focus();
  }

  buttons.forEach((tab, index) => {
    tab.addEventListener("click", () => selectCharacter(index, false));
    tab.addEventListener("keydown", (event) => {
      const next = {
        ArrowLeft: (index - 1 + buttons.length) % buttons.length,
        ArrowRight: (index + 1) % buttons.length,
        Home: 0,
        End: buttons.length - 1,
      }[event.key];
      if (next === undefined) return;
      event.preventDefault();
      selectCharacter(next, true);
    });
  });

  gallery.before(tabs);
  gallery.classList.add("character-gallery");
  selectCharacter(0, false);
}

const promoScene = document.querySelector(".promo-scene");

if (promoScene && "IntersectionObserver" in window) {
  const entrance = new IntersectionObserver(([entry], observer) => {
    if (!entry.isIntersecting) return;
    promoScene.classList.add("promo-arrived");
    observer.disconnect();
  }, { threshold: 0.3 });

  entrance.observe(promoScene);
}
