import {
  CABIN_FURNITURE_REGIONS,
  PALACE_VISUALS,
  PRESET_ATLAS_CELLS,
  PRESET_FURNITURE,
} from './roomArtCatalog';
import {
  FLOOR_HORIZON,
  type PalaceDefinition,
  type PalaceRoom,
  type PlacedProp,
  type RoomComposition,
  type RoomPreset,
  type SpriteAtlasDefinition,
} from './roomArtTypes';

export const furnitureFor = (
  palace: PalaceDefinition,
  room: PalaceRoom,
  preset: RoomPreset,
  roomIndex: number,
  composition: RoomComposition,
): PlacedProp[] => {
  const labels = PRESET_FURNITURE[preset];
  const atlas = PALACE_VISUALS[palace.id]!.environmentAtlas;
  const cells = PRESET_ATLAS_CELLS[preset];
  const atlasSprite = (index: number): SpriteAtlasDefinition => ({
    src: atlas,
    columns: 4,
    rows: 4,
    index,
  });
  const compactSecondary = /lamp|light|valve|anvil|telescope|console/i.test(labels[1]);
  const secondaryWallMounted = /wall|shelves|gantry|window/i.test(labels[1]);
  const mainSprite = palace.id === 'data-structures-cabin' ? undefined : atlasSprite(cells[0]);
  const secondarySprite =
    palace.id === 'array-city' && cells[1] !== null ? atlasSprite(cells[1]) : undefined;
  const textileSprite: SpriteAtlasDefinition =
    palace.id === 'data-structures-cabin'
      ? {
          src: atlas,
          columns: 1,
          rows: 1,
          index: 0,
          region:
            CABIN_FURNITURE_REGIONS.floorPieces[
              roomIndex % CABIN_FURNITURE_REGIONS.floorPieces.length
            ],
        }
      : atlasSprite(cells[2]);
  const frameOnLeft = roomIndex % 2 === 0;
  return [
    {
      id: `${room.id}-furniture-left`,
      kind: labels[0],
      label: labels[0],
      point: { x: 252 + (roomIndex % 3) * 14, y: 394 },
      width: palace.id === 'algorithms-house' ? 286 : 264,
      height: palace.id === 'algorithms-house' ? 232 : 216,
      layer: 'back',
      collision: { x: 132 + (roomIndex % 3) * 14, y: 350, width: 240, height: 68 },
      sprite: mainSprite,
      tint: room.accent,
      construction: mainSprite ? 'atlas-cluster' : 'crafted-furniture',
      shadow: { width: 220, depth: 34, opacity: 0.34 },
    },
    {
      id: `${room.id}-furniture-right`,
      kind: labels[1],
      label: labels[1],
      point: { x: 1028 - (roomIndex % 3) * 14, y: 398 },
      width: compactSecondary ? 150 : 224,
      height: compactSecondary ? 178 : 204,
      layer: 'back',
      collision: secondaryWallMounted
        ? undefined
        : {
            x: 1028 - (roomIndex % 3) * 14 - (compactSecondary ? 45 : 96),
            y: compactSecondary ? 366 : 358,
            width: compactSecondary ? 90 : 192,
            height: compactSecondary ? 58 : 74,
          },
      sprite: secondarySprite,
      tint: room.accent,
      construction: secondarySprite ? 'atlas-cluster' : 'crafted-furniture',
      shadow: {
        width: compactSecondary ? 92 : 180,
        depth: compactSecondary ? 26 : 32,
        opacity: 0.3,
      },
    },
    {
      id: `${room.id}-furniture-floor`,
      kind: labels[2],
      label: labels[2],
      point: { x: 640 + ((roomIndex % 3) - 1) * 32, y: 648 },
      width: palace.id === 'data-structures-cabin' ? 430 : 450,
      height: palace.id === 'data-structures-cabin' ? 142 : 132,
      layer: 'floor',
      sprite: textileSprite,
      tint: room.accent,
      construction: 'floor-textile',
      shadow: { width: 340, depth: 18, opacity: 0.12 },
    },
    {
      id: `${room.id}-interior-partition`,
      kind:
        palace.id === 'array-city'
          ? 'riveted cutaway bulkhead'
          : palace.id === 'data-structures-cabin'
            ? 'hewn timber partition wall'
            : 'carved manor partition wall',
      label: 'open room divider',
      point: { x: composition.partitionX, y: composition.partitionBottom },
      width: 58,
      height: composition.partitionBottom - 46,
      layer: 'back',
      collision: {
        x: composition.partitionX - 22,
        y: FLOOR_HORIZON,
        width: 44,
        height: composition.partitionBottom - FLOOR_HORIZON - 8,
      },
      tint: room.accent,
      construction: 'interior-partition',
      shadow: { width: 68, depth: 18, opacity: 0.2 },
    },
    {
      id: `${room.id}-practical-light`,
      kind:
        palace.id === 'data-structures-cabin'
          ? 'hanging lantern'
          : palace.id === 'array-city'
            ? 'cyan conduit lamp'
            : 'brass wall sconce',
      label: 'practical room light',
      point: { x: 850 - (roomIndex % 2) * 40, y: 258 },
      width: 86,
      height: 116,
      layer: 'back',
      tint: room.accent,
      construction: 'practical-light',
      shadow: { width: 60, depth: 12, opacity: 0.14 },
    },
    {
      id: `${room.id}-foreground-frame`,
      kind:
        palace.id === 'array-city'
          ? 'brass pressure pipe'
          : palace.id === 'data-structures-cabin'
            ? 'hewn foreground post'
            : 'carved foreground jamb',
      label: 'foreground room frame',
      point: { x: frameOnLeft ? 26 : 1254, y: 690 },
      width: 58,
      height: 230,
      layer: 'front',
      tint: room.accent,
      construction: 'foreground-frame',
      shadow: { width: 44, depth: 20, opacity: 0.24 },
    },
  ];
};
