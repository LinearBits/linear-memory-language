# Expression Tree / Design an Expression Tree — approved Design memory room

> Medium · System Design / Design · O(n) · Memory Room Grammar v2.15

## Approved painting

- [Selected painting](./variants/room-grammar-v2-15-review.png)
- [Approved teaching brief](./variants/prompt-grammar-v2-15-review.md)
- Review date: 2026-10-20.
- Review note: Ahmed approved the redesigned Design room painting and its v2.15 teaching brief on 2026-10-20.

## Teaching and art direction

### Teaching contract

- Postfix input is `3 4 + 2 ×`; the built tree has root `×`, left child `+` with leaves `3` and `4`, and right child `2`. Evaluation gives `14`.
- The lower miniature input strip preserves token order. The five tree nodes preserve left and right operand order, and the output window shows `14`.
- Badger's small left-branch descent depicts recursive depth-first evaluation of the completed tree; the near-left pile of duplicated token strips depicts wasteful reparsing on every evaluate call.

### Room direction

Link, goggles up and chains clipped to his belt, operates fixed builder controls inside the open cabinet, without holding chains or directly moving the miniature nodes. Badger is subordinate inside the tree. One overhead task lamp anchors a deep workshop. A plain two-stripe rug marks Medium. Worn hinge brass, split cabinet wood, chipped plaster, frayed rug, cracked cup, and scuffed floor add small texture.

### Review checks

- Confirm the exact tree topology and postfix order remain readable; reversing the children changes the problem's teaching contract.
- Confirm the result is `14`, Badger descends left first, and the repeated-parse trap stays near-left.
- Keep all visible text to numerals and arithmetic symbols.

## Authored room language

The room spec below mirrors [rooms.json](../../../rooms.json), the source used for the decoder and database seed. The painting above is its approved visual cue.

```json
{
  "id": "prep-design-design-an-expression-tree-with-evaluate-function",
  "setting": "workshop-bench",
  "kit": "open-machine",
  "settingLine": "A deep, walkable design workshop holds a postfix strip beneath an assembled expression tree inside one open bench machine.",
  "anchor": {
    "owner": null,
    "beacon": "open-machine",
    "performer": "link",
    "action": "Link, goggles up and chains clipped to his belt, operates fixed builder controls inside the open cabinet, without holding chains or directly moving the miniature nodes.",
    "face": "Link studies the tree after the final operator joins its operands."
  },
  "support": [
    {
      "owner": "badger",
      "beacon": null,
      "performer": null,
      "doing": "Badger descends the completed expression tree to evaluate its leaves.",
      "face": "focused"
    }
  ],
  "cast": [
    "link"
  ],
  "witness": null,
  "null_marker": null,
  "data": "Published input: {   \"postfix\": [\"3\", \"4\", \"+\", \"2\", \"*\"] }; output: 14.",
  "modifiers": [],
  "props": [],
  "turn": "Postfix operators build evaluable tree",
  "oddity": "Badger's small left-branch descent depicts recursive depth-first evaluation of the completed tree; the near-left pile of duplicated token strips depicts wasteful reparsing on every evaluate call.",
  "tone": {
    "register": "steady craft",
    "intensity": "medium",
    "light": "One task lamp lights the actor and changing miniature state across a deep, walkable workshop.",
    "deepSource": true
  },
  "climb": {
    "complexity": "O(n)"
  },
  "trap": "Re-parse the token list on every evaluate call — rebuilding the whole tree to answer one question.",
  "probe": {
    "room": "the deep design workshop with its postfix strip beneath an assembled expression tree",
    "who": "Link, goggles up and chains clipped to his belt, operates fixed builder controls inside the open cabinet, without holding chains or directly moving the miniature nodes.",
    "impossible": "Badger's small left-branch descent depicts recursive depth-first evaluation of the completed tree; the near-left pile of duplicated token strips depicts wasteful reparsing on every evaluate call.",
    "means": "build with a stack — pop two, push the operator node; evaluate recursively: a leaf returns its number, an operator combines its two returned children"
  },
  "notes": "Approved v2.15 painting: Postfix input is 3 4 + 2 ×; the built tree has root ×, left child + with leaves 3 and 4, and right child 2. Evaluation gives 14."
}
```
