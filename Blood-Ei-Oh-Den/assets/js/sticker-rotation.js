/* Rotate only the artwork previews; leave LINE STORE badges and links untouched. */
(() => {
  "use strict";
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  if (!("IntersectionObserver" in window)) return;

  const packs = {
    "38649232": { selector: ".sticker-samples img", extra: ["line-blood-main-4.png", "line-blood-main-5.png", "line-blood-main-6.png"] },
    "38730544": { selector: ".sticker-samples img", extra: ["line-blood-sub-4.png", "line-blood-sub-5.png", "line-blood-sub-6.png"] },
    "33347242": { selector: "img", extra: [] }
  };
  const pick = items => items[Math.floor(Math.random() * items.length)];
  const cards = new Map();

  function configure(link) {
    const url = new URL(link.href);
    const product = url.hostname === "store.line.me" && url.pathname.match(/^\/stickershop\/product\/(\d+)(?:\/|$)/);
    const pack = product && packs[product[1]];
    if (!pack) return;
    const images = [...link.querySelectorAll(pack.selector)];
    if (images.length < 2) return;
    const sources = [...new Set(images.map(image => image.src))];
    if (sources.length !== images.length) return;
    const parent = new URL(".", sources[0]);
    const pool = [...sources, ...pack.extra.map(name => new URL(name, parent).href)];
    cards.set(link, { link, images, pool, shown: sources, unusable: new Set(), timer: 0, epoch: 0, visible: false, last: -1, previousPair: "" });
  }

  for (const link of document.querySelectorAll(".sticker-packs > a.sticker-pack, #series-line-stickers a.sticker-preview")) configure(link);

  const canRun = card => card.visible && !document.hidden && !motion.matches;
  function stop(card) {
    clearTimeout(card.timer);
    card.timer = 0;
    card.epoch += 1;
    for (const image of card.images) image.getAnimations?.().filter(a => a.id === "line-sticker-reveal").forEach(a => a.cancel());
  }
  function schedule(card, first = false) {
    if (card.timer || !canRun(card)) return;
    const delay = first ? 620 + Math.random() * 400 : 2850 + Math.random() * 1100;
    card.timer = setTimeout(() => {
      card.timer = 0;
      swap(card).catch(() => { if (!card.timer) schedule(card); });
    }, delay);
  }
  async function preload(src) {
    const adjacent = new Image();
    adjacent.decoding = "async";
    let expiry;
    try {
      const ready = new Promise((resolve, reject) => {
        adjacent.onload = resolve;
        adjacent.onerror = reject;
        expiry = setTimeout(reject, 4000);
      });
      adjacent.src = src;
      await ready;
      if (adjacent.decode) await adjacent.decode();
    } finally {
      clearTimeout(expiry);
    }
  }
  function reveal(frame) {
    if (!frame.animate || motion.matches) return;
    const effect = frame.animate([{ opacity: 0.45, transform: "translateY(2px)" }, { opacity: 1, transform: "none" }], { duration: 260, easing: "ease-out" });
    effect.id = "line-sticker-reveal";
  }
  async function swap(card) {
    if (!canRun(card)) return;
    const epoch = card.epoch;
    const available = card.pool.filter(src => !card.shown.includes(src) && !card.unusable.has(src));
    if (available.length) {
      const positions = card.images.map((_, index) => index).filter(index => index !== card.last);
      const index = pick(positions);
      const src = pick(available);
      try { await preload(src); }
      catch { card.unusable.add(src); schedule(card); return; }
      if (!canRun(card) || epoch !== card.epoch) return;
      card.images[index].src = src;
      card.shown[index] = src;
      card.last = index;
      reveal(card.images[index]);
    } else {
      const pairs = [];
      for (let a = 0; a < card.images.length; a += 1)
        for (let b = a + 1; b < card.images.length; b += 1)
          if (a + ":" + b !== card.previousPair || card.images.length === 2) pairs.push([a, b]);
      const [a, b] = pick(pairs);
      card.previousPair = a + ":" + b;
      [card.shown[a], card.shown[b]] = [card.shown[b], card.shown[a]];
      for (const i of [a, b]) { card.images[i].src = card.shown[i]; reveal(card.images[i]); }
    }
    schedule(card);
  }

  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      const card = cards.get(entry.target);
      card.visible = entry.isIntersecting;
      if (card.visible) schedule(card, true);
      else stop(card);
    }
  }, { threshold: 0.18 });
  for (const link of cards.keys()) observer.observe(link);
  function refresh() {
    for (const card of cards.values()) {
      if (canRun(card)) schedule(card, true);
      else stop(card);
    }
  }
  document.addEventListener("visibilitychange", refresh);
  window.addEventListener("pagehide", () => { for (const card of cards.values()) stop(card); });
  window.addEventListener("pageshow", refresh);
  if (motion.addEventListener) motion.addEventListener("change", refresh);
  else motion.addListener?.(refresh);
})();
