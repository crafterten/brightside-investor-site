import { MISSION as C } from "@/content/mission";
import shell from "./SectionShell.module.css";
import styles from "./Mission.module.css";

export function MissionSection() {
  return (
    <section id="mission" className={`${shell.section} ${styles.section}`} aria-labelledby="mission-title">
      <p className={shell.eyebrow}>{C.eyebrow}</p>
      <h2 id="mission-title" className={shell.title}>
        {C.title}
      </h2>

      <div className={styles.pair}>
        <div>
          <p className={styles.label}>Mission</p>
          <p className={styles.statement}>{C.mission}</p>
        </div>
        <div>
          <p className={styles.label}>Vision</p>
          <p className={styles.statement}>{C.vision}</p>
        </div>
      </div>

      <div className={styles.prop}>
        <p className={styles.label}>Value proposition</p>
        <blockquote className={styles.quote}>{C.valueProp}</blockquote>
        <dl className={styles.parts}>
          {C.parts.map((p) => (
            <div key={p.label}>
              <dt>{p.label}</dt>
              <dd>{p.text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
