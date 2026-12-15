# Logger Rate Limiter — approved Design memory room

> Easy · System Design / Design · O(1) average per message · Memory Room Grammar v2.15

## Approved painting

- [Selected painting](./variants/room-grammar-v2-15-review.png)
- [Approved teaching brief](./variants/prompt-grammar-v2-15-review.md)
- Review date: 2026-10-20.
- Review note: Ahmed approved the redesigned Design room painting and its v2.15 teaching brief on 2026-10-20.

## Teaching and art direction

### Teaching contract

- The sample calls are `foo@1`, `bar@5`, `foo@8`, `foo@9`; the print decisions are `true,true,false,false`.
- Four miniature chips use single-letter message badges `f,b,f,f` with time marks `1,5,8,9`. Green, green, red, red lenses preserve the outputs.
- The per-key register remains `f → 1`, `b → 5` after both refusals; `f`'s next allowed time is `11`. Rejected calls do not move the last-printed stamp.
- The near-left queue of old message chips being swept repeatedly is the wrong turn.

### Room direction

Ness, the dark-curled teen detective in a black jacket and gold badge, presses fixed gate controls inside the open machine and studies the refused chips. One work lamp anchors a deep workshop. A plain one-stripe rug marks Easy. Scratched brass, split wood, chipped plaster, frayed rug, dented cup, and scuffed floor add small texture.

### Review checks

- Confirm exact chip order and four result lens colors.
- Confirm the refused `f` chips at `8` and `9` leave stored `f → 1` unchanged and show next allowed `11`.
- Confirm Ness works fixed controls and the old-chip queue remains subordinate near-left.

## Authored room language

The room spec below mirrors [rooms.json](../../../rooms.json), the source used for the decoder and database seed. The painting above is its approved visual cue.

```json
{
  "id": "prep-design-logger-rate-limiter",
  "setting": "workshop-bench",
  "kit": "open-machine",
  "settingLine": "A deep, walkable design workshop holds a per-message time register and print gates inside one open bench machine.",
  "anchor": {
    "owner": null,
    "beacon": "open-machine",
    "performer": "ness",
    "action": "Ness, the dark-curled teen detective in a black jacket and gold badge, presses fixed gate controls inside the open machine and studies the refused chips.",
    "face": "Ness studies the refused chips while the last-print stamp stays put."
  },
  "support": [],
  "cast": [
    "ness"
  ],
  "witness": null,
  "null_marker": null,
  "data": "Published input: {   \"ops\": [     {\"ts\": 1, \"msg\": \"foo\"},     {\"ts\": 5, \"msg\": \"bar\"},     {\"ts\": 8, \"msg\": \"foo\"},     {\"ts\": 9, \"msg\": \"foo\"}   ] }; output: true, true, false, false.",
  "modifiers": [],
  "props": [],
  "turn": "Refused chip leaves timestamp unchanged",
  "oddity": "The per-key register remains f → 1, b → 5 after both refusals; f's next allowed time is 11. Rejected calls do not move the last-printed stamp.",
  "tone": {
    "register": "steady craft",
    "intensity": "subtle",
    "light": "One task lamp lights the actor and changing miniature state across a deep, walkable workshop.",
    "deepSource": true
  },
  "climb": {
    "complexity": "O(1) average per message"
  },
  "trap": "Keep every message ever printed in a queue and sweep the old ones on every call.",
  "probe": {
    "room": "the deep design workshop with its per-message time register and print gates",
    "who": "Ness, the dark-curled teen detective in a black jacket and gold badge, presses fixed gate controls inside the open machine and studies the refused chips.",
    "impossible": "The per-key register remains f → 1, b → 5 after both refusals; f's next allowed time is 11. Rejected calls do not move the last-printed stamp.",
    "means": "store each message's next-allowed time; print and re-stamp it ten later, otherwise refuse"
  },
  "notes": "Approved v2.15 painting: The sample calls are foo@1, bar@5, foo@8, foo@9; the print decisions are true,true,false,false."
}
```
