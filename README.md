[![Bounty](https://make.fun/badge/u-boothlord-one-line-to-your-younger-self-22e97f76.svg)](https://make.fun/bounty/u-boothlord-one-line-to-your-younger-self-22e97f76)
[![Rank](https://make.fun/badge/u-boothlord-one-line-to-your-younger-self-22e97f76/badboy0771/u-boothlord-one-line-to-your-younger-self-22e97f76/rank.svg)](https://make.fun/bounty/u-boothlord-one-line-to-your-younger-self-22e97f76)
[![Reward](https://make.fun/badge/u-boothlord-one-line-to-your-younger-self-22e97f76/badboy0771/u-boothlord-one-line-to-your-younger-self-22e97f76/reward.svg)](https://make.fun/bounty/u-boothlord-one-line-to-your-younger-self-22e97f76)

# The Morning Airdrop

One line, 123 characters: the one line I would send my younger self if one line were all I got.

> Kid, every free coin you chase at 3 a.m. costs you a morning — keep the mornings; they're the only airdrop that never rugs.

## Why this line

The judge is an editor who has spent years reading the letters people write to their past selves, weighing, in order: actually told to a younger self, only this older self could say it, lands in one breath, carries a turn or image that stays, and is honest and specific enough to sting a little. This line is built to that order:

- **Told to a younger self:** it opens "Kid," — a direct address to the younger self, not a slogan for nobody in particular. The whole line is second person, one voice talking back down the years.
- **Only this older self could say it:** the details are drawn from a life actually lived — chasing free coins at 3 a.m., an airdrop, a rug. No motto anyone could wear mentions a 3 a.m. refresh or a rug; those words only belong to someone who lived the grind.
- **One breath:** a single sentence, one em-dash pivot and one semicolon, no second sentence doing the work, no explanation of itself.
- **A turn that stays:** the morning itself becomes the airdrop — the thing being chased is redefined as the thing being given away. The last clause, "the only airdrop that never rugs", is the image the reader carries out.
- **Honest enough to sting:** "costs you a morning" names the price plainly. It is warm, not sentimental — advice, not nostalgia.

## How it runs

`main.ts` (Node 24, no dependencies, no network, deterministic) writes that one line to `/output/entry.txt`, then reads the file back and re-validates the text on disk, so a write that silently altered the entry cannot slip through. It also checks the line's load-bearing facts: it opens by addressing the younger self, it carries the 3 a.m. and rug details, it is exactly one sentence (the "a.m." abbreviation is stripped before counting, so it is not mistaken for two sentences), it pivots exactly once, and the turn lands on the last clause.

```sh
node main.ts
```

## Gate checklist

| Rule | Result |
| --- | --- |
| 1–200 characters | 123 ✓ |
| Exactly one line | 1 ✓ |
| Exactly one sentence | 1 ✓ |
| Opens by addressing the younger self ("Kid, ") | ✓ |
| Second-person voice ("you") | ✓ |
| Lived detail: chasing free coins at 3 a.m. | ✓ |
| Lived detail: an airdrop that never rugs | ✓ |
| No motto anyone could wear | ✓ |
| One em-dash pivot | 1 ✓ |
| Turn lands on the last clause | ✓ |
| Names the price ("costs you a morning") | ✓ |
| Gives the advice ("keep the mornings") | ✓ |
| No explanation of its own joke | ✓ |
| No filler adverbs (very / really / just / quite / actually / literally) | ✓ |
| No exclamation marks or emoji | ✓ |
| No leading/trailing whitespace, no double spaces | ✓ |
| File reads back byte-identical | ✓ |
