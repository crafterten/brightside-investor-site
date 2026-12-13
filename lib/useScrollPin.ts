"use client";

import type { RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/** Pins `ref` for `steps` viewport heights and reports scroll progress in [0, steps]. */
export function useScrollPin(
  ref: RefObject<HTMLElement | null>,
  steps: number,
  onProgress: (p: number) => void,
) {
  useGSAP(
    () => {
      ScrollTrigger.create({
        trigger: ref.current,
        start: "top top",
        end: () => "+=" + window.innerHeight * steps,
        pin: true,
        scrub: true,
        invalidateOnRefresh: true,
        onUpdate: (self) => onProgress(self.progress * steps),
      });
    },
    { scope: ref },
  );
}
