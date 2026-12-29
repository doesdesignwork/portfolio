"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./autonote-feature.module.css";

const SOURCE = "/autonote/fluid-launch-expanded.mp4";

export default function AutoNoteFilm() {
  const wrapper = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const requestedPause = useRef(false);
  const manualStart = useRef(false);
  const startRef = useRef<() => void>(() => {});
  const [playing, setPlaying] = useState(false);
  const [needsGesture, setNeedsGesture] = useState(false);

  function toggle() {
    const v = video.current;
    if (!v) return;
    if (!v.paused) {
      requestedPause.current = true;
      v.autoplay = false;
      v.pause();
    } else {
      requestedPause.current = false;
      manualStart.current = true;
      startRef.current();
    }
  }

  useEffect(() => {
    const el = wrapper.current, v = video.current;
    if (!el || !v) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false, active = true, pending = false, attempted = false;
    // Set the native attributes before assigning the media source. WebKit
    // must know the video is silent and inline before attempting autoplay.
    v.defaultMuted = true;
    v.muted = true;
    v.playsInline = true;
    v.setAttribute("webkit-playsinline", "");
    v.loop = true;

    function eligible() {
      return visible && !document.hidden && !requestedPause.current &&
        (!reduce.matches || manualStart.current);
    }
    function start() {
      if (!active || pending || !v!.paused) return;
      v!.defaultMuted = true;
      v!.muted = true;
      v!.autoplay = !reduce.matches;
      if (!v!.getAttribute("src")) v!.src = SOURCE;
      pending = true;
      attempted = true;
      void v!.play().then(() => {
        if (active) setNeedsGesture(false);
      }).catch((error: DOMException) => {
        if (active && eligible() && error.name !== "AbortError") setNeedsGesture(true);
      }).finally(() => { pending = false; });
    }
    startRef.current = start;
    function sync() {
      if (eligible()) start();
      else {
        v!.autoplay = false;
        v!.pause();
        if (reduce.matches && !manualStart.current) setNeedsGesture(true);
      }
    }
    function onPlaying() { setPlaying(true); setNeedsGesture(false); }
    function onPause() {
      setPlaying(false);
      // A system interruption can pause an already-playing preview.
      if (active && attempted && eligible() && !pending) setNeedsGesture(true);
    }
    function onCanPlay() {
      if (eligible() && !attempted) start();
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    }, { threshold: 0.01 });
    observer.observe(el);
    v.addEventListener("playing", onPlaying);
    v.addEventListener("pause", onPause);
    v.addEventListener("canplay", onCanPlay);
    document.addEventListener("visibilitychange", sync);
    window.addEventListener("pageshow", sync);
    reduce.addEventListener("change", sync);
    return () => {
      active = false;
      startRef.current = () => {};
      observer.disconnect();
      v.removeEventListener("playing", onPlaying);
      v.removeEventListener("pause", onPause);
      v.removeEventListener("canplay", onCanPlay);
      document.removeEventListener("visibilitychange", sync);
      window.removeEventListener("pageshow", sync);
      reduce.removeEventListener("change", sync);
      v.autoplay = false;
      v.pause();
    };
  }, []);

  return (
    <div ref={wrapper} className={styles.film} data-autonote-film data-no-scroll-motion="true">
      <video ref={video} className={styles.video} muted loop playsInline preload="none"
        poster="/autonote/poster-front.jpg" width={1080} height={1080}
        aria-label="AutoNote product concept: voice capture, transcription, sample summaries, action items, tags, pinning, organisation and search."
      />
      <button className={styles.play} type="button" onClick={toggle}
        data-fallback={needsGesture && !playing ? "true" : undefined}
        aria-label={playing ? "Pause AutoNote preview" : "Play AutoNote preview"}
      >{playing ? "Ⅱ" : "▶"}</button>
    </div>
  );
}
