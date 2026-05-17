import { Category } from '../types/category';
import { GOOGLE_ADS, MICROSOFT_ADS } from '../items/advertising.items';

/** Advertising category preset — bundles ad networks and retargeting platforms. */
export const ADVERTISING_PRESET: Category = {
  key: 'advertising',
  name: { en: 'Advertising', fr: 'Publicité' },
  description: {
    en: 'Used to show you relevant ads and measure ad performance.',
    fr: 'Utilisé pour afficher des publicités pertinentes et mesurer leur performance.',
  },
  items: [GOOGLE_ADS, MICROSOFT_ADS],
};