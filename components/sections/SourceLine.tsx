import type { Stat } from "@/content/types";
import styles from "./SourceLine.module.css";

/** Source tag(s) and links for a set of stats, deduplicated by URL. */
export function SourceLine({ stats }: { stats: Stat[] }) {
  const seen = new Set<string>();
  const items = stats.flatMap((st) =>
    st.sources
      .filter((s) => !seen.has(s.url) && seen.add(s.url))
      .map((s) => ({ ...s, tags: st.tags.join(" / ") })),
  );
  return (
    <p className={styles.sources}>
      {items.map((s, i) => (
        <span key={s.url}>
          {i > 0 && <span className={styles.sep}> · </span>}
          <span className={styles.tag}>{s.tags}</span>{" "}
          <a href={s.url} target="_blank" rel="noreferrer">
            {s.name}
          </a>
        </span>
      ))}
    </p>
  );
}
