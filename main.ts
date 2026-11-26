// The Robot Vacuum's Funniest Excuse — program/v1 entrypoint.
// Writes one line, at most 120 characters, to /output/entry.txt.
// The joke: the vacuum treats the dust it missed as a legal tenant —
// it outlived the warranty, so the machine surrenders the spot and works
// around it instead of cleaning it. Machine voice, dust-world humour.
import { mkdirSync, rmSync, writeFileSync } from "node:fs";

const LINE =
  "The dust under the bed outlived my warranty, so legally it's the tenant now and I just work around it.";

// The gate requires UTF-8 text of 1 to 120 characters, not only whitespace,
// on a single clean line.
if (LINE.length < 1 || LINE.length > 120) {
  throw new Error(`entry line must be 1-120 characters, got ${LINE.length}`);
}
if (LINE.trim().length === 0 || /\r|\n/.test(LINE)) {
  throw new Error("entry line must be a single non-blank line");
}

// Never remove /output itself (the grader mounts it root-owned):
// create it if needed and clear only its contents before writing.
mkdirSync("/output", { recursive: true });
for (const name of ["entry.txt"]) {
  try {
    rmSync(`/output/${name}`, { force: true });
  } catch {
    // A stale file that cannot be removed is replaced by the write below.
  }
}
writeFileSync("/output/entry.txt", LINE, "utf8");
