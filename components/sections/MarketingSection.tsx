"use client";

import { Fragment, useRef, useState } from "react";
import { TEST8 } from "@/content/test8";
import { funnel, marketingVisual, TEST8_STEPS, type Scene8 } from "@/lib/test8/visual";
import { useScrollPin } from "@/lib/useScrollPin";
import { SourceLine } from "./SourceLine";
import shell from "./SectionShell.module.css";
import styles from "./Scrolly.module.css";
import s6 from "./Pricing.module.css";
import m from "./Marketing.module.css";

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const stagger = (t: number, i: number, n: number) => clamp01(t * (n + 1) - i);

const CAPTION: Record<Scene8, string> = {
  list: "Who we call",
  script: "The opening line",
  funnel: "1,000 dials, rough math",
  week: "When we call",
  sequence: "After every call",
  referral: "Each client brings the next",
};

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri"];
const HOURS = [8, 9, 10, 11, 12, 13, 14, 15, 16];
/** heat from the doc: Tue/Wed best days, 10-11 best hour, 2-3 next, lunch possibly good for contractors */
function heat(day: number, hour: number) {
  const d = day === 1 || day === 2 ? 1 : 0.45;
  const h = hour === 10 ? 1 : hour === 14 ? 0.75 : hour === 12 ? 0.55 : 0.18;
  return d * h;
}

const F = funnel(1000);

export function MarketingSection() {
  const pinRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const v = marketingVisual(progress);
  useScrollPin(pinRef, TEST8_STEPS, setProgress);
  const on = (s: Scene8) => (v.scene === s ? "true" : "false");
  const t = (s: Scene8) => (v.scene === s ? v.t : 0);

  return (
    <section id="marketing-campaign" className={styles.section} aria-labelledby="marketing-title">
      <header className={styles.head}>
        <p className={shell.eyebrow}>Hypothesis 8</p>
        <h2 id="marketing-title" className={shell.title}>
          Marketing channels and campaign
        </h2>
        <p className={styles.question}>{TEST8.question}</p>
        <div className={m.plan}>
          <div>
            <p className={m.planHead}>Campaign objectives, first 90 days</p>
            <ol>
              {TEST8.objectives.map((o) => (
                <li key={o}>{o}</li>
              ))}
            </ol>
          </div>
          <div>
            <p className={m.planHead}>Channels</p>
            <ul>
              {TEST8.channels.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </div>
        </div>
      </header>

      <div ref={pinRef} className={styles.pin} data-test8-pin data-test8-step={v.step}>
        <div className={styles.visual} data-test8-visual aria-hidden="true">
          <p className={styles.caption}>{CAPTION[v.scene]}</p>
          <div className={styles.canvas}>
            {/* list */}
            <div className={s6.scene} data-on={on("list")}>
              <ul className={m.list}>
                {TEST8.trades.map((tr, i) => (
                  <li key={tr} style={{ opacity: stagger(t("list"), i, 6) }}>
                    <span className={m.trade}>{tr}</span>
                    <span className={m.where}>Local</span>
                    <s className={m.desk}>Front desk</s>
                    <b className={m.owner}>Owner</b>
                  </li>
                ))}
              </ul>
            </div>

            {/* script */}
            <div className={s6.scene} data-on={on("script")}>
              <div className={m.call}>
                <div className={m.callHead}>
                  <span className={m.dot} />
                  Call with the owner
                </div>
                <p className={m.bubble} style={{ opacity: t("script"), transform: `translateY(${(1 - t("script")) * 14}px)` }}>
                  {TEST8.opener}
                </p>
                <p className={m.reply} style={{ opacity: clamp01(t("script") * 2 - 1) }}>
                  Calls nobody answers, during business hours, after 20 seconds.
                </p>
              </div>
            </div>

            {/* funnel */}
            <div className={s6.scene} data-on={on("funnel")}>
              <div className={m.funnel}>
                {[
                  ["Dials", F.dials, 1],
                  ["Owners reached", F.conversations, F.conversations / F.dials],
                  ["Meetings", `${Math.floor(F.meetings)} or ${Math.ceil(F.meetings)}`, 0.03],
                ].map(([label, n, w], i) => (
                  <div key={label as string} className={m.fRow}>
                    <div
                      className={m.fBar}
                      data-i={i}
                      style={{ width: `${Math.max(Number(w), 0.02) * 100 * stagger(t("funnel"), i, 3)}%` }}
                    />
                    <span className={m.fNum}>{typeof n === "number" ? n.toLocaleString("en-US") : n}</span>
                    <span className={m.fLabel}>{label}</span>
                  </div>
                ))}
                <p className={m.fNote}>Verified list: 13.3% answer, 2.7% of conversations book a meeting</p>
              </div>
            </div>

            {/* week */}
            <div className={s6.scene} data-on={on("week")}>
              <div className={m.week} style={{ gridTemplateColumns: `3em repeat(${DAYS.length}, 1fr)` }}>
                <span />
                {DAYS.map((d, i) => (
                  <span key={d} className={m.day} data-best={i === 1 || i === 2}>
                    {d}
                  </span>
                ))}
                {HOURS.map((h) => (
                  <Fragment key={h}>
                    <span className={m.hour}>
                      {h > 12 ? h - 12 : h}
                      {h >= 12 ? "p" : "a"}
                    </span>
                    {DAYS.map((d, di) => (
                      <i
                        key={`${d}${h}`}
                        className={m.cell}
                        data-lunch={h === 12}
                        style={{ opacity: 0.12 + 0.88 * heat(di, h) * t("week") }}
                      />
                    ))}
                  </Fragment>
                ))}
              </div>
            </div>

            {/* sequence */}
            <div className={s6.scene} data-on={on("sequence")}>
              <ol className={m.seq}>
                {TEST8.sequence.map((s, i) => (
                  <li key={s} style={{ opacity: stagger(t("sequence"), i, 4) }}>
                    <span className={m.seqDot} data-i={i} />
                    {s}
                    {i === 3 && <b className={m.seqStat}>42% of replies</b>}
                  </li>
                ))}
              </ol>
            </div>

            {/* referral */}
            <div className={s6.scene} data-on={on("referral")}>
              <svg viewBox="0 0 200 200" className={m.tree}>
                {(() => {
                  const nodes = [
                    [100, 40, 0, -1],
                    [50, 105, 1, 0],
                    [100, 105, 1, 0],
                    [150, 105, 1, 0],
                    [30, 165, 2, 1],
                    [70, 165, 2, 1],
                    [100, 165, 2, 2],
                    [130, 165, 2, 3],
                    [170, 165, 2, 3],
                  ];
                  const show = (level: number) => clamp01(t("referral") * 3 - level);
                  return (
                    <>
                      {nodes.map(([x, y, level, parent], i) =>
                        parent < 0 ? null : (
                          <line
                            key={`e${i}`}
                            x1={nodes[parent][0]}
                            y1={nodes[parent][1]}
                            x2={x}
                            y2={y}
                            className={m.edge}
                            style={{ opacity: show(level) }}
                          />
                        ),
                      )}
                      {nodes.map(([x, y, level], i) => (
                        <circle
                          key={`n${i}`}
                          cx={x}
                          cy={y}
                          r={level === 0 ? 14 : 10}
                          className={m.node}
                          data-root={level === 0}
                          style={{ opacity: show(level) }}
                        />
                      ))}
                    </>
                  );
                })()}
                <text x="100" y="18" className={m.treeLabel}>
                  Signed client
                </text>
              </svg>
            </div>
          </div>
        </div>

        <ol className={styles.cards}>
          {TEST8.steps.map((s, k) => (
            <li key={k} className={styles.card} data-test8-card={k} data-active={k === v.step ? "true" : "false"}>
              <h3 className={styles.headline}>{s.headline}</h3>
              {s.detail && <p className={styles.detail}>{s.detail}</p>}
              {s.stats.length > 0 && (
                <>
                  <ul className={s6.facts}>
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
        <p className={`${styles.verdict} ${styles.verdictPartial}`}>
          <span>Result</span> {TEST8.result.verdict}
        </p>
        <p className={styles.note}>{TEST8.result.note}</p>
      </div>
    </section>
  );
}
