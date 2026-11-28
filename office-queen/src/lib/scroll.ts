import { useEffect, useRef, type RefObject } from "react";
import Lenis from "lenis";

/**
 * One shared animation loop drives every scroll effect on the site.
 * Elements register themselves; on scroll we write a CSS variable `--p`
 * (0 → 1 progress through the element) and let CSS do the rest. React
 * never re-renders during scroll, which keeps it smooth on phones.
 */
type Entry = { el: HTMLElement; mode: "through" | "pin" };
const entries = new Set<Entry>();
let ticking = false;

export const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function update() {
  ticking = false;
  const vh = window.innerHeight;
  for (const { el, mode } of entries) {
    const r = el.getBoundingClientRect();
    let p: number;
    if (mode === "pin") {
      // 0 when the section's top hits the top of the viewport, 1 when its bottom reaches the bottom.
      const span = r.height - vh;
      p = span > 0 ? -r.top / span : r.top < 0 ? 1 : 0;
    } else {
      // 0 when the element enters at the bottom, 1 when it leaves at the top.
      p = (vh - r.top) / (vh + r.height);
    }
    p = Math.min(1, Math.max(0, p));
    el.style.setProperty("--p", p.toFixed(4));
  }
}
function request() {
  if (!ticking) {
    ticking = true;
    requestAnimationFrame(update);
  }
}
if (typeof window !== "undefined") {
  window.addEventListener("scroll", request, { passive: true });
  window.addEventListener("resize", request);
}

export function useScrollProgress<T extends HTMLElement>(mode: Entry["mode"] = "through"): RefObject<T> {
  const ref = useRef<T>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const entry = { el, mode };
    entries.add(entry);
    request();
    return () => {
      entries.delete(entry);
    };
  }, [mode]);
  return ref;
}

/** Adds `is-in` to an element once it scrolls into view. */
export function useReveal<T extends HTMLElement>(threshold = 0.2): RefObject<T> {
  const ref = useRef<T>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          el.classList.add("is-in");
          io.disconnect();
        }
      },
      { threshold, rootMargin: "0px 0px -8% 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);
  return ref;
}

let lenis: Lenis | null = null;
export function startSmoothScroll() {
  if (lenis || prefersReducedMotion()) return;
  // Native scrolling is already excellent on touch devices.
  if (window.matchMedia("(pointer: coarse)").matches) return;
  lenis = new Lenis({ lerp: 0.09, wheelMultiplier: 0.95 });
  const raf = (t: number) => {
    lenis?.raf(t);
    requestAnimationFrame(raf);
  };
  requestAnimationFrame(raf);
}
export function scrollToTop() {
  if (lenis) lenis.scrollTo(0, { immediate: true });
  else window.scrollTo(0, 0);
  request();
}
export const refreshScroll = request;
