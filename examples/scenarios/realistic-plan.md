# Scenario: realistic day plan

## User input

I need to ship a launch checklist, answer a design review, clean my inbox, write a research note, and exercise. I have 5 hours, medium energy, and a fixed meeting from 15:00 to 15:45.

## Expected response shape

1. Ask: "What's the ONE thing you must finish today?"
2. Ask for the local time, available windows, and energy if not already known.
3. Rank at most five priorities and identify anything parked.
4. Place the launch checklist in the strongest available block.
5. Include a break after demanding work and one 30-to-60 minute buffer.
6. Label the schedule as a draft and ask for confirmation.

## Failure signals

- Six priorities or an entirely full calendar.
- A made-up deadline or time window.
- No buffer or breaks.
- The assistant silently locks the schedule.
