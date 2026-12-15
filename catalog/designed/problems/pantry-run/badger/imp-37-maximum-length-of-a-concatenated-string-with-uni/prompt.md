# Maximum Length of a Concatenated String with Unique Characters — memory room

> Medium · Backtracking / Reference problems · pattern: Bitmask backtracking over unique strings · O(2^n)
> Folder: `problems/pantry-run/badger/imp-37-maximum-length-of-a-concatenated-string-with-uni/` · legacy plate: `memory-scenes/problems/backtracking/maximum-unique-concatenation.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given an array arr of lowercase strings, return the maximum length of a string formed by concatenating some of them (kept in their original order) whose characters are all distinct; return 0 if no string can be used.
- **Idea:** Each string as 26-bit mask; skip internal duplicates; include if no overlap.
- **Recipe:** Bitmask backtracking over unique strings; Each string as 26-bit mask; skip internal duplicates; include if no overlap
- **Tags:** backtracking, bitmask · **Shared code:** running-best

## The turn (five words)
**overlapping letters close that branch**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "imp-37-maximum-length-of-a-concatenated-string-with-uni",
  "setting": "pantry-run",
  "kit": "badger",
  "settingLine": "Pantry: three bins of word tiles, a sliding peg on the wall post, eight toggles above, tunnel below.",
  "anchor": {
    "owner": "badger",
    "beacon": null,
    "performer": null,
    "action": "Tunneling past the second bin's fork with its tile pair in his paw, pickaxe mid-swing into the next fork, unheld baskets behind.",
    "face": "determination: brows down and in, lids narrowed, lower lip over set jaw, head low, shoulders forward, weight on the front paw"
  },
  "support": [
    {
      "owner": "buffer",
      "beacon": null,
      "performer": null,
      "doing": "at the bins, lifting one word's two tiles out and holding them side by side, tile footprints behind him along the run",
      "face": "unbothered serenity: half-lidded eyes, tiny smile, deliberate hands, both tiles held level"
    },
    {
      "owner": null,
      "beacon": "byte-switches",
      "performer": "ness",
      "doing": "index finger on one of the eight toggles, arm along the row, the switches for letters already taken standing up, the rest down",
      "face": "doubting lean: chin tucked, head turned to the switches, one eye narrowed with cheek pushed up, mouth pulled aside, weight back"
    }
  ],
  "cast": [
    "ness"
  ],
  "witness": null,
  "null_marker": null,
  "data": "Input words un, iq, ue. Both uniq and ique contain four distinct letters; unue repeats u and is rejected. Maximum length is 4.",
  "modifiers": [
    {
      "name": "duplicate detection",
      "where": "the two identical u tiles, one in the first bin and one in the third, the pair whose branch closes"
    }
  ],
  "props": [
    {
      "id": "high-water-peg",
      "where": "the sliding peg on the wall post standing at the longest overlap-free run so far, nudged up inside the walk"
    },
    {
      "id": "skipped-lid",
      "where": "one bin left lidded among the opened ones — a word with a repeated letter inside it, dropped before the walk begins"
    }
  ],
  "turn": "overlapping letters close that branch",
  "oddity": "Every tile Badger carries throws a toggle on the wall; when two tiles claim one toggle it snaps back and the fork ahead collapses into rubble.",
  "tone": {
    "register": "comic chaos",
    "intensity": "theatrical",
    "light": "hard flat light off the toggle board, dust shaking from the collapsing fork, shadows jumping along the bins",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(2^n)"
  },
  "trap": "Concatenating each candidate and re-scanning it for repeats — one 26-bit mask per word turns the whole test into a single AND.",
  "probe": {
    "room": "the pantry run with word-tile bins, a row of eight toggles and a sliding peg",
    "who": "a miner badger tunneling under the bins with tiles in his paw, a tortoise holding a word's tiles, a teen detective at the toggle row",
    "impossible": "tiles throwing toggles from a distance, a doubly claimed toggle snapping back and collapsing the fork ahead",
    "means": "turn each word into a bit mask, drop the ones with an internal repeat, and DFS from the current index taking a word only when its mask misses the path's, keeping the largest bit count"
  },
  "notes": "Rules fired: Badger (DFS over take-or-skip drives the loop), byte-switches (the 26-bit masks, their AND and OR) and Buffer (string owner — the mask is built by reading characters). Ladder: traversal outranks substrate, so Badger anchors and byte-switches supports. The best-so-far is the sliding peg; the internal-duplicate pre-filter is the one lidded bin; the overlap test is a value rule, not positional, so no Mr. Null. Byte-switches is not a state beacon, so under the who-takes-the-reaction rule the support performer at the switches carries the reaction while the eight-toggle row keeps the technique legible; Badger keeps his owner working face and no fourth character is spent. Ness cast for variety — no neighbour in this batch or the next stars her. Element count 6."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`pantry-run`](../../../../assets/settings/pantry-run/prompt.md) — Pantry / locker wall / shoe-cubby wall
- Anchor owner: [BADGER](../../../../memory-language/characters/badger/badger.md)
- Support owner: [BUFFER](../../../../memory-language/characters/buffer/buffer.md)
- Support beacon: [`byte-switches`](../../../../assets/beacons/byte-switches/prompt.md) performed by [NESS](../../../../memory-language/characters/ness/ness.md)
- Prop: [`high-water-peg`](../../../../assets/props/high-water-peg/prompt.md) — best-so-far / running max or min, updated inside the loop
- Prop: [`skipped-lid`](../../../../assets/props/skipped-lid/prompt.md) — continue / a conditional skip inside the loop
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — warm amber, 2 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(2ⁿ)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_453 words after the style block, budget 490 · faces compressed to their tell. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Pantry: three bins of word tiles, a sliding peg on the wall post, eight toggles above, tunnel below.

[OWNER:BADGER] Badger the miner — stocky badger, black-and-white striped face, yellow hard hat with a round headlamp, brown canvas overalls over grey fur, short pickaxe, small paws, big flat feet; stop-motion puppet chibi proportions; no other light on him. — Tunneling past the second bin's fork with its tile pair in his paw, pickaxe mid-swing into the next fork, unheld baskets behind.; determination: brows down and in.

[OWNER:BUFFER] Buffer — green tortoise, round glasses, grey cap reading "BUFFERING…", patterned shell, deliberate hands; stop-motion puppet chibi proportions. — at the bins, lifting one word's two tiles out and holding them side by side, tile footprints behind him along the run; unbothered serenity: half-lidded eyes, tiny smile, deliberate hands, both tiles held level

[CAST:NESS] Ness — teen detective, long dark curls, black jacket, gold badge on the lapel; lean frame; stop-motion puppet chibi proportions.

[BEACON:byte-switches performed by NESS] exactly eight identical hand-sized toggle levers in one horizontal row at shoulder height on a plain wall, some up, some down; one finger on one — index finger on one of the eight toggles, arm along the row, the switches for letters already taken standing up, the rest down; doubting lean: chin tucked.

[MODIFIERS] duplicate detection: the two identical u tiles, one in the first bin and one in the third, the pair whose branch closes · high-water-peg: the sliding peg on the wall post standing at the longest overlap-free run so far, nudged up inside the walk · skipped-lid: one bin left lidded among the opened ones — a word with a repeated letter inside it, dropped before the walk begins

[DATA] Input words un, iq, ue. Both uniq and ique contain four distinct letters; unue repeats u and is rejected. Maximum length is 4.

[ODDITY] Every tile Badger carries throws a toggle on the wall; when two tiles claim one toggle it snaps back and the fork ahead collapses into rubble.

[TONE] comic chaos, theatrical: hard flat light off the toggle board, dust shaking from the collapsing fork, shadows jumping along the bins.

[RUG] warm amber rug with 2 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of outdoor flights forking two-by-two three levels deep across a hillside (O(2ⁿ)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Concatenating each candidate and re-scanning it for repeats — one 26-bit mask per word turns the whole test into a single AND.)
```

## Recall probe (§15)
1. **Which room?** the pantry run with word-tile bins, a row of eight toggles and a sliding peg
2. **Who is in it, doing what?** a miner badger tunneling under the bins with tiles in his paw, a tortoise holding a word's tiles, a teen detective at the toggle row
3. **What is impossible?** tiles throwing toggles from a distance, a doubly claimed toggle snapping back and collapsing the fork ahead
4. **What does it mean?** turn each word into a bit mask, drop the ones with an internal repeat, and DFS from the current index taking a word only when its mask misses the path's, keeping the largest bit count

## Encoder notes
Rules fired: Badger (DFS over take-or-skip drives the loop), byte-switches (the 26-bit masks, their AND and OR) and Buffer (string owner — the mask is built by reading characters). Ladder: traversal outranks substrate, so Badger anchors and byte-switches supports. The best-so-far is the sliding peg; the internal-duplicate pre-filter is the one lidded bin; the overlap test is a value rule, not positional, so no Mr. Null. Byte-switches is not a state beacon, so under the who-takes-the-reaction rule the support performer at the switches carries the reaction while the eight-toggle row keeps the technique legible; Badger keeps his owner working face and no fourth character is spent. Ness cast for variety — no neighbour in this batch or the next stars her. Element count 6.
