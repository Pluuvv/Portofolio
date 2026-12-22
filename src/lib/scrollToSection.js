// Scrolls to a section even when it has not mounted yet. Lazy sections listen
// for the reveal event (see LazySection in App.jsx), mount, then the rAF loop
// scrolls as soon as the target element exists.
const REVEAL_EVENT = "portfolio:reveal-section";

export function scrollToSection(id) {
  const prefersReducedMotion = () =>
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const tryScroll = () => {
    const el = document.getElementById(id);
    if (!el) return false;
    el.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth" });
    return true;
  };

  if (tryScroll()) return;

  window.dispatchEvent(new CustomEvent(REVEAL_EVENT, { detail: id }));
  const start = performance.now();
  const tick = () => {
    if (tryScroll()) return;
    if (performance.now() - start < 4000) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}
