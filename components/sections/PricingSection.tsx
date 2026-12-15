"use client";

import { useRef, useState } from "react";
import { TEST6 } from "@/content/test6";
import { pricingVisual, TEST6_STEPS, type Scene } from "@/lib/test6/visual";
import { useScrollPin } from "@/lib/useScrollPin";
import { SourceLine } from "./SourceLine";
import shell from "./SectionShell.module.css";
import styles from "./Scrolly.module.css";
import s6 from "./Pricing.module.css";

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
/** staggered reveal of item i of n inside a 0..1 progress */
const stagger = (t: number, i: number, n: number) => clamp01(t * (n + 1) - i);

const CAPTION: Record<Scene, string> = {
  gauge: "US employer firms, 2025",
  compare: "A month with no results",
  invoice: "A Friday charge",
  log: "What gets billed",
  chart: "Price per lead",
};

const X_MAX = 330;
const CHART = { left: 96, right: 380, top: 46, row: 40 };
const x = (v: number) => CHART.left + (v / X_MAX) * (CHART.right - CHART.left);

export function PricingSection() {
  const pinRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const v = pricingVisual(progress);
  useScrollPin(pinRef, TEST6_STEPS, setProgress);
  const on = (s: Scene) => (v.scene === s ? "true" : "false");
  const R = 70;
  const C = 2 * Math.PI * R;

  return (
    <section id="pricing" className={styles.section} aria-labelledby="pricing-title">
      <header className={styles.head}>
        <p className={shell.eyebrow}>Hypothesis 6</p>
        <h2 id="pricing-title" className={shell.title}>
          Pricing strategy
        </h2>
        <p className={styles.question}>{TEST6.question}</p>
      </header>

      <div ref={pinRef} className={styles.pin} data-test6-pin data-test6-step={v.step}>
        <div className={styles.visual} data-test6-visual aria-hidden="true">
          <p className={styles.caption}>{CAPTION[v.scene]}</p>
          <div className={styles.canvas} data-scene={v.scene}>
            {/* gauge */}
            <div className={s6.scene} data-on={on("gauge")}>
              <svg viewBox="0 0 200 200" className={s6.gauge}>
                <circle cx="100" cy="100" r={R} className={s6.track} />
                <circle
                  cx="100"
                  cy="100"
                  r={R}
                  className={s6.fill}
                  strokeDasharray={`${(C * v.gauge) / 100} ${C}`}
                  transform="rotate(-90 100 100)"
                />
                <text x="100" y="104" className={s6.gaugeNum}>
                  {Math.round(v.gauge)}%
                </text>
                <text x="100" y="128" className={s6.gaugeLabel}>
                  had a financial challenge
                </text>
              </svg>
            </div>

            {/* compare */}
            <div className={s6.scene} data-on={on("compare")}>
              <div className={s6.bills}>
                {[
                  ["Retainer", "The full fee", "red"],
                  ["Hybrid", "About $2,000", "yellow"],
                  ["Pay per result", "$0", "green"],
                ].map(([name, owed, color], i) => (
                  <div
                    key={name}
                    className={s6.bill}
                    data-color={color}
                    style={{ opacity: stagger(v.compare, i, 3), transform: `translateY(${(1 - stagger(v.compare, i, 3)) * 16}px)` }}
                  >
                    <span className={s6.billName}>{name}</span>
                    <span className={s6.billOwed}>{owed}</span>
                    <span className={s6.billNote}>owed</span>
                  </div>
                ))}
              </div>
            </div>

            {/* invoice */}
            <div className={s6.scene} data-on={on("invoice")}>
              <div className={s6.invoice}>
                <div className={s6.invHead}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/brand/atom-512.webp" alt="" />
                  <span>Brightside</span>
                  <span className={s6.invDate}>Friday</span>
                </div>
                {[
                  ["Setup fee", "$0"],
                  ["Monthly retainer", "$0"],
                  ["Upfront", "$0"],
                  ["Qualified leads this week", "× your price"],
                ].map(([k, val], i) => (
                  <div key={k} className={s6.invRow} style={{ opacity: stagger(v.invoice, i, 5) }}>
                    <span>{k}</span>
                    <b>{val}</b>
                  </div>
                ))}
                <div
                  className={s6.invRow}
                  data-hot={v.cap > 0.5 ? "true" : "false"}
                  style={{ opacity: stagger(v.invoice, 4, 5) }}
                >
                  <span>Monthly cap</span>
                  <b>Set by you</b>
                </div>
                <div className={s6.attach} style={{ opacity: v.attachments, transform: `translateY(${(1 - v.attachments) * 10}px)` }}>
                  <span>Call recordings</span>
                  <span>Lead log</span>
                </div>
              </div>
            </div>

            {/* call log */}
            <div className={s6.scene} data-on={on("log")}>
              <ul className={s6.log}>
                {TEST6.leadLog.map((r, i) => (
                  <li key={r.who} data-lead={r.billed === "Lead"} style={{ opacity: clamp01(v.logRows - i) }}>
                    <span>{r.who}</span>
                    <b>{r.billed}</b>
                  </li>
                ))}
                <li data-recovered style={{ opacity: v.recovered, transform: `scale(${0.96 + 0.04 * v.recovered})` }}>
                  <span>Missed call we win back</span>
                  <b>50% rate</b>
                </li>
              </ul>
            </div>

            {/* chart */}
            <div className={s6.scene} data-on={on("chart")}>
              <svg viewBox="0 0 400 340" className={s6.chart}>
                {[0, 100, 200, 300].map((t) => (
                  <g key={t}>
                    <line x1={x(t)} x2={x(t)} y1={CHART.top - 14} y2={CHART.top + 6 * CHART.row} className={s6.grid} />
                    <text x={x(t)} y={CHART.top + 6 * CHART.row + 16} className={s6.tick}>
                      ${t}
                    </text>
                  </g>
                ))}
                {TEST6.prices.map((r, i) => {
                  const y = CHART.top + i * CHART.row + CHART.row / 2;
                  const g = clamp01(v.chart * 1.6 - i * 0.12);
                  return (
                    <g key={r.name} style={{ opacity: g }}>
                      <text x={CHART.left - 8} y={y + 4} className={s6.rowName}>
                        {r.name}
                      </text>
                      {r.market && r.market.range[0] !== r.market.range[1] && (
                        <rect
                          x={x(r.market.range[0])}
                          y={y - 3}
                          width={(x(r.market.range[1]) - x(r.market.range[0])) * g}
                          height={6}
                          rx={3}
                          className={s6.market}
                        />
                      )}
                      <rect
                        x={x(r.ours[0])}
                        y={y - 8}
                        width={(x(r.ours[1]) - x(r.ours[0])) * g}
                        height={16}
                        rx={4}
                        className={s6.ours}
                      />
                      {r.market && r.market.range[0] === r.market.range[1] && (
                        <rect x={x(r.market.range[0]) - 2.5} y={y - 11} width={5} height={22} rx={2} className={s6.median} />
                      )}
                      {r.lsa && <circle cx={x(r.lsa)} cy={y} r={4.5} className={s6.lsa} />}
                      {!r.market && !r.lsa && (
                        <text x={x(r.ours[1]) + 8} y={y + 4} className={s6.none}>
                          no market benchmark found
                        </text>
                      )}
                    </g>
                  );
                })}
                <g style={{ opacity: v.costLine }}>
                  <line
                    x1={x(30)}
                    x2={x(30)}
                    y1={CHART.top - 14}
                    y2={CHART.top - 14 + (6 * CHART.row + 14) * v.costLine}
                    className={s6.cost}
                  />
                  <text x={x(30) - 4} y={CHART.top + 6 * CHART.row + 32} className={s6.costLabel}>
                    Our cost per client: under $30
                  </text>
                </g>
                <g className={s6.legend} transform={`translate(${CHART.left}, 12)`}>
                  <rect width="14" height="8" rx="2" className={s6.ours} />
                  <text x="20" y="8">Our price</text>
                  <rect x="88" y="2" width="14" height="4" rx="2" className={s6.market} />
                  <text x="108" y="8">Lead sellers (range or median)</text>
                  <circle cx="252" cy="4" r="4" className={s6.lsa} />
                  <text x="260" y="8">Google local ads</text>
                </g>
              </svg>
            </div>
          </div>
        </div>

        <ol className={styles.cards}>
          {TEST6.steps.map((s, k) => (
            <li key={k} className={styles.card} data-test6-card={k} data-active={k === v.step ? "true" : "false"}>
              <h3 className={styles.headline}>{s.headline}</h3>
              {s.detail && <p className={styles.detail}>{s.detail}</p>}
              <ul className={s6.facts}>
                {s.stats.map((st) => (
                  <li key={st.id}>{st.investorLine}</li>
                ))}
              </ul>
              {s.stats.some((st) => st.sources.length > 0) && <SourceLine stats={s.stats.filter((st) => st.sources.length)} />}
            </li>
          ))}
        </ol>
      </div>

      <div className={styles.result}>
        <p className={`${styles.verdict} ${styles.verdictPartial}`}>
          <span>Result</span> {TEST6.result.verdict}
        </p>
        <p className={styles.note}>{TEST6.result.note}</p>
      </div>
    </section>
  );
}
