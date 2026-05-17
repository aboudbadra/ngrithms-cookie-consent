import { CookieItem } from '../types/cookie-item';

export const PREFERENCES: CookieItem = {
  key: 'preferences',
  name: { en: 'Preferences', fr: 'Préférences' },
  description: {
    en: 'Remembers your language, theme, and other UI preferences across visits.',
    fr: 'Mémorise votre langue, thème et autres préférences d\'interface entre les visites.',
  },
  cookies: [
    { name: 'lang', provider: 'Site', purpose: 'Stores selected language', duration: '1 year' },
    { name: 'theme', provider: 'Site', purpose: 'Stores selected theme', duration: '1 year' },
  ],
};

export const LIVE_CHAT: CookieItem = {
  key: 'live_chat',
  name: { en: 'Live Chat', fr: 'Chat en direct' },
  description: {
    en: 'Powers in-page customer support chat.',
    fr: 'Alimente le chat d\'assistance client sur la page.',
  },
  cookies: [
    { name: 'intercom-*', provider: 'Intercom', purpose: 'Identifies returning chat users', duration: '9 months' },
  ],
};
