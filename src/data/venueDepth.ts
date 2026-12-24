/**
 * VENUE DEPTH — per-venue planning detail and unique FAQ for all 30 venue pages.
 *
 * Each entry is written from that venue's own concept, meaning, ritual
 * direction, signature moments and guest logic in venues.ts. Established voice,
 * grounded in destination and production practice — no named weddings, client
 * quotes, or invented proof. Replaces the shared country-level FAQ that previously
 * repeated verbatim across sibling venue pages.
 */

export interface VenueFaq {
  question: string;
  answer: string;
}

export interface VenueDepth {
  /** Venue-specific planning / execution detail, shown as prose paragraphs. */
  planning: string[];
  /** Three questions specific to this venue and its concept. */
  faq: VenueFaq[];
}

export const venueDepth: Record<string, VenueDepth> = {
  "soneva-fushi": {
    planning: [
      "A Prakriti Vivaah on Soneva Fushi is planned around the island's own rhythms rather than a fixed clock. Because the island is car-free and barefoot, we choreograph movement on sand paths and by boat, keeping setup low-impact and reversible so the lagoon and jungle remain the principal setting.",
      "Sunrise and tide set the ceremony window. We confirm the muhurat against the day's light, position the mandapa between forest and water, and brief the priests and launch team on a single sequence — sankalp at first light, pheras as the water calms, canopy dining after dusk.",
    ],
    faq: [
      {
        question: "How do guests reach a private island like Soneva Fushi?",
        answer:
          "Transfers are arranged by seaplane or speedboat from Malé and coordinated into one arrival window, so the celebration begins together rather than in scattered groups.",
      },
      {
        question: "Can a full Vedic ceremony be held on a barefoot island?",
        answer:
          "Yes. The mandapa, sacred fire and seating are built on the shoreline with all ritual requirements met; the barefoot format shapes the guest journey, not the validity of the sanskar.",
      },
      {
        question: "What happens if the tide or weather shifts the plan?",
        answer:
          "The ceremony window is built with a weather and tide contingency, and the mandapa placement is chosen so the ritual holds its framing even if the day's conditions change.",
      },
    ],
  },
  "reethi-rah": {
    planning: [
      "Rajsi Vivaah at One&Only Reethi Rah is an exercise in proportion. The island's avenues, courtyards and open ceremonial lawns allow a genuinely grand procession without losing the privacy of a single-island celebration, so we plan around scale, symmetry and unhurried transitions.",
      "We map the royal procession along the palm avenues, time the courtyard sangeet to the evening light, and stage the oceanfront mandapa so the altar holds the horizon. Large guest numbers mean arrival, seating and fire safety are briefed well ahead of the day.",
    ],
    faq: [
      {
        question: "Can the whole island be taken over for one celebration?",
        answer:
          "Yes. Island buyouts are common for Rajsi Vivaah formats, allowing multiple events — procession, sangeet, ceremony and beach finale — to unfold across distinct spaces without moving guests off-site.",
      },
      {
        question: "How is a large royal procession managed on an island?",
        answer:
          "Entrances, baraat route, nagada placement and crowd flow are drawn into one floor plan and rehearsed, with a dedicated lead for the procession and a separate show caller for the ceremony.",
      },
      {
        question: "Is grandeur compatible with a Satvik, alcohol-free format?",
        answer:
          "Yes. Scale comes from architecture, light, music and hospitality rather than from alcohol — the celebration keeps its courtly energy while honouring the purity promise.",
      },
    ],
  },
  "taj-exotica": {
    planning: [
      "Parampara Vivaah at Taj Exotica is built on continuity: every rite is performed exactly as it would be at home, so the planning focuses on preserving the full Vedic sequence while adapting its physical frame to a lagoon setting.",
      "We give elders-first seating priority, schedule the haldi and other morning rituals by the water, and coordinate with the resort's Indian hospitality team so familiar rhythms — jetty baraat, seated ceremonies, lagoon-side vidai — carry the whole family comfortably across the sea.",
    ],
    faq: [
      {
        question: "Will orthodox rituals be compromised at a destination?",
        answer:
          "No. The complete Vedic sequence is preserved; only the setting changes. We work with the family's priests on every rite and arrange the mandapa, fire and seating to meet traditional requirements.",
      },
      {
        question: "How do you accommodate multi-generation families and elders?",
        answer:
          "Seating, shade, transfers and pacing are planned around elder comfort, with short, level routes between the jetty, ceremony and dining areas and a quieter space available between events.",
      },
      {
        question: "Is this a good choice for guests travelling abroad for the first time?",
        answer:
          "Yes. Familiar Indian hospitality and an intact ritual calendar make the transition gentle, while the resort handles visas, transfers and stays under one coordinated plan.",
      },
    ],
  },
  "conrad-rangali": {
    planning: [
      "Nakshatra Vivaah at Conrad Rangali is timed to the night sky. With two islands linked by a footbridge and minimal light pollution, we plan the muhurat around celestial alignment and design the guest journey to build toward the evening's open-sky pheras.",
      "Low-glare candlelight replaces conventional stage lighting, star-chart invitations are drawn to the ceremony date, and a telescope terrace keeps waiting guests engaged. The footbridge procession is lit and stewarded as its own choreographed sequence.",
    ],
    faq: [
      {
        question: "Can a Vedic muhurat be set for a night ceremony?",
        answer:
          "Yes. We work with the family's priest to identify an auspicious night window, then align the lighting, fire placement and guest movement to that timing.",
      },
      {
        question: "How do you protect the dark-sky atmosphere for guests?",
        answer:
          "We use shielded, low-glare candlelight and indirect lighting, brief the production team on a no-spill lighting plan, and keep the ceremony area free of bright screens.",
      },
      {
        question: "What about the footbridge between the two islands?",
        answer:
          "It is treated as a ceremonial route — lit, stewarded and timed as a procession, with capacity and weather checks built into the plan.",
      },
    ],
  },
  joali: {
    planning: [
      "Adhyatmik Aesthetics Vivaah at Joali treats the island as a curated exhibition. Because Joali is conceived around art and craft, we commission or select site-specific installations that frame each ritual without turning the sacred into spectacle.",
      "The guest journey moves through a sequence of designed spaces — an art-walk sangeet, a sculptural shagun presentation, a gallery-styled gifting suite — while the mandapa itself is composed as a work of art. Material, placement and lighting are signed off against the island's existing collection.",
    ],
    faq: [
      {
        question: "How is a commission-based mandapa different from standard décor?",
        answer:
          "It is designed as a site-specific piece in dialogue with Joali's own art collection, using sculptural form and material rather than seasonal decoration, and approved with the island's design team.",
      },
      {
        question: "Can we involve an artist in the ceremony design?",
        answer:
          "Yes. We coordinate artist commissions and installations as part of the production plan, aligning concept, fabrication, installation and removal with the venue.",
      },
      {
        question: "Does the art-led approach dilute the rituals?",
        answer:
          "No. Form is kept in service of meaning — each installation marks a ritual threshold rather than competing with it, and the ceremonial sequence remains the organising structure.",
      },
    ],
  },
  zermatt: {
    planning: [
      "Agni-Him Vivaah in Zermatt is a study in contrasts: sacred fire against snow, warm ritual inside vast alpine clarity. The village is car-free, so guest arrivals, gondola transfers and equipment movement are choreographed to the mountain timetable.",
      "We confirm open-flame permissions and the fire's shelter against wind and snow, plan heated indoor alternatives for guest comfort, and time the ceremony so the Matterhorn and the light are both in frame. Every outdoor element has a weather trigger and a warm indoor counterpart.",
    ],
    faq: [
      {
        question: "Is it permitted to light a sacred fire in the snow in Zermatt?",
        answer:
          "Open-flame rules depend on the site and local conditions. We confirm permissions early and design the fire vessel, wind shielding and safety measures to the venue's requirements.",
      },
      {
        question: "How do guests reach a car-free mountain venue?",
        answer:
          "Arrivals come by rail and gondola; we coordinate group transfers, luggage and timing to the mountain schedule so guests move together without a road vehicle.",
      },
      {
        question: "What if heavy snow or wind changes the ceremony day?",
        answer:
          "Each outdoor moment has a heated indoor or glass-chapel alternative pre-agreed with the venue, and the run of show can be re-sequenced without losing the ritual.",
      },
    ],
  },
  interlaken: {
    planning: [
      "Panch Tatva Vivaah in Interlaken turns the valley into a five-station pilgrimage. Between two lakes, a river and twin peaks, each element is assigned its own setting and moment, so the celebration moves through earth, water, fire, air and space rather than sitting in one hall.",
      "We plan the short transfers between meadow, lakeside, terrace and open sky as part of the experience, with clear guest briefings and weather contingencies at each station. The result is a multi-event wedding where the landscape itself provides the staging.",
    ],
    faq: [
      {
        question: "Does a five-station wedding mean five separate venues?",
        answer:
          "Not necessarily — stations are chosen within a compact area around the valley, so guests travel short, comfortable distances between dramatically different settings.",
      },
      {
        question: "How do you keep a multi-event format manageable for mixed-age guests?",
        answer:
          "Each station has a clear purpose, duration and comfort plan, with seating, shelter and transport between them, so older guests and children are never overburdened.",
      },
      {
        question: "Which station holds the evening homa?",
        answer:
          "Fire is placed at a permitted, sheltered evening setting against the peaks, with wind shielding and an indoor backup agreed in advance.",
      },
    ],
  },
  lauterbrunnen: {
    planning: [
      "Shanti Vivaah in Lauterbrunnen is planned by subtraction. With seventy-two waterfalls as the constant soundscape, we decline amplification and design a quiet, acoustic ceremony — long silences, meadow walks and vows that need no microphone.",
      "The production footprint is deliberately minimal: natural materials, acoustic shehnai, short candlelit gatherings and no visual noise. We brief every supplier on restraint so the valley's scale and stillness remain the experience.",
    ],
    faq: [
      {
        question: "Can a wedding really run without amplification?",
        answer:
          "Yes for an intimate, acoustic-format ceremony. We position the priest and couple for natural projection, use live acoustic instruments, and confirm the soundscape on site during rehearsal.",
      },
      {
        question: "Is this format suited to a larger guest list?",
        answer:
          "It is designed for elopement-scale or small, intimate gatherings. For larger numbers we advise a different venue where the quiet atmosphere can still be preserved.",
      },
      {
        question: "How do you handle rain in an open waterfall valley?",
        answer:
          "A covered meadow pavilion or nearby indoor room is held as a contingency, and the silent procession is re-routed without changing the ceremony's character.",
      },
    ],
  },
  "glacier-express": {
    planning: [
      "Jeevan Yatra Vivaah on the Glacier Express is choreographed to the railway timetable. Chartered carriages host the rites en route, with a station send-off, seated vintage-wagon lunch and vows exchanged at the journey's high point.",
      "We coordinate with the rail operator on carriage allocation, catering, decoration limits and platform permissions, then build the guest experience around the windows — window-seat rituals, a garland exchange against panoramic views and an arrival-station reception in the mountains.",
    ],
    faq: [
      {
        question: "Can rituals legally be performed aboard a moving train?",
        answer:
          "We work within the rail operator's permissions and safety rules — conducting symbolic rites, garland exchanges and seated ceremonies in chartered carriages, with statutory solemnisation handled according to local requirements.",
      },
      {
        question: "What happens if the train timetable shifts on the day?",
        answer:
          "The run of show is built in segments that can compress or expand at station stops, and the platform send-off and arrival reception are timed with buffer around the schedule.",
      },
      {
        question: "How many guests can a carriage-based celebration hold?",
        answer:
          "It suits a compact guest list — typically the capacity of the chartered carriages — which is part of what keeps the journey intimate and coordinated.",
      },
    ],
  },
  "st-moritz": {
    planning: [
      "Shwet Rajsi Vivaah in St. Moritz pairs white royal aesthetics with alpine precision. We design an indoor-outdoor flow so guests move comfortably between snow-facing ceremonies and warm interiors without losing the connection to the landscape.",
      "Timing is exact: the white floral mandap, sacred fire in the snow and candlelit vows are sequenced to the winter light, with premium hospitality and a disciplined show file keeping a luxury gathering composed rather than chaotic.",
    ],
    faq: [
      {
        question: "How do you balance an outdoor snow ceremony with guest comfort?",
        answer:
          "The floor plan alternates short outdoor ceremonial moments with heated indoor spaces, with sheltered transitions, warm hospitality and a clear weather trigger for each segment.",
      },
      {
        question: "What does a white-themed mandap involve in a snow setting?",
        answer:
          "White and silver florals, draping and lighting are composed against the snow so the structure reads as part of the landscape, with the sacred fire providing the single warm focal point.",
      },
      {
        question: "Is a winter fire ceremony permitted?",
        answer:
          "We confirm venue and local fire permissions early and engineer the fire vessel and shielding for snow and wind, with an indoor alternative held in reserve.",
      },
    ],
  },
  "fushimi-inari": {
    planning: [
      "Marg Darshan Vivaah at Fushimi Inari begins with a walk. The couple moves together through the torii gates, performing sankalp at the threshold, so the ceremony is framed as an intentional beginning rather than a grand entrance.",
      "We work within the shrine's spiritual protocols and permission boundaries, keeping decoration minimal and the procession quiet. The path itself provides the sequence, with each pause marked by intention rather than spectacle.",
    ],
    faq: [
      {
        question: "Can a Vedic sankalp be performed at a Shinto shrine setting?",
        answer:
          "We coordinate permissions with the site and appointed priests, keeping the Vedic sankalp respectful, self-contained and aligned with the location's protocols.",
      },
      {
        question: "How is the gate walk managed with guests in a public heritage setting?",
        answer:
          "The procession is timed for a quiet window, kept small and disciplined, and stewarded so it respects other visitors and the sanctity of the path.",
      },
      {
        question: "Why is there no elaborate mandap or décor?",
        answer:
          "Because the meaning of this format lies in the path and the commitment made along it; minimal intervention honours the site and keeps the focus on sankalp.",
      },
    ],
  },
  "arashiyama": {
    planning: [
      "Maun Vivaah in the Arashiyama bamboo grove is built around silence. With the bamboo providing natural sound isolation, we remove amplified music and stage a silent procession with softly chanted mantras and long, unhurried pauses.",
      "The format demands exact briefing: guests are prepared for the stillness, the procession route and timing are agreed with site authorities, and every production choice is tested against the principle that the grove's own atmosphere is the soundtrack.",
    ],
    faq: [
      {
        question: "How do guests know what to expect in a silent ceremony?",
        answer:
          "We provide a clear guest brief on the format, pace and pauses, so the stillness feels intentional and shared rather than awkward.",
      },
      {
        question: "Are mantras chanted aloud at all?",
        answer:
          "Softly, and only where site rules permit — the emphasis is on inner stillness, with the natural wind through bamboo carrying the space between them.",
      },
      {
        question: "Can the grove be arranged privately?",
        answer:
          "Access and timing are coordinated with local authorities within their permitted windows, and the ceremony is kept small and low-footprint to protect the setting.",
      },
    ],
  },
  "kinkaku-ji": {
    planning: [
      "Chintan Vivaah is composed around reflection. We align the mandapa to the golden pavilion's reflection on still water and build the ritual sequence around clarity, balance and self-awareness, with a moment of self-reflection before the vows.",
      "Material choices are restrained — gold-toned accents, clean lines, uncluttered sightlines — so the water reflection remains the visual anchor. We coordinate viewing angles, guest seating and quiet access windows with the site team.",
    ],
    faq: [
      {
        question: "How is the mandapa aligned to the water reflection?",
        answer:
          "We survey the site's sightlines at the ceremony hour, then position the structure and seating so the reflection sits behind the couple without obstructing the rituals.",
      },
      {
        question: "What is the self-reflection element before the vows?",
        answer:
          "A deliberate quiet pause in the sequence — a guided moment of intention before the couple moves into the vows — keeping the ceremony contemplative rather than hurried.",
      },
      {
        question: "Is the ceremony private at such a visited site?",
        answer:
          "We work within the site's permitted windows and access rules, keeping the footprint minimal and the guest group appropriately sized for the setting.",
      },
    ],
  },
  gion: {
    planning: [
      "Parampara Sangam Vivaah is an exercise in cultural alignment, not mixing. We sequence a Japanese ritual element followed by its corresponding Vedic element, with each explained in depth so both families understand what is taking place and why.",
      "Planning centres on cultural respect: briefings with local practitioners, translation and guest guides, and a pace that allows understanding rather than performance. Traditional streets and lanterns provide the setting without being overloaded with decoration.",
    ],
    faq: [
      {
        question: "How are the Japanese and Vedic elements sequenced?",
        answer:
          "Paired in sequence — one tradition presented, explained and understood, then its counterpart — so neither is blended into the other and both retain their integrity.",
      },
      {
        question: "Will international or non-Hindi-speaking guests follow the rituals?",
        answer:
          "Yes. We prepare explanatory guest notes and brief bilingual hosts so every element is understood rather than merely observed.",
      },
      {
        question: "How do you respect Gion's heritage settings?",
        answer:
          "Minimal intervention, permission-led access and briefings with local cultural practitioners ensure the celebration honours the district's living traditions.",
      },
    ],
  },
  "philosopher-s-path": {
    planning: [
      "Sakshi Vivaah is designed as a slow, mindful walk along the path, with each ritual staged as a conscious pause rather than a stop on a schedule. Cherry blossom season shapes the timing and the sense of impermanence the ceremony honours.",
      "We map the walking route, the pauses for each element and the quiet group size that lets the experience stay contemplative. Everything is paced for presence — no rush between moments, no spectacle competing with the path.",
    ],
    faq: [
      {
        question: "Is the ceremony truly a walk rather than a seated event?",
        answer:
          "Yes. The couple and closest guests move mindfully along the path, pausing at chosen points for each ritual element; seating and rest points are included for comfort.",
      },
      {
        question: "What if we are not travelling in cherry blossom season?",
        answer:
          "The contemplative structure holds in any season — blossoms add a layer of symbolism, but the path's quiet character and the ritual pauses remain the core of the format.",
      },
      {
        question: "How do you keep the walk respectful of other visitors?",
        answer:
          "Small groups, quiet windows and discreet stewarding keep the procession considerate and consistent with the path's contemplative character.",
      },
    ],
  },
  "lake-como": {
    planning: [
      "Vansh Parampara Vivaah at Lake Como stages marriage as legacy. The arrival is made by boat, the mandap faces the lake's continuum of water, and the rituals are framed around multigenerational blessings rather than the couple alone.",
      "We coordinate boat arrivals, historic villa permissions, lakeside structure placement and family participation across generations. Sightlines to the water and the surrounding architecture are central to every layout decision.",
    ],
    faq: [
      {
        question: "How is the boat arrival choreographed?",
        answer:
          "We time the crossing to the ceremony, coordinate dock permissions and mooring, and stage the arrival as a transition into the celebration with the family waiting at the lakeside mandap.",
      },
      {
        question: "Can multiple generations take part in the rituals?",
        answer:
          "Yes — legacy blessings are built into the sequence, with roles and seating planned so elders and extended family are honoured and comfortably included.",
      },
      {
        question: "How do you work within historic villa regulations?",
        answer:
          "Structure, power, access and timing are designed to the villa's conservation rules and approved with the estate team well before build.",
      },
    ],
  },
  tuscany: {
    planning: [
      "Sahaj Vivaah in Tuscany is planned in flow rather than to the minute. An open-air vineyard mandap, long sitting-style Satvik feasts and unhurried ritual progression let the countryside's natural rhythm set the pace.",
      "We work with the estate on outdoor setup, weather cover and guest comfort, then release the schedule from clock pressure — extended meals, natural-material styling and rituals that unfold without a hurried run of show.",
    ],
    faq: [
      {
        question: "How do you keep a flow-based wedding on time?",
        answer:
          "We set clear sequence anchors — sunrise, ceremony, long lunch, evening gathering — and let the spaces between breathe, with a gentle show caller rather than a rigid minute-by-minute script.",
      },
      {
        question: "What is the rain plan for a vineyard ceremony?",
        answer:
          "A covered terrace or estate hall is agreed in advance, with the same natural-material treatment so a weather shift keeps the character of the celebration.",
      },
      {
        question: "Can the feast be fully Satvik in a wine region?",
        answer:
          "Yes. We coordinate a dedicated Satvik kitchen and service brief with the estate, keeping the dining conscious and alcohol-free within the vineyard setting.",
      },
    ],
  },
  "amalfi-coast": {
    planning: [
      "Samudra Sakshi Vivaah places the mandap at the cliff edge so ocean and sky become dual witnesses. Fire, wind and water are all activated in the sequence, and ceremonies are timed to the Amalfi light and the sea's own sound.",
      "Because the setting is dramatic and vertical, safety engineering comes first: platform structure, guardrails, guest access and evacuation are designed to local regulations before the visual composition is finalised.",
    ],
    faq: [
      {
        question: "How is safety managed on a cliff-edge platform?",
        answer:
          "Engineered platforms, guardrails, controlled access and a safety briefing are built into the plan and signed off to local requirements before any guest enters the space.",
      },
      {
        question: "How do fire and sea wind coexist in the ritual?",
        answer:
          "The fire vessel is shielded and positioned against the prevailing wind, with a tested setup on site and an indoor contingency if conditions change.",
      },
      {
        question: "How do guests reach cliffside venues along the coast?",
        answer:
          "Transfers, parking or boat landings and walking routes are planned with the venue so arrival is smooth and appropriate for the full guest group.",
      },
    ],
  },
  rome: {
    planning: [
      "Sanatan Vivaah in Rome frames the marriage as a timeless dharmic bond set within architecture that has endured for centuries. We integrate Vedic rituals with ancient Roman structures respectfully, letting historical continuity reinforce the ceremony's sense of eternity.",
      "Planning focuses on heritage permissions, respectful placement of the mandapa and fire, and a design language that honours the stone and scale of the setting rather than competing with it.",
    ],
    faq: [
      {
        question: "Are Vedic rituals permitted in ancient Roman structures?",
        answer:
          "Subject to site approval. We work with the venue and authorities on open-flame and structure rules, designing the mandapa and fire setup to heritage conservation requirements.",
      },
      {
        question: "How do you avoid clashing modern décor with ancient architecture?",
        answer:
          "The architecture leads. Styling is restrained and material-led, with the sacred fire and floral work complementing the stone rather than covering it.",
      },
      {
        question: "Can guests understand the timeless symbolism of the format?",
        answer:
          "Yes. We provide brief contextual notes linking the Vedic symbolism to the setting, so the pairing of ancient Rome and eternal sanskar reads clearly to the whole gathering.",
      },
    ],
  },
  venice: {
    planning: [
      "Swapna Vivaah in Venice is built around water and transition. The couple arrives by gondola, the mandap sits close to a canal, and the ritual timing stays fluid and soft — a dreamlike progression shaped by the city's floating geography.",
      "We coordinate water transport, mooring and tidal conditions with local partners, and design the guest journey so the move by boat becomes part of the ceremony's symbolism rather than mere logistics.",
    ],
    faq: [
      {
        question: "How is a gondola arrival coordinated with the ceremony?",
        answer:
          "We schedule mooring, route and landing with local boat operators, timing the arrival so the transition from water to mandap flows directly into the first rite.",
      },
      {
        question: "Do tides or acqua alta affect the plan?",
        answer:
          "Water levels are monitored and canal-adjacent setups have a timing and relocation contingency agreed with the venue before the event.",
      },
      {
        question: "Can a sacred fire be part of a waterfront ceremony?",
        answer:
          "Where venue and local rules permit, the fire is positioned and shielded on a stable platform; otherwise the water symbolism carries the ceremony with an approved alternative.",
      },
    ],
  },
  uluwatu: {
    planning: [
      "Anant Sakshi Vivaah at Uluwatu is timed to the sunset, when Surya descends into the Indian Ocean from the cliff edge. The mandap faces open infinity, with fire and ocean wind held in deliberate elemental balance.",
      "Cliff-platform engineering, guest access and sunset timing are planned together. We brief the priests and production team on a single light-and-fire sequence so the pheras, the descent of the sun and the ocean's horizon arrive as one moment.",
    ],
    faq: [
      {
        question: "How precisely is the ceremony timed to sunset?",
        answer:
          "We calculate the exact sunset window for the date and build the pheras backwards from it, with the run of show locked to that single anchor.",
      },
      {
        question: "How do you manage fire in strong ocean cliff winds?",
        answer:
          "The fire vessel is wind-shielded and tested on site, with a protected placement and a contingency if conditions exceed safe limits.",
      },
      {
        question: "Is the cliff-edge platform safe for older guests?",
        answer:
          "Yes. Engineered access, level pathways, guardrails and seating are designed into the platform, with a staffed route from arrival to ceremony.",
      },
    ],
  },
  ubud: {
    planning: [
      "Vanam Vivaah in Ubud is set beside a river, with water, birds and wind forming the only soundscape. We preserve the natural acoustics — no amplified music — and design the rituals around inner connection rather than external display.",
      "The riverside mandap is placed for flow and stillness, with low-impact structures and a guest brief that prepares everyone for an introspective, nature-led ceremony. Local cultural sensitivities around sacred sites are observed throughout.",
    ],
    faq: [
      {
        question: "Why is there no amplified music at a riverside ceremony?",
        answer:
          "The natural soundscape of water, birds and wind is the intended acoustic; brief live acoustic elements may be used where they do not disturb that stillness.",
      },
      {
        question: "How do you protect the riverside setting during setup?",
        answer:
          "Structures are low-impact and reversible, placed clear of the water's edge, and removed cleanly after the celebration in line with venue and local guidelines.",
      },
      {
        question: "Is this format suitable for guests who prefer a lively celebration?",
        answer:
          "It is designed for stillness and introspection. If the group wants a higher-energy gathering, a separate celebration event can follow while keeping the ceremony itself quiet.",
      },
    ],
  },
  besakih: {
    planning: [
      "Shuddh Sanskar Vivaah at Besakih — Bali's Mother Temple near Mount Agung — is governed by ritual purity rather than design. We coordinate Indian Vedic and Balinese Hindu priests so the ceremony honours both traditions with zero ornamentation or over-design.",
      "Planning is almost entirely ceremonial: priest alignment, ritual sequence, traditional offerings, dress and conduct protocols, and strict adherence to the temple's sacred rules. Nothing is added that does not serve the rite.",
    ],
    faq: [
      {
        question: "How do Indian Vedic and Balinese Hindu priests work together?",
        answer:
          "We align the two traditions in advance on sequence, roles and protocol, so each priest leads their part with clarity and the ceremony remains coherent and respectful.",
      },
      {
        question: "Why is there deliberately no decoration?",
        answer:
          "Purity is the sole measure of this format. The temple, the priests and the rites carry the occasion; added ornament would work against the intent.",
      },
      {
        question: "What are the conduct requirements for guests?",
        answer:
          "We provide a clear guest brief on temple dress, behaviour and offerings, coordinated with the temple authorities so the entire group observes local sacred protocol.",
      },
    ],
  },
  "nusa-dua": {
    planning: [
      "Saumya Vivaah in Nusa Dua turns luxury into composure. Set within Bali's most controlled private-beach resorts, the format uses a minimalist mandap and slow, precise ritual timing — precision over extravagance, calm over spectacle.",
      "We coordinate with the resort on private beach access, clean setups and a disciplined show file, keeping visual noise out of the ceremony so guests experience the calm, high-end hospitality Nusa Dua is known for.",
    ],
    faq: [
      {
        question: "What distinguishes Saumya Vivaah from a more elaborate destination wedding?",
        answer:
          "Restraint. The luxury is in the setting, service and precision of execution — a minimal mandap, unhurried pacing and no visual clutter — rather than in layered décor.",
      },
      {
        question: "How do you keep a slow ceremony engaging for guests?",
        answer:
          "The meaning of each moment is briefed clearly and the resort's hospitality keeps guests comfortable, so the unhurried pace reads as deliberate composure rather than a gap.",
      },
      {
        question: "Can the private beach be arranged exclusively?",
        answer:
          "Yes. We work with the resort on private beach and venue allocation, access control and a setup that respects the resort's standards.",
      },
    ],
  },
  seminyak: {
    planning: [
      "Utsav Vivaah in Seminyak is structured in two phases: the Vedic rituals first, the high-energy celebration second. That separation lets the celebration be joyful and modern without diluting discipline or sanskar, and keeps the entire format alcohol-free.",
      "We coordinate beach-club and villa venues, music, culture and performance for an upbeat gathering, while holding the ritual phase to a clear, respected sequence with its own briefed team.",
    ],
    faq: [
      {
        question: "How do you keep a young, high-energy wedding alcohol-free?",
        answer:
          "Energy comes from music, performance, cultural moments and clearly staged celebration rather than alcohol — the two-phase structure keeps the rituals disciplined and the party vibrant.",
      },
      {
        question: "Why are the rituals placed before the celebration?",
        answer:
          "So the sanskar is completed with full attention and the gathering can then open into festivity without the two competing for the room's focus.",
      },
      {
        question: "Can the event span a beach club and a villa?",
        answer:
          "Yes. We plan transfers, timings and briefs across both spaces so the mood shifts cleanly from ceremony to celebration.",
      },
    ],
  },
  "anchor-cruise": {
    planning: [
      "Vivaah Yatra on an Anchor Cruise unfolds as a three-day progression: haldi for purification, mehendi for celebration, and the vivaah sanskar under open sky. Each day builds on the last, so the journey itself becomes the structure of the wedding.",
      "We plan the sequence against the sailing itinerary, coordinating onboard spaces, deck permissions, catering and guests' cabin logistics so the transformation from one phase to the next feels seamless rather than compressed.",
    ],
    faq: [
      {
        question: "How is a three-day wedding fitted to a cruise sailing?",
        answer:
          "We map each ritual phase to a day of the itinerary, aligning onboard venues, sea days and port stops so the sequence has room to breathe.",
      },
      {
        question: "Can the vivaah sanskar be held on the open deck?",
        answer:
          "Subject to the cruise line's deck permissions and weather. We confirm the location early and hold an indoor venue as a weather contingency.",
      },
      {
        question: "How do guests manage meals, cabins and events across three days?",
        answer:
          "A single guest itinerary covers cabin allocation, dining, dress for each phase and call times, shared through one clear brief before embarkation.",
      },
    ],
  },
  "royal-caribbean": {
    planning: [
      "Vishwa Vivaah on Royal Caribbean brings Vedic ritual to an international-scale setting. The planning challenge is balance: grand facilities and a global guest list, held together with spiritual clarity and cultural explanation for guests new to the traditions.",
      "We coordinate shipboard venues and permissions, prepare bilingual explanations and guest guides for international attendees, and brief a production team that can hold scale without letting the ceremony lose its sanskar discipline.",
    ],
    faq: [
      {
        question: "How do international guests understand the Vedic rituals?",
        answer:
          "We prepare concise explanatory notes and brief hosts who translate the meaning of each element as it occurs, so guests participate with understanding rather than confusion.",
      },
      {
        question: "Can a large-scale shipboard ceremony stay spiritually focused?",
        answer:
          "Yes. We control the ceremonial space, sound and sequence separately from the wider shipboard festivities, keeping the sanskar composed even at grand scale.",
      },
      {
        question: "What permissions are needed onboard?",
        answer:
          "Venue allocation, open-flame rules, deck use and catering are agreed with the cruise line in advance and built into the master plan.",
      },
    ],
  },
  norwegian: {
    planning: [
      "Mukt Vivaah on Norwegian Cruise Line follows the line's freestyle philosophy: flow over pressure, joy over rigid scheduling. We build a relaxed sequence that still holds the integrity of the rituals, with generous space between moments for guests to enjoy the voyage.",
      "There is no over-scheduling — call times, venues and dress are clear, but the ceremony unfolds naturally. We coordinate with the ship's team on spaces and permissions while keeping the run of show light and flexible.",
    ],
    faq: [
      {
        question: "Does a flow-based ceremony risk feeling unstructured?",
        answer:
          "No. The ritual sequence and responsibilities are fully briefed; only the pacing is relaxed, so the ceremony feels natural without losing its shape.",
      },
      {
        question: "How does this differ from the more formal cruise formats?",
        answer:
          "It trades ceremony-scale formality for an easy, joyful atmosphere — fewer rigid segments, more room for guests to be present across the sailing.",
      },
      {
        question: "Can family members still take part in the rituals?",
        answer:
          "Absolutely. We build in clear, unhurried roles for family so participation feels natural within the relaxed flow.",
      },
    ],
  },
  celebrity: {
    planning: [
      "Chaitanya Vivaah on Celebrity Cruises is a conscious-luxury format: minimal design, maximum meaning. Spaces are chosen for elegance and breathing room, and every ritual is explained in depth so the ceremony is understood and felt rather than performed.",
      "We coordinate with the ship's design-led venues on restrained styling, quiet acoustics and clear sightlines, then pace the sequence so silence, space and explanation carry the weight of the occasion.",
    ],
    faq: [
      {
        question: "What does 'explanation-focused ritual delivery' mean in practice?",
        answer:
          "Each element is introduced with its meaning before it happens, through a briefed host or guest note, so understanding deepens the experience rather than interrupting it.",
      },
      {
        question: "Why is the styling deliberately minimal?",
        answer:
          "Because the format values space, silence and clarity — removing visual noise lets the ritual and the setting speak with greater force.",
      },
      {
        question: "Is a smaller guest list better suited to this format?",
        answer:
          "It works best for a refined, attentive group; we can advise on guest numbers that preserve the quiet, spacious character of the ceremony.",
      },
    ],
  },
  silversea: {
    planning: [
      "Anveshan Vivaah on a Silversea expedition frames marriage as discovery — an intimate, deeply personal union in a rare destination beyond the usual circuit. Rituals are aligned with new beginnings and boundary-transcending symbolism.",
      "Expedition itineraries demand flexible logistics: port windows, shore permissions, weather and small-ship access are confirmed with the expedition team, and the ceremony is designed to be highly personal and self-contained wherever the route opens.",
    ],
    faq: [
      {
        question: "How do you plan a ceremony around an expedition itinerary?",
        answer:
          "We build the ceremony around confirmed port and shore windows with the expedition team, keeping a shipboard alternative ready in case weather or access shifts.",
      },
      {
        question: "Can a full Vedic ritual be held at an offbeat destination?",
        answer:
          "Yes. We travel with the required ritual materials and coordinate priests and local permissions so the sanskar remains complete regardless of the setting.",
      },
      {
        question: "Why is the guest list kept intimate?",
        answer:
          "Expedition vessels and remote landings suit a small, close group, which also reinforces the personal, once-in-a-lifetime character of the format.",
      },
    ],
  },
};
