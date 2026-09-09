const cp = require('child_process');
const fs = require('fs');

const content = cp.execSync('git show c09a4f4:src/data/servicesData.js', {maxBuffer: 20*1024*1024}).toString();
const start = content.indexOf('id: "it-professional-staffing"');
console.log('Start index:', start);

if (start !== -1) {
    const objStart = content.lastIndexOf('{', start);
    // Find where this category ends
    // Usually marked by closing bracket before next category or end of array
    const nextCat = content.indexOf('id: "data-analytics"', start);
    console.log('nextCat index:', nextCat);
    const catEnd = content.lastIndexOf('},', nextCat);
    
    const staffingBlock = content.substring(objStart, catEnd + 1);
    console.log('Staffing block length:', staffingBlock.length);
    fs.writeFileSync('scratch/staffing_extracted.js', 'const itStaffing = ' + staffingBlock + ';\nmodule.exports = itStaffing;\n');
    console.log('Successfully written to scratch/staffing_extracted.js');
}
