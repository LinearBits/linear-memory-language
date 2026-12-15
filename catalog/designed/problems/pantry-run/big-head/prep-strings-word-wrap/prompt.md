# Word wrap — memory room

> Hard · Strings / Strings · pattern: Dynamic Programming over Line Breaks · O(n^2)
> Folder: `problems/pantry-run/big-head/prep-strings-word-wrap/` · legacy plate: `memory-scenes/problems/strings/word-wrap.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Wrap the words in order into lines of length at most maxWidth, joined by single spaces; minimize squared trailing spaces on every line except the last, and return no result if any word exceeds maxWidth.
- **Idea:** DP packs words per line, paying slack^2 on nonfinal lines and zero for the final line.
- **Recipe:** dp[i]=min over valid j of (j is final ? 0 : rem^2) + dp[j+1]; next[i] records the cut
- **Tags:** string, dynamic-programming · **Shared code:** guard-empty, dp-transition, running-best

## The turn (five words)
**Slack costs squared, last free**

## Room spec (grammar v2.7)
```json
{
  "id": "prep-strings-word-wrap",
  "setting": "pantry-run",
  "kit": "big-head",
  "settingLine": "Whitewashed scullery pantry, four bins holding a word rail, a peg post beside the run, an output tray at the light end",
  "anchor": {
    "owner": null,
    "beacon": "big-head",
    "performer": "tya",
    "action": "Head twice canon, one finger on the set line tray behind the bb bin, the other hand holding a trial tray of aaa with three blank tiles of slack",
    "face": "Calm already-know-it: brows level, lids half-lowered, small closed smile, head tilted to the earlier tray, finger resting on it, weight even"
  },
  "support": [
    {
      "owner": "buffer",
      "beacon": null,
      "performer": null,
      "doing": "at the light end laying the a a a tiles of the first finished line onto the output tray, one tile at a time",
      "face": "Unbothered serenity: half-lidded eyes, tiny smile, head bent to the tray, one tile in deliberate hands, weight even"
    }
  ],
  "cast": [
    "tya",
    "h"
  ],
  "witness": {
    "human": "h",
    "doing": "mid-depth beside the bins, a stack of empty trays against his hip, chest turned to the swelling square",
    "face": "Measured double-take: brows up, mouth closed, head and chest turned to the square of blank tiles, chin lifted, hand paused, weight on the heels"
  },
  "null_marker": null,
  "data": "Word rails aaa, bb, cc, ddddd in four bins, reading back toward the door; line width six; Tya's trial tray holds aaa and three blank slack tiles",
  "modifiers": [
    {
      "name": "reversal",
      "where": "the word rails in their bins all turned about to read from the far end back toward the door — the loop runs from the last word backward"
    }
  ],
  "props": [
    {
      "id": "output-bench",
      "where": "the flat tray at the light end where Buffer sets the finished lines in order — the reconstruction from the recorded cuts"
    },
    {
      "id": "high-water-peg",
      "where": "a sliding peg on the post beside the run riding low — the cheapest cost found so far for this word, the running minimum"
    }
  ],
  "turn": "Slack costs squared, last free",
  "oddity": "The three blank slack tiles on Tya's tray have swelled into a three-by-three square of blanks hanging off its end, still growing under her hand",
  "tone": {
    "register": "hushed wonder",
    "intensity": "medium",
    "light": "Cool dim scullery, one lamp over the trial tray as the single source, the bins in soft shadow, wide eyes",
    "deepSource": true
  },
  "climb": {
    "complexity": "O(n^2)"
  },
  "trap": "Pack each line greedily with all that fits — aaa bb / cc / ddddd costs 16 where the table's aaa / bb cc / ddddd costs 10.",
  "probe": {
    "room": "the whitewashed scullery with word rails in bins",
    "who": "a big-headed small girl with a finger on an earlier line tray holding a trial tray, a tortoise setting lines on the output tray, a tall man double-taking",
    "impossible": "slack tiles swelling into a square hanging off the tray",
    "means": "from the last word back: dp[i] = min over j of (width - length) squared + dp[j+1], last line free; next[i] records the cut"
  },
  "notes": "Techniques from the code: DP over word indices with a running minimum (big-head fires; high-water-peg), a backward loop (reversal modifier), a reconstruction building text lines (Buffer fires — the words are strings and the output is text). Big Idea 'pay slack squared per line' → big-head anchors; Buffer support at the output tray. Pantry because dp is indexed by word, the bench's output tray nested. Tya cast: a big head reads fastest on the smallest frame. State face kept; causal oddity → H witness. Element count 7."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`pantry-run`](../../../../assets/settings/pantry-run/prompt.md) — Pantry / locker wall / shoe-cubby wall
- Anchor beacon: [`big-head`](../../../../assets/beacons/big-head/prompt.md) performed by [TYA](../../../../memory-language/characters/tya/tya.md)
- Support owner: [BUFFER](../../../../memory-language/characters/buffer/buffer.md)
- Witness: [H](../../../../memory-language/characters/h/h.md)
- Prop: [`output-bench`](../../../../assets/props/output-bench/prompt.md) — a result collection built up, vs in-place editing
- Prop: [`high-water-peg`](../../../../assets/props/high-water-peg/prompt.md) — best-so-far / running max or min, updated inside the loop
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — deep red, 3 stripes
- Climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n²)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_474 words after the style block, budget 490 · faces compressed to their tell · dropped from the tail: [TRAP]. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Whitewashed scullery pantry, four bins holding a word rail, a peg post beside the run, an output tray at the light end

[CAST:TYA] Tya — small girl, high ponytail, pink hoodie open over a tee printed with a single letter T; round face, big dark eyes; the smallest frame; stop-motion puppet chibi proportions.

[BEACON:big-head performed by TYA] choose one: top-down — head 3× chin-to-sole body over a 50%-reduced pencil-thin body; bottom-up — face/chest 50% scale and waist-to-sole 3× waist-to-crown; never combine; canon identity, hands and feet — Head twice canon, one finger on the set line tray behind the bb bin, the other hand holding a trial tray of aaa with three blank tiles of slack; Calm already-know-it: brows level.

[OWNER:BUFFER] Buffer — green tortoise, round glasses, grey cap reading "BUFFERING…", patterned shell, deliberate hands; stop-motion puppet chibi proportions. — at the light end laying the a a a tiles of the first finished line onto the output tray, one tile at a time; Unbothered serenity: half-lidded eyes.

[WITNESS:H] H — the tallest human in the cast, tall dad build, navy shirt, gold star badge on a chain, short dark hair; stop-motion puppet chibi proportions, taller than every other human. — mid-depth beside the bins, a stack of empty trays against his hip, chest turned to the swelling square; Measured double-take: brows up.

[MODIFIERS] reversal: the word rails in their bins all turned about to read from the far end back toward the door — the loop runs from the last word backward · output-bench: the flat tray at the light end where Buffer sets the finished lines in order — the reconstruction from the recorded cuts · high-water-peg: a sliding peg on the post beside the run riding low — the cheapest cost found so far for this word, the running minimum

[DATA] Word rails aaa, bb, cc, ddddd in four bins, reading back toward the door; line width six; Tya's trial tray holds aaa and three blank slack tiles

[ODDITY] The three blank slack tiles on Tya's tray have swelled into a three-by-three square of blanks hanging off its end, still growing under her hand

[TONE] hushed wonder, medium: Cool dim scullery, one lamp over the trial tray as the single source, the bins in soft shadow, wide eyes. The single primary source sits deep in the room, not at the door (deep-source exception, named). Only H reacts; every other character holds their calm working expression.

[RUG] deep red rug with 3 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of A run that doubles back over itself — a square spiral, every side as long as the whole first flight (O(n²)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.
```

## Recall probe (§15)
1. **Which room?** the whitewashed scullery with word rails in bins
2. **Who is in it, doing what?** a big-headed small girl with a finger on an earlier line tray holding a trial tray, a tortoise setting lines on the output tray, a tall man double-taking
3. **What is impossible?** slack tiles swelling into a square hanging off the tray
4. **What does it mean?** from the last word back: dp[i] = min over j of (width - length) squared + dp[j+1], last line free; next[i] records the cut

## Encoder notes
Techniques from the code: DP over word indices with a running minimum (big-head fires; high-water-peg), a backward loop (reversal modifier), a reconstruction building text lines (Buffer fires — the words are strings and the output is text). Big Idea 'pay slack squared per line' → big-head anchors; Buffer support at the output tray. Pantry because dp is indexed by word, the bench's output tray nested. Tya cast: a big head reads fastest on the smallest frame. State face kept; causal oddity → H witness. Element count 7.
