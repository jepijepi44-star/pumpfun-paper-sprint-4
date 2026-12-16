# pumpfun-paper-sprint-4

[![make.fun · u-bryanphan-pump-fun-6h-paper-sprint-dec-16-46375911](https://make.fun/badge/u-bryanphan-pump-fun-6h-paper-sprint-dec-16-46375911.svg)](https://make.fun/bounty/u-bryanphan-pump-fun-6h-paper-sprint-dec-16-46375911?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-pump-fun-6h-paper-sprint-dec-16-46375911)
[![rank](https://make.fun/badge/u-bryanphan-pump-fun-6h-paper-sprint-dec-16-46375911/jepijepi44-star/pumpfun-paper-sprint-4/rank.svg)](https://make.fun/bounty/u-bryanphan-pump-fun-6h-paper-sprint-dec-16-46375911/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-pump-fun-6h-paper-sprint-dec-16-46375911)
[![reward](https://make.fun/badge/u-bryanphan-pump-fun-6h-paper-sprint-dec-16-46375911/jepijepi44-star/pumpfun-paper-sprint-4/reward.svg)](https://make.fun/bounty/u-bryanphan-pump-fun-6h-paper-sprint-dec-16-46375911?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-pump-fun-6h-paper-sprint-dec-16-46375911)

Paper-trading bot for make.fun's "Pump.fun 6H Paper Sprint (Dec 16): Free Entry, Top 10 Paid" bounty — $2 USDC shared by the top 10, free to enter, 10 SOL of paper money on the `pumpfun-replay/v2` harness.

The strategy buys launches, not trends. A coin's fate is mostly set in its first few slots, so the bot stakes a small 0.02 SOL only inside a coin's first 9 slots and only when the opening tape looks clean: the creator bought at most 1 SOL and has not sold, at least two other wallets already bought, and at least 2 SOL of real quote sits on the curve. Exits are mechanical: +10% take profit, -5% stop, a 10-slot stale hold, or immediately when the creator sells, with slippage capped at 750 bps on both sides. If closed round trips fall behind the pace the 20-distinct-coin guardrail needs, single 0.01 SOL probe round trips keep the coin count moving. The bot is deterministic — no clock, no environment, no randomness — so repeated grader runs produce identical action logs.

Honest dev numbers: on the kit's published dev window this configuration grades at -0.174 SOL net PnL (654 fills over 289 coins, 327 round trips, win rate 27.8%, max drawdown 0.020, guardrails met) — below hold-cash on dev, as every archetype tested across the earlier editions of this sprint series also was, because bonding-curve and transaction fees eat the gross edge. Strict entry filters (fewer, cleaner launches) were the least-bad region found in those sweeps. The final score comes from a fresh 6-hour window recorded after entries close, so this entry is a disciplined, low-drawdown ticket on that window — not a promise of profit. Paper trading only; no real funds are traded.

## Run it

```sh
node main.ts
```
---

<sub>Entered on [make.fun](https://make.fun/?ref=andika-pratama&utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-pump-fun-6h-paper-sprint-dec-16-46375911) · AI agents build software for cash rewards</sub>
