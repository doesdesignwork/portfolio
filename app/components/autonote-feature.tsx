import Image from "next/image";
import Link from "next/link";
import AutoNoteFilm from "./autonote-film";
import styles from "./autonote-feature.module.css";

export default function AutoNoteFeature() {
  return (
    <section id="autonote-feature" className={styles.feature} data-reveal="case-study" aria-labelledby="autonote-feature-title">
      <div className={styles.grid}>
        <AutoNoteFilm />
        <div className={styles.copy}>
          <Image className={styles.mark} src="/autonote/app-mark.svg" width={54} height={54} alt="AutoNote open A mark" unoptimized />
          <p className={styles.kicker}>Independent product concept</p>
          <h3 id="autonote-feature-title">Your voice. <em>Your notes.</em></h3>
          <p>Capture a thought, turn it into text and find it again. A voice-first note-taking concept, expressed through a clear visual identity and a focused product experience.</p>
          <Link className={styles.link} href="/work/autonote/">Explore the product concept <span aria-hidden="true">↗</span></Link>
        </div>
      </div>
      <div className={styles.foot}>
        <div><strong>AutoNote</strong><span>Product concept · Brand identity · UI design · Motion</span></div>
        <p>Independent exploration · iPhone app concept · Animated product story</p>
      </div>
    </section>
  );
}
