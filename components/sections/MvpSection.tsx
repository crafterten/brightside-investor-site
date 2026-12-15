"use client";

import { useEffect, useRef } from "react";
import { TEST5 } from "@/content/test5";
import shell from "./SectionShell.module.css";
import styles from "./Mvp.module.css";

export function MvpSection() {
  const ref = useRef<HTMLElement>(null);

  // reveal once on scroll into view; without JS everything is shown
  useEffect(() => {
    const el = ref.current!;
    el.dataset.inview = "false";
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          el.dataset.inview = "true";
          io.disconnect();
        }
      },
      { threshold: 0.25 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section ref={ref} id="mvp" className={`${shell.section} ${styles.section}`} aria-labelledby="mvp-title">
      <p className={shell.eyebrow}>Hypothesis 5</p>
      <h2 id="mvp-title" className={shell.title}>
        MVP and product-market fit
      </h2>
      <p className={styles.question}>{TEST5.question}</p>

      <div className={styles.grid}>
        <figure className={styles.browser} data-mvp-browser>
          <div className={styles.bar}>
            <span className={styles.address}>{TEST5.url ?? "brightside website"}</span>
          </div>
          <div className={styles.page}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/brand/atom-512.webp" alt="" className={styles.logo} />
            <ul className={styles.tabs}>
              {TEST5.pages.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
            {TEST5.url ? (
              <a className={styles.visit} href={TEST5.url} target="_blank" rel="noreferrer">
                Visit the site
              </a>
            ) : (
              <span className={styles.visit} aria-disabled="true">
                Link coming soon
              </span>
            )}
          </div>
        </figure>

        <div>
          <p className={styles.lead}>{TEST5.site}</p>
          <ol className={styles.path}>
            {TEST5.path.map((s, i) => (
              <li key={s.label} data-mvp-stage={i} style={{ transitionDelay: `${0.3 + i * 0.35}s` }}>
                <span className={styles.note}>{s.note}</span>
                <span className={styles.label}>{s.label}</span>
              </li>
            ))}
          </ol>
          <p className={styles.plan}>{TEST5.plan}.</p>
        </div>
      </div>

      <h3 className={styles.fitHead}>{TEST5.fitHead}</h3>
      <ul className={styles.fit}>
        {TEST5.fit.map((f) => (
          <li key={f.measure}>
            <strong>{f.measure}</strong>
            <span>{f.target}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
