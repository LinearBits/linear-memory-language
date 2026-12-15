# Object as key — memory room

> Easy · Hash Maps / Hash maps · pattern: Custom hash key / struct map · O(n + g)
> Folder: `problems/key-cabinet/magnifying-glass/prep-hash-maps-object-as-key/` · legacy plate: `memory-scenes/problems/hash-maps/object-as-key.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given a list of students, each an {ID, Name} record, and a list of grade rows {Student: {ID, Name}, Grade}, return a {Student, Grade} row for every entry in the students list that has a grade row with the same ID and the same Name, in the order of the students list. A student listed twice gets a row each time; return an empty list if nothing matches.
- **Idea:** The whole struct value is the map key; Go compares its fields.
- **Recipe:** gradeOf := map[Student]int from the grade rows; append {s, gradeOf[s]} when ok
- **Tags:** hash-map · **Shared code:** —

## The turn (five words)
**Whole pair is one key**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-hash-maps-object-as-key",
  "setting": "key-cabinet",
  "kit": "magnifying-glass",
  "settingLine": "Schoolhouse entry hall: pegboard of two-part tags with pouches beneath, one hook bare, a result tray on a side desk.",
  "anchor": {
    "owner": null,
    "beacon": "magnifying-glass",
    "performer": "link",
    "action": "Link looks up each complete ID-and-name tag; (1,Ben) does not match (1,Ana), (3,Cleo) is absent, and only Ana and Ben earn output rows.",
    "face": "Wince: shoulders up, teeth showing, head turned to the splitting tag, flinching lean-back, lens still held up."
  },
  "support": [],
  "cast": [
    "link"
  ],
  "witness": null,
  "null_marker": null,
  "data": "Students in order (1,Ana),(2,Ben),(3,Cleo),(1,Ben). Grade map has (1,Ana)→95,(2,Ben)→80,(4,Dan)→70. Whole (ID,Name) keys match only the first two students, output (1,Ana)→95,(2,Ben)→80.",
  "modifiers": [],
  "props": [
    {
      "id": "map-bare-tag-vs-keyed-tag",
      "where": "MAP: each two-part tag with a small pouch of pebbles beneath on a short cord"
    },
    {
      "id": "bare-hook",
      "where": "the hook beside the lens bare — 3C has no grade, the lookup misses"
    },
    {
      "id": "output-bench",
      "where": "a result tray on a side desk holding copied tag-and-pouch pairs in arrival order"
    }
  ],
  "turn": "Whole pair is one key",
  "oddity": "The paired ID-and-name tag locks as one key under Link’s lens; a same-ID different-name tag slides past the hook without attaching.",
  "tone": {
    "register": "hushed wonder",
    "intensity": "medium",
    "light": "Cool dim hall, the lens's glass the single bright focus under one low lamp, motes still.",
    "deepSource": true
  },
  "climb": {
    "complexity": "O(n), O(1) per lookup"
  },
  "trap": "Join the fields into a string key instead of hashing the whole value.",
  "probe": {
    "room": "the schoolhouse hall with two-part tags on a pegboard",
    "who": "a goggled boy in a green jacket with a lens on one tag, a bare hook beside it",
    "impossible": "a tag splitting into plate and tile and only hanging when whole",
    "means": "the whole tuple is the key; if s in grades: result[s] = grades[s]"
  },
  "notes": "Hash map lookup keyed by a whole struct: no technique rule fires → structure-star magnifying-glass on the key cabinet, MAP variant. The struct key is one riveted two-part tag (never a lashed pair — those never hang on hooks). Bare hook for the missing student. Link cast for variety (Tya neighbour) and the wince; chains stay at his belt (not a list room). Direct contact (the halves tap the glass): Link takes the reaction, solo cast. Hushed wonder, medium, the lens the single focus (deep-source named). Element count 5. Worked-example audit: The whole (ID,Name) object is the map key. Four students, three grade rows, and exactly two successful lookups match Learn; (1,Ben) remains unmatched despite sharing ID 1."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`key-cabinet`](../../../../assets/settings/key-cabinet/prompt.md) — Entry-hall key cabinet
- Anchor beacon: [`magnifying-glass`](../../../../assets/beacons/magnifying-glass/prompt.md) performed by [LINK](../../../../memory-language/characters/link/link.md)
- Prop: [`map-bare-tag-vs-keyed-tag`](../../../../assets/props/map-bare-tag-vs-keyed-tag/prompt.md) — set vs map vs counter — which structure to declare
- Prop: [`bare-hook`](../../../../assets/props/bare-hook/prompt.md) — a map miss / a failed membership test
- Prop: [`output-bench`](../../../../assets/props/output-bench/prompt.md) — a result collection built up, vs in-place editing
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — soft green, 1 stripe
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_322 words after the style block, budget 340 · faces compressed to their tell. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Schoolhouse entry hall: pegboard of two-part tags with pouches beneath, one hook bare, a result tray on a side desk.

[CAST:LINK] Link — boy with goggles up on his hair, green jacket, short lengths of chain clipped at his belt (in both hands only in linked-list rooms); stop-motion puppet chibi proportions.

[BEACON:magnifying-glass performed by LINK] a dinner-plate-sized magnifying glass an inch from one structure detail mid-operation (a tag on its one hook, the top plate lifted), a brush in the other hand — Link looks up each complete ID-and-name tag; (1,Ben) does not match (1,Ana), (3,Cleo) is absent, and only Ana and Ben earn output rows.; Wince: shoulders up.

[MODIFIERS] map-bare-tag-vs-keyed-tag: MAP: each two-part tag with a small pouch of pebbles beneath on a short cord · bare-hook: the hook beside the lens bare — 3C has no grade, the lookup misses · output-bench: a result tray on a side desk holding copied tag-and-pouch pairs in arrival order

[DATA] Students in order (1,Ana),(2,Ben),(3,Cleo),(1,Ben). Grade map has (1,Ana)→95,(2,Ben)→80,(4,Dan)→70. Whole (ID,Name) keys match only the first two students, output (1,Ana)→95,(2,Ben)→80.

[ODDITY] The paired ID-and-name tag locks as one key under Link’s lens; a same-ID different-name tag slides past the hook without attaching.

[TONE] hushed wonder, medium: Cool dim hall, the lens's glass the single bright focus under one low lamp, motes still. The single primary source sits deep in the room, not at the door (deep-source exception, named).

[RUG] soft green rug with 1 border stripe, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Join the fields into a string key instead of hashing the whole value.)
```

## Recall probe (§15)
1. **Which room?** the schoolhouse hall with two-part tags on a pegboard
2. **Who is in it, doing what?** a goggled boy in a green jacket with a lens on one tag, a bare hook beside it
3. **What is impossible?** a tag splitting into plate and tile and only hanging when whole
4. **What does it mean?** the whole tuple is the key; if s in grades: result[s] = grades[s]

## Encoder notes
Hash map lookup keyed by a whole struct: no technique rule fires → structure-star magnifying-glass on the key cabinet, MAP variant. The struct key is one riveted two-part tag (never a lashed pair — those never hang on hooks). Bare hook for the missing student. Link cast for variety (Tya neighbour) and the wince; chains stay at his belt (not a list room). Direct contact (the halves tap the glass): Link takes the reaction, solo cast. Hushed wonder, medium, the lens the single focus (deep-source named). Element count 5. Worked-example audit: The whole (ID,Name) object is the map key. Four students, three grade rows, and exactly two successful lookups match Learn; (1,Ben) remains unmatched despite sharing ID 1.
