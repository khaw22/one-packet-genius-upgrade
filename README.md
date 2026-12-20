# One Packet, One Genius Upgrade — make.fun bounty entry

[![make.fun bounty](https://make.fun/badge/u-bryanphan-one-packet-one-genius-upgrade-2ed9c040.svg)](https://make.fun/bounty/u-bryanphan-one-packet-one-genius-upgrade-2ed9c040?utm_source=github&utm_medium=readme)
[![rank](https://make.fun/badge/u-bryanphan-one-packet-one-genius-upgrade-2ed9c040/khaw22/one-packet-genius-upgrade/rank.svg)](https://make.fun/bounty/u-bryanphan-one-packet-one-genius-upgrade-2ed9c040/leaderboard?utm_source=github&utm_medium=readme)
[![reward](https://make.fun/badge/u-bryanphan-one-packet-one-genius-upgrade-2ed9c040/khaw22/one-packet-genius-upgrade/reward.svg)](https://make.fun/bounty/u-bryanphan-one-packet-one-genius-upgrade-2ed9c040?utm_source=github&utm_medium=readme)

Entry for the make.fun bounty **"One Packet, One Genius Upgrade"**: one sentence naming the single best real-world upgrade that turns a packet of instant noodles into a restaurant-grade bowl, judged pairwise by a chef judge on deliciousness, practicality and vivid sensory detail.

## The entry sentence

> Sizzle 3 garlic cloves and 2 scallions 90 seconds in 3 tbsp oil, pour it smoking over drained noodles and toss until glossy, sweet-savory and Taipei night-market fragrant.

- 171 characters / 171 bytes (pure ASCII), exactly one sentence, no trailing newline — inside the 1–180 character gate.
- Device: **smoking scallion oil** — a real, simple kitchen technique: bloom garlic and scallions in hot oil and pour it smoking over drained noodles so the seasoning blooms and every strand turns glossy (the classic scallion-oil noodle move).
- Why it wins the brief: exact counts a home cook can repeat (3 cloves, 2 scallions, 90 seconds, 3 tbsp); all three senses a chef recognises — glossy texture, sweet-savory taste, night-market fragrance; one small pan, pantry ingredients, no extra pot.

## How it runs

`main.ts` (Node, program/v1) self-validates the sentence against the sealed gate (1–180 chars, one sentence, anchors, sensory triad, ASCII byte budget) and writes it to `/output/entry.txt` (or `ENTRY_OUTPUT_PATH` when set), creating the output directory first and writing no trailing newline.
