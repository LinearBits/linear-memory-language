import { requireCatalogAssetUrl } from '@linearbits/shared/assets/catalog';
import benPortrait from '@/lib/memory/character-assets/ben.webp';
import lumenPortrait from '@/lib/memory/character-assets/lumen.webp';

export type PublicCharacterDistrict = Readonly<{
  title: string;
  pattern: string;
  clue: string;
  image: string;
}>;

export type PublicCharacter = Readonly<{
  name: string;
  role: string;
  detail: string;
  image: string;
  district?: PublicCharacterDistrict | undefined;
}>;

const castAsset = (path: string) => `${import.meta.env.BASE_URL}assets/${path}`;
const cityPortrait = (name: string) => castAsset(`city-cast/${name}-512.webp`);

export const CITY_SPOTLIGHT_PREVIEWS: readonly PublicCharacterDistrict[] = [
  {
    title: 'Algorithm City Aerial',
    pattern: 'Visual Memory Atlas',
    clue: 'Districts map data structures onto neighborhoods so navigation stays spatial.',
    image: requireCatalogAssetUrl('pattern-verse/city-room-samples/algorithm-city-aerial.webp'),
  },
  {
    title: 'Bitty · Binary Tree Gardens',
    pattern: 'Trees & Bits',
    clue: 'Every branching path grows from one visible root, flipping digital switches into bloom.',
    image: requireCatalogAssetUrl('pattern-verse/city-room-samples/binary-tree-garden-bitty.webp'),
  },
];

export const MEMORY_LANGUAGE_PUBLIC_CAST_2026_10_24: readonly PublicCharacter[] = [
  {
    name: 'Prof. Quest',
    role: 'The scholar and explorer',
    detail:
      'White hair, brass goggles, a weathered face, and an oversized field pack. Every new place sparks his curiosity.',
    image: cityPortrait('quest'),
    district: {
      title: 'Queue Station',
      pattern: 'Queues',
      clue: 'Arrivals line up, move forward, and depart in the same order they entered.',
      image: requireCatalogAssetUrl('pattern-verse/city-room-samples/queue-station-quest.webp'),
    },
  },
  {
    name: 'Dex',
    role: 'The code wizard',
    detail:
      'Wild violet hair, round spectacles, and a purple rune-marked coat. His bright ideas arrive with a little mischief.',
    image: cityPortrait('dex'),
    district: {
      title: 'Graph Observatory',
      pattern: 'Graphs',
      clue: 'Routes, neighbors, and cycles reveal themselves as a connected city constellation.',
      image: requireCatalogAssetUrl('pattern-verse/city-room-samples/graph-observatory-dex.webp'),
    },
  },
  {
    name: 'Ness',
    role: 'The teen detective',
    detail:
      'Long dark curls, a black jacket, and a gold badge. She watches for the clue everyone else walked past.',
    image: cityPortrait('ness'),
    district: {
      title: 'Linked District',
      pattern: 'Linked lists',
      clue: 'Each building points to the next, so the route survives after the labels fade.',
      image: requireCatalogAssetUrl(
        'pattern-verse/city-room-samples/linked-list-district-ness.webp',
      ),
    },
  },
  {
    name: 'Leo',
    role: 'The young inventor',
    detail:
      'An eight-year-old with huge round glasses, an olive jacket, and oversized boots. He turns shy wonder into experiments.',
    image: cityPortrait('leo'),
    district: {
      title: 'Hash Archive',
      pattern: 'Hashing',
      clue: 'Pigeonholes and indexed drawers make lookup, collision, and retrieval physical.',
      image: requireCatalogAssetUrl('pattern-verse/city-room-samples/hash-archive-leo.webp'),
    },
  },
  {
    name: 'Tya',
    role: 'The precision athlete',
    detail:
      'A high ponytail, pink hoodie, and unmistakable T tee. Small, quick, and focused, she notices when something shifts.',
    image: cityPortrait('tya'),
    district: {
      title: 'Stack Tower',
      pattern: 'Stacks',
      clue: 'Clues rise vertically, and the newest block is always the first one back out.',
      image: requireCatalogAssetUrl('pattern-verse/city-room-samples/stack-tower-tya.webp'),
    },
  },
  {
    name: 'H',
    role: 'The steady detective',
    detail:
      'The tallest member of the human cast, with a navy shirt and gold badge. He stays calm and protective under pressure.',
    image: cityPortrait('h'),
    district: {
      title: 'Coordinate Square',
      pattern: 'Matrices',
      clue: 'Rows and columns become directions across a plaza built for calm navigation.',
      image: requireCatalogAssetUrl('pattern-verse/city-room-samples/coordination-square-h.webp'),
    },
  },
  {
    name: 'Ben',
    role: 'The cheerful kid detective',
    detail:
      'A navy badge hoodie, warm grin, and a famous pink donut. Tya’s friend remembers small facts and enjoys a good surprise.',
    image: benPortrait,
  },
  {
    name: 'Link',
    role: 'The careful maker',
    detail:
      'Goggles, a green jacket, and chains clipped to his belt. His hands stay busy while his manner stays calm.',
    image: cityPortrait('link'),
    district: {
      title: 'Array Avenue',
      pattern: 'Arrays',
      clue: 'Contiguous storefronts turn position, scanning, and boundaries into street logic.',
      image: requireCatalogAssetUrl('pattern-verse/city-room-samples/array-avenue-link.webp'),
    },
  },
  {
    name: 'Bruno',
    role: 'The strong builder',
    detail:
      'Bald, bearded, and broad-shouldered in a black UNO tee. He brings warmth and steady strength to a crowded room.',
    image: cityPortrait('bruno'),
    district: {
      title: 'Set Foundry',
      pattern: 'Sets',
      clue: 'Unique forms are sorted, joined, and separated on one unmistakable workshop floor.',
      image: requireCatalogAssetUrl('pattern-verse/city-room-samples/set-foundry-bruno.webp'),
    },
  },
  {
    name: 'Badger',
    role: 'The determined miner',
    detail:
      'Gray-and-black fur, a glowing headlamp, overalls, and a pickaxe. He is happiest with dirt on his boots.',
    image: cityPortrait('badger'),
  },
  {
    name: 'Gigabyte',
    role: 'The curious teal creature',
    detail:
      'A round teal body, purple back spines, wide eyes, and a softly glowing green belly. He makes the city feel alive.',
    image: cityPortrait('gigabyte'),
    district: {
      title: 'Binary Ridge',
      pattern: 'Binary',
      clue: 'A mountain of bits gives shape to powers, masks, and digital state.',
      image: requireCatalogAssetUrl(
        'pattern-verse/city-room-samples/binary-mountain-gigabyte.webp',
      ),
    },
  },
  {
    name: 'Buffer',
    role: 'The patient tortoise',
    detail:
      'Green shell, round glasses, and a gray BUFFERING cap. He treats each little letter as something worth keeping.',
    image: cityPortrait('buffer'),
    district: {
      title: 'String Lightworks',
      pattern: 'Strings',
      clue: 'Characters become a glowing sequence you can inspect and reconnect.',
      image: requireCatalogAssetUrl('pattern-verse/city-room-samples/string-workshop-buffer.webp'),
    },
  },
  {
    name: 'Mr. Null',
    role: 'The silent stranger',
    detail:
      'A child-sized silhouette of television static with two blank white eyes. He makes an absence impossible to miss.',
    image: castAsset('memory-language/book-cast/null.webp'),
  },
  {
    name: 'Lumen',
    role: 'The lantern bearer',
    detail:
      'A small traveler in a green cap and layered coat, carrying a warm lantern on a hooked staff. His light draws the eye.',
    image: lumenPortrait,
  },
  {
    name: 'Destiny',
    role: 'The trap-door imp',
    detail:
      'Russet hair, two short charcoal horns, pointed ears, amber eyes, and one tiny fang. He peeks out with a patient, sly smile.',
    image: castAsset('memory-language/cast/destiny-canonical-portrait-2026-10-24.webp'),
  },
];
