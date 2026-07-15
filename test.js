const fs = require("fs");
const path = require("path");

const requiredFiles = ["index.html", "styles.css", "app.js"];

for (const file of requiredFiles) {
  const filePath = path.join(__dirname, file);
  if (!fs.existsSync(filePath)) {
    console.error(`Missing required file: ${file}`);
    process.exit(1);
  }
}

const html = fs.readFileSync(path.join(__dirname, "index.html"), "utf8");
if (!html.includes("Hello, World!")) {
  console.error("index.html does not contain expected greeting");
  process.exit(1);
}

console.log("All checks passed.");
