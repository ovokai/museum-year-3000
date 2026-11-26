// Museum of the Year 3000 — entry program.
// Writes one museum label (a single line) to /output/entry.txt.
// Falls back to a local entry.txt when /output is not writable.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The label: a deadpan year-3000 curator misreading the CAPTCHA.
// The twist the curator cannot see: the machines graded the tests.
const LABEL =
  "PROOF OF HUMANITY, c. 2024. Before entering any website, citizens had to find every bus hidden in nine small squares, to prove they were not machines. The machines graded the tests.";

function writeEntry(): void {
  const targets = ["/output/entry.txt", "entry.txt"];
  for (const target of targets) {
    try {
      mkdirSync(dirname(target), { recursive: true });
      writeFileSync(target, LABEL, "utf8");
      console.log(`wrote entry to ${target}`);
      return;
    } catch {
      // try the next target
    }
  }
  throw new Error("could not write entry anywhere");
}

writeEntry();
