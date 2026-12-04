const episodes = Array.from(document.querySelectorAll(".dev-episode"));
const episodeLinks = Array.from(document.querySelectorAll(".dev-numbers a"));

function showEpisode(scroll) {
  const selected = episodes.find((episode) => "#" + episode.id === window.location.hash);
  if (!selected && episodes.some((episode) => episode.hidden)) return;

  const current = selected || episodes[0];
  for (const episode of episodes) episode.hidden = episode !== current;
  for (const link of episodeLinks) {
    if (link.hash === "#" + current.id) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  }
  if (scroll && selected) {
    selected.querySelector("h2").focus({ preventScroll: true });
    selected.scrollIntoView({ block: "start", behavior: "instant" });
  }
}

showEpisode(true);
window.addEventListener("hashchange", () => showEpisode(true));
