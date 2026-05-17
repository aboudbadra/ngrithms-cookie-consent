import { describe, expect, it } from 'vitest';
import {
  // analytics
  GOOGLE_ANALYTICS,
  HOTJAR,
  MIXPANEL,
  // marketing
  GOOGLE_TAG_MANAGER,
  META_PIXEL,
  LINKEDIN_INSIGHT,
  // advertising
  GOOGLE_ADS,
  MICROSOFT_ADS,
  // functional
  PREFERENCES,
  LIVE_CHAT,
  // social
  YOUTUBE,
  TWITTER,
  VIMEO,
} from './index';

/**
 * These keys are part of the public contract: consumers pass them to `*ngrIfConsent`,
 * `ConsentService.isGranted(...)`, and `GoogleConsentMapping`. Renaming a key without
 * a migration path silently breaks every downstream app. Treat changes here as breaking.
 */
describe('item exports — stable public keys', () => {
  it.each([
    ['GOOGLE_ANALYTICS', GOOGLE_ANALYTICS, 'google_analytics'],
    ['HOTJAR', HOTJAR, 'hotjar'],
    ['MIXPANEL', MIXPANEL, 'mixpanel'],
    ['GOOGLE_TAG_MANAGER', GOOGLE_TAG_MANAGER, 'google_tag_manager'],
    ['META_PIXEL', META_PIXEL, 'meta_pixel'],
    ['LINKEDIN_INSIGHT', LINKEDIN_INSIGHT, 'linkedin_insight'],
    ['GOOGLE_ADS', GOOGLE_ADS, 'google_ads'],
    ['MICROSOFT_ADS', MICROSOFT_ADS, 'microsoft_ads'],
    ['PREFERENCES', PREFERENCES, 'preferences'],
    ['LIVE_CHAT', LIVE_CHAT, 'live_chat'],
    ['YOUTUBE', YOUTUBE, 'youtube'],
    ['TWITTER', TWITTER, 'twitter'],
    ['VIMEO', VIMEO, 'vimeo'],
  ])('%s has stable key %s', (_name, item, expectedKey) => {
    expect(item.key).toBe(expectedKey);
  });

  it('every item has a non-empty name and description', () => {
    const all = [
      GOOGLE_ANALYTICS, HOTJAR, MIXPANEL,
      GOOGLE_TAG_MANAGER, META_PIXEL, LINKEDIN_INSIGHT,
      GOOGLE_ADS, MICROSOFT_ADS,
      PREFERENCES, LIVE_CHAT,
      YOUTUBE, TWITTER, VIMEO,
    ];
    for (const item of all) {
      expect(item.name).toBeTruthy();
      expect(item.description).toBeTruthy();
    }
  });
});