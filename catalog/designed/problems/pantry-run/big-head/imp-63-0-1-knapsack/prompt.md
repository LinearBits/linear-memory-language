# 0/1 Knapsack — memory room

> Medium · Dynamic Programming / Reference problems · pattern: 0/1 Knapsack · O(n * capacity)
> Folder: `problems/pantry-run/big-head/imp-63-0-1-knapsack/` · legacy plate: `memory-scenes/problems/dynamic-programming/zero-one-knapsack.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given arrays weights and values describing n items and an integer capacity, return the maximum total value of a subset of the items whose total weight is at most capacity, using each item at most once.
- **Idea:** Each item used once; sweep capacity right-to-left.
- **Recipe:** 0/1 Knapsack; Each item used once; sweep capacity right-to-left
- **Tags:** dynamic-programming · **Shared code:** running-best, memo-hit, dp-transition

## The turn (five words)
**Go backwards; use each once.**

## Room spec (grammar v2.7; historical channels — review before a current render)
```json
{
  "id": "imp-63-0-1-knapsack",
  "grammar": "v2.2",
  "setting": "pantry-run",
  "kit": "big-head",
  "settingLine": "A dockside dunnage locker: tarred plank walls, one run of capacity-marked load bins, a brass weight dial.",
  "anchor": {
    "owner": null,
    "beacon": "big-head",
    "performer": "bruno",
    "action": "Bottom-up body — face/head and chest about 50% canonical scale, waist-to-sole lower body exactly three times waist-to-crown upper part and visibly dominant; points from the two selected sacks to the capacity-seven basket while the other two remain outside.",
    "face": "Calm upward build: brows level, mouth closed, gaze on the next state; weight grounded through one foot at the base or earlier state."
  },
  "support": [],
  "cast": [
    "bruno",
    "leo"
  ],
  "witness": {
    "human": "leo",
    "doing": "half a pace in beside the run, a clipboard hugged to his chest",
    "face": "Wide recognition: brows up behind huge glasses, mouth open, head tipped to the splitting sack, both hands frozen on the clipboard"
  },
  "null_marker": null,
  "data": "Four sacks have weight-value pairs (1,1), (3,4), (4,5), (5,7); capacity is 7. Taking weights 3 and 4 earns value 9 exactly once each.",
  "modifiers": [
    {
      "name": "reversal",
      "where": "the whole bin run turned about so every bin faces back down the wall — the capacity sweep runs right to left"
    }
  ],
  "props": [
    {
      "id": "lashed-pair",
      "where": "each sack's weight stone and value coin tied together on one short slack cord"
    },
    {
      "id": "high-water-peg",
      "where": "a sliding peg above each bin, parked at the best value that capacity has reached"
    }
  ],
  "turn": "Go backwards; use each once.",
  "oddity": "Exactly two sacks glow and rise into the basket together while the two unchosen sacks stay outside; the capacity plate shows 7 and the answer plaque lights to 9.",
  "tone": {
    "register": "comic chaos",
    "intensity": "theatrical",
    "light": "Bright even door-side lamp wash, the rope-hung lamp still swinging, sawdust kicked up mid-crash.",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(n * capacity)"
  },
  "trap": "Sweep capacity low-to-high like the unbounded version — each item then gets packed again and again inside one pass.",
  "probe": {
    "room": "the dockside dunnage locker with its run of capacity-marked bins",
    "who": "the bottom-up performer with a 50%-scale face/chest over a visibly dominant 3:1 waist-down body; a big-headed bearded strongman walking a sack down the run, a small boy with a clipboard startled",
    "impossible": "two selected sacks rising into the seven-capacity basket while the other two stay outside",
    "means": "one row dp over capacity, swept right to left, so each item can only be taken once"
  },
  "notes": "Rules fired: 0/1 DP (big-head) with the backwards capacity sweep as the reversal modifier. One anchor-grade rule. Cast Bruno — the biggest frame carries the heavy sack DATA, and the oversized head on him is the batch's proportion contrast; Tya starred the neighbour. Comic chaos honoured: exactly one startled witness (Leo), Bruno heads-down mid-work, the arousing element is the anchor's hand plus the splitting sack as one unit. Element count 7. Direction contract: bottom-up construction uses face/head and chest at about 50% canonical scale over an exact 3:1 waist-down lower body; the bottom remains visibly dominant, including rolled state."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`pantry-run`](../../../../assets/settings/pantry-run/prompt.md) — Pantry / locker wall / shoe-cubby wall
- Anchor beacon: [`big-head`](../../../../assets/beacons/big-head/prompt.md) performed by [BRUNO](../../../../memory-language/characters/bruno/bruno.md)
- Witness: [LEO](../../../../memory-language/characters/leo/leo.md)
- Prop: [`lashed-pair`](../../../../assets/props/lashed-pair/prompt.md) — a pair / tuple carried as one value
- Prop: [`high-water-peg`](../../../../assets/props/high-water-peg/prompt.md) — best-so-far / running max or min, updated inside the loop
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — warm amber, 2 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_383 words after the style block, budget 415 · faces compressed to their tell. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] A dockside dunnage locker: tarred plank walls, one run of capacity-marked load bins, a brass weight dial.

[CAST:BRUNO] Bruno — bald muscular man, full beard, black tee printed "UNO"; the biggest frame; stop-motion puppet chibi proportions.

[BEACON:big-head performed by BRUNO] choose one: top-down — head 3× chin-to-sole body over a 50%-reduced pencil-thin body; bottom-up — face/chest 50% scale and waist-to-sole 3× waist-to-crown; never combine; canon identity, hands and feet — Bottom-up body — face/head and chest about 50% canonical scale, waist-to-sole lower body exactly three times waist-to-crown upper part and visibly dominant; points from the two selected sacks to the capacity-seven basket while the other two remain outside.; Calm upward build: brows level.

[WITNESS:LEO] Leo — eight-year-old boy, huge round glasses, olive jacket, oversized boots; small frame; stop-motion puppet chibi proportions. — half a pace in beside the run, a clipboard hugged to his chest; Wide recognition: brows up behind huge glasses.

[MODIFIERS] reversal: the whole bin run turned about so every bin faces back down the wall — the capacity sweep runs right to left · lashed-pair: each sack's weight stone and value coin tied together on one short slack cord · high-water-peg: a sliding peg above each bin, parked at the best value that capacity has reached

[DATA] Four sacks have weight-value pairs (1,1), (3,4), (4,5), (5,7); capacity is 7. Taking weights 3 and 4 earns value 9 exactly once each.

[ODDITY] Exactly two sacks glow and rise into the basket together while the two unchosen sacks stay outside; the capacity plate shows 7 and the answer plaque lights to 9.

[TONE] comic chaos, theatrical: Bright even door-side lamp wash, the rope-hung lamp still swinging, sawdust kicked up mid-crash. Only LEO reacts; every other character holds their calm working expression.

[RUG] warm amber rug with 2 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Sweep capacity low-to-high like the unbounded version — each item then gets packed again and again inside one pass.)
```

## Recall probe (§15)
1. **Which room?** the dockside dunnage locker with its run of capacity-marked bins
2. **Who is in it, doing what?** the bottom-up performer with a 50%-scale face/chest over a visibly dominant 3:1 waist-down body; a big-headed bearded strongman walking a sack down the run, a small boy with a clipboard startled
3. **What is impossible?** two selected sacks rising into the seven-capacity basket while the other two stay outside
4. **What does it mean?** one row dp over capacity, swept right to left, so each item can only be taken once

## Encoder notes
Rules fired: 0/1 DP (big-head) with the backwards capacity sweep as the reversal modifier. One anchor-grade rule. Cast Bruno — the biggest frame carries the heavy sack DATA, and the oversized head on him is the batch's proportion contrast; Tya starred the neighbour. Comic chaos honoured: exactly one startled witness (Leo), Bruno heads-down mid-work, the arousing element is the anchor's hand plus the splitting sack as one unit. Element count 7. Direction contract: bottom-up construction uses face/head and chest at about 50% canonical scale over an exact 3:1 waist-down lower body; the bottom remains visibly dominant, including rolled state.
