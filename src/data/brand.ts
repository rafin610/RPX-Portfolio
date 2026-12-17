import logoOfficial from '../assets/processed/logo-official.webp';
import crestOfficial from '../assets/processed/crest-official.webp';
import brandKeyArt from '../assets/processed/brand-key-art.webp';
import jerseyMockup from '../assets/processed/jersey-mockup.webp';

export const BRAND = {
  name: 'RED PARADOX',
  fullName: 'RED PARADOX ESPORTS',
  tag: 'RPX',
  headline: 'WE ARE RED PARADOX.',
  tagline: 'BUILT TO COMPETE. BORN TO DOMINATE.',
  facebookUrl: 'https://www.facebook.com/profile.php?id=61596062364568',
  logoOfficial,
  crest: crestOfficial,
  brandKeyArt,
  jerseyMockup,
} as const;

export const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Roster', href: '#roster' },
  { label: 'Jersey', href: '#jersey' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
] as const;

export const ABOUT_CONTENT = {
  eyebrow: '01 // ORGANIZATION IDENTITY',
  heading: 'PRECISION. AGGRESSION. IDENTITY.',
  paragraphs: [
    'RED PARADOX ESPORTS is a competitive esports organization built around disciplined preparation, sharp in-game execution, and unified team leadership.',
    'From frontline entry pressure to structured executive management, every member operates with one mandate: compete with composure under pressure and elevate the RED PARADOX standard.',
  ],
  pillars: [
    {
      index: '01',
      title: 'COMPETITIVE DISCIPLINE',
      detail: 'Structured synergy across primary entry, mid-round calling, and secondary trade support.',
    },
    {
      index: '02',
      title: 'STRATEGIC LEADERSHIP',
      detail: 'Founder-led organization direction balancing roster readiness with sharp operational focus.',
    },
    {
      index: '03',
      title: 'UNCOMPROMISING IDENTITY',
      detail: 'One crest, one uniform, and an uncompromising mindset whenever we step onto the server.',
    },
  ],
} as const;
