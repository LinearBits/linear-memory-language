import { describe, expect, it } from 'vitest';
import { PALACES } from '../palaces';
import { resolveRoomArt, ROOM_HEIGHT, ROOM_WIDTH, roomObstacles } from './roomArt';
import { ROOM_IDENTITIES, roomIdentityFor } from './roomIdentity';
import { canStand } from './roomEngine';

describe('room memory identities', () => {
  it('gives all 65 rooms one explicit resident and landmark without fallback', () => {
    const rooms = PALACES.flatMap((palace) => palace.rooms.map((room) => ({ palace, room })));
    expect(rooms).toHaveLength(65);
    expect(Object.keys(ROOM_IDENTITIES)).toHaveLength(65);
    expect(new Set(rooms.map(({ room }) => room.id))).toEqual(
      new Set(Object.keys(ROOM_IDENTITIES)),
    );

    for (const { palace, room } of rooms) {
      const memoryIdentity = roomIdentityFor(palace.id, room.id);
      expect(memoryIdentity.roomId).toBe(room.id);
      expect(memoryIdentity.palaceId).toBe(palace.id);
      expect(memoryIdentity.resident.name.length).toBeGreaterThan(5);
      expect(memoryIdentity.resident.visualCue.length).toBeGreaterThan(24);
      expect(memoryIdentity.resident.memoryAction.length).toBeGreaterThan(24);
      expect(memoryIdentity.landmark.name.length).toBeGreaterThan(5);
      expect(memoryIdentity.landmark.storyCue.length).toBeGreaterThan(30);
    }
  });

  it('keeps every resident name, landmark name, and visual identity unique', () => {
    const identities = Object.values(ROOM_IDENTITIES);
    expect(new Set(identities.map(({ resident }) => resident.name)).size).toBe(65);
    expect(new Set(identities.map(({ resident }) => resident.visualCue)).size).toBe(65);
    expect(new Set(identities.map(({ landmark }) => landmark.name)).size).toBe(65);
    expect(new Set(identities.map(({ landmark }) => landmark.storyCue)).size).toBe(65);
  });

  it('integrates identities into room art at safe resident and wall-landmark anchors', () => {
    for (const palace of PALACES) {
      palace.rooms.forEach((room, roomIndex) => {
        const art = resolveRoomArt(palace, roomIndex);
        const { resident, landmark } = art.memoryIdentity;
        expect(art.memoryIdentity).toBe(roomIdentityFor(palace.id, room.id));
        expect(
          canStand(resident.point, 24, art.walkable, roomObstacles(art)),
          `${palace.id}/${room.id} resident`,
        ).toBe(true);
        expect(resident.point.x).toBeGreaterThanOrEqual(24);
        expect(resident.point.x).toBeLessThanOrEqual(ROOM_WIDTH - 24);
        expect(resident.point.y).toBeGreaterThanOrEqual(art.walkable.y + 24);
        expect(resident.point.y).toBeLessThanOrEqual(ROOM_HEIGHT - 24);

        const landmarkLeft = landmark.point.x - landmark.width / 2;
        const landmarkRight = landmark.point.x + landmark.width / 2;
        const landmarkTop = landmark.point.y - landmark.height / 2;
        const landmarkBottom = landmark.point.y + landmark.height / 2;
        expect(landmarkLeft).toBeGreaterThanOrEqual(0);
        expect(landmarkRight).toBeLessThanOrEqual(ROOM_WIDTH);
        expect(landmarkTop).toBeGreaterThanOrEqual(0);
        expect(landmarkBottom).toBeLessThan(art.walkable.y);
      });
    }
  });

  it('rejects unknown rooms and palace mismatches', () => {
    expect(() => roomIdentityFor('array-city', 'not-a-room')).toThrow(
      'Missing room memory identity',
    );
    expect(() => roomIdentityFor('algorithms-house', 'lookup-gate')).toThrow(
      'Missing room memory identity',
    );
  });
});
