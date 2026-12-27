import type { SpriteAtlasDefinition } from './roomArtTypes';

type PaintedBox = readonly [left: number, top: number, right: number, bottom: number];

interface AtlasPaintings {
  readonly width: number;
  readonly height: number;
  readonly boxes: Readonly<Record<number, PaintedBox>>;
}

const ART = '/erp-apps/palaces/game-art';

/**
 * The atlases are painted by hand and do not keep to their grid: an object can
 * lean over its cell's edge, and then the cell cuts it and shows a piece of its
 * neighbor. These are the real bounds, in atlas pixels, of every object in such
 * a cell. The last row of `array-city-scenes-b` holds four wide paintings, not five.
 */
const ATLAS_PAINTINGS: Readonly<Record<string, AtlasPaintings>> = {
  [`${ART}/array-city-environment.webp`]: {
    width: 1254,
    height: 1254,
    boxes: {
      4: [19, 351, 324, 576],
      5: [353, 370, 644, 561],
      6: [645, 329, 898, 597],
      7: [938, 348, 1237, 596],
      8: [20, 636, 310, 887],
      10: [699, 606, 847, 908],
      12: [20, 914, 292, 1210],
      13: [317, 966, 610, 1208],
      14: [618, 923, 904, 1209],
      15: [939, 942, 1230, 1204],
    },
  },
  [`${ART}/algorithms-house-environment.webp`]: {
    width: 1254,
    height: 1254,
    boxes: {
      1: [318, 56, 633, 291],
      2: [666, 10, 906, 297],
      3: [938, 59, 1220, 306],
      6: [633, 304, 884, 613],
      7: [887, 370, 1242, 617],
      10: [626, 635, 873, 915],
      11: [912, 649, 1240, 940],
      14: [633, 924, 870, 1222],
      15: [871, 940, 1243, 1216],
    },
  },
  [`${ART}/algorithms-house-scenes-a.webp`]: {
    width: 1448,
    height: 1086,
    boxes: {
      0: [11, 148, 371, 269],
      1: [417, 52, 698, 329],
      2: [742, 113, 1069, 316],
      4: [0, 436, 368, 637],
      5: [423, 378, 678, 679],
      6: [774, 356, 1045, 673],
      7: [1096, 420, 1439, 681],
      9: [425, 693, 643, 1062],
      10: [735, 732, 1046, 1036],
      11: [1070, 703, 1442, 1049],
    },
  },
  [`${ART}/algorithms-house-scenes-b.webp`]: {
    width: 1448,
    height: 1086,
    boxes: {
      0: [4, 128, 365, 334],
      1: [387, 76, 707, 359],
      5: [391, 444, 695, 639],
      6: [721, 426, 1056, 661],
      7: [1078, 422, 1412, 673],
    },
  },
  [`${ART}/array-city-scenes-a.webp`]: {
    width: 1536,
    height: 1024,
    boxes: {
      0: [24, 48, 297, 346],
      4: [1236, 86, 1520, 354],
      5: [13, 389, 312, 660],
      6: [324, 398, 616, 635],
      7: [633, 388, 891, 648],
      8: [913, 400, 1150, 642],
      9: [1194, 426, 1506, 632],
      10: [16, 693, 293, 970],
      11: [303, 762, 614, 955],
      12: [628, 685, 845, 967],
      13: [857, 714, 1170, 972],
      14: [1193, 719, 1506, 960],
    },
  },
  [`${ART}/array-city-scenes-b.webp`]: {
    width: 1620,
    height: 971,
    boxes: {
      1: [332, 35, 667, 315],
      2: [681, 71, 969, 307],
      3: [989, 74, 1271, 321],
      4: [1283, 44, 1602, 319],
      5: [20, 356, 284, 634],
      6: [313, 383, 624, 614],
      7: [648, 376, 969, 621],
      8: [969, 417, 1263, 609],
      9: [1280, 402, 1603, 659],
      10: [0, 714, 392, 925],
      11: [419, 720, 758, 909],
      12: [786, 713, 1126, 912],
      13: [1136, 684, 1581, 916],
    },
  },
};

/** Where a grid sprite's object really is, as fractions of its atlas; null when its cell holds it whole. */
export function paintedRegion(
  sprite: SpriteAtlasDefinition,
): Readonly<{ x: number; y: number; width: number; height: number }> | null {
  if (sprite.region) return null;
  const atlas = ATLAS_PAINTINGS[sprite.src];
  const box = atlas?.boxes[sprite.index];
  if (!atlas || !box) return null;
  const [left, top, right, bottom] = box;
  return {
    x: left / atlas.width,
    y: top / atlas.height,
    width: (right - left) / atlas.width,
    height: (bottom - top) / atlas.height,
  };
}
