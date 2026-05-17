import { Category } from './types/category';
import { CookieItem } from './types/cookie-item';
import { TranslatableString } from './types/translatable-string';
import { ESSENTIAL_CATEGORY_KEY } from './tokens/defaults';

/** Input shape for {@link makeCategory}. */
export interface CategorySpec {
  /** Stable category key. Must not be `'essential'` (reserved). */
  key: string;
  /** Heading shown above this category's items in the consent UI. */
  name: string | TranslatableString;
  /** Optional intro text shown under the heading. */
  description?: string | TranslatableString;
  /** The toggleable items in this category. Each `key` must be unique within the spec. */
  items: CookieItem[];
}

/**
 * Builds a {@link Category} from hand-picked {@link CookieItem}s with light validation.
 *
 * Use this when you want to assemble a category from individual item exports
 * (e.g. `[GOOGLE_ANALYTICS, GOOGLE_ADS]`) instead of, or alongside, the bundled
 * preset categories like `ANALYTICS_PRESET`.
 *
 * @throws if `spec.key === 'essential'` — that key is reserved for the implicit
 * essential category. Customise the essential category via `config.essential` instead.
 * @throws if any two `items` share a `key` — `CookieItem.key` must be unique within a category.
 *
 * @example
 * import { makeCategory, GOOGLE_ANALYTICS, GOOGLE_ADS } from '@ngrithms/cookie-consent';
 *
 * provideCookieConsent({
 *   categories: [
 *     makeCategory({
 *       key: 'tracking',
 *       name: { en: 'Tracking & Ads', fr: 'Suivi & publicités' },
 *       items: [GOOGLE_ANALYTICS, GOOGLE_ADS],
 *     }),
 *   ],
 * });
 */
export function makeCategory(spec: CategorySpec): Category {
  if (spec.key === ESSENTIAL_CATEGORY_KEY) {
    throw new Error(
      `[@ngrithms/cookie-consent] makeCategory: '${ESSENTIAL_CATEGORY_KEY}' is reserved for the implicit essential category. ` +
        `Pass a different category key, or use 'config.essential' to customise the essential category.`,
    );
  }

  const seen = new Set<string>();
  const duplicates: string[] = [];
  for (const item of spec.items) {
    if (seen.has(item.key)) {
      if (!duplicates.includes(item.key)) duplicates.push(item.key);
    } else {
      seen.add(item.key);
    }
  }
  if (duplicates.length > 0) {
    throw new Error(
      `[@ngrithms/cookie-consent] makeCategory: duplicate item key(s) in category '${spec.key}': ${duplicates.join(', ')}. ` +
        `Each CookieItem.key must be unique within a category.`,
    );
  }

  return {
    key: spec.key,
    name: spec.name,
    description: spec.description,
    items: spec.items,
  };
}