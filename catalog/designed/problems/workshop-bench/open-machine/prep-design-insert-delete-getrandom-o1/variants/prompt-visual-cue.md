# prep-design-insert-delete-getrandom-o1 — visual cue

## Worked example

Input: {
  "ops": [
    {"kind": "insert", "val": 1},
    {"kind": "insert", "val": 2},
    {"kind": "insert", "val": 3},
    {"kind": "remove", "val": 2},
    {"kind": "getRandom"}
  ],
  "randomIdx": 0
}

Output: [true, true, true, true, 1 or 3]

## Visual specification and review

Both the parent and expanded design displays show the published input and output. The expanded display traces: Insert 1, 2 and 3; Remove 2; Remaining values are 1 and 3; A uniform draw returns 1 or 3. The distinct parent and expanded images were inspected at full size against the published example.
