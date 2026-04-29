const fs = require('fs');
let c = fs.readFileSync('src/components/shared/ChatBot.js', 'utf8');
c = c
  .replace('placeholder="Mobile number"', 'placeholder="10-digit mobile number"')
  .replace('.slice(0, 15)', '.slice(0, 10)')
  .replace('maxLength={15}', 'maxLength={10}');
fs.writeFileSync('src/components/shared/ChatBot.js', c);
console.log('maxLength={10} count:', (c.match(/maxLength=\{10\}/g)||[]).length);
console.log('slice(0, 10) count:', (c.match(/slice\(0, 10\)/g)||[]).length);
console.log('10-digit placeholder:', c.includes('10-digit mobile number'));
