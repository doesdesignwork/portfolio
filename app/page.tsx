import PortfolioHeader from "./PortfolioHeader";
import ShowreelHero from "./ShowreelHero";
import Image from "next/image";
import Link from "next/link";
import PortfolioMotion from "./PortfolioMotion";
import ContactEmail from "./ContactEmail";
import HealthHubFilm from "./components/healthhub-film";
import AutoNoteFeature from "./components/autonote-feature";
import { FeaturedSlideshow, FeaturedSlideshowSettings } from "./components/featured-slideshow";
import { getImageDimensions } from "./lib/image-dimensions";
import "./healthhub-feature.css";
import { projects, type Project } from "./data/projects";
import styles from "./home.module.css";
import "./numberless-layout.css";
import "./audit-upgrades.css";
import "./portfolio-navigation.css";

const byNumber = (number: string) => {
  const project = projects.find((item) => item.number === number);
  if (!project) {
    throw new Error(`Missing portfolio project ${number}`);
  }
  return project;
};

const featuredProjects = ["13", "08", "04"].map(byNumber);
const archiveProjects = ["01", "03", "06", "09", "14", "10", "11", "15"].map(byNumber);

const archiveNotes: Record<string, string> = {
  "01": "A fashion identity built from naming through digital retail and physical touchpoints.",
  "03": "Four premium card ideas, including two DBS co-branded directions.",
  "06": "A property identity drawn directly from the building.",
  "09": "A cohesive identity that honours the school’s heritage.",
  "14": "Licensed characters integrated into the footwear design.",
  "10": "Technical ingredient benefits turned into products people could picture.",
  "11": "Six restaurant brands connected by one clear group structure.",
  "15": "Three beauty ranges made clearer at shelf while keeping their brand cues.",
};

const capabilityGroups = [
  {
    title: "Direction",
    description: "Find the idea worth backing, then make the brief clearer for everyone.",
    items: [
      "Creative direction",
      "Brief clarification",
      "Concept development",
      "Team leadership",
    ],
  },
  {
    title: "Systems",
    description: "Turn that idea into a visual language that stays recognisable as it grows.",
    items: [
      "Brand identity",
      "Campaign systems",
      "Packaging systems",
      "Visual language",
    ],
  },
  {
    title: "Product",
    description: "Use research, flows and prototypes to make a task clearer before polishing the interface.",
    items: [
      "Research synthesis",
      "User and task flows",
      "Wireframing and prototyping",
      "Product thinking",
    ],
  },
  {
    title: "Delivery",
    description: "Stay with the work through the details, formats and production decisions.",
    items: [
      "Campaign rollout",
      "Exhibition production",
      "Artwork and adaptation",
      "3D visualisation",
    ],
  },
] as const;



function ProjectLink({
  project,
  className = "",
  revealIndex = 0,
  signal,
}: {
  project: Project;
  className?: string;
  revealIndex?: number;
  signal?: string;
}) {
  return (
    <Link
      className={`${styles.projectCard} ${className}`}
      href={`/work/${project.slug}/`}
      data-reveal="case-study"
      data-reveal-delay={revealIndex}
      data-magnetic="true"
    >
      <FeaturedSlideshow
        slug={project.slug}
        className={styles.projectMedia}
        signal={signal}
        slides={project.images.map((src, index) => ({
          src, alt: project.imageAlts[index] ?? project.alt, ...getImageDimensions(src),
        }))}
      />
      <span className={styles.projectCaption} data-project-caption>
        <span>
          <strong>{project.client}</strong>
          <small>{project.discipline}</small>
        </span>
        <span className={styles.projectTitle} data-project-title>
          {project.title}
        </span>
        <span
          className={styles.projectArrow}
          aria-hidden="true"
          data-magnetic-indicator
          data-project-arrow
        >
          ↗
        </span>
      </span>
    </Link>
  );
}

export default function Home() {
  const [sgInnovate, dow, sunsilk] = featuredProjects;

  return (
    <div className={`${styles.page} site-page site-page--home`}>
      <PortfolioMotion />

      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>

      <PortfolioHeader />

      <main id="main-content" tabIndex={-1}>
        <ShowreelHero />
        <section id="top" className={styles.hero} aria-labelledby="hero-title">
          <div className={styles.heroIdentity}>
            <p>Gerard Teo</p>
            <p>Art Director / Senior Brand &amp; Experience Designer</p>
          </div>

          <div className={styles.heroStatement}>
            <h1 id="hero-title">
              <span data-hero-line>
                <span>Clear thinking.</span>
              </span>
              <span data-hero-line>
                <span>
                  <em>Properly made.</em>
                </span>
              </span>
            </h1>
            <div>
              <p>
                I turn ambitious briefs into clear brands, products, campaigns and experiences designed to work together in the real world.
              </p>
              <div className={styles.heroActions}>
                <Link href="#work">View Work ↓</Link>
                <Link href="#contact">Start a conversation →</Link>
              </div>
            </div>
          </div>

          <dl className="brand-hero-proof" data-hero-proof aria-label="Experience highlights">
            <div>
              <dt>26+</dt>
              <dd>Years designing, directing and producing work</dd>
            </div>
            <div>
              <dt>3 → 15</dt>
              <dd>Grew the Blacksheep creative team from 3 to 15</dd>
            </div>
            <div>
              <dt>6</dt>
              <dd>Major agency networks, plus independent and in-house roles</dd>
            </div>
          </dl>

          <div className="audit-product-signal" data-reveal="intro">
            <p>Expanding the system</p>
            <div>
              <strong>Bringing senior visual craft to useful digital products.</strong>
              <span>UX design · Product thinking · NTU PaCE 2026</span>
            </div>
          </div>

          <div data-intro-panel data-reveal="intro">
            <p data-intro-kicker>
              Strong work connects thinking, design and production.
            </p>
            <div data-intro-copy>
              <p>
                I stay close to all three. I clarify the brief, set a clear direction and carry the idea through the practical production details that bring it to life.
              </p>
              <p>
                That keeps collaboration focused, decisions connected and the finished work true to the original idea.
              </p>
            </div>
            <dl data-intro-facts>
              <div>
                <dt>Direction</dt>
                <dd>A clear idea before the design starts</dd>
              </div>
              <div>
                <dt>System</dt>
                <dd>Rules that keep the work recognisable and usable</dd>
              </div>
              <div>
                <dt>Delivery</dt>
                <dd>Hands-on through prototype, artwork and production</dd>
              </div>
            </dl>
          </div>
        </section>

        <section
          className={`${styles.manifesto} brand-home-manifesto`}
          aria-labelledby="manifesto-title"
        >
          <p>Working principle</p>
          <h2 id="manifesto-title">Clarity gives design purpose.</h2>
          <p>
            A clear idea gives every visual choice purpose. The finished work communicates with confidence and character.
          </p>
        </section>

        <section id="work" className={styles.selectedWork} aria-labelledby="work-title">
          <header className={`${styles.sectionHeader} brand-section-head`}>
            <p>Featured case studies</p>
            <h2 id="work-title">Work with a point.</h2>
            <span>
              Brand systems, product thinking, spatial experience and consumer craft. A clear idea connects every medium.
            </span>
          </header>

          <div className={styles.featuredStack}>
            <FeaturedSlideshowSettings>
            <ProjectLink
              project={sgInnovate}
              className={styles.featureWide}
              revealIndex={0}
              signal="One identity system / multiple applications"
            />

            <section id="healthhub-feature" className="product-study-card healthhub-feature" data-reveal="case-study" data-reveal-delay="1" aria-labelledby="healthhub-feature-title">
              <div className="healthhub-feature-inner">
                <div className="healthhub-feature-copy">
                  <p className="healthhub-feature-overline">UX / Product capstone · NTU PaCE 2026</p>
                  <h3 id="healthhub-feature-title">Make lab results easier to understand.</h3>
                  <p>A medical-literacy concept, shaped by 76 survey responses, 10 interviews and first-round Maze usability testing.</p>
                  <div className="healthhub-feature-intro">
                    <span>Clarity in a tap.</span>
                    <p>See how a simple interaction brings plain-language explanations directly into a health report.</p>
                  </div>
                  <div className="healthhub-feature-links">
                    <Link className="healthhub-feature-link" href="/work/healthhub-caregiver-ux/">
                      Explore the case study <span aria-hidden="true">↗</span>
                    </Link>
                    <Link className="healthhub-feature-link healthhub-feature-link-secondary" href="/work/healthhub-caregiver-ux/#healthhub-prototype">
                      Try the interactive prototype <span aria-hidden="true">↗</span>
                    </Link>
                  </div>
                </div>
                <HealthHubFilm />
              </div>
              <div className="healthhub-feature-foot">
                <div><strong>HealthHub medical literacy</strong><span>Research · Prioritisation · Prototype · Usability testing</span></div>
                <p>Academic concept · Product introduction · Fictional sample data</p>
              </div>
            </section>

            <AutoNoteFeature />

            <ProjectLink
              project={dow}
              className={styles.featureOffset}
              revealIndex={2}
              signal="Visitor flow / four application zones"
            />
            <ProjectLink
              project={sunsilk}
              className={styles.featureNarrow}
              revealIndex={3}
              signal="Brand / label / pack form / campaign"
            />
            </FeaturedSlideshowSettings>
          </div>
        </section>

        <section id="archive" className={styles.archive} aria-labelledby="archive-title">
          <header className={`${styles.archiveHeader} brand-section-head`}>
            <p>Archive</p>
            <h2 id="archive-title">More of the work.</h2>
          </header>

          <div className={styles.archiveList}>
            {archiveProjects.map((project) => (
              <Link
                key={project.number}
                className={styles.archiveItem}
                href={`/work/${project.slug}/`}
                data-archive-item
              >
                <span className={styles.archiveName} data-archive-name>
                  <strong>{project.client}</strong>
                  <small>{archiveNotes[project.number] ?? project.title}</small>
                </span>
                <span className={styles.archiveDiscipline} data-archive-discipline>
                  {project.discipline}
                </span>
                <span className={styles.archivePreview} data-archive-preview>
                  <Image
                    src={project.images[0]}
                    alt={project.imageAlts[0] ?? project.alt}
                    width={900}
                    height={650}
                    sizes="(max-width: 760px) 100vw, 32vw"
                    unoptimized
                    data-sharp-image="true"
                  />
                </span>
                <span
                  className={styles.archiveArrow}
                  aria-hidden="true"
                  data-archive-arrow
                >
                  ↗
                </span>
              </Link>
            ))}
          </div>
        </section>

        <section id="about" className={styles.about} aria-labelledby="about-title">
          <div className={`${styles.aboutTitle} brand-section-head`}>
            <p>Experience</p>
            <h2 id="about-title">I lead the work and stay close to it.</h2>
          </div>

          <div className={`${styles.aboutStory} brand-about-story brand-about-story--focused`}>
            <div>
              <p>
                I have worked in major agency networks, independent studios and in-house
                teams. Along the way I moved from hands-on designer to creative director
                and studio co-founder.
              </p>
              <p>
                More recently, I formalised my UX and digital product training. I now bring years of systems thinking to user research, tasks, flows and prototypes with greater rigour.
              </p>
              <p>
                I enjoy making the work, too. I stay close to the brief, the team and the production details so the finished design retains its original character and intent.
              </p>
            </div>
          </div>

          <div className="brand-capability-matrix" role="group" aria-label="Creative capabilities">
            {capabilityGroups.map((group) => (
              <section key={group.title}>
                <h3>{group.title}</h3>
                <p>{group.description}</p>
                <ul>
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </section>

        <section
          className={`${styles.process} brand-home-process`}
          aria-labelledby="process-title"
          data-process-section
        >
          <header className="brand-section-head">
            <p>How the work gets made</p>
            <h2 id="process-title">Start with purpose. Build what lasts.</h2>
          </header>
          <ol>
            <li data-reveal="process" data-reveal-delay="0" data-process-point>
              <h3>Define the opportunity</h3>
              <p>Understand who it is for, what they need and what success looks like.</p>
            </li>
            <li data-reveal="process" data-reveal-delay="1" data-process-point>
              <h3>Map the system and the task</h3>
              <p>Establish the relationships, hierarchy and flow that guide the visual design.</p>
            </li>
            <li data-reveal="process" data-reveal-delay="2" data-process-point>
              <h3>Make, test and carry it through</h3>
              <p>Prototype the idea in real situations, learn what works and refine the details through delivery.</p>
            </li>
          </ol>
        </section>
      </main>

      <footer id="contact" className={styles.footer}>
        <div data-reveal="contact" data-reveal-delay="0">
          <p>Roles, collaborations and selected projects</p>
          <h2>Let’s make what’s next.</h2>
        </div>
        <div className={`${styles.contactLinks} brand-contact-links`}>
          <a
            href="mailto:g@doesdesignwork.com?subject=Role%20opportunity"
            data-contact-link
            data-reveal="contact"
            data-reveal-delay="0"
          >
            <span>Discuss a role</span>
            <small>Senior brand, experience, UI/UX or creative lead opportunities</small>
          </a>
          <a
            href="mailto:g@doesdesignwork.com?subject=Project%20enquiry"
            data-contact-link
            data-reveal="contact"
            data-reveal-delay="1"
          >
            <span>Discuss a project</span>
            <small>Brand systems, campaigns, packaging and experience design</small>
          </a>
          <div data-contact-tile data-reveal="contact" data-reveal-delay="2">
            <a
              href="mailto:g@doesdesignwork.com"
              draggable={false}
              data-contact-link
            >
              <span>Email me directly</span>
              <small className={styles.contactEmailAddress}>g@doesdesignwork.com</small>
            </a>
            <ContactEmail />
          </div>
          <a
            href="https://www.linkedin.com/in/gerard-teo-0b106429/"
            target="_blank"
            rel="noopener noreferrer"
            data-contact-link
            data-reveal="contact"
            data-reveal-delay="3"
          >
            <span>LinkedIn</span>
            <small>Connect with me there</small>
          </a>
        </div>
        <nav className={styles.footerServices} aria-label="Singapore design services">
          <span>Services</span>
          <div>
            <Link href="/services/brand-identity-design-singapore/">Brand identity ↗</Link>
            <Link href="/services/experiential-exhibition-design-singapore/">Experiential &amp; exhibitions ↗</Link>
            <Link href="/services/packaging-product-design-singapore/">Packaging &amp; product visuals ↗</Link>
          </div>
        </nav>
        <div className={`${styles.footerLine} brand-footer-line`}>
          <span>Gerard Teo</span>
          <span>Art Director / Senior Brand &amp; Experience Designer</span>
          <Link href="#top">Back to top ↑</Link>
        </div>
      </footer>
    </div>
  );
}
