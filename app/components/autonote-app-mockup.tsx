"use client";
import { useState } from "react";
import FilmInterface from "./autonote-demo/FilmInterface";
import styles from "./autonote-app-mockup.module.css";

export default function AutoNoteAppMockup() {
  const [version,setVersion]=useState(0);
  return (
    <figure className={styles.mockup} data-autonote-mockup data-no-scroll-motion="true">
      <div className={styles.stage}>
        <div className={styles.device}>
          <span className={styles.volume} aria-hidden="true" />
          <span className={styles.power} aria-hidden="true" />
          <div className={styles.screen}>
            <FilmInterface key={version} />
            <span className={styles.island} aria-hidden="true"><i /></span>
          </div>
        </div>
      </div>
      <figcaption className={styles.caption}>
        <div className={styles.demoHeading}><strong>Try the app</strong><button type="button" onClick={()=>setVersion(v=>v+1)}>Reset demo</button></div>
        <span>Tap the mic to capture a sample voice note, then review, edit, tag and save it. Search, sort or pin notes to explore the collection. Recording, playback and summaries are simulated; no microphone access or data is sent.</span>
      </figcaption>
    </figure>
  );
}
