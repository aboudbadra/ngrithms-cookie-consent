import { Category } from '../types/category';
import { YOUTUBE, TWITTER, VIMEO } from '../items/social.items';

/** Social category preset — bundles third-party embeds (videos, social posts) that set their own cookies. */
export const SOCIAL_PRESET: Category = {
  key: 'social',
  name: { en: 'Social Media', fr: 'Réseaux sociaux' },
  description: {
    en: 'Required for embedded videos, posts, and share buttons to work.',
    fr: 'Nécessaire au fonctionnement des vidéos intégrées, publications et boutons de partage.',
  },
  items: [YOUTUBE, TWITTER, VIMEO],
};