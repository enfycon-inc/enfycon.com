const fs = require('fs');
let c = fs.readFileSync('src/components/shared/ChatBot.js', 'utf8');

// Find and replace the email onChange line (no onBlur) with enhanced version
const searchStr = "onChange={e => setGuestForm(f => ({ ...f, email: e.target.value }))}";
const idx = c.indexOf(searchStr);
console.log('Found email onChange at index:', idx);

if (idx === -1) {
  console.log('Pattern not found - checking alternate...');
  process.exit(1);
}

// Find the full block from the input tag
const inputStart = c.lastIndexOf('<input', idx);
const inputEnd = c.indexOf('/>', idx) + 2;
const originalBlock = c.substring(inputStart, inputEnd);
console.log('Original block:', JSON.stringify(originalBlock.substring(0, 200)));

// Replace onChange, add onBlur, update style
let newBlock = originalBlock
  .replace(
    "onChange={e => setGuestForm(f => ({ ...f, email: e.target.value }))}",
    "onChange={e => { setGuestForm(f => ({ ...f, email: e.target.value })); setEmailError(''); }}\n                                 onBlur={e => { if (e.target.value.includes('@') && e.target.value.includes('.')) validateEmailWithServer(e.target.value); }}"
  )
  .replace(
    "border: '1px solid #e2e8f0', borderRadius: '10px', fontSize: isMobile ? '16px' : '14px', outline: 'none', boxSizing: 'border-box', color: '#1e293b'",
    "border: emailError ? '1px solid #ef4444' : '1px solid #e2e8f0', borderRadius: '10px', fontSize: isMobile ? '16px' : '14px', outline: 'none', boxSizing: 'border-box', color: '#1e293b', transition: 'border-color 0.2s'"
  );

c = c.substring(0, inputStart) + newBlock + c.substring(inputEnd);

// Also wrap with relative div and add error message + checking indicator
// Find </div> after the email input closing
const afterInput = c.indexOf('</div>', inputStart + newBlock.length);
const emailDivEnd = c.indexOf('</div>', afterInput) ; // the outer div

// Wrap the input with relative container and add indicators after input
const wrappedSection = `<div style={{ position: 'relative' }}>
                               ${newBlock.trim()}
                               {emailChecking && (
                                 <div style={{ position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)', fontSize: '11px', color: '#64748b', display: 'flex', alignItems: 'center', gap: '4px', pointerEvents: 'none' }}>
                                   <div style={{ width: '10px', height: '10px', border: '1.5px solid #94a3b8', borderTopColor: '#4f46e5', borderRadius: '50%', animation: 'spin 0.7s linear infinite' }}></div>
                                   Checking...
                                 </div>
                               )}
                               {!emailChecking && !emailError && guestForm.email.includes('@') && guestForm.email.includes('.') && (
                                 <div style={{ position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)', fontSize: '13px', color: '#22c55e', pointerEvents: 'none' }}>✓</div>
                               )}
                             </div>
                             {emailError && <div style={{ fontSize: '11px', color: '#ef4444', marginTop: '4px' }}>{emailError}</div>}`;

// Find position of email input in updated c
const updatedInputIdx = c.indexOf(newBlock.trim().substring(0, 50), inputStart);
if (updatedInputIdx !== -1) {
  const updatedInputEnd = c.indexOf('/>', updatedInputIdx) + 2;
  c = c.substring(0, inputStart) + wrappedSection + c.substring(updatedInputEnd);
}

fs.writeFileSync('src/components/shared/ChatBot.js', c);
console.log('Done! onBlur count:', (c.match(/onBlur/g)||[]).length);
console.log('emailError border count:', (c.match(/emailError.*ef4444/g)||[]).length);
