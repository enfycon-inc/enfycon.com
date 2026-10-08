const fs = require('fs');
const path = require('path');

const srcDir = path.join(__dirname, '..', 'src');

function getAllFiles(dir, exts = ['.js', '.jsx', '.tsx', '.ts']) {
    let files = [];
    const list = fs.readdirSync(dir, { withFileTypes: true });
    for (const item of list) {
        if (item.name === 'node_modules' || item.name === '.next' || item.name === 'assets') continue;
        const full = path.join(dir, item.name);
        if (item.isDirectory()) {
            files.push(...getAllFiles(full, exts));
        } else if (exts.includes(path.extname(item.name))) {
            files.push(full);
        }
    }
    return files;
}

const files = getAllFiles(srcDir);
console.log(`Scanning ${files.length} source files for image tags, links, and SEO patterns...`);

let imgWithoutAlt = [];
let imgWithEmptyAlt = [];
let deadLinks = [];
let pagesWithHardcodedTitles = [];

for (const file of files) {
    const content = fs.readFileSync(file, 'utf8');
    const relPath = path.relative(path.join(__dirname, '..'), file);

    // Look for <img or <Image
    const imgMatches = content.match(/<(?:img|Image)\b[^>]*>/g) || [];
    for (const tag of imgMatches) {
        if (!tag.includes('alt=') && !tag.includes('alt =')) {
            imgWithoutAlt.push({ file: relPath, tag: tag.slice(0, 100) });
        } else if (tag.includes('alt=""') || tag.includes('alt={\'\'}') || tag.includes('alt={""}')) {
            // decorative or empty
            imgWithEmptyAlt.push({ file: relPath, tag: tag.slice(0, 100) });
        }
    }

    // Look for href="#" or href=""
    const hrefMatches = content.match(/href=(?:"#"|'#'|{""}|{''}|""|'')/g) || [];
    if (hrefMatches.length > 0) {
        deadLinks.push({ file: relPath, count: hrefMatches.length });
    }
}

console.log(`\nImages completely missing alt attribute: ${imgWithoutAlt.length}`);
imgWithoutAlt.slice(0, 10).forEach(i => console.log(`  - ${i.file}: ${i.tag}`));

console.log(`\nImages with empty alt="": ${imgWithEmptyAlt.length}`);

console.log(`\nFiles with placeholder href="#" links: ${deadLinks.length}`);
deadLinks.slice(0, 10).forEach(d => console.log(`  - ${d.file}: ${d.count} placeholder link(s)`));
