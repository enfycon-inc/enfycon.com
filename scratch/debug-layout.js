const puppeteer = require('puppeteer');

async function main() {
    const browser = await puppeteer.launch({ headless: 'new' });
    const page = await browser.newPage();
    await page.setViewport({ width: 320, height: 568 });
    await page.goto('http://localhost:3000', { waitUntil: 'networkidle2' });
    
    // Remove cookie consent overlay to match screenshot
    await page.evaluate(() => {
        const overlay = document.querySelector('.cookie-consent-overlay');
        if (overlay) overlay.remove();
    });
    
    const elementDetails = await page.evaluate(() => {
        const el = document.querySelector('.explore-more-trigger');
        if (!el) return 'Element not found';
        
        const rect = el.getBoundingClientRect();
        const computed = window.getComputedStyle(el);
        
        return {
            outerHTML: el.outerHTML,
            rect: {
                top: rect.top,
                bottom: rect.bottom,
                left: rect.left,
                right: rect.right,
                width: rect.width,
                height: rect.height
            },
            computed: {
                position: computed.position,
                bottom: computed.bottom,
                left: computed.left,
                right: computed.right,
                transform: computed.transform,
                opacity: computed.opacity,
                display: computed.display,
                visibility: computed.visibility,
                zIndex: computed.zIndex
            }
        };
    });
    
    console.log('Element Details:', JSON.stringify(elementDetails, null, 2));
    await browser.close();
}

main().catch(console.error);
