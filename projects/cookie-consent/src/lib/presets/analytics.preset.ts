import { Category } from '../types/category';
import { GOOGLE_ANALYTICS, HOTJAR, MIXPANEL } from '../items/analytics.items';

/**
 * Analytics category preset — bundles common measurement/product-analytics items.
 *
 * Spread it: `categories: [ANALYTICS_PRESET, ...]` for a quick start, or build a
 * custom category from individual item exports (e.g. `GOOGLE_ANALYTICS`, `HOTJAR`)
 * via {@link makeCategory} when you want a different subset.
 */
export const ANALYTICS_PRESET: Category = {
  key: 'analytics',
  name: { en: 'Analytics', fr: 'Statistiques' },
  description: {
    en: 'Helps us understand how visitors interact with the site.',
    fr: 'Nous aide à comprendre comment les visiteurs interagissent avec le site.',
  },
  items: [GOOGLE_ANALYTICS, HOTJAR, MIXPANEL],
};