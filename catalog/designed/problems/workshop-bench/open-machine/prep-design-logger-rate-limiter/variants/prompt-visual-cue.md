# prep-design-logger-rate-limiter — visual cue

## Worked example

Input: {
  "ops": [
    {"ts": 1, "msg": "foo"},
    {"ts": 5, "msg": "bar"},
    {"ts": 8, "msg": "foo"},
    {"ts": 9, "msg": "foo"}
  ]
}

Output: true, true, false, false

## Visual specification and review

Both the parent and expanded design displays show the published input and output. The expanded display traces: At t=1, foo prints; At t=5, bar prints; At t=8, foo is too soon; At t=9, foo is still too soon. The distinct parent and expanded images were inspected at full size against the published example.
