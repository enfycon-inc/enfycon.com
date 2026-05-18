const fs = require('fs');
const path = require('path');

const toolsDir = path.join(__dirname, 'src', 'app', 'tools');
const dirs = fs.readdirSync(toolsDir, { withFileTypes: true })
  .filter(dirent => dirent.isDirectory())
  .map(dirent => dirent.name);

let updatedCount = 0;

for (const dir of dirs) {
    const pagePath = path.join(toolsDir, dir, 'page.js');
    if (fs.existsSync(pagePath)) {
        let content = fs.readFileSync(pagePath, 'utf8');
        
        // Check if it already has ctaText
        if (!content.includes('ctaText=')) {
            // Add ctaText to HeroInner
            content = content.replace(/<HeroInner([\s\S]*?)title=(.*?)(\s*)\/>/g, '<HeroInner$1title=$2\n                            ctaText="Run AI Tool"\n                            ctaLink="#tool-section"\n                        />');
            
            // Add id="tool-section" to the tool section
            content = content.replace(/<section className="section-gap"/, '<section id="tool-section" className="section-gap"');
            
            fs.writeFileSync(pagePath, content);
            updatedCount++;
        }
    }
}
console.log('Updated ' + updatedCount + ' files.');
