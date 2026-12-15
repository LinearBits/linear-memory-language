# Race Car — memory room

> Hard · Dynamic Programming / Reference problems · pattern: BFS with (pos, speed) state · O(T·log T)
> Folder: `problems/partition-maze/gigabyte/imp-80-race-car/` · legacy plate: `memory-scenes/problems/dynamic-programming/race-car.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** A car starts at position 0 with speed +1; instruction A does position += speed then speed *= 2, and R leaves the position and sets speed to −1 if it was positive, else +1. Given target, return the length of the shortest instruction string that ends with the car at position target.
- **Idea:** Accelerate doubles speed; reverse flips sign; BFS to target.
- **Recipe:** BFS with (pos, speed) state; Accelerate doubles speed; reverse flips sign; BFS to target
- **Equation:** position += speed
- **Tags:** dynamic-programming, breadth-first-search · **Shared code:** dequeue, enqueue, running-best, visited-mark

## The turn (five words)
**Overshoot, reverse, arrive in fewest**

## Room spec (grammar v2.15)
```json
{
  "id": "imp-80-race-car",
  "setting": "partition-maze",
  "kit": "gigabyte",
  "settingLine": "A partition maze of waist-high panels over a straight racecourse plan, one entrance, chequered starting apron.",
  "anchor": {
    "owner": "gigabyte",
    "beacon": null,
    "performer": null,
    "action": "Leaping above the corridor as the third acceleration arcs from post 3 over goal 6 to overshoot post 7; a reverse arrow returns left from 7 to 6.",
    "face": "Hunger-joy — mouth wide open in a grin, eyes crescent, belly forward, claws spread at the landing, rings spreading"
  },
  "support": [],
  "cast": [
    "ben"
  ],
  "witness": {
    "human": "ben",
    "doing": "One pace in on the side wall, donut in one hand, the other flat on a hedge panel",
    "face": "Wide-eyed surprise — brows shot up, round eyes, mouth open, head pulled back, body turned to the doubling rings"
  },
  "null_marker": null,
  "data": "Target position 6. Track posts increase left-to-right 0, 1, 3, 6, 7; five command tiles read A A A R A and the result plaque reads 5. The third acceleration jumps over position 6 to 7, then reversal reaches 6.",
  "modifiers": [
    {
      "name": "visited or seen",
      "where": "the inner rings already settled and dulled behind him; corridors he has rung stay flat"
    }
  ],
  "props": [
    {
      "id": "checker-chip-state",
      "where": "numbered position posts 0, 1, 3, 6, 7 along the track, with command tiles A A A R A above"
    }
  ],
  "turn": "Overshoot, reverse, arrive in fewest",
  "oddity": "Blue acceleration leaps from 3 over goal 6 to 7; amber reversal moves from 7 back to 6.",
  "tone": {
    "register": "comic chaos",
    "intensity": "theatrical",
    "light": "Warm rake from beside and above the doorway across the panels, kicked dust, short hard shadows on the ripple relief",
    "deepSource": false
  },
  "probe": {
    "room": "the partition maze laid over a straight racecourse",
    "who": "a teal lizard mid-landing with rings spreading, a big kid startled at the wall",
    "impossible": "the blue acceleration leap skipping over goal 6 to 7, followed by an amber reversal arrow back to 6",
    "means": "BFS the (position, speed) states level by level; the first level that touches the target is the answer"
  },
  "notes": "For target 6, three A commands visit 1,3,7, then R flips speed and the final A moves from 7 to 6. The first BFS level reaching a position-speed state at 6 has five commands. The Go reference keeps visited (position,speed) pairs and explores A and R level by level. Exact published bound O(T·log T); reviewed O(n log n) visual family uses T as target scale.",
  "grammar": "v2.15",
  "danger": {
    "complexity": "O(T·log T)",
    "family": "O(n log n)",
    "bound": "worst-case"
  },
  "textures": [
    {
      "surface": "architecture",
      "detail": "hairline crack beside door arch"
    },
    {
      "surface": "furniture",
      "detail": "nick on near maze partition"
    },
    {
      "surface": "ground",
      "detail": "tire scuff beside post one",
      "nearCue": true
    },
    {
      "surface": "rug",
      "detail": "frayed rug corner"
    },
    {
      "surface": "person",
      "detail": "small bandage on Ben hand"
    }
  ]
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`partition-maze`](../../../../../assets/settings/partition-maze/prompt.md) — Partition maze
- Anchor owner: [GIGABYTE](../../../../../memory-language/characters/gigabyte/gigabyte.md)
- Witness: [BEN](../../../../../memory-language/characters/ben/ben.md)
- Prop: [`checker-chip-state`](../../../../../assets/props/checker-chip-state/prompt.md) — a grid position stored as a value
- Rug: [`difficulty-rug`](../../../../../assets/channels/difficulty-rug/prompt-v2.5.md) — undyed neutral wool, 3 stripes
- Runtime danger: [`runtime-danger`](../../../../../assets/channels/runtime-danger/prompt.md) — O(T·log T) (worst-case); family O(n log n)

## Render prompt — paste-ready (§12 order)

_409 words after the style block, budget 415. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE], deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9; traversable foreground, middle ground, and far-room depth.
No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] A partition maze of waist-high panels over a straight racecourse plan, one entrance, chequered starting apron.

[OWNER:GIGABYTE] Gigabyte — chubby teal lizard-dinosaur, purple spines down the back, green glowing belly plate with a faint falling-dot pattern (no glyphs, no static, a soft self-glow that lights nothing), short arms, thick tail, crescent eyes; stop-motion puppet chibi proportions. — Leaping above the corridor as the third acceleration arcs from post 3 over goal 6 to overshoot post 7; a reverse arrow returns left from 7 to 6.; Hunger-joy — mouth wide open in a grin, eyes crescent, belly forward, claws spread at the landing, rings spreading

[WITNESS:BEN] Ben — big kid, navy hoodie with a badge, warm grin, pink frosted donut held in one hand; broad frame; stop-motion puppet chibi proportions. — One pace in on the side wall, donut in one hand, the other flat on a hedge panel; Wide-eyed surprise — brows shot up, round eyes, mouth open, head pulled back, body turned to the doubling rings

[MODIFIERS] visited or seen: the inner rings already settled and dulled behind him; corridors he has rung stay flat · checker-chip-state: numbered position posts 0, 1, 3, 6, 7 along the track, with command tiles A A A R A above

[DATA] Target position 6. Track posts increase left-to-right 0, 1, 3, 6, 7; five command tiles read A A A R A and the result plaque reads 5. The third acceleration jumps over position 6 to 7, then reversal reaches 6.

[ODDITY] Blue acceleration leaps from 3 over goal 6 to 7; amber reversal moves from 7 back to 6.

[TONE] comic chaos, theatrical: Warm rake from beside and above the doorway across the panels, kicked dust, short hard shadows on the ripple relief. Only BEN reacts. Preserve each authored expression: GIGABYTE: Hunger-joy — mouth wide open in a grin, eyes crescent; BEN: Wide-eyed surprise — brows shot up, round eyes, mouth open.

[RUG] undyed neutral wool rug with 3 border stripes; one complete band visible, underfoot, secondary.

[DANGER] The green route remains, with repeated golden cross-gusts and leaf eddies at intervals. Whole-room environment behind the anchor; cast and data remain clear. Physical particles and distance must read in grayscale. Ambient color only, never the key light or oddity. No framed picture, stairs, glyph, or chart encodes runtime.

[TEXTURE] hairline crack beside door arch; nick on near maze partition; tire scuff beside post one; frayed rug corner; small bandage on Ben hand.
```

## Recall probe (§15)
1. **Which room?** the partition maze laid over a straight racecourse
2. **Who is in it, doing what?** a teal lizard mid-landing with rings spreading, a big kid startled at the wall
3. **What is impossible?** the blue acceleration leap skipping over goal 6 to 7, followed by an amber reversal arrow back to 6
4. **What does it mean?** BFS the (position, speed) states level by level; the first level that touches the target is the answer

## Encoder notes
For target 6, three A commands visit 1,3,7, then R flips speed and the final A moves from 7 to 6. The first BFS level reaching a position-speed state at 6 has five commands. The Go reference keeps visited (position,speed) pairs and explores A and R level by level. Exact published bound O(T·log T); reviewed O(n log n) visual family uses T as target scale.
