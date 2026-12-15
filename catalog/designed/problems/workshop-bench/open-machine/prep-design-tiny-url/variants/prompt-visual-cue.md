# prep-design-tiny-url — visual cue

## Worked example

Input: {
  "host": "https://tiny.example",
  "ops": [
    {"kind": "encode", "url": "https://example.com/problems/demo"},
    {"kind": "encode", "url": "https://docs.example"},
    {"kind": "decode", "short": "https://tiny.example/1"}
  ]
}

Output: [https://tiny.example/1, https://tiny.example/2, https://example.com/problems/demo]

## Visual specification and review

Both the parent and expanded design displays show the published input and output. The expanded display traces: Encode demo URL as tiny.example/1; Encode docs URL as tiny.example/2; Decode tiny.example/1; It returns the original demo URL. The distinct parent and expanded images were inspected at full size against the published example.
