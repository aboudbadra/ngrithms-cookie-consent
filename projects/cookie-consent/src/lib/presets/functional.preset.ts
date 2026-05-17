import { Category } from '../types/category';
import { PREFERENCES, LIVE_CHAT } from '../items/functional.items';

/** Functional category preset — bundles non-essential features that remember preferences. */
export const FUNCTIONAL_PRESET: Category = {
  key: 'functional',
  name: { en: 'Functional', fr: 'Fonctionnels' },
  description: {
    en: 'Enables enhanced features and remembers your preferences.',
    fr: 'Active des fonctionnalités améliorées et mémorise vos préférences.',
  },
  items: [PREFERENCES, LIVE_CHAT],
};