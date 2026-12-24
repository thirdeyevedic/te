/**
 * Pillar-level FAQs — developed Step 05 copy for the three event pillars and
 * four capability pillars, plus the India destination and wedding-world hubs.
 *
 * Established voice, grounded in studio practice (src/data/founder.ts) and the
 * approved production note. No named events, client quotes or invented proof.
 */
import type { FaqItem } from "./pageBlocks";

export const pillarFaq: Record<string, FaqItem[]> = {
  weddings: [
    {
      question: "How early should we begin planning a wedding?",
      answer:
        "For a multi-day celebration, six to twelve months gives the widest choice of venues, vendors and travel. Focused formats can be planned on shorter timelines when the priorities are clear.",
    },
    {
      question: "Do you handle both the rituals and the production?",
      answer:
        "Yes. From planning, Vedic and regional rituals, décor and entertainment to sound, light, stage and show control, one accountable team holds the whole celebration.",
    },
    {
      question: "Can you work with vendors or planners we have already appointed?",
      answer:
        "We bring existing specialists into the same master schedule and cue plan, so everyone works to one timeline rather than parallel ones.",
    },
    {
      question: "How do you keep a large wedding calm on the day?",
      answer:
        "Through a signed-off floor plan, technical rehearsals, clear vendor briefings and one show caller holding the run — so the family is free to be present.",
    },
  ],
  "corporate-events": [
    {
      question: "What kinds of corporate formats do you produce?",
      answer:
        "Conferences, product launches, award ceremonies, brand activations, exhibitions, MICE programmes and corporate celebrations — each built around a clear objective and audience.",
    },
    {
      question: "Can you manage AV, stage and show control in-house?",
      answer:
        "Yes. Our technical production team designs and runs stage, sound, lighting, video and show calling, with backups on critical paths.",
    },
    {
      question: "Do you work outside India?",
      answer:
        "Yes. The studio's experience spans multiple Indian cities and international destinations, coordinating local production partners under one plan.",
    },
    {
      question: "How do you keep a corporate programme on schedule?",
      answer:
        "A single show file, speaker and artist briefings, technical rehearsals and one show caller keep every segment aligned to the minute.",
    },
  ],
  "annual-functions": [
    {
      question: "Do you work with schools and colleges as well as organisations?",
      answer:
        "Yes. School annual functions, college festivals, institutional annual days and cultural programmes are a core part of this work, from first rehearsal to final bow.",
    },
    {
      question: "How do you manage rehearsals around an academic calendar?",
      answer:
        "We build a staged rehearsal plan with clear milestones that fits the institution's schedule, breaking the programme into focused blocks rather than long, exhausting sessions.",
    },
    {
      question: "Can you direct a performance the institution has already choreographed?",
      answer:
        "Yes. We refine blocking, formations, lighting and cue discipline around existing material, or create original pieces where needed.",
    },
    {
      question: "How do you handle large student casts and multi-stage festivals?",
      answer:
        "Through labelled backstage zones, assigned leads, rehearsed entry and exit routes, and a central control point coordinating concurrent stages.",
    },
  ],
  production: [
    {
      question: "Is Third Eye a film studio?",
      answer:
        "No. We act as an execution partner and network enabler — the infrastructure between a script and a finished schedule. Directors and production houses create; we make the creation possible on the ground.",
    },
    {
      question: "What does the execution network cover?",
      answer:
        "Directors, DOPs, production teams, equipment partners, locations, vendors and on-ground execution — coordinated under one accountable command.",
    },
    {
      question: "Can you support shoots in multiple cities or countries?",
      answer:
        "Yes. We coordinate local partners, permits, travel and infrastructure across locations, holding the schedule to a single plan.",
    },
  ],
  destinations: [
    {
      question: "Which destination worlds do you design for?",
      answer:
        "Six international worlds — the Maldives, Switzerland, Kyoto, Italy, Bali and cruises — alongside India's seven master destination categories.",
    },
    {
      question: "How is a destination wedding different from a local one?",
      answer:
        "Travel, guest logistics, local permissions, climate and cultural context all shape the design. We plan the landscape, concept and ritual together so the setting carries meaning, not just scenery.",
    },
    {
      question: "Do you coordinate guest travel and stays?",
      answer:
        "Yes. Arrivals, accommodation, transfers and the guest itinerary can be built into the same master plan as the celebration itself.",
    },
  ],
  "ip-events": [
    {
      question: "What are IP Events?",
      answer:
        "Owned event formats designed, developed and produced by Third Eye — repeatable, brandable platforms that can return to the calendar and grow across cities and sectors.",
    },
    {
      question: "Can a brand or institution partner on a format?",
      answer:
        "Yes. Formats can be adapted with sector partners, co-branded editions or sponsorship inventory built into the platform structure.",
    },
    {
      question: "Are these formats available for edition development?",
      answer:
        "The portfolio documents each format's focus, audience, scale and staging approach — the basis for developing an edition with the right partner.",
    },
  ],
  "weddings-vedic": [
    {
      question: "What makes a Vedic wedding different?",
      answer:
        "A Vedic wedding is built around the sanskar — the sacred ceremony — rather than around spectacle. Ritual sequence, purity, mantras, fire and conscious dining shape every part of the celebration.",
    },
    {
      question: "What does the Purity Promise mean in practice?",
      answer:
        "No alcohol, no non-vegetarian food and a Satvik dining experience — expressed through the ceremony, the kitchen and the atmosphere of the entire event.",
    },
    {
      question: "Can a Vedic ceremony be held at any destination?",
      answer:
        "Yes. The ritual direction — mandapa, sacred fire, priest coordination, seating and dining — is adapted to the location while holding the integrity of the sanskar.",
    },
    {
      question: "How involved is the family in the ritual planning?",
      answer:
        "We work with the family and their priests on the muhurat, rituals and customs that matter to them, then coordinate every detail of execution around those decisions.",
    },
  ],
  "weddings-destination": [
    {
      question: "How do you choose the right destination for a wedding?",
      answer:
        "We start with what the celebration should feel like, the guest profile and the practicalities of travel — then match a world whose landscape, culture and ritual logic support that vision.",
    },
    {
      question: "Do you handle on-ground execution at the destination?",
      answer:
        "Yes. Design, local vendors, production, guest journeys and show control are coordinated under one team across the destination.",
    },
    {
      question: "Can a destination wedding carry Vedic or traditional rituals?",
      answer:
        "Absolutely. Ritual direction is designed into the setting — from mandapa and fire setup to dining and guest flow — wherever in the world the celebration takes place.",
    },
  ],
  "weddings-concepts": [
    {
      question: "What is a wedding concept?",
      answer:
        "A concept is the organizing idea behind the celebration — the emotion and story that shape the rituals, space, music, styling and guest journey into one coherent world.",
    },
    {
      question: "Can you develop an original concept around our story?",
      answer:
        "Yes. The concept library is a starting vocabulary; we build bespoke concepts from the couple's traditions, priorities and setting.",
    },
    {
      question: "Do concepts work for both intimate and large weddings?",
      answer:
        "Yes. A strong concept scales — it is expressed through materials, sequence and detail whether the gathering is small or in the thousands.",
    },
  ],
  "destinations-india": [
    {
      question: "What are the seven worlds of India destination weddings?",
      answer:
        "India's internal destination taxonomy groups celebrations into seven master worlds — from royal heritage and desert landscapes to coastlines, mountains, forest retreats, spiritual centres and metro luxury.",
    },
    {
      question: "Can you stage a Vedic wedding in any of these worlds?",
      answer:
        "Yes. Vedic ritual direction is adapted to the setting — mandapa, fire, seating, dining and guest flow are designed around the place and the ceremony.",
    },
    {
      question: "Do you manage logistics across remote or heritage locations?",
      answer:
        "Yes. Permissions, local infrastructure, travel and production are planned well ahead, working with venue and local teams on access and compliance.",
    },
  ],
};
