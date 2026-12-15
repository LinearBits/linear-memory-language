# Minimum Add to Make Parentheses Valid — memory room

> Easy · Strings / Strings · pattern: Counter · O(n)
> Folder: `problems/compositor-bench/buffer/prep-strings-minimum-add-to-make-parentheses-valid/` · legacy plate: `memory-scenes/problems/strings/minimum-add-to-make-parentheses-valid.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given a string s of only '(' and ')', return the minimum number of parentheses that must be inserted (at any positions) to make s a valid parentheses string.
- **Idea:** Scan with an open-parenthesis balance and count unmatched closes plus leftover opens.
- **Recipe:** scan a balance; unmatched closes add immediately, and the remaining open balance adds at the end
- **Tags:** string · **Shared code:** dequeue, enqueue

## The turn (five words)
**stranded close needs an open**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-strings-minimum-add-to-make-parentheses-valid",
  "setting": "compositor-bench",
  "kit": "buffer",
  "settingLine": "Narrow tiled-wall workroom: a short bench rail of three bracket tiles, a second graduated vessel standing at the rail's light end.",
  "anchor": {
    "owner": "buffer",
    "beacon": null,
    "performer": null,
    "action": "Buffer setting the third tile, a close bracket, onto the rail; the open-balance vessel in his other hand empty, the first two tiles laid straight behind him.",
    "face": "Unbothered serenity: lids half-lowered, tiny closed smile, head level over the tile, deliberate hands, weight even."
  },
  "support": [],
  "cast": [
    "ben"
  ],
  "witness": {
    "human": "ben",
    "doing": "mid-depth beside the rail, donut in hand, body turned to the ghost shadow on the rail",
    "face": "Wide-eyed surprise: brows shot up, round eyes, mouth open, head and chest snapped toward the ghost shadow, weight back, donut forgotten."
  },
  "null_marker": null,
  "data": "the rail ( ) ); the close tile under his hand; the in-hand vessel drained to empty; the end vessel holding one tally",
  "modifiers": [
    {
      "name": "running total",
      "where": "the open-balance vessel in Buffer's free hand filling and draining as opens meet closes; a second vessel at the rail's end tallying stranded closes"
    }
  ],
  "props": [],
  "turn": "stranded close needs an open",
  "oddity": "The stranded close tile under Buffer's hand casts a crisp open-bracket shadow on the empty rail to its left: the tile that must be added.",
  "tone": {
    "register": "steady craft",
    "intensity": "subtle",
    "light": "warm even wash, workroom quiet, a little chalk dust in the air",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(n)"
  },
  "trap": "push every open onto a stack — one running balance and a stranded-close count are all it takes",
  "probe": {
    "room": "a narrow tiled workroom with a short rail of three bracket tiles",
    "who": "a tortoise setting down a close bracket, an empty vessel in his other hand, a big kid with a donut watching",
    "impossible": "the close tile casting the shadow of an open bracket that is not there",
    "means": "scan with an open balance; a close with no open counts as one to add; leftover opens add too"
  },
  "notes": "Rules fired: Buffer only (strings); the balance is a running total, a modifier, not a stack, so no tower and no plate-and-lid. Buffer anchors alone. Buffer never witnesses, so Ben is the beacon-free witness (he performs no beacon, so the one-hand rule is moot) and takes the reaction; the oddity is scene-borne under the anchor's hand. Element count 6."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`compositor-bench`](../../../../assets/settings/compositor-bench/prompt.md) — Compositor's bench
- Anchor owner: [BUFFER](../../../../memory-language/characters/buffer/buffer.md)
- Witness: [BEN](../../../../memory-language/characters/ben/ben.md)
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — soft green, 1 stripe
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_341 words after the style block, budget 415. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE], deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Narrow tiled-wall workroom: a short bench rail of three bracket tiles, a second graduated vessel standing at the rail's light end.

[OWNER:BUFFER] Buffer — green tortoise, round glasses, grey cap reading "BUFFERING…", patterned shell, deliberate hands; stop-motion puppet chibi proportions. — Buffer setting the third tile, a close bracket, onto the rail; the open-balance vessel in his other hand empty, the first two tiles laid straight behind him.; Unbothered serenity: lids half-lowered, tiny closed smile, head level over the tile, deliberate hands, weight even.

[WITNESS:BEN] Ben — big kid, navy hoodie with a badge, warm grin, pink frosted donut held in one hand; broad frame; stop-motion puppet chibi proportions. — mid-depth beside the rail, donut in hand, body turned to the ghost shadow on the rail; Wide-eyed surprise: brows shot up, round eyes, mouth open, head and chest snapped toward the ghost shadow, weight back, donut forgotten.

[MODIFIERS] running total: the open-balance vessel in Buffer's free hand filling and draining as opens meet closes; a second vessel at the rail's end tallying stranded closes

[DATA] the rail ( ) ); the close tile under his hand; the in-hand vessel drained to empty; the end vessel holding one tally

[ODDITY] The stranded close tile under Buffer's hand casts a crisp open-bracket shadow on the empty rail to its left: the tile that must be added.

[TONE] steady craft, subtle: warm even wash, workroom quiet, a little chalk dust in the air. Only BEN reacts; every other character holds their calm working expression.

[RUG] soft green rug with 1 border stripe, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (push every open onto a stack — one running balance and a stranded-close count are all it takes)
```

## Recall probe (§15)
1. **Which room?** a narrow tiled workroom with a short rail of three bracket tiles
2. **Who is in it, doing what?** a tortoise setting down a close bracket, an empty vessel in his other hand, a big kid with a donut watching
3. **What is impossible?** the close tile casting the shadow of an open bracket that is not there
4. **What does it mean?** scan with an open balance; a close with no open counts as one to add; leftover opens add too

## Encoder notes
Rules fired: Buffer only (strings); the balance is a running total, a modifier, not a stack, so no tower and no plate-and-lid. Buffer anchors alone. Buffer never witnesses, so Ben is the beacon-free witness (he performs no beacon, so the one-hand rule is moot) and takes the reaction; the oddity is scene-borne under the anchor's hand. Element count 6.
