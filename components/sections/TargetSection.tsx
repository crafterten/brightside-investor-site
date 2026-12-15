"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { TEST3 } from "@/content/test3";
import { roomView, PANES, TEST3_STEPS } from "@/lib/test3/room";
import { useScrollPin } from "@/lib/useScrollPin";
import { SourceLine } from "./SourceLine";
import shell from "./SectionShell.module.css";
import styles from "./Scrolly.module.css";
import room from "./TargetRoom.module.css";

const APOTHEM = Math.sqrt(3) / 2; // hexagon: wall-to-center distance per unit wall width

export function TargetSection() {
  const pinRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [wallW, setWallW] = useState(0);
  const v = roomView(progress);
  useScrollPin(pinRef, TEST3_STEPS, setProgress);

  useEffect(() => {
    const el = stageRef.current!;
    const ro = new ResizeObserver(() => setWallW(el.clientWidth * 0.78));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const a = wallW * APOTHEM;
  const roomStyle: CSSProperties = {
    transform: `translateZ(${a - v.pull * 1.35 * a}px) rotateX(${-16 * v.pull}deg) rotateY(${-v.angle}deg)`,
  };

  return (
    <section id="target-customer" className={styles.section} aria-labelledby="target-title">
      <header className={styles.head}>
        <p className={shell.eyebrow}>Hypothesis 3</p>
        <h2 id="target-title" className={shell.title}>
          Target customer profile
        </h2>
        <p className={styles.question}>{TEST3.question}</p>
      </header>

      <div ref={pinRef} className={styles.pin} data-test3-pin data-test3-step={v.step}>
        <div className={styles.visual} data-test3-visual aria-hidden="true">
          <p className={styles.caption}>
            {v.active >= 0 ? `Ranked target ${v.active + 1} of ${PANES}` : v.step === 2 ? "All six targets" : "Six ranked targets"}
          </p>
          <div ref={stageRef} className={room.stage} style={{ perspective: `${a}px` }}>
            {wallW > 0 && (
              <div className={room.room} style={roomStyle}>
                {TEST3.industries.map((ind, i) => (
                  <div
                    key={ind.name}
                    className={room.pane}
                    data-active={v.active === i ? "true" : "false"}
                    style={{
                      width: wallW,
                      height: wallW * 0.75,
                      marginLeft: -wallW / 2,
                      marginTop: (-wallW * 0.75) / 2,
                      transform: `rotateY(${-i * 60}deg) translateZ(${-a}px)`,
                    }}
                  >
                    {ind.photo.src ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={ind.photo.src} alt="" className={room.photo} />
                    ) : (
                      <div className={room.placeholder} data-rank={ind.rank} />
                    )}
                    <div className={room.label}>
                      <span className={room.rank}>#{ind.rank}</span>
                      <span className={room.name}>{ind.name}</span>
                      <span className={room.price}>
                        {ind.price} <small>per lead, our estimate</small>
                      </span>
                    </div>
                    {ind.photo.credit && (
                      <span className={room.credit}>Photo: {ind.photo.credit} / Unsplash</span>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <ol className={styles.cards}>
          {TEST3.steps.map((s, k) => {
            const inds = (s.industries ?? []).map((i) => TEST3.industries[i]);
            return (
              <li key={k} className={styles.card} data-test3-card={k} data-active={k === v.step ? "true" : "false"}>
                {s.kind === "criteria" && (
                  <>
                    <h3 className={styles.headline}>{TEST3.criteria.headline}</h3>
                    <p className={styles.detail}>{TEST3.criteria.detail}</p>
                    <ul className={room.facts}>
                      {TEST3.criteria.stats.map((st) => (
                        <li key={st.id}>{st.investorLine}</li>
                      ))}
                    </ul>
                    <SourceLine stats={TEST3.criteria.stats} />
                  </>
                )}
                {s.kind === "group" && (
                  <>
                    <p className={styles.serviceTag}>
                      Ranks {inds[0].rank} to {inds[inds.length - 1].rank}, suggested price per lead (our estimate)
                    </p>
                    <ul className={styles.picks}>
                      {inds.map((ind) => (
                        <li key={ind.name} data-lit={v.active === ind.rank - 1 ? "true" : "false"}>
                          <strong>
                            #{ind.rank} {ind.name}, {ind.price}.
                          </strong>{" "}
                          {ind.facts[0].investorLine}
                        </li>
                      ))}
                    </ul>
                    {s.caution && (
                      <>
                        <p className={room.cautionHead}>{TEST3.caution.headline}</p>
                        <ul className={room.facts}>
                          {TEST3.caution.items.map((c) => (
                            <li key={c.name}>
                              <strong>{c.name}.</strong> {c.stat.investorLine}
                            </li>
                          ))}
                        </ul>
                      </>
                    )}
                    <SourceLine
                      stats={[...inds.map((ind) => ind.facts[0]), ...(s.caution ? TEST3.caution.items.map((c) => c.stat) : [])]}
                    />
                  </>
                )}
              </li>
            );
          })}
        </ol>
      </div>

      <div className={styles.result}>
        <p className={styles.verdict}>
          <span>Result</span> {TEST3.result.verdict}
        </p>
        <p className={styles.note}>{TEST3.result.note}</p>
        <p className={room.priceNote}>{TEST3.priceNote}</p>
      </div>

      <div className={room.profile} data-test3-profile>
        <h3 className={shell.title}>{TEST3.profile.headline}</h3>
        <p className={styles.note}>{TEST3.profile.detail}</p>
        <div className={room.profileCols}>
          <div>
            <p className={room.cautionHead}>Demographics</p>
            <ul className={room.facts}>
              {TEST3.profile.demographic.map((st) => (
                <li key={st.id}>{st.investorLine}</li>
              ))}
            </ul>
          </div>
          <div>
            <p className={room.cautionHead}>Psychographics</p>
            <ul className={room.facts}>
              {TEST3.profile.psychographic.map((st) => (
                <li key={st.id}>{st.investorLine}</li>
              ))}
            </ul>
          </div>
        </div>
        <SourceLine stats={[...TEST3.profile.demographic, ...TEST3.profile.psychographic]} />
      </div>
    </section>
  );
}
