"use client";

import { useRef, useState } from "react";
import { TEST7 } from "@/content/test7";
import { brandVisual, LOGO_GEOM as G, TEST7_STEPS } from "@/lib/test7/visual";
import { useScrollPin } from "@/lib/useScrollPin";
import shell from "./SectionShell.module.css";
import styles from "./Scrolly.module.css";
import b from "./Brand.module.css";

/** figure centers in the logo render, as % of its width */
const FIGURES = [
  [22, 17.9], [48.7, 14], [80.7, 22.3], [39.3, 32.1], [31.1, 50.7],
  [70.1, 49.2], [60.3, 66.8], [18.1, 77.6], [52, 86.2], [77.6, 81.8],
];

export function BrandSection() {
  const pinRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const v = brandVisual(progress);
  useScrollPin(pinRef, TEST7_STEPS, setProgress);
  const cx = G.cx * 100;
  const cy = G.cy * 100;
  const nx = G.nucleusCenter.x * 100;
  const ny = G.nucleusCenter.y * 100;
  const sw = v.swatches;

  return (
    <section id="brand-identity" className={styles.section} aria-labelledby="brand-title">
      <header className={styles.head}>
        <p className={shell.eyebrow}>Hypothesis 7</p>
        <h2 id="brand-title" className={shell.title}>
          Brand identity
        </h2>
        <p className={styles.question}>{TEST7.question}</p>
      </header>

      <div ref={pinRef} className={styles.pin} data-test7-pin data-test7-step={v.step}>
        <div className={styles.visual} data-test7-visual aria-hidden="true">
          <p className={styles.caption}>{v.step === 2 ? "Logo and color scheme" : "The logo"}</p>
          <div className={styles.canvas}>
            <div
              className={b.logoWrap}
              style={{ transform: `translateY(${-24 * sw}%) scale(${1 - 0.5 * sw})` }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/brand/atom-1024.webp" alt="" className={b.logo} />
              <svg viewBox="0 0 100 100" className={b.overlay}>
                <defs>
                  <mask id="nucleus-hole">
                    <rect width="100" height="100" fill="white" />
                    <circle cx={nx} cy={ny} r={G.nucleus * 100} fill="black" />
                  </mask>
                </defs>
                <rect width="100" height="100" fill="#000" opacity={0.82 * v.spotlight} mask="url(#nucleus-hole)" />
                <circle
                  cx={nx}
                  cy={ny}
                  r={G.nucleus * 100 + 1}
                  className={b.nucleusRing}
                  style={{ opacity: v.spotlight }}
                />
                {G.rings.map((r, i) => (
                  <g key={i} style={{ opacity: v.rings[i] > 0 ? 1 : 0 }}>
                    <ellipse
                      cx={cx}
                      cy={cy}
                      rx={r.rx * 100}
                      ry={r.ry * 100}
                      pathLength={1}
                      className={b.ring}
                      strokeDasharray="1 1"
                      strokeDashoffset={1 - v.rings[i]}
                    />
                    <g style={{ opacity: v.rings[i] }} transform={`translate(${cx + r.rx * 100 * Math.cos((r.label * Math.PI) / 180)}, ${cy + r.ry * 100 * Math.sin((r.label * Math.PI) / 180)})`}>
                      <rect x={-10.5} y={-3.2} width={21} height={6.4} rx={3.2} className={b.pill} />
                      <text y={1.4} className={b.ringLabel}>
                        {TEST7.rings[i]}
                      </text>
                    </g>
                  </g>
                ))}
                {FIGURES.map(([x, y], i) => (
                  <circle
                    key={i}
                    cx={x}
                    cy={y}
                    r={5.6}
                    className={b.figure}
                    style={{ opacity: v.figures, transform: `scale(${0.7 + 0.3 * v.figures})`, transformOrigin: `${x}px ${y}px` }}
                  />
                ))}
              </svg>
            </div>
            <ul className={b.swatches} style={{ opacity: sw, transform: `translateY(${(1 - sw) * 20}px)` }}>
              {TEST7.swatches.map((s) => (
                <li key={s.hex} style={{ background: s.hex }}>
                  <span>{s.name}</span>
                  <code>{s.hex}</code>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <ol className={styles.cards}>
          {TEST7.steps.map((s, k) => (
            <li key={k} className={styles.card} data-test7-card={k} data-active={k === v.step ? "true" : "false"}>
              {s.quote ? (
                <>
                  <p className={`${styles.serviceTag} ${b.propTag}`}>{s.headline}</p>
                  <blockquote className={b.quote}>{TEST7.valueProp}</blockquote>
                </>
              ) : (
                <h3 className={styles.headline}>{s.headline}</h3>
              )}
              {s.detail && <p className={styles.detail}>{s.detail}</p>}
              {s.sheet && (
                <dl className={b.sheet}>
                  <dt>Name</dt>
                  <dd>{TEST7.sheet.name}</dd>
                  <dt>Slogan</dt>
                  <dd>{TEST7.sheet.slogan}</dd>
                  {TEST7.sheet.fonts.map((f) => (
                    <div key={f.name}>
                      <dt>{f.use}</dt>
                      <dd style={{ fontFamily: f.css }}>{f.name}</dd>
                    </div>
                  ))}
                  <dt>Colors</dt>
                  <dd>{TEST7.swatches.map((s) => s.name).join(", ")}, on black</dd>
                </dl>
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
