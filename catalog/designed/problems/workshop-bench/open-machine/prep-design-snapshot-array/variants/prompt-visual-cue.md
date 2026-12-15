# prep-design-snapshot-array — visual cue

## Worked example

Input: {
  "length": 3,
  "ops": [
    {"kind": "set", "index": 0, "val": 5},
    {"kind": "snap"},
    {"kind": "set", "index": 0, "val": 6},
    {"kind": "get", "index": 0, "snapId": 0}
  ]
}

Output: [0, 5]

## Visual specification and review

Both the parent and expanded design displays show the published input and output. The expanded display traces: Start array length 3; Set index 0 to 5; snap returns id 0; Later set index 0 to 6; get(0, snapshot 0) still returns 5. The distinct parent and expanded images were inspected at full size against the published example.
