const fs = require("fs");
const path = require("path");

function findPageFiles(dir, fileList = []) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const fullPath = path.join(dir, file);
    const stat = fs.statSync(fullPath);
    if (stat.isDirectory()) {
      findPageFiles(fullPath, fileList);
    } else if (file === "page.js" || file === "layout.js") {
      fileList.push(fullPath);
    }
  }
  return fileList;
}

const allPages = findPageFiles(path.join(process.cwd(), "src/app"));
const results = {
  hasSmoothWrapper: [],
  missingSmoothWrapper: []
};

for (const filePath of allPages) {
  const rel = path.relative(process.cwd(), filePath);
  const content = fs.readFileSync(filePath, "utf8");
  if (content.includes("smooth-wrapper")) {
    results.hasSmoothWrapper.push(rel);
  } else {
    results.missingSmoothWrapper.push(rel);
  }
}

console.log("=== PAGES/LAYOUTS WITH smooth-wrapper ===");
console.log(results.hasSmoothWrapper.join("\n"));
console.log("\n=== PAGES/LAYOUTS MISSING smooth-wrapper ===");
console.log(results.missingSmoothWrapper.join("\n"));
