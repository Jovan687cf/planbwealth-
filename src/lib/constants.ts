export const EVENT = {
  name: "Plan B Wealth Summit",
  host: "Wealthy Expat",
  tagline: "Three days. Twenty people. One complete strategy.",
  date: "May 20-23, 2026",
  startDate: new Date("2026-05-20T00:00:00+02:00"),
  location: "Zurich, Switzerland",
  price: "$25,000",
  spots: 20,
  email: "info@planbwealth.com",
};

export const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Tracks", href: "#tracks" },
  { label: "Details", href: "#details" },
  { label: "FAQ", href: "#faq" },
];

/* Unsplash/Pexels placeholder images — replace with real event photos */
export const IMAGES = {
  heroBg:
    "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1920&q=80",
  heroSpeaker:
    "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=800&q=80",
  tracks: {
    citizenship: "https://picsum.photos/seed/citizenship/800/520",
    assetProtection: "https://picsum.photos/seed/legal/800/520",
    banking: "https://picsum.photos/seed/banking/800/520",
    realEstate: "https://picsum.photos/seed/realestate/800/520",
    portfolio: "https://picsum.photos/seed/portfolio/800/520",
  },
  ctaMid:
    "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1920&q=80",
  ctaFooter:
    "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1920&q=80",
  zurich:
    "https://images.unsplash.com/photo-1515488764276-beab7607c1e6?w=2560&q=95",
  exclusivity:
    "https://images.unsplash.com/photo-1497366216548-37526070297c?w=1920&q=80",
};

export const TRACK_IMAGE_KEYS = [
  "citizenship",
  "assetProtection",
  "banking",
  "realEstate",
  "portfolio",
] as const;

export const FEATURES = [
  {
    icon: "Users" as const,
    title: "Intimate by Design",
    description:
      "Only 20 attendees. Every session is a conversation, not a lecture. Your questions get answered. Your situation gets addressed.",
  },
  {
    icon: "GraduationCap" as const,
    title: "Expert-Led. Not Guru-Led.",
    description:
      "Sessions run by practicing attorneys, bankers, and strategists. Not influencers selling a lifestyle.",
  },
  {
    icon: "Shield" as const,
    title: "Built for HNW Individuals",
    description:
      "The $25,000 price ensures every person in the room is serious, resourced, and ready to act. The room is the network.",
  },
  {
    icon: "Target" as const,
    title: "Actionable. Not Inspirational.",
    description:
      "You leave with a documented Plan B roadmap. Specific next steps for citizenship, banking, structures, and investments.",
  },
];

export const TRACKS = [
  {
    icon: "Globe" as const,
    title: "Citizenship by Investment",
    description:
      "Second citizenship and residency programs. Which jurisdictions fit your profile, timeline, and budget. How to navigate the application process without costly missteps.",
  },
  {
    icon: "Shield" as const,
    title: "Asset Protection and Offshore Structures",
    description:
      "Legal entities, trusts, and jurisdictions that protect what you have built. Compliant strategies for asset shielding, estate planning, and multi-generational wealth transfer.",
  },
  {
    icon: "Landmark" as const,
    title: "International Banking and Finance",
    description:
      "Opening and managing offshore accounts. Multi-currency strategies. Navigating CRS, FATCA, and compliance requirements. Working with private banks that understand HNW clients.",
  },
  {
    icon: "Building2" as const,
    title: "Global Real Estate",
    description:
      "Strategic international property investments. Residency-linked real estate opportunities. Markets with strong fundamentals. Due diligence frameworks for cross-border transactions.",
  },
  {
    icon: "BarChart3" as const,
    title: "Portfolio and Life Design",
    description:
      "Restructuring your portfolio for geographic diversification. Tax-efficient investment vehicles across jurisdictions. Designing a lifestyle that aligns with your financial architecture.",
  },
];

export const EVENT_DETAILS = [
  {
    icon: "Calendar" as const,
    label: "Dates",
    content: "May 20-23, 2026. Arrival day, three full days of sessions.",
  },
  {
    icon: "MapPin" as const,
    label: "Location",
    content:
      "Zurich, Switzerland. Private venue in the financial heart of Europe.",
  },
  {
    icon: "Presentation" as const,
    label: "Format",
    content:
      "Intimate forum. Expert-led sessions. Small-group workshops. Structured networking. No expo. No vendor booths.",
  },
  {
    icon: "Crown" as const,
    label: "Audience",
    content:
      "Limited to 20 high-net-worth individuals. Application required.",
  },
  {
    icon: "Clock" as const,
    label: "Schedule",
    content:
      "Full-day programming with structured breaks. Evening networking dinners.",
  },
  {
    icon: "Tag" as const,
    label: "Investment",
    content:
      "$25,000 per attendee. Includes all sessions, materials, meals, and networking events.",
  },
];

export const DIFFERENTIATORS = [
  {
    title: "20 People. Not 200.",
    description:
      "Large conferences are designed for speakers. This forum is designed for you. Every session allows for direct interaction, personal questions, and tailored advice.",
  },
  {
    title: "Comprehensive. Not Piecemeal.",
    description:
      "An immigration lawyer covers citizenship. A banker covers offshore. A real estate specialist covers global property. But only here do all five pillars come together in one coherent strategy.",
  },
  {
    title: "Practitioners. Not Salespeople.",
    description:
      "Our speakers are not here to sell you their services. They are here to give you the knowledge and frameworks to make informed decisions.",
  },
  {
    title: "The Price Is the Filter.",
    description:
      "$25,000 ensures that everyone in the room has skin in the game. No tire-kickers. No dreamers. Serious individuals ready to build and execute a Plan B.",
  },
  {
    title: "You Leave with a Plan. Not a Feeling.",
    description:
      "Motivational events send you home inspired. We send you home with a documented strategy, specific action items, and direct access to the experts who can help you execute.",
  },
  {
    title: "Discretion. Not Disclosure.",
    description:
      "What happens in Zurich stays in the room. A private forum for those who value confidentiality—no public recordings or social media sharing.",
  },
  {
    title: "Support. Not Abandonment.",
    description:
      "Post-event resource package and access to guidance. Not a one-time seminar. We help you execute your Plan B long after you leave Zurich.",
  },
  {
    title: "Zurich. Not a Generic Venue.",
    description:
      "The financial heart of Europe. Politically neutral, stable, and built for serious wealth. The setting matches the substance of what you are here to accomplish.",
  },
];

export const FAQ_ITEMS = [
  {
    question: "Who is this summit for?",
    answer:
      "High-net-worth individuals, investors, entrepreneurs, and families with significant assets who want to build or strengthen their international Plan B. If you have the resources to act and the urgency to start, this event was built for you.",
  },
  {
    question: "Why does it cost $25,000?",
    answer:
      "Two reasons. First, the content: three days of direct access to expert practitioners across five critical domains. Individually, consulting these experts would cost significantly more. Second, the filter: the price ensures every attendee is serious, committed, and ready to act. The quality of the room is the product.",
    defaultOpen: true,
  },
  {
    question: "What is included in the $25,000?",
    answer:
      "All sessions and workshops across five learning tracks. All materials and resources. Meals during the event. Evening networking dinners. Post-event resource package. Travel and accommodation are not included.",
  },
  {
    question: "Will speakers try to sell me their services?",
    answer:
      "No. Speakers are contracted to educate, not to pitch. The Plan B Wealth Summit has a strict no-selling policy during sessions. There are no sales presentations, no upsells, and no vendor booths.",
  },
  {
    question: "Why Zurich?",
    answer:
      "Zurich is the global center of private banking and wealth management. Politically neutral, financially stable, geographically central. The setting reinforces the substance of what you are here to do.",
  },
  {
    question: "What if I cannot attend all three days?",
    answer:
      "The summit is designed as a cohesive three-day experience. Each track builds on previous sessions. We recommend attending all three days. If a scheduling conflict arises after acceptance, contact us to discuss options.",
  },
  {
    question: "Is there a refund policy?",
    answer:
      "Full refund if requested more than 30 days before the event. Within 30 days, your spot may be transferred to another qualified individual. Contact info@planbwealth.com for details.",
  },
  {
    question: "How do I know this is legitimate?",
    answer:
      "Fair question in an industry full of noise. We publish our speakers' full credentials. We host the event at a named venue in Zurich. We offer transparent refund terms. And we are happy to get on a call. Reach us at info@planbwealth.com.",
  },
];
