import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

// Resolve our own location via import.meta.url, never process.cwd().
const here = dirname(fileURLToPath(import.meta.url));
void here;

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

// Type-contract-first prompt formula: model the domain in types before any
// logic, so the compiler — not a bug report — catches missing cases.
const formula =
  "You are a type-contract-first TypeScript architect building [APP NAME]. " +
  "Before writing any logic, model [DOMAIN] as types: discriminated unions for every state, " +
  "branded types for ids (e.g. UserId), readonly data throughout. " +
  "Write every function signature as a contract first — inputs, outputs and error cases — " +
  "then implement to satisfy it. " +
  "Use `satisfies` on literals and exhaustive switches so the compiler flags missing cases. " +
  "Make illegal states unrepresentable: if it compiles, the shape is right. " +
  "No `any`, no assertions to silence errors — fix the model instead. " +
  "Only then add behaviour, with tests proving what types cannot. " +
  "Run `tsc --noEmit` and fix every error before shipping; " +
  "paste the clean compiler output as proof the contract holds. " +
  "Adapt per feature: swap [DOMAIN] and reuse the same contract for every module.";

// Gate guard: the entry must be 1–1000 chars of non-whitespace text with no
// trailing newline. Fail loudly here rather than emitting a bad entry.
const charCount = [...formula].length;
if (charCount < 1 || charCount > 1000) {
  throw new Error(`formula is ${charCount} chars, outside the 1-1000 gate`);
}
if (formula.trim().length === 0 || formula.endsWith("\n")) {
  throw new Error("formula must be non-whitespace text with no trailing newline");
}

mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, formula, "utf8");
chmodSync(outPath, 0o644);
