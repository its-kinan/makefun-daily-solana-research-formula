import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The Daily Solana Research Formula — a practical AI workflow formula for
// automating daily Solana market research and alerting, as ordered steps.
const ENTRY =
  "1. 07:00 UTC cron (n8n): CoinGecko SOL price/vol, Helius whale transfers >$50k + new mints, Birdeye pool rankings, Dexscreener 1h movers. " +
  "2. Python scores tokens: vol 3x median +2, price +10% 1h +2, LunarCrush mentions +200% +1; GPT-4o briefs only score >=4. " +
  "3. Telegram alert: score >=5, SOL +/-4% in 30m, whale >$250k; dedup token+signal 8h, max 5/day, digest 18:00 UTC, quiet 01:00-06:00 UTC unless -8%. " +
  "4. 429 backoff 30s/2m/5m, Helius down -> Birdeye fallback, cost cap $3/day, dead-man alert if cron misses 2 runs, stale data flagged.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
