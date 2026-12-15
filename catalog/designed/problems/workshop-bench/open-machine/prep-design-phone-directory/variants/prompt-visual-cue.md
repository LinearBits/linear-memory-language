# prep-design-phone-directory — visual cue

## Worked example

Input: {
  "ops": [
    {"kind": "add", "number": "123", "name": "Alice"},
    {"kind": "add", "number": "124", "name": "Bob"},
    {"kind": "lookup", "number": "123"},
    {"kind": "suggest", "prefix": "12"}
  ]
}

Output: Alice; [Alice, Bob]

## Visual specification and review

Both the parent and expanded design displays show the published input and output. The expanded display traces: Add 123 → Alice; Add 124 → Bob; Lookup 123 returns Alice; Prefix 12 suggests Alice, Bob. The distinct parent and expanded images were inspected at full size against the published example.
