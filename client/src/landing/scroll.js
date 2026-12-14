// Shared Lenis smooth-scroll instance + helper for section links.
let lenis = null;

export const setLenis = (l) => (lenis = l);
export const getLenis = () => lenis;

export function scrollToHash(hash, immediate = false) {
  if (hash === "#top" || !hash) {
    if (lenis) lenis.scrollTo(0, { duration: 1.4, immediate });
    else window.scrollTo({ top: 0, behavior: immediate ? "auto" : "smooth" });
    return;
  }
  const el = document.querySelector(hash);
  if (!el) return;
  if (lenis) lenis.scrollTo(el, { offset: -20, duration: 1.4, immediate });
  else el.scrollIntoView({ behavior: immediate ? "auto" : "smooth" });
}
