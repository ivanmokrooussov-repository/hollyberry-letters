import { dictionaryMismatches } from "../src/i18n/index.js";

const problems = dictionaryMismatches();
if (problems.length) {
  console.error(`Translation files do not match English: ${problems.join(", ")}`);
  console.error("Compare src/i18n/en.js with the files named above. Keys and list lengths must match.");
  process.exit(1);
}
console.log("Translations match.");
