const puppeteer = require('puppeteer-core');
const BROWSER_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

async function testNonBlockingMenu() {
    console.log('Testing Non-blocking Mobile Menu without prior consent...');
    const browser = await puppeteer.launch({
        executablePath: BROWSER_PATH,
        headless: true,
        args: ['--no-sandbox']
    });

    const page = await browser.newPage();
    await page.setViewport({ width: 390, height: 844, isMobile: true, hasTouch: true });
    
    // Clear all storage to simulate a fresh first-time mobile user
    await page.evaluateOnNewDocument(() => {
        localStorage.clear();
        sessionStorage.clear();
    });

    await page.goto('http://localhost:3000/services', { waitUntil: 'domcontentloaded' });
    await new Promise(r => setTimeout(r, 2000)); // Let cookie consent appear

    // 1. Check if cookie banner is visible at bottom
    const cookieBanner = await page.evaluate(() => {
        const overlay = document.querySelector('.cookie-consent-overlay');
        const modal = document.querySelector('.cookie-consent-modal');
        if (!overlay || !modal) return { found: false };
        const oStyle = window.getComputedStyle(overlay);
        const mStyle = window.getComputedStyle(modal);
        const rect = modal.getBoundingClientRect();
        return {
            found: true,
            overlayPointerEvents: oStyle.pointerEvents,
            modalPointerEvents: mStyle.pointerEvents,
            modalTop: rect.top,
            modalBottom: rect.bottom,
            viewportHeight: window.innerHeight
        };
    });
    console.log('Cookie banner state on mobile:', cookieBanner);

    // 2. Perform hit test on hamburger menu button: is it clickable now?
    const hitTest = await page.evaluate(() => {
        const btn = document.querySelector('.mobile_menu_bar');
        const r = btn.getBoundingClientRect();
        const elAtPoint = document.elementFromPoint(r.left + r.width/2, r.top + r.height/2);
        return {
            btnRect: { top: r.top, left: r.left, width: r.width, height: r.height },
            elAtPointTag: elAtPoint ? elAtPoint.tagName : null,
            elAtPointClass: elAtPoint ? elAtPoint.className : null,
            canClickHamburger: btn.contains(elAtPoint)
        };
    });
    console.log('Hamburger hit test with active cookie banner:', hitTest);

    // 3. Click hamburger button
    const btn = await page.$('.mobile_menu_bar');
    await btn.click();
    await new Promise(r => setTimeout(r, 600));

    const drawerOpened = await page.evaluate(() => {
        const d = document.querySelector('.hamburger-area');
        return d ? d.classList.contains('opened') : false;
    });
    console.log('Mobile drawer successfully opened by first-time visitor:', drawerOpened);

    await browser.close();
}

testNonBlockingMenu().catch(console.error);
