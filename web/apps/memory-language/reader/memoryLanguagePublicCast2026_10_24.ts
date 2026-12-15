import benPortrait from '@/lib/memory/character-assets/ben.webp';
import lumenPortrait from '@/lib/memory/character-assets/lumen.webp';

type PublicCharacter = Readonly<{
  name: string;
  role: string;
  detail: string;
  image: string;
}>;

const castAsset = (path: string) => `${import.meta.env.BASE_URL}assets/${path}`;
const cityPortrait = (name: string) => castAsset(`city-cast/${name}-512.webp`);

export const MEMORY_LANGUAGE_PUBLIC_CAST_2026_10_24: readonly PublicCharacter[] = [
  {
    name: 'Prof. Quest',
    role: 'The scholar and explorer',
    detail:
      'White hair, brass goggles, a weathered face, and an oversized field pack. Every new place sparks his curiosity.',
    image: cityPortrait('quest'),
  },
  {
    name: 'Dex',
    role: 'The code wizard',
    detail:
      'Wild violet hair, round spectacles, and a purple rune-marked coat. His bright ideas arrive with a little mischief.',
    image: cityPortrait('dex'),
  },
  {
    name: 'Ness',
    role: 'The teen detective',
    detail:
      'Long dark curls, a black jacket, and a gold badge. She watches for the clue everyone else walked past.',
    image: cityPortrait('ness'),
  },
  {
    name: 'Leo',
    role: 'The young inventor',
    detail:
      'An eight-year-old with huge round glasses, an olive jacket, and oversized boots. He turns shy wonder into experiments.',
    image: cityPortrait('leo'),
  },
  {
    name: 'Tya',
    role: 'The precision athlete',
    detail:
      'A high ponytail, pink hoodie, and unmistakable T tee. Small, quick, and focused, she notices when something shifts.',
    image: cityPortrait('tya'),
  },
  {
    name: 'H',
    role: 'The steady detective',
    detail:
      'The tallest member of the human cast, with a navy shirt and gold badge. He stays calm and protective under pressure.',
    image: cityPortrait('h'),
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
  },
  {
    name: 'Bruno',
    role: 'The strong builder',
    detail:
      'Bald, bearded, and broad-shouldered in a black UNO tee. He brings warmth and steady strength to a crowded room.',
    image: cityPortrait('bruno'),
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
  },
  {
    name: 'Buffer',
    role: 'The patient tortoise',
    detail:
      'Green shell, round glasses, and a gray BUFFERING cap. He treats each little letter as something worth keeping.',
    image: cityPortrait('buffer'),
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
