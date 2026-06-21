import { readFileSync } from "node:fs";

// Split a CSS string into top-level rule blocks (handles nested {} for @media).
function splitRules(css) {
  const rules = [];
  let depth = 0;
  let buf = "";
  for (let i = 0; i < css.length; i++) {
    const c = css[i];
    buf += c;
    if (c === "{") depth++;
    else if (c === "}") {
      depth--;
      if (depth === 0) {
        rules.push(buf.trim());
        buf = "";
      }
    }
  }
  if (buf.trim()) rules.push(buf.trim());
  return rules;
}

const orig = splitRules(readFileSync(process.argv[2], "utf8"));
const mine = splitRules(readFileSync(process.argv[3], "utf8"));

const setO = new Set(orig);
const setM = new Set(mine);

const onlyOrig = orig.filter((r) => !setM.has(r));
const onlyMine = mine.filter((r) => !setO.has(r));

console.log(`orig rules: ${orig.length}  mine rules: ${mine.length}`);
console.log(`\n=== ONLY IN ORIGINAL (${onlyOrig.length}) ===`);
for (const r of onlyOrig) console.log(r.length > 220 ? r.slice(0, 220) + "…" : r);
console.log(`\n=== ONLY IN MINE (${onlyMine.length}) ===`);
for (const r of onlyMine) console.log(r.length > 220 ? r.slice(0, 220) + "…" : r);
