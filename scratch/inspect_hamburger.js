const puppeteer = require('puppeteer-core');
const BROWSER_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

async function checkHamburger() {
    const browser = await puppeteer.launch({
        executablePath: BROWSER_PATH,
        headless: true,
        args: ['--no-sandbox', '--disable-setuid-sandbox']
    });

    const page = await browser.newPage();
    await page.setViewport({ width: 390, height: 844, isMobile: true, hasTouch: true });
    await page.goto('http://localhost:3000', { waitUntil: 'domcontentloaded' });
    await new Promise(r => setTimeout(r, 1500));

    const info = await page.evaluate(() => {
        const el = document.querySelector('.mobile_menu_bar');
        if (!el) return { found: false };
        const cs = window.getComputedStyle(el);
        const rect = el.getBoundingClientRect();
        const parent = el.parentElement;
        const parentCs = parent ? window.getComputedStyle(parent) : null;
        
        // Also check any other elements with menu or hamburger in class
        const allMenuBars = Array.from(document.querySelectorAll('[class*="menu_bar"], [class*="hamburger"], [class*="mean-bar"]')).map(m => ({
            tag: m.tagName,
            class: m.className,
            display: window.getComputedStyle(m).display,
            visibility: window.getComputedStyle(m).visibility,
            rect: m.getBoundingClientRect()
        }));

        return {
            found: true,
            display: cs.display,
            visibility: cs.visibility,
            opacity: cs.opacity,
            rect: { top: rect.top, left: rect.left, width: rect.width, height: rect.height },
            parentDisplay: parentCs ? parentCs.display : null,
            allMenuBars
        };
    });

    console.log('Hamburger Info:', JSON.stringify(info, null, 2));
    await browser.close();
}

checkHamburger().catch(console.error);
