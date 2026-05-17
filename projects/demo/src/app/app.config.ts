import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';
import {
  provideCookieConsent,
  makeCategory,
  ANALYTICS_PRESET,
  FUNCTIONAL_PRESET,
  SOCIAL_PRESET,
  GOOGLE_ADS,
  META_PIXEL,
  LINKEDIN_INSIGHT,
} from '@ngrithms/cookie-consent';

import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    provideCookieConsent({
      privacyPolicyUrl: 'https://example.com/privacy',
      imprintUrl: 'https://example.com/imprint',
      defaultLanguage: 'en',
      // 'brand-en' is registered here so the language switcher can reflect it as the active
      // language when the Theming page's "Brand makeover" toggle activates it. Otherwise the
      // banner's <select> would render empty (no matching <option>) whenever 'brand-en' was
      // active.
      availableLanguages: ['en', 'fr', 'brand-en'],
      showLanguageSwitcher: true,
      position: 'bottom-bar',
      theme: 'default',
      // Mixed config: two presets dropped in as-is, one hand-assembled category showing the
      // v0.6 `makeCategory` + item-level imports pattern. The custom "Tracking & Ads" category
      // pulls items from what would otherwise be split across MARKETING_PRESET and
      // ADVERTISING_PRESET — a realistic real-world grouping that no single preset captures.
      categories: [
        ANALYTICS_PRESET,
        makeCategory({
          key: 'tracking',
          name: { en: 'Tracking & Ads', fr: 'Suivi & publicités' },
          description: {
            en: 'Conversion tracking, retargeting, and audience pixels.',
            fr: 'Suivi des conversions, reciblage et pixels d\'audience.',
          },
          items: [GOOGLE_ADS, META_PIXEL, LINKEDIN_INSIGHT],
        }),
        FUNCTIONAL_PRESET,
        SOCIAL_PRESET,
      ],
      customLanguages: {
        'brand-en': {
          languageKey: 'brand-en',
          languageName: 'Brand (English)',
          fallback: 'en',
          translations: {
            'banner.customize': 'Settings',
          },
        },
      },
    }),
  ],
};