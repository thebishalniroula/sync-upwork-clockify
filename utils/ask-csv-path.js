import fs from "fs";
import path from "path";
import readline from "readline-sync";

export function askCsvPath() {
  const files = fs.readdirSync(process.cwd()).filter((f) => f.endsWith(".csv"));

  if (files.length === 0) {
    console.error("❌ No CSV files found in current directory.");
    process.exit(1);
  }

  console.log(
    "\n📄 Found CSV files (select the one downloaded from Upwork):\n"
  );
  files.forEach((f, i) => console.log(`[${i}] ${f}`));

  const index = readline.questionInt("\nSelect a CSV file by number: ");
  const selected = files[index];

  if (!selected) {
    console.error("❌ Invalid CSV selection.");
    process.exit(1);
  }

  console.log(`✅ Selected CSV file: ${selected}`);
  return path.resolve(process.cwd(), selected);
}
