/**
 * DESTINATION CONTENT — country-level planning FAQs for the six destination
 * worlds, shared by each country pillar and its venue pages.
 *
 * Established voice, grounded in each destination's own landscape, ritual and
 * guest-logic data in destinations.ts and venues.ts. No named weddings,
 * testimonials or invented proof.
 */
import type { FaqItem } from "./pageBlocks";

export const destinationFaq: Record<string, FaqItem[]> = {
  maldives: [
    {
      question: "How do guests travel to a Maldives celebration?",
      answer:
        "Most island resorts are reached by seaplane or speedboat from Malé. We coordinate arrival timings, transfers and rooming blocks so the whole group moves together rather than in scattered arrivals.",
    },
    {
      question: "Can a Vedic ceremony be staged on a private island?",
      answer:
        "Yes. Mandapa placement, sacred fire, priest coordination and Satvik dining are planned around the island's shoreline, permissions and weather window.",
    },
    {
      question: "How does the weather shape the schedule?",
      answer:
        "Outdoor ceremonies are planned with a clear rain contingency and timed to the light — sunrise and dusk are built into the sequence where they serve the ritual.",
    },
  ],
  switzerland: [
    {
      question: "What is the best season for a Swiss destination wedding?",
      answer:
        "Summer and early autumn suit mountain ceremonies and open-air settings; winter offers snow-bound celebrations and heated glass or indoor alternatives. We plan around the experience you want and the access it needs.",
    },
    {
      question: "How do you handle ritual fire and venue rules in the Alps?",
      answer:
        "Fire and open-flame protocols differ by canton and venue. We confirm permissions early and design the ritual staging — fire vessel, mandapa and acoustics — within the site's regulations.",
    },
    {
      question: "Can guests reach high-altitude venues comfortably?",
      answer:
        "We factor altitude, transfers and accommodation into the guest itinerary, choosing locations and pacing that work for the full age range of the gathering.",
    },
  ],
  kyoto: [
    {
      question: "Can we hold a Vedic ceremony in Kyoto?",
      answer:
        "Yes. We work within temple, garden and venue permissions to stage the mandapa, fire and ritual sequence with the restraint and respect the setting asks for.",
    },
    {
      question: "How do cultural and language logistics work?",
      answer:
        "Local coordinators, interpreters and priests are briefed together so ritual instructions, guest movement and venue protocols are understood by everyone on the ground.",
    },
    {
      question: "What makes Kyoto distinct from other destination worlds?",
      answer:
        "Its relationship with stillness, season and craft. The interpretation is deliberately quiet — architecture, garden and ritual paced to the place rather than imposed on it.",
    },
  ],
  italy: [
    {
      question: "How far ahead should an Italian celebration be planned?",
      answer:
        "Historic villas, coastlines and heritage venues book early, so nine to fifteen months gives the strongest choice of setting, permissions and local suppliers.",
    },
    {
      question: "Can we combine Italian settings with traditional rituals?",
      answer:
        "Yes. Mandapa, fire, seating and dining are designed into the architecture of the villa or terrace, working within heritage and venue requirements.",
    },
    {
      question: "How do you manage multi-day guest experiences?",
      answer:
        "We build an itinerary around the setting — welcome, ceremony, celebration and farewell — with transfers, dining and local experiences coordinated as one journey.",
    },
  ],
  bali: [
    {
      question: "How do you choose between Bali's coast, cliffs and inland retreats?",
      answer:
        "It follows the feeling of the celebration — oceanfront openness, cliffside drama or the quiet of Ubud. We match the setting to the concept and the guest profile.",
    },
    {
      question: "Can Vedic rituals and Satvik dining be arranged in Bali?",
      answer:
        "Yes. Priests, ritual materials, fire setup and Satvik catering are coordinated with local teams and venue permissions as part of the same production plan.",
    },
    {
      question: "How is a multi-day Bali wedding paced?",
      answer:
        "We spread events across the resort or retreat so guests have space to rest and enjoy the setting, with transport and timing held to one master schedule.",
    },
  ],
  cruises: [
    {
      question: "How does a wedding at sea work logistically?",
      answer:
        "We coordinate with the cruise line on private dining rooms, deck or port ceremonies, guest cabins, embarkation and tailoring the programme to the sailing schedule.",
    },
    {
      question: "Can rituals be held onboard or only in port?",
      answer:
        "Both are possible depending on the itinerary and the line's policies. We plan ceremonial moments and shipboard celebrations around what the sailing permits.",
    },
    {
      question: "What should guests know before a cruise wedding?",
      answer:
        "Travel documents, embarkation windows, dress codes and cabin blocks are shared in one clear guest brief so everyone arrives ready for the same schedule.",
    },
  ],
};
