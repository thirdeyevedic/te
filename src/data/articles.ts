/**
 * JOURNAL ARTICLES — studio-authored editorial notes, one per track.
 *
 * Each article answers a single question a client genuinely asks, grounded in
 * ritual and production practice (src/data/founder.ts, approved production note).
 * No named delivered events, client quotes or invented proof.
 */

export interface ArticleSection {
  heading: string;
  paragraphs: string[];
}

export interface Article {
  slug: string;
  track: string;
  title: string;
  dek: string;
  readTime: string;
  heroImage: string;
  heroAlt: string;
  sections: ArticleSection[];
  faq: { question: string; answer: string }[];
  related: { label: string; href: string; note: string }[];
}

export const articles: Article[] = [
  {
    slug: "what-a-vedic-wedding-asks-of-a-venue",
    track: "Field Notes",
    title: "What a Vedic wedding actually asks of a venue",
    dek: "A sacred ceremony has different requirements from a celebration. Here is what we check before a mandapa is ever designed.",
    readTime: "4 min read",
    heroImage: "/images/vedic/pure-hero.jpg",
    heroAlt: "Vedic wedding ceremony setting — illustrative imagery",
    sections: [
      {
        heading: "Start with the ritual, not the floor plan",
        paragraphs: [
          "A Vedic wedding is built around the sanskar — the sacred act of union — rather than around a stage. The sequence of rituals, the muhurat, the priest's requirements and the family's customs come first. Everything else, from seating to sound, is arranged in service of that sequence.",
          "That order matters. When a venue is chosen for its décor potential before its ritual suitability is tested, compromises surface late: a fire placement that cannot be permitted, a processional route that cuts across guest seating, or an acoustic that fights the mantras.",
        ],
      },
      {
        heading: "Fire, orientation and open air",
        paragraphs: [
          "Agni is central to the ceremony, and its placement shapes the entire mandapa. We check open-flame permissions, wind, shelter, surface and egress before drawing the structure. The mandapa is then oriented to the ritual and the light, so the fire and the sunrise or dusk work together rather than against each other.",
          "At a destination, this also means working with local venue rules and priests from the outset. Permissions are not a formality to be discovered in the final week — they are part of the design brief.",
        ],
      },
      {
        heading: "Purity as an operational decision",
        paragraphs: [
          "A purity promise — no alcohol, no non-vegetarian food, a Satvik kitchen — is easy to state and demanding to deliver. It affects the kitchen plan, vendor contracts, service staff briefing and the guest experience across every day of the celebration, not just the ceremony hours.",
          "We treat it as a production discipline: clear specifications, a dedicated kitchen setup, and a brief that every hospitality partner signs off on before the event.",
        ],
      },
      {
        heading: "Dining, seating and the guest journey",
        paragraphs: [
          "Traditional dining formats — tamra patra, banana leaf, seasonal Satvik or Jain options — each carry their own service rhythm and space needs. We plan the guest journey from arrival to prasad so the celebration feels unhurried and the rituals are never interrupted by logistics.",
          "The result is a venue that feels composed without appearing over-produced: the place, the ritual and the people held in one clear order.",
        ],
      },
    ],
    faq: [
      {
        question: "Can a Vedic ceremony be held at a non-Indian destination?",
        answer:
          "Yes. We coordinate priests, ritual materials, fire permissions, mandapa construction and Satvik catering with local teams, adapting the staging to the venue while keeping the integrity of the sanskar.",
      },
      {
        question: "How far in advance should ritual and venue planning begin?",
        answer:
          "Six to twelve months is comfortable for a multi-day Vedic celebration, particularly at a destination where permissions, travel and specialist vendors are involved.",
      },
    ],
    related: [
      { label: "Vedic Weddings", href: "/weddings/vedic/", note: "Field Notes" },
      { label: "Destination Weddings", href: "/weddings/destination/", note: "Weddings" },
      { label: "Wedding Décor & Design", href: "/weddings/decor-design/", note: "Weddings" },
    ],
  },
  {
    slug: "what-a-show-caller-actually-does",
    track: "Behind the Floor",
    title: "What a show caller actually does, and why one person holds the run",
    dek: "The most important role on event day is the one the audience never sees. A note on cue control and why it keeps a room effortless.",
    readTime: "4 min read",
    heroImage: "/images/production/index-hero.jpg",
    heroAlt: "Event production stage and lighting — illustrative imagery",
    sections: [
      {
        heading: "What the guest sees is not what makes it work",
        paragraphs: [
          "When an evening runs smoothly, the audience notices the moment — the entrance, the reveal, the speech that lands on time. What they do not see is the chain of decisions that made those moments arrive cleanly: a floor plan signed off, a rig checked before doors, artists briefed on their cues.",
          "Without a single timing authority, every department optimises for itself. Sound waits on lighting, lighting waits on a host, the host waits on a guest who was never told where to stand. Small delays compound into a visible loss of rhythm.",
        ],
      },
      {
        heading: "One show file, one authority",
        paragraphs: [
          "Before the event, we build a single run of show that lists every cue in order — music, light, microphones, video, entrances, transitions and handovers. Every department works from that same document, and technical rehearsals confirm it against the actual room.",
          "On the day, the show caller is the person who calls those cues. They are the one voice to the booth, the stage manager, the hosts and the artists. If something shifts, the show file is adjusted in one place and everyone is brought with it.",
        ],
      },
      {
        heading: "Judgement under pressure",
        paragraphs: [
          "A show caller is not simply reading a list. They read the room: when to hold a beat for applause, when to tighten a transition, when a speaker has run long and the next segment needs to be shortened without anyone feeling rushed.",
          "That judgement comes from stage discipline — the founder's 300+ performances and 1000+ stage performances across television, awards and live events — applied to the command headset rather than the spotlight.",
        ],
      },
      {
        heading: "Why it protects the client",
        paragraphs: [
          "With one person holding the run, the host family or the event team is not pulled into managing timing on the day. They can receive guests, take their seats and be present in the occasion, knowing that the floor, the booth and the programme are in steady hands.",
        ],
      },
    ],
    faq: [
      {
        question: "Does a show caller replace our event manager?",
        answer:
          "No. The show caller owns the timing and cues of the programme; the event manager or host team owns the wider guest and client relationship. We work as one coordination unit.",
      },
      {
        question: "When is the run of show locked?",
        answer:
          "A working version is agreed well ahead of the event, then verified in technical rehearsals. Late changes are absorbed through one updated show file so no department is left working from an old version.",
      },
    ],
    related: [
      { label: "Wedding Production & Execution", href: "/weddings/production-execution/", note: "Weddings" },
      { label: "Corporate Event Production", href: "/corporate-events/corporate-event-production/", note: "Corporate Events" },
      { label: "Technical Production & Execution", href: "/annual-functions/technical-production/", note: "Annual Functions" },
    ],
  },
  {
    slug: "how-to-frame-an-award-ceremony-with-gravity",
    track: "Points of View",
    title: "How to frame an award ceremony with gravity",
    dek: "Recognition feels earned when the ceremony is paced with discipline. A note on scripting, reveals and the restraint a credible stage demands.",
    readTime: "4 min read",
    heroImage: "/images/ip/awards-hero.jpg",
    heroAlt: "Award ceremony stage lighting — illustrative imagery",
    sections: [
      {
        heading: "Gravity is built, not declared",
        paragraphs: [
          "An award ceremony earns its weight through proportion: how the categories are framed, how citations are written, how long each reveal takes, and how the room is guided between honours. A showy stage cannot compensate for a script that rushes recognition or a running order that loses momentum.",
          "We begin with the purpose of the awards — what the institution or industry is recognising, and why it matters — then build the ceremony architecture around that answer.",
        ],
      },
      {
        heading: "Script, reveal rhythm and the space between",
        paragraphs: [
          "A credible ceremony has a rhythm. Each category needs a clear introduction, a citation that gives the recipient context, a reveal that gives the room a moment to register the honour, and a clean handover to the next segment. The pauses are as deliberate as the cues.",
          "Host scripts, voiceovers and on-screen content are written against the final list of recipients and rehearsed with the presenters, so names, pronunciations and stage positions are never improvised live.",
        ],
      },
      {
        heading: "Stage discipline and guest protocol",
        paragraphs: [
          "Lighting, sound and staging are designed so each presentation reads clearly both in the room and on camera. Presenter movement, green room, seating and award handovers are choreographed to avoid the awkward gaps that break an evening's composure.",
          "Where a chief guest or dignitary is involved, protocol is agreed with the institution and rehearsed into the same show file.",
        ],
      },
      {
        heading: "One caller to hold the line",
        paragraphs: [
          "On the night, a single show caller holds the rhythm — calling presenters, cues and transitions while reading the room's energy. It is that steady hand that lets an awards evening feel formal without feeling stiff, and celebratory without losing its gravity.",
        ],
      },
    ],
    faq: [
      {
        question: "How do you keep a long awards night engaging?",
        answer:
          "Through disciplined scripting, varied presentation formats, well-placed interludes and precise cue timing — so the evening builds rather than repeats the same pattern.",
      },
      {
        question: "Can you accommodate late changes to recipients or order?",
        answer:
          "Yes. Show files, slides and cue sheets are structured so late updates to names, citations or sequence can be made cleanly before doors open.",
      },
    ],
    related: [
      { label: "Award Ceremonies", href: "/corporate-events/award-ceremonies/", note: "Corporate Events" },
      { label: "Annual Day Celebrations", href: "/annual-functions/annual-day/", note: "Annual Functions" },
      { label: "Awards & Gala", href: "/ip-events/awards/", note: "IP Events" },
    ],
  },
];
