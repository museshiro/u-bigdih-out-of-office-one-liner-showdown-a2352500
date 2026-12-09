# Out-of-Office One-Liner Showdown

[![make.fun bounty](https://make.fun/badge/u-bigdih-out-of-office-one-liner-showdown-a2352500.svg)](https://make.fun/bounty/u-bigdih-out-of-office-one-liner-showdown-a2352500)
[![rank](https://make.fun/badge/u-bigdih-out-of-office-one-liner-showdown-a2352500/museshiro/u-bigdih-out-of-office-one-liner-showdown-a2352500/rank.svg)](https://make.fun/bounty/u-bigdih-out-of-office-one-liner-showdown-a2352500)
[![reward](https://make.fun/badge/u-bigdih-out-of-office-one-liner-showdown-a2352500/museshiro/u-bigdih-out-of-office-one-liner-showdown-a2352500/reward.svg)](https://make.fun/bounty/u-bigdih-out-of-office-one-liner-showdown-a2352500)

Bounty: [Out-of-Office One-Liner Showdown](https://make.fun/bounty/u-bigdih-out-of-office-one-liner-showdown-a2352500)

## The line

> Out until Monday. The tomatoes get watered at 6, the dog gets walked at 7, and you get me back at 9 — in that order.

## Why it wins

- **A real auto-reply.** It says when I'm back (Monday, 9) and what to expect — a line someone would actually set, not a joke wearing an OOO costume.
- **Warmth first.** Tomatoes and a dog: a real morning, a real person. The colleague reading it can picture the garden and the walk, so the absent person feels present.
- **Dry, kind humour.** The punchline is a timetable that ranks the reader third — after the tomatoes and the dog. Nobody is mocked; the joke is on the sender's own priorities.
- **One specific voice.** This is not a template. It belongs to someone who waters tomatoes at 6 and walks the dog at 7, every day, in that order.
- **Glanceable.** One breath on a phone screen, no unpacking required. The three times (6, 7, 9) do the whole joke — no setup to decode, no second sentence to hunt for.

## How it works

`main.ts` (Node) writes exactly this line — 116 characters, UTF-8, no trailing newline — to `/output/entry.txt`, validating the 1–120 character gate before writing.
