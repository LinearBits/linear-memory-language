# Decode Numbers — memory room

> Medium · Backtracking / Reference problems · pattern: DFS decode with dictionary prefix matching · O(s * 2^s)
> Folder: `problems/key-cabinet/badger/imp-30-decode-numbers/` · legacy plate: `memory-scenes/problems/backtracking/decode-numbers.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given a string of digits, return every way to decode it into lowercase letters with the keys "1"→a through "26"→z (each key is one or two digits and none starts with 0), in any order — an empty list when no decoding exists.
- **Idea:** At each position try every dict key that matches the prefix.
- **Recipe:** DFS decode with dictionary prefix matching; At each position try every dict key that matches the prefix
- **Tags:** backtracking, string · **Shared code:** guard-empty

## The turn (five words)
**match a key, jump ahead**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "imp-30-decode-numbers",
  "setting": "key-cabinet",
  "kit": "badger",
  "settingLine": "Entry hall: a free-standing pegboard of tagged hooks, a digit-tile rail below it, a branching tunnel under the flagstones.",
  "anchor": {
    "owner": "badger",
    "beacon": null,
    "performer": null,
    "action": "Tunneling under the flagstones at the fork below tag 12, pickaxe mid-swing into the fork ahead, unheld baskets of set letter tiles behind.",
    "face": "determination: brows down and in, lids narrowed, lower lip over set jaw, head low, shoulders forward, weight on the front paw"
  },
  "support": [
    {
      "owner": "buffer",
      "beacon": null,
      "performer": null,
      "doing": "at the rail, laying the decoded letter tile into the output tray, tile footprints behind him, the digit tiles left untouched on the rail",
      "face": "unbothered serenity: half-lidded eyes, tiny smile, deliberate hands laying one tile straight"
    }
  ],
  "cast": [
    "tya"
  ],
  "witness": {
    "human": "tya",
    "doing": "mid-depth beside the pegboard, up on her toes, whole body twisted toward the keys leaping off their hooks",
    "face": "shock: O-mouth, round eyes, brows high, whole body twisted toward the leaping tagged keys, weight on the toes"
  },
  "null_marker": null,
  "data": "Digit string 12 splits as 1|2 → ab or stays 12 → l. Exactly two decodings.",
  "modifiers": [],
  "props": [
    {
      "id": "map-bare-tag-vs-keyed-tag",
      "where": "every hook carries a numbered tag with a small pouch on a short cord beneath it — a map, key to decoded letter"
    },
    {
      "id": "output-bench",
      "where": "a flat tray of set letter tiles at the rail's light end holding the finished decodings"
    }
  ],
  "turn": "match a key, jump ahead",
  "oddity": "Tagged keys leap off the pegboard onto the tiles ahead of Badger's pickaxe; the one that fits melts into a single lettered tile.",
  "tone": {
    "register": "warm triumph",
    "intensity": "medium",
    "light": "golden hall light across the pegboard, dust motes over the digit rail, warm even air, lifted chins",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(s * d^s)"
  },
  "trap": null,
  "probe": {
    "room": "the entry hall with a pegboard of tagged hooks over a digit-tile rail",
    "who": "a miner badger tunneling under the flagstones, a tortoise setting decoded letters in a tray, a small girl in a pink hoodie recoiling",
    "impossible": "tags leaping off their hooks onto the digit tiles, the matching one melting into one lettered tile",
    "means": "at each index try every dictionary key whose text matches the prefix there, recurse from index plus the key's length, record the path when the index reaches the end"
  },
  "notes": "Rules fired: Badger (DFS over the choice of key at each index) and Buffer (string owner, support). Setting is the key cabinet because the dictionary is the structure queried at every step; the digit string nests as the rail below it, at working scale. A non-matching key never opens a fork — the filter runs before the call, so there is no failing branch and no sad return, and the check is a text match, not a positional one, so no Mr. Null. Oddity is Badger-caused but off his body, so he keeps the owner face and Tya is the beacon-free witness. Element count 6."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`key-cabinet`](../../../../assets/settings/key-cabinet/prompt.md) — Entry-hall key cabinet
- Anchor owner: [BADGER](../../../../memory-language/characters/badger/badger.md)
- Support owner: [BUFFER](../../../../memory-language/characters/buffer/buffer.md)
- Witness: [TYA](../../../../memory-language/characters/tya/tya.md)
- Prop: [`map-bare-tag-vs-keyed-tag`](../../../../assets/props/map-bare-tag-vs-keyed-tag/prompt.md) — set vs map vs counter — which structure to declare
- Prop: [`output-bench`](../../../../assets/props/output-bench/prompt.md) — a result collection built up, vs in-place editing
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — warm amber, 2 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n)

## Render prompt — paste-ready (§12 order)

_398 words after the style block, budget 490. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Entry hall: a free-standing pegboard of tagged hooks, a digit-tile rail below it, a branching tunnel under the flagstones.

[OWNER:BADGER] Badger the miner — stocky badger, black-and-white striped face, yellow hard hat with a round headlamp, brown canvas overalls over grey fur, short pickaxe, small paws, big flat feet; stop-motion puppet chibi proportions; no other light on him. — Tunneling under the flagstones at the fork below tag 12, pickaxe mid-swing into the fork ahead, unheld baskets of set letter tiles behind.; determination: brows down and in, lids narrowed, lower lip over set jaw, head low, shoulders forward, weight on the front paw

[OWNER:BUFFER] Buffer — green tortoise, round glasses, grey cap reading "BUFFERING…", patterned shell, deliberate hands; stop-motion puppet chibi proportions. — at the rail, laying the decoded letter tile into the output tray, tile footprints behind him, the digit tiles left untouched on the rail; unbothered serenity: half-lidded eyes, tiny smile, deliberate hands laying one tile straight

[WITNESS:TYA] Tya — small girl, high ponytail, pink hoodie open over a tee printed with a single letter T; round face, big dark eyes; the smallest frame; stop-motion puppet chibi proportions. — mid-depth beside the pegboard, up on her toes, whole body twisted toward the keys leaping off their hooks; shock: O-mouth, round eyes, brows high, whole body twisted toward the leaping tagged keys, weight on the toes

[MODIFIERS] map-bare-tag-vs-keyed-tag: every hook carries a numbered tag with a small pouch on a short cord beneath it — a map, key to decoded letter · output-bench: a flat tray of set letter tiles at the rail's light end holding the finished decodings

[DATA] Digit string 12 splits as 1|2 → ab or stays 12 → l. Exactly two decodings.

[ODDITY] Tagged keys leap off the pegboard onto the tiles ahead of Badger's pickaxe; the one that fits melts into a single lettered tile.

[TONE] warm triumph, medium: golden hall light across the pegboard, dust motes over the digit rail, warm even air, lifted chins. Only TYA reacts; every other character holds their calm working expression.

[RUG] warm amber rug with 2 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.
```

## Recall probe (§15)
1. **Which room?** the entry hall with a pegboard of tagged hooks over a digit-tile rail
2. **Who is in it, doing what?** a miner badger tunneling under the flagstones, a tortoise setting decoded letters in a tray, a small girl in a pink hoodie recoiling
3. **What is impossible?** tags leaping off their hooks onto the digit tiles, the matching one melting into one lettered tile
4. **What does it mean?** at each index try every dictionary key whose text matches the prefix there, recurse from index plus the key's length, record the path when the index reaches the end

## Encoder notes
Rules fired: Badger (DFS over the choice of key at each index) and Buffer (string owner, support). Setting is the key cabinet because the dictionary is the structure queried at every step; the digit string nests as the rail below it, at working scale. A non-matching key never opens a fork — the filter runs before the call, so there is no failing branch and no sad return, and the check is a text match, not a positional one, so no Mr. Null. Oddity is Badger-caused but off his body, so he keeps the owner face and Tya is the beacon-free witness. Element count 6.
