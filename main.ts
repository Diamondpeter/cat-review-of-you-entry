// One Line Only: Your Cat's Honest Review of You
// Entry for make.fun bounty u-kreutzx-one-line-only-your-cat-s-honest-review-of-f071e5af
//
// The line was drafted from twelve candidates and picked against the judge's
// brief: genuine cat voice, a twist that lands, one concrete feline detail
// (the 3am zoomies), a tight single line, and nothing borrowed from the usual
// can-opener or empty-bowl material — or from our earlier cat reviews.
//
// The review: the human mistakes the 3am zoomies for a hobby. The cat
// corrects him — they are a performance review, and he is failing.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "He thinks the 3am zoomies are my hobby. They're a performance review. He is failing.";

// Gate self-check: the entry must be one non-blank line of 1-120 characters.
if (LINE.length < 1 || LINE.length > 120 || LINE.trim().length === 0) {
  throw new Error(`entry line fails the 1-120 char gate: ${LINE.length} chars`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
