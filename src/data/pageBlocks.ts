/**
 * Shared page contract data model.
 *
 * This is the foundation for the pillar-first UI/UX structure. It stays
 * source-backed: every block is built from existing serviceStructure data,
 * not from invented copy. Existing routes and URLs are unchanged.
 */

import { secondaryLinks, serviceCategories } from "./serviceStructure";
import { clusterContent } from "./clusterContent";
import { pillarFaq } from "./pillarContent";
import { studioProofFacts } from "./founder";
import { destinations } from "./destinations";
import { ipEvents } from "./ipEvents";
import { productionNetwork, productionServices } from "./production";
import type { ServiceCategory, SubService } from "./serviceStructure";

export type VisualRole =
  | "entity"
  | "process"
  | "proof"
  | "location"
  | "outcome"
  | "detail";

export interface VisualSemantic {
  src: string;
  alt: string;
  caption: string;
  role: VisualRole;
  entity: string;
  href?: string;
}

export interface PageLink {
  label: string;
  href: string;
  note?: string;
  description?: string;
}

export interface Step {
  title: string;
  text: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface ServiceGridItem {
  title: string;
  line: string;
  href: string;
  image?: string;
  alt?: string;
  note?: string;
  number?: string;
  /** Preserves the destination cards' existing page transition on the new shared renderer. */
  viewTransitionName?: string;
}

export interface CapabilityItem {
  id?: string;
  title: string;
  note?: string;
  image?: string;
  items: string[];
}

export interface IpPortfolioItem {
  id: string;
  href: string;
  title: string;
  description: string;
  image?: string;
  alt?: string;
  meta: { label: string; value: string }[];
}

export type PageBlock =
  | { type: "answer"; title?: string; text: string }
  | {
      type: "scope";
      title?: string;
      detail?: string;
      items?: string[];
      meta?: { label: string; value: string }[];
    }
  | { type: "process"; title?: string; steps: Step[] }
  | { type: "proof"; title?: string; text: string; visuals: VisualSemantic[] }
  | {
      type: "related";
      title?: string;
      ariaLabel?: string;
      parent?: PageLink;
      items: PageLink[];
    }
  | { type: "faq"; title?: string; items: FaqItem[] }
  | {
      type: "serviceGrid";
      title?: string;
      note?: string;
      ariaLabel?: string;
      items: ServiceGridItem[];
    }
  | {
      type: "pathGrid";
      title?: string;
      ariaLabel?: string;
      items: ServiceGridItem[];
    }
  | {
      type: "worldGrid";
      title?: string;
      ariaLabel?: string;
      items: ServiceGridItem[];
    }
  | {
      type: "capabilityGrid";
      title?: string;
      ariaLabel?: string;
      items: CapabilityItem[];
    }
  | {
      type: "networkChain";
      title?: string;
      line?: string;
      note?: string;
      items: { label: string }[];
    }
  | { type: "whyGrid"; title?: string; items: { title: string; text: string }[] }
  | {
      type: "ipPortfolio";
      title?: string;
      ariaLabel?: string;
      items: IpPortfolioItem[];
    }
  | { type: "factStrip"; title?: string; items: { label: string; value: string }[] }
  | { type: "media"; title?: string; src: string; poster?: string; caption: string }
  | { type: "timeline"; title?: string; items: Step[] }
  | { type: "articleList"; title?: string; items: PageLink[] };

export interface PageCta {
  title?: string;
  line?: string;
  primaryHref: string;
  primaryLabel: string;
  secondaryHref?: string;
  secondaryLabel?: string;
}

export interface PageContract {
  id: string;
  eyebrow: string;
  title: string;
  statement: string;
  hero: VisualSemantic;
  breadcrumbs: { label: string; href?: string }[];
  blocks: PageBlock[];
  cta: PageCta;
}

const DEFAULT_HERO = "/images/weddings/index-hero.jpg";

/* Operational process, derived from the approved About production note in
   docs/copy-signoff-sheet.md:72. No new claim is introduced here. */
const EVENT_PROCESS_STEPS: Step[] = [
  {
    title: "Floor plan signed off",
    text: "The sequence is agreed before the room is built.",
  },
  {
    title: "Rig checked before doors",
    text: "Sound, light and structure are verified before guests arrive.",
  },
  {
    title: "Artists briefed on their cues",
    text: "Performers know when they enter, hold the room and exit.",
  },
  {
    title: "One show caller holding the run",
    text: "A single cue authority keeps the event on time from first moment to last.",
  },
];

const STUDIO_PROOF_TEXT = studioProofFacts
  .map((fact) => `${fact.value} ${fact.label.toLowerCase()}`)
  .join(" · ");

/* The menu's "Also from Third Eye" column is the single source of truth for
   the four capability peers. Reusing it here keeps the pages, the mega-menu
   and the footer in agreement without duplicating labels or URLs. */
const CAPABILITY_PEERS: PageLink[] = secondaryLinks.map((item) => ({
  label: item.name,
  href: item.href,
  note: item.note,
}));

/** Peer-links block for a capability pillar. The URL stays unchanged; only
    the presentation changes so the four capabilities read as equals. */
export function capabilityRelatedBlock(excludeHref: string): PageBlock {
  return {
    type: "related",
    title: "Also from Third Eye",
    ariaLabel: "Also from Third Eye",
    items: CAPABILITY_PEERS.filter((item) => item.href !== excludeHref),
  };
}

/** Category hubs: answer, clusters, process, source-backed proof, related. */
export function buildCategoryContract(category: ServiceCategory): PageContract {
  const proofService = category.subsections.find((sub) => sub.heroImage);
  const visuals: VisualSemantic[] = proofService?.heroImage
    ? [
        {
          src: proofService.heroImage,
          alt: proofService.heroAlt ?? `${proofService.name} — ${category.name}`,
          caption: proofService.line,
          role: "proof",
          entity: proofService.name,
          href: proofService.href,
        },
      ]
    : [];

  const blocks: PageBlock[] = [
    { type: "answer", title: "In brief", text: category.intro },
    {
      type: "serviceGrid",
      title: "What we do",
      ariaLabel: `${category.name} services`,
      items: category.subsections.map((sub, i) => ({
        title: sub.name,
        line: sub.line,
        href: sub.href,
        image: sub.heroImage,
        number: String(i + 1).padStart(2, "0"),
      })),
    },
    { type: "process", title: "How we run it", steps: EVENT_PROCESS_STEPS },
    { type: "factStrip", title: "Studio proof", items: studioProofFacts },
  ];

  if (visuals.length) {
    blocks.push({
      type: "proof",
      title: "From the floor",
      text: `${STUDIO_PROOF_TEXT}. ${category.statement}`,
      visuals,
    });
  }

  if (pillarFaq[category.id]?.length) {
    blocks.push({
      type: "faq",
      title: "Common questions",
      items: pillarFaq[category.id],
    });
  }

  blocks.push({
    type: "related",
    title: "Other event categories",
    ariaLabel: "Other event categories",
    items: serviceCategories.map((item) => ({
      label: `${item.name} →`,
      href: item.href,
      note: "Our Services",
    })),
  });

  return {
    id: category.id,
    eyebrow: category.eyebrow,
    title: category.title,
    statement: category.statement,
    hero: {
      src: category.heroImage ?? DEFAULT_HERO,
      alt: category.heroAlt ?? `${category.name} event imagery`,
      caption: category.statement,
      role: "entity",
      entity: category.name,
    },
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: "Our Services" },
      { label: category.name },
    ],
    blocks,
    cta: {
      primaryHref: `/contact/?type=${encodeURIComponent(category.id)}`,
      primaryLabel: "Start a Conversation",
      secondaryHref: category.ctaSecondary?.href,
      secondaryLabel: category.ctaSecondary?.label,
    },
  };
}

/** Weddings pillar keeps its four wedding-world cards inside the contract. */
export function buildWeddingsPillarContract(category: ServiceCategory): PageContract {
  const base = buildCategoryContract(category);
  const pathGrid: PageBlock = {
    type: "pathGrid",
    title: "Wedding worlds",
    ariaLabel: "Wedding worlds",
    items: [
      {
        title: "Vedic Weddings",
        line: "Sacred. Pure. Conscious. Marriage as a sacred sanskar.",
        href: "/weddings/vedic/",
        image: "/images/weddings/vedic-hero.jpg",
        number: "01",
      },
      {
        title: "Destination Weddings",
        line: "Different destinations. Different worlds.",
        href: "/weddings/destination/",
        image: "/images/weddings/destination-hero.jpg",
        number: "02",
      },
      {
        title: "Wedding Concepts",
        line: "Locations are common. Concepts create emotion.",
        href: "/weddings/concepts/",
        image: "/images/weddings/concepts-hero.jpg",
        number: "03",
      },
      {
        title: "Signature Entries",
        line: "Moments that define the wedding before it begins.",
        href: "/weddings/experiences/",
        image: "/images/weddings/experiences-hero.jpg",
        number: "04",
      },
    ],
  };

  const blocks = base.blocks.map((block): PageBlock => {
    if (block.type === "answer") return { ...block, title: "The complete wedding experience." };
    if (block.type === "serviceGrid") return { ...block, title: "Wedding services" };
    return block;
  });

  return {
    ...base,
    title: "Where celebration becomes experience.",
    statement: "Not coordination. Composition — of ritual, place, emotion and precision.",
    blocks: [pathGrid, ...blocks],
    cta: { ...base.cta, title: "Begin the Journey" },
  };
}

/** Film & Content Production capability pillar. */
export function buildProductionContract(): PageContract {
  return {
    id: "production",
    eyebrow: "Film & Content Production",
    title: "Behind every frame.",
    statement: "Structured. Managed. Delivered by Third Eye.",
    hero: {
      src: "/images/production/index-hero.jpg",
      alt: "Film and content production imagery",
      caption: "Structured. Managed. Delivered by Third Eye.",
      role: "entity",
      entity: "Film & Content Production",
    },
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: "Capabilities" },
      { label: "Film & Content Production" },
    ],
    blocks: [
      {
        type: "answer",
        title: "The execution layer",
        text: "Third Eye acts as an execution partner and network enabler — the infrastructure between a script and a finished schedule. Directors create. We make the creation possible.",
      },
      {
        type: "capabilityGrid",
        title: "What we facilitate",
        ariaLabel: "Production services",
        items: productionServices.map((service) => ({
          id: service.id,
          title: service.name,
          note: service.note,
          image: service.heroImage,
          items: service.capabilities,
        })),
      },
      {
        type: "networkChain",
        title: "The Execution Network",
        line: "One call activates the whole chain.",
        note:
          "From the first scout to the final wrap — every link coordinated under one accountable command.",
        items: productionNetwork,
      },
      { type: "faq", title: "Common questions", items: pillarFaq.production },
      {
        type: "related",
        title: "Where this capability is used",
        ariaLabel: "Related services",
        items: [
          { label: "Weddings →", href: "/weddings/", note: "Our Services" },
          { label: "Corporate Events →", href: "/corporate-events/", note: "Our Services" },
          { label: "Annual Functions →", href: "/annual-functions/", note: "Our Services" },
        ],
      },
      capabilityRelatedBlock("/production/"),
    ],
    cta: {
      title: "Bring Your Production",
      line: "Tell us the frame you see. We'll build what stands behind it.",
      primaryHref: "/contact/?type=production",
      primaryLabel: "Start a Conversation",
      secondaryHref: "/about/#event-production",
      secondaryLabel: "See Event Production",
    },
  };
}

/** Destinations capability pillar. */
export function buildDestinationsContract(): PageContract {
  const first = destinations[0];
  return {
    id: "destinations",
    eyebrow: "Destinations",
    title: "Different worlds. One standard.",
    statement:
      "Every destination is an experience system — landscape, culture, concept and ritual, composed together.",
    hero: {
      src: "/images/destinations/index-hero.jpg",
      alt: "Destination wedding imagery",
      caption: "Every destination is an experience system.",
      role: "entity",
      entity: "Destinations",
    },
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: "Capabilities" },
      { label: "Destinations" },
    ],
    blocks: [
      {
        type: "answer",
        title: "Different destinations. Different worlds.",
        text: "Every destination is an experience system — landscape, culture, concept and ritual, composed together.",
      },
      {
        type: "worldGrid",
        title: "Six destination worlds",
        ariaLabel: "Destination worlds",
        items: destinations.map((destination) => ({
          title: destination.name,
          line: destination.tagline,
          href: `/destinations/${destination.slug}/`,
          image: destination.cardImage,
          alt: destination.cardAlt ?? destination.name,
          note: destination.region,
          viewTransitionName: `dest-${destination.slug}`,
        })),
      },
      ...(first?.heroImage
        ? [
            {
              type: "proof" as const,
              title: "How a world is composed",
              text: first.thirdEyeInterpretation,
              visuals: [
                {
                  src: first.heroImage,
                  alt: first.heroAlt ?? `${first.name} destination imagery`,
                  caption: first.landscape,
                  role: "location" as const,
                  entity: first.name,
                  href: `/destinations/${first.slug}/`,
                },
              ],
            },
          ]
        : []),
      { type: "faq", title: "Common questions", items: pillarFaq.destinations },
      {
        type: "related",
        title: "Plan a destination wedding",
        ariaLabel: "Destination weddings",
        items: [{ label: "Destination Weddings →", href: "/weddings/destination/", note: "Weddings" }],
      },
      capabilityRelatedBlock("/destinations/"),
    ],
    cta: {
      title: "Your World Awaits",
      line: "Every celebration has a beginning. Let yours have meaning.",
      primaryHref: "/contact/?type=destination",
      primaryLabel: "Start a Conversation",
      secondaryHref: "/weddings/destination/",
      secondaryLabel: "Explore Destination Weddings",
    },
  };
}

/** IP Events capability pillar. */
export function buildIpEventsContract(): PageContract {
  return {
    id: "ip-events",
    eyebrow: "Third Eye IP Events",
    title: "An ecosystem of signature experiences.",
    statement: "Owned. Designed. Delivered by Third Eye.",
    hero: {
      src: "/images/ip/index-hero.jpg",
      alt: "IP Events portfolio imagery",
      caption: "Owned. Designed. Delivered by Third Eye.",
      role: "entity",
      entity: "IP Events",
    },
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: "Capabilities" },
      { label: "IP Events" },
    ],
    blocks: [
      {
        type: "answer",
        title: "Owned formats",
        text: "Repeatable. Brandable. Scalable. Third Eye develops owned IP Events that can return to the calendar and grow across cities and sectors.",
      },
      {
        type: "whyGrid",
        title: "Why we build IP",
        items: [
          { title: "Repeatable formats", text: "Properties built to run again — each edition compounding recognition." },
          { title: "Brandable experiences", text: "Names, identities and worlds that belong to Third Eye." },
          { title: "Scalable platforms", text: "Formats designed from day one to grow across cities and sectors." },
          { title: "Audience ecosystems", text: "Communities that return — attendees, brands, talent." },
          { title: "Sponsorship opportunities", text: "Inventory designed for partners who want association with quality." },
          { title: "Recurring properties", text: "Annual rhythms that make the platform part of its industry's calendar." },
        ],
      },
      {
        type: "ipPortfolio",
        title: "The IP portfolio",
        ariaLabel: "IP portfolio",
        items: ipEvents.map((ip) => ({
          id: ip.id,
          href: `/ip-events/${ip.id}`,
          title: ip.name,
          description: ip.description,
          image: ip.heroImage,
          alt: `High-impact visual for ${ip.name}`,
          meta: [
            { label: "Focus", value: ip.focus },
            { label: "Format", value: ip.potentialFormat },
            { label: "Audience", value: ip.audience },
            { label: "Scale", value: ip.scalability },
          ],
        })),
      },
      { type: "faq", title: "Common questions", items: pillarFaq["ip-events"] },
      capabilityRelatedBlock("/ip-events/"),
    ],
    cta: {
      title: "Partner With a Platform",
      line: "Bring your brand into an ecosystem built to recur.",
      primaryHref: "/contact/?type=ip-events",
      primaryLabel: "Start a Conversation",
      secondaryHref: "/ip-events/awards/",
      secondaryLabel: "Explore Formats",
    },
  };
}

/** Cluster pages: current scope + siblings + CTA. */
export function buildSubServiceContract(
  category: ServiceCategory,
  service: SubService,
  siblings: SubService[],
): PageContract {
  const blocks: PageBlock[] = [];
  const content = clusterContent[service.slug];

  if (service.detail || service.covers || service.meta || content?.detail) {
    blocks.push({
      type: "scope",
      title: "What this covers",
      detail: service.detail ?? content?.detail,
      items: service.covers,
      meta: service.meta,
    });
  }

  if (content?.process.length) {
    blocks.push({
      type: "process",
      title: "How we work",
      steps: content.process,
    });
  }

  if (content?.faq.length) {
    blocks.push({
      type: "faq",
      title: "Common questions",
      items: content.faq,
    });
  }

  blocks.push({
    type: "related",
    title: "Explore other services",
    ariaLabel: `More in ${category.name}`,
    parent: { label: `All ${category.name} →`, href: category.href },
    items: siblings.map((item) => ({
      label: `${item.name} →`,
      href: item.href,
      note: category.name,
      ...(item.line ? { description: item.line } : {}),
    })),
  });

  return {
    id: service.slug,
    eyebrow: `${category.name} · ${service.name}`,
    title: service.name,
    statement: service.line,
    hero: {
      src: service.heroImage ?? category.heroImage ?? DEFAULT_HERO,
      alt: service.heroAlt ?? `${service.name} — ${category.name}`,
      caption: service.line,
      role: "entity",
      entity: service.name,
    },
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: "Our Services" },
      { label: category.name, href: category.href },
      { label: service.name },
    ],
    blocks,
    cta: {
      title: `Plan Your ${category.name} Event`,
      primaryHref: `/contact/?type=${encodeURIComponent(service.slug)}`,
      primaryLabel: "Start a Conversation",
      secondaryHref: category.href,
      secondaryLabel: `All ${category.name}`,
    },
  };
}
