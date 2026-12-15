"use client";

import { useRef, useState } from "react";
import { TEST2 } from "@/content/test2";
import {
  BRIGHTSIDE_R,
  BUSINESS_R,
  CENTER,
  GROUP_R,
  ropePoints,
  serviceVisual,
  TEST2_STEPS,
} from "@/lib/test2/visual";
import { useScrollPin } from "@/lib/useScrollPin";
import { SourceLine } from "./SourceLine";
import shell from "./SectionShell.module.css";
import styles from "./Scrolly.module.css";

const COLOR = { red: "#ff0052", green: "#00c68d", blue: "#0055da", line: "#2a3552" };

export function ServiceSection() {
  const pinRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const v = serviceVisual(progress);
  useScrollPin(pinRef, TEST2_STEPS, setProgress);

  const lit = (i: number) => v.active === -1 || v.active === i;
  const dimmed = (i: number) => v.active >= 0 && v.active !== i;

  return (
    <section id="service" className={styles.section} aria-labelledby="service-title">
      <header className={styles.head}>
        <p className={shell.eyebrow}>Hypothesis 2</p>
        <h2 id="service-title" className={shell.title}>
          Value proposition: our service
        </h2>
        <p className={styles.question}>{TEST2.question}</p>
      </header>

      <div ref={pinRef} className={styles.pin} data-test2-pin data-test2-step={v.step}>
        <div className={styles.visual} data-test2-visual aria-hidden="true">
          <p className={styles.caption}>
            {v.active >= 0 ? TEST2.groups[v.active].service : v.active === -1 ? "Answering fast" : "\u00a0"}
          </p>
          <div className={styles.canvas}>
            <svg viewBox="0 0 100 100" className={styles.scene}>
              {v.circles.map((c, i) => {
                if (c.extension <= 0) return null;
                const dx = c.x - v.brightside.x;
                const dy = c.y - v.brightside.y;
                const d = Math.hypot(dx, dy) || 1;
                const to = { x: c.x - (dx / d) * GROUP_R, y: c.y - (dy / d) * GROUP_R };
                const pts = ropePoints(v.brightside, to, c.extension, c.slack, c.phase)
                  .map((q) => `${q.x.toFixed(2)},${q.y.toFixed(2)}`)
                  .join(" ");
                return (
                  <polyline
                    key={`rope-${i}`}
                    points={pts}
                    fill="none"
                    stroke={lit(i) ? COLOR.green : COLOR.blue}
                    strokeWidth={lit(i) ? 1.2 : 0.9}
                    strokeLinecap="round"
                    opacity={dimmed(i) ? 0.4 : 1}
                  />
                );
              })}

              <g>
                <circle cx={CENTER.x} cy={CENTER.y} r={BUSINESS_R} fill="#121a2e" stroke={COLOR.line} strokeWidth={0.6} />
                <text x={CENTER.x} y={CENTER.y - 2} fontSize={3.4} fill="#f3f1ea" fontWeight={700}>
                  Your
                </text>
                <text x={CENTER.x} y={CENTER.y + 2.4} fontSize={3.4} fill="#f3f1ea" fontWeight={700}>
                  business
                </text>
              </g>

              {v.circles.map((c, i) => (
                <g key={`group-${i}`} opacity={dimmed(i) ? 0.3 : 1}>
                  <circle
                    cx={c.x}
                    cy={c.y}
                    r={GROUP_R}
                    fill={c.color === "green" ? "#06231b" : "#24060f"}
                    stroke={COLOR[c.color]}
                    strokeWidth={lit(i) ? 1 : 0.6}
                  />
                  <text x={c.x} y={c.y - 1.9} fontSize={2.7} fill="#f3f1ea">
                    {TEST2.groups[i].short[0]}
                  </text>
                  <text x={c.x} y={c.y + 1.9} fontSize={2.7} fill="#f3f1ea">
                    {TEST2.groups[i].short[1]}
                  </text>
                </g>
              ))}

              <g opacity={v.brightside.opacity} transform={`translate(${v.brightside.x} ${v.brightside.y})`}>
                <circle r={BRIGHTSIDE_R} fill="#07090f" stroke={COLOR.blue} strokeWidth={0.8} />
                <image href="/brand/atom-512.webp" x={-6} y={-6} width={12} height={12} />
                <text y={BRIGHTSIDE_R + 3} fontSize={2.6} fill="#6f9bff" fontWeight={700}>
                  Brightside
                </text>
              </g>
            </svg>
          </div>
        </div>

        <ol className={styles.cards}>
          {TEST2.steps.map((s, k) => (
            <li key={s.id} className={styles.card} data-test2-card={k} data-active={k === v.step ? "true" : "false"}>
              {s.group !== undefined && <p className={styles.serviceTag}>{TEST2.groups[s.group].label}</p>}
              {s.service && <p className={styles.serviceLine}>{s.service}</p>}
              <h3 className={styles.headline}>{s.headline}</h3>
              {s.detail && <p className={styles.detail}>{s.detail}</p>}
              {s.picks && (
                <ul className={styles.picks}>
                  {s.picks.map(({ group, stat }) => (
                    <li key={group} data-lit={v.active === group ? "true" : "false"}>
                      <strong>{TEST2.groups[group].service}.</strong> {stat.investorLine}
                    </li>
                  ))}
                </ul>
              )}
              {s.stats.length > 0 && <SourceLine stats={s.stats} />}
            </li>
          ))}
        </ol>
      </div>

      <div className={styles.result}>
        <p className={`${styles.verdict} ${styles.verdictPartial}`}>
          <span>Result</span> {TEST2.result.verdict}
        </p>
        <p className={styles.note}>{TEST2.result.note}</p>
      </div>
    </section>
  );
}
