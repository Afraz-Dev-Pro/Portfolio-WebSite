export function scrollToSection(id: string) {
  window.dispatchEvent(new CustomEvent("portfolio:scroll-to", { detail: id }));
}
