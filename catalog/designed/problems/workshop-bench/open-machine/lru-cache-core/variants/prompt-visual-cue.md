# lru-cache-core — visual cue

## Worked example

Input: capacity=3; before LRU→MRU [1,2,3]; put(4)

Output: after [2,3,4], evict 1

## Visual specification and review

Before [1,2,3] and after [2,3,4] are shown in three slots; the arriving 4 is inserted and the least-recently-used 1 drops into the eviction bin. The distinct parent and expanded images were inspected at full size against the published example.
