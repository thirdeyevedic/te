/**
 * STEP 05 — developed editorial copy for the 20 service clusters.
 *
 * Voice: established, confident, process-led. Every entry describes how the
 * studio works and what a client can expect — grounded in real production
 * practice and the founder's source-backed experience (src/data/founder.ts).
 * No named delivered events, no client quotes, no invented credits or proof.
 *
 * Keyed by SubService.slug; consumed by buildSubServiceContract() in
 * pageBlocks.ts. IA, routes and SEO metadata stay in serviceStructure.ts.
 */

export interface ClusterStep {
  title: string;
  text: string;
}

export interface ClusterFaq {
  question: string;
  answer: string;
}

export interface ClusterContent {
  /** Developed scope statement shown in the "What this covers" block. */
  detail: string;
  /** How the studio runs this service, in order. */
  process: ClusterStep[];
  /** Genuine questions clients ask, answered from studio practice. */
  faq: ClusterFaq[];
}

export const clusterContent: Record<string, ClusterContent> = {
  // ── Weddings ───────────────────────────────────────────────────────────────
  "planning-management": {
    detail:
      "One accountable command across budgets, timelines, vendors and people. We hold the master plan so every decision — from the first estimate to the final cue — is made against the same schedule and the same number.",
    process: [
      {
        title: "Brief and priorities",
        text: "We begin with what matters most to the family: the scale, the rituals, the guest experience and the boundaries on budget and time. Everything else is built around those decisions.",
      },
      {
        title: "Master plan and budget",
        text: "A single working document maps every event day, every vendor and every cost line, so changes are seen in context before they are approved.",
      },
      {
        title: "Vendor coordination",
        text: "We brief, contract and align each specialist to the same timeline — décor, production, entertainment, hospitality and venue — removing the gaps where details usually fall.",
      },
      {
        title: "Rehearsals and sign-off",
        text: "Sequences, cues and layouts are walked through ahead of the event, with responsibilities confirmed for every person on the floor.",
      },
      {
        title: "On-ground command",
        text: "On the day, one team holds the run, absorbs the unexpected and keeps the family free to be present rather than managing logistics.",
      },
    ],
    faq: [
      {
        question: "How far in advance should planning begin?",
        answer:
          "For a full multi-day wedding, six to twelve months gives the most room for venue, vendor and travel choices. Shorter lead times are workable when the priorities are clear and the format is focused.",
      },
      {
        question: "Do you coordinate with vendors we have already booked?",
        answer:
          "Yes. We bring existing vendors into the same master schedule and briefing process so everyone works to one plan rather than parallel ones.",
      },
      {
        question: "Who is our single point of contact?",
        answer:
          "One lead holds the overall plan and is your point of call from brief to final cue, supported by the on-ground production team on event days.",
      },
    ],
  },
  entertainment: {
    detail:
      "Music, performance and artists calibrated to the room. We match the sound and energy to each moment of the celebration — from a quiet ceremony to a packed dance floor — with direction that keeps the evening moving.",
    process: [
      {
        title: "Read the room",
        text: "We map the guest profile, the format of each event and the emotional arc of the celebration before proposing any act or set list.",
      },
      {
        title: "Curate the line-up",
        text: "Live music, DJs, performers and guests artists are selected for fit and budget, with availability and technical needs checked early.",
      },
      {
        title: "Contract and brief",
        text: "Every act is contracted with clear call times, set lengths, riders and cues, so arrivals and transitions are never guesswork.",
      },
      {
        title: "Sound and stage direction",
        text: "We align performance blocking, lighting and audio with the production team so each number lands cleanly in the room.",
      },
      {
        title: "Run the evening",
        text: "A show caller and stage manager hold the flow on the day, reading the crowd and adjusting pace without disrupting the plan.",
      },
    ],
    faq: [
      {
        question: "Can you work with an artist we specifically want?",
        answer:
          "Yes. We handle outreach, contracting, logistics and briefing for requested artists, and advise on feasibility, riders and scheduling.",
      },
      {
        question: "Do you manage live bands as well as DJs?",
        answer:
          "Both, along with dance and specialty acts. The line-up is built around the moment each performance needs to serve, not a fixed package.",
      },
      {
        question: "How do you keep the energy right across a multi-day wedding?",
        answer:
          "Each event gets its own arc — ceremony, sangeet, reception — so the music and performances build across the days rather than repeating the same formula.",
      },
    ],
  },
  "decor-design": {
    detail:
      "Spaces composed with meaning — mandaps, florals, light and guest flow. We design around the ritual and the architecture of the venue, so the setting elevates the moment rather than competing with it.",
    process: [
      {
        title: "Concept and mood",
        text: "We translate your brief, rituals and venue into a clear visual direction — palette, materials, floral language and the feeling guests should carry.",
      },
      {
        title: "Space and guest journey",
        text: "Arrival, seating, ceremony and dining are planned as a continuous path, with sightlines and circulation drawn before a single element is built.",
      },
      {
        title: "Design development",
        text: "Mandap and stage structures, floral schemes, lighting layers and props are detailed and costed so every choice is visible in advance.",
      },
      {
        title: "Build and installation",
        text: "Fabrication, floral work and on-site installation are supervised to the approved drawings, with a walkthrough before doors open.",
      },
      {
        title: "Event-day finish",
        text: "Last light, floral freshness and guest-flow adjustments are handled on the floor so the space holds up through the entire celebration.",
      },
    ],
    faq: [
      {
        question: "Can you design around a specific ritual or theme?",
        answer:
          "Yes. Our design work begins with the ceremony and its meaning — including Vedic and regional traditions — so the décor supports the ritual rather than decorating around it.",
      },
      {
        question: "Do you work with destination venues?",
        answer:
          "Yes. We plan for local materials, travel and installation windows, and coordinate with venue teams on access, load-in and permissions.",
      },
      {
        question: "How much of the décor is custom versus sourced?",
        answer:
          "It depends on the concept. We combine custom fabrication with curated rental and floral elements, always against one approved design and budget.",
      },
    ],
  },
  "production-execution": {
    detail:
      "Sound, light, stage and show control — the discipline behind the moment. What guests experience as effortless is the result of a rig checked before doors, artists briefed on their cues and one show caller holding the run.",
    process: [
      {
        title: "Technical survey",
        text: "We assess the venue's power, rigging points, acoustics, load-in access and restrictions before designing the technical plan.",
      },
      {
        title: "Stage and systems design",
        text: "Stage layout, sound, lighting, video and power are drawn into one coordinated plan, with redundancy built into the critical paths.",
      },
      {
        title: "Pre-build and load-in",
        text: "Equipment is prepared, tested and installed to schedule, with safety checks completed before the space is handed over.",
      },
      {
        title: "Technical rehearsals",
        text: "Cues, transitions, microphones and lighting states are run with performers and hosts so everyone shares the same timing.",
      },
      {
        title: "Show calling",
        text: "One show caller holds the run from the first cue to the last, coordinating stage, booth, artists and hospitality as a single unit.",
      },
    ],
    faq: [
      {
        question: "What does a show caller actually do?",
        answer:
          "The show caller is the single timing authority on event day — calling performers, cues, speeches and transitions so every team moves together and the programme stays on schedule.",
      },
      {
        question: "Do you handle power and rigging safety?",
        answer:
          "Yes. Load calculations, rigging checks and power distribution are part of the technical plan, coordinated with venue regulations and safety requirements.",
      },
      {
        question: "Can you produce outdoors or in non-traditional spaces?",
        answer:
          "We regularly plan for open grounds, heritage sites, island venues and temporary structures, factoring in weather, access and power from the outset.",
      },
    ],
  },

  // ── Corporate Events ───────────────────────────────────────────────────────
  "conferences-meetings": {
    detail:
      "Agenda, stage, AV and delegate experience in one system. A conference succeeds when the content, the room and the technology disappear into a smooth experience for every attendee.",
    process: [
      {
        title: "Objectives and agenda",
        text: "We start with the business purpose and build the running order around it — keynotes, panels, breakouts and networking with realistic timings.",
      },
      {
        title: "Venue and delegate journey",
        text: "Registration, seating, signage, flow and accessibility are mapped so delegates move through the event without friction.",
      },
      {
        title: "Stage and AV design",
        text: "Presentation systems, audio, lighting, screens and backup feeds are designed to the room and tested against the agenda.",
      },
      {
        title: "Speaker and content coordination",
        text: "We collect decks, confirm speaker runs of show, brief moderators and rehearse transitions ahead of the event.",
      },
      {
        title: "On-ground management",
        text: "A dedicated team runs check-in, stage management and AV control, with one lead accountable for the programme.",
      },
    ],
    faq: [
      {
        question: "Can you manage hybrid or multi-room conferences?",
        answer:
          "Yes. We coordinate simultaneous tracks, shared AV infrastructure and streamed or recorded feeds under one show-control plan.",
      },
      {
        question: "Do you handle speaker logistics and travel?",
        answer:
          "We manage speaker briefings, call times, green room and technical check-ins, and can coordinate travel and stay as part of the wider plan.",
      },
      {
        question: "How do you protect against technical failure?",
        answer:
          "Critical AV paths are built with backups — redundant playback, spare microphones and tested power — and rehearsed before doors open.",
      },
    ],
  },
  "product-launches": {
    detail:
      "Launch environments and motoring spectacles built with mechanical precision — vehicles presented as protagonists. From the reveal cue to the last photograph, every element is timed to make the product the centre of attention.",
    process: [
      {
        title: "Launch narrative",
        text: "We build the reveal around what makes the product distinct — its engineering, design or promise — and the audience it needs to reach.",
      },
      {
        title: "Environment and staging",
        text: "The space, lighting, projection and scenic elements are designed to frame the product, with sightlines planned for both live guests and cameras.",
      },
      {
        title: "Reveal choreography",
        text: "Every cue — music, light, curtain, movement and voiceover — is scripted to a single timeline and rehearsed as one sequence.",
      },
      {
        title: "Press and audience flow",
        text: "Media, dignitaries and guests are routed through arrival, reveal, experience zones and photo moments without cross-flow congestion.",
      },
      {
        title: "Show control",
        text: "On the night, one show caller runs the reveal and the surrounding programme, coordinating stage, booth, AV and hospitality.",
      },
    ],
    faq: [
      {
        question: "Do you produce automobile and mobility launches specifically?",
        answer:
          "Yes. Vehicle reveals, track experiences and concours-style formats are a core part of our launch work, with staging and safety planned around the product.",
      },
      {
        question: "Can you build a reveal for both a live audience and broadcast?",
        answer:
          "We design sightlines, lighting and camera positions together so the moment works in the room and on film.",
      },
      {
        question: "How early should a launch team be brought in?",
        answer:
          "As early as the product timeline allows. Reveal choreography, venue selection and fabrication lead times are the parts most affected by late decisions.",
      },
    ],
  },
  "corporate-celebrations": {
    detail:
      "Milestones, teams and culture — celebrated with intent. Whether it is an anniversary, an achievement or a company gathering, we build a format that reflects the organisation rather than a generic party.",
    process: [
      {
        title: "Purpose and tone",
        text: "We clarify what is being recognised — people, milestones or culture — so the format, entertainment and messaging carry the right weight.",
      },
      {
        title: "Theme and format",
        text: "A coherent concept shapes the venue treatment, invitations, programme and guest experience from arrival to close.",
      },
      {
        title: "Entertainment and recognition",
        text: "Acts, awards or tributes are sequenced to keep the room engaged and give the moment of recognition its full attention.",
      },
      {
        title: "Venue and production",
        text: "Décor, sound, lighting and staging are planned for the venue's scale and the flow of the evening.",
      },
      {
        title: "Event-day hosting",
        text: "Hosts, cue sheets and show control keep the evening moving with warmth and discipline.",
      },
    ],
    faq: [
      {
        question: "Can you make the event feel internal and personal rather than formal?",
        answer:
          "Yes. The tone is set by your brief — we can build anything from an intimate team gathering to a large formal gala, with content and staging to match.",
      },
      {
        question: "Do you handle awards within a celebration?",
        answer:
          "Yes, including scripting, reveals and presentation choreography, whether the awards are the centrepiece or one part of the evening.",
      },
      {
        question: "Can you work within a fixed date and venue?",
        answer:
          "Absolutely. We design the programme and technical plan around the constraints of the space and the calendar you already have.",
      },
    ],
  },
  "award-ceremonies": {
    detail:
      "Recognition staged with gravity — script, reveal rhythm and discipline. A credible ceremony depends on pacing: enough weight for each honour, enough momentum to keep the room with you.",
    process: [
      {
        title: "Ceremony architecture",
        text: "We structure the categories, presenters, citations and running order so the evening builds rather than drags.",
      },
      {
        title: "Scripting and content",
        text: "Host scripts, voiceovers, citations and on-screen content are written and approved against the final list of recipients.",
      },
      {
        title: "Stage and reveal design",
        text: "Set, lighting, sound and reveal cues are designed so each award entry has its own moment on stage and on camera.",
      },
      {
        title: "Guest and presenter management",
        text: "Presenter briefings, green room, seating and stage access are choreographed to avoid pauses and confusion.",
      },
      {
        title: "Rehearsal and show calling",
        text: "A full run of show confirms every cue and handover, and one show caller holds the rhythm live.",
      },
    ],
    faq: [
      {
        question: "How do you keep a long awards night engaging?",
        answer:
          "Through tight scripting, varied presentation formats, disciplined cue timing and carefully placed performances or interludes where the evening needs a lift.",
      },
      {
        question: "Can you handle last-minute category or recipient changes?",
        answer:
          "Yes. We build the show files and cue sheets so late changes to names, citations or order can be updated cleanly before doors.",
      },
      {
        question: "Do you manage nominations or judging?",
        answer:
          "We focus on staging, scripting and production of the ceremony; where needed, we can coordinate with your awards secretariat on timelines and data handover.",
      },
    ],
  },
  "brand-activations": {
    detail:
      "Brand worlds people can walk into, touch and remember. We turn a brand idea into a physical experience with clear interaction, trained people and a way to understand what it achieved.",
    process: [
      {
        title: "Brand and objective",
        text: "We define the single idea the experience should communicate and what a visitor should take away or do.",
      },
      {
        title: "Experience design",
        text: "Journey, zones, touchpoints and interactions are mapped around how people actually move and dwell in the space.",
      },
      {
        title: "Installations and fabrication",
        text: "Structures, media, materials and finish are detailed, built and installed to brand standards and venue rules.",
      },
      {
        title: "Staff and host training",
        text: "Brand ambassadors and hosts are briefed on the story, the interactions and the behaviour expected on the floor.",
      },
      {
        title: "Live management and read-out",
        text: "We run the activation on the ground, monitor dwell and engagement, and report against the objectives set at the start.",
      },
    ],
    faq: [
      {
        question: "Do you build the installations in-house?",
        answer:
          "We coordinate fabrication and media partners under one production plan, so design, build and on-site installation stay accountable to a single standard.",
      },
      {
        question: "How do you measure an activation?",
        answer:
          "We agree the measures up front — footfall, dwell, interactions, leads or content capture — and set up the on-ground tracking to match.",
      },
      {
        question: "Can activations run across multiple cities?",
        answer:
          "Yes. We build repeatable kits and briefs so the experience holds its quality as it moves, with local teams coordinated centrally.",
      },
    ],
  },
  exhibitions: {
    detail:
      "Stalls and exhibition worlds designed around flow, dwell and discovery. We treat a booth as a piece of architecture with a job to do — draw the right visitor in, hold their attention and make the conversation possible.",
    process: [
      {
        title: "Space and visitor flow",
        text: "We study the hall, neighbour sightlines and expected traffic to decide open sides, entry points and where people naturally pause.",
      },
      {
        title: "Booth architecture",
        text: "Structure, levels, storage, lighting and demonstration zones are drawn into a buildable plan that meets venue regulations.",
      },
      {
        title: "Graphics and media",
        text: "Messaging, screens and display systems are integrated into the architecture so the brand reads clearly from across the hall.",
      },
      {
        title: "Build and install",
        text: "Fabrication, transport and on-site assembly are managed to the show's move-in window, with a snag check before opening.",
      },
      {
        title: "Operations and dismantle",
        text: "Staff briefing, lead capture support and scheduled dismantle keep the stand running smoothly through the event.",
      },
    ],
    faq: [
      {
        question: "Do you handle factory fabrication and on-site build?",
        answer:
          "Yes. We manage the full chain — drawings, fabrication, transport, installation and dismantle — against the venue's rules and timelines.",
      },
      {
        question: "Can you work within a strict exhibition brief from the organiser?",
        answer:
          "We review height, material, power and fire norms at the design stage so approvals are built in rather than fixed late.",
      },
      {
        question: "Do you design only stalls or larger pavilions too?",
        answer:
          "Both, from single modular booths to multi-zone country or brand pavilions with meeting areas and hosted experiences.",
      },
    ],
  },
  "mice-experiences": {
    detail:
      "Meetings, incentives, conferences and exhibitions — one continuous experience. When travel, programme, venue and production are planned together, a multi-day corporate event feels like one coherent journey rather than a set of disconnected days.",
    process: [
      {
        title: "Programme architecture",
        text: "We map the business agenda and the experience around it — sessions, off-sites, dining, incentives and free time — with realistic transitions.",
      },
      {
        title: "Travel and stays",
        text: "Group arrivals, accommodation, transfers and visa or documentation timelines are coordinated into one schedule.",
      },
      {
        title: "Delegate journey",
        text: "Registration, signage, rooming lists, welcome kits and on-ground assistance are designed so delegates always know where to be next.",
      },
      {
        title: "Production control",
        text: "Every venue and session is brought under one technical and show-control plan, with a lead on each location.",
      },
      {
        title: "Continuous on-ground management",
        text: "Our team travels with the group, absorbs changes in real time and keeps the programme intact across all days.",
      },
    ],
    faq: [
      {
        question: "Do you manage international MICE programmes?",
        answer:
          "Yes. We coordinate destinations, local production partners, travel and delegate logistics, building on the studio's multi-city and international exposure.",
      },
      {
        question: "Can you handle a mix of business sessions and incentive travel?",
        answer:
          "That is the core of MICE — we balance the formal agenda with experiences and downtime so the programme serves both the company and the delegates.",
      },
      {
        question: "What happens if flights or schedules shift?",
        answer:
          "We hold flexible contingency in the programme and have on-ground leads who can re-sequence sessions and transport without disrupting the whole event.",
      },
    ],
  },
  "corporate-event-production": {
    detail:
      "The technical backbone — stage, sound, light, video and show control. We build the systems that carry a corporate programme safely and repeatably, so the message lands cleanly in the room and on camera.",
    process: [
      {
        title: "Technical brief",
        text: "We translate the agenda into audio, lighting, video and staging requirements, including presentation formats and broadcast needs.",
      },
      {
        title: "Venue survey and compliance",
        text: "Power, rigging, acoustics, load-in and fire norms are checked, and the plan is aligned with venue and statutory requirements.",
      },
      {
        title: "Systems design and build",
        text: "Stage, screens, sound, lighting and control positions are drawn, installed and tested with redundancy on critical paths.",
      },
      {
        title: "Rehearsals and cueing",
        text: "Speaker tests, slide playback, lighting states and transitions are run against the full show file before doors.",
      },
      {
        title: "Show calling",
        text: "One caller and a dedicated booth hold the run live, coordinating stage, AV and speakers to the minute.",
      },
    ],
    faq: [
      {
        question: "Do you work with our existing AV vendor or production house?",
        answer:
          "Yes. We can integrate with your appointed suppliers under one show-control plan, or produce the full technical scope ourselves.",
      },
      {
        question: "Can you support live streaming and recording?",
        answer:
          "Yes. Cameras, switching, audio feeds and streaming are designed into the technical plan from the start rather than added on the day.",
      },
      {
        question: "How do you handle multi-day conferences?",
        answer:
          "We keep a consistent booth crew and show file across days, with daily check-downs and re-tests between sessions.",
      },
    ],
  },

  // ── Annual Functions ───────────────────────────────────────────────────────
  "school-annual-functions": {
    detail:
      "Annual days built around children, stage discipline and proud families. We protect the joy of the occasion with a rehearsal structure and stage management that lets students perform with confidence.",
    process: [
      {
        title: "Programme design",
        text: "We shape a running order that balances performances, speeches and awards, with realistic item lengths for young performers.",
      },
      {
        title: "Rehearsal plan",
        text: "A staged rehearsal schedule builds technique, formation and cue confidence without overwhelming the school calendar.",
      },
      {
        title: "Costume, makeup and staging",
        text: "Costumes, formations, entry and exit cues and stage markings are planned so transitions are quick and children are never lost on stage.",
      },
      {
        title: "Sound, light and safety",
        text: "Audio levels, lighting states, floor safety and backstage supervision are set up around child-safety requirements.",
      },
      {
        title: "Show day",
        text: "A calm backstage team and one show caller keep the programme on time so families enjoy the day and teachers can simply watch.",
      },
    ],
    faq: [
      {
        question: "How do you keep rehearsals manageable for students?",
        answer:
          "We break the programme into focused blocks, set clear attendance milestones and rehearse transitions separately before full runs, so rehearsal time is used well.",
      },
      {
        question: "Do you work with the school's own music and dance teachers?",
        answer:
          "Yes. We coordinate with faculty throughout, supporting their material with staging, direction and technical production rather than overriding it.",
      },
      {
        question: "How do you handle very large student casts?",
        answer:
          "Through group formations, labelled backstage zones, assigned chaperones and rehearsed entry and exit routes.",
      },
    ],
  },
  "college-festivals": {
    detail:
      "Multi-day festivals with stages, artists, logistics and crowd flow. A good festival feels spontaneous to the crowd because the stages, permissions, safety and transitions were engineered well in advance.",
    process: [
      {
        title: "Festival format",
        text: "We map the days, stages, competitions, performances and footprints around the campus and the expected footfall.",
      },
      {
        title: "Stage and infrastructure",
        text: "Stage builds, sound, lighting, power, barricades and signage are planned across concurrent zones with shared load-in schedules.",
      },
      {
        title: "Artist and coordinator management",
        text: "Performers, judges and student leads are briefed on call times, riders, running orders and point-of-contact protocols.",
      },
      {
        title: "Crowd and safety plan",
        text: "Entry and exit routes, medical and security posts, and weather contingencies are agreed with the institution before the festival opens.",
      },
      {
        title: "Live festival control",
        text: "A central control point tracks every stage and resolves clashes, delays and crowd issues in real time across the event.",
      },
    ],
    faq: [
      {
        question: "Can you manage several stages running at once?",
        answer:
          "Yes. Each stage has its own crew and show file, coordinated through a central festival control so schedules, power and artist movements stay aligned.",
      },
      {
        question: "Do you coordinate with campus administration and security?",
        answer:
          "That is built into the planning stage — permissions, noise windows, access, safety and emergency plans are signed off with the institution ahead of time.",
      },
      {
        question: "How do you handle unpredictable student footfall?",
        answer:
          "We design flexible circulation, queue space and crowd barriers, and keep a control team monitoring density across zones throughout the day.",
      },
    ],
  },
  "annual-day": {
    detail:
      "An institution's year, distilled into one credible ceremony. We combine script, awards, performances and stage design into a programme that honours the institution's identity and keeps an audience of families and staff engaged.",
    process: [
      {
        title: "Institutional brief",
        text: "We understand the institution's ethos, the year's milestones and the tone it wants — formal, celebratory or a blend of both.",
      },
      {
        title: "Script and awards",
        text: "The welcome, annual report, citations, honours and closing are scripted into a coherent narrative with clear handovers.",
      },
      {
        title: "Performances and staging",
        text: "Items, stage design, lighting and audio are sequenced to support the ceremony rather than interrupt it.",
      },
      {
        title: "Guest and VIP management",
        text: "Chief guest protocol, seating, presentation cues and green room are planned and rehearsed.",
      },
      {
        title: "Ceremony control",
        text: "One show caller runs the full order of service on the day, keeping speakers, presenters and performers on cue.",
      },
    ],
    faq: [
      {
        question: "Can you incorporate our existing school or college traditions?",
        answer:
          "Yes. The ceremony is built around your customs, house structure, awards and protocols — we shape the production around them, not the reverse.",
      },
      {
        question: "How long does an annual day typically take to plan?",
        answer:
          "Eight to twelve weeks is comfortable for a full ceremony with performances and awards; we can work to shorter timelines when the script and venue are settled.",
      },
      {
        question: "Do you handle chief guest and dignitary protocol?",
        answer:
          "Yes, including invitations, arrival, seating, citation and stage handovers, coordinated with the institution's administration.",
      },
    ],
  },
  "stage-performances": {
    detail:
      "Performance direction drawn from three hundred-plus stages. Our foundation is performance — blocking, choreography, lighting, sound and cue control built with the discipline of someone who has lived on the stage.",
    process: [
      {
        title: "Concept and blocking",
        text: "We develop the performance idea and map movement, entrances, levels and stage pictures so the piece reads from every seat.",
      },
      {
        title: "Choreography and drills",
        text: "Sequences are taught, drilled and refined for precision, spacing and stamina, with rehearsal milestones set against the show date.",
      },
      {
        title: "Music and cue design",
        text: "Sound edits, lighting states, transitions and special cues are built alongside the choreography, not bolted on afterwards.",
      },
      {
        title: "Technical integration",
        text: "Full runs with costumes, lights and audio confirm that every cue lands cleanly in the actual venue.",
      },
      {
        title: "Performance direction",
        text: "On the day, direction from the floor and the booth keeps timing, energy and presentation sharp from the first entry to the final bow.",
      },
    ],
    faq: [
      {
        question: "Where does the '300+ stages' figure come from?",
        answer:
          "It reflects the founder's professional performance career — national television, awards shows and stages across India and abroad — brought into the studio's direction work.",
      },
      {
        question: "Do you direct non-dance performances too?",
        answer:
          "Yes. Blocking, cueing and stage direction apply to theatre-style pieces, skits, presentations and mixed programmes as well as dance.",
      },
      {
        question: "Can you direct a piece the institution has already choreographed?",
        answer:
          "Yes. We can refine blocking, formations, lighting and cue discipline around existing material while respecting the original choreography.",
      },
    ],
  },
  "choreography-dance": {
    detail:
      "Dance as storytelling — rehearsed, drilled and performed with precision. We build choreography that fits the dancers, the music and the moment, then rehearse it until the execution feels inevitable.",
    process: [
      {
        title: "Story and music",
        text: "We start with the theme, the musical edit and the cast, shaping a concept that plays to their strengths and the occasion.",
      },
      {
        title: "Choreography",
        text: "Movement is created section by section with formations, levels and transitions designed for the actual stage dimensions.",
      },
      {
        title: "Rehearsal schedule",
        text: "Structured sessions build technique, sync and stamina, with run-throughs and feedback milestones before the show.",
      },
      {
        title: "Costume and formation",
        text: "Costume choices are made with movement in mind, and formations are marked and confirmed on the rehearsal floor.",
      },
      {
        title: "Performance direction",
        text: "Lighting, sound and cue runs integrate the piece into the full show, with direction on the day to hold energy and precision.",
      },
    ],
    faq: [
      {
        question: "Do dancers need prior training?",
        answer:
          "Not necessarily. We design choreography to the cast's ability level — from first-time school groups to trained ensembles — and build confidence progressively.",
      },
      {
        question: "Can you create an original piece for our event?",
        answer:
          "Yes. Original choreography, music edits and costume direction can be developed around your theme, from a solo arrival to a large group production.",
      },
      {
        question: "How many rehearsals does a group piece need?",
        answer:
          "It depends on cast size, complexity and prior experience. We set a realistic rehearsal plan at the outset and confirm it with a full technical run before the event.",
      },
    ],
  },
  "cultural-programmes": {
    detail:
      "Programmes that carry culture, not just fill a running order. We curate music, dance and performance with a respect for form and a sense of narrative, so an evening feels composed rather than assembled.",
    process: [
      {
        title: "Cultural brief",
        text: "We identify the tradition, region or story the programme should honour and the audience it is being presented to.",
      },
      {
        title: "Curation",
        text: "Artists, troupes, repertoire and sequence are selected for authenticity and fit, with a narrative arc connecting the items.",
      },
      {
        title: "Artists and troupes",
        text: "We coordinate availability, contracts, riders, travel and rehearsal access, bridging language and logistics where needed.",
      },
      {
        title: "Music, narrative and staging",
        text: "Transitions, spoken links, lighting and sound are designed so the programme flows as one evening.",
      },
      {
        title: "Show direction",
        text: "Backstage coordination and a single show caller keep artists, cues and timing aligned through the performance.",
      },
    ],
    faq: [
      {
        question: "Can you curate regional or classical traditions?",
        answer:
          "Yes. We work with specialised artists and troupes and approach each form with the pacing, staging and protocol it deserves.",
      },
      {
        question: "Do you handle artists travelling from other cities?",
        answer:
          "Yes, including travel, accommodation, local hospitality, rehearsal scheduling and technical briefings.",
      },
      {
        question: "Can a cultural programme be combined with a formal ceremony?",
        answer:
          "Frequently. We sequence performances around speeches, awards and dining so each part has its own space in the evening.",
      },
    ],
  },
  "entertainment-artist-management": {
    detail:
      "The right artists, contracted, briefed and delivered on time. Artist management is logistics and judgement together — matching the act to the event, then protecting every detail from first contact to final cue.",
    process: [
      {
        title: "Requirement and fit",
        text: "We clarify the audience, format, budget and tone before shortlisting artists, so the recommendation is grounded in fit rather than availability alone.",
      },
      {
        title: "Outreach and contracting",
        text: "We negotiate scope, fees, deliverables, exclusions, payment terms and cancellation terms in writing.",
      },
      {
        title: "Logistics and riders",
        text: "Travel, stay, local transport, technical riders, green room and hospitality are coordinated and confirmed against the venue.",
      },
      {
        title: "Briefing and rehearsal",
        text: "Call times, set lengths, stage cues, sound checks and protocol are briefed to the artist's team ahead of the event.",
      },
      {
        title: "Show coordination",
        text: "On the day, a dedicated coordinator stays with the artist's team and the show caller to keep arrivals, cues and handovers seamless.",
      },
    ],
    faq: [
      {
        question: "Can you book a specific artist we have in mind?",
        answer:
          "Yes. We handle approach, negotiation, contracting and full logistics, and advise honestly on feasibility, availability and rider requirements.",
      },
      {
        question: "What is included in rider management?",
        answer:
          "Technical and hospitality requirements — sound, lighting, backstage, refreshments and access — checked against what the venue can provide and resolved before arrival.",
      },
      {
        question: "How do you protect against a late cancellation?",
        answer:
          "Through clear written terms, confirmed backups where appropriate, and contingency built into the running order.",
      },
    ],
  },
  "technical-production": {
    detail:
      "Rigging, sound, light, video and control — safe, rehearsed, repeatable. We run the back-of-house discipline that makes a large programme look effortless from the audience side.",
    process: [
      {
        title: "Site and safety assessment",
        text: "We survey load-bearing points, power supply, access and venue regulations, and document the rigging and electrical plan before load-in.",
      },
      {
        title: "Systems planning",
        text: "Sound, lighting, LED and video systems are specified to the room size and programme, with backups on every critical path.",
      },
      {
        title: "Build and check-down",
        text: "Rigging, power and systems are installed, inspected and tested to a signed-off checklist before rehearsals begin.",
      },
      {
        title: "Technical rehearsals",
        text: "Cues, focus, EQ, playback and show files are run with performers and presenters until the sequence is reliable.",
      },
      {
        title: "Back-of-house command",
        text: "A single back-of-house lead controls the booth, floor and safety through the show and manages the strike afterwards.",
      },
    ],
    faq: [
      {
        question: "How do you approach rigging and electrical safety?",
        answer:
          "Every rig and power distribution plan is calculated, documented and checked against venue and statutory norms before it is energised or loaded.",
      },
      {
        question: "Can you produce in venues with limited infrastructure?",
        answer:
          "Yes. We plan temporary power, structural rigs and acoustic treatment where the space needs it, working within the venue's permissions.",
      },
      {
        question: "Do you provide a single technical lead on site?",
        answer:
          "Yes. One back-of-house lead is accountable for the technical plan, crew and safety, working directly with the show caller.",
      },
    ],
  },
};
