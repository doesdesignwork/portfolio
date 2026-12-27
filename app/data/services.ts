export type Service = {
  slug: string;
  title: string;
  primaryKeyword: string;
  supportingKeywords: string[];
  description: string;
  intro: string;
  problems: string[];
  scope: string[];
  approach: string;
  proofProjectNumbers: string[];
};

export const services: Service[] = [
  {
    slug: "brand-identity-design-singapore",
    title: "Brand identity designer in Singapore",
    primaryKeyword: "brand identity designer Singapore",
    supportingKeywords: [
      "senior brand designer Singapore",
      "brand systems designer",
      "freelance brand designer Singapore",
      "visual identity designer Singapore",
      "brand architecture designer",
    ],
    description:
      "I create brand identities built to grow, from naming and the core visual idea to campaigns, digital, print, environments and motion.",
    intro:
      "A useful identity starts with a focused set of strong decisions, giving teams a consistent visual language across formats, partners and production requirements.",
    problems: [
      "You are launching something new and need a clear name, idea and identity.",
      "You want every team and supplier to express the brand consistently.",
      "You want a clear relationship across a growing portfolio of offers and sub-brands.",
      "You want an adaptable identity that works across campaigns, screens, print and spaces.",
    ],
    scope: [
      "Naming and positioning",
      "Visual identity systems",
      "Brand architecture",
      "Campaign and launch applications",
      "Digital, print and environmental rollout",
      "Practical guidelines and production direction",
    ],
    approach:
      "I identify the core recognisable elements, test them on real applications and document practical guidelines. The aim is an identity system that teams can use confidently.",
    proofProjectNumbers: ["13", "01", "06", "09", "11"],
  },
  {
    slug: "experiential-exhibition-design-singapore",
    title: "Experiential and exhibition designer in Singapore",
    primaryKeyword: "experiential designer Singapore",
    supportingKeywords: [
      "exhibition designer Singapore",
      "experiential design Singapore",
      "event visual design Singapore",
      "exhibition creative direction",
      "3D event designer Singapore",
    ],
    description:
      "I shape exhibitions and branded spaces around what visitors should notice, understand and remember, then use clear visual direction and 3D views to make the idea buildable.",
    intro:
      "A memorable exhibition brings every story together in one coherent visitor experience. I organise the content, establish hierarchy and give the environment a recognisable visual language.",
    problems: [
      "You want technical or corporate content to be clear and engaging on a busy exhibition floor.",
      "You want the space and graphics to create one connected visitor experience.",
      "The team needs to understand the scale and flow before committing to fabrication.",
      "You want a cohesive brand across the booth, screens, signage and event materials.",
    ],
    scope: [
      "Central concept and visitor story",
      "Spatial identity and communication hierarchy",
      "Exhibition graphics and environmental applications",
      "Visitor-flow planning",
      "3D visualisation and presentation views",
      "Creative direction through production handoff",
    ],
    approach:
      "I organise the content around the visitor journey, create one visual language for the space and use 3D views to settle hierarchy, scale and flow to support informed production decisions.",
    proofProjectNumbers: ["08", "06", "11"],
  },
  {
    slug: "packaging-product-design-singapore",
    title: "Packaging and product visualisation designer in Singapore",
    primaryKeyword: "packaging designer Singapore",
    supportingKeywords: [
      "FMCG packaging designer",
      "beauty packaging design",
      "packaging range design",
      "label design Singapore",
      "3D packaging visualisation",
    ],
    description:
      "I design packaging ranges and product visuals that make the idea clear quickly, separate variants properly and still feel like one recognisable brand.",
    intro:
      "Great packaging communicates at a glance. The product, benefit and variant are easy to recognise, and the range feels connected. Realistic visualisation gives teams confidence before production.",
    problems: [
      "You want shoppers to recognise products and variants at a glance.",
      "You want to make a technical product idea tangible and ready for review.",
      "You want the parent brand to stay recognisable as the range grows.",
      "You want convincing product and packaging visuals to guide production decisions.",
    ],
    scope: [
      "Packaging concepts and range systems",
      "Label design and information hierarchy",
      "Product naming and proposition design",
      "FMCG and beauty packaging",
      "Food and beverage packaging",
      "3D product and packaging visualisation",
    ],
    approach:
      "I keep the strongest brand cues and range logic steady, then use colour, form, hierarchy and visualisation to make each product easier to understand and compare.",
    proofProjectNumbers: ["04", "15", "07", "10", "02", "12"],
  },
];
