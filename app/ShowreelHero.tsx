"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import styles from "./home.module.css";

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
    let visible = true;
    let cancelled = false;
    let attempted = false;

    // The approved web master has 70% audio gain baked in, including on iOS.
    // Try audible autoplay first; respect browser policies with a muted fallback.
    const start = async () => {
      if (cancelled || reduced.matches || manualPause.current || !visible || document.hidden) return;
      if (!attempted) {
        attempted = true;
        video.muted = false;
      }
      try {
        await video.play();
      } catch {
        if (cancelled || !visible || manualPause.current || reduced.matches || document.hidden) return;
        video.muted = true;
        await video.play().catch(() => {});
      }
    };
    const pauseIfHidden = () => {
      if (document.hidden) video.pause();
      else void start();
    };
    const onMotionChange = () => {
      if (reduced.matches) {
        video.pause();
        video.autoplay = false;
      } else {
        video.autoplay = true;
        void start();
      }
    };
    video.autoplay = !reduced.matches;
    if (!reduced.matches) void start();
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (!visible) video.pause();
      else void start();
    }, { threshold: 0.1 });
    observer.observe(stage);
    document.addEventListener("visibilitychange", pauseIfHidden);
    reduced.addEventListener("change", onMotionChange);
    return () => {
      cancelled = true;
      video.pause();
      observer.disconnect();
      document.removeEventListener("visibilitychange", pauseIfHidden);
      reduced.removeEventListener("change", onMotionChange);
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
          poster="/showreel/poster.jpg"
          preload="metadata"
          playsInline
          loop
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          onVolumeChange={(event) => setMuted(event.currentTarget.muted)}
        >
          <source src="/showreel/from-mark-to-world-v3.mp4" type="video/mp4" />
        </video>
      </div>
      <button className={styles.showreelKeyboardControl} onClick={() => void togglePlayback()} type="button">
        {playing ? "Pause showreel" : "Play showreel"}
      </button>
    </section>
  );
}
