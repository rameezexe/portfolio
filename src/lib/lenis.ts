import type Lenis from "lenis";

// Tiny singleton so the nav can drive the one Lenis instance created by
// <SmoothScroll /> without threading it through React context.
let instance: Lenis | null = null;

export const setLenis = (l: Lenis | null) => {
  instance = l;
};

export const scrollToSection = (id: string) => {
  if (id === "top") {
    if (instance) instance.scrollTo(0);
    else window.scrollTo({ top: 0, behavior: "smooth" });
    return;
  }
  const el = document.getElementById(id);
  if (!el) return;
  if (instance) instance.scrollTo(el, { offset: -64 });
  else el.scrollIntoView({ behavior: "smooth" });
};
