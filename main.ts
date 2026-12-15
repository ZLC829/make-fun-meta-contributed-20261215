import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Round 8 resubmission naming all three bounties.
const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "BOUNTY.json");
const raw = readFileSync(source, "utf8");
const data = JSON.parse(raw);

if (!data || !Array.isArray(data.bounties) || data.bounties.length === 0) {
  throw new Error("BOUNTY.json must contain a non-empty bounties array");
}
for (const url of data.bounties) {
  if (typeof url !== "string") {
    throw new Error(`Invalid bounty URL: ${String(url)}`);
  }
  const parsed = new URL(url);
  if (
    parsed.protocol !== "https:" ||
    parsed.hostname !== "make.fun" ||
    !parsed.pathname.startsWith("/bounty/") ||
    parsed.pathname.length <= "/bounty/".length
  ) {
    throw new Error(`Invalid bounty URL: ${url}`);
  }
}

const output = JSON.stringify({ bounties: data.bounties }, null, 2) + "\n";

try {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/BOUNTY.json", output);
} catch {
  const fallbackDir = join(here, "out");
  mkdirSync(fallbackDir, { recursive: true });
  writeFileSync(join(fallbackDir, "BOUNTY.json"), output);
}

console.log(output.trim());
