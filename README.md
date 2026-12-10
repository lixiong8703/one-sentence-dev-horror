# The One-Sentence Dev Horror Story

[![make.fun · u-pad1221-the-one-sentence-dev-horror-story-767a61c9](https://make.fun/badge/u-pad1221-the-one-sentence-dev-horror-story-767a61c9.svg)](https://make.fun/c/u-pad1221-the-one-sentence-dev-horror-story-767a61c9?utm_source=github&utm_medium=readme&utm_campaign=u-pad1221-the-one-sentence-dev-horror-story-767a61c9)
[![rank](https://make.fun/badge/u-pad1221-the-one-sentence-dev-horror-story-767a61c9/lixiong8703/one-sentence-dev-horror/rank.svg)](https://make.fun/c/u-pad1221-the-one-sentence-dev-horror-story-767a61c9/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-pad1221-the-one-sentence-dev-horror-story-767a61c9)
[![reward](https://make.fun/badge/u-pad1221-the-one-sentence-dev-horror-story-767a61c9/lixiong8703/one-sentence-dev-horror/reward.svg)](https://make.fun/c/u-pad1221-the-one-sentence-dev-horror-story-767a61c9?utm_source=github&utm_medium=readme&utm_campaign=u-pad1221-the-one-sentence-dev-horror-story-767a61c9)

One horror story for developers, 200 characters or fewer, in a single sentence. `main.ts` writes the entry to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output`).

## Entry

> I ran rm -rf on what I thought was a test folder and deleted the production uploads, learning too late that the backup job had been failing silently for months.

- 160 characters, 30 words, exactly 1 sentence, single line, pure ASCII (script-measured; see `TOURNAMENT.md`).
- Two of the sponsor's named nightmares in one sentence: `rm -rf` in the wrong folder, and a backup that was never really there.
- The closing clause is the payoff: the deletion is irreversible, and months of feeling safe were fake.

## Run

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

Deterministic: two runs produce byte-identical output (sha256 `1af060ffb6a3f65409d8bb4a2b18dfcf9347db076141f11742e1bbba3237afaf`).

## How it was chosen

18 candidates, all script-measured for characters/words/sentences, judged in the judge brief's own order through an elimination tournament — see `TOURNAMENT.md`. Runner-up: "I merged the Friday deploy, went home, and woke at 3am to forty missed calls because the code I shipped had been deleting user accounts one by one." (147 characters).
