"use client";
import { animate } from "framer-motion";

/**
 * Smooth-scrolls to an element, honouring its CSS scroll-margin-top.
 * Works for the page and for content inside a modal scroller.
 */
export function smoothScrollTo(el: HTMLElement | null) {
  if (!el) return;
  const offset = parseFloat(getComputedStyle(el).scrollMarginTop) || 0;
  const scroller = el.closest<HTMLElement>("[data-modal-scroll]");
  const from = scroller ? scroller.scrollTop : window.scrollY;
  const delta = el.getBoundingClientRect().top - (scroller ? scroller.getBoundingClientRect().top : 0) - offset;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  animate(from, from + delta, {
    duration: reduce ? 0 : 0.45,
    ease: [0.25, 0.1, 0.25, 1],
    onUpdate: (v) => (scroller ? (scroller.scrollTop = v) : window.scrollTo(0, v)),
  });
}
