#!/usr/bin/env node
/**
 *   node bin/uuid.js
 *   node bin/uuid.js --count=10
 *   node bin/uuid.js --count=5 --json
 */

import { uuidBatch, uuidv4 } from "../src/uuid.js";

function arg(name, def) {
  const h = process.argv.find((a) => a.startsWith(`--${name}=`));
  return h ? h.slice(name.length + 3) : def;
}

function main() {
  if (process.argv.includes("--help")) {
    console.log("uuid-batch-cli — generate UUID v4 values\n\n  node bin/uuid.js [--count=1] [--json]");
    return;
  }
  const count = Number(arg("count", "1"));
  const json = process.argv.includes("--json");
  const list = count === 1 ? [uuidv4()] : uuidBatch(count);
  if (json) console.log(JSON.stringify(list, null, 2));
  else list.forEach((u) => console.log(u));
}

try {
  main();
} catch (e) {
  console.error(e instanceof Error ? e.message : e);
  process.exit(1);
}
