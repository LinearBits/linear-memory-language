import { existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { BIG_O_CITY_ANCHORS, bigOCityAnchorForRoom } from '@linearbits/rooms-3d/big-o-city/anchors';
import {
  PORTRAIT_STANDEE_FILES,
  portraitStandeeHeight,
  portraitStandeeUrl,
} from '@linearbits/rooms-3d/big-o-city/cast/portraitStandee';
import { CAST_HEIGHT } from '@linearbits/rooms-3d/big-o-city/cast/types';
import { BIG_O_CITY_KIT_ROOMS, KIT_LOADERS } from '@linearbits/rooms-3d/kitRooms';
import { placementFor } from '@linearbits/rooms-3d/shared/placement';
import { BIG_O_CITY as city } from '@linearbits/rooms-3d/big-o-city/world';
import { roomFor } from '@linearbits/rooms-3d/palace';
import { PALACES } from '@linearbits/rooms-3d/rooms';

const publicRoot = join(
  dirname(fileURLToPath(import.meta.url)),
  '../../../../../../linear-bits-oss/web/public',
);

describe('Big O City data', () => {
  it('has 16 districts in route order, each on a floor-plan cell', () => {
    expect(city.id).toBe('big-o-city');
    expect(PALACES).toContain(city);
    expect(city.rooms).toHaveLength(16);
    expect(city.rooms.map((room) => room.order)).toEqual(
      Array.from({ length: 16 }, (_, index) => index + 1),
    );
    const cells = city.floors.flatMap((floor) => floor.rooms);
    for (const room of city.rooms) {
      expect(
        cells.some((cell) => cell.locusId === room.id),
        room.id,
      ).toBe(true);
      expect(room.title && room.metaphor && room.recallCue && room.useWhen).toBeTruthy();
      expect(placementFor(city, room.id).locusId).toBe(room.id);
    }
  });

  it('falls back to the first district for an unknown or missing chamber', () => {
    expect(roomFor(city, null)).toBe(city.rooms[0]);
    expect(roomFor(city, 'no-such-district')).toBe(city.rooms[0]);
    expect(roomFor(city, 'city-the-core').id).toBe('city-the-core');
  });

  it('gives every district an anchor and a furniture kit', () => {
    expect(Object.keys(BIG_O_CITY_ANCHORS).sort()).toEqual(
      city.rooms.map((room) => room.id).sort(),
    );
    for (const room of city.rooms) {
      expect(bigOCityAnchorForRoom(city.id, room.id), room.id).toBe(BIG_O_CITY_ANCHORS[room.id]);
      expect(KIT_LOADERS[room.archetype], room.archetype).toBeTypeOf('function');
      expect(BIG_O_CITY_KIT_ROOMS[room.archetype], room.archetype).toBeDefined();
    }
    expect(bigOCityAnchorForRoom(city.id, 'constructor')).toBeUndefined();
  });
});

describe('cast portraits', () => {
  it('serves every mapped portrait from the shared city-cast asset folder at canon height', () => {
    for (const [id, file] of Object.entries(PORTRAIT_STANDEE_FILES)) {
      const character = id as keyof typeof PORTRAIT_STANDEE_FILES;
      expect(existsSync(join(publicRoot, 'assets/city-cast', file)), file).toBe(true);
      expect(portraitStandeeUrl(character)).toContain(`assets/city-cast/${file}`);
      expect(portraitStandeeHeight(character, 2)).toBe(CAST_HEIGHT[character] * 2);
    }
  });
});
