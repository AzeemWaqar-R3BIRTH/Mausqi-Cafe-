import test from 'node:test';
import assert from 'node:assert/strict';
import {
  AUDIT_OPPORTUNITIES,
  AUDIT_STRENGTHS,
  BRAND_TOKENS,
  CHAPTER_ONE_CONTRAST,
  CLIENT_PROFILE,
  COMPETITORS,
  CONTENT_DELIVERABLES,
  CONTENT_PILLARS,
  DISCOVERY_JOURNEY_STEPS,
  GROWTH_STATIONS,
  MONTHLY_DELIVERABLES,
  PACKAGE_INCLUSIONS,
  ROADMAP_PHASES,
  STRATEGIC_REVEAL,
  UNFAIR_ADVANTAGES,
  computeScratchPercent,
  filterGrowthStations,
  formatPkr,
  resolvePublicAsset,
  validateBookingForm,
} from './proposalData';

function collectUserCopy(sections: unknown[]): string[] {
  const copyTexts: string[] = [];
  const walk = (val: unknown, keyName = ''): void => {
    if (typeof val === 'string') {
      if (
        keyName === 'id' ||
        keyName === 'hex' ||
        keyName === 'instagramUrl' ||
        keyName === 'website' ||
        keyName === 'whatsappUrl' ||
        keyName === 'phoneLink'
      ) {
        return;
      }
      copyTexts.push(val);
      return;
    }
    if (Array.isArray(val)) {
      val.forEach((item) => walk(item, keyName));
      return;
    }
    if (val && typeof val === 'object') {
      for (const [k, v] of Object.entries(val)) {
        walk(v, k);
      }
    }
  };
  sections.forEach((s) => walk(s));
  return copyTexts;
}

const ALL_COPY_SECTIONS = [
  CLIENT_PROFILE,
  STRATEGIC_REVEAL,
  BRAND_TOKENS,
  CHAPTER_ONE_CONTRAST,
  AUDIT_STRENGTHS,
  AUDIT_OPPORTUNITIES,
  COMPETITORS,
  UNFAIR_ADVANTAGES,
  GROWTH_STATIONS,
  PACKAGE_INCLUSIONS,
  DISCOVERY_JOURNEY_STEPS,
  CONTENT_DELIVERABLES,
  CONTENT_PILLARS,
  ROADMAP_PHASES,
];

test('package pricing is flat PKR 350,000 with 8 included items and zero per service prices', () => {
  assert.equal(CLIENT_PROFILE.monthlyRetainerPkr, 350000);
  assert.equal(formatPkr(CLIENT_PROFILE.monthlyRetainerPkr), 'PKR 350,000');
  assert.equal(PACKAGE_INCLUSIONS.length, 8);
  for (const item of PACKAGE_INCLUSIONS) {
    assert.equal('pricePkr' in item, false);
    assert.equal('sharePercent' in item, false);
  }
});

test('monthly deliverables match 12 Reels and 8 Static / Carousel Posts', () => {
  assert.equal(MONTHLY_DELIVERABLES.reels, 12);
  assert.equal(MONTHLY_DELIVERABLES.staticOrCarouselPosts, 8);
});

test('filterGrowthStations returns all 8 stations for "all" and narrows cleanly by category', () => {
  assert.equal(filterGrowthStations(GROWTH_STATIONS, 'all').length, 8);
  const contentOnly = filterGrowthStations(GROWTH_STATIONS, 'content');
  assert.equal(contentOnly.length, 2);
  assert.ok(contentOnly.every((s) => s.category === 'content'));
});

test('validateBookingForm catches missing fields and accepts valid WhatsApp numbers', () => {
  const invalid = validateBookingForm({
    name: '',
    role: '',
    phone: '123',
    preferredSlot: '',
    notes: '',
  });
  assert.ok(invalid.name);
  assert.ok(invalid.role);
  assert.ok(invalid.phone);
  assert.ok(invalid.preferredSlot);

  const valid = validateBookingForm({
    name: 'Zainab Tariq',
    role: 'Co Founder',
    phone: '+92 300 1234567',
    preferredSlot: 'Tomorrow, 5:00 PM PKT',
    notes: 'Interested in discussing the growth package.',
  });
  assert.equal(Object.keys(valid).length, 0);
});

test('resolvePublicAsset formats root and subpath URLs cleanly', () => {
  assert.equal(resolvePublicAsset('/assets/logos/mausqi-light.png', '/'), '/assets/logos/mausqi-light.png');
  assert.equal(resolvePublicAsset('assets/logos/mausqi-light.png', '/Mausqi-Cafe-'), '/Mausqi-Cafe-/assets/logos/mausqi-light.png');
  assert.equal(resolvePublicAsset('/assets/logos/rex-light.png', '/Mausqi-Cafe-/'), '/Mausqi-Cafe-/assets/logos/rex-light.png');
});

test('computeScratchPercent calculates transparent foil coverage percentage accurately', () => {
  const sample = [
    0, 0, 0, 0,
    0, 0, 0, 255,
    0, 0, 0, 0,
    0, 0, 0, 255,
  ];
  assert.equal(computeScratchPercent(sample, 1), 50);
  assert.equal(computeScratchPercent([], 1), 0);
});

test('all user-facing copy contains zero hyphens, en-dashes, em-dashes, cinema, website, or 90-day claims', () => {
  const copy = collectUserCopy(ALL_COPY_SECTIONS);
  assert.deepEqual(copy.filter((t) => /[-–—]/.test(t)), []);
  assert.deepEqual(copy.filter((t) => /cinema/i.test(t)), []);
  assert.deepEqual(copy.filter((t) => /website|microsite|mausqicafe\.pk/i.test(t)), []);
  assert.deepEqual(copy.filter((t) => /90 day|month 0|month 1|month 2|month 3|3 month|complimentary/i.test(t)), []);
});
