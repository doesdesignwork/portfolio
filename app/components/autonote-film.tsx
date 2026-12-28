"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./autonote-feature.module.css";

export default function AutoNoteFilm() {
  const wrapper = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const requestedPause = useRef(false);
  const visible = useRef(false);
  const manualStart = useRef(false);
  const [playing, setPlaying] = useState(false);

  function toggle() {
    const v = video.current;
    if (!v) return;
    if (!v.paused) {
      requestedPause.current = true;
      v.pause();
    } else {
      requestedPause.current = false;
      manualStart.current = true;
      if (!v.src) v.src = "/autonote/fluid-launch-expanded.mp4";
      void v.play().catch(() => setPlaying(false));
    }
  }

  useEffect(() => {
    const el = wrapper.current, v = video.current;
    if (!el || !v) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    function sync() {
      if (!v) return;
      if (visible.current && !document.hidden && !requestedPause.current && (!reduce.matches || manualStart.current)) {
        if (!v.src) v.src = "/autonote/fluid-launch-expanded.mp4";
        void v.play().catch(() => setPlaying(false));
      } else v.pause();
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible.current = entry.isIntersecting;
      sync();
    }, { threshold: 0.15 });
    observer.observe(el);
    document.addEventListener("visibilitychange", sync);
    reduce.addEventListener("change", sync);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
      reduce.removeEventListener("change", sync);
      v.pause();
    };
  }, []);

  return (
    <div ref={wrapper} className={styles.film} data-autonote-film data-no-scroll-motion="true">
      <video ref={video} className={styles.video} muted loop playsInline preload="none"
        poster="/autonote/poster-front.jpg" width={1080} height={1080}
        aria-label="AutoNote product concept: voice capture, transcription, sample summaries, action items, tags, pinning, organisation and search."
        onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)}
      />
      <button className={styles.play} type="button" onClick={toggle}
        aria-label={playing ? "Pause AutoNote preview" : "Play AutoNote preview"}
      >{playing ? "Ⅱ" : "▶"}</button>
    </div>
  );
}
