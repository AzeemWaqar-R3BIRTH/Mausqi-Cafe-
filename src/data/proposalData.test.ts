import test from 'node:test';
import assert from 'node:assert/strict';
import {
  CLIENT_PROFILE,
  GROWTH_STATIONS,
  OPTIONAL_ADDONS,
  SERVICE_ALLOCATIONS,
  calculateInvestment,
  filterGrowthStations,
  formatPkr,
  resolvePublicAsset,
  validateBookingForm,
} from './proposalData';

test('service allocations sum exactly to 100 percent across 8 core services', () => {
  assert.equal(SERVICE_ALLOCATIONS.length, 8);
  const totalShare = SERVICE_ALLOCATIONS.reduce((sum, item) => sum + item.sharePercent, 0);
  assert.equal(totalShare, 100);
});

test('filterGrowthStations returns all 8 stations for "all" and narrows cleanly by category', () => {
  assert.equal(filterGrowthStations(GROWTH_STATIONS, 'all').length, 8);
  const contentOnly = filterGrowthStations(GROWTH_STATIONS, 'content');
  assert.equal(contentOnly.length, 2);
  assert.ok(contentOnly.every((s) => s.category === 'content'));
});

test('calculateInvestment computes base retainer and mixed one-time/monthly add-ons accurately', () => {
  const baseOnly = calculateInvestment(CLIENT_PROFILE.monthlyRetainerPkr, 3, [], OPTIONAL_ADDONS);
  assert.equal(baseOnly.effectiveMonthlyPkr, 240000);
  assert.equal(baseOnly.totalSprintPkr, 720000);

  const withAddons = calculateInvestment(
    CLIENT_PROFILE.monthlyRetainerPkr,
    3,
    ['addon-web-site', 'addon-influencer-fund'],
    OPTIONAL_ADDONS
  );
  assert.equal(withAddons.oneTimeAddOnsPkr, 135000);
  assert.equal(withAddons.monthlyAddOnsPkr, 45000);
  assert.equal(withAddons.effectiveMonthlyPkr, 285000);
  assert.equal(withAddons.totalSprintPkr, 285000 * 3 + 135000);
});

test('formatPkr formats currency consistently with grouping', () => {
  assert.equal(formatPkr(240000), 'PKR 240,000');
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
    role: 'Co-Founder',
    phone: '+92 300 1234567',
    preferredSlot: 'Tomorrow, 5:00 PM PKT',
    notes: 'Interested in the 90-day sprint and website build.',
  });
  assert.equal(Object.keys(valid).length, 0);
});

test('resolvePublicAsset formats root and subpath URLs cleanly', () => {
  assert.equal(resolvePublicAsset('/assets/logos/mausqi-light.png', '/'), '/assets/logos/mausqi-light.png');
  assert.equal(resolvePublicAsset('assets/logos/mausqi-light.png', '/Mausqi-Cafe-'), '/Mausqi-Cafe-/assets/logos/mausqi-light.png');
  assert.equal(resolvePublicAsset('/src/assets/images/hero.jpg', '/Mausqi-Cafe-/'), '/Mausqi-Cafe-/src/assets/images/hero.jpg');
});
