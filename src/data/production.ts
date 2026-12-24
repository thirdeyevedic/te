/**
 * PRODUCTION FACILITATION — Behind every frame.
 * Third Eye acts as execution partner and network enabler,
 * not a direct film studio. [POSITIONING PER SOURCE]
 *
 * Step 05 developed copy: concrete facilitation scope, working process and
 * genuine client questions for each format. Established voice, grounded in
 * production practice — no named projects, credits or fabricated proof.
 */

export interface ProductionStep {
  title: string;
  text: string;
}

export interface ProductionFaq {
  question: string;
  answer: string;
}

export interface ProductionService {
  id: string;
  name: string;
  capabilities: string[];
  note: string;
  /** Developed editorial scope shown on the detail page. */
  detail: string;
  /** How the studio facilitates this format, in order. */
  process: ProductionStep[];
  /** Distinct, format-specific planning heading. */
  planningHeading: string;
  /** Two format-specific planning / execution paragraphs. */
  planning: string[];
  /** Genuine questions clients ask, answered from practice. */
  faq: ProductionFaq[];
  /** Wide hero imagery — public/ URL */
  heroImage?: string;
}

export const productionServices: ProductionService[] = [
  {
    id: "feature-films",
    heroImage: "/images/production/feature-films.jpg",
    name: "Feature Films",
    capabilities: ["Location coordination", "Crew management", "Equipment logistics", "Schedule execution"],
    note: "Long-form complexity handled on the ground.",
    detail:
      "Third Eye acts as an execution partner and network enabler — the infrastructure between a script and a finished schedule. Directors create. We make the creation possible across long shoot days, multiple locations and moving parts.",
    process: [
      {
        title: "Script breakdown and scouting",
        text: "We read the schedule against locations, permissions and access, then scout and confirm sites before the unit moves.",
      },
      {
        title: "Crew and equipment coordination",
        text: "Department heads, camera and lighting packages, transport and accommodation are aligned to the shoot calendar through our execution network.",
      },
      {
        title: "Permits and local infrastructure",
        text: "Location permissions, power, bases, catering and local labour are arranged in advance so a shoot day is not lost to preventable gaps.",
      },
      {
        title: "Schedule control on set",
        text: "We hold the call sheet, track progress against the shoot plan and resolve logistics on the ground so creative time is protected.",
      },
      {
        title: "Wrap and handover",
        text: "Daily wrap, materials, vendor closes and location handovers are managed cleanly through to the final day of principal photography.",
      },
    ],
    planningHeading: "Holding a long shoot together",
    planning: [
      "A feature schedule tests infrastructure more than any single day on set. We build the shoot around continuity — location holds, travel buffers, turnaround times and a vendor chain that stays intact across weeks — so each department can work without re-solving the same logistics every morning.",
      "We map the call sheet against permissions, weather windows and unit movement before the first day, then keep one on-ground lead accountable for the gaps between departments. Creative decisions stay with the director; our job is to make sure the schedule never collapses under its own weight.",
    ],
    faq: [
      {
        question: "What does an execution partner do differently from a line producer?",
        answer:
          "We focus on the on-ground infrastructure — locations, network, equipment, crew logistics and local coordination — working alongside the production's creative and line leadership rather than replacing them.",
      },
      {
        question: "Can you support shoots outside our home city?",
        answer:
          "Yes. Our network spans multiple cities and international locations, coordinating local partners, travel and permissions under one accountable plan.",
      },
      {
        question: "Do you assemble the creative team?",
        answer:
          "We can draw on our network of directors, DOPs and production teams, or integrate with a team already appointed by the production house.",
      },
    ],
  },
  {
    id: "short-films",
    heroImage: "/images/production/short-films.jpg",
    name: "Short Films",
    capabilities: ["Schedule design", "Crew and gear coordination", "Location setup", "Wrap and delivery"],
    note: "Small crews, sharp turnarounds.",
    detail:
      "Short formats live or die on scheduling discipline. We build a tight, realistic shoot plan and coordinate the small crew, equipment and locations so the whole piece is captured cleanly inside a compressed window.",
    process: [
      {
        title: "Scope the schedule",
        text: "We map every setup, location and cast call against the available days, flagging anything that would overrun before the shoot begins.",
      },
      {
        title: "Right-size the crew and kit",
        text: "Crew and equipment are matched to the format — capable and complete without the overhead a long-form shoot would carry.",
      },
      {
        title: "Location and permission prep",
        text: "Sites, access, power and permissions are confirmed ahead of time so the unit can move quickly between setups.",
      },
      {
        title: "Run the shoot days",
        text: "On location we hold the call sheet, manage arrivals and keep transitions tight so the director has the time needed for each take.",
      },
      {
        title: "Clean wrap",
        text: "Footage handover, gear return, location close-out and vendor settlement are completed promptly after the last setup.",
      },
    ],
    planningHeading: "Compressing without cutting corners",
    planning: [
      "A short film's tight window leaves little room for a late discovery. We verify locations, cast calls, props and permissions before the shoot, then sequence setups so the unit moves once rather than doubling back — protecting the director's time for performance rather than logistics.",
      "Crew and equipment are sized to the piece, not borrowed from a long-form template. That keeps load-in fast and the day focused, with a clean handover of media, gear and location at wrap so nothing carries into the next booking.",
    ],
    faq: [
      {
        question: "How short a turnaround can you support?",
        answer:
          "We plan to the actual scope rather than a fixed promise. For contained single-location pieces, compressed schedules are achievable when locations and cast are confirmed early.",
      },
      {
        question: "Can you coordinate with a first-time or independent director?",
        answer:
          "Yes. We often help translate a script into a practical call sheet, budget-literate schedule and realistic on-ground plan.",
      },
      {
        question: "Do you handle post-production?",
        answer:
          "Our focus is facilitation through shoot and wrap. We can coordinate handover to your editor and post team, or recommend partners from our network.",
      },
    ],
  },
  {
    id: "documentaries",
    heroImage: "/images/production/documentaries.jpg",
    name: "Documentaries",
    capabilities: ["Field logistics", "Permits and access", "Travel and local coordination", "Adaptive scheduling"],
    note: "Reality does not reschedule. We adjust.",
    detail:
      "Documentary shoots answer to real people, real places and changing conditions. We build the logistical frame that lets a crew follow the story — flexible scheduling, local access and calm problem-solving on the ground.",
    process: [
      {
        title: "Research and access planning",
        text: "We map subjects, locations, permissions and sensitive access requirements before committing a camera unit.",
      },
      {
        title: "Flexible field schedule",
        text: "Plans are built with contingency for availability, weather and travel, so the shoot can follow developments without losing its structure.",
      },
      {
        title: "Local coordination",
        text: "Guides, translators, transport, accommodation and fixers are arranged through local partners who understand the terrain.",
      },
      {
        title: "Consent and sensitivity",
        text: "We coordinate releases, permissions and on-site protocol so the crew works respectfully in homes, institutions and public spaces.",
      },
      {
        title: "Daily material handover",
        text: "Footage, logs and media are backed up and handed over each day, with the next day's locations and calls already confirmed.",
      },
    ],
    planningHeading: "Working in real conditions",
    planning: [
      "Documentary days rarely follow a fixed script. We plan around people and access first — subjects' availability, travel, consent and the sensitivities of the spaces we enter — then hold a flexible frame that lets the crew follow a story without losing its schedule or its duty of care.",
      "Local partners, translators and fixers are briefed alongside the camera team, and media is backed up and logged every evening. When conditions change, the on-ground lead re-sequences the next day quietly so the shoot keeps moving without burdening the subjects.",
    ],
    faq: [
      {
        question: "How do you handle unpredictable subjects or locations?",
        answer:
          "We build slack into the schedule, keep local contingency plans ready and maintain a small, adaptable on-ground team that can re-plan quickly.",
      },
      {
        question: "Can you arrange access to institutions or remote areas?",
        answer:
          "We coordinate permissions and local partners case by case, drawing on our multi-city and international network where needed.",
      },
      {
        question: "Do you help with subject releases and permissions?",
        answer:
          "Yes, we plan for consent and documentation as part of field logistics, working with your legal and production team on the required forms.",
      },
    ],
  },
  {
    id: "digital-content",
    heroImage: "/images/production/youtube-digital.jpg",
    name: "YouTube / Digital",
    capabilities: ["Batch shoot planning", "Studio and set coordination", "Crew and equipment scheduling", "Asset handover"],
    note: "Content pipelines that keep publishing honest.",
    detail:
      "Regular publishing is an operations problem as much as a creative one. We set up a repeatable shoot rhythm — batching, crew scheduling and asset handover — so volume stays consistent without burning out the team.",
    process: [
      {
        title: "Map the publishing calendar",
        text: "We work backwards from the release cadence to plan shoot days, batching formats that share a set, cast or location.",
      },
      {
        title: "Standardise the setup",
        text: "Lighting, audio and camera configurations are locked into a repeatable template so each shoot starts ready to roll.",
      },
      {
        title: "Schedule crew and studio",
        text: "Crew, studio time and equipment are booked in blocks, reducing repeated load-ins and per-shoot coordination cost.",
      },
      {
        title: "Run the batch",
        text: "On shoot days we hold the shot list, manage changes between formats and keep media organised as it is captured.",
      },
      {
        title: "Handover and archive",
        text: "Footage is labelled, backed up and delivered to the edit team in a consistent structure that supports the publishing calendar.",
      },
    ],
    planningHeading: "Building a repeatable cadence",
    planning: [
      "Consistent publishing depends on a system, not heroics. We group formats that share a set, cast or location into batch shoot days, lock lighting and audio templates, and label media to a fixed convention so the edit team never starts from scratch.",
      "The calendar is planned backwards from release dates, with studio blocks and crew booked ahead of demand. When a format changes or a deadline pulls forward, the batch structure absorbs the shift without turning every shoot into a fresh production.",
    ],
    faq: [
      {
        question: "Can you support a weekly or twice-weekly publishing schedule?",
        answer:
          "Yes. Batching shoot days and standardising setups is exactly how we make a high cadence sustainable for a small team.",
      },
      {
        question: "Do you work with creator-led formats?",
        answer:
          "We do. We coordinate the technical and logistical layer around the creator so they can focus on performance and content.",
      },
      {
        question: "What do you need from us to start?",
        answer:
          "A rough content calendar, the formats you plan to shoot and your target cadence — from there we build the shoot plan and crew structure.",
      },
    ],
  },
  {
    id: "branded-content",
    heroImage: "/images/production/branded-content.jpg",
    name: "Branded Content",
    capabilities: ["Brand brief translation", "Set and talent coordination", "Production standards", "Approval workflow"],
    note: "The brand's voice, protected frame by frame.",
    detail:
      "Branded content has two audiences: the viewer and the brand's own standards. We coordinate the shoot so the creative intent holds up on set, approvals are built into the schedule and every frame stays on brief.",
    process: [
      {
        title: "Translate the brand brief",
        text: "We turn guidelines, product requirements and approval chains into a practical shoot plan the crew can work to.",
      },
      {
        title: "Set, product and talent prep",
        text: "Props, product units, wardrobe, talent and locations are coordinated and checked before the shoot day.",
      },
      {
        title: "Build approval checkpoints",
        text: "We schedule review moments for key frames and product details so feedback arrives before wrap rather than after it.",
      },
      {
        title: "Run to the standard",
        text: "On set, the team protects continuity, brand presentation and technical quality while keeping the schedule on track.",
      },
      {
        title: "Clean asset delivery",
        text: "Approved selects, raw media and usage records are organised and handed over for the brand's channels.",
      },
    ],
    planningHeading: "Protecting the brand on set",
    planning: [
      "Branded shoots carry two briefs at once: the creative idea and the brand's own standards. We translate guidelines, product handling and approval chains into a shoot plan before the unit arrives, so the people on set know exactly what cannot drift.",
      "Key looks and product details are scheduled early for review, with an on-ground lead who protects continuity and presentation while holding the clock. Approvals happen while the unit can still adjust, and selects are handed over with clear usage records.",
    ],
    faq: [
      {
        question: "How do you handle brand approvals without stalling the shoot?",
        answer:
          "We agree review checkpoints in advance and schedule key looks early, so decision-makers see what they need while the unit still has time to adjust.",
      },
      {
        question: "Can you work with our agency or creative director?",
        answer:
          "Yes. We slot into the agency's workflow as the on-ground facilitation partner, coordinating with their creative and account teams.",
      },
      {
        question: "Do you manage product and talent logistics?",
        answer:
          "Yes, including product units, talent scheduling, call times, wardrobe and the on-site hospitality that a branded shoot requires.",
      },
    ],
  },
  {
    id: "ad-shoots",
    heroImage: "/images/production/ad-shoots.jpg",
    name: "Ad Shoots",
    capabilities: ["One-day scheduling", "Department coordination", "Talent and location logistics", "Deadline control"],
    note: "One day. Every department on time.",
    detail:
      "Ad shoots run on deadlines that cannot move. Third Eye coordinates every department — talent, locations, equipment and crew — so the day shoots clean and wraps on schedule.",
    process: [
      {
        title: "Lock the shoot plan",
        text: "We build a minute-aware call sheet from the storyboard, with every setup, department and handover assigned a time.",
      },
      {
        title: "Pre-shoot verification",
        text: "Locations, permissions, gear, talent calls and backups are confirmed in the days before the shoot so nothing arrives unresolved.",
      },
      {
        title: "Align every department",
        text: "Camera, lighting, art, styling, talent and production share one brief and one schedule, coordinated through a single on-ground lead.",
      },
      {
        title: "Run the day",
        text: "We hold timing on set, manage last-minute changes and keep the unit moving through the shot list without losing creative quality.",
      },
      {
        title: "Wrap to deadline",
        text: "Media handover, location restoration and vendor close-out are completed immediately so the material moves to post on time.",
      },
    ],
    planningHeading: "One day, every department aligned",
    planning: [
      "An ad shoot's deadline is usually fixed before the first call is made. We resolve locations, permissions, talent, gear and art department requirements in advance, then build a minute-aware shot order that gives every department a defined place in the day.",
      "One on-ground lead holds the schedule and absorbs last-minute changes so the director and DOP stay focused on the frame. Wrap covers media handover, location restoration and vendor close-out immediately, so material reaches post on the promised day.",
    ],
    faq: [
      {
        question: "How do you protect a fixed one-day shoot window?",
        answer:
          "By resolving logistics before the shoot, locking a realistic shot order, and having a dedicated on-ground lead who absorbs disruptions without slowing the unit.",
      },
      {
        question: "Can you handle multiple locations in one day?",
        answer:
          "Yes, when the schedule and travel times are planned realistically. We flag early if a multi-location plan needs an extra day or a tighter setup list.",
      },
      {
        question: "Do you coordinate celebrity or specialist talent?",
        answer:
          "We manage talent calls, arrival, green room, security and schedule around their availability, coordinating with their team and the agency.",
      },
    ],
  },
];

/** Execution network graph — the infrastructure behind facilitation */
export const productionNetwork: { label: string }[] = [
  { label: "Directors" },
  { label: "DOPs" },
  { label: "Production Teams" },
  { label: "Equipment Partners" },
  { label: "Location Network" },
  { label: "Vendors" },
  { label: "On-Ground Execution" },
];
