import type { Point } from './roomEngine';

export type Facing = 'up' | 'down' | 'left' | 'right';

export const HALL_ROOMS_PER_WING = 6;

export type HallSide = 'left' | 'right';
export type HallWingDirection = 'previous' | 'next';

export type HallDoorAddress = {
  roomIndex: number;
  wingIndex: number;
  slotIndex: number;
  side: HallSide;
};

type HallwayLocation = {
  kind: 'hallway';
  wingIndex: number;
  arrivalDoor?: HallDoorAddress;
};

export type RoomLocation = {
  kind: 'room';
  roomIndex: number;
  hallDoor: HallDoorAddress;
};

export type PalaceLocation = HallwayLocation | RoomLocation;

export type PalaceDestination = {
  location: PalaceLocation;
  spawn: Point;
  facing: Facing;
};

const HALL_DOOR_ROW_Y = [370, 486, 602] as const;
const HALL_DOOR_LEFT_X = [392, 274, 150] as const;
export const HALL_ROOM_RETURN_INSET = 64;

const ROOM_LEFT_SPAWN_X = 200;
const ROOM_RIGHT_SPAWN_X = 1080;
const ROOM_ENTRY_Y = 526;
const HALL_WING_ENTRY_Y = 526;
const HALL_WING_NEAR_SPAWN: Point = { x: 640, y: 586 };
const HALL_WING_FAR_SPAWN: Point = { x: 640, y: 402 };

const assertNonNegativeInteger = (value: number, name: string) => {
  if (!Number.isInteger(value) || value < 0) {
    throw new RangeError(`${name} must be a non-negative integer`);
  }
};

export const getHallWingCount = (roomCount: number) => {
  assertNonNegativeInteger(roomCount, 'roomCount');
  return Math.ceil(roomCount / HALL_ROOMS_PER_WING);
};

export const getHallDoorAddress = (roomIndex: number): HallDoorAddress => {
  assertNonNegativeInteger(roomIndex, 'roomIndex');
  const slotIndex = roomIndex % HALL_ROOMS_PER_WING;
  return {
    roomIndex,
    wingIndex: Math.floor(roomIndex / HALL_ROOMS_PER_WING),
    slotIndex,
    side: slotIndex % 2 === 0 ? 'left' : 'right',
  };
};

export const getHallWingRoomIndexes = (roomCount: number, wingIndex: number) => {
  assertNonNegativeInteger(roomCount, 'roomCount');
  assertNonNegativeInteger(wingIndex, 'wingIndex');
  const start = wingIndex * HALL_ROOMS_PER_WING;
  if (start >= roomCount) return [];
  const length = Math.min(HALL_ROOMS_PER_WING, roomCount - start);
  return Array.from({ length }, (_, index) => start + index);
};

export const getHallDoorRow = (address: HallDoorAddress) => Math.floor(address.slotIndex / 2);

export const getHallDoorY = (address: HallDoorAddress) => HALL_DOOR_ROW_Y[getHallDoorRow(address)]!;

export const getHallDoorX = (address: HallDoorAddress) => {
  const leftX = HALL_DOOR_LEFT_X[getHallDoorRow(address)]!;
  return address.side === 'left' ? leftX : 1280 - leftX;
};

export const getRoomDoorSide = (address: HallDoorAddress): HallSide =>
  address.side === 'left' ? 'right' : 'left';

export const getInitialHallwayDestination = (): PalaceDestination => ({
  location: { kind: 'hallway', wingIndex: 0 },
  spawn: { x: 640, y: HALL_WING_ENTRY_Y },
  facing: 'up',
});

export const getRoomEntryDestination = (address: HallDoorAddress): PalaceDestination => {
  const roomDoorSide = getRoomDoorSide(address);
  return {
    location: {
      kind: 'room',
      roomIndex: address.roomIndex,
      hallDoor: address,
    },
    spawn: {
      x: roomDoorSide === 'left' ? ROOM_LEFT_SPAWN_X : ROOM_RIGHT_SPAWN_X,
      y: ROOM_ENTRY_Y,
    },
    facing: roomDoorSide === 'left' ? 'right' : 'left',
  };
};

export const getHallwayReturnDestination = (room: RoomLocation): PalaceDestination => {
  const { hallDoor } = room;
  return {
    location: {
      kind: 'hallway',
      wingIndex: hallDoor.wingIndex,
      arrivalDoor: hallDoor,
    },
    spawn: {
      x:
        getHallDoorX(hallDoor) +
        (hallDoor.side === 'left' ? HALL_ROOM_RETURN_INSET : -HALL_ROOM_RETURN_INSET),
      y: getHallDoorY(hallDoor),
    },
    facing: hallDoor.side === 'left' ? 'right' : 'left',
  };
};

export const getAdjacentHallwayDestination = (
  wingIndex: number,
  direction: HallWingDirection,
  roomCount: number,
): PalaceDestination | null => {
  assertNonNegativeInteger(wingIndex, 'wingIndex');
  const wingCount = getHallWingCount(roomCount);
  if (wingIndex >= wingCount) return null;
  const targetWingIndex = wingIndex + (direction === 'next' ? 1 : -1);
  if (targetWingIndex < 0 || targetWingIndex >= wingCount) return null;
  return {
    location: { kind: 'hallway', wingIndex: targetWingIndex },
    spawn: direction === 'next' ? { ...HALL_WING_NEAR_SPAWN } : { ...HALL_WING_FAR_SPAWN },
    facing: direction === 'next' ? 'up' : 'down',
  };
};
