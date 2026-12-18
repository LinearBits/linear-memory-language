import { algorithmsHouse } from './data/algorithmsHouse';
import { arrayCity } from './data/arrayCity';
import { dataStructuresCabin } from './data/dataStructuresCabin';
import type { PalaceDefinition } from './data/palaceBuilders';

export type { MemoryScene, PalaceDefinition, PalaceRoom } from './data/palaceBuilders';

export const PALACES: readonly PalaceDefinition[] = [
  arrayCity,
  algorithmsHouse,
  dataStructuresCabin,
];
