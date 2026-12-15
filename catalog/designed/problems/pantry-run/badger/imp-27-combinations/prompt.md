# Combinations — memory room

> Medium · Backtracking / Reference problems · pattern: Combinations 1..n choose k · O(k * C(n,k))
> Folder: `problems/pantry-run/badger/imp-27-combinations/` · legacy plate: `memory-scenes/problems/backtracking/combinations.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given integers n and k, return all combinations of k distinct numbers chosen from 1 to n, each combination once, in any order.
- **Idea:** Build an increasing sequence; collect when length hits k.
- **Recipe:** Combinations 1..n choose k; Build an increasing sequence; collect when length hits k
- **Tags:** backtracking · **Shared code:** dequeue, prefix-sum, path-snapshot

## The turn (five words)
**increasing picks, collect at k**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "imp-27-combinations",
  "setting": "pantry-run",
  "kit": "badger",
  "settingLine": "Pantry: a run of four numbered bins on a whitewashed shelf, its floor opening into a branching tunnel.",
  "anchor": {
    "owner": "badger",
    "beacon": null,
    "performer": null,
    "action": "Mid-tunnel at the fork under bin 3, pickaxe mid-swing into the next fork, the tunnel ahead still open, unheld two-jar baskets at finished ends.",
    "face": "determination: brows down and in, lids narrowed, lower lip over set jaw, head low, shoulders forward, weight on the front paw"
  },
  "support": [],
  "cast": [
    "leo"
  ],
  "witness": {
    "human": "leo",
    "doing": "one pace in on the side wall at the plate's near edge, ladle forgotten, tipped toward the jars climbing back uphill",
    "face": "caught thinking: brows up, mouth flattened, finger to chin, head and shoulders tipped toward the uphill jars, weight rocked back"
  },
  "null_marker": null,
  "data": "Four input numbers 1, 2, 3, 4 with k = 2. Six unordered pairs: [1,2], [1,3], [1,4], [2,3], [2,4], [3,4].",
  "modifiers": [],
  "props": [
    {
      "id": "open-lids-behind",
      "where": "bins left of the fork Badger is under have their lids flipped up — indices already passed, never picked again"
    }
  ],
  "turn": "increasing picks, collect at k",
  "oddity": "Each basket locks its two jars in climbing order; a jar set out of order rolls itself back uphill into its bin.",
  "tone": {
    "register": "steady craft",
    "intensity": "subtle",
    "light": "warm even daylight down the bin run, sleeves-rolled wash, the tunnel mouths plainly lit, dry still air",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(k * C(n,k))"
  },
  "trap": "Generating every subset of 1..n and keeping the ones of size k — starting each branch one past the last pick gives only the increasing ones.",
  "probe": {
    "room": "the pantry with four numbered bins and a forking tunnel beneath them",
    "who": "a miner badger tunneling a branching tunnel with two-jar baskets at its finished ends, a small boy with glasses watching",
    "impossible": "jars rolling back uphill into their bins whenever a basket's pair falls out of climbing order",
    "means": "recurse from the next number up, add it to the path, collect a copy when the path reaches length k"
  },
  "notes": "Only Badger's rule fires: enumeration over a choice space with no failing branch is DFS over the decision tree — branching tunnel, unheld baskets at finished ends, no chalk X, no sad return (the loop simply ends). The monotone start index is staged as open-lids-behind. Oddity is Badger-caused, not touching him, so he keeps the owner working face and Leo is the beacon-free witness (cast for variety, small frame reads at thumbnail). Element count 5."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`pantry-run`](../../../../assets/settings/pantry-run/prompt.md) — Pantry / locker wall / shoe-cubby wall
- Anchor owner: [BADGER](../../../../memory-language/characters/badger/badger.md)
- Witness: [LEO](../../../../memory-language/characters/leo/leo.md)
- Prop: [`open-lids-behind`](../../../../assets/props/open-lids-behind/prompt.md) — the processed prefix of the array
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — warm amber, 2 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_359 words after the style block, budget 415. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Pantry: a run of four numbered bins on a whitewashed shelf, its floor opening into a branching tunnel.

[OWNER:BADGER] Badger the miner — stocky badger, black-and-white striped face, yellow hard hat with a round headlamp, brown canvas overalls over grey fur, short pickaxe, small paws, big flat feet; stop-motion puppet chibi proportions; no other light on him. — Mid-tunnel at the fork under bin 3, pickaxe mid-swing into the next fork, the tunnel ahead still open, unheld two-jar baskets at finished ends.; determination: brows down and in, lids narrowed, lower lip over set jaw, head low, shoulders forward, weight on the front paw

[WITNESS:LEO] Leo — eight-year-old boy, huge round glasses, olive jacket, oversized boots; small frame; stop-motion puppet chibi proportions. — one pace in on the side wall at the plate's near edge, ladle forgotten, tipped toward the jars climbing back uphill; caught thinking: brows up, mouth flattened, finger to chin, head and shoulders tipped toward the uphill jars, weight rocked back

[MODIFIERS] open-lids-behind: bins left of the fork Badger is under have their lids flipped up — indices already passed, never picked again

[DATA] Four input numbers 1, 2, 3, 4 with k = 2. Six unordered pairs: [1,2], [1,3], [1,4], [2,3], [2,4], [3,4].

[ODDITY] Each basket locks its two jars in climbing order; a jar set out of order rolls itself back uphill into its bin.

[TONE] steady craft, subtle: warm even daylight down the bin run, sleeves-rolled wash, the tunnel mouths plainly lit, dry still air. Only LEO reacts; every other character holds their calm working expression.

[RUG] warm amber rug with 2 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Generating every subset of 1..n and keeping the ones of size k — starting each branch one past the last pick gives only the increasing ones.)
```

## Recall probe (§15)
1. **Which room?** the pantry with four numbered bins and a forking tunnel beneath them
2. **Who is in it, doing what?** a miner badger tunneling a branching tunnel with two-jar baskets at its finished ends, a small boy with glasses watching
3. **What is impossible?** jars rolling back uphill into their bins whenever a basket's pair falls out of climbing order
4. **What does it mean?** recurse from the next number up, add it to the path, collect a copy when the path reaches length k

## Encoder notes
Only Badger's rule fires: enumeration over a choice space with no failing branch is DFS over the decision tree — branching tunnel, unheld baskets at finished ends, no chalk X, no sad return (the loop simply ends). The monotone start index is staged as open-lids-behind. Oddity is Badger-caused, not touching him, so he keeps the owner working face and Leo is the beacon-free witness (cast for variety, small frame reads at thumbnail). Element count 5.
