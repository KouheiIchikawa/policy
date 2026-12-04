const languageLink = document.querySelector("a.language");
const alternatePage = new URL(languageLink.href);

function updateLanguageLink() {
  alternatePage.hash = window.location.hash;
  languageLink.href = alternatePage.href;
}

updateLanguageLink();
window.addEventListener("hashchange", updateLanguageLink);
window.addEventListener("pageshow", updateLanguageLink);
