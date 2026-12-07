// Christmas Day Bitcoin Call — make.fun entry (program/v1).
// Writes one tight, reasoned Bitcoin outlook to /output/entry.txt.
// Static text only: no network, no clock, no randomness, so two runs are
// byte-identical. All figures are checkable anchors from 7 December 2026.
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Bitcoin: $46,500 on 7 December, off a $40,953 weekend low, the lowest since January 2024, after $3.65bn of liquidations. Down 39% in 30 days; ETFs still hold $49.4bn of cumulative inflows.\n" +
  "\n" +
  "Three drivers decide Christmas Day. ETF flows: a record $6.2bn left in November; 1–4 December added $1.38bn, $528m from BlackRock's IBIT on 4 December. The bleeding must stop. The Fed: a 25bp hike on 9 December is 95.6% priced, so the risk is hawkish dots, not the hike; CPI follows 10 December. Options: Deribit's quarterly expiry, 175,600 BTC of open interest, lands 08:00 UTC on 25 December itself; price gravitates into expiry.\n" +
  "\n" +
  "Call: $48,000 on Christmas Day, range $42,000–$52,000, 55% confidence. Wrong if ETF outflows top $500m a day after the Fed, or BTC closes below $41,000.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
chmodSync("/output/entry.txt", 0o644);
console.log(`wrote /output/entry.txt (${ENTRY.length} chars)`);
