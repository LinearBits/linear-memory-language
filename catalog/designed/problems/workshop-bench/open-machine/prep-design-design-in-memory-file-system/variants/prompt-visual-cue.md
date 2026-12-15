# prep-design-design-in-memory-file-system — visual cue

## Worked example

Input: {
  "ops": [
    {"kind": "mkdir", "path": "/a/b"},
    {"kind": "add", "path": "/a/b/c", "content": "hello"},
    {"kind": "add", "path": "/a/b/c", "content": " world"},
    {"kind": "ls", "path": "/a/b"},
    {"kind": "read", "path": "/a/b/c"}
  ]
}

Output: [
  ["c"],
  "hello world"
]

## Visual specification and review

Both the parent and expanded design displays show the published input and output. The expanded display traces: Create directory /a/b; Append hello, then space world to c; ls /a/b returns [c]; read /a/b/c returns hello world. The distinct parent and expanded images were inspected at full size against the published example.
