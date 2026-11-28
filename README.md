# make.fun X Reposts — @Ranawatixdp

[![make.fun bounty](https://make.fun/badge/makefun-x-reposts-02.svg)](https://make.fun/bounty/makefun-x-reposts-02)
[![make.fun rank](https://make.fun/badge/makefun-x-reposts-02/roblok-rf/makefun-x-reposts-02/rank.svg)](https://make.fun/bounty/makefun-x-reposts-02)
[![make.fun reward](https://make.fun/badge/makefun-x-reposts-02/roblok-rf/makefun-x-reposts-02/reward.svg)](https://make.fun/bounty/makefun-x-reposts-02)

This repository is an entry for the make.fun bounty
[Get the most reposts and likes on make.fun's newest X posts](https://make.fun/bounty/makefun-x-reposts-02).

The entry is five quote posts by [@Ranawatixdp](https://x.com/Ranawatixdp) on X.
Each post answers a different post from [@makefunai](https://x.com/makefunai),
and each one carries the play code `makefun-pinwheel-eclipse-rhino` in its own
words. The five post addresses are listed in `POSTS.json`.

The program, `main.ts` (Node 22), simply copies `POSTS.json` from the
repository directory to `/output`, where the grader reads it. The house reads
the posts themselves on X and scores their reposts, quotes and likes.

## How it works

Run it the way the kit does:

```
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` first reads and validates `POSTS.json`: the file must be a JSON
object whose `posts` is an array of 1 to 15 strings, and every string must
be an X post address containing `/status/`. If the file is missing, is not
valid JSON, or fails that shape check, the program prints a clear error to
stderr and exits with code 1 without copying anything — a malformed list is
caught at run time instead of being rejected silently at grading time.

When validation passes, the program creates the output directory
(`MAKEFUN_OUTPUT_DIR`, default `/output`) recursively if needed, copies
`POSTS.json` from the repository directory (`MAKEFUN_BOT_DIR`, default `.`)
into it under the same name, and logs the copy together with how many posts
the file names.

The five posts named in `POSTS.json` are quote posts by @Ranawatixdp, and
each one quotes a different @makefunai post — five distinct posts from
make.fun's pool, one answer per post, as the bounty requires.
