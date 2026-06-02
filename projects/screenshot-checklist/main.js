const fs = require("fs");

function pngSize(file) {
  const data = fs.readFileSync(file);
  if (data.slice(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]))) {
    return `${data.readUInt32BE(16)}x${data.readUInt32BE(20)}`;
  }
  return "unknown dimensions";
}

const args = process.argv.slice(2);
const file = args[0];
const contextIndex = args.indexOf("--context");
const context = contextIndex >= 0 ? args[contextIndex + 1] : "UI screenshot";
const dimensions = pngSize(file);
[
  `Confirm the screenshot represents: ${context}`,
  `Check layout at captured size: ${dimensions}`,
  "Verify primary actions are visible and easy to identify.",
  "Check text alignment, overflow, truncation, and contrast.",
  "Confirm empty, loading, error, and success states are covered.",
  "Test the same flow on mobile and desktop widths.",
  "Capture before/after screenshots for the pull request.",
].forEach((item) => console.log(`- [ ] ${item}`));
