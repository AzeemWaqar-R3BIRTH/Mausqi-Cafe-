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
  includedActivities: string[];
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

export interface PackageInclusion {
  id: string;
  index: string;
  name: string;
  detail: string;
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

export const MONTHLY_DELIVERABLES = {
  reels: 12,
  staticOrCarouselPosts: 8,
  shootSessions: 2,
  storiesCadence: 'Daily',
} as const;

export const CLIENT_PROFILE = {
  name: 'Mausqi Café',
  handle: '@mausqicafe',
  instagramUrl: 'https://www.instagram.com/mausqicafe/',
  industry: 'Hospitality & Specialty Dining',
  niche: 'Art Led Late Night Café, Coffee, Dining & Shisha Lounge',
  city: 'Karachi',
  country: 'Pakistan',
  neighbourhood: 'Zulfiqar & Al Murtaza Commercial Area, DHA Phase 8',
  address:
    'Shop No. 1, Building No. 3, 8C, Zulfiqar Street 1, Zulfiqar & Al Murtaza Commercial Area, DHA Phase 8, Karachi',
  operatingHours: '3:00 PM to 4:00 AM Daily',
  launchWindow: 'Launched Mid December 2026',
  businessModel: 'B2C Dine In, Late Night Social Lounge & Local Takeaway',
  offerings: [
    'Specialty Coffee & Ceremonial Matcha',
    'Burgers, Sandwiches & Pizzas',
    'Main Course Pastas & Steaks',
    'Rotating Bakery & Mocktails',
    'Artisan Shisha & Late Night Lounge',
  ],
  targetAudience:
    'DHA Phase 8 & Clifton residents, creative circles, late night dining groups, afternoon coffee guests, and dessert & shisha seekers.',
  proposalSubdomain: 'mausqi.rexmedia.ae',
  currency: 'PKR',
  monthlyRetainerPkr: 350000,
} as const;

export const STRATEGIC_REVEAL = {
  eyebrow: 'Strategic Positioning Reveal · Scratch Seal',
  sealedPrompt: 'Swipe across the brass seal to reveal our core positioning angle for Mausqi Café',
  badge: 'Core Competitive Insight',
  title: 'Own the Evening Sanctuary, Not Another Quick Coffee Stop',
  detail:
    'Nearby Phase 8 cafés compete on sweet iced drinks or casual board games. Mausqi holds a clearer lane: an art led room with a full kitchen, specialty pours, and late night lounge hospitality until 4:00 AM.',
  footerNote:
    'Every piece of content, ad placement, and local listing should reinforce this single destination identity.',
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

export function computeScratchPercent(alphaBytes: Uint8ClampedArray | number[], stride = 4): number {
  if (!alphaBytes.length) return 0;
  let cleared = 0;
  let total = 0;
  for (let i = 3; i < alphaBytes.length; i += 4 * stride) {
    total += 1;
    if (alphaBytes[i] < 128) {
      cleared += 1;
    }
  }
  return total === 0 ? 0 : Math.round((cleared / total) * 100);
}

export const BRAND_TOKENS = [
  { name: 'Heritage Oxblood', hex: '#41090C', role: 'Primary Brand Surface' },
  { name: 'Midnight Espresso', hex: '#210406', role: 'Deep Evening Canvas' },
  { name: 'Warm Parchment', hex: '#FAF4E8', role: 'Reading Paper Surface' },
  { name: 'Antique Brass', hex: '#D9A86C', role: 'Arch Trim & Accents' },
] as const;

export const CHAPTER_ONE_CONTRAST = {
  consequencesOfInaction: [
    {
      title: 'Lost Late Night Footfall',
      detail:
        'Without visible evening social proof, DHA Phase 8 traffic after 10 PM defaults to familiar main avenue cafés.',
    },
    {
      title: 'Unclear Brand Recall',
      detail:
        'A wide menu without disciplined hierarchy makes it harder for first time guests to remember why Mausqi stands out.',
    },
    {
      title: 'Missed Google Maps Searches',
      detail:
        'As a new venue, an underbuilt Google Business Profile forfeits high intent local searches for late night coffee and dining.',
    },
    {
      title: 'Low Repeat Visits',
      detail:
        'Without structured social rhythm and easy table inquiries, curious first visits rarely turn into weekly habits.',
    },
  ],
  immediateGains: [
    {
      title: 'Dual Daypart Positioning',
      detail:
        'Separate afternoon coffee calm (3:00 PM to 7:30 PM) from evening dining and lounge energy (8:30 PM to 4:00 AM).',
    },
    {
      title: 'Distinctive Oxblood & Brass Feed',
      detail:
        'Extend Mausqi Café’s Mughal arch mark and deep oxblood palette consistently across every Reel cover and post.',
    },
    {
      title: 'Phase 8 Maps & Local Search Visibility',
      detail:
        'Structure Google Business Profile, location tags, and review capture so local diners find Street 1 effortlessly.',
    },
    {
      title: 'Direct DM & WhatsApp Booking Flow',
      detail:
        'Pair targeted local ads with fast Instagram DM and WhatsApp responses to convert attention into seated tables.',
    },
  ],
} as const;

export const AUDIT_STRENGTHS = [
  {
    title: 'Distinctive Brand Mark & Palette',
    evidence: 'Official @mausqicafe identity',
    detail:
      'The Mughal arch, rising steam motif, serif wordmark, and oxblood and brass palette create immediate warmth and evening character.',
  },
  {
    title: '3:00 PM to 4:00 AM Operating Window',
    evidence: 'Verified venue hours',
    detail:
      'Staying open until 4:00 AM captures Karachi’s peak post dinner and late night lounge traffic that daytime cafés miss.',
  },
  {
    title: 'Art Led Interior & Full Basket Menu',
    evidence: 'Venue concept',
    detail:
      'Coffee, matcha, bakery, burgers, pastas, steaks, mocktails, and shisha support stronger average table spend per visit.',
  },
  {
    title: 'DHA Phase 8 Commercial Catchment',
    evidence: 'Zulfiqar Street 1, 8C',
    detail:
      'Located inside Zulfiqar & Al Murtaza Commercial Area with natural spillover from Phases 6, 7, and Creek Vista.',
  },
] as const;

export const AUDIT_OPPORTUNITIES = [
  {
    title: 'Early Stage Social Archive',
    status: 'Launch Stage Gap',
    detail:
      'As a recently launched venue, @mausqicafe needs a consistent library of food, space, and atmosphere posts to build guest confidence.',
  },
  {
    title: 'No Structured Inquiry & Reservation Path',
    status: 'Conversion Gap',
    detail:
      'Guests rely on Instagram DMs and phone calls; fast auto replies and WhatsApp links prevent lost group bookings.',
  },
  {
    title: 'Google Maps & Review Depth',
    status: 'Discovery Gap',
    detail:
      'Building verified reviews, fresh venue photos, and accurate menu keywords strengthens visibility across Google Maps and local search.',
  },
  {
    title: 'Focused Hero Storytelling',
    status: 'Positioning Opportunity',
    detail:
      'Organising content into clear daypart pillars helps diners immediately connect Mausqi with both afternoon coffee and late night dining.',
  },
] as const;

export const COMPETITORS: CompetitorProfile[] = [
  {
    name: 'Mondo Coffee Bar',
    area: 'Main Zulfiqar Avenue, DHA Phase 8',
    category: 'High Volume Specialty Coffee Strip Anchor',
    positioning:
      'Trend forward iced coffee and frappe destination on Main Zulfiqar Avenue with late night group appeal.',
    competitiveAdvantage:
      'Strong avenue visibility, signature sweet drinks, and brisk social momentum among younger DHA crowds.',
    marketOpportunity:
      'High turnover grab and go vibe leaves clear space for an unhurried sit down dining and evening lounge destination.',
    rexCounterStrategy:
      'Position Mausqi as the intimate sit, dine, and linger sanctuary off the main bustle with full mains, mocktails, and late night warmth.',
  },
  {
    name: 'The Café Nook',
    area: '15th Street, Lane 2, Al Murtaza Commercial',
    category: '24/7 Casual Hangout & Games Café',
    positioning:
      'Casual around the clock hangout built around board games, gaming corners, and comfort staples.',
    competitiveAdvantage:
      'Clear 24/7 convenience hook and relaxed group appeal requiring zero dress up.',
    marketOpportunity:
      'Utility driven casual mood creates whitespace for a refined, art led hospitality venue built for elevated nights out.',
    rexCounterStrategy:
      'Own the curated evening third place with warm editorial art direction, elevated plating, and tasteful music driven ambience.',
  },
  {
    name: "Sou'l Coffee",
    area: '7 Commercial Zulfiqar Avenue, DHA Phase 8',
    category: 'Community Led Specialty Coffee Bar',
    positioning:
      'Coffee brand engaging local audiences through hands on creative workshops and community sessions.',
    competitiveAdvantage:
      'Authentic grassroots loyalty and cultural appeal beyond drinks.',
    marketOpportunity:
      'Focused on daytime coffee and workshops without a full late night kitchen or 4:00 AM lounge window.',
    rexCounterStrategy:
      'Introduce curated Mausqi Evenings pairing art, acoustic sessions, and full evening dining to capture nocturnal culture.',
  },
  {
    name: 'Coffee Den',
    area: 'Plot 68C, Main Street 4, Zulfiqar Commercial',
    category: 'Neighbourhood Cozy Brew Spot',
    positioning:
      'Calm specialty brew spot favoured by nearby regulars seeking consistent coffee quality.',
    competitiveAdvantage:
      'Warm hospitality reputation and low friction daily coffee habits.',
    marketOpportunity:
      'Quiet neighbourhood scope lacks broad dining range and late night social energy.',
    rexCounterStrategy:
      'Win afternoon coffee regulars with calm daylight posts while powering weekend tables through evening dining campaigns.',
  },
  {
    name: "Auntie Munaver's & Ella's",
    area: 'Al Murtaza & Zulfiqar Commercial, DHA Phase 8',
    category: 'Artisanal Desserts & Boutique Café Peers',
    positioning:
      'Boutique dessert and café stops anchored by signature sweets and polished presentation.',
    competitiveAdvantage:
      'Strong craving triggers and celebratory dessert footfall.',
    marketOpportunity:
      'Dessert forward menus do not anchor full savoury dinner and lounge groups past midnight.',
    rexCounterStrategy:
      'Frame Mausqi’s rotating bakery and desserts as the natural finish to a full evening of dining and conversation.',
  },
];

export const UNFAIR_ADVANTAGES = [
  {
    index: '01',
    title: 'Sensory Heritage Identity',
    summary:
      'Oxblood, brass, art walls, and music rooted branding set Mausqi apart from generic minimalist cafés.',
  },
  {
    index: '02',
    title: 'Full Basket Economics',
    summary:
      'Thirteen daily hours combining coffee, full mains, bakery, mocktails, and shisha lift revenue per table.',
  },
  {
    index: '03',
    title: 'Early Authority on Street 1',
    summary:
      'Consistent social proof and Maps ownership establish Mausqi early inside a fast growing Phase 8 strip.',
  },
] as const;

export const GROWTH_STATIONS: GrowthStation[] = [
  {
    id: 'brand-positioning',
    index: '01',
    name: 'Brand Narrative & Positioning',
    shortLabel: 'Brand Narrative',
    category: 'demand',
    categoryLabel: 'Demand & Awareness',
    problemSolved:
      'Prevents a broad menu from feeling unfocused by structuring communication around Afternoon Craft and Evening Lounge.',
    executionStrategy:
      'Maintain a cohesive oxblood, parchment, and brass tone across highlights, posts, and local touchpoints.',
    includedActivities: [
      'Monthly campaign theme & hero focus calendar',
      'Copywriting & brand voice direction across social',
      'Visual grid consistency & highlight system',
    ],
    commercialContribution:
      'Builds instant recall in DHA Phase 8 so guests pick Mausqi intentionally.',
    kpis: ['Profile Visits', 'Branded Searches', 'Save Rate'],
    angleDeg: -90,
    ring: 'inner',
  },
  {
    id: 'content-production',
    index: '02',
    name: 'On Site Production',
    shortLabel: 'Production',
    category: 'content',
    categoryLabel: 'Content & Creative',
    problemSolved:
      'Replaces inconsistent phone captures with studio lit, colour graded visuals that reflect the real room.',
    executionStrategy:
      'Two planned on site shoots every month covering afternoon daylight and evening warm ambience.',
    includedActivities: [
      '2 dedicated on site shoot sessions per month',
      'Production & editing of 12 vertical Reels',
      'Photography & design for 8 Static / Carousel Posts',
    ],
    commercialContribution:
      'Shows the genuine atmosphere and menu quality before a guest drives over.',
    kpis: ['Watch Retention', 'Saves & Shares', 'Ad Creative CTR'],
    angleDeg: -45,
    ring: 'outer',
  },
  {
    id: 'social-management',
    index: '03',
    name: 'Social Media Management',
    shortLabel: 'Social Media',
    category: 'content',
    categoryLabel: 'Content & Creative',
    problemSolved:
      'Turns @mausqicafe into an active daily window into the venue across Instagram and TikTok.',
    executionStrategy:
      'Structured publishing cadence timed around Karachi’s afternoon coffee and late night dining decision windows.',
    includedActivities: [
      '12 Reels & 8 Static / Carousel Posts scheduled monthly',
      'Daily Stories covering hours, ambience & highlights',
      'Community reply handling & Highlight updates',
    ],
    commercialContribution:
      'Keeps Mausqi top of mind inside local friend groups deciding where to go.',
    kpis: ['Non Follower Reach', 'Engagement Rate', 'DM Inquiries'],
    angleDeg: 0,
    ring: 'inner',
  },
  {
    id: 'paid-acquisition',
    index: '04',
    name: 'Hyperlocal Paid Media',
    shortLabel: 'Paid Ads',
    category: 'demand',
    categoryLabel: 'Demand & Awareness',
    problemSolved:
      'Places Mausqi directly in front of nearby DHA and Clifton diners even when tucked off Main Zulfiqar Avenue.',
    executionStrategy:
      'Geofenced Meta and TikTok campaigns segmented by afternoon coffee and late night dining hours.',
    includedActivities: [
      'Radius targeted local campaigns across DHA Phases 5 to 8 & Clifton',
      'Dayparted delivery aligned to peak decision hours',
      'Retargeting for video viewers & profile engagers',
    ],
    commercialContribution:
      'Generates steady local reach and direct table inquiries at measurable cost.',
    kpis: ['Cost Per Inquiry', 'Local Frequency', 'Message Volume'],
    angleDeg: 45,
    ring: 'outer',
  },
  {
    id: 'local-seo-gbp',
    index: '05',
    name: 'Google Maps & Local SEO',
    shortLabel: 'Maps & SEO',
    category: 'discovery',
    categoryLabel: 'Trust & Discovery',
    problemSolved:
      'Ensures high intent searchers looking for late night cafés or dining in DHA Phase 8 find accurate details.',
    executionStrategy:
      'Optimise Google Business Profile categories, menu terms, verified hours, photos, and review workflows.',
    includedActivities: [
      'Google Business Profile setup & ongoing updates',
      'Fresh geotagged venue photo uploads',
      'QR review prompt system & owner response guidance',
    ],
    commercialContribution:
      'Captures ready to visit local diners actively searching on Google Maps.',
    kpis: ['Direction Requests', 'Call Taps', 'Review Growth'],
    angleDeg: 90,
    ring: 'inner',
  },
  {
    id: 'conversion-funnel',
    index: '06',
    name: 'Instagram DM & WhatsApp Booking',
    shortLabel: 'Booking Flow',
    category: 'conversion',
    categoryLabel: 'Conversion & Retention',
    problemSolved:
      'Eliminates lost group bookings caused by slow DM responses or missing location details.',
    executionStrategy:
      'Set up streamlined Instagram bio navigation, automated DM triggers, and WhatsApp reservation quick replies.',
    includedActivities: [
      'Instagram DM quick replies for Menu, Location & Table Hold',
      'WhatsApp Business profile, greeting flow & pinned map link',
      'Clean bio link structure direct to WhatsApp & Maps',
    ],
    commercialContribution:
      'Converts curious social traffic into confirmed seated tables quickly.',
    kpis: ['WhatsApp Taps', 'Response Speed', 'Table Confirmations'],
    angleDeg: 135,
    ring: 'outer',
  },
  {
    id: 'creators-community',
    index: '07',
    name: 'Creator Tastings & Community',
    shortLabel: 'Creators',
    category: 'discovery',
    categoryLabel: 'Trust & Discovery',
    problemSolved:
      'Builds credible Karachi word of mouth without wasting budget on mismatched mass influencers.',
    executionStrategy:
      'Coordinate intimate micro creator tastings and cultural collaborations aligned with Mausqi’s art led room.',
    includedActivities: [
      'Vetted Karachi food & lifestyle creator outreach',
      'Coordination of tasting nights & creative collaborations',
      'UGC reposting & paid amplification rights',
    ],
    commercialContribution:
      'Strengthens local social proof and drives authentic weekend and mid week discovery.',
    kpis: ['Creator Mentions', 'Local UGC Reach', 'Mid Week Lift'],
    angleDeg: 180,
    ring: 'inner',
  },
  {
    id: 'analytics-retention',
    index: '08',
    name: 'Reporting & Guest Retention',
    shortLabel: 'Reporting',
    category: 'conversion',
    categoryLabel: 'Conversion & Retention',
    problemSolved:
      'Ties marketing output to clear commercial signals rather than vanity likes.',
    executionStrategy:
      'Deliver concise monthly growth reviews alongside seasonal hooks and repeat visit prompts.',
    includedActivities: [
      'Monthly performance summary (reach, Maps taps, ad leads)',
      'Content & audience optimization based on real results',
      'Seasonal campaign planning & repeat visit incentives',
    ],
    commercialContribution:
      'Focuses creative and ad spend strictly on what brings tables back.',
    kpis: ['Repeat Signals', 'Lead Cost Trend', 'Monthly Review'],
    angleDeg: 225,
    ring: 'outer',
  },
];

export const PACKAGE_INCLUSIONS: PackageInclusion[] = [
  {
    id: 'inc-1',
    index: '01',
    name: '12 Vertical Reels Every Month',
    detail: 'Concept, on site capture, warm editorial grade, and final social cuts.',
  },
  {
    id: 'inc-2',
    index: '02',
    name: '8 Static / Carousel Posts Every Month',
    detail: 'Brand aligned photography, menu highlights, and editorial graphic layouts.',
  },
  {
    id: 'inc-3',
    index: '03',
    name: '2 On Site Production Sessions',
    detail: 'Scheduled inside Mausqi Café across afternoon and evening lighting windows.',
  },
  {
    id: 'inc-4',
    index: '04',
    name: 'Full Social Media & Story Management',
    detail: 'Scheduling, copywriting, Highlights curation, and daily Stories across IG & TikTok.',
  },
  {
    id: 'inc-5',
    index: '05',
    name: 'Hyperlocal Paid Media Management',
    detail: 'Campaign setup, DHA Phase 8 targeting, retargeting, and optimisation on Meta & TikTok.',
  },
  {
    id: 'inc-6',
    index: '06',
    name: 'Google Maps & Local SEO Governance',
    detail: 'Profile optimisation, fresh photo cadence, and table QR review prompts.',
  },
  {
    id: 'inc-7',
    index: '07',
    name: 'Instagram DM & WhatsApp Booking Setup',
    detail: 'Instant keyword replies for menu, Google Maps pin, and table reservations.',
  },
  {
    id: 'inc-8',
    index: '08',
    name: 'Creator Coordination & Monthly Reporting',
    detail: 'Local micro creator tasting outreach plus concise monthly commercial reporting.',
  },
];

export const DISCOVERY_JOURNEY_STEPS = [
  {
    step: '01',
    channel: 'Google Maps & Local Search',
    trigger: 'Guest searches late night cafés in DHA Phase 8',
    frictionToday: 'Limited photo volume, sparse reviews, and incomplete local profile signals.',
    rexIntervention: 'Optimised Google Business Profile, accurate hours, weekly photo updates, and QR review cards.',
  },
  {
    step: '02',
    channel: 'Instagram & TikTok Check',
    trigger: 'Diner taps @mausqicafe to verify mood and menu',
    frictionToday: 'New page needs stronger visual depth showing both afternoon and evening energy.',
    rexIntervention: 'Structured Highlights (Menu, Location Pin, Hours, Ambience) plus 12 Reels & 8 Static / Carousel Posts monthly.',
  },
  {
    step: '03',
    channel: 'Fast Table Inquiry',
    trigger: 'Group confirms seating and exact Zulfiqar Street 1 location',
    frictionToday: 'Slow manual DM replies push groups toward familiar main avenue spots.',
    rexIntervention: 'Automated Instagram DM triggers and one tap WhatsApp reservation links with exact Google Maps pin.',
  },
  {
    step: '04',
    channel: 'Review & Repeat Loop',
    trigger: 'Guest wraps up dining or lounge visit',
    frictionToday: 'Visit ends without a prompt to review, tag, or plan a return visit.',
    rexIntervention: 'Table QR review prompt, story reposting, and curated seasonal evening hooks.',
  },
] as const;

export const CONTENT_DELIVERABLES = [
  {
    metric: '12',
    label: 'Reels / Month',
    detail: 'Filmed on site, colour graded, and formatted for Instagram & TikTok.',
  },
  {
    metric: '08',
    label: 'Static / Carousel Posts',
    detail: 'Editorial menu features, atmosphere frames, and brand storytelling.',
  },
  {
    metric: '02',
    label: 'On Site Shoots',
    detail: 'Split across afternoon daylight and warm evening lighting inside Mausqi Café.',
  },
  {
    metric: 'Daily',
    label: 'Stories & Care',
    detail: 'Active story presence, Highlight maintenance, and timely DM routing.',
  },
] as const;

export const CONTENT_PILLARS = [
  {
    index: '01',
    pillar: 'Evening Dining & Lounge',
    daypart: '8:30 PM to 4:00 AM',
    objective: 'Build destination demand for late night dining, hospitality, and atmosphere.',
  },
  {
    index: '02',
    pillar: 'Afternoon Coffee & Bakery',
    daypart: '3:00 PM to 7:30 PM',
    objective: 'Grow early daypart footfall among nearby residents and remote workers.',
  },
  {
    index: '03',
    pillar: 'Space, Art & Identity',
    daypart: 'Brand Anchor',
    objective: 'Highlight the curated interior and warm oxblood aesthetic that sets Mausqi apart.',
  },
  {
    index: '04',
    pillar: 'Community & Culture',
    daypart: 'Social Proof',
    objective: 'Feature real guests, creator tastings, and intimate evening gatherings.',
  },
] as const;

export const ROADMAP_PHASES = [
  {
    phase: 'Phase 01',
    title: 'Foundation & Brand Alignment',
    focus: 'Establish visual quality, search accuracy, and frictionless booking before scaling reach.',
    milestones: [
      'Brand voice, visual grid direction, and hero menu priorities',
      'On site production sessions covering both dayparts',
      'Google Business Profile optimisation and Zulfiqar Street 1 pin verification',
      'Instagram Highlights, DM auto replies, and WhatsApp booking setup',
    ],
  },
  {
    phase: 'Phase 02',
    title: 'Local Reach & Demand Capture',
    focus: 'Put Mausqi Café consistently in front of DHA Phase 8 and Clifton diners.',
    milestones: [
      'Steady cadence of 12 Reels and 8 Static / Carousel Posts',
      'Geofenced Meta and TikTok campaigns focused on nearby dining radii',
      'Curated micro creator tasting table coordination',
      'Initial performance review refining top audiences and hooks',
    ],
  },
  {
    phase: 'Phase 03',
    title: 'Community & Repeat Momentum',
    focus: 'Turn first time visitors into regular guests and strengthen mid week demand.',
    milestones: [
      'Recurring evening cultural and art led gathering themes',
      'Retargeting sequences for repeat visits and group reservations',
      'Sustained Google Maps review velocity and seasonal campaign drops',
      'Ongoing commercial optimisation tied to real venue demand',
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

export function formatPkr(amount: number): string {
  return `PKR ${amount.toLocaleString('en-US')}`;
}

export function validateBookingForm(
  values: BookingFormValues
): Partial<Record<keyof BookingFormValues, string>> {
  const errors: Partial<Record<keyof BookingFormValues, string>> = {};
  if (!values.name.trim() || values.name.trim().length < 2) {
    errors.name = 'Please enter your name.';
  }
  if (!values.role.trim()) {
    errors.role = 'Please share your role at Mausqi Café.';
  }
  const cleanPhone = values.phone.replace(/[\s\-()]/g, '');
  if (!cleanPhone || !/^\+?\d{9,15}$/.test(cleanPhone)) {
    errors.phone = 'Enter a valid WhatsApp or phone number (9 to 15 digits).';
  }
  if (!values.preferredSlot.trim()) {
    errors.preferredSlot = 'Select a preferred review slot.';
  }
  return errors;
}
