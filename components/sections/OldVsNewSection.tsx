import type { CSSProperties } from "react";
import { OLD_VS_NEW as C } from "@/content/oldVsNew";
import { SourceLine } from "./SourceLine";
import shell from "./SectionShell.module.css";
import styles from "./OldVsNew.module.css";

export function OldVsNewSection() {
  return (
    <section id="old-vs-new" className={`${shell.section} ${styles.section}`} aria-labelledby="old-vs-new-title">
      <p className={shell.eyebrow}>{C.eyebrow}</p>
      <h2 id="old-vs-new-title" className={shell.title}>
        {C.title}
      </h2>
      <p className={styles.lead}>{C.lead}</p>

      <div className={styles.cols}>
        <div className={`${styles.card} ${styles.oldCard}`}>
          <h3>{C.old.heading}</h3>
          <p>{C.old.body}</p>
        </div>
        <div className={`${styles.card} ${styles.newCard}`}>
          <h3>{C.modern.heading}</h3>
          <p>{C.modern.body}</p>
        </div>
      </div>

      <table className={styles.table}>
        <thead>
          <tr>
            <th scope="col" className={styles.oldHead}>{C.tableHead[0]}</th>
            <th scope="col" className={styles.newHead}>{C.tableHead[1]}</th>
          </tr>
        </thead>
        <tbody>
          {C.rows.map(([oldWay, newWay]) => (
            <tr key={oldWay}>
              <td className={styles.oldCell}>{oldWay}</td>
              <td className={styles.newCell}>{newWay}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <h3 className={styles.flowTitle}>{C.competitorsTitle}</h3>
      <table className={`${styles.table} ${styles.compTable}`}>
        <thead>
          <tr>
            {C.competitorsHead.map((h) => (
              <th key={h} scope="col">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {C.competitors.map((c) => (
            <tr key={c.name} data-ours={c.ours ? "true" : undefined}>
              <th scope="row">{c.name}</th>
              <td>{c.charge}</td>
              <td>{c.gap}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <SourceLine stats={C.competitors.flatMap((c) => c.stats)} />

      <div className={styles.position}>
        <div>
          <p className={styles.posLabel}>Positioning</p>
          <p className={styles.posText}>{C.positioning}</p>
        </div>
        <figure className={styles.map} aria-label="Positioning map">
          <span className={styles.axisY}>
            <i>{C.map.y[1]}</i>
            <i>{C.map.y[0]}</i>
          </span>
          <div className={styles.plane}>
            {C.map.points.map((p) => (
              <span
                key={p.name}
                className={styles.dot}
                data-ours={p.ours ? "true" : undefined}
                style={{ left: `${p.x * 100}%`, bottom: `${p.y * 100}%` } as CSSProperties}
              >
                {p.name}
              </span>
            ))}
          </div>
          <span className={styles.axisX}>
            <i>{C.map.x[0]}</i>
            <i>{C.map.x[1]}</i>
          </span>
        </figure>
      </div>

      <h3 className={styles.flowTitle}>{C.flowTitle}</h3>
      <ol className={styles.flow}>
        {C.flow.map((s, i) => (
          <li key={s.title} className={i === C.flow.length - 1 ? styles.last : undefined}>
            <span className={styles.step}>{i + 1}</span>
            <strong>{s.title}</strong>
            <span>{s.body}</span>
          </li>
        ))}
      </ol>
    </section>
  );
}
