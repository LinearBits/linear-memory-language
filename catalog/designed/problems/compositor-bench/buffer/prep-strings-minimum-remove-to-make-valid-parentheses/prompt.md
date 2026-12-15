# Minimum Remove to Make Valid Parentheses — memory room

> Medium · Strings / Strings · pattern: Stack of unmatched indices · O(n)
> Folder: `problems/compositor-bench/buffer/prep-strings-minimum-remove-to-make-valid-parentheses/` · legacy plate: `memory-scenes/problems/strings/minimum-remove-to-make-valid-parentheses.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given a string s of lowercase letters, '(' and ')', remove the minimum number of parentheses so that the result is a valid parentheses string, and return any such result.
- **Idea:** Push indices of unmatched opening parentheses, mark unmatched closing parentheses immediately, then remove every marked or leftover-open position.
- **Recipe:** stack unmatched opening indices, mark unmatched closing indices, then omit every marked position
- **Tags:** string, stack · **Shared code:** dequeue, enqueue, swap, binary-search-init

## The turn (five words)
**unmatched brackets are erased**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-strings-minimum-remove-to-make-valid-parentheses",
  "setting": "compositor-bench",
  "kit": "buffer",
  "settingLine": "Workroom bench with the tile rail, a plain plate tower within the tortoise's reach, a flat output tray at the light end.",
  "anchor": {
    "owner": "buffer",
    "beacon": null,
    "performer": null,
    "action": "Buffer at the rail's second tile, a close bracket, his hand setting it down; the plate tower beside him reduced to its bare trivet, the first tile laid behind him.",
    "face": "Unbothered serenity: lids half-lowered, tiny closed smile, head level, deliberate hands, weight even on flat feet."
  },
  "support": [],
  "cast": [
    "link"
  ],
  "witness": {
    "human": "link",
    "doing": "one pace in on the side wall, a tile brush in hand, body turned to the clearing tile",
    "face": "Wince: shoulders up, teeth showing, head turned to the clearing tile, flinching lean-back."
  },
  "null_marker": null,
  "data": "the lowercase rail a ) b ( c ) d, with its unmatched second-slot ) clearing to glass; the plate tower's bare trivet beside Buffer; the flat output tray holding the first lowercase tile a; removing that ) yields ab(c)d",
  "modifiers": [],
  "props": [
    {
      "id": "plate-and-lid",
      "where": "open tiles add a plate to the nested tower, close tiles lid the top plate; a close with no plate is marked for removal — the bare trivet"
    },
    {
      "id": "output-bench",
      "where": "the flat tray of surviving tiles at the light end"
    }
  ],
  "turn": "unmatched brackets are erased",
  "oddity": "The close tile Buffer lays with no plate to lid has turned clear as glass in his hand, the rail showing through it, its face gone.",
  "tone": {
    "register": "quiet suspense",
    "intensity": "subtle",
    "light": "long shadows, one lamp over the tower and rail, dust hanging still",
    "deepSource": true
  },
  "climb": {
    "complexity": "O(n)"
  },
  "trap": "rescan and delete one bad bracket at a time — the stack of open indices marks them all in one pass",
  "probe": {
    "room": "a workroom bench with a plate tower beside the tile rail and an output tray",
    "who": "a tortoise laying a close-bracket tile beside a bare trivet, a goggled boy wincing",
    "impossible": "the close tile gone clear as glass in his hand",
    "means": "push open indices; a close pops one, or is marked; mark leftover opens; rebuild without the marks"
  },
  "notes": "Rules fired: Buffer (strings); the stack is held furniture (zero technique rule), nested as a plate tower within reach under the nesting rule with plate-and-lid (top plate seated, no lift — one impossibility per room). Buffer anchors as the only fired owner; Buffer never witnesses, so Link is the beacon-free witness and takes the reaction. Element count 7: Buffer, Link, rail, nested tower (+1), oddity, rug, climb; the tray is the bench's own surface."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`compositor-bench`](../../../../assets/settings/compositor-bench/prompt.md) — Compositor's bench
- Anchor owner: [BUFFER](../../../../memory-language/characters/buffer/buffer.md)
- Witness: [LINK](../../../../memory-language/characters/link/link.md)
- Prop: [`plate-and-lid`](../../../../assets/props/plate-and-lid/prompt.md) — matching pairs on a stack
- Prop: [`output-bench`](../../../../assets/props/output-bench/prompt.md) — a result collection built up, vs in-place editing
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — warm amber, 2 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_397 words after the style block, budget 415. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE], deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Workroom bench with the tile rail, a plain plate tower within the tortoise's reach, a flat output tray at the light end.

[OWNER:BUFFER] Buffer — green tortoise, round glasses, grey cap reading "BUFFERING…", patterned shell, deliberate hands; stop-motion puppet chibi proportions. — Buffer at the rail's second tile, a close bracket, his hand setting it down; the plate tower beside him reduced to its bare trivet, the first tile laid behind him.; Unbothered serenity: lids half-lowered, tiny closed smile, head level, deliberate hands, weight even on flat feet.

[WITNESS:LINK] Link — boy with goggles up on his hair, green jacket, short lengths of chain clipped at his belt (in both hands only in linked-list rooms); stop-motion puppet chibi proportions. — one pace in on the side wall, a tile brush in hand, body turned to the clearing tile; Wince: shoulders up, teeth showing, head turned to the clearing tile, flinching lean-back.

[MODIFIERS] plate-and-lid: open tiles add a plate to the nested tower, close tiles lid the top plate; a close with no plate is marked for removal — the bare trivet · output-bench: the flat tray of surviving tiles at the light end

[DATA] the lowercase rail a ) b ( c ) d, with its unmatched second-slot ) clearing to glass; the plate tower's bare trivet beside Buffer; the flat output tray holding the first lowercase tile a; removing that ) yields ab(c)d

[ODDITY] The close tile Buffer lays with no plate to lid has turned clear as glass in his hand, the rail showing through it, its face gone.

[TONE] quiet suspense, subtle: long shadows, one lamp over the tower and rail, dust hanging still. The single primary source sits deep in the room, not at the door (deep-source exception, named). Only LINK reacts; every other character holds their calm working expression.

[RUG] warm amber rug with 2 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (rescan and delete one bad bracket at a time — the stack of open indices marks them all in one pass)
```

## Recall probe (§15)
1. **Which room?** a workroom bench with a plate tower beside the tile rail and an output tray
2. **Who is in it, doing what?** a tortoise laying a close-bracket tile beside a bare trivet, a goggled boy wincing
3. **What is impossible?** the close tile gone clear as glass in his hand
4. **What does it mean?** push open indices; a close pops one, or is marked; mark leftover opens; rebuild without the marks

## Encoder notes
Rules fired: Buffer (strings); the stack is held furniture (zero technique rule), nested as a plate tower within reach under the nesting rule with plate-and-lid (top plate seated, no lift — one impossibility per room). Buffer anchors as the only fired owner; Buffer never witnesses, so Link is the beacon-free witness and takes the reaction. Element count 7: Buffer, Link, rail, nested tower (+1), oddity, rug, climb; the tray is the bench's own surface.
