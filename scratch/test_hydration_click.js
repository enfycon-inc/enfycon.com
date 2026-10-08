const puppeteer = require('puppeteer-core');
const BROWSER_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

async function testHydrationClick() {
    const browser = await puppeteer.launch({
        executablePath: BROWSER_PATH,
        headless: true,
        args: ['--no-sandbox']
    });
    const page = await browser.newPage();
    await page.setViewport({ width: 390, height: 844, isMobile: true, hasTouch: true });
    await page.evaluateOnNewDocument(() => {
        localStorage.setItem('cookie_consent', 'accepted');
        sessionStorage.setItem('enfycon_intro_shown_v2', 'true');
    });

    await page.goto('http://localhost:3000/services', { waitUntil: 'load' });
    await new Promise(r => setTimeout(r, 3500));

    const btn = await page.$('.mobile_menu_bar');
    console.log('Clicking hamburger...');
    await btn.click();
    await new Promise(r => setTimeout(r, 1000));

    const drawer = await page.evaluate(() => {
        const d = document.querySelector('.hamburger-area');
        return {
            classes: d ? d.className : 'null',
            opened: d ? d.classList.contains('opened') : false,
            transform: d ? window.getComputedStyle(d).transform : 'null',
            visibility: d ? window.getComputedStyle(d).visibility : 'null'
        };
    });
    console.log('Drawer result:', drawer);
    await browser.close();
}

testHydrationClick().catch(console.error);
