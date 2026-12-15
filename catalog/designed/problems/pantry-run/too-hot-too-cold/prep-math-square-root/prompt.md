# Square root — memory room

> Easy · Math / Math · pattern: Binary search sqrt · O(log x)
> Folder: `problems/pantry-run/too-hot-too-cold/prep-math-square-root/` · legacy plate: `memory-scenes/problems/math/square-root.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given a non-negative integer x, return its integer square root: the largest integer r with r² ≤ x (√x rounded down), without using a built-in square-root or power function.
- **Idea:** Binary search the answer in [1, x/2].
- **Recipe:** mid<=x/mid -> ans=mid, lo=mid+1; else hi=mid-1
- **Equation:** hi = mid - 1
- **Tags:** math · **Shared code:** window-slide, binary-search-mid, binary-search-bound

## The turn (five words)
**keep the last passing midpoint**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-math-square-root",
  "setting": "pantry-run",
  "kit": "too-hot-too-cold",
  "settingLine": "Dairy cold-store corridor: a run of five identical bowls between two sliding partitions, low ceiling.",
  "anchor": {
    "owner": null,
    "beacon": "too-hot-too-cold",
    "performer": "h",
    "action": "Bare palm on the third of five bowls — the middle of what is open — his other hand already sliding the hot half's partition shut",
    "face": "too cold: leaning in, brows knotted, lips pursed, palm flat on the middle bowl, weight off the rejected half"
  },
  "support": [],
  "cast": [
    "h",
    "leo"
  ],
  "witness": {
    "human": "leo",
    "doing": "one pace in on the side wall, a bowl lid held in both hands, body and gaze down at the floor grooves",
    "face": "caught thinking: brows up, mouth flattened, finger to chin, head tipped toward the grooves cutting themselves, weight rocked back"
  },
  "null_marker": null,
  "data": "Five bowls graded frost-rimed to steaming along the run; numeral tiles 16 at the near end and 4 on the peg.",
  "modifiers": [
    {
      "name": "sorting",
      "where": "the five bowls already graded frost to steam along the run — temperature is the value, nothing to read"
    }
  ],
  "props": [
    {
      "id": "high-water-peg",
      "where": "the sliding peg on the wall post at the last bowl that passed — the answer kept while the search goes on"
    }
  ],
  "turn": "keep the last passing midpoint",
  "oddity": "The bowl under his palm splits the corridor as he touches it — a fresh partition cutting itself into the floor, halving the run again.",
  "tone": {
    "register": "quiet suspense",
    "intensity": "medium",
    "light": "one pool of light down the narrowing run deep inside, the discarded halves dim behind their partitions",
    "deepSource": true
  },
  "climb": {
    "complexity": "O(log x)"
  },
  "trap": "Count upward from one until the square passes x — the whole climb the halving skips.",
  "probe": {
    "room": "the narrowing dairy cold-store between two sliding partitions",
    "who": "a tall man with his palm on the middle bowl, the other hand shutting a partition, a small boy watching (H and Leo)",
    "impossible": "a new partition cutting itself into the floor under his palm, halving the run again",
    "means": "lo, hi over the candidates; if mid <= x/mid keep mid as the answer and raise lo, else drop hi"
  },
  "notes": "Reference binary-searches the answer with mid <= x/mid, so too-hot-too-cold fires alone and anchors (rule 1); the graded bowl run is the sorting modifier (odd count, frost-to-steam, no numerals on the run) and ans = mid is the high-water peg. State beacon, so the working comparison face is never replaced and beacon-free Leo takes the reaction. Cast and architecture chosen to sit apart from the house binary-search room: five bowls in a dairy cold-store, H rather than Ben. Element count 6."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`pantry-run`](../../../../assets/settings/pantry-run/prompt.md) — Pantry / locker wall / shoe-cubby wall
- Anchor beacon: [`too-hot-too-cold`](../../../../assets/beacons/too-hot-too-cold/prompt.md) performed by [H](../../../../memory-language/characters/h/h.md)
- Witness: [LEO](../../../../memory-language/characters/leo/leo.md)
- Prop: [`high-water-peg`](../../../../assets/props/high-water-peg/prompt.md) — best-so-far / running max or min, updated inside the loop
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — soft green, 1 stripe
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_389 words after the style block, budget 415 · faces compressed to their tell. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE], deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Dairy cold-store corridor: a run of five identical bowls between two sliding partitions, low ceiling.

[CAST:H] H — the tallest human in the cast, tall dad build, navy shirt, gold star badge on a chain, short dark hair; stop-motion puppet chibi proportions, taller than every other human.

[BEACON:too-hot-too-cold performed by H] a narrowing place (sliding partitions or stacked grooves closing off visibly half); at the exact middle of what remains, the tested thing with steam or frost on it; one bare hand on it — Bare palm on the third of five bowls — the middle of what is open — his other hand already sliding the hot half's partition shut; too cold: leaning in.

[WITNESS:LEO] Leo — eight-year-old boy, huge round glasses, olive jacket, oversized boots; small frame; stop-motion puppet chibi proportions. — one pace in on the side wall, a bowl lid held in both hands, body and gaze down at the floor grooves; caught thinking: brows up.

[MODIFIERS] sorting: the five bowls already graded frost to steam along the run — temperature is the value, nothing to read · high-water-peg: the sliding peg on the wall post at the last bowl that passed — the answer kept while the search goes on

[DATA] Five bowls graded frost-rimed to steaming along the run; numeral tiles 16 at the near end and 4 on the peg.

[ODDITY] The bowl under his palm splits the corridor as he touches it — a fresh partition cutting itself into the floor, halving the run again.

[TONE] quiet suspense, medium: one pool of light down the narrowing run deep inside, the discarded halves dim behind their partitions. The single primary source sits deep in the room, not at the door (deep-source exception, named). Only LEO reacts; every other character holds their calm working expression.

[RUG] soft green rug with 1 border stripe, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Count upward from one until the square passes x — the whole climb the halving skips.)
```

## Recall probe (§15)
1. **Which room?** the narrowing dairy cold-store between two sliding partitions
2. **Who is in it, doing what?** a tall man with his palm on the middle bowl, the other hand shutting a partition, a small boy watching (H and Leo)
3. **What is impossible?** a new partition cutting itself into the floor under his palm, halving the run again
4. **What does it mean?** lo, hi over the candidates; if mid <= x/mid keep mid as the answer and raise lo, else drop hi

## Encoder notes
Reference binary-searches the answer with mid <= x/mid, so too-hot-too-cold fires alone and anchors (rule 1); the graded bowl run is the sorting modifier (odd count, frost-to-steam, no numerals on the run) and ans = mid is the high-water peg. State beacon, so the working comparison face is never replaced and beacon-free Leo takes the reaction. Cast and architecture chosen to sit apart from the house binary-search room: five bowls in a dairy cold-store, H rather than Ben. Element count 6.
