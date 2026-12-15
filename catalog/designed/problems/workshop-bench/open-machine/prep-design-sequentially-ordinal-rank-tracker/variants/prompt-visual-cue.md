# prep-design-sequentially-ordinal-rank-tracker — visual cue

## Worked example

Input: {
  "ops": [
    {"kind": "add", "name": "bradford", "score": 2},
    {"kind": "add", "name": "branta", "score": 3},
    {"kind": "add", "name": "alameda", "score": 3},
    {"kind": "get"},
    {"kind": "get"}
  ]
}

Output: ["alameda", "branta"]

## Visual specification and review

Both the parent and expanded design displays show the published input and output. The expanded display traces: alameda and branta score 3; bradford scores 2; Name breaks the score tie; Two gets return alameda, branta. The distinct parent and expanded images were inspected at full size against the published example.
