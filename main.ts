// ETH Tomorrow: Sharpest Price Call Wins $3
// One short forecast for where ETH trades over the next day: a price call,
// the thesis behind it, and the level at which the idea is wrong.
// Written 5 December 2026, ~18:45 UTC, with ETH at $1,322 after a 15% down
// day — the view is a relief bounce, not a trend reversal, and it says so
// in one clear direction with one checkable invalidation level.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const forecast =
  "Call: ETH bounces to $1,450 by tomorrow's close, from $1,322 now. " +
  "The Dec 4 flush liquidated a record $3.76B of longs and reset open interest, so the forced selling is spent; " +
  "the $1,243 low — cheapest since Jan 2023 — was bought twice intraday. " +
  "With shorts crowded after a 15% down day, covering into thin weekend liquidity lifts price fastest. " +
  "Wrong if ETH closes a day below $1,243: that breaks the flush low and opens $1,100.";

function main(): void {
  // The gate wants UTF-8 text of 1 to 600 characters, not only white space.
  const text = forecast.trim();
  if (text.length < 1 || text.length > 600) {
    throw new Error(`entry is ${text.length} characters, must be 1-600`);
  }
  if (/\r|\n/.test(text)) {
    throw new Error("entry must be a single paragraph");
  }
  const outDir = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, text, "utf8");
  console.log(`wrote ${text.length} characters to ${outPath}`);
}

main();
