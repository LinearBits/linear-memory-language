import { describe, expect, it } from 'vitest';
import {
  HALL_ROOM_RETURN_INSET,
  HALL_ROOMS_PER_WING,
  getAdjacentHallwayDestination,
  getHallDoorAddress,
  getHallDoorX,
  getHallDoorY,
  getHallWingCount,
  getHallWingRoomIndexes,
  getHallwayReturnDestination,
  getInitialHallwayDestination,
  getRoomDoorSide,
  getRoomEntryDestination,
} from './palaceNavigation';

describe('palace hallway navigation', () => {
  it('starts every palace in its first hallway wing', () => {
    expect(getInitialHallwayDestination()).toEqual({
      location: { kind: 'hallway', wingIndex: 0 },
      spawn: { x: 640, y: 526 },
      facing: 'up',
    });
  });

  it('partitions every room into stable six-door hallway wings', () => {
    expect(HALL_ROOMS_PER_WING).toBe(6);
    expect(getHallWingCount(0)).toBe(0);
    expect(getHallWingCount(1)).toBe(1);
    expect(getHallWingCount(6)).toBe(1);
    expect(getHallWingCount(7)).toBe(2);
    expect(getHallWingCount(29)).toBe(5);

    const indexes = Array.from({ length: getHallWingCount(29) }, (_, wingIndex) =>
      getHallWingRoomIndexes(29, wingIndex),
    );
    expect(indexes).toEqual([
      [0, 1, 2, 3, 4, 5],
      [6, 7, 8, 9, 10, 11],
      [12, 13, 14, 15, 16, 17],
      [18, 19, 20, 21, 22, 23],
      [24, 25, 26, 27, 28],
    ]);
    expect(indexes.flat()).toEqual(Array.from({ length: 29 }, (_, index) => index));
    expect(getHallWingRoomIndexes(29, 5)).toEqual([]);
  });

  it('alternates room doors between the left and right sides of each wing', () => {
    const addresses = Array.from({ length: 12 }, (_, roomIndex) => getHallDoorAddress(roomIndex));
    expect(addresses.map(({ side }) => side)).toEqual([
      'left',
      'right',
      'left',
      'right',
      'left',
      'right',
      'left',
      'right',
      'left',
      'right',
      'left',
      'right',
    ]);
    expect(addresses[6]).toMatchObject({ wingIndex: 1, slotIndex: 0, side: 'left' });
    expect(addresses.slice(0, 6).map(getHallDoorY)).toEqual([370, 370, 486, 486, 602, 602]);
  });

  it('enters a room on the matching side and returns to its exact hallway door', () => {
    for (let roomIndex = 0; roomIndex < 29; roomIndex += 1) {
      const address = getHallDoorAddress(roomIndex);
      const entry = getRoomEntryDestination(address);
      expect(entry.location).toEqual({ kind: 'room', roomIndex, hallDoor: address });
      expect(entry.facing).toBe(address.side === 'left' ? 'left' : 'right');
      expect(entry.spawn.x).toBe(address.side === 'left' ? 1080 : 200);
      expect(getRoomDoorSide(address)).toBe(address.side === 'left' ? 'right' : 'left');

      if (entry.location.kind !== 'room') throw new Error('Expected a room destination');
      const returned = getHallwayReturnDestination(entry.location);
      expect(returned.location).toEqual({
        kind: 'hallway',
        wingIndex: address.wingIndex,
        arrivalDoor: address,
      });
      expect(returned.spawn).toEqual({
        x:
          getHallDoorX(address) +
          (address.side === 'left' ? HALL_ROOM_RETURN_INSET : -HALL_ROOM_RETURN_INSET),
        y: getHallDoorY(address),
      });
      expect(Math.abs(640 - returned.spawn.x)).toBe(
        Math.abs(640 - getHallDoorX(address)) - HALL_ROOM_RETURN_INSET,
      );
      expect(returned.facing).toBe(address.side === 'left' ? 'right' : 'left');
    }
  });

  it('connects adjacent wings through far and near corridor thresholds', () => {
    expect(getAdjacentHallwayDestination(0, 'previous', 29)).toBeNull();
    expect(getAdjacentHallwayDestination(4, 'next', 29)).toBeNull();

    const next = getAdjacentHallwayDestination(1, 'next', 29);
    expect(next).toEqual({
      location: { kind: 'hallway', wingIndex: 2 },
      spawn: { x: 640, y: 586 },
      facing: 'up',
    });

    const previous = getAdjacentHallwayDestination(2, 'previous', 29);
    expect(previous).toEqual({
      location: { kind: 'hallway', wingIndex: 1 },
      spawn: { x: 640, y: 402 },
      facing: 'down',
    });
  });

  it('rejects malformed indexes instead of creating unreachable locations', () => {
    expect(() => getHallDoorAddress(-1)).toThrow(RangeError);
    expect(() => getHallDoorAddress(1.5)).toThrow(RangeError);
    expect(() => getHallWingCount(-1)).toThrow(RangeError);
    expect(() => getHallWingRoomIndexes(8, -1)).toThrow(RangeError);
    expect(getAdjacentHallwayDestination(3, 'next', 8)).toBeNull();
  });
});
