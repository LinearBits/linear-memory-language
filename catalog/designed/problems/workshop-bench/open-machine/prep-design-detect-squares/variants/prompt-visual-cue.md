# prep-design-detect-squares — visual cue

## Worked example

Input: {
  "ops": [
    {"kind": "add", "point": [0, 0]},
    {"kind": "add", "point": [0, 1]},
    {"kind": "add", "point": [1, 0]},
    {"kind": "count", "point": [1, 1]}
  ]
}

Output: 1

## Visual specification and review

Both the parent and expanded design displays show the published input and output. The expanded display traces: Add (0,0), (0,1), (1,0); Query corner (1,1); The three stored corners complete one unit square; Count = 1. The distinct parent and expanded images were inspected at full size against the published example.
