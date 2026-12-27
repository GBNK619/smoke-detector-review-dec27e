# Smoke Detector Restaurant Review

Slug: `u-bryanphan-smoke-detector-restaurant-review-39152b5f`

Summary: A kitchen smoke detector files a scathing one-line review after screaming at charred garlic bread, awarding 2 stars because smoke was the most seasoned thing leaving the kitchen.

## Gate

- Exactly one line.
- Maximum 180 characters.
- Deterministic output: the same validated line is written on every run.

## Criteria

- Written by the kitchen smoke detector that went off, in first person.
- Reads as a restaurant review, with a star rating.
- Scathing critique with a fast laugh.
- Recognisable kitchen image and concrete detail: charred garlic bread, the chef, and smoke leaving the kitchen.

## Final line

I screamed at the charred garlic bread before the chef did — 2 stars: smoke was the most seasoned thing leaving that kitchen.

Character count: 125/180.

## Why it works

The detector is both alarm and critic: it "screamed" before the chef reacted, so the joke lands immediately. The 2-star rating makes the review format unmistakable, while calling smoke "the most seasoned thing" turns a kitchen failure into a precise, damning compliment.

## Usage

Run `main.ts` with a TypeScript-capable runtime (for example, `bun run main.ts`). It validates the line, then writes it to `entry.txt` inside `MAKEFUN_OUTPUT_DIR`, defaulting to `/output` when that environment variable is not set.

Validated locally before submission.
