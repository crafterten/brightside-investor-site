import { INTRO } from "@/content/intro";
import { SectionShell } from "./SectionShell";
import styles from "./IntroSection.module.css";

export function IntroSection() {
  return (
    <SectionShell id="intro" title={INTRO.title}>
      <div className={styles.body}>
        {INTRO.body.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </div>
    </SectionShell>
  );
}
