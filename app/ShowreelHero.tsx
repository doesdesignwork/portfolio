"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import styles from "./home.module.css";

// Keep this query aligned with the portrait stage in home.module.css.
const PORTRAIT_PHONE = "(max-width: 767px) and (orientation: portrait)";
const WIDE = {
  src: "/showreel/from-mark-to-world-v5-munch-autonote.mp4",
  poster: "/showreel/poster.jpg",
};
const PORTRAIT = {
  src: "/showreel/from-mark-to-world-mobile-v7-munch-autonote.mp4",
  poster: "/showreel/poster-mobile-v4.jpg",
};

export default function ShowreelHero() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const manualPause = useRef(false);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);

  useEffect(() => {
    const video = videoRef.current;
    const stage = stageRef.current;
    if (!video || !stage) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const portrait = window.matchMedia(PORTRAIT_PHONE);
    let visible = true;
    let cancelled = false;
    let attempted = false;
    let sourceGeneration = 0;
    let switching = false;
    let pendingMetadata: (() => void) | undefined;

    // The approved web master has 70% audio gain baked in, including on iOS.
    // Try audible autoplay first; respect browser policies with a muted fallback.
    const start = async () => {
      if (cancelled || switching || reduced.matches || manualPause.current || !visible || document.hidden) return;
      const generation = sourceGeneration;
      video.autoplay = true;
      if (!attempted) {
        attempted = true;
        video.muted = false;
      }
      try {
        await video.play();
      } catch {
        if (cancelled || generation !== sourceGeneration || switching || !visible || manualPause.current || reduced.matches || document.hidden) return;
        video.muted = true;
        await video.play().catch(() => {});
      }
    };
    // Choose exactly one asset before playback; avoid preloading the desktop
    // video on phones. On an orientation change, keep the elapsed edit time
    // and the visitor's mute/pause choice.
    const selectVariant = () => {
      const variant = portrait.matches ? PORTRAIT : WIDE;
      if (video.getAttribute("src") === variant.src) return;
      const elapsed = Number.isFinite(video.currentTime) ? video.currentTime : 0;
      const generation = ++sourceGeneration;
      if (pendingMetadata) video.removeEventListener("loadedmetadata", pendingMetadata);
      pendingMetadata = undefined;
      video.pause();
      switching = elapsed > 0;
      video.autoplay = false;
      video.poster = variant.poster;
      video.preload = "metadata";
      video.src = variant.src;
      if (switching) {
        pendingMetadata = () => {
          if (cancelled || generation !== sourceGeneration) return;
          pendingMetadata = undefined;
          if (Number.isFinite(video.duration)) video.currentTime = Math.min(elapsed, Math.max(0, video.duration - 0.05));
          switching = false;
          void start();
        };
        video.addEventListener("loadedmetadata", pendingMetadata, { once: true });
      }
      video.load();
      if (!switching) {
        void start();
      }
    };
    const pauseIfHidden = () => {
      if (document.hidden) { video.autoplay = false; video.pause(); }
      else void start();
    };
    const onMotionChange = () => {
      if (reduced.matches) {
        video.pause();
        video.autoplay = false;
      } else {
        void start();
      }
    };
    selectVariant();
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (!visible) { video.autoplay = false; video.pause(); }
      else void start();
    }, { threshold: 0.1 });
    observer.observe(stage);
    document.addEventListener("visibilitychange", pauseIfHidden);
    reduced.addEventListener("change", onMotionChange);
    portrait.addEventListener("change", selectVariant);
    return () => {
      cancelled = true;
      video.pause();
      observer.disconnect();
      document.removeEventListener("visibilitychange", pauseIfHidden);
      reduced.removeEventListener("change", onMotionChange);
      portrait.removeEventListener("change", selectVariant);
      if (pendingMetadata) video.removeEventListener("loadedmetadata", pendingMetadata);
    };
  }, []);

  async function toggleSound() {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      manualPause.current = false;
      video.muted = false;
      try { await video.play(); } catch {
        video.muted = true;
        await video.play().catch(() => {});
      }
    } else {
      video.muted = !video.muted;
    }
  }

  async function togglePlayback() {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      manualPause.current = false;
      await video.play().catch(() => {});
    } else {
      manualPause.current = true;
      video.autoplay = false;
      video.pause();
    }
  }

  function handleKey(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      void toggleSound();
    } else if (event.key.toLowerCase() === "p") {
      event.preventDefault();
      void togglePlayback();
    }
  }

  return (
    <section id="showreel" className={styles.showreelHero} aria-label="Portfolio showreel, From Mark to World">
      <div
        ref={stageRef}
        className={styles.showreelStage}
        role="button"
        tabIndex={0}
        aria-label={playing ? (muted ? "Showreel muted. Activate to turn sound on. Press P to pause." : "Showreel sound on. Activate to mute. Press P to pause.") : "Activate to play showreel. Press P to toggle playback."}
        title="Click to toggle sound; P to pause or resume"
        aria-keyshortcuts="P"
        onClick={() => void toggleSound()}
        onKeyDown={handleKey}
      >
        <video
          ref={videoRef}
          className={styles.showreelVideo}
          aria-label="From Mark to World, Gerard Teo's portfolio showreel"
          preload="none"
          playsInline
          loop
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          onVolumeChange={(event) => setMuted(event.currentTarget.muted)}
        />
      </div>
      <button className={styles.showreelKeyboardControl} onClick={() => void togglePlayback()} type="button">
        {playing ? "Pause showreel" : "Play showreel"}
      </button>
    </section>
  );
}
