import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculatePlanPricing,
  formatEur,
  validateContactForm,
  getRegionLabel,
} from './pricing';

test('calculates EUR monthly and 20%-discounted annual pricing accurately', () => {
  assert.deepEqual(calculatePlanPricing(25, 'monthly'), {
    perMonth: 25,
    billedTotal: 25,
    annualSavings: 0,
  });
  assert.deepEqual(calculatePlanPricing(25, 'annual'), {
    perMonth: 20,
    billedTotal: 240,
    annualSavings: 60,
  });
  assert.deepEqual(calculatePlanPricing(40, 'annual'), {
    perMonth: 32,
    billedTotal: 384,
    annualSavings: 96,
  });
  assert.deepEqual(calculatePlanPricing(70, 'annual'), {
    perMonth: 56,
    billedTotal: 672,
    annualSavings: 168,
  });
  assert.deepEqual(calculatePlanPricing(125, 'annual'), {
    perMonth: 100,
    billedTotal: 1200,
    annualSavings: 300,
  });
});

test('formats EUR amounts with thousands separator', () => {
  assert.equal(formatEur(40), '€40');
  assert.equal(formatEur(1200), '€1,200');
});

test('validates contact form inputs strictly', () => {
  const invalid = validateContactForm({
    fullName: 'A',
    email: 'invalid-email',
    inquiryType: 'Sales',
    location: 'us',
    message: 'Short',
    acceptedPrivacy: false,
  });
  assert.ok(invalid.fullName);
  assert.ok(invalid.email);
  assert.ok(invalid.message);
  assert.ok(invalid.acceptedPrivacy);

  const valid = validateContactForm({
    fullName: 'Elena Novak',
    email: 'elena@example.com',
    inquiryType: 'Sales',
    location: 'de',
    message: 'Interested in Trader Plus VPS hosting in Frankfurt.',
    acceptedPrivacy: true,
  });
  assert.deepEqual(valid, {});
});

test('resolves region labels with clean fallback', () => {
  const sample = [
    { id: 'us', name: 'United States' },
    { id: 'sg', name: 'Singapore' },
  ];
  assert.equal(getRegionLabel('sg', sample), 'Singapore');
  assert.equal(getRegionLabel('unknown', sample), 'United States');
});
