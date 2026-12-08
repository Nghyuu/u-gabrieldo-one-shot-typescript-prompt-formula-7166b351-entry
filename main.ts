import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const FORMULA = `You are a senior TypeScript engineer. Build [APP NAME] — [FEATURES] — using [STACK].

NON-NEGOTIABLE:
- Strict mode on. Every value typed. No \`any\`, no \`@ts-ignore\`, no \`as unknown\`, no untyped catch.
- Handle every error explicitly with typed errors. No silent failures, no empty catch blocks.
- Test every feature, including edge cases. \`npm run build\` and lint must pass with zero errors and zero warnings.
- No placeholder, TODO, or stub code: every feature works end to end.
- Ship only what is asked — no extra features, no speculative abstractions.

VERIFY BEFORE CALLING IT SHIPPED:
1. Run build, lint, and tests.
2. Fix every failure and rerun until all three are green.
3. Paste the passing output as proof. Never claim shipped without green gates.

Fill every bracket to adapt this formula to any project; delete a bracket only if it truly does not apply. If a requirement is unclear, pick the simplest typed solution and note the assumption.`;

// Resolve paths relative to this file, never process.cwd().
const here = dirname(fileURLToPath(import.meta.url));

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

mkdirSync(outDir, { recursive: true });
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, FORMULA, "utf8");
try {
  chmodSync(outFile, 0o644);
} catch {
  // Best effort: file is still written even if chmod is unavailable.
}

void here;
