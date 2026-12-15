"use client";

import type { RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * Pins `ref` for `steps` viewport heights and reports scroll progress in [0, steps].
 *
 * The pin is CSS `position: sticky` inside a tall spacer, not ScrollTrigger's `pin`.
 * ScrollTrigger's pin flips the element to `position: fixed` from JavaScript on each
 * scroll event, which lands a frame or more late on a fast scroll, so a pinned scene
 * briefly sits on top of the section next to it. The browser moves a sticky element
 * in step with the scroll itself, so it can't lag. ScrollTrigger only reads progress.
 */
export function useScrollPin(
  ref: RefObject<HTMLElement | null>,
  steps: number,
  onProgress: (p: number) => void,
) {
  useGSAP(
    () => {
      const el = ref.current;
      if (!el?.parentNode) return;

      const spacer = document.createElement("div");
      spacer.className = "pin-spacer";
      spacer.style.height = `calc(100svh + ${steps * 100}vh)`;
      el.parentNode.insertBefore(spacer, el);
      spacer.appendChild(el);
      el.style.position = "sticky";
      el.style.top = "0";

      const st = ScrollTrigger.create({
        trigger: spacer,
        start: "top top",
        end: "bottom bottom",
        invalidateOnRefresh: true,
        onUpdate: (self) => onProgress(self.progress * steps),
      });
      onProgress(st.progress * steps);

      return () => {
        st.kill();
        el.style.position = "";
        el.style.top = "";
        spacer.parentNode?.insertBefore(el, spacer);
        spacer.remove();
      };
    },
    { scope: ref },
  );
}
