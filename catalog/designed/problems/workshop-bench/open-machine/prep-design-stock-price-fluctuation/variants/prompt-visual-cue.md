# prep-design-stock-price-fluctuation — visual cue

## Worked example

Input: {
  "ops": [
    {"kind": "update", "timestamp": 1, "price": 10},
    {"kind": "update", "timestamp": 2, "price": 5},
    {"kind": "maximum"},
    {"kind": "minimum"},
    {"kind": "current"}
  ]
}

Output: [10, 5, 5]

## Visual specification and review

Both the parent and expanded design displays show the published input and output. The expanded display traces: Timestamp 1 has price 10; Timestamp 2 has price 5; Maximum 10; minimum 5; Current is latest timestamp: 5. The distinct parent and expanded images were inspected at full size against the published example.
