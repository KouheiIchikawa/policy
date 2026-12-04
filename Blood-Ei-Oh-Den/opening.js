const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

if (!reducedMotion.matches && "IntersectionObserver" in window && typeof Element.prototype.animate === "function" && !window.location.hash) {
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      observer.unobserve(entry.target);
      if (reducedMotion.matches || entry.target.contains(document.activeElement)) continue;

      entry.target.animate(
        [{ opacity: 0.55, transform: "translateY(12px)" }, { opacity: 1, transform: "none" }],
        { duration: 640, easing: "cubic-bezier(.18,.64,.25,1)" },
      );
    }
  }, { threshold: 0.12 });

  for (const section of document.querySelectorAll("main > .section > .wrap")) {
    observer.observe(section);
  }
}
