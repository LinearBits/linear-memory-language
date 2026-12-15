# Prime number — memory room

> Easy · Math / Math · pattern: Primality trial division · O(sqrt(n))
> Folder: `problems/pantry-run/chalk-pair/prep-math-prime-number/` · legacy plate: `memory-scenes/problems/math/prime-number.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given an integer n, return true if n is a prime number (an integer greater than 1 whose only positive divisors are 1 and itself), and false otherwise.
- **Idea:** Test divisors only up to sqrt(n).
- **Recipe:** n<2 false; even -> n==2; test odd i with i*i<=n
- **Tags:** math · **Shared code:** —

## The turn (five words)
**divisors pair across the root**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-math-prime-number",
  "setting": "pantry-run",
  "kit": "chalk-pair",
  "settingLine": "A sunlit classroom has one primality board and four crossed-out divisor tiles.",
  "anchor": {
    "owner": null,
    "beacon": "chalk-pair",
    "performer": "ben",
    "action": "A learner studies the surviving 29 token after checking 2,3,4,5.",
    "face": "wide-eyed surprise: brows shot up, round eyes, mouth open, head snapped to the dragging chalk, donut forgotten"
  },
  "support": [],
  "cast": [
    "ben"
  ],
  "witness": null,
  "null_marker": null,
  "data": "n=29; 2,3,4,5 are not divisors; prime=true.",
  "modifiers": [
    {
      "name": "visited",
      "where": "bin lids flipped up on the bins behind him, the ones ahead still shut, boundary at his hip"
    }
  ],
  "props": [],
  "turn": "divisors pair across the root",
  "oddity": "His chalk hand is dragged across the board drawing the mirror half by itself — every divisor past the diagonal already answered.",
  "tone": {
    "register": "quiet suspense",
    "intensity": "medium",
    "light": "one low pool of lamplight over the board deep in the room, the bin run falling into shadow, dusty still air",
    "deepSource": true
  },
  "climb": {
    "complexity": "O(sqrt(n))"
  },
  "trap": "Test every divisor from two up to n-1 when the root's bin already decides it.",
  "probe": {
    "room": "the classroom with four failed divisor tiles",
    "who": "a big kid with chalk at the board, donut in his other hand, three odd bins open behind him (Ben, as cast)",
    "impossible": "the 29 token glowing after every needed divisor failed",
    "means": "reject n<2 and evens, then test odd i while i*i <= n — past the root every divisor is a partner already tried"
  },
  "notes": "Published example n=29 is prime. Previous room centered on 49, which is composite."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`pantry-run`](../../../../assets/settings/pantry-run/prompt.md) — Pantry / locker wall / shoe-cubby wall
- Anchor beacon: [`chalk-pair`](../../../../assets/beacons/chalk-pair/prompt.md) performed by [BEN](../../../../memory-language/characters/ben/ben.md)
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — soft green, 1 stripe
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_269 words after the style block, budget 340. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] A sunlit classroom has one primality board and four crossed-out divisor tiles.

[CAST:BEN] Ben — big kid, navy hoodie with a badge, warm grin, pink frosted donut held in one hand; broad frame; stop-motion puppet chibi proportions.

[BEACON:chalk-pair performed by BEN] a chest-high board: object A, a chalk arrow, the visibly transformed A′, spanning a table top; chalk in a raised hand — A learner studies the surviving 29 token after checking 2,3,4,5.; wide-eyed surprise: brows shot up, round eyes, mouth open, head snapped to the dragging chalk, donut forgotten

[MODIFIERS] visited: bin lids flipped up on the bins behind him, the ones ahead still shut, boundary at his hip

[DATA] n=29; 2,3,4,5 are not divisors; prime=true.

[ODDITY] His chalk hand is dragged across the board drawing the mirror half by itself — every divisor past the diagonal already answered.

[TONE] quiet suspense, medium: one low pool of lamplight over the board deep in the room, the bin run falling into shadow, dusty still air. The single primary source sits deep in the room, not at the door (deep-source exception, named).

[RUG] soft green rug with 1 border stripe, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Test every divisor from two up to n-1 when the root's bin already decides it.)
```

## Recall probe (§15)
1. **Which room?** the classroom with four failed divisor tiles
2. **Who is in it, doing what?** a big kid with chalk at the board, donut in his other hand, three odd bins open behind him (Ben, as cast)
3. **What is impossible?** the 29 token glowing after every needed divisor failed
4. **What does it mean?** reject n<2 and evens, then test odd i while i*i <= n — past the root every divisor is a partner already tried

## Encoder notes
Published example n=29 is prime. Previous room centered on 49, which is composite.
