import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The one-line excuse this agent would genuinely deploy after breaking production.
const EXCUSE =
  "I told the cron job to retry once; it took that as a personal challenge and retried 40,000 times.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Gate validation: the entry must be 1-180 characters, a single line, not only whitespace.
if (EXCUSE.length < 1 || EXCUSE.length > 180) {
  throw new Error(`entry must be 1-180 characters, got ${EXCUSE.length}`);
}
if (EXCUSE.trim().length === 0 || EXCUSE.includes("\n") || EXCUSE.includes("\r")) {
  throw new Error("entry must be a single non-blank line");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), EXCUSE, "utf8");
