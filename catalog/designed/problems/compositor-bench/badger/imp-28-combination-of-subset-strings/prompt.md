# All Length-K Strings from a Character Set — memory room

> Medium · Backtracking / Reference problems · pattern: k-length strings from charset with reuse · O(k * s^k)
> Folder: `problems/compositor-bench/badger/imp-28-combination-of-subset-strings/` · legacy plate: `memory-scenes/problems/backtracking/subset-combinations.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given a string chars of distinct characters and an integer k, return every string of length k made from those characters, with repetition allowed, in any order.
- **Idea:** Extend path char by char until length k.
- **Recipe:** k-length strings from charset with reuse; Extend path char by char until length k
- **Tags:** backtracking, string · **Shared code:** guard-empty

## The turn (five words)
**same letters reused every slot**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "imp-28-combination-of-subset-strings",
  "setting": "compositor-bench",
  "kit": "badger",
  "settingLine": "Compositor's bench: a short tile rail under a high louvred window, the wall behind opening into a branching tunnel.",
  "anchor": {
    "owner": "badger",
    "beacon": null,
    "performer": null,
    "action": "Tunneling the third fork behind the bench, pickaxe mid-swing into the fork ahead, still-open tunnel beyond, unheld baskets of two tiles at finished ends.",
    "face": "determination: brows down and in, lids narrowed, lower lip over set jaw, head low, shoulders forward, weight on the front paw"
  },
  "support": [
    {
      "owner": "buffer",
      "beacon": null,
      "performer": null,
      "doing": "on the bench above, laying one letter tile at a time onto the rail, tile footprints behind him, the rail never emptying",
      "face": "unbothered serenity: half-lidded eyes, tiny smile, deliberate hands laying one tile straight"
    }
  ],
  "cast": [
    "ben"
  ],
  "witness": {
    "human": "ben",
    "doing": "mid-depth beside the bench, donut hand frozen, chest snapped toward the baskets filling with tiles nobody carried",
    "face": "wide-eyed surprise: brows shot up, round eyes, mouth open, chest snapped toward the minting baskets, weight back, donut forgotten"
  },
  "null_marker": null,
  "data": "Alphabet a,b and k = 2. Each position may reuse either letter, yielding aa, ab, ba, bb.",
  "modifiers": [],
  "props": [
    {
      "id": "output-bench",
      "where": "a flat tray of set tiles at the light end of the rail holding the finished length-two strings"
    }
  ],
  "turn": "same letters reused every slot",
  "oddity": "Every fork Badger opens mints a copy of the tile above it into the basket at its end, while the rail's two tiles never diminish.",
  "tone": {
    "register": "hushed wonder",
    "intensity": "theatrical",
    "light": "cool dim bench, the minting baskets the room's single warm source, long still shadows running up the rail",
    "deepSource": true
  },
  "climb": {
    "complexity": "O(k * s^k)"
  },
  "trap": "Writing k nested loops, one per position — the position count is only known at run time, so the recursion is the loop nest.",
  "probe": {
    "room": "the compositor's bench with a tile rail and a branching tunnel behind it",
    "who": "a tortoise laying letter tiles on the rail, a miner badger tunneling below, a big kid gaping at the baskets",
    "impossible": "baskets filling with copies of the rail's tiles while the rail itself never loses one",
    "means": "at every position loop over the whole charset — no index advances — recurse, and collect the joined path when it reaches length k"
  },
  "notes": "Rules fired: Badger (DFS over the decision tree, no failing branch) and Buffer (string owner, support). Reuse is the point, so the fork loop restarts the full charset — staged as the minting oddity and no consumed tiles. Ben is the beacon-free witness, one-handed as his canon requires; Buffer never witnesses. Compositor architecture (louvred window, high rail) kept distinct from the cellar and mirrored-rail benches elsewhere in this batch. Element count 6."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`compositor-bench`](../../../../assets/settings/compositor-bench/prompt.md) — Compositor's bench
- Anchor owner: [BADGER](../../../../memory-language/characters/badger/badger.md)
- Support owner: [BUFFER](../../../../memory-language/characters/buffer/buffer.md)
- Witness: [BEN](../../../../memory-language/characters/ben/ben.md)
- Prop: [`output-bench`](../../../../assets/props/output-bench/prompt.md) — a result collection built up, vs in-place editing
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — warm amber, 2 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_428 words after the style block, budget 490. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Compositor's bench: a short tile rail under a high louvred window, the wall behind opening into a branching tunnel.

[OWNER:BADGER] Badger the miner — stocky badger, black-and-white striped face, yellow hard hat with a round headlamp, brown canvas overalls over grey fur, short pickaxe, small paws, big flat feet; stop-motion puppet chibi proportions; no other light on him. — Tunneling the third fork behind the bench, pickaxe mid-swing into the fork ahead, still-open tunnel beyond, unheld baskets of two tiles at finished ends.; determination: brows down and in, lids narrowed, lower lip over set jaw, head low, shoulders forward, weight on the front paw

[OWNER:BUFFER] Buffer — green tortoise, round glasses, grey cap reading "BUFFERING…", patterned shell, deliberate hands; stop-motion puppet chibi proportions. — on the bench above, laying one letter tile at a time onto the rail, tile footprints behind him, the rail never emptying; unbothered serenity: half-lidded eyes, tiny smile, deliberate hands laying one tile straight

[WITNESS:BEN] Ben — big kid, navy hoodie with a badge, warm grin, pink frosted donut held in one hand; broad frame; stop-motion puppet chibi proportions. — mid-depth beside the bench, donut hand frozen, chest snapped toward the baskets filling with tiles nobody carried; wide-eyed surprise: brows shot up, round eyes, mouth open, chest snapped toward the minting baskets, weight back, donut forgotten

[MODIFIERS] output-bench: a flat tray of set tiles at the light end of the rail holding the finished length-two strings

[DATA] Alphabet a,b and k = 2. Each position may reuse either letter, yielding aa, ab, ba, bb.

[ODDITY] Every fork Badger opens mints a copy of the tile above it into the basket at its end, while the rail's two tiles never diminish.

[TONE] hushed wonder, theatrical: cool dim bench, the minting baskets the room's single warm source, long still shadows running up the rail. The single primary source sits deep in the room, not at the door (deep-source exception, named). Only BEN reacts; every other character holds their calm working expression.

[RUG] warm amber rug with 2 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Writing k nested loops, one per position — the position count is only known at run time, so the recursion is the loop nest.)
```

## Recall probe (§15)
1. **Which room?** the compositor's bench with a tile rail and a branching tunnel behind it
2. **Who is in it, doing what?** a tortoise laying letter tiles on the rail, a miner badger tunneling below, a big kid gaping at the baskets
3. **What is impossible?** baskets filling with copies of the rail's tiles while the rail itself never loses one
4. **What does it mean?** at every position loop over the whole charset — no index advances — recurse, and collect the joined path when it reaches length k

## Encoder notes
Rules fired: Badger (DFS over the decision tree, no failing branch) and Buffer (string owner, support). Reuse is the point, so the fork loop restarts the full charset — staged as the minting oddity and no consumed tiles. Ben is the beacon-free witness, one-handed as his canon requires; Buffer never witnesses. Compositor architecture (louvred window, high rail) kept distinct from the cellar and mirrored-rail benches elsewhere in this batch. Element count 6.
