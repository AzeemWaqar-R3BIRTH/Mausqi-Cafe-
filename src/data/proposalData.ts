export type ServiceCategory =
  | 'all'
  | 'demand'
  | 'content'
  | 'discovery'
  | 'conversion';

export interface GrowthStation {
  id: string;
  index: string;
  name: string;
  shortLabel: string;
  category: Exclude<ServiceCategory, 'all'>;
  categoryLabel: string;
  problemSolved: string;
  executionStrategy: string;
  monthlyActivities: string[];
  commercialContribution: string;
  kpis: string[];
  angleDeg: number;
  ring: 'inner' | 'outer';
}

export interface CompetitorProfile {
  name: string;
  area: string;
  category: string;
  positioning: string;
  competitiveAdvantage: string;
  marketOpportunity: string;
  rexCounterStrategy: string;
}

export interface ServiceAllocation {
  id: string;
  index: string;
  name: string;
  sharePercent: number;
  deliverableSummary: string;
}

export interface OptionalAddOn {
  id: string;
  title: string;
  cadence: string;
  pricePkr: number;
  description: string;
  recommendedFor: string;
}

export interface BookingFormValues {
  name: string;
  role: string;
  phone: string;
  preferredSlot: string;
  notes: string;
}

export const AGENCY_INFO = {
  name: 'Rex Media',
  website: 'https://www.rexmedia.ae',
  email: 'contact@rexmedia.ae',
  phoneDisplay: '+92 310 2908090',
  phoneRaw: '+923102908090',
  whatsappUrl: 'https://wa.me/923102908090',
  phoneLink: 'tel:+923102908090',
  instagramHandle: '@rexmedia.ae',
  instagramUrl: 'https://www.instagram.com/rexmedia.ae/',
} as const;

export const CLIENT_PROFILE = {
  name: 'Mausqi Café',
  handle: '@mausqicafe',
  instagramUrl: 'https://www.instagram.com/mausqicafe/',
  industry: 'Hospitality & Specialty Dining',
  niche: 'Art-Led Late-Night Café, Coffee, Dining & Shisha Lounge',
  city: 'Karachi',
  country: 'Pakistan',
  neighbourhood: 'Zulfiqar & Al Murtaza Commercial Area, DHA Phase 8',
  address:
    'Shop No. 1, Building No. 3, 8-C, Zulfiqar Street 1, Zulfiqar & Al Murtaza Commercial Area, DHA Phase 8, Karachi',
  operatingHours: '3:00 PM – 4:00 AM Daily',
  launchWindow: 'Launched Mid-December 2026',
  businessModel: 'B2C Dine-In, Late-Night Social Lounge & Emerging Local Delivery',
  offerings: [
    'Specialty Coffee & Ceremonial Matcha',
    'Burgers, Sandwiches & Pizzas',
    'Main Course Pastas & Steaks',
    'Rotating Bakery & Mocktails',
    'Artisan Shisha & Late-Night Conversations',
  ],
  targetAudience:
    'DHA Phase 8 & Clifton/Defence residents, university & creative circles, late-night dining groups, remote afternoon coffee drinkers, and post-dinner dessert/shisha seekers.',
  proposalSubdomain: 'mausqi.rexmedia.ae',
  engagementDuration: '3-Month Initial Growth Sprint (90 Days)',
  currency: 'PKR',
  monthlyRetainerPkr: 240000,
  recommendedAdSpendMinPkr: 90000,
  recommendedAdSpendMaxPkr: 150000,
} as const;

export function resolvePublicAsset(assetPath: string, baseOverride?: string): string {
  const envBase =
    typeof import.meta !== 'undefined' &&
    (import.meta as unknown as { env?: { BASE_URL?: string } }).env?.BASE_URL
      ? (import.meta as unknown as { env: { BASE_URL: string } }).env.BASE_URL
      : '/';
  const base = baseOverride ?? envBase;
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  return `${normalizedBase}${assetPath.replace(/^\/+/, '')}`;
}

export const PROPOSAL_IMAGES = {
  heroEspresso: resolvePublicAsset('src/assets/images/mausqi_hero_espresso_1798547344852.jpg'),
  culinarySpread: resolvePublicAsset('src/assets/images/mausqi_culinary_spread_1798547346960.jpg'),
  productionReel: resolvePublicAsset('src/assets/images/mausqi_production_reel_1798547347145.jpg'),
  brandMoodboard: resolvePublicAsset('src/assets/images/mausqi_brand_moodboard_1798547346926.jpg'),
} as const;

export const CHAPTER_ONE_CONTRAST = {
  consequencesOfInaction: [
    {
      title: 'Lost After-Dark Footfall on Zulfiqar Street',
      detail:
        'Without visible late-night social proof, DHA Phase 8 traffic after 10 PM defaults to established strip landmarks along Main Zulfiqar Avenue and Al Murtaza Lane 2.',
    },
    {
      title: 'Undefined Menu Hero Anchor',
      detail:
        'Offering coffee, matcha, steaks, pastas, bakery, and shisha without clear visual hierarchy risks diluting brand recall—guests remember everything vaguely rather than one signature ritual.',
    },
    {
      title: 'Low-Intent Google Maps Discovery',
      detail:
        'As a newly launched venue, unoptimised Google Business Profile categories, sparse photography, and missing review loops forfeit high-intent "late night café Phase 8" searches.',
    },
    {
      title: 'One-Time Curiosity Visits Without Retention',
      detail:
        'Early opening buzz brings trial tables once; without community nights, WhatsApp table links, and afternoon-to-midnight storytelling, repeat weekly habits never compound.',
    },
  ],
  immediateGains: [
    {
      title: 'Signature Dual-Daypart Positioning',
      detail:
        'Separate afternoon calm (3 PM – 7 PM specialty coffee, matcha, bakery) from nocturnal energy (9 PM – 4 AM mains, mocktails, art & shisha) so every hour has a reason to visit.',
    },
    {
      title: 'Cinematic Oxblood & Gold Feed Identity',
      detail:
        'Translate Mausqi Café’s distinctive Mughal arch, steam motif, and deep oxblood palette into unmistakable editorial reels and food photography that stand apart on Karachi feeds.',
    },
    {
      title: 'Hyperlocal Phase 8 Search & Maps Ownership',
      detail:
        'Structure Google Business Profile, location tags, and review capture at the table so Mausqi ranks reliably for Phase 8 coffee, late-night dining, and group hangouts.',
    },
    {
      title: 'Direct Table & Group Booking Funnel',
      detail:
        'Pair Instagram Bio links and WhatsApp reservation quick-replies with geo-fenced Meta ads within 5 km of DHA Phase 8 to turn scrolling into seated covers.',
    },
  ],
} as const;

export const AUDIT_STRENGTHS = [
  {
    title: 'Distinctive Brand Mark & Palette',
    evidence: 'Official @mausqicafe identity',
    detail:
      'The Mughal ogee arch, rising steam ribbon, flared serif wordmark, and deep oxblood-ivory-caramel palette immediately signal heritage warmth and evening intimacy—far stronger than generic minimalist black-and-white cafés.',
  },
  {
    title: 'Strategic 3:00 PM – 4:00 AM Operating Window',
    evidence: 'Verified listing hours',
    detail:
      'Staying open until 4:00 AM captures Karachi’s peak post-dinner, weekend, and late-night conversation economy—an 8-hour nocturnal window many specialty espresso bars close too early to monetise.',
  },
  {
    title: 'Art-Filled Physical Experience & Multi-Category Menu',
    evidence: 'Published venue positioning & menu mix',
    detail:
      'Combining an art-led interior with starters, burgers, pastas, steaks, rotating bakery, matcha, mocktails, and shisha allows higher average table spend per visit than coffee-only competitors.',
  },
  {
    title: 'Prime DHA Phase 8 Commercial Catchment',
    evidence: 'Zulfiqar Street 1, 8-C Commercial',
    detail:
      'Positioned inside Zulfiqar & Al Murtaza Commercial Area—Karachi’s fastest-growing dining corridor—with natural spillover from Phase 6, Phase 7, and Creek Vista residential zones.',
  },
] as const;

export const AUDIT_OPPORTUNITIES = [
  {
    title: 'Early-Stage Digital Footprint & Social Depth',
    status: 'Verified Launch-Stage Gap',
    detail:
      'Launched in mid-December 2026, @mausqicafe is still building its foundational archive of dishes, interiors, shisha pairings, and guest atmosphere—meaning prospective diners evaluating the venue online lack visual reassurance before driving to Zulfiqar Street 1.',
  },
  {
    title: 'Absence of Dedicated Web Menu & Reservation Flow',
    status: 'Requires Confirmation / Build Opportunity',
    detail:
      'Early diners currently rely on third-party directory snippets rather than an official Mausqi landing hub with scannable menu highlights, Google Maps pin, and one-tap WhatsApp table reservations.',
  },
  {
    title: 'Local Search, Reviews & AI Discovery Foundations',
    status: 'Verified Launch-Stage Gap',
    detail:
      'New hospitality venues must intentionally seed Google Maps reviews, menu keywords ("matcha", "late night shisha DHA Phase 8", "steaks"), and structured listings so Google and AI assistants recommend Mausqi alongside older neighbours.',
  },
  {
    title: 'Daypart & Hero Product Storytelling',
    status: 'Strategic Opportunity',
    detail:
      'With a wide menu spanning coffee to steaks and shisha, creative communication needs structured hero pillars—elevating 3–4 signature dishes and drinks into shareable visual signatures guests order by name.',
  },
] as const;

export const COMPETITORS: CompetitorProfile[] = [
  {
    name: 'Mondo Coffee Bar',
    area: 'Main Zulfiqar Avenue, DHA Phase 8',
    category: 'High-Volume Specialty Coffee Strip Anchor',
    positioning:
      'Accessible, trend-forward iced coffee and frappe destination positioned prominently on Main Zulfiqar Avenue with late-night takeaway and group appeal.',
    competitiveAdvantage:
      'Strong avenue visibility, memorable signature sweet drinks (pistachio & lotus lattes), and established social momentum among younger DHA crowds.',
    marketOpportunity:
      'High-turnover grab-and-go energy leaves less room for unhurried sit-down dinners, art atmosphere, or prolonged shisha & conversation nights.',
    rexCounterStrategy:
      'Position Mausqi as the intimate late-night "sit, dine, and linger" sanctuary just off the main bustle—pairing visual matcha/espresso pours with full-course steaks, pastas, and evening lounge craft.',
  },
  {
    name: 'The Café Nook',
    area: '15th Street, Lane 2, Al Murtaza Commercial',
    category: '24/7 Casual Hangout & Games Café',
    positioning:
      'Known as "the café that never sleeps," combining 24/7 access, board games, gaming corners, and comfort staples like parathas and maska buns.',
    competitiveAdvantage:
      'Clear 24/7 utility hook and nostalgic comfort identity that drives spontaneous late-night group sessions without requiring aesthetic dress-up.',
    marketOpportunity:
      'Utility-focused casual vibe creates whitespace for an elevated, curated, art-driven hospitality experience suited for date nights, creative meetups, and refined dining.',
    rexCounterStrategy:
      'Own the "elevated nocturnal third place" narrative—showcasing warm candlelight, curated playlists (echoing the Mausqi name), gourmet plating, and hosted acoustic/art evenings.',
  },
  {
    name: "Sou'l Coffee",
    area: '7 Commercial Zulfiqar Avenue, DHA Phase 8',
    category: 'Community-Led Specialty Coffee Bar',
    positioning:
      'Quality-focused coffee brand activating local audiences through hands-on art, block-printing, and creative community workshops.',
    competitiveAdvantage:
      'Authentic grassroots community loyalty and cultural credibility beyond beverages alone.',
    marketOpportunity:
      'Primarily coffee-and-daytime workshop focused, without Mausqi’s full late-night kitchen, steak/pasta dinner menu, or 4 AM shisha lounge footprint.',
    rexCounterStrategy:
      'Launch curated "Mausqi Evenings"—pairing Mausqi’s art-filled walls with supper-club tastings, vinyl/acoustic sessions, and late-night creative gatherings.',
  },
  {
    name: 'Coffee Den',
    area: 'Plot 68-C, Main Street 4, Zulfiqar Commercial',
    category: 'Neighborhood Cozy Brew Spot',
    positioning:
      'Calm, cozy specialty brew spot favoured by neighbourhood regulars seeking focused coffee quality and friendly service.',
    competitiveAdvantage:
      'Warm hospitality reputation and low-friction daily coffee habit among nearby Phase 8 residents.',
    marketOpportunity:
      'Quieter neighbourhood positioning lacks broad culinary range and nocturnal social energy.',
    rexCounterStrategy:
      'Capture the afternoon remote-worker & resident crowd (3 PM – 7 PM) with rotating bakery + matcha pairings, then seamlessly transition feeds into late-night dining energy.',
  },
  {
    name: "Auntie Munaver's & Ella's",
    area: 'Al Murtaza & Zulfiqar Commercial, DHA Phase 8',
    category: 'Artisanal Desserts & Boutique Café Peers',
    positioning:
      'Aesthetic dessert and boutique café destinations anchored by hero sweets (Tres Leches, mousse cakes) and refined afternoon-evening presentation.',
    competitiveAdvantage:
      'Instant visual craving triggers and celebratory dessert gifting / dine-in impulse.',
    marketOpportunity:
      'Dessert-first or daytime-skewed menus don’t hold a table from 9 PM to 3 AM for savoury mains, mocktails, and shisha.',
    rexCounterStrategy:
      'Turn Mausqi’s rotating bakery items and signature desserts into the finishing ritual of a full evening—filmed with dramatic macro dessert & pour reels.',
  },
];

export const UNFAIR_ADVANTAGES = [
  {
    index: '01',
    title: 'The "Mauseeqi" Sensory Identity',
    summary:
      'No competitor on Zulfiqar Street owns the intersection of rhythm, art walls, culinary craft, and deep oxblood warmth. Mausqi can feel like a curated nocturnal salon rather than a generic glass-and-concrete coffee box.',
  },
  {
    index: '02',
    title: 'Full-Basket Table Economics (3 PM – 4 AM)',
    summary:
      'Because guests can pair ceremonial matcha or mocktails with steaks, burgers, pastas, bakery, and shisha, every incremental seated table yields multiple revenue touchpoints across 13 daily operating hours.',
  },
  {
    index: '03',
    title: 'First-Mover Brand Equity in a Growing Strip',
    summary:
      'Establishing sharp visual, local-SEO, and creator authority within the first 90 days post-launch cements Mausqi Café as a Phase 8 staple before new entrants crowd Zulfiqar Street 1.',
  },
] as const;

export const GROWTH_STATIONS: GrowthStation[] = [
  {
    id: 'brand-positioning',
    index: '01',
    name: 'Brand Narrative & Menu Positioning',
    shortLabel: 'Brand Narrative',
    category: 'demand',
    categoryLabel: 'Demand & Awareness',
    problemSolved:
      'Prevents Mausqi’s diverse menu (coffee, steaks, bakery, shisha) from feeling unfocused by organising the brand around two clear rituals: Afternoon Craft and Nocturnal Lounge.',
    executionStrategy:
      'Define Mausqi’s visual tone, oxblood-and-ivory grid rules, hero dish hierarchy, and signature hospitality vocabulary ("Conversations After Dusk").',
    monthlyActivities: [
      'Monthly campaign theme & hero dish/drink spotlight calendar',
      'Menu storytelling copywriting for Reels, captions, and highlights',
      'Brand consistency QA across story templates, signage & digital touchpoints',
    ],
    commercialContribution:
      'Builds instant brand recall in DHA Phase 8 so guests choose Mausqi intentionally rather than stumbling in by chance.',
    kpis: ['Profile-to-Map Tap Rate', 'Branded Search Volume', 'Hero Dish Order Mix'],
    angleDeg: -90,
    ring: 'inner',
  },
  {
    id: 'content-production',
    index: '02',
    name: 'On-Site Culinary & Atmosphere Production',
    shortLabel: 'Studio Production',
    category: 'content',
    categoryLabel: 'Content & Creative',
    problemSolved:
      'Eliminates reliance on phone snapshots or stock aesthetics that fail to convey the warmth of Mausqi’s art walls, plating, and late-night ambience.',
    executionStrategy:
      'Conduct structured monthly on-site shoots inside Mausqi Café using cinema lighting—capturing dusk-to-night mood, slow-motion pours, sizzling mains, and guest energy.',
    monthlyActivities: [
      '2 dedicated on-site production sessions per month (afternoon + late-night lighting)',
      '8–10 vertical 4K Reels (matcha pours, steak sizzle, bakery reveals, shisha ambience)',
      '25+ colour-graded editorial stills for feed carousels, ads, and Google Maps',
    ],
    commercialContribution:
      'Creates sensory craving before a diner leaves home—directly lifting save, share, and weekend table inquiry rates.',
    kpis: ['Reel Watch-Through Rate', 'Post Saves & Shares', 'Creative CTR on Ads'],
    angleDeg: -45,
    ring: 'outer',
  },
  {
    id: 'social-management',
    index: '03',
    name: 'Instagram & TikTok Rhythm Management',
    shortLabel: 'Social Rhythm',
    category: 'content',
    categoryLabel: 'Content & Creative',
    problemSolved:
      'Closes the launch-stage quietness on @mausqicafe by turning Instagram and TikTok into a living daily window into the café from 3 PM to 4 AM.',
    executionStrategy:
      'Publish an intentional cadence of 4–5 feed posts/reels weekly plus daily story sequences timed to Karachi’s evening decision windows (4 PM coffee & 9 PM dinner).',
    monthlyActivities: [
      '16–20 scheduled feed posts & Reels per month across Instagram & TikTok',
      'Daily interactive Stories (fresh bakery drops, acoustic nights, late-night table mood)',
      'Structured Highlights (Menu, Location Pin, Ambience, Community, Hours)',
    ],
    commercialContribution:
      'Keeps Mausqi top-of-mind inside DHA group chats whenever friends ask "Where should we go tonight?"',
    kpis: ['Non-Follower Reach', 'Weekly Profile Visits', 'DM Inquiry Volume'],
    angleDeg: 0,
    ring: 'inner',
  },
  {
    id: 'paid-acquisition',
    index: '04',
    name: 'Hyperlocal Phase 8 Performance Ads',
    shortLabel: 'Hyperlocal Ads',
    category: 'demand',
    categoryLabel: 'Demand & Awareness',
    problemSolved:
      'Overcomes the natural limitation of Zulfiqar Street 1 (slightly tucked off Main Zulfiqar Ave) by placing Mausqi directly in front of nearby DHA/Clifton phones.',
    executionStrategy:
      'Run geo-fenced Meta (Instagram/Facebook) & TikTok campaigns within a 3–8 km radius of DHA Phase 8, segmented by afternoon coffee/work vs. post-9 PM dining & shisha audiences.',
    monthlyActivities: [
      'Radius-targeted Reel campaigns (DHA Phases 5–8, Clifton, Creek Vista)',
      'Time-dayparted ad delivery peaking 2 PM – 5 PM and 8 PM – 1 AM',
      'Retargeting sequences for video viewers & Instagram profile engagers',
    ],
    commercialContribution:
      'Generates predictable weekly footfall and weekend reservation inquiries at transparent cost per conversation.',
    kpis: ['Cost Per WhatsApp / DM Lead', 'Local Reach Frequency', 'Weekend Footfall Lift'],
    angleDeg: 45,
    ring: 'outer',
  },
  {
    id: 'local-seo-gbp',
    index: '05',
    name: 'Google Maps, Local SEO & AI Search',
    shortLabel: 'Local SEO & Maps',
    category: 'discovery',
    categoryLabel: 'Trust & Discovery',
    problemSolved:
      'Ensures high-intent searchers typing "late night café DHA Phase 8", "matcha Karachi", or "shisha Zulfiqar Commercial" find an authoritative, verified Mausqi listing.',
    executionStrategy:
      'Optimise Google Business Profile categories, menu items, attributes, photo cadence, and structured local citations for Google Maps and AI search assistants (GEO/AIO).',
    monthlyActivities: [
      'Google Business Profile category, attribute, and 3 PM – 4 AM hours governance',
      'Weekly geo-tagged dish & interior photo uploads + Google Posts',
      'Table QR / bill-folder review prompt system + 24-hour owner reply templates',
    ],
    commercialContribution:
      'Captures zero-ad-cost, ready-to-drive guests already searching for a table nearby.',
    kpis: ['Google Maps Direction Requests', 'Call & Website Taps', 'Verified Review Velocity'],
    angleDeg: 90,
    ring: 'inner',
  },
  {
    id: 'conversion-funnel',
    index: '06',
    name: 'Digital Menu, Web Hub & WhatsApp Booking',
    shortLabel: 'Conversion Hub',
    category: 'conversion',
    categoryLabel: 'Conversion & Retention',
    problemSolved:
      'Removes friction when groups want to check prices, locate Street 1, or book a table for 6+ guests at midnight without waiting on unreturned DMs.',
    executionStrategy:
      'Deploy a fast mobile bio-link & menu micro-site paired with automated Instagram DM & WhatsApp quick-replies (Location Pin, Menu PDF, Table Hold).',
    monthlyActivities: [
      'Mobile-first Mausqi Menu & Location hub maintained with seasonal updates',
      'Instagram DM auto-responders for "Menu", "Location", and "Reservation"',
      'WhatsApp Business catalogue, greeting flow & group-booking quick actions',
    ],
    commercialContribution:
      'Converts curious social traffic into confirmed seated tables and reduces front-of-house phone friction.',
    kpis: ['Bio-Link Click-Through Rate', 'WhatsApp Booking Taps', 'DM Response Time'],
    angleDeg: 135,
    ring: 'outer',
  },
  {
    id: 'creators-community',
    index: '07',
    name: 'Curated Tastings, Art & Creator Nights',
    shortLabel: 'Creator & Art Nights',
    category: 'discovery',
    categoryLabel: 'Trust & Discovery',
    problemSolved:
      'Builds authentic word-of-mouth credibility in Karachi without wasting budget on mismatched mega-influencers who only post once and never bring real diners.',
    executionStrategy:
      'Host intimate micro-creator tasting tables (food critics, DHA lifestyle creators, local artists & acoustic musicians) tied directly to Mausqi’s art-filled room.',
    monthlyActivities: [
      '1 curated micro-creator tasting evening per month (6–8 vetted Karachi voices)',
      'Collaboration calendar with local visual artists / acoustic sets for mid-week lift',
      'UGC amplification rights for organic & paid social proof',
    ],
    commercialContribution:
      'Transforms quiet Tuesday/Wednesday nights into cultural buzz and floods local Karachi feeds with peer recommendations.',
    kpis: ['Creator UGC Story Reach', 'Mid-Week Table Occupancy', 'Organic Tags & Mentions'],
    angleDeg: 180,
    ring: 'inner',
  },
  {
    id: 'analytics-retention',
    index: '08',
    name: 'Commercial Reporting & Repeat Guest Loop',
    shortLabel: 'Analytics & Retention',
    category: 'conversion',
    categoryLabel: 'Conversion & Retention',
    problemSolved:
      'Connects digital views to actual business outcomes—which dishes drove covers, which hours need filling, and how first-time guests turn into regulars.',
    executionStrategy:
      'Deliver monthly executive commercial reviews alongside low-friction repeat incentives (afternoon coffee loyalty, birthday table packages, seasonal drops).',
    monthlyActivities: [
      'Monthly Rex Media Commercial Growth Report (reach, map taps, leads, hero items)',
      'POS / kitchen feedback sync to promote high-margin dishes & quiet dayparts',
      'Seasonal & festive drop campaigns (winter warmers, weekend specials, Ramadan)',
    ],
    commercialContribution:
      'Protects marketing ROI by reallocating creative and ad spend strictly toward what fills tables profitably.',
    kpis: ['Repeat Guest Indicators', 'Margin-Weighted Dish Growth', 'Monthly Review Cadence'],
    angleDeg: 225,
    ring: 'outer',
  },
];

export const SERVICE_ALLOCATIONS: ServiceAllocation[] = [
  {
    id: 'alloc-1',
    index: '01',
    name: 'Brand Narrative & Creative Direction',
    sharePercent: 12,
    deliverableSummary: 'Monthly campaign angles, menu hierarchy & visual art direction',
  },
  {
    id: 'alloc-2',
    index: '02',
    name: 'On-Site Photography & 4K Reel Production',
    sharePercent: 24,
    deliverableSummary: '2 monthly shoots at Mausqi Café, 8–10 Reels & 25+ graded stills',
  },
  {
    id: 'alloc-3',
    index: '03',
    name: 'Social Media & Community Management',
    sharePercent: 16,
    deliverableSummary: '16–20 posts/month across IG & TikTok, daily stories & comment care',
  },
  {
    id: 'alloc-4',
    index: '04',
    name: 'Hyperlocal Paid Media Management',
    sharePercent: 14,
    deliverableSummary: 'Meta & TikTok geo-fenced DHA Phase 8 campaigns & retargeting',
  },
  {
    id: 'alloc-5',
    index: '05',
    name: 'Google Business Profile, Local SEO & GEO',
    sharePercent: 10,
    deliverableSummary: 'Maps ranking optimisation, weekly updates & review velocity workflow',
  },
  {
    id: 'alloc-6',
    index: '06',
    name: 'Web Menu Hub & WhatsApp/DM Automation',
    sharePercent: 10,
    deliverableSummary: 'Interactive bio-hub, digital menu page & instant reservation replies',
  },
  {
    id: 'alloc-7',
    index: '07',
    name: 'Creator Tastings & Cultural Collaborations',
    sharePercent: 8,
    deliverableSummary: 'Vetted Karachi micro-creator coordination & art/acoustic night concepts',
  },
  {
    id: 'alloc-8',
    index: '08',
    name: 'Analytics, Tracking & Monthly Growth Review',
    sharePercent: 6,
    deliverableSummary: 'Executive commercial report linking digital discovery to table covers',
  },
];

export const OPTIONAL_ADDONS: OptionalAddOn[] = [
  {
    id: 'addon-web-site',
    title: 'Bespoke Mausqi Café Flagship Website & Online Menu',
    cadence: 'One-Time Build',
    pricePkr: 135000,
    description:
      'Custom responsive web presence on mausqicafe.pk with interactive category menu, art gallery story, embedded Google Maps pin, and direct WhatsApp table booking.',
    recommendedFor: 'Establishing permanent search & AI authority beyond social feeds',
  },
  {
    id: 'addon-influencer-fund',
    title: 'Managed Creator Tasting Table Hosting & Seeding',
    cadence: 'Monthly Optional',
    pricePkr: 45000,
    description:
      'Structured monthly coordination of 6–8 vetted Karachi food & lifestyle creators, briefing packs, usage rights, and boosted whitelisting setup.',
    recommendedFor: 'Accelerating Phase 8 social proof in Months 1–2',
  },
  {
    id: 'addon-table-collateral',
    title: 'Physical-to-Digital Table Collateral Pack',
    cadence: 'One-Time Design & Print Prep',
    pricePkr: 35000,
    description:
      'Designed oxblood-and-brass QR coasters, Google Review bill-folder cards, and NFC tap stands synced to the digital menu and review funnel.',
    recommendedFor: 'Turning every dine-in table into Google Maps reviews & IG follows',
  },
];

export const DISCOVERY_JOURNEY_STEPS = [
  {
    step: '01',
    channel: 'Google Maps & AI Discovery',
    trigger: '"Late night café DHA Phase 8" / "Coffee near Zulfiqar Commercial"',
    frictionToday: 'New mid-December launch means minimal photo volume, unseeded reviews, and thin keyword signals.',
    rexIntervention: 'Optimised Google Business Profile, category depth (Café · Lounge · Restaurant), weekly geo-tagged dish photos, and bill-folder QR review capture.',
  },
  {
    step: '02',
    channel: 'Instagram & TikTok Evaluation',
    trigger: 'Diner clicks @mausqicafe to check vibe, seating, and menu before driving over.',
    frictionToday: 'Prospective guests need instant clarity on what Mausqi looks like at night, what the food tastes like, and parking/street access.',
    rexIntervention: 'Pinned Highlights (Ambience, Menu, Street 1 Pin, Hours 3 PM – 4 AM) plus cinema-lit reels showing matcha, steaks, bakery, and shisha rituals.',
  },
  {
    step: '03',
    channel: 'Menu & Table Decision',
    trigger: 'Group of 4–6 checks pricing and confirms late-night seating availability.',
    frictionToday: 'Slow DM replies or missing digital menu leads groups to fall back to familiar main-avenue alternatives.',
    rexIntervention: 'Instant Instagram DM keyword triggers + mobile web menu link + one-tap WhatsApp reservation confirmation with exact Google Maps pin.',
  },
  {
    step: '04',
    channel: 'In-Venue Experience & Repeat Loop',
    trigger: 'Guest finishes dessert, coffee, or shisha between 10 PM and 3 AM.',
    frictionToday: 'Warm visit ends at the bill with no structured nudge to leave a review, tag the café, or return on a weekday afternoon.',
    rexIntervention: 'Branded QR review card inside the bill presenter + afternoon loyalty story drops & monthly community/art evenings.',
  },
] as const;

export const CONTENT_PILLARS = [
  {
    index: '01',
    pillar: 'After-Hours Table Craft',
    daypart: '9:00 PM – 4:00 AM',
    format: 'Cinema Reels · Macro Food & Flame',
    objective: 'Position Mausqi as a serious late-night dining destination—showcasing smashed burgers, wood-seared steaks, creamy pastas, and mocktail garnishes under moody warm light.',
  },
  {
    index: '02',
    pillar: 'The Afternoon Pour & Matcha Ritual',
    daypart: '3:00 PM – 7:30 PM',
    format: 'ASMR Pours · Rotating Bakery Drops',
    objective: 'Fill early operating hours by attracting remote workers, coffee purists, and DHA residents for espresso, iced ceremonial matcha, and fresh counter pastries.',
  },
  {
    index: '03',
    pillar: 'Art Walls & Unhurried Conversations',
    daypart: 'All Evening',
    format: 'Editorial Carousels · Ambient Soundscapes',
    objective: 'Spotlight the curated art-filled interior, warm lighting, and signature shisha service as an intimate cultural third place rather than a noisy fast-food stop.',
  },
  {
    index: '04',
    pillar: 'Mausqi Evenings & Guest Stories',
    daypart: 'Weekly Culture',
    format: 'Creator POV · Acoustic & Supper Nights',
    objective: 'Feature real Karachi creatives, acoustic musicians, and tasting tables so social proof feels earned, local, and culturally resonant.',
  },
] as const;

export const ROADMAP_PHASES = [
  {
    month: 'Month 01',
    title: 'Foundation, Shoot & Local Search Ignition',
    focus: 'Build the visual archive & fix every discovery leak before scaling paid spend.',
    milestones: [
      'Brand narrative alignment & hero menu selection with Mausqi founders',
      '2 full on-site production shoots (Afternoon Matcha/Bakery + Midnight Dining/Shisha)',
      'Google Business Profile overhaul, exact Zulfiqar St 1 pin verification & QR review cards',
      'Instagram bio-hub, Story Highlights architecture & WhatsApp booking quick-replies live',
    ],
  },
  {
    month: 'Month 02',
    title: 'Hyperlocal Phase 8 Capture & Creator Tastings',
    focus: 'Put Mausqi Café in front of high-intent diners across DHA Phases 5–8 and Clifton.',
    milestones: [
      'Launch dayparted Meta & TikTok geo-fenced ads (3 PM coffee vs. 9 PM dining/shisha)',
      'Host first vetted Karachi micro-creator tasting table inside Mausqi Café',
      'Roll out consistent 4–5x weekly Reel & Carousel cadence on IG & TikTok',
      'First 30-day commercial review comparing ad engagement, Maps taps & table inquiries',
    ],
  },
  {
    month: 'Month 03',
    title: 'Community Ownership & Repeat Habit Engine',
    focus: 'Convert first-time visitors into weekly regulars & strengthen mid-week occupancy.',
    milestones: [
      'Launch recurring mid-week "Mausqi Evenings" (art/acoustic/curated supper hooks)',
      'Double down on winning hero dishes & high-ROAS Reel formats identified in Month 2',
      'Expand local SEO / AI discovery footprint with menu-specific content & review velocity',
      '90-day executive growth audit & Quarter 2 scaling roadmap',
    ],
  },
] as const;

export function filterGrowthStations(
  stations: GrowthStation[],
  category: ServiceCategory
): GrowthStation[] {
  if (category === 'all') {
    return stations;
  }
  return stations.filter((station) => station.category === category);
}

export function calculateInvestment(
  baseRetainerPkr: number,
  durationMonths: number,
  selectedAddOnIds: string[],
  addOns: OptionalAddOn[]
): {
  monthlyRetainerPkr: number;
  termRetainerTotalPkr: number;
  oneTimeAddOnsPkr: number;
  monthlyAddOnsPkr: number;
  effectiveMonthlyPkr: number;
  totalSprintPkr: number;
} {
  const selected = addOns.filter((item) => selectedAddOnIds.includes(item.id));
  const oneTimeAddOnsPkr = selected
    .filter((item) => item.cadence.toLowerCase().includes('one-time'))
    .reduce((sum, item) => sum + item.pricePkr, 0);
  const monthlyAddOnsPkr = selected
    .filter((item) => item.cadence.toLowerCase().includes('monthly'))
    .reduce((sum, item) => sum + item.pricePkr, 0);

  const effectiveMonthlyPkr = baseRetainerPkr + monthlyAddOnsPkr;
  const termRetainerTotalPkr = baseRetainerPkr * durationMonths;
  const totalSprintPkr = effectiveMonthlyPkr * durationMonths + oneTimeAddOnsPkr;

  return {
    monthlyRetainerPkr: baseRetainerPkr,
    termRetainerTotalPkr,
    oneTimeAddOnsPkr,
    monthlyAddOnsPkr,
    effectiveMonthlyPkr,
    totalSprintPkr,
  };
}

export function formatPkr(amount: number): string {
  return `PKR ${amount.toLocaleString('en-US')}`;
}

export function validateBookingForm(values: BookingFormValues): Partial<Record<keyof BookingFormValues, string>> {
  const errors: Partial<Record<keyof BookingFormValues, string>> = {};
  if (!values.name.trim() || values.name.trim().length < 2) {
    errors.name = 'Please enter your name.';
  }
  if (!values.role.trim()) {
    errors.role = 'Please share your role at Mausqi Café.';
  }
  const cleanPhone = values.phone.replace(/[\s\-()]/g, '');
  if (!cleanPhone || !/^\+?\d{9,15}$/.test(cleanPhone)) {
    errors.phone = 'Enter a valid WhatsApp or phone number (9–15 digits).';
  }
  if (!values.preferredSlot.trim()) {
    errors.preferredSlot = 'Select a preferred review slot.';
  }
  return errors;
}
