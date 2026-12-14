"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import {
  advanceClock,
  createDots,
  crossfadeAlpha,
  frame,
  handoffAlpha,
  pickLoadedFrame,
  ringRadius,
  spinFrame,
  spinScale,
  HERO_DURATION_MS,
  PHASES,
} from "@/lib/hero/sim";
import { FakeBusiness } from "./FakeBusiness";
import styles from "./Hero.module.css";

const HEADLINE = "Welcome to the Brightside, we catch the leads you drop.";
const DOT_COUNT = 24;
const RED = "#ff0052";
const GREEN = "#00c68d";
/** Atom spin frames rendered in Blender from the logo scene; the last one is the static logo. */
const SPIN_FRAMES = 49;
const spinSrc = (i: number) => `/hero/atom-spin/f${String(i).padStart(3, "0")}.webp`;

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

export function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLImageElement>(null);
  const businessRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const tRef = useRef(0);
  const [done, setDone] = useState(false);

  // Decide before paint whether to lock scroll.
  useLayoutEffect(() => {
    // Owner choice: the full intro plays for everyone, including reduced-motion users.
    const below = window.scrollY > 0 || window.location.hash.length > 1;
    if (below) {
      document.documentElement.classList.remove("hero-anim");
      // first animation frame sees t at the end and marks the hero done
      tRef.current = HERO_DURATION_MS;
      return;
    }
    document.documentElement.dataset.scrollLocked = "true";
    return () => {
      delete document.documentElement.dataset.scrollLocked;
    };
  }, []);

  useEffect(() => {
    if (done) delete document.documentElement.dataset.scrollLocked;
  }, [done]);

  // Any attempt to interact during the intro fast-forwards it.
  useEffect(() => {
    if (done) return;
    const skip = () => {
      tRef.current = HERO_DURATION_MS;
    };
    const events = ["wheel", "touchmove", "keydown", "pointerdown"] as const;
    events.forEach((e) => window.addEventListener(e, skip, { passive: true }));
    return () => events.forEach((e) => window.removeEventListener(e, skip));
  }, [done]);

  useEffect(() => {
    const canvas = canvasRef.current!;
    const stage = stageRef.current!;
    const ctx = canvas.getContext("2d")!;
    const dots = createDots(11, DOT_COUNT);
    const spin = Array.from({ length: SPIN_FRAMES }, (_, i) => {
      const img = new Image();
      img.decoding = "async";
      img.src = spinSrc(i);
      return img;
    });
    let raf = 0;
    let last = performance.now();
    let size = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      size = stage.clientWidth;
      canvas.width = size * dpr;
      canvas.height = size * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(stage);

    const draw = (t: number) => {
      ctx.clearRect(0, 0, size, size);
      const handoff = handoffAlpha(t);
      const fade = 1 - handoff;
      const dotR = Math.max(3, size * 0.013);

      // hollow green ring
      if (t >= PHASES.sweep[0] && handoff < 1) {
        ctx.globalAlpha = fade * clamp01((t - PHASES.sweep[0]) / 300);
        ctx.strokeStyle = GREEN;
        ctx.lineWidth = Math.max(2, size * 0.008);
        ctx.beginPath();
        ctx.arc(size / 2, size / 2, ringRadius(t) * size, 0, Math.PI * 2);
        ctx.stroke();
      }

      frame(dots, t).forEach((d, i) => {
        const appear = clamp01((t - (i / DOT_COUNT) * PHASES.spawn[1] * 0.8) / 250);
        if (appear <= 0 || fade <= 0) return;
        const x = d.x * size;
        const y = d.y * size;
        ctx.globalAlpha = appear * fade;
        // missed-call pulse on red dots
        if (d.color === "red") {
          const p = ((t + i * 137) % 1200) / 1200;
          ctx.strokeStyle = RED;
          ctx.lineWidth = 1.5;
          ctx.globalAlpha = appear * fade * (1 - p) * 0.6;
          ctx.beginPath();
          ctx.arc(x, y, dotR * (1 + p * 2.2), 0, Math.PI * 2);
          ctx.stroke();
          ctx.globalAlpha = appear * fade;
        }
        ctx.fillStyle = d.color === "red" ? RED : GREEN;
        ctx.beginPath();
        ctx.arc(x, y, dotR, 0, Math.PI * 2);
        ctx.fill();
      });
      // spinning atom: starts the size of the closed ring, ends as the static logo
      const swap = crossfadeAlpha(t);
      if (handoff > 0 && swap < 1) {
        ctx.globalAlpha = handoff;
        const ready = spin.map((im) => im.complete && im.naturalWidth > 0);
        const k = pickLoadedFrame(spinFrame(t, SPIN_FRAMES), ready);
        const logo = logoRef.current;
        if (k >= 0) {
          ctx.drawImage(spin[k], 0, 0, size, size);
        } else if (logo && logo.complete && logo.naturalWidth > 0) {
          // frames not here yet (slow connection): grow the static logo on the same curve, without the spin
          const s = spinScale(t) * size;
          ctx.drawImage(logo, (size - s) / 2, (size - s) / 2, s, s);
        }
      }
      ctx.globalAlpha = 1;

      if (logoRef.current) logoRef.current.style.opacity = String(swap);
      if (businessRef.current) businessRef.current.style.opacity = String(fade);
      if (headlineRef.current)
        headlineRef.current.style.opacity = String(
          clamp01((t - PHASES.headline[0]) / (PHASES.headline[1] - PHASES.headline[0])),
        );
    };

    const tick = () => {
      const now = performance.now();
      tRef.current = advanceClock(tRef.current, now - last);
      (window as unknown as { __heroT?: number }).__heroT = tRef.current; // read by the slow-network e2e
      last = now;
      draw(tRef.current);
      if (tRef.current >= HERO_DURATION_MS) {
        setDone(true);
        return;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    const redrawOnResize = new ResizeObserver(() => draw(tRef.current));
    redrawOnResize.observe(stage);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      redrawOnResize.disconnect();
    };
  }, []);

  return (
    <header className={styles.hero} data-hero-state={done ? "done" : "playing"}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        data-hero-map
        className={styles.map}
        src="/hero/georgia-map-2560.webp"
        srcSet="/hero/georgia-map-1280.webp 1280w, /hero/georgia-map-2560.webp 2560w"
        sizes="100vw"
        alt=""
        aria-hidden="true"
      />
      <div className={styles.shade} aria-hidden="true" />
      <div ref={stageRef} className={styles.stage} data-hero-stage>
        <canvas ref={canvasRef} className={styles.canvas} aria-hidden="true" />
        <div ref={businessRef} className={styles.business}>
          <FakeBusiness />
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          ref={logoRef}
          data-hero-logo
          className={styles.logo}
          src="/brand/atom-1024.webp"
          srcSet="/brand/atom-512.webp 512w, /brand/atom-1024.webp 1024w"
          sizes="(max-width: 600px) 90vw, 68vh"
          alt="Brightside logo"
        />
      </div>
      <h1 ref={headlineRef} className={styles.headline}>
        {HEADLINE}
      </h1>
      <div className={styles.cue} aria-hidden={!done}>
        Scroll
        <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
          <path d="M2 5l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="1.6" />
        </svg>
      </div>
    </header>
  );
}
