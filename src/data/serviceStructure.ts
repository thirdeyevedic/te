/**
 * PHASE 01 — single source of truth for the restructured information architecture.
 *
 * The ribbon stays deliberately short (Home / About / Our Services / Blog /
 * Contact + Get in Touch). Every event service lives in the Our Services
 * mega-menu, grouped under exactly three primary categories.
 *
 * `href` is the canonical destination — existing, approved pages are linked
 * rather than duplicated. `line` is a one-sentence purpose statement, not
 * final copy: section-wise content development is Step 05.
 */

export interface SubService {
  slug: string;
  name: string;
  href: string;
  line: string;
  /** Reused only where the existing photograph genuinely depicts the subject. */
  heroImage?: string;
  /** Semantic alt text for heroImage; falls back to a descriptive label. */
  heroAlt?: string;
  /** Structural outline; wording is developed in Step 05. */
  covers?: string[];
  /** Detail carried over from an existing page that was re-homed in Phase 01. */
  detail?: string;
  meta?: { label: string; value: string }[];
  /** Query-aligned SEO metadata for long-tail cluster targets. */
  seoTitle?: string;
  seoDescription?: string;
  /** True when the destination is an existing, already-built page. */
  existing?: boolean;
}

export interface ServiceCategory {
  id: "weddings" | "corporate-events" | "annual-functions";
  name: string;
  eyebrow: string;
  title: string;
  statement: string;
  href: string;
  intro: string;
  /** Query-aligned SEO metadata. Falls back to the editorial fields above. */
  seoTitle?: string;
  seoDescription?: string;
  heroImage?: string;
  /** Semantic alt text for heroImage; falls back to a descriptive label. */
  heroAlt?: string;
  /** Contextual secondary CTA on category pages. */
  ctaSecondary?: { label: string; href: string };
  subsections: SubService[];
}

export const serviceCategories: ServiceCategory[] = [
  {
    id: "weddings",
    name: "Weddings",
    eyebrow: "Weddings",
    title: "Every wedding, composed.",
    statement: "From planning and ritual to design, entertainment and execution.",
    href: "/weddings/",
    intro:
      "The complete wedding experience — held together by one accountable team, from the first plan to the final cue.",
    heroImage: "/images/weddings/index-hero.jpg",
    ctaSecondary: { label: "Explore Signature Entries", href: "/weddings/experiences/" },
    subsections: [
      {
        slug: "planning-management",
        name: "Wedding Planning & Management",
        href: "/weddings/planning-management/",
        seoTitle: "Wedding Planning & Management in India | Third Eye",
        seoDescription:
          "Budgets, timelines, vendors and people — one accountable command, from planning and budgeting to on-ground supervision.",
        heroImage: "/images/about/team-vision.jpg",
        line: "Budgets, timelines, vendors and people — one accountable command.",
        covers: ["Planning and budgeting", "Vendor coordination", "Timeline management", "On-ground supervision"],
      },
      {
        slug: "destination",
        name: "Destination Weddings",
        href: "/weddings/destination/",
        line: "Different destinations. Different worlds.",
        existing: true,
      },
      {
        slug: "experiences",
        name: "Wedding Experiences & Entries",
        href: "/weddings/experiences/",
        line: "Signature Entries — the arrival moments that define the wedding before it begins.",
        covers: ["Entry concepts", "Choreography", "Music and lighting", "Rehearsal and execution"],
        existing: true,
      },
      {
        slug: "entertainment",
        name: "Wedding Entertainment",
        href: "/weddings/entertainment/",
        seoTitle: "Wedding Entertainment Planners in India | Third Eye",
        seoDescription:
          "Music, performance and artists calibrated to the room — live music, artist management, performance direction and guest experience.",
        heroImage: "/images/ip/concerts-hero.jpg",
        line: "Music, performance and artists calibrated to the room.",
        covers: ["Live music", "Artist management", "Performance direction", "Guest experience"],
      },
      {
        slug: "decor-design",
        name: "Wedding Décor & Design",
        href: "/weddings/decor-design/",
        seoTitle: "Wedding Decor & Design in India | Third Eye",
        seoDescription:
          "Spaces composed with meaning — mandaps, florals, light and guest flow, from concept and mood to stage design.",
        heroImage: "/images/signature/floral-entry-hero.jpg",
        line: "Spaces composed with meaning — mandaps, florals, light and flow.",
        covers: ["Concept and mood", "Mandap and stage design", "Florals and lighting", "Guest journey"],
      },
      {
        slug: "production-execution",
        name: "Wedding Production & Execution",
        href: "/weddings/production-execution/",
        seoTitle: "Wedding Production & Execution in India | Third Eye",
        seoDescription:
          "Sound, light, stage and show control — the discipline behind the moment, with technical rehearsals and event-day control.",
        heroImage: "/images/ip/index-hero.jpg",
        line: "Sound, light, stage and show control — the discipline behind the moment.",
        covers: ["Stage and set", "Sound and lighting", "Technical rehearsals", "Event-day control"],
      },
    ],
  },
  {
    id: "corporate-events",
    name: "Corporate Events",
    eyebrow: "Corporate Events",
    title: "Business, made present.",
    statement: "Conferences, launches, celebrations and exhibitions — executed with precision.",
    href: "/corporate-events/",
    intro:
      "Commercial and institutional events built around a clear objective — audience, message, moment and measurable delivery.",
    seoTitle: "Corporate Event Management Company in India | Third Eye",
    seoDescription:
      "Conferences, product launches, award ceremonies and exhibitions, executed with one accountable team across India.",
    heroImage: "/images/ip/index-hero.jpg",
    ctaSecondary: { label: "Explore Production", href: "/production/" },
    subsections: [
      {
        slug: "conferences-meetings",
        name: "Conferences & Meetings",
        href: "/corporate-events/conferences-meetings/",
        seoTitle: "Conference & Meeting Event Planners India | Third Eye",
        seoDescription:
          "Agenda, stage, AV and delegate experience in one system — conferences and meetings executed across India.",
        heroImage: "/images/ip/exhibitions-hero.jpg",
        line: "Agenda, stage, AV and delegate experience in one system.",
        covers: ["Agenda design", "Stage and AV", "Delegate experience", "On-ground management"],
      },
      {
        slug: "product-launches",
        name: "Product Launches",
        href: "/corporate-events/product-launches/",
        seoTitle: "Product Launch Event Organisers India | Third Eye",
        seoDescription:
          "Commercial and automobile launches staged as products, not decoration — reveal choreography, press flow and technical production.",
        line: "Commercial and automobile launches staged as products, not decoration.",
        heroImage: "/images/ip/automotive-hero.jpg",
        detail:
          "Launch environments and motoring spectacles built with mechanical precision — vehicles presented as protagonists.",
        meta: [
          { label: "Focus", value: "Product drama · engineering storytelling" },
          { label: "Format", value: "Launch nights · track experiences · concours formats" },
          { label: "Audience", value: "Brands · enthusiasts · press" },
          { label: "Scale", value: "Single marque → multi-brand festival" },
        ],
        covers: ["Launch concept", "Reveal choreography", "Press and audience flow", "Technical production"],
      },
      {
        slug: "corporate-celebrations",
        name: "Corporate Celebrations",
        href: "/corporate-events/corporate-celebrations/",
        seoTitle: "Corporate Celebration Events in India | Third Eye",
        seoDescription:
          "Milestones, teams and culture — celebrated with intent through theme, entertainment, venue experience and execution.",
        heroImage: "/images/ip/fashion-hero.jpg",
        line: "Milestones, teams and culture — celebrated with intent.",
        covers: ["Theme and format", "Entertainment", "Venue experience", "Execution"],
      },
      {
        slug: "award-ceremonies",
        name: "Award Ceremonies",
        href: "/corporate-events/award-ceremonies/",
        seoTitle: "Award Ceremony Organisers India | Third Eye Events",
        seoDescription:
          "Recognition staged with gravity — ceremony scripting, stage and lighting, award reveal and guest management.",
        line: "Recognition staged with gravity — script, reveal rhythm and discipline.",
        heroImage: "/images/ip/awards-hero.jpg",
        covers: ["Ceremony scripting", "Stage and lighting", "Award reveal", "Guest management"],
      },
      {
        slug: "brand-activations",
        name: "Brand Activations",
        href: "/corporate-events/brand-activations/",
        seoTitle: "Brand Activation Events in India | Third Eye",
        seoDescription:
          "Brand worlds people can walk into, touch and remember — experience design, installations, staff management and measurement.",
        line: "Brand worlds people can walk into, touch and remember.",
        heroImage: "/images/production/branded-content.jpg",
        covers: ["Experience design", "Installations", "Staff and host management", "Measurement"],
      },
      {
        slug: "exhibitions",
        name: "Exhibitions",
        href: "/corporate-events/exhibitions/",
        seoTitle: "Exhibition Design & Execution Company India | Third Eye",
        seoDescription:
          "Stalls and exhibition worlds designed around flow, dwell and discovery — booth architecture, graphics, build and operations.",
        line: "Stalls and exhibition worlds designed around flow, dwell and discovery.",
        heroImage: "/images/ip/exhibitions-hero.jpg",
        covers: ["Booth architecture", "Visitor flow", "Graphics and media", "Build and operations"],
      },
      {
        slug: "mice-experiences",
        name: "MICE & Corporate Experiences",
        href: "/corporate-events/mice-experiences/",
        seoTitle: "MICE Event Management Company in India | Third Eye",
        seoDescription:
          "Meetings, incentives, conferences and exhibitions — one continuous experience with delegate journeys, programme design and production control.",
        heroImage: "/images/ip/best-products-hero.jpg",
        line: "Meetings, incentives, conferences and exhibitions — one continuous experience.",
        covers: ["Travel and venue", "Delegate journeys", "Programme design", "Production control"],
      },
      {
        slug: "corporate-event-production",
        name: "Corporate Event Production",
        href: "/corporate-events/corporate-event-production/",
        seoTitle: "Corporate Event Production in India | Third Eye",
        seoDescription:
          "The technical backbone — stage, sound, light, video and show control, with rehearsals and on-ground execution.",
        heroImage: "/images/production/index-hero.jpg",
        line: "The technical backbone — stage, sound, light, video and show control.",
        covers: ["Stage and set", "Sound and lighting", "Video and projection", "Show calling"],
      },
    ],
  },
  {
    id: "annual-functions",
    name: "Annual Functions",
    eyebrow: "Annual Functions",
    title: "Institutions, celebrated.",
    statement: "Schools, colleges and organisations — celebrations built on culture and performance.",
    href: "/annual-functions/",
    intro:
      "Planning and executing institutional celebrations and performances, from the first rehearsal to the final bow.",
    seoTitle: "Annual Function Organisers in India | Third Eye Events",
    seoDescription:
      "School annual functions, college festivals and stage performances — planned, produced and executed end to end.",
    heroImage: "/images/about/team-vision.jpg",
    ctaSecondary: { label: "Explore Stage Performances", href: "/annual-functions/stage-performances/" },
    subsections: [
      {
        slug: "school-annual-functions",
        name: "School Annual Functions",
        href: "/annual-functions/school-annual-functions/",
        seoTitle: "School Annual Function Organisers India | Third Eye",
        seoDescription:
          "Annual days built around children, stage discipline and proud families — programme design, rehearsals, costume and show execution.",
        heroImage: "/images/about/hero.jpg",
        line: "Annual days built around children, stage discipline and proud families.",
        covers: ["Programme design", "Rehearsals", "Costume and makeup", "Show execution"],
      },
      {
        slug: "college-festivals",
        name: "College Festivals & Cultural Events",
        href: "/annual-functions/college-festivals/",
        seoTitle: "College Festival Event Management Company | Third Eye",
        seoDescription:
          "Multi-day festivals with stages, artists, logistics and crowd flow — festival format, artist coordination and on-ground management.",
        heroImage: "/images/ip/concerts-hero.jpg",
        line: "Multi-day festivals with stages, artists, logistics and crowd flow.",
        covers: ["Festival format", "Multiple stages", "Artist coordination", "Crowd management"],
      },
      {
        slug: "annual-day",
        name: "Annual Day Celebrations",
        href: "/annual-functions/annual-day/",
        seoTitle: "Annual Day Event Management in India | Third Eye",
        seoDescription:
          "An institution year distilled into one credible ceremony — script and awards, stage design, performances and ceremony control.",
        heroImage: "/images/ip/awards-hero.jpg",
        line: "An institution's year, distilled into one credible ceremony.",
        covers: ["Script and awards", "Stage design", "Performances", "Ceremony control"],
      },
      {
        slug: "stage-performances",
        name: "Stage Performances",
        href: "/annual-functions/stage-performances/",
        seoTitle: "Annual Day Stage Performance Planners | Third Eye",
        seoDescription:
          "Performance direction drawn from three hundred-plus stages — concept and blocking, choreography, lighting, sound and cue control.",
        line: "Performance direction drawn from three hundred-plus stages.",
        heroImage: "/images/about/archival-dance.jpg",
        covers: ["Concept and blocking", "Choreography", "Lighting and sound", "Cue control"],
      },
      {
        slug: "choreography-dance",
        name: "Choreography & Dance Productions",
        href: "/annual-functions/choreography-dance/",
        seoTitle: "Choreography for Annual Functions | Third Eye Events",
        seoDescription:
          "Dance as storytelling — rehearsed, drilled and performed with precision, with costume, formation and performance direction.",
        heroImage: "/images/about/story-hero.jpg",
        line: "Dance as storytelling — rehearsed, drilled and performed with precision.",
        covers: ["Choreography", "Rehearsal schedule", "Costume and formation", "Performance direction"],
      },
      {
        slug: "cultural-programmes",
        name: "Cultural Programmes",
        href: "/annual-functions/cultural-programmes/",
        seoTitle: "Cultural Programme Organisers in India | Third Eye",
        seoDescription:
          "Programmes that carry culture, not just fill a running order — curation, artists and troupes, music, narrative and stage flow.",
        heroImage: "/images/ip/devotional-hero.jpg",
        line: "Programmes that carry culture, not just fill a running order.",
        covers: ["Programme curation", "Artists and troupes", "Music and narrative", "Stage flow"],
      },
      {
        slug: "entertainment-artist-management",
        name: "Entertainment & Artist Management",
        href: "/annual-functions/entertainment-artist-management/",
        seoTitle: "Artist Management for Events in India | Third Eye",
        seoDescription:
          "The right artists, contracted, briefed and delivered on time — booking, logistics, riders and show coordination.",
        heroImage: "/images/ip/fashion-hero.jpg",
        line: "The right artists, contracted, briefed and delivered on time.",
        covers: ["Artist booking", "Contracts and logistics", "Green room and riders", "Show coordination"],
      },
      {
        slug: "technical-production",
        name: "Technical Production & Execution",
        href: "/annual-functions/technical-production/",
        seoTitle: "Event Technical Production in India | Third Eye",
        seoDescription:
          "Rigging, sound, light, video and control — safe, rehearsed and repeatable, with back-of-house command.",
        heroImage: "/images/ip/exhibitions-hero.jpg",
        line: "Rigging, sound, light, video and control — safe, rehearsed, repeatable.",
        covers: ["Rigging and stage", "Sound and lighting", "Video and LED", "Back-of-house control"],
      },
    ],
  },
];

/** Existing sections that stay reachable but do not occupy a ribbon slot. */
export const secondaryLinks: { name: string; href: string; note: string }[] = [
  { name: "Signature Entries", href: "/weddings/experiences/", note: "Wedding moments" },
  { name: "Destination Worlds", href: "/destinations/", note: "Six worlds" },
  { name: "IP Events", href: "/ip-events/", note: "Owned properties" },
  { name: "Film & Content Production", href: "/production/", note: "Film & content" },
];

export const ribbonLinks: { label: string; href: string; sections: string[] }[] = [
  { label: "Home", href: "/", sections: ["/"] },
  { label: "About Us", href: "/about/", sections: ["/about/"] },
  {
    label: "Our Services",
    href: "/weddings/",
    // Only the three primary event categories own this ribbon item. The
    // secondary sections (Production, Destinations, IP Events) intentionally
    // get no highlight — they are not what "Our Services" refers to.
    sections: ["/weddings/", "/corporate-events/", "/annual-functions/"],
  },
  { label: "Blog", href: "/blog/", sections: ["/blog/"] },
  { label: "Contact Us", href: "/contact/", sections: ["/contact/"] },
];

export const categoryById = (id: string) => serviceCategories.find((c) => c.id === id);
