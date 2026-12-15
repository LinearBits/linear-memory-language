# prep-design-my-calendar-i — visual cue

## Worked example

Input: {
  "books": [
    [10, 20],
    [15, 25],
    [20, 30]
  ]
}

Output: true, false, true

## Visual specification and review

Both the parent and expanded design displays show the published input and output. The expanded display traces: Book [10,20): accepted; Book [15,25): overlaps, rejected; Book [20,30): touches the end, accepted; Results: true, false, true. The distinct parent and expanded images were inspected at full size against the published example.
