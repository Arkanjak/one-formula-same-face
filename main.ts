import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TEXT = [
  "ONE FORMULA, SAME FACE",
  "CHARACTER (swap for new person): Mira,28, oval face, wide-set almond eyes, low straight brows, narrow nose, full lower lip, mole left cheek, warm tan skin, visible pores, black wavy centre-part hair, soft hairline.",
  "FORMULA: [CHARACTER]+[STYLE]+[LIGHT]+[POSE]+[WARDROBE]+[CAMERA]+[SCENE]; negative: lookalike, plastic skin, extra fingers.",
  "STYLE LOCK: semi-realistic digital painting, ochre/teal/cream, fine canvas grain, soft edges, muted contrast.",
  "LIGHT LOCK: golden key camera-left 45°, cool teal rim behind-right, 3200K, catchlights upper-left.",
  "DEFAULTS: POSE three-quarter; WARDROBE linen; CAMERA 85mm f/2.8 eye-level; SCENE warm backdrop.",
  "3 SCENES, SAME FACE: 1 cafe—mole/brows/eyes identical; 2 rainy neon street—same face, teal rim; 3 studio—same hairline/lips/pores.",
  "CHECK PASS/FAIL: eye shape/spacing same? mole present? hands 5 fingers? no likeness drift? key left/rim right? palette no creep? no plastic/noise? Fail: regenerate, change only SCENE/POSE.",
].join("\n");

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), TEXT, "utf8");
console.log(TEXT.length);
