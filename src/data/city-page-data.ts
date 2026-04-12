export type ServiceItem = {
  name: string;
  slug: string;
  description: string;
};

export type FAQItem = {
  question: string;
  answer: string;
};

export type CityPageData = {
  city: string;
  state: string;
  stateCode: string;
  slug: string;
  heroTitle: string;
  heroSubtitle: string;
  phoneDisplay: string;
  phoneHref: string;
  services: ServiceItem[];
  neighborhoods: string[];
  faqs: FAQItem[];
};

export const cincinnatiData: CityPageData = {
  city: "Cincinnati",
  state: "Ohio",
  stateCode: "OH",
  slug: "cincinnati-oh-roofing",
  heroTitle: "Cincinnati Roofing Quotes in Minutes — Repair, Replacement & Storm Recovery",
  heroSubtitle:
    "Connect with vetted local roofing pros serving Cincinnati neighborhoods with fast inspection scheduling and competitive quote options.",
  phoneDisplay: "(513) 000-0000",
  phoneHref: "tel:+15130000000",
  services: [
    { name: "Roof Repair", slug: "roof-repair", description: "Leak detection, flashing repair, shingle fixes, and preventative tune-ups for Cincinnati homes." },
    { name: "Roof Replacement", slug: "roof-replacement", description: "Asphalt, architectural shingles, and full tear-off replacement planning with clear scopes." },
    { name: "Storm Damage", slug: "storm-damage", description: "Wind and rain damage assessments after severe Ohio weather events." },
    { name: "Hail Damage", slug: "hail-damage", description: "Granule loss and impact mapping support for hail-related roof claims." },
    { name: "Insurance Claims Assistance", slug: "insurance-claims", description: "Documentation guidance and adjuster coordination support. Coverage decisions remain with your insurer." },
    { name: "Gutters", slug: "gutters", description: "Gutter replacement, guards, and drainage improvements to protect foundations." },
    { name: "Siding", slug: "siding", description: "Exterior siding repair and replacement options for curb appeal and durability." }
  ],
  neighborhoods: ["Hyde Park", "Oakley", "Mason", "Anderson Township", "West Chester", "Blue Ash", "Norwood", "Loveland"],
  faqs: [
    {
      question: "How much does roof replacement cost in Cincinnati?",
      answer: "Most Cincinnati roof replacements vary based on size, pitch, materials, and decking condition. Requesting multiple written quotes is the fastest way to get accurate pricing for your specific home."
    },
    {
      question: "Will insurance cover storm damage to my roof?",
      answer: "Insurance may cover sudden storm-related damage, but policy terms, deductibles, and claim approval vary. Always confirm coverage directly with your insurance carrier."
    },
    {
      question: "How quickly can I get a roof inspection?",
      answer: "In many cases, inspections can be scheduled within 24–72 hours depending on weather, season demand, and contractor availability in the Cincinnati area."
    },
    {
      question: "What roofing materials work best in Southwest Ohio?",
      answer: "Architectural asphalt shingles are common due to value and durability, while metal roofing is popular for longevity. The best fit depends on budget, slope, and home style."
    },
    {
      question: "Do I need full replacement or can my roof be repaired?",
      answer: "Localized damage may be repairable. Widespread aging, multiple leaks, or structural concerns often favor replacement. A professional inspection determines the right path."
    },
    {
      question: "Do you serve neighborhoods outside downtown Cincinnati?",
      answer: "Yes. The network is designed for Cincinnati and nearby communities including Hyde Park, Oakley, Mason, and surrounding areas within roughly a 50-mile radius."
    },
    {
      question: "Can you help after hail or wind events?",
      answer: "Yes. You can request inspection support focused on storm indicators like lifted shingles, punctures, and flashing damage after severe weather."
    },
    {
      question: "What happens after I submit the estimate form?",
      answer: "Your request is reviewed and routed to relevant local roofing partners. You can then compare responsiveness, scope details, and pricing before choosing next steps."
    }
  ]
};
