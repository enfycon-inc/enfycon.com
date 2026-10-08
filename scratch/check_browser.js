const fs = require('fs');
const edgePath = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const chromePathLocal = `${process.env.LOCALAPPDATA}\\Google\\Chrome\\Application\\chrome.exe`;

console.log('Edge exists:', fs.existsSync(edgePath), edgePath);
console.log('Chrome exists:', fs.existsSync(chromePath), chromePath);
console.log('Chrome local exists:', fs.existsSync(chromePathLocal), chromePathLocal);
