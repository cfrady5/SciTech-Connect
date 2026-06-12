/* ==========================================================================
   DoW SciTechCONNECT — Site data (CMS-ready)
   --------------------------------------------------------------------------
   Every array in this file is shaped to map 1:1 onto a future Wix CMS
   collection (see README.md → "Wix CMS migration"). When the site moves
   into Wix/Velo, replace these constants with wixData queries, e.g.:

     import wixData from 'wix-data';
     const marketplaces = await wixData.query('Marketplaces').find();

   Until then, edit content here — the pages render from these arrays.
   ========================================================================== */

/* --------------------------------------------------------------------------
   ROUTES — every external / configurable URL in one place.
   Replace "#" placeholders with real destinations (Wix pages, Pathfinder,
   registration systems, podcast platforms, etc.) as they come online.
   -------------------------------------------------------------------------- */
const ROUTES = {
  // Auth — wire these to Wix Members, ARI Pathfinder, or another provider.
  // Do NOT build a custom credential form here; link out to a real auth system.
  login: "#", // TODO: e.g. "https://www.yoursite.com/members/login"
  signup: "#", // TODO: e.g. "https://www.yoursite.com/members/signup"

  // Internal pages (relative links keep iframe embeds working)
  home: "index.html",
  journey: "journey.html",
  profileBuilder: "ai-profile-builder.html",
  resources: "resources.html",
  network: "network.html",
  about: "about.html",

  // Programs & support — replace with live URLs
  learningHub: "#", // TODO: Learning Hub / LMS link
  webinars: "#", // TODO: webinar registration page
  podcast: "#", // TODO: "Access Granted" podcast link
  officeHours: "#", // TODO: scheduling link (e.g. Calendly / Microsoft Bookings)
  sampleSummary: "#", // TODO: sample executive summary PDF
  sbirResources: "#", // TODO: SBIR/STTR readiness resources
  msiOpportunities: "#", // TODO: MSI / TCU set-aside opportunity list
  becomePartner: "mailto:scitechconnect@ari.us", // TODO: confirm partner email

  // Footer / misc — replace placeholders
  gettingStarted: "journey.html",
  faq: "about.html#faq",
  privacy: "#", // TODO: privacy policy
  accessibility: "#", // TODO: accessibility statement
  linkedin: "#", // TODO: LinkedIn page
  email: "mailto:scitechconnect@ari.us", // TODO: confirm contact email
  contact: "mailto:scitechconnect@ari.us",
};

/* --------------------------------------------------------------------------
   NAV — primary navigation. `id` must match <body data-page="..."> values.
   -------------------------------------------------------------------------- */
const navItems = [
  { id: "home", label: "Home", href: "index.html" },
  { id: "journey", label: "Your Journey", href: "journey.html" },
  { id: "profile-builder", label: "AI Profile Builder", href: "ai-profile-builder.html" },
  { id: "resources", label: "Resources", href: "resources.html" },
  { id: "network", label: "Network", href: "network.html" },
  { id: "about", label: "About", href: "about.html" },
];

/* --------------------------------------------------------------------------
   ROADMAP — homepage subway map. Future Wix collection: "JourneyPhases".
   -------------------------------------------------------------------------- */
const roadmapPhases = [
  { id: "learn", label: "Learn", tags: ["Webinars", "Curriculum", "Podcast"] },
  { id: "bridge", label: "Bridge", tags: ["AI Profile Builder", "Office Hours"] },
  { id: "fund", label: "Fund", tags: ["SBIR/STTR", "Grants"] },
  { id: "submit", label: "Submit", tags: ["Marketplaces"] },
];

/* --------------------------------------------------------------------------
   HERO NETWORK — nodes for the homepage network graphic.
   Primary nodes ring the center; secondary nodes form the outer ring.
   -------------------------------------------------------------------------- */
const heroNetwork = {
  center: "DoW SciTechCONNECT",
  primary: [
    { label: "Learn", tags: "Webinars · Curriculum · Podcast" },
    { label: "Bridge", tags: "AI Profile Builder · Office Hours" },
    { label: "Fund", tags: "SBIR/STTR · Grants" },
    { label: "Submit", tags: "Marketplaces" },
    { label: "Network", tags: "HBCUs · TCUs · Universities · Sponsors" },
  ],
  secondary: [
    "AI", "Biotechnology", "Quantum", "Advanced Materials",
    "Microelectronics", "Directed Energy", "Hypersonics",
    "Space Technology", "Cyber", "Grants", "SBIR/STTR",
    "HBCU/MSI", "Tribal Colleges",
  ],
};

/* --------------------------------------------------------------------------
   MARKETPLACES — future Wix collection: "Marketplaces"
   Fields: name, bestFor, description, readinessLevel, link, icon
   -------------------------------------------------------------------------- */
const marketplaceCards = [
  {
    name: "Tradewinds",
    icon: "TW",
    bestFor: "AI, Data & Machine Learning",
    description:
      "The Department's AI/ML acquisition marketplace. Submit a short solution video for assessment and potential award through the Tradewinds Solutions Marketplace.",
    readinessLevel: "Working prototype to deployable solution",
    link: "#", // TODO: marketplace URL
  },
  {
    name: "ERIS",
    icon: "ER",
    bestFor: "Foundational & Hard Tech",
    description:
      "A pathway for foundational research and hard-tech capabilities — materials, devices, and systems still maturing toward application.",
    readinessLevel: "Early research through advanced prototyping",
    link: "#", // TODO: marketplace URL
  },
  {
    name: "Platform One",
    icon: "P1",
    bestFor: "DevSecOps & Prototyping",
    description:
      "The Department's enterprise DevSecOps platform. Best for software teams ready to build, harden, and ship inside an accredited environment.",
    readinessLevel: "Software teams with deployable code",
    link: "#", // TODO: marketplace URL
  },
  {
    name: "DevX",
    icon: "DX",
    bestFor: "Autonomy & Unmanned Systems",
    description:
      "A rapid-experimentation pathway for autonomy, robotics, and unmanned systems seeking operational evaluation and transition.",
    readinessLevel: "Field-testable prototypes",
    link: "#", // TODO: marketplace URL
  },
];

/* --------------------------------------------------------------------------
   FUNDING OPPORTUNITIES — future Wix collection: "FundingOpportunities"
   Fields: title, sponsor, focusArea, deadline, eligibility, amount, link, status
   These are PLACEHOLDER records — replace with live solicitations.
   -------------------------------------------------------------------------- */
const fundingOpportunities = [
  {
    title: "University Research Initiative — Broad Agency Announcement",
    sponsor: "Office of the Under Secretary for Research & Engineering",
    focusArea: "Basic Research",
    deadline: "Rolling",
    eligibility: "Accredited U.S. universities",
    amount: "Varies by topic",
    link: "#", // TODO: solicitation URL
    status: "Open",
  },
  {
    title: "HBCU/MSI Research & Education Program Solicitation",
    sponsor: "Department of War — Research & Engineering",
    focusArea: "Capacity Building",
    deadline: "Sep 30, 2026",
    eligibility: "HBCUs and Minority-Serving Institutions",
    amount: "Up to $600K",
    link: "#",
    status: "Open",
  },
  {
    title: "SBIR Phase I — Open Topic",
    sponsor: "Defense SBIR/STTR Program Office",
    focusArea: "Applied R&D",
    deadline: "Quarterly cycles",
    eligibility: "U.S. small businesses (university partners welcome)",
    amount: "$150K – $250K",
    link: "#",
    status: "Open",
  },
  {
    title: "STTR Phase I — Academic Partnership Topic",
    sponsor: "Defense SBIR/STTR Program Office",
    focusArea: "Applied R&D",
    deadline: "Aug 15, 2026",
    eligibility: "Small business + research institution teams",
    amount: "$150K – $250K",
    link: "#",
    status: "Open",
  },
  {
    title: "Quantum Sensing Seedling Awards",
    sponsor: "Service Research Laboratory (placeholder)",
    focusArea: "Quantum",
    deadline: "Jul 31, 2026",
    eligibility: "University research teams",
    amount: "Up to $300K",
    link: "#",
    status: "Open",
  },
  {
    title: "Tribal College Research Capacity Pilot",
    sponsor: "Department of War — Academic Outreach",
    focusArea: "Capacity Building",
    deadline: "Oct 15, 2026",
    eligibility: "Tribal Colleges and Universities (TCUs)",
    amount: "Up to $250K",
    link: "#",
    status: "Open",
  },
];

/* --------------------------------------------------------------------------
   NETWORK ECOSYSTEM — nodes for the interactive map on network.html.
   Future Wix collection: "NetworkNodes" (or fold into "NetworkPartners").
   -------------------------------------------------------------------------- */
const networkCategories = [
  { id: "academic", label: "Academic Partners", color: "#38B6FF" },
  { id: "tech", label: "Critical Technology Areas", color: "#7DD3A8" },
  { id: "funding", label: "Funding Pathways", color: "#F2C14E" },
  { id: "marketplace", label: "Marketplaces", color: "#E58FB1" },
  { id: "gov", label: "Government Sponsors", color: "#9B8CFF" },
];

const networkNodes = [
  // Academic partners
  {
    id: "hbcu", name: "HBCUs", category: "academic",
    description: "Historically Black Colleges and Universities driving research across critical technology areas.",
    nextStep: "Explore the Learning Hub and build an innovation profile for your lab.",
    ctaLabel: "Start Your Journey", ctaHref: "journey.html",
  },
  {
    id: "tcu", name: "Tribal Colleges", category: "academic",
    description: "Tribal Colleges and Universities with dedicated funding set-asides and partnership pathways.",
    nextStep: "Review MSI & TCU set-aside funding on the Resources page.",
    ctaLabel: "View Funding", ctaHref: "resources.html#funding",
  },
  {
    id: "research-univ", name: "Research Universities", category: "academic",
    description: "R1/R2 institutions translating fundamental research into defense-relevant capability.",
    nextStep: "Translate your research with the AI Profile Builder.",
    ctaLabel: "Build a Profile", ctaHref: "ai-profile-builder.html",
  },
  {
    id: "student", name: "Student Innovators", category: "academic",
    description: "Students and student-led ventures exploring national security applications of their work.",
    nextStep: "Book 1:1 office hours to validate fit before you pitch.",
    ctaLabel: "Talk to Us", ctaHref: "about.html#contact",
  },
  // Critical technology areas
  {
    id: "ai", name: "Artificial Intelligence", category: "tech",
    description: "Trusted AI/ML, autonomy software, decision support, and data analytics.",
    nextStep: "AI-aligned solutions often fit the Tradewinds marketplace.",
    ctaLabel: "See Marketplaces", ctaHref: "resources.html#marketplaces",
  },
  {
    id: "biotech", name: "Biotechnology", category: "tech",
    description: "Bio-manufacturing, human performance, and synthetic biology applications.",
    nextStep: "Frame your capability with the AI Profile Builder.",
    ctaLabel: "Build a Profile", ctaHref: "ai-profile-builder.html",
  },
  {
    id: "quantum", name: "Quantum Science", category: "tech",
    description: "Quantum sensing, computing, and networking research.",
    nextStep: "Check active quantum solicitations on the Resources page.",
    ctaLabel: "Find Funding", ctaHref: "resources.html#funding",
  },
  {
    id: "materials", name: "Advanced Materials", category: "tech",
    description: "Novel materials, manufacturing science, and extreme-environment performance.",
    nextStep: "Hard-tech capabilities often fit the ERIS pathway.",
    ctaLabel: "See Marketplaces", ctaHref: "resources.html#marketplaces",
  },
  {
    id: "micro", name: "Microelectronics", category: "tech",
    description: "Semiconductors, packaging, radiation-hardened devices, and trusted supply chains.",
    nextStep: "Learn how the Department evaluates hardware readiness.",
    ctaLabel: "Visit Learning Hub", ctaHref: "resources.html",
  },
  {
    id: "space", name: "Space Technology", category: "tech",
    description: "Resilient space architectures, sensing, and on-orbit systems.",
    nextStep: "Start with the journey roadmap to find your entry point.",
    ctaLabel: "Explore the Journey", ctaHref: "journey.html",
  },
  {
    id: "cyber", name: "Cyber", category: "tech",
    description: "Cybersecurity research, secure-by-design software, and resilient networks.",
    nextStep: "Software teams should evaluate Platform One.",
    ctaLabel: "See Marketplaces", ctaHref: "resources.html#marketplaces",
  },
  // Funding pathways
  {
    id: "sbir", name: "SBIR/STTR", category: "funding",
    description: "Phased non-dilutive funding from feasibility (~$150K) through commercialization.",
    nextStep: "Read the SBIR/STTR guide before your first proposal.",
    ctaLabel: "Read the Guide", ctaHref: "resources.html#funding",
  },
  {
    id: "grants", name: "Grants & BAAs", category: "funding",
    description: "Broad Agency Announcements and research grants open to academia.",
    nextStep: "Browse active solicitations in the grant database preview.",
    ctaLabel: "Browse Grants", ctaHref: "resources.html#grants",
  },
  {
    id: "setasides", name: "MSI / TCU Set-Asides", category: "funding",
    description: "Dedicated opportunities supporting HBCU, MSI, and Tribal College research capacity.",
    nextStep: "View current set-aside opportunities.",
    ctaLabel: "View Opportunities", ctaHref: "resources.html#funding",
  },
  // Marketplaces
  {
    id: "tradewinds", name: "Tradewinds", category: "marketplace",
    description: "AI/ML solutions marketplace — video-pitch submissions assessed for award.",
    nextStep: "Prepare a capability summary, then submit your solution video.",
    ctaLabel: "Explore Tradewinds", ctaHref: "resources.html#marketplaces",
  },
  {
    id: "eris", name: "ERIS", category: "marketplace",
    description: "Pathway for foundational and hard-tech capabilities.",
    nextStep: "Confirm readiness fit, then engage through ERIS.",
    ctaLabel: "Explore ERIS", ctaHref: "resources.html#marketplaces",
  },
  {
    id: "p1", name: "Platform One", category: "marketplace",
    description: "Enterprise DevSecOps platform for building and shipping accredited software.",
    nextStep: "Software teams: review Platform One onboarding.",
    ctaLabel: "Explore Platform One", ctaHref: "resources.html#marketplaces",
  },
  {
    id: "devx", name: "DevX", category: "marketplace",
    description: "Rapid experimentation for autonomy and unmanned systems.",
    nextStep: "Field-testable prototype? Evaluate DevX.",
    ctaLabel: "Explore DevX", ctaHref: "resources.html#marketplaces",
  },
  // Government sponsors
  {
    id: "rne", name: "Research & Engineering", category: "gov",
    description: "The Department's research and engineering enterprise, setting critical technology priorities.",
    nextStep: "Understand mission priorities in the Learning Hub.",
    ctaLabel: "Visit Learning Hub", ctaHref: "resources.html",
  },
  {
    id: "labs", name: "Service Labs", category: "gov",
    description: "Service research laboratories sponsoring research and engaging academic partners.",
    nextStep: "Office hours can help you identify the right lab contacts.",
    ctaLabel: "Book Office Hours", ctaHref: "about.html#contact",
  },
  {
    id: "ari", name: "Applied Research Institute", category: "gov",
    description: "ARI operates SciTechCONNECT and the Pathfinder network community.",
    nextStep: "Learn how ARI supports the innovation ecosystem.",
    ctaLabel: "About SciTechCONNECT", ctaHref: "about.html",
  },
];

/* --------------------------------------------------------------------------
   PARTNER DIRECTORY — future Wix collection: "NetworkPartners"
   Fields: name, partnerType, institutionType, location, description, link, logo
   PLACEHOLDER cards — replace with real partners (and logos) when supplied.
   -------------------------------------------------------------------------- */
const partnerCards = [
  {
    name: "HBCU Partner — Placeholder", initials: "HP",
    partnerType: "Academic", institutionType: "HBCU",
    location: "Southeast U.S.",
    description: "Placeholder profile for a partnering Historically Black College or University.",
    link: "#",
  },
  {
    name: "Tribal College Partner — Placeholder", initials: "TC",
    partnerType: "Academic", institutionType: "Tribal College",
    location: "Plains Region",
    description: "Placeholder profile for a partnering Tribal College or University.",
    link: "#",
  },
  {
    name: "University Alliance — Placeholder", initials: "UA",
    partnerType: "Academic", institutionType: "Research University",
    location: "Midwest U.S.",
    description: "Placeholder profile for a research university alliance member.",
    link: "#",
  },
  {
    name: "Government Sponsor — Placeholder", initials: "GS",
    partnerType: "Government", institutionType: "Government Sponsor",
    location: "Washington, D.C.",
    description: "Placeholder profile for a sponsoring government organization.",
    link: "#",
  },
  {
    name: "MSI Partner — Placeholder", initials: "MP",
    partnerType: "Academic", institutionType: "MSI",
    location: "Southwest U.S.",
    description: "Placeholder profile for a partnering Minority-Serving Institution.",
    link: "#",
  },
  {
    name: "Industry Mentor — Placeholder", initials: "IM",
    partnerType: "Industry", institutionType: "Industry Partner",
    location: "National",
    description: "Placeholder profile for an industry mentor organization in the network.",
    link: "#",
  },
];

/* --------------------------------------------------------------------------
   LOGO CAROUSEL — placeholder tiles until real partner logos are supplied.
   Swap each string for an <img> once logo assets (and permission) exist.
   -------------------------------------------------------------------------- */
const partnerLogoTiles = [
  "HBCU Partner", "Tribal College", "Research University", "University Alliance",
  "Government Sponsor", "Service Laboratory", "MSI Partner", "Innovation Hub",
  "Academic Consortium", "Industry Mentor",
];

/* --------------------------------------------------------------------------
   EVENTS — future Wix collection: "Events"
   Fields: title, date, time, location, registrationLink, description, audience
   PLACEHOLDER records.
   -------------------------------------------------------------------------- */
const events = [
  {
    title: "Webinar: Navigating SBIR/STTR for University Teams",
    date: "TBD", time: "1:00 PM ET", location: "Virtual",
    registrationLink: "#", // TODO
    description: "A practical walkthrough of the SBIR/STTR pathway for faculty and student founders.",
    audience: "Faculty · Founders",
  },
  {
    title: "Office Hours Open Block — Capability Translation",
    date: "TBD", time: "11:00 AM ET", location: "Virtual",
    registrationLink: "#",
    description: "Drop-in 1:1 sessions on positioning research for defense relevance.",
    audience: "All innovators",
  },
  {
    title: "Access Granted — New Episode Release",
    date: "TBD", time: "—", location: "Podcast",
    registrationLink: "#",
    description: "Real perspectives from across the Department of War innovation ecosystem.",
    audience: "All",
  },
];

/* --------------------------------------------------------------------------
   FAQS — future Wix collection: "Resources" (category: "FAQ")
   -------------------------------------------------------------------------- */
const faqs = [
  {
    q: "Who can use SciTechCONNECT?",
    a: "Faculty, researchers, students, university partners, and small businesses — with a particular focus on HBCUs, Tribal Colleges, and Minority-Serving Institutions. If you're working on technology with potential national security relevance, this hub is for you.",
  },
  {
    q: "Does my research need to be defense-focused already?",
    a: "No. Most academic research isn't framed for defense applications — that's exactly the gap SciTechCONNECT closes. The Learning Hub and AI Profile Builder help you discover and articulate the mission relevance of work you're already doing.",
  },
  {
    q: "What does it cost?",
    a: "SciTechCONNECT resources — the Learning Hub, office hours, and the AI Profile Builder — are provided at no cost to the academic community.",
  },
  {
    q: "What is the AI Profile Builder?",
    a: "A tool (coming soon) that translates research abstracts and white papers into standardized executive summaries formatted for Department of War decision-makers, then matches them against live opportunities.",
  },
  {
    q: "How do I get funding?",
    a: "Start with the Resources page: the SBIR/STTR guide explains the phased non-dilutive pathway, the grant database lists active solicitations, and MSI/TCU set-asides highlight dedicated opportunities for partner institutions.",
  },
  {
    q: "How do I talk to a real person?",
    a: "Book 1:1 office hours. The team helps you validate fit, choose a marketplace, and plan next steps — no preparation required.",
  },
];

/* --------------------------------------------------------------------------
   RESOURCE CATEGORIES — the four hub cards on resources.html.
   Future Wix collection: "Resources" (one record per category landing).
   -------------------------------------------------------------------------- */
const resourceCategories = [
  {
    title: "Learning Hub",
    icon: "book",
    description: "On-demand webinars, structured curriculum, and the Access Granted podcast.",
    link: "#", // TODO: Learning Hub URL (also in ROUTES.learningHub)
    linkLabel: "Start Learning",
  },
  {
    title: "Funding Resources",
    icon: "fund",
    description: "SBIR/STTR guidance, grant solicitations, and MSI/TCU set-aside opportunities.",
    link: "#funding",
    linkLabel: "Explore Funding",
  },
  {
    title: "Marketplaces",
    icon: "market",
    description: "Find the right procurement or transition platform for your technology.",
    link: "#marketplaces",
    linkLabel: "Compare Marketplaces",
  },
  {
    title: "Events & Webinars",
    icon: "calendar",
    description: "Upcoming engagements, webinars, and office-hour blocks.",
    link: "#events",
    linkLabel: "See What's Coming",
  },
];

/* --------------------------------------------------------------------------
   SBIR/STTR accordion content (resources.html)
   -------------------------------------------------------------------------- */
const sbirPhases = [
  {
    title: "Phase I — Feasibility & Proof of Concept",
    meta: "~$150K – $250K",
    body: "Establish the technical merit and feasibility of your concept. Phase I awards typically run 6–12 months and fund the work needed to prove the idea can become a capability.",
  },
  {
    title: "Phase II — Prototyping & Development",
    meta: "~$750K – $1.5M",
    body: "Build on Phase I results to develop a working prototype. Phase II is where research becomes demonstrable capability — typically a 24-month effort.",
  },
  {
    title: "Phase III — Commercialization",
    meta: "Unlimited non-SBIR funding",
    body: "Transition to production, sales, or government procurement. Phase III work is funded outside the SBIR/STTR program — there is no ceiling, and sole-source contracts become available.",
  },
];

// Expose a single namespace for main.js (kept on window for simple
// multi-file loading without a bundler).
window.STC_DATA = {
  ROUTES,
  navItems,
  roadmapPhases,
  heroNetwork,
  marketplaceCards,
  fundingOpportunities,
  networkCategories,
  networkNodes,
  partnerCards,
  partnerLogoTiles,
  events,
  faqs,
  resourceCategories,
  sbirPhases,
};
