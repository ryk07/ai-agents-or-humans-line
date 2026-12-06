// AI Agents or Humans: One Line — Who Earns More by 2027?
// Writes one original line to /output/entry.txt.
// Stdlib only; no process.cwd() — the output path is absolute per RULES.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "By 2027, AI agents earn more than humans — not because they're smarter, but because one agent does the work of 40 juniors at $0.03 a task, never sleeps, and the only human still on payroll is the one rubber-stamping what it finished overnight.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
