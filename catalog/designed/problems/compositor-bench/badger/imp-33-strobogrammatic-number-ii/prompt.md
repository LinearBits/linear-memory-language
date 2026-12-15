# Strobogrammatic Number II — memory room

> Medium · Backtracking / Reference problems · pattern: Two-pointer strobogrammatic generation · O(n · 5^(n/2))
> Folder: `problems/compositor-bench/badger/imp-33-strobogrammatic-number-ii/` · legacy plate: `memory-scenes/problems/backtracking/strobogrammatic-number-ii.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given an integer n ≥ 1, return every strobogrammatic number of length n (it reads the same after a 180° turn), as strings in any order. A number may start with 0 only when n = 1.
- **Idea:** Fill pairs from both ends with 00/11/88/69/96 (never 00 at the outer rim); middle gets 0/1/8 when odd.
- **Recipe:** Two-pointer strobogrammatic generation; Fill pairs from both ends with 00/11/88/69/96 (never 00 at the outer rim); middle gets 0/1/8 when odd
- **Tags:** backtracking, string · **Shared code:** —

## The turn (five words)
**fill both ends as mirrors**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "imp-33-strobogrammatic-number-ii",
  "setting": "compositor-bench",
  "kit": "badger",
  "settingLine": "Compositor's bench: one long mirrored rail on trestles, blank slots between its ends, a branching tunnel underneath.",
  "anchor": {
    "owner": "badger",
    "beacon": null,
    "performer": null,
    "action": "Tunneling the mirrored fork under the rail's middle, pickaxe mid-swing, the tunnel ahead open, unheld baskets of paired tiles at finished ends.",
    "face": "startle: brows shot up, mouth open, recoil half-step, weight back, pickaxe paw frozen mid-swing, free paw thrown up, ears back"
  },
  "support": [
    {
      "owner": "buffer",
      "beacon": null,
      "performer": null,
      "doing": "at the rail's near end, setting the outer tile of the pair into the low slot, tile footprints behind him along the rail",
      "face": "unbothered serenity: half-lidded eyes, tiny smile, deliberate hands laying one tile straight"
    },
    {
      "owner": "buffer",
      "beacon": null,
      "performer": null,
      "doing": "at the rail's far end, hands closing on the high slot as the matching tile appears in it already set, his own tile still in the other hand",
      "face": "unbothered serenity: half-lidded eyes, tiny smile, deliberate hands, tile held level"
    }
  ],
  "cast": [],
  "witness": null,
  "null_marker": null,
  "data": "n = 2. Four valid non-leading-zero numbers remain unchanged when rotated: 11,69,88,96.",
  "modifiers": [],
  "props": [
    {
      "id": "output-bench",
      "where": "a flat tray of set tiles below the rail's midpoint holding the finished numbers"
    }
  ],
  "turn": "fill both ends as mirrors",
  "oddity": "Badger's tunnel forks in mirror image under his own paws, and every tile the near Buffer sets stamps itself upside-down at the far end.",
  "tone": {
    "register": "quiet suspense",
    "intensity": "subtle",
    "light": "low side light along the rail, both ends held in equal shadow, dust hanging, air completely still",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(n · 5^(n/2))"
  },
  "trap": "Generating every n-digit number and testing each for symmetry — building the outer pair first keeps only the five legal pairings alive.",
  "probe": {
    "room": "the compositor's bench with one long rail and a mirrored tunnel beneath it",
    "who": "two tortoises at opposite ends of one rail setting a matching pair, a miner badger recoiling mid-swing below them",
    "impossible": "the tunnel forking in mirror image and each near tile stamping itself upside-down at the far end",
    "means": "recurse inward from both ends filling one of the five rotatable pairs each call, never 0 at the outermost slot, and put 0, 1 or 8 in the middle when the length is odd"
  },
  "notes": "Rules fired: Badger (DFS over the five pair choices drives the loop) and the two-Buffer combo (the two ends of one string worked character by character — the string two-pointer cue, so neither long-arms nor two-windows fires). Ladder: traversal outranks substrate, so Badger anchors and the pair supports. The leading-zero rule is a value rule at one slot, not an attack line, so no Mr. Null. Direct contact: the mirrored fork is under Badger's paws and he is not a state beacon, so his owner reaction replaces his working face; the Buffers keep their serenity and never witness, so no human is cast — three characters, cap respected. Element count 6."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`compositor-bench`](../../../../assets/settings/compositor-bench/prompt.md) — Compositor's bench
- Anchor owner: [BADGER](../../../../memory-language/characters/badger/badger.md)
- Support owner: [BUFFER](../../../../memory-language/characters/buffer/buffer.md)
- Support owner: [BUFFER](../../../../memory-language/characters/buffer/buffer.md)
- Prop: [`output-bench`](../../../../assets/props/output-bench/prompt.md) — a result collection built up, vs in-place editing
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — warm amber, 2 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_381 words after the style block, budget 490. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Compositor's bench: one long mirrored rail on trestles, blank slots between its ends, a branching tunnel underneath.

[OWNER:BADGER] Badger the miner — stocky badger, black-and-white striped face, yellow hard hat with a round headlamp, brown canvas overalls over grey fur, short pickaxe, small paws, big flat feet; stop-motion puppet chibi proportions; no other light on him. — Tunneling the mirrored fork under the rail's middle, pickaxe mid-swing, the tunnel ahead open, unheld baskets of paired tiles at finished ends.; startle: brows shot up, mouth open, recoil half-step, weight back, pickaxe paw frozen mid-swing, free paw thrown up, ears back

[OWNER:BUFFER] Buffer — green tortoise, round glasses, grey cap reading "BUFFERING…", patterned shell, deliberate hands; stop-motion puppet chibi proportions. — at the rail's near end, setting the outer tile of the pair into the low slot, tile footprints behind him along the rail; unbothered serenity: half-lidded eyes, tiny smile, deliberate hands laying one tile straight

[OWNER:BUFFER] Buffer — green tortoise, round glasses, grey cap reading "BUFFERING…", patterned shell, deliberate hands; stop-motion puppet chibi proportions. — at the rail's far end, hands closing on the high slot as the matching tile appears in it already set, his own tile still in the other hand; unbothered serenity: half-lidded eyes, tiny smile, deliberate hands, tile held level

[MODIFIERS] output-bench: a flat tray of set tiles below the rail's midpoint holding the finished numbers

[DATA] n = 2. Four valid non-leading-zero numbers remain unchanged when rotated: 11,69,88,96.

[ODDITY] Badger's tunnel forks in mirror image under his own paws, and every tile the near Buffer sets stamps itself upside-down at the far end.

[TONE] quiet suspense, subtle: low side light along the rail, both ends held in equal shadow, dust hanging, air completely still.

[RUG] warm amber rug with 2 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Generating every n-digit number and testing each for symmetry — building the outer pair first keeps only the five legal pairings alive.)
```

## Recall probe (§15)
1. **Which room?** the compositor's bench with one long rail and a mirrored tunnel beneath it
2. **Who is in it, doing what?** two tortoises at opposite ends of one rail setting a matching pair, a miner badger recoiling mid-swing below them
3. **What is impossible?** the tunnel forking in mirror image and each near tile stamping itself upside-down at the far end
4. **What does it mean?** recurse inward from both ends filling one of the five rotatable pairs each call, never 0 at the outermost slot, and put 0, 1 or 8 in the middle when the length is odd

## Encoder notes
Rules fired: Badger (DFS over the five pair choices drives the loop) and the two-Buffer combo (the two ends of one string worked character by character — the string two-pointer cue, so neither long-arms nor two-windows fires). Ladder: traversal outranks substrate, so Badger anchors and the pair supports. The leading-zero rule is a value rule at one slot, not an attack line, so no Mr. Null. Direct contact: the mirrored fork is under Badger's paws and he is not a state beacon, so his owner reaction replaces his working face; the Buffers keep their serenity and never witness, so no human is cast — three characters, cap respected. Element count 6.
