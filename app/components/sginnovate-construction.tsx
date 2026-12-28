"use client";
import { useEffect, useRef, useState } from "react";
import styles from "./sginnovate-construction.module.css";

export default function SGInnovateConstruction() {
  const ref = useRef<HTMLVideoElement>(null);
  const [portrait, setPortrait] = useState(false);
  const [playing, setPlaying] = useState(false);
  const manualPause = useRef(false);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 600px)");
    const update = () => setPortrait(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !manualPause.current && !preference.matches) {
        video.play().catch(() => {});
      } else if (!entry.isIntersecting && !video.paused) {
        video.pause();
      }
    }, { threshold: 0.25 });
    observer.observe(video);
    function reduceMotion() { if (preference.matches) video?.pause(); }
    preference.addEventListener("change", reduceMotion);
    return () => { observer.disconnect(); preference.removeEventListener("change", reduceMotion); };
  }, [portrait]);
  const variant = portrait ? "portrait" : "wide";
  return (
    <section className={styles.construction} aria-labelledby="sginnovate-construction-title">
      <header className={styles.sectionTitle}>
        <p>Identity construction</p>
        <h2 id="sginnovate-construction-title">From Fibonacci to SGInnovate.</h2>
      </header>
      <div className={styles.intro}>
        <p>The original SGInnovate identity rationale developed at The Fat Oracle draws on the Fibonacci sequence and the proportions of the golden rectangle and spiral. The geometry gives the symbol its distinctive visual language.</p>
      </div>
      <figure className={styles.film}>
        <video
          ref={ref}
          className={styles.animation}
          src={`/showreel/sginnovate-logo-construction-${variant}.mp4`}
          poster={`/assets/sginnovate-construction-${variant}-poster.png`}
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          muted
          loop
          playsInline
          preload="metadata"
          aria-label="Silent ten-second animation showing the Fibonacci sequence, golden rectangle and spiral, native line and dot construction, and complete SGInnovate logo"
          data-native-construction={variant}
        />
        <div className={styles.filmMeta}>
          <figcaption>Animated reconstruction from the original TFO logo rationale. The final logo uses the original Illustrator artwork, with its proportions and wordmark intact.</figcaption>
          <button type="button" className={styles.playback} onClick={() => {
            const video = ref.current;
            if (!video) return;
            if (video.paused) { manualPause.current = false; video.play().catch(() => {}); }
            else { manualPause.current = true; video.pause(); }
          }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              {playing ? <><path d="M9 5v14M15 5v14"/></> : <path d="m8 5 12 7-12 7z"/>}
            </svg>
            {playing ? "Pause animation" : "Play animation"}
          </button>
        </div>
      </figure>
      <div className={styles.notes}>
        <article>
          <strong>01</strong>
          <h3>Mathematical inspiration</h3>
          <p>Fibonacci numbers grow by adding the two preceding terms. The golden rectangle and repeating spiral informed the symbol’s proportions.</p>
        </article>
        <article>
          <strong>02</strong>
          <h3>Organic growth</h3>
          <p>The parallel lines and dots embody the idea of organic growth. The orange-highlighted spiral represents the creative expression of ideas.</p>
        </article>
        <article>
          <strong>03</strong>
          <h3>A recognisable visual system</h3>
          <p>Orange conveys confidence and optimism, while deep grey signifies science and technology. The Kroppen wordmark completes the lockup; the symbol extends into an enlarged supergraphic for other applications.</p>
        </article>
      </div>
      <p className={styles.source}>Based on the original SGInnovate logo-rationale presentation and brand guidelines. Design contribution at The Fat Oracle (TFO).</p>
    </section>
  );
}
