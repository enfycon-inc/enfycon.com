const puppeteer = require('puppeteer-core');
const BROWSER_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

async function testMobileMenuWithConsent() {
    console.log('Testing Mobile Menu Interaction with Cookie Consent Accepted...');
    const browser = await puppeteer.launch({
        executablePath: BROWSER_PATH,
        headless: true,
        args: ['--no-sandbox', '--disable-setuid-sandbox']
    });

    const page = await browser.newPage();
    await page.setViewport({ width: 390, height: 844, isMobile: true, hasTouch: true });
    
    // Pre-accept cookies and bypass intro
    await page.evaluateOnNewDocument(() => {
        localStorage.setItem('cookie_consent', 'accepted');
        localStorage.setItem('cookie_consent_timestamp', Date.now().toString());
        localStorage.setItem('cookie_preferences', JSON.stringify({
            necessary: true, functional: true, analytics: true, performance: true, advertisement: true, others: true
        }));
        sessionStorage.setItem('enfycon_intro_shown_v2', 'true');
    });

    await page.goto('http://localhost:3000/services', { waitUntil: 'domcontentloaded' });
    await new Promise(r => setTimeout(r, 1200));

    // 1. Check hamburger button visibility
    const hamburgerBtn = await page.$('.mobile_menu_bar');
    const isVisible = await page.evaluate(el => {
        const cs = window.getComputedStyle(el);
        return cs.display !== 'none' && cs.visibility !== 'hidden';
    }, hamburgerBtn);
    console.log('Hamburger button visible:', isVisible);

    // 2. Click hamburger button
    await hamburgerBtn.click();
    await new Promise(r => setTimeout(r, 600));

    // 3. Check drawer state
    const drawerState = await page.evaluate(() => {
        const drawer = document.querySelector('.hamburger-area');
        return {
            hasDrawer: !!drawer,
            isOpened: drawer ? drawer.classList.contains('opened') : false,
            classes: drawer ? drawer.className : ''
        };
    });
    console.log('Drawer State After Click:', drawerState);

    // 4. Test clicking close button
    const closeBtn = await page.$('.hamburger_close_btn');
    if (closeBtn) {
        await closeBtn.click();
        await new Promise(r => setTimeout(r, 500));
        const closedState = await page.evaluate(() => {
            const drawer = document.querySelector('.hamburger-area');
            return drawer ? drawer.classList.contains('opened') : false;
        });
        console.log('Drawer State After Close Click (is still opened?):', closedState);
    }

    await browser.close();
}

testMobileMenuWithConsent().catch(console.error);
