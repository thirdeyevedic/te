/**
 * IP EVENTS — An ecosystem of signature experiences.
 * Owned, designed and delivered by Third Eye. Repeatable, brandable, scalable.
 *
 * Step 05 developed copy: each format is described by what it involves and how
 * an edition would be staged — confident editorial voice, with no claim of a
 * specific staged edition or named partner.
 */

export interface IPStep {
  title: string;
  text: string;
}

export interface IPFaq {
  question: string;
  answer: string;
}

export interface IPEventCategory {
  id: string;
  name: string;
  description: string;
  focus: string;
  potentialFormat: string;
  audience: string;
  scalability: string;
  /** Developed editorial scope for the format. */
  detail: string;
  /** How an edition of this format is designed and staged. */
  process: IPStep[];
  /** Distinct, format-specific planning heading. */
  planningHeading: string;
  /** Two format-specific planning / edition paragraphs. */
  planning: string[];
  /** Genuine questions partners ask about the format. */
  faq: IPFaq[];
  /** Wide hero imagery — public/ URL */
  heroImage?: string;
}

export const ipEvents: IPEventCategory[] = [
  {
    id: "exhibitions",
    heroImage: "/images/ip/exhibitions-hero.jpg",
    name: "Exhibitions & Expos",
    description:
      "Industry platforms where Third Eye designs not just stalls but entire exhibition worlds — flow, pacing, dwell and discovery.",
    focus: "Industry convening · brand visibility",
    potentialFormat: "Annual trade expos · curated showcases",
    audience: "Trade visitors · brands · media",
    scalability: "City → national circuit",
    detail:
      "An exhibition format works when the hall itself becomes a story: clear circulation, zones that reward dwell and a rhythm that lets visitors discover rather than rush through. We design the floor, the build and the operations as one system.",
    process: [
      {
        title: "Sector and audience definition",
        text: "We define who the platform serves, what they come to see and how a city or national edition should be positioned.",
      },
      {
        title: "Floor plan and zoning",
        text: "Exhibitor layouts, themed zones, feature areas and visitor routes are drawn around flow, sightlines and dwell.",
      },
      {
        title: "Build and content programme",
        text: "Booth architecture, wayfinding, media and supporting talks or demonstrations are planned together under one design language.",
      },
      {
        title: "Exhibitor and partner coordination",
        text: "Move-in schedules, power, compliance and on-site support are coordinated so every participant builds to the same standard.",
      },
      {
        title: "Show operations",
        text: "A central operations desk manages visitor flow, safety, programming and daily close-out through the run of the exhibition.",
      },
    ],
    planningHeading: "Designing the floor as a whole",
    planning: [
      "An exhibition succeeds on circulation as much as on content. We map arrival, main aisles, feature zones and quiet corners before any booth is drawn, so visitors move naturally through the hall and exhibitors get the dwell and visibility they were promised.",
      "Move-in, power, compliance and signage are planned as one schedule with the venue and participants. A central operations desk holds the floor through the run of the show, resolving wayfinding, safety and programme changes before they reach the visitor.",
    ],
    faq: [
      {
        question: "What does Third Eye own in an exhibition format?",
        answer:
          "The format design, floor architecture, programme structure and operational system — built to be repeatable across cities and sectors with partners.",
      },
      {
        question: "Can an exhibition be tailored to a single industry?",
        answer:
          "Yes. The zone logic, content programme and visual language are designed around the sector and the audience it needs to convene.",
      },
      {
        question: "Do you manage exhibitor build and compliance?",
        answer:
          "We coordinate the build schedule, venue regulations, power and safety checks so the whole floor opens ready.",
      },
    ],
  },
  {
    id: "awards",
    heroImage: "/images/ip/awards-hero.jpg",
    name: "Awards & Gala",
    description:
      "Ceremonies engineered for gravity — staging, script, reveal rhythm and the discipline a credible stage demands.",
    focus: "Recognition · prestige production",
    potentialFormat: "Industry awards · annual galas",
    audience: "Industry leadership · invitees",
    scalability: "Property licensing · sector editions",
    detail:
      "A credible awards platform is defined by its standards: how categories are framed, how recognition is staged and how the evening holds the room. We design the ceremony format and the production discipline that gives each honour its weight.",
    process: [
      {
        title: "Format and positioning",
        text: "We define the awards' purpose, categories, eligibility and the tone that separates it from a generic gala.",
      },
      {
        title: "Ceremony architecture",
        text: "The running order, presenter structure, citations and reveal rhythm are scripted to build through the evening.",
      },
      {
        title: "Stage and content design",
        text: "Set, lighting, sound, motion content and reveal cues are designed as one visual system for the room and the cameras.",
      },
      {
        title: "Guest and protocol management",
        text: "Invitations, seating, green room and presentation choreography are planned for the dignity of the occasion.",
      },
      {
        title: "Rehearsal and show calling",
        text: "A full run of show confirms every cue, and one show caller holds the rhythm live.",
      },
    ],
    planningHeading: "Giving recognition its weight",
    planning: [
      "An awards format is judged by its discipline: clear categories, credible citations and a running order that earns its climaxes. We script the evening around those standards, then align staging, reveals and presenter choreography so each honour lands with the room.",
      "Protocol, seating, green room and camera coverage are planned together with the show file. A full rehearsal confirms every cue, and one show caller holds the rhythm live so the ceremony feels effortless without leaving anything to chance.",
    ],
    faq: [
      {
        question: "How is an owned awards format different from producing a client's awards night?",
        answer:
          "An owned format is designed as a recurring property — with its own identity, category architecture and licensing potential — rather than a one-off event for a single host.",
      },
      {
        question: "Can a sector-specific edition be developed with a partner?",
        answer:
          "Yes. The format can be adapted to an industry with a partner body, with shared positioning and a repeatable production template.",
      },
      {
        question: "How do you keep the ceremony credible?",
        answer:
          "Through disciplined scripting, clear category criteria, restrained staging and precise cue control — so recognition feels earned rather than manufactured.",
      },
    ],
  },
  {
    id: "products",
    heroImage: "/images/ip/best-products-hero.jpg",
    name: "Best Products of India",
    description:
      "A platform format celebrating Indian excellence — products staged with the respect of museum curation.",
    focus: "Discovery · national pride",
    potentialFormat: "Curated showcase IP · travelling edition",
    audience: "Consumers · retailers · makers",
    scalability: "Vertical editions per product class",
    detail:
      "A curated national platform for Indian craft and enterprise: products presented with the clarity of an exhibition and the energy of a celebration. The format is built to spotlight makers, tell the story behind each product and travel across cities and categories.",
    process: [
      {
        title: "Curation framework",
        text: "We define selection criteria, product categories and the editorial story that gives the platform its credibility.",
      },
      {
        title: "Showcase design",
        text: "Display architecture, lighting, signage and demonstration zones are designed so each product is seen at its best.",
      },
      {
        title: "Maker and partner coordination",
        text: "Makers, brands, retailers and media are brought into a clear schedule for setup, presentations and coverage.",
      },
      {
        title: "Public programme",
        text: "Walkthroughs, talks and launch moments are sequenced to draw visitors through the showcase and extend dwell.",
      },
      {
        title: "Edition and touring model",
        text: "The format is documented as a repeatable kit so it can scale to new cities or vertical editions per product class.",
      },
    ],
    planningHeading: "Curating a platform that can travel",
    planning: [
      "A product showcase built on curation needs a clear editorial spine. We define selection criteria, category structure and the story around each maker so the display reads as a curated platform rather than a row of stalls.",
      "Display architecture, lighting, demonstrations and public programming are documented as a repeatable kit. That lets the same standard hold when the format moves to another city or narrows into a vertical edition for a single product class.",
    ],
    faq: [
      {
        question: "Is this a live edition or a format available for partnership?",
        answer:
          "It is a curated platform format designed for partnership and edition development — the structure, staging and touring model are ready to be activated with the right partners.",
      },
      {
        question: "Can the format focus on a single product category?",
        answer:
          "Yes. Vertical editions per product class are part of the scalability model, from craft and textiles to food, design and technology.",
      },
      {
        question: "How are products selected?",
        answer:
          "Through an agreed curation framework with partner bodies — built around craft, quality, provenance and story rather than paid placement.",
      },
    ],
  },
  {
    id: "sports",
    heroImage: "/images/ip/sports-hero.jpg",
    name: "Sports Leagues & Tournaments",
    description:
      "League formats owned end to end — fixture design, venue experience, broadcast readiness and season arc.",
    focus: "Competition · community building",
    potentialFormat: "City leagues · corporate tournaments · seasonal cups",
    audience: "Players · fans · sponsors",
    scalability: "Sport → city franchise model",
    detail:
      "A league is a season-long experience, not a single match day. We design the competition format, the venue atmosphere and the sponsor and broadcast architecture that let a property grow from a city tournament into a recurring franchise.",
    process: [
      {
        title: "Competition design",
        text: "We work out the fixture structure, team or player format, rules and season calendar that fit the sport and audience.",
      },
      {
        title: "Venue and fan experience",
        text: "Pitch or court setup, seating, concourse, food, entertainment and wayfinding are designed around a match-day rhythm.",
      },
      {
        title: "Broadcast and content readiness",
        text: "Camera positions, lighting, commentary and capture zones are planned so every fixture produces usable content.",
      },
      {
        title: "Teams, officials and sponsors",
        text: "Registration, scheduling, officials, sponsor inventory and hospitality are coordinated across the whole season.",
      },
      {
        title: "Match-day and season control",
        text: "A central operations plan runs each fixture and tracks the season's schedule, results and partner deliverables.",
      },
    ],
    planningHeading: "Designing a season, not one match",
    planning: [
      "A league's experience stretches across a calendar. We design the fixture structure, venue rhythm and fan journey together, so a match day feels coherent from parking and entry through the last whistle, and the season builds toward something worth following.",
      "Broadcast positions, sponsor inventory and hospitality are mapped into the same plan from the start. The operations template documents scheduling, officials and partner deliverables so a city edition can expand without reinventing its machinery.",
    ],
    faq: [
      {
        question: "Do you design the sporting format itself or only the event production?",
        answer:
          "Both. The competition structure and the venue experience are designed together so the format and the production support each other.",
      },
      {
        question: "Can a league start at city scale and grow?",
        answer:
          "Yes. We build the format, brand system and operations template so a city edition can expand to more cities or a franchise model.",
      },
      {
        question: "How do sponsors fit into a league format?",
        answer:
          "We define sponsorship inventory across venue, broadcast, content and hospitality, with clear deliverables across the season.",
      },
    ],
  },
  {
    id: "fashion",
    heroImage: "/images/ip/fashion-hero.jpg",
    name: "Fashion & Modeling",
    description:
      "Runways and model platforms directed like cinema — walk choreography drawn from Third Eye's performance roots.",
    focus: "Movement · image-making",
    potentialFormat: "Season shows · talent platforms",
    audience: "Designers · brands · talent scouts",
    scalability: "Roster development · city editions",
    detail:
      "A runway is a stage for movement and image. Drawing on the studio's performance and choreography foundation, we design shows where walk, light, sound and framing turn a collection into a piece of cinema.",
    process: [
      {
        title: "Show concept and narrative",
        text: "We develop the show's visual idea, pacing and emotional arc around the collection or the platform's purpose.",
      },
      {
        title: "Runway and walk choreography",
        text: "Walk patterns, entries, turns, formations and timing are choreographed and rehearsed with the cast.",
      },
      {
        title: "Stage, light and sound",
        text: "Runway geometry, lighting states, music edits and camera positions are designed as one image-making system.",
      },
      {
        title: "Casting and backstage",
        text: "Model scheduling, fittings, green room, dressers and backstage flow are coordinated to a tight show timeline.",
      },
      {
        title: "Show calling",
        text: "A single show caller runs the cue sequence so every exit, light change and music beat lands together.",
      },
    ],
    planningHeading: "Choreographing the show",
    planning: [
      "A runway show is measured in seconds and frames. We build the walk pattern, entries, turns and exits around the collection's mood, then rehearse the cast until the pacing, light changes and music beats land as one sequence.",
      "Casting, fittings, backstage flow and seating are timed to a tight show clock, with camera positions planned alongside the runway geometry. One show caller holds the cue sequence so the show plays cleanly for both the room and the lens.",
    ],
    faq: [
      {
        question: "What does Third Eye's performance background add to a fashion show?",
        answer:
          "Disciplined walk choreography, rehearsal structure and cue control — rooted in the founder's stage and television direction experience.",
      },
      {
        question: "Can the platform develop talent as well as stage shows?",
        answer:
          "Yes. Talent platforms can include casting, grooming, rehearsal and showcase formats built to give models a credible stage.",
      },
      {
        question: "Do you work with designers and brands on a season calendar?",
        answer:
          "We can structure recurring seasonal shows or city editions under one consistent production and visual standard.",
      },
    ],
  },
  {
    id: "political",
    heroImage: "/images/ip/political-hero.jpg",
    name: "Political & Public",
    description:
      "Large-scale public gatherings executed with protocol discipline — crowd architecture, security coordination, zero-error stages.",
    focus: "Scale management · protocol",
    potentialFormat: "Public rallies · civic ceremonies",
    audience: "Public institutions · parties · citizens",
    scalability: "Constituency → state scale",
    detail:
      "Public gatherings at scale demand precision on things guests never see: crowd flow, access control, stage safety, protocol and clear command. We build the operational architecture that lets a large gathering run safely and on message.",
    process: [
      {
        title: "Scale and site assessment",
        text: "We assess the ground, access routes, capacity, emergency egress and surrounding infrastructure before designing the layout.",
      },
      {
        title: "Crowd and access architecture",
        text: "Entry and exit gates, queues, barricades, zones and signage are planned to move large numbers safely.",
      },
      {
        title: "Stage, sound and sightlines",
        text: "Stage structures, audio coverage, power and visual lines are engineered for the size of the gathering and the message.",
      },
      {
        title: "Protocol and security coordination",
        text: "We work with security, medical and protocol teams on roles, briefings, VIP movement and emergency procedures.",
      },
      {
        title: "Command and control",
        text: "A unified command structure coordinates stage, floor, safety and logistics through arrival, programme and dispersal.",
      },
    ],
    planningHeading: "Scale before spectacle",
    planning: [
      "For large public gatherings, everything the audience notices depends on what they never see. We assess the site, access routes, capacity and emergency egress first, then draw crowd zones, gates and stage structures to move people safely and keep the message clear.",
      "Permissions, medical, security and protocol teams work from one command plan with defined roles and briefings. The programme is built inside that framework, so arrival, address and dispersal stay controlled even at constituency or state scale.",
    ],
    faq: [
      {
        question: "What is the primary concern in a large public gathering?",
        answer:
          "Safety and flow. Crowd architecture, egress, power and stage engineering are planned and checked before any programme detail is finalised.",
      },
      {
        question: "Do you coordinate with local authorities and security agencies?",
        answer:
          "Yes. Permissions, safety norms, medical and security coordination are built into the planning process with the relevant teams.",
      },
      {
        question: "Can the format scale from a local to a state-level gathering?",
        answer:
          "The operational template — crowd zones, stage systems and command structure — is designed to scale with the site and expected turnout.",
      },
    ],
  },
  {
    id: "devotional",
    heroImage: "/images/ip/devotional-hero.jpg",
    name: "Devotional & Spiritual",
    description:
      "Sacred gatherings produced with reverence — sound, seating and sightlines designed around devotion rather than spectacle.",
    focus: "Reverence · mass participation",
    potentialFormat: "Satsangs · katha · spiritual festivals",
    audience: "Devotees · spiritual organisations",
    scalability: "Temple circuits · touring formats",
    detail:
      "A sacred gathering is served best when the production disappears. We design sound, seating, ritual flow and hospitality with restraint and respect, so a large assembly can participate in devotion without distraction.",
    process: [
      {
        title: "Understand the tradition",
        text: "We work with the organising faith or institution on rituals, protocol, language and the sensitivities of the gathering.",
      },
      {
        title: "Seating and sightlines",
        text: "Zones, aisles, seating and stage height are planned so devotees can see and participate comfortably at any scale.",
      },
      {
        title: "Sound and acoustic care",
        text: "Audio is designed for clarity of mantra, discourse and music without overwhelming the space or the congregation.",
      },
      {
        title: "Ritual and hospitality flow",
        text: "Processions, offerings, prasad and volunteer movement are choreographed so the gathering feels orderly and unhurried.",
      },
      {
        title: "On-ground seva coordination",
        text: "A calm operations team supports the institution through arrival, programme and dispersal, keeping the atmosphere reverent.",
      },
    ],
    planningHeading: "Serving the gathering, not the stage",
    planning: [
      "A reverent gathering is shaped by the tradition it belongs to. We work with the organising institution on ritual sequence, language, seating and conduct, then design sound and sightlines so a large congregation can hear and participate without distraction.",
      "Processions, offerings, prasad and volunteer movement are choreographed as seva rather than spectacle. A calm operations team supports arrival, programme and dispersal, and the production template is built to travel across venues or temple circuits.",
    ],
    faq: [
      {
        question: "How do you keep a large spiritual gathering reverent rather than theatrical?",
        answer:
          "By letting the tradition set the tone. Lighting, sound and staging are restrained and designed to serve ritual clarity, not spectacle.",
      },
      {
        question: "Can you support multi-day or touring formats?",
        answer:
          "Yes. We build a repeatable production and hospitality template that can travel across venues or temple circuits.",
      },
      {
        question: "Do you coordinate with religious institutions and volunteers?",
        answer:
          "We work closely with the organising institution and its volunteer teams, aligning our operations with their protocol and practices.",
      },
    ],
  },
  {
    id: "concerts",
    heroImage: "/images/ip/concerts-hero.jpg",
    name: "Concerts & Live Entertainment",
    description:
      "Live entertainment as total environment — stage, light, artist logistics and crowd energy managed as one instrument.",
    focus: "Performance · atmosphere",
    potentialFormat: "Ticketed concerts · festival stages",
    audience: "General public · sponsors",
    scalability: "Touring properties · headline festivals",
    detail:
      "A concert is an environment as much as a performance. We bring stage, light, sound, artist logistics and crowd management under one plan so the energy in the room is built, sustained and safely handled from doors to encore.",
    process: [
      {
        title: "Show concept and stage design",
        text: "We develop the stage architecture, visual language and set list flow around the artist and the venue.",
      },
      {
        title: "Technical production",
        text: "Sound, lighting, LED, rigging and power are engineered to the room, with redundancy on every critical path.",
      },
      {
        title: "Artist and rider coordination",
        text: "Call times, riders, green room, hospitality and technical check-ins are managed with the artist's team.",
      },
      {
        title: "Ticketing, entry and crowd flow",
        text: "Gates, queues, security, concessions and emergency access are planned for the expected audience and venue.",
      },
      {
        title: "Live show control",
        text: "One show caller and a unified command coordinate the booth, stage, backstage and floor through the entire performance.",
      },
    ],
    planningHeading: "From doors to encore",
    planning: [
      "A concert is an environment built and sustained across the night. We align stage architecture, sound, lighting and artist logistics under one plan, with redundancy on critical systems so a technical fault never becomes a show-stopping moment.",
      "Entry, crowd flow, concessions and medical posts are designed for the venue's real capacity, and one show caller coordinates the booth, stage, backstage and floor. The technical package is documented as a repeatable rider for touring editions.",
    ],
    faq: [
      {
        question: "Do you produce ticketed concerts as well as festival stages?",
        answer:
          "Yes. The format adapts from a single headline show to a multi-stage festival, with the same discipline on production, artist logistics and crowd safety.",
      },
      {
        question: "Can a concert format tour across cities?",
        answer:
          "We build the technical and operational package as a repeatable rider so it can move between venues with consistent quality.",
      },
      {
        question: "How do you manage crowd safety at scale?",
        answer:
          "Through capacity planning, entry and egress design, trained stewarding, medical posts and a command structure that coordinates with venue and local authorities.",
      },
    ],
  },
];
