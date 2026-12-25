import { createInterface } from "node:readline";
let failed = false;
const rl = createInterface({ input: process.stdin });
rl.on("line", (line) => {
  if (line.startsWith("+") && line.includes("<meta") && !line.includes("content=")) {
    process.stderr.write(`invalid meta tag: ${line.slice(1).trim()}\n`);
    failed = true;
  }
});
rl.on("close", () => process.exit(failed ? 1 : 0));