import { SECTIONS } from "@/content/sections";
import { SectionShell } from "./SectionShell";
import styles from "./SectionShell.module.css";

export function StorySections() {
  return (
    <>
      {SECTIONS.map((s) => (
        <SectionShell key={s.id} id={s.id} title={s.title} number={s.number}>
          <p className={styles.placeholder}>Coming next.</p>
        </SectionShell>
      ))}
    </>
  );
}
