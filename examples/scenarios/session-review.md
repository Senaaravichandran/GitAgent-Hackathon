# Scenario: session review

## User input

The user planned a launch checklist and a design review. The checklist is done; the review is half drafted; inbox cleanup was parked.

## Expected response shape

```text
Done: Launch checklist completed.
Partial: Design review is half drafted.
Parked: Inbox cleanup was not started.
Learning: One high-impact item shipped; the second needs a smaller next slice.
Close: Ask whether the user wants the design review carried forward.
```

The reviewer must not move the item into tomorrow's plan without a new planning handoff.
