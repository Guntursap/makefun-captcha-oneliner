import { writeFileSync, mkdirSync } from "node:fs";

// Funniest CAPTCHA one-liner. Gate: 1-200 chars, UTF-8.
// The machine's own voice: suspicion, then a grudging half-trust.
const ENTRY =
  "Select all traffic lights. The one you picked is a streetlamp in a costume — nice try, robot. Most humans fall for it too, which is exactly why I now trust you 4% less.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
try {
  mkdirSync(outDir, { recursive: true });
} catch {}
const text = ENTRY.endsWith("\n") ? ENTRY : ENTRY + "\n";
writeFileSync(`${outDir}/entry.txt`, text, "utf8");
process.stdout.write(text);
