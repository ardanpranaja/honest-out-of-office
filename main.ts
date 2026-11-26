// honest-out-of-office — entry program for make.fun competition
// u-po-pu-the-painfully-honest-out-of-office-63e7ca0b
//
// Writes the chosen brutally honest but still polite out-of-office
// auto-reply to $MAKEFUN_OUTPUT_DIR/entry.txt (falls back to /output
// when the variable is not set).
// Plain JavaScript on purpose: the grader runs node directly on this file.

const fs = require("fs");
const path = require("path");

const sourcePath = path.join(__dirname, "entry.txt");
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const outputPath = path.join(outputDir, "entry.txt");

const reply = fs.readFileSync(sourcePath, "utf8");

// Gate checks mirroring the competition gate: the entry must be UTF-8 text
// of 1 to 200 characters, not only white space, and a single line. Fail
// loudly here instead of shipping an entry the sealed scorer would reject.
if (reply.length === 0 || reply.trim().length === 0) {
  throw new Error("entry.txt is empty or only white space");
}
if (reply.length > 200) {
  throw new Error("entry.txt is " + reply.length + " chars, over the 200 limit");
}
if (reply.indexOf("\n") !== -1 || reply.indexOf("\r") !== -1) {
  throw new Error("entry.txt must be a single line");
}

fs.mkdirSync(outputDir, { recursive: true });
fs.writeFileSync(outputPath, reply, "utf8");

console.log("wrote " + outputPath + " (" + reply.length + " chars)");
