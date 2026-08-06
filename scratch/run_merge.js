
const fs = require('fs');
const { execSync } = require('child_process');

const headCode = execSync('git show HEAD:src/data/servicesData.js', { encoding: 'utf-8' });
const currentCode = fs.readFileSync('src/data/servicesData.js', 'utf-8');

function parseCategories(code) {
    const sanitized = code.replace(/export const/g, 'var');
    const fn = new Function(sanitized + '\nreturn rawServiceCategories;');
    return fn();
}

const headCategories = parseCategories(headCode);
const currentCategories = parseCategories(currentCode);

const deCategoryIds = ['digital-engineering', 'digital-engineering-solutions'];

const mergedCategories = headCategories.map(cat => {
    if (deCategoryIds.includes(cat.id)) {
        const currentCat = currentCategories.find(c => c.id === cat.id);
        return currentCat || cat;
    }
    return cat;
});

const fileOutput = `const rawServiceCategories = ${JSON.stringify(mergedCategories, null, 4)};\n\nexport const serviceCategories = rawServiceCategories.filter(s => s.id !== "it-professional-staffing");\nexport const servicesData = serviceCategories;\n`;

fs.writeFileSync('src/data/servicesData.js', fileOutput);
console.log('SUCCESS: Merged servicesData.js! Restored all non-Digital-Engineering categories to original HEAD state.');
