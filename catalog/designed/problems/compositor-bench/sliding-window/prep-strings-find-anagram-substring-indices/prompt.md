# Find anagram substring indices — memory room

> Medium · Strings / Strings · pattern: Sliding window freq · O(n)
> Folder: `problems/compositor-bench/sliding-window/prep-strings-find-anagram-substring-indices/` · legacy plate: `memory-scenes/problems/strings/find-anagram-substring-indices.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given strings s and p of lowercase letters, return, in increasing order, every index i such that the substring of s of length |p| starting at i is an anagram of p (the same letters with the same counts); return an empty list if there is none.
- **Idea:** 26-count window slides; all-zero counts means anagram here.
- **Recipe:** add s[r], drop s[r-len(p)]; all-zero -> record start
- **Tags:** string · **Shared code:** guard-empty, window-slide

## The turn (five words)
**All counts zero means anagram**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-strings-find-anagram-substring-indices",
  "setting": "compositor-bench",
  "kit": "sliding-window",
  "settingLine": "Compositor's bench under clerestory windows: a ten-tile rail, a flat type case at its elbow, a numeral tray at the end.",
  "anchor": {
    "owner": null,
    "beacon": "sliding-window",
    "performer": "tya",
    "action": "Hands flat on both uprights of a three-tile frame standing over the rail's seventh to ninth tiles, six positions passed behind it, the last tile ahead still untouched.",
    "face": "Shock: O-mouth, round eyes, whole body twisted toward the glass-clear tiles inside her frame, hands still flat on the uprights."
  },
  "support": [
    {
      "owner": "buffer",
      "beacon": null,
      "performer": null,
      "doing": "laying the final d tile at the rail's end ahead of the frame, tile footprints trailing behind him",
      "face": "Unbothered serenity: half-lidded, tiny smile, deliberate hands."
    }
  ],
  "cast": [
    "tya"
  ],
  "witness": null,
  "null_marker": null,
  "data": "The rail c b a e b a b a c d, ten tiles; the type case with every compartment empty; the numeral tile 0 in the tray.",
  "modifiers": [
    {
      "name": "frequency counting",
      "where": "the type case — add the tile entering the frame, drop the tile leaving it"
    }
  ],
  "props": [
    {
      "id": "string-type-case",
      "where": "flat type case at her elbow: diff[26], every compartment level-empty at the frozen instant"
    },
    {
      "id": "output-bench",
      "where": "small tray at the light end holding the numeral 0 tile"
    }
  ],
  "turn": "All counts zero means anagram",
  "oddity": "The three tiles inside her frame have gone glass-clear, the rail showing through them, and every compartment of the type case beside her stands empty.",
  "tone": {
    "register": "steady craft",
    "intensity": "medium",
    "light": "even cool daylight from the clerestory, a brighter band across the frame, still air",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(n)"
  },
  "trap": "Sort every length-p slice and compare it to sorted p — re-sorting at each position instead of nudging two counts.",
  "probe": {
    "room": "the bench with a ten-tile rail and a type case",
    "who": "a small girl gripping a three-tile frame on the rail, a tortoise laying the last tile",
    "impossible": "the tiles inside the frame gone transparent",
    "means": "keep 26 counts; add the tile entering, remove the one leaving; when all counts are zero, record the start index"
  },
  "notes": "Rules fired: sliding-window (one real fixed-width window over the rail — two-pointer selector: one sequence, one frame) and Buffer (strings); frequency counting modifier in the type case. sliding-window anchors (search & order over substrate). Direct contact — the clear tiles are inside Tya's frame — and sliding-window is not a state beacon, so Tya's shock replaces the working face; no witness needed. Tya cast for thumbnail shock (room 1 not adjacent). Element count 6."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`compositor-bench`](../../../../assets/settings/compositor-bench/prompt.md) — Compositor's bench
- Anchor beacon: [`sliding-window`](../../../../assets/beacons/sliding-window/prompt.md) performed by [TYA](../../../../memory-language/characters/tya/tya.md)
- Support owner: [BUFFER](../../../../memory-language/characters/buffer/buffer.md)
- Prop: [`string-type-case`](../../../../assets/props/string-type-case/prompt.md) — a fixed-size frequency array indexed by character, vs a hash map
- Prop: [`output-bench`](../../../../assets/props/output-bench/prompt.md) — a result collection built up, vs in-place editing
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — warm amber, 2 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_390 words after the style block, budget 415. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE], deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Compositor's bench under clerestory windows: a ten-tile rail, a flat type case at its elbow, a numeral tray at the end.

[CAST:TYA] Tya — small girl, high ponytail, pink hoodie open over a tee printed with a single letter T; round face, big dark eyes; the smallest frame; stop-motion puppet chibi proportions.

[BEACON:sliding-window performed by TYA] a glassless rectangular wooden frame as tall as a letter tile, spanning three to five tiles, standing upright on the tile rail; one hand flat on each upright — Hands flat on both uprights of a three-tile frame standing over the rail's seventh to ninth tiles, six positions passed behind it, the last tile ahead still untouched.; Shock: O-mouth, round eyes, whole body twisted toward the glass-clear tiles inside her frame, hands still flat on the uprights.

[OWNER:BUFFER] Buffer — green tortoise, round glasses, grey cap reading "BUFFERING…", patterned shell, deliberate hands; stop-motion puppet chibi proportions. — laying the final d tile at the rail's end ahead of the frame, tile footprints trailing behind him; Unbothered serenity: half-lidded, tiny smile, deliberate hands.

[MODIFIERS] frequency counting: the type case — add the tile entering the frame, drop the tile leaving it · string-type-case: flat type case at her elbow: diff[26], every compartment level-empty at the frozen instant · output-bench: small tray at the light end holding the numeral 0 tile

[DATA] The rail c b a e b a b a c d, ten tiles; the type case with every compartment empty; the numeral tile 0 in the tray.

[ODDITY] The three tiles inside her frame have gone glass-clear, the rail showing through them, and every compartment of the type case beside her stands empty.

[TONE] steady craft, medium: even cool daylight from the clerestory, a brighter band across the frame, still air.

[RUG] warm amber rug with 2 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Sort every length-p slice and compare it to sorted p — re-sorting at each position instead of nudging two counts.)
```

## Recall probe (§15)
1. **Which room?** the bench with a ten-tile rail and a type case
2. **Who is in it, doing what?** a small girl gripping a three-tile frame on the rail, a tortoise laying the last tile
3. **What is impossible?** the tiles inside the frame gone transparent
4. **What does it mean?** keep 26 counts; add the tile entering, remove the one leaving; when all counts are zero, record the start index

## Encoder notes
Rules fired: sliding-window (one real fixed-width window over the rail — two-pointer selector: one sequence, one frame) and Buffer (strings); frequency counting modifier in the type case. sliding-window anchors (search & order over substrate). Direct contact — the clear tiles are inside Tya's frame — and sliding-window is not a state beacon, so Tya's shock replaces the working face; no witness needed. Tya cast for thumbnail shock (room 1 not adjacent). Element count 6.
