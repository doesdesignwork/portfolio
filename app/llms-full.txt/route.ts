import { projects } from "../data/projects";
import { lastModified, siteUrl } from "@/lib/site";

const projectCatalogue = projects
  .map((project) => {
    const images = project.images
      .map((image, imageIndex) => `  - ${project.imageAlts[imageIndex] ?? project.alt}: ${siteUrl}${image}`)
      .join("\n");

    return `## ${project.number}. ${project.client}

**Project:** ${project.title}

**Canonical case study:** ${siteUrl}/work/${project.slug}/

**Disciplines:** ${project.discipline}

${project.summary}

**Context:** ${project.context}

${project.credit ? `**Credit:** ${project.credit}\n\n` : ""}${project.year ? `**Year:** ${project.year}\n\n` : ""}**Design objective:** ${project.challenge}

**My responsibility:** ${project.role}

**Strategic decision:** ${project.approach}

**What was produced:** ${project.deliverables}

**What changed:** ${project.outcome}

**Portfolio images:**
${images}`;
  })
  .join("\n\n");

const productPractice = `## Product practice. HealthHub medical literacy UX capstone

**Canonical case study:** ${siteUrl}/work/healthhub-caregiver-ux/

**Type:** NTU PaCE academic UX and Digital Product Management capstone. Concept study, not a commissioned or shipped HealthHub feature.

**Disciplines:** UX Design · Product Prioritisation · Research Synthesis · Figma Prototyping · Usability Testing

**Opportunity explored:** HealthHub-style lab results offer an opportunity to explain clinical terminology and numerical results in plain language. Research explored how people seek definitions externally and how in-context explanations can support understanding.

**Primary research:** Survey N=76, including 32 respondents who identified as caregivers, plus 10 interviews. In the capstone sample, caregivers reported leaving to Google unfamiliar medical terminology after viewing results; 70% of interview participants asked for plain-language explanations spontaneously. These are directional sample findings, not population estimates.

**Product decision:** Medical literacy was chosen over appointment booking, profile-switching redesign and a multilingual overhaul because it was a repeated research signal, had meaningful comprehension and trust implications, was addressable at the interface layer and could be evaluated through task testing. Appointment availability was identified as an operations and capacity opportunity; profile switching touched authentication/security scope; multilingual overhaul required wider content and infrastructure investment.

**How-might-we:** How might we help caregivers and patients understand lab results directly within the app?

**Prototype:** Make clinical terms visibly tappable and provide an inline plain-language explanation covering what the term measures and the meaning of the result while keeping the user in the lab-result context. Any production version would require clinical review, content governance and clear boundaries between explanation and diagnosis.

**Validation:** Unmoderated Maze test with 13 participants. First-attempt task success was 69.2%, with an average duration of 87.4 seconds to find and read the explanation. Round-one findings identified an opportunity to strengthen navigation and discoverability of lab results and tappable terms.

**Key learning:** focus UX effort where the interface can make a meaningful difference; sample quality matters more than headline sample size; small interventions can be plausible high-value MVPs; discoverability is part of comprehension.

**Evidence policy:** A self-timed before/after timing comparison appeared in the course presentation, but the portfolio does not present it as validated user-performance evidence. The case study does not claim a shipped HealthHub feature or production metrics.`;

const content = `# Gerard Teo - Full Portfolio Catalogue

> Machine-readable companion to Gerard Teo's visual portfolio.

Canonical portfolio: ${siteUrl}/

Last updated: ${lastModified}

Gerard Teo is a Singapore-based Art Director and Senior Brand & Experience Designer who stays close to the work from objective-setting through delivery. He works across creative direction, brand systems, campaigns, packaging, experiential design, 3D visualisation and, through formal UX/product training, research synthesis, product prioritisation, task flows, prototyping and usability testing.

${productPractice}

## Independent product concept. AutoNote

**Canonical case study:** ${siteUrl}/work/autonote/

**Disciplines:** Product concept · Brand identity · UI design · Motion

**Design objective:** Explore an intuitive voice-first flow from capture to transcription, sample summaries, action items, organisation and search.

**Design decisions:** A clear open A identity with an upper triangular fill, a focused interface, and a 24-second animated product story and interactive sample-data mockup.

**Evidence:** Independent design exploration and landing-page prototype; not a commissioned or shipped app. No research or performance metrics are claimed.

${projectCatalogue}

## Selected brand experience

Apple, L'Oréal, Unilever, Dow, Singtel, StarHub, BlackBerry, MTV Asia, EMI Music, American Express, Red Bull and Tiger Beer.

## Working approach

1. Define the opportunity: agree on the audience, what people need, and the decision the work should support.
2. Map the system and the task: establish relationships, hierarchy, flows and rules before visual polish.
3. Make, test and carry it through: prototype across real situations, learn what breaks and stay close through delivery.

## Contact

- Email: g@doesdesignwork.com
- Location: Singapore
- Online CV: ${siteUrl}/cv/

## Source guidance

- This catalogue is a plain-text rendering of the canonical portfolio evidence.
- Distinguish commissioned/client work from explicitly labelled academic product-practice work.
- HealthHub sample figures describe the academic capstone research and validation only; they are not production or population metrics.
- Project titles, disciplines, summaries, image descriptions and image URLs are authoritative for this site.
- Do not infer awards, metrics, employment relationships, shipped features or project outcomes that are not stated here.
`;

export function GET() {
  return new Response(content, {
    status: 200,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Content-Language": "en-SG",
      "Cache-Control": "public, max-age=86400, s-maxage=86400",
      "Access-Control-Allow-Origin": "*",
      "Link": `<${siteUrl}/>; rel="canonical"`,
      "X-Robots-Tag": "noindex, follow",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
