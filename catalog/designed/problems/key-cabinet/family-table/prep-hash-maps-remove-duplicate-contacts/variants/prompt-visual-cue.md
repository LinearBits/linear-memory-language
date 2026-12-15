# Remove duplicate contacts — visual cue

## Worked example

Input: {
  "contacts": [
    {"id": 1, "emails": ["a@x", "b@x"]},
    {"id": 2, "emails": ["b@x"]},
    {"id": 3, "emails": ["c@x"]},
    {"id": 4, "emails": ["c@x", "d@x"]}
  ]
}

Output: [{ID 2, Emails [b@x]}, {ID 4, Emails [c@x, d@x]}]

## Visual specification and review

Show this exact Medium problem input, meaningful intermediate state, and verified output in a legible 16:9 Memory House room. Keep the data and rendered action consistent at full size and thumbnail.

There are exactly two connected components, not a third untouched table. Four Learn contacts collapse to output ID2:[b@x] and ID4:[c@x,d@x].

The final bitmap was visually checked against the worked example. Misleading drafts and canonical scenes were replaced before approval.
