import { BRAND } from './brand';
import { PLAYERS } from './team';

export interface GalleryItem {
  id: string;
  title: string;
  subtitle: string;
  category: 'Brand Identity' | 'Official Kit' | 'Roster Portrait';
  image: string;
  isCutout: boolean;
  spanClass?: string;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'brand-key-art',
    title: 'RED PARADOX — OFFICIAL KEY ART',
    subtitle: 'Crimson Identity Emblem',
    category: 'Brand Identity',
    image: BRAND.brandKeyArt,
    isCutout: false,
    spanClass: 'md:col-span-2 md:row-span-2',
  },
  {
    id: 'official-jersey',
    title: 'OFFICIAL TEAM JERSEY',
    subtitle: 'Official Match Kit Concept',
    category: 'Official Kit',
    image: BRAND.jerseyMockup,
    isCutout: true,
  },
  {
    id: 'emblem-transparent',
    title: 'PRIMARY CREST & WORDMARK',
    subtitle: 'Official RED PARADOX Identity',
    category: 'Brand Identity',
    image: BRAND.logoOfficial,
    isCutout: true,
  },
  ...PLAYERS.map((player) => ({
    id: `portrait-${player.id}`,
    title: player.ign,
    subtitle: player.role,
    category: 'Roster Portrait' as const,
    image: player.image,
    isCutout: true,
  })),
];
