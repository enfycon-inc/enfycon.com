const fs = require('fs');

// We will fetch the page via capture-website-cli and inject a script that logs the rects of the elements.
// This is robust since we don't have direct puppeteer import.
// Let's print out the script we want to run.
const script = `
    const results = {};
    
    const explore = document.querySelector('.explore-more-trigger');
    if (explore) {
        results.explore = {
            rect: explore.getBoundingClientRect(),
            style: {
                position: window.getComputedStyle(explore).position,
                bottom: window.getComputedStyle(explore).bottom,
                left: window.getComputedStyle(explore).left,
                right: window.getComputedStyle(explore).right,
                transform: window.getComputedStyle(explore).transform
            }
        };
    }
    
    const btn = document.querySelector('.tj-primary-btn');
    if (btn) {
        results.btn = {
            rect: btn.getBoundingClientRect(),
            style: {
                position: window.getComputedStyle(btn).position,
                display: window.getComputedStyle(btn).display
            }
        };
    }
    
    // Find the chat button by looking for fixed button
    const chatBtn = Array.from(document.querySelectorAll('button')).find(b => {
        const style = window.getComputedStyle(b);
        return style.position === 'fixed' && style.bottom !== 'auto';
    });
    if (chatBtn) {
        results.chatBtn = {
            rect: chatBtn.getBoundingClientRect(),
            style: {
                position: window.getComputedStyle(chatBtn).position,
                bottom: window.getComputedStyle(chatBtn).bottom,
                right: window.getComputedStyle(chatBtn).right
            }
        };
    }
    
    console.log('RECT_DEBUG:', JSON.stringify(results));
`;

console.log(script.replace(/\n\s*/g, ' '));
