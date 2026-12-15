# prep-design-version-control-snapshot — visual cue

## Worked example

Input: {
  "ops": [
    {"kind": "set", "key": "a", "value": 1},
    {"kind": "set", "key": "b", "value": 2},
    {"kind": "get", "key": "a", "version": 0},
    {"kind": "get", "key": "b", "version": 1}
  ]
}

Output: [[0, false], [0, false]]

## Visual specification and review

Both the parent and expanded design displays show the published input and output. The expanded display traces: Version 0 is the empty map; set a=1 creates version 1; set b=2 creates version 2; a@v0 and b@v1 are both absent. The distinct parent and expanded images were inspected at full size against the published example.
