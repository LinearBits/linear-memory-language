# Strings Differ by One Character — memory room

> Medium · Strings / Strings · pattern: Wildcard Hash Set · O(n·L²)
> Folder: `problems/compositor-bench/buffer/prep-strings-strings-differ-by-one-character/` · legacy plate: `memory-scenes/problems/strings/strings-differ-by-one-character.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given a list dict of distinct strings that all have the same length, return true if some two of them differ in exactly one position (the same index in both), otherwise false.
- **Idea:** For each character position, replace that position with a wildcard; a repeated wildcard signature identifies two words differing at that position.
- **Recipe:** replace each position with a wildcard and detect a repeated signature at the same position
- **Tags:** string, hash-map · **Shared code:** guard-empty, visited-mark

## The turn (five words)
**Mask one column, find repeat**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-strings-strings-differ-by-one-character",
  "setting": "compositor-bench",
  "kit": "buffer",
  "settingLine": "Compositor's bench in a green-tiled dairy room, the free-standing key-cabinet pegboard nested at the bench's far end within reach",
  "anchor": {
    "owner": "buffer",
    "beacon": null,
    "performer": null,
    "action": "Lifting a short word rail to a cabinet hook with its second tile pulled out and held in his other hand; the hook already carries an identical gapped rail",
    "face": "Unbothered serenity: half-lidded eyes, tiny smile, head tilted up to the hook, rail lifted in one hand, pulled tile pinched in the other, weight even"
  },
  "support": [],
  "cast": [
    "tya"
  ],
  "witness": {
    "human": "tya",
    "doing": "one pace inside on the side wall, a tray of spare word rails in her hands, whole body twisted toward the fusing rails",
    "face": "Shock: O-mouth, round eyes, brows high, whole body twisted toward the two rails fusing on the hook, tray tipping"
  },
  "null_marker": null,
  "data": "Word rails a b c d, a c b d, a a c d on the bench; Buffer lifts a a c d with its second tile pulled; the hook holds a b c d, second tile gone",
  "modifiers": [
    {
      "name": "duplicate detection",
      "where": "the gapped rail in Buffer's hand and the gapped rail already on the hook are unmistakably identical — the seen-set hit"
    }
  ],
  "props": [
    {
      "id": "map-bare-tag-vs-keyed-tag",
      "where": "a SET — each masked rail hung alone on its hook, nothing beneath it; one hook row per masked column, the earlier column's row already hung"
    }
  ],
  "turn": "Mask one column, find repeat",
  "oddity": "As the tile comes out, the two gapped rails slide into each other on the hook and fuse into one, light showing only through the shared gap",
  "tone": {
    "register": "quiet suspense",
    "intensity": "subtle",
    "light": "Door-side cool wash across the green tiles, long shadows off the pegboard hooks, held still air",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(n·L)"
  },
  "trap": "Compare every pair of words character by character — n-squared pairs, each L long.",
  "probe": {
    "room": "the green-tiled dairy bench with a pegboard of hooks",
    "who": "a tortoise hanging a word rail with one tile pulled out, a small girl in shock",
    "impossible": "two gapped rails fusing into one on the hook",
    "means": "for each column, mask it with a wildcard and hash every word; a repeat means two words differ only there"
  },
  "notes": "Techniques from the code: string (Buffer fires), hash-set membership (key cabinet nested within reach, the rail in hand ties it), duplicate detection modifier; no technique beacon fires, so the one owner rule anchors Buffer. The set is a SET (tag alone). Causal oddity (his pull fuses them), serene face kept; Buffer never witnesses so Tya is the beacon-free witness. Element count 6."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`compositor-bench`](../../../../assets/settings/compositor-bench/prompt.md) — Compositor's bench
- Anchor owner: [BUFFER](../../../../memory-language/characters/buffer/buffer.md)
- Witness: [TYA](../../../../memory-language/characters/tya/tya.md)
- Prop: [`map-bare-tag-vs-keyed-tag`](../../../../assets/props/map-bare-tag-vs-keyed-tag/prompt.md) — set vs map vs counter — which structure to declare
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — warm amber, 2 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_403 words after the style block, budget 415. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE], deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Compositor's bench in a green-tiled dairy room, the free-standing key-cabinet pegboard nested at the bench's far end within reach

[OWNER:BUFFER] Buffer — green tortoise, round glasses, grey cap reading "BUFFERING…", patterned shell, deliberate hands; stop-motion puppet chibi proportions. — Lifting a short word rail to a cabinet hook with its second tile pulled out and held in his other hand; the hook already carries an identical gapped rail; Unbothered serenity: half-lidded eyes, tiny smile, head tilted up to the hook, rail lifted in one hand, pulled tile pinched in the other, weight even

[WITNESS:TYA] Tya — small girl, high ponytail, pink hoodie open over a tee printed with a single letter T; round face, big dark eyes; the smallest frame; stop-motion puppet chibi proportions. — one pace inside on the side wall, a tray of spare word rails in her hands, whole body twisted toward the fusing rails; Shock: O-mouth, round eyes, brows high, whole body twisted toward the two rails fusing on the hook, tray tipping

[MODIFIERS] duplicate detection: the gapped rail in Buffer's hand and the gapped rail already on the hook are unmistakably identical — the seen-set hit · map-bare-tag-vs-keyed-tag: a SET — each masked rail hung alone on its hook, nothing beneath it; one hook row per masked column, the earlier column's row already hung

[DATA] Word rails a b c d, a c b d, a a c d on the bench; Buffer lifts a a c d with its second tile pulled; the hook holds a b c d, second tile gone

[ODDITY] As the tile comes out, the two gapped rails slide into each other on the hook and fuse into one, light showing only through the shared gap

[TONE] quiet suspense, subtle: Door-side cool wash across the green tiles, long shadows off the pegboard hooks, held still air. Only TYA reacts; every other character holds their calm working expression.

[RUG] warm amber rug with 2 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Compare every pair of words character by character — n-squared pairs, each L long.)
```

## Recall probe (§15)
1. **Which room?** the green-tiled dairy bench with a pegboard of hooks
2. **Who is in it, doing what?** a tortoise hanging a word rail with one tile pulled out, a small girl in shock
3. **What is impossible?** two gapped rails fusing into one on the hook
4. **What does it mean?** for each column, mask it with a wildcard and hash every word; a repeat means two words differ only there

## Encoder notes
Techniques from the code: string (Buffer fires), hash-set membership (key cabinet nested within reach, the rail in hand ties it), duplicate detection modifier; no technique beacon fires, so the one owner rule anchors Buffer. The set is a SET (tag alone). Causal oddity (his pull fuses them), serene face kept; Buffer never witnesses so Tya is the beacon-free witness. Element count 6.
