"use client";

import { useEffect } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Pinned sections add page height after the browser has already jumped to a #link,
 * so the jump lands in the wrong place. Re-scroll to the target after every
 * ScrollTrigger refresh until the visitor scrolls on their own.
 */
export function HashScroll() {
  useEffect(() => {
    const id = decodeURIComponent(location.hash.slice(1));
    if (!id) return;
    let done = false;
    const go = () => {
      if (done) return;
      const el = document.getElementById(id);
      if (el) window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY);
    };
    const stop = () => {
      done = true;
      ScrollTrigger.removeEventListener("refresh", go);
    };
    ScrollTrigger.addEventListener("refresh", go);
    const opts = { once: true, passive: true } as const;
    window.addEventListener("wheel", stop, opts);
    window.addEventListener("touchstart", stop, opts);
    window.addEventListener("keydown", stop, opts);
    requestAnimationFrame(() => ScrollTrigger.refresh());
    const t = window.setTimeout(stop, 6000);
    return () => {
      stop();
      clearTimeout(t);
    };
  }, []);
  return null;
}
