# Cartesian Product of Multiple Arrays — memory room

> Medium · Backtracking / Reference problems · pattern: DFS cartesian product across lists · O(m · n^m)
> Folder: `problems/key-cabinet/badger/imp-42-cartesian-product-of-multiple-arrays/` · legacy plate: `memory-scenes/problems/backtracking/cartesian-product.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given lists, an array of string arrays, return every distinct tuple that takes exactly one element from each list, in list order. Return the tuples in any order; a tuple that can be built more than once, because a list repeats an element, appears only once.
- **Idea:** Pick one element from each list depth-first; dedupe with a key set.
- **Recipe:** DFS cartesian product across lists; Pick one element from each list depth-first; dedupe with a key set
- **Tags:** backtracking · **Shared code:** guard-empty, visited-mark, path-snapshot

## The turn (five words)
**each finished path hangs once**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "imp-42-cartesian-product-of-multiple-arrays",
  "setting": "key-cabinet",
  "kit": "badger",
  "settingLine": "An entry hall with a free-standing pegboard of identical hooks, its floor opening into a branching tunnel below.",
  "anchor": {
    "owner": "badger",
    "beacon": null,
    "performer": null,
    "action": "Mid-tunnel at the second fork, pickaxe mid-swing into the next open branch; the finished forks behind him each end in an unheld basket of discs.",
    "face": "Determination — brows down and in, lids narrowed, lower lip over a set jaw, head low, weight on the front paw, pickaxe mid-swing."
  },
  "support": [],
  "cast": [
    "bruno"
  ],
  "witness": {
    "human": "bruno",
    "doing": "mid-depth beside the pegboard, a crate of blank tags on one shoulder",
    "face": "Protective frown — brows down, mouth pressed tight, stance widened, weight dropped, chest turned to the self-hanging tags."
  },
  "null_marker": null,
  "data": "Three arrays [1,2], [3,4], [5] have sizes 2×2×1. Four tuples: [1,3,5], [1,4,5], [2,3,5], [2,4,5].",
  "modifiers": [
    {
      "name": "duplicate detection",
      "where": "The seen-key set can prevent duplicate finished tuples in general; this exact 2×2×1 example has no repeated input value."
    }
  ],
  "props": [
    {
      "id": "map-bare-tag-vs-keyed-tag",
      "where": "a set: each finished combination's numbered tag hangs alone on its own hook, nothing beneath it"
    },
    {
      "id": "bare-hook",
      "where": "one empty hook among the hung ones, the newest tag poised over it"
    }
  ],
  "turn": "each finished path hangs once",
  "oddity": "Each basket Badger fills sends its tag flying up to the pegboard by itself; a duplicate tag bounces off the full hook.",
  "tone": {
    "register": "steady craft",
    "intensity": "subtle",
    "light": "Even warm wash through the hall, the tunnel mouth lit from the pegboard's own lamp, calm air.",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(m * n)"
  },
  "trap": "Build every combination first and sort the duplicates out at the end.",
  "probe": {
    "room": "the entry hall pegboard with trays of discs and a forking tunnel in the floor",
    "who": "a miner badger tunneling a branching tunnel, baskets of discs at the finished ends",
    "impossible": "tags flying to their hooks by themselves, a duplicate bouncing off an occupied hook",
    "means": "pick one item from each list depth-first and hang the path's key only if the hook is bare"
  },
  "notes": "DFS across the lists fires Badger; with no failing branch this is enumeration over a decision tree, so he tunnels a branching tunnel with baskets at the finished ends (§4.2). Exactly one anchor-grade rule fires. Setting is the hash-set room because the seen key-set is the structure the solution maintains and queries; the input lists are delivery structures and nest as trays of discs within the anchor's reach, the discs in his basket matching the trays (§5 nesting rule). Element labels are opaque item names, not character work, so no Buffer fires. Badger keeps his fixed face; reaction to a cast witness. Bruno cast for variety and the biggest frame beside a hall of small hardware. Two characters."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`key-cabinet`](../../../../assets/settings/key-cabinet/prompt.md) — Entry-hall key cabinet
- Anchor owner: [BADGER](../../../../memory-language/characters/badger/badger.md)
- Witness: [BRUNO](../../../../memory-language/characters/bruno/bruno.md)
- Prop: [`map-bare-tag-vs-keyed-tag`](../../../../assets/props/map-bare-tag-vs-keyed-tag/prompt.md) — set vs map vs counter — which structure to declare
- Prop: [`bare-hook`](../../../../assets/props/bare-hook/prompt.md) — a map miss / a failed membership test
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — warm amber, 2 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n²)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_369 words after the style block, budget 415. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] An entry hall with a free-standing pegboard of identical hooks, its floor opening into a branching tunnel below.

[OWNER:BADGER] Badger the miner — stocky badger, black-and-white striped face, yellow hard hat with a round headlamp, brown canvas overalls over grey fur, short pickaxe, small paws, big flat feet; stop-motion puppet chibi proportions; no other light on him. — Mid-tunnel at the second fork, pickaxe mid-swing into the next open branch; the finished forks behind him each end in an unheld basket of discs.; Determination — brows down and in, lids narrowed, lower lip over a set jaw, head low, weight on the front paw, pickaxe mid-swing.

[WITNESS:BRUNO] Bruno — bald muscular man, full beard, black tee printed "UNO"; the biggest frame; stop-motion puppet chibi proportions. — mid-depth beside the pegboard, a crate of blank tags on one shoulder; Protective frown — brows down, mouth pressed tight, stance widened, weight dropped, chest turned to the self-hanging tags.

[MODIFIERS] duplicate detection: The seen-key set can prevent duplicate finished tuples in general; this exact 2×2×1 example has no repeated input value. · map-bare-tag-vs-keyed-tag: a set: each finished combination's numbered tag hangs alone on its own hook, nothing beneath it · bare-hook: one empty hook among the hung ones, the newest tag poised over it

[DATA] Three arrays [1,2], [3,4], [5] have sizes 2×2×1. Four tuples: [1,3,5], [1,4,5], [2,3,5], [2,4,5].

[ODDITY] Each basket Badger fills sends its tag flying up to the pegboard by itself; a duplicate tag bounces off the full hook.

[TONE] steady craft, subtle: Even warm wash through the hall, the tunnel mouth lit from the pegboard's own lamp, calm air. Only BRUNO reacts; every other character holds their calm working expression.

[RUG] warm amber rug with 2 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of a square spiral of flights, each side as long as the first flight (O(n²)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Build every combination first and sort the duplicates out at the end.)
```

## Recall probe (§15)
1. **Which room?** the entry hall pegboard with trays of discs and a forking tunnel in the floor
2. **Who is in it, doing what?** a miner badger tunneling a branching tunnel, baskets of discs at the finished ends
3. **What is impossible?** tags flying to their hooks by themselves, a duplicate bouncing off an occupied hook
4. **What does it mean?** pick one item from each list depth-first and hang the path's key only if the hook is bare

## Encoder notes
DFS across the lists fires Badger; with no failing branch this is enumeration over a decision tree, so he tunnels a branching tunnel with baskets at the finished ends (§4.2). Exactly one anchor-grade rule fires. Setting is the hash-set room because the seen key-set is the structure the solution maintains and queries; the input lists are delivery structures and nest as trays of discs within the anchor's reach, the discs in his basket matching the trays (§5 nesting rule). Element labels are opaque item names, not character work, so no Buffer fires. Badger keeps his fixed face; reaction to a cast witness. Bruno cast for variety and the biggest frame beside a hall of small hardware. Two characters.
