# Add two numbers — memory room

> Easy · Linked Lists / Linked lists · pattern: Digit carry · O(max(n,m))
> Folder: `problems/chain-workshop/re-link/prep-linked-lists-add-two-numbers/` · legacy plate: `memory-scenes/problems/linked-lists/add-two-numbers.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given two non-empty linked lists l1 and l2 whose nodes hold the digits (0–9) of two non-negative integers in reverse order (ones digit first), return their sum as a linked list in the same reverse-digit format.
- **Idea:** Add the digit lists position by position with a carry.
- **Recipe:** sum=carry+l1+l2; node sum%10; carry=sum/10
- **Equation:** sum = carry + l1 + l2
- **Tags:** linked-list · **Shared code:** guard-empty, node-struct, prefix-sum, list-advance, dummy-node, carry-digit

## The turn (five words)
**Sum past ten carries forward**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-linked-lists-add-two-numbers",
  "setting": "chain-workshop",
  "kit": "re-link",
  "settingLine": "Chain workshop with two complete three-digit source chains and a complete three-digit result chain.",
  "anchor": {
    "owner": null,
    "beacon": "re-link",
    "performer": "dex",
    "action": "Dex points to the finished 7→0→8 result beneath 2→4→3 and 5→6→4.",
    "face": "live-link calm: brows level, lids relaxed, closed-mouth smile, steady hands on the new link, unhurried shoulders, weight even."
  },
  "support": [],
  "cast": [
    "dex",
    "tya"
  ],
  "witness": {
    "human": "tya",
    "doing": "mid-depth beside the source chains, up on her toes, body twisted toward the spare ring waiting ahead on the empty clip",
    "face": "shock: O-mouth, round eyes, whole body twisted toward the spare ring hanging on the next empty clip"
  },
  "null_marker": null,
  "data": "l1=[2,4,3] represents 342, l2=[5,6,4] represents 465; sum 807 is stored as [7,0,8].",
  "modifiers": [],
  "props": [
    {
      "id": "dummy-ring",
      "where": "a blank oversized starter ring of dull metal between the ceiling hook and the growing chain's first link, carrying nothing"
    }
  ],
  "turn": "Sum past ten carries forward",
  "oddity": "a spare ring shed by the link in his hands has crawled ahead on its own and waits on the chain's next empty clip.",
  "tone": {
    "register": "steady craft",
    "intensity": "subtle",
    "light": "warm even workshop wash, sleeves rolled, faint forge-dust in the air, no single pool",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(max(n,m))"
  },
  "trap": "read both lists into integers, add, rebuild — it overflows and throws away the one-link-at-a-time walk.",
  "probe": {
    "room": "the workshop with L1, L2, and RESULT chain rows",
    "who": "Dex checking 807 while Tya admires the full result",
    "impossible": "three result links hanging in exact reverse-order sum positions",
    "means": "sum = carry + l1 + l2; clip a link of sum mod ten; carry = sum div ten; loop while either list or the carry remains"
  },
  "notes": "Published example uses full source chains [2,4,3] and [5,6,4], result [7,0,8]=807. Both views show all nine nodes."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`chain-workshop`](../../../../assets/settings/chain-workshop/prompt.md) — Chain workshop
- Anchor beacon: [`re-link`](../../../../assets/beacons/re-link/prompt.md) performed by [DEX](../../../../memory-language/characters/dex/dex.md)
- Witness: [TYA](../../../../memory-language/characters/tya/tya.md)
- Prop: [`dummy-ring`](../../../../assets/props/dummy-ring/prompt.md) — a dummy head node
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — soft green, 1 stripe
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_336 words after the style block, budget 415. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Chain workshop with two complete three-digit source chains and a complete three-digit result chain.

[CAST:DEX] Dex — boy wizard, wild purple hair, long rune-covered coat; stop-motion puppet chibi proportions.

[BEACON:re-link performed by DEX] chains across the ceiling, each link clipped to its next (both ways only when the spec says doubly); both hands on one live link under them — Dex points to the finished 7→0→8 result beneath 2→4→3 and 5→6→4.; live-link calm: brows level, lids relaxed, closed-mouth smile, steady hands on the new link, unhurried shoulders, weight even.

[WITNESS:TYA] Tya — small girl, high ponytail, pink hoodie open over a tee printed with a single letter T; round face, big dark eyes; the smallest frame; stop-motion puppet chibi proportions. — mid-depth beside the source chains, up on her toes, body twisted toward the spare ring waiting ahead on the empty clip; shock: O-mouth, round eyes, whole body twisted toward the spare ring hanging on the next empty clip

[MODIFIERS] dummy-ring: a blank oversized starter ring of dull metal between the ceiling hook and the growing chain's first link, carrying nothing

[DATA] l1=[2,4,3] represents 342, l2=[5,6,4] represents 465; sum 807 is stored as [7,0,8].

[ODDITY] a spare ring shed by the link in his hands has crawled ahead on its own and waits on the chain's next empty clip.

[TONE] steady craft, subtle: warm even workshop wash, sleeves rolled, faint forge-dust in the air, no single pool. Only TYA reacts; every other character holds their calm working expression.

[RUG] soft green rug with 1 border stripe, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (read both lists into integers, add, rebuild — it overflows and throws away the one-link-at-a-time walk.)
```

## Recall probe (§15)
1. **Which room?** the workshop with L1, L2, and RESULT chain rows
2. **Who is in it, doing what?** Dex checking 807 while Tya admires the full result
3. **What is impossible?** three result links hanging in exact reverse-order sum positions
4. **What does it mean?** sum = carry + l1 + l2; clip a link of sum mod ten; carry = sum div ten; loop while either list or the carry remains

## Encoder notes
Published example uses full source chains [2,4,3] and [5,6,4], result [7,0,8]=807. Both views show all nine nodes.
