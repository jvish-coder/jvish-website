import type {
  BrandMark,
  EventItem,
  FaqItem,
  ServiceItem,
  SiteSettings,
} from "@/lib/types";

export const seedSettings: SiteSettings = {
  companyName: "Jvish Sdn Bhd",
  tagline: "Piecing Every Element Together for Successful Experiences",
  email: "hello@jvish.my",
  whatsapp: "60108261534",
  instagramUrl: "https://www.instagram.com/jvishevent/",
  heroHeadline: "We piece it together. In person.",
  heroSubheadline:
    "Jvish is an on-ground activation company in Kuala Lumpur. We work directly with project owners and organisers, from the first idea to the last guest: we shape the concept, manage every detail, build your booths and stages in our own workshop, and run your activation on the ground, anywhere in Malaysia. Joey Ong and Jinny Liu lead every project themselves.",
};

export const seedBrands: BrandMark[] = [
  { name: "FitArch", logoSrc: "/images/logo-fitarch.webp" },
  { name: "Ginvera World Spa", logoSrc: "/images/logo-ginvera.webp" },
  { name: "Arcserve", logoSrc: "/images/logo-arcserve.webp" },
  { name: "Comvita", logoSrc: "/images/logo-comvita.webp" },
  { name: "Ai FM", logoSrc: "/images/logo-aifm.webp" },
  { name: "Ventamin", logoSrc: "/images/logo-ventamin.webp" },
  { name: "Syahirah", logoSrc: "/images/logo-syahirah.webp" },
  { name: "BIMAGE", logoSrc: "/images/logo-bimage.webp" },
  { name: "EBENE", logoSrc: "/images/logo-ebene.webp" },
  { name: "Goldbell", logoSrc: "/images/logo-goldbell.webp" },
  { name: "Power of Life", logoSrc: "/images/logo-poweroflife.webp" },
];

export const seedEvents: EventItem[] = [
  {
    title: "Walkathon 2026",
    slug: "fitarch-walkathon-2026",
    client: "FitArch",
    category: "mass-sports-activations",
    categoryLabel: "Community Walkathon / Mass Activation",
    dateLabel: "November 2026",
    venue: "Dataran DBKL, Kuala Lumpur",
    heroImage: {
      src: "/images/fitarch-walkathon-2026.jpg",
      alt: "FitArch Walkathon 2026 participants in orange shirts holding a FitArch banner at the Dataran DBKL start area in Kuala Lumpur",
      width: 1380,
      height: 920,
    },
    gallery: [
      {
        src: "/images/fitarch-walkathon-2026.jpg",
        alt: "FitArch Walkathon 2026 mass flag-off gathering at Dataran DBKL",
        width: 1380,
        height: 920,
      },
    ],
    summary:
      "Full event direction and on-ground execution for FitArch's 5KM foot-health walkathon alongside KL Car Free Morning, in collaboration with AiFM and Nasional FM — featuring free AI foot screening, Malaysia Book of Records footprint awareness campaign, mascots, and mass flag-off.",
    challenge:
      "FitArch needed a public 5KM foot-health walkathon at Dataran DBKL that could sit alongside KL Car Free Morning, carry partner visibility for AiFM and Nasional FM, and keep a mass crowd moving through screening, campaign, and flag-off moments.",
    execution:
      "Jvish provided full event direction and on-ground execution: coordinating the walkathon flow, free AI foot screening, the Malaysia Book of Records footprint awareness campaign, mascots, and the mass flag-off.",
    deliverables: [
      "Full event direction",
      "On-ground execution",
      "5KM foot-health walkathon",
      "KL Car Free Morning collaboration",
      "AiFM and Nasional FM collaboration",
      "Free AI foot screening",
      "Malaysia Book of Records footprint awareness campaign",
      "Mascots",
      "Mass flag-off",
    ],
    featured: true,
    sortOrder: 1,
  },
  {
    title: "Reset Movement",
    slug: "ginvera-guardian-reset-movement",
    client: "Ginvera World Spa × Guardian",
    category: "mall-roadshows-pr-launches",
    categoryLabel: "Mall Roadshow / PR Launch",
    dateLabel: "Sep–Oct 2026",
    venue: "1 Utama Shopping Mall, Level G",
    heroImage: {
      src: "/images/ginvera-reset-movement-2026.jpg",
      alt: "Ginvera World Spa Reset Movement floral welcome arch, GWP counter, and product stations on the 1 Utama Shopping Mall concourse",
      width: 1536,
      height: 1024,
    },
    gallery: [
      {
        src: "/images/ginvera-reset-movement-2026.jpg",
        alt: "Ginvera World Spa Reset Movement concourse build at 1 Utama Shopping Mall",
        width: 1536,
        height: 1024,
      },
    ],
    summary:
      "Seven-day concourse PR launch and experiential roadshow for Ginvera Malaysia and Guardian, built around a custom floral welcome arch, main stage, salt-lamp launch moment, 4-stop RESET Journey activation, and GWP redemption counter.",
    challenge:
      "Ginvera Malaysia and Guardian needed a seven-day Level G concourse launch at 1 Utama that could introduce the Reset Movement with a clear visitor journey, a launch moment, and a working GWP redemption point.",
    execution:
      "Jvish delivered the concourse PR launch and experiential roadshow, including the custom floral welcome arch, main stage, salt-lamp launch moment, 4-stop RESET Journey activation, and GWP redemption counter.",
    deliverables: [
      "Seven-day concourse PR launch",
      "Experiential roadshow",
      "Custom floral welcome arch",
      "Main stage",
      "Salt-lamp launch moment",
      "4-stop RESET Journey activation",
      "GWP redemption counter",
    ],
    featured: true,
    sortOrder: 2,
  },
  {
    title: "The IHH Sky Race 2026",
    slug: "ebene-ihh-sky-race-2026",
    client: "EBENE Bio-Ray Healthcare",
    category: "mass-sports-activations",
    categoryLabel: "Sports Activation / Brand Partnership",
    dateLabel: "August 2026",
    venue: "Stadium Merdeka & Merdeka 118",
    heroImage: {
      src: "/images/ebene-sky-race-2026.jpg",
      alt: "EBENE Bio-Ray Healthcare finish-line recovery zone with branded counters and backdrops at Stadium Merdeka for The IHH Sky Race 2026",
      width: 1600,
      height: 1067,
    },
    gallery: [
      {
        src: "/images/ebene-sky-race-2026.jpg",
        alt: "EBENE Bio-Ray Healthcare finish-line sports recovery zone at Stadium Merdeka",
        width: 1600,
        height: 1067,
      },
    ],
    summary:
      "Finish-line sports recovery zone activation for Official Main Partner EBENE Bio-Ray Healthcare, delivering custom-built backdrops, branded counters, assisted post-climb recovery stations, live LED tracking, and 1,000 finisher goodie bags.",
    challenge:
      "As Official Main Partner, EBENE Bio-Ray Healthcare needed a finish-line presence at Stadium Merdeka and Merdeka 118 that could receive climbers, support recovery, and keep the brand visible through the finish sequence.",
    execution:
      "Jvish built and ran the finish-line sports recovery zone with custom backdrops, branded counters, assisted post-climb recovery stations, live LED tracking, and 1,000 finisher goodie bags.",
    deliverables: [
      "Finish-line sports recovery zone",
      "Custom-built backdrops",
      "Branded counters",
      "Assisted post-climb recovery stations",
      "Live LED tracking",
      "1,000 finisher goodie bags",
    ],
    featured: true,
    sortOrder: 3,
  },
  {
    title: "PR Launch & CNY Consumer Roadshow 2026",
    slug: "ebene-pr-launch-cny-roadshow-2026",
    client: "EBENE Bio-Ray Healthcare",
    category: "mall-roadshows-pr-launches",
    categoryLabel: "PR Launch",
    venue: "Sunway Velocity Mall",
    heroImage: {
      src: "/images/event-01.jpeg",
      alt: "EBENE Bio-Ray Healthcare CNY PR Launch produced by Jvish",
      width: 1200,
      height: 800,
    },
    gallery: [
      {
        src: "/images/event-01.jpeg",
        alt: "EBENE Bio-Ray Healthcare CNY PR Launch at Sunway Velocity Mall",
        width: 1200,
        height: 800,
      },
      {
        src: "/images/hero-bg.jpg",
        alt: "EBENE Bio-Ray Healthcare launch gathering with the Jvish team on site",
        width: 2560,
        height: 1704,
      },
    ],
    summary:
      "Full-event management with TVB celebrity artists, branded backdrop fabrication, decor setup, consumer mechanics, and on-ground coordination at Sunway Velocity Mall.",
    challenge:
      "EBENE Bio-Ray Healthcare needed a CNY consumer roadshow and PR launch at Sunway Velocity Mall that combined celebrity artists, a fabricated brand environment, and live consumer mechanics.",
    execution:
      "Jvish managed the full event: TVB celebrity artists, branded backdrop fabrication, decor setup, consumer mechanics, and on-ground coordination.",
    deliverables: [
      "Full-event management",
      "TVB celebrity artists",
      "Branded backdrop fabrication",
      "Decor setup",
      "Consumer mechanics",
      "On-ground coordination",
    ],
    featured: true,
    sortOrder: 4,
  },
  {
    title: "Forklift Brand Launch Event 2026",
    slug: "goldbell-forklift-brand-launch-2026",
    client: "Goldbell Equipment",
    category: "corporate-brand-events",
    categoryLabel: "Corporate Launch",
    heroImage: {
      src: "/images/event-02.jpeg",
      alt: "Goldbell Equipment forklift brand launch event produced by Jvish",
      width: 1200,
      height: 800,
    },
    gallery: [
      {
        src: "/images/event-02.jpeg",
        alt: "Goldbell Equipment forklift brand launch setup",
        width: 1200,
        height: 800,
      },
    ],
    summary:
      "A brand launch experience fully conceptualized by Jvish, from venue sourcing and branded setup to AV, guest registration, slide design, and seamless on-ground execution.",
    challenge:
      "Goldbell Equipment needed a brand launch experience for its forklift range, covering the practical guest journey as well as the branded room.",
    execution:
      "Jvish conceptualized the launch and delivered venue sourcing, branded setup, AV, guest registration, slide design, and on-ground execution.",
    deliverables: [
      "Launch concept",
      "Venue sourcing",
      "Branded setup",
      "AV",
      "Guest registration",
      "Slide design",
      "On-ground execution",
    ],
    featured: false,
    sortOrder: 5,
  },
  {
    title: "PR Launch & Roadshow 2026",
    slug: "syahirah-pr-launch-roadshow-2026",
    client: "Syahirah Malaysia",
    category: "mall-roadshows-pr-launches",
    categoryLabel: "PR Launch",
    heroImage: {
      src: "/images/event-03.jpg",
      alt: "Syahirah Malaysia PR launch and roadshow produced by Jvish",
      width: 1200,
      height: 800,
    },
    gallery: [
      {
        src: "/images/event-03.jpg",
        alt: "Syahirah Malaysia fragrance sampling booth and launch setup",
        width: 1200,
        height: 800,
      },
    ],
    summary:
      "Brand launch event with custom fragrance sampling booth, AV and stage setup, themed backdrop fabrication, and full event coordination.",
    challenge:
      "Syahirah Malaysia needed a brand launch and roadshow where guests could sample fragrance in a custom booth, with stage, AV, and a themed fabricated backdrop.",
    execution:
      "Jvish delivered the custom fragrance sampling booth, AV and stage setup, themed backdrop fabrication, and full event coordination.",
    deliverables: [
      "Custom fragrance sampling booth",
      "AV and stage setup",
      "Themed backdrop fabrication",
      "Full event coordination",
    ],
    featured: false,
    sortOrder: 6,
  },
  {
    title: "Exhibition Booth Setup",
    slug: "bimage-exhibition-booth",
    client: "BIMAGE Consulting",
    category: "corporate-brand-events",
    categoryLabel: "Exhibition",
    heroImage: {
      src: "/images/event-04.jpeg",
      alt: "BIMAGE Consulting exhibition booth fabricated and installed by Jvish",
      width: 1200,
      height: 800,
    },
    gallery: [
      {
        src: "/images/event-04.jpeg",
        alt: "BIMAGE Consulting customised exhibition booth",
        width: 1200,
        height: 800,
      },
    ],
    summary:
      "A customised exhibition booth setup, covering booth design, fabrication, carpentry, lighting, installation, application handling, logistics coordination, and full on-site execution.",
    challenge:
      "BIMAGE Consulting needed a customised exhibition booth taken from design through fabrication, installation, and on-site execution.",
    execution:
      "Jvish handled booth design, fabrication, carpentry, lighting, installation, application handling, logistics coordination, and full on-site execution.",
    deliverables: [
      "Booth design",
      "Fabrication",
      "Carpentry",
      "Lighting",
      "Installation",
      "Application handling",
      "Logistics coordination",
      "On-site execution",
    ],
    featured: false,
    sortOrder: 7,
  },
  {
    title: "Community Walkathon 2025",
    slug: "ebene-community-walkathon-2025",
    client: "EBENE Bio-Ray Healthcare",
    category: "mass-sports-activations",
    categoryLabel: "Brand Activation",
    heroImage: {
      src: "/images/event-05.jpg",
      alt: "EBENE Bio-Ray Healthcare community walkathon produced by Jvish",
      width: 1200,
      height: 800,
    },
    gallery: [
      {
        src: "/images/event-05.jpg",
        alt: "EBENE Bio-Ray Healthcare community walkathon outdoor activation",
        width: 1200,
        height: 800,
      },
    ],
    summary:
      "Outdoor branded activation from pre to post — license application, ideation, event structures, setup, route signage, participant mechanics, and on-ground logistics. We invited and managed the vendors and GOH too.",
    challenge:
      "EBENE Bio-Ray Healthcare needed an outdoor community walkathon handled from license application through route, structures, participant mechanics, vendors, and the guest of honour.",
    execution:
      "Jvish delivered ideation, event structures, setup, route signage, participant mechanics, and on-ground logistics, and invited and managed the vendors and GOH.",
    deliverables: [
      "License application",
      "Ideation",
      "Event structures",
      "Setup",
      "Route signage",
      "Participant mechanics",
      "On-ground logistics",
      "Vendor and GOH management",
    ],
    featured: false,
    sortOrder: 8,
  },
  {
    title: "Private Dinner Event",
    slug: "power-of-life-private-dinner",
    client: "Power of Life",
    category: "corporate-brand-events",
    categoryLabel: "Private Event",
    heroImage: {
      src: "/images/event-06.jpeg",
      alt: "Power of Life private dinner event produced by Jvish",
      width: 1200,
      height: 800,
    },
    gallery: [
      {
        src: "/images/event-06.jpeg",
        alt: "Power of Life customised private dinner setup",
        width: 1200,
        height: 800,
      },
    ],
    summary:
      "A highly customised private dinner brought to life by Jvish. Working closely with the owner from ideation to planning, sourcing, coordination, creative setup, guest experience, and full on-ground execution.",
    challenge:
      "Power of Life needed a highly customised private dinner, planned closely with the owner from the first idea through the guest experience.",
    execution:
      "Jvish worked from ideation and planning through sourcing, coordination, creative setup, guest experience, and full on-ground execution.",
    deliverables: [
      "Ideation and planning",
      "Sourcing",
      "Coordination",
      "Creative setup",
      "Guest experience",
      "On-ground execution",
    ],
    featured: false,
    sortOrder: 9,
  },
  {
    title: "Brand Roadshow",
    slug: "comvita-brand-roadshow",
    client: "Comvita",
    category: "mall-roadshows-pr-launches",
    categoryLabel: "Brand Roadshow",
    venue: "Pavilion Bukit Jalil Mall",
    heroImage: {
      src: "/images/event-07.jpeg",
      alt: "Comvita brand roadshow at Pavilion Bukit Jalil Mall produced by Jvish",
      width: 1200,
      height: 800,
    },
    gallery: [
      {
        src: "/images/event-07.jpeg",
        alt: "Comvita pioneer brand roadshow setup at Pavilion Bukit Jalil Mall",
        width: 1200,
        height: 800,
      },
    ],
    summary:
      "One of our pioneer brand roadshow projects at Pavilion Bukit Jalil Mall, where we helped bring the brand's ideation to life — from proposal and concept development to design coordination and full setup execution.",
    challenge:
      "Comvita needed a pioneer brand roadshow at Pavilion Bukit Jalil Mall that could take the brand's ideation through proposal, concept, design, and setup.",
    execution:
      "Jvish supported proposal and concept development, design coordination, and full setup execution.",
    deliverables: [
      "Proposal and concept development",
      "Design coordination",
      "Full setup execution",
    ],
    featured: false,
    sortOrder: 10,
  },
  {
    title: "Community Appreciation Event",
    slug: "ventamin-community-appreciation",
    client: "Ventamin",
    category: "corporate-brand-events",
    categoryLabel: "Corporate Event",
    heroImage: {
      src: "/images/event-08.jpg",
      alt: "Ventamin community appreciation event produced by Jvish",
      width: 1200,
      height: 800,
    },
    gallery: [
      {
        src: "/images/event-08.jpg",
        alt: "Ventamin community appreciation event setup",
        width: 1200,
        height: 800,
      },
    ],
    summary:
      "A community appreciation event covering event planning, venue sourcing, décor setup, coordination, and customised premium door gift packaging.",
    challenge:
      "Ventamin needed a community appreciation event covering planning, venue, décor, coordination, and premium door gifts.",
    execution:
      "Jvish delivered event planning, venue sourcing, décor setup, coordination, and customised premium door gift packaging.",
    deliverables: [
      "Event planning",
      "Venue sourcing",
      "Décor setup",
      "Coordination",
      "Customised premium door gift packaging",
    ],
    featured: false,
    sortOrder: 11,
  },
  {
    title: "On-Ground Coordination Support",
    slug: "on-ground-coordination-support",
    client: "Project / Event Coordination",
    category: "corporate-brand-events",
    categoryLabel: "Coordination",
    heroImage: {
      src: "/images/event-09.jpg",
      alt: "Jvish on-ground event coordination support",
      width: 960,
      height: 1280,
    },
    gallery: [
      {
        src: "/images/event-09.jpg",
        alt: "Jvish coordination support during event setup and guest flow",
        width: 960,
        height: 1280,
      },
    ],
    summary:
      "Coordination support for selected parts of an event, including vendor follow-up, setup supervision, timeline management, guest flow, and on-ground event support.",
    challenge:
      "Some briefs need a Jvish team on selected parts of an event rather than a full build — vendor follow-up, setup supervision, timeline, and guest flow.",
    execution:
      "Jvish provided coordination support covering vendor follow-up, setup supervision, timeline management, guest flow, and on-ground event support.",
    deliverables: [
      "Vendor follow-up",
      "Setup supervision",
      "Timeline management",
      "Guest flow",
      "On-ground event support",
    ],
    featured: false,
    sortOrder: 12,
  },
];

export const seedServices: ServiceItem[] = [
  {
    title: "Ideation & concept development",
    slug: "ideation-concept-development",
    tagline: "Shape the idea with the project owner before anything is built.",
    description:
      "Jvish works directly with project owners and organisers to develop the concept, guest journey, and event idea before coordination, fabrication, and on-ground activation.",
    deliverables: [
      "Concept and guest journey",
      "Direct planning with the project owner or organiser",
      "A proposal shaped around the brief",
    ],
    iconKey: "launch",
    sortOrder: 0,
  },
  {
    title: "Mall Roadshows & Concourse Activations",
    slug: "mall-roadshows-concourse-activations",
    tagline: "High-traffic retail floors, built to convert attention into a brand moment.",
    description:
      "Jvish plans and builds mall roadshows and concourse activations, including pioneer work at Pavilion Bukit Jalil and a seven-day Level G launch at 1 Utama. The team fabricates the booth, arch, stage, and counters, then runs the floor.",
    deliverables: [
      "Concourse and atrium planning",
      "Custom booths, arches, and counters",
      "Sampling and GWP mechanics",
      "On-ground floor management",
    ],
    iconKey: "mall",
    sortOrder: 1,
  },
  {
    title: "Mass Walkathons & Sports Events",
    slug: "mass-walkathons-sports-events",
    tagline: "Crowd flow, route, recovery, and flag-off — directed on the ground.",
    description:
      "From community walkathons to finish-line sports activations, Jvish handles licenses, structures, route signage, participant mechanics, recovery zones, and live event direction. Recent work includes FitArch Walkathon 2026 at Dataran DBKL and EBENE's finish-line zone for The IHH Sky Race 2026.",
    deliverables: [
      "License application and route planning",
      "Flag-off and crowd direction",
      "Event structures and signage",
      "Recovery zones and participant mechanics",
    ],
    iconKey: "sports",
    sortOrder: 2,
  },
  {
    title: "PR & Product Launches",
    slug: "pr-product-launches",
    tagline: "A launch room, a stage, and a story the press and guests can walk into.",
    description:
      "Jvish produces PR and product launches with fabricated backdrops, AV, stage, sampling, and celebrity or guest handling. Recent launches include EBENE's CNY consumer roadshow, Syahirah Malaysia, and Goldbell Equipment.",
    deliverables: [
      "Launch concept and guest journey",
      "Backdrop fabrication and decor",
      "AV, stage, and registration",
      "On-ground show calling",
    ],
    iconKey: "launch",
    sortOrder: 3,
  },
  {
    title: "Corporate Conferences & Brand Experiences",
    slug: "corporate-conferences-brand-experiences",
    tagline: "From private dinners to brand experiences, founders stay on the floor.",
    description:
      "Jvish delivers corporate events, private dinners, community appreciation events, exhibition booths, and selected on-ground coordination. Scale on record runs from 50-pax dinners to 5,000-pax outdoor carnivals.",
    deliverables: [
      "Venue sourcing and guest registration",
      "Branded setup, AV, and slide design",
      "Exhibition booth design and fabrication",
      "On-ground coordination support",
    ],
    iconKey: "corporate",
    sortOrder: 4,
  },
];

export const seedFaqs: FaqItem[] = [
  {
    question: "What event formats and services does Jvish cover?",
    answer:
      "Jvish covers roadshows, brand activations, PR and product launches, exhibition and trade-show booths, carnivals, corporate events, gala dinners, walkathons, competitions, and private dinners. If you can brief it, we can build it — from 50-pax dinners to 5,000-pax outdoor carnivals.",
    sortOrder: 1,
  },
  {
    question: "Do you fabricate and produce events in-house?",
    answer:
      "Yes. Jvish has its own workshop. We fabricate booths, stages, signage, and branded structures ourselves — not outsourced — then show up on-site and run the event from setup through wrap-up.",
    sortOrder: 2,
  },
  {
    question: "Where does Jvish work — Kuala Lumpur only, or across Malaysia?",
    answer:
      "Jvish is based in Kuala Lumpur, at Bandar Sri Damansara, and executes events Malaysia-wide. Recent venues include 1 Utama, Dataran DBKL, Stadium Merdeka, Merdeka 118, Sunway Velocity Mall, and Pavilion Bukit Jalil Mall.",
    sortOrder: 3,
  },
  {
    question: "What does a typical Jvish project timeline and process look like?",
    answer:
      "Every project follows seven steps: Discovery, Concept, Proposal, Build, Execution, Wrap-Up, and Debrief. Both founders stay accountable at every step. After the event, we send a post-event summary and outcomes within 5 working days. Share your date, location, and budget in the brief and we will come back with a plan.",
    sortOrder: 4,
  },
  {
    question: "How do I request a quote from Jvish?",
    answer:
      "Use the enquiry form on this site, email hello@jvish.my, or WhatsApp us. We reply within 24 hours with a real response, not a template.",
    sortOrder: 5,
  },
];

export const addedFaqs: FaqItem[] = [
  {
    question: "What is the starting budget for an event?",
    answer:
      "There is no fixed starting price. We discuss the budget with you and plan around your budget and needs.",
    sortOrder: 6,
  },
  {
    question: "Who handles permits and licenses?",
    answer:
      "For walkathons and sports events, Jvish handles licenses. License application was part of the EBENE Community Walkathon 2025.",
    sortOrder: 7,
  },
  {
    question: "Is there an extra charge for events outside Kuala Lumpur?",
    answer:
      "Jvish is based in Kuala Lumpur and works Malaysia-wide. The cost is discussed based on your budget and needs.",
    sortOrder: 8,
  },
];

export const processPieces = [
  {
    id: "strategy",
    step: "01",
    title: "Strategy & Concept",
    summary: "Discovery, concept, and proposal — the brief starts with the objective.",
    detail:
      "We understand the objective, audience, budget, and timeline, then propose the full event concept rather than a quote alone. The proposal sets out timeline, budget, and vendor map. Objective comes before aesthetics.",
    mapsTo: "Discovery · Concept · Proposal",
  },
  {
    id: "spatial",
    step: "02",
    title: "Spatial & Production Design",
    summary: "Workshop build: booths, stages, signage, and branded structures.",
    detail:
      "Jvish fabricates, prints, wires, and preps in its own workshop. Booth structures, signage, stage sets, and branded installations are built by the same team that will run the event.",
    mapsTo: "Build",
  },
  {
    id: "onground",
    step: "03",
    title: "On-Ground Direction & Crowd Flow",
    summary: "Both founders on-ground. Setup, live run, guest flow, and wrap-up.",
    detail:
      "Joey Ong and Jinny Liu are physically present. The team runs the event start to finish, including guest flow, then handles teardown, logistics, and venue clearance.",
    mapsTo: "Execution · Wrap-Up",
  },
  {
    id: "debrief",
    step: "04",
    title: "Post-Event Amplification",
    summary: "Debrief, outcomes, and a written summary within 5 working days.",
    detail:
      "After pack-down, Jvish sends a post-event summary and outcomes within 5 working days so the client can brief stakeholders with a clear record of what ran.",
    mapsTo: "Debrief",
  },
] as const;

export const sevenSteps = [
  { step: "01", title: "Discovery", detail: "We understand your objective, audience, budget, and timeline." },
  { step: "02", title: "Concept", detail: "We propose the full event concept — not just a quote." },
  { step: "03", title: "Proposal", detail: "Detailed plan with timeline, budget, and vendor map." },
  { step: "04", title: "Build", detail: "Our team fabricates, prints, wires, and preps on-site." },
  { step: "05", title: "Execution", detail: "Both founders on-ground. We run it start to finish." },
  { step: "06", title: "Wrap-Up", detail: "Teardown, logistics, and venue clearance handled by us." },
  { step: "07", title: "Debrief", detail: "Post-event summary and outcomes within 5 working days." },
] as const;
