# prep-design-exclusive-time-of-functions — visual cue

## Worked example

Input: {
  "n": 2,
  "logs": ["0:start:0", "1:start:2", "1:end:5", "0:end:6"]
}

Output: [3, 4]

## Visual specification and review

Both the parent and expanded design displays show the published input and output. The expanded display traces: Function 0 runs at t=0,1; Function 1 runs at t=2,3,4,5; Function 0 resumes at t=6; Exclusive ticks: [3,4]. The distinct parent and expanded images were inspected at full size against the published example.
