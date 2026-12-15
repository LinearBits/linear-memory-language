# prep-design-read-n-characters-given-read4-ii-call-multiple-times — visual cue

## Worked example

Input: {
  "chunks": ["abc"],
  "reads": [1, 3, 1]
}

Output: [
  {"count": 1, "text": "a"},
  {"count": 2, "text": "bc"},
  {"count": 0, "text": ""}
]

## Visual specification and review

Both the parent and expanded design displays show the published input and output. The expanded display traces: Source text is abc; read(1) returns a; read(3) returns bc, count 2; read(1) returns empty, count 0. The distinct parent and expanded images were inspected at full size against the published example.
