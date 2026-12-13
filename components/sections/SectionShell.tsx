import type { ReactNode } from "react";
import styles from "./SectionShell.module.css";

type Props = { id: string; title: string; number?: number; children?: ReactNode };

export function SectionShell({ id, title, number, children }: Props) {
  return (
    <section id={id} className={styles.section} aria-labelledby={`${id}-title`}>
      {number !== undefined && <p className={styles.eyebrow}>Test {number}</p>}
      <h2 id={`${id}-title`} className={styles.title}>
        {title}
      </h2>
      {children}
    </section>
  );
}
