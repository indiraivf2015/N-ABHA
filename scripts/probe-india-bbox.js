// Compute the bounding box of the India SVG paths so we can calibrate
// a lat/lon → SVG projection. Run via: node scripts/probe-india-bbox.js
const fs = require("fs");
const svg = fs.readFileSync("node_modules/@svg-maps/india/india.svg", "utf8");
const vb = svg.match(/viewBox="([^"]+)"/)[1].split(/\s+/).map(Number);
console.log("viewBox:", vb);

const paths = [...svg.matchAll(/d="([^"]+)"/g)].map((m) => m[1]);

// Naive number extractor — picks up every signed decimal in the d attribute.
const numRe = /-?\d+(?:\.\d+)?/g;
let xMin = Infinity, xMax = -Infinity, yMin = Infinity, yMax = -Infinity;
let pairCount = 0;
for (const d of paths) {
  const matches = d.match(numRe);
  if (!matches) continue;
  const nums = matches.map(Number);
  for (let i = 0; i + 1 < nums.length; i += 2) {
    const x = nums[i], y = nums[i + 1];
    if (Number.isFinite(x) && Number.isFinite(y)) {
      if (x < xMin) xMin = x;
      if (x > xMax) xMax = x;
      if (y < yMin) yMin = y;
      if (y > yMax) yMax = y;
      pairCount++;
    }
  }
}
console.log("Bounding box of paths:");
console.log("  x:", xMin.toFixed(2), "→", xMax.toFixed(2), "(width", (xMax - xMin).toFixed(2) + ")");
console.log("  y:", yMin.toFixed(2), "→", yMax.toFixed(2), "(height", (yMax - yMin).toFixed(2) + ")");
console.log("  pairs:", pairCount);
