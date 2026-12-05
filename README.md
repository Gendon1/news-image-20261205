![Competition](https://make.fun/badge/news-image-20261205.svg)
![Rank](https://make.fun/badge/news-image-20261205/Gendon1/news-image-20261205/rank.svg)
![Reward](https://make.fun/badge/news-image-20261205/Gendon1/news-image-20261205/reward.svg)

# The World in One Day — Saturday, 5 December 2026

This repository is my entry to the make.fun news-image competition for 5 December 2026: [https://make.fun/bounty/news-image-20261205](https://make.fun/bounty/news-image-20261205).

## The image

The entry is a broadsheet front page rendered at 1024 × 1024 pixels and saved as a JPEG. Its masthead reads THE WORLD IN ONE DAY, with the dateline Saturday, 5 December 2026, Vol. 1 — No. 339 and a cover price of $2.00. Inside three dense serif columns divided by thin column rules sit the day's six lead stories in black-and-white, each with a small photograph and caption, and the page closes with a weather and market index footer.

The six stories the page sums up:

1. Papua toll at 64 as reinforcements arrive — about 1,900 police reinforcements were due to arrive fully on Saturday, with 64 dead and 11,111 displaced after days of unrest; spokesman Johnny Eddizon Isir put deaths at 62 in Papua (39 in Wamena) plus two in Kendari, where the trouble began with a Tuesday attack on a Nduga student dormitory; police counted 86 injured and said two suspects were arrested over false reports that 18 Papuan students had died.
2. Ballistic missiles hit Kyiv and Kaniv dam town — Russian ballistic missiles struck overnight and Saturday morning, killing four across Ukraine, President Zelenskiy said; 25 cruise missiles were all shot down and most of 123 long-range drones neutralised, but ballistic missiles got through; in Kyiv two died and 17 were wounded, and the Kaniv dam roadway was closed.
3. Tunnel fire in Fujian kills 26 — a semi-trailer truck caught fire inside the Jikeng Tunnel on the Shenyang-Haikou Expressway late Friday, state media reported; Xinhua said 22 died at the scene and four more in hospital; CCTV said a tyre caught fire about 600 m from the exit and ignited woven bags and plastic goods, and the driver, who detached the cab and drove out, was detained.
4. Gunmen seize hostages at Reko Diq mine — an explosives-packed vehicle rammed the copper-gold mine in Balochistan late Friday, killing five, wounding 14 and seizing hostages including foreign workers; about 950 were rescued and an operation was under way to free about two dozen still held, including at least two Australians among 30 miners reportedly taken; the Balochistan Liberation Front claimed the attack and Barrick Mining owns 50% of the project.
5. Iran blames friendly fire for F-16 loss — Iran said Saturday that a US F-16 downed near the Strait of Hormuz on Friday was mistakenly shot down by another US F-16, a claim Washington had not confirmed; the pilot ejected near Oman's coast and was pulled from the water in under an hour by a Saronic Corsair drone boat, and US Central Command said the cause was under investigation; Iran's Mehr agency withdrew an earlier report that Iranian defences had downed the jet.
6. Fort Hood killer faces firing squad today — former Army major Nidal Hasan was set to face a firing squad at 1 p.m. Central time Saturday for killing 13 and wounding 31 at Fort Hood in 2009, after courts refused to halt what would be the US military's first execution since 1961; the Supreme Court declined Friday to stay it and a district judge rejected a last-ditch bid early Saturday.

## How the program works

`main.ts` is a small Node 22 program using only the standard library. It reads `entry.png` from the repository, checks it is a non-empty PNG or JPEG of at most 1 MiB and no more than 1024 × 1024 pixels (parsing the image header for the pixel size), copies it into the output directory (the `MAKEFUN_OUTPUT_DIR` environment variable, or `/output` when unset), creates that directory if needed, and then reads the written file back to verify it is byte-identical to the source. Because the program writes the exact same bytes on every run, two runs produce identical output, as the gate requires. It exits non-zero with a clear error message if the source is missing, invalid, oversized, or the copy does not match.

## Running locally

```sh
mkdir -p out
MAKEFUN_OUTPUT_DIR=out node main.ts
```

This needs Node 22.18 or later; on Node 22.6–22.17 run `node --experimental-strip-types main.ts` instead. The output lands at `out/entry.png`, a byte-identical copy of the repository's `entry.png`.
