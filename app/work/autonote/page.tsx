import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { InteriorHeader } from "@/app/components/interior-header";
import AutoNoteAppMockup from "@/app/components/autonote-app-mockup";
import styles from "@/app/components/autonote-feature.module.css";

export const metadata: Metadata = {
  title: "AutoNote · Voice-first product concept",
  description: "An independent note-taking app concept exploring voice capture, transcription, organisation, search, visual identity and product storytelling.",
  alternates: { canonical: "/work/autonote/" },
  openGraph: { type: "article", title: "AutoNote · Voice-first product concept", description: "Independent product concept, brand identity, UI design and motion.", url: "/work/autonote/", images: [{ url: "/autonote/screens/film-light-home.webp", width: 1170, height: 2430, alt: "AutoNote light interface matching the launch film" }] },
};

const steps = [
  {title:"Capture the idea",detail:"A prominent recording action supports quick voice input in the moment."},
  {title:"Turn it into useful text",detail:"A live-transcription concept keeps the spoken thought in view. Notes can be titled and edited, with sample summaries and checkable action items."},
  {title:"Organise and rediscover",detail:"Colour categories, tags, pinning, sorting and search make it easier to return to the words you remember."},
];

export default function AutoNotePage(){
  return <div className="site-page site-page--interior">
    <InteriorHeader />
    <main id="main-content" tabIndex={-1} className={styles.case}>
      <nav aria-label="Breadcrumb" className={styles.breadcrumb}><Link href="/">Home</Link><span>/</span><Link href="/#work">Work</Link><span>/</span><span>AutoNote</span></nav>
      <article>
        <header className={styles.caseHero}>
          <div className={styles.caseCopy}>
            <Image className={styles.mark} src="/autonote/app-mark.svg" width={54} height={54} alt="AutoNote open A mark" unoptimized />
            <p className={styles.eyebrow}>Independent product concept · 2026</p>
            <h1>From thought to note.</h1>
            <p>AutoNote explores how a voice-first interface can make capturing ideas feel natural. The brand and product story connect three simple actions: say it, save it, find it.</p>
            <a href="/autonote/landing-preview.html" className={styles.link}>View the product landing page <span aria-hidden="true">↗</span></a>
          </div>
          <AutoNoteAppMockup />
        </header>
        <section className={styles.decisions} aria-labelledby="autonote-flow">
          <div><p className={styles.eyebrow}>Experience logic</p><h2 id="autonote-flow">One continuous flow.</h2></div>
          <div className={styles.steps}>
            {steps.map((step,i)=><article className={styles.step} key={step.title}><span>0{i+1}</span><div><h3>{step.title}</h3><p>{step.detail}</p></div></article>)}
          </div>
        </section>
        <section className={styles.identity} aria-labelledby="autonote-identity">
          <div><p className={styles.eyebrow}>Identity system</p><h2 id="autonote-identity">Recognisable by design.</h2></div>
          <p>The open A and small triangular fill create a clear silhouette. The vector identity is designed to read across app icons, wordmarks and small interface sizes.</p>
          <Image src="/autonote/identity-proof.png" className={styles.proof} width={1120} height={782} alt="AutoNote logo identity proof with app icon, wordmark and legibility shown from 16 to 96 pixels" unoptimized />
        </section>
        <section className={styles.landing} aria-labelledby="autonote-activation">
          <p className={styles.eyebrow}>Product storytelling</p>
          <h2 id="autonote-activation">An idea brought into motion.</h2>
          <p>The landing-page prototype demonstrates the intended experience with a 24-second product story. This is an independent design exploration, not a claim that the app has shipped.</p>
          <a href="/autonote/landing-preview.html" className={styles.link}>Open AutoNote landing-page prototype <span aria-hidden="true">↗</span></a>
          <Link href="/#autonote-feature" className={styles.link}>Back to selected work <span aria-hidden="true">↗</span></Link>
        </section>
      </article>
    </main>
  </div>;
}
