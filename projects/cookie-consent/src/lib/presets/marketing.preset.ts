import { Category } from '../types/category';
import { GOOGLE_TAG_MANAGER, META_PIXEL, LINKEDIN_INSIGHT } from '../items/marketing.items';

/** Marketing category preset — bundles tag managers and conversion-tracking pixels. */
export const MARKETING_PRESET: Category = {
  key: 'marketing',
  name: { en: 'Marketing', fr: 'Marketing' },
  description: {
    en: 'Used to measure campaign effectiveness and personalise your experience.',
    fr: 'Utilisé pour mesurer l\'efficacité des campagnes et personnaliser votre expérience.',
  },
  items: [GOOGLE_TAG_MANAGER, META_PIXEL, LINKEDIN_INSIGHT],
};