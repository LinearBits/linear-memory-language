# prep-design-range-module — visual cue

## Worked example

Input: {
  "ops": [
    {"kind": "add", "left": 10, "right": 20},
    {"kind": "add", "left": 15, "right": 25},
    {"kind": "query", "left": 12, "right": 18},
    {"kind": "remove", "left": 14, "right": 16}
  ]
}

Output: [true]

## Visual specification and review

Both the parent and expanded design displays show the published input and output. The expanded display traces: Add [10,20), then [15,25); Tracked union becomes [10,25); Query [12,18) is true; Remove [14,16): split the union. The distinct parent and expanded images were inspected at full size against the published example.
