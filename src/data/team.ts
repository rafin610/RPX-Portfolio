import farhanImg from '../assets/processed/player-farhan.webp';
import rafinImg from '../assets/processed/player-rafin.webp';
import rivenImg from '../assets/processed/player-riven.webp';
import safuxoImg from '../assets/processed/player-safuxo.webp';
import speedyImg from '../assets/processed/player-speedy.webp';

export type PlayerCategory = 'active' | 'management';

export type PlayerAuraVariant =
  | 'crimson-surge'
  | 'tactical-column'
  | 'ember-slash'
  | 'executive-halo'
  | 'chiaroscuro-rim';

export interface Player {
  id: string;
  index: string;
  ign: string;
  role: string;
  category: PlayerCategory;
  code: string;
  image: string;
  aura: PlayerAuraVariant;
  accentHex: string;
  cardStageClass: string;
  imageClass: string;
  profileImageClass: string;
  summary: string;
  focusAreas: string[];
  organization: string;
}

export const PLAYERS: Player[] = [
  {
    id: 'farhan',
    index: '01',
    ign: 'RPX FARHAN',
    role: 'Primary Rusher',
    category: 'active',
    code: 'FRONTLINE // ENTRY',
    image: farhanImg,
    aura: 'crimson-surge',
    accentHex: '#FF263F',
    cardStageClass: 'lg:min-h-[540px]',
    imageClass: 'object-contain object-bottom px-2 pt-4 scale-[1.01]',
    profileImageClass: 'object-contain object-bottom',
    summary:
      'Primary Rusher for RED PARADOX ESPORTS. Leads first-contact engagements with fearless forward momentum, breaking defensive setups and creating decisive openings for the squad.',
    focusAreas: ['First-Contact Entry', 'Space Creation', 'Frontline Tempo'],
    organization: 'RED PARADOX ESPORTS',
  },
  {
    id: 'riven',
    index: '02',
    ign: 'RPX RIVEN',
    role: 'IGL | Bomber',
    category: 'active',
    code: 'COMMAND // ORDNANCE',
    image: rivenImg,
    aura: 'tactical-column',
    accentHex: '#D50024',
    cardStageClass: 'lg:min-h-[510px]',
    imageClass: 'object-contain object-bottom px-3 pt-6',
    profileImageClass: 'object-contain object-bottom',
    summary:
      'In-Game Leader and Bomber for RED PARADOX ESPORTS. Orchestrates mid-round strategy, dictates tactical rotations, and anchors explosive ordnance impact when matches tighten.',
    focusAreas: ['In-Game Shotcalling', 'Ordnance Precision', 'Mid-Round Control'],
    organization: 'RED PARADOX ESPORTS',
  },
  {
    id: 'safuxo',
    index: '03',
    ign: 'RPX SAFuxo',
    role: 'Secondary Rusher',
    category: 'active',
    code: 'FLANK // SUPPORT',
    image: safuxoImg,
    aura: 'ember-slash',
    accentHex: '#FF263F',
    cardStageClass: 'lg:min-h-[510px]',
    imageClass: 'object-contain object-bottom px-2 pt-5',
    profileImageClass: 'object-contain object-bottom',
    summary:
      'Secondary Rusher for RED PARADOX ESPORTS. Reinforces frontline pushes with rapid trade timing, sharp flank awareness, and relentless secondary pressure.',
    focusAreas: ['Trade Execution', 'Flank Reinforcement', 'Dual-Entry Synergy'],
    organization: 'RED PARADOX ESPORTS',
  },
  {
    id: 'rafin',
    index: '04',
    ign: 'RPX RAFIN',
    role: 'CEO & Founder | Management',
    category: 'management',
    code: 'EXECUTIVE // FOUNDER',
    image: rafinImg,
    aura: 'executive-halo',
    accentHex: '#D50024',
    cardStageClass: 'min-h-[380px]',
    imageClass: 'object-contain object-bottom pt-4',
    profileImageClass: 'object-contain object-bottom',
    summary:
      'CEO and Founder of RED PARADOX ESPORTS. Defines the organization’s long-term vision, competitive ethos, leadership standards, and visual identity.',
    focusAreas: ['Executive Vision', 'Team Architecture', 'Brand Leadership'],
    organization: 'RED PARADOX ESPORTS',
  },
  {
    id: 'speedy',
    index: '05',
    ign: 'RPX SPEEDY',
    role: 'Co-Founder | Management',
    category: 'management',
    code: 'OPERATIONS // CO-FOUNDER',
    image: speedyImg,
    aura: 'chiaroscuro-rim',
    accentHex: '#FF263F',
    cardStageClass: 'min-h-[380px]',
    imageClass: 'object-contain object-bottom max-h-[340px] mx-auto pt-4',
    profileImageClass: 'object-contain object-bottom max-h-[480px]',
    summary:
      'Co-Founder and Management lead of RED PARADOX ESPORTS. Oversees daily team operations, roster coordination, and strategic growth across competitive initiatives.',
    focusAreas: ['Strategic Operations', 'Roster Coordination', 'Org Development'],
    organization: 'RED PARADOX ESPORTS',
  },
];

export function getPlayerById(id: string | null): Player | undefined {
  if (!id) return undefined;
  return PLAYERS.find((p) => p.id === id.toLowerCase());
}
