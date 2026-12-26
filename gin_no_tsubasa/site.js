import data from './locales.json'
import playJa from '../common/Google_Play_Badge_JA.svg'
import playEn from '../common/Google_Play_Badge_EN.png'

const preference = 'silver-wings-web-language'
function apply(language) {
  const lang = language === 'en' ? 'en' : 'ja'
  const words = data[lang]
  document.documentElement.lang = lang
  document.querySelectorAll('[data-i18n]').forEach(el => {
    el.textContent = words[el.dataset.i18n] || ''
  })
  document.querySelectorAll('[data-language]').forEach(el => {
    el.setAttribute('aria-pressed', String(el.dataset.language === lang))
  })
  document.querySelectorAll('a[data-local]').forEach(el => {
    el.href = el.dataset.local + '#' + lang
  })
  document.querySelectorAll('a[data-store]').forEach(el => {
    const url = new URL(el.href)
    const apple = el.dataset.store === 'apple'
    url.searchParams.set(apple ? 'l' : 'hl', lang)
    el.href = url.toString()
    if (!apple) el.querySelector('img').src = lang === 'en' ? playEn : playJa
  })
  const page = document.body.dataset.page
  document.title = words.app + ' | ' + (page === 'privacy' ? words.privacy : page === 'delete' ? words.delete : words.home)
  try { localStorage.setItem(preference, lang) } catch {}
}

let saved = 'ja'
try { saved = localStorage.getItem(preference) || saved } catch {}
const hashLanguage = () => ['#ja', '#en'].includes(location.hash) ? location.hash.slice(1) : null
apply(hashLanguage() || saved)
document.querySelectorAll('[data-language]').forEach(el => {
  el.addEventListener('click', () => {
    history.replaceState(null, '', '#' + el.dataset.language)
    apply(el.dataset.language)
  })
})
window.addEventListener('hashchange', () => {
  if (hashLanguage()) apply(hashLanguage())
})
