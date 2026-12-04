/** Stops the page behind an open drawer or dialog from scrolling. */
export function lockScroll(locked: boolean) {
  document.documentElement.style.overflow = locked ? "hidden" : "";
}
