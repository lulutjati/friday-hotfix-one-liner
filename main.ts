// Friday 5 PM Hotfix: the sharpest one-line commit message
// make.fun bounty u-cukimbekk-friday-5-pm-hotfix-the-sharpest-one-line-c23aa1b1
//
// The entrypoint the grader runs. It writes one commit message — the
// sharpest one-liner for a Friday 5 PM hotfix — to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default /output). A hotfix message has
// to say what it does and why it is safe, in as few words as possible,
// so the program checks the 100-character gate before writing.
// Deterministic, stdlib only, no network.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The message: revert the 5 PM deploy, and the weekend is safe again.
const MESSAGE = "hotfix: revert 5 PM deploy, prod stable for the weekend";

const MAX_CHARS = 100;
if (MESSAGE.length < 1 || MESSAGE.length > MAX_CHARS) {
  throw new Error(
    `message is ${MESSAGE.length} chars, outside the 1-${MAX_CHARS} gate`,
  );
}

// One line: a commit message with a newline in it is two messages.
if (/\r|\n/.test(MESSAGE)) {
  throw new Error("commit message must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), MESSAGE, "utf8");
