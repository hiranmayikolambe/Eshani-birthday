import type { Achievement, GameSettings, WorldMeta } from '@/types';

export const SAVE_KEY = 'birthday-adventure-save-v1';
export const SAVE_VERSION = 1;

export const WORLDS: WorldMeta[] = [
  {
    id: 'foodForest',
    index: 0,
    title: 'The Food Forest',
    subtitle: 'Where every tree grows something delicious',
    skyFrom: '#CFEBFF',
    skyTo: '#FDE7C8',
    groundColor: '#A8D8A0',
  },
  {
    id: 'upscLibrary',
    index: 1,
    title: 'The UPSC Library',
    subtitle: 'Floating books and tiny wise owls',
    skyFrom: '#D9C6F2',
    skyTo: '#F2DFF7',
    groundColor: '#C9B8E8',
  },
  {
    id: 'bengalFestival',
    index: 2,
    title: 'Bengal Festival',
    subtitle: 'Lanterns, alpona and mishti everywhere',
    skyFrom: '#FBD3A9',
    skyTo: '#F9C6D4',
    groundColor: '#E8A93C',
  },
  {
    id: 'cloudDream',
    index: 3,
    title: 'Cloud Dream World',
    subtitle: 'Floating islands under a rabbit moon',
    skyFrom: '#2B2350',
    skyTo: '#4A3B7A',
    groundColor: '#8A79C4',
  },
  {
    id: 'birthdayGarden',
    index: 4,
    title: 'Birthday Garden',
    subtitle: 'Someone is waiting for you here',
    skyFrom: '#FDE7C8',
    skyTo: '#F9C6D4',
    groundColor: '#A8D8A0',
  },
];

export const DEFAULT_SETTINGS: GameSettings = {
  musicVolume: 0.5,
  sfxVolume: 0.6,
  fullscreen: false,
  reducedMotion: false,
  highContrast: false,
};

export const ACHIEVEMENTS: Achievement[] = [
  {
    id: 'first-memory',
    title: 'First Memory',
    description: 'Collected your very first Birthday Memory.',
    icon: '✨',
  },
  {
    id: 'foodie',
    title: 'Certified Foodie',
    description: 'Gathered every dish in the Food Forest.',
    icon: '🍜',
  },
  {
    id: 'topper',
    title: 'Future Topper',
    description: 'Arranged every UPSC subject in perfect order.',
    icon: '📚',
  },
  {
    id: 'sweet-tooth',
    title: 'Mishti Champion',
    description: 'Delivered every sweet during the Bengal Festival.',
    icon: '🍬',
  },
  {
    id: 'stargazer',
    title: 'Stargazer',
    description: 'Collected every star in the Cloud Dream World.',
    icon: '⭐',
  },
  {
    id: 'all-memories',
    title: 'Keeper of Memories',
    description: 'Collected all five Birthday Memories.',
    icon: '🎁',
  },
  {
    id: 'secret-friend',
    title: 'Best Friends Forever',
    description: 'Found the secret dialogue by collecting every single collectible.',
    icon: '💌',
  },
];

export const PLAYER_SPEED = 220; // px per second
export const WORLD_WIDTH = 2200;
export const WORLD_HEIGHT = 1300;

export const UPSC_SUBJECTS = [
  'History',
  'Polity',
  'Economics',
  'Geography',
  'Environment',
  'Ethics',
  'Current Affairs',
] as const;

export const SWEETS = ['Sandesh', 'Rasgulla', 'Mishti Doi'] as const;

export const ENDING_MESSAGE = `Happy Birthday, Eshani ❤️

I hope every dream you chase finds its way to you.
May your UPSC journey fill you with confidence,
your days overflow with delicious food,
your smile never fades,
and may happiness always choose you.

Thank you for being such an amazing friend.
No matter where life takes us,
I'll always be cheering for you.

Happy Birthday once again!

Now... let's cut the cake together! 🎂`;

export const SECRET_ENDING_LINE = `Psst, Eshani... you found every single little thing hidden in this world.
That's so very you — thorough, curious, and never leaving a page unread.
This little extra corner of the story exists only because you looked closely.
Just like you always do. 💌`;
