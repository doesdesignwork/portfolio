"use client";

import Image from "next/image";
import { createContext, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import styles from "./featured-slideshow.module.css";

type Slide = { src: string; alt: string; width: number; height: number; video?: string };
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
  const film = useRef<HTMLVideoElement>(null);
  const [portrait, setPortrait] = useState(false);
  const entries = useMemo(() => {
    if (slug !== "sginnovate-brand-identity") return slides;
    const variant = portrait ? "portrait" : "wide";
    const construction = {
      src: `/assets/sginnovate-construction-${variant}-poster.png`,
      video: `/showreel/sginnovate-logo-construction-${variant}.mp4`,
      alt: "SGInnovate logo construction from Fibonacci geometry to the original mark",
      width: portrait ? 720 : 1920, height: portrait ? 900 : 1080,
    };
    return [slides[0], construction, ...slides.slice(1)];
  }, [portrait, slides, slug]);
  const poster = entries[0];
  const running = playing && visible && foreground;

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 600px)");
    const update = () => setPortrait(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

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
    if (!running || entries.length < 2) return;
    let cancelled = false;
    let timer: number | undefined;
    const activeFilm = film.current;
    const advance = async () => {
      const next = (frames.current + 1) % entries.length;
      const preload = new window.Image();
      preload.decoding = "async";
      preload.src = entries[next].src;
      try {
        await preload.decode();
        if (!cancelled) setFrames({ current: next, previous: frames.current });
      } catch {
        if (!cancelled) timer = window.setTimeout(advance, HOLD_MS);
      }
    };
    // The silent construction film runs to completion once per slideshow cycle.
    // It is only mounted when reached, and pauses as soon as the card leaves view.
    const unavailable = () => { if (!cancelled) timer = window.setTimeout(advance, HOLD_MS); };
    if (activeFilm && entries[frames.current].video) {
      activeFilm.addEventListener("ended", advance);
      activeFilm.addEventListener("error", unavailable);
      if (activeFilm.ended) void advance();
      else activeFilm.play().catch(unavailable);
    } else {
      timer = window.setTimeout(advance, HOLD_MS);
    }
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
      activeFilm?.removeEventListener("ended", advance);
      activeFilm?.removeEventListener("error", unavailable);
      activeFilm?.pause();
    };
  }, [frames.current, running, entries]);

  const renderLayer = (index: number, active: boolean) => {
    const slide = entries[index];
    return (
      <span key={index} aria-hidden="true" className={`${styles.layer} ${active ? styles.enter : ""}`}>
        {slide.video ? (
          <video ref={active ? film : undefined} src={slide.video} poster={slide.src} muted playsInline preload="none" data-feature-construction={active ? "active" : "previous"} />
        ) : (
          <Image src={slide.src} alt="" width={slide.width} height={slide.height} unoptimized loading="eager" decoding="async" draggable={false} />
        )}
      </span>
    );
  };

  return (
    <span ref={media} className={className} data-feature-slideshow={slug} data-active-slide={frames.current} data-slideshow-running={playing && visible && foreground ? "true" : "false"}>
      <span className={styles.canvas}>
      <Image src={poster.src} alt={poster.alt} width={poster.width} height={poster.height}
        sizes="(max-width: 760px) 100vw, 70vw" loading="lazy" unoptimized data-sharp-image="true" />
      {[
        ...(frames.previous > 0 ? [frames.previous] : []),
        ...(frames.previous >= 0 ? [frames.current] : []),
      ].map(index => renderLayer(index, index === frames.current))}
      </span>
      {signal && <span className={`project-evidence ${styles.evidence}`}>{signal}</span>}
    </span>
  );
}
