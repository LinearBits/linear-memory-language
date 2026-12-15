# Build a frequency table — memory room

> Easy · Hash Maps / Foundation · pattern: Frequency map · O(n)
> Folder: `problems/key-cabinet/magnifying-glass/frequency-counts-core/` · legacy plate: `memory-scenes/problems/hash-maps/build-frequency-table.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given an integer array a, return a map from each distinct value in a to the number of times it appears.
- **Idea:** Tally every value into a count map.
- **Recipe:** Scan once and increment counts[x] in a hash map
- **Tags:** hash-map · **Shared code:** —

## The turn (five words)
**Same value, same hook, pile**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "frequency-counts-core",
  "setting": "key-cabinet",
  "kit": "magnifying-glass",
  "settingLine": "Narrow entry hall, a free-standing pegboard of hooks by the coat rack, one hook bowing under stacked identical tags.",
  "anchor": {
    "owner": null,
    "beacon": "magnifying-glass",
    "performer": "prof-quest",
    "action": "Quest follows the second value-2 tag as it joins the first on hook 2, then reads counts 1,2,1.",
    "face": "Flustered scramble: knees bent, arms juggling lens and brush, mouth open, eyes and goggles turned to the climbing tag."
  },
  "support": [],
  "cast": [
    "prof-quest"
  ],
  "witness": null,
  "null_marker": null,
  "data": "Four input tags [1,2,2,3]. Counter-map hooks hold one 1-tag, two 2-tags, and one 3-tag, giving {1:1,2:2,3:1}.",
  "modifiers": [
    {
      "name": "frequency counting",
      "where": "identical tags stacked on one hook, the hook bowing under the pile — the pile is the count"
    }
  ],
  "props": [
    {
      "id": "map-bare-tag-vs-keyed-tag",
      "where": "COUNTER: identical numbered tags stacked on a single hook, no pouch, no key"
    },
    {
      "id": "bare-hook",
      "where": "hook 3's neighbour hung as normal, hook 2 the first sighting moment frozen: check, then stack"
    }
  ],
  "turn": "Same value, same hook, pile",
  "oddity": "The second 2-tag lifts itself from the input tray and joins its twin on hook 2, leaving exactly two tags there.",
  "tone": {
    "register": "steady craft",
    "intensity": "subtle",
    "light": "Warm even wash from a high side window, no hard shadows, still dust-free air.",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(n)"
  },
  "trap": "Count each value by rescanning the whole list — a nested loop that never needed to exist.",
  "probe": {
    "room": "the narrow entry hall with the pegboard key cabinet",
    "who": "a white-haired explorer with a dinner-plate lens on one bowing hook",
    "impossible": "a tag climbing the board by itself to stack on its twin",
    "means": "one hook per value; a repeat stacks on its own hook — cnt[x] += 1"
  },
  "notes": "No reference code supplied; the summary is a plain counter map. Zero technique rules fire → structure-star: magnifying-glass on the key cabinet, COUNTER variant (stacked identical tags). Frequency counting modifier staged as the tag pile. Quest cast by personality (first room of the batch, no neighbour conflict). Direct contact (the tag noses the lens rim; magnifying-glass is not a state beacon): Quest takes the reaction, solo cast, no witness. Element count 4 (cabinet, Quest with lens, tag tray, climbing tag). Worked-example audit: Four input values [1,2,2,3] match the three counter-map entries 1→1,2→2,3→1 and the output. The old room had unrelated background number tags."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`key-cabinet`](../../../../assets/settings/key-cabinet/prompt.md) — Entry-hall key cabinet
- Anchor beacon: [`magnifying-glass`](../../../../assets/beacons/magnifying-glass/prompt.md) performed by [PROF. QUEST](../../../../memory-language/characters/prof-quest/prof-quest.md)
- Prop: [`map-bare-tag-vs-keyed-tag`](../../../../assets/props/map-bare-tag-vs-keyed-tag/prompt.md) — set vs map vs counter — which structure to declare
- Prop: [`bare-hook`](../../../../assets/props/bare-hook/prompt.md) — a map miss / a failed membership test
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — soft green, 1 stripe
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_316 words after the style block, budget 340. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Narrow entry hall, a free-standing pegboard of hooks by the coat rack, one hook bowing under stacked identical tags.

[CAST:PROF. QUEST] Prof. Quest — white-haired explorer, goggles on the forehead, giant backpack, khaki expedition jacket, sturdy boots; round face, lined eyes; stop-motion puppet chibi proportions.

[BEACON:magnifying-glass performed by PROF. QUEST] a dinner-plate-sized magnifying glass an inch from one structure detail mid-operation (a tag on its one hook, the top plate lifted), a brush in the other hand — Quest follows the second value-2 tag as it joins the first on hook 2, then reads counts 1,2,1.; Flustered scramble: knees bent, arms juggling lens and brush, mouth open, eyes and goggles turned to the climbing tag.

[MODIFIERS] frequency counting: identical tags stacked on one hook, the hook bowing under the pile — the pile is the count · map-bare-tag-vs-keyed-tag: COUNTER: identical numbered tags stacked on a single hook, no pouch, no key · bare-hook: hook 3's neighbour hung as normal, hook 2 the first sighting moment frozen: check, then stack

[DATA] Four input tags [1,2,2,3]. Counter-map hooks hold one 1-tag, two 2-tags, and one 3-tag, giving {1:1,2:2,3:1}.

[ODDITY] The second 2-tag lifts itself from the input tray and joins its twin on hook 2, leaving exactly two tags there.

[TONE] steady craft, subtle: Warm even wash from a high side window, no hard shadows, still dust-free air.

[RUG] soft green rug with 1 border stripe, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Count each value by rescanning the whole list — a nested loop that never needed to exist.)
```

## Recall probe (§15)
1. **Which room?** the narrow entry hall with the pegboard key cabinet
2. **Who is in it, doing what?** a white-haired explorer with a dinner-plate lens on one bowing hook
3. **What is impossible?** a tag climbing the board by itself to stack on its twin
4. **What does it mean?** one hook per value; a repeat stacks on its own hook — cnt[x] += 1

## Encoder notes
No reference code supplied; the summary is a plain counter map. Zero technique rules fire → structure-star: magnifying-glass on the key cabinet, COUNTER variant (stacked identical tags). Frequency counting modifier staged as the tag pile. Quest cast by personality (first room of the batch, no neighbour conflict). Direct contact (the tag noses the lens rim; magnifying-glass is not a state beacon): Quest takes the reaction, solo cast, no witness. Element count 4 (cabinet, Quest with lens, tag tray, climbing tag). Worked-example audit: Four input values [1,2,2,3] match the three counter-map entries 1→1,2→2,3→1 and the output. The old room had unrelated background number tags.
