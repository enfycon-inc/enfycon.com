const fs = require('fs');
const { parseMarkdownTablesInHtml } = require('../src/utils/markdownTableParser.js');

let content = fs.readFileSync('./scratch/post-content.html', 'utf8');

const result = parseMarkdownTablesInHtml(content);

console.log('Includes table tag?', result.includes('<table'));
const tableMatch = result.match(/<div class="table-responsive[\s\S]*?<\/div>/);
if (tableMatch) {
  console.log('GENERATED TABLE HTML:\n', tableMatch[0]);
} else {
  console.log('FAILED TO GENERATE TABLE');
}
