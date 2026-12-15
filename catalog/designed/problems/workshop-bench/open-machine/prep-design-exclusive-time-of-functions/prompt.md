# Exclusive Time of Functions — approved Design memory room

> Medium · System Design / Design · O(logs) · Memory Room Grammar v2.15

## Approved painting

- [Selected painting](./variants/room-grammar-v2-15-review.png)
- [Approved teaching brief](./variants/prompt-grammar-v2-15-review.md)
- Review date: 2026-10-20.
- Review note: Ahmed approved the redesigned Design room painting and its v2.15 teaching brief on 2026-10-20.

## Teaching and art direction

### Teaching contract

- The published logs are `0:start:0`, `1:start:2`, `1:end:5`, `0:end:6`; the answer is `[3,4]`.
- Seven miniature tick cells show function 0 owning blue ticks `0,1,6` and nested function 1 owning amber ticks `2,3,4,5`. The end tick `5` belongs to function 1, making the inclusive-end rule visible.
- A compact call-stack tray places `1` over paused `0`. Link's release control pops `1` so `0` resumes at tick `6`. Output cups show `0 → 3` and `1 → 4` as individual numerals.
- Overlapping full-span strips behind the near-left wrong-turn door show how charging start-to-end duration to both functions double-counts the child.

### Room direction

Link, with goggles on his hair, green jacket, and chains clipped to his belt, works fixed controls inside the open machine without holding chains. His careful gaze points to amber tick `5`. One warm task light anchors a deep workshop. A neutral two-stripe rug marks Medium. Scratched brass, split wood, chipped plaster, frayed rug, cracked cup, and scuffed floor add small texture.

### Review checks

- Confirm exactly the seven labeled tick colors and the `0/3`, `1/4` outputs.
- Confirm the stack is nested `1` over `0`, and the inclusive `5` cell remains amber.
- Confirm Link's hands act on cabinet controls, with the double-count trap subordinate near-left.

## Authored room language

The room spec below mirrors [rooms.json](../../../rooms.json), the source used for the decoder and database seed. The painting above is its approved visual cue.

```json
{
  "id": "prep-design-exclusive-time-of-functions",
  "setting": "workshop-bench",
  "kit": "open-machine",
  "settingLine": "A deep, walkable design workshop holds a tick track beside a nested call-stack tray inside one open bench machine.",
  "anchor": {
    "owner": null,
    "beacon": "open-machine",
    "performer": "link",
    "action": "Link, with goggles on his hair, green jacket, and chains clipped to his belt, works fixed controls inside the open machine without holding chains.",
    "face": "Link watches the inclusive end tick before releasing the stack.",
    "face_note": null
  },
  "support": [],
  "cast": [
    "link"
  ],
  "witness": null,
  "null_marker": null,
  "data": "Published input: {   \"n\": 2,   \"logs\": [\"0:start:0\", \"1:start:2\", \"1:end:5\", \"0:end:6\"] }; output: [3, 4].",
  "modifiers": [],
  "props": [],
  "turn": "Stack pop returns paused function",
  "oddity": "A compact call-stack tray places 1 over paused 0. Link's release control pops 1 so 0 resumes at tick 6. Output cups show 0 → 3 and 1 → 4 as individual numerals.",
  "tone": {
    "register": "steady craft",
    "intensity": "medium",
    "light": "One task lamp lights the actor and changing miniature state across a deep, walkable workshop.",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(logs)"
  },
  "trap": "Charge each function the whole span between its own start and end — the nested child's time double-counted.",
  "probe": {
    "room": "the deep design workshop with its tick track beside a nested call-stack tray",
    "who": "Link, with goggles on his hair, green jacket, and chains clipped to his belt, works fixed controls inside the open machine without holding chains.",
    "impossible": "A compact call-stack tray places 1 over paused 0. Link's release control pops 1 so 0 resumes at tick 6. Output cups show 0 → 3 and 1 → 4 as individual numerals.",
    "means": "keep a stack of function ids and the previous timestamp; on start, charge the elapsed span to the stack top then push; on end, charge the span plus one to the popped id"
  },
  "notes": "Approved v2.15 painting: The published logs are 0:start:0, 1:start:2, 1:end:5, 0:end:6; the answer is [3,4]."
}
```
