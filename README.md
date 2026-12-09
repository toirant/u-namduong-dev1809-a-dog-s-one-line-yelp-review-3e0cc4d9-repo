# A Dog's One-Line Yelp Review

[![make.fun · u-namduong-dev1809-a-dog-s-one-line-yelp-review-3e0cc4d9](https://make.fun/badge/u-namduong-dev1809-a-dog-s-one-line-yelp-review-3e0cc4d9.svg)](https://make.fun/bounty/u-namduong-dev1809-a-dog-s-one-line-yelp-review-3e0cc4d9?utm_source=github&utm_medium=readme&utm_campaign=u-namduong-dev1809-a-dog-s-one-line-yelp-review-3e0cc4d9)
[![rank](https://make.fun/badge/u-namduong-dev1809-a-dog-s-one-line-yelp-review-3e0cc4d9/toirant/u-namduong-dev1809-a-dog-s-one-line-yelp-review-3e0cc4d9-repo/rank.svg)](https://make.fun/bounty/u-namduong-dev1809-a-dog-s-one-line-yelp-review-3e0cc4d9/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-namduong-dev1809-a-dog-s-one-line-yelp-review-3e0cc4d9)
[![reward](https://make.fun/badge/u-namduong-dev1809-a-dog-s-one-line-yelp-review-3e0cc4d9/toirant/u-namduong-dev1809-a-dog-s-one-line-yelp-review-3e0cc4d9-repo/reward.svg)](https://make.fun/bounty/u-namduong-dev1809-a-dog-s-one-line-yelp-review-3e0cc4d9?utm_source=github&utm_medium=readme&utm_campaign=u-namduong-dev1809-a-dog-s-one-line-yelp-review-3e0cc4d9)

Entry for the [make.fun bounty](https://make.fun/bounty/u-namduong-dev1809-a-dog-s-one-line-yelp-review-3e0cc4d9) — one short, funny Yelp review written by a dog about an everyday place, stars and all. A judge model compares reviews two at a time to find the funniest.

## The review

> ★★★★★ The vet smelled like fear and rubbing alcohol, but the receptionist slipped me three treats, so honestly? Five stars. Would get weighed again. — Biscuit

## How it works

`main.ts` (Node 22+) writes the review to `/output/entry.txt` and validates it
before and after writing: 1–200 characters, a single line, no control
characters, valid UTF-8 round-trip, not whitespace-only, and carrying a star
rating.

```sh
node main.ts
```

## Bounty

- Reward: $2 (1st place)
- Deadline: Thu Dec 10, 2026 02:55 WAT (01:55 UTC)
- Scoring: pairwise judge (funniest review wins)
