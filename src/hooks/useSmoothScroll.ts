export function scrollToSection(id: string) {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    document.getElementById(id)?.scrollIntoView({ behavior: "instant", block: "start" });
    return;
  }
  window.dispatchEvent(new CustomEvent("portfolio:scroll-to", { detail: id }));
}
