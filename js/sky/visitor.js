// visitor.js
// Scrolling tilts the view to the horizon

export const scroll = { y: window.scrollY, energy: 0 };

export function onScroll() {
  const dy = window.scrollY - scroll.y;
  scroll.y = window.scrollY;
  scroll.energy = Math.min(2, scroll.energy + Math.abs(dy) / 400);
}

