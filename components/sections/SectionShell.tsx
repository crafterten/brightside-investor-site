import type { ReactNode } from "react";
import styles from "./SectionShell.module.css";

type Props = { id: string; title: string; number?: number; className?: string; children?: ReactNode };

export function SectionShell({ id, title, number, className, children }: Props) {
  return (
    <section id={id} className={className ? `${styles.section} ${className}` : styles.section} aria-labelledby={`${id}-title`}>
      {number !== undefined && <p className={styles.eyebrow}>Test {number}</p>}
      <h2 id={`${id}-title`} className={styles.title}>
        {title}
      </h2>
      {children}
    </section>
  );
}
