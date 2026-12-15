# prep-design-dictionary-and-spell — visual cue

## Worked example

Input: {
  "words": ["cat", "cats", "car", "card"],
  "ops": [
    {"kind": "search", "word": "cat"},
    {"kind": "search", "word": "ca"},
    {"kind": "suggest", "prefix": "ca", "limit": 3}
  ]
}

Output: [
  true,
  false,
  ["car", "card", "cat"]
]

## Visual specification and review

Both the parent and expanded design displays show the published input and output. The expanded display traces: Words: cat, cats, car, card; search cat = true; search ca = false: prefix is not a word; suggest ca, limit 3: car, card, cat. The distinct parent and expanded images were inspected at full size against the published example.
