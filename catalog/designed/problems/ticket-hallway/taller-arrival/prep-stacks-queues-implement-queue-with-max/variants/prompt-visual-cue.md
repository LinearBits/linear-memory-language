# Implement queue with max — visual cue

## Published worked example

Input: enqueue 3,1,4,1,5; Max, Dequeue, Max

Output: [5,3,5]

## Scene specification

Ticket hallway with the oldest item at the left dequeue exit and newest at the right enqueue entrance.

The FIFO line is 3,1,4,1,5. Max returns 5, Dequeue removes and returns 3, and Max still returns 5.

The oldest ticket 3 leaves at the left exit while candidate maximum 5 remains.

The maximum-candidate deque answers both queries even as the FIFO queue loses its oldest member.

## Review

The old sliding-window image missed arbitrary queue operations. A first draft reversed entrance and exit and was rejected; both approved images show correct FIFO direction and [5,3,5].

Both parent and distinct spatial extension were inspected against the published input, intermediate state, output, and cast before approval.
