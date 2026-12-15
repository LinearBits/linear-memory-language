# prep-design-load-balancer — visual cue

## Worked example

Input: {
  "servers": ["A", "B"],
  "ops": [
    {"kind": "next"},
    {"kind": "next"},
    {"kind": "next"},
    {"kind": "add", "server": "C"},
    {"kind": "next"}
  ]
}

Output: A, B, A, B

## Visual specification and review

Both the parent and expanded design displays show the published input and output. The expanded display traces: Start round-robin with A, B; next → A, B, A; Add server C; The next call still returns B. The distinct parent and expanded images were inspected at full size against the published example.
