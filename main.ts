const fs = require("node:fs");

const inputDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

const fileName = fs.readdirSync(inputDir)[0];
const id = fileName.slice(0, -3);

const bytes = fs.readFileSync(inputDir + "/" + fileName);
for (let i = 0; i < bytes.length; i++) {
  const c = bytes[i];
  if (c >= 65 && c <= 90) {
    bytes[i] = c + 32;
  } else if (c >= 97 && c <= 122) {
    bytes[i] = c - 32;
  }
}

fs.writeFileSync(outputDir + "/" + id + ".out", bytes);
