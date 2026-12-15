"use client";

import { useRef, useState, type CSSProperties } from "react";
import { TEST4 } from "@/content/test4";
import { pitchVisual, TEST4_STEPS } from "@/lib/test4/pitch";
import { useScrollPin } from "@/lib/useScrollPin";
import { SourceLine } from "./SourceLine";
import shell from "./SectionShell.module.css";
import styles from "./Scrolly.module.css";
import pitch from "./PitchCard.module.css";

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

export function PreferencesSection() {
  const pinRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const v = pitchVisual(progress);
  useScrollPin(pinRef, TEST4_STEPS, setProgress);

  return (
    <section id="customer-preferences" className={styles.section} aria-labelledby="prefs-title">
      <header className={styles.head}>
        <p className={shell.eyebrow}>Hypothesis 4</p>
        <h2 id="prefs-title" className={shell.title}>
          Consumer behavior and customer preferences
        </h2>
        <p className={styles.question}>{TEST4.question}</p>
      </header>

      <div ref={pinRef} className={styles.pin} data-test4-pin data-test4-step={v.step}>
        <div className={styles.visual} data-test4-visual aria-hidden="true">
          <p className={styles.caption}>{v.final > 0.5 ? "What we say instead" : "What owners usually hear"}</p>
          <div className={pitch.card} style={{ "--final": v.final } as CSSProperties} data-final={v.final > 0.5}>
            <div className={pitch.titleRow}>
              <span className={pitch.titleAgency} style={{ opacity: 1 - v.final }}>
                A typical agency pitch
              </span>
              <span className={pitch.titleOurs} style={{ opacity: v.final }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/brand/atom-512.webp" alt="" className={pitch.logo} />
                Brightside&apos;s pitch
              </span>
            </div>
            <ul className={pitch.lines}>
              {TEST4.lines.map((l, i) => {
                const e = v.lines[i];
                const strike = clamp01(e / 0.5);
                const reveal = clamp01((e - 0.4) / 0.6);
                return (
                  <li key={i} className={i === 0 ? pitch.toLine : pitch.line} data-edited={e >= 1}>
                    <span
                      className={pitch.agency}
                      style={{
                        opacity: (1 - 0.6 * strike) * (1 - v.final),
                        maxHeight: `${(1 - v.final) * 3}em`,
                      }}
                    >
                      {l.agency}
                      <i className={pitch.strike} style={{ transform: `scaleX(${strike})` }} />
                    </span>
                    <span
                      className={pitch.ours}
                      style={{ opacity: reveal, maxHeight: `${reveal * 3}em`, transform: `translateY(${(1 - reveal) * 6}px)` }}
                    >
                      {l.ours}
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        <ol className={styles.cards}>
          {TEST4.steps.map((s, k) => (
            <li key={k} className={styles.card} data-test4-card={k} data-active={k === v.step ? "true" : "false"}>
              <h3 className={styles.headline}>{s.headline}</h3>
              {s.detail && <p className={styles.detail}>{s.detail}</p>}
              {s.stats.length > 0 && (
                <>
                  <ul className={pitch.facts}>
                    {s.stats.map((st) => (
                      <li key={st.id}>{st.investorLine}</li>
                    ))}
                  </ul>
                  <SourceLine stats={s.stats} />
                </>
              )}
            </li>
          ))}
        </ol>
      </div>

      <div className={styles.result}>
        <p className={styles.verdict}>
          <span>Result</span> {TEST4.result.verdict}
        </p>
        <p className={styles.note}>{TEST4.result.note}</p>
      </div>
    </section>
  );
}
