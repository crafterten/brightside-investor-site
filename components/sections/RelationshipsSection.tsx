import { RELATIONSHIPS as C } from "@/content/relationships";
import shell from "./SectionShell.module.css";
import styles from "./Relationships.module.css";

export function RelationshipsSection() {
  return (
    <section id="relationships" className={`${shell.section} ${styles.section}`} aria-labelledby="relationships-title">
      <p className={shell.eyebrow}>{C.eyebrow}</p>
      <h2 id="relationships-title" className={shell.title}>
        {C.title}
      </h2>

      <h3 className={styles.head}>{C.relationshipsHead}</h3>
      <ul className={styles.grid}>
        {C.relationships.map((r) => (
          <li key={r.name}>
            <strong>{r.name}</strong>
            <p>{r.body}</p>
            <span>{r.because}</span>
          </li>
        ))}
      </ul>

      <h3 className={styles.head}>{C.tacticsHead}</h3>
      <ul className={`${styles.grid} ${styles.tactics}`}>
        {C.tactics.map((t) => (
          <li key={t.principle}>
            <strong>{t.principle}</strong>
            <p>{t.tactic}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
