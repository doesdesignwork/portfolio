import type { Metadata } from "next";
import Link from "next/link";
import { InteriorHeader } from "@/app/components/interior-header";
import { PortfolioImage } from "@/app/components/portfolio-image";
import { siteUrl } from "@/lib/site";
import styles from "./healthhub.module.css";

export const metadata: Metadata = {
  title: "HealthHub Medical Literacy UX Capstone",
  description:
    "An NTU PaCE UX and product capstone exploring how plain-language explanations inside HealthHub-style lab results could reduce the need to leave the app and search for medical terminology.",
  keywords: [
    "Gerard Teo UX design",
    "HealthHub medical literacy",
    "healthcare UX Singapore",
    "lab results UX",
    "caregiver UX research",
    "product design case study",
    "usability testing",
  ],
  alternates: {
    canonical: "/work/healthhub-caregiver-ux/",
  },
  openGraph: {
    type: "article",
    url: "/work/healthhub-caregiver-ux/",
    title: "HealthHub Medical Literacy UX Capstone - Gerard Teo",
    description:
      "Research, prioritisation, prototype and Maze validation for an NTU PaCE healthcare UX capstone focused on understanding lab results in context.",
    images: [
      {
        url: "/assets/healthhub-inline-explanation.webp",
        width: 267,
        height: 582,
        alt: "HealthHub capstone prototype showing an inline plain-language explanation modal for HbA1c",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "HealthHub Medical Literacy UX Capstone - Gerard Teo",
    description:
      "Research, prioritisation, prototype and Maze validation for an NTU PaCE healthcare UX capstone focused on understanding lab results in context.",
    images: ["/assets/healthhub-inline-explanation.webp"],
  },
};

const gapFlow = [
  {
    number: "01",
    label: "Result appears",
    detail: "A caregiver or patient sees a lab result inside the health portal.",
  },
  {
    number: "02",
    label: "A clinical term needs context",
    detail: "Clinical shorthand such as HbA1c creates an opportunity for a plain-language explanation.",
  },
  {
    number: "03",
    label: "External search",
    detail: "The user searches elsewhere for a definition.",
  },
  {
    number: "04",
    label: "Multiple information sources",
    detail: "Different sources, terminology and risk framing can make a consistent explanation especially valuable.",
  },
  {
    number: "05",
    label: "Understanding guides the next step",
    detail: "The result is visible, creating an opportunity to explain its meaning and support the next step.",
  },
] as const;

const researchSignals = [
  {
    value: "100%",
    label: "of caregivers in the primary research sample reported Googling unfamiliar medical terms after viewing results",
    note: "Directional finding within the research sample.",
  },
  {
    value: "70%",
    label: "of interview participants spontaneously asked for plain-language explanations",
    note: "10 interviews were conducted in the capstone research.",
  },
  {
    value: "32 / 76",
    label: "survey respondents identified as caregivers, so caregiver-specific findings were filtered to that group",
    note: "Focusing on the relevant caregiver sample sharpened the priorities.",
  },
] as const;

const scopeChoices = [
  {
    title: "Appointment booking",
    reason: "An opportunity for operational and appointment-capacity improvements beyond the interface scope.",
  },
  {
    title: "Profile switching",
    reason: "A valuable future direction involving authentication and security flows.",
  },
  {
    title: "Multilingual overhaul",
    reason: "A valuable future direction requiring wider content, governance and infrastructure investment.",
  },
] as const;

const validationMetrics = [
  {
    value: "69.2%",
    label: "first-attempt task success",
  },
  {
    value: "13",
    label: "unmoderated Maze participants",
  },
  {
    value: "87.4s",
    label: "average time to find and read the explanation",
  },
] as const;

const roadmap = [
  {
    phase: "Q1",
    title: "Refine & align",
    items: ["Tighten the flow from research and Maze findings", "Clinical/content review and taxonomy", "Define analytics events and success metrics"],
  },
  {
    phase: "Q2",
    title: "Build MVP",
    items: ["Use real lab-result data", "Cover edge cases and accessibility", "Run an internal alpha"],
  },
  {
    phase: "Q3",
    title: "Pilot & iterate",
    items: ["Pilot with caregivers and seniors", "Run moderated usability tests", "Refine guidance, microcopy and navigation"],
  },
  {
    phase: "Q4",
    title: "Scale & govern",
    items: ["Expand to more result types", "Create a content-governance workflow", "Measure comprehension and external-search exits"],
  },
] as const;

const structuredData = {
  "@context": "https://schema.org",
  "@type": "CreativeWork",
  "@id": `${siteUrl}/work/healthhub-caregiver-ux/#creative-work`,
  url: `${siteUrl}/work/healthhub-caregiver-ux/`,
  name: "HealthHub Medical Literacy UX Capstone",
  headline: "Make lab results easier to understand",
  description:
    "NTU PaCE UX and Digital Product Management capstone using survey research, interviews, prioritisation, prototyping and usability testing to explore plain-language explanations for lab results.",
  creator: {
    "@type": "Person",
    "@id": `${siteUrl}/#person`,
    name: "Gerard Teo",
  },
  educationalUse: "Portfolio case study",
  learningResourceType: "UX design capstone",
  dateCreated: "2026",
  inLanguage: "en-SG",
};

export default function HealthHubCaregiverUxPage() {
  return (
    <div className={`${styles.page} site-page site-page--interior site-page--healthhub`}>
      <InteriorHeader />

      <main id="main-content" tabIndex={-1} className={styles.main}>
        <nav className={styles.breadcrumb} aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          <span>/</span>
          <Link href="/#work">Work</Link>
          <span>/</span>
          <span>HealthHub medical literacy</span>
        </nav>

        <article>
          <header className={styles.hero}>
            <div className={styles.heroMeta}>
              <p>NTU PaCE · UX Design &amp; Digital Product Management · 2026</p>
              <p>Academic capstone · Concept study, not a commissioned or shipped HealthHub feature</p>
            </div>

            <div className={styles.heroTitle}>
              <h1>Helping people understand their lab results.</h1>
              <p>
                Health portals provide immediate access to lab results. My capstone explored a focused opportunity to make their clinical terminology easier for caregivers and patients to understand, right within the existing experience.
              </p>
            </div>

            <dl className={styles.facts} aria-label="Capstone research scope">
              <div>
                <dt>76</dt>
                <dd>survey responses</dd>
              </div>
              <div>
                <dt>10</dt>
                <dd>research interviews</dd>
              </div>
              <div>
                <dt>32</dt>
                <dd>caregivers in the survey sample</dd>
              </div>
              <div>
                <dt>13</dt>
                <dd>Maze usability-test participants</dd>
              </div>
            </dl>
          </header>

          <section className={styles.flowHero} aria-labelledby="gap-title">
            <header>
              <p>The opportunity</p>
              <h2 id="gap-title">Clear explanations help people stay in context.</h2>
            </header>
            <div className={styles.flowGrid}>
              {gapFlow.map((step) => (
                <div className={styles.flowStep} key={step.number}>
                  <span>{step.number}</span>
                  <div>
                    <h3>{step.label}</h3>
                    <p>{step.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className={styles.research} aria-labelledby="research-title">
            <header className={styles.sectionHead}>
              <p>Research signal</p>
              <h2 id="research-title">The research identified a clear priority: help people understand their results.</h2>
            </header>

            <div className={styles.signalGrid}>
              {researchSignals.map((signal) => (
                <article key={signal.value}>
                  <strong>{signal.value}</strong>
                  <p>{signal.label}</p>
                  <small>{signal.note}</small>
                </article>
              ))}
            </div>

            <blockquote className={styles.quote}>
              <p>“I feel there should be an information icon I can tap to find out what that particular test actually means.”</p>
              <cite>Caregiver interview participant</cite>
            </blockquote>
          </section>

          <section className={styles.decision} aria-labelledby="decision-title">
            <header className={styles.sectionHeadDark}>
              <p>Key product decision</p>
              <h2 id="decision-title">A focused product decision, guided by evidence.</h2>
            </header>

            <div className={styles.decisionGrid}>
              <article className={styles.chosen}>
                <span>Chosen</span>
                <h3>Medical literacy</h3>
                <p>
                  Every interview surfaced the need for clearer understanding. It was a meaningful opportunity, addressable at the interface layer, with a clear before-and-after behaviour to test.
                </p>
                <ul>
                  <li>Consistent, spontaneous research finding</li>
                  <li>Comprehension and trust implications</li>
                  <li>UI-solvable within capstone scope</li>
                  <li>Measurable through task testing</li>
                </ul>
              </article>

              <div className={styles.notChosen}>
                <span>Future opportunities</span>
                {scopeChoices.map((choice) => (
                  <article key={choice.title}>
                    <h3>{choice.title}</h3>
                    <p>{choice.reason}</p>
                  </article>
                ))}
              </div>
            </div>

            <div className={styles.hmw}>
              <span>How might we</span>
              <p>help caregivers and patients understand lab results directly within the app?</p>
            </div>
          </section>

          <section className={styles.prototype} aria-labelledby="solution-title">
            <header className={styles.sectionHead}>
              <p>The solution</p>
              <h2 id="solution-title">One tap. Clarity at the point of need.</h2>
              <span>
                Clinical terms are visibly tappable, opening a plain-language explanation while keeping the user within the lab-result context.
              </span>
            </header>

            <div className={styles.screenFlow} role="group" aria-label="Capstone prototype screens showing the existing result, discoverability cue and inline explanation">
              <figure className={styles.screenStage}>
                <span className={styles.screenLabel}>01 · Existing result</span>
                <div className={styles.screenFrame}>
                  <PortfolioImage
                    src="/assets/healthhub-existing-result.webp"
                    alt="Existing HealthHub Lab Report Details screen displaying Hb A1c 5.3 percent with no explanation of the medical term"
                    sizes="(max-width: 900px) 100vw, 33vw"
                    capToSource
                  />
                </div>
                <figcaption className={styles.screenCaption}>
                  Clinical shorthand such as HbA1c appears on screen; the research identified an opportunity to bring the explanation into the report.
                </figcaption>
              </figure>

              <figure className={styles.screenStage}>
                <span className={styles.screenLabel}>02 · Discoverability cue</span>
                <div className={styles.screenFrame}>
                  <PortfolioImage
                    src="/assets/healthhub-report-discoverability.webp"
                    alt="Capstone prototype of HealthHub Health Reports introducing a Did you know banner and dotted underlined tappable clinical terms"
                    sizes="(max-width: 900px) 100vw, 33vw"
                    capToSource
                  />
                </div>
                <figcaption className={styles.screenCaption}>
                  Dotted underlines and a brief onboarding prompt signal which terms and units can be tapped inside the report list.
                </figcaption>
              </figure>

              <figure className={styles.screenStage}>
                <span className={styles.screenLabel}>03 · Inline explanation</span>
                <div className={styles.screenFrame}>
                  <PortfolioImage
                    src="/assets/healthhub-inline-explanation.webp"
                    alt="Capstone prototype showing an inline plain-language modal defining HbA1c over the lab report without leaving the app"
                    sizes="(max-width: 900px) 100vw, 33vw"
                    capToSource
                  />
                </div>
                <figcaption className={styles.screenCaption}>
                  Tapping a term opens a plain-language definition over the report, keeping the user in context.
                </figcaption>
              </figure>
            </div>

            <p className={styles.governanceNote}>
              <strong>Product dependency:</strong> a straightforward interaction supported by carefully governed medical content.
              Any production version would need clinical review, content governance, accessible wording
              and a clear boundary between explanation and diagnosis.
            </p>
          </section>

          <section className={styles.validation} aria-labelledby="validation-title">
            <header className={styles.sectionHead}>
              <p>Round-one validation</p>
              <h2 id="validation-title">The first test showed promise and a clear refinement opportunity.</h2>
            </header>

            <div className={styles.validationGrid}>
              {validationMetrics.map((metric) => (
                <div key={metric.value}>
                  <strong>{metric.value}</strong>
                  <span>{metric.label}</span>
                </div>
              ))}
            </div>

            <div className={styles.validationReadout}>
              <p>
                Participants were asked to find the clinical term HbA1c and understand its meaning.
                Seven in ten completed the task successfully on their first attempt in the
                unmoderated Maze test.
              </p>
              <p>
                Several participants needed clearer guidance to find lab results and recognise tappable terms. The findings define a focused next step: improve discoverability and information architecture.
              </p>
            </div>
          </section>

          <section className={styles.learning} aria-labelledby="learning-title">
            <header className={styles.sectionHeadDark}>
              <p>What I learned</p>
              <h2 id="learning-title">Good product judgement starts with focus.</h2>
            </header>
            <div className={styles.learningGrid}>
              <article>
                <span>01</span>
                <h3>Focus UX where it can make a meaningful difference.</h3>
                <p>Appointment availability and infrastructure are important opportunities for operations and cross-functional teams.</p>
              </article>
              <article>
                <span>02</span>
                <h3>Relevant research leads to sharper decisions.</h3>
                <p>Filtering caregiver-specific findings to the 32 relevant survey respondents materially changed the priorities.</p>
              </article>
              <article>
                <span>03</span>
                <h3>Small interventions can carry serious value.</h3>
                <p>An inline explanation is a focused interaction with a practical path to an MVP.</p>
              </article>
              <article>
                <span>04</span>
                <h3>Discoverability is part of comprehension.</h3>
                <p>Clear navigation and recognisable interaction cues give helpful explanations the best chance to support users.</p>
              </article>
            </div>
          </section>

          <section className={styles.roadmap} aria-labelledby="roadmap-title">
            <header className={styles.sectionHead}>
              <p>From concept to product</p>
              <h2 id="roadmap-title">Next steps: content governance, inclusive coverage and deeper testing.</h2>
            </header>
            <div className={styles.roadmapGrid}>
              {roadmap.map((phase) => (
                <article key={phase.phase}>
                  <span>{phase.phase}</span>
                  <h3>{phase.title}</h3>
                  <ul>
                    {phase.items.map((item) => <li key={item}>{item}</li>)}
                  </ul>
                </article>
              ))}
            </div>
          </section>

          <section className={styles.outcome} aria-labelledby="outcome-title">
            <div>
              <p>Portfolio context</p>
              <h2 id="outcome-title">Independent academic concept and tested prototype.</h2>
            </div>
            <div>
              <p>
                This project is useful in my portfolio because it shows a different kind of design
                evidence: primary research, opportunity selection, scope definition, prototype logic, first-round usability testing and reflection.
              </p>
              <p>
                It also shows where my established systems background transfers cleanly into product
                work: deciding what to keep consistent, where to evolve the system, and how to focus design effort.
              </p>
            </div>
          </section>

          <nav className={styles.next} aria-label="Next actions">
            <Link href="/#work">
              <small>Back to portfolio</small>
              <strong>Selected work</strong>
              <span>Brand, product, packaging and experience →</span>
            </Link>
            <Link href="/cv/">
              <small>Background</small>
              <strong>View CV</strong>
              <span>Experience and NTU PaCE training →</span>
            </Link>
          </nav>
        </article>
      </main>

      <footer className={styles.cta}>
        <p>Senior visual systems thinking, now applied to digital products</p>
        <h2>Clearer understanding makes better interfaces.</h2>
        <a href="mailto:g@doesdesignwork.com?subject=Product%20design%20or%20UX%20opportunity">
          Discuss a role ↗
        </a>
      </footer>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />
    </div>
  );
}
