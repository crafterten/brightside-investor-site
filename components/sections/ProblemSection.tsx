"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { TEST1 } from "@/content/test1";
import { problemVisual, STEP_COUNT, type CellState } from "@/lib/test1/visual";
import { SourceLine } from "./SourceLine";
import shell from "./SectionShell.module.css";
import styles from "./ProblemSection.module.css";

gsap.registerPlugin(ScrollTrigger, useGSAP);

// Material Design "call" glyph (Apache 2.0), 24x24
const HANDSET =
  "M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1L6.6 10.8z";

const FILL: Record<CellState, string> = {
  idle: "#3a4360",
  dim: "#1a2030",
  red: "#ff0052",
  green: "#00c68d",
  yellow: "#ffd400",
};
const BAR: Record<string, string> = {
  red: "#ff0052",
  green: "#00c68d",
  yellow: "#ffd400",
  blue: "#0055da",
};

export function ProblemSection() {
  const pinRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const v = problemVisual(progress);

  useGSAP(
    () => {
      ScrollTrigger.create({
        trigger: pinRef.current,
        start: "top top",
        end: () => "+=" + window.innerHeight * STEP_COUNT,
        pin: true,
        scrub: true,
        invalidateOnRefresh: true,
        onUpdate: (self) => setProgress(self.progress * STEP_COUNT),
      });
    },
    { scope: pinRef },
  );

  return (
    <section id="problem" className={styles.section} aria-labelledby="problem-title">
      <header className={styles.head}>
        <p className={shell.eyebrow}>Test 1</p>
        <h2 id="problem-title" className={shell.title}>
          Problem
        </h2>
        <p className={styles.question}>{TEST1.question}</p>
      </header>

      <div ref={pinRef} className={styles.pin} data-test1-pin data-test1-step={v.step}>
        <div className={styles.visual} data-test1-visual aria-hidden="true">
          <p className={styles.caption}>{v.caption}</p>
          <div className={styles.canvas}>
            <svg viewBox="0 0 300 300" className={styles.grid} style={{ opacity: v.bars.length ? 0.25 : 1 }}>
              {v.cells.map((c, i) => (
                <path
                  key={i}
                  d={HANDSET}
                  fill={FILL[c]}
                  transform={`translate(${(i % 10) * 30 + 3} ${Math.floor(i / 10) * 30 + 3})`}
                />
              ))}
            </svg>
            {v.bars.length > 0 && (
              <div className={styles.bars}>
                {v.bars.map((b) => (
                  <div key={b.label} className={styles.bar}>
                    <div className={styles.barHead}>
                      <span>{b.label}</span>
                      <strong>{b.value.toFixed(b.value % 1 ? 1 : 0)}%</strong>
                    </div>
                    <div className={styles.track}>
                      <div className={styles.fill} style={{ width: `${b.value}%`, background: BAR[b.color] }} />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <ol className={styles.cards}>
          {TEST1.steps.map((s, k) => (
            <li
              key={s.id}
              className={styles.card}
              data-test1-card={k}
              data-active={k === v.step ? "true" : "false"}
            >
              <p className={styles.count}>
                {k + 1} / {TEST1.steps.length}
              </p>
              <h3 className={styles.headline}>{s.headline}</h3>
              {s.detail && <p className={styles.detail}>{s.detail}</p>}
              <SourceLine stats={s.stats} />
            </li>
          ))}
        </ol>
      </div>

      <div className={styles.result}>
        <p className={styles.verdict}>
          <span>Result</span> {TEST1.result.verdict}
        </p>
        <p className={styles.note}>{TEST1.result.note}</p>
      </div>
    </section>
  );
}
