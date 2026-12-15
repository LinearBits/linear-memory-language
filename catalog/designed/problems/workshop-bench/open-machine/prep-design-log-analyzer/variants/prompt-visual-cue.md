# prep-design-log-analyzer — visual cue

## Worked example

Input: {
  "lines": ["INFO: started", "WARN: slow query", "ERROR: timeout", "INFO: retry ok"]
}

Output: TOTAL=4, INFO=2, WARN=1, ERROR=1

## Visual specification and review

Both the parent and expanded design displays show the published input and output. The expanded display traces: 4 log lines total; INFO appears twice; WARN appears once; ERROR appears once. The distinct parent and expanded images were inspected at full size against the published example.
