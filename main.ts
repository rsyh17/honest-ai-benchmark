import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The honest benchmark: one line about how AI labs cherry-pick their charts,
// byte-identical on every run. Revised draft — it now names two tricks at
// once: the axis cropped at 97% so a 0.4-point squeaker towers over the
// field, and the three benchmarks the model lost quietly left off the slide.
const LINE =
  "Our model topped every chart at the launch — the axis started at 97%, so our 0.4-point lead towered, and the three benchmarks we lost never made the slide.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
