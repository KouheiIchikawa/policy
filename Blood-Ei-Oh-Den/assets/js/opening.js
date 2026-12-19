/* Reveal the illustration first and let the copy follow. */
(() => {
  "use strict";
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  if (motion.matches || !("IntersectionObserver" in window) || !Element.prototype.animate) return;

  const beats = [
    ["#download .release-download", ".promo-scene", ".download-copy h2, .download-status", ".release-x-link, .download-platforms"],
    ["#story", ".story-art .scene", ".section-heading, .body-copy h3", ".body-copy p"],
    ["#movie .cinema", ".movie-frame", ".section-heading, .movie-copy h3", ".movie-copy .text-link"],
    ["#characters .wrap", ".character-panel:not([hidden]) .portrait", ".section-heading, .character-panel:not([hidden]) h3", ".character-panel:not([hidden]) p"],
    ["#line-stickers", ".sticker-samples img", ".sticker-showcase-head h2, .sticker-pack-caption strong", ".sticker-showcase-head p, .sticker-store-logo"],
    ["#series .reading-room > article", ".book-cover img, .series-art img, .sticker-preview img", "h3", "p, .series-links, .store-badge"],
    ["#goods .shop-grid .tile, #goods .goods-grid .tile", ".tile img", "h3", ".tile-body p"],
    ["#extras .extra-tile", "img", ".gallery-label strong", ".gallery-label small"]
  ];
  const map = new Map();
  for (const [q,...levels] of beats) for (const group of document.querySelectorAll(q)) map.set(group,levels);
  const active = new Map();
  let directTarget = null;
  if (location.hash.length > 1) {
    try { directTarget = document.getElementById(decodeURIComponent(location.hash.slice(1))); } catch {}
  }

  function animate(items, kind, delay, cap) {
    for (const [i,node] of [...items].entries()) {
      if (node.closest("[hidden]") || active.has(node)) continue;
      const frames = kind === "art"
        ? [{opacity:.10, translate:"0 12px"},{opacity:1, translate:"none"}]
        : [{opacity:.10, translate:"0 8px"},{opacity:1, translate:"none"}];
      const anim = node.animate(frames, {
        duration: kind === "art" ? 800 : 640,
        delay: delay + Math.min(i,cap)*55,
        fill: "backwards",
        easing: "cubic-bezier(.17,.66,.26,1)"
      });
      active.set(node,anim);
      const clear = () => { if (active.get(node) === anim) active.delete(node); };
      anim.onfinish=clear;
      anim.oncancel=clear;
    }
  }
  const observer = new IntersectionObserver((entries)=>{
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      const group = entry.target;
      observer.unobserve(group);
      if (motion.matches || group.matches(":focus-within")) continue;
      const [art,heading,copy] = map.get(group);
      animate(group.querySelectorAll(art), "art", 0, 4);
      animate(group.querySelectorAll(heading), "text", 230, 3);
      animate(group.querySelectorAll(copy), "text", 380, 3);
    }
  }, {threshold:.11,rootMargin:"0px 0px -4% 0px"});
  for (const group of map.keys()) {
    // Direct links and gallery-return anchors should not require waiting.
    if (directTarget && (group===directTarget || group.contains(directTarget) || directTarget.contains(group))) continue;
    observer.observe(group);
  }
  const settle = () => { for (const anim of [...active.values()]) anim.cancel(); active.clear(); };
  addEventListener("hashchange",settle);
  document.addEventListener("focusin",event=>{
    if ([...active.keys()].some(node=>node===event.target||node.contains(event.target)||event.target.contains(node))) settle();
  });
  motion.addEventListener("change",()=>{ if(motion.matches){settle();observer.disconnect();} });
})();
