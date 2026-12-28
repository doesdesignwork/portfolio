"use client";

import Image from "next/image";
import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import styles from "./featured-slideshow.module.css";

type Slide = { src: string; alt: string; width: number; height: number };
const HOLD_MS = 3600;
const Settings = createContext({ playing: false });

/** One control for the three independently visibility-gated project previews. */
export function FeaturedSlideshowSettings({ children }: { children: ReactNode }) {
  const [reduced, setReduced] = useState(true);
  const [choice, setChoice] = useState<boolean | null>(null);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  const playing = choice ?? !reduced;
  return (
    <Settings.Provider value={{ playing }}>
      <button
        className={styles.control}
        aria-label={playing ? "Pause project slideshows" : "Play project slideshows"}
        type="button"
        onClick={() => setChoice(!playing)}
        data-feature-slideshow-control
      >
        <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
          {playing ? <path d="M9 5v14M15 5v14"/> : <path d="m8 5 12 7-12 7z"/>}
        </svg>
        {playing ? "Pause previews" : "Play previews"}
      </button>
      {children}
    </Settings.Provider>
  );
}

export function FeaturedSlideshow({ slides, className, signal, slug }: { slides: Slide[]; className: string; signal?: string; slug: string }) {
  const { playing } = useContext(Settings);
  const media = useRef<HTMLSpanElement>(null);
  const [visible, setVisible] = useState(false);
  const [foreground, setForeground] = useState(true);
  const [frames, setFrames] = useState({ current: 0, previous: -1 });
  const poster = slides[0];

  useEffect(() => {
    const target = media.current;
    if (!target) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting && entry.intersectionRatio >= 0.2), { threshold: 0.2 });
    const updateVisibility = () => setForeground(!document.hidden);
    updateVisibility();
    observer.observe(target);
    document.addEventListener("visibilitychange", updateVisibility);
    return () => { observer.disconnect(); document.removeEventListener("visibilitychange", updateVisibility); };
  }, []);

  useEffect(() => {
    if (!playing || !visible || !foreground || slides.length < 2) return;
    let cancelled = false;
    // Fetch only the next slide once this card has actually been visible for a hold.
    // Decode off-DOM first; failed/slow requests never replace the current artwork.
    let timer: number | undefined;
    const advance = async () => {
      const next = (frames.current + 1) % slides.length;
      const preload = new window.Image();
      preload.decoding = "async";
      preload.src = slides[next].src;
      try {
        await preload.decode();
        if (!cancelled) setFrames({ current: next, previous: frames.current });
      } catch {
        if (!cancelled) timer = window.setTimeout(advance, HOLD_MS);
      }
    };
    timer = window.setTimeout(advance, HOLD_MS);
    return () => { cancelled = true; window.clearTimeout(timer); };
  }, [frames.current, playing, visible, foreground, slides]);

  const renderLayer = (index: number, active: boolean) => {
    const slide = slides[index];
    return (
      <span key={active ? `active-${index}` : `previous-${index}`} aria-hidden="true" className={`${styles.layer} ${active ? styles.enter : ""}`}>
        <Image src={slide.src} alt="" width={slide.width} height={slide.height} unoptimized loading="eager" decoding="async" draggable={false} />
      </span>
    );
  };

  return (
    <span ref={media} className={className} data-feature-slideshow={slug} data-active-slide={frames.current} data-slideshow-running={playing && visible && foreground ? "true" : "false"}>
      <span className={styles.canvas}>
      <Image src={poster.src} alt={poster.alt} width={poster.width} height={poster.height}
        sizes="(max-width: 760px) 100vw, 70vw" loading="lazy" unoptimized data-sharp-image="true" />
      {frames.previous > 0 && renderLayer(frames.previous, false)}
      {frames.previous >= 0 && renderLayer(frames.current, true)}
      </span>
      {signal && <span className={`project-evidence ${styles.evidence}`}>{signal}</span>}
    </span>
  );
}
