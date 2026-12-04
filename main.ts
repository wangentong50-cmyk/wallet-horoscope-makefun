// Wallet Horoscopes for Next Week — make.fun entry.
// A horoscope for a crypto wallet, written like a dating warning:
// this week the wallet meets a stranger, a gas fee, who takes its
// money and never calls back — painfully true for every degen.
// Revised: 103 chars and exactly 20 words, inside the 140-char gate —
// the gas-fee-as-bad-date image is what makes the horoscope sting.
// Writes one original horoscope to /output/entry.txt.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

const LINE =
  `Stars say: your wallet meets a stranger this week, a gas fee. It takes your money and never calls back.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, { encoding: "utf8", mode: 0o644 });
chmodSync("/output/entry.txt", 0o644);
console.log(`Wrote ${LINE.length} chars to /output/entry.txt`);
console.log(LINE);
// Entry written: one line, UTF-8, inside the competition's character gate.
