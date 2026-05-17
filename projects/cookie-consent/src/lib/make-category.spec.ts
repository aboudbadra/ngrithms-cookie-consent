import { describe, expect, it } from 'vitest';
import { makeCategory } from './make-category';
import { GOOGLE_ANALYTICS, HOTJAR } from './items/analytics.items';
import { GOOGLE_ADS } from './items/advertising.items';

describe('makeCategory', () => {
  it('passes through key / name / description / items unchanged', () => {
    const category = makeCategory({
      key: 'tracking',
      name: { en: 'Tracking & Ads', fr: 'Suivi & publicités' },
      description: { en: 'For tracking and ads.' },
      items: [GOOGLE_ANALYTICS, GOOGLE_ADS],
    });
    expect(category.key).toBe('tracking');
    expect(category.name).toEqual({ en: 'Tracking & Ads', fr: 'Suivi & publicités' });
    expect(category.description).toEqual({ en: 'For tracking and ads.' });
    expect(category.items).toEqual([GOOGLE_ANALYTICS, GOOGLE_ADS]);
  });

  it('accepts a plain-string name without coercion (TranslatableString OR string allowed)', () => {
    const category = makeCategory({ key: 'k', name: 'Tracking', items: [GOOGLE_ANALYTICS] });
    expect(category.name).toBe('Tracking');
  });

  it('omits description when not provided', () => {
    const category = makeCategory({ key: 'k', name: 'Tracking', items: [GOOGLE_ANALYTICS] });
    expect(category.description).toBeUndefined();
  });

  it("throws when key === 'essential' (reserved for the implicit essential category)", () => {
    expect(() =>
      makeCategory({ key: 'essential', name: 'Mine', items: [GOOGLE_ANALYTICS] }),
    ).toThrow(/'essential' is reserved/);
  });

  it('throws when two items share a key', () => {
    expect(() =>
      makeCategory({
        key: 'dupes',
        name: 'Dupes',
        items: [GOOGLE_ANALYTICS, GOOGLE_ANALYTICS],
      }),
    ).toThrow(/duplicate item key.*google_analytics/);
  });

  it('lists every duplicate key once in the error message (deduped)', () => {
    expect(() =>
      makeCategory({
        key: 'dupes',
        name: 'Dupes',
        items: [GOOGLE_ANALYTICS, HOTJAR, GOOGLE_ANALYTICS, HOTJAR, GOOGLE_ANALYTICS],
      }),
    ).toThrow(/google_analytics, hotjar/);
  });

  it('accepts an empty items array (rare but valid — useful for placeholders)', () => {
    const category = makeCategory({ key: 'placeholder', name: 'Empty', items: [] });
    expect(category.items).toEqual([]);
  });
});