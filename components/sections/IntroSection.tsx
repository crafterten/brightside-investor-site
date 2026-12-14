import type { CSSProperties } from "react";
import { INTRO } from "@/content/intro";
import { SectionShell } from "./SectionShell";
import styles from "./IntroSection.module.css";

/** Red dots, the hero's dropped leads, drifting as open questions. Fixed layout so server and client match. */
const DOTS: [x: number, y: number, size: number, dur: number, delay: number][] = [
  [62, 14, 12, 11, 0], [78, 26, 9, 14, -3], [90, 12, 14, 12, -6], [70, 42, 8, 13, -2],
  [86, 55, 12, 10, -7], [56, 66, 10, 15, -4], [94, 74, 9, 12, -9], [74, 84, 13, 11, -1],
  [48, 88, 8, 14, -5], [8, 82, 10, 13, -8], [22, 92, 12, 12, -3], [96, 36, 8, 16, -11],
  [66, 96, 9, 10, -6], [38, 8, 8, 15, -10],
];

export function IntroSection() {
  return (
    <SectionShell id="intro" title={INTRO.title}>
      <div className={styles.dots} aria-hidden="true" data-intro-dots>
        {DOTS.map(([x, y, size, dur, delay], i) => (
          <i
            key={i}
            style={
              {
                left: `${x}%`,
                top: `${y}%`,
                width: size,
                height: size,
                animationDuration: `${dur}s`,
                animationDelay: `${delay}s`,
                "--dx": `${(i % 2 ? 1 : -1) * (14 + (i % 4) * 6)}px`,
                "--dy": `${(i % 3 ? -1 : 1) * (18 + (i % 5) * 5)}px`,
              } as CSSProperties
            }
          />
        ))}
      </div>
      <div className={styles.body}>
        {INTRO.body.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </div>
    </SectionShell>
  );
}
